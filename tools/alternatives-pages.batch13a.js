/* =====================================================================
   /alternatives/ batch thirteen, part one — five more jobs, each the
   question that sits behind a page the cluster already has:

     · a calorie deficit, once maintenance is known
     · the hour a cron job actually fires in, once the expression is read
     · the car payment a dealer quotes, once the loan arithmetic is known
     · a tab or a semicolon where the CSV page expects a comma
     · a token pasted with its Bearer prefix still attached

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the pages named in each sources block: Calculator.net's
   Calorie Calculator (three BMR equations, activity factors 1.2–1.95,
   3,500 calories a pound, 500 a day for a pound a week, the warning above
   a 1,000-calorie daily cut) and Omni's Calorie Deficit Calculator (a
   target weight and a projected date, a 300–500 calorie recommendation);
   crontab.guru (one next run, @daily and friends marked non-standard),
   crontab-generator.org (a form, a generated line, a list of run times,
   the output-handling options) and crontab(5)/cron(8) (CRON_TZ, and what
   cron does with a daylight-saving change); Calculator.net's Auto Loan
   Calculator (price, term, rate, cash incentives, down payment, title and
   registration fees, the $754.85 example) and Bankrate's (prequalifying,
   24–84 month terms, the subprime gap); ConvertCSV's CSV to JSON page
   (five JSON shapes, a template engine) and TableConvert's (paste or
   upload, comma/tab/semicolon/pipe, an editor, four output shapes);
   jwt.io (decode, verify, generate, a secret field for verification),
   token.dev (a signing key field and its own warning) and RFC 6750
   (credentials = "Bearer" 1*SP b64token, and what bearing a token means).
   ===================================================================== */
"use strict";

const THIRTEENTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "calorie-deficit-calculator",
    key: "Calculator.net & Omni Calculator",
    title: "Calorie Deficit Calculator — Calories to Lose a Pound",
    desc: "Turn your own maintenance calories into a daily deficit, with six loss rates and the floor printed beside them — and see what Calculator.net and Omni's deficit calculators ask for first.",
    keywords: "calorie deficit calculator, daily calorie deficit, how many calories to lose a pound, 500 calorie deficit, calorie deficit for weight loss, deficit from maintenance calories, calories to eat to lose weight",
    eyebrow: "Alternatives · Calorie deficit",
    h1: "A deficit is arithmetic. The argument is how big, and how low.",
    lede: "Two calculators answer this question well, from opposite ends. Calculator.net starts from the body and gives you maintenance: height, weight, age, sex and an activity factor between 1.2 and 1.95, three BMR equations to choose from, then 3,500 calories a pound and 500 a day for a pound a week, with a warning that a cut of more than 1,000 calories a day is inadvisable. Omni's calorie deficit calculator starts from the goal instead — a target weight and a date, and a recommendation of 300 to 500 calories under maintenance. AutoCat's BMI & calorie calculator stops at the point where the two meet: it computes Mifflin-St Jeor and TDEE, then prints the daily intake for six rates at once, with 1,200 and 1,500 calories as floors it will not quietly go under.",
    badges: ["Six rates at once", "A printed floor", "No account"],
    verdictHead: "Pick the rate you can hold for a month, then read the floor before you read the number.",
    verdict: [
      "<b>Calculator.net</b> is the one to check the equation against: Mifflin-St Jeor, the revised Harris-Benedict and Katch-McArdle are all there, and Katch-McArdle is the only one of the three that uses body fat, which matters for a lean person and is meaningless for someone who has not measured it. Its activity multipliers (1.2 to 1.95) are the widest range on the page.",
      "<b>Omni</b> answers the question people actually type — “how long until I am 80 kg?” — with a projected date rather than a rate, and it keeps its deficit advice inside 300 to 500 calories, which is the range its own article defends. The date is an estimate built on an estimate, and the page says so.",
      "<b>AutoCat</b> is one screen of arithmetic: BMR, TDEE, then six rows of intake with maintenance highlighted and the loss rows floored at 1,200 kcal (women) and 1,500 (men). It gives you no date and no plan, because a rate is a decision and a date is a forecast."
    ],
    cols: ["Calculator.net (free)", "Omni Calculator (free)", "AutoCat BMI & calorie"],
    rows: [
      ["What it asks for", "Height, weight, age, sex, activity", "Personal details, then a target weight", "Height, weight, age, sex, activity"],
      ["BMR equations offered", "3 — Mifflin, Harris-Benedict, Katch-McArdle", "Mifflin-St Jeor, from its cited source", "1 — Mifflin-St Jeor"],
      ["Activity levels", "Multipliers from 1.2 to 1.95", "Presets, from sedentary up", "5 — sedentary, light, moderate, very, athlete"],
      ["Calories in a kilogram", "3,500 a pound, which is about 7,716 a kg", "3,500 a pound", "7,700 a kg, and the arithmetic is shown"],
      ["A pound a week", "500 calories a day under maintenance", "500 calories a day under maintenance", "A rate row, not a headline"],
      ["Half a kilogram a week", "About 550 calories a day", "About 550 calories a day", "550 a day — one of the six rows"],
      ["Rates shown at once", "One result per run", "One result, plus a date", "6, maintenance highlighted"],
      ["A floor on the intake", "A warning above a 1,000-calorie daily cut", "Recommends a 300–500 calorie deficit", "1,200 kcal women, 1,500 men, printed as a floor"],
      ["A date you reach the goal", "No", "Yes — a projected date", "No — a rate, stated as a rate"],
      ["Where your measurements go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0, with ads", "$0", "$0"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net's three equations are the reason to keep it open while you are deciding what maintenance even is. Katch-McArdle needs body fat, and for a lean person who has measured it, it is the better estimate; Harris-Benedict is what half the older guides used, so it is worth seeing how far it lands from Mifflin. Its food-energy converter, at the bottom of the same page, answers the kilojoule question that arrives one click later.",
      "Omni's projection is genuinely useful in a different way: a rate is abstract, a date is not, and “14 April” is easier to argue with than “550 calories a day”. It also cites the Dietary Guidelines and the Academy of Nutrition and Dietetics for its method, which is more than most calculators bother to do."
    ],
    limitsHead: "What a deficit calculator cannot know",
    limits: [
      "The 7,700-calorie kilogram is an average of fat tissue with water and protein mixed in, and bodies are not averages. The first week of a real deficit usually drops faster than the arithmetic because glycogen holds water and goes first; week three usually drops slower because a body that is eating less moves less without being asked. Neither week is evidence that the equation is wrong.",
      "A calculated intake is a starting number to test, not a prescription. Weigh what you eat for two weeks against it, and if the scale has not moved, the maintenance figure was wrong rather than the deficit; adjust maintenance by 200 calories and run another two weeks. And a floor exists for a reason — below roughly 1,200 kcal for women and 1,500 for men it becomes hard to get enough protein and micronutrients, which is why the table prints the floor instead of the arithmetic's smaller answer."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "BMR, TDEE, and six rates — with the floor written in.",
    tools: [
      ["BMI & Calorie Calculator", "Mifflin-St Jeor to TDEE, then six intake rates with maintenance highlighted and a printed floor.", "Open /dev/bmi-calorie-calculator.html"],
      ["TDEE Calculator", "The maintenance number on its own, five activity levels, metric or imperial.", "Open /dev/bmi-calorie-calculator.html"],
      ["Date Calculator", "When a 0.5 kg-a-week rate lands on a date — count the weeks rather than trusting a projection.", "Open /dev/date-calculator.html"],
      ["Percentage Calculator", "A deficit as a share of maintenance: 20% of 2,556 is 511 calories.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A deficit in three steps",
    steps: [
      ["Get maintenance first", "Height, weight, age, sex and the activity level that matches your actual week — not the one you wish you had. The activity multiplier is the biggest lever on the page, and a desk job plus three gym sessions is “moderate”, not “very active”."],
      ["Pick a rate, not a goal weight", "Half a kilogram a week is 550 calories a day under maintenance — enough to see in a fortnight, small enough to keep eating protein. A kilogram a week halves the food, and the row that lands under the floor is the row to leave alone."],
      ["Read the floor, then test for two weeks", "If the arithmetic gives a number under 1,200 (women) or 1,500 (men), the rate is too fast rather than the floor too high. Eat the number for two weeks, weigh in the same conditions each morning, and average the week rather than reading a single day."]
    ],
    stripTitle: "autocat · calorie deficit · what leaves the tab",
    strip: [
      ["Anything sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Your measurements stored", "nothing", "ok"],
      ["A floor on the loss rates", "1,200 / 1,500 kcal, printed", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Calorie deficits: the questions that come up",
    faq: [
      ["How many calories should I eat to lose a pound a week?", "Maintenance minus 500. A pound of fat is costed at about 3,500 calories, so 3,500 divided by seven days is a 500-calorie daily cut. Half a kilogram is the same arithmetic in metric: 3,850 calories a week, or 550 a day, because a kilogram is about 7,700."],
      ["Is 1,200 calories a day safe?", "It is the floor this page prints for women rather than a target, and 1,500 for men. Below it, getting enough protein, fibre and micronutrients from ordinary food becomes difficult, and a body responds by moving less and burning less — which is why a cut that large tends to stop working rather than accelerate."],
      ["Why has my weight stopped moving in week three?", "Two reasons, usually together. Glycogen and its water left in week one and that is not fat, so the first drop flatters the arithmetic; and a body in a deficit fidgets less, walks less and stands less, which quietly removes a hundred or two calories of expenditure. Weigh the week's average and adjust maintenance before you cut the food again."],
      ["Should I eat back the calories I burn exercising?", "Only if the activity level you chose does not already include that exercise, and it usually does. The multiplier on this page runs from 1.2 for a desk job to 1.95 for twice-daily training; adding a run's calories on top of a “moderately active” multiplier counts the same run twice."],
      ["Is a bigger deficit faster, or just harder?", "Faster at first and harder afterwards. Above roughly a 1,000-calorie daily cut, muscle goes with the fat, and muscle is the tissue that burns calories at rest — so the deficit that looked aggressive in week one is the one that has to be cut again in month two. Calculator.net's own page says the same thing in one sentence."],
      ["Does this count calories from alcohol or a “cheat day”?", "A calculator counts nothing; you do. A weekly average is the number that matters, so a Saturday that runs 1,500 over is a Sunday to Wednesday at maintenance rather than a week undone. Logging the drinks is the part people leave out, and a pint is 200 calories before anything else is counted."]
    ],
    sources: [
      ["Calculator.net — Calorie Calculator: three BMR equations, activity factors 1.2–1.95, 3,500 calories a pound, the 1,000-calorie warning", "https://www.calculator.net/calorie-calculator.html"],
      ["Omni Calculator — Calorie Deficit Calculator: a target weight and a date, a 300–500 calorie recommendation", "https://www.omnicalculator.com/health/calorie-deficit"],
      ["AutoCat — BMI & calorie calculator (the tool this page links)", "https://autocatsol.com/dev/bmi-calorie-calculator.html"]
    ],
    finePrint: "Both calculators and their explanatory text were read on 12 December 2026. Neither prints a daily cap on use and neither asks for an account, so no cap is claimed here. The 7,700-calorie kilogram is arithmetic (3,500 × 2.2) on the figure both pages print, not a separate vendor claim. AutoCat's column describes the BMI and calorie calculator on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cron-timezone",
    key: "crontab.guru & Crontab Generator",
    title: "Cron Time Zone: Why a Job Fires at the Wrong Hour",
    desc: "Cron reads a clock, not a time zone — so the same expression runs at a different hour on your laptop and your server. Check the next runs in the zone you are reading them in.",
    keywords: "cron timezone, crontab timezone, does cron use utc, cron runs in utc time, cron utc vs local time, crontab daylight saving, cron schedule wrong hour",
    eyebrow: "Alternatives · Cron time zone",
    h1: "An expression has no time zone. The server has one.",
    lede: "A crontab line says “at 09:00” and nothing about which 09:00: cron reads the clock of the machine it runs on, and a server is usually set to UTC whether or not its owner remembers. That is how a backup scheduled for 3 a.m. starts at noon in Seoul, and why the same five fields produce different hours on a laptop, a container and a managed host. crontab.guru prints one next run as a bare timestamp; crontab-generator.org prints a generated line and a list of run times under it. AutoCat's parser prints ten next runs, names the time zone they are in under the table, and lets you move the start moment so you can see what the server will do on the day the clocks change.",
    badges: ["The zone is named", "Ten next runs", "No account"],
    verdictHead: "Check the zone before the expression: the fields are right far more often than the clock is.",
    verdict: [
      "<b>crontab.guru</b> is the fastest read there is: type the fields, get a sentence (“At 04:05”) and one next timestamp, with @daily and the other macros marked non-standard so nobody ships one to a strict parser. It answers what the expression means. Which clock it means is left to the reader.",
      "<b>crontab-generator.org</b> builds a line rather than reading one — minutes, hours, days, months, weekdays, plus the output handling (mute, a file, an email) — and lists the run times underneath so you can check the shape. It is the page to use when the job does not exist yet.",
      "<b>AutoCat</b> is for the moment after both: ten runs, the zone named, a start moment you can move, expressions that can never fire flagged as such, and the day-of-month/day-of-week trap spelled out. It reads the standard five fields and says so — no seconds, no L, W, # or ?."
    ],
    cols: ["crontab.guru (free)", "Crontab Generator (free)", "AutoCat cron parser"],
    rows: [
      ["What it gives you", "A description and one next run", "A crontab line and a list of run times", "Plain English and 10 next runs"],
      ["Which time zone", "Not stated on the page — a bare timestamp", "Not stated on the page", "Named under the table: your browser's"],
      ["A time-zone field on the page", "None", "None", "A reference moment to move the clock"],
      ["How many runs shown", "1", "A list, as its page says", "10"],
      ["Fields read", "5, plus @daily and the other macros (non-standard)", "5", "5 — standard Vixie/POSIX only, stated"],
      ["A schedule that never runs", "Not flagged on the page", "—", "Detected and named (0 0 30 2 *)"],
      ["Day-of-month or day-of-week", "In the description", "—", "Explained: both restricted means either one"],
      ["A line to paste into crontab", "No — the expression only", "Yes, with the command and output handling", "Yes, at the bottom of the page"],
      ["Move the clock to a future date", "No", "No", "Yes — the start moment is a field"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the expression goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where crontab.guru and Crontab Generator are still the better tool",
    strength: [
      "crontab.guru turns five fields into a sentence in the time it takes to press a key, and it is the page most people have bookmarked for exactly that reason. Its macro list — @yearly, @annually, @monthly, @weekly, @daily, @hourly, @reboot, each marked non-standard — is the clearest statement anywhere that half of what works in one cron does not work in another.",
      "Crontab Generator writes the whole line, which is the part people get wrong: the command, the redirection, and the decision about what happens to the output. Its three output options — mute it, append it to a file, mail it — are the three answers there are, and choosing one at build time is better than discovering on Monday that every run has been mailing root."
    ],
    limitsHead: "Where the wrong hour actually comes from",
    limits: [
      "The time zone is not the expression's, it is the daemon's, and the daemon's is whatever /etc/localtime says. crontab(5) lets a crontab declare its own with CRON_TZ — “CRON_TZ=Japan”, in the manual's own example — and then the times written in that table are Japan's times. Without it, UTC on a server and KST on your desk are the same five fields and two different hours, nine apart.",
      "Daylight saving is handled by cron, in a way worth knowing: cron(8) says a local time change of less than three hours is dealt with specially — jobs that would have run in a skipped interval are run immediately when the clock jumps forward, and a job is not run twice when the clock falls back. A job that runs more often than hourly is scheduled normally. So a 02:30 job can disappear once a year and a 01:30 job can be at risk of running twice, depending on which side of the change it sits."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Ten runs, the zone named, and a clock you can move.",
    tools: [
      ["Cron Expression Parser", "Five fields to plain English and ten next runs, with the zone printed and the never-runs cases detected.", "Open /dev/cron-parser.html"],
      ["Cron Expression Builder", "The same page, read the other way: pick minute, hour, day, month and weekday and copy the line.", "Open /dev/cron-parser.html"],
      ["Time Zone Converter", "When the fix is to compare two clocks rather than read one: 38 cities, four side by side.", "Open /dev/timezone-converter.html"],
      ["Current Time in a City", "What the server's UTC clock says right now in the city you are thinking in.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "A cron hour in three steps",
    steps: [
      ["Read the expression first", "Five fields, minute first. If the description and the fields disagree with your intent, nothing about the time zone will save the job — and if the fields use a sixth, a seconds column, this parser will say the expression is not standard rather than guess."],
      ["Find out which clock the server reads", "Ask the host, do not assume: `date` on the box, or `timedatectl` on anything with systemd, prints the zone. If it says UTC, subtract or add your offset and write the expression in UTC — or put CRON_TZ in the crontab and write local times with the manual's blessing."],
      ["Check the runs on the day the clocks change", "Move the start moment to the week of the change and read the list: the run that a spring-forward skips and the run a fall-back might repeat both show up there. That is the five minutes that prevents the twice-a-year incident."]
    ],
    stripTitle: "autocat · cron time zone · what leaves the tab",
    strip: [
      ["Expression sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Zone used for the runs", "your browser's, named on the page", "ok"],
      ["Seconds, L, W, # or ?", "not read — stated, not guessed", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Cron and time zones: the questions that come up",
    faq: [
      ["Does cron use UTC?", "It uses the machine's local time zone, which on most servers is UTC because that is what the host set. The expression itself carries no zone at all, so the same line means 09:00 UTC on one box and 09:00 KST on another — nine hours apart, with no warning from either."],
      ["How do I make a crontab run in a different time zone?", "Set CRON_TZ in the crontab itself. crontab(5) says the variable “specifies the time zone specific for the cron table” and that the times written in that table are read in it; its own example uses CRON_TZ=Japan. Not every cron implementation supports it — Vixie cron and its descendants do, and busybox's does not — so test one run before trusting it."],
      ["Why did my job run twice when the clocks went back?", "Because 01:30 happened twice and cron(8) tries not to repeat a job in that window, but the behaviour depends on the job's granularity: the special handling applies to jobs at a specific time and to jobs that run less often than hourly, while a job that runs more often is scheduled normally. Put the job at a time that is never ambiguous — 03:00 rather than 02:30 — and the question stops arising."],
      ["Why did my 02:30 job not run at all in spring?", "Because 02:30 did not exist that night. cron(8) says jobs that would have run in the skipped interval are run immediately when the clock jumps forward, so it fires at the moment of the change rather than at 02:30. If the job must be at night, 03:30 is safer; if it must be exactly then, run it from a systemd timer, which has its own rules for the gap."],
      ["What does “0 9 * * 1-5” do at the weekend?", "Nothing, and that is the point: minutes 0, hour 9, any day of the month, any month, weekdays only. The trap is the other shape — when both the day-of-month and the day-of-week fields are restricted, cron runs on a day that matches either one, so “0 9 1 * 1” is the first of the month and every Monday, not the first Monday."],
      ["Is my server's clock the same as the container's?", "Not necessarily. A container inherits the host's /etc/localtime unless the image sets TZ, and a managed scheduler may run in UTC regardless of what the application logs. Print the zone from inside the environment that runs the job — `date +%Z` in the same shell — before you trust any expression you wrote on a laptop."]
    ],
    sources: [
      ["crontab.guru — the expression editor: one next run, the description, @daily and the macros marked non-standard", "https://crontab.guru/"],
      ["Crontab Generator — a generated line, a list of run times, and the three output-handling options", "https://crontab-generator.org/"],
      ["crontab(5) — the CRON_TZ variable and the CRON_TZ=Japan example", "https://man7.org/linux/man-pages/man5/crontab.5.html"],
      ["cron(8) — Daylight Saving Time and other time changes: under three hours, forward and backward", "https://man7.org/linux/man-pages/man8/cron.8.html"],
      ["AutoCat — cron expression parser (the tool this page links)", "https://autocatsol.com/dev/cron-parser.html"]
    ],
    finePrint: "Both web pages and both manual pages were read on 12 December 2026. Neither web page states which time zone its run times are in, so neither is claimed to use one; the CRON_TZ and daylight-saving behaviour are quoted from the Linux manual pages, which are documentation rather than a vendor's claim. AutoCat's column describes the cron parser on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "car-payment-calculator",
    key: "Calculator.net & Bankrate",
    title: "Car Payment Calculator Without the Dealer's Form",
    desc: "Work out a car payment from the price, the trade-in and the rate you were quoted — with the amortisation and the total interest, and no credit-score form to fill in first.",
    keywords: "car payment calculator, auto loan calculator, car loan payment, car loan estimator, monthly car payment, car loan with trade in, down payment on a car",
    eyebrow: "Alternatives · Car payment",
    h1: "The dealer quotes a monthly number. The loan is the part you can check.",
    lede: "A car deal arrives as one number a month, and that number hides three others: the price after the trade-in, the rate that was actually written, and how many months the payments run. Calculator.net's auto loan calculator takes all three plus tax, incentives and title fees, and prints the monthly payment, the total interest and a month-by-month schedule. Bankrate's does the same and then offers to prequalify you for a real rate, which is where the personal details start. AutoCat's loan calculator is the arithmetic without the funnel: amount, rate, term, an optional extra payment and a CSV of the schedule — and a section that says plainly what a payment does not include.",
    badges: ["Price to payment", "CSV schedule", "No credit check"],
    verdictHead: "Get the loan amount and the rate in writing, then check the monthly number against them.",
    verdict: [
      "<b>Calculator.net</b> is the most complete free version: price, term, rate, cash incentives, down payment, title and registration fees, with tax worked out, the upfront payment shown, total interest and total cost, and both a monthly and a yearly amortisation table. Its worked example — $50,000 at 5% over 60 months — comes to $754.85 a month and $5,290.96 of interest.",
      "<b>Bankrate</b> adds the thing a calculator cannot: rates. Its page explains that the APR is set by the lender and moves with your credit score, that terms usually run 24 to 84 months, and that a subprime score can cost about ten percentage points — then offers prequalification, which is where a name, an address and a date of birth get involved.",
      "<b>AutoCat</b> takes a loan amount and a rate and gives you the payment, the interest, the schedule and the CSV. It does not know your tax rate or your trade-in, so the deal's price has to be reduced to the amount borrowed before it goes in — which is also the step that shows the dealer's number for what it is."
    ],
    cols: ["Calculator.net auto loan (free)", "Bankrate auto loan (free)", "AutoCat loan calculator"],
    rows: [
      ["What it asks for", "Price, term, rate, cash incentives, down payment, title and registration fees", "Amount, term, rate; a prequalification offer for a real one", "Amount, rate, term, first payment date, extra payment"],
      ["The monthly payment", "Yes — $754.85 on its own example", "Yes", "Yes"],
      ["Total interest", "Yes — $5,290.96 on the same example", "Yes", "Yes"],
      ["Total cost of the car", "Yes — price, interest, tax and fees", "Yes", "Principal and interest only, stated"],
      ["Sales tax and title fees", "Fields of their own", "In the guidance, as costs to add", "Not modelled — stated on the page"],
      ["Amortisation schedule", "Month by month and year by year", "A table", "Month by month, with a CSV download"],
      ["Equal-principal loans", "—", "—", "Yes, beside the fixed payment"],
      ["Account, credit score or lead form", "Not required", "Optional — prequalification asks for personal details", "Never asked"],
      ["Terms in the US range", "Any term in months", "Mostly 24 to 84 months, as its page says", "Years or months, as you type"],
      ["Where your numbers go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0, with ads", "$0, with ads and a prequalification funnel", "$0"]
    ],
    strengthHead: "Where Calculator.net and Bankrate are still the better tool",
    strength: [
      "Calculator.net's fee fields are the ones a real car deal needs: sales tax computed from the price, cash incentives subtracted, title and registration added, and an upfront payment that shows what is due on the day. That is the whole out-the-door number rather than the loan, and no page that starts from “amount borrowed” can reconstruct it.",
      "Bankrate's advantage is the rate itself. Its page is honest about the mechanism — the lender sets the APR, the term and whether the car is new or used move it, and a subprime score can be about ten percentage points above an excellent one — and prequalification turns a guess into a range without a hard credit pull, which is worth the form if you are actually buying this month."
    ],
    limitsHead: "What the monthly number leaves out",
    limits: [
      "A payment is not a cost. Six years at a low rate can be cheaper per month and dearer in total than four years at a higher one, and the difference is only visible in the total-interest line — $5,290.96 against a shorter term's smaller figure on the same $50,000. The other half is what a longer term does to the car's value: a 72-month loan on a car that depreciates 50% in three years is a loan that is underwater for most of its life.",
      "Dealer finance has its own arithmetic. An advertised 0% is usually a choice between the rebate and the rate, not both; a “doc fee” and an extended warranty are added after the negotiated price; and the trade-in is a second negotiation that the monthly payment is designed to hide. Reduce all of it to the amount borrowed and the rate on the contract, and the calculator answers the only question that matters."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Amount, rate, term — and the schedule as a CSV.",
    tools: [
      ["Loan Calculator", "Monthly payment, total interest, month-by-month schedule, an extra payment and a CSV download.", "Open /dev/loan-calculator.html"],
      ["Loan Payoff Calculator", "What one extra $100 a month does to the term and to the interest.", "Open /dev/loan-calculator.html"],
      ["Amortisation Schedule", "The same loan as a table, if the schedule is what you need to keep.", "Open /dev/loan-calculator.html"],
      ["Percentage Calculator", "A trade-in as a share of the sticker price, or a down payment as a percentage.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A car payment in three steps",
    steps: [
      ["Reduce the deal to the amount borrowed", "Negotiated price, plus tax and fees, minus the trade-in, minus cash down. That number — not the sticker — is the principal. If the dealer quotes a monthly payment and not this figure, ask for it; the arithmetic is the same on both sides of the desk."],
      ["Use the contract rate, not the advertised one", "The rate on the paperwork, and whether it is the APR or the nominal rate — the APR folds fees in and is never lower. Type the term in months if the contract says 66, because “5 and a half years” loses six payments."],
      ["Read the total interest, then run it again shorter", "A 60-month payment and a 48-month payment on the same principal differ by more than the monthly figure suggests. Change one field at a time, keep the CSV of the version you can afford, and take that to the finance office."]
    ],
    stripTitle: "autocat · car payment · what leaves the tab",
    strip: [
      ["Figures sent anywhere", "0", "ok"],
      ["Account, credit score, lead form", "not asked", "ok"],
      ["Schedule kept", "on this device only", "ok"],
      ["Sales tax, title and trade-in", "not modelled — stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Car payments: the questions that come up",
    faq: [
      ["How is a monthly car payment calculated?", "The loan is an amortising loan: a fixed payment where each month's interest is the balance times the monthly rate, and the rest of the payment reduces the balance. On $40,000 at 5% over 60 months the payment is $754.85, the first month's interest is $166.67 and the principal repaid is $588.18 — the split moves every month, which is why the total interest is not simply 5% of the loan."],
      ["Should I take the rebate or the 0% finance?", "Compare the two totals, not the two rates. Take the rebate, add it to the principal at the rate you can get elsewhere, and compare the interest that produces with the interest the 0% deal charges — which is zero, so the question becomes whether the rebate is bigger than the financing cost it replaces. A rebate of $3,000 against a 5% loan over five years on $40,000 (about $5,290 of interest) is not a close call."],
      ["Does a bigger down payment lower the rate?", "It lowers the amount borrowed and usually improves the rate the lender offers, because the loan is less risky against the car's value. Both effects are real, but only the first is arithmetic you can check here; the second is a conversation with the lender, and prequalification is the honest way to get a number for it."],
      ["What happens if I pay extra each month?", "The loan is repaid sooner and the total interest falls, sometimes by more than people expect: on a 60-month loan, an extra $100 a month typically removes a year or more. Check that the lender applies the extra to principal rather than to next month's payment — the difference is the whole benefit, and it is a question worth asking in writing."],
      ["Why is my payment higher than the calculator says?", "Because the payment on the contract includes things this arithmetic does not: sales tax rolled in, a documentation fee, an extended warranty, GAP insurance, or a negative equity balance from the previous car. Add each of them to the amount borrowed and the payment will reconcile; if it still does not, the rate on the paperwork is not the rate that was quoted."],
      ["Is a longer term ever the right answer?", "Sometimes — when the monthly figure is the constraint and the rate is genuinely low. The cost is time upside down in the car: most new cars lose about half their value in three to four years, so a 72-month loan stays above the car's value for longer than a 48-month one. If the term is being stretched to fit the payment, the price is the thing to change."]
    ],
    sources: [
      ["Calculator.net — Auto Loan Calculator: price, term, rate, cash incentives, down payment, title and registration fees, the $754.85 example", "https://www.calculator.net/auto-loan-calculator.html"],
      ["Bankrate — Auto Loan Calculator: the APR explanation, 24–84 month terms, the subprime gap, prequalification", "https://www.bankrate.com/loans/auto-loans/auto-loan-calculator/"],
      ["AutoCat — loan calculator (the tool this page links)", "https://autocatsol.com/dev/loan-calculator.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026. Calculator.net's figures are its own worked example, reproduced exactly; Bankrate's 24–84 month range and its “about 10 percentage points” subprime statement are its page's words, not measurements. No lender's current rate is quoted here — rates move, and the contract is the only rate that matters. AutoCat's column describes the loan calculator on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tsv-to-json",
    key: "ConvertCSV & TableConvert",
    title: "TSV to JSON: Tabs, Semicolons and Pipes, Converted",
    desc: "Turn a tab-separated, semicolon or pipe-delimited file into JSON objects — with the delimiter chosen rather than guessed, and the table shown before it is exported.",
    keywords: "tsv to json, tab delimited to json, semicolon csv to json, convert tsv to json, tab separated values, delimiter detection csv, pipe delimited file",
    eyebrow: "Alternatives · Tab-delimited",
    h1: "Half the world's CSVs are not comma-separated",
    lede: "Excel in a European locale writes semicolons, a database export writes tabs, a log pipeline writes pipes — and a converter that assumes a comma turns all three into one long column. The two converters people reach for handle it: ConvertCSV's page takes the delimiter as an input option and offers five shapes of JSON output plus a template engine, and TableConvert detects comma, tab, semicolon and pipe automatically and gives you a table editor before the export. AutoCat's CSV ⇄ JSON converter has a delimiter field of its own — auto, comma, semicolon, tab, pipe — opens .tsv files directly, and shows the parsed table before you copy or download the JSON.",
    badges: ["Five delimiters", "Table preview", "No account"],
    verdictHead: "Name the delimiter before you blame the data: one wrong guess and every row is a single field.",
    verdict: [
      "<b>ConvertCSV</b> is the deepest of the three: five JSON shapes (an array of objects, keyed JSON, an array of arrays, column arrays, and a template you write), options for nested output from column headings, sorting before conversion, null handling and JSON Lines. If the destination is a specific API rather than a spreadsheet, that last shape usually saves a step.",
      "<b>TableConvert</b> is the one to use when the data needs cleaning first: paste or upload, delimiter detected, then an editor that deletes empty rows, removes duplicates, transposes, sorts and runs a regex find-and-replace, with the JSON rebuilt as you go. Its page says the data stays in the browser, which is worth checking in the network tab like any other claim.",
      "<b>AutoCat</b> is the smallest of the three on purpose: one delimiter field, a header row as keys, a table preview, and copy or download. It does not reshape the data — no keyed output, no templates, no editor — and it does not send the file anywhere."
    ],
    cols: ["ConvertCSV (free)", "TableConvert (free)", "AutoCat CSV ⇄ JSON"],
    rows: [
      ["A tab-separated file", "Paste or file, with the delimiter as an input option", "Paste or upload; the tab is detected", "Open a .tsv or paste; the Tab delimiter is a field"],
      ["A semicolon file (Excel, European locale)", "An input option", "Detected automatically", "A field: Semicolon"],
      ["A pipe-delimited file", "An input option", "Detected automatically", "A field: Pipe"],
      ["Delimiter detection", "Chosen by you, not guessed", "Automatic, as its page says", "Automatic, or 5 delimiters chosen by hand"],
      ["Shapes of JSON output", "5 — objects, keyed, arrays, column arrays, template", "4 — objects, 2D arrays, column arrays, key-value", "1 — an array of objects keyed by the header"],
      ["A preview of the table", "Yes, as you build the output", "Yes — an editor with dedupe, transpose, sort and regex replace", "Yes, a table above the JSON"],
      ["Line endings in a CSV export", "An option", "—", "2 — CRLF for Excel, LF for Unix"],
      ["JSON back to a delimited file", "A separate page on the same site", "A separate page", "The same page, reversed"],
      ["Stated size cap", "No cap printed on the page", "No cap printed on the page", "None — the ceiling is the tab"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the rows go", "Their page", "The browser, as its page says", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where ConvertCSV and TableConvert are still the better tool",
    strength: [
      "ConvertCSV's output options go a long way past “an array of objects”: a template engine for any shape at all, nested objects from slashes in the header row, JSON Lines for a document store, and a field selector so the columns you do not need never appear. For a one-off migration into a schema somebody else defined, that is the difference between a converter and a script.",
      "TableConvert's editor is the part that earns the extra click: the file is parsed into a table you can see, empty rows and duplicates go, a regex replace fixes the dates, and the JSON updates as you work. Detecting a semicolon without being told is the small thing that makes the page feel like it knows what a European CSV is."
    ],
    limitsHead: "Where a delimiter conversion goes wrong",
    limits: [
      "Quoting is the case that breaks a converter, not the delimiter. A field that contains the delimiter — a semicolon inside an address, a tab inside a comment — must be quoted, and a file that was assembled by string concatenation rather than exported properly will not be. Before converting, look for a line with more fields than the header; the tool will either quote it correctly or shift every column after it.",
      "A tab is not always a delimiter. A TSV exported from a spreadsheet is one value per tab, but a pasted table from a chat window often carries a tab inside a cell, and a JSON Lines file looks like it has none at all. The preview is the check: if the column count is right for the first ten rows, the delimiter is right; if it drifts halfway down, the file is two files with different shapes."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "One delimiter field, a preview, and both directions.",
    tools: [
      ["CSV ⇄ JSON Converter", "Auto, comma, semicolon, tab or pipe; a table preview; CRLF or LF on the way out; both directions.", "Open /dev/csv-json-converter.html"],
      ["Paste Excel Cells to JSON", "When the input is cells copied out of a spreadsheet rather than a saved file.", "Open /dev/csv-json-converter.html"],
      ["JSON to CSV", "The other direction, for a JSON array that has to become a spreadsheet.", "Open /dev/csv-json-converter.html"],
      ["JSON Formatter", "Check the output parses, and read the line and column if it does not.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "A tab-separated file in three steps",
    steps: [
      ["Set the delimiter before the file", "Choose Tab for a .tsv, Semicolon for a file from Excel in a European locale, Pipe for a log export — or leave it on auto and let the parser count. If the preview shows one column, the delimiter is wrong, and no amount of conversion will fix it."],
      ["Check the header row", "The first row becomes the keys. A header with spaces, capitals or a trailing empty column produces keys that need renaming later, so clean it in the spreadsheet if the JSON is going to be read by code. Blank header cells become keys like “field5”, which nobody wants to explain in six months."],
      ["Copy or download, then parse the result", "The output is an array of objects, so a JSON validator is the last step: paste it in, and if it fails, the failure is a quote that the source data did not escape. Copy the JSON rather than the rendered table — a formatted table has lost the types."]
    ],
    stripTitle: "autocat · tsv to json · what leaves the tab",
    strip: [
      ["File sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Rows stored", "nothing — the tab holds them", "ok"],
      ["Delimiter detection", "auto, with a manual override", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Tabs, semicolons and pipes: the questions that come up",
    faq: [
      ["Why does my TSV open as one column?", "Because the converter was told the delimiter is a comma. A TSV separates fields with a tab character, so a comma-separated parser sees one field per line and puts the whole row in the first cell. Choosing Tab — or leaving detection on — is the entire fix, and the preview is how you know it worked."],
      ["How do I know whether a CSV uses semicolons?", "Open it in a text editor rather than a spreadsheet: the first line will show the separator. A file exported by Excel in a locale where the decimal separator is a comma writes semicolons instead, so “1,5;3,2” is two numbers and “1.5,3.2” is also two. The decimal comma is why the field separator moved."],
      ["Is TSV better than CSV?", "It is more robust for text and worse for spreadsheets. A tab almost never appears inside a field, so quoting is rarer; but tabs are invisible, get eaten by some editors and terminals, and Excel will happily join everything into one column if you double-click the file. For machine-to-machine, TSV; for a human with Excel, CSV."],
      ["What happens to quotes and newlines inside a field?", "They must be quoted, and the converter has to honour the quotes. A field with a newline inside it is a record that spans two lines, which is why counting lines is not counting rows. ConvertCSV's page states that it handles quoted values; the safe check anywhere is a field you know contains a comma — if it survived, quoting works."],
      ["Can I convert JSON back to a tab-separated file?", "Yes, on the same page: the converter runs in both directions, and the output CSV can be written with CRLF for Excel or LF for Unix. Nested JSON has no natural tabular form, so the fields are flattened with dots — a decision worth knowing before the file reaches somebody else's import."],
      ["Does the file get uploaded?", "On this page, no: the file is read with the browser's File API and parsed in the tab, which is why it keeps working with the network off. TableConvert's page says its data stays in the browser too, and ConvertCSV's does not make that claim on the page read — so if the file is customer data, either check the network tab or use the page that states it."]
    ],
    sources: [
      ["ConvertCSV — CSV to JSON: five JSON shapes, a template engine, input and output options", "https://www.convertcsv.com/tsv-to-json.htm"],
      ["TableConvert — CSV to JSON: paste or upload, comma/tab/semicolon/pipe detected, an editor, four output shapes", "https://tableconvert.com/csv-to-json"],
      ["AutoCat — CSV ⇄ JSON converter (the tool this page links)", "https://autocatsol.com/dev/csv-json-converter.html"]
    ],
    finePrint: "Both converter pages were read on 12 December 2026. Neither prints a file-size cap, so none is claimed. On that date convertcsv.com's tsv-to-json address served its CSV to JSON page rather than a TSV-specific one, and tableconvert.com's tsv-to-json address returned 404 — the delimiter is a setting on both sites rather than a page of its own, which is why the links above point at the CSV pages. AutoCat's column describes the converter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jwt-bearer-token",
    key: "jwt.io & token.dev",
    title: "Paste a Token With “Bearer” Still on the Front",
    desc: "Decode a JWT copied straight out of an Authorization header, with the Bearer prefix, quotes and line breaks handled — and no signing key asked for, because nothing is verified.",
    keywords: "decode bearer token, bearer token decoder, authorization header jwt, jwt from authorization header, bearer prefix jwt, paste a jwt with bearer, bearer token meaning",
    eyebrow: "Alternatives · Bearer tokens",
    h1: "The first six characters are not part of the token",
    lede: "An Authorization header reads “Bearer eyJhbGciOi…”, so the moment somebody copies it out of a log or a browser tab, the token arrives with an auth scheme stuck to the front, sometimes with quotes around it and sometimes with a newline in the middle. RFC 6750 defines that shape precisely — credentials are the word Bearer, a space, then the token — and every debugger that expects three base64url segments separated by dots will reject it. jwt.io decodes, verifies and generates, and asks for the secret if you want the signature checked; token.dev does the same with a signing-key field and its own warning about using site keys. AutoCat's decoder strips the prefix, the quotes and the line breaks, reads the header and the claims, and never asks for a key because it never verifies anything.",
    badges: ["Bearer stripped", "No key asked for", "Nothing verified"],
    verdictHead: "Decoding is not verification, and a page that says otherwise is the bug.",
    verdict: [
      "<b>jwt.io</b> is the reference debugger: paste a token and read the header and payload, then optionally paste the secret to see “Signature Verified”. That verification is a real service when the key is a throwaway test key, and a real hazard when the key is the one in production — the field is on the page, and the page is on the internet.",
      "<b>token.dev</b> does the same job with a cleaner surface and says the quiet part out loud: a signing key field, a warning not to use its keys in your application, and generation as well as decoding. If you need to mint a test token, it is the faster of the two.",
      "<b>AutoCat</b> is the read-only chair: header in plain sight, claims with exp, nbf and iat turned into dates and states, an “At” field to evaluate a token as of a moment during an incident, nested claims opened as JSON, and a statement on the page that a decoded token proves nothing about who issued it."
    ],
    cols: ["jwt.io (free)", "token.dev (free)", "AutoCat JWT decoder"],
    rows: [
      ["A paste that starts with “Bearer ”", "Not stated on its page", "Not stated on its page", "Stripped, with the quotes and line breaks — 3 things a paste fails on"],
      ["Decodes the payload", "Yes", "Yes", "Yes — and the header's alg and kid"],
      ["Verifies the signature", "Yes — enter the secret used to sign it", "Yes — a signing-key field", "No, and the page says so"],
      ["Generates a token", "Yes", "Yes — provide the header, payload and signature", "No"],
      ["Where the key goes", "Into their page, if you verify", "Into their page — its own warning says not to reuse site keys", "Nowhere: there is no key field"],
      ["exp, nbf and iat in plain language", "Timestamps", "Timestamps", "A date and a state per claim: valid for 41 minutes, expired 2 hours ago"],
      ["Evaluate at another moment", "No", "No", "Yes — an “At” field for incident work"],
      ["Nested claims (realm_access, resource_access)", "In the JSON", "In the JSON", "Opened as JSON, with a copy button"],
      ["An encrypted token (JWE)", "—", "—", "Header only, stated: 5 parts, payload unreadable"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the token goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where jwt.io and token.dev are still the better tool",
    strength: [
      "jwt.io verifies, and that is not a small thing: a token that decodes perfectly can still be forged, expired or issued to somebody else, and the only way to know is to check the signature against the key. For a test key it is a one-second check, and its generator makes the matching token to check against.",
      "token.dev is the better-built page of the two for everyday use: the header, payload and signature are separate panes you can edit, generation is a first-class feature rather than a debugger's side effect, and its warning about site keys is the sort of thing a security reviewer wants to see printed rather than buried in a policy."
    ],
    limitsHead: "What decoding a token does not tell you",
    limits: [
      "A JWT is signed, not encrypted, and base64url is an encoding rather than a cipher: anyone holding the token — a proxy log, a crash report, the browser's history — can read every claim. RFC 6750 is blunt about what bearing a token means: any party in possession of it can use it exactly as the legitimate holder can, without proving possession of a key. So a token pasted into a website has been handed to that website.",
      "Verification needs a key, and a key typed into a web page is a key on somebody else's server. The safe order is: decode where you need to read, verify where the key already lives — a test script, a local command, the service that issued it — and never paste a production signing secret into a decoder to save a minute."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Header, claims and dates — and no key field at all.",
    tools: [
      ["JWT Decoder", "Bearer, quotes and newlines stripped; exp, nbf and iat as dates and states; an “At” field; nested claims as JSON.", "Open /dev/jwt-decoder.html"],
      ["JWT Expiration Check", "The one question behind most of these pastes: is this token still valid, and for how much longer.", "Open /dev/jwt-decoder.html"],
      ["Base64 & URL", "The segments themselves, if the claim you need is base64url rather than JSON.", "Open /dev/base64-url.html"],
      ["Unix Timestamp", "An exp value converted by hand, when the token is not the only thing you are reading.", "Open /dev/timestamp-converter.html"]
    ],
    stepsHead: "A Bearer token in three steps",
    steps: [
      ["Paste the header value as it is", "The whole value, prefix and quotes included — the page strips “Bearer ”, surrounding quotes and stray line breaks, which are the three reasons a paste fails elsewhere. A token split across two lines by a terminal is the same token once the breaks go."],
      ["Read the header before the claims", "alg tells you what the signature is and kid tells you which key signed it; alg “none” means there is no signature at all, and a token claiming that is a token anyone can forge. Then read the claims table: who issued it, about whom, for which audience, and when it stops being valid."],
      ["Set the moment if you are debugging", "An exp date answers “is it valid now”; an incident usually asks “was it valid then”. Type the ISO timestamp of the failure into “At” and every expiry verdict is recomputed as of that moment — which is how you tell an expired token from a clock skew of ninety seconds."]
    ],
    stripTitle: "autocat · bearer token · what leaves the tab",
    strip: [
      ["Token sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Signing key asked for", "no — nothing is verified", "ok"],
      ["Token stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Bearer tokens: the questions that come up",
    faq: [
      ["What does “Bearer” mean in front of a token?", "It is the authentication scheme, not part of the credential. RFC 6750 defines an Authorization header as the word Bearer, a space, then the token — so “Bearer eyJ…” is a header value, and “eyJ…” is the token. A debugger that expects the token alone will reject the prefix, which is the single most common reason a paste fails."],
      ["Why is my token rejected as malformed?", "Three usual causes, in order: the Bearer prefix still attached, quotes from a copied log line around the value, and a newline in the middle from a wrapped terminal. The fourth is a token that is not a JWT at all — an opaque access token looks nothing like three base64url segments and no decoder can read it, because there is nothing inside to read."],
      ["Is it safe to paste a JWT into a website?", "A JWT is a password until it expires, and pasting it gives a copy to the site. Decoding happens in the browser on all three pages compared here, so the network tab shows whether anything was sent — but the page's own script is the page's own script. Use a test token when you can, and treat a live one as exposed the moment it leaves your notes."],
      ["Can I read the claims without the secret?", "Yes. The payload is base64url-encoded JSON, not encrypted, so anyone with the token can read every claim: the user identifier, the roles, the expiry. That is why a JWT must never carry a password or a national ID number, and why a JWE — five parts instead of three — exists for the cases where the claims themselves are the secret."],
      ["Why does the token say it is valid when the server rejects it?", "Because decoding is not verification, and validity on the page is only arithmetic on exp. A server also checks the signature, the issuer, the audience, the not-before time and its own clock — and a token that is one second inside its expiry on your machine can be outside it on a server whose clock is ninety seconds ahead. The “At” field exists to make that visible."],
      ["What is the difference between a JWT and a Bearer token?", "A JWT is a format; Bearer is a way of presenting it. A Bearer token can be a JWT or an opaque string the server looks up, and a JWT can be presented as a Bearer token or in a cookie. RFC 6750's definition of bearing is about possession: whoever holds it can use it, which is why it is called a bearer credential rather than an identity."]
    ],
    sources: [
      ["jwt.io — JWT Debugger: decode, verify and generate; a secret field for signature verification", "https://jwt.io/"],
      ["token.dev — JWT Debugger: decode or generate, a signing-key field, and its warning about site keys", "https://token.dev/"],
      ["RFC 6750 §2.1 — credentials = “Bearer” 1*SP b64token, and the Authorization header example", "https://www.rfc-editor.org/rfc/rfc6750.html"],
      ["RFC 6750 §1.2 — a bearer token is one that any party in possession of it can use", "https://www.rfc-editor.org/rfc/rfc6750.html#section-1.2"],
      ["AutoCat — JWT decoder (the tool this page links)", "https://autocatsol.com/dev/jwt-decoder.html"]
    ],
    finePrint: "Both debuggers and both RFC sections were read on 12 December 2026. Neither debugger states whether it strips a Bearer prefix, so neither is claimed to; both ask for a key only when their verification feature is used, which is what their pages print. The b64token grammar and the definition of a bearer credential are quoted from RFC 6750, a published standard rather than a vendor's claim. AutoCat's column describes the decoder on this site, which is free, needs no account, verifies nothing and stores nothing."
  }
];

module.exports = { THIRTEENTH_A };
