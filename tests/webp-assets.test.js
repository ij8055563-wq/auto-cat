/* Wave 1 speed work (2026-12-08): the home page's 23.4 MB of PNG art is served as
   WebP derivatives, with the originals kept only for og:image, the Twitter card and
   the "save the meme" download link. These checks hold that in place. */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
let failures = 0;
function ok(name, pass, detail) {
  if (pass) return;
  failures += 1;
  console.error("FAIL  " + name + (detail === undefined ? "" : "  -> " + JSON.stringify(detail)));
}
function check(name, actual, expected) { ok(name + " -> " + JSON.stringify(expected), actual === expected, actual); }

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

const MEMES = ["autocat_meme_01", "autocat_meme_02", "autocat_meme_03", "autocat_meme_04", "autocat_meme_05", "autocat_meme_06", "autocat_meme_07",
  "autocat_meme_08", "autocat_meme_09", "autocat_meme_10", "autocat_meme_11", "autocat_meme_12", "autocat_meme_13",
  "autocat_react_gm", "autocat_react_hodl", "autocat_react_lfg", "autocat_react_ship"];

function size(file) {
  try { return fs.statSync(path.join(ROOT, file)).size; } catch (e) { return -1; }
}
function isWebp(file) {
  const b = fs.readFileSync(path.join(ROOT, file));
  return b.length > 16 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP";
}

/* ---------------- 1 · the derivative files exist and are really WebP ---------------- */
["96", "320", "480", "960"].forEach((w) => {
  const f = "autocat_logo-" + w + ".webp";
  ok(f + " exists", size(f) > 0);
  ok(f + " is a WebP file", size(f) > 0 && isWebp(f));
});
ok("the 320px logo is under 25 KB", size("autocat_logo-320.webp") > 0 && size("autocat_logo-320.webp") < 25 * 1024, size("autocat_logo-320.webp"));
ok("the 480px logo is under 40 KB", size("autocat_logo-480.webp") > 0 && size("autocat_logo-480.webp") < 40 * 1024, size("autocat_logo-480.webp"));
ok("the logo drops at least 98% of its bytes", size("autocat_logo-320.webp") < size("autocat_logo.png") * 0.02,
  [size("autocat_logo-320.webp"), size("autocat_logo.png")]);

let pngTotal = 0, webp480Total = 0, webp960Total = 0;
MEMES.forEach((base) => {
  ["480", "960"].forEach((w) => {
    const f = base + "-" + w + ".webp";
    ok(f + " exists", size(f) > 0);
    ok(f + " is a WebP file", size(f) > 0 && isWebp(f));
    ok(f + " is lighter than its PNG", size(f) > 0 && size(f) < size(base + ".png"), [size(f), size(base + ".png")]);
  });
  pngTotal += size(base + ".png");
  webp480Total += size(base + "-480.webp");
  webp960Total += size(base + "-960.webp");
});
ok("the 17 memes drop at least 95% at 480w", webp480Total < pngTotal * 0.05, [webp480Total, pngTotal]);
ok("the 17 memes drop at least 90% at 960w", webp960Total < pngTotal * 0.1, [webp960Total, pngTotal]);
ok("the whole 480w meme set is under 700 KB", webp480Total < 700 * 1024, webp480Total);

/* ---------------- 2 · the page points at them ---------------- */
check("no img still loads the 1.1 MB logo PNG", (html.match(/src="autocat_logo\.png"/g) || []).length, 0);
ok("the nav logo takes the 96px file", html.indexOf('<img src="autocat_logo-96.webp" width="38" height="38" alt="AutoCat logo"') !== -1);
ok("the footer logo takes the 96px file", html.indexOf('<img src="autocat_logo-96.webp" width="40" height="40" alt="AutoCat logo"') !== -1);
ok("the night-shift mascot takes the 320px file", html.indexOf('id="shiftCat" src="autocat_logo-320.webp"') !== -1);

const hero = (html.match(/<img class="hero-logo"[^>]*>/) || [""])[0];
ok("the hero logo is found", hero.length > 0);
ok("the hero logo is a 480px WebP", hero.indexOf('src="autocat_logo-480.webp"') !== -1, hero);
ok("the hero logo offers 320/480/960 candidates", hero.indexOf('srcset="autocat_logo-320.webp 320w, autocat_logo-480.webp 480w, autocat_logo-960.webp 960w"') !== -1, hero);
ok("the hero logo declares its display width", hero.indexOf('sizes="(max-width:620px) 52vw, (max-width:1050px) 300px, 380px"') !== -1, hero);
ok("the hero logo carries width and height", hero.indexOf('width="480" height="480"') !== -1, hero);
ok("the hero logo is the page's highest priority image", hero.indexOf('fetchpriority="high"') !== -1, hero);

ok("the head preloads the responsive logo",
  html.indexOf('<link rel="preload" as="image" type="image/webp" imagesrcset="autocat_logo-320.webp 320w, autocat_logo-480.webp 480w, autocat_logo-960.webp 960w"') !== -1);

const sources = html.match(/<source type="image\/webp" srcset="[^"]+"/g) || [];
check("one WebP source per meme", sources.length, 17);
MEMES.forEach((base) => {
  ok("the " + base + " picture offers WebP at 480 and 960",
    html.indexOf('<source type="image/webp" srcset="' + base + '-480.webp 480w, ' + base + '-960.webp 960w"') !== -1);
});
ok("every WebP source carries its own sizes", (html.match(/<source type="image\/webp"[^>]*sizes="\(max-width:620px\) 100vw/g) || []).length === 17);

/* the PNG fallback the old browsers and the download button still use */
check("the meme fallback stays a PNG", (html.match(/<img src="autocat_(?:meme|react)_[a-z0-9]+\.png"/g) || []).length, 17);

/* ---------------- 3 · the social card keeps what crawlers need ---------------- */
ok("og:image stays a PNG (the 1200x630 share card)", html.indexOf('<meta property="og:image" content="https://autocatsol.com/og/autocat-og.png">') !== -1);
ok("twitter:image stays a PNG (the 1200x630 share card)", html.indexOf('<meta name="twitter:image" content="https://autocatsol.com/og/autocat-og.png">') !== -1);
ok("the JSON-LD logo stays the PNG", html.indexOf('"logo": "https://autocatsol.com/autocat_logo.png"') !== -1);
ok("the original PNGs are still in the repo for og:image and downloads",
  MEMES.every((b) => size(b + ".png") > 0) && size("autocat_logo.png") > 0);

/* the meme download link still hands out the full-resolution PNG */
ok("the Cat image download still points at the PNG", html.indexOf('href="autocat_meme_01.png"') !== -1);

/* ---------------- 4 · what a first screen now weighs ---------------- */
const firstScreen = size("autocat_logo-320.webp");
ok("the first-screen art is under 40 KB", firstScreen < 40 * 1024, firstScreen);

if (failures) {
  console.error("\n" + failures + " WebP asset check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll WebP asset checks passed.");
