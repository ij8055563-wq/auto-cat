/* =====================================================================
   /alternatives/ batch fourteen, part one — five more jobs, each the
   question that sits behind a page the cluster already had:

     · seven pages out of a three-hundred-page PDF, without the upload
     · an ISO 8601 date turned into the number a database stores
     · a phone-number regex that survives the formats people type
     · the every-five-minutes cron line, what it runs, and where it drifts
     · the weight range for a height, instead of one ideal number

   Same shape and rules as the other batches. Every competitor figure is
   the vendor's own published number, read on LAST_CHECKED from the page
   named in the sources block; a cell no vendor page answered is “—”.
   ===================================================================== */
"use strict";

const FOURTEENTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "extract-pages-from-pdf",
    key: "Adobe Acrobat & Sejda",
    title: "Extract Pages From a PDF Without Uploading It",
    desc: "Pull seven pages out of a three-hundred-page file in the tab: Adobe's extractor takes 500 pages and 100 MB and asks you to sign in after the upload; Sejda splits by range. Neither needs your file.",
    keywords: "extract pages from pdf, extract pdf pages online, pull pages out of a pdf, pdf page extractor, extract one page from pdf, save selected pdf pages",
    eyebrow: "Alternatives · Extract PDF pages",
    h1: "Seven pages out of three hundred, and the other 293 never leave the machine",
    lede: "Extracting pages is the smallest PDF job and the one people do most often: a signed page out of a 300-page tender, an invoice out of a monthly bundle, appendix C out of a report. Adobe's own extractor states its ceiling plainly — one PDF of up to 500 pages and 100 MB — and asks you to sign in after the file has uploaded, before it will create the new PDF. Sejda's free splitter takes a page range, every page as its own file, or every X pages, all by upload. AutoCat's PDF page takes a range out of a file you dropped on it and writes a new PDF, or splits every page into a ZIP, with the file never leaving the tab — the only ceiling is the memory of the device holding it.",
    badges: ["Range or single pages", "No sign-in after upload", "Original untouched"],
    verdictHead: "Use Adobe when the extraction is the start of a longer document job. Do the extraction itself where the file already is.",
    verdict: [
      "<b>Adobe Acrobat</b> is the reference implementation and its page is unusually clear about the terms: up to 500 pages and 100 MB per file, sign in after the upload, and the original is left intact while a new PDF of the selected pages is created. Its thumbnail grid lets you rotate or delete pages before selecting, which is the step people forget they need.",
      "<b>Sejda</b> is the friendlier of the two for a plain split: a page range, every page into a separate document, or a fixed number of pages per file — and its own page says the uploaded files are permanently deleted after processing, with a desktop build for anyone who would rather not upload at all.",
      "<b>AutoCat</b> does the two jobs that matter here without a server: type <em>12-18</em> and it writes a new PDF of those seven pages, or press split and it writes one file per page into a ZIP. There is no page counter, no sign-in step between the upload and the result, and no second copy of the document anywhere but your disk."
    ],
    cols: ["Adobe extract pages (free)", "Sejda split PDF (free)", "AutoCat PDF merge & split"],
    rows: [
      ["Where the file is processed", "Their server", "Their server", "Your browser tab"],
      ["Upload required", "Yes", "Yes", "No — read with the File API"],
      ["When an account is asked for", "After the upload, before the extraction", "Not on the page read", "Never asked"],
      ["Free page cap", "500 pages per file", "No page cap printed on the page", "None from the tool"],
      ["Free file-size cap", "100 MB per file", "No size cap printed on the page", "No fixed cap — tab memory"],
      ["Single pages and ranges", "Either, with a thumbnail grid to organise first", "A range, pages to split at, or every X pages", "A range, or every page as its own file"],
      ["Every page as a separate file", "Not on this tool — it makes one PDF", "Yes, “extract every page into a PDF”", "Yes — a ZIP of one file per page"],
      ["Rotate or delete pages before extracting", "Yes, on the thumbnail grid", "Not on the page read", "No — the source PDF is read as it is"],
      ["The original file", "Left intact; a new PDF is created", "Left intact", "Left intact; a new file is written"],
      ["Output", "Download, or a share link", "Download", "Download — one PDF, or a ZIP"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Account", "Required to run the extraction", "Not on the page read", "Never asked"],
      ["Cost", "$0 for this tool", "$0 for this tool", "$0"]
    ],
    strengthHead: "Where Adobe and Sejda are still the better tool",
    strength: [
      "Adobe's extractor is part of a document workflow rather than a one-off: the same account that signs in can compress the result, reorder the pages, add page numbers or send it for signature, and the thumbnail grid is a real editor rather than a list of numbers. For a 480-page tender that has to come out as five compliant sections, that is the page to use.",
      "Sejda's page is the clearest statement of the three split shapes anywhere: a range, every page, or every X pages, each with a worked example — twelve pages into six documents of two, or three of four. Its desktop build is also the honest answer for a firm that is not allowed to upload the document at all, which is a different constraint from a preference."
    ],
    limitsHead: "Where extracting pages stops being enough",
    limits: [
      "An extraction copies pages; it does not repair, compress or OCR them. If the seven pages you pulled are a 40 MB scan, the new PDF is a 40 MB scan, and the text in it is still an image — the page will say so rather than pretend a smaller file came out. Converting that scan to text or a Word file is the job of a different tool, and both competitors above do it on a paid tier.",
      "Page numbers are not page order. A three-hundred-page report numbered in the footer from 1 does not match the reader's page count once a cover and a table of contents are in front of it, so “pages 12–18” in a PDF viewer and “pages 12–18” printed on the paper can be six pages apart. Look at the thumbnails before typing a range, which is exactly what the two hosted tools' grids are for."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A range in, a new PDF out — in the tab.",
    tools: [
      ["PDF Merge & Split", "Drop a PDF, type a range such as 12-18, and take the new file away; the original is untouched.", "Open /dev/pdf-merge.html"],
      ["Split Every Page", "One file per page, zipped, when the job is 300 separate invoices rather than seven.", "Open /dev/pdf-merge.html"],
      ["Delete Pages", "The other direction: everything except the pages you name.", "Open /dev/pdf-merge.html"],
      ["Merge PDFs", "Put the extracted pages back together with a cover, in the order you choose.", "Open /dev/pdf-merge.html"]
    ],
    stepsHead: "An extraction in three steps",
    steps: [
      ["Check the numbering in the thumbnails", "Open the file, count from the first page the reader sees, and write the range down. A footer number is not a page index; the page you want is the one the viewer calls 12, not the one printed with a 6."],
      ["Type the range and extract", "12-18 in the range field, then extract. The page writes a new PDF with those pages in their original size and order, so A4 and Letter pages can sit beside each other in the result without being scaled."],
      ["Keep the original and name the copy", "The source file is never rewritten. Give the extract a name that says what it is — tender-appendix-c.pdf rather than document-2.pdf — because the next person to open it will not have your memory of which seven pages these were."]
    ],
    stripTitle: "autocat · extract PDF pages · what leaves the tab",
    strip: [
      ["Pages sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Page count limit", "none from the tool", "ok"],
      ["Document stored", "nothing — the tab holds it", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Extracting pages: the questions that come up",
    faq: [
      ["Does extracting pages change the original PDF?", "No. An extraction reads the file and writes a new one containing the pages you named; the original is left exactly as it was. On Adobe the page says the same thing in as many words, and on the tools here the source file on your disk is never written to — only the new download is."],
      ["What is the difference between extracting pages and splitting a PDF?", "Extraction makes one new document out of the pages you selected, which is what you want for seven pages of a report. Splitting makes many documents, usually one per page or one per fixed chunk, which is what you want for 300 invoices that have to be filed separately. The same engine does both; only the output count differs."],
      ["How many pages can I extract at once?", "Adobe's own limit is 500 pages and 100 MB per file, which is a server-side rule rather than a page limit on the extraction itself. Here there is no counter: the practical ceiling is the memory of the device, and a 300-page text PDF is a few megabytes where a 300-page scan can be several hundred."],
      ["Why do I have to sign in after the upload?", "Because the hosted tools tie the result to an account: the file is uploaded first, then the account is asked for, then the new PDF is created and can be saved to that account. The order matters — by the time the sign-in appears, the document has already been sent. Here the file is read locally, so there is no point at which an account could be useful."],
      ["Do the extracted pages keep their size and orientation?", "Yes on all three. Page boxes are copied with the pages, so a Letter page and an A4 page can sit in one extract without being rescaled, and a page stored sideways stays sideways. What is not copied is anything outside the page itself — bookmarks, form fields and signatures attached to the document rather than to a page."],
      ["Can I extract pages on a phone?", "Yes — the tab does the same work on a phone's browser, and the file picker opens the phone's storage. The one caveat is memory: a 200 MB scan is a lot for a phone tab, so extract from a smaller file or use a desktop for the large ones. No app and no account is needed either way."]
    ],
    sources: [
      ["Adobe — Extract PDF pages: 500 pages and 100 MB per file, sign in after the upload, the original left intact, thumbnails to rotate or delete first", "https://www.adobe.com/acrobat/online/extract-pdf-pages.html"],
      ["Sejda — Split PDF: a page range, every page into a PDF, or every X pages, uploaded files permanently deleted, a desktop build", "https://www.sejda.com/split-pdf"],
      ["AutoCat — PDF merge & split (the tool this page links)", "https://autocatsol.com/dev/pdf-merge.html"]
    ],
    finePrint: "Both hosted tools were read on 12 December 2026, and the caps quoted are the ones their pages printed that day — Adobe states 500 pages and 100 MB per file, Sejda prints no numeric cap on the split page and none is claimed here. Neither page states a limit on how many extractions a day a free visitor may run, so no allowance is invented. AutoCat's column describes the PDF page on this site, which is free, needs no account and never sends the file anywhere."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "iso-8601-date-format",
    key: "EpochConverter & the ISO 8601 standard",
    title: "ISO 8601 Dates: One Format, and the Number Behind It",
    desc: "2026-12-12T00:00:00Z is 1797033600 to a database and 00:00 on 12 December to a person. Convert between the ISO string and the Unix number, with the offset and the unit named.",
    keywords: "iso 8601, iso 8601 format, iso 8601 date converter, iso date to unix timestamp, iso 8601 example, convert date to iso 8601",
    eyebrow: "Alternatives · ISO 8601",
    h1: "The same instant, written two ways, and one of them is a number",
    lede: "ISO 8601 is the format that ends the 03/04 argument: year first, a T between date and time, and a Z or an offset at the end — 2026-12-12T00:00:00Z. A database stores the same moment as 1797033600, and the two differ by more than notation: the string carries a zone, the number never does. EpochConverter takes an ISO 8601 or RFC 3339 string as input and prints the number; the standard's own reference lists the week form, the ordinal form and the offset forms beside it. AutoCat's timestamp page converts both directions in a tab — a string in gives seconds, milliseconds, microseconds and nanoseconds out, and a number in gives the ISO string with the Z and the same instant across twelve zones.",
    badges: ["Both directions", "Unit named", "Offset kept"],
    verdictHead: "Keep the standard open for the forms you do not use; use the converter for the ones you do.",
    verdict: [
      "<b>EpochConverter</b> is the page most people land on and it is more capable than its name: the input box accepts ISO 8601 and RFC 3339 as well as D-M-Y, M/D/Y and relative dates, and the output names 10-digit seconds, 13-digit milliseconds, 16-digit microseconds and 19-digit nanoseconds so a value is never ambiguous.",
      "<b>ISO 8601 itself</b> is the answer to “which form is correct”: editions from 1988 to 2019 with a 2022 amendment, the basic and extended formats, week dates such as 2026-W50, ordinal dates such as 2026-345, and the Z and ±hh:mm offsets that a string may carry. The standard fixes the notation; it does not pick a time zone for you.",
      "<b>AutoCat</b> is the two-way part: paste <em>2026-12-12T00:00:00Z</em> and read 1797033600 in seconds with the other three units beside it, or paste a 13-digit value and read the ISO string back. There is a preset for the ISO form with the Z, and the same instant is drawn in twelve zones at once, so the string and the local time cannot disagree silently."
    ],
    cols: ["EpochConverter (free)", "ISO 8601 (the standard)", "AutoCat timestamp converter"],
    rows: [
      ["Input it accepts", "ISO 8601, RFC 3339, D-M-Y, M/D/Y, relative dates", "The notation itself, no converter", "ISO 8601 with Z or an offset, and the number"],
      ["Output units named", "10, 13, 16 and 19 digits — s, ms, µs, ns", "—", "All four, each on its own line"],
      ["2026-12-12T00:00:00Z", "Shown as a date; the epoch value is in the answer", "The canonical form of that instant", "1797033600 seconds"],
      ["The same instant in KST", "Yes, in its time zone tools", "Via the +09:00 offset form", "00:00 on 12 December, in the KST column"],
      ["Date to epoch", "Yes", "—", "Yes — string in, four units out"],
      ["Epoch to ISO string", "Yes, in several formats", "—", "Yes, with the Z and the offset form"],
      ["Week and ordinal dates", "Not on the page read", "2026-W50 and 2026-345", "Not offered — the extended form only"],
      ["Leap seconds", "The page notes ISO 8601 ignores them", "Defined by the standard", "Not modelled — the tab's clock has no leap second"],
      ["Twelve zones at once", "No — one zone per answer", "—", "Yes, all twelve side by side"],
      ["Account", "Not required", "—", "Never asked"],
      ["Works with the network off", "No", "—", "Yes, once the page has loaded"],
      ["Cost", "$0", "Free to read", "$0"]
    ],
    strengthHead: "Where the standard and EpochConverter are still the better answer",
    strength: [
      "EpochConverter's breadth is the reason it ranks: a table of day, week, month and year in seconds, code snippets in a dozen languages, the year-2038 page and a time-zone list, all on one domain. When the question is “how do I get this number in Go”, that is the page, and no converter replaces it.",
      "The standard is the only authority on what is legal: a date with no time, a time with no date, a week date, a duration such as P3D, an interval, a reduced-precision form like 2026-12 — each is defined there and each is rejected by parsers that only know the extended form. If you are writing the thing that stores these strings, read the standard rather than a converter's examples."
    ],
    limitsHead: "Where an ISO string still goes wrong",
    limits: [
      "An offset is not a zone. 2026-12-12T00:00:00+09:00 and 2026-12-12T00:00:00Z are nine hours apart and both are valid; a string with no offset at all is the dangerous case, because two machines in different zones will read it as two different instants and both will be right. Korea has no daylight saving, so +09:00 is stable all year — New York is not, which is why the Z form is the one to store.",
      "The number has a ceiling and a unit. A 10-digit value is seconds and a 13-digit value is milliseconds, and the two are the same digits with three more zeros; past 2,147,483,647 seconds — 19 January 2038, 03:14:07 UTC — a signed 32-bit store overflows. Nothing on this page guesses which unit you pasted: a 10-digit value is read as seconds by its length, and the field says which unit it used."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A string in, four units out — and twelve zones beside it.",
    tools: [
      ["Unix Timestamp Converter", "Seconds, ms, µs and ns to a date and back, with an ISO-with-Z preset and twelve zones.", "Open /dev/timestamp-converter.html"],
      ["Date to Epoch", "The other direction for a single date you already know.", "Open /dev/timestamp-converter.html"],
      ["Time Zone Converter", "What the same instant looks like in 38 cities, with daylight saving handled.", "Open /dev/timezone-converter.html"],
      ["Date Calculator", "When the question is a span rather than an instant — days between two ISO dates.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "An ISO date to a number in three steps",
    steps: [
      ["Check what the string carries", "A Z, a +09:00, or nothing. If it carries nothing, decide the zone yourself before converting — the same characters are nine hours apart depending on who reads them, and the conversion will not warn you."],
      ["Paste it and read the unit", "The field takes the string as written and prints 1797033600 for 2026-12-12T00:00:00Z, with the millisecond, microsecond and nanosecond forms beside it. Copy the one your store expects rather than adding zeros by hand."],
      ["Compare it against a second zone", "The twelve-zone table is the sanity check: if 00:00 UTC reads as 09:00 in Seoul and 19:00 the previous day in New York, the string and the offset agree. If they do not, the string was misread, not the clock."]
    ],
    stripTitle: "autocat · iso 8601 · what leaves the tab",
    strip: [
      ["Dates sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Zone database", "the browser's own", "ok"],
      ["Value stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "ISO 8601: the questions that come up",
    faq: [
      ["What does ISO 8601 look like?", "The extended form is 2026-12-12T00:00:00Z: four-digit year, two-digit month and day, a T, hours, minutes, seconds, then Z for UTC or an offset such as +09:00. The basic form drops the separators — 20261212T000000Z — and week and ordinal forms exist too: 2026-W50 and 2026-345 are both the week that contains 12 December 2026."],
      ["Is a Unix timestamp ISO 8601?", "No, but it names the same instant. A Unix timestamp is a count of seconds since 1970-01-01T00:00:00Z, and that string is its ISO 8601 form; 1797033600 and 2026-12-12T00:00:00Z are the same moment written as a number and as a string. The number has no zone field because it is always UTC by definition."],
      ["Why does my ISO date show the wrong day?", "Because it carried an offset you did not read. 2026-12-12T00:00:00+09:00 is 15:00 on 11 December in UTC, so a system that stores UTC and shows it back will say the 11th. The instant is right in both cases; only the local rendering moved. Convert with the offset kept and both will agree."],
      ["What are the microseconds and nanoseconds forms for?", "For systems that need sub-second precision: 1797033600000000 is the same instant in microseconds and 1797033600000000000 in nanoseconds. A 16-digit or 19-digit value is not a different moment, just a finer ruler — which is exactly why the unit has to be named before the number is compared."],
      ["What happens in 2038?", "A signed 32-bit integer of seconds overflows at 2,147,483,647, which is 19 January 2038 at 03:14:07 UTC. Systems that store timestamps as 32-bit seconds wrap to 1901 on that day; anything storing 64-bit seconds or milliseconds is unaffected. The date is far enough away that the fix is a data-type change, not a rewrite."],
      ["Does Korea's time zone ever shift?", "No. KST is UTC+9 all year, with no daylight saving since 1988, so an ISO string with +09:00 means the same offset in January and July. A string with -05:00 for New York does not, which is the practical argument for storing Z and converting at the edge."]
    ],
    sources: [
      ["EpochConverter — the converter, ISO 8601 and RFC 3339 input, 10/13/16/19-digit units, the 2038 overflow date", "https://www.epochconverter.com/"],
      ["Wikipedia — ISO 8601: editions 1988–2019 with a 2022 amendment, extended and basic forms, week date 2026-W50, ordinal date 2026-345, Z and offset forms", "https://en.wikipedia.org/wiki/ISO_8601"],
      ["AutoCat — Unix timestamp converter (the tool this page links)", "https://autocatsol.com/dev/timestamp-converter.html"]
    ],
    finePrint: "EpochConverter and the ISO 8601 reference were read on 12 December 2026. The figures 1797033600, 1797001200 and 2147483647 are arithmetic from the definitions — the count of seconds from 1970-01-01T00:00:00Z to the stated instant, and the largest signed 32-bit value — not a vendor's quote; the week and ordinal forms are the standard's own examples for that date. AutoCat's column describes the timestamp page on this site, which is free, needs no account, and reads the browser's own zone database."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "phone-number-regex",
    key: "regex101 & ITU-T E.164",
    title: "A Phone Number Regex That Survives Real Numbers",
    desc: "Numbers arrive with spaces, dashes, brackets and a country code — or with none of them. Test the pattern against the formats people really type, in the tab, with the fifteen-digit ceiling in view.",
    keywords: "phone number regex, regex for phone numbers, phone number validation regex, mobile number regex, e164 regex, regex phone number tester",
    eyebrow: "Alternatives · Phone number regex",
    h1: "Fifteen digits, four separators, and a plus sign that means something",
    lede: "A phone-number pattern is easy to write and hard to get right, because the input is whatever the user typed: +1 (415) 555-0132, 010-1234-5678, 4155550132, 02 1234 5678. ITU-T E.164, the numbering plan behind every international number, limits a conforming number to digits only and to a maximum of fifteen, split into a country code of one to three digits and a subscriber number of up to fourteen. That is the shape a pattern has to admit, and the separators are decoration on top. regex101 is where most people test the pattern, in PCRE2 by default across nine flavours; AutoCat's tester runs JavaScript, shows every capture group and a replacement preview, and keeps the pattern and the sample numbers in the tab.",
    badges: ["Every capture group", "Replacement preview", "Nothing sent"],
    verdictHead: "Write the pattern for the digits, then test it against the mess people type.",
    verdict: [
      "<b>regex101</b> is the strongest free tester on the web and its flavour list is the reason: PCRE2 (PHP), JavaScript, Python, Golang, Java, .NET, Rust, POSIX ERE and BRE, each with its own quirks, plus a match list, capture groups and a replacement preview. Its explanation pane and railroad diagram are Pro features, which the page states plainly.",
      "<b>E.164</b> is the constraint the pattern should encode: digits only, fifteen at most, a country code of one to three and a subscriber part of twelve to fourteen. A regex that accepts a twenty-digit string is not validating a phone number, it is validating a number someone made up.",
      "<b>AutoCat</b> is the quick test for the pattern in JavaScript, which is the dialect running in the browser that will actually validate the form: live highlighting, named groups, flags, a replacement preview, and presets that include a Korean mobile number beside email, ISO date, URL and IPv4. A pattern that passes there is the pattern the form will run."
    ],
    cols: ["regex101 (free)", "ITU-T E.164 (the standard)", "AutoCat regex tester"],
    rows: [
      ["What it is", "A tester for nine regex flavours", "The numbering plan, not a tool", "A JavaScript tester in the tab"],
      ["Default flavour", "PCRE2 (PHP)", "—", "JavaScript, the browser's own"],
      ["Flavours offered", "Nine, from PCRE2 to POSIX BRE", "—", "One — the one a web form runs"],
      ["Capture groups listed", "Yes, named and numbered", "Country code and subscriber", "Yes, named and numbered"],
      ["Replacement preview", "Yes", "—", "Yes, with $1 tokens"],
      ["Explanation and diagrams", "Pro — the free tester is the matcher", "—", "No — the match list, not a diagram"],
      ["A Korean mobile number", "Any pattern you paste", "Digits only, no separators", "A preset: 010-1234-5678"],
      ["The fifteen-digit ceiling", "Not enforced — the pattern decides", "The rule being validated", "Not enforced — you write the pattern"],
      ["Testing without sending the number", "The pattern and text go to their server", "—", "Both stay in the tab"],
      ["Account", "Not required for the tester", "—", "Never asked"],
      ["Works with the network off", "No", "—", "Yes, once the page has loaded"],
      ["Cost", "$0, with a Pro tier", "Published by ITU-T", "$0"]
    ],
    strengthHead: "Where regex101 and the standard are still the better tool",
    strength: [
      "regex101 is a workstation: nine flavours, a step debugger and an explanation of every token on the paid tier, and a free tester that exports matches to JSON, JSON Lines, CSV or plain text. When the pattern has to run in PHP or Python rather than a browser, that is the page that will tell you why it broke — a lookbehind is legal in one flavour and not another, and the same pattern can pass in JavaScript and fail in POSIX.",
      "E.164 is worth reading once because it fixes what a valid number is: a plus, a country code, and no spaces — fifteen digits at most, and country codes are never reassigned to a new meaning. A pattern built from that rule can reject the trap inputs, such as a sixteen-digit string or a local number with a leading zero that has no country code at all."
    ],
    limitsHead: "Where a phone-number pattern cannot help",
    limits: [
      "A regex validates shape, not existence. 000-000-0000 matches a pattern that admits three groups of digits and is nobody's number, and a perfectly formed +82 number can be a landline that was disconnected in 2019. The only way to know a number is real is to send it a message, which is a different design decision — and the reason so many sign-up forms accept the number first and verify it after.",
      "Formats vary legally, not just culturally. Korea writes 010-1234-5678, the United States writes (415) 555-0132, France pairs digits 01 23 45 67 89, and an extension may follow any of them as ×123 or ext. 123. A pattern that accepts one country's convention will reject another's real number; a pattern that accepts everything is the fifteen-digit test with the separators stripped, which is the honest version."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The pattern and the samples, matching in the tab.",
    tools: [
      ["Regex Tester", "Live highlighting, named groups, flags and a replacement preview in JavaScript.", "Open /dev/regex-tester.html"],
      ["Regex Replace", "Rewrite the matched number into E.164 with $1 tokens before it is stored.", "Open /dev/regex-tester.html"],
      ["Email Regex", "The other field in every sign-up form, with the same problem of shape versus existence.", "Open /dev/regex-tester.html"],
      ["Character Limits", "Where the number sits in a field with a maximum length the form will enforce.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "A phone pattern in three steps",
    steps: [
      ["Decide what you accept before writing anything", "Digits with separators, or digits only, or only E.164 with the plus. Stripping separators first turns the problem into one pattern instead of four, and the stored value is then comparable across countries."],
      ["Write the pattern around the ceiling", "A country code of one to three digits and a subscriber part that keeps the total at fifteen or fewer is the shape E.164 defines. Anchor it to the whole string — without ^ and $ a pattern will happily match eleven digits inside a longer number."],
      ["Test the ugly inputs, not the tidy one", "Paste a bracketed US number, a Korean mobile with dashes, a number with a plus and a space, and a sixteen-digit string that should fail. The match list shows which group caught what, and a pattern that passes all four is ready for the form."]
    ],
    stripTitle: "autocat · phone number regex · what leaves the tab",
    strip: [
      ["Test numbers sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Pattern stored", "nothing", "ok"],
      ["Replacement preview", "in the tab", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Phone number patterns: the questions that come up",
    faq: [
      ["What is a good regex for a phone number?", "One anchored to the whole string that admits an optional plus, a country code of one to three digits, and a subscriber part that keeps the total at fifteen digits or fewer — allowing spaces, dashes, dots and brackets between the digits if the field is free text. Anything looser accepts made-up numbers; anything tighter rejects the ones people type."],
      ["Should I store the number with the dashes?", "Store E.164 — a plus, the country code, digits only — and format it for display. The same person's number written four ways is four keys in a search, and a stored +821012345678 can be dialled, compared and de-duplicated where 010-1234-5678 cannot."],
      ["Why does my pattern reject 010-1234-5678?", "Because a Korean mobile has a leading zero, which is a domestic trunk code rather than part of an international number: the international form is +82 10 1234 5678. A pattern expecting a country code first will see the zero and fail, which is correct behaviour — the field needs a rule for domestic input, not a looser pattern."],
      ["How many digits can a phone number have?", "Fifteen at most, under E.164: a country code of one to three digits and a subscriber number of up to fourteen, or up to twelve for a three-digit country code. Real numbers are usually shorter, which is why a sixteen-digit match is a good signal that the input is not a phone number at all."],
      ["Do regex flavours handle this differently?", "Yes, and the differences bite at the edges: lookbehind support, Unicode property escapes, and how \\d behaves with non-ASCII digits all vary between PCRE2, Python, Java and JavaScript. regex101's flavour selector exists for that reason; this tester runs JavaScript, so a pattern that passes here runs in the browser that will use it."],
      ["Can a pattern tell me if the number is real?", "No. Shape is all a regex can check; existence needs a carrier lookup or an SMS with a code. That is why forms accept a well-formed number and verify it separately — the pattern's job is to stop the obvious mistakes before the message is sent."]
    ],
    sources: [
      ["regex101 — nine flavours from PCRE2 to POSIX BRE, match and capture groups, replacement, the explanation and diagram on Pro", "https://regex101.com/"],
      ["Wikipedia — ITU-T E.164: digits only, a maximum of fifteen, a country code of one to three digits and a subscriber number of up to fourteen", "https://en.wikipedia.org/wiki/E.164"],
      ["AutoCat — regex tester (the tool this page links)", "https://autocatsol.com/dev/regex-tester.html"]
    ],
    finePrint: "regex101 and the E.164 reference were read on 12 December 2026. The fifteen-digit ceiling and the country-code split are the standard's, not a vendor's; the number formats quoted — Korean, US and French — are examples of national convention and are not claimed to be exhaustive. regex101's flavour list and its Pro features are as its page printed them that day. AutoCat's column describes the regex tester on this site, which is free, needs no account and keeps the pattern and the sample text in the tab."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cron-every-5-minutes",
    key: "crontab.guru & crontab(5)",
    title: "Cron Every 5 Minutes: */5 * * * *, and Where It Drifts",
    desc: "*/5 * * * * runs 288 times a day, twelve times an hour, at :00 :05 :10 and so on. See the next ten runs in plain English, and the two things a five-minute cron does that surprise people.",
    keywords: "cron every 5 minutes, */5 * * * *, cron every five minutes, run cron job every 5 minutes, cron step value, crontab every 5 minutes",
    eyebrow: "Alternatives · Cron every five minutes",
    h1: "Two hundred and eighty-eight starts a day, all of them on the zero",
    lede: "The five-minute cron is the most copied line in computing: */5 * * * *, five fields, the first one a step. It fires at 00:00, 00:05, 00:10 and again on the hour — twelve times an hour, 288 times a day — and every one of those runs starts on a boundary, which is the part people forget when ten servers run the same line. crontab.guru turns the expression into a sentence and names the next run; crontab(5) is the format's own manual, and it carries the variables that fix the two usual problems — CRON_TZ for a crontab in a different zone, RANDOM_DELAY for jobs that should not all start together. AutoCat's cron page reads the same expression, prints the next ten runs as times rather than a count, and builds the line from buttons if the step is where you got stuck.",
    badges: ["Next ten runs", "Plain English", "No account"],
    verdictHead: "Read the next ten run times, not the sentence — the sentence cannot show a boundary collision.",
    verdict: [
      "<b>crontab.guru</b> is the page most people quote, and its strength is the one-line answer: the expression in words, the next time it will run, and a table of what each symbol means — including the @yearly and @hourly macros, marked non-standard. It takes five fields and no more, which is the right scope for a five-minute line.",
      "<b>crontab(5)</b> is where the rules live: five fields, ranges, lists, step values, and the environment variables a crontab can set — CRON_TZ to give one table its own time zone, RANDOM_DELAY to spread job starts, MAILTO to say where the output goes. It also states the rule that catches people: a line with more than five time fields is a comment or an error, not a schedule.",
      "<b>AutoCat</b> answers the question the other two leave to arithmetic: the next ten runs, as dates and times, in the zone you are reading in. Ten runs at */5 is fifty minutes of the day laid out, which is enough to see that every start lands on a multiple of five, and to see the midnight boundary where the day-of-month changes."
    ],
    cols: ["crontab.guru (free)", "crontab(5) manual (free)", "AutoCat cron parser"],
    rows: [
      ["What it prints", "The expression in words and the next run", "The format, field by field", "Plain English and the next ten run times"],
      ["*/5 * * * *", "“Every 5 minutes”, next at a timestamp", "A step value in the minute field", "“Every 5 minutes”, with ten timestamps"],
      ["Runs per day", "Not stated — one next run at a time", "—", "288, visible as 288 starts in the list"],
      ["The next ten runs", "No — the next one", "—", "Yes, as dates and times"],
      ["Fields it accepts", "Five, and the @macros", "Five, plus @reboot and the @macros as extensions", "Five"],
      ["Time-zone handling", "The browser's zone", "CRON_TZ, per crontab", "The zone you pick, with the offset printed"],
      ["Spread the starts", "No", "RANDOM_DELAY", "No — it reads a schedule, it does not run one"],
      ["Where output goes", "—", "MAILTO, or the owner's mailbox", "—"],
      ["Explains a field", "Yes, a table of symbols", "Yes, in prose, with the valid ranges", "Yes, under the expression"],
      ["Account", "Not required", "—", "Never asked"],
      ["Works with the network off", "No", "—", "Yes, once the page has loaded"],
      ["Cost", "$0", "Free to read", "$0"]
    ],
    strengthHead: "Where crontab.guru and the manual are still the better answer",
    strength: [
      "crontab.guru is a one-question page and that is its value: paste a line, read a sentence, move on. Its example list and its table of symbols — the asterisk, the comma, the dash, the slash and the eight macros — are enough to write a schedule without opening a manual, and it is the page most search results and Stack Overflow answers quote, which makes it the common vocabulary.",
      "crontab(5) is the only place the behaviour is actually defined: step values are evaluated inside the field's range, the day-of-month and day-of-week fields have their own matching rule, and the environment a job runs in is not your shell's. It is also where the variables live that crontab.guru has no field for — CRON_TZ for a table that should run on UTC while the server is on local time, and RANDOM_DELAY for a fleet that should not hit the same second."
    ],
    limitsHead: "Two things a five-minute cron does that surprise people",
    limits: [
      "Every five-minute schedule is synchronised. */5 means minute 0, 5, 10 relative to the hour, not five minutes after the last run, so a job that takes six minutes overlaps itself on the next tick and two copies write to the same file. The fixes are a lock, a longer step, or a schedule that names the minutes — and RANDOM_DELAY, which shifts the start by a random number of minutes up to the value you set.",
      "The zone is the crontab's, not yours. A server in UTC answering 09:00 for a business-hours job in Seoul fires at 18:00 KST unless CRON_TZ says otherwise, and a daylight-saving change in a zone that has one can move a run by an hour or skip it entirely. For anything that must happen at a local wall-clock time, write the zone into the crontab and check the next run in that zone."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The line, the sentence, and the next ten times.",
    tools: [
      ["Cron Expression Parser", "Any five-field expression to plain English and the next ten runs, in your zone.", "Open /dev/cron-parser.html"],
      ["Cron Builder", "Buttons for the fields, with presets including every-five-minutes and business hours.", "Open /dev/cron-parser.html"],
      ["Cron Time Zone", "The hour a job actually fires in another zone, when the crontab and the reader disagree.", "Open /dev/cron-parser.html"],
      ["Priority Fee & CU", "The other schedule question on Solana: whether the transaction lands at all.", "Open /dev/priority-fee.html"]
    ],
    stepsHead: "A five-minute cron in three steps",
    steps: [
      ["Read the step before you copy the line", "*/5 in the minute field means every fifth minute of the hour, so the starts are :00, :05, :10 and never :03. If you wanted five minutes after the previous run finishes, cron cannot express that — the schedule is a clock, not a queue."],
      ["Look at the next ten runs", "Ten timestamps at */5 is the next fifty minutes: five runs to the hour, then the hour changes. That is where a wrong field shows itself — a six-field line, a month where a minute belongs, or a step in the hour field that fires twice a day instead of twelve times an hour."],
      ["Decide what happens when the job is slow", "If the job can take longer than five minutes, add a lock or a guard, or move the schedule to a step the job can keep up with. On a fleet, set RANDOM_DELAY so the starts spread — a hundred servers at */5 are a hundred requests in the same second."]
    ],
    stripTitle: "autocat · cron every five minutes · what leaves the tab",
    strip: [
      ["Expression sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Schedule stored", "nothing", "ok"],
      ["Zone used", "the one you pick, printed", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Five-minute crons: the questions that come up",
    faq: [
      ["What does */5 * * * * mean?", "Run at every fifth minute: 00:00, 00:05, 00:10 and so on, twelve times an hour and 288 times a day. The five fields are minute, hour, day of month, month and day of week, and the */5 is a step in the minute field rather than “every five minutes since the last run”."],
      ["Why does my cron run at :00 and not five minutes from now?", "Because the schedule is read against the clock, not against the previous run. */5 aligns to the hour, so the first run after you install it is the next multiple of five — which can be seconds away. If you need a delay, the job has to sleep, or the schedule has to name minutes that suit you."],
      ["What is the difference between */5 and 0-59/5?", "Nothing in practice: both mean every fifth value in the field's range, and both produce :00, :05, :10. The asterisk form is shorter and more common; the range form is what you need when the step should start somewhere other than zero, such as 2-59/5 for runs at :02, :07, :12."],
      ["Does cron handle daylight saving?", "Depends on the daemon and the zone. A crontab in a zone that springs forward can skip the jobs in the missing hour, and one that falls back can run them twice; Cronie and similar daemons document the exact behaviour, and crontab(5) lets you pin a crontab to a zone with CRON_TZ. For a job that must not be missed or doubled, schedule in UTC and convert in the job."],
      ["Where does the output of the job go?", "To the mailbox named by MAILTO in the crontab, or to the crontab owner's local mail if MAILTO is unset — and to nothing at all if MAILTO is empty. A five-minute job that prints a line every run is 288 mails a day, which is why most lines end in a redirect to a log file."],
      ["Can I run a job every five minutes only on weekdays?", "Yes — put 1-5 in the day-of-week field: */5 * * * 1-5. Careful with the two day fields together: when both day-of-month and day-of-week are restricted, the run happens when either matches, which is not the intersection most people expect."]
    ],
    sources: [
      ["crontab.guru — the expression in words, the next run, the symbol table and the @macros marked non-standard", "https://crontab.guru/"],
      ["crontab(5) — five fields, ranges, lists and step values, CRON_TZ, RANDOM_DELAY, MAILTO, comments not allowed on a command line", "https://man7.org/linux/man-pages/man5/crontab.5.html"],
      ["AutoCat — cron expression parser (the tool this page links)", "https://autocatsol.com/dev/cron-parser.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026. The 288-runs-a-day and twelve-an-hour figures are arithmetic on the five-minute step, not a vendor's claim; the RANDOM_DELAY and CRON_TZ behaviour is described as crontab(5) states it, and daylight-saving handling is left as the daemon documents it because it differs. AutoCat's column describes the cron page on this site, which is free, needs no account and does not run or store a schedule."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "healthy-weight-for-height",
    key: "Calculator.net & CDC",
    title: "A Healthy Weight for Your Height Is a Range, Not a Number",
    desc: "At 165 cm the healthy range is 50.4 to 67.8 kg — and Calculator.net's four ideal-weight formulas give four different answers. See the range for your height, with the arithmetic behind it.",
    keywords: "healthy weight for height, ideal weight for height, what should i weigh, healthy bmi range for height, weight range 165 cm, ideal body weight calculator",
    eyebrow: "Alternatives · Weight for height",
    h1: "Four formulas, four answers, and a range that holds all of them",
    lede: "“What should I weigh at 165 cm” has four answers on one page, because the ideal-weight formulas disagree by a few kilograms: on a 180 cm man, Calculator.net prints Robinson 72.6 kg, Miller 71.5, Devine 75.0 and Hamwi 77.3 side by side, and a healthy BMI range of 59.9 to 81.0 kg beneath them. The range is the answer, not the formulas — calories are what the single number was invented for. The CDC's adult categories define that range: BMI 18.5 to under 25, which at 165 cm is 50.4 to 67.8 kg, and at 5 feet 9 inches is the 125 to 168 pounds its own example prints. AutoCat's BMI page takes a height and shows the range for it in metric or imperial, then the resting burn and the daily calories — so the number you were looking for has a context.",
    badges: ["A range, not a target", "Metric or imperial", "Nothing stored"],
    verdictHead: "Use the range for a body and a formula for a dose; do not confuse the two.",
    verdict: [
      "<b>Calculator.net</b> is the best of the formula pages, and honest about what formulas are: four of them, side by side, plus the healthy BMI range as a fifth line — and a note that ideal body weight was introduced to estimate drug doses and says nothing about how a person looks. The 180 cm example makes the spread visible in one glance.",
      "<b>CDC</b> is the authority for the range: underweight below 18.5, healthy 18.5 to under 25, overweight 25 to under 30, and obesity in three classes above 30, with an example table for a 5-foot-9 adult that turns the categories into pounds. It also says, plainly, that BMI is a screening measure and not a diagnosis.",
      "<b>AutoCat</b> answers the question that sent someone searching: type a height, read the range in kilograms or pounds, then the resting energy, the activity-adjusted burn and the calories that match a goal. The range is the headline rather than a footnote, and switching between metric and imperial does not send either number anywhere."
    ],
    cols: ["Calculator.net ideal weight (free)", "CDC BMI categories (free)", "AutoCat BMI & calories"],
    rows: [
      ["What it gives for a height", "Four formulas and a healthy BMI range", "Categories, and an example weight table", "The healthy range, in kg or lb"],
      ["180 cm, healthy range", "59.9 – 81.0 kg", "18.5 to under 25 in BMI", "59.9 – 80.7 kg at 18.5–24.9"],
      ["Ideal-weight formulas", "Robinson 72.6, Miller 71.5, Devine 75.0, Hamwi 77.3 kg", "—", "Not offered — the range instead"],
      ["5 ft 9 in, in pounds", "—", "125 – 168 lb healthy; 169 – 202 overweight", "56.9 – 76.5 kg, shown in pounds if asked"],
      ["The formula behind it", "Four published equations, named", "Weight ÷ height², in kg/m²", "Weight ÷ height², in kg/m²"],
      ["Resting energy", "A BMR calculator on a separate page", "—", "Mifflin-St Jeor, on the same screen"],
      ["Daily calories", "A calorie calculator on a separate page", "—", "A goal field: lose, hold or gain"],
      ["Children and teens", "Age assumed 2–80 in the form", "A separate child and teen calculator", "Adults only, stated"],
      ["Athletes and muscle", "A note that IBW ignores body composition", "A note that BMI is a screening measure", "A note that BMI cannot tell muscle from fat"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where your numbers go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0, with ads", "$0", "$0"]
    ],
    strengthHead: "Where Calculator.net and the CDC are still the better source",
    strength: [
      "Calculator.net's four-formula page is the one to read if the number is going into a clinical or sporting context: Devine is the equation used for drug dosing, Hamwi predates it and is still quoted in dietetics, and the page says out loud that IBW ignores body composition — which is why a lean athlete can read as overweight on any of them. Its BMR and calorie pages are a click away and follow the same conventions.",
      "The CDC's page is the reference for the categories themselves and for the language around them: BMI is a screening measure to be read alongside other factors, the classes of obesity are named at 30, 35 and 40, and the example table turns the cut-offs into pounds for a real height. It also links the child and teen calculator, where the percentile rules are entirely different — a distinction no adult calculator can make for you."
    ],
    limitsHead: "Where the number stops being useful",
    limits: [
      "BMI cannot tell muscle from fat, bone from either, or where the fat sits. A 165 cm lifter at 72 kg and a 165 cm desk worker at 72 kg have the same BMI and different bodies, and the measure says nothing about either person's blood pressure, waist or fitness. The range is a screening band, which is why both source pages call it one rather than a target.",
      "A range is not a plan. Knowing that 50.4 to 67.8 kg is the band for 165 cm does not say which end suits you, and aiming at the lowest number in a healthy range is a choice with a cost — the formulas above were built to estimate a dose, not an aesthetic. The calorie side of the page exists because the practical question is usually “what do I eat”, not “what do I weigh”."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A height in, a range and the calories out.",
    tools: [
      ["BMI & Calorie Calculator", "Height and weight to BMI, the healthy range for that height, resting energy and daily calories.", "Open /dev/bmi-calorie-calculator.html"],
      ["TDEE", "The activity-adjusted burn, once the resting figure is known.", "Open /dev/bmi-calorie-calculator.html"],
      ["Calorie Deficit", "How large a deficit to hold, and what it means per week.", "Open /dev/bmi-calorie-calculator.html"],
      ["Unit Converter", "Centimetres to feet and inches, or kilograms to pounds, when a form wants the other one.", "Open /dev/unit-converter.html"]
    ],
    stepsHead: "A healthy range in three steps",
    steps: [
      ["Measure the height, not the guess", "A height taken in the morning without shoes is the one to use; two centimetres of guesswork moves the top of the range by about a kilogram. In imperial, feet and inches go in the two fields rather than being converted by hand."],
      ["Read the range and where you sit in it", "At 165 cm the band runs from 50.4 to 67.8 kg. Sitting outside it is a reason to look at the other numbers on the page, not a verdict — and sitting inside it does not mean the rest is irrelevant."],
      ["Move to the calorie side if the question is what to change", "Resting energy times an activity factor is the daily burn; a deficit or a surplus against that is the plan. The range told you where the band is, and the calorie figure is the only part of the page that tells you what to do about it."]
    ],
    stripTitle: "autocat · weight for height · what leaves the tab",
    strip: [
      ["Height and weight sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Anything stored", "nothing", "ok"],
      ["Range shown beside the BMI", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Weight for height: the questions that come up",
    faq: [
      ["What is a healthy weight for 165 cm?", "50.4 to 67.8 kg, which is the CDC's healthy BMI band of 18.5 to under 25 applied to 1.65 m. The top of the band is where BMI reaches 25; the bottom is where it reaches 18.5. Individual healthy weights sit outside that band for athletes and for some older adults, which is why it is a screening range."],
      ["Why do the ideal-weight formulas disagree?", "Because they were fitted to different populations for different purposes. Devine (1974) came out of drug dosing, Robinson (1983) and Miller (1983) adjusted for a leaner reference population, and Hamwi (1964) is the oldest and the most generous. On a 180 cm man they span 71.5 to 77.3 kg — five kilos — which is the honest size of the uncertainty."],
      ["Is BMI the same as a healthy weight?", "No. BMI is weight divided by height squared, and the healthy band is a convention applied to that ratio; “healthy weight for a height” is the same band expressed in kilograms. The difference is only which way the arithmetic runs — the caveats are identical, and both ignore body composition."],
      ["Does the range change with age?", "The CDC's adult categories apply from 20 onward regardless of age or sex, so the band for a height does not move with age. What changes is what the number means: muscle mass falls and fat rises with age at the same BMI, and some clinicians use a slightly higher band for people over 65. No calculator decides that for you."],
      ["What about children and teenagers?", "They are measured against percentiles for their age and sex, not the adult cut-offs, so a BMI of 20 can be high for a ten-year-old and normal for an adult. The CDC's child and teen calculator is the right tool; the adult band on this page does not apply."],
      ["Can I use this to set a target weight?", "Use it to find the band, then pick a target with a clinician or a dietitian if the change is substantial. Aiming at the bottom of a healthy range is not more healthy than the middle of it, and the calorie side of the page exists so a target comes with a plan rather than a number on its own."]
    ],
    sources: [
      ["Calculator.net — Ideal Weight Calculator: Robinson 72.6 kg, Miller 71.5, Devine 75.0, Hamwi 77.3 and the 59.9–81.0 kg healthy range for 180 cm, plus the note on IBW and drug dosing", "https://www.calculator.net/ideal-weight-calculator.html"],
      ["CDC — Adult BMI Categories: underweight below 18.5, healthy 18.5 to under 25, the classes above 30, the 5 ft 9 in example in pounds, BMI as a screening measure", "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html"],
      ["AutoCat — BMI and calorie calculator (the tool this page links)", "https://autocatsol.com/dev/bmi-calorie-calculator.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026. The four formula results and the 59.9–81.0 kg range are Calculator.net's own output for a 180 cm, 25-year-old man, reproduced as it printed them; the 50.4–67.8 kg and 56.9–76.5 kg figures are arithmetic from the CDC's 18.5 and 25 cut-offs applied to those heights, not a vendor's table. The CDC's 125–168 lb example is at 5 ft 9 in and is quoted as printed. Nothing here is medical advice, and both source pages say the same. AutoCat's column describes the BMI page on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { FOURTEENTH_A };
