/* =====================================================================
   /alternatives/ batch five, part two — the everyday jobs where the paid
   thing is a seat, an account or an e-mail: body metrics, campaign links,
   date maths and colour. Same rules as every other page in the cluster:
   vendor numbers are the vendor's own, read on LAST_CHECKED, and each page
   still says what the other tool does better.
   ===================================================================== */
"use strict";

const FIFTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "bmi-calorie-calculator-no-account",
    key: "calculator.net & CDC",
    title: "BMI and Calorie Calculator With No Account or E-mail",
    desc: "Read your BMI, the healthy weight range for your height and the calories your body burns, from weight and height you type — and see what calculator.net and the CDC add on top.",
    keywords: "bmi calculator no sign up, calorie calculator tdee, bmr calculator mifflin st jeor, bmi calculator metric imperial, healthy weight range, daily calories to lose weight",
    eyebrow: "Alternatives · Body metrics",
    h1: "Height, weight, and a number that leaves no trace",
    lede: "BMI is a division problem; TDEE is a multiplication. Both are done in a millisecond by a page that never sends the two things you should be most careful about giving away — your weight and your age. calculator.net does the division with more formulas than anyone needs, the CDC does it for American adults with the official cutoffs, and neither asks for an account. AutoCat's page does the division and the multiplication together: BMI, the healthy weight range for your height, resting energy from the Mifflin-St Jeor equation, and the daily calories for a goal.",
    badges: ["Nothing stored", "Metric or imperial", "No account"],
    verdictHead: "All three compute in the page. The difference is what else you get, and what is asked for in return.",
    verdict: [
      "<b>calculator.net</b> is the reference implementation: the WHO adult table from 18.5 to 40+, BMI Prime, the Ponderal Index, and separate charts for children and teens. If you want the formula catalogue, it is there — with the trade-off that a page carrying the whole catalogue also carries its adverts.",
      "<b>The CDC's adult calculator</b> is the one to quote when the audience is American and the question is official: adult cutoffs, a separate child and teen calculator, and a page dated 2024 rather than an undated blog post. It computes BMI and nothing else — no calories, no goal.",
      "<b>AutoCat</b> adds what those two leave out for a person rather than a population: the healthy weight range for your height, the Mifflin-St Jeor resting rate, five activity multipliers, and the daily calories that match a loss or gain target — with nothing typed into it stored anywhere."
    ],
    cols: ["calculator.net BMI", "CDC adult BMI", "AutoCat BMI & calories"],
    rows: [
      ["BMI from height and weight", "Yes", "Yes", "Yes"],
      ["Healthy weight range for your height", "Yes — printed for the height you enter", "Yes", "Yes, in both unit systems"],
      ["Calories: resting rate and daily burn", "No", "No", "Yes — Mifflin-St Jeor, 5 activity levels"],
      ["Cutoffs used", "WHO table: 18.5, 25, 30, 35, 40", "Adult categories", "18.5 and 25 for the band, named in words"],
      ["BMI Prime and Ponderal Index", "Yes", "No", "No"],
      ["Children and teenagers", "Separate charts for boys and girls", "A separate child and teen calculator", "No — adults only"],
      ["Age range accepted", "2 to 120", "Adults", "14 to 100"],
      ["Account or e-mail", "No", "No", "Never asked"],
      ["Units", "Metric and US", "Metric and US", "Metric and imperial, switched in place"],
      ["What the page asks for", "Age, sex, height, weight", "Height, weight", "Age, sex (for the equation only), height, weight"]
    ],
    strengthHead: "Where calculator.net and the CDC are still the better tool",
    strength: [
      "calculator.net carries the whole population view: a BMI chart drawn against height and weight, the child and teen percentiles, the Ponderal Index for people at either extreme of height, and the arithmetic written out. If you are checking someone else's number against a table, that is the page to have open.",
      "The CDC's page is the authority for the cutoffs it prints, and it separates adults from children and teens, which is exactly the distinction that turns a school-age BMI into a wrong answer. Its child and teen calculator uses percentiles rather than fixed bands — a real difference, and one this page deliberately does not attempt."
    ],
    limitsHead: "What BMI cannot tell you",
    limits: [
      "BMI is weight over height squared. It cannot see muscle, bone, fat distribution or fitness, so a heavy lifter reads as obese and a person with low muscle mass can read as normal while carrying visceral fat. The healthy range is a band, not a target, and this page prints it as a band for that reason.",
      "The calorie side is an estimate built on an equation, not a measurement. Mifflin-St Jeor predicts resting energy from weight, height, age and sex with an error of roughly a few hundred kilocalories a day for any one person; the activity multiplier then adds an assumption on top. Two weeks of real weight data beats any of these numbers, which is why the page prints the equation it used.",
      "And none of it is medical advice. BMI was designed for populations, not patients; an eating disorder, a thyroid condition or a pregnancy moves every number on this page out of its range. The CDC's page and a clinician are the right next stop, not a calculator."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The body page, and the three that usually go with it.",
    tools: [
      ["BMI & Calorie Calculator", "BMI, the healthy range for your height, Mifflin-St Jeor resting energy, five activity levels, and daily calories for losing, keeping or gaining.", "Open /dev/bmi-calorie-calculator.html"],
      ["Unit Converter", "When a recipe, a gym app and a clinic disagree about pounds and kilograms, convert them exactly in both directions.", "Open /dev/unit-converter.html"],
      ["Pomodoro Timer", "The other half of a habit: a 25-minute block with a break, kept in the tab with no account.", "Open /dev/pomodoro-timer.html"],
      ["Percentage Calculator", "Body-fat percentages, a goal as a percentage of a current figure, and the arithmetic in between.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Enter height and weight", "Metric or imperial, switched in place — feet and inches, or centimetres. The age and sex fields are used for the calorie equation only, and the page says so beside them."],
      ["Read the band, not just the number", "BMI arrives with the healthy weight range for that height, so the question <em>how much would I have to weigh</em> is answered at the same time."],
      ["Pick an activity level for the calories", "Five levels from desk job to twice-a-day training turn the resting rate into a daily figure, and the goal rows show what a deficit or surplus per day does."]
    ],
    stripTitle: "autocat · bmi & calories · what leaves the tab",
    strip: [
      ["Weight, height and age sent anywhere", "0", "ok"],
      ["Stored in the browser", "nothing", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Equation named on the page", "Mifflin-St Jeor", "ok"],
      ["Age range", "14–100", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "BMI and calories: questions people actually ask",
    faq: [
      ["What is a healthy BMI?", "For adults, the WHO bands start at 18.5 and the overweight line is 25; obesity begins at 30 and is graded again at 35 and 40. calculator.net's table prints the full set. The band that matters for you can be narrower — the same BMI means different things at 20 and at 70 — which is why the page shows a range of healthy weights rather than one number."],
      ["Why does BMI not tell the whole story?", "Because it only knows two things. Muscle is denser than fat, fat stored around organs is worse than fat under the skin, and neither shows up in a ratio of weight to height squared. Athletes read high, and people who have lost weight quickly can read normal while still carrying visceral fat. Waist measurement and body composition fill the gap."],
      ["How accurate is the Mifflin-St Jeor equation?", "It is the best of the simple predictors and the one most dietitians still use: roughly ±10% of measured resting energy for a healthy adult, with larger errors at the extremes of weight and age. It is a starting estimate to correct against two weeks of real data, not a measurement."],
      ["How many calories do I need to lose half a kilogram a week?", "About 500 a day below your maintenance, because a kilogram of body fat stores roughly 7,700 kcal. In practice the deficit is smaller than the arithmetic suggests over time, as the body adapts, which is why the page shows the daily figure for each goal rather than promising a rate."],
      ["Is this medical advice?", "No. It is arithmetic on the numbers you typed, using published equations and public cutoffs. A pregnancy, an eating disorder, a thyroid condition or medication changes what any of these figures mean, and that is a conversation with a clinician."],
      ["Do I have to give an e-mail to see the numbers?", "No, and neither calculator.net nor the CDC asks for one either. The pattern to avoid is the fitness app that shows a blurred result behind a sign-up; none of these three pages does that, and this page has no form that could."]
    ],
    sources: [
      ["calculator.net — BMI calculator (WHO adult table 18.5–40+, BMI Prime, Ponderal Index, ages 2–120)", "https://www.calculator.net/bmi-calculator.html"],
      ["CDC — Adult BMI Calculator (adults only, with a separate child and teen calculator)", "https://www.cdc.gov/bmi/adult-calculator/index.html"],
      ["AutoCat — BMI & Calorie Calculator (the tool this page links)", "https://autocatsol.com/dev/bmi-calorie-calculator.html"]
    ],
    finePrint: "The two other calculators' fields and tables were read on 12 December 2026. BMI cutoffs and the Mifflin-St Jeor equation are published standards, not vendor claims, and the calorie figures here are estimates within the equation's own error."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "utm-builder-free",
    key: "Google's Campaign URL Builder & Bitly",
    title: "UTM Builder — Free Campaign Link Generator, No Sign-Up",
    desc: "Build a tagged campaign link from five UTM fields with presets for Google, Meta, X and email, parse a link someone sent you, and print a QR code. Free, and no account.",
    keywords: "utm builder, campaign url builder, utm link generator free, google campaign url builder alternative, utm parameters generator, bitly utm alternative, track campaign links, utm naming convention",
    eyebrow: "Alternatives · Campaign links",
    h1: "Five parameters, one clean link, no account",
    lede: "Google's Campaign URL Builder is the reference: five fields, a link back, no sign-up, and it has been the same page for a decade. Bitly puts the same five parameters inside an account, because what Bitly sells is the shortened link and the clicks behind it. AutoCat's builder keeps the five fields, adds presets for the four places most campaigns start, prints a QR code for the same address, and parses a tagged link you were sent so you can see what a report will read.",
    badges: ["5 fields, both ways", "QR included", "No account"],
    verdictHead: "Tag the link anywhere. The account is for shortening and counting, not for tagging.",
    verdict: [
      "<b>Google's Campaign URL Builder</b> is free and needs no account: website URL, source, medium, campaign name, term and content, and a generated link you copy. It only builds, though — there is no parser to read a link back, and no QR code.",
      "<b>Bitly</b> is the other end of the job: the UTM fields live inside an account along with the short link, the click counts and a QR code. If you need to know how many people clicked, an account is the honest answer, and Bitly's free plan is where most people start.",
      "<b>AutoCat</b> is the tagging tool on its own: five fields with presets for Google Ads, Meta, X and email, the parameters spelled out under the result so you can see what Analytics will read, a QR code drawn for the same address, and a parser for the links other people send you."
    ],
    cols: ["Google Campaign URL Builder", "Bitly UTM campaigns", "AutoCat UTM builder"],
    rows: [
      ["UTM fields", "5: source, medium, campaign, term, content", "5, inside an account", "5, with presets for Google, Meta, X and email"],
      ["Account needed", "No", "Yes — a Bitly account, free plan available", "Never asked"],
      ["Shortened link", "No", "Yes — that is the product", "No — the tagged URL as it is"],
      ["QR code for the same link", "No", "Yes, as part of the account", "Yes, drawn in the tab"],
      ["Parse a link someone sent you", "No", "Clicks and referrers in analytics", "Yes — the parser reads all 5 fields back"],
      ["Warns about a link that already has utm_ parameters", "—", "—", "Yes, duplicate keys are flagged"],
      ["Where the link is stored", "—", "In the account", "Nowhere"],
      ["Works offline after the page loads", "—", "—", "Yes"],
      ["Cost", "$0", "Free plan, paid plans above it", "$0"]
    ],
    strengthHead: "Where Google's builder and Bitly are still the better tool",
    strength: [
      "Google's builder is the canonical one and it is maintained by the company whose analytics will parse your link, which is worth something: if the parameters and GA4 ever disagree, the argument ends at their page. It also does one thing this page does not — it lets you build a link for a destination you do not own without pretending to validate it.",
      "Bitly is the only one of the three that answers the next question. Tagging makes a link readable by analytics; shortening makes it countable and shareable, and Bitly's account is where the clicks, the QR scans and the referrers live. If the campaign is paid and the report is due, that is the tool."
    ],
    limitsHead: "The three ways a tagged link goes wrong",
    limits: [
      "Case and spelling are part of the key. <em>utm_source=Newsletter</em> and <em>utm_source=newsletter</em> are two different sources in GA4, and <em>utm_source=fb</em> and <em>facebook</em> split a month of clicks into two rows. The presets here exist to stop that: they write lowercase values from a fixed list rather than letting a hurry type them.",
      "A second pair of utm_ parameters does not win, it confuses. If the destination URL already carries <em>?utm_source=…</em>, appending another set gives you a link with duplicates, and different analytics tools resolve that differently. The builder checks the URL you paste and says so before you copy.",
      "And tagging does not survive a redirect chain. A short link that redirects, an ad platform's click tracker, an email provider's wrapper — any of them can drop or rewrite the query string, and the campaign then shows up as <em>(not set)</em> with no error anywhere. Test the final link once, before the spend."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The builder, and the pages that check the other half of a campaign.",
    tools: [
      ["UTM Builder", "Five fields with four presets, the parameters printed under the result, a QR code for the same address, and a parser for links you receive.", "Open /dev/utm-builder.html"],
      ["QR Code Generator", "The same campaign as a printable code — a poster, a menu, a conference badge — with no expiry and no account.", "Open /dev/qr-generator.html"],
      ["Percentage Calculator", "What a 3.4% click-through rate means for a spend, and what the conversion rate has to be to break even.", "Open /dev/percentage-calculator.html"],
      ["Unix Timestamp Converter", "Campaign start and end times arrive as epoch values in exports; read them as dates in the zone you report in.", "Open /dev/timestamp-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Paste the destination", "The page checks whether the URL already carries utm_ parameters and flags a duplicate before you add a second set."],
      ["Pick a preset or type the five fields", "Google Ads, Meta, X and email presets write the common source and medium pairs in lowercase; the term and content fields are for the keyword and the creative."],
      ["Copy the link or the code", "The result lists each parameter as analytics will read it. One press copies the link; another prints the QR code for the same address."]
    ],
    stripTitle: "autocat · utm builder · what leaves the tab",
    strip: [
      ["Destination URL sent to a server", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Link stored anywhere", "nothing", "ok"],
      ["Duplicate utm_ parameters flagged", "yes", "ok"],
      ["QR code for the same link", "yes", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "UTM links: questions people actually ask",
    faq: [
      ["What do the five UTM parameters do?", "utm_source says where the click came from (google, newsletter), utm_medium how (cpc, email), utm_campaign which campaign, utm_term the keyword for a paid search ad, and utm_content which creative or link variant. GA4 reads all five; only source, medium and campaign are needed for a session to be attributed."],
      ["Are UTM values case sensitive?", "Yes. GA4 groups by the exact string, so Newsletter and newsletter become two sources and the report splits. The convention that avoids it is lowercase everything, no spaces (dashes instead), and one spelling per channel — which is what the presets here write."],
      ["Why does my campaign show up as (not set)?", "Usually one of three things: the parameter was dropped by a redirect or an email wrapper, the link was tagged with a different spelling than the report filters on, or the click landed on a page whose analytics tag never fired. Test the final link once and read the Parameters column in the GA4 report, which shows what actually arrived."],
      ["Does a UTM link affect SEO?", "No — parameters on an inbound link do not hurt a page's ranking, and Google has said so for years. The related worry, duplicate content from parameterised URLs, is handled by rel=canonical, which is why a tagged link should point at a canonical page rather than a variant."],
      ["Do I need Bitly to shorten a tagged link?", "No, but shortening is a different job with a different trade-off: it hides the parameters from the person clicking, gives you click counts, and adds a third-party redirect to the chain. If the campaign is paid and measured, that trade is usually worth it; for a link in a newsletter a long but honest URL is fine."],
      ["Is the link I build stored anywhere?", "No. It is assembled in the tab from the fields you typed, and nothing is written to storage or sent with the request. Reload the page and it is gone, which is also why the copy button exists."]
    ],
    sources: [
      ["Google Analytics — Campaign URL Builder (five parameters, no account)", "https://ga-dev-tools.web.app/campaign-url-builder/"],
      ["Bitly — pricing and plans (UTM campaigns as a platform feature; free plan to start)", "https://bitly.com/pages/pricing"],
      ["AutoCat — UTM Builder (the tool this page links)", "https://autocatsol.com/dev/utm-builder.html"]
    ],
    finePrint: "Both tools' fields were read on 12 December 2026. GA4's case sensitivity and the (not set) behaviour are documented analytics behaviour rather than vendor caps; the parameter list is the same five everywhere because it is defined by the platforms, not by any of these tools."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "date-duration-calculator",
    key: "timeanddate & calculator.net",
    title: "Date Calculator — Days Between Dates, Age, Add Days, Free",
    desc: "Count the days, weeks and months between two dates, add or subtract days, and read an exact age with a birthday countdown — with holiday handling and no account.",
    keywords: "date calculator, days between dates, date duration calculator, add days to date, age calculator exact, business days calculator, timeanddate alternative, d day calculator",
    eyebrow: "Alternatives · Dates",
    h1: "Days between two dates, without counting on your fingers",
    lede: "timeanddate has been answering this since the web was grey: a duration calculator with an option to include the end date, add time fields, convert a time zone, or count only workdays, plus separate calculators for business dates and week numbers. calculator.net does the same job with a holiday list you can edit — thirteen US holidays by name, or your own. AutoCat's page puts the three questions people actually have on one screen: how long between, what date N days from now, and how old exactly, with the countdown to the next birthday.",
    badges: ["Three questions, one page", "Exact age", "No account"],
    verdictHead: "Use theirs for business-day rules. Use this one when you need the answer while typing.",
    verdict: [
      "<b>timeanddate</b> is the most complete: duration with an include-end-date switch, workday counting, a time zone conversion inside the duration, and neighbouring calculators for business dates, week numbers and date patterns. Its answers agree with each other, which matters when you are quoting one.",
      "<b>calculator.net</b> is the one to open if holidays are the point — a settings panel lists thirteen US holidays and lets you define your own, then excludes them from the count. For a leave request or a delivery window, that is the difference between an answer and a useful answer.",
      "<b>AutoCat</b> answers the three everyday questions on one page and updates as you type: the span in days, weeks and months with the parts broken out, a date N days away, and an exact age with the next birthday counted down."
    ],
    cols: ["timeanddate calculator", "calculator.net date calculator", "AutoCat date calculator"],
    rows: [
      ["Days between two dates", "Yes", "Yes", "Yes — days, weeks and months, broken out"],
            ["Include the end date", "Yes, as a +1 day switch", "Yes, as a +1 day switch", "Yes"],
      ["Exclude holidays", "Yes — count only workdays", "Yes — 13 US holidays, or define your own", "No"],
      ["Add or subtract days", "A separate date calculator", "A separate tab", "On the same page"],
      ["Exact age and next birthday", "An alternative age calculator", "An age calculator", "Yes, with a countdown"],
      ["Time zone conversion inside the span", "Yes, an option on the duration page", "No", "A separate page — the time zone converter"],
      ["Account", "No", "No", "Never asked"],
      ["Works offline after the page loads", "—", "—", "Yes"],
      ["Days that are not 24 hours long (DST)", "—", "—", "23 or 25 — the reason spans cross zones"],
      ["Answers update as you type", "On submit", "On submit", "As you type"]
    ],
    strengthHead: "Where timeanddate and calculator.net are still the better tool",
    strength: [
      "Business days are their territory. timeanddate counts workdays and lets you exclude holidays, and it has separate pages for business date maths and week numbers that a single calculator cannot hold. calculator.net goes further on the holiday side by letting you define the list, which is the only way to get a correct answer for a country that is not the United States.",
      "They also carry the reference material: timeanddate's calendar pages, weekday and week-number calculators, and the date pattern tool. If the question is <em>which Friday is the third of the month</em>, that is a different page than a duration calculator, and they have it."
    ],
    limitsHead: "Where date maths goes wrong",
    limits: [
      "A month is not a fixed number of days. From 31 January, one month later is 28 or 29 February depending on the year, and two different conventions — clamp to the end of the month, or roll forward — both appear in software. Any answer in months is an approximation, which is why this page prints the days first.",
      "Daylight saving shortens and lengthens two days a year. A span that crosses a spring-forward contains an hour fewer than the calendar suggests, so an answer in hours can be an hour off while the answer in days is exact. Neither page warns about it; the time zone converter is where that hour is visible.",
      "And the end date is a convention, not a fact. A holiday from the 1st to the 5th is four nights and five days, and both numbers are right — the include-end-date switch exists because half the arguments about date ranges are this argument."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The three date questions, and the pages around them.",
    tools: [
      ["Date Calculator", "Days, weeks and months between two dates, a date N days away, an exact age and a birthday countdown — all live as you type.", "Open /dev/date-calculator.html"],
      ["Time Zone Converter", "When the deadline is in someone else's zone: one instant against 38 cities with DST handled.", "Open /dev/timezone-converter.html"],
      ["Unix Timestamp Converter", "The same date as an API or a log reports it — epoch seconds, milliseconds, ISO 8601 — read back in the zone you need.", "Open /dev/timestamp-converter.html"],
      ["Cron Expression Parser", "For the schedule rather than the date: a five-field cron line as a sentence, with the next ten runs.", "Open /dev/cron-parser.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the two dates", "The span appears as days, then weeks and the leftover days, then months — the three ways people quote the same gap."],
      ["Switch to add or subtract", "The second box takes a start date and a signed number of days and gives the date, which is the question people actually have when they plan backwards from a deadline."],
      ["Read the age and the countdown", "Birth date in, exact age in years, months and days out, plus the number of days until the next birthday."]
    ],
    stripTitle: "autocat · dates · what leaves the tab",
    strip: [
      ["Dates sent to a server", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Birth date stored", "nothing", "ok"],
      ["Holiday calendars", "none — plain day counting", ""],
      ["Answers update as you type", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Date maths: questions people actually ask",
    faq: [
      ["How do I count the days between two dates?", "Subtract the earlier date from the later one in days, and decide whether both ends count. From the 3rd to the 10th is seven days by subtraction and eight if the 3rd counts — which is why every calculator has an include-end-date switch, and why a hotel stay quotes nights."],
      ["Why is a month not 30 days?", "Because the calendar is not decimal: months run from 28 to 31 days, so \"one month\" is a range rather than a length. Software that adds a month has to pick a convention at the end of the month, and two systems can both be right and disagree by three days."],
      ["Does daylight saving change the number of days?", "Not the number of days, but the number of hours. A span that crosses a spring-forward contains 23 hours on one day instead of 24, and an autumn one contains 25. Count in days for calendar work and in hours only after checking the zone."],
      ["How is an exact age calculated?", "By counting completed years first, then completed months inside the last year, then the remaining days — the same way a birthday works. A simple division by 365.25 gets the number of years to two decimals and gets the birthday wrong, which is what people notice."],
      ["Is a workday count the same as a business day count?", "Only if the holidays match. Weekdays are a rule; holidays are a list, and the list differs by country and by year. timeanddate and calculator.net both let you exclude them, and this page deliberately does not — a wrong holiday list is worse than plain day counting."],
      ["Can I use this for a deadline in another time zone?", "Not directly: this page works in calendar dates. If the deadline is a timestamp in UTC, convert it with the time zone converter first and then count the days, or the answer can be a day out."]
    ],
    sources: [
      ["timeanddate.com — Date Duration Calculator (include end date, workdays, time zone conversion)", "https://www.timeanddate.com/date/duration.html"],
      ["calculator.net — Date Calculator (holiday settings, thirteen US holidays, include end day)", "https://www.calculator.net/date-calculator.html"],
      ["AutoCat — Date Calculator (the tool this page links)", "https://autocatsol.com/dev/date-calculator.html"]
    ],
    finePrint: "Both calculators' options were read on 12 December 2026. Month lengths and leap years follow the Gregorian calendar; business-day answers depend on a holiday list, which is why the pages that offer one ask you to confirm it."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "color-converter-online",
    key: "W3Schools & WebAIM",
    title: "Color Converter — HEX, RGB, HSL and WCAG Contrast, Free",
    desc: "Convert HEX, RGB and HSL in both directions as you type, keep the alpha, read a WCAG AA and AAA contrast verdict on real text, and copy an eleven-step palette as CSS.",
    keywords: "color converter, hex to rgb, rgb to hsl, hex to hsl converter, wcag contrast checker, accessible color contrast, colour palette generator css, color picker online",
    eyebrow: "Alternatives · Colour",
    h1: "The colour in all three notations, and whether it can be read",
    lede: "W3Schools' colour picker shows HEX, RGB and HSL at once and lets you drag to a shade, which is the fastest way to see a colour. WebAIM's contrast checker is the one that answers the question designers actually get asked — is this text readable on that background — with the WCAG numbers and the pass or fail for AA and AAA. AutoCat's page does both: the three notations converted in either direction with alpha kept, the contrast ratio against real text, and an eleven-step palette you can copy as CSS.",
    badges: ["Three notations", "WCAG AA/AAA", "Copies as CSS"],
    verdictHead: "One page for the conversion and the accessibility verdict, because they are the same decision.",
    verdict: [
      "<b>W3Schools' picker</b> is the quickest way to find a colour: drag, read HEX, RGB, HSL and the CMY-ish values, then copy. It shows the notations; it does not tell you whether the text you are about to set in it can be read.",
      "<b>WebAIM's contrast checker</b> is the authority on that second question: foreground and background, the ratio, and the four verdicts for normal and large text at AA and AAA, plus the graphical-object threshold. It takes a hex value, so the conversion is the part you do first somewhere else.",
      "<b>AutoCat</b> merges the two jobs: type in any of the three notations, keep the alpha, see the ratio against the background you pick, and take an eleven-step palette away as CSS with the contrast-safe text colour on each step."
    ],
    cols: ["W3Schools picker", "WebAIM contrast checker", "AutoCat color converter"],
    rows: [
      ["HEX, RGB and HSL at once", "Yes", "Hex in, ratios out", "Yes, in all three directions as you type"],
      ["Alpha kept through the conversion", "—", "Optional alpha on the hex value", "Yes, alpha preserved in every notation"],
      ["Contrast ratio", "—", "Yes", "Yes, printed with the ratio"],
      ["WCAG verdicts", "No", "AA and AAA for normal and large text, plus graphical objects", "AA and AAA against real text at 2 sizes"],
      ["Thresholds shown", "No", "4.5 and 3 for AA, 7 and 4.5 for AAA", "The same four numbers, printed beside the verdict"],
      ["Palette from the colour", "The picker's hue range", "No", "11 steps, copied as CSS"],
      ["Copy as CSS", "—", "—", "Yes, with a readable text colour on each step"],
      ["Account", "No", "No", "Never asked"],
      ["Works offline after the page loads", "—", "Needs the page's script", "Yes"]
    ],
    strengthHead: "Where W3Schools and WebAIM are still the better tool",
    strength: [
      "W3Schools' picker is a picker: a hue strip, a shade square and swatches, which is faster than typing when you do not yet know the colour. Its colour names page and its tutorials are also how a generation learned what a hex code is, and that reference is worth the adverts.",
      "WebAIM is cited in accessibility statements for a reason — it is maintained by the people who write the guidance, it handles graphical objects and focus indicators as well as text, and it prints the exact WCAG clause behind each verdict. If the answer has to be defensible in an audit, quote WebAIM."
    ],
    limitsHead: "The contrast rules, and where they stop",
    limits: [
      "The thresholds are not opinions. WCAG 2.2 asks for 4.5:1 for normal text and 3:1 for large text at level AA, and 7:1 and 4.5:1 at AAA; large means 18pt, or 14pt bold. The 3:1 figure also applies to graphical objects and user-interface components, which is the requirement most sites miss when they style a button border.",
      "A pass is necessary and not sufficient. Contrast is measured against a computed background, so text over a gradient, an image or a translucent overlay can pass on the page and fail where it lands; and a ratio says nothing about colour-blindness, which is why a red error message needs a word or an icon as well as a colour.",
      "Screen colour is not print colour, either. HEX is sRGB, a printer works in CMYK with a smaller gamut, and a vivid on-screen orange can come back muddy — no converter can fix that, only a proof."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The colour page, and the three tools that follow a design decision.",
    tools: [
      ["Color Converter", "HEX, RGB and HSL in both directions with alpha, a WCAG AA and AAA verdict on real text, and an eleven-step palette as CSS.", "Open /dev/color-converter.html"],
      ["QR Code Generator", "A branded code for the page you just styled — drawn in the tab, static, no expiry.", "Open /dev/qr-generator.html"],
      ["Image Compressor", "The hero image that has to stay under a budget without turning into a gradient of its own.", "Open /dev/image-compressor.html"],
      ["Unit Converter", "For the rest of the spec sheet: point sizes, pixel densities and the data size of the asset.", "Open /dev/unit-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type the colour you have", "Hex, rgb() or hsl(), alpha included — the other two notations follow as you type, and the CMYK-ish values are shown for print conversations."],
      ["Set the background", "The contrast check needs two colours. Pick the text colour and the surface it sits on; the ratio and the four verdicts update together."],
      ["Take the palette", "Eleven steps from the same hue, each with a text colour that passes, copied as CSS custom properties for the project."]
    ],
    stripTitle: "autocat · colour · what leaves the tab",
    strip: [
      ["Colours sent to a server", "0", "ok"],
      ["Palette stored", "nothing", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["WCAG thresholds printed", "4.5 · 3 · 7 · 4.5", "ok"],
      ["Palette steps", "11", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Colour and contrast: questions people actually ask",
    faq: [
      ["What contrast ratio do I need?", "For normal text, 4.5:1 at WCAG AA and 7:1 at AAA; for large text (18pt, or 14pt bold) 3:1 at AA and 4.5:1 at AAA. Graphical objects and interface components need 3:1 at AA. Black on white is 21:1, which is the ceiling the formula allows."],
      ["Why do HEX and RGB give different numbers for the same colour?", "They do not — hex is just RGB written in base 16. #FF8800 is rgb(255, 136, 0), and the two are the same colour. The confusion comes from HSL, which is a different coordinate system for the same RGB value, so 100% saturation there is not 100% of anything in hex."],
      ["Is HSL better than RGB for picking colours?", "For adjusting one, usually yes: lightness and saturation are separate numbers, so a hover state is a lightness change rather than three guesses. For matching a brand value, hex is what the brand guide prints. Convert between them freely; neither is more accurate."],
      ["What does the alpha channel do to contrast?", "It blends the colour with whatever is behind it, so the ratio depends on the background you actually have. A 50% black text over white is mid-grey and fails; over a photograph it can pass in one place and fail in another. Flatten the colour against its real background before you measure."],
      ["Why does my printed colour look different from the screen?", "Because the screen is emissive sRGB and the printer is a subtractive CMYK device with a smaller gamut. Vivid greens and oranges are the usual casualties. Ask for a proof, or pick a Pantone for anything that matters — a converter cannot invent gamut."],
      ["Does this page store the palette?", "No. The eleven steps are computed from the colour in the tab and copied when you press the button; nothing is written to storage and reloading returns the default."]
    ],
    sources: [
      ["W3Schools — Color Picker (HEX, RGB, HSL, picker and shades)", "https://www.w3schools.com/colors/colors_picker.asp"],
      ["WebAIM — Contrast Checker (AA and AAA for normal and large text, graphical objects)", "https://webaim.org/resources/contrastchecker/"],
      ["AutoCat — Color Converter (the tool this page links)", "https://autocatsol.com/dev/color-converter.html"]
    ],
    finePrint: "Both reference tools were read on 12 December 2026. The contrast thresholds are WCAG 2.2 success criteria, not vendor numbers, and every ratio quoted here is computed from the WCAG relative-luminance formula."
  }
];

module.exports = { FIFTH_B };
