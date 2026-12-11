/* =====================================================================
   /alternatives/ batch seven, part one — five jobs the cluster had left
   to the tab: the JSON that gets minified before it is sent, the two JSON
   documents that get compared, the cron line someone builds from buttons
   instead of memory, the caption checked against a platform's limit, and
   the small image that has to become a data URI.

   Numbers read on LAST_CHECKED from the vendors' own pages: JSONFormatter.org
   (its minify page lists format / compact / sort / repair, and its home page
   says the last formatted document is kept in the browser's localStorage,
   beside a file upload form and a ?url= loader), CodeBeautify's JSON Minifier
   (the same four actions, a File URL box, ad-supported), Diffchecker's own
   pricing table (Basic: unified view 5 tries a month, character-level 10,
   hide-whitespace 5, custom ignore rules 5, syntax highlighting 5, merge 10;
   Pro + Desktop $15 per user a month, and "your files never leave your
   device" is the Desktop app's line, not the web page's), JSON Diff at
   jsondiff.com (free, semantic compare, source on GitHub), crontab.guru
   ("the quick and simple editor for cron schedule expressions"), Crontab
   Generator (free form, predicted run times, a paid Webcron service beside
   it), Character Count Online (free, instant, no account), WordCounter.net
   (auto-save, top-ten keywords, reading level, grammar and plagiarism
   "optionally"), base64-image.de (1.00 MB limit, images uploaded over HTTPS,
   "the original file is immediately deleted — we never store your images")
   and base64encode.org (100 MB upload, file removed after the first download
   or 15 minutes of inactivity).
   ===================================================================== */
"use strict";

const SEVENTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "json-minifier-no-upload",
    key: "JSONFormatter.org & CodeBeautify",
    title: "JSON Minifier — Shrink a Payload in the Tab, No Upload",
    desc: "Compact a JSON document to one line, sort its keys and see the byte count fall, in a page that keeps no copy — and what the two big JSON sites do with the document you paste there.",
    keywords: "json minifier, minify json online, compact json, remove whitespace from json, json minify no upload, json size reduce, jsonminifier alternative",
    eyebrow: "Alternatives · Minifying JSON",
    h1: "The payload, not the pretty version: minify JSON where nothing keeps a copy",
    lede: "Formatting JSON is for reading it; minifying is for sending it. A request body, a config in an environment variable, a row in a KV store — each wants the document on one line with no spaces to pay for. JSONFormatter.org and CodeBeautify both minify in one click and both are free, so the question on this page is not whether the button exists. It is what happens to the document afterwards: JSONFormatter's own home page says the last JSON you formatted is kept in the browser's localStorage, and the CodeBeautify page carries a File URL box that fetches someone else's file into its editor.",
    badges: ["Minify, sort, validate", "Byte count shown", "No stored copy"],
    verdictHead: "Both incumbents minify correctly. One keeps the last document on the device; neither tells you what the line costs you.",
    verdict: [
      "<b>JSONFormatter.org</b> is the site most people mean by \"JSON formatter\", and its minify page lists four actions worth having: format with 2, 3 or 4 spaces, compact by removing all whitespace, sort the contents, and repair quotes and escapes. Its home page states the last formatted JSON is stored in the browser's localStorage, which is a convenience on a shared machine and a copy of the document on a shared machine.",
      "<b>CodeBeautify's JSON Minifier</b> offers the same four actions behind a plain editor, with a File URL field that loads a remote JSON file and an ad frame above the box. Free, no account, and the output is a text area rather than a download unless you copy it.",
      "<b>AutoCat</b> is one page that formats, minifies, sorts keys at every level and validates with the exact line and column of the break. The byte count before and after minifying is printed, so the saving is a number you can quote, and once the page has loaded nothing you paste leaves the tab — there is no localStorage copy of it to clear later."
    ],
    cols: ["JSONFormatter.org (free)", "CodeBeautify (free)", "AutoCat JSON formatter"],
    rows: [
      ["Minify to one line", "Yes, one button", "Yes, one button", "Yes, one button"],
      ["Format with 2, 3 or 4 spaces", "Yes, three levels", "Yes, indentation choice", "Yes, two to eight spaces"],
      ["Sort the contents", "Yes", "Yes, sort and transform", "Yes, every level"],
      ["Repair broken JSON", "Yes, quotes and escapes", "Yes, plus comments and JSONP", "No — it names the line and column instead"],
      ["Key order kept or changed", "Kept unless you sort", "Kept unless you sort", "Kept unless you sort, at every level"],
      ["Byte count after minifying", "Not shown", "Not shown", "Shown, before and after"],
      ["What happens to the document", "Last formatted JSON kept in browser localStorage (their home page)", "Stays in the editor; a File URL box fetches remote files", "Nothing stored; no copy to clear"],
      ["Requests the page makes for your JSON", "0 after load", "1 if you use the File URL box", "0"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "After a reload, no", "No", "Yes, once the page has loaded"],
      ["Cost", "Free, ad-supported", "Free, ad-supported", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where JSONFormatter.org and CodeBeautify are still the better tool",
    strength: [
      "Repair is the one action this page deliberately does not offer. JSONFormatter and CodeBeautify both try to fix single quotes, stray commas, unquoted keys and JSONP wrappers — useful when the document came out of a log line or a hand-edited config. AutoCat validates and refuses, with the line and column, because a formatter that silently repairs a broken payload can hide the bug that produced it.",
      "Both sites also go further on inspection: JSONFormatter has a tree view, a graph view and hover previews for image URLs, and CodeBeautify carries the wider family of converters next door. If the job is exploring an unfamiliar API response rather than shipping it, those views are worth the localStorage copy."
    ],
    limitsHead: "What a minified line hides",
    limits: [
      "Minifying is lossless for the data and lossy for the diff. A reviewer comparing two one-line documents cannot see what changed, so the sane order is format, read, then minify at the last moment — which is why the same page keeps both modes instead of only the compactor.",
      "The saving is also smaller than people expect on already-compact APIs. Whitespace is what minifying removes, so a response from a server that never indents loses almost nothing, while a hand-formatted config can lose a third of its bytes. The page prints the before and after in bytes so the saving is measured, not assumed.",
      "And a byte count is not a payload limit. The minified document still has to fit whatever the destination accepts, and the number that matters there is the encoded length after the request wrapper, not the character count in the editor."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Minify, and the three JSON jobs that usually follow it.",
    tools: [
      ["JSON Formatter & Validator", "Format, minify, sort keys at every level and validate with the exact line and column — nothing uploaded.", "Open /dev/json-formatter.html"],
      ["Diff Checker", "When the question is what changed between the pretty version and the minified one.", "Open /dev/diff-checker.html"],
      ["Base64 & URL Encoder", "When the minified document has to go inside a header, a query string or a data URI.", "Open /dev/base64-url.html"],
      ["CSV ⇄ JSON Converter", "When the payload started life as a spreadsheet export.", "Open /dev/csv-json-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Paste the document and read the error first", "A payload that fails to parse will fail at the other end too. Validation runs before minifying, and the line and column point at the character that broke it rather than at \"invalid JSON\"."],
      ["Minify, then read the byte count", "One click compacts the document to a single line. The page prints the size before and after, so the saving is a number you can put in a ticket instead of a feeling."],
      ["Copy and close the tab", "The document exists in the text area and nowhere else: no localStorage copy, no server round trip, no account to sign out of. With the network off the page still minifies."]
    ],
    stripTitle: "autocat · json minifier · what leaves the tab",
    strip: [
      ["Document sent anywhere", "0", "ok"],
      ["Copy kept after you close", "none", "ok"],
      ["Byte count shown", "yes", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Sort keys at every level", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "JSON minifying, the questions that come up",
    faq: [
      ["What does minifying JSON actually remove?", "Whitespace between tokens: spaces, tabs and line breaks outside string values. It never changes a key, a value or the order of either, so a parser reads exactly the same document back. Inside a string, a space is data and stays; that distinction is why a formatter rather than a regex is the right tool for the job."],
      ["How much smaller does a minified document get?", "It depends entirely on how it was written. A document indented with four spaces and one key per line can lose a third of its bytes; a response from an API that never indents loses almost nothing. The page prints both sizes so you can see the saving for the document in front of you rather than a rule of thumb."],
      ["Does sorting keys change what the JSON means?", "No. JSON objects are unordered by definition, and every parser reads them into a map rather than a sequence, so sorting keys is safe for the data. It does make diffs noisy the first time, because every key that moved shows as a change; sort once, commit, and later diffs get cleaner."],
      ["Is my document stored anywhere?", "Not on this page: it lives in the text area while the tab is open and disappears when you close it, and no request carries it anywhere. That is worth checking on any formatter you use — JSONFormatter.org, for one, says on its own home page that the last formatted JSON is kept in the browser's localStorage, which is a copy you may not have asked for."],
      ["Can it fix a document that is not valid JSON?", "No, and that is a choice. Validation reports the first line and column that breaks and stops there. Repair features exist on other sites; a repaired payload usually hides the quoting bug that produced it, which is a thing to fix at the source rather than in the transport."]
    ],
    sources: [
      ["JSONFormatter.org — JSON Minify (format, compact, sort, repair)", "https://jsonformatter.org/json-minify"],
      ["JSONFormatter.org — home page, the last formatted JSON kept in browser localStorage", "https://jsonformatter.org/"],
      ["CodeBeautify — JSON Minifier (compact, sort, repair, File URL)", "https://codebeautify.org/jsonminifier"],
      ["AutoCat — JSON Formatter & Validator (the tool this page links)", "https://autocatsol.com/dev/json-formatter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026 and every figure is the one each publishes; neither states a size cap for the paste box, so no cap is claimed here. AutoCat's column describes the tool on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "json-diff-checker",
    key: "Diffchecker & JSON Diff",
    title: "JSON Diff — Compare Two JSON Documents Without Uploading",
    desc: "Compare two JSON documents and see which keys changed, with no account and no monthly try limit — against Diffchecker's five unified tries a month and a semantic diff tool that runs in its own tab.",
    keywords: "json diff, compare two json files, json compare tool, semantic json diff, jsondiff alternative, json diff online, diffchecker json",
    eyebrow: "Alternatives · JSON diffs",
    h1: "Two JSON documents, one difference: which key changed",
    lede: "A JSON diff is a small question with a large blast radius: did the deploy change a number, a name or the shape of an object? A line diff answers it badly, because re-indenting or re-ordering a document rewrites every line without changing a value. Diffchecker is the name most people know and its free tier is real — but its own pricing table limits the unified view to five tries a month and character-level differences to ten, and the line that says your files never leave your device belongs to its Desktop app, not the web page. JSON Diff at jsondiff.com compares semantically and is free; AutoCat's diff checker is the line-and-word view with the options that make a JSON diff readable.",
    badges: ["Semantic answer", "Ignore whitespace", "No try limit"],
    verdictHead: "All three can show you a difference. Only one of them is built to say which value changed.",
    verdict: [
      "<b>Diffchecker</b> is the best-known diff on the web and its free tier is generous in spirit: side-by-side and word-level differences are free, while the unified view, the real-time editor, hiding whitespace, custom ignore rules and syntax highlighting are capped at five tries a month and character-level differences at ten. Pro + Desktop is $15 per user a month, and the privacy line on its pricing page — \"your files never leave your device\" — describes the Desktop app.",
      "<b>JSON Diff (jsondiff.com)</b> does the thing a line diff cannot: it parses both documents and reports the differences between the objects, so a moved key is not a change and a changed number is. It is free, needs no account, and its source is on GitHub. It is also a single-purpose page: there is no ignore-case option, no word-level view and nothing for non-JSON text.",
      "<b>AutoCat</b> is a line-and-word diff with the controls that matter for JSON pasted side by side: ignore case, ignore whitespace, ignore blank lines, and a word-level highlight inside a changed line. It does not parse the documents, so it will show a key that moved as a change — the semantic reading is the one thing JSON Diff does better."
    ],
    cols: ["Diffchecker Basic (free)", "JSON Diff, jsondiff.com (free)", "AutoCat diff checker"],
    rows: [
      ["Side-by-side view", "Yes", "Two panes", "Yes"],
      ["Unified view on the free tier", "5 tries a month", "—", "Not a separate view; the panes scroll together"],
      ["Character-level differences", "10 tries a month", "Semantic, by value", "Word-level inside a line"],
      ["Ignore whitespace", "5 tries a month", "Not needed — it parses", "Yes, with blank lines too"],
      ["Ignore case", "Pro", "Not offered", "Yes"],
      ["Syntax highlighting", "5 tries a month", "JSON only, by nature", "Plain text, both panes"],
      ["Reports which key changed", "No — it reports lines", "Yes, by object path", "No — it reports lines and words"],
      ["Account or sign-up", "Not required to compare; Pro is per user", "Not required", "Never asked"],
      ["Where the comparison happens", "Their web app; the Desktop app is the offline one", "In the page", "In the tab"],
      ["Cost", "Free tier; Pro + Desktop $15 per user a month", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Diffchecker and JSON Diff are still the better tool",
    strength: [
      "JSON Diff is the right answer to \"which value changed\", and this page says so plainly. It parses both documents, walks the objects and reports paths and values, so a key that moved between releases does not masquerade as an edit. If that is the question, open it — the free page does the job better than a line diff can.",
      "Diffchecker carries what a general diff needs: a file drop, PDF and image comparison, a unified view, custom ignore rules, syntax highlighting for dozens of languages and a Desktop app that keeps the comparison off the network entirely. When the two things being compared are not JSON, it is the more capable tool by a wide margin."
    ],
    limitsHead: "What a line diff does to a JSON file",
    limits: [
      "Re-indent a document and every line changes. That is not a bug in any of these tools; it is what comparing lines means. The practical fix is to minify or format both sides the same way first, which is why the JSON formatter on this site sits next to this page — same page family, one step apart.",
      "Order is the second trap. Two arrays with the same members in a different order are semantically different in JSON, and a diff shows them as different, correctly. Two objects with the same members in a different order are semantically identical, and a line diff still shows every line as changed. Only a parser can tell those apart.",
      "And the try limits bite at the moment you are iterating. Five unified views a month is enough to compare two documents once and not enough to compare them after every edit, which is exactly how a debugging session goes."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The diff, plus the two pages that make a JSON diff readable.",
    tools: [
      ["Diff Checker", "Two texts side by side, word by word, with ignore-case and ignore-whitespace options — nothing uploaded.", "Open /dev/diff-checker.html"],
      ["JSON Formatter & Validator", "Format or minify both sides the same way before comparing them.", "Open /dev/json-formatter.html"],
      ["CSV ⇄ JSON Converter", "When the two documents are better read as a table.", "Open /dev/csv-json-converter.html"],
      ["Base64 & URL Encoder", "When a document is embedded in a header or a query string.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Make both sides comparable first", "Paste the older document and the newer one. If one is minified and the other is indented, run both through the formatter first; otherwise every line differs and nothing useful shows."],
      ["Turn off the noise", "Ignore whitespace and blank lines, and ignore case when the documents differ only in letter case. What is left is the change you were actually looking for."],
      ["Read the word-level highlight", "A changed line is marked as a line, and the words inside it are marked against each other, so a changed number is visible without reading the whole line. Nothing is stored and no request carries the documents."]
    ],
    stripTitle: "autocat · diff checker · what leaves the tab",
    strip: [
      ["Documents sent anywhere", "0", "ok"],
      ["Try limit", "none", "ok"],
      ["Ignore case and whitespace", "yes", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Copy kept after you close", "none", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Comparing JSON, the questions that come up",
    faq: [
      ["Why is a line diff bad at comparing JSON?", "Because JSON's meaning does not depend on its layout. Re-indenting, re-ordering keys or minifying rewrites every line of the file without changing a single value, and a line diff reports all of it as change. The reverse also happens: a value can change inside one very long minified line, and the diff shows one enormous line as different."],
      ["What is a semantic JSON diff?", "A comparison that parses both documents and walks the resulting objects, so it can say that the path user.plan changed from basic to pro, that an array gained one element, or that nothing changed at all despite different formatting. JSON Diff at jsondiff.com does exactly this, in the browser, for free."],
      ["Is it safe to paste an API response with tokens in it?", "Only into a page that runs in your tab and makes no request with the text. This page does that, and Diffchecker's Desktop app is explicitly built that way. Before pasting, though, the better habit is to replace the token value with a placeholder: a diff does not need the secret to show that a field changed."],
      ["Does the free tier of Diffchecker really limit the unified view?", "Its own pricing table says so: unified view, real-time editor, hiding whitespace, custom ignore rules and syntax highlighting are each limited to five tries a month on Basic, and character-level differences to ten. Side-by-side and word-level differences are not limited. The table is the source, and it moves, so read it before relying on a number here."],
      ["What is the quickest way to compare two versions of a config file?", "Format both with the same indentation, ignore whitespace and blank lines, then compare. If the file is JSON or YAML, prefer a parser-based diff, because a key that moved is not a change and only a parser can tell you that."]
    ],
    sources: [
      ["Diffchecker — pricing and the Basic plan's per-feature try limits", "https://www.diffchecker.com/pricing/"],
      ["JSON Diff — the semantic JSON compare tool (source on GitHub)", "https://www.jsondiff.com/"],
      ["AutoCat — Diff Checker (the tool this page links)", "https://autocatsol.com/dev/diff-checker.html"]
    ],
    finePrint: "Diffchecker's pricing table and the JSON Diff page were read on 12 December 2026. The try limits quoted are the ones Diffchecker prints in that table; plans change, so the table is the page to check. AutoCat's column describes the diff checker on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cron-expression-builder",
    key: "crontab.guru & Crontab Generator",
    title: "Cron Expression Builder — Buttons, English and Next Runs",
    desc: "Build a five-field cron expression with buttons, read it back in plain English and see the next ten run times — with no account and no cron service to sign up for.",
    keywords: "cron expression builder, cron generator, crontab generator online, build cron expression, cron schedule generator, cron maker, cron syntax helper",
    eyebrow: "Alternatives · Cron",
    h1: "Five fields, built with buttons, read back in English",
    lede: "Cron's five fields are easy to read and hard to remember: the minute comes first, the day of the week is zero for Sunday, and */15 in the hour field means something different from 15 in the minute field. crontab.guru is the reference everyone bookmarks and Crontab Generator is the form people land on when they want a line rather than an explanation. Both are free. What differs is whether the page explains the line you just built, and whether the page that builds it is also selling you a service to run it.",
    badges: ["Buttons, not memory", "Plain English", "Next ten runs"],
    verdictHead: "Both build a correct line. One explains it, one predicts the runs, and one of them would like to run your cron for you.",
    verdict: [
      "<b>crontab.guru</b> is the standard reference and calls itself \"the quick and simple editor for cron schedule expressions\": type a schedule and it explains it in words, with a few named examples beside the box. It is free, needs no account, and its dashboard — a self-hosted control panel — is open source rather than a subscription.",
      "<b>Crontab Generator</b> is the form-first approach: dropdowns for minutes, hours, days of month, months and days of week, a generated crontab line to copy, and a list of predicted run times underneath it so you can see what you just asked for. Beside the free generator it advertises a Webcron service, which is the paid way to have the job actually run.",
      "<b>AutoCat</b> does both directions on one page: paste a five-field expression and it is explained in plain English with the next ten run times, or build it from buttons and watch the explanation change as the fields do. The page is a file in your tab, so the schedule is not something a service remembers for you."
    ],
    cols: ["crontab.guru (free)", "Crontab Generator (free)", "AutoCat cron parser"],
    rows: [
      ["Fields understood", "5", "5", "5"],
      ["Build from buttons or dropdowns", "No — you type the line", "Yes, 5 dropdowns", "Yes, buttons per field"],
      ["Expression explained in English", "Yes, as you type", "No — it shows the line and the runs", "Yes, as you type or as you build"],
      ["Next run times", "Yes", "Yes, under the generated line", "Yes, the next 10"],
      ["Named examples to start from", "Yes, a list beside the box", "Presets in the dropdowns", "Presets and a build mode"],
      ["Six-field or seconds syntax", "5 fields only", "5 fields only", "5 fields only, and it says so"],
      ["Runs the job for you", "No", "Only through the paid Webcron service beside it", "No — it is a calculator"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where your schedule goes", "Their page", "Their page", "Your tab, and nowhere else"],
      ["Cost", "Free", "Free generator; Webcron service is paid", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where crontab.guru and Crontab Generator are still the better tool",
    strength: [
      "crontab.guru owns the edge cases. It knows the day-of-week names, the ranges and the step syntax in the depth a person debugging a real crontab needs, it keeps a set of named schedules to copy, and its dashboard is a self-hosted open-source control panel rather than a hosted account. When the question is \"why did this fire at the wrong hour\", it is the reference.",
      "Crontab Generator's predicted run list is genuinely useful before the line is deployed, and its dropdowns remove the field-order mistake completely. If the only thing you need is a line to paste into crontab -e, and you would rather click than type, its form is the faster route."
    ],
    limitsHead: "What a cron line still will not tell you",
    limits: [
      "Neither page, and not this one, can tell you which timezone the server keeps. The same schedule fires at different wall-clock times on a host in UTC and a host in Asia/Seoul, and that is the single most common cron surprise. The expression is timezone-free; the machine is not.",
      "Day-of-month and day-of-week interact with an OR when both are restricted, in the classic Vixie cron that most systems follow. A line that says 0 0 1 * 1 runs on the first of the month and on every Monday, not on Mondays that are the first. Reading the line in English is how that mistake gets caught, which is why the explanation sits beside the builder here.",
      "And cron does not catch up. A job that was due while the machine was off does not run twice when it comes back, and a job that runs longer than its interval starts a second copy. The schedule is only the timetable; overlap is a property of the job."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Build the line, read it back, and see what it will do next.",
    tools: [
      ["Cron Expression Parser", "A five-field expression in plain English and the next ten run times, or build one with buttons — nothing uploaded.", "Open /dev/cron-parser.html"],
      ["Unix Timestamp Converter", "When the question is what time a run actually landed at, in a log.", "Open /dev/timestamp-converter.html"],
      ["Time Zone Converter", "When the schedule and the people reading it are in different zones.", "Open /dev/timezone-converter.html"],
      ["Date Calculator", "When the schedule is \"every 90 days\" and the question is when that lands.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Start from the line you have, or from buttons", "Paste an existing expression to have it explained, or click the fields to build one. The five fields stay in crontab order, minute first, so what you build is what you would type."],
      ["Read the sentence and the next ten runs", "The English line is the check that the expression says what you meant, and the run list is the check that the calendar agrees — including the month-end and leap-year cases that a sentence can hide."],
      ["Copy the line into the crontab", "Nothing is saved and nothing is scheduled: this page is a calculator, not a service. The line goes where you put it, and the machine's own timezone is the next thing to check."]
    ],
    stripTitle: "autocat · cron parser · what leaves the tab",
    strip: [
      ["Schedule sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Next run times", "10", "ok"],
      ["Fields", "5", ""],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Cron, the questions that come up",
    faq: [
      ["Which field comes first in a cron expression?", "Minutes, then hours, then day of month, then month, then day of week. A line reading 30 9 * * 1-5 means 09:30 on weekdays: 30 minutes, hour 9, any day of the month, any month, Monday to Friday. Getting the first two the wrong way round is the classic mistake, and it produces a schedule that runs at an odd hour rather than an error."],
      ["What does */15 mean in cron?", "Every fifteen units of that field, starting at zero. In the minute field */15 gives 0, 15, 30 and 45; in the hour field it gives midnight, 06:00, 12:00 and 18:00. A bare 15 in the minute field means only minute 15 of every hour, which is a different schedule entirely."],
      ["Is Sunday 0 or 7?", "Both, in the classic five-field syntax: 0 and 7 both mean Sunday, and ranges like 1-5 mean Monday to Friday. Some implementations, including Quartz-style six- and seven-field syntax, use 1 for Sunday instead, which is one reason a line copied from a Java scheduler can behave oddly in crontab."],
      ["Why does my cron job run at the wrong time?", "Almost always the host's timezone, or daylight saving. The expression has no timezone of its own; it is interpreted in the machine's zone, and a job set for 02:30 can skip a day when the clocks move forward at 02:00. Check the server's zone before rewriting the expression."],
      ["Can I build a cron expression without memorising the fields?", "Yes — the buttons on this page build the five fields in order and explain the result as you go, and Crontab Generator's dropdowns do the same job with presets. The one thing no builder can decide for you is the timezone and the overlap behaviour of the job itself."]
    ],
    sources: [
      ["crontab.guru — the cron schedule expression editor", "https://crontab.guru/"],
      ["Crontab Generator — free form, predicted run times, paid Webcron beside it", "https://crontab-generator.org/"],
      ["AutoCat — Cron Expression Parser (the tool this page links)", "https://autocatsol.com/dev/cron-parser.html"]
    ],
    finePrint: "Both competitor sites were read on 12 December 2026; neither publishes a cap on the number of expressions you may check, so none is claimed here. AutoCat's column describes the cron parser on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "character-limit-checker",
    key: "Character Count Online & WordCounter.net",
    title: "Character Limit Checker — X, SMS, Instagram, Meta in One Box",
    desc: "Count characters with and without punctuation against the limit that actually applies — 280 for X, 160 for an SMS, 2,200 for an Instagram caption — and see how much room is left as you type.",
    keywords: "character limit checker, twitter character counter, instagram caption character limit, sms character count, tweet length checker, meta description length, character counter for posts",
    eyebrow: "Alternatives · Character limits",
    h1: "The limit that applies, and how much of it is left",
    lede: "A character counter answers a question nobody asks — \"how many characters is this\" — while the question people actually have is \"does this fit\". Character Count Online and WordCounter.net are both good counters and both free, with more detail than most writers need: sentences, paragraphs, keyword density, reading level. Neither puts the platform's number in front of you while you type. AutoCat's counter does, with the limits people hit most often already in the list.",
    badges: ["7 preset limits", "With and without spaces", "No account"],
    verdictHead: "Both count correctly. The difference is whether the number they give is compared with anything.",
    verdict: [
      "<b>Character Count Online</b> is the cleanest counter on the web: characters, words, sentences, paragraphs and spaces, updated instantly, with keyword density in an options menu. Free, no account, no advertising wall in front of the box. It reports; it does not judge.",
      "<b>WordCounter.net</b> is the writing-tool version: reading and speaking time, the top ten keywords with density, a reading-level indicator, and optional grammar and plagiarism checking. Its auto-save feature is a convenience while you type and a copy of the text on someone else's server while it is saved.",
      "<b>AutoCat</b> counts the same things and adds the one line that matters: a limit picker with X's 280, an SMS's 160, a Google title's 60, a meta description's 160, an Instagram caption's 2,200, a LinkedIn post's 3,000 and a 1,000-character 자기소개서, with the remaining room or the overflow shown in characters as you type."
    ],
    cols: ["Character Count Online (free)", "WordCounter.net (free)", "AutoCat word & character counter"],
    rows: [
      ["Characters with and without spaces", "Yes, separately", "Yes, separately", "Yes, both at once"],
      ["Words, sentences, paragraphs", "Yes", "Yes, plus unique words", "Yes"],
      ["Preset platform limits", "No", "No", "7 presets, from 60 to 3,000"],
      ["Limit for an X post", "—", "—", "280"],
      ["Limit for an SMS", "—", "—", "160"],
      ["Limit for an Instagram caption", "—", "—", "2,200"],
      ["Room left against the limit", "No", "No", "Yes, live, per preset"],
      ["Reading and speaking time", "No", "Yes, at a chosen words per minute", "Yes"],
      ["Keyword density", "Yes, configurable", "Yes, top ten", "Yes"],
      ["Text saved between visits", "Nothing saved", "Auto-save while you type", "Nothing saved"],
      ["Account or sign-up", "Not required", "Not required for counting", "Never asked"],
      ["Where the text goes", "Their page", "Their page, and the auto-save store", "Your tab"],
      ["Cost", "Free", "Free; grammar and plagiarism checks are optional add-ons", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Character Count Online and WordCounter.net are still the better tool",
    strength: [
      "WordCounter.net is a writing tool, and a good one: reading level, speaking time at a words-per-minute you choose, keyword density for the whole document and grammar checking next to it. If the job is editing a draft rather than fitting a caption, it is the more useful page, and its auto-save is a real safety net on a long piece.",
      "Character Count Online is the faster page. It loads with a box and five numbers, keeps a density list in an options menu, and does not ask anything of you. When the only job is a raw count with no limit in sight, it is one keystroke from the answer."
    ],
    limitsHead: "What a character count still gets wrong",
    limits: [
      "A limit is counted in the platform's own units, and they are not all characters. An X post counts most Latin characters as one and most CJK and emoji as two, an SMS is 160 characters only while it stays in the GSM-7 alphabet and 70 per segment once a single character forces UCS-2. A plain character count is the right first approximation and not the last word.",
      "Punctuation and spaces count. So does a trailing newline on some platforms and not on others. The page here reports with and without spaces side by side precisely because a form that says \"1,000자\" and a form that says \"1,000 characters\" are not always counting the same thing.",
      "And a limit is not a target. Fitting exactly 280 characters on X means no room for a quote post, no room for a link preview's framing, and nothing for the edit you will want after posting. Leaving a line of headroom is cheaper than deleting a sentence later."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The count, the limit, and the pages that share the same text.",
    tools: [
      ["Word Counter", "Characters with and without spaces, words, sentences, reading time, keyword density and a live limit check — nothing uploaded.", "Open /dev/word-counter.html"],
      ["Markdown Preview", "When the caption is Markdown and the rendered length is what counts.", "Open /dev/markdown-preview.html"],
      ["UTM Builder", "When a link goes in the post and the URL length eats the budget.", "Open /dev/utm-builder.html"],
      ["QR Code Generator", "When the text will not fit at all and a link has to carry it.", "Open /dev/qr-generator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Paste the text and pick the destination", "Choose the platform from the limit list — X, SMS, a Google title, a meta description, an Instagram caption, a LinkedIn post or a 1,000-character form — and the counter compares against that number instead of nothing."],
      ["Read the room left, not the total", "The line shows characters remaining or the overflow, so the edit is aimed at a number. Characters with and without spaces sit side by side because some forms count one and some the other."],
      ["Cut to fit, then close the tab", "Nothing is stored: the text lives in the box while the page is open. Reading time and keyword density update with the cut so a trimmed caption still reads at the pace you wanted."]
    ],
    stripTitle: "autocat · word counter · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Preset limits", "7", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Text kept after you close", "none", "ok"],
      ["Characters with / without spaces", "both", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Character limits, the questions that come up",
    faq: [
      ["How many characters can I post on X?", "280 for a standard post, and that budget is counted in the platform's own weighted units rather than in Unicode code points: most Latin letters, digits and punctuation count as one, while most Chinese, Japanese and Korean characters and most emoji count as two. A counter that counts every character as one will under-report a Korean or emoji-heavy post."],
      ["How long can an Instagram caption be?", "2,200 characters, with up to 30 hashtags and up to 20 mentions in the caption and comments together. The caption is also truncated in the feed after roughly the first 125 characters, which is a display limit rather than a posting limit — worth knowing when the first line has to carry the post."],
      ["Why does an SMS split at 160 characters?", "Because 160 is the payload of one SMS segment in the GSM-7 alphabet. If a single character falls outside that alphabet — an emoji, a curly quote, a Korean syllable — the whole message is re-encoded as UCS-2 and the segment drops to 70 characters, so one stray character can turn a one-part message into three."],
      ["How long should a meta description be?", "Google does not publish a character limit, and it rewrites descriptions often. The widely used working number is around 155–160 characters, which is where the search result usually truncates on desktop; the page here uses 160 because that is the number in most SEO checklists and the one you can count against."],
      ["Does a character count include spaces?", "It depends on who is counting, which is why the page shows both. Word processors and most publishers count with spaces; some forms and databases count without, and a few count bytes rather than characters, where a Korean syllable is three bytes in UTF-8. When a form gives a number, check which of the three it means before trimming."]
    ],
    sources: [
      ["Character Count Online — the free character and word counter", "https://www.charactercountonline.com/"],
      ["WordCounter.net — counts, auto-save, reading level and optional checks", "https://wordcounter.net/"],
      ["X — help centre on counting characters in a post", "https://help.x.com/en/using-x/how-to-post"],
      ["AutoCat — Word Counter (the tool this page links)", "https://autocatsol.com/dev/word-counter.html"]
    ],
    finePrint: "The two counters were read on 12 December 2026 and neither publishes a cap on the text you may paste, so none is claimed. Platform limits are the platforms' own published numbers, and they change; the preset list on this site is dated with the page. AutoCat's column describes the counter on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "image-to-base64-data-uri",
    key: "base64-image.de & base64encode.org",
    title: "Image to Base64 — a Data URI Built Without Uploading the File",
    desc: "Turn a small PNG, JPG or SVG into a Base64 data URI for CSS or an email template, in the tab — against a 1 MB upload limit on one site and a 100 MB upload on the other.",
    keywords: "image to base64, base64 image converter, data uri generator, png to base64, base64 encode image without upload, css background image base64, svg to base64",
    eyebrow: "Alternatives · Images as data URIs",
    h1: "A small image as a string, without the photo leaving the machine",
    lede: "A data URI is a small, specific trick: an icon or a logo embedded in the CSS so it costs no request, or a signature inside an HTML e-mail so no client blocks it. Both jobs start with a file, and both of the well-known encoders take that file by uploading it. base64-image.de is explicit about it — images are uploaded over HTTPS, then \"the original file is immediately deleted\" — and base64encode.org takes files up to 100 MB and removes them after the first download or fifteen minutes. AutoCat's file mode reads the bytes from disk in the tab and never sends them anywhere.",
    badges: ["Local file mode", "Data URI output", "No upload"],
    verdictHead: "All three produce the same string. Two of them receive your file first.",
    verdict: [
      "<b>base64-image.de</b> is the purpose-built one: it takes JPEG, PNG, GIF, WebP, SVG, BMP, ICO, TIFF, AVIF and HEIC, can compress or resize before encoding, and hands back an img tag and a CSS background declaration in one click. Its own page states the limit of 1.00 MB and that the image is uploaded to their server and deleted immediately afterwards.",
      "<b>base64encode.org</b> accepts a 100 MB file, offers URL-safe output, line splitting at 76 characters and a live mode for text, and says the uploaded file is removed after the first download attempt or fifteen minutes of inactivity. For a text string or a big binary it is the more capable page.",
      "<b>AutoCat</b> reads the file locally: FileReader gives the bytes, the page encodes them, and the data URI appears with the MIME type and the size before and after the unavoidable 33% Base64 overhead. There is no upload to delete, no 1 MB ceiling, and no fifteen-minute window in which a copy exists."
    ],
    cols: ["base64-image.de (free)", "base64encode.org (free)", "AutoCat Base64 tool"],
    rows: [
      ["File size ceiling", "1.00 MB", "100 MB", "Your device's memory"],
      ["Where the file goes", "Uploaded over HTTPS, then \"immediately deleted\"", "Uploaded, removed after the first download or 15 minutes", "Read in the tab, never sent"],
      ["Output as a data URI", "Yes, img tag and CSS declaration", "Base64 text; the prefix is yours to add", "Yes, with the MIME type"],
      ["Formats named on the page", "JPEG, PNG, GIF, WebP, SVG, BMP, ICO, TIFF, AVIF, HEIC", "Any file", "Any file the browser can read"],
      ["Compress or resize before encoding", "Yes", "No", "No — resize on the image compressor first"],
      ["URL-safe Base64 option", "No", "Yes, Base64URL", "Yes, Base64 and Base64URL"],
      ["Line wrapping", "Not offered; it is one string", "76-character chunks, or one line", "64 or 76 columns, or one line"],
      ["Account or sign-up", "Not required; an API account exists", "Not required", "Never asked"],
      ["Cost", "Free", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where base64-image.de and base64encode.org are still the better tool",
    strength: [
      "base64-image.de does the image work that a plain encoder cannot: it compresses and resizes before encoding, accepts HEIC straight off an iPhone, and produces the exact img tag and background-image declaration a stylesheet wants. For a logo that has to go into an e-mail template at a given width, that is a shorter path than resizing elsewhere first.",
      "base64encode.org handles the cases this page deliberately does not: a 100 MB file, MIME-style 76-character line wrapping for an e-mail body, URL-safe output for a value that will travel in a query string, and a live mode for text. Its page also explains the trade-offs honestly, including where Base64 makes an image worse."
    ],
    limitsHead: "What a data URI costs",
    limits: [
      "Base64 is about a third larger, always: three bytes become four characters. A 10 KB icon becomes roughly 13.3 KB of CSS, and that CSS is usually render-blocking, so embedding an icon above the fold trades a request for bytes on the critical path. The page prints both sizes so the trade is a number.",
      "It also cannot be cached separately. An image file is cached once and reused across pages; a data URI inside a stylesheet is re-downloaded with the stylesheet whenever that changes, and it inflates every HTML page that inlines it. Small and reused is the shape that works; large and repeated is the shape that hurts.",
      "And in e-mail, Base64 is not a guarantee of display. Gmail clips messages over roughly 102 KB, and some clients strip data URIs regardless. The signature logo that renders in one client can be a broken image in another, which is a reason to test where it will be read."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The encoder, plus the two pages a data URI usually follows.",
    tools: [
      ["Base64 & URL Encoder", "Base64, Base64URL and percent-encoding, UTF-8 safe, with a local file mode that reads bytes from disk — nothing uploaded.", "Open /dev/base64-url.html"],
      ["Image Compressor", "Shrink or resize the image before it becomes a string, so the Base64 payload is smaller to begin with.", "Open /dev/image-compressor.html"],
      ["JSON Formatter & Validator", "When the data URI goes into a JSON config and the document has to stay valid.", "Open /dev/json-formatter.html"],
      ["Diff Checker", "When two builds of the same stylesheet need comparing.", "Open /dev/diff-checker.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the file in file mode", "The page reads it with the browser's own FileReader. Nothing is posted: the bytes exist in the tab, are encoded there, and the size before and after is printed so the 33% overhead is visible."],
      ["Copy the data URI, prefix included", "The output starts with data:, then the MIME type, then ;base64, and then the string. A missing MIME type is the usual reason a pasted data URI renders as a broken image, so the page builds the prefix rather than leaving it to you."],
      ["Paste it into the CSS or the e-mail", "The value works in an img src, a background-image or a font-face. Keep the original file, because a data URI is a copy of the image rather than a replacement for one, and the page stores nothing."]
    ],
    stripTitle: "autocat · base64 · what leaves the tab",
    strip: [
      ["File uploaded", "no", "ok"],
      ["Copy left on a server", "none", "ok"],
      ["Size before and after", "shown", "ok"],
      ["Ceiling", "your memory", ""],
      ["Account or e-mail", "not asked", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Images as data URIs, the questions that come up",
    faq: [
      ["What is a Base64 data URI for an image?", "A string that carries the whole image in the page: data:image/png;base64, followed by the Base64 of the file's bytes. Put it in an img src or a CSS background-image and the browser draws the image without a second request. It is the same bytes as the file, rewritten in a 64-character alphabet so they survive being pasted into text."],
      ["Why is the Base64 version bigger than the original?", "Because Base64 maps three bytes to four characters. Every 3 bytes of the file become 4 characters of text, so the string is about 33% longer than the file. That is unavoidable in the format; the only way to make the result smaller is to make the image smaller before encoding, which is what the compressor on this site is for."],
      ["How large an image should I embed?", "The usual advice is under about 10 KB, which covers favicons, small logos and simple icons. Above that the render-blocking cost of the stylesheet outweighs the saved request, and the image cannot be cached on its own. A photograph in a data URI is almost always the wrong trade."],
      ["Is my image uploaded if I use this page?", "No. The file is read from disk by the browser and encoded in the tab; no request carries it anywhere. The two sites compared here both upload the file — base64-image.de says so on the page and states it deletes the original immediately, and base64encode.org removes it after the first download or fifteen minutes — which is fine if you accept the copy existing at all."],
      ["Does a data URI work in an HTML e-mail?", "Sometimes. Many clients render them, some strip them, and Gmail clips a message over roughly 102 KB, which a few embedded images will reach quickly. It is a reasonable trick for a small signature logo and a poor one for a newsletter header; test in the clients your readers actually use."]
    ],
    sources: [
      ["base64-image.de — image encoder, 1.00 MB limit, uploaded and deleted immediately", "https://www.base64-image.de/"],
      ["base64-image.de — FAQ, the 1.00 MB limit and why it exists", "https://www.base64-image.de/faq"],
      ["base64encode.org — file encoding, 100 MB maximum, removed after download or 15 minutes", "https://www.base64encode.org/"],
      ["AutoCat — Base64 & URL Encoder (the tool this page links)", "https://autocatsol.com/dev/base64-url.html"]
    ],
    finePrint: "Both competitor pages and the base64-image.de FAQ were read on 12 December 2026; the limits and the deletion windows are the ones each states. AutoCat's column describes the Base64 page on this site, which is free, needs no account, and reads the file without uploading it."
  }
];

module.exports = { SEVENTH_A };
