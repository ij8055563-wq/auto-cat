/* The ToolPilot listing badge lives on /about.html, not on the home page: the
   backlink bot reads that URL and the home page is too heavy for its fetch limit. */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
let failures = 0;
function ok(name, pass, detail) {
  if (pass) return;
  failures += 1;
  console.error("FAIL  " + name + (detail === undefined ? "" : "  -> " + JSON.stringify(detail)));
}

const about = fs.readFileSync(path.join(ROOT, "about.html"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "legal.css"), "utf8");

/* ---------------- the badge itself ---------------- */
ok("about.html links ToolPilot", about.indexOf('<a href="https://www.toolpilot.ai" target="_blank" rel="noopener">') !== -1);
ok("the link opens in a new tab without handing over the opener", about.indexOf('target="_blank" rel="noopener"') !== -1);
ok("the link carries the official badge art", about.indexOf('src="https://www.toolpilot.ai/cdn/shop/files/f-b.png"') !== -1);
ok("the badge has alt text", /alt="Featured on ToolPilot"/.test(about));
ok("the badge declares its box so the strip cannot jump", about.indexOf('width="300" height="66"') !== -1);
ok("the badge loads lazily", about.indexOf('loading="lazy"') !== -1);
ok("the badge sits in the trust strip", /<div class="lg-trust">\s*<span>Listed on<\/span>\s*<a href="https:\/\/www\.toolpilot\.ai"/.test(about));
ok("the trust strip sits above the back link", about.indexOf('<div class="lg-trust">') < about.indexOf('<a class="lg-back"'));

/* ---------------- the styles it needs ---------------- */
ok("legal.css styles the trust strip", css.indexOf(".lg-trust{") !== -1);
ok("the strip wraps on a phone", css.indexOf(".lg-trust{display:flex;flex-wrap:wrap;") !== -1);
ok("the badge never overflows its column", css.indexOf(".lg-trust img{display:block;width:auto;height:34px;max-width:100%}") !== -1);
ok("a narrower phone gets a smaller badge", css.indexOf("@media (max-width:520px){.lg-trust img{height:28px}}") !== -1);

/* ---------------- the page stays light enough for the bot ---------------- */
const kb = fs.statSync(path.join(ROOT, "about.html")).size / 1024;
ok("about.html is under 20 KB", kb < 20, kb.toFixed(1));

/* ---------------- nothing else got disturbed ---------------- */
ok("the AdSense tag is gone", about.indexOf("ca-pub-5516996710274122") === -1 && about.indexOf("adsbygoogle") === -1);
ok("the About sections all survive", ["#what", "#who", "#how", "#money", "#rules", "#contact", "#disclaimer"]
  .every((id) => about.indexOf('id="' + id.slice(1) + '"') !== -1));

if (failures) {
  console.error("\n" + failures + " About badge check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll About badge checks passed.");
