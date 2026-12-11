/* =====================================================================
   Editorial data for the /alternatives/ cluster, batch five — ten more
   pages (15 → 25) for the jobs where the tool people already open asks
   for an account, an API key or a paid seat before it answers.

   The first fifteen pages were about files that leave the tab. These ten
   keep the same shape and the same rule — every competitor figure is the
   vendor's own published number, read on LAST_CHECKED and named in the
   sources block — but the axis widens where the job demands it: a
   password generator's real question is what the page does after you
   copy the password, a fee calculator's is whether you needed a server at
   all. Where a number could not be read on a vendor page, the row says
   what the page actually offers and no cap is invented.
   ===================================================================== */
"use strict";

const FIFTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "password-generator-no-signup",
    key: "LastPass & Bitwarden",
    title: "Password Generator With No Account — 4 to 128 Characters",
    desc: "Generate a password or passphrase in the tab with 4 to 128 characters, the entropy in bits and a crack-time table, and read what NIST 800-63B asks for against the vault pages.",
    keywords: "password generator no sign up, random password generator, passphrase generator, strong password generator free, lastpass password generator alternative, bitwarden password generator, nist password length, password generator offline",
    eyebrow: "Alternatives · Passwords",
    h1: "A password generator that does not want an e-mail first",
    lede: "All four of these pages will hand you a password in one press, and none of them charges for it. What differs is what the page wants next: LastPass and NordPass run a free generator that ends in a vault subscription, Bitwarden runs one that ends in a free open-source vault, and AutoCat's is a page with a length slider, the entropy in bits and a crack-time table — with no account to make and nothing to keep afterwards.",
    badges: ["Generated in the tab", "Entropy in bits", "No account"],
    verdictHead: "The generator is free everywhere. Read what the page does after you copy the password.",
    verdict: [
      "<b>LastPass</b> and <b>NordPass</b> put a working generator on a marketing page: choose a length, tick upper, lower, digits and symbols, copy. The next screen is a Premium or Families plan, because the product behind the button is a vault that syncs across devices — NordPass's own page says a strong password should be <em>at least 14 characters</em> and sells an XChaCha20-encrypted vault to keep it in.",
      "<b>Bitwarden</b> is the honest middle: a free generator with 14 characters by default, a passphrase mode built from a word list, a strength bar and an estimated crack time, and an open-source vault whose free tier actually holds your passwords. If you want a manager, this is the free one.",
      "<b>AutoCat</b> is the generator without the next screen: 4 to 128 characters or 3 to 10 words, every character set switchable, the entropy in bits beside the pool size, a table of four attacker speeds, and a batch of ten when you are setting up a new machine. Nothing is stored because there is nowhere to store it."
    ],
    cols: ["NordPass (free generator)", "Bitwarden (free generator)", "AutoCat generator"],
    rows: [
      ["Account needed to use the generator", "No", "No", "Never asked"],
      ["Length the page starts you on", "A length control on the page", "14 characters", "20 characters, slider 4\u2013128"],
      ["Character sets the page offers", "Uppercase and lowercase toggles", "Upper, lower, digits, symbols, ambiguous characters", "Lower, upper, digits, symbols, avoid-lookalikes, each switchable"],
      ["Passphrase mode", "\u2014", "Yes \u2014 random words joined by a separator", "Yes \u2014 3 to 10 words, space, dash or none"],
      ["Recommended minimum on the page", "14 characters, in its own words", "\u2014", "15 for a password used alone (NIST), printed beside the result"],
      ["Strength or crack-time shown", "\u2014", "A strength bar and an estimated crack time", "Entropy in bits, the pool size, and 4 attacker speeds"],
      ["Batch of candidates", "\u2014", "\u2014", "10 at once, copied in one press"],
      ["What the page offers next", "A paid vault, XChaCha20-encrypted, with a team password policy", "A free vault, with a paid family plan", "Nothing to sign up for"],
      ["Password health or breach check", "Yes \u2014 Password Health flags weak, reused and breached entries", "A separate password strength tester page", "\u2014"],
      ["Where the result goes after you copy it", "Into the vault it is selling", "Into the vault you may already have", "Nowhere on this page \u2014 there is no next screen"]
    ],
    strengthHead: "Where the vault pages are still the better tool",
    strength: [
      "A generator is the easy half. The hard half is keeping forty of them, auto-filling the right one on the right site, and syncing a phone with a laptop — and that is what LastPass, NordPass and Bitwarden actually sell. Bitwarden's free tier does the job with no payment at all, which is why it is the one to compare against rather than the two marketing pages.",
      "Their pages also carry advice a calculator cannot: NordPass's team feature enforces a password policy (their page names NIST guidance as the baseline), LastPass adds breach monitoring and a security dashboard that flags reused passwords, and Bitwarden's passphrase mode explains why four random words beat a clever substitution. Use one of them if you are not already using a manager."
    ],
    limitsHead: "What NIST asks for, and what the pages still show",
    limits: [
      "NIST SP 800-63B (the current 800-63-4 revision) is blunt: a password used on its own SHALL be at least <b>15 characters</b>; one used only alongside a second factor MAY be as short as <b>8</b>; verifiers SHOULD accept up to at least <b>64</b>; and verifiers SHALL NOT impose composition rules such as mixing character types, nor force periodic changes. A generator page that defaults to 14 characters and nudges you to add a symbol is following the older habit, not the current guidance.",
      "That is why this page prints the bits rather than a colour bar. Eight bits per character only holds while the characters are drawn uniformly from a pool you know, so length and pool are the two numbers that decide the answer — a 20-character password from 94 printable characters is about 131 bits, and the same 20 characters with the digits unticked is about 118. The table under the result turns those bits into time at four speeds rather than one flattering one.",
      "None of the four pages can tell you where the password goes after you copy it. That is the part you decide: a vault, a piece of paper, or the same three passwords you have used since 2019."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The generator, and the two pages that decide how long the password should be.",
    tools: [
      ["Random Password Generator", "Length 4 to 128 or 3 to 10 words, character sets switchable, entropy in bits, four attacker speeds and a batch of ten.", "Open /dev/password-generator.html"],
      ["Base64 & URL Encoder", "If the password has to travel through a URL or a config value, encode it without breaking the UTF-8.", "Open /dev/base64-url.html"],
      ["UUID & Hash Tool", "For an API key or a token rather than a password: v4 and v7 from the browser's CSPRNG, plus SHA digests.", "Open /dev/uuid-hash.html"],
      ["JWT Decoder", "The other half of an account: read what a token claims and when it expires, without sending it anywhere.", "Open /dev/jwt-decoder.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Set the length first", "Twenty characters with all four character sets is about 131 bits. If the site you are signing up to refuses long passwords, that site is telling you something."],
      ["Read the bits, not the colour", "The result prints the entropy, the pool size and the sets that were counted, so the number is checkable rather than decorative."],
      ["Copy and put it somewhere", "One press copies the password. The batch button makes ten when you are setting up a machine; where they are kept is the next decision, and it is yours."]
    ],
    stripTitle: "autocat · password generator · what leaves the tab",
    strip: [
      ["Password sent to a server", "none", "ok"],
      ["Stored anywhere by the page", "nothing", "ok"],
      ["Source of randomness", "crypto.getRandomValues", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Fixed length limit", "4–128 characters", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Password generators: questions people actually ask",
    faq: [
      ["How long should a password be in 2026?", "NIST SP 800-63B says a password used as the only factor SHALL be at least 15 characters, one used with a second factor MAY be 8, and a verifier SHOULD accept at least 64. Length is the number that matters; composition rules are explicitly not required. Twenty random characters is a comfortable default, and a five-word passphrase is easier to type for the same strength."],
      ["Are symbols and the old rules worth anything?", "Only as a way to grow the pool. Forcing one digit and one symbol narrows the pool an attacker can assume in some cases and adds almost nothing to a long password — NIST dropped the requirement. The honest lever is length: 20 characters from 94 beat 12 characters from 94 with every rule satisfied."],
      ["Can I trust a password generator on a web page?", "For this page, yes: the password is drawn with crypto.getRandomValues, and the network tab shows no request carrying the result. Whether another page does the same is something you can check the same way — open the network tab, press the button, and watch whether anything leaves. What no page can promise is that the file you loaded is the file it served yesterday, which is why a password you intend to keep belongs in a manager that verifies its own builds."],
      ["How is this different from the password my browser suggests?", "The browser's suggestion is a fine password with no explanation: no length control, no entropy figure, no passphrase. This page exists for the cases where you need a specific length for a legacy system, or a phrase you can type on a TV remote."],
      ["Does the page store the passwords it generates?", "No. The result lives in the DOM until you reload, the page keeps no list, and nothing is written to local storage. The batch of ten is generated and shown, then gone when the tab closes."],
      ["Should I use LastPass, NordPass or Bitwarden instead?", "If you need a vault, yes — and among the three, Bitwarden's free tier is the one that stores passwords without a subscription. The two marketing pages are good generators attached to a paid product; that is not a fault, it is just what they are for."]
    ],
    sources: [
      ["NIST SP 800-63B — password requirements (15 characters alone, 8 with MFA, 64 recommended, no composition rules)", "https://pages.nist.gov/800-63-4/sp800-63b/authenticators/"],
      ["Bitwarden — free password generator (14 characters by default, passphrase mode, strength and crack time)", "https://bitwarden.com/password-generator/"],
      ["NordPass — password generator (recommends at least 14 characters; XChaCha20 vault)", "https://nordpass.com/password-generator/"],
      ["LastPass — password generator (free generator; vault across devices on Premium and Families)", "https://www.lastpass.com/features/password-generator"],
      ["AutoCat — Random Password Generator (the tool this page links)", "https://autocatsol.com/dev/password-generator.html"]
    ],
    finePrint: "Vendor facts were read on 12 December 2026: NIST's minimum lengths and the two generator pages' own wording, not a full audit of either product. Bitwarden's 14-character default is what its generator page ships; length ranges that a page only implements in JavaScript are stated as they appear."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "time-zone-meeting-planner",
    key: "WorldTimeBuddy & timeanddate",
    title: "Time Zone Converter and Meeting Planner — No Account Needed",
    desc: "Convert a time across 38 cities with daylight saving handled, find the hour that works for up to four zones, and see how WorldTimeBuddy and timeanddate's planner compare.",
    keywords: "time zone converter, meeting planner across time zones, world clock converter, worldtimebuddy alternative, timeanddate meeting planner, best time for international call, dst converter, utc to kst",
    eyebrow: "Alternatives · Time zones",
    h1: "The hour that works in four time zones, without a sign-in",
    lede: "WorldTimeBuddy made the format everyone copies: a row of cities, a row of hours, and a tile you click when the hour is right. Its converter and clock need no account — signing in is only for saving your layout, and the page says so. timeanddate's meeting planner does the same job with a form and a table and a warning to pick London rather than UTC/GMT when the participants are British. AutoCat's converter keeps 38 cities, draws four zones side by side with daylight saving handled by the browser, and has one button that jumps to the hour with the fewest people awake at 3 a.m.",
    badges: ["38 cities", "DST handled", "No account"],
    verdictHead: "Use WorldTimeBuddy if you keep a layout. Use the tab if the meeting is in twenty minutes.",
    verdict: [
      "<b>WorldTimeBuddy</b> is still the best reading experience for a recurring call: add locations, set home, order them, hover an hour to see the conversion, click a tile to schedule and share. Its own page says signing in is only to <em>save settings — it's FREE</em>, so the converter works without one.",
      "<b>timeanddate's meeting planner</b> is the one to open when you want the table rather than the grid: pick up to four locations, read the hours that fall inside the working day, and take their note seriously that a UK participant should be entered as London (their server adjusts for DST automatically).",
      "<b>AutoCat</b> converts one instant into 38 cities at once, keeps up to four in the planner row, and adds a <em>jump to the best hour</em> button that scores each hour by how many of the four are awake — the arithmetic people do in their heads, done once and printed."
    ],
    cols: ["WorldTimeBuddy (free)", "timeanddate planner (free)", "AutoCat converter"],
    rows: [
      ["What it is", "A world clock, converter and meeting scheduler", "A meeting planner on top of a world clock", "A converter with a four-zone planner"],
      ["Account needed", "No — signing in only saves settings", "No", "Never asked"],
      ["Cities you can compare", "The locations you add, in your own order", "The planner's location fields — three on the page", "38 cities, from Kiritimati (+14) to Niue (−11)"],
      ["Hour grid you can read at a glance", "Yes — the format it invented", "A table of times per location", "Up to 4 zones, side by side"],
      ["Daylight saving", "Handled", "Handled, with a warning to enter London rather than UTC for UK meetings", "Handled from the browser's time zone data"],
      ["Half-hour and 45-minute zones", "—", "—", "Kathmandu +5:45 and Adelaide +9:30 are in the list"],
      ["Picking the hour", "Click an hour tile", "Read the table and type the times", "A button that names the least-bad hour"],
      ["Getting the result out", "A share link", "—", "Copy the table as text"],
      ["Saved layout", "Behind a free account", "My World Clock and My Events behind an account", "Nothing saved, by design"],
      ["Works offline after the page loads", "—", "—", "Yes"]
    ],
    strengthHead: "Where these two are still the better tool",
    strength: [
      "WorldTimeBuddy's grid is genuinely better than a table for a recurring call: nine people across five cities see the same picture, and the tile you click becomes the invite time. If your week is made of those calls, the saved layout behind a free account is worth having, and no converter in a tab will replace the muscle memory.",
      "timeanddate carries the domain's reference material — time zone abbreviations, DST change dates for every country, an event time announcer, and a planner that has been the answer to this question since before web fonts. If you need to know when a country changes its clocks this year, that is the page."
    ],
    limitsHead: "Where the grid stops helping",
    limits: [
      "A grid shows you every hour and leaves the judgement to you. At 3 a.m. in Seoul and 10 a.m. in Berlin the cell is simply there, in the same grey, and the person scheduling is the one who has to notice. The one thing neither page does is decide: this page scores each hour by how many of the four cities are inside a working day, and says which hour wins.",
      "The other limit is size. WorldTimeBuddy and the planner both want you to declare the locations before you start, which is right for a standing meeting and slow for a one-off — \"is 9 a.m. here a reasonable time for someone in São Paulo\" is one instant against 38 cities, and that is the view this page opens on.",
      "Neither page asks for an account to convert, and both are ad-supported. If an advert is what makes a page feel untrustworthy, that is a fair instinct, and the answer here is the same as everywhere in this cluster: the tool runs in the tab, the ad frame does not get the time you typed."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, its planner, and the two pages that finish the scheduling job.",
    tools: [
      ["Time Zone Converter", "One instant against 38 cities, DST from the browser, half-hour and 45-minute offsets, and a four-zone planner with a best-hour button.", "Open /dev/timezone-converter.html"],
      ["Unix Timestamp Converter", "When the call time lives in a log or an API as epoch seconds, read it as a local time in the zone you need.", "Open /dev/timestamp-converter.html"],
      ["Date Calculator", "How many days until the meeting, and what date the follow-up lands on once you add three weeks.", "Open /dev/date-calculator.html"],
      ["Cron Expression Parser", "For the ones who schedule the reminder rather than the meeting: a cron line as a sentence, plus the next ten runs.", "Open /dev/cron-parser.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the instant and the city", "Type the date and time in the city whose clock you actually know, or press <em>set to now</em> and work forward from there."],
      ["Add the other side of the call", "The planner row takes up to four cities. Every row shows the local time, the date, the weekday and the offset, so a call that crosses midnight is visible rather than inferred."],
      ["Jump to the best hour", "The button scores the hours by how many cities are awake and lands on the one that costs the fewest people a 3 a.m. Then copy the table into the invite."]
    ],
    stripTitle: "autocat · time zones · what leaves the tab",
    strip: [
      ["Cities and times sent to a server", "0", "ok"],
      ["Saved layout or account", "none", "ok"],
      ["Time zone data", "the browser's own tz database", "ok"],
      ["DST handled without a network call", "yes", "ok"],
      ["Cities in the converter", "38", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Time zones and meeting times: questions people actually ask",
    faq: [
      ["Does this handle daylight saving time?", "Yes, and it does not keep its own table of dates. The conversion asks the browser's time zone database for the offset at that exact instant, so a call in March converts to one offset and the same call in July to another, without a download."],
      ["Why do some cities show a different date?", "Because the instant is the same everywhere and the calendar is not. Noon in Los Angeles is 8 p.m. in London and 5 a.m. the next morning in Seoul; the date column exists so a meeting on the 14th does not silently become the 15th for half the room."],
      ["What is the best hour for an international meeting?", "There is no universal one, but there is a least-bad one: score each hour by how many participants are between 8 a.m. and 7 p.m., break ties towards the largest group, and say the compromise out loud when you send the invite. The button here does the scoring over the cities you picked."],
      ["Why do some time zones have a 30 or 45 minute offset?", "Because not every country moved to whole hours. India is UTC+5:30, Nepal +5:45, parts of Australia +9:30, and Chatham Islands +12:45. A converter that assumes whole hours quietly rounds the meeting by half an hour, which is why these are in the list."],
      ["Is my city list or my meeting time stored anywhere?", "No. The page holds the list in the tab only, there is no account and no local storage entry for it, and nothing about the times you type is sent with the ad request or the analytics ping."],
      ["Is UTC the same as GMT?", "For ordinary scheduling, yes, with one caveat: the United Kingdom is on BST in summer, an hour ahead of GMT and UTC. If a participant is in London, enter London rather than UTC — timeanddate's own planner makes this point, and it is the mistake that moves a call by an hour."]
    ],
    sources: [
      ["WorldTimeBuddy — world clock and time zone converter (add locations, click hour tiles to schedule; sign-in only to save settings)", "https://www.worldtimebuddy.com/"],
      ["timeanddate.com — World Clock Meeting Planner (four locations, DST handled, London-not-UTC note)", "https://www.timeanddate.com/worldclock/meeting.html"],
      ["AutoCat — Time Zone Converter and meeting planner (the tool this page links)", "https://autocatsol.com/dev/timezone-converter.html"]
    ],
    finePrint: "Each page's features were read on 12 December 2026. City counts and offsets are what this site's converter ships; the other two products choose their own city lists, so check the page you use for the city you need."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "unit-converter-online",
    key: "unitconverters.net & Metric Conversions",
    title: "Unit Converter Online — Exact Factors, No Account, Offline",
    desc: "Convert length, weight, temperature, area, volume, speed, time, data size and energy in both directions as you type, with exact SI factors and the GB-versus-GiB answer.",
    keywords: "unit converter online, unitconverters alternative, metric conversion, kg to lbs, cm to inches, gb to gib, data size converter, temperature converter celsius fahrenheit",
    eyebrow: "Alternatives · Units",
    h1: "One box, both directions, the factor printed",
    lede: "unitconverters.net and Metric Conversions both do the job and both do it with a page per pair — cm to inches, kg to lbs, Celsius to Fahrenheit, seventeen of them on the home page alone. That is the right shape for a search, and the wrong shape for a spreadsheet column you are checking: you end up opening three tabs to convert one number three ways. AutoCat's converter keeps nine categories in one box, converts as you type in either field, and prints the factor it used so the answer can be checked rather than trusted.",
    badges: ["Both directions", "Exact factors", "Works offline"],
    verdictHead: "Keep the pair pages for search results. Use one box when you are mid-calculation.",
    verdict: [
      "<b>unitconverters.net</b> is the widest catalogue of the three: length, weight, temperature, volume, area, speed, power and magnetism, each with a converter and a page per popular pair, plus the background on why SI exists at all. If the unit you need is rare, it is probably there.",
      "<b>Metric Conversions</b> adds categories nobody else bothers with — number bases, encoding, bandwidth, data storage — and ships an iPhone and Android app, which is the right answer if you convert on a phone all day.",
      "<b>AutoCat</b> is deliberately smaller: nine categories, exact factors, both fields live as you type, and a table of the whole category underneath so the answer arrives in the unit you think in. It also refuses the two conversions that go wrong silently, temperature and data size, without explaining them."
    ],
    cols: ["unitconverters.net", "Metric Conversions", "AutoCat converter"],
    rows: [
      ["Categories covered", "Length, weight, temperature, volume, area, speed, power, magnetism and more", "15, including number bases, encoding, bandwidth, data storage, health", "9: length, weight, temperature, area, volume, speed, time, data size, energy"],
      ["Shape of the tool", "A page per pair plus a full converter per category", "Charts plus a calculator per category", "One page, nine categories, both fields live"],
      ["Converts as you type", "—", "—", "Yes, in either field"],
      ["The factor is printed", "—", "—", "Yes, with the relation and the exact value"],
      ["GB versus GiB", "Separate data converters", "A data storage category", "Both, side by side: 1 TB = 931 GiB"],
      ["Temperature handled as an affine scale", "On its own page", "On its own chart", "Yes — 0 °C is 32 °F, not 0"],
      ["Account", "No", "No", "Never asked"],
      ["Mobile app", "—", "iPhone and Android app", "No app; the page is the tool"],
      ["Works offline after the page loads", "—", "—", "Yes"],
      ["Time per conversion", "A page load", "A page load", "A keystroke"]
    ],
    strengthHead: "Where the other two are still the better tool",
    strength: [
      "Breadth is not a small thing. If the job is converting a magnetic flux density, a radiation dose or a unit from a 1970s datasheet, unitconverters.net has a page for it and this converter does not. Its per-pair pages exist for a reason: someone who types <em>cm to inches</em> wants that answer on the first screen, not a category.",
      "Metric Conversions is the better phone experience — a real app, the same charts, offline — and its number-base and encoding converters cover a job this page leaves to the developer tools. Their charts also show a range at a glance, which is what you want when the question is <em>roughly how many</em> rather than <em>exactly how many</em>."
    ],
    limitsHead: "The two conversions that go wrong quietly",
    limits: [
      "Prefixes are decimal, memory is binary, and the gap is not small. A 1 TB drive holds 1,000,000,000,000 bytes, which the operating system reports as 931 GiB — about 69 GB the buyer never sees, and the reason a \"1 TB\" laptop shows 931 GB free. Both numbers are here, labelled, so the argument with the shop can be settled with arithmetic.",
      "Temperature is the other one. A conversion between °C and °F is affine: multiply by 9/5 and add 32. A tool that treats it as a ratio turns 0 °C into 0 °F and −40 into the right answer by accident, which is exactly the sort of bug that survives a test suite.",
      "And a conversion can be exact and still wrong. A factor is a definition — the inch has been exactly 25.4 mm since 1959 — but the value you typed was measured, and a rounded input cannot produce an exact output. This page prints the factor so you can see which part of the answer is precision and which is measurement."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, and the pages that usually follow it.",
    tools: [
      ["Unit Converter", "Length, weight, temperature, area, volume, speed, time, data size and energy — both directions as you type, with the factor printed.", "Open /dev/unit-converter.html"],
      ["Percentage Calculator", "The other half of the same calculation: what a 12% rise does to a number, and how much of a total it is.", "Open /dev/percentage-calculator.html"],
      ["BMI & Calorie Calculator", "Height and weight in either system, with the healthy range for that height printed in the units you entered.", "Open /dev/bmi-calorie-calculator.html"],
      ["FDV Calculator", "For the crypto version of a unit problem: supply in tokens, price in dollars, and the number that comes out.", "Open /dev/fdv-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the category", "Nine categories, each a list of units with the exact factor to the base unit. Temperature is handled as its own case, not as a ratio."],
      ["Type in either field", "Both fields are live. The table underneath lists every unit in the category against the value you typed, so the answer arrives in the unit you think in as well as the one you asked for."],
      ["Read the factor", "The relation row shows what was multiplied. If the answer looks wrong, the factor is where the argument starts — not the rounding."]
    ],
    stripTitle: "autocat · units · what leaves the tab",
    strip: [
      ["Values sent to a server", "0", "ok"],
      ["Unit tables loaded from", "the page itself", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Categories", "9", ""],
      ["Factor printed beside the result", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Unit conversion: questions people actually ask",
    faq: [
      ["Why does a 1 TB drive show up as 931 GB on my computer?", "Because drive makers sell decimal terabytes (1,000,000,000,000 bytes) and operating systems report binary gibibytes (1,073,741,824 bytes each). 10^12 ÷ 2^30 is 931.3, so about 69 GB of the label is a unit difference, not missing space. Both readings are exact; only the unit changed."],
      ["Is a kilogram a unit of weight or of mass?", "Mass. The kilogram is an SI base unit defined by the Planck constant since 2019; weight is a force and is measured in newtons. On Earth the numbers happen to be interchangeable because g is close to 9.81 m/s², which is why the confusion survives — and why a scale on the Moon would be wrong in kilograms and right in newtons."],
      ["Why is 0 °C not 0 °F, and can I convert temperature by multiplying?", "No. Celsius and Fahrenheit are affine scales with different zero points, so the conversion is a multiplication and an addition: °F = °C × 9/5 + 32. Only the Kelvin and Rankine scales share a zero, and that is why absolute temperature is the one that can be multiplied."],
      ["How many digits should I trust in a converted value?", "As many as the input had, and rarely more. 5 kg is one significant figure, so 11.0231 lb is pretending to precision the measurement never had; 11 lb is the honest answer. The factor is exact, the measurement is not."],
      ["Is a US gallon the same as an imperial gallon?", "No. A US liquid gallon is 3.785411784 litres; an imperial gallon is 4.54609 litres, about 20% larger. The same word covers both, and a recipe or a fuel figure that crosses the Atlantic without a unit is the classic casualty."],
      ["Which units does this converter not have?", "Radiation, magnetism, viscosity, fuel economy and currency. The first four are unitconverters.net's territory; currency is not a unit at all and needs a rate with a timestamp, which is a different tool."]
    ],
    sources: [
      ["unitconverters.net — unit converters by category, including magnetism, with a page per popular pair", "https://www.unitconverters.net/"],
      ["Metric Conversions — charts and calculators across fifteen categories, with iPhone and Android apps", "https://www.metric-conversions.org/"],
      ["AutoCat — Unit Converter (the tool this page links)", "https://autocatsol.com/dev/unit-converter.html"]
    ],
    finePrint: "The other two sites' categories were read on 12 December 2026 from their own index pages; the exact factors quoted here are SI definitions (the inch is 25.4 mm by the 1959 agreement) and the binary/decimal data-size split follows IEC 80000-13."
  }
];

module.exports = { FIFTH_A };
