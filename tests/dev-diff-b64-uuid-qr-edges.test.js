#!/usr/bin/env node
/* =====================================================================
   Four more /dev/ tools disagreeing with themselves, 2026-12-12.

     dev/diff-checker.html   a file saved with a trailing newline and one
                             saved without were reported "identical · 100%
                             similar", and the patch box said nothing. git
                             calls those two files different, so does every
                             linter and every build that reads the file.
     dev/base64-url.html     `YQ=Q=` decoded without a word (the stray mark
                             was dropped and the rest read as data), while
                             the valid unpadded `aGVsbG8` was not recognised
                             as Base64 at all.
     dev/uuid-hash.html      the compare box called a hyphen-free UUID an
                             "MD5 (hex, 128 bits)" and the same UUID with its
                             hyphens "not a hash"; a 20-byte Base64 digest was
                             an anonymous "Base64 (20 bytes)" where the same
                             digest in hex was a SHA-1; and hex and Base64
                             spellings of one SHA-256 compared as "Different".
     dev/qr-generator.html   from 2,954 bytes up, every level L/M/Q/H got
                             level L's ceiling ("holds at most 2,953 bytes"),
                             and the Capacity readout went blank instead of
                             showing the level's own limit.

   Every check runs against the served file: the engine is cut out of the
   HTML and run in a plain VM, and the page's own UI is booted against a stub
   DOM where the fix is something a reader sees. 0 browser runs, 0 network.

   Run:  node tests/dev-diff-b64-uuid-qr-edges.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}
function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* ---------- the harness: lift an engine out and run it ---------- */
function blocksOf(file) {
  const html = read(file);
  return Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
}
function loadEngine(file, marker, name) {
  const source = blocksOf(file).find(b => b.indexOf(marker) !== -1);
  if (!source) return null;
  const sandbox = { console };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: file });
  return sandbox[name] || null;
}

/* ---------- a stub DOM, enough to boot the page's own UI ---------- */
function stubNode(tag) {
  const node = {
    tagName: tag || "div", children: [], className: "", value: "", title: "", id: "",
    hidden: false, checked: false, disabled: false, width: 0, height: 0, style: {},
    appendChild(child) { this.children.push(child); return child; },
    removeChild() {}, remove() {},
    setAttribute() {}, getAttribute() { return null; },
    addEventListener() {}, select() {}, focus() {},
    classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
    getContext() {
      return { fillRect() {}, clearRect() {}, fillText() {}, fillStyle: "", font: "", textAlign: "", measureText() { return { width: 0 }; } };
    },
  };
  let text = "";
  Object.defineProperty(node, "textContent", {
    get() { return text; },
    set(v) { text = v; if (v === "") this.children = []; },
  });
  Object.defineProperty(node, "innerHTML", {
    get() { return text; },
    set(v) { text = v; this.children = []; },
  });
  return node;
}
/* Boots every inline script on the page against the stub DOM. The GA4 and
   adsense loaders ask for `window`, which this sandbox does not have; that is
   the only block allowed to fail. */
function bootPage(file, seed) {
  const nodes = Object.create(null);
  function byId(id) { if (!nodes[id]) { nodes[id] = stubNode(); nodes[id].id = id; } return nodes[id]; }
  Object.keys(seed || {}).forEach((id) => { byId(id); nodes[id].value = seed[id]; });
  const document = {
    readyState: "complete",
    getElementById: byId,
    querySelectorAll() { return []; },
    querySelector() { return stubNode(); },
    createElement(tag) { return stubNode(tag); },
    createTextNode(text) { return { nodeType: 3, textContent: text }; },
    createDocumentFragment() { return stubNode("#fragment"); },
    addEventListener() {},
    body: stubNode("body"),
  };
  const sandbox = {
    document, navigator: {}, console,
    setTimeout() { return 0; }, clearTimeout() {},
    addEventListener() {}, Date, Math, JSON, Uint8Array,
  };
  vm.createContext(sandbox);
  const failed = [];
  blocksOf(file).forEach((source) => {
    try { vm.runInContext(source, sandbox, { filename: file }); }
    catch (problem) { failed.push(problem.message); }
  });
  return { sandbox, nodes, failed };
}
function textOf(node) {
  if (!node) return "";
  const own = typeof node.textContent === "string" ? node.textContent : "";
  if (own) return own;
  return (node.children || []).map(textOf).join(" ");
}

