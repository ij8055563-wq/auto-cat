/* =====================================================================
   /alternatives/ batch six, part one — the four everyday-money pages.

   These are the jobs where the incumbent is not a bad tool and not a
   paywall, but a page built to end somewhere else: a rate quote that wants
   a phone number, a tip calculator beside an app that caps the free tier
   at four expenses a day, a percentage answer buried in a site of four
   thousand calculators. The comparison on each page is therefore about
   what sits beside the box, not about whether the box works.

   Numbers read on LAST_CHECKED from the vendors' own pages: Calculator.net
   and Omni Calculator (free, ad-funded, no account, 3,938 calculators on
   15 October 2026), Bankrate (its own how-we-get-paid page describes the
   quote flow and when personal data moves), NerdWallet ("Personalized
   mortgage rates are not available on the website without providing
   contact information"), the SEC's Investor.gov calculator (initial
   investment, monthly contribution, years, rate, a rate range, compound
   frequency), Splitwise's help centre (free users: up to 4 expenses a day)
   and its Pro price from the US App Store on 2 November 2026.
   ===================================================================== */
"use strict";

const SIXTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "percentage-calculator-no-signup",
    key: "Calculator.net & Omni Calculator",
    title: "Percentage Calculator — Percent Of, Change, Discount, No Sign-Up",
    desc: "Work out a percent of a number, the change between two, a discount with the price before it and tax added or removed on one screen — and see what the two biggest calculator sites do differently.",
    keywords: "percentage calculator, percent of a number, percentage change calculator, discount calculator, tax added or removed percent, percentage calculator no sign up",
    eyebrow: "Alternatives · Percentages",
    h1: "Four percentage jobs on one screen, with no account",
    lede: "A percentage question is small and always urgent: what is 18% of 47,000, what did this go up by, what is this price before 10% came off, what do I owe with 8% tax on top. The two sites most people land on answer it well — Calculator.net with a page per job and a formula under the result, Omni Calculator with 3,938 calculators and an explanation of the method — and both are free, ad-funded and ask for no account. AutoCat's page is simply the four jobs in one file that keeps working with the network off.",
    badges: ["Four jobs, one screen", "Formula shown", "No account"],
    verdictHead: "Both incumbents answer a percentage correctly. The difference is how many pages you cross to finish the fourth question.",
    verdict: [
      "<b>Calculator.net</b> is the reference: separate pages for what is X% of Y, X is what percent of Y, percentage increase and decrease, percentage difference, and a sales-tax page beside them. Free, no account, the formula printed under each result — and a different page for each of the four questions on this one.",
      "<b>Omni Calculator</b> is the library: 3,938 calculators across 15 categories on 15 October 2026, with the method explained under each and links that keep your values. If the question is an unusual one — percentage error, markup, margin — Omni has a page for it and this one does not.",
      "<b>AutoCat</b> puts the four everyday questions on one screen: percent of a number, the change between two numbers, a discount with the price before it, and tax added or removed. The formula sits above the answer, and the page keeps working with the network off."
    ],
    cols: ["Calculator.net (free)", "Omni Calculator (free)", "AutoCat percentage calculator"],
    rows: [
      ["Percent of a number", "Yes", "Yes", "Yes"],
      ["Change between two numbers", "Yes", "Yes", "Yes — increase and decrease"],
      ["Discount with the price before it", "Yes, a separate page", "Yes, a separate calculator", "Yes, same screen"],
      ["Tax added or removed", "Yes, a sales-tax page", "Yes, separate tax calculators", "Yes, add and remove on the same screen"],
      ["How many pages to finish four questions", "4 or more", "4 or more calculators", "1 page"],
      ["Calculators on the site", "Dozens, one per job", "3,938 across 15 categories (15 Oct 2026)", "1 page, 4 jobs"],
      ["Formula shown with the result", "Yes, under the box", "Yes, explained in the article", "Yes, above the answer"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Requests that send your numbers anywhere", "0", "0", "0"],
      ["Works with the network off", "No", "Not after a reload", "Yes, once the page has loaded"],
      ["Cost", "Free, ad-funded", "Free, ad-funded", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net carries the long tail: percentage difference, percentage error, a sales-tax calculator that runs backwards from a tax-inclusive price, a discount calculator that solves for the original price. Omni goes further still, with markup and margin, ratio and proportion, and an explanation of the method on every page — the sort of thing you read once and then remember.",
      "Both are also better teachers than a one-screen tool can be. Omni in particular writes the derivation out and links the neighbouring calculators, which is what a student needs at 11 p.m. before an exam. AutoCat shows the formula and the answer; it does not explain why compounding of percentages is not addition."
    ],
    limitsHead: "What four pages cost you on the fourth question",
    limits: [
      "The cost of the per-job design is navigation, not money. Four questions in one sitting means four pages, each with its own ad frame and its own box, and each page loads before it answers. With a slow connection or a phone that is the difference between a number in two seconds and a number in twenty.",
      "Neither site does anything with your numbers beyond the calculation — Calculator.net is a static calculator and Omni computes in the page — so this page does not argue that they are unsafe. What it argues is smaller and still true: one file that answers all four questions, works offline, and does not put an ad above the answer is a better shape for the question you actually have.",
      "And a percentage is where people make arithmetic errors, not tool errors. Leaving a percentage as a decimal of the wrong base — 8% of the discounted price rather than of the original — gives two different numbers from the same page. Both sites and this one will compute whichever you type; none of them will tell you that the base was the interesting decision."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The four jobs on one screen, plus the two calculators a price usually leads to.",
    tools: [
      ["Percentage Calculator", "Percent of a number, the change between two, a discount with the price before it, and tax added or removed — one screen, the formula shown.", "Open /dev/percentage-calculator.html"],
      ["Tip & Bill Split", "When the percentage is a tip: add tip and tax, then split the bill between up to 50 people.", "Open /dev/tip-split-calculator.html"],
      ["Loan Calculator", "When the percentage is an interest rate: monthly payment, total interest and the full schedule.", "Open /dev/loan-calculator.html"],
      ["Unit Converter", "When the question is not a percentage at all but the units around it.", "Open /dev/unit-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the question you have", "Four boxes on one screen: a percent of a number, the change between two numbers, a price with a discount, a price with tax. Type in the one you came for and the others stay out of the way."],
      ["Check the base before you trust the answer", "A discount and a tax both move the same number in opposite directions, and the order changes the result. The page names the base each line used, so the second line is not a surprise."],
      ["Read the formula, then close the tab", "The formula is printed above the answer, which is what makes the number checkable on paper. Nothing is stored and no request is made; with the network off the page still answers."]
    ],
    stripTitle: "autocat · percentage calculator · what leaves the tab",
    strip: [
      ["Numbers sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Formula shown", "yes", "ok"],
      ["Jobs on the page", "4", ""],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Percentage questions people actually ask",
    faq: [
      ["How do I work out a percentage of a number?", "Multiply by the percentage and divide by 100: 18% of 47,000 is 47,000 × 18 ÷ 100 = 8,460. The same thing as multiplying by 0.18, and the page prints both so the second form is checkable."],
      ["What is the difference between percentage change and percentage points?", "Percentage change compares a new value with an old one: 5% to 6% is a 20% change. Percentage points measure the gap between two percentages directly: 5% to 6% is 1 percentage point. Confusing the two is the most common error in any rate discussion, from interest to battery life."],
      ["Why is a 10% discount followed by 10% tax not the original price?", "Because the percentages apply to different bases. 100 discounted by 10% is 90, and 10% tax on 90 is 9, so the result is 99 — not 100. The order matters, and so does the base each percentage is taken from."],
      ["Can I use it offline?", "Yes. The page is one HTML file and the arithmetic happens in it, so once it has loaded the network can be off. Nothing you type is sent, which matters when the number is a salary or a bill."],
      ["Is this a replacement for Calculator.net or Omni Calculator?", "For the four questions on the page, yes. For percentage error, markup and margin, ratios, or a written explanation of the method, no — those sites have a page for each and this one does not."]
    ],
    sources: [
      ["Calculator.net — percentage calculator (what is X% of Y, X is what percent of Y, percentage change, difference)", "https://www.calculator.net/percent-calculator.html"],
      ["Omni Calculator — percentage calculator, with the method explained", "https://www.omnicalculator.com/math/percentage"],
      ["Omni Calculator — the site's own calculator count (3,938 on 15 October 2026)", "https://www.omnicalculator.com/"],
      ["AutoCat — Percentage Calculator (the tool this page links)", "https://autocatsol.com/dev/percentage-calculator.html"]
    ],
    finePrint: "The two competitor sites were read on 12 December 2026 and their figures are the ones each publishes: free to use, ad-funded, no account, and the calculator count Omni prints on its own home page. AutoCat's column describes the tool on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "loan-calculator-no-lead-form",
    key: "Bankrate & NerdWallet",
    title: "Loan Calculator Without a Lead Form — Payment and Schedule",
    desc: "Work out a monthly payment, the total interest and every instalment, for a level-payment or equal-principal loan, with no rate quote, no phone number and a CSV you can keep.",
    keywords: "loan calculator, monthly payment calculator, amortization schedule calculator, mortgage payment calculator, loan calculator no sign up, equal principal loan schedule",
    eyebrow: "Alternatives · Loan payments",
    h1: "The payment, the interest and the schedule — without a rate quote",
    lede: "Bankrate and NerdWallet both have good free calculators, and both are built to end in a rate quote: NerdWallet's own rates page states that personalised mortgage rates are not available on the website without providing contact information, and Bankrate's calculator hands you to a quote form whose terms its own how-we-get-paid page explains. AutoCat's loan calculator is the arithmetic on its own — payment, total interest, every instalment, a CSV — and nothing beside it that wants your phone number.",
    badges: ["Payment + schedule", "CSV export", "No lead form"],
    verdictHead: "The maths is the same everywhere. What sits beside the result is the difference.",
    verdict: [
      "<b>Bankrate</b> is a lender marketplace with a calculator on top: its how-we-get-paid page explains that it earns a fixed fee when you choose a lender, and that your information moves to that lender at the moment you pick one. The calculator itself is free and correct, and the quote flow is one click away from it.",
      "<b>NerdWallet</b> models more of a mortgage than this page does — property tax, homeowners insurance, PMI, HOA dues and a payoff date — and says plainly on its rates page that personalised rates need contact information. For a full mortgage picture it is the better calculator.",
      "<b>AutoCat</b> does the loan: principal, rate, term and either a level payment or equal principal, then the monthly payment, the total interest, the whole schedule month by month and a CSV. No quote, no form, no lender on the other end."
    ],
    cols: ["Bankrate (free)", "NerdWallet (free)", "AutoCat loan calculator"],
    rows: [
      ["Monthly payment", "Yes", "Yes", "Yes"],
      ["Total interest over the term", "Yes", "Yes", "Yes"],
      ["Amortisation schedule", "Yes, on a separate page — monthly rows", "Yes, 12 rows a year", "Yes — every instalment, 360 on a 30-year loan"],
      ["Equal-principal (declining balance) loans", "No — level payment", "No — level payment", "Yes — level payment or equal principal"],
      ["Taxes, insurance, PMI and HOA in the payment", "Yes, on the mortgage calculator", "Yes — tax, insurance, PMI, HOA", "No — principal and interest only"],
      ["CSV of the schedule", "No", "No", "Yes, one row per instalment"],
      ["What sits beside the result", "A rate quote form", "A partner rates table", "Nothing — the CSV is the last thing"],
      ["Account or sign-up", "An account to save an application", "An account to save your search", "Never asked"],
      ["Contact details asked for", "Yes, in the quote flow — name, phone, e-mail", "Yes, for personalised rates", "None"],
      ["Requests that send your figures anywhere", "0 to calculate", "0 to calculate", "0"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free, funded by lender fees", "Free, funded by partners", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Bankrate and NerdWallet are still the better tool",
    strength: [
      "A mortgage is more than principal and interest, and NerdWallet's calculator is the honest version of that: property tax, insurance, PMI below a 20% down payment, HOA dues, a payoff date and a note that the figures are estimates. It also attaches today's average rate, which a static calculator cannot know.",
      "Bankrate's advantage is the other end of the job. If the question is not what the payment would be but what rate you could actually get, its auction of 100-plus lenders is a real service, and its own page is unusually clear about the trade: personal data goes to the lender you select, and to nobody before that."
    ],
    limitsHead: "Where the quote form changes the answer you get",
    limits: [
      "A calculator funded by lenders has a next step, and the next step needs a phone number. That is not dishonest — both sites describe it — but it changes what the page is for. A payment estimate you wanted to sanity-check before a conversation with a broker becomes a conversation with four brokers.",
      "The free tiers also leave out the boring case this page is built for: a loan that is not a US mortgage. An equal-principal loan, a business loan, a car loan in another currency, a loan whose rate resets — none of those fit a mortgage calculator, and all of them are the same arithmetic.",
      "And a schedule is the part people actually need. \"About $1,566 a month\" does not tell you how much of the 200th payment is interest, or how much you would save by paying one extra instalment a year. The page that shows every row answers that; the page that shows one number does not."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The loan, the schedule, and the two calculators that usually follow it.",
    tools: [
      ["Loan Calculator", "Principal, annual rate and term; level payment or equal principal; monthly payment, total interest, the full schedule and a CSV.", "Open /dev/loan-calculator.html"],
      ["Compound Interest Calculator", "The other side of the same question: what a lump sum and a monthly deposit become.", "Open /dev/compound-interest-calculator.html"],
      ["Percentage Calculator", "When the rate is quoted as a percentage of something and the of is the puzzle.", "Open /dev/percentage-calculator.html"],
      ["Date Calculator", "The payoff date, the days between two payments, and the exact age of the loan.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type the three numbers you know", "Principal, annual rate and term in months or years. The page converts the rate to a monthly one the way the loan does — annual rate divided by 12 — and says so, because a nominal and an effective rate are not the same number."],
      ["Choose level payment or equal principal", "Level payment keeps the instalment flat and front-loads the interest; equal principal pays the same principal every month and lets the payment fall. Both are printed with their totals so the difference is visible in one screen."],
      ["Take the schedule as CSV", "Every instalment, month by month, with the split between interest and principal. Nothing is sent and nothing is stored; with the network off the page still works."]
    ],
    stripTitle: "autocat · loan calculator · what leaves the tab",
    strip: [
      ["Figures sent anywhere", "0", "ok"],
      ["Rate quote or lead form", "none exists", "ok"],
      ["Contact details asked for", "none", "ok"],
      ["Schedule rows", "every instalment", ""],
      ["CSV export", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Loan payments and schedules: questions people actually ask",
    faq: [
      ["How is a monthly loan payment calculated?", "For a level-payment loan: P × r ÷ (1 − (1 + r)^−n), where P is the principal, r the monthly rate as a decimal and n the number of months. On 300,000 at 6% over 30 years, r is 0.005 and n is 360, which gives about 1,798.65 a month before tax and insurance."],
      ["What is the difference between level payment and equal principal?", "A level-payment loan keeps the same instalment for the whole term, so early payments are mostly interest. An equal-principal loan pays the same amount of principal every month, so the payment starts higher and falls, and the total interest is lower for the same rate and term."],
      ["Why does my bank's payment differ from the calculator?", "Usually because the payment includes escrow — property tax, insurance, sometimes PMI — or because the rate is an effective rate rather than a nominal one, or because the term is 360 months with fees rolled in. The calculator shows principal and interest only, and the difference is the rest."],
      ["Can I see how much of one payment is interest?", "Yes. The schedule lists every instalment with its interest and principal split, which is how you find the crossover month where principal overtakes interest. That row is the one people screenshot."],
      ["Is this a replacement for Bankrate or NerdWallet?", "For a payment, a total and a schedule in any currency, yes. For US mortgage-specific pieces — PMI rules, property tax, a live rate — no, and NerdWallet models those better than this page does."]
    ],
    sources: [
      ["Bankrate — how we're paid: the fixed fee, and when personal data moves to a lender", "https://www.bankrate.com/how-we-get-paid/"],
      ["NerdWallet — mortgage rates: \"Personalized mortgage rates are not available on the website without providing contact information\"", "https://www.nerdwallet.com/mortgages/mortgage-rates"],
      ["NerdWallet — mortgage calculator (tax, insurance, PMI, HOA, annual amortisation)", "https://www.nerdwallet.com/mortgages/calculators/mortgage-calculator"],
      ["AutoCat — Loan Calculator (the tool this page links)", "https://autocatsol.com/dev/loan-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026; the quote flow and the data-sharing sentence are quoted from the pages named above rather than paraphrased from memory. AutoCat's column describes the tool on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "compound-interest-calculator-free",
    key: "Investor.gov & Calculator.net",
    title: "Compound Interest Calculator — Monthly Deposits, No Account",
    desc: "See what a lump sum and a monthly deposit become at any rate, with a year-by-year table, a chart and a CSV — beside the SEC's own calculator and Calculator.net's, both free.",
    keywords: "compound interest calculator, compound interest with monthly deposits, savings growth calculator, interest calculator no sign up, year by year compound interest table",
    eyebrow: "Alternatives · Compound interest",
    h1: "What a deposit a month becomes, year by year",
    lede: "The SEC's Investor.gov calculator is the one to beat and it is genuinely good: initial investment, a monthly contribution, a length of time, a rate, a range above and below it, and a compounding frequency. Calculator.net's version adds daily and monthly compounding with deposits. AutoCat's page is smaller and finishes two things the other two leave you to work out: a year-by-year table you can read, and a CSV you can keep.",
    badges: ["Monthly deposits", "Year-by-year table", "CSV"],
    verdictHead: "For a range of rates, Investor.gov. For a table and a file, this page.",
    verdict: [
      "<b>Investor.gov</b> is the official calculator: free, no account, no ads, and the only one of the three that shows results above and below the rate you typed, which is the honest way to present a forecast. It is also the one whose contribution field accepts a negative number, so a withdrawal can be modelled.",
      "<b>Calculator.net</b> carries the compounding options — daily, monthly, quarterly, yearly — with periodic deposits and a table, and no account. Its weakness is the same as every page on that site: the answer sits under an ad frame, and the table is not something you can take with you.",
      "<b>AutoCat</b> takes a lump sum, a monthly deposit and a rate, and prints the final balance, the total paid in, the interest earned, a year-by-year table and a chart — then exports the table as a CSV. No account, no request, works offline."
    ],
    cols: ["Investor.gov (free)", "Calculator.net (free)", "AutoCat compound interest"],
    rows: [
      ["Lump sum and a monthly deposit", "Yes", "Yes", "Yes"],
      ["Negative contribution (a withdrawal)", "Yes", "Yes", "No — deposits only"],
      ["Compounding frequency", "Daily, monthly, quarterly, annually", "Daily, monthly, quarterly, semi-annually, annually", "Monthly, quarterly, annually"],
      ["Rate scenarios above and below yours", "Yes — a rate range", "One rate at a time", "One rate at a time, plus 3 presets"],
      ["Year-by-year table", "Yes", "Yes", "Yes"],
      ["Export the table", "No", "No", "Yes — CSV"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["What funds the page", "The SEC — a public body", "Display advertising", "Labeled ads and referral links"],
      ["Requests that send your figures anywhere", "0", "0", "0"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Investor.gov and Calculator.net are still the better tool",
    strength: [
      "Investor.gov's rate range is the feature this page would copy if it could. A single number — \"$412,000 after 20 years\" — implies a precision that compound interest does not have; the same calculation at a rate a point lower is a different life. Showing the band around the rate is the most honest thing either incumbent does.",
      "Calculator.net's advantage is granularity: daily and semi-annual compounding, a withdrawal instead of a contribution, and a table that reconciles interest earned every period. For teaching what compounding does between periods, that is the better page."
    ],
    limitsHead: "What a forecast page leaves out",
    limits: [
      "None of the three knows your actual account. A savings account quotes an annual rate that is credited monthly, a bond pays twice a year, an index fund does not pay interest at all — and tax on the interest is taken somewhere not shown on any of these pages. The number is arithmetic on an assumption, and the assumption is the part that decides the answer.",
      "The other gap is the file. A table on a web page is read once; a table in a spreadsheet is compared against a second scenario, put in a plan, and opened again in March. That is why this page ends in a CSV and why the two larger pages do not — an export is not a feature a page built for a single answer tends to add.",
      "And compounding is where a period mistake does the most damage. Monthly contributions at an annual rate requires the monthly rate to be the annual one divided by 12 (nominal) or (1 + annual)^(1/12) − 1 (effective); the two differ by a few hundred dollars over twenty years. The page states which one it uses rather than leaving it in the code."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The growth model, and the three calculators a savings plan usually needs next.",
    tools: [
      ["Compound Interest Calculator", "Lump sum, monthly deposit, rate and years in; final balance, total paid in, interest, a year-by-year table, a chart and a CSV out.", "Open /dev/compound-interest-calculator.html"],
      ["Loan Calculator", "The mirror image: what a payment costs when the interest runs against you.", "Open /dev/loan-calculator.html"],
      ["Percentage Calculator", "When the \"rate\" you were quoted is really a percentage change.", "Open /dev/percentage-calculator.html"],
      ["Date Calculator", "How long the money actually has: years, days, and the exact age at the end.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Put in what you have and what you add", "A starting lump sum, a monthly deposit, an annual rate and a number of years. The monthly rate the page uses is printed, so a nominal-versus-effective difference shows up as a number rather than a mystery."],
      ["Read the three totals together", "Final balance, total paid in and interest earned. The ratio between the last two is the answer to \"is this worth it\", and it is the number the page leads with rather than the headline balance."],
      ["Take the table as a CSV", "Every year, with the deposit, the interest credited and the closing balance, so a second scenario can sit beside the first in a spreadsheet. Nothing is sent anywhere."]
    ],
    stripTitle: "autocat · compound interest · what leaves the tab",
    strip: [
      ["Figures sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Monthly rate shown", "yes, nominal or effective", ""],
      ["Year-by-year table", "yes", "ok"],
      ["CSV export", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Compound interest: questions people actually ask",
    faq: [
      ["What does compound interest actually mean?", "That the interest earns interest. A 1,000 deposit at 5% grows by 50 in the first year and by 52.50 in the second, because the second year's 5% applies to 1,050. Over long periods the compounding term dominates the deposit term, which is why the year-by-year table is more informative than the final balance."],
      ["How much difference does a monthly deposit make?", "A large one, and more than most people expect. 10,000 at 5% for 20 years becomes about 26,500 with no deposits; the same sum with 200 a month added becomes about 109,000, of which 48,000 is the money you put in. The deposits do most of the work in the early years and the compounding catches up later."],
      ["Should the monthly rate be the annual rate divided by 12?", "It depends on how the account credits interest. Nominal division by 12 is what most savings products quote; the effective equivalent — (1 + annual)^(1/12) − 1 — is slightly lower and is what an annual yield implies. Over 20 years the difference on 10,000 is a few hundred dollars, and the page names the one it used."],
      ["Why is the tax not in the result?", "Because tax depends on the account and the country: interest may be taxed annually, at withdrawal, or not at all inside a tax-sheltered account. The calculator shows the pre-tax arithmetic; apply your own rate to the interest column to see the after-tax figure."],
      ["Is this a replacement for Investor.gov's calculator?", "For a table, a CSV and one scenario at a time, yes. For a range of rates around your assumption, no — Investor.gov's rate band is the better way to present a forecast, and it is free and official."]
    ],
    sources: [
      ["Investor.gov — compound interest calculator (initial investment, monthly contribution, rate range, compound frequency)", "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"],
      ["Investor.gov — the free financial planning tools the SEC publishes", "https://www.investor.gov/free-financial-planning-tools"],
      ["Calculator.net — compound interest calculator with periodic deposits", "https://www.calculator.net/compound-interest-calculator.html"],
      ["AutoCat — Compound Interest Calculator (the tool this page links)", "https://autocatsol.com/dev/compound-interest-calculator.html"]
    ],
    finePrint: "Both competitor calculators were read on 12 December 2026 and their fields are listed as they appear on their own pages. Compound interest is arithmetic; the examples on this page use nominal monthly compounding and no tax, which the page states in its own results."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tip-split-calculator",
    key: "Calculator.net & Splitwise",
    title: "Tip Calculator and Bill Split — No App, No Account, Free",
    desc: "Add a tip and tax to a bill, split it between up to 50 people, and see the exact share or a share rounded up to a whole unit — without an app, an account or a running total of who owes whom.",
    keywords: "tip calculator, bill split calculator, split the bill without an app, tip and tax calculator, how much each person pays, tip calculator no sign up",
    eyebrow: "Alternatives · Tips and splitting",
    h1: "One bill, one tip, and everyone's share",
    lede: "The question is five seconds long — 84,000 for four people, 10% service, 8% tax, who pays what — and the two well-known answers both want something first. Calculator.net's tip page is free but sits in a site of ads and separate calculators; Splitwise, which is the better tool for a trip, wants an account for every person in the group and caps the free tier at four expenses a day. AutoCat's page is the arithmetic on one screen, with a share rounded up so nobody has to hunt for coins.",
    badges: ["Up to 50 people", "Tip + tax", "No app"],
    verdictHead: "For a shared ledger over a week, Splitwise. For tonight's bill, the tab.",
    verdict: [
      "<b>Calculator.net</b> has a free tip calculator with a per-person split and no account, and it does the job. What it does not do is remember anything, which is fine for one bill and the reason it is not the tool for a trip.",
      "<b>Splitwise</b> is the right answer to a different question: who owes whom at the end of a week. Its free tier carries ads and a limit its own help centre states — up to 4 expenses a day — and every person in the group needs an account to be added to it.",
      "<b>AutoCat</b> takes the bill, the tip percentage, the tax and the number of people, and prints the exact share, a share rounded up to a whole unit, and the extra that rounding leaves on the table. Up to 50 people, no account, nothing stored."
    ],
    cols: ["Calculator.net (free)", "Splitwise (free)", "AutoCat tip & split"],
    rows: [
      ["Tip and tax on one screen", "Yes", "Tip per expense; tax by hand", "Yes"],
      ["Split between people", "Yes", "Yes — in a group", "Yes — up to 50"],
      ["Exact share per person", "Yes", "Yes", "Yes"],
      ["Share rounded up to a whole unit", "No", "No — exact balances", "Yes — to a dollar or 100 won, and the extra it leaves"],
      ["Expenses a day on the free tier", "No limit", "4 per account", "No limit — nothing is stored"],
      ["Everyone needs an account", "No", "Yes — each person added to the group", "Never asked"],
      ["Keeps a running total of who owes whom", "No", "Yes — this is the product", "No"],
      ["Requests that send the bill anywhere", "0", "Every expense goes to their servers", "0"],
      ["Ads", "Yes", "Yes, on the free tier", "One ad frame below the content"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free", "Free with ads; Pro $4.99 a month or $39.99 a year", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Calculator.net and Splitwise are still the better tool",
    strength: [
      "Splitwise is not really a calculator and should not be compared as one. It records who paid, for what, and who owes whom across weeks, converts currencies on Pro (on the free tier balances stay in their own currency), and simplifies a pile of debts into a few payments. A tip calculator cannot do any of that and does not try.",
      "Calculator.net's tip page has one advantage over this one: it is a known page with a plain per-person split and a tax line, and it needs no explanation. If the question is a single bill and you are already on that site, it answers it."
    ],
    limitsHead: "Why a running ledger is the wrong tool for one dinner",
    limits: [
      "A ledger assumes a relationship that lasts longer than the bill. Splitwise's free tier caps expenses at four a day per account, which its own help centre states, and its own suggested workaround is to have a friend add the expense instead — a sign that the cap is felt. For a dinner, the four-expense ceiling is not the issue; the extra step of adding four people to a group is.",
      "The rounding is where the money actually goes. Splitting 84,000 between 4 is 21,000 and a two-way exact split of 83,999 needs cents, which is why every group ends up with one person paying 20,999.50. Rounding the share up leaves a small surplus, and this page shows it rather than hiding it, so the person collecting knows what the extra is.",
      "And a tip is a social number, not a financial one. The page will compute any percentage you type; it will not tell you what is expected where you are, and it should not — that is the one part of this calculation that belongs to the table, not to the tool."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The bill, and the three calculators that share the same evening.",
    tools: [
      ["Tip & Bill Split", "Bill, tip percentage, tax and the number of people; the exact share, a share rounded up, and the surplus it leaves — up to 50 people.", "Open /dev/tip-split-calculator.html"],
      ["Percentage Calculator", "When the tip is a percentage of a discounted total and the base is the question.", "Open /dev/percentage-calculator.html"],
      ["Unit Converter", "When the bill is in one currency and the group thinks in another.", "Open /dev/unit-converter.html"],
      ["Time Zone Converter", "When the dinner is a video call and the bill is somebody else's problem.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type the bill, the tip and the tax", "The order matters and the page keeps it: tax usually applies to the bill, and the tip is usually a percentage of the bill before or after tax depending on where you are. Both are typed, so neither is assumed."],
      ["Say how many people", "From 1 to 50. The exact share is printed first, because that is the honest number, and the rounded share and its surplus second."],
      ["Read the share, and the surplus", "A share rounded up to a whole unit leaves a small amount unaccounted for; the page prints it so the person collecting knows whether they are short or ahead. Nothing is sent or stored."]
    ],
    stripTitle: "autocat · tip & split · what leaves the tab",
    strip: [
      ["Bill sent anywhere", "0", "ok"],
      ["Account, app or invite", "not asked", "ok"],
      ["People per split", "1 to 50", ""],
      ["Rounded share and surplus", "yes, both printed", "ok"],
      ["Expense history", "nothing stored", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Tips and splitting a bill: questions people actually ask",
    faq: [
      ["How do I split a bill with a tip and tax?", "Add the tax to the bill, add the tip — as a percentage of the bill before tax or after, whichever your table intends — then divide by the number of people. On 84,000 with 8% tax and a 10% tip on the pre-tax bill the total is 99,120, or 24,780 each for four."],
      ["Should the tip be calculated before or after tax?", "It depends on practice where you are. In the United States the convention is to tip on the pre-tax amount; in Korea service is often included and the tip is either zero or a rounding-up. The page lets you type the tip as a percentage of either base and prints which one it used."],
      ["What is the fairest way to handle the odd cents?", "Round each share up to a whole unit and let the surplus stay with whoever paid the bill. It is at most a unit or two, it avoids four transfers of .50, and it keeps the arithmetic checkable by anyone at the table — which is the real reason to prefer it."],
      ["Do I need an account for everyone at the table?", "No. The page computes shares from numbers you type; nobody is invited, nothing is joined, and the bill is not recorded. If you do want a record of who paid for what across a trip, that is what Splitwise and its four-expenses-a-day free tier are for."],
      ["Is this a replacement for Splitwise?", "No, and it does not try to be. Splitwise settles debts between people over time; this page splits one bill into shares. For a dinner the page is faster; for a week away, Splitwise is the right tool."]
    ],
    sources: [
      ["Splitwise Help Center — what Pro adds, and the free limit of up to 4 expenses each day", "https://kb.splitwise.com/pro/what-is-splitwise-pro"],
      ["Splitwise Pro — \"No limits and no ads\"", "https://www.splitwise.com/pro"],
      ["Calculator.net — tip calculator", "https://www.calculator.net/tip-calculator.html"],
      ["AutoCat — Tip & Bill Split Calculator (the tool this page links)", "https://autocatsol.com/dev/tip-split-calculator.html"]
    ],
    finePrint: "Splitwise's free limit and Pro features are quoted from its help centre on 12 December 2026; the Pro price is the US App Store figure reported on 2 November 2026, and prices vary by store and country. AutoCat's column describes the tool on this site, which is free and needs no account."
  }
];

module.exports = { SIXTH_A };
