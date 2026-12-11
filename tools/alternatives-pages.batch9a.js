/* =====================================================================
   /alternatives/ batch nine, part one — five more jobs, each the next
   question a reader already on this site's tool arrives with:

     · is this JWT still valid, not just what does it say
     · how old am I, exactly, from a birthday
     · what is a token's market cap, from price and supply
     · what do I pay after 30% off
     · how long does money take to double at this rate

   Same shape as the earlier batches; see tools/alternatives-pages.data.js
   for the rules every page follows. Every competitor figure below was read
   on LAST_CHECKED from the vendor's own page and is named in the sources
   block: jwt.io (the debugger decodes, verifies HS256/RS256 with a key and
   generates a token; the sample payload keeps exp as Unix seconds),
   token.dev (encode or decode with a signing key; its own warning not to
   use keys from the site), Calculator.net's age calculator (years down to
   seconds, an "Age at the Date of" field), Omni Calculator's age
   calculator (any unit from milliseconds to years, time of birth optional
   and midnight if empty), CoinGecko's API pricing (Demo 10,000 call
   credits a month, 100 a minute, attribution required, one year of daily
   history), CoinMarketCap's API pricing (Basic plan free, a keyless public
   subset without a key), Calculator.net's percent-off page (a second
   "stackable" discount), Omni's percent-off page (a negative percent for a
   rise), Omni's Rule of 72 (the rule's 14.4 against an exact 14.2067 at
   5%) and Moneychimp's (an Exact Answer line beside the estimate, and
   triple or 4x modes).
   ===================================================================== */
"use strict";

const NINTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "jwt-expiration-check",
    key: "jwt.io & token.dev",
    title: "Is This JWT Expired? Check exp and nbf Without Sending It",
    desc: "Paste a token and read exp and nbf as UTC dates, with the minutes left or the time since it lapsed — beside jwt.io's decoder and token.dev's signing-key box, with nothing uploaded.",
    keywords: "jwt expiration check, is my jwt expired, jwt exp nbf iat, jwt expiry time checker, token expiry decoder, jwt not valid yet, check jwt expiration online",
    eyebrow: "Alternatives · JWT expiry",
    h1: "Is this token still good? Read exp, nbf and iat in the tab",
    lede: "A JWT carries its own expiry as a number, and the number is the whole answer to “why is this call returning 401?”. jwt.io is where most people paste the token, and its debugger does more than read: it verifies an HS256 or RS256 signature with a key you paste and it can generate a token too. token.dev puts a signing-key box beside the decoder so one page can sign and read back. What neither of them sets out to answer is the clock question — exp is printed as the Unix seconds the token carries. AutoCat's decoder prints exp, nbf and iat as UTC dates beside those numbers, compares them with your device's clock and says in words whether the token is expired, not valid yet, or still good for another 12 minutes.",
    badges: ["exp in UTC", "Minutes left", "No upload"],
    verdictHead: "Three pages decode a token. Only one answers the question asked at 2 a.m. — is it still valid?",
    verdict: [
      "<b>jwt.io</b> is the reference and the widest of the three: decode, verify an HS256 or RS256 signature with a key, and generate a new token. Its payload pane is the decoded JSON, so exp arrives as the Unix seconds value the token stores, and the arithmetic from that number to “expired four minutes ago” is left to the reader.",
      "<b>token.dev</b> is the compact one — encode or decode, a signing-key box and a warning in red that keys from the site must never be used in an application. Decoding is the same base64url read; the page does not mark a token expired either.",
      "<b>AutoCat</b> is the one that answers the clock: exp, nbf and iat as UTC dates, a line saying whether the token is expired now or not valid yet, and how long is left — with the signature left unclaimed, because a decoder without the issuer's key cannot know it."
    ],
    cols: ["jwt.io", "token.dev", "AutoCat JWT decoder"],
    rows: [
      ["What the page is for", "Decoding, signature verification and encoding", "Encoding and decoding with a signing key", "Reading the claims and the clock"],
      ["exp shown as", "Unix seconds in the payload JSON", "Unix seconds in the payload JSON", "A UTC date, the time left, and expired or not yet valid"],
      ["nbf and iat", "Values in the payload", "Values in the payload", "UTC dates, with “not valid yet” marked"],
      ["Signature verification", "HS256 and RS256 with a key you paste", "Sign and verify with the key you paste", "Not attempted — the page says so"],
      ["Encodes a new token", "Yes", "Yes", "No"],
      ["Your device's clock named", "—", "—", "Yes — the expiry is read against it"],
      ["Third-party hosts on load", "23 to 35 in two December 2026 tests", "—", "Ad and analytics tags only"],
      ["Where the token is read", "In the browser, per the December 2026 tests", "—", "In your tab — nothing sent"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where jwt.io and token.dev are still the better tool",
    strength: [
      "Verification is a real job and neither of these pages duck it. jwt.io takes a secret for HS256 or a public key for RS256 and tells you whether the signature is the issuer's; token.dev puts the signing key right next to the token, so the same screen can sign a test token and read it back. AutoCat decodes and stops there on purpose — a verification with a half-implemented library is worse than none, and the page says so instead of showing a green tick it has not earned.",
      "jwt.io is also the shared language. A link to it is what people paste into a bug report, its colour-coded three-part view is how a generation of developers learned what a JWT is, and its algorithm list covers the ones you meet in the wild. token.dev is the faster of the two when the job is “sign this and look at it”."
    ],
    limitsHead: "What a decoder can and cannot tell you about the clock",
    limits: [
      "exp, nbf and iat are NumericDates — seconds since the Unix epoch, in UTC — and the comparison that decides “expired” happens on your machine, against your device's clock. A phone four minutes fast will call a live token dead, and a server that accepts a token 30 seconds past exp is doing that on purpose (clock skew), not by mistake. AutoCat names the clock it used so the number can be argued with; the server's answer is still the only one that counts.",
      "A decoded token is not a verified one. Anyone can mint a token with any payload, and an expired one is refused by a server while a forged one that is not expired is refused only if the signature is checked. Reading exp tells you when the token lapses; it says nothing about who issued it, which is why the copy you paste into any of these pages should be a test token rather than a live credential."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The decoder, plus the two tools that make sense of the timestamps it prints.",
    tools: [
      ["JWT Decoder", "Header, payload, every claim, exp and nbf and iat as UTC, and the expiry in words — nothing uploaded.", "Open /dev/jwt-decoder.html"],
      ["Unix Timestamp Converter", "The exp value on its own, in seconds, milliseconds and a zone you choose.", "Open /dev/timestamp-converter.html"],
      ["Time Zone Converter", "Compare the token's UTC expiry with the wall clock where the server that will accept it runs.", "Open /dev/timezone-converter.html"],
      ["Base64 & URL Encoder", "Decode one segment by hand when the token arrived cut in half by a chat window.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "Checking an expiry in three steps",
    steps: [
      ["Paste the token", "A leading “Bearer ” is fine; the three dot-separated parts are split and the first two are base64url-decoded, padding or not. No request leaves the page."],
      ["Read exp against the clock", "exp and nbf are printed as UTC dates beside their raw numbers, and a line says whether the token is expired, not valid yet, or good for another 12 minutes. iat shows when it was issued, which is how a clock skew between issuer and server becomes visible."],
      ["Treat the signature as unchecked", "The page decodes and never claims more. If the question is “did we issue this?”, take the token to jwt.io or your own service's library, where the key is."]
    ],
    stripTitle: "autocat · jwt expiry · what leaves the tab",
    strip: [
      ["Token sent anywhere", "0", "ok"],
      ["Expiry compared in the tab", "yes — your device's clock", "ok"],
      ["Signature verification", "not attempted — stated", "off"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "JWT expiry: the questions that come up",
    faq: [
      ["The server says 401 on a token that is not expired. Why?", "Expiry is one of several checks. A server also refuses a token whose signature does not match its key, whose iss or aud is not its own, whose nbf is in the future by its clock, or one signed with an algorithm it does not accept — alg:none being the classic. Read the claims on this page first, then compare the clocks, then the key."],
      ["How much clock skew is normal?", "A few seconds between two machines is ordinary; a token valid for 15 minutes does not care. Implementations often allow a small leeway on purpose — a minute or two either side of exp — so a token can be accepted just after the number says it lapsed. That is a server decision, and no decoder can tell you which leeway the server you are talking to has chosen."],
      ["What is the difference between exp, nbf and iat?", "iat is when the token was issued, nbf (“not before”) is the earliest moment it may be accepted, and exp is the moment it must stop being accepted. All three are NumericDates in seconds since 1970-01-01T00:00:00Z, which is why a token can be perfectly valid and still unreadable at a glance."],
      ["Does an expired token mean I am logged out?", "Not necessarily — many systems keep a refresh token or a session that outlives the access token, and the client is expected to renew silently. An expired access token is a normal state, not a breach. What matters is whether the server refuses it, which it will."],
      ["Is it safe to paste a production token here?", "The decoding happens in the tab and nothing is posted, which is verifiable in the network panel — but a JWT is a bearer token: anyone who holds it can use it until it expires. Paste a test token, or a copy you have already revoked, and never paste one into a page whose scripts you have not counted."],
      ["Can this page tell me when the token expires in my local time?", "It prints UTC, which is what the token stores and what a server compares against, and it also says the result in words — “expires in 12 minutes”. For the wall-clock time in another zone, the time-zone converter linked above takes the same instant."]
    ],
    sources: [
      ["jwt.io — the debugger: decode, verify with a key, and generate a token", "https://jwt.io/"],
      ["token.dev — JWT debugger with a signing-key box, and its warning about keys", "https://token.dev/"],
      ["Auth0 community — jwt.io decodes locally; the redesign changed the UI, not the model", "https://community.auth0.com/t/feedback-mention-that-jwt-decoding-happens-fully-locally/198059"],
      ["AutoCat — JWT Decoder (the tool this page links)", "https://autocatsol.com/dev/jwt-decoder.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on token length or the number of decodes, so no cap is claimed here; “Unix seconds in the payload” describes the decoded JSON each page shows. AutoCat's column describes the decoder on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "age-calculator-by-birthday",
    key: "Calculator.net & Omni Calculator",
    title: "Age Calculator From a Birthday — Exact Age and Countdown",
    desc: "How old someone is exactly — years, months and days, days lived, and the countdown to the next birthday — beside Calculator.net's age calculator and Omni's, which counts in any unit you pick.",
    keywords: "age calculator by birthday, how old am i, age in days, birthday countdown calculator, exact age calculator online, age on a date",
    eyebrow: "Alternatives · Age",
    h1: "How old, exactly — days lived and the next birthday on one card",
    lede: "“How old am I?” has a one-word answer and a precise one. Calculator.net's age calculator gives the precise one: years, months, weeks, days, hours, minutes and seconds at a date you choose, and it explains why February makes month arithmetic ambiguous. Omni's version counts in any unit from milliseconds to years and takes an optional time of birth. AutoCat's Date Calculator has the same job on its third tab — exact age, days lived, and the countdown to the next birthday — with no account and nothing stored, which matters a little more than usual for a page that starts with someone's date of birth.",
    badges: ["Exact age", "Days lived", "No account"],
    verdictHead: "The arithmetic is identical. What differs is how many units you get and who keeps the date.",
    verdict: [
      "<b>Calculator.net</b> is the fullest single answer: age in years, months, weeks, days, hours, minutes and seconds at a date you set, with the end-of-month cases spelled out in the prose. It is the page to read if you want to understand why 28 February to 31 March can be one month and three days.",
      "<b>Omni Calculator</b> makes the unit the choice: milliseconds, seconds, minutes, hours, days, weeks, months or years, with an optional time of birth that defaults to midnight. It also notes the Korean age system and links a separate calculator for it, which is the honest way to handle a counting convention that is not the one the page uses.",
      "<b>AutoCat</b> does the three answers people actually want on one card — exact age in years, months and days; total days lived; and the countdown to the next birthday — and it counts calendar days rather than clock hours, so a birthday is a date, not a timestamp."
    ],
    cols: ["Calculator.net age", "Omni age calculator", "AutoCat date calculator"],
    rows: [
      ["What you get", "7 units: years, months, weeks, days, hours, minutes and seconds", "Any unit from milliseconds to years", "3 answers: exact age, days lived and the next birthday"],
      ["Age on a chosen date", "Yes — “Age at the Date of”", "Yes — “Calculate age on”", "Yes — the Age tab takes any date to age on"],
      ["Days lived", "In the days, hours, minutes and seconds lines", "Pick days as the unit", "Yes, as a total"],
      ["Next birthday", "—", "A separate birthday calculator", "Yes — the countdown is on the same card"],
      ["Korean age", "—", "Explains the system, notes the 2023 change, and links a Korean age calculator", "No — calendar age only"],
      ["Time of birth", "—", "Optional; midnight if left empty", "No — dates are counted as calendar days"],
      ["How a month is counted", "Calendar months; the end-of-month cases are explained", "30.4375 days for the months unit, 365.25 for years", "Calendar months first, then days"],
      ["D-Day form", "—", "—", "Yes — the same countdown shown as D-123"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where the date goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net answers in every unit at once and then explains the hard part: a month is not a fixed number of days, so “one month” from 28 February depends on which convention you adopt, and the page states which one it uses. For a form that asks for an age in years and months, that explanation is worth more than a faster page.",
      "Omni's dropdown is the better fit for odd questions — age in seconds, in weeks, in milliseconds — and its note about the Korean age system matters for anyone filling in a Korean form, where the legal age and the everyday count have historically differed. A page that names the convention it is not using is doing the reader a favour."
    ],
    limitsHead: "What an age page should not keep",
    limits: [
      "A date of birth is an identifier: with a name and a place it is enough for a lot of forms. Both calculator pages work in the browser, but they are pages with ad and analytics scripts, and the difference between “not stored” and “not sent” is the difference between a promise and an architecture. AutoCat's calculator makes no request at all; that is a property you can check in the network panel rather than take on trust.",
      "The other limit is time. Age in hours, minutes and seconds needs a time of birth and a timezone; age in days does not. AutoCat counts calendar days, so it will not tell you that someone is 27 years, 4 months, 3 days and 14 hours old — it will tell you the birthday, the days lived and the countdown, which is what a birthday, a visa form or a D-Day mostly needs."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The age card sits beside two date tools that answer the questions around it.",
    tools: [
      ["Date Calculator", "Days between dates, add or subtract days, and the Age tab with days lived and the next birthday.", "Open /dev/date-calculator.html"],
      ["Time Zone Converter", "When a birthday is a timestamp rather than a date — a birth recorded in another zone.", "Open /dev/timezone-converter.html"],
      ["Unix Timestamp Converter", "If an API returned the birth date as epoch seconds instead of a calendar date.", "Open /dev/timestamp-converter.html"],
      ["Percentage Calculator", "The other thing people work out about a birthday: what fraction of the year is left, or how much a discount on the party costs.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "An exact age in three steps",
    steps: [
      ["Pick the birthday", "Open the Age tab and type the date of birth. The card updates as you type, so a mistyped year shows up as a century of days lived before you copy anything."],
      ["Read the three answers", "The exact age reads as years, months and days; below it the total days lived; beside it the countdown to the next birthday and the age that birthday turns. Days are counted as calendar days, so the number does not move when the clocks change."],
      ["Copy or share the line", "Copy result puts the whole answer in the clipboard as text. Nothing is stored between visits — reload the page and the date is gone, which is the right default for a birthday."]
    ],
    stripTitle: "autocat · age · what leaves the tab",
    strip: [
      ["Date of birth sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Counting basis", "calendar days, stated", ""],
      ["Korean age", "not offered — calendar age only", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Age, exact and otherwise: questions",
    faq: [
      ["Why is my age in months different on two calculators?", "Because a month is not a fixed length. One convention treats 28 February to 28 March as one month and then counts three more days to 31 March; another treats both ends as month-ends and calls it one month flat. Neither is wrong. A page that does not say which convention it uses is the one to distrust, not the one whose answer differs by three days."],
      ["How is age in days counted — with or without the birthday?", "This page counts the elapsed calendar days, so the birthday itself is day 0 and the next day is day 1. Some calculators count the birth day as day 1. If you are filling in a form, the elapsed-days reading is the usual one; if the number matters legally, use the form's own definition."],
      ["Does a 29 February birthday get an age on 28 February?", "In a non-leap year the birthday has no date of its own, and different systems pick 28 February or 1 March. This page compares dates, so the countdown simply points at whichever day you choose as the observance — the arithmetic does not decide the convention for you."],
      ["Can it tell me my Korean age?", "No. Korean age is a counting convention rather than a duration, and it changed in 2023: the legal system moved to the international age, while the everyday “counting age” still adds a year at birth. Omni links a Korean age calculator for that; this page sticks to the calendar age it can compute from two dates."],
      ["Is it safe to type a real birthday into an online age calculator?", "It depends on whether the page sends it anywhere. This page makes no request — watch the network panel while you type. A page with analytics and ad tags still may not send the form, but the only way to know is to look, and a date of birth is the kind of data worth checking once."],
      ["What if I need the age in hours or seconds?", "That needs a time of birth and a timezone, because a day is 23 or 25 hours twice a year. Omni's calculator takes a time of birth and returns any unit; this one works in calendar days on purpose, so the answer cannot drift when the clocks change."]
    ],
    sources: [
      ["Calculator.net — Age Calculator: age at a date in years down to seconds, and the month-length cases", "https://www.calculator.net/age-calculator.html"],
      ["Omni Calculator — Age Calculator: any unit from milliseconds to years, an optional time of birth, and the Korean age note", "https://www.omnicalculator.com/everyday-life/age"],
      ["AutoCat — Date Calculator, Age and D-Day tab (the tool this page links)", "https://autocatsol.com/dev/date-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of calculations, so no cap is claimed here. AutoCat's column describes the date calculator on this site, which is free, needs no account and counts calendar days."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "market-cap-calculator",
    key: "CoinGecko & CoinMarketCap APIs",
    title: "Crypto Market Cap Calculator — Price × Circulating Supply",
    desc: "Work out a token's market cap from price and circulating supply, and see what full dilution implies — beside the CoinGecko and CoinMarketCap APIs that return the number for a key and a credit budget.",
    keywords: "market cap calculator crypto, calculate market cap from price, circulating supply times price, market cap formula, coinmarketcap api alternative, coingecko api credits",
    eyebrow: "Alternatives · Market cap",
    h1: "Market cap is two numbers multiplied — and one of them is a choice",
    lede: "Every screener prints a market cap and almost none of them say what it is: the price of the last trade multiplied by the circulating supply, which is a number the project reports and the data vendor repeats. CoinGecko's API will hand you both, with 10,000 call credits a month on the free Demo plan; CoinMarketCap's free Basic plan and its keyless public endpoints return the same fields for the coins they list. Both are good at what they do, and both are a long way around when the question is “what would this token be worth at $0.50 with 400 million circulating?” — which is arithmetic. AutoCat's FDV calculator does that arithmetic, and the FDV that most tokens are really priced against.",
    badges: ["Price × supply", "FDV and dilution", "No API key"],
    verdictHead: "For a number an API already returns, an API is the right tool. For “what if”, it is not.",
    verdict: [
      "<b>CoinGecko</b> is the widest free read of the market: 10,000 call credits a month on the Demo plan, 100 calls a minute, 65+ endpoints, one year of daily history, and an attribution requirement that is stated plainly on the pricing page. If the job is “market cap for these forty coins, refreshed every hour”, it is the answer.",
      "<b>CoinMarketCap</b> has the longer reach into rankings, listings and the retail page everyone screenshots, and its Basic plan is free — with a keyless public subset that needs no signup at all for a small, fixed set of endpoints. The rate limits and the credit allowance live in that key, which is also the thing that has to be kept out of a front end.",
      "<b>AutoCat</b> does the part that is not a data problem: price × circulating supply, the FDV against total supply, the dilution multiple, and the price the same market cap implies once the rest of the supply is out — all from numbers you type, with no key, no credit and nothing sent."
    ],
    cols: ["CoinGecko API (Demo)", "CoinMarketCap API (Basic)", "AutoCat FDV calculator"],
    rows: [
      ["What it gives you", "Price, market cap and supply per coin", "Rankings, latest price and listings", "The arithmetic: market cap, FDV and dilution from your numbers"],
      ["Free allowance", "10,000 call credits a month", "A free Basic key; the pricing page prices the paid tiers", "No counter — it is a page"],
      ["Rate limit", "100 calls a minute on Demo", "Rate-limited keyless endpoints; a key for the rest", "None"],
      ["Key or account", "API key; attribution required on Demo", "Key for the full API; a keyless public subset needs none", "Never asked"],
      ["Data freshness", "From 60 seconds on Demo", "—", "As fresh as the numbers you type"],
      ["History on the free tier", "One year of daily coin history", "—", "—"],
      ["When the supply changes", "Call again next month", "Call again next month", "Change one field and the answer follows"],
      ["Built for", "An app that needs the market in it", "An app that needs ranks and listings", "A reader with a price and a supply in front of them"],
      ["Where your numbers go", "Their API", "Their API", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where the APIs are still the better tool",
    strength: [
      "A market cap is only as good as its supply figure, and supply is where the APIs earn their keep: they reconcile circulating supply across thousands of tokens, flag self-reported numbers, and keep the historical daily series that makes a chart possible. Doing that by hand for one token is fine; doing it for forty is a data pipeline, and CoinGecko's Demo allowance of 10,000 calls a month is a real free tier for one.",
      "CoinMarketCap's reach is the other half. Its rankings, listings and the public site are what most people mean by “the market cap”, and the keyless public endpoints mean a prototype can be built without a signup at all. For anything that has to show the market rather than test a number, these are the right pages."
    ],
    limitsHead: "Where an API answers a different question",
    limits: [
      "An API tells you what the market cap is now; it does not answer “what would it be at this price”, which is the question a token holder actually asks. That is multiplication, and the inputs are often not in the API at all — a supply that will unlock, a proposed price, a position size. The FDV page here takes those and prints the gap between market cap and fully diluted value, which is the number that decides whether a “small” token is small.",
      "The other limit is where the key goes. An API key in a browser bundle is a published key: anyone who opens the network panel can spend your credits. CoinMarketCap's own keyless subset exists for that reason, and any page that asks for a key should be told that the allowance is the thing being lent out. A calculator with no key has nothing to leak."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The valuation maths, plus the two numbers that surround it.",
    tools: [
      ["FDV & Dilution Calculator", "Market cap, FDV, the dilution multiple, the price at full dilution and an unlock scenario.", "Open /dev/fdv-calculator.html"],
      ["Percentage Calculator", "What the dilution is in percent, or what a 12% unlock does to the float.", "Open /dev/percentage-calculator.html"],
      ["Slippage Calculator", "What a position that size does to the pool you would have to sell into.", "Open /dev/slippage-calculator.html"],
      ["Lamports & Rent", "The on-chain side of a balance: lamports, SOL and the rent an account must hold.", "Open /dev/lamports-rent.html"]
    ],
    stepsHead: "A market cap and an FDV in three steps",
    steps: [
      ["Type the price and the circulating supply", "Both come off the token's page or its own dashboard. The page multiplies them for the market cap, and shows the supply in circulation as a share of the total."],
      ["Add the total supply", "The gap between the two is the dilution: FDV is the total supply at this price, and the multiple between FDV and market cap is the number a “small cap” claim usually hides."],
      ["Read the implied price", "The page prints the price at full dilution if the market cap held still, and what an unlock over N months does to the float — which is the number to argue about, not the market cap."]
    ],
    stripTitle: "autocat · market cap · what leaves the tab",
    strip: [
      ["Price and supply sent anywhere", "0", "ok"],
      ["API key or account", "not asked", "ok"],
      ["Rate limit", "none — no requests", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Valuation advice", "none — arithmetic only", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Market cap, FDV and supply: questions",
    faq: [
      ["Is market cap the same as the money in a token?", "No. It is price times circulating supply, and the price is set by the last trade, which may have been for a few hundred dollars. A token with a $50 million market cap does not have $50 million in it; selling a large position moves the price down as it goes, which is what the slippage calculator on this site prices."],
      ["Why is FDV so much bigger than market cap?", "Because most of the supply is not circulating yet — locked for investors, vested for the team, held for a treasury or an emission schedule. FDV prices all of it at today's price. A token trading at a tenth of its supply will show an FDV ten times its market cap, which is a fair description of what the price would have to do for the two to meet."],
      ["Which supply figure should I use?", "The one the project reports as circulating, and it is worth reading how they define it, because “circulating” sometimes excludes tokens that are on the market through a market maker or a lending arrangement. The FDV page takes both numbers precisely so the difference between reported and total is visible rather than assumed."],
      ["Do I need an API key to get a market cap?", "Not for one token — the number is on the token's page, and the arithmetic is here. An API is the right tool when you need many tokens, a refresh, or history, and each one has a free tier with a stated allowance: CoinGecko's Demo plan is 10,000 call credits a month, and CoinMarketCap keeps a keyless public subset for a small set of endpoints."],
      ["Is a low market cap a sign of upside?", "It is a sign of a small float, which is not the same thing. A low cap with a high FDV means most of the supply is still to come; a low cap with a thin pool means the price is easy to move in both directions. The calculator prints the dilution multiple and the implied price so the two can be read together."],
      ["Are the numbers on this page live?", "No. Nothing is fetched: the SOL price, the token price and both supplies are typed by you, and the page says so. That is a limitation and a property — a calculation that cannot disagree with the market is also one that cannot be wrong about what you asked."]
    ],
    sources: [
      ["CoinGecko — API pricing: Demo plan free with 10,000 call credits a month, 100 calls a minute, attribution required", "https://www.coingecko.com/en/api/pricing"],
      ["CoinMarketCap — API pricing: the free Basic plan and the keyless public API subset", "https://coinmarketcap.com/api/pricing/"],
      ["DexScreener — pairs API returning marketCap and fdv per pair, no key", "https://docs.dexscreener.com/api/reference"],
      ["AutoCat — FDV, Market Cap & Dilution Calculator (the tool this page links)", "https://autocatsol.com/dev/fdv-calculator.html"]
    ],
    finePrint: "Free-tier figures were read on 12 December 2026 from each vendor's pricing page; allowances and rate limits change, sometimes without notice, so check the page before building against them. CoinMarketCap's monthly credit figure for the Basic plan was not printed clearly on the page read, so no number is claimed here. Nothing on this page is investment advice."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "percent-off-calculator",
    key: "Calculator.net & Omni Calculator",
    title: "Percent Off Calculator — Final Price and What You Save",
    desc: "A price and a percentage in, the final price and the amount saved out — plus the price before the sale — beside Calculator.net's percent-off page and Omni's, with the formula under every answer.",
    keywords: "percent off calculator, 20 percent off calculator, sale price calculator, how much is 30 percent off, final price after discount, original price from sale price",
    eyebrow: "Alternatives · Percent off",
    h1: "Thirty percent off: what you pay, what you save, and what the tag was",
    lede: "A sale tag gives you two of the three numbers — the original price and the percentage, or the price now and the percentage — and the third is the one you check at the till. Calculator.net's percent-off page takes the original price and a percent, and it is the only one of the three that handles a second, stackable discount properly: 20% off then 15% more is 32% off, not 35%. Omni's takes a percent that can be negative, for a price that went up. AutoCat's percentage calculator works the triangle both ways — price and percent to the final price, or final price and percent back to the price it started at — and puts the formula under each answer.",
    badges: ["Final price", "Saving", "Reverse too"],
    verdictHead: "The arithmetic is one line. Which two numbers you have decides which page you need.",
    verdict: [
      "<b>Calculator.net</b> is the most complete for a shopping trip: original price, one percent, the final price and the saving, and a second “stackable” discount applied to the reduced price — the case a single 35% would get wrong by three dollars on a $279 jacket.",
      "<b>Omni Calculator</b> is the quicker read: original price and percent, final price and savings beside it, and a negative percent if you want to know what a price increase costs. Its prose explains why percent off and discount are the same word.",
      "<b>AutoCat</b> is the one to open when the number you have is the sale price: “it is $39.99 now, that was 20% off — what was it before?”. The Discount card reverses, adds tax or VAT if the tag excluded it, and prints the formula so a wrong answer is visible as a wrong line, not a wrong total."
    ],
    cols: ["Calculator.net percent off", "Omni percent off", "AutoCat percentage calculator"],
    rows: [
      ["What you put in", "Original price and a percent, plus an optional second discount", "Original price and a percent; negative for a rise", "A price and a percent, or the final price and the percent"],
      ["Final price", "Yes", "Yes", "Yes, on the Discount card"],
      ["Amount saved", "Yes — “Saved”", "Yes, beside the final price", "Yes — and the formula under it"],
      ["Stacked discounts", "Yes — 20% then 15% is 32% off, not 35%", "—", "No — one discount at a time"],
      ["Price before the sale", "No — it needs the original price", "No — it needs the original price", "Yes — Final to original"],
      ["Tax or VAT", "No", "No", "Yes — net to gross and gross to net"],
      ["Currency", "—", "—", "7 currencies, including ₩ and ¥"],
      ["The working shown", "A $279 jacket through both discounts, in the prose", "A $5,000 TV at 75% off, in steps", "The formula under each answer"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Stacked discounts are the case that breaks mental arithmetic, and Calculator.net handles them the way a shop actually applies them: the second percentage comes off the already-reduced price, so 20% then 15% on $279 is $189.72 — a 32% saving, not the 35% most people compute. The page walks through that example in full, which is why it is the one to send to someone who does not believe the total.",
      "Omni is faster for the single question and its negative-percent trick is genuinely useful: type -10 and the same page prices a rise instead of a cut. Both pages are ad-supported and account-free, and for a price tag that is the right weight of tool."
    ],
    limitsHead: "Where a discount page still leaves you doing arithmetic",
    limits: [
      "Most sale prices are not clean percentages. “Was $49.99, now $39.99” is 20.004%, and the tag says 20% because the shop rounded. A page that starts from the original price will give you $39.99 and agree; a page that starts from the sale price and a rounded percent will not. If the number has to reconcile to the cent, work from the two prices, not from the tag — which is what the percentage-change card on AutoCat does.",
      "Tax is the other gap. A discount is usually applied before tax, a coupon sometimes after, and a “20% off” that excludes VAT is not 20% off what you pay. Neither competitor page has a tax field; AutoCat's Tax card adds or removes a rate, and setting the discount and the tax on the same page is how the two orders become visible."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The discount card, and the two calculations that usually follow it.",
    tools: [
      ["Percentage Calculator", "Percent of, change between two numbers, discount both ways, and tax added or removed — with the formula.", "Open /dev/percentage-calculator.html"],
      ["Tip & Bill Split", "Because a restaurant discount and a tip on the discounted total is the same problem twice.", "Open /dev/tip-split-calculator.html"],
      ["Unit Converter", "When the discount is on something measured — a price per kilogram, a price per metre.", "Open /dev/unit-converter.html"],
      ["Loan Calculator", "The other percent that arrives with a number attached: an interest rate on a payment plan.", "Open /dev/loan-calculator.html"]
    ],
    stepsHead: "A sale price in three steps",
    steps: [
      ["Type the price and the percent", "On the Discount card, “Price to final” takes the shelf price and the percentage; the final price and the saving both update as you type."],
      ["Reverse it when the tag hides the original", "Switch to “Final to original” and enter the price you are being charged: the card works back to the price before the discount, which is the only way to check a tag that no longer shows it."],
      ["Add the tax if the tag excluded it", "The Tax card adds a rate to a net amount or takes it back out of a gross one, so the number you actually pay is on the page rather than two sums later."]
    ],
    stripTitle: "autocat · percent off · what leaves the tab",
    strip: [
      ["Price and percent sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Formula shown", "under every answer", ""],
      ["Stacked discounts", "not offered — one at a time", "off"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Percent off: the questions that come with a price tag",
    faq: [
      ["Is 20% off then 15% off the same as 35% off?", "No. The second discount comes off the reduced price, so the saving is 1 − (0.80 × 0.85) = 32%. On $279 the difference is $8.37 — the kind of gap that shows up when a shop advertises “up to 35%” and the till says otherwise. Stack discounts by multiplying the remaining fractions, never by adding the percentages."],
      ["How do I find the original price from a sale price?", "Divide the sale price by (1 − the discount as a decimal). $39.99 at 20% off was 39.99 ÷ 0.8 = $49.99. Adding 20% back to $39.99 gives $47.99, which is the mistake this calculation exists to prevent."],
      ["Is a 20% discount including or excluding VAT?", "It depends on the shop, and the difference is not small: 20% off a VAT-inclusive price saves less than 20% off the net price, because VAT is a fraction of the net. The Tax card adds a rate to a net amount or removes it from a gross one, so both readings can be put on screen before you decide the offer is good."],
      ["Why does the percentage come out as 20.004%?", "Because the shop rounded. A discount from $49.99 to $39.99 is 20.004%, and the marketing department wrote 20%. Working from the two prices gives the exact figure; working from a rounded percent and the original price gives a final price that is a cent or two off the till."],
      ["What about buy-one-get-one offers?", "A “buy one, get one free” is 50% off if you were going to buy two anyway, and 0% off if you only wanted one. The percentage is a function of the basket, not the sticker — the discount card computes what a percent does to a price, so put in the effective price and the percent that gets you there."],
      ["Can I use this for a tip on a discounted bill?", "Yes, and it is worth doing in the right order: tip is normally calculated on the discounted subtotal, then tax added — or on the total, depending on the house. The tip and bill split page takes the bill, the tax rate and the tip rate and shows each line, so the order is visible."]
    ],
    sources: [
      ["Calculator.net — Percent Off Calculator, including the stackable second discount and its worked example", "https://www.calculator.net/percent-off-calculator.html"],
      ["Omni Calculator — Percent Off Calculator: savings and final price, with a negative percent for an increase", "https://www.omnicalculator.com/finance/percent-off"],
      ["AutoCat — Percentage Calculator (the tool this page links)", "https://autocatsol.com/dev/percentage-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on calculations or currency, so no cap is claimed here, and neither offers a tax field or a reverse calculation — those cells say so rather than “no”. AutoCat's column describes the percentage calculator on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "doubling-time-calculator",
    key: "Omni Calculator & Moneychimp",
    title: "Doubling Time Calculator — and What the Rule of 72 Misses",
    desc: "How long an amount takes to double at a given rate, exactly, with the Rule of 72 beside it — beside Omni's Rule of 72 page and Moneychimp's, which both print the shortcut next to the real answer.",
    keywords: "doubling time calculator, rule of 72 calculator, how long to double money, when will my money double, 72 rule investment, doubling years from interest rate",
    eyebrow: "Alternatives · Doubling time",
    h1: "How long until it doubles — the rule, and the number behind the rule",
    lede: "“At 7% it doubles every ten years” is the most useful sentence in personal finance and it is an approximation. Divide 72 by the rate and you get 10.29 years; the exact answer is ln(2) / ln(1.07) = 10.24. Omni's Rule of 72 calculator prints both and says which is which, and so does Moneychimp's, whose page has been the reference for the shortcut since before calculators were on every phone. AutoCat's compound interest calculator does the exact arithmetic with the compounding you actually have — monthly, quarterly or yearly — and then shows the balance year by year, which is where the doubling stops being a slogan.",
    badges: ["Exact doubling", "Rule of 72 beside it", "Year by year"],
    verdictHead: "For the mental shortcut, these two pages are the reference. For the answer with deposits in it, neither is enough.",
    verdict: [
      "<b>Omni</b> is the clearer of the two on what the rule is: 72 divided by the rate per period, unit-agnostic, with the exact number beside it — at 5% the rule says 14.4 and the real answer is 14.2067. It also works in reverse, and it says plainly that the growth rate is assumed constant, which is the assumption every doubling question hides.",
      "<b>Moneychimp</b> is the classic: an input for the rate, an Exact Answer line beside the Rule of 72 estimate, a reverse mode (“double in six years needs 12%”), and modes for tripling or growing by 4× — the extension most people want once they have the first double.",
      "<b>AutoCat</b> is the one with the balance attached: the same ln(2) arithmetic on your compounding, a monthly deposit if you have one, and a table of every year so the doubling is visible as a row rather than a number. It also quotes the rule in its own note, so the shortcut and the exact figure sit on one page."
    ],
    cols: ["Omni Rule of 72", "Moneychimp Rule of 72", "AutoCat compound interest"],
    rows: [
      ["What it answers", "Doubling time from a growth rate", "The estimate beside the exact answer", "Exact doubling time on your compounding, plus the balance each year"],
      ["Exact answer", "Yes, beside the rule's ballpark", "Yes — an “Exact Answer” line", "Yes — ln(2) / ln(1 + r), one decimal"],
      ["The shortcut", "72 divided by the rate", "72 divided by the rate", "Quoted in the page's note: 72 / 7 = 10.3 years, against 9.9 for monthly compounding"],
      ["Reverse: the rate needed", "Yes", "Yes — “double in 6 years”", "No — the rate is an input, not an output"],
      ["Multiples beyond 2×", "—", "Triple, and a factor of 4", "—"],
      ["Compounding", "Per period, unit-agnostic", "Annually compounded, stated on the page", "Monthly, quarterly or yearly — your choice"],
      ["Deposits during the term", "No", "No", "Yes — a monthly deposit is part of the run"],
      ["Year-by-year table", "No", "No", "Yes, with a CSV download"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Omni and Moneychimp are still the better tool",
    strength: [
      "Speed and honesty are the whole product here, and both pages have them. One field, an estimate and an exact answer, and a sentence saying the rule is a rule of thumb that drifts at the edges — too high a rate understates the wait, too low a rate overstates it. Moneychimp's extra multiples are the natural next question, and Omni's reverse mode answers “what rate do I need to double in six years” without a second page.",
      "Moneychimp's page also carries the reason the rule works at all, in a linked explanation, which is more than most calculators offer. For a student or for anyone who wants to trust the shortcut rather than memorise it, that is the version to read."
    ],
    limitsHead: "Where a doubling time stops being the answer",
    limits: [
      "Real balances do not grow at a constant rate, and most of them are not a single lump sum. A pension has monthly contributions, a portfolio has fees, an account has tax on the interest — each of those moves the doubling time, and a two-field calculator cannot see any of them. AutoCat's page takes the deposit and the compounding because those are the two that change the answer most; it still assumes the rate holds, and says so.",
      "The other trap is what doubling means. Doubling nominal money at 7% over ten years while inflation runs at 3% is not doubling what you can buy — the real doubling is closer to 18 years. The rule of 72 works on any growth rate, including inflation, which is why the same page can be used to work out how long until money halves in purchasing power."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The compound run, with the doubling time and the balances together.",
    tools: [
      ["Compound Interest Calculator", "Lump sum and monthly deposit, monthly to yearly compounding, a year-by-year table, a chart and a CSV.", "Open /dev/compound-interest-calculator.html"],
      ["Percentage Calculator", "What a 7% annual return is in total over a period, and what a fee takes off it.", "Open /dev/percentage-calculator.html"],
      ["Loan Calculator", "The same compounding working against you: a payment schedule and its total interest.", "Open /dev/loan-calculator.html"],
      ["FDV & Dilution", "Doubling of a different kind — what the supply does to a token's price at full dilution.", "Open /dev/fdv-calculator.html"]
    ],
    stepsHead: "A doubling time in three steps",
    steps: [
      ["Type the rate and the compounding", "An annual rate and how often it is credited. The difference is small at 7% and visible in the answer: monthly compounding doubles slightly sooner than yearly because interest starts earning earlier."],
      ["Read the exact figure, then the rule", "The exact doubling time is ln(2) / ln(1 + r) on the compounding you chose, and the page's note quotes the 72 shortcut beside it so the size of the shortcut's error is in front of you rather than assumed."],
      ["Look at the year it happens", "The table shows the balance at the end of every year; the doubling is the row where the balance passes twice the start. With a monthly deposit in the run, the year arrives earlier — which is the part the two-field calculators cannot show."]
    ],
    stripTitle: "autocat · doubling time · what leaves the tab",
    strip: [
      ["Amount and rate sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Deposits in the run", "yes — monthly", "ok"],
      ["Year-by-year table", "yes, with CSV", ""],
      ["Investment advice", "none — arithmetic only", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Doubling time and the Rule of 72: questions",
    faq: [
      ["How accurate is the Rule of 72?", "Within a few percent between about 4% and 15%, and it drifts at the edges. At 8% it is almost exact (9.00 against 9.01 years); at 2% it overstates the wait (36 against 35.0), and at 20% it understates it (3.6 against 3.80). For a mental check that is plenty; for a number in a plan, use the exact formula."],
      ["Why 72 and not 69.3?", "Because ln(2) is 0.693, so continuous compounding gives 69.3; discrete annual compounding pushes the practical numerator up, and 72 is divisible by 2, 3, 4, 6, 8, 9 and 12, which is what makes the trick work in your head. The rule of 70 is the better one for low rates and inflation."],
      ["Does the starting amount matter?", "No. It cancels out of the equation — $1,000 and $1,000,000 double in the same number of years at the same rate. That is why the doubling time is a property of the rate, and why the balance only decides how big the result is."],
      ["What if I add money every month?", "Then the doubling time is shorter than the rate alone implies, because the deposits grow too. There is no single closed-form \"doubling time\" for a stream of contributions, which is why the compound calculator shows the year the balance crosses twice the starting amount instead of quoting a formula."],
      ["How long does inflation take to halve my money?", "Run the same arithmetic with the inflation rate: 72 divided by 3 is 24 years, and the exact figure is ln(2) / ln(1.03) = 23.45. The rule works in both directions — that is its charm — but the answer is a halving of purchasing power, not a doubling of money."],
      ["Is a higher rate always a better deal?", "Only if it is real and it lasts. A 20% return that doubles in 3.8 years is a different proposition from a 7% one that doubles in 10.2, and the difference is risk, not arithmetic. The page computes what a rate does; whether the rate is available is a different question."]
    ],
    sources: [
      ["Omni Calculator — Rule of 72: the estimate, the exact number beside it, and the reverse mode", "https://www.omnicalculator.com/finance/rule-of-72"],
      ["Moneychimp — Rule of 72 with a calculator: an Exact Answer line and triple or 4x modes", "http://www.moneychimp.com/features/rule72.htm"],
      ["AutoCat — Compound Interest Calculator (the tool this page links)", "https://autocatsol.com/dev/compound-interest-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. The figures quoted are the ones the pages print: Omni's 14.4 against an exact 14.2067 at 5%, Moneychimp's 72 / 8 = 9 years, and this site's own note — 10.3 years by the rule at 7% against 9.9 for monthly compounding. AutoCat's column describes the compound interest calculator on this site, which is free and needs no account."
  }
];

module.exports = { NINTH_A };