/* =================================================================== */
console.log("\n== diff-checker: the final newline is a difference ==");
const D = loadEngine("dev/diff-checker.html", "Text diff engine", "DiffEngine");
ok("the diff engine still loads and exports diff()", !!D && typeof D.diff === "function");

const noNl = D.diff("a\nb", "a\nb\n");
ok("the same two lines, one ending in a newline, are not identical", noNl.ok && noNl.stats.identical === false, noNl.stats);
ok("and the statistics carry the newline mismatch", noNl.stats.newlineDiff === true &&
  noNl.stats.finalNewline.a === false && noNl.stats.finalNewline.b === true, noNl.stats);
ok("no line was added, removed or changed", noNl.stats.added === 0 && noNl.stats.removed === 0 && noNl.stats.changed === 0);
ok("the similarity is no longer 100%", noNl.stats.similarity === 66.7, noNl.stats.similarity);
ok("the result ends with a newline marker on the original side",
  noNl.rows[noNl.rows.length - 1].type === "newline" &&
  noNl.rows[noNl.rows.length - 1].noA === true && noNl.rows[noNl.rows.length - 1].noB === false,
  noNl.rows[noNl.rows.length - 1]);

const reverse = D.diff("a\nb\n", "a\nb");
ok("the marker follows the side that lacks the newline, either way round",
  reverse.stats.identical === false && reverse.rows[reverse.rows.length - 1].noA === false &&
  reverse.rows[reverse.rows.length - 1].noB === true, reverse.rows[reverse.rows.length - 1]);

const both = D.diff("a\nb\n", "a\nb\n");
ok("two texts that both end in a newline are still identical at 100%",
  both.stats.identical === true && both.stats.similarity === 100 && both.stats.newlineDiff === false, both.stats);
const neither = D.diff("a\nb", "a\nb");
ok("so are two texts that both end without one", neither.stats.identical === true && neither.stats.similarity === 100, neither.stats);
ok("a blank line is not a final-newline difference", D.diff("a\n\n", "a\n").stats.newlineDiff === false);

const crlf = D.diff("a\r\nb\r\n", "a\nb\n");
ok("CRLF and LF are still read as the same text", crlf.stats.identical === true && crlf.stats.similarity === 100, crlf.stats);
ok("CRLF vs LF is not a newline difference, a missing terminator is",
  D.diff("a\r\nb", "a\nb").stats.identical === true && D.diff("a\r\nb", "a\nb\n").stats.newlineDiff === true);

const real = D.diff("a\nb\nc\n", "a\nb\nd\n");
ok("a line that really changed is still a changed line", real.stats.changed === 1 && real.stats.added === 0 &&
  real.stats.removed === 0 && real.stats.newlineDiff === false, real.stats);
const thousand = D.diff(
  Array.from({ length: 1000 }, (_, i) => "line " + i).join("\n") + "\n",
  Array.from({ length: 1000 }, (_, i) => "line " + i).join("\n"));
ok("the score scales: 1,000 matching lines and one terminator read 99.9%, not 100%",
  thousand.stats.similarity === 99.9 && thousand.stats.identical === false, thousand.stats);

const patch = D.unifiedPatch(noNl.rows);
ok("the copied patch ends with git's marker on its own line",
  /\n a\n b\n\\ No newline at end of file$/.test(patch), patch.split("\n").slice(-5));
const changePatch = D.unifiedPatch(D.diff("a\nb\nc", "a\nb\nd\n").rows);
ok("a change at the end keeps the marker between the old and the new line",
  /-c\n\\ No newline at end of file\n\+d/.test(changePatch), changePatch.split("\n").slice(-6));
const tight = D.unifiedPatch(noNl.rows, { context: 0 });
ok("a zero-context patch still hangs the marker on the last line",
  /^@@ -2,1 \+2,1 @@\n b\n\\ No newline at end of file$/m.test(tight.replace(/\r/g, "")), tight);
ok("the patch does not count the marker as a line",
  /@@ -1,2 \+1,2 @@/.test(patch), patch.split("\n").slice(0, 3));
ok("changed line numbers ignore the marker",
  JSON.stringify(D.changedLineNumbers(D.diff("a\nb", "a\nc\n").rows)) === JSON.stringify({ a: [2], b: [2] }),
  D.changedLineNumbers(D.diff("a\nb", "a\nc\n").rows));

