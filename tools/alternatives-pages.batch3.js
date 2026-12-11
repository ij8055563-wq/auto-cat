/* =====================================================================
   /alternatives/ — pages 8 to 10 (QR codes, JWT, cron).
   Same shape as tools/alternatives-pages.data.js.
   ===================================================================== */
"use strict";

const THIRD = [
  /* ------------------------------------------------------------------ */
  {
    slug: "qr-code-generator-no-signup",
    key: "QRCode Monkey",
    title: "QR Code Generator, No Sign-Up — PNG & SVG, Offline",
    desc: "Create a QR code for a link, text, Wi-Fi, e-mail, SMS or contact card in your browser, saved as PNG or SVG — no sign-up, no account, no image API, and no link that can expire.",
    keywords: "qr code generator no sign up, free qr code generator, qr code png svg, qrcode monkey alternative, static qr code no expiry, wifi qr code generator, qr code offline",
    eyebrow: "Alternatives · QR codes",
    h1: "A QR code that keeps working when the account does not",
    lede: "QRCode Monkey is the free generator most people land on, and its promise is a good one: static codes, no sign-up, no expiry, no scan limit, PNG up to 2,000 pixels and SVG for print. AutoCat's generator makes the same static kind of code with a JavaScript encoder in the page — link, text, Wi-Fi, e-mail, SMS or contact card, saved as PNG or SVG — with no image service in the middle and no account to keep alive.",
    badges: ["Static — never expires", "PNG + SVG", "No account"],
    verdictHead: "There is no “best” here: a static code is static. The difference is where it is drawn and what you can style.",
    verdict: [
      "<b>QRCode Monkey</b> is the friendliest free generator: logo, colours, gradients, module shapes, PNG to 2,000 px, SVG/PDF/EPS, commercial use allowed, and its own FAQ says the codes never expire and have no scan limit.",
      "<b>AutoCat</b> encodes in the page with a JavaScript QR encoder — no image API is called, so the code for a Wi-Fi password never leaves the tab. Output is PNG or SVG, plain modules, no logo.",
      "Neither can count scans, because a static code has no server behind it. If tracking matters, that is a dynamic code from a paid service — a different product with a different failure mode: it stops working when the subscription does."
    ],
    cols: ["QRCode Monkey (free)", "AutoCat QR generator"],
    rows: [
      ["Cost", "Free", "Free"],
      ["Account or sign-up", "Not needed", "Not needed"],
      ["Code type", "Static", "Static"],
      ["Expires or stops scanning", "No", "No"],
      ["Scan limit", "None", "None"],
      ["Maximum data in one code", "2,953 bytes at version 40-L", "2,953 bytes — the same standard"],
      ["PNG resolution", "Up to 2,000 px", "Any size the encoder is asked for"],
      ["Where the code is drawn", "Their page, image returned", "Your tab, encoder in the page"],
      ["PNG output", "Up to 2,000 px", "Any size the encoder fits"],
      ["SVG output", "Yes", "Yes"],
      ["Logo, gradients, module shapes", "Yes", "No — plain modules"],
      ["Wi-Fi, vCard, SMS content types", "Yes", "Yes"],
      ["Scan tracking", "Separate paid product", "None by design"]
    ],
    strengthHead: "Where QRCode Monkey is still the better tool",
    strength: [
      "For a printed code, design matters. QRCode Monkey puts a logo in the middle, colours the modules, picks a shape and exports an SVG or a 2,000-pixel PNG that a printer will accept — with error correction raised to 30% so the logo does not break the scan. AutoCat draws black modules on white and nothing else.",
      "Its content types go further too: event tickets, PDF and App Store links, image galleries, and the appointment-style forms businesses use. Those are the cases where a dynamic code and a dashboard are what the job actually needs, and QRCode Monkey at least points at the right paid product instead of pretending the free one covers it."
    ],
    limitsHead: "Where a code depends on someone else's billing",
    limits: [
      "The trap with QR codes is not the generator, it is the code type. A static code carries the destination inside its dots, so it works as long as the destination exists. A dynamic code carries a short redirect through the vendor's server: it can be edited and tracked, and it also stops resolving if the plan lapses or the vendor moves. The QR on a menu, a headstone or a shipping label outlives most subscriptions.",
      "The free generators draw in the page and hand you the image, which is the property worth keeping. AutoCat's only addition is that the drawing code is served from the same site and runs locally: a Wi-Fi password, an internal URL or a phone number typed into the box is not sent to an image service that could log it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The generator, plus the tools that make the link worth encoding.",
    tools: [
      ["QR Code Generator", "Link, text, Wi-Fi, e-mail, SMS or contact card, drawn by a JavaScript encoder in the page and saved as PNG or SVG.", "Open /dev/qr-generator.html"],
      ["UTM builder", "Build the tracked campaign URL first, then encode it — the tracking lives in the URL, not in the code.", "Open /dev/utm-builder.html"],
      ["Base64 & URL encoder", "Encode a payload that has to travel inside the URL.", "Open /dev/base64-url.html"],
      ["Word counter", "Keep the encoded text short: fewer characters, fewer modules, easier scan.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Pick the content type", "A URL, plain text, a Wi-Fi network (SSID, password, security), an e-mail with a subject, an SMS, or a contact card."],
      ["Check the payload length", "The page reports how many characters go into the code. A short URL makes a coarse, forgiving code; a long one packs more modules into the same print size."],
      ["Download PNG or SVG", "SVG for print and for anything that will be resized; PNG for a screen. Test the code with a phone before it goes on 500 flyers."]
    ],
    stripTitle: "autocat · qr generator · what leaves the tab",
    strip: [
      ["Payload sent to an image API", "0", "ok"],
      ["Code type", "static — no redirect", "ok"],
      ["Expiry or scan limit", "none", "ok"],
      ["Logo / gradients", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "QR codes: questions people actually ask",
    faq: [
      ["Will a QR code I make here stop working?", "No. It is a static code: the destination is encoded in the pattern, with no redirect through a server. It works as long as the address it points at works. Nothing on this site can expire it, and nothing bills you to keep it alive."],
      ["What is the difference between a static and a dynamic QR code?", "A static code contains the data itself; a dynamic code contains a short link to a service that redirects to your destination, which is what lets the destination be changed and scans be counted. Dynamic codes depend on that service staying up and paid for."],
      ["Can I track scans with this generator?", "No, and no static generator can. Counting a scan requires the phone to ask a server, which means a redirect, which means the code is dynamic. Use a dynamic service for a campaign, a static code for anything printed once and used for years."],
      ["Can I put a logo in the middle?", "Not here. QRCode Monkey does it well — it raises error correction to 30% so the logo does not break the scan, and exports SVG for print. A logo also makes the code denser for the same data, so test it at the real print size."],
      ["How much text fits in a QR code?", "Up to about 2,900 bytes at the highest version and lowest error correction — roughly 4,000 characters of URL-safe text. In practice keep it short: a 60-character URL scans far more reliably on a cheap phone than a 400-character one, and shorter data means bigger modules at the same print size."]
    ],
    sources: [
      ["QRCode Monkey — free static codes, no expiry, no scan limit, PNG up to 2000 px", "https://www.qrcode-monkey.com/"],
      ["AutoCat — QR Code Generator", "https://autocatsol.com/dev/qr-generator.html"]
    ],
    finePrint: "Competitor features were read on 12 December 2026. A QR code's working life is decided by its destination and by print quality, not by the generator; always scan a proof before a print run."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jwt-decoder-online",
    key: "jwt.io",
    title: "JWT Decoder Online — Read Header, Claims and Expiry",
    desc: "Decode a JWT in your browser: header, payload, every claim, with exp, nbf and iat turned into readable UTC times and alg:none flagged — no upload, and no claim that the signature was verified.",
    keywords: "jwt decoder online, decode jwt token, jwt.io alternative, read jwt expiry, jwt claims decoder, jwt decoder no upload, alg none jwt",
    eyebrow: "Alternatives · JWT",
    h1: "A JWT is readable by anyone who holds it — decode it where it is",
    lede: "jwt.io is the page everyone opens, and to its credit it decodes in the browser: two independent network tests in December 2026 found no token sent to a server. What they also found is a page that contacts 23 to 35 third-party hosts on load, no longer states on the page that decoding is local, and fetches the issuer's public keys to verify a signature. AutoCat's decoder shows the header, the payload (base64url, so no padding surprises), every claim with exp, nbf and iat in UTC, and it never pretends the signature was checked.",
    badges: ["No upload", "exp / nbf / iat in UTC", "Never claims verification"],
    verdictHead: "Both decode locally. One of them tells you what it did not verify.",
    verdict: [
      "<b>jwt.io</b> is the reference decoder and it also encodes, verifies HS256/RS256 signatures with a key, and pulls the issuer's JWKS when the token names one. The decoding is local; the page around it is heavy.",
      "<b>AutoCat</b> decodes header and payload, lists every claim, turns exp, nbf and iat into readable UTC, and warns when alg is none — and it says plainly that a decoded token is not a verified one.",
      "For a production token, the safer habit is the same on both: decode a copy, never a live credential, and remember a JWT is a bearer token — whoever holds it can use it until it expires."
    ],
    cols: ["jwt.io", "AutoCat JWT decoder"],
    rows: [
      ["Decoding happens in the browser", "Yes (Dec 2026 network tests)", "Yes"],
      ["Token sent to the site's server", "No", "No"],
      ["Third-party hosts on page load", "23–35 (two Dec 2026 tests)", "Ad and analytics tags only"],
      ["States on the page that decoding is local", "Not after the 2026 redesign", "Yes — the page's own promise"],
      ["Header and payload shown", "Yes, colour-coded", "Yes, decoded base64url"],
      ["Every claim listed with its value", "Yes", "Yes"],
      ["exp / nbf / iat as readable UTC", "Shown as numbers", "Turned into UTC time, expiry marked"],
      ["Flags alg:none", "Yes", "Yes — as a warning"],
      ["Verifies a signature", "Yes — HS256/RS256 with a key", "No — decodes only"],
      ["Encodes a new token", "Yes", "No"],
      ["Account required", "No", "No"]
    ],
    strengthHead: "Where jwt.io is still the better tool",
    strength: [
      "jwt.io does the other half: it encodes a token from a header and payload, and it verifies an HS256 signature from a secret or an RS256 one from a public key, fetching the issuer's JWKS when the token points at one. For “is this signature mine?” the answer needs that machinery, and no decoder without a key can give it.",
      "It is also the shared reference. A link to jwt.io is what people paste into a bug report, and its colour-coded three-part view is the mental model an entire generation of developers learned JWTs from. Being the common language is worth something that a smaller tool cannot claim."
    ],
    limitsHead: "Where a decoder's wording matters more than its features",
    limits: [
      "The 2026 redesign removed the sentence that decoding happens locally, and added a loading state while the page fetches the issuer's public keys. Nothing about the security model changed — Auth0's own answer says the token is never sent — but a reader can no longer see that promise on the page, and the resolved answer is what a decoder should state itself.",
      "The heavier number is the page: 35 hostnames across 24 domains in one test, 23 in another, including ad and analytics tags. A token in the box is not in any of their requests, but every script on a page can read the box it sits beside. For a test token that is a shrug; for a token copied out of a production header it is a reason to use a page with two tags instead of thirty."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The decoder, plus the tools that answer the questions a decoded token raises.",
    tools: [
      ["JWT Decoder", "Header, payload, every claim, exp/nbf/iat in UTC, alg:none flagged, nothing uploaded, no verification claim.", "Open /dev/jwt-decoder.html"],
      ["Base64 & URL encoder", "Decode a single segment, or encode one you are building by hand.", "Open /dev/base64-url.html"],
      ["Hash & UUID", "SHA-256 of a string when the signature base is what you are checking.", "Open /dev/uuid-hash.html"],
      ["JSON formatter", "Reformat the payload once it is out, when it is long enough to need structure.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the token", "Three dot-separated parts. The decoder splits them, base64url-decodes the first two and tolerates missing padding — the failure the Q&A answer on Base64 vs Base64URL explains."],
      ["Read the claims, then the clock", "exp, nbf and iat are printed as UTC dates beside their raw numbers, with a line saying whether the token is expired at your device's clock."],
      ["Treat the signature as unchecked", "The page decodes; it does not verify. A valid-looking payload with alg:none is not a valid token, and nothing here will tell you it is."]
    ],
    stripTitle: "autocat · jwt decoder · what leaves the tab",
    strip: [
      ["Token sent anywhere", "0", "ok"],
      ["Signature verification", "not attempted — stated", "off"],
      ["exp / nbf / iat", "readable UTC", ""],
      ["Third-party hosts", "ad + analytics tags", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Decoding a JWT: questions",
    faq: [
      ["Does decoding a JWT prove it is valid?", "No. A JWT is base64url-encoded JSON plus a signature; anyone can decode it, and anyone can craft one with any payload. Validity is the signature check against the issuer's key, which this page does not do. Read a decoded token as “what the token claims”, never as “what the server will accept”."],
      ["Is my token sent anywhere when I decode it?", "Not by this page — the decoding is arithmetic in the tab and there is no request. jwt.io also decodes locally in the December 2026 tests, though its page contacts 23 to 35 third-party hosts and fetches the issuer's public keys when the token names one."],
      ["Why does exp look like a number?", "NumericDate in JWT is seconds since the Unix epoch, in UTC. The decoder converts it to a readable UTC time and compares it with your device's clock, so an expired token is visible without arithmetic. Your device's clock being wrong is a separate problem."],
      ["What does alg:none mean, and why is it flagged?", "A token with alg:none has no signature at all. Some libraries used to accept it, which let anyone forge a token by editing the payload. Modern libraries reject it; the decoder flags it because seeing it in a token is a red flag about where the token came from."],
      ["Can I verify the signature here?", "No, on purpose. Verification needs a key and a library per algorithm, and a wrong implementation is worse than none. Use jwt.io or your own service's library for verification; use this page to read what a token carries without sending it through a page full of scripts."]
    ],
    sources: [
      ["Auth0 — jwt.io decodes locally; the redesign changed the UI, not the model", "https://community.auth0.com/t/feedback-mention-that-jwt-decoding-happens-fully-locally/198059"],
      ["Jazz — December 2026 network test: jwt.io sends no token, contacts 35 hostnames", "https://jazz.security/dlp-explained/dlp-basics/is-jwt-io-safe-online-token-decoders/"],
      ["NativeConvert — 31 formatters and decoders tested (Dec 2026)", "https://nativeconvert.com/blog/do-json-formatters-and-jwt-decoders-send-your-data"],
      ["AutoCat — JWT Decoder", "https://autocatsol.com/dev/jwt-decoder.html"]
    ],
    finePrint: "Page behaviour and host counts are from the December 2026 tests cited above, on the days they ran. Nothing here is a security audit of jwt.io; it is a description of what two independent tests observed and what the page itself says."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cron-expression-parser",
    key: "crontab.guru",
    title: "Cron Expression Parser — Plain English and Next Run Times",
    desc: "Paste a five-field cron expression to read it in plain English, see the next ten run times from a chosen moment, and break it down field by field — free, in your browser, nothing uploaded.",
    keywords: "cron expression parser, crontab guru alternative, cron to english, next run times cron, cron schedule validator, five field cron, cron day of week or",
    eyebrow: "Alternatives · Cron",
    h1: "What a cron expression means, and when it next runs",
    lede: "crontab.guru is the fastest way to answer “is */15 9-17 * * 1-5 what I think it is?” — one box, one sentence, a few next run times, no account. AutoCat's parser starts from the same box and adds the parts a deploy usually needs: the next ten run times from a moment you choose, a field-by-field breakdown, the names MON-FRI and JAN, and an explanation of the day-of-month/day-of-week rule that quietly breaks half of all monthly jobs.",
    badges: ["Next 10 runs", "Field by field", "No sign-up"],
    verdictHead: "Both read five fields. One adds the calendar you are actually scheduling against.",
    verdict: [
      "<b>crontab.guru</b> is the reference for the one-line answer: type five fields, get a sentence, no account, no clutter, plus a library of common schedules. It parses standard five-field cron only — AWS and Quartz expressions with a seconds or year field are rejected.",
      "<b>AutoCat</b> gives the sentence, then the next ten run times from a start moment you pick, a field-by-field table, a button builder and the OR-rule for day-of-month against day-of-week — the trap that turns “monthly on the 1st” into “every Sunday”.",
      "Neither sends the expression anywhere it needs to. Both stop at five fields; a six-field AWS schedule or a Quartz expression is a different grammar."
    ],
    cols: ["crontab.guru (free)", "AutoCat cron parser"],
    rows: [
      ["Plain-English description", "Yes, as you type", "Yes, as you type"],
      ["Fields parsed", "5", "5"],
      ["Next run times", "Yes — the next few", "Next 10, from a chosen start"],
      ["Start moment chosen by you", "No — now", "Yes"],
      ["Field-by-field breakdown", "No", "Yes — every field, in words"],
      ["Names (MON-FRI, JAN)", "Yes", "Yes"],
      ["Lists, ranges, steps", "Yes", "Yes"],
      ["Button builder for common schedules", "No — examples to copy", "Yes"],
      ["Day-of-month OR day-of-week explained", "Not on the page", "Yes — with the example"],
      ["Detects a schedule that can never run", "No", "@monthly 31 February: flagged"],
      ["Seconds / year field (Quartz, AWS)", "Rejected", "Rejected"],
      ["Account required", "No", "No"],
      ["Works with the network off", "No", "Yes, once loaded"]
    ],
    strengthHead: "Where crontab.guru is still the better tool",
    strength: [
      "Speed is a feature, and crontab.guru has it: one input, nothing else competing for the eye, a sentence that updates as you type. Once you know cron, that is the whole job, and the page does it with no account and no friction. The examples library — every minute, every 5 minutes, weekdays at 9, first of the month — is the fastest way to start from something that works.",
      "It is also the shared answer. When a colleague asks what a line in a crontab does, a crontab.guru link settles it; everyone recognises the sentence format. That common reference is worth more than a feature list for a tool people use for ten seconds at a time."
    ],
    limitsHead: "Where the sentence is not enough",
    limits: [
      "The sentence tells you the rule; it does not tell you the dates. “Every Sunday at midnight” is correct and still surprising when the job was meant to be “the first of the month” — because cron does not AND day-of-month with day-of-week, it ORs them. A monthly expression whose day field cannot match still runs on the weekday field. Seeing ten concrete dates from a start moment is how that gets caught before a deploy.",
      "Two smaller gaps: the page shows the next run from now, which is the wrong frame when you are checking a schedule for a maintenance window next month, and it has no field-by-field breakdown, so a reader who is unsure whether 6 is Friday or Saturday gets a sentence instead of an explanation. AutoCat prints both."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The parser, plus the tools that finish a scheduler task.",
    tools: [
      ["Cron Expression Parser", "Plain English, the next ten run times from a start you choose, a field-by-field breakdown and a builder for common schedules.", "Open /dev/cron-parser.html"],
      ["Unix timestamp converter", "Check the epoch value a scheduler wrote into a log against the window you expected.", "Open /dev/timestamp-converter.html"],
      ["Time zone converter", "A cron runs in the server's zone, not yours — compare the wall-clock time in both.", "Open /dev/timezone-converter.html"],
      ["Date calculator", "Work out the day of week a schedule will land on, without opening a calendar.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the five fields", "Names, ranges, lists and steps all parse: 0 9 * * MON-FRI, */15 9-17 * * 1-5, 0 0 1 * *. The page says which field it could not read, if any."],
      ["Read the sentence and the table", "The sentence is the summary; the table underneath says what each of the five fields means in words, which is where a mis-set weekday gets caught."],
      ["Check the dates, not just the rule", "Ten run times from the start moment you chose. If a monthly job shows Sundays, the day-of-month value cannot match in that month — the OR rule, in concrete dates."]
    ],
    stripTitle: "autocat · cron parser · what leaves the tab",
    strip: [
      ["Expression sent anywhere", "0", "ok"],
      ["Next runs computed in the tab", "10 from your start", "ok"],
      ["Fields parsed", "5 — seconds fields rejected", ""],
      ["Field-by-field breakdown", "yes", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Cron expressions: questions people actually ask",
    faq: [
      ["Why does my “monthly on the 1st” job also run on Sundays?", "Because cron ORs day-of-month and day-of-week when both are restricted. 0 0 1 * 0 runs on the 1st and on every Sunday. The usual fix is to put the weekday check inside the job's script, or to use a scheduler that treats the fields as AND."],
      ["Does this parser accept a seconds field?", "No. It parses standard five-field cron — minute, hour, day of month, month, day of week. AWS EventBridge and Quartz add a seconds or year field, which is a different grammar; using one here would silently drop a field, so it is rejected instead."],
      ["What does */15 mean, and how is it different from 15?", "*/15 is “every 15th value in the field” — minutes 0, 15, 30, 45. A bare 15 is “at minute 15” of every hour. The same step syntax works in every field, which is why */2 in the day-of-month field means every other day, not the 2nd."],
      ["Which day is 0 — Sunday or Monday?", "In standard cron, 0 and 7 are both Sunday and 1 is Monday. Some libraries deviate; the parser follows the classic table and the sentence tells you which day it understood, so a mismatch is visible before you deploy."],
      ["Can a cron expression be invalid but still look fine?", "Yes — 0 0 31 2 * is syntactically valid and can never run, because February has no 31st. The parser flags schedules whose day-of-month and month combination cannot occur, which is a class of bug a plain English summary will not tell you about."]
    ],
    sources: [
      ["crontab.guru — five-field editor, plain English and next run times", "https://crontab.guru/"],
      ["AutoCat — Cron Expression Parser", "https://autocatsol.com/dev/cron-parser.html"]
    ],
    finePrint: "Competitor features were read on 12 December 2026. Cron dialect differences (seconds fields, Sunday as 0 or 7, the day-of-month OR rule) follow the classic Vixie cron behaviour; check the documentation of the scheduler you deploy to."
  }
];

module.exports = { THIRD };
