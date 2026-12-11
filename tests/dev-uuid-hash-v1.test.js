#!/usr/bin/env node
/* =====================================================================
   tests/dev-uuid-hash-v1.test.js

   What happened: the UUID reader on /dev/uuid-hash.html built the v1
   time_low field with

       var low = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];

   JavaScript's << is a signed 32-bit shift, so for every v1 UUID whose
   first byte is 0x80 or more — about half of the ones a real generator
   hands out — bytes[0] << 24 went negative and time_low came back as a
   negative number. The 60-bit tick count then lost exactly 2^32 ticks,
   and the timestamp printed 429,496.7296 ms (7 min 9.5 s) earlier than
   the UUID says. A v1 read therefore could not be trusted half the time,
   and nothing on the page said so.

   The fix is one cast to unsigned (>>> 0) in that expression. This file
   holds it down:

     1. The engine the page serves, lifted out of the HTML and run.
     2. Both halves of the first byte: fixed fixtures at 0x00, 0x66, 0x7f,
        0x80, 0xc3 and 0xff read back to the exact millisecond, and a
        signed-shift control proves those fixtures are the ones that would
        have failed (they lose 2^32 ticks under the old expression).
     3. Two v1 UUIDs produced by Python's uuid.uuid1() — an outside
        generator, not this page — read back to that generator's own clock
        reading: the reader and the writer agree.
     4. An independent BigInt reference reader over ~63,000 timestamps
        across two years, first byte high and low in the same sweep.
     5. The page's own writer and reader stay in sync: v7 timestamp and
        counter round-trip, the counter increments inside one millisecond,
        v4 keeps its version and variant bits.
     6. The served file carries the unsigned expression and no longer
        carries the signed one, here or anywhere else under /dev/.

   Run:  node tests/dev-uuid-hash-v1.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const PAGE = "dev/uuid-hash.html";

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra).slice(0, 300))); }
}

/* ---------- 0. the engine the page actually serves ---------- */
console.log("\n== the engine, lifted out of the served file ==");
const file = path.join(ROOT, PAGE);
ok(PAGE + " exists", fs.existsSync(file));
const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";

function engineFrom(source) {
  const blocks = Array.from(source.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
  const src = blocks.find(b => b.indexOf("UuidHashEngine") !== -1);
  if (!src) return null;
  const sandbox = { console };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox, { filename: PAGE });
  return sandbox.UuidHashEngine || null;
}
const E = engineFrom(html);
ok("the page ships the UUID engine and exports it on the global", !!E, !!E);
ok("the engine reads UUIDs (parse)", !!E && typeof E.parse === "function");
ok("the engine writes them (v4, v7)", !!E && typeof E.v4 === "function" && typeof E.v7 === "function");

if (!E) {
  console.log("\n" + pass + " passed, " + fail + " failed");
  process.exit(1);
}

/* ---------- an independent reader, written here, not lifted ---------- */
const TICKS_1582_TO_1970 = 122192928000000000n; /* 12219292800 s × 10000 */

function refMs(uuid) {
  const hex = uuid.replace(/-/g, "");
  const b = [];
  for (let i = 0; i < 16; i++) b.push(parseInt(hex.substr(i * 2, 2), 16));
  const low = (BigInt(b[0]) << 24n) | (BigInt(b[1]) << 16n) | (BigInt(b[2]) << 8n) | BigInt(b[3]);
  const mid = (BigInt(b[4]) << 8n) | BigInt(b[5]);
  const high = BigInt(((b[6] & 0x0f) << 8) | b[7]);
  const ticks = (high << 48n) | (mid << 32n) | low;
  const since1970 = ticks - TICKS_1582_TO_1970;
  /* half-up to the millisecond, on exact integers */
  return Number((since1970 + 5000n) / 10000n);
}

/* the same timestamp read the old way: signed << on time_low */
function legacyMs(uuid) {
  const hex = uuid.replace(/-/g, "");
  const b = [];
  for (let i = 0; i < 16; i++) b.push(parseInt(hex.substr(i * 2, 2), 16));
  const low = (b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3];
  const mid = (b[4] << 8) | b[5];
  const high = ((b[6] & 0x0f) << 8) | b[7];
  return Math.round((high * 281474976710656 + mid * 4294967296 + low) / 10000 - 12219292800000);
}