/* the page's own UI, booted against a stub DOM.
   2026-12-18: the Meta pixel and the visit-count loader joined the page's
   head, and both ask for `window` (the pixel queue and `window.localStorage`),
   so the sandbox answer they need is a bare object that fails quietly the way
   the GA4 loader already does. The tool's own code defines its window itself. */
const diffPage = bootPage("dev/diff-checker.html");
ok("the page boots (only the measurement loaders need a real window)",
  diffPage.failed.every(m => /window is not defined|location is not defined/.test(m)), diffPage.failed);
const diffTool = diffPage.sandbox.initDiffChecker(diffPage.sandbox.document, diffPage.sandbox);
diffPage.nodes.textA.value = "a\nb";
diffPage.nodes.textB.value = "a\nb\n";
diffTool.render();
ok("the status line says which text lacks the newline",
  /only one text ends with a newline/.test(textOf(diffPage.nodes.statusText)) &&
  /66\.7% similar/.test(textOf(diffPage.nodes.statusText)), textOf(diffPage.nodes.statusText));
ok("the status is a warning, not the green 'no differences'", /warn/.test(diffPage.nodes.status.className), diffPage.nodes.status.className);
ok("a 'final newline' pill sits beside the counts",
  /final newline/.test(textOf(diffPage.nodes.counts)) && /66\.7% similar/.test(textOf(diffPage.nodes.counts)),
  textOf(diffPage.nodes.counts));
ok("Copy patch holds the marker", /\\ No newline at end of file/.test(diffTool.patch()), diffTool.patch().split("\n").slice(-2));
const unifiedRows = diffPage.nodes.diff.children[diffPage.nodes.diff.children.length - 1];
ok("the unified view prints the marker row",
  /dr eof/.test(unifiedRows.children.map(c => c.className).join(" ")) &&
  /No newline at end of file \(original\)/.test(textOf(unifiedRows)), unifiedRows.children.map(c => c.className));
diffPage.nodes.viewSplit.checked = true;
diffTool.render();
const splitRows = diffPage.nodes.dtableBody.children[diffPage.nodes.dtableBody.children.length - 1];
const eofRow = splitRows.children.filter(r => /eof/.test(r.className))[0];
ok("the side-by-side view puts it in the column that lacks the newline",
  !!eofRow && /No newline at end of file/.test(textOf(eofRow)), eofRow && textOf(eofRow));
diffPage.nodes.textA.value = "same\n";
diffPage.nodes.textB.value = "same\n";
diffTool.render();
ok("identical texts still read 100% with the green status",
  /No differences/.test(textOf(diffPage.nodes.statusText)) && /100% similar/.test(textOf(diffPage.nodes.counts)),
  [textOf(diffPage.nodes.statusText), textOf(diffPage.nodes.counts)]);
const diffHtml = read("dev/diff-checker.html");
ok("the page no longer promises that a trailing newline compares as identical",
  !/compares as identical/.test(diffHtml));
ok("the prose and the FAQ describe the marker instead",
  /No newline at end of file/.test(diffHtml.split("<h2 id=\"reading\">")[1] || ""));

/* =================================================================== */
console.log("\n== base64-url: padding in the middle, padding left off ==");
const B = loadEngine("dev/base64-url.html", "Base64 / Base64URL / percent-encoding engine", "Base64Engine");
ok("the Base64 engine still loads and exports decode()", !!B && typeof B.decode === "function");

const midPad = B.decode("YQ=Q=", "base64");
ok("YQ=Q= is refused instead of decoded", midPad.ok === false, midPad);
ok("and the error names the position of the stray mark",
  /not at the end/.test(midPad.error.message) && midPad.error.index === 2, midPad.error);
ok("the raw reader refuses it too", B.base64ToBytes("YQ=Q=").ok === false);
ok("the Base64URL mode refuses it as well", B.decode("YQ=Q=", "base64url").ok === false);
ok("three padding marks are refused", B.base64ToBytes("aGVsbG8===").ok === false);
ok("four padding marks are refused", B.base64ToBytes("====").ok === false);
ok("padding where none is needed is refused", B.base64ToBytes("YWJj=").ok === false &&
  /need 0 padding/.test(B.base64ToBytes("YWJj=").error.message), B.base64ToBytes("YWJj=").error);
ok("too little padding is refused", B.base64ToBytes("YQ=").ok === false &&
  /need 2 padding/.test(B.base64ToBytes("YQ=").error.message), B.base64ToBytes("YQ=").error);

