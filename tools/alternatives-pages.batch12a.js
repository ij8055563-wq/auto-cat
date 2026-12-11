/* =====================================================================
   /alternatives/ batch twelve, part one — five more jobs:

     · one file per page out of a PDF, instead of one merged file
     · a VAT rate added to a net price, or taken back out of a gross one
     · the 280-day due date, and the weekday it lands on
     · the cells copied out of Excel, turned into JSON
     · what an APR actually earns in a year once it compounds

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the vendor pages named in each sources block:
   iLovePDF's split page (page range, every page, a size limit) and its
   pricing page (the free plan as “essential tools, limited document
   processing”); Smallpdf's split page (“no installation or account
   creation required”) and the 2-task, 5 MB free tier the rest of this
   cluster already carries; calculator.net's VAT form (any two of four
   values) and its due-date form (last period, conception, ultrasound,
   IVF at day 3, 5 or 6, and the 4% figure); Omni's VAT calculator
   (add or remove), its due-date calculator and its APY calculator;
   gov.uk's published 20% / 5% / 0% rates; TableConvert's Excel-to-JSON
   page (upload or paste, multi-worksheet, merged cells) and its
   pricing page (5 credits for an Excel input); CodeBeautify's
   Excel-to-JSON page (.xls and .xlsx, converted in the browser);
   Investor.gov's compound interest calculator (initial, monthly
   contribution, years, rate range, “Compound It”); and the compound
   tool's own note, which prints a nominal 7% compounded monthly as
   7.229% of effective annual growth.
   ===================================================================== */
"use strict";

const TWELFTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "split-pdf-into-separate-pages",
    key: "iLovePDF split & Smallpdf split",
    title: "Split a PDF Into Separate Pages Without Uploading It",
    desc: "Cut one PDF into a file per page, or a file per range, inside the tab — beside iLovePDF's split modes and Smallpdf's free 2-task, 5 MB limit.",
    keywords: "split pdf into separate pages, split pdf free, pdf splitter, split pdf every page, separate pdf pages, split pdf no upload",
    eyebrow: "Alternatives · Split a PDF",
    h1: "One PDF in, one file per page out, nothing uploaded",
    lede: "Merging is the job these products are famous for, and splitting is the one people arrive at with a 40-page scan and a form that accepts one page. iLovePDF's split page offers a page range, every page, or files no larger than a size you set, and its free plan is the essential tools with limited processing. Smallpdf's splitter says plainly that no account is needed, and the free tier this cluster measured for it is two tasks a day at 5 MB a file. AutoCat's PDF tool has the same two buttons the merge page has used all along — extract a range, or split every page into a ZIP — with pdf-lib doing the work in the tab.",
    badges: ["One file per page", "A ZIP of the set", "No account"],
    verdictHead: "All three split. The difference is what a 40-page scan costs you: one task, one 5 MB test, or nothing at all.",
    verdict: [
      "<b>iLovePDF</b> is the most complete splitter of the three: next to the page range and every page, it can cut a file into pieces no larger than a size you choose, which is the mode people want when a portal caps uploads at 1 MB. Its free plan covers the essential tools with limited processing.",
      "<b>Smallpdf</b> is the fastest to explain to somebody else — drop the file, click the scissor, split — and it needs no account. The 5 MB per-file free cap is the number that decides a phone scan, which is usually 8 to 15 MB before anything is done to it.",
      "<b>AutoCat</b> takes the whole file, splits every page into its own PDF, and hands back one ZIP. No task counter, no per-file cap from us, and no copy of the document on a server — the ceiling is the tab's memory, which is the honest limit of any approach that never uploads."
    ],
    cols: ["iLovePDF split (free)", "Smallpdf split (free)", "AutoCat PDF split"],
    rows: [
      ["Where the split happens", "Their server", "Their server", "Your browser tab"],
      ["What comes out", "Independent PDFs — a range, every page, or files under a size you set", "Separate files, one per page or per selection", "One PDF per page, packed into a ZIP"],
      ["Split every page", "Yes", "Yes — the scissor tool picks the pages", "Yes — “Split every page (ZIP)”"],
      ["Split a page range", "Yes", "Yes", "Yes — type 1-3, 7 and take that file"],
      ["Split by size", "Yes — a size you choose, 1 MB in its example", "—", "No — by page only"],
      ["Free allowance", "Essential tools, limited document processing", "2 tasks a day", "No counter"],
      ["Free file-size cap", "—", "5 MB per file", "The tab's memory, stated"],
      ["Account", "Not required on the free plan", "Not required", "Never asked"],
      ["Watermark on the output", "No", "No", "No"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["A 40-page scan, one file per page", "Within the free plan's limited processing", "The 5 MB cap decides before the page count does", "40 files in one ZIP; 40 copies of the pages are in memory"]
    ],
    strengthHead: "Where iLovePDF and Smallpdf are still the better tool",
    strength: [
      "iLovePDF's size-based split is the mode nothing in a browser tab replaces. A portal that refuses anything over 1 MB is a common shape of form, and cutting a 30-page scan into 1 MB pieces needs the pages compressed and measured together — that is a document engine, not a page copy. Its split page also offers a custom prompt for the cut, which is the newer of its split routes.",
      "Smallpdf is the one most people can use without reading anything: the scissor tool is a visual page picker, so “split pages 3 to 7 out of this” is two clicks rather than a range syntax. Its interface also carries every other PDF job next to it, which matters when the split is one step in a longer cleanup."
    ],
    limitsHead: "What a split cannot fix",
    limits: [
      "The 5 MB free cap on Smallpdf is a cap on the file you bring, not on the work: a scan from a phone camera is routinely three times that, so the free tier fails before the split starts. iLovePDF's free plan is generous with size and quiet about the count, which is the other way a free tier stops you — “limited processing” is the phrase its pricing page uses, and it does not print a number.",
      "Both products mean the document travels. A split payslip, a medical page or a signed contract goes to a server, is written to disk, and is deleted on the provider's schedule. That is a normal and lawful arrangement; it is simply not the same promise as a file that never leaves the machine, and for the one document a year you would rather not send, the difference is the whole decision."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The range, the split, and the ZIP, all in the tab.",
    tools: [
      ["PDF Merge & Split", "Split every page into a ZIP, or extract the pages you name, with pdf-lib running locally.", "Open /dev/pdf-merge.html"],
      ["Remove Pages", "The other half of the same box: keep a range and throw the rest away.", "Open /dev/pdf-merge.html"],
      ["File Checksum", "Check the file that came back is the file you sent — SHA-256 in the tab.", "Open /dev/uuid-hash.html"],
      ["Word Counter", "When the page limit is really a word limit, count the text before you split it.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "A split in three steps",
    steps: [
      ["Drop the PDF in", "The file is read with the File API, so it is opened in the tab and never sent. The page lists it with its page count and its size, which is the first thing to check: a 40-page scan that reports 2 pages is a scan with one image on each half."],
      ["Choose every page, or a range", "“Split every page (ZIP)” gives one file per page and packs the set. For a single extract, type the pages as 1-3, 7 — the box names what it did with a range that runs past the last page rather than silently clamping it."],
      ["Check the ZIP, then delete the original", "Every file in the ZIP is named after the source and its page number, so the order survives a download folder full of numbers. Nothing is stored between visits: when the tab closes, the copies are gone."]
    ],
    stripTitle: "autocat · split pdf · what leaves the tab",
    strip: [
      ["Document sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Files stored between visits", "nothing", "ok"],
      ["Watermark", "none", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Splitting a PDF: the questions that come up",
    faq: [
      ["Does splitting a PDF lose quality?", "No. A split copies whole pages — the text, the images and the layout are the same objects, re-wrapped in a new file. What can be lost is anything that lives outside a page: bookmarks, form fields that span pages, and the document's own metadata, which a page-level split does not carry over."],
      ["How do I split every page into one file?", "On AutoCat, “Split every page (ZIP)” does exactly that in one step: one PDF per page, all inside a single ZIP. On Smallpdf the scissor tool selects pages and creates the files; on iLovePDF “every page” is one of the split modes. Any of the three ends with the same folder of single-page files."],
      ["Why is my scanned PDF so large?", "Because each page is a photograph. A 300 dpi colour scan is 2 to 5 MB a page, which is why a 40-page document arrives at 100 MB and why a 5 MB free cap rejects it outright. Splitting does not shrink the pages; if size is the problem, the scan resolution or the images inside are what has to change."],
      ["Can I split a password-protected PDF?", "Only after it is unlocked — a splitter has to read the page objects, and an encrypted file refuses that until the password is given. Both web products ask for the password; the in-tab tool refuses the file, which is the safer of the two behaviours if the password was not yours to type."],
      ["What happens to the file on a server-side splitter?", "It is uploaded, processed, stored for a short window and deleted on the provider's schedule. iLovePDF's security page describes that window in hours, and neither product promises the copy is gone the moment you download. A tab-based split has no window because there is no copy."],
      ["Is a ZIP of 40 PDFs the right output?", "For a form that accepts one page at a time, yes: unzip and drag the file it asks for. If the destination wants them separately in an email, unzip first — some mail clients refuse a ZIP outright, and a 40-file ZIP is exactly the kind of attachment that gets filtered."]
    ],
    sources: [
      ["iLovePDF — split PDF: a page range, every page, or files under a size you set", "https://www.ilovepdf.com/split_pdf"],
      ["iLovePDF — pricing: the free plan as “essential tools, limited document processing”", "https://www.ilovepdf.com/pricing"],
      ["Smallpdf — split PDF: “no installation or account creation required”", "https://smallpdf.com/split-pdf"],
      ["Smallpdf — pricing: the free tier this cluster reads as 2 tasks a day at 5 MB", "https://smallpdf.com/pricing"],
      ["AutoCat — PDF merge & split (the tool this page links)", "https://autocatsol.com/dev/pdf-merge.html"]
    ],
    finePrint: "All four vendor pages were read on 12 December 2026. iLovePDF's pricing page prints no number for its free plan's processing limit, so none is claimed here; Smallpdf's 2-task, 5 MB free tier is the figure the rest of this cluster reads from its pricing page and uses unchanged. AutoCat's column describes the PDF tool on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vat-calculator-add-or-remove",
    key: "Calculator.net VAT & Omni VAT",
    title: "VAT Calculator: Add It to a Net Price or Take It Out",
    desc: "Add VAT at any rate to a net price, or take it back out of a gross one, with the arithmetic on the row — beside Calculator.net's four-value form and Omni's add-or-remove calculator.",
    keywords: "vat calculator, add vat, remove vat, vat inclusive price, reverse vat, sales tax calculator, gst calculator",
    eyebrow: "Alternatives · VAT",
    h1: "Twenty percent on top is not the same twenty percent inside",
    lede: "Two questions wear the same name. A net price of 84,500 at 10% becomes 92,950 gross — that is VAT added. A gross price of 110,000 at 10% contains 10,000 of VAT and a net of 100,000 — that is VAT removed, and it is not 10% of 110,000. Calculator.net's VAT form takes any two of four values and fills in the rest; Omni's calculator says “add VAT” and “remove VAT” in its own words. AutoCat's percentage page carries a Tax/VAT card with a Net → gross and a Gross → net direction, a currency symbol for won, euro, pound, dollar, yen, rupee and real, and the formula written under the result.",
    badges: ["Both directions", "The formula shown", "No account"],
    verdictHead: "Keep the one whose form matches the question you are asked, and know which direction you are in.",
    verdict: [
      "<b>Calculator.net</b> is the clearest form of the three for an invoice: give it any two of the rate, the net, the gross and the tax, and the other two appear. That is the shape an accountant's question usually arrives in — “the total was 1,200 and the rate 20%, what was the VAT?” — without deciding first which direction you are going.",
      "<b>Omni</b> names the two operations and links the neighbours that people confuse with VAT: a GST calculator, a sales tax calculator, and a margin-and-VAT page. When the rate itself is the question — is this country's rate 5% or 20% — its context is the more useful one.",
      "<b>AutoCat</b> is the smallest: one amount, one rate, one direction toggle, and a currency picker so a 49,900 does not print as $49,900. The row shows the arithmetic it used, which is the part worth keeping when the number goes into an email somebody else will check."
    ],
    cols: ["Calculator.net VAT (free)", "Omni VAT (free)", "AutoCat percentage — Tax/VAT"],
    rows: [
      ["What you type", "Any two of the four: rate, net, gross, tax", "The amount, the rate and the tax", "The amount and the rate, with a direction toggle"],
      ["Net → gross", "Yes", "Yes — “add VAT”", "Yes — “Net → gross”"],
      ["Gross → net", "Yes", "Yes — “remove VAT”", "Yes — “Gross → net”"],
      ["The reverse arithmetic", "Gross ÷ (1 + rate)", "Gross ÷ (1 + rate)", "Gross ÷ (1 + rate), written under the result"],
      ["The rate", "A field; its own example opens on 20", "A field", "A field — type 10, 20, 5 or 0"],
      ["Currency", "None — a number", "None — a number", "Eight symbols: $, €, £, ₩, ¥, ₹, R$"],
      ["Where the numbers go", "Their page", "Their page", "Your tab — nothing sent"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["110,000 gross at 10%", "VAT 10,000, net 100,000", "VAT 10,000, net 100,000", "VAT 10,000, net 100,000 — both shown"],
      ["84,500 net at 10%", "Gross 92,950, VAT 8,450", "Gross 92,950, VAT 8,450", "Gross 92,950, VAT 8,450"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net's form is a solved equation rather than a calculator: two of the four values in, the other two out, in any combination. That handles the question people actually ask an accountant — a gross figure and a rate, with the net unknown — and it also handles the one a calculator with a direction toggle makes you translate first. Its page carries the country differences, the GST naming and the exemption examples beside the form.",
      "Omni's strength is the map around the tool. VAT, GST, sales tax and margin are four different things that people search for by the wrong name, and its pages link each other so the wrong arrival ends at the right arithmetic. It also writes the formula out, which is what a reader needs before they trust a number."
    ],
    limitsHead: "Where a VAT number can still be wrong",
    limits: [
      "The arithmetic is not the hard part; the rate is. A standard rate, a reduced rate and a zero rate can all apply to one business, and the rate that applies depends on what was sold, where, and to whom — which no calculator knows. The UK's published rates are 20% standard, 5% reduced and 0% zero, and Korea's 부가가치세 is 10%: two numbers that a page can hold, and a rulebook each that it cannot.",
      "The other trap is the direction. “Remove VAT” divides by 1 + the rate; multiplying by 1 − the rate gives a different, wrong number — 110,000 × 0.9 is 99,000, not 100,000. Every calculator here does the division; the mistake happens in a spreadsheet, and the page that shows the arithmetic under the answer is the one that catches it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "One amount, one rate, both directions, and the currency you actually use.",
    tools: [
      ["Percentage Calculator", "The Tax/VAT card, with Net → gross and Gross → net in one box and the formula printed underneath.", "Open /dev/percentage-calculator.html"],
      ["Percent Off", "When the number on the tag is a discount rather than a tax, and the price before it is the unknown.", "Open /dev/percentage-calculator.html"],
      ["Tip & Bill Split", "VAT on a restaurant bill, plus the tip, divided between the people at the table.", "Open /dev/tip-split-calculator.html"],
      ["Loan Calculator", "When the percentage is an interest rate running against you instead of a tax on a price.", "Open /dev/loan-calculator.html"]
    ],
    stepsHead: "A VAT sum in three steps",
    steps: [
      ["Decide the direction before you type", "If the number you have includes VAT and you need the price before it, you are removing VAT and the answer is a division. If the number is the price and the invoice needs VAT on top, you are adding it. Typing 110,000 into an “add” box is the single most common way to be wrong by the whole tax."],
      ["Enter the amount and the rate", "Use the rate that applies to this sale, not the country's headline rate — 10% for Korea's 부가가치세, 20% for the UK standard rate, 5% for its reduced one. A rate expressed as 0.1 rather than 10 is a different number in a box that expects a percentage."],
      ["Copy the result with the arithmetic", "The row under the answer writes what it did — “100,000 + 10%” — so the number survives the trip into an email. Rounding is to the currency's cents; a receipt that differs by one unit is rounding, not an error."]
    ],
    stripTitle: "autocat · vat · what leaves the tab",
    strip: [
      ["Amount and rate sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Saved between visits", "nothing", "ok"],
      ["Country rate table", "none — you type the rate, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "VAT: the questions that come up",
    faq: [
      ["How do I remove VAT from a price?", "Divide the gross by 1 + the rate. At 20%, 120 gross is 120 ÷ 1.2 = 100 net, with 20 of VAT inside it. Multiplying by 0.8 gives 96, which is the common wrong answer — it takes 20% off the gross instead of finding the 20% that is already in it."],
      ["Is VAT the same as sales tax?", "No, though the two are often used interchangeably. VAT is charged at each stage of a supply chain with a credit for the tax already paid, which is why an invoice shows it as a separate line; a sales tax is charged once, at the final sale. A calculator's arithmetic is the same for both; the reporting is not."],
      ["What rate should I use?", "The one that applies to what you sold and where. The UK publishes 20% standard, 5% reduced and 0% zero; Korea's rate is 10%; the EU sets a minimum and each member state sets its own. A page can hold your numbers, not the rulebook — when the rate matters, check the tax authority's list for the product, not the country's headline."],
      ["Why does my total differ by one unit from the invoice?", "Rounding. A rate applied to a line and a rate applied to a total can differ by a cent or a won, and a system that rounds each line is not wrong to do so — it is following its own rule. Two results that differ by one unit on a five-figure sum are both defensible; a difference of 5% is a direction error."],
      ["Does adding 10% and then removing 10% get me back?", "No. 100,000 + 10% is 110,000, and 110,000 − 10% of 110,000 is 99,000. The tax removed has to be found by division, not by subtracting the same percentage — which is the whole reason a two-direction calculator is worth more than one direction applied twice."],
      ["Can I use this for a VAT return?", "For the arithmetic, yes — and for the return itself you need the figures your records support, not a page's output. Keep the inputs (the net, the rate, the direction) with the result, because a return is checked against invoices rather than re-derived from totals."]
    ],
    sources: [
      ["Calculator.net — VAT calculator: any two of the four values", "https://www.calculator.net/vat-calculator.html"],
      ["Omni Calculator — VAT: add VAT or remove VAT from a price", "https://www.omnicalculator.com/finance/vat"],
      ["GOV.UK — VAT rates: 20% standard, 5% reduced, 0% zero", "https://www.gov.uk/vat-rates"],
      ["AutoCat — percentage calculator, Tax/VAT card (the tool this page links)", "https://autocatsol.com/dev/percentage-calculator.html"]
    ],
    finePrint: "All three calculator pages and the published rate table were read on 12 December 2026. Neither calculator prints a limit on the number of sums it will do, so no allowance is claimed here; both are free with no account. AutoCat's column describes the percentage page on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "due-date-calculator-from-lmp",
    key: "Calculator.net due date & Omni due date",
    title: "Due Date Calculator: 280 Days From the Last Period",
    desc: "Work out a due date from the first day of the last period — 280 days, or 40 weeks — with the weekday it lands on, beside Calculator.net's four methods and Omni's two.",
    keywords: "due date calculator, pregnancy due date, naegeles rule, edd calculator, 40 weeks from lmp, when is my baby due",
    eyebrow: "Alternatives · Due date",
    h1: "Forty weeks from the last period is the whole rule, and it is arithmetic",
    lede: "The estimated date of delivery is counted from the first day of the last menstrual period, 280 days or 40 weeks later — Naegele's rule, and the default in every calculator that offers it. Calculator.net adds three more starting points: a conception date, an ultrasound and an IVF transfer at day 3, 5 or 6, and it prints the fact that matters most about any of them — that only 4% of births happen on the estimated date. Omni offers the last period and the conception date. AutoCat's date calculator adds 280 days to a date and names the weekday; the same page counts the days between two dates, which is how the weeks so far are read.",
    badges: ["280 days, shown", "The weekday named", "No account"],
    verdictHead: "Use the full calculator when the pregnancy is being monitored. Use the arithmetic when you want to know what date 40 weeks lands on.",
    verdict: [
      "<b>Calculator.net</b> is the one to open when the input is not a period: an ultrasound dating, an IVF transfer at day 5, or a conception date all change the estimate, and it takes each of them. It also says plainly that a due date is a single number standing for a range, and gives the 4% figure rather than the reassurance.",
      "<b>Omni</b> is the tidier of the two and links the neighbours people look for next — the conception date, the reverse due date, the implantation calculator — which is what a due date question usually turns into.",
      "<b>AutoCat</b> is the arithmetic with nothing hidden: the date, plus 280 days, plus the weekday. If the question is “what date is 40 weeks from 1 March”, that is the whole answer, and it is computed in the tab rather than on someone's server."
    ],
    cols: ["Calculator.net due date (free)", "Omni due date (free)", "AutoCat date calculator"],
    rows: [
      ["What you give it", "Last period, conception date, ultrasound, or IVF transfer", "The first day of the last period, or a conception date", "The first day of the last period"],
      ["The rule", "280 days / 40 weeks from the last period", "Naegele's rule, and a conception method", "280 days added to the date"],
      ["Starting points", "4 — last period, conception, ultrasound, IVF at day 3, 5 or 6", "2 — last period, conception", "1 — the 280-day addition"],
      ["Gestational age", "Yes — in weeks and days, such as 22 weeks 6 days", "Yes, in weeks and days", "The days between today and the date, as days and weeks"],
      ["The weekday it lands on", "—", "—", "Yes, named"],
      ["The 37–42 week range", "Explained, with the 4% born on the exact date", "Explained", "Not modelled — one date, not a range"],
      ["Where the date is worked out", "Their page", "Their page", "Your tab"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Last period on 1 March 2026", "Due 6 December 2026", "Due 6 December 2026", "6 December 2026, a Sunday — 280 days later"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "An ultrasound dating beats any rule: it measures the fetus and revises the estimate, which is why a clinician's date can move a week from the arithmetic. Calculator.net takes that date, and it takes an IVF transfer with the embryo's age at day 3, 5 or 6 — the case where the arithmetic is actually exact, because the transfer date is known to the day. Nothing in a browser tab replaces those inputs.",
      "Omni's advantage is the reading around the number: what the trimesters are, what a conception date means for the estimate, and the reverse question — what date a given due date implies for conception. Its pages are written to be read after the calculator rather than instead of it."
    ],
    limitsHead: "What a due date is not",
    limits: [
      "It is a statistical centre, not an appointment. Calculator.net prints the number that should be on every due-date page — only about 4% of births occur on the estimated date — and normal pregnancy runs from 37 to 42 weeks. A date is useful for planning leave and a scan schedule; it is not a deadline the body is keeping.",
      "The 280-day rule also assumes a regular 28-day cycle with ovulation on day 14. A longer or shorter cycle shifts the estimate, which is one reason a dating scan exists. And a due-date calculator is not a pregnancy test, a diagnosis or advice: the answer belongs to a clinician who knows the case, and this page is the arithmetic that gets you to the appointment with a date to discuss."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A date, 280 days, and the weekday — nothing else, nothing uploaded.",
    tools: [
      ["Date Calculator", "Add or subtract days, weeks or months from a date, and count the days between two — the 280-day addition and the weeks so far.", "Open /dev/date-calculator.html"],
      ["Age Calculator", "The exact age in years, months and days, and the countdown to the next birthday once the date arrives.", "Open /dev/date-calculator.html"],
      ["Business Days", "The working days between two dates, when what is being planned is leave rather than a date.", "Open /dev/date-calculator.html"],
      ["Percentage Calculator", "VAT and discounts on the bills that arrive with the baby, at a rate you type.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A due date in three steps",
    steps: [
      ["Take the first day of the last period", "Not the last day, and not the day of conception. The rule counts from day one of the cycle that produced the pregnancy, which is roughly two weeks before conception — using the wrong end of the period moves the date by up to a week."],
      ["Add 280 days", "In the date calculator: start from that date, unit days, amount 280, direction after. The result is the estimate, with the weekday printed beside it — useful for the appointment that will be booked on a working day."],
      ["Count the weeks so far if you want them", "The same page's days-between mode gives the number of days from the last period to today; divide by seven for the week you are in. A dating scan replaces both numbers with a better one, which is the reason to keep the arithmetic in its place."]
    ],
    stripTitle: "autocat · due date · what leaves the tab",
    strip: [
      ["Date sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Saved between visits", "nothing", "ok"],
      ["Ultrasound or IVF input", "none — the 280-day rule only, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Due dates: the questions that come up",
    faq: [
      ["How is a due date calculated?", "By adding 280 days, or 40 weeks, to the first day of the last menstrual period — Naegele's rule. It assumes a 28-day cycle with ovulation around day 14, which is why a dating ultrasound can move the estimate and usually wins when the two disagree."],
      ["How accurate is a due date?", "Calculator.net's own page puts it plainly: only about 4% of births happen on the estimated date, and a normal pregnancy runs from 37 to 42 weeks. The date is a centre for planning, not a prediction of the day."],
      ["Does a longer cycle change the date?", "Yes. Naegele's rule builds in a 28-day cycle; a 35-day cycle usually means ovulation later, so the estimate is early by about a week. That is the case a conception-date calculation or a dating scan handles better than the period rule."],
      ["What is the difference between gestational age and fetal age?", "Gestational age counts from the last period and is the number on every scan report; fetal age counts from conception, about two weeks later. A “40 week” pregnancy is about 38 weeks of fetal development — the two numbers describe the same pregnancy, which is why they never match."],
      ["Why does the date fall on a Sunday?", "Because 280 days is exactly 40 weeks, so the weekday is the same as the one the last period started on. A due date on a Sunday is arithmetic, not a scheduling mistake — the labour does not read the calendar."],
      ["Is this medical advice?", "No. It is the standard arithmetic, printed so the date can be checked and taken to an appointment. Anything about the pregnancy itself — dating, growth, a scan result — belongs to a clinician who has the file, not to a page in a browser tab."]
    ],
    sources: [
      ["Calculator.net — due date calculator: last period, conception, ultrasound and IVF, and the 4% figure", "https://www.calculator.net/due-date-calculator.html"],
      ["Omni Calculator — due date: Naegele's rule and the conception method", "https://www.omnicalculator.com/health/pregnancy-due-date"],
      ["AutoCat — date calculator (the tool this page links)", "https://autocatsol.com/dev/date-calculator.html"]
    ],
    finePrint: "Both calculator pages were read on 12 December 2026. Neither prints a limit on the dates it will take, so no allowance is claimed here; both are free with no account. The 280-day figure and the 37–42 week range are the convention those pages state, not a measurement. AutoCat's column describes the date calculator on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "excel-to-json-paste-cells",
    key: "TableConvert & CodeBeautify",
    title: "Excel Cells to JSON Without Uploading the Workbook",
    desc: "Copy a range out of Excel, paste it, and get a JSON array whose keys are the header row — beside TableConvert's workbook upload and CodeBeautify's in-browser .xlsx reader.",
    keywords: "excel to json, xlsx to json, spreadsheet to json, paste excel to json, convert excel cells to json, excel range to json array",
    eyebrow: "Alternatives · Excel to JSON",
    h1: "The cells are the data; the workbook is just the envelope",
    lede: "Excel to JSON usually means one of two jobs: a .xlsx that has to be parsed, or forty rows on a screen that have to become an array. The second one needs no file at all — copy the range, paste it, and a tab-separated block becomes JSON with the header row as keys. TableConvert takes both routes, an .xlsx/.xls upload or a paste, and handles merged cells and multiple worksheets. CodeBeautify opens .xls and .xlsx in the browser and converts them without sending the data to its server. AutoCat's CSV ⇄ JSON converter takes the paste: tabs are one of its delimiters, the header row can become the keys, and a table preview shows the rows before you copy the JSON.",
    badges: ["Paste, don't upload", "Header row as keys", "No account"],
    verdictHead: "If you have the file, use a workbook reader. If you have the range, don't upload a file to convert forty rows.",
    verdict: [
      "<b>TableConvert</b> is the fuller tool: it reads .xlsx and .xls, understands merged cells and several worksheets, and lets you edit the table before exporting. For a spreadsheet somebody else built, that is the route — the parsing is the hard part and it does it for you.",
      "<b>CodeBeautify</b> is the simpler workbook reader and says plainly that the conversion happens with JavaScript libraries in the browser rather than on its server, which is the right question to ask of any converter that wants a file.",
      "<b>AutoCat</b> is for the copy-paste case: tabs, semicolons or pipes as the delimiter, the first row as object keys, a preview of the table, and JSON out. It cannot open a workbook — that is the honest limit — and for a range that is already on screen, it does not need to."
    ],
    cols: ["TableConvert (free)", "CodeBeautify (free)", "AutoCat CSV ⇄ JSON"],
    rows: [
      ["What you hand it", "An .xlsx or .xls file, or cells pasted from a sheet", "An .xls or .xlsx file", "Cells pasted from a sheet, tab-separated"],
      ["Opens a real workbook", "Yes — several worksheets", "Yes — .xls and .xlsx", "No — a tab cannot read a workbook"],
      ["Merged cells", "Handled", "—", "Not modelled — copy the value down before pasting"],
      ["The first row", "Can become the keys", "—", "Keys, with the header-row switch"],
      ["Delimiter", "Read from the sheet", "Read from the sheet", "Detected, or set: comma, semicolon, tab or pipe"],
      ["Table preview before export", "Yes", "Yes", "Yes — the rows as a table above the JSON"],
      ["Dates", "Read as dates", "—", "As pasted — 45292 stays 45292"],
      ["An Excel input, costed", "5 credits per request on its API", "Free", "$0"],
      ["Account", "Not required on the free page", "Not required", "Never asked"],
      ["Where the conversion happens", "In the browser, as its page states", "In the browser, as its page states", "In the browser, by design"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["A 40-row range", "One conversion", "One conversion", "1 paste, 40 objects out"]
    ],
    strengthHead: "Where TableConvert and CodeBeautify are still the better tool",
    strength: [
      "A real workbook is a zip of XML with shared strings, number formats and cell styles, and reading it properly is not a ten-line job. TableConvert does it, including merged cells — the case that silently shifts a row when it is read naively — and several worksheets, which is what a month-end export usually is. That is a reason to keep it for the file.",
      "CodeBeautify is the lighter of the two and the more explicit about where the work happens: its page says the conversion uses JavaScript libraries and that no Excel data is sent to its server. For a workbook somebody e-mailed you, that is a useful thing for a converter to say."
    ],
    limitsHead: "Where the paste route stops",
    limits: [
      "Two things do not survive the clipboard. Dates: Excel stores 1 January 2024 as 45292, and a pasted cell carries either the formatted text or the serial number depending on the copy — the converter cannot tell which it should have been. Merged cells: a merged region arrives as a value in the first cell and blanks beside it, so the value has to be filled down before the paste.",
      "The rest is size and shape. A paste is one sheet, so a workbook with three tabs is three pastes; a very large range goes through a textarea rather than a parser; and the JSON is an array of objects with the header row as keys, which is right for an API payload and wrong for anything that expects a different shape. None of that is a defect — it is the boundary of a route that never touches a file."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The range, the header row, and the array — in the tab.",
    tools: [
      ["CSV ⇄ JSON", "Tabs, commas, semicolons or pipes, a header row as keys, a preview, and JSON out — or the other direction.", "Open /dev/csv-json-converter.html"],
      ["JSON Formatter", "Validate what came out, with the exact line and column of a stray comma.", "Open /dev/json-formatter.html"],
      ["Sort JSON Keys", "Put the keys in order so the payload stops churning in every diff.", "Open /dev/json-formatter.html"],
      ["SQL Formatter", "Turn the same rows into INSERT statements when the destination is a database, not an API.", "Open /dev/sql-formatter.html"]
    ],
    stepsHead: "Cells to JSON in three steps",
    steps: [
      ["Copy the range, header row included", "Select from the header to the last row and copy. The header row becomes the keys, so a sheet without one produces objects called col1, col2 — readable by a machine and useless in an API payload."],
      ["Paste into the box and pick the delimiter", "A copy out of Excel is tab-separated, and a cell containing a comma arrives quoted, which is exactly the case a naive split gets wrong. Let the converter detect it, or set tab explicitly and watch the preview."],
      ["Check the preview, then copy the JSON", "The preview is the check: a shifted column, a number read as a string, a blank row at the end. Numbers stay numbers, a value like 007 stays text, and the output is an array of objects ready to paste into a request body."]
    ],
    stripTitle: "autocat · excel to json · what leaves the tab",
    strip: [
      ["Cells sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Workbook opened", "no — the range is pasted, stated", "off"],
      ["Data stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Excel to JSON: the questions that come up",
    faq: [
      ["Can I convert a .xlsx file without uploading it?", "Yes — open it in a converter that does the parsing in the browser, which both products on this page say they do, or unzip the .xlsx yourself and read xl/worksheets/sheet1.xml. A tab-based converter cannot open the file at all; it takes the cells, which is the route that never involves an upload in the first place."],
      ["Why do my dates come out as numbers?", "Because Excel stores dates as day counts since 30 December 1899, and 1 January 2024 is 45292. What the clipboard carries depends on how the cell was formatted and copied; a converter that receives 45292 has no way to know it was a date. Format the column as text before copying, or fix the field after the conversion."],
      ["What shape does the JSON come out in?", "An array of objects, one per row, with the header row's values as keys: [{“id”: 1, “name”: “...”}, ...]. That is what an API request body usually wants. If a consumer expects an object keyed by id, or CSV instead, that is a different conversion rather than a setting."],
      ["How do merged cells behave?", "In a workbook reader they are understood and the merged value is assigned to the region. In a paste they are not: the value sits in the first cell and the rest of the region arrives blank, so a row can lose its category. Fill the merged value down in Excel before copying, or convert the file rather than the range."],
      ["Is my spreadsheet uploaded to a server?", "On a paste-and-convert page, no: the text is in the tab and the conversion is a script. On a workbook reader, check the page's own claim — both products here say the parsing happens in the browser — and if the file is client data with a name and an address in it, that claim is the thing to verify before dropping the file."],
      ["What about a sheet with 50,000 rows?", "A paste stops being the right route somewhere in the low thousands: a textarea holds it, but editing and reviewing 50,000 rows in a browser is not a workflow. That is a job for a script — pandas' read_excel and to_json, or a small Node script — run on the file where it already is."]
    ],
    sources: [
      ["TableConvert — Excel to JSON: upload or paste, several worksheets, merged cells", "https://tableconvert.com/excel-to-json"],
      ["TableConvert — pricing: an Excel input is 5 credits per request on the API", "https://tableconvert.com/pricing"],
      ["CodeBeautify — Excel to JSON: .xls and .xlsx, converted with JavaScript libraries", "https://codebeautify.org/excel-to-json"],
      ["AutoCat — CSV ⇄ JSON converter (the tool this page links)", "https://autocatsol.com/dev/csv-json-converter.html"]
    ],
    finePrint: "All three converter pages and TableConvert's pricing page were read on 12 December 2026. Neither converter prints a row or file-size cap on the page read, so none is claimed here; TableConvert's credit price applies to its API, not to its free web page. AutoCat's column describes the CSV ⇄ JSON converter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "apy-calculator-apr-to-apy",
    key: "Omni APY & Investor.gov",
    title: "APY Calculator: What 5% APR Really Earns in a Year",
    desc: "Turn a nominal APR into the effective annual yield compounding produces — 5% monthly is 5.116% — beside Omni's APY calculator and Investor.gov's compound interest tool.",
    keywords: "apy calculator, apr to apy, effective annual rate, apy vs apr, savings apy calculator, compounding frequency yield",
    eyebrow: "Alternatives · APY",
    h1: "The rate on the poster is not the rate you get",
    lede: "An account advertising 5% that compounds monthly pays 5.116% over a year; the same 5% compounded daily pays a hair more, and 5% paid once at the end pays exactly 5%. That difference is APY, and it is the only number worth comparing between two accounts. Omni's APY calculator puts the APR in and an APY field out; Investor.gov's compound interest calculator takes a rate and a range above and below it and shows the balance. AutoCat's compound calculator prints the effective annual growth under its inputs — a nominal 7% compounded monthly reads 7.229% there — and then the year-by-year table behind it.",
    badges: ["APR in, APY out", "The frequency named", "No account"],
    verdictHead: "Compare APYs, not APRs. If a page only gives you the APR, the frequency is the other half of the answer.",
    verdict: [
      "<b>Omni</b> is the most direct of the three: initial deposit, APR, compound frequency, and APY as a field of its own next to the final deposit. If the question is only “what does this rate become”, it is one screen and no scrolling.",
      "<b>Investor.gov</b> is built for the other question — what a monthly contribution turns into over years — and its rate-range input is unusual and useful: it runs the same plan at rates above and below the one you chose, which is how a rate that moves is planned for. Its wording is also the plainest, which matters for a page published by a regulator.",
      "<b>AutoCat</b> prints the effective annual rate and the table in one place: the note under the inputs converts the nominal rate at the frequency you picked, and the yearly rows show the balance compounding, with a CSV of the table when the plan needs to go into a spreadsheet."
    ],
    cols: ["Omni APY (free)", "Investor.gov compound interest (free)", "AutoCat compound interest"],
    rows: [
      ["What you enter", "Initial deposit, APR, compound frequency", "Initial investment, monthly contribution, years, rate", "Starting amount, monthly deposit, rate, years, frequency"],
      ["APY as an output", "Yes — a field of its own", "No — a range of rates above and below yours", "Yes — the effective annual growth, in the note under the inputs"],
      ["APR → APY", "Yes", "Not printed", "Yes — a nominal 7% monthly reads 7.229%"],
      ["Compounding frequency", "A field on the form", "The “Compound It” step", "None, monthly, quarterly or yearly"],
      ["Monthly deposits", "No — a single deposit", "Yes, and a negative amount withdraws", "Yes"],
      ["Year-by-year table", "—", "Yes", "Yes — 1 row per year, with a chart"],
      ["Export the table", "—", "—", "CSV"],
      ["Where the arithmetic runs", "Their page", "Their page", "Your tab"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["5% nominal, compounded monthly, one year", "APY 5.116%", "The balance after a year, not the APY", "5.116%, printed in the note"]
    ],
    strengthHead: "Where Omni and Investor.gov are still the better tool",
    strength: [
      "Omni puts APY front and centre and stops there. When the answer wanted is a single percentage — to put two savings accounts side by side — a field labelled APY is the whole job, and its page links the APR calculator and the APY-versus-APR explainer for the argument that usually follows.",
      "Investor.gov's rate range is the feature no other calculator on this page has: set 5% and a range of two points, and it shows what the same plan looks like at 3% and at 7%. For a retirement projection, that band is more honest than a single line, and the site is a government one, which is a different kind of source from a calculator with advertising on it."
    ],
    limitsHead: "What an APY does not tell you",
    limits: [
      "APY assumes the money stays put for a year and that the rate does not move. A promotional APY that lasts three months, a rate that tracks a central bank, or an account with a monthly fee all break that assumption, and none of it is in the number. A 5.116% APY on 1,000 is 51.16 for the year only if nothing changes.",
      "The comparison also has to be like for like: an APY from a bank is a contractual promise with deposit insurance behind it, while a 5% yield on a crypto lending product is a price, not a promise, and compounding frequency is the least of the differences. Convert the rate, then read what stands behind it — the arithmetic here is the same for both, and the risk is not."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The nominal rate, the frequency, the effective rate, and the table.",
    tools: [
      ["Compound Interest Calculator", "Lump sum, monthly deposit, rate, years and frequency; the effective annual growth, a yearly table, a chart and a CSV.", "Open /dev/compound-interest-calculator.html"],
      ["Doubling Time", "How long the money takes to double at this rate, and what the rule of 72 misses.", "Open /dev/compound-interest-calculator.html"],
      ["Loan Calculator", "The same arithmetic running the other way: what borrowing at that rate actually costs.", "Open /dev/loan-calculator.html"],
      ["Percentage Calculator", "When the difference between two rates is the question, as a percent change.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "An APY in three steps",
    steps: [
      ["Enter the nominal rate and the frequency", "The rate on the product is the APR; the frequency is how often interest is added, and it is printed in the account's terms rather than on the poster. Monthly is the usual answer for a savings account, yearly for a bond that pays once."],
      ["Read the effective rate, not the balance", "The note under the inputs converts the nominal rate at that frequency: 5% monthly is 5.116%, 5% yearly is 5%. That percentage is the APY, and it is the number to compare between two products — the balance is the same arithmetic with the money included."],
      ["Change one thing at a time", "Double the frequency and watch how little the APY moves at 5%: monthly to daily is about three basis points. Then try 12% and see the gap widen — which is the useful lesson, because compounding frequency only matters when the nominal rate is high."]
    ],
    stripTitle: "autocat · apy · what leaves the tab",
    strip: [
      ["Rate and balances sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Saved between visits", "nothing", "ok"],
      ["Continuous compounding", "none — four frequencies, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "APY and APR: the questions that come up",
    faq: [
      ["What is the difference between APR and APY?", "APR is the nominal rate a product quotes; APY is what that rate produces over a year once interest is added and starts earning. With monthly compounding, a 5% APR is a 5.116% APY. For savings, APY is the comparable number; for a loan, the APR is the one that includes fees, which is why the two names mean different things on each side of the balance sheet."],
      ["How do I convert APR to APY?", "APY = (1 + APR ÷ n)^n − 1, where n is the number of compounding periods in a year. At 5% monthly: (1 + 0.05 ÷ 12)^12 − 1 = 5.116%. At 5% quarterly it is 5.095%, and at 5% yearly it is exactly 5%."],
      ["Does compounding frequency matter much?", "At low rates, barely. The gap between monthly and daily compounding at 5% is about three basis points a year — 5.116% against 5.127%. At 12% it is 12.68% against 12.75%, and at 100% nominal (a number nobody offers) the limit is e − 1, about 171.8%. Frequency amplifies a high rate, not a low one."],
      ["Why is my bank's APY slightly different from this?", "Because of rounding and because the compounding rule in the account's terms may not be simple periodic compounding — daily accrual credited monthly produces a slightly different figure from a clean monthly compound, and a leap year adds a day. A bank's APY is the one that appears on the statement; the formula here explains the size of it."],
      ["Is a higher APY always better?", "No. The APY does not say who is paying it or what stands behind it. A deposit account's APY is insured up to a limit and is close to a promise; a much higher yield elsewhere is a price for risk, and in a lending or staking product it can move or stop. Compare APYs between like products, and read the terms before comparing across them."],
      ["Can I see the year-by-year growth?", "Yes — the compound calculator prints a row per year with the balance, the amount paid in and the interest, plus a chart, and exports the table as CSV. That is where an APY becomes concrete: 1,000 at 5.116% is 51.16 in year one, and the second year earns on 1,051.16."]
    ],
    sources: [
      ["Omni Calculator — APY: initial deposit, APR, compound frequency, APY out", "https://www.omnicalculator.com/finance/apy"],
      ["Investor.gov — compound interest calculator: initial investment, monthly contribution, years, a rate range", "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator"],
      ["AutoCat — compound interest calculator (the tool this page links)", "https://autocatsol.com/dev/compound-interest-calculator.html"]
    ],
    finePrint: "Both calculator pages were read on 12 December 2026. Neither prints a limit on the number of runs, so no allowance is claimed here; both are free with no account. The conversion examples are arithmetic: (1 + rate ÷ periods)^periods − 1, worked on this page. AutoCat's column describes the compound interest calculator on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { TWELFTH_A };