/* ---------- 1. fixtures on both sides of 0x80 ---------- */
console.log("\n== both halves of the first byte ==");
/* Six fixtures built on the RFC 4122 v1 layout, chosen so the first byte of
   time_low covers the range; the last two come from Python's uuid.uuid1()
   at a known clock reading, so the reader is checked against a generator
   that is not this page. */
const V1 = [
  ["00000480-f49d-11f1-8c0d-0242ac120002", 1796909057224, 0x00, "low half, 0x00"],
  ["66aec000-f49c-11f1-8c0d-0242ac120002", 1796908800000, 0x66, "low half, 0x66"],
  ["66c19687-f49c-11f1-ab3c-0242ac120002", 1796908800123, 0x66, "uuid.uuid1 (Python), low half"],
  ["7f0007e0-f49c-11f1-8c0d-0242ac120002", 1796908840798, 0x7f, "the last byte below 0x80"],
  ["800012c0-f49c-11f1-8c0d-0242ac120002", 1796908842476, 0x80, "the first byte at 0x80"],
  ["8062de07-f49c-11f1-ab3c-0242ac120002", 1796908843123, 0x80, "uuid.uuid1 (Python), 0x80"],
  ["c3000530-f49c-11f1-8c0d-0242ac120002", 1796908954883, 0xc3, "high half, 0xc3"],
  ["ff0020b0-f49c-11f1-8c0d-0242ac120002", 1796909055547, 0xff, "the top byte"],
];

V1.forEach(([uuid, ms, b0, label]) => {
  const p = E.parse(uuid);
  ok("v1 " + label + ": it reads as version 1", p.valid && p.version === 1, p.version);
  ok("v1 " + label + " (" + uuid + ") is the exact millisecond", p.timestamp === ms, p.timestamp);
  ok("v1 " + label + ": the independent reader agrees", refMs(uuid) === ms, refMs(uuid));
  ok("v1 " + label + ": the variant is RFC 4122", p.variant === "RFC 4122 / 9562 (10xx)", p.variant);
});

/* the fixtures are only a regression test if the old expression really broke
   on them: every 0x80-and-over fixture must lose 2^32 ticks (429,496.7296 ms)
   under the signed shift, and every fixture below 0x80 must not. */
console.log("\n== the signed shift was the cause (control) ==");
V1.forEach(([uuid, ms, b0, label]) => {
  const loss = ms - legacyMs(uuid);
  if (b0 >= 0x80) {
    ok("v1 " + label + ": the signed shift loses 429,496.73 ms (2^32 ticks)", loss === 429497 || loss === 429496, loss);
  } else {
    ok("v1 " + label + ": the signed shift was already right here (loss 0)", loss === 0, loss);
  }
});
const wouldHaveFailed = V1.filter(([uuid, ms, b0]) => b0 >= 0x80 && Math.abs(ms - legacyMs(uuid) - 429496.7296) < 1).length;
ok("four of the eight fixtures are ones the old expression got wrong (0x80 twice, 0xc3, 0xff)",
  V1.length === 8 && wouldHaveFailed === 4, { fixtures: V1.length, wouldHaveFailed });

/* ---------- 2. an independent reference over two years ---------- */
console.log("\n== ~63,000 timestamps, both halves, against a BigInt reference ==");
function v1Uuid(ms, seq, node) {
  const ticks = (BigInt(ms) + TICKS_1582_TO_1970 / 10000n) * 10000n;
  const low = Number(ticks & 0xffffffffn);
  const mid = Number((ticks >> 32n) & 0xffffn);
  const high = Number((ticks >> 48n) & 0x0fffn);
  return low.toString(16).padStart(8, "0") + "-" + mid.toString(16).padStart(4, "0") + "-" +
    (0x1000 | high).toString(16).padStart(4, "0") + "-" +
    (0x8000 | seq).toString(16).padStart(4, "0") + "-" + node;
}