const hello = B.decode("aGVsbG8", "base64");
ok("the unpadded aGVsbG8 decodes to hello", hello.ok === true && hello.output === "hello", hello);
ok("aGVsbG8= decodes to the same hello", B.decode("aGVsbG8=", "base64").output === "hello");
ok("YQ (no padding at all) still decodes to a", B.decode("YQ", "base64").ok === true && B.decode("YQ", "base64").output === "a");
ok("whitespace inside the string is still tolerated", B.decode("aGVs bG8", "base64").output === "hello");

const detectHello = B.detect("aGVsbG8");
ok("auto-detection no longer misses the unpadded form",
  detectHello.kind === "base64" && detectHello.bytes === 5 && /padding omitted/.test(detectHello.reason), detectHello);
ok("aGVsbG8= is detected the same way as before",
  B.detect("aGVsbG8=").kind === "base64" && B.detect("aGVsbG8=").bytes === 5);
ok("an unpadded URL-safe value is detected as base64url",
  B.detect("aGk_Pj4").kind === "base64url" && B.detect("aGk_Pj4").bytes === 5, B.detect("aGk_Pj4"));
ok("a URL is still a URL", B.detect("https://example.com").kind === "url");
ok("percent-escapes are still a URL", B.detect("%ED%95%9C").kind === "url");
ok("ordinary text is still text", B.detect("hello").kind === "text" && B.detect("hello world").kind === "text");
ok("a corrupted string is not guessed at", B.detect("YQ=Q=").kind === "text");

["hello", "한글 텍스트", "emoji 🐱", "a\nb"].forEach((text) => {
  const enc = B.encode(text, "base64", {});
  const back = B.decode(enc.output, "base64", {});
  ok("round trip: " + JSON.stringify(text) + " → " + enc.output + " → itself",
    back.ok === true && back.output === text, back);
});
const urlSafe = B.encode("hi?>>", "base64url", { pad: false });
ok("a URL-safe value with the padding left off reads back",
  urlSafe.output === "aGk_Pj4" && B.decode(urlSafe.output, "base64url", {}).output === "hi?>>", urlSafe.output);
ok("the page explains the padding rule it now enforces",
  /a mark in the middle/.test(read("dev/base64-url.html")));

/* =================================================================== */
console.log("\n== uuid-hash: one value, one verdict ==");
const U = loadEngine("dev/uuid-hash.html", "UUID and hash engine", "UuidHashEngine");
ok("the UUID and hash engine still loads", !!U && typeof U.describeHash === "function");

const UUID = "01a25960-a660-749f-b8e9-2db702602911";
const UUID_PLAIN = "01a25960a660749fb8e92db702602911";
const hexSha1 = "aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d";
const b64Sha1 = "qvTGHdzF6KLavt4PO0gs2a6pQ00=";
const hexSha256 = "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824";
const b64Sha256 = "LPJNul+wow4m6DsqxbninhsWHlwfp0JecwQzYpOLmCQ=";

const withHyphens = U.describeHash(UUID);
const without = U.describeHash(UUID_PLAIN);
ok("a UUID with hyphens is read as 128 bits of hex", withHyphens.ok === true && withHyphens.bits === 128, withHyphens);
ok("the same UUID without hyphens gets the same verdict",
  without.ok === true && without.bits === 128 && without.note === withHyphens.note, [withHyphens.note, without.note]);
ok("neither spelling is called 'not a hash'", withHyphens.ok === true && without.ok === true);
ok("and the two spellings compare identical", U.compareHashes(UUID, UUID_PLAIN).equal === true);
ok("so does an upper-case, hyphen-free spelling", U.compareHashes(UUID, UUID_PLAIN.toUpperCase()).equal === true);
ok("a different UUID stays different", U.compareHashes(UUID, "01a25960-a660-749f-b8e9-2db702602912").equal === false);

ok("the UUID reader reads both spellings to the same canonical value",
  U.parse(UUID).canonical === U.parse(UUID_PLAIN).canonical && U.parse(UUID).version === 7, U.parse(UUID_PLAIN));

const hex1 = U.describeHash(hexSha1);
const b641 = U.describeHash(b64Sha1);
ok("a SHA-1 in hex is a SHA-1 at 160 bits", hex1.format === "hex" && hex1.algorithm === "SHA-1" && hex1.bits === 160, hex1);
ok("the same SHA-1 in Base64 is no longer anonymous",
  b641.format === "base64" && b641.algorithm === "SHA-1" && b641.bits === 160 && b641.bytes === 20, b641);
