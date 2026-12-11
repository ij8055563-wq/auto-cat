/* =====================================================================
   Editorial data for the /alternatives/ cluster — ten "free alternative"
   pages for the jobs where the tool people already know asks them to
   upload the thing they are working on.

   Why this cluster exists beside /compare/ and /dev/:
     /dev/  is the tool. A visitor who has not decided yet does not type
            into a tool page; they search "merge pdf without uploading".
     /compare/ is Solana: bots, wallets, charts, contract risk.
     Here the searcher is a developer, an office worker or a student with
     one job to finish — a PDF to merge, a JWT to read, a photo to shrink —
     and the question is where the file goes, not which desk to trade on.

   Every page therefore compares on the same four axes and nothing else:
     · whether the work needs an upload at all,
     · the free tier's real cap, in the vendor's own numbers,
     · whether an account is asked for,
     · whether the page still works with the network off.

   Rules for this copy (checked in tests/alternatives-pages.test.js):
     · Competitor numbers are the vendor's published free-tier caps, read
       on LAST_CHECKED, and each page prints where it read them.
     · No competitor is called bad; each page has a section that says what
       the other tool does better.
     · Everything AutoCat claims is a tool that opens on autocatsol.com.
     · No price is quoted for a competitor's paid plan: plans move, and the
       free cap is the number a reader is deciding against.
   ===================================================================== */
"use strict";

/* Three dates, kept apart on purpose: LAST_CHECKED is what the reader is
   told the competitor numbers were read on; TODAY is the day the cluster
   was first published; MODIFIED is the day this data last changed and is
   what dateModified and the sitemap's lastmod report. */
const LAST_CHECKED = "12 December 2026";
const TODAY = "2026-12-12";
const MODIFIED = "2026-12-12";

