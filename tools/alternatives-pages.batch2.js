/* =====================================================================
   /alternatives/ — pages 5 to 7 (Base64, diff, image compression).
   Same shape as tools/alternatives-pages.data.js; see the header there
   for the rules every page follows.
   ===================================================================== */
"use strict";

const SECOND = [
  /* ------------------------------------------------------------------ */
  {
    slug: "base64-decode-without-upload",
    key: "base64encode.org & Base64.Guru",
    title: "Base64 Encode & Decode Without Uploading — UTF-8 Safe",
    desc: "Encode or decode Base64, Base64URL and percent-encoding in your browser, UTF-8 safe for Korean, Japanese and emoji, with no upload — and what a 100 MB upload box and a form POST really do.",
    keywords: "base64 decode without uploading, base64 encoder online, base64url decode, utf-8 base64, base64encode alternative, base64 guru alternative, decode base64 file in browser",
    eyebrow: "Alternatives · Base64 & URL encoding",
    h1: "Base64, encoded and decoded in the tab",
    lede: "Base64 is the format that carries the secrets: an authorization header, a JWT payload, the bytes of a file inside a JSON field. base64encode.org accepts a file up to 100 MB — through its server, deleted after the first download or 15 minutes idle — and Base64.Guru's decoder posts the whole string back to its server when you press Decode. AutoCat's encoder is the browser's own btoa/atob path with a UTF-8 layer, so Korean text, Japanese and emoji survive in both directions and nothing is uploaded.",
    badges: ["UTF-8 safe", "Base64URL", "Local file mode"],
    verdictHead: "For a big binary through a known site, the upload box is fine. For a token, a header or a name, keep it in the tab.",
    verdict: [
      "<b>base64encode.org</b> has the widest character-set catalogue of the three and a 100 MB upload path — a real convenience for a large file, with the file stored on their side until the first download or 15 minutes of inactivity.",
      "<b>Base64.Guru</b> is simple and has a loyal following, but its text decoder is a classic form: pressing Decode sends the full Base64 to its server and the answer comes back as a page. The December 2026 network tests found exactly that.",
      "<b>AutoCat</b> converts text both ways, adds Base64URL and percent-encoding, and reads a local file without a request. UTF-8 is handled explicitly, so a Korean name encodes and decodes to the same string instead of mojibake."
    ],
    cols: ["base64encode.org", "Base64.Guru", "AutoCat encoder"],
    rows: [
      ["Text encode / decode in the page", "Yes — live mode", "No — form POST to server", "Yes"],
      ["Upload required for a file", "Yes — up to 100 MB", "Yes", "No — local file mode"],
      ["How long a server keeps the file", "First download or 15 min", "Not stated on the page", "Never uploaded"],
      ["Base64URL (URL-safe) output", "Yes", "Yes", "Yes"],
      ["Percent-encoding (URL encode)", "No", "Separate tool", "Yes, in the same box"],
      ["Character sets beyond UTF-8", "30+ legacy sets", "Several", "UTF-8 only"],
      ["Line splitting for MIME (76 chars)", "Yes", "Yes", "No"],
      ["UTF-8 text survives round-trip", "Yes", "Yes", "Yes — Korean, Japanese, emoji"],
      ["Account required", "No", "No", "No"],
      ["Works with the network off", "Live mode only", "No", "Yes, once loaded"]
    ],
    strengthHead: "Where base64encode.org and Base64.Guru are still the better tool",
    strength: [
      "base64encode.org is a proper catalogue: thirty-odd character sets, line splitting at 76 characters for MIME, URL-safe mode, and a file path that takes 100 MB. If the job is to turn a Windows-1252 export or a GB18030 text file into Base64 for a legacy system, it is the only one of the three that knows what those encodings are, and the site is candid that files are deleted after the first download.",
      "Base64.Guru's strength is its neighbours: the same site explains the padding rules, the differences between standard and URL-safe alphabets, and the common “why does my decoded text look like garbage” mistake. As a teaching page around the box, it is clearer than most."
    ],
    limitsHead: "Where the box decides how much you trust the network",
    limits: [
      "A 100 MB upload limit reads as generosity, and for a large binary it is. For the everyday paste it is a different trade: the string in the box is often a credential — the payload half of a JWT, a Basic auth header, a key in a config field — and the page's default path is a request. base64encode.org's live mode keeps text local, but nothing on the page tells you which mode the Encode button will use until you read the options.",
      "Base64.Guru's decoder is the clearer failure: it is a form POST, so the whole string is sent even when the string is a token. The December 2026 measurement that pasted a unique marker into 31 decoders found Base64.Guru and ConvertString sending the full text, and the other 26 tools decoding in the page. A tool that sends by design is not a scandal — it is just the wrong place for the string you were given."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The encoder and the three pages a Base64 string usually leads to.",
    tools: [
      ["Base64 & URL Encoder", "Standard Base64, Base64URL and percent-encoding both ways, UTF-8 safe, with a local file mode for binaries.", "Open /dev/base64-url.html"],
      ["JWT decoder", "Decode the token whose payload you were about to Base64-decode by hand.", "Open /dev/jwt-decoder.html"],
      ["Hash & UUID", "SHA-1/256/512 of a string in the page when you need to compare digests.", "Open /dev/uuid-hash.html"],
      ["JSON formatter", "Pretty-print the JSON that had the Base64 field in it.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the text or pick the file", "Text goes in the box; a file is read with the browser's File API and never leaves the tab. The mode bar switches between encode, decode, Base64URL and percent-encoding."],
      ["Check the direction", "The UTF-8 layer is why a Korean name round-trips. If you paste a Base64URL string, the page accepts - and _ as well as + and /, and tolerates missing padding."],
      ["Copy the result", "Output is plain text with a copy button. Nothing is stored, so closing the tab is the delete."]
    ],
    stripTitle: "autocat · base64 · what leaves the tab",
    strip: [
      ["Raw text or file bytes sent", "0", "ok"],
      ["Server-side copy or cache", "0", "ok"],
      ["Base64 + Base64URL + URL", "all three", ""],
      ["Line splitting (MIME 76)", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Base64: questions people actually ask",
    faq: [
      ["Is Base64 encryption?", "No. It is an encoding: anyone can decode it with the same table, and it is meant to carry bytes through text-only channels. Treat a Base64 string as readable — which is exactly why the page you decode it on should not need a server to do it."],
      ["Why does btoa throw on Korean text or emoji?", "btoa takes one byte per character. Korean, Japanese and emoji are multi-byte in UTF-8, so btoa sees characters above 0xFF and throws. AutoCat encodes to UTF-8 bytes first and then to Base64, which is the same fix every correct implementation uses."],
      ["What is the difference between Base64 and Base64URL?", "Three characters: + becomes -, / becomes _, and the = padding is usually dropped, so the string can sit in a URL or a filename. It is the same bytes; JWT uses Base64URL for its header, payload and signature."],
      ["Can I encode a whole file?", "Yes, in the local file mode — a few megabytes are instant, and the practical ceiling is the tab's memory rather than a server's upload limit. Nothing is posted, so there is no 15-minute deletion window to think about."],
      ["Why does decoded text come out as garbage?", "Usually the bytes were never UTF-8: Windows-1252, GB18030 or Shift-JIS text Base64-encoded still decodes to those bytes, and a UTF-8 decoder shows replacement characters. AutoCat decodes UTF-8; for a legacy encoding, use base64encode.org's character-set list."]
    ],
    sources: [
      ["base64encode.org — 100 MB file limit, deletion after download or 15 minutes, live mode", "https://www.base64encode.org/"],
      ["A December 2026 network test of Base64 and JWT decoders (Base64.Guru sends the full text)", "https://nativeconvert.com/blog/do-json-formatters-and-jwt-decoders-send-your-data"],
      ["AutoCat — Base64 & URL Encoder / Decoder", "https://autocatsol.com/dev/base64-url.html"]
    ],
    finePrint: "Competitor behaviour was read on 12 December 2026; a site can change its form or its retention window without notice, so check before pasting anything you would not send. The browser's own encoding rules (RFC 4648) do not change."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "diff-checker-online",
    key: "Diffchecker",
    title: "Diff Checker Online — Compare Two Texts Free, No Upload",
    desc: "Compare two texts, drafts or code files line by line in your browser: added, removed and changed words highlighted, ignore case and whitespace options, no account and no upload.",
    keywords: "diff checker online, compare two texts, text diff tool free, diffchecker alternative, compare files line by line, diff tool no upload, word level diff",
    eyebrow: "Alternatives · Diff",
    h1: "Two versions of the same text, compared in the tab",
    lede: "Diffchecker is the tool most people reach for and its free tier is genuinely good: side-by-side comparison with no file-size limit and no sign-up. The parts that cost are the unified view and real-time editing, both capped at five tries a month on the free plan, and the offline mode lives in the paid desktop app. AutoCat's diff checker compares two texts in the page with line and word-level highlighting, ignore-case and ignore-whitespace switches, and no account at all.",
    badges: ["No account", "Word-level diff", "Ignore whitespace"],
    verdictHead: "For a quick two-text comparison, both work. For a document you cannot paste into a service, only one of them can be the answer.",
    verdict: [
      "<b>Diffchecker</b> is the most polished free diff on the web: side-by-side is always free, there is no file-size limit, and it compares PDF, Word, Excel and images as well as text. Unified view and the real-time editor are five tries a month until you pay.",
      "<b>AutoCat</b> compares two blocks of text with line and word-level highlighting, ignore-case and ignore-whitespace options, and a change count — in the page, with no account, and still working with the network off.",
      "Neither needs a login for the basic job. The difference is whether the document is ever on someone else's disk, and whether “free” means every view or the first five of the month."
    ],
    cols: ["Diffchecker (free)", "AutoCat diff checker"],
    rows: [
      ["Side-by-side view", "Free, always", "Free"],
      ["Unified view", "5 tries per month", "Not offered"],
      ["Real-time editing", "5 tries per month", "Not offered"],
      ["Word-level highlighting", "Free to try, unlimited on Pro", "Free"],
      ["Document types compared", "Text, PDF, Word, Excel and images — 5 kinds", "Text only"],
      ["Line-level highlighting", "Free", "Free"],
      ["File-size limit", "None stated for text", "None from the tool — tab memory"],
      ["Compare PDF, Word, Excel, images", "Yes", "Text only"],
      ["Ignore case / whitespace", "Pro", "Free"],
      ["Saved comparisons and share links", "Account required", "None — nothing is stored"],
      ["Fully offline", "Desktop app (paid)", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Diffchecker is still the better tool",
    strength: [
      "Diffchecker compares documents, not just text: two PDFs page by page, two Word files, two spreadsheets cell by cell, two images. Anyone who has had to prove what changed between two versions of a contract knows that is a different and much harder job than diffing two text boxes, and no page on this site does it.",
      "Its merge view, syntax highlighting and shareable comparison links are workflow features, not decoration: a diff you can send to a colleague, with the changed hunks already collapsed, is how a review happens. The desktop app also runs the same comparison entirely offline, which is the right answer for client data if you are going to pay for one."
    ],
    limitsHead: "Where five tries a month changes the answer",
    limits: [
      "The free plan's limits are on the two views people actually want. Side-by-side stays free, but unified view — the format every code review tool uses — and real-time editing are five tries a month each. That is enough to evaluate the feature and not enough to work in, and it is the kind of counter you discover mid-task.",
      "The offline story is the second thing to read carefully. Diffchecker's own answer is that the comparison runs in your browser and stays private unless you save and share it — true of the free page, and still a page on their site. Fully offline is the paid desktop app. If the requirement is “this contract never leaves the machine”, the free web tier does not meet it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The diff, plus the two tools that usually bracket it.",
    tools: [
      ["Diff Checker", "Two texts side by side, added and removed lines highlighted word by word, with ignore-case and ignore-whitespace switches.", "Open /dev/diff-checker.html"],
      ["JSON formatter", "Format both JSON versions first; a diff of pretty-printed JSON is readable, a diff of minified JSON is one line of noise.", "Open /dev/json-formatter.html"],
      ["Word counter", "Character and word counts for both versions when you need to say how much changed, not just what.", "Open /dev/word-counter.html"],
      ["Markdown preview", "Render both drafts before comparing what a reader will actually see.", "Open /dev/markdown-preview.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the two versions", "Left is the original, right is the revision. The tool highlights added, removed and changed lines, then the changed words inside those lines."],
      ["Set the two switches", "Ignore case for a pass that changed capitalisation, ignore whitespace for a reformat. Both are free here; neither changes what is shown, only what counts as a change."],
      ["Read the count, then the hunks", "The header says how many lines differ. Long unchanged stretches collapse, so the comparison is the part that moved."]
    ],
    stripTitle: "autocat · diff checker · what leaves the tab",
    strip: [
      ["Either version sent anywhere", "0", "ok"],
      ["Comparison runs", "unlimited", "ok"],
      ["Unified view", "not offered", "off"],
      ["Compare PDF / Word / Excel", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Comparing two texts: questions",
    faq: [
      ["Is Diffchecker free for everything?", "No. Side-by-side comparison is free with no file-size limit, but unified view and real-time editing are five tries per month on the free plan, and features such as word-level highlighting and ignore-whitespace sit in Pro. The pricing page lists the matrix."],
      ["Can I compare two PDFs here?", "No. AutoCat's diff compares text. To compare two PDFs, first extract the text — or use Diffchecker, which compares the documents themselves. Pasting an extracted contract into a text diff is fine when the extraction kept the line breaks."],
      ["What does ignoring whitespace actually ignore?", "Leading and trailing spaces, repeated spaces, tabs and line-ending differences. It does not ignore punctuation or case — that is the other switch — and it does not normalise Unicode look-alikes such as a non-breaking space."],
      ["Why is the word-level highlight useful?", "A line-level diff marks a whole paragraph as changed when one word moved. Word-level highlighting points at the word, which is what you want when reviewing an edit rather than a code change."],
      ["Does the page work offline?", "Yes, once loaded. The comparison is computed in the tab, so switching the network off changes nothing — and nothing was sent while it was on."]
    ],
    sources: [
      ["Diffchecker — pricing matrix (unified view and real-time editing: 5 tries/month)", "https://www.diffchecker.com/pricing/"],
      ["Diffchecker — free text comparison, no file-size limit", "https://www.diffchecker.com/"],
      ["AutoCat — Diff Checker", "https://autocatsol.com/dev/diff-checker.html"]
    ],
    finePrint: "Free-plan limits were read on 12 December 2026. A “no file-size limit” claim is the vendor's own wording; browsers still slow down on very large inputs, and the tab-based tool on this site is bounded by memory."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "image-compressor-no-upload",
    key: "TinyPNG & iLoveIMG",
    title: "Compress Images Without Uploading — JPG, PNG, WebP, Free",
    desc: "Shrink and resize JPG, PNG and WebP photos in your browser, see the exact before and after bytes, and compare with TinyPNG's 20 images of 5 MB and iLoveIMG's 30 files of 200 MB free caps.",
    keywords: "image compressor no upload, compress jpg without uploading, reduce image size online free, tinypng alternative, iloveimg alternative, compress png in browser, resize photo offline",
    eyebrow: "Alternatives · Images",
    h1: "Shrink the photo where it already sits",
    lede: "TinyPNG's free web tool takes 20 images per session, 5 MB each, and three format conversions; iLoveIMG's free plan takes 30 files and 200 MB per task and deletes them within two hours. Both are good at what they do. AutoCat's compressor reads the photo with the browser's File API, redraws it on a canvas at the quality and size you choose, and shows the exact bytes before and after — no upload, no session counter.",
    badges: ["No upload", "Exact byte counts", "JPG · PNG · WebP"],
    verdictHead: "For a palette-perfect PNG, TinyPNG's encoder still wins. For a phone photo that has to be 400 KB, the tab is faster than a 5 MB limit.",
    verdict: [
      "<b>TinyPNG</b> is the best-known compressor for a reason: its quantiser makes PNGs dramatically smaller with little visible change. The free web tier is 20 images per session at 5 MB each, with ads and three free conversions.",
      "<b>iLoveIMG</b> is roomier on paper — 30 files and 200 MB per task for compress — and adds upscaling, background removal and format conversion, most of it behind the paid plan or a 6 MB AI cap.",
      "<b>AutoCat</b> gives you a quality slider, a target width and the exact before/after weight for every file. A 12 MB phone photo is not rejected by a 5 MB rule; it is redrawn at the size you asked for."
    ],
    cols: ["TinyPNG (free web)", "iLoveIMG (free)", "AutoCat compressor"],
    rows: [
      ["Images per free task", "20 per session", "30 per task", "No counter"],
      ["File size per image", "5 MB", "200 MB per task", "No fixed cap — tab memory"],
      ["Where the image is processed", "Their server", "Their server", "Your tab, on a canvas"],
      ["Server keeps the file", "Per their policy, briefly", "Deleted within 2 hours", "Never uploaded"],
      ["Choose output quality", "No — automatic", "Limited on free", "Yes — slider"],
      ["Choose output width", "No (Pro conversion)", "Yes — resize tool", "Yes"],
      ["Exact before/after bytes", "Yes", "Yes", "Yes — per file"],
      ["AVIF / JPEG XL output", "Yes", "No", "No"],
      ["Background removal, upscaling", "Separate tools (paid)", "Yes, 6 MB cap on free", "No"],
      ["Account required", "No", "No", "No"],
      ["Works with the network off", "No", "No", "Yes, once loaded"]
    ],
    strengthHead: "Where TinyPNG and iLoveIMG are still the better tool",
    strength: [
      "TinyPNG's encoder is not a canvas re-encode: it quantises the colour palette and rebuilds the PNG, which is why a 1.2 MB screenshot can come back at 180 KB with no visible change. A browser canvas keeps 8-bit RGBA, so for PNG the honest result of a canvas pass is often a bigger file. If the job is a PNG that must stay a PNG and must be as small as possible, TinyPNG is the right tool and this page says so.",
      "iLoveIMG is a suite: convert between formats, upscale a small image, remove a background, crop, watermark, all on the same uploaded batch. Its free 30 files at 200 MB per task is generous for a product shoot, and the files are deleted within two hours by its own security page."
    ],
    limitsHead: "Where the numbers decide the job",
    limits: [
      "The caps are the story. A modern phone photo is 4–8 MB, so a 5 MB per-image rule rejects some of the photos people most want to compress, and TinyPNG's free session stops at 20 files. iLoveIMG's free compress is better at 200 MB per task, but the interesting tools around it — upscale, background removal — sit at a 6 MB cap on the free plan.",
      "Both products put the photo on a server. Their retention answers are reasonable and short — iLoveIMG says files are deleted within two hours — but a photo can carry a face, a document, a location in its EXIF, and a two-hour window is a decision someone else made about your file. A canvas in your own tab has no window at all."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The compressor and the two tools that follow a compressed image.",
    tools: [
      ["Image Compressor", "Pick quality and width, see the exact before and after bytes, download — JPG, PNG or WebP, all on a canvas in the tab.", "Open /dev/image-compressor.html"],
      ["QR code generator", "Turn the link you just made a small image for into a code, offline.", "Open /dev/qr-generator.html"],
      ["PDF merge", "Put the compressed images into one PDF without uploading them either.", "Open /dev/pdf-merge.html"],
      ["Colour converter", "Read the hex or RGB of a colour picked from the photo.", "Open /dev/color-converter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Drop the image", "The file is read in the tab. Its dimensions and weight appear before you change anything, so you know what you are starting from."],
      ["Set quality and width", "Lower quality for a photo that will be seen on a phone; lower width when the file only has to be 1200 px wide. The estimate updates as you move the slider."],
      ["Download and compare", "The result shows the exact saved bytes and percentage. If a PNG grew, that is the canvas being honest — resize it or take the PNG to a quantiser like TinyPNG."]
    ],
    stripTitle: "autocat · image compressor · what leaves the tab",
    strip: [
      ["Image bytes uploaded", "0", "ok"],
      ["Server-side copy", "0", "ok"],
      ["Images per session", "unlimited", "ok"],
      ["Before/after bytes shown", "exact, per file", ""],
      ["AVIF / background removal", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Compressing an image without uploading it: questions",
    faq: [
      ["Can a browser really compress a photo without uploading it?", "Yes. The browser can decode the image, draw it on a canvas at a new size, and encode it again at the quality you choose — all in memory. The result is a new file you download. Nothing is posted, and the tool keeps working with the network off."],
      ["Why did my PNG get bigger?", "A canvas re-encode writes a full 8-bit RGBA PNG, losing the palette tricks a dedicated PNG optimiser uses. For screenshots and flat graphics, TinyPNG's quantiser will beat it. Resizing the image down, or converting to WebP where the receiver supports it, is the fix on this side."],
      ["Does compressing remove EXIF data such as GPS?", "A canvas re-encode does not copy the original metadata, so the output normally has no EXIF, including location. That is a side effect worth knowing: it is good for privacy and bad if you needed the camera data."],
      ["What about HEIC photos from an iPhone?", "Most browsers cannot decode HEIC on a canvas, so a HEIC file will not open here. Export it as JPG from the phone first, or use iLoveIMG, which accepts HEIC."],
      ["Is there a limit on how many images I can do?", "No counter. Each image is processed in memory one after another, so the practical limit is the tab's memory and your patience — close other heavy tabs for a large batch."]
    ],
    sources: [
      ["TinyPNG — free web tier: 20 images per session, 5 MB each, 3 conversions", "https://tinypng.com/compress"],
      ["iLoveIMG — pricing page: 30 files and 200 MB per task on the free plan", "https://www.iloveimg.com/pricing"],
      ["AutoCat — Image Compressor", "https://autocatsol.com/dev/image-compressor.html"]
    ],
    finePrint: "Free-tier numbers were read on 12 December 2026. Compression results depend on the image: a photo already optimised may shrink by a few per cent, a screenshot can shrink by an order of magnitude — with a canvas or with any other tool."
  }
];

module.exports = { SECOND };