ok("a SHA-256 in Base64 is a SHA-256 at 256 bits",
  U.describeHash(b64Sha256).algorithm === "SHA-256" && U.describeHash(b64Sha256).bits === 256, U.describeHash(b64Sha256));
ok("the hex and Base64 spellings of one SHA-1 compare identical",
  U.compareHashes(hexSha1, b64Sha1).equal === true && U.compareHashes(hexSha1, b64Sha1).algorithm === "SHA-1",
  U.compareHashes(hexSha1, b64Sha1));
ok("and of one SHA-256", U.compareHashes(hexSha256, b64Sha256).equal === true &&
  U.compareHashes(hexSha256, b64Sha256).algorithm === "SHA-256");
ok("a SHA-1 does not match a SHA-256", U.compareHashes(hexSha1, hexSha256).equal === false);
ok("two different SHA-1 digests stay different",
  U.compareHashes(hexSha1, hexSha1.replace("aaf4", "aaf5")).equal === false);
ok("case and a sha1: prefix are still normalised",
  U.compareHashes("SHA1:" + hexSha1.toUpperCase(), hexSha1).equal === true);
ok("a Base64URL spelling of the same digest matches",
  U.compareHashes(hexSha1, b64Sha1.replace("+", "-").replace("/", "_")).equal === true);
ok("a prefix that disagrees with the length is called out",
  /does not match/.test(U.describeHash("sha256:" + hexSha1).note), U.describeHash("sha256:" + hexSha1));
ok("junk is still refused", U.describeHash("hello world").ok === false &&
  U.compareHashes("hello world", hexSha1).ok === false);

/* the page's own hashes, hashed through a stub crypto.subtle */
const hashPage = bootPage("dev/uuid-hash.html");
hashPage.sandbox.crypto = {
  subtle: {
    digest(algorithm, bytes) {
      const name = algorithm === "SHA-1" ? "sha1" : algorithm === "SHA-256" ? "sha256" : "sha512";
      const out = crypto.createHash(name).update(Buffer.from(bytes)).digest();
      return Promise.resolve(out.buffer.slice(out.byteOffset, out.byteOffset + out.length));
    },
  },
};
const U2 = hashPage.sandbox.UuidHashEngine;
const hashed = U2.hashText("hello", "SHA-1");
hashed.then((result) => {
  ok("the page's own SHA-1 of 'hello' is the reference digest", result.ok === true && result.hex === hexSha1, result.hex);
  ok("its Base64 output and its hex output compare identical",
    U2.compareHashes(result.hex, result.base64).equal === true, [result.hex, result.base64]);
  return U2.hashText("hello", "SHA-256").then((sha256) => {
    ok("so do the SHA-256 pair", sha256.ok === true && U2.compareHashes(sha256.hex, sha256.base64).equal === true);
    ok("but the SHA-1 and the SHA-256 of the same text do not match",
      U2.compareHashes(result.hex, sha256.hex).equal === false);
  });
}).catch((problem) => { ok("hashing through the stub crypto worked", false, String(problem && problem.message)); });

/* =================================================================== */
console.log("\n== qr-generator: the ceiling belongs to the level ==");
const Q = loadEngine("dev/qr-generator.html", "QR Code Model 2 encoder", "QRCodeEngine");
ok("the QR engine still loads and exports encode()", !!Q && typeof Q.encode === "function");
ok("the level ceilings are L 2,953 · M 2,331 · Q 1,663 · H 1,273",
  Q.maxBytesFor("L") === 2953 && Q.maxBytesFor("M") === 2331 && Q.maxBytesFor("Q") === 1663 && Q.maxBytesFor("H") === 1273,
  ["L", "M", "Q", "H"].map(l => l + "=" + Q.maxBytesFor(l)));

["L", "M", "Q", "H"].forEach((level) => {
  const ceiling = Q.maxBytesFor(level);
  const atLimit = Q.encode("a".repeat(ceiling), { level });
  ok(level + ": exactly " + ceiling + " bytes still encodes (version 40)", atLimit.ok === true && atLimit.version === 40, atLimit.error);
  const over = Q.encode("a".repeat(2954), { level });
  ok(level + ": 2,954 bytes is refused", over.ok === false, over);
  ok(level + ": the message names level " + level + " and its own ceiling of " + ceiling,
    new RegExp("At level " + level + " a QR code holds at most " + ceiling + " bytes").test(over.error.message) &&
    over.maxBytes === ceiling, over.error && over.error.message);
  if (level !== "L") {
    ok(level + ": and points at level L's " + 2953 + " bytes as the way to fit it",
      /level L holds up to 2953/.test(over.error.message) && /Lower the error correction to L/.test(over.error.hint), over.error);
  }
});
const atL = Q.encode("a".repeat(2954), { level: "L" });
ok("level L's own ceiling is the one it prints", /holds at most 2953 bytes/.test(atL.error.message) &&
  atL.maxBytes === 2953, atL.error.message);