const FIRST = [
  /* ------------------------------------------------------------------ */
  {
    slug: "pdf-merge-without-upload",
    key: "Smallpdf & iLovePDF",
    title: "Merge PDFs Without Uploading Them — Free, No Sign-Up",
    desc: "Merge or split PDFs in your browser with no upload, no account and no watermark, and see how the free caps at Smallpdf (2 tasks a day, 5 MB) and iLovePDF (25 files, 100 MB) compare.",
    keywords: "merge pdf without uploading, merge pdf offline, free pdf merger no sign up, smallpdf alternative, ilovepdf alternative, split pdf in browser, pdf merge no watermark",
    eyebrow: "Alternatives · PDF merge",
    h1: "Merge PDFs without handing the file to a server",
    lede: "Smallpdf gives a non-registered visitor two tasks a day and 5 MB per file; iLovePDF merges up to 25 files of up to 100 MB on its free plan. Both are good products, and both mean your contract, payslip or medical scan leaves your machine. AutoCat's PDF Merge & Split does the same merge inside your tab with a PDF library served from the same site, so the only copy of the file is the one on your disk.",
    badges: ["Files stay in the tab", "No account", "No watermark"],
    verdictHead: "Keep the tool you know for OCR and Office conversion. Use the tab for a merge you would rather not upload.",
    verdict: [
      "<b>Smallpdf</b> is the cleaner interface and its free tier is a real product — two tasks per day, 5 MB files, no sign-up — but 5 MB excludes most phone scans and the second task ends the day.",
      "<b>iLovePDF</b> is the roomiest free merge: 25 files up to 100 MB per file, no daily counter published. The file still goes to their servers, and the free plan is fenced per task (compress 2 files, Office conversions 1 file at 15 MB).",
      "<b>AutoCat</b> merges, extracts a page range and splits every page into a ZIP with pdf-lib running locally. No task counter, no size rule from us — the ceiling is your device's memory."
    ],
    cols: ["Smallpdf (free)", "iLovePDF (free)", "AutoCat PDF merge"],
    rows: [
      ["Where the file is processed", "Their server", "Their server", "Your browser tab"],
      ["Upload required", "Yes", "Yes", "No — read with the File API"],
      ["Free task cap", "2 tasks per day", "25 files per merge task", "None from the tool"],
      ["Free file-size cap", "5 MB per file", "100 MB per file (merge)", "No fixed cap — tab memory"],
      ["Account for the free tier", "Not required", "Not required", "Never asked"],
      ["Watermark on the result", "No", "No", "No"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Pages keep their own size", "Yes", "Yes", "Yes — A4 and Letter can mix"],
      ["Bookmarks and form fields survive", "Yes", "Yes", "No — pages only"],
      ["Can convert or OCR a scan", "Yes (paid tiers)", "Yes (OCR conversions paid)", "No — merge and split only"]
    ],
    strengthHead: "Where Smallpdf and iLovePDF are still the better tool",
    strength: [
      "A PDF is not always a PDF. If the job is a scanned invoice that has to become a Word file, a spreadsheet export, a compressed 30 MB deck or a signed copy, both of these products do it and AutoCat does not. Their engines are built for conversion, OCR and repair — the long tail of a document workflow — and the free tiers are generous enough to finish one document.",
      "iLovePDF's free merge in particular is not a demo: 25 files at up to 100 MB each covers a semester of scans in one pass, and the interface explains each tool's own limits before you commit. Smallpdf's advantage is the opposite one — everything in one clean place, with a 5 MB cap that is fine for a two-page letter."
    ],
    limitsHead: "Where that design puts the file",
    limits: [
      "Both products work by upload: the file travels to a server, is processed there, and comes back as a download. Their policies say the copy is deleted after a short window — iLovePDF's security page talks in hours — but “deleted later” is a different promise from “never sent”, and it is not a promise you can verify from your side of the connection.",
      "The free caps also decide the wrong thing for a one-off job. A 6 MB scan fails on Smallpdf's free tier before the second page is added, and a 130 MB merged report fails on iLovePDF's 100 MB per-file rule. Neither is a reason to pay for a month; both are a reason to do the merge where the file already is."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "One tool does the merge, and three more finish the job around it — all in the same tab, all free.",
    tools: [
      ["PDF Merge & Split", "Drop several PDFs, reorder them with the arrows, read each file's page count, then merge into one download.", "Open /dev/pdf-merge.html"],
      ["Extract a page range", "Type 1-3, 5, 8- and get a new PDF holding only those pages, in the order you typed.", "Same page, second tab"],
      ["Split every page", "One PDF per page, packed into a single ZIP your file manager opens as a folder.", "Same page, third tab"],
      ["Image compressor", "Shrink the JPG or PNG that goes inside the report before it becomes a 12 MB PDF.", "Open /dev/image-compressor.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Open the tool and drop the files", "Go to autocatsol.com/dev/pdf-merge.html. The PDF engine is served from the site's own /vendor/ folder, so no CDN gets a look at the file either."],
      ["Put the pages in order", "Every file shows its page count before you merge. Use the arrows; a merge is a concatenation, so the order you see is the order in the result."],
      ["Download the one file", "The result comes back as a blob URL in the same tab. Nothing was posted; if you switch the network off after the page loads, the merge still works."]
    ],
    stripTitle: "autocat · pdf merge · what leaves the tab",
    strip: [
      ["PDF bytes uploaded", "0", "ok"],
      ["Server-side copies", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Fixed page or size limit", "none — tab memory", ""],
      ["Library source", "/vendor/pdf-lib.min.js (MIT)", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Merging a PDF without uploading it: questions",
    faq: [
      ["Can a browser really merge PDFs without a server?", "Yes. A PDF is a structured file, and the browser can read it into memory and rewrite the page tree with a JavaScript PDF library. AutoCat serves that library from its own /vendor/ folder, so the work happens in the tab and the result is handed back as a download. No upload request is made."],
      ["What is the real size limit, then?", "Your device's memory. A few hundred pages of ordinary office documents merge in a second or two. A scanned book of several hundred megabytes can make a phone run out of memory — close other heavy tabs and merge in batches if that happens. The tool sets no cap of its own."],
      ["Does merging keep bookmarks, links and fillable forms?", "Pages arrive with their text, images, vectors and annotations, and each keeps its own page size. Document-level features do not survive: the outline, an AcroForm with fillable fields, JavaScript actions and named destinations are not carried into the merged file."],
      ["My PDF asks for a password. Why does the tool refuse it?", "An encrypted PDF has to be unlocked before its pages can be read, and this page does not ask for a password or try to break the encryption. Open the file in your reader, save or export a copy without the password, and add that copy."],
      ["Is this a replacement for Smallpdf or iLovePDF?", "For merge, extract and split, yes — with no daily task limit and no upload. For OCR, Office conversion, compression or signing, no. Those are conversion engines, and they are the reason to keep one of those products for that kind of document."]
    ],
    sources: [
      ["Smallpdf — free plan: 2 conversions per day, limited tools", "https://smallpdf.com/support"],
      ["iLovePDF — free plan limits per task (merge 25 files / 100 MB)", "https://www.ilovepdf.com/pricing"],
      ["AutoCat — PDF Merge & Split (the tool this page links)", "https://autocatsol.com/dev/pdf-merge.html"]
    ],
    finePrint: "Vendor caps are the ones each product published for its free tier, read on 12 December 2026; free tiers change without notice, so check the vendor's own page before you rely on a number here. AutoCat's column describes the tool on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "json-formatter-no-upload",
    key: "JSONFormatter.org & JSONLint",
    title: "JSON Formatter With No Upload — Private, Offline, Free",
    desc: "Format, validate, minify and sort JSON in your browser with line and column errors and no account — and why JSONFormatter.org's Save Online and JSONLint's ad stack are the parts to check.",
    keywords: "json formatter no upload, private json formatter, json validator offline, jsonformatter alternative, jsonlint alternative, format json without uploading, json formatter no sign up",
    eyebrow: "Alternatives · JSON",
    h1: "A JSON formatter that never asks where your data goes",
    lede: "JSON is the format people paste secrets into by accident: an API response with an authorization header, a config export with a database password. The big free formatters do the formatting in the page — and then put the interesting part somewhere else. JSONFormatter.org's Save Online stores the document on its server and an anonymous save is public by its own FAQ; JSONLint, in a December 2026 network test, reached 112 third-party domains on a single visit. AutoCat's formatter is one HTML file with no save button and no upload path.",
    badges: ["No upload path", "Line + column errors", "Works offline"],
    verdictHead: "Formatting locally is not the same as saving locally. This page is about the first one without the second.",
    verdict: [
      "<b>JSONFormatter.org</b> validates in the browser, as its own page says, and it carries a tree view and JSON→XML/CSV/YAML converters. The Save and Share buttons send the document to its servers, and anything saved without logging in becomes public.",
      "<b>JSONLint</b> is fast and single-purpose, and its page pulls in the heaviest ad and analytics stack of the lot — 112 outside domains in one measured visit, every script with the same access to the text box as the tool.",
      "<b>AutoCat</b> formats, minifies, sorts keys and validates with an exact line and column, and it has nowhere to send anything: no account, no save endpoint, no request after the page has loaded."
    ],
    cols: ["JSONFormatter.org (free)", "JSONLint (free)", "AutoCat JSON formatter"],
    rows: [
      ["Format and validate in the tab", "Yes", "Yes", "Yes"],
      ["Upload required for the basic job", "No", "No", "No"],
      ["A save or share button that uploads", "Yes — Save Online", "No", "None exists"],
      ["Saved documents private by default", "No — public without login", "—", "Nothing is saved"],
      ["Save-link expiry options", "7, 15 or 30 days, or never — login required", "—", "Nothing is saved"],
      ["Converters on the same site", "JSON to XML, CSV, YAML and TSV; classes in 20+ languages", "—", "None"],
      ["Third-party domains on one visit", "60 (Dec 2026 test)", "112 (Dec 2026 test)", "Ad and analytics tags only"],
      ["Error position in the document", "Highlighted in the editor", "Line reported", "Line and column, precise"],
      ["Sort keys, minify, tree view", "All three", "Minify only", "Sort and minify (no tree)"],
      ["JSON to XML / CSV / YAML", "Yes", "No", "No"],
      ["An account is ever needed", "Only to keep a save private", "No", "Never"],
      ["Works with the network off", "Formatting only, not save", "No", "Yes, once loaded"]
    ],
    strengthHead: "Where JSONFormatter.org and JSONLint are still the better tool",
    strength: [
      "JSONFormatter.org earned its first-result position by being a whole workbench: tree view, pretty print, minify, compare, escape and unescape, converters to XML, CSV, YAML and TSV, and “data to class” generators for a score of languages. If the task is to turn an API response into a typed Go struct or a CSV a colleague can open, no formatter on this site does that, and the workbench is one page away.",
      "JSONLint does one thing and does it quickly: paste, validate, read the line it complains about. Its page is dedicated to that single box, which is why people have it in muscle memory, and the validation itself is local. Neither of these is a bad tool; the difference this page is about is what else sits on the page and where a click can send your document."
    ],
    limitsHead: "Where the data goes, and what that cost",
    limits: [
      "The Save Online feature is the whole story on JSONFormatter.org: its own privacy policy warns in capitals not to save sensitive data, because a save without login is public. In November 2025 watchTowr Labs reported that more than 80,000 entries saved on JSONFormatter.org and CodeBeautify could be read from a public “Recent Links” page — passwords, API keys and private keys among them. That was not a break-in; it was the save feature doing what it says.",
      "The other number that matters is the page itself. A December 2026 measurement that pasted a unique marker into 31 formatters found JSONLint contacting 112 third-party domains and JSONFormatter.org 60. No request in that test carried the pasted text — but every script a page runs can read the box it sits beside. A page with one ad tag asks you to trust one party; a page with a hundred asks you to trust a hundred, and any one of them can change."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The formatter plus the three neighbours that cover the rest of a JSON debugging session.",
    tools: [
      ["JSON Formatter & Validator", "Paste, format, minify, sort keys recursively; every error reports the exact line and column.", "Open /dev/json-formatter.html"],
      ["CSV ↔ JSON converter", "Turn an exported CSV into JSON rows, or JSON into a CSV a spreadsheet opens cleanly.", "Open /dev/csv-json-converter.html"],
      ["JWT decoder", "Read the header and claims of a token without pasting it into a page that loads a hundred scripts.", "Open /dev/jwt-decoder.html"],
      ["Base64 & URL encoder", "Decode a base64 payload you found inside a JSON field, UTF-8 safe.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Open the formatter", "autocatsol.com/dev/json-formatter.html is a single HTML file. With the network off after it loads, everything on the page still works."],
      ["Paste and format", "The output is indented two spaces, keys can be sorted recursively, and the minified form is one click away. Invalid input stops at the first error with its line and column."],
      ["Copy the result", "Nothing is sent and nothing is kept. There is no save button to press by mistake, which is the design decision this page is arguing for."]
    ],
    stripTitle: "autocat · json formatter · what leaves the tab",
    strip: [
      ["Requests that carry your JSON", "0", "ok"],
      ["Save or share endpoint", "none exists", "ok"],
      ["Error position cue", "line + column", ""],
      ["Account or e-mail", "not asked", "ok"],
      ["Works offline after load", "yes", "ok"],
      ["Page weight", "~84 KB, one file", ""]
    ],
    faqHead: "Formatting JSON privately: questions",
    faq: [
      ["Is it safe to paste an API response into an online JSON formatter?", "Only after checking what the page does with it. A formatter can run entirely in the page and still carry a Save button that uploads the document. Before pasting anything with a token in it, look for a save or share feature, and paste a redacted copy if the tool has one."],
      ["Did JSONFormatter.org leak the data people saved?", "watchTowr Labs reported in November 2025 that more than 80,000 saved entries on JSONFormatter.org and CodeBeautify were readable from a public page listing recent saves. The sites were not hacked: the save feature published what it was given. JSONFormatter.org's own policy warns against saving sensitive data."],
      ["What does AutoCat's formatter do that a browser console does not?", "Three things worth the click: exact line and column for a syntax error, recursive key sorting, and a minified copy in one step. The browser console can parse JSON but gives you no position, no sort and no diff-friendly output."],
      ["Does it validate against a JSON Schema?", "No. It validates JSON syntax — RFC 8259 — and stops at the first error. Schema validation, JSONPath, jq filters and the converters to YAML or XML are jobs for a workbench like JSONFormatter.org or for a CLI."],
      ["What about very large files?", "The document is read as text in the tab, so the practical limit is memory: several megabytes format instantly, tens of megabytes depend on the device. There is no server-side size cap because there is no server."]
    ],
    sources: [
      ["JSONFormatter.org — the save feature and its public-by-default rule", "https://jsonformatter.org/"],
      ["watchTowr Labs — 80,000+ saved JSON entries exposed (Nov 2025)", "https://labs.watchtowr.com/"],
      ["A December 2026 network test of 31 formatters (third-party domain counts)", "https://nativeconvert.com/blog/do-json-formatters-and-jwt-decoders-send-your-data"],
      ["AutoCat — JSON Formatter & Validator", "https://autocatsol.com/dev/json-formatter.html"]
    ],
    finePrint: "Domain counts are from the December 2026 measurement cited above, not from this site's own visit; they describe one visit on one day. Competitor features are described as they stood on 12 December 2026 — check the product's own page for current terms."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "unix-timestamp-converter",
    key: "EpochConverter",
    title: "Unix Timestamp Converter — Seconds to Date, Any Zone, Free",
    desc: "Convert Unix time to a date and back in seconds, milliseconds, microseconds or nanoseconds, across eight named zones or your own — with the digits that tell a seconds value from a millisecond one.",
    keywords: "unix timestamp converter, epoch converter, epoch to date, timestamp to date, unix time milliseconds, epochconverter alternative, convert unix time online",
    eyebrow: "Alternatives · Unix time",
    h1: "Unix time, converted without leaving the tab",
    lede: "The single most common date bug is a factor of a thousand: a 10-digit value is seconds, a 13-digit value is milliseconds, and code that mixes them lands in 1970 or in 55,000. EpochConverter is the reference for this job and has a batch mode for 2,000 timestamps; AutoCat's converter does the single conversion with all four units, eight named zones and your own, in a page that makes the digit count part of the answer.",
    badges: ["Seconds · ms · µs · ns", "8 zones + yours", "No sign-up"],
    verdictHead: "EpochConverter for a list. The tab for one value you want to read twice.",
    verdict: [
      "<b>EpochConverter</b> is the most complete free converter there is: all four units, a batch page for up to 2,000 timestamps with CSV export, and the full IANA zone list behind one click.",
      "<b>AutoCat</b> converts in both directions, names the unit from the digit count, and prints the same instant in UTC, KST, JST, IST, EST, PST and whatever zone your browser is in — without a table of 400 rows.",
      "Neither needs an account. The difference is shape: a reference site with a batch mode, or a tool that shows the few zones a person actually checks and gets out of the way."
    ],
    cols: ["EpochConverter (free)", "AutoCat timestamp converter"],
    rows: [
      ["Units understood", "Seconds, ms, µs, ns", "Seconds, ms, µs, ns"],
      ["Batch conversion", "Yes — up to 2,000 rows", "One value at a time"],
      ["CSV export of a batch", "Yes", "No"],
      ["Zones shown at once", "Full IANA list", "8 named + your own"],
      ["Date to timestamp (reverse)", "Yes, many input formats", "Yes, from your zone or UTC"],
      ["Digit count → unit hint", "No", "Yes — 10, 13, 16, 19 digits"],
      ["Account required", "No", "No"],
      ["Works with the network off", "No", "Yes, once loaded"],
      ["Cost", "Free", "Free — 176 tools"]
    ],
    strengthHead: "Where EpochConverter is still the better tool",
    strength: [
      "Nothing on this site converts a column. If a log export has two thousand timestamps in it and the task is to line them up in a spreadsheet, EpochConverter's batch page takes the list, auto-detects seconds from milliseconds, and exports CSV — that is a different job from reading one value, and it does it well.",
      "It is also the better teacher. Its zone table shows every IANA identifier with the offset and whether daylight saving is in force on that date, which is exactly what you want when the question is “what does this timestamp mean in Kathmandu”, not “what time is it in Seoul”."
    ],
    limitsHead: "Where a reference page costs you a click",
    limits: [
      "The full zone table is the point and the problem: 400-odd rows between you and a single answer, and the timestamp you are converting is usually one of two — the value in the log and the one you expected. A page that shows eight zones answers the everyday question in one screen.",
      "The digit-count mistake is the one that actually ships. Nothing on a reference page warns that 1,767,225,600 is seconds and 1,767,225,600,000 is the same moment in milliseconds; the conversion simply comes out in 1970 or in the year 57000. AutoCat prints the unit it inferred and the digit count beside it, so the error is visible before it reaches a config file."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, plus the neighbours a timestamp usually travels with.",
    tools: [
      ["Unix Timestamp Converter", "Seconds, ms, µs and ns in both directions, with eight named zones and your own, and the unit named from the digit count.", "Open /dev/timestamp-converter.html"],
      ["Time zone converter", "Compare a wall-clock time in two zones when the timestamp is really a meeting.", "Open /dev/timezone-converter.html"],
      ["Cron parser", "The other half of a scheduler: what a five-field expression means and when it next runs.", "Open /dev/cron-parser.html"],
      ["Date calculator", "Add or subtract days from a date when the answer has to be a date, not an epoch.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the number or the date", "A bare integer is read as seconds unless its digit count says otherwise; an ISO date or a typed local time converts the other way."],
      ["Read the unit before the date", "The page names the unit it inferred — 10 digits seconds, 13 milliseconds, 16 microseconds, 19 nanoseconds — so a factor-of-1000 error shows up as a number, not as 1970."],
      ["Copy the zone you need", "UTC, KST, JST, IST, EST, PST and your browser's zone sit side by side, each with its offset on that date, daylight saving included."]
    ],
    stripTitle: "autocat · timestamp converter · what leaves the tab",
    strip: [
      ["Timestamp sent anywhere", "0", "ok"],
      ["Unit inference shown", "digit count, in words", ""],
      ["Zones on one screen", "8 + your own", ""],
      ["Batch or CSV mode", "none", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Unix time: questions people actually ask",
    faq: [
      ["How do I tell a seconds timestamp from a milliseconds one?", "Count the digits. Ten digits is seconds — 1,767,225,600 is 1 January 2026. Thirteen is milliseconds, sixteen microseconds, nineteen nanoseconds. Anything in the 13-digit range divided by 1000 by mistake lands in January 1970; a 10-digit value treated as milliseconds lands tens of thousands of years ahead."],
      ["Why is my timestamp an hour off after a daylight-saving change?", "Unix time is always UTC; only the display has a zone. If the output is an hour off, the conversion applied a fixed offset instead of the zone's rule for that date. AutoCat prints each zone with the offset in force on the converted date, DST included."],
      ["Can I convert a whole list at once?", "Not on AutoCat's converter — it converts one value at a time. EpochConverter's batch page takes up to 2,000 timestamps and exports CSV, which is the right tool for a column of log lines."],
      ["Does the converter work offline?", "Yes. The conversion is arithmetic in the page, so with the network off after load it still answers. Nothing you type is sent, which matters when the timestamp is part of an internal log line."],
      ["What about leap seconds?", "Unix time ignores them by design: every day is 86,400 seconds, so a leap second is smeared or repeated depending on the system that logged it. A converter can only show the arithmetic; the smear policy lives in the system that wrote the timestamp."]
    ],
    sources: [
      ["EpochConverter — batch converter, up to 2,000 timestamps with CSV", "https://www.epochconverter.com/batch"],
      ["EpochConverter — the time zone list", "https://www.epochconverter.com/timezones"],
      ["AutoCat — Unix Timestamp Converter", "https://autocatsol.com/dev/timestamp-converter.html"]
    ],
    finePrint: "Competitor caps and features were read on 12 December 2026. Unix time itself is defined as seconds since 1970-01-01T00:00:00Z; the zone rules come from the browser's own tzdata, which is updated with the browser."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "regex-tester-online",
    key: "regex101 & RegExr",
    title: "Regex Tester Online — JavaScript, Private, Nothing Uploaded",
    desc: "Test a JavaScript regular expression with live highlighting, every capture group and a replacement preview in your browser — and see when regex101 or RegExr is the better chair for a PCRE pattern.",
    keywords: "regex tester online, regex tester no upload, javascript regex tester, regex101 alternative, regexr alternative, test regex offline, regex capture groups",
    eyebrow: "Alternatives · Regular expressions",
    h1: "Test the pattern where the string already is",
    lede: "A regex test string is often the data itself: a log line with an e-mail in it, a config value, a customer's message. regex101 and RegExr are both excellent, and both are built around saving and sharing — regex101's free tier allows two test strings and sends a saved workspace to its server; RegExr runs PCRE through PHP on its own server. AutoCat's tester is the JavaScript engine in your tab, with a live highlight, every capture group and a replacement preview.",
    badges: ["JavaScript engine", "Nothing uploaded", "Live highlight"],
    verdictHead: "PCRE or Python? Use regex101. A JavaScript pattern and a string you would rather not share? Use the tab.",
    verdict: [
      "<b>regex101</b> is the deepest regex workbench there is: flavour switching, an explanation of every token, unit tests and a 50-step debugger preview on the free tier. Its free plan allows two test strings, and saving a workspace sends the pattern and input to its server.",
      "<b>RegExr</b> is the teaching tool: searchable reference, Explain, community patterns. Its PCRE support runs through PHP on its servers — the author has said so since v3 — so a pattern tested in PCRE flavour is not tested locally.",
      "<b>AutoCat</b> runs the browser's own JavaScript RegExp engine: matches highlight as you type, every numbered and named group is listed, flags are switches, and the replacement preview shows the result. Nothing leaves the page, and it keeps working offline."
    ],
    cols: ["regex101 (free)", "RegExr (free)", "AutoCat regex tester"],
    rows: [
      ["Flavours", "JS, PCRE2, Python, Go, Java, .NET and more", "JavaScript and PCRE", "JavaScript only"],
      ["Runs in the page", "Matching yes; PCRE flavour in RegExr is server-side", "Yes", "Yes — always"],
      ["Test strings on the free tier", "2", "1 per pattern", "1 (paste a new one any time)"],
      ["Capture groups listed", "Yes, numbered and named", "Yes", "Yes, numbered and named"],
      ["Replacement preview", "Yes — substitution mode", "Yes — Replace tool", "Yes"],
      ["Explanation of the pattern", "Yes — token by token", "Yes — Explain tool", "No"],
      ["Unit tests / debugger", "Yes — 50-step preview", "Tests mode", "No"],
      ["Account to save a pattern", "Required to keep it", "Required to sync", "No saving — nothing to sync"],
      ["Third-party scripts on the page", "Some", "Some (PCRE bridge)", "Ad and analytics tags only"]
    ],
    strengthHead: "Where regex101 and RegExr are still the better tool",
    strength: [
      "Regex has dialects, and the differences are the bugs. regex101 lets you write one pattern and switch the flavour underneath it, with a token-by-token explanation and the PHP, Python or Java-specific behaviour called out. If the pattern is going into a Python script, a PHP endpoint or a Go service, testing it in JavaScript first is a guess; regex101 removes the guess.",
      "RegExr's Explain panel and searchable reference make it the better place to learn, and its community library answers “someone has written this before”. Tests mode — a suite of strings the pattern must and must not match — is a real engineering feature that AutoCat's tester does not have."
    ],
    limitsHead: "Where the shared workspace puts the string",
    limits: [
      "Both tools are built for saving and sharing, and that is where the string travels. regex101 saves a workspace to its server and gives you an access link; its own documentation warns that a draft link puts the pattern and the active test string in the URL, which can land in browser history, chat previews and server logs. On the free tier the second test string is also the ceiling.",
      "RegExr's PCRE flavour is evaluated by PHP on the server — a deliberate design, described by its author, and the reason it can offer a flavour the browser does not have. It also means the pattern and text leave the page in that mode. For a JavaScript pattern tested against a log line you would not paste into a chat window, that is the wrong trade."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The tester, plus the tools that usually follow a regex in the same debugging session.",
    tools: [
      ["Regex Tester", "Live match highlighting, numbered and named groups, flags, and a replacement preview — all in the page.", "Open /dev/regex-tester.html"],
      ["Diff checker", "Compare the before and after of a replacement across two blocks of text, line by line.", "Open /dev/diff-checker.html"],
      ["Base64 & URL encoder", "Decode the payload you are writing a pattern for.", "Open /dev/base64-url.html"],
      ["Text tools — word count", "Character and word counts when the pattern is a length rule.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Write the pattern", "Type it with or without the slashes; the flags are switches beside the box, so /gi is two taps rather than two keystrokes."],
      ["Paste the string", "Matches highlight as you type, and a list underneath names each match with its index and every capture group, named groups included."],
      ["Try the replacement", "The replacement preview applies $1, $2 and $<name> to the same string, so you see the output before it goes into code."]
    ],
    stripTitle: "autocat · regex tester · what leaves the tab",
    strip: [
      ["Pattern or test string sent", "0", "ok"],
      ["Engine", "your browser's RegExp", ""],
      ["Groups listed", "numbered + named", ""],
      ["PCRE / Python flavours", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Testing a regex online: questions",
    faq: [
      ["Is it safe to paste a log line into an online regex tester?", "It depends on whether the page has a save or share feature and whether the engine it runs is local. regex101 saves workspaces to its server and its draft links carry the test string in the URL. AutoCat's tester is the browser's own RegExp engine and has no save path, so the string stays in the tab."],
      ["Why does my pattern work here but not in Python?", "JavaScript and Python differ on named groups, lookbehind support, \\A and \\Z, and how they treat Unicode classes. AutoCat tests JavaScript only. For a Python, PHP or PCRE pattern, test it in that flavour — regex101 switches engines and shows the differences."],
      ["Does the tester support named capture groups?", "Yes. (?<name>...) is listed by name in the group table, and the replacement preview accepts $<name> as well as $1."],
      ["Can I save a pattern to come back to?", "Not on this site — there is no account and nothing is stored. Keep the pattern in your notes or in the code it belongs to; a saved copy on a server is exactly the thing this page avoids."],
      ["What about catastrophic backtracking?", "The page runs the browser's engine on your string, so a pattern that backtracks badly will freeze the tab for as long as it takes — there is no step limit. Narrow the pattern or shorten the test string; the Q&A answer on catastrophic backtracking explains which constructs cause it."]
    ],
    sources: [
      ["regex101 — Free vs Pro feature matrix", "https://docs.regex101.com/application/regex101-pro/"],
      ["RegExr — PCRE support via PHP on the server (author's v3 post)", "https://blog.gskinner.com/archives/2017/12/regexr-v3-online-regex-tester.html"],
      ["AutoCat — Regex Tester", "https://autocatsol.com/dev/regex-tester.html"]
    ],
    finePrint: "Free-tier limits and features were read on 12 December 2026. Dialect behaviour follows each engine's own documentation; the tester on this site uses the JavaScript engine of your browser, so its answers are only as current as that browser."
  }
];

const { SECOND } = require("./alternatives-pages.batch2.js");
const { THIRD } = require("./alternatives-pages.batch3.js");
const { FOURTH } = require("./alternatives-pages.batch4.js");
/* Batch five (2026-12-12): ten pages for the jobs where the tool people
   already open asks for an account, an API key or a paid seat before it
   answers. Split across three files to keep each one readable. */
const { FIFTH_A } = require("./alternatives-pages.batch5.js");
const { FIFTH_B } = require("./alternatives-pages.batch5b.js");
const { FIFTH_C } = require("./alternatives-pages.batch5c.js");
/* Batch six (2026-12-12): ten more pages, in the jobs the cluster had not
   covered — the everyday money calculators, a focus timer, slippage, the
   Solana storage deposit, a file checksum, an image format and a PDF page
   removal. Split across three files like batch five. */
const { SIXTH_A } = require("./alternatives-pages.batch6a.js");
const { SIXTH_B } = require("./alternatives-pages.batch6b.js");
const { SIXTH_C } = require("./alternatives-pages.batch6c.js");
/* Batch seven (2026-12-12): ten more pages, in the second job a reader of
   the same tool has — the JSON minified before it is sent, two documents
   compared, a cron line built from buttons, a caption against a platform
   limit, an image that becomes a data URI, Markdown turned into a page, the
   megabyte that is not always 1,024, maintenance calories, a shade ladder
   and a vCard behind a QR code. Split across two files. */
const { SEVENTH_A } = require("./alternatives-pages.batch7a.js");
const { SEVENTH_B } = require("./alternatives-pages.batch7b.js");
/* Batch eight (2026-12-12): ten more pages, in the jobs that sit one step
   away from a page the cluster already had — the replacement rather than
   the test, the minified query rather than the formatted one, the tags
   read out of a link rather than a link built, the hour there now rather
   than a meeting planned, the extra payment rather than the payment, the
   date turned into a timestamp rather than the other way, the encoded URL
   rather than the Base64, the text hash rather than the file hash, the
   photo fitted to a width, and the secret long enough to be a key.
   Split across three files, as batches five and six were. */
const { EIGHTH_A } = require("./alternatives-pages.batch8a.js");
const { EIGHTH_B } = require("./alternatives-pages.batch8b.js");
/* Batch nine (2026-12-12): ten more pages, each the next question a reader
   of a tool the cluster already covers arrives with — is this token still
   valid, how old am I exactly, what is the market cap at this supply, what
   do I pay after 30% off, how long does money take to double, how many
   lamports is a SOL, what compute unit limit should I set, a 50-minute
   study block, rent split evenly and rounded to cash, and the largest
   trade that stays inside a slippage tolerance. Split across two files. */
const { NINTH_A } = require("./alternatives-pages.batch9a.js");
const { NINTH_B } = require("./alternatives-pages.batch9b.js");
const { TENTH_A } = require("./alternatives-pages.batch10a.js");
const { TENTH_B } = require("./alternatives-pages.batch10b.js");
/* Batch eleven (2026-12-12): ten more pages, in the questions the cluster's
   own tools can answer but no page had asked — how often a draft repeats a
   word, whether an email pattern survives real addresses, what kind of UUID
   a string is, a PNG turned into a JPG, an SMS behind a QR code, whether a
   Solana address is well formed, a base58 keypair turned into its 64 bytes,
   pyeong against square metres, a diff exported as a patch, and the epoch
   time right now. Split across two files. */
const { ELEVENTH_A } = require("./alternatives-pages.batch11a.js");
const { ELEVENTH_B } = require("./alternatives-pages.batch11b.js");
/* Batch twelve (2026-12-12): ten more pages, in the questions the tools
   already on this site can answer and no page had asked — one file per
   page out of a PDF, a VAT rate added or removed, the 280-day due date,
   the cells copied out of Excel, an APR turned into an APY, a diff that
   ignores whitespace, a ten-minute countdown, a QR code on a tagged
   link, keys sorted before a comparison, and a six-digit PIN drawn in
   the tab. Split across two files. */
const { TWELFTH_A } = require("./alternatives-pages.batch12a.js");
const { TWELFTH_B } = require("./alternatives-pages.batch12b.js");
/* Batch thirteen (2026-12-12): ten more pages, in the question that sits
   behind a page the cluster already had — the deficit once maintenance is
   known, the hour a cron job fires in, the car payment behind a quoted
   month, a tab or a semicolon where a CSV page expects a comma, a token
   with its Bearer prefix still on, what a pool's fee tier costs on your
   size, a diluted market cap from a share count, the tip basis above the
   tip arithmetic, a lamport in dollars, and a cheat sheet you can paste
   into. Split across two files. */
const { THIRTEENTH_A } = require("./alternatives-pages.batch13a.js");
const { THIRTEENTH_B } = require("./alternatives-pages.batch13b.js");

/* ---------------------------------------------------------------------
   Batch fourteen — the cluster's last ten slots at three jobs and two.

   At one hundred and five every tool that carried four jobs was full, so
   this batch is written against the seventeen tools at three and the
   three at two: eight pages take a three-job tool to its fourth job and
   two take a two-job tool to its third. No tool serves more than four,
   which is the ceiling the cluster has held since ninety-five pages.

   Each page is the question behind a page the cluster already had — the
   extraction behind the merge, the number behind an ISO string, the
   digits behind a tester, the step behind a cron line, the range behind
   a BMI, the sixth parameter behind the builder, the emission behind a
   token's valuation, the block behind a focus timer, the nine hours
   behind a zone, and the two fees behind a transaction.
   Split across two files. */
const { FOURTEENTH_A } = require("./alternatives-pages.batch14a.js");
const { FOURTEENTH_B } = require("./alternatives-pages.batch14b.js");
const PAGES = FIRST.concat(SECOND, THIRD, FOURTH, FIFTH_A, FIFTH_B, FIFTH_C, SIXTH_A, SIXTH_B, SIXTH_C, SEVENTH_A, SEVENTH_B, EIGHTH_A, EIGHTH_B, NINTH_A, NINTH_B, TENTH_A, TENTH_B, ELEVENTH_A, ELEVENTH_B, TWELFTH_A, TWELFTH_B, THIRTEENTH_A, THIRTEENTH_B, FOURTEENTH_A, FOURTEENTH_B);

/* One line per page for the related cards, the hub and the home footer row.
   [chip label, what it saves you from] */
const SHORT = {
  "pdf-merge-without-upload": ["PDF merge", "Merge or split a PDF with no upload, no task cap and no watermark"],
  "json-formatter-no-upload": ["JSON formatter", "Format and validate JSON where a save button cannot upload it"],
  "unix-timestamp-converter": ["Timestamp", "Seconds, ms, µs and ns to a date, with the unit named"],
  "regex-tester-online": ["Regex tester", "Test a JavaScript pattern against a string you would not share"],
  "base64-decode-without-upload": ["Base64", "Encode and decode Base64 and Base64URL, UTF-8 safe, in the tab"],
  "diff-checker-online": ["Diff checker", "Two versions of a text, compared line and word by word"],
  "image-compressor-no-upload": ["Image compressor", "Shrink a JPG, PNG or WebP without a 5 MB upload rule"],
  "qr-code-generator-no-signup": ["QR codes", "A static code that never expires and no account to keep"],
  "jwt-decoder-online": ["JWT decoder", "Read a token's claims and expiry without sending it anywhere"],
  "cron-expression-parser": ["Cron parser", "A schedule in plain English and the next ten run times"],
  "sql-formatter-online": ["SQL formatter", "One clause per line, strings and comments untouched, in the tab"],
  "uuid-generator-online": ["UUID generator", "v4 and v7 drawn by the browser's own CSPRNG, up to 100 at once"],
  "markdown-preview-online": ["Markdown preview", "Rendered beside the source, with HTML escaped on export"],
  "word-counter-online": ["Word counter", "Characters, words, reading time and the platform limits that bite"],
  "csv-to-json-online": ["CSV ⇄ JSON", "Both directions with quoted commas parsed and a table preview"],
  /* batch five */
  "password-generator-no-signup": ["Password generator", "4 to 128 characters or a passphrase, with the entropy in bits"],
  "time-zone-meeting-planner": ["Time zones", "38 cities, four zones side by side, the least-bad hour named"],
  "unit-converter-online": ["Unit converter", "Nine categories both ways with the factor printed"],
  "bmi-calorie-calculator-no-account": ["BMI & calories", "BMI, the healthy range and calories, with nothing stored"],
  "utm-builder-free": ["UTM builder", "Five fields, a QR code and a parser, with no account"],
  "date-duration-calculator": ["Date calculator", "Days between, a date N days away, and an exact age"],
  "color-converter-online": ["Colour converter", "HEX, RGB and HSL with a WCAG AA/AAA verdict"],
  "fdv-calculator-crypto": ["FDV & dilution", "The multiple, the full-dilution price, and the unlock rows"],
  "base58-decoder-solana": ["Base58 decoder", "An address as Base58, hex and [u8; 32], with the byte length"],
  "solana-priority-fee-calculator": ["Priority fee", "CU × price plus the base fee, in lamports, SOL and dollars"],
  /* batch six */
  "percentage-calculator-no-signup": ["Percentage calculator", "Percent of, change, discount and tax on one screen, formula shown"],
  "loan-calculator-no-lead-form": ["Loan calculator", "Payment, total interest and every instalment, with a CSV"],
  "compound-interest-calculator-free": ["Compound interest", "Lump sum plus monthly deposits, year by year, with a CSV"],
  "tip-split-calculator": ["Tip & bill split", "Tip, tax and a share each for up to 50 people, surplus shown"],
  "pomodoro-timer-no-account": ["Pomodoro timer", "1 to 180 minute blocks, a task list and today's finished count"],
  "slippage-calculator-crypto": ["Slippage", "What your size does to the pool, in percent and in dollars"],
  "solana-rent-exempt-calculator": ["Rent-exempt deposit", "(128 + bytes) × today's rate, with the SIMD-0437 history"],
  "file-checksum-sha256-no-upload": ["File checksum", "SHA-1, SHA-256 and SHA-512 of a dropped file, match or not"],
  "webp-converter-no-upload": ["WebP converter", "PNG, JPG or AVIF to WebP, resized, size shown in bytes"],
  "remove-pages-from-pdf": ["PDF page removal", "Type the pages to keep and get a new PDF without the rest"],
  /* batch seven */
  "json-minifier-no-upload": ["JSON minifier", "One line, sorted keys and the byte count before and after"],
  "json-diff-checker": ["JSON diff", "Two documents compared, with the word that changed marked"],
  "cron-expression-builder": ["Cron builder", "Five fields from buttons, in English, with the next ten runs"],
  "character-limit-checker": ["Character limits", "280 for X, 160 for an SMS, 2,200 for a caption — room left, live"],
  "image-to-base64-data-uri": ["Image to Base64", "A data URI from a local file, at no 1 MB ceiling"],
  "markdown-to-html-converter": ["Markdown to HTML", "A finished page with raw HTML escaped on the way out"],
  "mb-to-gb-converter": ["MB to GB", "Decimal and binary columns, both labelled, on one screen"],
  "tdee-calculator-no-account": ["TDEE", "Maintenance calories across five activity levels, formula shown"],
  "color-shades-generator": ["Colour shades", "Eleven steps from one hex, each with a WCAG verdict"],
  "vcard-qr-code-generator": ["vCard QR", "A contact card inside the code, with nothing to renew"],
  /* batch eight */
  "regex-replace-online": ["Regex replace", "Every match swapped with your $1 groups, and the result read first"],
  "sql-minifier-oneline": ["SQL minifier", "A query on one line, comments kept or dropped, in the tab"],
  "utm-link-decoder": ["UTM decoder", "Read the tags already in a campaign link and see which ones break reports"],
  "current-time-in-city": ["Current time", "The hour in another city right now, with its date and its offset"],
  "loan-payoff-calculator": ["Loan payoff", "What an extra payment saves, and the date it buys back"],
  "date-to-unix-timestamp": ["Date to epoch", "A date, a time and the zone it is in, turned into seconds and milliseconds"],
  "url-encoder-online": ["URL encoder", "Percent-encode a link in the tab, on a page with no file box"],
  "text-sha256-hash": ["Text hash", "SHA-256 of a string that never leaves the page"],
  "resize-image-online": ["Image resize", "A photo fitted to 1280, 800 or an exact width, locally"],
  "random-string-generator": ["Random string", "An API key longer than 32 characters, drawn in the tab"],
  /* batch nine */
  "jwt-expiration-check": ["JWT expiry", "exp and nbf as UTC, and whether the token has already lapsed"],
  "age-calculator-by-birthday": ["Age calculator", "Exact age, days lived and the next birthday, from one date"],
  "market-cap-calculator": ["Market cap", "Price times circulating supply, and what full dilution implies"],
  "percent-off-calculator": ["Percent off", "Final price, the saving, and the price before the sale"],
  "doubling-time-calculator": ["Doubling time", "How long money takes to double, exactly, beside the Rule of 72"],
  "sol-to-lamports": ["SOL to lamports", "Nine decimals both ways, with no floating-point slip"],
  "compute-unit-limit": ["Compute unit limit", "What a limit and a priority price cost, before you sign"],
  "fifty-minute-timer": ["50-minute timer", "A 50/10 block with a task list, and no account to keep"],
  "rent-split-calculator": ["Rent split", "An even share rounded up to cash, with the surplus printed"],
  "slippage-tolerance-calculator": ["Slippage tolerance", "The largest trade that stays inside your 1% rule"],
  /* batch ten */
  "json-to-csv-converter": ["JSON to CSV", "An array of objects turned into a spreadsheet, with 007 still text"],
  "percentage-change-calculator": ["Percent change", "The rise or fall between two numbers, with the base named"],
  "cm-to-feet-height-converter": ["CM to feet", "A height in feet and inches to the decimal, not rounded to the inch"],
  "reading-time-calculator": ["Reading time", "How long a text takes to read, and how much longer to say it aloud"],
  "business-days-calculator": ["Business days", "Weekdays between two dates, with the weekend days counted apart"],
  "passphrase-generator": ["Passphrase", "Words from the EFF list, with the entropy in bits beside them"],
  "wifi-qr-code-generator": ["Wi-Fi QR", "A guest network inside a static code that never expires"],
  "markdown-table-generator": ["Markdown table", "A GFM table from spreadsheet cells, with the alignment and pipes right"],
  "wcag-contrast-checker": ["Contrast check", "AA and AAA against the ratio, with the large-text line named"],
  "amortization-schedule-calculator": ["Amortization", "Every payment split into interest and principal, plus the CSV"],
  /* batch eleven */
  "keyword-density-checker": ["Keyword density", "The words a draft repeats, each with its count and share"],
  "email-regex-tester": ["Email regex", "A pattern read against the addresses people actually type"],
  "uuid-validator": ["UUID validator", "Version, variant and the bits that decide which UUID it is"],
  "png-to-jpg-converter": ["PNG to JPG", "A JPG from a PNG at a quality you choose, with the bytes shown"],
  "sms-qr-code-generator": ["SMS QR", "A number and a message inside a code that never expires"],
  "solana-address-validator": ["Address check", "32 to 44 base58 characters, 32 bytes, and no checksum"],
  "solana-private-key-bytes": ["Keypair bytes", "A base58 keypair as the 64-number array the CLI reads"],
  "pyeong-to-square-meters": ["Pyeong", "400/121 m², the unit the big converters leave out"],
  "unified-diff-patch": ["Diff to patch", "A unified diff you can copy, or a .diff you can apply"],
  "current-unix-timestamp": ["Epoch now", "The clock in seconds, milliseconds, microseconds and nanoseconds"],
  "split-pdf-into-separate-pages": ["Split PDF", "One file per page out of one PDF, in a ZIP, with nothing uploaded"],
  "vat-calculator-add-or-remove": ["VAT", "A rate added to a net price, or taken back out of a gross one"],
  "due-date-calculator-from-lmp": ["Due date", "280 days from the last period, and the weekday it lands on"],
  "excel-to-json-paste-cells": ["Excel to JSON", "Cells pasted from a sheet as objects, the header row as keys"],
  "apy-calculator-apr-to-apy": ["APY", "What an APR earns in a year once the frequency is counted"],
  "diff-checker-ignore-whitespace": ["Whitespace diff", "CRLF, trailing spaces and blank lines out of the way of the real edit"],
  "ten-minute-timer": ["10-minute timer", "A ten-minute countdown with a beep and a task list beside it"],
  "utm-qr-code-generator": ["UTM QR", "The campaign tags and a QR code for the tagged link in one box"],
  "sort-json-keys": ["Sort JSON keys", "Keys in code-point order at every depth, so the diff is the values"],
  "six-digit-pin-generator": ["PIN code", "A six-digit PIN from the browser's secure source, ten at a time"],
  /* batch thirteen */
  "calorie-deficit-calculator": ["Calorie deficit", "Six loss rates from your own maintenance calories, with the floor printed"],
  "cron-timezone": ["Cron time zone", "Ten next runs with the zone named, and the clock you can move"],
  "car-payment-calculator": ["Car payment", "Price, rate and term to a payment, a schedule and a CSV, without a lead form"],
  "tsv-to-json": ["TSV to JSON", "Tabs, semicolons and pipes into JSON objects, with a preview first"],
  "jwt-bearer-token": ["Bearer token", "Decode a token pasted with its Bearer prefix, and no key asked for"],
  "pool-fee-tier-calculator": ["Pool fee tier", "What 0.25% costs on your trade, beside the price impact it hides"],
  "fully-diluted-market-cap-stock": ["Diluted market cap", "A stock's fully diluted value from a price and two share counts"],
  "tip-before-or-after-tax": ["Tip and tax", "Tip on the subtotal or the total, with both answers printed"],
  "lamports-to-dollars": ["Lamports in dollars", "A Solana balance and a rent deposit at a price you type"],
  "markdown-cheat-sheet": ["Markdown cheat sheet", "Every element worth knowing, beside the render that tests it"],
  /* batch fourteen */
  "extract-pages-from-pdf": ["Extract PDF pages", "A page range out of a PDF, written to a new file in the tab"],
  "iso-8601-date-format": ["ISO 8601 date", "An ISO string to the Unix number and back, with the unit named"],
  "phone-number-regex": ["Phone number regex", "A phone pattern tested against the formats people type"],
  "cron-every-5-minutes": ["Cron every 5 min", "*/5 * * * * in words and the next ten runs"],
  "healthy-weight-for-height": ["Weight for height", "The healthy range for a height, with the calories beside it"],
  "utm-parameters-list": ["UTM parameters", "The five parameters, the sixth name, and a link built and read back"],
  "token-unlock-calculator": ["Token unlock", "What an unlock issues each week, and what it does to a position"],
  "five-minute-timer": ["Five-minute timer", "A 300-second block with a beep and a task list"],
  "utc-to-kst-converter": ["UTC to KST", "Nine hours ahead, no daylight saving, the date handled"],
  "solana-transaction-fee": ["Solana fees", "Base fee and priority fee to a total in lamports, SOL and dollars"]
};

/* The hub's own copy. The table is the one screen that answers the whole
   question: which free cap the incumbent has, and where the work moves to. */
const HUB = {
  title: "Free Alternatives With No Upload and No Sign-Up | AutoCat",
  desc: "One hundred and fifteen free alternatives to the tools that make you upload, sign up or hold an API key: PDF, splitting one, JSON, keys sorted, diffs, cron, images, Base64, Markdown, passwords, hashes, calories, colours, QR, UTM codes, JWT expiry, market cap, APY, VAT, Excel cells, a car payment, a pool fee, a token unlock, an ISO date, a phone pattern and more — each with the incumbent's real cap.",
  h1: "One hundred and fifteen jobs finished in the tab, with no account and nothing uploaded",
  lede: "Every page here was written from one question: when the free tier says 5 MB, 20 images a session, two tasks a day, three unlock events a month, 32 characters a string or one API key per account, what is the thing you are actually giving up? These one hundred and fifteen comparisons answer it with the numbers each vendor publishes, credit the tool where it is still better, and show the free AutoCat page that does the same job inside your browser. No account, no wallet, nothing uploaded.",
  matrixHead: "The one hundred and fifteen jobs, the incumbent's free cap, and where the work moves",
  matrix: [
    ["Merge a PDF", "Smallpdf: 2 tasks a day, 5 MB · iLovePDF: 25 files, 100 MB", "/dev/pdf-merge.html", "PDF merge"],
    ["Format JSON", "JSONFormatter.org: save feature uploads, anonymous saves public", "/dev/json-formatter.html", "JSON formatter"],
    ["Read a Unix time", "EpochConverter: batch of 2,000, full zone table", "/dev/timestamp-converter.html", "Timestamp"],
    ["Test a regex", "regex101: 2 test strings — RegExr: PCRE runs server-side", "/dev/regex-tester.html", "Regex tester"],
    ["Encode Base64", "base64encode.org: 100 MB upload — Base64.Guru: form POST", "/dev/base64-url.html", "Base64"],
    ["Compare two texts", "Diffchecker: unified view 5 tries a month", "/dev/diff-checker.html", "Diff checker"],
    ["Compress an image", "TinyPNG: 20 images, 5 MB each · iLoveIMG: 30 files, 200 MB", "/dev/image-compressor.html", "Image compressor"],
    ["Make a QR code", "QRCode Monkey: free static, no expiry, but no logo here", "/dev/qr-generator.html", "QR codes"],
    ["Decode a JWT", "jwt.io: decodes locally, page contacts 23–35 hosts", "/dev/jwt-decoder.html", "JWT decoder"],
    ["Read a cron line", "crontab.guru: five fields, the next few runs, no breakdown", "/dev/cron-parser.html", "Cron parser"],
    ["Format SQL", "Instant SQL Formatter: SQL sent to their server — SQLFormat.org: local, via Pyodide", "/dev/sql-formatter.html", "SQL formatter"],
    ["Generate a UUID", "uuidgenerator.net & UUIDTools.com: values drawn on their server", "/dev/uuid-hash.html", "UUID generator"],
    ["Preview Markdown", "Dillinger: local, no account — HackMD: 3 teammates, 1 MB images free", "/dev/markdown-preview.html", "Markdown preview"],
    ["Count words", "WordCounter.net: uploads parsed server-side — Character Count Online: no maximum", "/dev/word-counter.html", "Word counter"],
    ["Convert CSV to JSON", "TableConvert: 10 MB cap — ConvertCSV.com: browser memory, JSONLines", "/dev/csv-json-converter.html", "CSV ⇄ JSON"],
    ["Make a password", "LastPass & NordPass: free generator, then a vault — NIST: 15 characters alone, 64 accepted", "/dev/password-generator.html", "Password generator"],
    ["Plan a call across zones", "WorldTimeBuddy: free converter, sign-in only saves layouts — timeanddate: four locations", "/dev/timezone-converter.html", "Time zones"],
    ["Convert a unit", "unitconverters.net & Metric Conversions: a page per pair, fifteen categories", "/dev/unit-converter.html", "Unit converter"],
    ["Read BMI and calories", "calculator.net: WHO table, no calories — CDC: adults only, no goal", "/dev/bmi-calorie-calculator.html", "BMI & calories"],
    ["Tag a campaign link", "Google's builder: five fields, no parser or QR — Bitly: an account", "/dev/utm-builder.html", "UTM builder"],
    ["Count days between dates", "timeanddate: workdays and DST — calculator.net: 13 US holidays, editable", "/dev/date-calculator.html", "Date calculator"],
    ["Check a colour for contrast", "W3Schools: the notations only — WebAIM: AA and AAA, hex in", "/dev/color-converter.html", "Colour converter"],
    ["Value a token at full dilution", "DexScreener: marketCap and fdv per pair — Token Terminal: Pro $350/mo", "/dev/fdv-calculator.html", "FDV & dilution"],
    ["Read a Solana address as bytes", "AppDevTools: four pages — CyberChef: a recipe to build", "/dev/base58.html", "Base58 decoder"],
    ["Price a transaction\u2019s fee", "Helius: 1M credits free then $49/mo — public RPC: raw bids per slot", "/dev/priority-fee.html", "Priority fee"],
    ["Work out a percentage", "Omni: 3,938 calculators, free — Calculator.net: a page per job", "/dev/percentage-calculator.html", "Percentage"],
    ["Price a loan payment", "NerdWallet: personalised rates need contact details — Bankrate: a quote form", "/dev/loan-calculator.html", "Loan calculator"],
    ["See what savings become", "Investor.gov: a rate range, no export — Calculator.net: deposits, no CSV", "/dev/compound-interest-calculator.html", "Compound interest"],
    ["Split a dinner bill", "Splitwise: 4 expenses a day free, an account each — Calculator.net: one bill", "/dev/tip-split-calculator.html", "Tip & bill split"],
    ["Run a focus block", "Pomofocus: reports need a free login, Premium $3/mo — TomatoTimer: no history", "/dev/pomodoro-timer.html", "Pomodoro timer"],
    ["Cost a trade against a pool", "Jupiter: priceImpact in a quote — DexScreener: shows the pool, not your size", "/dev/slippage-calculator.html", "Slippage"],
    ["Fund a Solana account", "Docs: 5,080 lamports/byte in Oct 2026 — mainnet today: 2,575", "/dev/lamports-rent.html", "Rent-exempt deposit"],
    ["Verify a download", "sha256sum: streams any size — emn178: a share link carries the input", "/dev/uuid-hash.html", "File checksum"],
    ["Convert an image to WebP", "CloudConvert: 10 credits a day — Convertio: 10 per 24 hours", "/dev/image-compressor.html", "WebP converter"],
    ["Delete PDF pages", "Adobe: sign in after the upload, 1,500 pages — iLovePDF: 5 files, 100 MB", "/dev/pdf-merge.html", "PDF page removal"],
    ["Minify a JSON payload", "JSONFormatter.org: last document kept in localStorage — CodeBeautify: a File URL box", "/dev/json-formatter.html", "JSON minifier"],
    ["Compare two JSON documents", "Diffchecker: unified view 5 tries a month — JSON Diff: free, semantic", "/dev/diff-checker.html", "JSON diff"],
    ["Build a cron line", "crontab.guru: five fields, explained — Crontab Generator: a form and a paid webcron", "/dev/cron-parser.html", "Cron builder"],
    ["Fit a caption to a limit", "Character Count Online: counts only — WordCounter.net: auto-saves your text", "/dev/word-counter.html", "Character limits"],
    ["Embed an image as a data URI", "base64-image.de: 1.00 MB upload — base64encode.org: 100 MB, deleted in 15 min", "/dev/base64-url.html", "Image to Base64"],
    ["Turn Markdown into a page", "MarkdownToHTML: styles and settings still to come — StackEdit: sync to Drive", "/dev/markdown-preview.html", "Markdown to HTML"],
    ["Convert MB to GB", "UnitConverters.net: a page per pair, 10^6 and 10^9 defined", "/dev/unit-converter.html", "MB to GB"],
    ["Find maintenance calories", "tdeecalculator.net: TDEE plus macros — Calculator.net: two BMR formulas", "/dev/bmi-calorie-calculator.html", "TDEE"],
    ["Build a shade ladder", "Coolors: shades and unlimited saving are Pro — ColorHexa: free, one hex", "/dev/color-converter.html", "Colour shades"],
    ["Put a contact card in a QR", "QR Code Generator: 14 days free — QR TIGER: vCard codes are a paid feature", "/dev/qr-generator.html", "vCard QR"],
    ["Replace every match with a regex", "regex101: free tester — the diagram and debugger are Pro", "/dev/regex-tester.html", "Regex replace"],
    ["Put a finished query on one line", "SQLFormat: in-browser formatter, no one-line output", "/dev/sql-formatter.html", "SQL minifier"],
    ["Read the tags in a campaign link", "Google's builder writes links and cannot read one back", "/dev/utm-builder.html", "UTM decoder"],
    ["Look up the hour in another city now", "timeanddate: 143 places live — WorldTimeBuddy: sign in to save", "/dev/timezone-converter.html", "Current time"],
    ["See what extra loan payments save", "NerdWallet: extra-payment calculator — Calculator.net: payment only", "/dev/loan-calculator.html", "Loan payoff"],
    ["Turn a date into a Unix timestamp", "EpochConverter: ISO/RFC input, 2,000 rows a batch", "/dev/timestamp-converter.html", "Date to epoch"],
    ["Encode a URL without posting it", "urlencoder.org: a 100 MB file box for the same job", "/dev/base64-url.html", "URL encoder"],
    ["Hash a text with SHA-256", "emn178: local, but its share link carries the input", "/dev/uuid-hash.html", "Text hash"],
    ["Fit a photo to a pixel width", "iLoveIMG: bulk resize on their servers — Squoosh: local, one at a time", "/dev/image-compressor.html", "Image resize"],
    ["Draw a random API key", "RANDOM.ORG: 32 characters a string, drawn on their server", "/dev/password-generator.html", "Random string"],
    ["Check whether a JWT has expired", "jwt.io: exp stays a Unix number — token.dev: a signing-key box, no expiry mark", "/dev/jwt-decoder.html", "JWT expiry"],
    ["Work out an exact age", "Calculator.net: age in seven units at a date — Omni: any unit from milliseconds to years", "/dev/date-calculator.html", "Age calculator"],
    ["Price a token's market cap", "CoinGecko Demo: 10,000 credits a month — CoinMarketCap: a free Basic key", "/dev/fdv-calculator.html", "Market cap"],
    ["Take 30% off a price", "Calculator.net: a second stackable discount — Omni: no reverse or tax field", "/dev/percentage-calculator.html", "Percent off"],
    ["See how long money takes to double", "Omni: the rule and the exact answer — Moneychimp: triple and 4× too", "/dev/compound-interest-calculator.html", "Doubling time"],
    ["Turn SOL into lamports", "ChainMaths and Builderz: exact integer maths, a typed or fetched price", "/dev/lamports-rent.html", "SOL to lamports"],
    ["Decide a compute unit limit", "Solana docs: 200,000 default, 1,400,000 cap — Helius: 1M credits free", "/dev/priority-fee.html", "Compute unit limit"],
    ["Run a 50-minute study timer", "TomatoTimers: free, no premium tier — Pomofocus: reports behind Premium", "/dev/pomodoro-timer.html", "50-minute timer"],
    ["Split the rent between roommates", "FairTally: 2 to 10 people, income or custom — Splitwise: an account each", "/dev/tip-split-calculator.html", "Rent split"],
    ["Find the largest trade inside 1% slippage", "Jupiter: quote again, bigger — DexScreener: liquidity at 300 requests a minute", "/dev/slippage-calculator.html", "Slippage tolerance"],
    /* batch ten */
    ["Turn a JSON array into a CSV", "TableConvert: 10 MB a file free — ConvertCSV: JSON Lines, no cap published", "/dev/csv-json-converter.html", "JSON to CSV"],
    ["Work out a percent change", "Calculator.net: a box among its percentage forms — Omni: the formula with |initial|", "/dev/percentage-calculator.html", "Percent change"],
    ["Convert a height", "Calculator.net: feet and inches to cm — Omni: 2.54 cm an inch, five units out", "/dev/unit-converter.html", "CM to feet"],
    ["Time how long a text takes to read", "WordCounter: reading time in its Details panel — Omni: 130 wpm speaking", "/dev/word-counter.html", "Reading time"],
    ["Count the working days between dates", "Calculator.net: weekdays and US holidays — timeanddate: country calendars", "/dev/date-calculator.html", "Business days"],
    ["Build a passphrase from a word list", "Bitwarden: free, no account, crack time shown — EFF: 7,776 words, six for 2⁷⁷", "/dev/password-generator.html", "Passphrase"],
    ["Put a guest network in a QR code", "QR Code Generator: free static WIFI, never expires — QRCode Monkey: 14 types, 30% EC", "/dev/qr-generator.html", "Wi-Fi QR"],
    ["Build a Markdown table", "TablesGenerator: paste from a spreadsheet — TableConvert: 30+ formats, 10 MB", "/dev/markdown-preview.html", "Markdown table"],
    ["Check a colour against WCAG", "WebAIM: AA 4.5:1 and AAA 7:1 — Coolors: the same, plus a colour-blind mode", "/dev/color-converter.html", "Contrast check"],
    ["See what an extra loan payment saves", "Calculator.net: the full table — Bankrate: a chart, a Schedule tab, extra payments", "/dev/loan-calculator.html", "Amortization"],
    /* batch eleven */
    ["See which words a draft repeats", "WordCounter: a top-10 panel — SEO Review Tools: 1-, 2- and 3-word phrases", "/dev/word-counter.html", "Keyword density"],
    ["Test an email pattern on real addresses", "regex101: ten flavours, the debugger is Pro — ExtendsClass: six flavours, free", "/dev/regex-tester.html", "Email regex"],
    ["Check whether a string is a UUID", "Online Developer Tool: v1–v8, nil and max — parseformat: compact form, v7 time", "/dev/uuid-hash.html", "UUID validator"],
    ["Turn a PNG into a JPG", "iLoveIMG: free plan, limited processing — CloudConvert: 10 credits a day, 1 GB", "/dev/image-compressor.html", "PNG to JPG"],
    ["Put an SMS behind a QR code", "QRCG: static SMS free, never expires — QRCode Monkey: no account, 30% EC", "/dev/qr-generator.html", "SMS QR"],
    ["Check a Solana address", "Formo: 32 bytes and the curve — PGento: bulk, free, no sign-up", "/dev/base58.html", "Address check"],
    ["Turn a base58 key into 64 bytes", "CyberChef: offline, Apache 2.0 — App DevTools: one click, no account", "/dev/base58.html", "Keypair bytes"],
    ["Read a Korean floor area in pyeong", "unitconverters.net: 66 units, no pyeong — Omni: 13 units, no pyeong", "/dev/unit-converter.html", "Pyeong"],
    ["Export a diff as a patch", "Diffchecker: unified view unlimited on Pro — DiffNow: documents, a share link", "/dev/diff-checker.html", "Diff to patch"],
    ["Get the Unix timestamp now", "unixtimestamp.com: seconds only — EpochConverter: four units, ISO input", "/dev/timestamp-converter.html", "Epoch now"],
    /* batch twelve */
    ["Split a PDF into separate pages", "iLovePDF: range, every page or by size — Smallpdf: 2 tasks a day, 5 MB", "/dev/pdf-merge.html", "Split PDF"],
    ["Add VAT, or take it back out", "Calculator.net: any two of four values — Omni: add or remove", "/dev/percentage-calculator.html", "VAT"],
    ["Work out a due date", "Calculator.net: 4 methods, 4% born on the date — Omni: 2 methods", "/dev/date-calculator.html", "Due date"],
    ["Turn Excel cells into JSON", "TableConvert: a workbook upload or a paste — CodeBeautify: .xlsx read in the browser", "/dev/csv-json-converter.html", "Excel to JSON"],
    ["Turn an APR into an APY", "Omni: an APY field — Investor.gov: a rate range, no APY printed", "/dev/compound-interest-calculator.html", "APY"],
    ["Diff past the whitespace", "DiffNow: ignore white space and case — Diffchecker: 5 unified views a month", "/dev/diff-checker.html", "Whitespace diff"],
    ["Run a ten-minute countdown", "vClock: any length, a tested alert — TomatoTimers: free, no premium tier", "/dev/pomodoro-timer.html", "10-minute timer"],
    ["Put a QR code on a tagged link", "Google's builder: no QR at all — Bitly: 2 QR codes a month free", "/dev/utm-builder.html", "UTM QR"],
    ["Sort JSON keys before a diff", "jq: -S at every depth — Python: sort_keys=True", "/dev/json-formatter.html", "Sort JSON keys"],
    ["Draw a six-digit PIN", "RANDOM.ORG: 10,000 strings a request, server draw — Bitwarden: 14 characters by default", "/dev/password-generator.html", "PIN code"],
    /* batch thirteen */
    ["Hold a calorie deficit", "Calculator.net: 3 BMR formulas, 500 kcal a pound — Omni: a target weight and a date", "/dev/bmi-calorie-calculator.html", "Calorie deficit"],
    ["Find the hour a cron job fires", "crontab.guru: 1 next run — Crontab Generator: a line and its run times", "/dev/cron-parser.html", "Cron time zone"],
    ["Check a quoted car payment", "Calculator.net: price, tax, fees and a schedule — Bankrate: prequalify for a real rate", "/dev/loan-calculator.html", "Car payment"],
    ["Convert a tab-separated file", "ConvertCSV: 5 JSON shapes and a template — TableConvert: an editor", "/dev/csv-json-converter.html", "TSV to JSON"],
    ["Read a Bearer token", "jwt.io: a secret field to verify — token.dev: a signing key and a warning", "/dev/jwt-decoder.html", "Bearer token"],
    ["Cost a pool's fee tier", "Uniswap: 0.05/0.30/1.00 on v3 — Raydium: 21 CPMM tiers, 84/12/4", "/dev/slippage-calculator.html", "Pool fee tier"],
    ["Dilute a stock's market cap", "StockAnalysis: a cap per ticker — CompaniesMarketCap: 11,101 ranked", "/dev/fdv-calculator.html", "Diluted market cap"],
    ["Tip on the subtotal or the total", "Calculator.net: no tax field — Omni: a Bill and a Total box", "/dev/tip-split-calculator.html", "Tip and tax"],
    ["Put a lamport in dollars", "CoinGecko: a live price and converter — Solana docs: the rent formula", "/dev/lamports-rent.html", "Lamports in dollars"],
    ["Test a markdown pattern", "Markdown Guide: 21 elements — GitHub Docs: 1–6 headings, an outline", "/dev/markdown-preview.html", "Markdown cheat sheet"],
    ["Extract pages from a PDF", "Adobe: 500 pages, 100 MB, sign in after upload — Sejda: a range, every page, every X", "/dev/pdf-merge.html", "Extract pages"],
    ["Turn an ISO 8601 string into a number", "EpochConverter: ISO and RFC 3339 in, 10/13/16/19 digits out — ISO 8601: week 2026-W50", "/dev/timestamp-converter.html", "ISO 8601"],
    ["Test a phone-number pattern", "regex101: nine flavours, the diagram is Pro — E.164: digits only, fifteen at most", "/dev/regex-tester.html", "Phone number regex"],
    ["Run a job every five minutes", "crontab.guru: the next run and the symbol table — crontab(5): CRON_TZ, RANDOM_DELAY", "/dev/cron-parser.html", "Every 5 minutes"],
    ["Find the weight range for a height", "Calculator.net: four formulas, 59.9–81.0 kg at 180 cm — CDC: 18.5 to under 25", "/dev/bmi-calorie-calculator.html", "Weight for height"],
    ["Read the UTM parameters", "Google's builder: six fields, source and medium required — Analytics Help: five parameters", "/dev/utm-builder.html", "UTM parameters"],
    ["Cost a token unlock", "Tokenomist: 1 future event on free, monthly — CoinGecko: circulating = total − locked", "/dev/fdv-calculator.html", "Token unlock"],
    ["Set a five-minute timer", "vClock: any length to the second, a tested alert — TomatoTimers: 25/5/15, no sign-up", "/dev/pomodoro-timer.html", "Five-minute timer"],
    ["Convert UTC to KST", "timeanddate: UTC+9 all year, 14 hours from New York — World Time Buddy: hour tiles", "/dev/timezone-converter.html", "UTC to KST"],
    ["Price a Solana transaction fee", "Solana docs: 5,000 lamports a signature, CU × price — Helius: 1M credits free", "/dev/priority-fee.html", "Solana fees"]
  ],
  whyHead: "Why “upload” is the number that matters",
  why: [
    "The free cap on these pages is not a pricing quirk; it is the shape of the product. A server has to receive the file, so the free tier counts files, megabytes or sessions — 5 MB on Smallpdf, 20 images on TinyPNG, two test strings on regex101. A tool that works in your tab has no counter to set, because there is no per-file cost on the other side.",
    "The same shape appears when what the server holds is not a file but a record. That is why more than half of these pages are about accounts: a password generator that ends in a vault, a campaign link that needs a login to count clicks, a fee estimate behind an API key, a rate quote behind a phone number, a focus timer whose reports need a login, a valuation dashboard sold per seat, a QR code that stops working when a trial ends, a shade ladder that belongs to a palette site's paid plan. Buying a seat is a fair way to get a service — it is just worth knowing which of these jobs is arithmetic and which one genuinely needs someone else’s computer.",
    "The other side of the same coin is what an upload costs when the service keeps the file. iLoveIMG deletes within two hours, base64encode.org after the first download or 15 minutes, JSONFormatter.org keeps a saved document until you delete it and makes an anonymous save public. None of those are unreasonable; all of them are promises made by someone else about your file. A tab has no retention window."
  ],
  honestyHead: "What this cluster does not claim",
  honesty: [
    "Each page has a section naming what the other tool does better, because in every one of these jobs there is something: OCR and Office conversion for PDFs, a quantiser that beats a canvas on PNG, PCRE and Python flavours for regex, signature verification for JWTs, AVIF and background removal for images, a real vault behind a password generator, workday and holiday rules behind a date calculator, a percentile service behind a fee estimate. Those are reasons to keep the paid tool for that job, and the pages say so.",
    "Where a number is a vendor's published cap, the page names the vendor page it came from and the day it was read. Where a number is a protocol constant or a published standard — the 5,000-lamport base fee, WCAG's 4.5:1, NIST's 15 characters — the page says that instead of dressing it as a vendor claim. Free tiers change without notice; the check date is on every page for that reason.",
    "And no page here says a competitor stores, sells or logs what you give it unless the vendor's own page says so — which is why JSONFormatter.org's localStorage line, WordCounter.net's auto-save and base64-image.de's deletion promise appear as the vendors wrote them. The absence of a promise is not evidence of a crime; it is a reason to read the page you are using."
  ],
  faq: [
    ["Are these tools really free, with no account?", "Yes. The one hundred and fifteen AutoCat pages linked from this cluster open static tools on autocatsol.com, free to use, with no account, no wallet and no upload. The site is funded by advertising and by referral links marked as such, which is why the pages carry ad frames and a referral card."],
    ["If the tool runs in my browser, is my file safe?", "Your file is not uploaded and nothing you type is stored — that part is verifiable by watching the network tab. What a browser page cannot promise is that the script it loaded has not changed since you last visited; the pages here are static files with no third-party script other than the ad and analytics tags named on each page."],
    ["Why compare with a competitor instead of just offering the tool?", "Because the reader is usually mid-task with the other tool open. Knowing that Smallpdf's free tier is two tasks a day or that TinyPNG takes 20 images a session is what decides whether to switch for this file. A page that only says “use ours” does not answer the question the search asked."],
    ["Do these pages work offline?", "The tools do: once the page has loaded, the work happens in the tab, so the network can be off. The pages' ad frames and analytics tag will fail silently offline, which is why the tool itself keeps working."]
  ]
};

module.exports = { PAGES, SHORT, HUB, LAST_CHECKED, TODAY, MODIFIED };

