/* =====================================================================
   /alternatives/ batch seven, part two — five more jobs: the Markdown that
   has to become a finished HTML page, the megabytes that are not always
   1,024, the maintenance calories behind a TDEE, the shade ladder built
   from one brand colour, and the contact card that goes behind a QR code.

   Numbers read on LAST_CHECKED from the vendors' own pages: MarkdownToHTML
   (paste, render, download the HTML; stylesheets and settings still listed
   as "coming soon"), StackEdit (free, in-browser, syncs to Google Drive,
   Dropbox and GitHub, publishes to Blogger, WordPress and Zendesk),
   UnitConverters.net (MB = 10^6 bytes, GB = 10^9 bytes, and the IEC's
   mebibyte at 1024^2), TDEE Calculator at tdeecalculator.net (TDEE from
   BMR × activity, plus BMI and macros), Calculator.net's TDEE page
   (Mifflin-St Jeor and Katch-McArdle, body fat field, exercise bands,
   the thermic effect of food around 10%), Coolors' pricing page (free: up
   to 5 colours a palette, 10K+ schemes, 1 project and 1 collection; Pro
   unlocks up to 10 colours, 10M schemes, unlimited saving, shade/tone/hue
   variations and the contrast check), ColorHexa (free conversions and
   schemes for one hex), and the QR vendors: qr-code-generator.com (14 days
   free, Starter 2 dynamic codes and 10,000 scans, 22 QR types) and
   QR TIGER (free plan: three dynamic codes with limited scans; vCard QR
   listed among the paid features).
   ===================================================================== */
"use strict";

const SEVENTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "markdown-to-html-converter",
    key: "MarkdownToHTML & StackEdit",
    title: "Markdown to HTML — a Finished Page You Can Keep",
    desc: "Convert Markdown into a complete HTML file with escaped raw HTML and a preview beside the source — beside a converter that asks what CSS you want next and an editor that syncs to your Drive.",
    keywords: "markdown to html converter, md to html, markdown file to html page, markdowntohtml alternative, convert readme to html, markdown export html, static page from markdown",
    eyebrow: "Alternatives · Markdown to HTML",
    h1: "From a .md file to a page you can open, without a build step",
    lede: "Markdown to HTML is the last step of a small job: a README that should be a page, a note that has to become something a colleague can open, a changelog that goes on a site. MarkdownToHTML is the converter people find first — paste on the left, HTML on the right, copy or download — and it is free. StackEdit is the editor for people who write in Markdown every day, with sync to Drive, Dropbox and GitHub. AutoCat's Markdown page is the third shape: source and rendered page side by side, with an export that escapes raw HTML and filters link schemes instead of passing whatever was pasted straight through.",
    badges: ["Full HTML page", "Escaped export", "No account"],
    verdictHead: "All three turn Markdown into HTML. The difference is what ends up in the file.",
    verdict: [
      "<b>MarkdownToHTML</b> is the plainest version of the job: paste, read the render, then copy or download the HTML. Free, no account, and its page lists saving stylesheets and editing the conversion settings as features still to come, which tells you how much of the output is currently fixed for you.",
      "<b>StackEdit</b> is a full editor rather than a converter: Markdown Extra, GFM and CommonMark switchable per feature, LaTeX, scroll sync, and files that sync to Google Drive, Dropbox and GitHub or publish to Blogger, WordPress and Zendesk. It works offline once loaded. It is the better tool for a long document that lives in a repository; it is a heavier way to convert one file.",
      "<b>AutoCat</b> is the middle: write or paste Markdown, read the rendered page beside it, then copy clean HTML or download a finished page. Raw HTML inside the Markdown is escaped rather than trusted, and link schemes are filtered, so the output is safe to put on a site without reading every tag first."
    ],
    cols: ["MarkdownToHTML (free)", "StackEdit (free)", "AutoCat Markdown preview"],
    rows: [
      ["Panes on screen", "2", "2", "2"],
      ["Paste Markdown and read the render", "Yes, two panes", "Yes, with scroll sync", "Yes, two panes"],
      ["Copy the resulting HTML", "Yes", "Yes, from the export menu", "Yes"],
      ["Download a complete page", "Yes, the HTML", "No — export is a copy or a publish", "Yes, a finished page"],
      ["Raw HTML inside the Markdown", "Passed through", "Depends on the flavour setting", "Escaped, so it prints as text"],
      ["Markdown flavours offered", "Standard Markdown", "3: GFM, Markdown Extra and CommonMark", "CommonMark-style with the usual extensions"],
      ["Tables, task lists, code fences", "Yes", "Yes, GFM", "Yes"],
      ["LaTeX or maths", "No", "Yes", "No"],
      ["Sync to Drive, Dropbox or GitHub", "No", "Yes, 3 storage providers when signed in", "No"],
      ["Account or sign-up", "Not required", "For sync; writing offline does not need one", "Never asked"],
      ["Where the document goes", "Their page", "Your Drive, Dropbox or GitHub, if you connect one", "Your tab"],
      ["Cost", "Free", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where MarkdownToHTML and StackEdit are still the better tool",
    strength: [
      "StackEdit is a real writing environment: a long document, a table of contents from the headings, maths, comments, and a repository behind it. If the Markdown is going to be edited for months rather than converted once, the sync is the feature that matters, and this page has no answer to it.",
      "MarkdownToHTML keeps the converter honest and minimal. It reads standard Markdown, shows the render, and gives you the HTML — useful when you want to see what a given dialect does to a table or a reference link without a settings panel in the way, and its cheatsheet beside the box is a quick way to check a syntax."
    ],
    limitsHead: "What a converted page still needs",
    limits: [
      "Markdown has many dialects. A table that renders here and a table that renders in a README may differ in whether the pipes need spaces, and footnotes, definition lists and attribute syntax are extensions that a converter may or may not implement. The page's FAQ names the ones it handles rather than claiming CommonMark and leaving the difference to surprise you.",
      "Exporting HTML from Markdown means trusting whatever was in the Markdown. A converter that passes raw HTML through will emit a script tag if the file contains one; that is fine for your own notes and is the way a pasted snippet becomes a problem on a public page. The export here escapes raw HTML and allows only a filtered set of link schemes, so the output is text-first.",
      "And the CSS does not travel. The HTML is structure; without a stylesheet it is a plain document with default margins. That is the honest state of a converted page, and it is why the finished file here includes a small readable style rather than pretending the browser will supply one."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Write, render, and take the page with you.",
    tools: [
      ["Markdown Preview", "Live editor with a rendered pane, tables, task lists and code fences, and an export that escapes raw HTML — nothing uploaded.", "Open /dev/markdown-preview.html"],
      ["Word Counter", "When the length of the prose matters as much as the markup.", "Open /dev/word-counter.html"],
      ["Diff Checker", "When two revisions of the same .md file need comparing.", "Open /dev/diff-checker.html"],
      ["Base64 & URL Encoder", "When the HTML has to be embedded in a string, a header or a data URI.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Paste the Markdown, or open a .txt", "The source pane takes a pasted document or a text file from disk. Nothing is uploaded: the page parses what is in the tab, so a draft that is not ready to be seen stays where it is."],
      ["Read the render beside the source", "Tables, task lists and fenced code render as they will in the exported page. What looks wrong here will look wrong there, which is the point of converting in front of the result rather than after it."],
      ["Export the page", "Copy the HTML for a template, or download a complete page with its style. Raw HTML in the source is escaped rather than trusted, so the export says what the document said instead of running it."]
    ],
    stripTitle: "autocat · markdown preview · what leaves the tab",
    strip: [
      ["Document sent anywhere", "0", "ok"],
      ["Raw HTML in the export", "escaped", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Full page download", "yes", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Markdown to HTML, the questions that come up",
    faq: [
      ["What is the difference between Markdown and HTML?", "Markdown is a shorthand for the structure HTML describes: # Heading becomes h1, a blank line becomes a paragraph, asterisks become emphasis. Converting is expanding that shorthand into tags. Markdown is for writing, HTML is for the browser, and a converter is the step between them."],
      ["Which Markdown flavours does this page understand?", "CommonMark-style Markdown with the extensions people actually use: tables, task lists, fenced code blocks with a language hint, block quotes, nested lists and inline code. Footnotes and definition lists are not rendered. StackEdit handles more flavours and maths if the document needs them."],
      ["Why would I download a whole page instead of copying the HTML?", "Because a copied fragment needs somewhere to live. A downloaded page has a doctype, a charset, a title and a small stylesheet, so it opens in a browser and looks like a document rather than a wall of default Times New Roman. Copying is for pasting into an existing template."],
      ["Is it safe to convert Markdown that someone else wrote?", "Only if the converter does not pass raw HTML through. Markdown allows embedded HTML by design, so a file can carry a script tag inside what looks like prose. This page escapes raw HTML and filters link schemes on export, which means a hostile file prints as text instead of running."],
      ["Can I convert without an account and without uploading the file?", "Yes here, and that is the point of the page. MarkdownToHTML also converts without an account, though the document goes to its page. StackEdit can write and convert offline, and it asks for an account only when you connect a Drive, Dropbox or GitHub repository for sync."]
    ],
    sources: [
      ["MarkdownToHTML — paste, render, download; stylesheets and settings still \"coming soon\"", "https://markdowntohtml.com/"],
      ["StackEdit — in-browser Markdown editor with Drive, Dropbox and GitHub sync", "https://stackedit.io/"],
      ["AutoCat — Markdown Preview (the tool this page links)", "https://autocatsol.com/dev/markdown-preview.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither publishes a size cap on the document you may convert, so none is claimed here; StackEdit's sync features need a connected account for the storage you choose. AutoCat's column describes the Markdown page on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mb-to-gb-converter",
    key: "UnitConverters.net",
    title: "MB to GB Converter — Decimal or Binary, Named on the Row",
    desc: "Convert megabytes to gigabytes and be told which gigabyte the answer used: 1,000,000,000 bytes or 1,048,576 kilobytes, with both columns on one screen and the difference spelled out.",
    keywords: "mb to gb converter, megabytes to gigabytes, 1 gb in mb, gb vs gib, decimal vs binary units, storage size converter, data size calculator",
    eyebrow: "Alternatives · Data size",
    h1: "1 GB is 1,000 MB or 1,024 MB — the page should say which",
    lede: "The megabyte question has two right answers. A drive maker's gigabyte is 1,000,000,000 bytes; an operating system's gibibyte is 1,073,741,824, and the labels have been mixed for thirty years. UnitConverters.net handles it properly on a page per pair — its MB to GB page defines the megabyte as 10^6 bytes, the gigabyte as 10^9, and names the IEC's mebibyte as the 1024^2 unit. What it does not do is show both at once. AutoCat's converter puts the decimal and the binary column side by side on one screen, so the 7% difference is visible rather than a footnote.",
    badges: ["Decimal and binary", "Both columns at once", "No account"],
    verdictHead: "One page per pair, or one page per ambiguity — the second is the one this question needs.",
    verdict: [
      "<b>UnitConverters.net</b> is the reference converter and does the definitions properly: the MB to GB page states that a megabyte is 10^6 bytes and a gigabyte 10^9, and explains that the IEC defined the mebibyte in 1998 because a base of 1024 was also in use. It is free, needs no account, and has a page for every pair you might want, which is exactly what makes converting 1 GB into MB a two-page job.",
      "<b>AutoCat</b> is one page for the whole data-size category: B, KB, MB, GB and TB in decimal and binary at the same time, both directions, as you type. The row labels say which standard each column follows, so a 500 GB drive that shows 465 GB in the OS is explained rather than surprising.",
      "The difference between the two sites is not accuracy — both convert exactly — but how quickly the ambiguity is put in front of you. On a page per pair it is a note under the definitions; on a two-column page it is the answer itself, and a reader who only needed 1 GB in MB leaves with both numbers whether they asked for one or not."
    ],
    cols: ["UnitConverters.net (free)", "AutoCat unit converter"],
    rows: [
      ["Megabyte defined as", "10^6 bytes (1,000,000)", "Both: 10^6 and 2^20, labelled"],
      ["Gigabyte defined as", "10^9 bytes (1,000,000,000)", "Both: 10^9 and 2^30, labelled"],
      ["Names the IEC mebibyte", "Yes, in the definition notes", "Yes, GiB beside GB"],
      ["Both standards on one screen", "No — a page per pair", "Yes, side by side"],
      ["Convert in both directions", "Yes, with a swap button", "Yes, as you type"],
      ["Which unit the answer is in", "One, named above the box", "Both, named on each row"],
      ["Account or sign-up", "Not required", "Never asked"],
      ["Where the number goes", "Their page", "Your tab"],
      ["Cost", "Free, ad-supported", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where UnitConverters.net is still the better tool",
    strength: [
      "Its depth is in the definitions beside the calculator, and that is genuinely useful: the page explains where the 1024 convention came from, why the IEC introduced mebi-, gibi- and tebi- in 1998, and how the units are used in practice today. AutoCat prints a factor and names the standard; UnitConverters.net writes the paragraph.",
      "It also covers pairs this page does not, from bits per second to obscure historical units, and cites the standard behind each one. When the question is definitional rather than arithmetic, it is the better page to read."
    ],
    limitsHead: "Where the two answers come from",
    limits: [
      "Operating systems are the inconsistency. Windows reports a 1 TB drive as 931 GB because it divides by 1024 and labels the result GB; macOS and most Linux tools switched to decimal and report 1 TB. Neither is lying; each is using a different unit with the same name, which is why the label matters more than the number.",
      "Networking and storage marketing both use decimal, because the bigger number sells. RAM uses binary, because memory is addressed in powers of two. A file of 4.7 GB on a DVD is decimal; the same file on a 4 GB RAM stick does not fit, because that 4 GB is 1024-based.",
      "And a converter cannot fix a mislabelled field. If a form asks for gigabytes and stores what you type, the unit is decided by the form. Convert, then write the unit into the field or the ticket, because the next person will assume the other one."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The data-size column, plus two pages where sizes turn into decisions.",
    tools: [
      ["Unit Converter", "Length, weight, temperature, area, volume, speed, time, data size and energy both ways, with decimal and binary data units side by side — nothing uploaded.", "Open /dev/unit-converter.html"],
      ["Image Compressor", "When the file has to fit a size limit rather than be converted.", "Open /dev/image-compressor.html"],
      ["Base64 & URL Encoder", "When a size grows because the bytes became text.", "Open /dev/base64-url.html"],
      ["Compound Interest Calculator", "When storage is bought per month and the growth is the question.", "Open /dev/compound-interest-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type the number once", "Enter the value in megabytes and both columns update: the decimal gigabyte and the binary gibibyte, each labelled with the standard it uses. No second page, no swap button."],
      ["Read the column whose label matches the sheet", "A drive spec is decimal; a Windows file size is binary; a RAM stick is binary; a network rate is decimal. Pick the column that matches where the number came from, not the one that gives the friendlier answer."],
      ["Keep the unit with the number", "Copy the value with its unit into the ticket or the form. The arithmetic is exact either way; what goes wrong later is a number that lost its unit on the way."]
    ],
    stripTitle: "autocat · unit converter · what leaves the tab",
    strip: [
      ["Number sent anywhere", "0", "ok"],
      ["Standards shown", "2", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Unit on every row", "yes", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "MB and GB, the questions that come up",
    faq: [
      ["Is 1 GB equal to 1,000 MB or 1,024 MB?", "Both are in use. In SI decimal units, 1 GB is 1,000 MB and a gigabyte is 1,000,000,000 bytes — that is what drive manufacturers, networks and the IEC's preferred units use. In binary units, 1 GiB is 1,024 MiB and 1,073,741,824 bytes — that is what Windows reports and what RAM is sold in, using the GB label. The page shows both columns so the answer comes with its unit."],
      ["Why does my 1 TB drive show 931 GB?", "Because the drive is 1,000,000,000,000 bytes, which is 1 TB in decimal, and Windows divides by 1,024 three times and labels the result GB. Do the division and you get about 931.3. Nothing is missing: the drive holds the bytes it was sold with, and the label on the number is the thing that differs."],
      ["What is a GiB?", "A gibibyte: 2^30 bytes, or 1,073,741,824. The IEC introduced the binary prefixes — kibi, mebi, gibi, tebi — in 1998 to separate them from the decimal ones, and the names have been slow to spread. GiB is the correct name for what Windows calls GB."],
      ["How many MB is a 4.7 GB DVD?", "4,700 MB in decimal, because the DVD figure is decimal: 4.7 × 1,000. In binary units the same disc is about 4,482 MiB. This is the pair of numbers that explains why a 4.7 GB video does not fit on a 4 GB memory stick — one label is decimal and the other is binary."],
      ["Does the converter round?", "It shows the exact factor and a rounded figure at a sensible number of decimals, because 1,024 MB is 1.024 GB exactly and 1,000 MB is 1 GB exactly, while a value like 700 MB is 0.7 GB decimal and about 0.683 GiB binary. For a size limit, round down rather than up — a file that is 0.999 GB does not fit a 1 GB cap measured in the other standard."]
    ],
    sources: [
      ["UnitConverters.net — Convert MB to GB, with the 10^6 and 10^9 definitions and the IEC note", "https://www.unitconverters.net/data-storage/mb-to-gb.htm"],
      ["UnitConverters.net — Convert GB to MB (the other direction)", "https://www.unitconverters.net/data-storage/gb-to-mb.htm"],
      ["AutoCat — Unit Converter (the tool this page links)", "https://autocatsol.com/dev/unit-converter.html"]
    ],
    finePrint: "The UnitConverters.net pages were read on 12 December 2026 and the definitions quoted are the ones printed there — 10^6 and 10^9 bytes, with the IEC's 1024-based prefixes named in the notes. AutoCat's column describes the unit converter on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tdee-calculator-no-account",
    key: "TDEE Calculator & Calculator.net",
    title: "TDEE Calculator — Maintenance Calories, No Account",
    desc: "Work out total daily energy expenditure from BMR and an activity level, then read the goal calories below maintenance — with Mifflin-St Jeor or Katch-McArdle, and nothing to sign up for.",
    keywords: "tdee calculator, maintenance calories calculator, how many calories do i burn a day, total daily energy expenditure, activity multiplier calories, calorie deficit from tdee, bmr to tdee",
    eyebrow: "Alternatives · TDEE",
    h1: "The number you need before any calorie goal: what you burn",
    lede: "Every calorie target starts from one figure — the energy you spend in a day — and every calculator estimates it the same way: a basal metabolic rate from height, weight, age and sex, multiplied by an activity factor. tdeecalculator.net is the page most people land on and it does the whole job with BMI and macros beside it; Calculator.net offers two BMR formulas and defines the activity bands in words. Both are free and neither asks for an account. AutoCat's page shows the same maths with the multiplier printed on every row, so the estimate is a method rather than a black box.",
    badges: ["BMR and TDEE", "Five activity levels", "No account"],
    verdictHead: "Two good calculators and one honest number: none of them knows your body, and the range is the answer.",
    verdict: [
      "<b>tdeecalculator.net</b> is the purpose-built one: TDEE from BMR times an activity multiplier, with BMI, BMR and a macro split on the same result page, and an optional body-fat field that switches the formula. Free, no account, and a long FAQ explaining where the formulas come from.",
      "<b>Calculator.net</b> offers the choice this page respects: Mifflin-St Jeor or Katch-McArdle, with body fat as an input for the second, and the exercise bands defined in words — 15–30 minutes of elevated heart rate, 45–120 minutes, two hours or more — which is the part most calculators leave as an unexplained dropdown.",
      "<b>AutoCat</b> prints the estimate as a range with the multiplier named: BMR, TDEE across five activity levels, and the daily calories that match six goals from a cut to a bulk. Metric or imperial, in the tab, with the formula on the page instead of behind it."
    ],
    cols: ["TDEE Calculator (free)", "Calculator.net (free)", "AutoCat BMI & calorie calculator"],
    rows: [
      ["BMR formula", "Mifflin-St Jeor, Katch-McArdle with body fat", "Mifflin-St Jeor or Katch-McArdle, your choice", "Mifflin-St Jeor"],
      ["Activity levels", "5", "5 bands, defined in words", "5, with the multiplier shown"],
      ["TDEE on the result", "Yes", "Yes", "Yes, per activity level"],
      ["Goal calories", "Cut, maintain, bulk", "Weight-loss and weight-gain targets", "6 goals, from cut to bulk"],
      ["Thermic effect of food accounted for", "—", "Around 10% of intake, explained", "Not modelled separately"],
      ["Activity bands defined by minutes", "—", "15–30, 45–120, 2 hours or more", "Multiplier printed per row"],
      ["BMI beside it", "Yes", "On a separate page", "Yes, with the healthy range"],
      ["Macros", "Yes, protein, carbs and fat grams", "No", "No — calories and BMI"],
      ["Body fat input", "Optional, switches the formula", "For Katch-McArdle", "No"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where your measurements go", "Their page", "Their page", "Your tab"],
      ["Cost", "Free, ad-supported", "Free, ad-supported", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where tdeecalculator.net and Calculator.net are still the better tool",
    strength: [
      "tdeecalculator.net gives the macro split alongside the calories, which is the next question after TDEE and the one a cut usually needs. Its body-fat field switches the BMR formula to Katch-McArdle, which is more accurate for a lean or a very heavy person than Mifflin-St Jeor, and it explains the choice.",
      "Calculator.net is the better teacher on the activity question. Defining the bands by minutes of elevated heart rate — 15–30, then 45–120, then two hours or more — turns an abstract multiplier into something you can answer honestly, and the page explains the thermic effect of food at roughly 10% of intake, which is where a lot of the estimate's error lives."
    ],
    limitsHead: "What a TDEE number cannot know",
    limits: [
      "The activity multiplier is the widest input in the whole formula. The gap between sedentary and very active is roughly a 40% difference in the result, and almost nobody can place themselves accurately; a person who walks 8,000 steps and lifts three times a week sits between two bands. That is why the estimate is a starting point and the scale over two to three weeks is the measurement.",
      "The formula is a population average. Mifflin-St Jeor predicts within about 10% for most people and misses by more for very muscular or very lean bodies, which is what Katch-McArdle with a real body-fat figure corrects. Without a body-fat measurement, the second formula is not available and the first is the honest option.",
      "And a deficit is not a straight line. Adaptive thermogenesis lowers expenditure as weight comes off, and a 500-calorie deficit at the start becomes a smaller one later at the same intake. Re-checking the number every few kilograms is the part no calculator can do for you."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The estimate, the range around it, and the pages that follow.",
    tools: [
      ["BMI & Calorie Calculator", "BMI with the healthy range, BMR, TDEE across five activity levels and daily calories for six goals — metric or imperial, nothing uploaded.", "Open /dev/bmi-calorie-calculator.html"],
      ["Percentage Calculator", "When the goal is expressed as a percentage of maintenance rather than in calories.", "Open /dev/percentage-calculator.html"],
      ["Date Calculator", "When the question is how long a deficit has to run to reach a goal.", "Open /dev/date-calculator.html"],
      ["Unit Converter", "When the measurements arrive in pounds and inches and the form wants kilograms.", "Open /dev/unit-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Enter the four numbers and the activity level", "Height, weight, age and sex give the basal rate; the activity level multiplies it. The page shows the multiplier on each row, so the difference between two levels is a number rather than a label."],
      ["Read the range, not the middle", "Five activity levels produce five TDEE figures. The honest reading is the band they span — usually a few hundred calories — and the line that matches a week you can describe honestly."],
      ["Set the goal against it", "Six goal rows show the daily calories for a cut, maintenance and a bulk. Subtract from maintenance rather than from the goal, and re-check after a couple of kilograms, because the estimate moves with the body."]
    ],
    stripTitle: "autocat · calorie calculator · what leaves the tab",
    strip: [
      ["Measurements sent anywhere", "0", "ok"],
      ["Activity multipliers shown", "5", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Formula on the page", "yes", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "TDEE, the questions that come up",
    faq: [
      ["What is TDEE?", "Total daily energy expenditure: the energy you spend in a day, including the calories you burn at rest, the energy used to digest food (roughly 10% of intake) and everything you do on your feet. It is estimated by taking a basal metabolic rate and multiplying it by an activity factor, which is why the activity answer matters more than the formula choice."],
      ["What is the difference between BMR and TDEE?", "BMR is what you would burn lying still in a temperate room with an empty digestive system — the cost of keeping the body running. TDEE is that figure plus movement and digestion, so it is always larger: usually 1.2× for a desk-bound day up to about 1.9× for a physically demanding job plus training. A calorie target is set against TDEE, not BMR."],
      ["Which formula is better, Mifflin-St Jeor or Katch-McArdle?", "Mifflin-St Jeor needs height, weight, age and sex and is within about 10% for most people. Katch-McArdle needs body fat percentage and is more accurate for very lean or very muscular bodies, where the first formula underestimates. If you do not have a real body-fat measurement, the first is the honest choice."],
      ["How accurate is a TDEE calculator?", "Closer than a guess and not a measurement. The formula is a population average and the activity multiplier is self-reported, so the real figure can sit a few hundred calories either side. The practical test is two to three weeks at a known intake with a consistent weigh-in: if weight is flat, that intake is maintenance for you, whatever the calculator said."],
      ["How big a deficit should I use?", "A commonly used starting point is 10–20% below maintenance, which is about 200–500 calories for most adults, and slower is easier to hold. Larger deficits lose weight faster and cost muscle and adherence; a number the calculator prints is a target, not a prescription, and a clinician is the right person for anything medical."]
    ],
    sources: [
      ["TDEE Calculator — TDEE from BMR and activity, with BMI and macros", "https://tdeecalculator.net/"],
      ["Calculator.net — TDEE Calculator (Mifflin-St Jeor, Katch-McArdle, exercise bands)", "https://www.calculator.net/tdee-calculator.html"],
      ["AutoCat — BMI & Calorie Calculator (the tool this page links)", "https://autocatsol.com/dev/bmi-calorie-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026; the formulas and activity bands quoted are the ones each prints. Neither asks for an account and neither publishes a cap, so none is claimed. AutoCat's column describes the calculator on this site, which is free and is an estimate rather than medical advice."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "color-shades-generator",
    key: "Coolors & ColorHexa",
    title: "Colour Shades Generator — a Ladder From One Hex",
    desc: "Build a tint and shade ladder from a single brand colour, copy the eleven steps as CSS, and check each one for WCAG contrast — beside a palette site that puts its shade view behind Pro.",
    keywords: "color shades generator, tints and shades generator, brand color palette, lighter and darker shades of a color, hex shade generator, color palette from one color, shade ladder css",
    eyebrow: "Alternatives · Colour shades",
    h1: "One brand colour, eleven usable steps, and a contrast verdict on each",
    lede: "A design system needs shades, not colours: the same brand blue at eleven lightnesses for hover, borders, backgrounds and disabled states. Coolors is the palette site everyone uses, and its free plan is real — palettes of up to five colours, 10,000+ ready schemes, one project and one collection — while the shade, tone and hue variations and unlimited saving sit in Pro. ColorHexa gives the full conversion and a tint ladder for one hex, free. AutoCat's colour page is the small version of the same job: a hex in, an eleven-step palette out, each step with its WCAG contrast against black and white.",
    badges: ["11 steps", "CSS copy", "WCAG AA and AAA"],
    verdictHead: "Two good colour sites, and the one job neither does in its free tier: a ladder you can paste.",
    verdict: [
      "<b>Coolors</b> is the fastest palette generator there is: press space for a new five-colour palette, lock the colours you like, and read the shades under Pro. Free covers palettes up to five colours, 10,000+ ready schemes and one project, so it is a fine place to find a combination and a limited place to build the eleven-step ramp a component library wants.",
      "<b>ColorHexa</b> is the reference page for one colour: hex, RGB, HSL, HSV, CMYK, CIE-LAB and XYZ, complementary and analogous schemes, and a ladder of lighter and darker versions of the same hex. Free, no account, and deeper than a palette tool on the conversions.",
      "<b>AutoCat</b> does the ladder and the accessibility check in one screen: type a hex, get an eleven-step palette from near-black to near-white on the same hue, copy any step as CSS, and read the WCAG contrast ratio of each against black and white — 4.5:1 for AA and 7:1 for AAA, with the verdict printed rather than implied."
    ],
    cols: ["Coolors (free)", "ColorHexa (free)", "AutoCat colour converter"],
    rows: [
      ["Palette from one colour", "Yes, up to 5 colours free", "Yes, schemes and a ladder", "Yes, 11 steps"],
      ["Shades, tones and hues of one hex", "Pro", "Yes, lighter and darker versions", "Yes, the 11-step ladder"],
      ["Number of palettes you can save", "1 project and 1 collection free; unlimited is Pro", "Nothing to save — no account", "Nothing to save — no account"],
      ["Ready-made schemes to browse", "10,000+ free, 10M+ on Pro", "Scheme families per colour", "—"],
      ["Conversion hex, RGB, HSL", "Yes", "Yes, plus HSV, CMYK, CIE-LAB and XYZ", "Yes, hex, RGB and HSL"],
      ["WCAG contrast verdict", "Pro", "Contrast against black and white on the page", "Yes, AA and AAA per step"],
      ["Copy as CSS", "Yes", "Yes, code blocks per format", "Yes, the variable line"],
      ["Account or sign-up", "Free account to save anything", "Not required", "Never asked"],
      ["Cost", "Free tier; Pro for saving and variations", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Coolors and ColorHexa are still the better tool",
    strength: [
      "Coolors is a discovery tool and better at it than this page will ever be: a whole palette generated in one keystroke, locked colours, a library of 10,000+ schemes to browse, and a Pro library ten times that. When the job is choosing a palette rather than deriving one, it is the faster and more inspiring page.",
      "ColorHexa goes far past hex, RGB and HSL into CMYK, CIE-LAB and XYZ, with the closest websafe colour and a description of the shade in words. If the colour has to go to print or match a physical swatch, those numbers are the ones a printer wants, and this page does not compute them."
    ],
    limitsHead: "What a ladder is for, and what it is not",
    limits: [
      "Even steps in lightness are not even steps in perceived difference. A ramp built by moving lightness in equal increments looks bunched at the dark end and washed out at the light end, because human vision is not linear in HSL. The ladder here is a starting grid; a designer's final scale usually adjusts the middle steps by eye or in OKLCH.",
      "Contrast is a property of a pair, not of a colour. A step with a 4.6:1 ratio against white passes AA for normal text and fails AAA; the same step against a light grey background drops below 4.5. The page prints the ratio against black and white, which covers most text use and not every surface.",
      "And a hex is not a colour space. Two screens show the same hex differently, and a shade that meets contrast on your monitor can sit differently on a phone at low brightness. For anything that ships, the ratio is the checkable part and the appearance still needs a look on a real device."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The ladder, the contrast verdict, and the pages it feeds.",
    tools: [
      ["Colour Converter", "HEX, RGB and HSL both ways as you type, an 11-step palette from the colour, and a WCAG AA/AAA contrast verdict — nothing uploaded.", "Open /dev/color-converter.html"],
      ["QR Code Generator", "When a brand colour has to survive a phone camera at low contrast.", "Open /dev/qr-generator.html"],
      ["Image Compressor", "When the design has to ship as an image rather than as CSS.", "Open /dev/image-compressor.html"],
      ["Markdown Preview", "When the palette is going into a style guide as a document.", "Open /dev/markdown-preview.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type or paste the hex", "HEX, RGB and HSL update together as you type, so a colour picked in one notation can be read in the other two without a second page. Nothing is sent anywhere."],
      ["Read the ladder", "Eleven steps run from near-black to near-white on the same hue, which is the rampa component library needs for borders, hovers, backgrounds and disabled states. Copy any step as a CSS value with one click."],
      ["Check the step against its surface", "Each step prints its WCAG ratio against black and white: 4.5:1 for AA and 7:1 for AAA on normal text. A step that fails both is a background, not a text colour, and the page says so before it ships."]
    ],
    stripTitle: "autocat · colour converter · what leaves the tab",
    strip: [
      ["Colour sent anywhere", "0", "ok"],
      ["Steps in the ladder", "11", "ok"],
      ["Contrast verdict", "AA and AAA", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Colour shades, the questions that come up",
    faq: [
      ["What is the difference between a tint, a shade and a tone?", "A tint adds white and makes the colour lighter; a shade adds black and makes it darker; a tone adds grey and mutes the saturation. A usable interface ladder usually mixes all three, because a pure tint of a saturated blue turns pastel while a tone keeps it recognisable."],
      ["How many shades do I need for a design system?", "Ten or eleven usable steps is the common range, one of them the base colour, with a few steps reserved for hover and pressed states. Fewer than about six and the border and background steps collide; more than a dozen and nobody remembers which token is which."],
      ["How is WCAG contrast calculated?", "From relative luminance: each channel is linearised, weighted 0.2126 red, 0.7152 green and 0.0722 blue, and the ratio is (lighter + 0.05) divided by (darker + 0.05). AA wants 4.5:1 for normal text and 3:1 for large text; AAA wants 7:1 and 4.5:1. The page computes it from the same formula and prints the verdict per step."],
      ["Can I make a colour palette without an account?", "Yes here and on ColorHexa. Coolors lets you generate palettes without an account, but saving a palette to a project or a collection needs a free account, and the shade and hue variations of a colour are part of Pro rather than the free plan."],
      ["Why does the same hex look different on my phone?", "Because a hex is a device value, not a colour appearance. Panels differ in gamut, white point and brightness, and the same #3b82f6 can read colder on one screen and lighter on another. The contrast ratio is the part you can rely on across devices; the look still needs checking on the device that matters."]
    ],
    sources: [
      ["Coolors — pricing: free palettes of up to 5 colours, 10K+ schemes, 1 project; shades and saving on Pro", "https://coolors.co/pricing"],
      ["ColorHexa — one hex with conversions, schemes and lighter/darker versions", "https://www.colorhexa.com/3b82f6"],
      ["W3C — WCAG 2.2, contrast minimum (1.4.3) and enhanced (1.4.6)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"],
      ["AutoCat — Colour Converter (the tool this page links)", "https://autocatsol.com/dev/color-converter.html"]
    ],
    finePrint: "Coolors' pricing page and the ColorHexa colour page were read on 12 December 2026; the free-plan limits and the Pro feature list are the ones Coolors prints, and no Pro price is quoted because its page shows none without a billing choice. AutoCat's column describes the colour converter on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vcard-qr-code-generator",
    key: "QR Code Generator & QR TIGER",
    title: "vCard QR Code — a Contact Card That Never Expires",
    desc: "Put your name, phone and email behind a QR code so a scan adds you to the address book — a static code made in the tab, beside a 14-day trial and a plan where vCard codes are paid.",
    keywords: "vcard qr code, contact qr code generator, digital business card qr, add to contacts qr code, vcard qr no signup, qr code for contact details, static contact qr",
    eyebrow: "Alternatives · vCard QR",
    h1: "A contact card behind a square, with nothing to renew",
    lede: "A vCard QR is the one QR code that does not need a destination: the card itself is encoded, so a scan offers to add the person to the address book with no page load and no server. That makes it the case where the dynamic model of the big QR companies is actively wrong — a code that stops working when a trial ends, on a business card that was already printed. qr-code-generator.com gives fourteen days free and then two dynamic codes on Starter; QR TIGER's free plan is three dynamic codes with limited scans and lists vCard codes among its paid features. AutoCat's QR page encodes the card in the tab and saves a PNG or an SVG that keeps working with the site gone.",
    badges: ["Static, no expiry", "PNG and SVG", "No account"],
    verdictHead: "A printed code outlives a trial. That is the whole argument on this page.",
    verdict: [
      "<b>qr-code-generator.com</b> is the polished one: 22 types of QR code, design and logo options, scan tracking and the ability to change the destination after printing — on a subscription that starts with fourteen days free and lands on a Starter plan of 2 dynamic codes and 10,000 scans. Its own pricing page says free static codes are everywhere, and the product it sells is the dynamic kind.",
      "<b>QR TIGER</b> runs a similar model with a different free tier: three dynamic QR codes with limited scans, then US$7 a month for unlimited static codes, 12 dynamic ones, unlimited scans and a list of paid features that includes the vCard code. For a conference badge, a static vCard is exactly the thing its free plan does not sell.",
      "<b>AutoCat</b> encodes the vCard payload itself — name, organisation, phone, email, website — into a static code in the tab, shows the byte count against the capacity of the chosen error-correction level, and downloads a PNG or an SVG. Nothing is registered, nothing expires, and the same file can go on a card, a slide and a signature."
    ],
    cols: ["QR Code Generator (free trial)", "QR TIGER (free plan)", "AutoCat QR generator"],
    rows: [
      ["vCard code on the free tier", "14 days, then paid", "Listed among the paid features", "Yes, static, no account"],
      ["Codes the free tier allows", "14-day trial; Starter 2 dynamic, 10,000 scans", "3 dynamic, limited scans", "No limit — each one is a file"],
      ["Expires when a trial ends", "Dynamic codes stop without a plan", "Dynamic codes stop without a plan", "Never — there is no service behind it"],
      ["Change the destination later", "Yes, that is what dynamic means", "Yes, on paid plans", "No — a static code is fixed, which is the point"],
      ["Scan tracking", "Yes", "Yes, on paid plans", "None, by design"],
      ["Logo and design options", "Yes", "Yes", "Error correction and size only"],
      ["Output formats", "PNG and vector on paid plans", "PNG, SVG and print formats", "PNG and SVG"],
      ["Account or sign-up", "Free account for the trial", "Free account for the free plan", "Never asked"],
      ["Cost", "Subscription after 14 days", "Free tier; US$7 a month for the first paid plan", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where the paid QR services are still the better tool",
    strength: [
      "Dynamic codes solve a real problem this page cannot: a code printed a thousand times that has to point somewhere else next month, with a scan count to prove the campaign worked. That is a service, not a file, and it is worth paying for when the code lives on packaging or a poster rather than on a card.",
      "The design work is theirs too — branded frames, logos in the middle, templates, bulk creation from a CSV — and QR TIGER's paid tiers add an API and a 5 MB file upload for the landing page behind the code. For a marketing team producing hundreds of codes, the tooling is the product."
    ],
    limitsHead: "What a static vCard code cannot do",
    limits: [
      "It cannot be edited. The card is inside the pattern, so changing a phone number means printing a new code — which is fine on a slide and expensive on a thousand business cards. That trade is the reason the paid services exist, and it is worth deciding before the code goes to print.",
      "It competes for space. A vCard with a name, organisation, two phone numbers, an email and a URL is a few hundred bytes, which is still well inside a version 3 or 4 code at a printable size, but the denser the pattern the more carefully it has to be printed. The page prints the byte count against the capacity so the size is chosen rather than guessed.",
      "And phone cameras are the client. A code with a low-contrast brand colour, a small quiet zone or a worn sticker will fail on some phones and not others. Static vCards are usually read by iOS and Android natively, which is the good news; the bad news is that a badly printed one fails identically everywhere."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The card, encoded in the tab, saved as a file.",
    tools: [
      ["QR Code Generator", "Links, text, Wi-Fi, email, SMS and contact cards, encoded in the browser with no image API and saved as PNG or SVG — nothing uploaded.", "Open /dev/qr-generator.html"],
      ["UTM Builder", "When the code should open a tagged landing page rather than a contact card.", "Open /dev/utm-builder.html"],
      ["Word Counter", "When the card's note field has to fit a limit.", "Open /dev/word-counter.html"],
      ["Colour Converter", "When the code's colours have to keep enough contrast to scan.", "Open /dev/color-converter.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Fill in the card", "Name, organisation, phone, email and website become a vCard payload. The page shows the byte count against the capacity of the error-correction level you pick, so a long job title does not push the pattern past a printable size."],
      ["Choose the correction level", "L, M, Q and H trade capacity for damage tolerance. A card on a badge that will be handled and pocketed wants Q or H; a card on a clean slide is fine at M."],
      ["Download the PNG or the SVG", "A PNG for a document or a signature, an SVG for a printer. The file is the code: there is no account to keep, no scan count to check, and nothing that stops working when a subscription does."]
    ],
    stripTitle: "autocat · qr generator · what leaves the tab",
    strip: [
      ["Card details sent anywhere", "0", "ok"],
      ["Expiry", "none", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Formats", "PNG and SVG", "ok"],
      ["Scan tracking", "none, by design", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "vCard QR codes, the questions that come up",
    faq: [
      ["What is a vCard QR code?", "A QR code whose payload is a vCard — the same text format a phone imports as a contact. Scanning it offers to add the name, phone number, email and organisation directly to the address book, with no page load and no server, because the card is inside the pattern rather than behind a link."],
      ["Do these codes expire?", "A static code does not: there is no service to expire, and the pattern decodes to the same card in ten years. A dynamic code from a subscription service usually stops redirecting when the plan lapses, which is why a printed card is a poor place for one."],
      ["Why would a QR company charge for a vCard code?", "Because their free tier is built around dynamic codes, which cost them bandwidth and tracking infrastructure, and a static vCard does not. QR TIGER lists the vCard code among its paid features and qr-code-generator.com sells the dynamic product; a static code made locally has no such cost, which is the difference this page is about."],
      ["How much data fits in a QR code?", "A version 40 code at the lowest error correction holds roughly 2,900 bytes, and the practical limit for a phone camera is far below that — a few hundred bytes stays comfortably scannable at a printable size. A vCard with name, organisation, two numbers, an email and a URL is typically a few hundred bytes, well inside that."],
      ["Can I change the phone number later without reprinting?", "Not with a static code. The card is encoded, so an edit means a new pattern and a new print. If the details change often, the usual answer is a short link in the code and a page you control behind it — which is a dynamic service by another name, and worth its subscription only if the code is printed in many places."]
    ],
    sources: [
      ["QR Code Generator — plans and pricing: 14 days free, Starter 2 dynamic codes and 10,000 scans", "https://www.qr-code-generator.com/pricing/"],
      ["QR TIGER — plans and pricing: free plan three dynamic codes, US$7 a month, vCard QR in the paid list", "https://www.qrcode-tiger.com/pricing"],
      ["AutoCat — QR Code Generator (the tool this page links)", "https://autocatsol.com/dev/qr-generator.html"]
    ],
    finePrint: "Both QR vendors' pricing pages were read on 12 December 2026 and the plan limits are the ones they print; the paid prices shown are theirs and move with their billing cycle. AutoCat's column describes the QR generator on this site, which is free, needs no account, and produces a static code with no service behind it."
  }
];

module.exports = { SEVENTH_B };