ok("a version cap still reports the capacity of that version",
  /does not fit in version 5 at level L \(106 bytes\)/.test(Q.encode("a".repeat(300), { level: "L", maxVersion: 5 }).error.message),
  Q.encode("a".repeat(300), { level: "L", maxVersion: 5 }).error.message);
ok("a short payload is unaffected", Q.encode("hello", { level: "M" }).ok === true &&
  Q.encode("hello", { level: "M" }).size === 21);

const qrPage = bootPage("dev/qr-generator.html", { level: "H" });
const qrTool = qrPage.sandbox.initQrTool(qrPage.sandbox.document, qrPage.sandbox);
qrPage.nodes.level.value = "H";
qrPage.nodes.qrText.value = "a".repeat(3000);
qrTool.render();
ok("the served page refuses it and shows level H's ceiling beside the byte count",
  /1273 bytes/.test(textOf(qrPage.nodes.errMsg)) && textOf(qrPage.nodes.qrCapacity) === "1273 B",
  [textOf(qrPage.nodes.errMsg), textOf(qrPage.nodes.qrCapacity)]);
ok("the Level readout follows the selector, not the last successful code",
  textOf(qrPage.nodes.qrEcc) === "H", textOf(qrPage.nodes.qrEcc));
ok("the byte count is still on the card", textOf(qrPage.nodes.qrBytes) === "3000 B", textOf(qrPage.nodes.qrBytes));
qrPage.nodes.level.value = "L";
qrTool.render();
ok("switching to L re-reads the same text against L's ceiling",
  /At level L a QR code holds at most 2953 bytes/.test(textOf(qrPage.nodes.errMsg)) &&
  textOf(qrPage.nodes.qrCapacity) === "2953 B", [textOf(qrPage.nodes.errMsg), textOf(qrPage.nodes.qrCapacity)]);
qrPage.nodes.qrText.value = "hello";
qrTool.render();
ok("a payload that fits draws again and reports the version it used",
  /Version 1 · level L/.test(textOf(qrPage.nodes.statusText)) && textOf(qrPage.nodes.qrCapacity) === "17 B",
  [textOf(qrPage.nodes.statusText), textOf(qrPage.nodes.qrCapacity)]);
ok("the page prints the four ceilings a reader compares against",
  /2,953 bytes at L, 2,331 at M, 1,663 at Q and 1,273 at H/.test(read("dev/qr-generator.html")));

/* =================================================================== */
console.log("\n== the pages and the docs ==");
["dev/diff-checker.html", "dev/base64-url.html", "dev/uuid-hash.html", "dev/qr-generator.html"].forEach((file) => {
  const html = read(file);
  const inline = blocksOf(file).join("\n");
  ok(file + ": still one self-contained page", !/<link[^>]+rel="?stylesheet/i.test(html));
  ok(file + ": still no network call of its own",
    ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource"]
      .every(token => inline.indexOf(token) === -1));
});
const readme = read("README.md");
ok("README names this guard", /dev-diff-b64-uuid-qr-edges/.test(readme));
const testFiles = fs.readdirSync(path.join(ROOT, "tests")).filter(f => /\.test\.js$/.test(f));
const claimed = readme.match(/all (\d+) files, (\d+) tests/);
ok("README's file count is the tree's", !!claimed && Number(claimed[1]) === testFiles.length, [claimed && claimed[1], testFiles.length]);
ok("README's bold count line agrees", /(\d+) test files, (\d+) tests\.\*\*/.test(readme) &&
  Number(readme.match(/(\d+) test files, (\d+) tests\.\*\*/)[1]) === testFiles.length);
ok("this file is one of them", testFiles.indexOf("dev-diff-b64-uuid-qr-edges.test.js") !== -1);

setTimeout(() => {
  if (failures) {
    console.error("\n" + failures + " edge check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll four fixes hold (final newline, misplaced Base64 padding, unpadded detection, one hash verdict, per-level QR ceiling).");
}, 50);