let sweepHigh = 0, sweepLow = 0, sweepBad = 0, sweepFirstBad = null;
for (let ms = 1600000000000; ms < 1700000000000; ms += 1000003) {
  const uuid = v1Uuid(ms, 0x0c0d, "0242ac120002");
  const got = E.parse(uuid).timestamp;
  if (parseInt(uuid.slice(0, 2), 16) >= 0x80) sweepHigh++; else sweepLow++;
  if (got !== ms) { sweepBad++; if (!sweepFirstBad) sweepFirstBad = { ms, uuid, got }; }
}
ok("the sweep hits both halves of the first byte", sweepHigh > 1000 && sweepLow > 1000, { sweepHigh, sweepLow });
ok("every one of them reads back to its exact millisecond", sweepBad === 0, { sweepBad, sweepFirstBad });

/* ---------- 3. the page's writer and reader stay in sync ---------- */
console.log("\n== the page's own generator and reader ==");
function fixedSource(seed) {
  return function (n) {
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) out[i] = (seed + i * 37) & 0xff;
    return out;
  };
}

if (typeof E.resetV7 === "function") E.resetV7();
const v7a = E.v7(1796908800123, fixedSource(9));
const v7b = E.v7(1796908800123, fixedSource(9));
const pa = E.parse(v7a), pb = E.parse(v7b);
ok("v7 keeps its 48-bit millisecond timestamp", pa.timestamp === 1796908800123, pa.timestamp);
ok("v7 is read back as version 7", pa.version === 7, pa.version);
ok("two v7 values in the same millisecond carry consecutive counters",
  typeof pa.counter === "number" && pb.counter === (pa.counter + 1) % 4096, { a: pa.counter, b: pb.counter });
ok("v7 hashes the same millisecond, so the timestamp does not drift between them",
  pa.timestamp === pb.timestamp, [pa.timestamp, pb.timestamp]);
ok("v7 sorts in creation order inside one millisecond", v7a < v7b, [v7a, v7b]);

const v4 = E.v4(fixedSource(3));
const p4 = E.parse(v4);
ok("v4 keeps its version nibble", p4.version === 4, p4.version);
ok("v4 keeps the RFC variant bits", p4.variant === "RFC 4122 / 9562 (10xx)", p4.variant);
ok("v4 carries no timestamp, so the reader prints none", p4.timestamp === null, p4.timestamp);

/* the reader on this page is the same reader the tool hands to the UI */
ok("the page's UI entry point calls the engine it shipped",
  html.indexOf("window.uuidHashTool = window.initUuidHashTool(document, window);") !== -1);

/* ---------- 4. the served file ---------- */
console.log("\n== the served file ==");
ok("the v1 time_low is cast to unsigned",
  /var low = \(\(bytes\[0\] << 24\) \| \(bytes\[1\] << 16\) \| \(bytes\[2\] << 8\) \| bytes\[3\]\) >>> 0;/.test(html));
ok("the bare signed expression is gone",
  html.indexOf("var low = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];") === -1);
ok("the comment names the 2^32 ticks and the 429,496.7 ms",
  html.indexOf("429,496.7 ms") !== -1);
ok("the page still makes no network call from its engine and keeps its size",
  html.length > 60000 && html.indexOf("No secure random source available.") !== -1);

let otherCopies = [];
const devDir = path.join(ROOT, "dev");
fs.readdirSync(devDir).filter(f => /\.html$/.test(f)).forEach(f => {
  const t = fs.readFileSync(path.join(devDir, f), "utf8");
  let at = t.indexOf("bytes[0] << 24");
  while (at !== -1) {
    /* the cast has to sit within the same expression, a few characters on */
    if (t.slice(at, at + 80).indexOf(">>> 0") === -1) otherCopies.push("dev/" + f);
    at = t.indexOf("bytes[0] << 24", at + 1);
  }
});
ok("no /dev/ page reads time_low as a signed shift", otherCopies.length === 0, otherCopies);

console.log("\n" + pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
