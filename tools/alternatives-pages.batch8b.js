/* =====================================================================
   /alternatives/ batch eight, part two — five more jobs, in the places
   where the incumbent page is a server, a cap or a sign-up away:

     · turn a date and a zone into a Unix timestamp
     · percent-encode a link that carries a session token
     · hash a secret with SHA-256 without a share link holding it
     · fit a photo to a pixel width without uploading the photo
     · draw an API key longer than thirty-two characters

   Numbers read on LAST_CHECKED from the pages themselves: EpochConverter
   (timestamp or human date in ISO 8601/RFC 3339/RFC 5322/HTTP-date/RFC
   9557, seconds through nanoseconds, 2,000 rows a batch), unixtimestamp.com
   (a timestamp box and a date-and-time box, GMT and your time zone, five
   RFC formats printed), urlencoder.org and urldecoder.org (a 100 MB file
   box each, files removed after the first download or 15 minutes, decode
   recursively up to 16 times), emn178 Online Tools (SHA-256 and dozens of
   hashes, HMAC, hex or Base64, input encodings from UTF-8 to Base64),
   CyberChef (hundreds of operations, drag a file up to around 2 GB,
   Apache-2.0, a static page), iLoveIMG resize (max size or exact pixels,
   JPG/PNG/SVG/GIF, in bulk), Squoosh (resize and re-encode locally, "images
   never leave your device"), RANDOM.ORG's string generator (10 strings by
   default, maximum 10,000, 32 characters each, atmospheric noise) and
   Generate-Random.org (100+ generators including API keys, CSPRNG, no
   sign-up).
   ===================================================================== */
"use strict";

const EIGHTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "date-to-unix-timestamp",
    key: "EpochConverter & unixtimestamp.com",
    title: "Turn a Date and Time into a Unix Timestamp",
    desc: "A date, a time and the zone it is in, converted to seconds and milliseconds that you can paste into a config — beside two converters that print the formats and batch the rows.",
    keywords: "date to unix timestamp, date to epoch converter, convert datetime to timestamp, timestamp for a date and time, epoch for a future date, unix time from a date",
    eyebrow: "Alternatives · Date to epoch",
    h1: "A date on the calendar, and the number the database wants",
    lede: "The epoch converter is usually opened with a number in hand. The other direction is just as common and easier to get wrong: an expiry date is 2027-03-31 23:59 in Seoul, a release window closes at 09:00 UTC, a cron line needs a timestamp for midnight local — and the number you compute by hand is off by the zone or by a factor of a thousand. EpochConverter takes a human date in ISO, RFC or plain forms and converts both ways; unixtimestamp.com has a box for a timestamp and another for a date. AutoCat's timestamp page has a builder at the bottom that takes a date, a time and the zone it is in and prints the epoch in seconds and milliseconds.",
    badges: ["Zone-aware", "Seconds and ms", "No account"],
    verdictHead: "Converting a date to a number is easy. Knowing which zone that date was in is the job.",
    verdict: [
      "<b>EpochConverter</b> is the broadest of the three: its input box takes ISO 8601, RFC 3339, RFC 5322, an HTTP date, a plain D-M-Y and relative phrases, and it accepts and converts seconds through nanoseconds. It also does batch work — 2,000 rows at a time — which is what you want when a spreadsheet of dates has to become a column of epochs.",
      "<b>unixtimestamp.com</b> is the clearer page for one value: a timestamp box and a date-and-time box, with the result printed in GMT and in your own time zone and in five RFC formats. For a date you are about to paste into a header or a log line, the format list saves a second lookup.",
      "<b>AutoCat</b> is the one that asks which zone the date is in before it converts. That is the whole difference: 2027-03-31 23:59 is two different instants in Seoul and in London, and the page lets you say which, then prints seconds and milliseconds side by side so a 10-digit field and a 13-digit field both get the right number."
    ],
    cols: ["EpochConverter (free)", "unixtimestamp.com (free)", "AutoCat date to epoch"],
    rows: [
      ["What the box takes", "A timestamp, or a human date in ISO/RFC/plain forms", "A timestamp, or a date and time", "A date, a time and the zone it is in"],
      ["Zone of the date you type", "—", "Your time zone and UTC, printed side by side", "The zone you choose from the list"],
      ["Units out", "Seconds, and it accepts s/ms/µs/ns in", "Seconds", "Seconds and milliseconds, side by side"],
      ["ISO 8601 input", "Yes, plus RFC 3339, 5322, HTTP-date and RFC 9557", "Yes", "Yes, ISO with Z, and a local date-time"],
      ["Batch rows", "2,000 rows per conversion", "No", "One value at a time"],
      ["Formats printed for a value", "—", "Five, RFC 822/2822/3339 among them", "ISO with Z, plus twelve zones for the instant"],
      ["Stated free cap", "None printed", "None printed", "None from the tool"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where the date goes", "Their page", "Their page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where EpochConverter and unixtimestamp.com are still the better tool",
    strength: [
      "EpochConverter is a reference as much as a converter: the page explains that Unix time does not count leap seconds, that a signed 32-bit field breaks on 19 January 2038, and it will convert a list of 2,000 dates in one paste. When a column of timestamps has to be checked rather than one value, that batch box is the difference between a minute and an afternoon.",
      "unixtimestamp.com prints the same instant in five formats at once, including the two RFC 2822 shapes that turn up in mail headers and HTTP. If the number is going into a header rather than a database, reading the formatted result beside it is how you catch a date that is a day out."
    ],
    limitsHead: "Where a date and a number stop agreeing",
    limits: [
      "A wall-clock date carries no zone, and this is where the errors come from. 2027-03-31 23:59 with no zone is a different instant in every city, and a converter that assumes UTC or assumes the browser's zone will be right for some readers and wrong for others. AutoCat's builder makes the zone a field you fill rather than a hidden assumption — and a date-time with no zone is still read from the browser's own zone, which the page says.",
      "Milliseconds versus seconds is the other silent error: a 13-digit value in a field that expects 10 digits lands in 1970 or in the year 56,000, and neither looks obviously wrong until something breaks. The page prints both units for the same instant, and the converter above it names the unit it inferred from the digit count, so a pasted number can be checked against the date it produced."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A date, a time and a zone in — seconds and milliseconds out, with the twelve zones beside it.",
    tools: [
      ["Unix Timestamp Converter", "A value or a date, four units, twelve zones and a builder for the other direction — nothing uploaded.", "Open /dev/timestamp-converter.html"],
      ["Date Calculator", "When the question is how many days until the date, not what number it is.", "Open /dev/date-calculator.html"],
      ["Cron Parser", "When the timestamp goes into a schedule and the schedule has to be checked too.", "Open /dev/cron-parser.html"],
      ["Time Zone Converter", "When the date belongs to a call rather than to a record.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "A date to a timestamp in three steps",
    steps: [
      ["Pick the date and the time", "The builder takes a date and a time together — a local wall-clock reading, the way it appears on the announcement or the contract. Leave the seconds at zero unless the source has them."],
      ["Say which zone it is in", "Choose the city or zone the date is written in. This is the step that decides the answer: the same 23:59 is 14:59 UTC in Seoul and 23:59 UTC in London. The page prints the offset it applied, so the conversion can be checked."],
      ["Copy the unit you need", "Both seconds and milliseconds are printed for the same instant. Copy the one the field expects — ten digits for seconds, thirteen for milliseconds — and feed it back into the main field with Use as input if you want to read the date it produces."]
    ],
    stripTitle: "autocat · date to epoch · what leaves the tab",
    strip: [
      ["Date or timestamp sent anywhere", "0", "ok"],
      ["Zone used", "the one you choose", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Clipboard", "only on Copy", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Dates and epochs, the questions that come up",
    faq: [
      ["How do I convert a date to a Unix timestamp?", "Enter the date and time as they are written, choose the zone they are written in, and read the seconds. A Unix timestamp is the number of seconds since 1970-01-01 00:00:00 UTC, so the zone is the only thing standing between a wall-clock reading and the right integer — the page applies the offset for that date, including daylight saving if the zone observes it."],
      ["Why is my timestamp off by nine hours?", "Because a date with no zone was read as UTC while you meant Korea Standard Time, or the other way round. The builder prints the offset it applied, so the difference is visible: 09:00 in Seoul is 00:00 UTC, and a converter that assumes UTC will put the number nine hours earlier than you expect."],
      ["Is the timestamp in seconds or milliseconds?", "Both are printed. Seconds is the ten-digit number Unix time has used since 1970; milliseconds is the same instant with three more digits, which is what JavaScript's Date.now() and most JSON APIs use. A field that takes one will misread the other by a factor of a thousand."],
      ["What about a date after 2038?", "It converts correctly here, because the arithmetic is done in JavaScript numbers and not in a signed 32-bit integer. The 2038 problem belongs to systems that still store the value that way, and it is worth knowing about if you are writing a date into one of them."]
    ],
    sources: [
      ["EpochConverter — timestamp or human date in ISO 8601, RFC 3339, RFC 5322, HTTP-date and RFC 9557", "https://www.epochconverter.com/"],
      ["unixtimestamp.com — a timestamp box and a date-and-time box, GMT and your time zone", "https://www.unixtimestamp.com/"],
      ["AutoCat — Unix Timestamp Converter (the tool this page links)", "https://autocatsol.com/dev/timestamp-converter.html"]
    ],
    finePrint: "Both converter pages were read on 12 December 2026. EpochConverter's 2,000-row batch is the figure the cluster recorded when it read the page; neither site prints a limit on single conversions. AutoCat's column describes the timestamp page on this site, which is free, needs no account and converts in the tab from the browser's own date and time zone data."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "url-encoder-online",
    key: "urlencoder.org & urldecoder.org",
    title: "URL-Encode a Link Without Posting It Somewhere",
    desc: "Percent-encode a query value or a whole URL, read which characters changed, and decode a link you were sent — beside two pages that offer a 100 MB file box for the same job.",
    keywords: "url encoder, percent encode a url, urlencode query string, encode a link for an email, url decoder online, encode utf-8 url, percent encoding of special characters",
    eyebrow: "Alternatives · URL encoding",
    h1: "Encode the link in front of you, and see what changed",
    lede: "URL encoding is small, constant work: a search term with a space and an ampersand in it, a redirect that has to travel inside another URL, a signed link whose token contains a slash. urlencoder.org and urldecoder.org do the job — and both pages also offer a file box that takes up to 100 MB, which is the part that matters when the string you are encoding is a session token or a signed URL rather than a search phrase. AutoCat's Base64 & URL Encoder has no file box at all: paste the string, choose whether it is one component or a whole URL, and read the encoded result and the percent-decoded view beside it.",
    badges: ["Component or full URL", "UTF-8 safe", "No file box"],
    verdictHead: "All three percent-encode a string. Only one of them cannot receive a file.",
    verdict: [
      "<b>urlencoder.org</b> is the plainer of the two and the one search finds first: paste a string, press Encode, and read the result, with a line-by-line mode for a list of values and a chunking option for MIME. Its file box takes up to 100 MB and the page says the file is removed after the first download or after fifteen minutes of inactivity.",
      "<b>urldecoder.org</b> is the same tool with the decode direction in front, and one feature worth knowing: it can decode recursively up to sixteen times, which is how you read a URL that has been encoded twice on its way through two systems. Its file box carries the same 100 MB limit.",
      "<b>AutoCat</b> is the string-only version: a component mode that encodes everything reserved and a full-URL mode that leaves the structure alone, in both directions, with the result updating as you type. Copy the value, close the tab, and nothing was stored — there is no upload field to leave alone."
    ],
    cols: ["urlencoder.org (free)", "urldecoder.org (free)", "AutoCat URL encoder"],
    rows: [
      ["Job on the page", "Percent-encode a string or a file", "Percent-decode a string or a file", "Both directions, one field"],
      ["Component or whole URL", "—", "—", "Both: URL component and URL (full)"],
      ["File upload box", "Yes, up to 100 MB", "Yes, up to 100 MB", "No file input at all"],
      ["What happens to an upload", "Removed after the first download or 15 minutes", "—", "Nothing is uploaded"],
      ["Line-by-line mode", "Yes", "Yes", "No — the string is one value"],
      ["Recursive decode", "No", "Yes, up to 16 times", "One pass per press"],
      ["Character set", "UTF-8 in live mode", "UTF-8 in live mode", "UTF-8, decoded to characters"],
      ["Stated free cap", "100 MB per file", "100 MB per file", "None from the tool"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where your text goes", "—", "—", "Your tab"]
    ],
    strengthHead: "Where the two encoder pages are still the better tool",
    strength: [
      "A file box is the right answer to a file. Encoding a CSV of query values, a binary payload for a header or a document that has to travel as one string is not something a single text field does well, and both pages take up to 100 MB, split the output into 76-character chunks for MIME, and hand you a file back. That is a job for a server-side tool and neither page pretends otherwise.",
      "The recursive decode is the other real feature: a link that came through a tracker, a mail client and a redirect chain can be encoded twice, and decoding it once leaves you looking at %25 sequences and guessing. urldecoder.org does the sixteen passes in one click, which is quicker than pressing Decode until the text stops changing."
    ],
    limitsHead: "What percent-encoding does not fix",
    limits: [
      "Encoding is not escaping the meaning. A value encoded correctly still carries whatever it carried: a signed URL with an expiring token is a credential whether or not it is percent-encoded, and pasting it into any web form — this page included — is only safe because the form does not send it anywhere. That is the reason to prefer the page with no file box for a token.",
      "Component mode and full-URL mode are not interchangeable. Encoding a whole URL as a component turns its :// and ? into %3A%2F%2F and %3F, which is right when the URL is a parameter inside another URL and wrong when you wanted the link itself to open. The two modes exist because both jobs come up; picking the wrong one produces a link that looks encoded and does not work."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Two fields, two modes, both directions — and the encoded result updates as you type.",
    tools: [
      ["Base64 & URL Encoder", "URL component and full URL, Base64 and Base64URL, UTF-8 safe, with a decode beside it — nothing uploaded.", "Open /dev/base64-url.html"],
      ["UTM Builder", "When the encoded value is a campaign parameter going into a link someone else will click.", "Open /dev/utm-builder.html"],
      ["JSON Formatter", "When the encoded string is a field inside a JSON body.", "Open /dev/json-formatter.html"],
      ["Text Hash", "When the value has to be fingerprinted before it travels.", "Open /dev/uuid-hash.html"]
    ],
    stepsHead: "Encoding a link in three steps",
    steps: [
      ["Paste the string, not the file", "The field takes the value as text. If what you have is a file, this page is the wrong one — the tool next door hashes files, and the two encoder sites above take uploads up to 100 MB."],
      ["Choose component or full URL", "Component mode encodes every reserved character, which is what a query value or a redirect parameter needs. Full-URL mode leaves the scheme, the slashes and the question mark alone so the result still opens as a link."],
      ["Check the decode", "Press Swap or the other direction and read the percent-decoded text: a UTF-8 character that came out as two bytes, or an ampersand that was inside the value rather than a separator, is visible there before the link is used."]
    ],
    stripTitle: "autocat · url encoder · what leaves the tab",
    strip: [
      ["String sent anywhere", "0", "ok"],
      ["File input", "none on the page", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Clipboard", "only on Copy", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "URL encoding, the questions that come up",
    faq: [
      ["What is the difference between encoding a component and a whole URL?", "A component is one value inside a URL, so everything reserved — :, /, ?, &, =, #, space — has to become a percent escape. A whole URL already is a URL, so its structure has to survive: the scheme, the slashes and the first question mark stay, while the values inside it are encoded. The page has a mode for each, and the wrong mode is the usual reason an encoded link does not open."],
      ["Why did a space become %20 and not +?", "Because %20 is the percent-encoding of a space in a URI, and + is the form-encoding convention that belongs to application/x-www-form-urlencoded bodies. Both are correct in their own place; a query string in a link is usually read with %20, while a form post may use +. The page encodes %20."],
      ["Can I decode a link that was encoded twice?", "Yes, press decode again — this page does one pass per press. urldecoder.org has a recursive option that runs up to sixteen passes, which is quicker when a link has been through a tracker and a redirect."],
      ["Is a signed URL safe to paste here?", "Nothing on this page is sent anywhere: the encoding happens in the tab and the page stores nothing. The reason to be careful elsewhere is that a signed URL is a credential — pasting it into a page that posts the text to a server hands that credential to the server, and a 100 MB file box is a good hint about which pages do."]
    ],
    sources: [
      ["urlencoder.org — encode a string or a file up to 100 MB, removed after the first download or 15 minutes", "https://www.urlencoder.org/"],
      ["urldecoder.org — decode, recursively up to 16 times, with the same 100 MB file limit", "https://www.urldecoder.org/"],
      ["AutoCat — Base64 & URL Encoder (the tool this page links)", "https://autocatsol.com/dev/base64-url.html"]
    ],
    finePrint: "Both encoder pages were read on 12 December 2026 and the 100 MB limit and the deletion sentence are theirs. Neither page states whether the text box is processed in the browser or by its server, so that cell is left unstated rather than guessed; the file deletion promise is about uploads. AutoCat's column describes the Base64 & URL page on this site, which is free, needs no account and has no file input."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "text-sha256-hash",
    key: "emn178 Online Tools & CyberChef",
    title: "Hash a Text With SHA-256 and Keep It in the Tab",
    desc: "SHA-1, SHA-256 or SHA-512 of a string you would rather not post anywhere, with the digest in hex and no share link that carries the input — beside two tools that already run locally.",
    keywords: "sha256 hash text, hash a string online, sha256 generator, hash a secret without uploading, hmac sha256 online, hash a password locally, sha512 of a string",
    eyebrow: "Alternatives · Text hash",
    h1: "A fingerprint for a string that should not travel",
    lede: "Hashing a file is a download check. Hashing a text is usually something else: an API secret you need to compare with what the server has, a password whose digest goes into a fixture, a coupon code, a licence key. The two pages people reach for — emn178's Online Tools and CyberChef — already compute in the browser, which makes them better than most of what ranks above them. AutoCat's hash panel is the narrow version of the same idea: paste the text, read the SHA-1, SHA-256 or SHA-512 digest in hex, and reload the page when you are done, because nothing was kept.",
    badges: ["SHA-1/256/512", "Hex digest", "Nothing stored"],
    verdictHead: "The three are local. The difference is how much surface each one puts around the hash.",
    verdict: [
      "<b>emn178's Online Tools</b> is the widest free toolkit of the three: dozens of hash families, HMAC with a key, input encodings from UTF-8 to Base64 and a checksum variant that hashes a file. Its share link is the one thing to know about — a URL that carries what you typed, which is convenient for a colleague and the wrong shape for a secret.",
      "<b>CyberChef</b> is the power tool: hundreds of operations chained into a recipe, so a hash can be followed by an encoding, a comparison or a decrypt in one pass. It also takes a dragged file of around 2 GB depending on the browser. That flexibility is what makes it a two-minute tool for someone who knows it, and a longer one for someone who does not.",
      "<b>AutoCat</b> does one thing: the text in, the digest out, three algorithms, no recipe, no share link, nothing written to storage. For the five-second job of checking a digest it is the shortest path, and the page says what it will not do — no HMAC, no key, no file."
    ],
    cols: ["emn178 Online Tools (free)", "CyberChef (free)", "AutoCat text hash"],
    rows: [
      ["What it computes", "Dozens of hash families, HMAC, and a file checksum", "Any operation, chained as a recipe", "SHA-1, SHA-256 and SHA-512 of a string"],
      ["Runs in the browser", "Yes — the page computes in JavaScript", "Yes — a static app", "Yes"],
      ["Digest formats", "Hex or Base64, either case", "Whatever the next operation takes", "Hex, lowercase"],
      ["Keyed hash (HMAC)", "Yes, with a secret", "Yes, as an operation", "No — plain hashes only"],
      ["Input encodings", "UTF-8, UTF-16, Hex, Base64 and more", "Bytes, and any encoding you add", "UTF-8 text"],
      ["File input", "On the checksum page", "Drag a file up to about 2 GB", "Text only — the file page hashes files"],
      ["A share link carries the input", "Yes — the URL holds what you typed", "—", "Nothing to share; nothing stored"],
      ["Stated free cap", "None printed", "None — Apache-2.0 and static", "None from the tool"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where the text goes", "Your tab", "Your tab", "Your tab"]
    ],
    strengthHead: "Where emn178 and CyberChef are still the better tool",
    strength: [
      "emn178's toolkit is the fastest way to answer a question this page does not: what is the MD5 of this string, the SHA3-512, the HMAC-SHA256 with this key, the CRC32 of this payload. The encodings matter too — a digest computed over UTF-16 bytes is a different digest, and the page lets you say which bytes you meant.",
      "CyberChef is for the job after the hash: compare the digest with an expected value, hexdump the result, feed it into a signature check, decompress the payload that was hashed. A recipe chain is a small program, and when the task is really a program that is the right tool — including a file it will read from disk at whatever size the browser can hold."
    ],
    limitsHead: "What a hash page cannot do for a secret",
    limits: [
      "No page can make a pasted secret safe from the machine it is pasted on. A clipboard manager, a browser extension, a screenshot tool and a shoulder are all outside the page's control; what a local hash page buys you is that the string is not also sent to a server, logged there and retained. That is a real reduction and not a promise of secrecy.",
      "The digest is not encryption, and a hash of a weak secret is a lookup away. A SHA-256 of a four-digit PIN is a table of 10,000 rows to anyone who wants it; the pages here compute fast unsalted hashes, which is right for comparing a value and wrong for storing a password. Passwords belong in a slow, salted function — bcrypt, scrypt, Argon2 — not in any page in this cluster."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The text in, the digest out, three algorithms, and a reload that leaves nothing behind.",
    tools: [
      ["UUID & Hash Tool", "UUID v4 and v7, and SHA-1, SHA-256 and SHA-512 of a text — nothing uploaded.", "Open /dev/uuid-hash.html"],
      ["File Checksum", "When the thing to hash is a download rather than a string.", "Open /dev/uuid-hash.html"],
      ["Base64 & URL Encoder", "When the digest has to travel inside a URL or a header.", "Open /dev/base64-url.html"],
      ["JSON Formatter", "When the secret is a field in a config file that has to stay valid.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "A digest in three steps",
    steps: [
      ["Paste the text exactly", "Trailing spaces and a newline at the end change the digest, so paste the value and not the line it sat on. The page hashes the bytes of what is in the field, UTF-8 encoded."],
      ["Pick the algorithm the other side uses", "SHA-256 is the default everywhere; SHA-1 still appears in older systems and git, and is not safe for anything new; SHA-512 is longer and not slower in a browser. Choose the one the comparison expects — the three digests are not interchangeable."],
      ["Compare, then reload", "Read the hex digest against the one you were given, character by character — a digest is not a number, and one wrong character means a different input. Reload when you are done: the page keeps nothing, which also means it keeps nothing for the next person at the machine."]
    ],
    stripTitle: "autocat · text hash · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Digest computed", "in the tab", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Share link carrying the input", "none", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Hashing a text, the questions that come up",
    faq: [
      ["Is SHA-256 of a text the same as a checksum of a file?", "Same function, different input. A file checksum hashes the bytes of the file; this page hashes the UTF-8 bytes of what you paste, which is why a trailing newline changes the result. If the two disagree, the newline is the first thing to suspect."],
      ["Should I store a password as a SHA-256 hash?", "No. SHA-256 is fast by design, which is the opposite of what a password store needs: a fast hash of a common password is a table lookup, and an unsalted one can be attacked across every account at once. Use bcrypt, scrypt or Argon2 with a salt, through a library in your own application."],
      ["Does the page keep the text I paste?", "No. The digest is computed in the tab, and reloading the page clears the field — there is no history, no autosave and no share link that carries the input. The caveat is everything outside the page: the clipboard, the browser's own form history if you type rather than paste, and anyone looking at the screen."],
      ["What is the difference between SHA-1, SHA-256 and SHA-512?", "Length and status. SHA-1 produces 160 bits and has practical collisions, so it is legacy — safe for identifying a git object, not for a signature. SHA-256 produces 256 bits and is the default for new work. SHA-512 produces 512 bits and is not slower in a browser; it is worth choosing only when the other side expects it."]
    ],
    sources: [
      ["emn178 Online Tools — SHA-256 and dozens of hashes, HMAC, hex or Base64, file checksums on its own page", "https://emn178.github.io/online-tools/sha256.html"],
      ["CyberChef — hundreds of operations in a recipe, a dragged file up to about 2 GB, Apache-2.0", "https://gchq.github.io/CyberChef/"],
      ["AutoCat — UUID & Hash Tool (the tool this page links)", "https://autocatsol.com/dev/uuid-hash.html"]
    ],
    finePrint: "Both toolkit pages were read on 12 December 2026 and both run in the browser, which is what makes them fair comparisons rather than warnings. Neither prints a limit on the text you hash, so none is claimed. AutoCat's column describes the UUID & Hash page on this site, which is free, needs no account, and keeps no share link."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "resize-image-online",
    key: "iLoveIMG & Squoosh",
    title: "Resize an Image to an Exact Width, No Upload",
    desc: "Scale a photo to 1280 px, 800 px or an exact width, pick the format and quality, and keep the file on your disk — beside iLoveIMG's bulk resize and Squoosh's local encoder.",
    keywords: "resize image online, resize image to 1280, resize photo without uploading, image resizer no sign up, change image dimensions, scale a photo for the web, resize png exact size",
    eyebrow: "Alternatives · Image resize",
    h1: "The photo is 4032 px wide. The page needs 1280.",
    lede: "Resizing is the step between a phone camera and a website, a form that rejects a 6 MB upload, a marketplace that asks for a square. iLoveIMG resizes in bulk and asks for the files; Squoosh resizes one image at a time and states that the image never leaves the device. AutoCat's image page has the same preset edges — 2560, 1920, 1280, 800, 640 and 320 px — plus exact pixels, a quality slider and a format choice, with a queue for several files and a ZIP of the results. Nothing is uploaded, and the original is never touched.",
    badges: ["Max edge presets", "Exact pixels", "No upload"],
    verdictHead: "Three resizers, and the only question that matters is where the photo is processed.",
    verdict: [
      "<b>iLoveIMG</b> is the bulk one: choose a maximum size or an exact width and height, drop in however many JPG, PNG, SVG or GIF files you have, and download them back. It is fast, it handles formats this page does not, and the files go to their servers — which is the trade for the convenience.",
      "<b>Squoosh</b> is the careful one: one image at a time, a resize panel beside a side-by-side comparison, and an encoder choice per format with the quality in your hands. Its own page says the images never leave your device, which makes it the honest comparison to this page rather than a warning about it.",
      "<b>AutoCat</b> is the quick one: presets for the widths a web page actually uses, an exact-pixel option, JPEG/WebP/PNG out with a quality slider, and a queue so a folder of phone photos becomes a folder of 1280 px images. The result is a ZIP you download, and the tab does the work."
    ],
    cols: ["iLoveIMG resize (free)", "Squoosh (free)", "AutoCat image resize"],
    rows: [
      ["How the size is set", "A maximum size, or an exact width and height", "A resize panel with width, height and percent", "A max-edge preset, or exact pixels"],
      ["Presets on the page", "—", "—", "6: 2560, 1920, 1280, 800, 640 and 320 px"],
      ["Several files at once", "Yes, in bulk", "One at a time", "A queue, with a ZIP of the results"],
      ["Where the photo is processed", "Their servers", "Your device — the page says images never leave it", "Your browser tab"],
      ["Output format", "4: JPG, PNG, SVG and GIF", "JPEG, WebP, PNG and more, per encoder", "4 choices: JPEG, WebP, PNG, or keep the original"],
      ["Quality control", "—", "Per encoder, with a comparison view", "A 10–100 slider"],
      ["Exact pixel dimensions", "Yes", "Yes", "Yes"],
      ["Stated free cap", "—", "None printed", "None from the tool"],
      ["Account or sign-up", "—", "Not required", "Never asked"],
      ["Where the file goes", "Their server", "Nowhere", "Your tab"],
      ["Works with the network off", "No", "—", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where iLoveIMG and Squoosh are still the better tool",
    strength: [
      "iLoveIMG is the one to use when the job is forty files and three formats: SVG and GIF resizing, a bulk queue that survives a slow connection, and a finished ZIP at the end without a second tool. A browser tab that holds forty decoded images in memory is a tab that can run out of it, and a server-side tool does not care how big your phone's photos are.",
      "Squoosh is the one to use when the output has to be small and the quality has to be argued about: the comparison view, the per-encoder settings, and the honest statement that the image stays on the device. For a hero image that has to look right at 1280 px on a retina screen, the few extra minutes there are well spent."
    ],
    limitsHead: "What resizing in the tab costs",
    limits: [
      "Memory is the ceiling, not a file-size rule. A 48-megapixel photo decodes to roughly 190 MB of pixels before it is resized, and a queue of ten of them in one tab is a browser that will slow down or give up. The page says so rather than printing a megabyte cap it cannot enforce; resizing four or five at a time is the practical shape.",
      "Resizing does not fix the file. A photo of a receipt that is blurry at 4032 px is blurry at 1280 px, and a PNG of a screenshot resized down and back up is worse than the original. When the problem is size rather than dimensions — a form that refuses 6 MB — the compressor is the page, and the resize preset with it is usually the whole answer."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Drop the photos in, pick the edge the page needs, and take a ZIP back.",
    tools: [
      ["Image Compressor", "Resize by max edge or exact pixels, choose the format and quality, and download a ZIP — nothing uploaded.", "Open /dev/image-compressor.html"],
      ["WebP Converter", "When the format is the point rather than the size.", "Open /dev/image-compressor.html"],
      ["QR Code Generator", "When the image going on the page is a code rather than a photo.", "Open /dev/qr-generator.html"],
      ["Base64 & URL Encoder", "When the resized image has to become a data URI.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "A resized photo in three steps",
    steps: [
      ["Drop the images in", "Choose the files or drag them onto the page. They are read with the File API and decoded in the tab — nothing is uploaded, so a photo of a document is not sent anywhere to be shrunk."],
      ["Pick the edge or the pixels", "2560, 1920, 1280, 800, 640 and 320 px cover the widths a web page uses; an exact width and height is there for a form that asks for one. The aspect ratio is kept unless you say otherwise."],
      ["Choose the format and the quality", "JPEG for photos, WebP for a page, PNG when the original had transparency or sharp text. Then download the ZIP: the name of each file carries the new width, so the result is not confused with the original."]
    ],
    stripTitle: "autocat · image resize · what leaves the tab",
    strip: [
      ["Photo uploaded", "never", "ok"],
      ["Resized in", "the tab", "ok"],
      ["Original file", "untouched", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Result", "a ZIP you download", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Resizing an image, the questions that come up",
    faq: [
      ["What width should I resize a photo to?", "The width it will be displayed at, doubled for a retina screen. A blog image displayed at 640 px wants 1280; a full-width hero on a 1920 screen wants 1920; an avatar is 64 or 96. Uploading 4032 px and letting the browser scale it wastes the reader's data and does not look better."],
      ["Does resizing lose quality?", "Every resize resamples, so a smaller image is a new image rather than a subset of the old one. One step down is fine; down, up and down again is not. Keep the original file and resize a copy, which is what the ZIP naming is for."],
      ["Can I resize several images at once without uploading them?", "Yes — add them to the queue on this page. The limit is memory rather than a rule: four or five large photos at a time is comfortable, forty is a tab that will struggle. A server-side service handles forty because the memory is its problem, which is the honest reason to use one."],
      ["Is the resized file smaller?", "Usually, because fewer pixels means less data, but the format and the quality setting decide the rest. A 1280 px PNG of a photo can still be bigger than the 4032 px JPEG it came from; choosing WebP or JPEG at a sensible quality is what makes the download small."]
    ],
    sources: [
      ["iLoveIMG — resize JPG, PNG, SVG or GIF to a maximum size or exact pixels, in bulk", "https://www.iloveimg.com/resize-image"],
      ["Squoosh — resize and re-encode in the browser, and the page's own line that images never leave your device", "https://squoosh.app/"],
      ["AutoCat — Image Compressor (the tool this page links)", "https://autocatsol.com/dev/image-compressor.html"]
    ],
    finePrint: "Both resizer pages were read on 12 December 2026. iLoveIMG's page prints no free-tier cap and no statement about where the file is processed, so those cells are marked as unstated; Squoosh's local-processing line is its own. AutoCat's column describes the image page on this site, which is free, needs no account and resizes in the tab."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "random-string-generator",
    key: "RANDOM.ORG & Generate-Random.org",
    title: "Generate an API Key Longer Than 32 Characters",
    desc: "Draw a random string of 32, 64 or 128 characters from the character sets you switch on — beside RANDOM.ORG's 32-character cap and Generate-Random's token generators.",
    keywords: "random string generator, api key generator, generate a webhook secret, long random string, random token generator, crypto random string online, 64 character random string",
    eyebrow: "Alternatives · Random strings",
    h1: "A secret long enough to be a secret",
    lede: "A webhook secret, a licence key, a salt, a session identifier: the modern default is 32 bytes of randomness written as 43 base64url characters or 64 hex ones. RANDOM.ORG draws strings from atmospheric noise and caps each at 32 characters. Generate-Random.org has a generator for API tokens and a hundred other data types, and states that it uses a CSPRNG. AutoCat's password page doubles as the string generator: switch off the sets you do not want, set the length up to 128, and the string is drawn by crypto.getRandomValues in the tab.",
    badges: ["Up to 128 characters", "Choose the alphabets", "Drawn in the tab"],
    verdictHead: "The length of the string is the security. A 32-character cap is a real limit.",
    verdict: [
      "<b>RANDOM.ORG</b> is the only one of the three whose randomness is physically sourced — atmospheric noise — and it will draw up to 10,000 strings in one request, with an option that guarantees each is unique. The limit that matters here is on the string itself: 32 characters, from digits, upper case and lower case, chosen with three switches.",
      "<b>Generate-Random.org</b> is built for this exact reader: API keys, bearer tokens, webhook secrets, CSRF tokens and session secrets are all separate generators, and the page states that every result comes from a CSPRNG, free and without a sign-up. It is the closest match to the job, and its honesty about being local is welcome.",
      "<b>AutoCat</b> is the general-purpose one: a length field up to 128, four character sets you switch one by one, and the value drawn in the tab from the browser's cryptographic generator. It is the same engine a password manager uses, applied to the length a key needs."
    ],
    cols: ["RANDOM.ORG (free)", "Generate-Random.org (free)", "AutoCat random string"],
    rows: [
      ["What it draws", "Strings of digits and letters", "API keys, tokens, passwords and 100+ data types", "A string from the sets you switch on"],
      ["Longest single string", "32 characters", "—", "128 characters"],
      ["Character sets", "Digits, upper and lower — three switches", "A preset per generator", "Upper, lower, digits and symbols, one switch each"],
      ["Where the randomness comes from", "Atmospheric noise, on their server", "A CSPRNG, as the page states", "crypto.getRandomValues, in your tab"],
      ["Several at once", "Up to 10,000 strings", "—", "One value per press"],
      ["Unique-only option", "Yes — like raffle tickets", "—", "No check: a repeat is vanishingly unlikely"],
      ["Stated free cap", "10,000 strings, 32 characters each", "None stated", "None from the tool"],
      ["Account or sign-up", "Not required for the form", "No sign-up, as the page says", "Never asked"],
      ["Where the secret is made", "Their server", "The page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where RANDOM.ORG and Generate-Random.org are still the better tool",
    strength: [
      "RANDOM.ORG is a service, not a page: its randomness is measured from atmospheric noise rather than computed, which is why it can be audited in a way a pseudorandom generator cannot, and why researchers cite it. If the requirement is a draw nobody — including the browser vendor — could predict, that is a different guarantee from a CSPRNG, and the page is right to make a point of it.",
      "Generate-Random.org is the better fit for the vocabulary: a webhook secret, a bearer token and a CSRF token each get a generator with the shape that format expects, so the value is the thing you need rather than a string you then have to label. Its stated CSPRNG and no-sign-up policy make it a fair default for a developer who wants the specific token type."
    ],
    limitsHead: "What makes a string a secret, and what does not",
    limits: [
      "Length is the security, and 32 characters is a cap that bites. A 32-character alphanumeric string is about 190 bits of entropy, which is plenty — but a base64url-encoded 32-byte key is 43 characters, and it will not fit. If a service hands you a 64-character hex key and asks you to generate another, this is the page that can, and RANDOM.ORG's limit is the reason it cannot be the only one.",
      "The page draws; it does not store, and that cuts both ways. A secret that is never written down is a secret lost, so it belongs in a password manager or a vault as soon as it is generated — the tab keeps nothing, deliberately. And a string generated with symbols switched on may fail a validation rule that never said so; check the receiving system's allowed set before you paste."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Set the length, switch the sets, copy the string — and put it in the vault, because this page will not remember it.",
    tools: [
      ["Random Password Generator", "Any length to 128, four character sets, and a passphrase mode — drawn in the tab.", "Open /dev/password-generator.html"],
      ["UUID & Hash Tool", "When the identifier has to be a UUID rather than a random string.", "Open /dev/uuid-hash.html"],
      ["Base64 & URL Encoder", "When the key has to be written in base64url for a header.", "Open /dev/base64-url.html"],
      ["Text Hash", "When the secret needs a fingerprint rather than a value.", "Open /dev/uuid-hash.html"]
    ],
    stepsHead: "A key in three steps",
    steps: [
      ["Set the length the service expects", "64 characters for a hex-shaped key, 43 for a base64url one, 32 if nothing says otherwise. The length field goes to 128, which covers every format a webhook or a signing secret uses today."],
      ["Switch the character sets", "Upper and lower for a case-sensitive key, digits on for anything a human might read aloud, symbols off when the receiving system's validation rules are unknown. The page shows the pool size under the field, so the entropy is not a guess."],
      ["Copy it once, store it once", "The value is drawn when the page loads and replaced when you press generate. Nothing is kept, so the vault or the environment variable is the only other copy — paste it there before you close the tab."]
    ],
    stripTitle: "autocat · random string · what leaves the tab",
    strip: [
      ["Secret sent anywhere", "0", "ok"],
      ["Randomness from", "crypto.getRandomValues", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Clipboard", "only on Copy", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Random strings, the questions that come up",
    faq: [
      ["How long should an API key be?", "Long enough that guessing is hopeless, which 32 characters already is: 32 alphanumeric characters is roughly 190 bits. The limits are practical rather than mathematical — some services ask for 64 hex characters (256 bits), and a base64url encoding of 32 random bytes is 43 characters. Anything from 32 up is the right shape."],
      ["Is Math.random() good enough for a key?", "No. Math.random is a fast pseudorandom generator with a state that can be reconstructed from enough outputs, which is fine for a game and wrong for a credential. crypto.getRandomValues, which this page uses, is the browser's cryptographically secure generator and is the only one to use for a secret."],
      ["Can I get a hundred keys at once?", "Not on this page — one value per press. RANDOM.ORG draws up to 10,000 strings in a request if you need a batch, though each is capped at 32 characters there. For a batch of long keys, a short script calling crypto.getRandomValues is the usual answer."],
      ["Where should I keep the key after generating it?", "In a password manager or a secrets store, and in the service that will check it. This page keeps nothing by design, so a key that is not stored somewhere else is a key you will have to rotate. Never commit it to a repository, even a private one."]
    ],
    sources: [
      ["RANDOM.ORG — String Generator: 10,000 strings maximum, 32 characters each, atmospheric noise", "https://www.random.org/strings/"],
      ["Generate-Random.org — API keys and tokens from a CSPRNG, free, no sign-up", "https://www.generate-random.org/"],
      ["AutoCat — Random Password Generator (the tool this page links)", "https://autocatsol.com/dev/password-generator.html"]
    ],
    finePrint: "Both generator pages were read on 12 December 2026 and the 32-character and 10,000-string limits are the ones RANDOM.ORG prints on its form. Generate-Random.org does not print a length cap on the page read, so that cell is left unstated. AutoCat's column describes the password page on this site, which is free, needs no account and draws in the tab."
  }
];

module.exports = { EIGHTH_B };
