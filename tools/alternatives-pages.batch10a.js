/* =====================================================================
   /alternatives/ batch ten, part one — five more jobs:

     · a JSON array turned into a CSV a spreadsheet can open
     · the percent change between two numbers, up or down
     · a height in centimetres and in feet and inches
     · how long a text takes to read, and to say out loud
     · the working days between two dates, holidays apart

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the vendor pages named in each sources block:
   TableConvert (free, no registration, files up to 10 MB, 30+ formats)
   and ConvertCSV (a free form, JSON arrays and JSON Lines, an optional
   header row, Excel output, and an API at ConvertCsv.io as a separate
   product); Calculator.net's percentage page (a change box inside the
   broader percentage calculator, percentage difference on its own
   formula) and Omni's percentage change calculator (100 × (final −
   initial) / |initial|, worked steps); Calculator.net's height converter
   (US to metric, metric to US, child height prediction beside it) and
   Omni's height converter (2.54 cm an inch, 30.48 cm a foot, every unit
   against every other); WordCounter.net (reading and speaking time in
   its Details panel, top-10 keyword density, the text auto-saved in the
   browser) and Omni's words-per-minute calculator (130 wpm speaking, 170
   to 240 reading); Calculator.net's day counter (working days, weekend
   days, US or custom holidays) and timeanddate's working days calculator
   (country holiday calendars).
   ===================================================================== */
"use strict";

const TENTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "json-to-csv-converter",
    key: "TableConvert & ConvertCSV",
    title: "Convert JSON to CSV Without Uploading the File or an API Key",
    desc: "Turn a JSON array into a CSV a spreadsheet will open — quoted commas, leading zeros and the header row handled — beside TableConvert's 10 MB free converter and ConvertCSV's JSON Lines box.",
    keywords: "convert json array to csv, convert json to csv online, json array to csv, json lines to csv, json to excel, json to spreadsheet, csv from api response",
    eyebrow: "Alternatives · JSON to CSV",
    h1: "A JSON array becomes a spreadsheet, and the file stays on your disk",
    lede: "The job looks like a formatting chore and is really a set of decisions: which array is the table, what happens to a cell that contains a comma, and whether an ID of <em>007</em> comes back as seven. TableConvert converts JSON to CSV in the browser with a table editor over the result and files up to 10 MB on the free tier; ConvertCSV takes a JSON array, a single object or a JSON Lines export and hands back CSV or Excel with the header row optional. Both are good at the shape of the job. AutoCat's CSV ⇄ JSON converter does it in your tab in both directions, detects the delimiter on the way back, and keeps 007 as text — which is the cell people notice.",
    badges: ["Both directions", "Four delimiters detected", "007 stays text"],
    verdictHead: "All three turn the same array into a table. They differ in what happens to the awkward cell.",
    verdict: [
      "<b>TableConvert</b> is the roomiest free converter: no registration, files up to 10 MB, a table editor over the parsed rows with deduplication, transposition, sorting and regex replace, and 30+ output formats. If the job is a one-off export that needs cleaning first, its editor is the reason to use it.",
      "<b>ConvertCSV</b> takes the shapes people actually paste: an array of objects, a single object, a single property holding an array, or JSON Lines from a Mongo export. The header row is a checkbox, the output can be CSV or Excel, and the API at ConvertCsv.io is a separate product for pipelines rather than a fence in front of the form.",
      "<b>AutoCat</b> reads an array of objects, prints the parsed rows as a table before you commit, and writes the CSV with quoted cells, a detected delimiter and number inference that refuses to turn 007 into 7. Nothing is posted, so a customer export never leaves the laptop."
    ],
    cols: ["TableConvert (free)", "ConvertCSV", "AutoCat CSV ⇄ JSON"],
    rows: [
      ["Where the JSON is parsed", "In the browser, as the page states", "In the browser", "In your tab"],
      ["Free file-size cap", "10 MB per file", "No cap published on the page", "No cap — the ceiling is tab memory"],
      ["Input shapes", "A JSON array, pasted or uploaded", "Array of objects, a single object, or JSON Lines", "An array of objects"],
      ["Header row", "Taken from the object keys", "Optional — it can be turned off", "Taken from the keys, always written"],
      ["Leading zeros", "Kept where the value is quoted", "Kept where the value is quoted", "Kept — 007 stays 007"],
      ["A cell with a comma", "Quoted in the output", "Quoted in the output", "Quoted — “1 Main St, Apt 2” survives intact"],
      ["Delimiter", "Comma, with quote and BOM settings", "Comma", "Comma, tab, semicolon or pipe — 4, detected"],
      ["Nested objects", "Parsed into the table where it can", "Dot notation for the first level", "—"],
      ["The other direction", "CSV to JSON in the same editor", "CSV to JSON on a sibling page", "Both, on one page"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No — the page loads its own scripts", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where TableConvert and ConvertCSV are still the better tool",
    strength: [
      "TableConvert's advantage is the table in the middle. A CSV built from a JSON array usually needs one thing fixed first — a duplicate row, a column split out, a size sorted the wrong way — and its editor does those without a second tool. The 10 MB allowance covers a year of orders, and the output formats run from Excel to SQL, which is the same array in whatever the next system reads.",
      "ConvertCSV is the more patient parser. JSON Lines is the shape an export actually arrives in, and a single object or a wrapper property is what a single-record API returns; both are named on the page instead of being left as an error message. Header-off output and an Excel file are small options that save a step, and its API is a real product rather than a demo of one."
    ],
    limitsHead: "Where the shape of the JSON decides the answer",
    limits: [
      "No converter can decide what a nested array means. An object inside an object has to become a column name, a flattened path or a second sheet, and each of those is a choice; a linked list of children cannot become one row per parent without a rule. ConvertCSV uses dot notation for the first level and TableConvert does what its editor allows; AutoCat takes the flat case and says so rather than guessing, which is why a nested array is the one input to check before trusting the file.",
      "The other trap is the spreadsheet, not the converter. Excel on a Korean or European Windows install expects a byte-order mark and often a semicolon, and a CSV without them arrives as one column of text. A quoted 007 survives; an unquoted one is a number in a numeric column and loses its zeros. These are the failures people blame on the converter, and they are decisions made in the seconds after the download."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, plus the two pages that find what is wrong with the JSON on the way in.",
    tools: [
      ["CSV ⇄ JSON Converter", "JSON to CSV and CSV to JSON, quoted commas, four delimiters detected, a table preview and a download.", "Open /dev/csv-json-converter.html"],
      ["JSON Formatter & Validator", "Format, validate or minify the payload first, with the line and column of the error it found.", "Open /dev/json-formatter.html"],
      ["JSON Diff", "Two versions of the same export, compared word by word, so a missing field shows up before the CSV does.", "Open /dev/diff-checker.html"],
      ["Word Counter", "Count the rows and characters in a pasted export when the file is too large to eyeball.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "A JSON array to CSV in three steps",
    steps: [
      ["Paste the array", "Drop in the array of objects, or the JSON Lines export; the page reads it in the tab and shows the parsed rows as a table. A syntax error stops it with the line named rather than producing half a file."],
      ["Check the headers and the awkward cells", "The header row comes from the object keys. Look at the ID column: a value that begins with a zero should still begin with it, and a cell holding a comma should be wearing quotes in the download."],
      ["Download, then open it once", "The .csv downloads from the tab. Open it in the spreadsheet that will use it before sending it on — the delimiter and the encoding are the two things that differ between Excel on one machine and Excel on another."]
    ],
    stripTitle: "autocat · json to csv · what leaves the tab",
    strip: [
      ["JSON sent anywhere", "0", "ok"],
      ["Account or API key", "not asked", "ok"],
      ["Rows kept between visits", "nothing", "ok"],
      ["Delimiter", "detected, then named", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "JSON to CSV: the questions that come up",
    faq: [
      ["Why did my 007 turn into 7?", "Because the spreadsheet read the cell as a number. A CSV has no types, so 007 and 7 are the same three characters apart from a leading zero that a numeric column is entitled to drop. Quoting the cell keeps it as text; so does keeping the column as text when the file is imported. This is the first thing to check in a customer ID, a postcode or a phone number."],
      ["Can it convert JSON Lines, one object per line?", "ConvertCSV handles that shape directly and calls it JSON Lines or MongoDB format. AutoCat expects one JSON value, which can be an array of objects; an export with one object per line has to be wrapped in brackets and given commas between the records first, which the JSON formatter can do without uploading anything."],
      ["What happens to an object inside an object?", "It becomes a naming decision. Dot notation flattens it into customer.city; a separate sheet keeps the nesting; ignoring it drops the field. No converter is wrong here, but each answer produces a different file, so check the columns after the conversion rather than the row count."],
      ["Why does Excel show the whole file in one column?", "The delimiter. Excel decides which separator to use from the machine's regional settings, so a comma-separated file opens as one column on a computer set to a semicolon list. Either save with a semicolon, or use Excel's Data → From Text/CSV and name the delimiter. The byte-order mark in the file is the other half of the same problem, in the other direction."],
      ["Is a JSON array of arrays supported?", "Not here, and not everywhere. An array of arrays has no keys, so the header row cannot be derived; some converters invent column letters for it. If the file is an array of arrays, add the header line by hand or turn the rows into objects before converting."],
      ["Is my data uploaded when I convert it here?", "No. The file is read with the File API or pasted into the page and parsed by the script already loaded, so nothing is posted — the network panel stays quiet while you work. That matters most for the exports this page is used on: customer lists, order rows and anything with a phone number in it."]
    ],
    sources: [
      ["TableConvert — JSON array to CSV: free, no registration, files up to 10 MB, an editor and 30+ formats", "https://tableconvert.com/json-to-csv"],
      ["ConvertCSV — JSON to CSV: arrays, single objects and JSON Lines, an optional header row, Excel output", "https://www.convertcsv.com/json-to-csv.htm"],
      ["RFC 4180 — the CSV format, and why quoting is the only thing standing between a cell and a comma", "https://www.rfc-editor.org/rfc/rfc4180"],
      ["AutoCat — CSV ⇄ JSON converter (the tool this page links)", "https://autocatsol.com/dev/csv-json-converter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. TableConvert's page states the 10 MB file limit; ConvertCSV publishes no cap, so none is claimed here, and its API is a separate product at ConvertCsv.io. AutoCat's column describes the converter on this site, which is free, needs no account and posts nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "percentage-change-calculator",
    key: "Calculator.net & Omni Calculator",
    title: "Percentage Change Calculator — Increase or Decrease, Formula Shown",
    desc: "Work out the percent change between two numbers — up, down, or from a negative start — with the formula printed beside it, and Calculator.net's change box and Omni's worked steps for comparison.",
    keywords: "percent change between two numbers, percent increase calculator, percent decrease calculator, percentage difference vs change, percent change formula, percent change from negative number",
    eyebrow: "Alternatives · Percent change",
    h1: "The subtraction is easy; dividing by the right base is where people go wrong",
    lede: "A price moving from 60 to 72 is a 20% rise, and everyone can check that. The confusion starts the moment the direction changes: a fall from 100 to 50 is a 50% drop, but the climb back to 100 is a 100% rise, and no calculator can make those the same number. Calculator.net's percentage page puts a change box beside its other percentage forms; Omni's percent change calculator prints the formula with the absolute-value bars and works the steps out line by line. AutoCat's percentage calculator answers the change and the five questions that sit next to it — share of a total, a discount, tax added and removed, margin and markup — with each card naming its own formula.",
    badges: ["Formula printed", "Sign named", "No account"],
    verdictHead: "The arithmetic is identical in all three. The difference is how much of the reasoning you get back.",
    verdict: [
      "<b>Calculator.net</b> is the fullest page rather than the fastest one: the change box sits under the percentage calculator, percentage difference has its own formula, and the prose works out why an increase and a decrease of 10% do not undo each other. If you want to understand the base, this is the page that explains it.",
      "<b>Omni</b> makes the change the whole tool, prints 100 × (final − initial) / |initial| with the absolute-value bars in place, and walks a worked example through each step. Its 50 → −22 example returning −144% is the clearest two-line proof that a negative start needs that modulus.",
      "<b>AutoCat</b> answers the change with the sign spelled out and keeps the neighbouring questions on one screen, so a 15% rise in a supplier's price can be followed straight into what it does to a 38% margin without opening a second page."
    ],
    cols: ["Calculator.net percentage", "Omni percent change", "AutoCat percentage calculator"],
    rows: [
      ["What it answers", "Any two of three values, plus a change box", "The change from an initial to a final value", "Six questions on one screen, the change among them"],
      ["A worked example", "60 to 72 explained in prose", "60 to 72 is 20%; 50 to −22 is −144%", "The same pair, with the sign on the card"],
      ["The price before a discount", "A separate “is what percent” box", "—", "68 after 15% off came from 80"],
      ["The formula is printed", "Explained in prose, with examples", "The formula with |initial| and the steps", "Each card names its own formula"],
      ["A negative initial value", "Worked through in the prose", "Yes — that is what the modulus is for", "—"],
      ["Direction", "Increase and decrease in separate sections", "“x% increase” or “x% decrease”", "Increase or decrease, with the sign shown"],
      ["Percent difference", "Its own formula on the same page", "A separate calculator is linked", "—"],
      ["Percentage points", "Not covered", "A separate point calculator is linked", "1 point is a 20% rise when 5% goes to 6%"],
      ["The price before a discount", "A separate “is what percent” box", "—", "Yes, on the discount card"],
      ["Tax or VAT", "A separate calculator", "A separate calculator", "Added and removed on the same card"],
      ["Margin and markup", "—", "—", "Both, with the difference named"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net's value is the explanation around the box. Percentage difference and percentage change are different formulas and the page shows both, so the reader who came for one of them cannot quietly use the other; the worked examples on increasing and decreasing by 10% are the ones that make the base click.",
      "Omni's value is the audit trail. The steps are printed as arithmetic — subtract the initial, divide by the modulus of the initial, multiply by 100 — and the negative example is worked in full, which is the case a spreadsheet formula gets wrong when the start is a loss rather than a gain."
    ],
    limitsHead: "Where the base is the argument",
    limits: [
      "A percentage change has no meaning until the base is named, and that is the source of most of the arguments these pages are opened to settle. A price that falls 50% and rises 50% is not back where it started; a metric that goes from −10 to 10 has changed by 200% of its absolute value and by 20 points of difference; a share of 5% rising to 6% is one percentage point and a 20% increase at the same time. Two people can be right and disagree.",
      "The other limit is rounding. A change of 0.004 on a base of 0.006 is 66.7%, and one of 0.4 on 0.6 is the same; reporting either to the nearest whole percent hides a third of the movement, while reporting five decimals suggests a precision the inputs do not have. Keep the decimals in the sum and round at the sentence, not before it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The change, plus the discount, tax and margin cards that usually follow it.",
    tools: [
      ["Percentage Calculator", "Percent of a number, share of a total, increase or decrease, discount, tax added and removed, margin and markup.", "Open /dev/percentage-calculator.html"],
      ["Compound Interest Calculator", "When the change is annual and repeats — the growth that a single percentage hides.", "Open /dev/compound-interest-calculator.html"],
      ["FDV & Dilution Calculator", "The same arithmetic applied to supply: what a 12% unlock does to a fully diluted value.", "Open /dev/fdv-calculator.html"],
      ["Tip & Bill Split", "A percentage applied to a bill, with the tax line and a share per person.", "Open /dev/tip-split-calculator.html"]
    ],
    stepsHead: "A percent change in three steps",
    steps: [
      ["Put the older number first", "The initial value is the base, and swapping the two boxes is the single most common reason two people get different answers from the same data. The page labels the fields old and new for that reason."],
      ["Read the sign, not only the number", "The card prints the change with its direction and the difference beside it — 60 to 72 is +12, which is +20%. A fall comes back negative rather than being described as an increase in the other direction."],
      ["Ask what the base was", "If the answer is going into a report, check the base once: a 20% change on a small base is a small number, and the sentence around it usually says which of the two is being discussed."]
    ],
    stripTitle: "autocat · percent change · what leaves the tab",
    strip: [
      ["Numbers sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Formula", "printed on the card", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Percent change: the questions that come up",
    faq: [
      ["Why is a 50% fall not undone by a 50% rise?", "Because the two percentages are of different bases. Falling from 100 to 50 takes away 50, which is 50% of 100. Rising from 50 to 100 adds 50, which is 100% of 50. The same amount of money is a different fraction of a different base, and no formula can avoid that — it is why a fund down 50% needs a 100% gain to get back to where it was."],
      ["What is the difference between percentage change and percentage difference?", "Change divides by the initial value and has a direction: from 60 to 72 is +20%. Difference divides by the average of the two and has no direction: the same pair is 18.2% apart, and swapping them gives the same answer. Use change when one value came first; use difference when neither is a baseline."],
      ["How do I calculate a change when the starting value is negative?", "Divide by the absolute value of the start: 100 × (final − initial) / |initial|. From −22 to 50 is a change of 72 over a base of 22, so +327%; from 50 to −22 is −144%. Without the modulus, the sign of the base flips the direction of the answer, which is the trap Omni's worked example is there to show."],
      ["How do I find the original price after a discount?", "Divide by one minus the rate. A price of 68 after 15% off came from 68 ÷ 0.85 = 80. The discount card on AutoCat does that direction and shows the saving, which is the number people usually quote."],
      ["What does a 200% increase mean?", "That the final value is three times the initial one. A 100% increase doubles it, so 200% is the initial plus twice the initial. It is a phrase that reads as “double” to many people and is worth spelling out in a report rather than leaving as a percentage."],
      ["Is a percentage point the same as a percent?", "No. A rate moving from 5% to 6% has risen one percentage point and 20%. Polls, interest rates and conversion rates are usually discussed in points for that reason, and mixing the two turns a small move into a dramatic one."]
    ],
    sources: [
      ["Calculator.net — Percentage Calculator: a change box, the percent-difference formula and worked examples", "https://www.calculator.net/percent-calculator.html"],
      ["Omni Calculator — Percentage Change: 100 × (final − initial) / |initial|, with the steps and a negative example", "https://www.omnicalculator.com/math/percentage-change"],
      ["AutoCat — Percentage Calculator (the tool this page links)", "https://autocatsol.com/dev/percentage-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of calculations, so no cap is claimed here; “negative initial value” describes what each page's own example does. AutoCat's column describes the percentage calculator on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cm-to-feet-height-converter",
    key: "Calculator.net & Omni Calculator",
    title: "CM to Feet and Inches — Height Converter Without the Rounding Trap",
    desc: "Convert a height between centimetres and feet and inches with the exact 2.54 cm inch, see what 170 cm is to the decimal, and compare Calculator.net's height converter and Omni's.",
    keywords: "cm to feet, cm to feet and inches, height converter, 170 cm in feet, feet to cm, convert height to inches, 5 foot 11 in cm",
    eyebrow: "Alternatives · Height",
    h1: "170 cm is 5 ft 6.9 in — and calling that 5 ft 7 is a different number",
    lede: "The conversion is one constant: 2.54 centimetres to the inch, exactly, and 30.48 to the foot. The trouble is what happens after it. A converter that rounds to whole inches turns 170 cm into 5 ft 7, which is 170.2 cm; a form that asks for feet and inches has already decided to lose that decimal, while a medical record keeps the centimetre. Calculator.net's height converter switches between the two systems and adds a child height prediction; Omni's prints the height in cm, m, in, ft and feet-and-inches together. AutoCat's unit converter keeps the factor visible and lets you choose how many digits to see, which is the part that decides whether the answer matches the form.",
    badges: ["Exact factors", "Feet and inches", "4 to 10 digits"],
    verdictHead: "The factor is the same everywhere. What differs is how many digits survive it.",
    verdict: [
      "<b>Calculator.net</b> is two converters under one heading — US units to metric and metric to US — with a child height prediction above them that uses the Khamis-Roche method and the parents' average. The height itself is a two-box conversion: feet and inches in, centimetres out, and back.",
      "<b>Omni</b> shows the whole matrix at once: one centimetre, metre, inch and foot against each other, then the same height in five units below the boxes. The 2.54 and 30.48 factors are printed in the prose, so the answer can be checked by hand in a line.",
      "<b>AutoCat</b> puts length inside a converter of nine categories and states the factors it uses — 25.4 mm to the inch, 453.59237 g to the pound — at 4 to 10 significant digits. For a height on a visa form, the digit count is the question, not the conversion."
    ],
    cols: ["Calculator.net height", "Omni height converter", "AutoCat unit converter"],
    rows: [
      ["Directions", "US to metric, and metric to US", "Every unit in the table, both ways", "Nine categories, both ways as you type"],
      ["Feet and inches", "Separate feet and inches boxes", "Feet and inches together, and as total inches", "Feet and inches as separate length units"],
      ["The factor", "Stated in the prose", "A matrix: 2.54 cm an inch, 30.48 cm a foot", "25.4 mm to the inch, 304.8 mm to the foot, printed"],
      ["Digits", "Whole inches in the US boxes", "Rounded output, unit by unit", "4 to 10 significant digits, your choice"],
      ["Child height prediction", "Yes — Khamis-Roche and the parents' average", "—", "—"],
      ["Other units on the page", "Weight and BMI calculators linked", "cm, m, in, ft and feet-and-inches", "Length, weight, temperature, area, volume, speed, time, data size, energy"],
      ["170 cm reads as", "5 ft 7 in", "5.577 ft, or 66.93 in", "5 ft 6.93 in, or 1700 mm, to the digit you pick"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the numbers go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net's height page is really about prediction, and says so: the converter is one section among the bone-age method, the Khamis-Roche method and the parents' average, with a paragraph on how much of height is inherited and why a child of tall parents tends to land nearer the average. For a parent with a growth chart, that is the page.",
      "Omni's matrix is the fastest way to check a factor by eye: 1 inch is 2.54 cm, 1 foot is 30.48 cm, and the diagonal of the table is 1, so a mistyped conversion shows up immediately. Printing the same height in five units also settles the “how tall is that in metres” question a BMI form asks next."
    ],
    limitsHead: "Where a height stops being a number",
    limits: [
      "Rounding is the whole argument. 170 cm is 66.93 inches, which is 5 ft 6.93 in; to the nearest inch that is 5 ft 7, and 5 ft 7 is 170.18 cm. Two centimetres of disagreement is nothing on a form and a great deal in a study, which is why the answer worth copying is the one with its digits and its unit attached.",
      "The other limit is that height is measured, not converted. A morning measurement is taller than an evening one, a stadiometer beats a pencil mark on a doorframe, and self-reported height runs a centimetre or two high in most surveys. A converter cannot tell you which of those went into the box it is reading."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, plus the two tools a height usually feeds into.",
    tools: [
      ["Unit Converter", "Length among nine categories, both ways as you type, with the factor printed and 4 to 10 significant digits.", "Open /dev/unit-converter.html"],
      ["BMI & Calorie Calculator", "The height in centimetres and the weight beside it, turned into BMI and a healthy range.", "Open /dev/bmi-calorie-calculator.html"],
      ["Percentage Calculator", "How much of a change a growth spurt is, or what 5% above a target height means.", "Open /dev/percentage-calculator.html"],
      ["Date Calculator", "The age that goes with the height on a growth chart, in years and months.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "A height converted in three steps",
    steps: [
      ["Type the height with its unit", "170 in the centimetre box, or 5 and 7 in the feet and inches pair. The page converts as you type, so a mistyped unit shows up as an absurd number before you copy anything."],
      ["Choose the digits", "Four significant digits gives 5 ft 6.9 in; more gives 5 ft 6.93 in. Pick the one the form or the record expects rather than the one that looks tidier."],
      ["Carry the unit into the answer", "Copy the number with its unit, not on its own. 5.577 is feet; 5 ft 6.93 in is a height; 170 cm is the same height again, and a form that takes the wrong one is a form that will be corrected by a person later."]
    ],
    stripTitle: "autocat · height · what leaves the tab",
    strip: [
      ["Height sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Factor", "25.4 mm an inch, printed", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Centimetres and feet: the questions that come up",
    faq: [
      ["How many centimetres are in a foot?", "30.48 exactly, which is 12 × 2.54. The inch has been defined as 25.4 millimetres since the 1959 agreement between the English-speaking countries, so every centimetre-to-feet figure is exact arithmetic on that one constant rather than an approximation."],
      ["Why is 5.9 feet not 5 feet 9 inches?", "Because the fraction is decimal. 5.9 ft is 5 ft plus 0.9 of a foot, and 0.9 of 12 inches is 10.8 — so 5 ft 10.8 in, which is close to 5 ft 11. Feet and inches are a base-12 notation wearing a decimal point, and that single confusion accounts for most of the height mistakes on forms."],
      ["What is 170 cm in feet and inches?", "5 ft 6.93 in, or 66.93 inches in total. To the nearest inch that is 5 ft 7, which is 170.2 cm. A passport form will take the first; a hospital chart will keep the centimetres."],
      ["Which way should I round for a form?", "Down the way the form's own guidance says, and if it says nothing, to the nearest inch and with the centimetre in brackets. Rounding up flatters; rounding down is the safer error on a height limit, such as a ride or a uniform size."],
      ["How do I convert a bicycle frame size in inches?", "Inches are 2.54 cm each, so a 54 cm frame is 21.3 in. The conversion is the same as for a person, but frame sizes are quoted in different ways by different makers — centre to centre, centre to top — so the number is less portable than a height."],
      ["Why does one converter say 5 ft 6.9 in and another 5 ft 7?", "The first kept the decimal, the second rounded to the inch. Neither is wrong; they answer at different precisions. The useful habit is to keep three decimal places in the sum and round only in the sentence, so the second rounding never compounds on the first."]
    ],
    sources: [
      ["Calculator.net — Height Calculator: US and metric conversion, plus Khamis-Roche and parents'-average prediction", "https://www.calculator.net/height-calculator.html"],
      ["Omni Calculator — Height Converter: 2.54 cm an inch, 30.48 cm a foot, every unit against every other", "https://www.omnicalculator.com/conversion/height-converter"],
      ["AutoCat — Unit Converter (the tool this page links)", "https://autocatsol.com/dev/unit-converter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of conversions, so no cap is claimed here. AutoCat's column describes the unit converter on this site, which is free, needs no account and prints the factor it used."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reading-time-calculator",
    key: "WordCounter.net & Omni Calculator",
    title: "Reading Time Calculator — Words to Minutes, Read and Said Aloud",
    desc: "How long a text takes to read or to say — 1,000 words at 200 a minute is five minutes — beside WordCounter's reading and speaking lines and Omni's words-per-minute calculator.",
    keywords: "how long to read a text, how long to read 1000 words, words per minute reading, speaking time calculator, 5 minute read how many words, words to minutes for a speech",
    eyebrow: "Alternatives · Reading time",
    h1: "Five minutes for a thousand words — if 200 a minute is the reader you have",
    lede: "A reading time is a division: words over words per minute. Everything interesting is in the second number. WordCounter.net prints reading and speaking time in its Details panel next to syllables and reading level, and keeps your text in the browser between visits; Omni's words-per-minute calculator goes both ways, from words to minutes and from a time budget back to a word count, with 130 words a minute as its speaking default. AutoCat's word counter puts reading time and speaking time beside the character count, at the pace you set, and adds the platform limits that decide most publishing questions.",
    badges: ["Read and spoken", "Pace you set", "Nothing stored"],
    verdictHead: "Both do the division. The question is whose words per minute is in it.",
    verdict: [
      "<b>WordCounter.net</b> is the fullest read of a text: words, characters, sentences, paragraphs, syllables, pages, reading level, reading time, speaking time and handwriting time, with the top ten words and their density underneath. It also auto-saves the text in the browser, which is convenient and is one more copy of the draft.",
      "<b>Omni</b> is the calculator rather than the editor. It converts a word count into a duration at a pace you choose — 130 wpm for speech, 170 to 240 for reading — and runs backwards from a time limit to a word budget, which is what a speaker with a ten-minute slot actually needs.",
      "<b>AutoCat</b> keeps the counts and adds the limits: a 280-character post, a 160-character SMS, a 60-character meta description, with the room left shown as you type. Reading time sits beside them at your pace, so a “5 min read” label and a character budget come from the same paste."
    ],
    cols: ["WordCounter.net", "Omni words per minute", "AutoCat word counter"],
    rows: [
      ["Reading time", "In the Details panel", "From a word count at a pace you choose", "At the pace you set"],
      ["1,000 words", "Read time in the panel", "5 minutes at 200 wpm", "5 minutes at 200 wpm, or your own pace"],
      ["A 5-minute talk", "—", "650 words at 130 wpm", "Counted against 130 wpm"],
      ["Speaking time", "In the same panel", "Yes — 130 wpm is the default", "Yes"],
      ["Words per minute", "Its own reading pace", "130 speaking, 170 to 240 reading", "Whatever you enter"],
      ["The pace is yours", "—", "Presets plus a custom figure", "Set it yourself"],
      ["Minutes back to words", "—", "Yes — a time budget becomes a word count", "—"],
      ["What it counts", "Words, characters, sentences, syllables, pages, reading level", "Words only", "Characters, words, sentences, paragraphs"],
      ["Keyword density", "Top ten words with percentages", "—", "Top ten words with percentages"],
      ["Platform limits", "—", "—", "X, SMS and meta descriptions, with room left"],
      ["Text kept between visits", "Auto-saved in the browser", "—", "Nothing stored"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where WordCounter.net and Omni are still the better tool",
    strength: [
      "WordCounter.net gives a writer more to act on than a duration: syllables, average sentence length, reading level, pages at a publisher's 250 words, and the density of the ten words used most. Handwriting time is there for the people who still need it, and the auto-save means a closed tab is not a lost draft.",
      "Omni's calculator is the one to open with a slot already booked. A ten-minute talk is 1,000 to 1,200 words at 130 words a minute, and its reverse mode says that plainly; its note that reading runs 170 to 240 wpm depending on the text is the honest range a single default hides."
    ],
    limitsHead: "Where a reading time is a guess about a person",
    limits: [
      "Words per minute is a property of the reader, the text and the screen, and a single number cannot hold all three. Dense technical prose with unfamiliar terms can halve a pace that a familiar news article doubles; code samples and tables are read far slower than their word counts suggest, and a page of images has almost no words at all. A “5 min read” label is a rounding up of an average, and the sites that use one know it.",
      "The other limit is that the label is decoration unless it is consistent. Two tools disagree because one assumes 200 wpm and the other 238; a publication that changes its default between posts has labels that cannot be compared. Pick a pace, write it down, and use it everywhere — which is the one thing a tool cannot do for you."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The counter, plus the two pages that decide whether the text fits at all.",
    tools: [
      ["Word Counter", "Characters with and without spaces, words, sentences, reading and speaking time, keyword density and platform limits.", "Open /dev/word-counter.html"],
      ["Character Limit Checker", "280 for X, 160 for an SMS, 60 for a meta description, with the characters left as you type.", "Open /dev/word-counter.html"],
      ["Pomodoro Timer", "A 25-minute block or a 50-minute one, for the writing the reading time is about.", "Open /dev/pomodoro-timer.html"],
      ["Word Counter — limits", "The same paste, checked against the post and caption limits that bite at publishing.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "A reading time in three steps",
    steps: [
      ["Paste the text", "The counts update as you type, with characters, words and sentences named separately. Nothing is sent, and nothing is kept between visits."],
      ["Set the pace to the reader", "200 words a minute is a cautious default for a phone screen; a technical document read by a specialist is slower and a familiar newsletter is faster. The page keeps the pace you enter, so the next paste is measured the same way."],
      ["Use the speaking figure for anything spoken", "Reading aloud runs near 130 words a minute, which is why a 1,000-word script is a seven-and-a-half-minute talk rather than a five-minute one. Trim to the speaking number, then read it once with a timer."]
    ],
    stripTitle: "autocat · reading time · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Draft kept between visits", "nothing", "ok"],
      ["Pace", "yours, and stated", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Reading time: the questions that come up",
    faq: [
      ["What reading speed should I use?", "200 words a minute is the cautious default most tools carry, and 238 is the average adult silent reading speed quoted in the reading research. For a blog label, 200 and round up; for a script, use the 130 wpm speaking figure instead, because saying words takes about two-thirds longer than reading them."],
      ["How many words is a five-minute speech?", "650 at 130 words a minute, which is the average speaking pace Maths gives for English. Presentations run slower, at 100 to 120, so a five-minute slot is nearer 500 to 600 words if there are slides or a pause for a laugh."],
      ["Why do two reading time calculators disagree?", "A different words-per-minute default, and a different definition of a word. One counts a hyphenated compound as two, another as one; some include headings and captions, some exclude code. The difference is usually a sentence or two per thousand words, which is invisible in a label and visible in a word budget."],
      ["Does reading time count code, tables and images?", "No — it counts words. A page heavy with code or diagrams takes longer than the estimate, because those are read far slower than prose and images are not read at all in the word sense. Treat any estimate on such a page as a lower bound."],
      ["How do I get a “5 min read” label for a post?", "Divide the word count by your pace and round up to the next whole minute: 940 words at 200 wpm is 4.7 minutes, so the label says 5. Rounding up rather than to nearest is the convention, because readers forgive a page that is shorter than promised."],
      ["Is it safe to paste an unpublished draft here?", "The counting happens in the tab and nothing is posted; the network panel shows no request while you type. A site that auto-saves your text to browser storage is not sending it anywhere either, but it does leave a copy on the machine — which matters on a shared computer and not at all on your own."]
    ],
    sources: [
      ["WordCounter.net — reading time and speaking time in the Details panel, with keyword density and an auto-save", "https://wordcounter.net/"],
      ["Omni Calculator — Words per Minute: 130 wpm for speech, 170 to 240 for reading, and minutes back to words", "https://www.omnicalculator.com/everyday-life/words-per-minute"],
      ["AutoCat — Word Counter (the tool this page links)", "https://autocatsol.com/dev/word-counter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the length of text, so no cap is claimed here; the words-per-minute figures are the ones each page states. AutoCat's column describes the word counter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "business-days-calculator",
    key: "Calculator.net & timeanddate",
    title: "Business Days Calculator — Weekdays Between Two Dates, Holidays Apart",
    desc: "Count the working days between two dates, with the weekend days split out and holidays taken off, beside Calculator.net's day counter and timeanddate's country holiday calendars.",
    keywords: "working days calculator, working days between dates, count weekdays, networkdays calculator, business days from today, holidays between two dates",
    eyebrow: "Alternatives · Business days",
    h1: "December 2026 has 23 weekdays — the holidays are the part a calendar cannot guess",
    lede: "A business-day count is two things: a weekday count, which is arithmetic, and a holiday count, which is a jurisdiction. Calculator.net's day counter splits a range into weekdays and weekend days and lets you tick US holidays or enter your own; timeanddate's working days calculator carries country calendars for most of the world and switches weekends and holidays on and off. AutoCat's date calculator does the arithmetic — weekdays, weekend days, adding or subtracting business days — and leaves the holidays to you, which is honest about where the uncertain part lives.",
    badges: ["Weekdays and weekends", "Add working days", "No account"],
    verdictHead: "All three count the same weekdays. The holiday list is the difference, and it is a local question.",
    verdict: [
      "<b>Calculator.net</b> is the most configurable of the three: working days, weekend days and a holiday count with a Settings panel for the common US holidays and a table for your own, plus the doomsday rule explained for anyone who wants the weekday by hand.",
      "<b>timeanddate</b> is the one to use outside the United States. Its country calendars cover public holidays for most countries, and the calculator adds or subtracts them from the range and lists them, which is the only way to get a count that matches a courier's or a bank's.",
      "<b>AutoCat</b> counts weekdays and weekend days, adds or subtracts business days from a date, and names the ISO week — with no holiday calendar at all, so a count is a weekday count and the page says so rather than quietly being wrong for your country."
    ],
    cols: ["Calculator.net day counter", "timeanddate working days", "AutoCat date calculator"],
    rows: [
      ["Weekdays in a range", "Yes, split from weekend days", "Yes, with or without holidays", "Yes, with weekend days beside"],
      ["A Monday to Friday week", "5 business days with both ends", "5 with both ends, 4 without", "5 with both ends counted"],
      ["A holiday on a weekday", "Ticked from the US list", "From the country calendar", "— you take the 1 off yourself"],
      ["Holidays", "US holidays by tick box, plus a table for your own", "Country calendars for most countries", "— you subtract them yourself"],
      ["Add business days", "Yes — “count business days only” when adding", "Yes, in the add and subtract mode", "Yes — add or subtract business days"],
      ["Weekend definition", "Saturday and Sunday", "Saturday and Sunday, with country notes", "Saturday and Sunday"],
      ["Both ends counted", "Optional, with a full-day start", "Optional", "Optional"],
      ["ISO week and weekday", "Day of the week for each date", "Day of the week", "ISO week number and weekday"],
      ["December 2026", "23 weekdays, 8 weekend days", "23 weekdays before holidays are chosen", "23 weekdays, 8 weekend days"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the dates go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and timeanddate are still the better tool",
    strength: [
      "timeanddate's holiday calendars are the reason the page exists. A shipment promised in five business days, a settlement date, a visa deadline — each runs on a specific country's calendar, and the difference between a weekday count and a business-day count is usually one public holiday. Its country coverage is wide enough to be the default answer for anyone outside the US.",
      "Calculator.net's Settings panel is the better fit for a recurring company calendar: tick the federal holidays, add the two your office takes, and the count is right for that arrangement without a country list. The doomsday explanation underneath is a bonus for anyone who would rather work the weekday out than look it up."
    ],
    limitsHead: "Where a business day is a local definition",
    limits: [
      "A business day is defined by the institution that owes you something. Couriers count delivery days and not the pickup day; banks count settlement days and stop for different holidays; the Gulf states work Sunday to Thursday and the weekend is Friday and Saturday; Ramadan hours are shorter and some offices close for the last ten days. None of that is in a weekday count, and a count presented without the caveat is a number waiting to be argued with.",
      "The second limit is that holidays move. A lunar calendar shifts against the Gregorian one every year, a government can declare a one-off bridge day, and a company can take a day its country does not. That is why AutoCat does not pretend to know your holidays — it gives the weekday arithmetic exactly, and the page names the one subtraction left to you."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The date arithmetic, plus the three questions that usually come with it.",
    tools: [
      ["Date Calculator", "Days, weeks, months and years between two dates, business days in the range, and add or subtract working days.", "Open /dev/date-calculator.html"],
      ["Age Calculator", "The same arithmetic for the age gap, when the deadline is a birthday rather than an invoice.", "Open /dev/date-calculator.html"],
      ["Unix Timestamp Converter", "When the deadline arrived as an epoch value from an API rather than a date a person typed.", "Open /dev/timestamp-converter.html"],
      ["Time Zone Converter", "The same working day seen from two offices, and where their hours overlap.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "A working-day count in three steps",
    steps: [
      ["Enter both dates", "Type the start and the end, and choose whether the end day counts. A Monday-to-Friday week is five business days with both ends counted and four without, so this box changes the answer by one before anything else does."],
      ["Read weekdays, not calendar days", "The card shows the weekday count and the weekend days separately, so a 31-day month reads as 23 and 8 rather than 31. That split is what a business-day count actually is."],
      ["Subtract your holidays", "Take off each public or company holiday that falls on a weekday in the range. Christmas Day 2026 is a Friday, so it costs a day; a holiday on a Saturday costs nothing. If the deadline is a courier's or a bank's, use their list rather than the general one."]
    ],
    stripTitle: "autocat · business days · what leaves the tab",
    strip: [
      ["Dates sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Holiday calendar", "none — the count is weekdays, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Business days: the questions that come up",
    faq: [
      ["Are both dates counted?", "It depends on the convention, and the box is there because of it. A delivery that leaves on Monday and arrives on Friday is four business days by elapsed time and five if the start day counts as a working day. Payroll and project schedules usually count both ends; shipping labels usually count from the day after pickup."],
      ["How are public holidays handled here?", "They are not — AutoCat's date calculator counts weekdays and weekends only, and says so on the card rather than showing a count that is quietly wrong for your country. Subtract the weekday holidays yourself, or use timeanddate's country calendars when the deadline belongs to a bank or a courier."],
      ["Why does my count differ from Excel's NETWORKDAYS?", "NETWORKDAYS counts both ends by default and treats Saturday and Sunday as the weekend, then subtracts the holidays you list in a range. A difference of one is the end date; a difference of more is a holiday list or a custom weekend. Excel's WORKDAY function does the add-business-days direction."],
      ["Is Saturday a business day anywhere?", "Yes. In much of the Gulf the working week runs Sunday to Thursday, and some countries have moved to a four-and-a-half-day week. A calculator that assumes Saturday and Sunday are the weekend is right for Europe and the Americas and wrong for several hundred million other workers."],
      ["How do I add ten business days to a date?", "Use the add direction instead of the count: enter the date and ten, choose business days, and the answer skips the weekends. Ten business days from a Friday is two calendar weeks; ten from a Monday is the Friday of the following week."],
      ["What is a business day for a bank transfer?", "For settlement, a day on which the banks in the currency's home market are open — which is not the same as your office being open. A transfer between two currencies can lose days to holidays in either market, and the cut-off time on the sending day matters as much as the calendar."]
    ],
    sources: [
      ["Calculator.net — Day Counter: working days, weekend days, a holiday settings panel and the doomsday rule", "https://www.calculator.net/day-counter.html"],
      ["timeanddate — Working Days Calculator: country holiday calendars, with weekends and holidays switched on or off", "https://www.timeanddate.com/date/workdays.html"],
      ["AutoCat — Date Calculator (the tool this page links)", "https://autocatsol.com/dev/date-calculator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of calculations, so no cap is claimed here; the holiday coverage described is what each page states. AutoCat's column describes the date calculator on this site, which is free, needs no account and carries no holiday calendar."
  }
];

module.exports = { TENTH_A };
