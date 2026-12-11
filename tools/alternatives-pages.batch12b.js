/* =====================================================================
   /alternatives/ batch twelve, part two — five more jobs:

     · a diff that ignores whitespace, so CRLF is not a change
     · a ten-minute countdown, in a tab that keeps the time
     · a QR code that carries the campaign tags in the link
     · keys sorted, so the next diff is about the values
     · a six-digit PIN drawn in the browser, not on a server

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the pages named in each sources block: DiffNow's
   compare-text page (Ignore white space, Ignore case, More options for
   blank lines, files including Word/Excel/PDF, text deleted during the
   comparison) and Diffchecker's (no account, no file size limits,
   custom ignore rules, the unified view free to try and unlimited on
   Pro); vClock's timer page (hour/minute/second boxes, an alert and a
   sound with a Test button, timer links you can bookmark, holiday
   countdowns) and TomatoTimers, whose free tier this cluster already
   records as having no premium tier; Google's Campaign URL Builder
   (six fields and no QR code) and Bitly's free plan (5 links and 2 QR
   codes a month, unlimited scans, 3 custom back-halves, its UTM
   Builder on the paid Core plan); the jq manual (-S / --sort-keys) and
   Python's json module (sort_keys=True); RANDOM.ORG's string generator
   (10,000 strings, 32 characters each, numeric digits, a unique
   option, atmospheric noise) and the Bitwarden password generator
   (free, 14 characters by default, A-Z a-z 0-9 and symbols, a strength
   and crack-time readout).
   ===================================================================== */
"use strict";

const TWELFTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "diff-checker-ignore-whitespace",
    key: "DiffNow & Diffchecker",
    title: "A Diff That Ignores Whitespace, CRLF and Blank Lines",
    desc: "Compare two versions of a file when only the whitespace changed — CRLF against LF, trailing spaces, a re-indent — and see where DiffNow and Diffchecker put that switch.",
    keywords: "diff ignore whitespace, crlf vs lf diff, compare files ignoring whitespace, ignore line endings diff, trailing spaces diff, whitespace only change",
    eyebrow: "Alternatives · Whitespace diff",
    h1: "Every line changed, and nothing did: that is a line-ending",
    lede: "A file saved on Windows ends each line with two characters, CR and LF; the same file saved on a Mac or a Linux box ends them with one. Paste both into a diff that compares characters and every single line is different, which is how a one-word edit looks like a rewrite of a 900-line file. DiffNow puts “Ignore white space” above the text as a checkbox, next to Ignore case, with blank lines under More options. Diffchecker's page lists custom ignore rules for strings, a unified view free to try, and no file-size limit. AutoCat's diff checker has the same three switches — ignore whitespace, ignore case, ignore blank lines — and it splits on the newline, so a CRLF copy and an LF copy are one switch apart from identical.",
    badges: ["CRLF and LF", "Three switches", "No account"],
    verdictHead: "Turn the switch on, read what is left, then decide whether the noise should have been committed at all.",
    verdict: [
      "<b>DiffNow</b> is the one that takes files as well as paste: Word, Excel, PowerPoint and PDF all go in through its Files tab, and its ignore switches sit above the text rather than behind a settings panel. Pasted text and uploaded files are deleted during the comparison, as its page states.",
      "<b>Diffchecker</b> is the roomier reader: side-by-side or unified, a custom rule list for strings you want skipped, and no file-size limit on what you paste. The unified view is free to try and unlimited on its paid plan, which is the one number on its page worth knowing before you paste a long log.",
      "<b>AutoCat</b> is the plainest version: three checkboxes, both views, word-level highlights, and the copied patch or the downloaded .diff. It compares what is in the two boxes and nothing else — no language detection, no custom rules, no saved comparison."
    ],
    cols: ["DiffNow (free)", "Diffchecker (free)", "AutoCat diff checker"],
    rows: [
      ["Ignore whitespace", "Yes — a checkbox above the text", "Custom ignore rules for strings; no whitespace switch on the page read", "Yes — “Ignore whitespace”"],
      ["Ignore case", "Yes", "—", "Yes"],
      ["Ignore blank lines", "Yes — under More options", "—", "Yes"],
      ["How many switches", "3 — white space, case, blank lines", "A custom rule list for strings", "3 — whitespace, case, blank lines"],
      ["Line level, word level or character", "Lines, words and characters", "Smart, word or character", "Line level, with inline word highlights"],
      ["Where the text goes", "Their page — deleted during the comparison, as it says", "Their page", "Your tab — nothing sent"],
      ["Two files instead of a paste", "Yes — Word, Excel, PowerPoint, PDF", "Yes — drop a file in", "No — paste the two texts"],
      ["Save or share a comparison", "Yes — a link", "An account, for a saved comparison", "No — nothing is kept"],
      ["Account", "Not required to compare", "Not required to compare", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["A CRLF copy against an LF copy", "Identical once Ignore white space is on", "The line endings are what the difference is made of", "Identical with the switch on; the switch is off by default"],
      ["Free allowance", "No published cap on pasted text", "Unified view: 5 tries a month", "No counter"],
      ["A 900-line file with one word changed", "One change with the box ticked, 900 lines without", "The line endings read as the change", "One word, with the switch on"]
    ],
    strengthHead: "Where DiffNow and Diffchecker are still the better tool",
    strength: [
      "DiffNow's file handling is the reason to keep it open: two .docx contracts, two spreadsheets, two PDFs, compared without converting them to text first. A whitespace difference inside a Word file is exactly the kind of thing that makes a client think the contract changed, and it is the case a paste box cannot see at all.",
      "Diffchecker's custom ignore rules go further than a whitespace switch: timestamps, build numbers and session IDs can be skipped by value, so a log diff shows the change rather than the noise around it. For a comparison that will be read by somebody else, its side-by-side view with syntax colouring is also the easier one to hand over."
    ],
    limitsHead: "What hiding whitespace can hide",
    limits: [
      "Whitespace is sometimes the change. In Python, Go and YAML, indentation carries meaning; in Markdown, two trailing spaces are a line break. Turning the switch on to make a diff readable can also make an indentation bug invisible, so the useful order is: read the diff with the switch off once to see whether anything structural moved, then with it on to find the edit you cared about.",
      "The line-ending case has a better fix than a switch. A .gitattributes entry of “* text=auto” — or core.autocrlf on Windows — makes the repository store one ending and check out the platform's, so the CRLF change never reaches a diff. Hiding it in the viewer is a convenience; normalising it in the repository is the repair, and a page cannot do that for you."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Three switches, two views, and the patch if you want it.",
    tools: [
      ["Diff Checker", "Line and word highlights, side-by-side or unified, ignore whitespace/case/blank lines, and a copyable patch.", "Open /dev/diff-checker.html"],
      ["Unified Diff & Patch", "Export the difference as a unified diff, or as a .diff file to apply with git apply.", "Open /dev/diff-checker.html"],
      ["JSON Diff", "When the two versions are JSON and key order, not whitespace, is what keeps changing.", "Open /dev/diff-checker.html"],
      ["Sort JSON Keys", "Put the keys in a fixed order so the next diff is about the values and nothing else.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "A whitespace diff in three steps",
    steps: [
      ["Paste both versions", "Copy the raw file rather than the rendered view — an editor's copy can normalise line endings on the way out, which hides the very difference you are looking for. In the two boxes, the original on the left, the changed version on the right."],
      ["Read it once with the switch off", "An indentation move, a deleted blank line at the end of the file, a line that is genuinely different: those have to be seen before they are hidden. If every line is red and none of the text moved, the difference is the line ending."],
      ["Turn on Ignore whitespace, then narrow", "With the switch on, the file that looked rewritten shows its one real edit. Add Ignore case for a renaming pass, or Ignore blank lines for a reflow, and copy the patch only after the remaining difference is the one you meant."]
    ],
    stripTitle: "autocat · whitespace diff · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Comparison stored", "nothing", "ok"],
      ["Custom ignore rules", "none — three fixed switches, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Whitespace and line endings: the questions that come up",
    faq: [
      ["Why does every line show as changed when I changed one word?", "Because the two files end their lines differently. Windows writes CR LF, Unix writes LF, and a character-by-character comparison sees the extra CR on every line. Turning on ignore whitespace removes it; saving both files with the same line ending removes it for good."],
      ["What are CRLF and LF?", "LF — a single byte, 0x0A — is the Unix line ending; CR LF — 0x0D then 0x0A — is the Windows one, inherited from typewriters and kept by DOS. macOS uses LF today, older Mac files used a bare CR. Git can normalise all of it on commit, which is the durable fix."],
      ["Does ignoring whitespace hide real bugs?", "It can. In Python, Go, YAML and Makefiles, indentation is syntax, so a diff with whitespace hidden can show “no change” while a block has moved out of its scope. That is why the order matters: look once with the switch off, then again with it on."],
      ["How do I stop this happening in git?", "A .gitattributes line of “* text=auto” makes git store the canonical ending and check out the platform's, so a Windows contributor's CRLF never lands in history. For an existing repository, renormalising the index once with git add --renormalize . is the one-off that clears the noise already there."],
      ["What is a trailing-space change?", "A space or tab at the end of a line that a formatter or an editor added or removed. It changes nothing for a reader and everything for a version control system, which is why many projects strip it on commit and why a diff full of trailing red marks is usually an editor setting, not an edit."],
      ["Is my file uploaded to compare it?", "On the two products here, the text is pasted or uploaded to their page — DiffNow says pasted text and uploaded files are deleted during the comparison. On the in-tab checker nothing is sent: the two texts stay in the browser, which is why it can work with the network off."]
    ],
    sources: [
      ["DiffNow — compare text: Ignore white space, Ignore case, blank lines under More options", "https://www.diffnow.com/compare-clips"],
      ["Diffchecker — compare text: no account, no file size limits, custom ignore rules, the unified view on Pro", "https://www.diffchecker.com/"],
      ["AutoCat — diff checker (the tool this page links)", "https://autocatsol.com/dev/diff-checker.html"]
    ],
    finePrint: "Both comparison pages were read on 12 December 2026. Neither prints a size limit for pasted text, so none is claimed here; Diffchecker's own page says “no file size limits”, which is its claim, not a measurement. AutoCat's column describes the diff checker on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ten-minute-timer",
    key: "vClock & TomatoTimers",
    title: "Ten Minute Timer That Counts Down in the Tab",
    desc: "A ten-minute countdown with a sound at the end, no account and no app — beside vClock's timer links and holiday countdowns and TomatoTimers' free timers.",
    keywords: "10 minute timer, ten minute timer, countdown timer 10 minutes, ten minute countdown online, timer 10 min no signup, quick timer with alarm",
    eyebrow: "Alternatives · Ten-minute timer",
    h1: "Ten minutes, one tab, and a beep at the end",
    lede: "A ten-minute timer is a small thing people search for constantly: a kettle, a proof, a stretch, a pomodoro cut in half. vClock sets a countdown from hour, minute and second boxes, plays a sound you can test first, and lets a configured timer be saved as a link so the same ten minutes is one bookmark away. TomatoTimers is free with no premium tier, which is the reason it appears on this cluster's other timer page. AutoCat's Pomodoro timer takes any focus length — 10:00 is a field, not a preset — and puts a task list and today's count beside it, with nothing asked for and nothing stored on a server.",
    badges: ["10:00 by typing", "A beep at zero", "No account"],
    verdictHead: "All three count to zero. The choice is what you want beside the clock.",
    verdict: [
      "<b>vClock</b> is the most flexible of the three: hour, minute and second boxes for any length, a date-and-time countdown for something further away, a test button for the alert sound, and a link you can bookmark with the timer already set. Its holiday list is the other thing nobody else on this page has.",
      "<b>TomatoTimers</b> is the quietest of the three and still gives you the method: pick a task, customise the intervals, and the work-and-break cycle runs with themes, lofi ambience and keyboard shortcuts for play and skip. It is free with no premium tier to be sold, which is what makes it easy to recommend.",
      "<b>AutoCat</b> is the one with a work surface: the focus length is whatever you type, the short and long breaks are separate fields, the task list sits beside the count and the finished blocks are counted for the day. Everything stays on the device — the list included."
    ],
    cols: ["vClock (free)", "TomatoTimers (free)", "AutoCat Pomodoro timer"],
    rows: [
      ["Set ten minutes", "Hour, minute and second boxes", "Customisable intervals, as its page says", "Type 10 into the focus-length field"],
      ["Alarm at the end", "A pre-selected sound, with a Test button", "A sound at the end", "A beep, with an on/off switch"],
      ["Save the length", "A timer link you can bookmark", "—", "The field keeps the length for the visit"],
      ["Countdown to a date", "Yes — days, hours, minutes to an event", "No", "No"],
      ["Holiday countdowns", "Yes — a list you can start from", "No", "No"],
      ["A task list beside the timer", "No", "Yes — pick a task, as its page says", "Yes, with today's finished count"],
      ["Focus and break cycle", "No", "Yes — work and break lengths", "Yes — focus, short break, long break"],
      ["Beside the clock", "A holiday list and an event countdown", "Themes, lofi ambience and keyboard shortcuts", "2 more fields — a short and a long break"],
      ["Account", "Not asked on the timer page", "Not required", "Never asked"],
      ["Where it runs", "Their page", "Their page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Free allowance", "No published cap", "Free, no premium tier", "No counter"],
      ["Ten minutes on the clock", "1 timer and 1 alert", "1 timer and 1 alert", "1 block, added to today's finished count"]
    ],
    strengthHead: "Where vClock and TomatoTimers are still the better tool",
    strength: [
      "vClock's bookmarkable timer is the small feature that makes it a habit: set ten minutes once, keep the link, and the next ten minutes is a click rather than three fields. Its event countdown — a date and time, counted down in days, hours and minutes — is a completely different job that the same page also does, and its holiday list means the New Year countdown is already there.",
      "TomatoTimers has the work-and-break cycle in the classic shape — a task to pick, a focus length, a break length — with themes and lofi sound around it and nothing to buy. For a timer that has to be handed to a student, “free, no premium tier” is worth more than any feature list, because it means the page will not start asking for an account halfway through a term."
    ],
    limitsHead: "Where a browser timer stops",
    limits: [
      "A timer is a page, and a page can be closed, reloaded or put to sleep. Every timer here counts against the clock once it has started, but the alert only fires if the tab is still open — a phone that locks, a browser that discards a background tab, or a laptop that suspends will silence it. For anything that must not be missed, an alarm app is the right tool, not a website.",
      "The other limit is that ten minutes is a length, not a method. A countdown does not protect the ten minutes from a notification or a call, and a timer that is reset every time somebody asks a question is a timer that never reaches zero. The task list exists for that reason: one thing in it, and the count is the measure of whether it happened."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A length you type, a list you keep, and a count that stays yours.",
    tools: [
      ["Pomodoro Timer", "Any focus length, short and long breaks, a beep, a task list and today's finished blocks.", "Open /dev/pomodoro-timer.html"],
      ["50-Minute Block", "The 50/10 study block for a longer sitting than ten minutes.", "Open /dev/pomodoro-timer.html"],
      ["Reading Time", "How long a text takes to read, when the ten minutes was really a question about the words.", "Open /dev/word-counter.html"],
      ["Date Calculator", "When the thing being timed is a date rather than ten minutes, count the days instead.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Ten minutes in three steps",
    steps: [
      ["Type the length", "Set the focus field to 10 and the breaks to whatever suits the job — five for a stretch, ten for a longer gap. The timer reads the field, so the same page is a 25-minute pomodoro when the field says 25."],
      ["Start it and keep the tab open", "The count runs on the page's clock, and the beep needs the tab alive at the end. On a phone, that means leaving the browser in the foreground; on a laptop, a background tab that is not discarded will still be there when it ends."],
      ["Put the one task in the list", "The list is the part that makes ten minutes count: one line before starting, a tick at the end. The count of finished blocks for the day sits under it, and it resets at midnight, not when the tab closes."]
    ],
    stripTitle: "autocat · ten-minute timer · what leaves the tab",
    strip: [
      ["Anything sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Task list stored", "on this device only", "ok"],
      ["Runs with the tab closed", "no — a page, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Ten-minute timers: the questions that come up",
    faq: [
      ["Does the timer keep counting if I switch tabs?", "It counts against the clock, so the remaining time is right when you come back. The alert is the part that depends on the page: a background tab that the browser has not discarded will still beep, and one it has suspended will not. Keeping the tab pinned or in the foreground is the workaround."],
      ["Why ten minutes?", "It is the shortest block that still fits a real task — a proof, a stretch, a set of flashcards, a first pass over an inbox — and short enough that starting it costs nothing. The classic pomodoro is 25; ten is what people choose when the day is already fragmented."],
      ["Can I set 10:30 or 9:45?", "On vClock yes, in the second box. On AutoCat the focus length is a field, so 10 and 30 seconds is two entries rather than a preset — the page is built around whole minutes, and a length with seconds in it is a countdown rather than a pomodoro."],
      ["Will it wake my phone?", "No, and no browser timer will. A locked phone suspends the page, so the sound waits until you unlock, which is late. For an alarm that has to arrive on a locked device, use the phone's own timer or alarm — this page is for the ten minutes you are sitting in front of."],
      ["Is there a countdown to a date instead?", "Yes, on vClock: set the date and time and it counts days, hours, minutes and seconds to it. AutoCat's date calculator answers the same question the other way — how many days between today and that date — which is enough when the answer goes into a plan rather than a screen."],
      ["Does the timer cost anything or need an account?", "No. All three pages here are free to open, and none asks for an account before a timer starts. TomatoTimers' free tier is the whole product, vClock's timer page asks for nothing, and the AutoCat page stores its task list on the device rather than in an account."]
    ],
    sources: [
      ["vClock — online timer: hour, minute and second boxes, a tested alert, bookmarkable timer links, holiday countdowns", "https://vclock.com/timer/"],
      ["TomatoTimers — a free pomodoro timer with customisable intervals, a task to pick, themes and lofi sound", "https://www.tomatotimers.com/"],
      ["AutoCat — pomodoro timer (the tool this page links)", "https://autocatsol.com/dev/pomodoro-timer.html"]
    ],
    finePrint: "The vClock and TomatoTimers pages were read on 12 December 2026. Neither prints a limit on how many timers can be run, so none is claimed here; vClock's timer page asks for no account. AutoCat's column describes the pomodoro timer on this site, which is free, needs no account and keeps its list on the device."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "utm-qr-code-generator",
    key: "Google's builder & Bitly",
    title: "Put a UTM Link and Its QR Code in One Place",
    desc: "Tag a campaign link, then turn the tagged link itself into a QR code — beside Google's Campaign URL Builder, which has no QR, and Bitly's free 5 links and 2 QR codes a month.",
    keywords: "utm qr code, utm qr code generator, qr code with campaign tags, tagged link qr code, campaign qr code free, qr code utm parameters",
    eyebrow: "Alternatives · UTM QR",
    h1: "A QR code is a link with the tags baked in",
    lede: "A printed QR code that lands on a page with no campaign parameters tells you a scan happened and nothing about where it came from. The fix is not a special kind of code: it is a tagged URL, encoded. Google's Campaign URL Builder writes those tags and stops there — six fields, no QR. Bitly writes them too and makes a code from the result, on a free plan of 5 links and 2 QR codes a month. AutoCat's UTM builder writes the link with presets for Google, Meta, X and email, reads the tags back out of a link somebody sent you, and prints a QR code of the finished URL from the same box.",
    badges: ["Link and QR together", "Five tags", "No account"],
    verdictHead: "Tag first, encode second. A code made from an untagged link is a poster without a name on it.",
    verdict: [
      "<b>Google's Campaign URL Builder</b> is the reference for what a tag means: its own table says which parameters are required, what each one identifies, and what an example looks like. It has no QR code and no account, which makes it the cleanest place to learn the vocabulary and the wrong place to finish a printed piece.",
      "<b>Bitly</b> is the finished product: a short link with the tags behind it, a QR code that can be repointed and counted, and scan numbers by country and device. The free plan is 5 links and 2 QR codes a month, with unlimited scans; its UTM Builder arrives on the paid Core plan.",
      "<b>AutoCat</b> is the one-step version: the five fields, the presets, the finished URL, and a QR code printed straight from it. No short link and no redirect, so nothing can break later — and nothing can be counted or repointed either, which is the trade."
    ],
    cols: ["Google Campaign URL Builder (free)", "Bitly (free)", "AutoCat UTM builder"],
    rows: [
      ["UTM fields", "6 — source, medium, campaign, id, term, content, plus the URL", "A link box with its UTM builder", "5 — source, medium, campaign, term, content, plus the URL"],
      ["Builds the tagged link", "Yes", "Yes", "Yes, with presets for Google, Meta, X and email"],
      ["A QR code for that link", "No", "Yes — 2 QR codes a month on the free plan", "Yes — a QR of the finished URL, printed from the page"],
      ["Short link or redirect", "No", "Yes — 5 links a month free, unlimited scans", "No — the tagged URL itself"],
      ["Scan counts", "No — GA4 counts the visits after the click", "Yes — scans, countries, devices", "No — a static code with no redirect in it"],
      ["Reads an existing link back", "No", "No", "Yes — the parser, with a capitals warning"],
      ["Account", "Not required", "Required for a QR code", "Never asked"],
      ["Where the code is made", "—", "Their page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["After a year, the code", "Fixed in the print", "Repointable while the plan lasts", "Fixed in the print"],
      ["A printed poster code, costed", "$0", "2 a month, then a paid plan", "$0"]
    ],
    strengthHead: "Where Google's builder and Bitly are still the better tool",
    strength: [
      "Google's builder is the documentation as much as the tool: the table under the form names every parameter, says which are required and gives a worked example of each, which is what a marketing team needs before it invents its own convention. It also produces the plain tagged URL that every other tool — including this one — takes as input.",
      "Bitly's advantage is the number in the report afterwards: scans by country, by device, and over time, with a code that can be pointed somewhere else when the page changes. For a campaign somebody will ask about in a month, a static code cannot answer the question, and a short link plus a dynamic code can."
    ],
    limitsHead: "Where a tagged code goes wrong",
    limits: [
      "Capitals and spaces are the classic error: utm_source=Instagram and utm_source=instagram are two sources to GA4, and a campaign built with both reports half its traffic twice. Google's own documentation is explicit that values are case-sensitive; every tool here can produce either, and only a naming convention prevents it.",
      "The second limit is the code itself. A static QR holds the whole tagged URL, which makes it long: a URL with five tags can pass 120 characters, and the denser the code, the harder it is to scan from a poster or a shop window. A short link solves the density and adds a dependency — if the redirect service stops, the printed code stops with it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The tags, the link and the square, in one box.",
    tools: [
      ["UTM Builder", "Five fields plus the URL, presets for Google, Meta, X and email, a QR code, and a parser for links you receive.", "Open /dev/utm-builder.html"],
      ["UTM Decoder", "Check a link somebody sent you: the tags it carries, and the capitals that will split the report.", "Open /dev/utm-builder.html"],
      ["QR Generator", "A code for something that is not a campaign link: text, Wi-Fi, an SMS, a contact card.", "Open /dev/qr-generator.html"],
      ["SMS QR", "When the scan should open a message rather than a page — a number and a draft inside the code.", "Open /dev/qr-generator.html"]
    ],
    stepsHead: "A tagged QR in three steps",
    steps: [
      ["Write the tags once, in lower case", "Source is where it runs (instagram, newsletter), medium is how (social, email), campaign is which one (spring_sale). Lower case, underscores, no spaces — the convention matters more than the words, because two spellings of one source is the report splitting in half."],
      ["Check the link before the code", "Open the finished URL once. A tag typo still resolves to the page and looks fine; a double question mark or a fragment in the wrong place does not. The decoder in the same box reads a link back, which is the fastest way to see what a colleague actually built."],
      ["Print the code and the URL together", "A QR on a poster is scanned by a phone that may be pointed at the wrong thing; the short URL underneath is the fallback. Test the printed code at the size and distance it will be read, and keep the tagged URL in the campaign document so the report has a key."]
    ],
    stripTitle: "autocat · utm qr · what leaves the tab",
    strip: [
      ["Link and code sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Scan counting", "none — a static code, stated", "off"],
      ["Saved between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Campaign QR codes: the questions that come up",
    faq: [
      ["Can a QR code carry UTM parameters?", "Yes. A QR code carries text, and a tagged URL is text — the scanner opens the link with its parameters intact, so GA4 attributes the visit exactly as it would a click on the same link. The code has to be made from the tagged URL, not from the clean one."],
      ["Should the QR hold the tagged link or a short link?", "Both work. The tagged link is self-contained: no service to keep alive, nothing to break, but a denser code. A short link keeps the code small and can be repointed and counted, and it stops working if the subscription does. Print the tagged URL underneath either way."],
      ["Why does my scan show as direct traffic?", "Because the code did not carry the tags — a common case is a code generated before the link was tagged — or because the tags were stripped by a redirect in between. Also check the parameter names: utm_source with a capital U is not a parameter GA4 reads."],
      ["Do these codes expire?", "A static code does not: the data is in the pattern and there is nothing to expire. A dynamic code depends on the provider's redirect, which is what stops when a plan ends. The risk is on the link, not on the print."],
      ["How do I keep campaign names consistent?", "Write the convention down before the first campaign: lower case, one separator, source always the platform name, medium always the channel type. Google's parameter table is the reference; a shared document with three example links is what stops a team inventing a fourth spelling."],
      ["Does the QR code count scans on its own?", "No. A static code has no redirect, so a scan is only visible as a page view with the campaign parameters on it — which is enough to count visits and not enough to separate a scan from a click. Counted scans need a short link or a dynamic code."]
    ],
    sources: [
      ["Google — Campaign URL Builder: the fields and the parameter table", "https://ga-dev-tools.google/campaign-url-builder/"],
      ["Google Analytics Help — the campaign parameters, and that values are case-sensitive", "https://support.google.com/analytics/answer/1033863"],
      ["Bitly — pricing: 5 links and 2 QR codes a month on the free plan, unlimited scans, UTM Builder on Core", "https://bitly.com/pages/pricing"],
      ["Bitly — QR codes: scans by country and device", "https://bitly.com/pages/products/qr-codes"],
      ["AutoCat — UTM builder (the tool this page links)", "https://autocatsol.com/dev/utm-builder.html"]
    ],
    finePrint: "The Google pages and both Bitly pages were read on 12 December 2026. Google's builder prints no limit because it has none — it composes a URL in the page — and Bitly's free numbers are the plan table's own. AutoCat's column describes the UTM builder on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sort-json-keys",
    key: "jq & Python's json",
    title: "Sort JSON Keys Alphabetically and Diff the Result",
    desc: "Put an object's keys in a fixed order at every depth so the next diff is about the values — with jq -S, Python's sort_keys, or a button in the tab.",
    keywords: "sort json keys, json key sorter, alphabetize json, json keys alphabetical order, order json object keys, sort keys before diff",
    eyebrow: "Alternatives · Sort JSON keys",
    h1: "The keys moved, the values did not, and the diff is a page long",
    lede: "JSON objects are unordered by specification: two documents with the same pairs in a different order are the same JSON, and a diff that compares text does not know that. So a payload that only changed one value arrives as a wall of red, because the service that produced it serialised its keys in a different order. The fix is to sort the keys at every depth before comparing. jq does it with -S, Python with json.dumps(sort_keys=True), and AutoCat's JSON formatter with a Sort keys A–Z button — all three recursive, all three leaving arrays in the order they arrived.",
    badges: ["Every depth", "Arrays untouched", "No account"],
    verdictHead: "Sort both sides, then compare. A sorted pair of documents makes a real difference the only thing left in the diff.",
    verdict: [
      "<b>jq</b> is the reference: -S (or --sort-keys) on input or output sorts every object it passes, and it composes with the rest of jq — a filter to pick a subtree, then sort what is left. If the JSON is in a file or a pipe, this is the shortest path there is.",
      "<b>Python</b> is the one already installed on most machines: json.dumps(obj, indent=2, sort_keys=True) is the whole job in a line, and json.load gives you a real object to inspect first when the file is not valid. For a script that has to do this nightly, that line is the script.",
      "<b>AutoCat</b> is the one with no install: paste, press Sort keys A–Z, read the result, copy or download it. It sorts every object at every depth, leaves arrays alone, and shows the line and column when the document is not valid JSON — which a sort cannot fix."
    ],
    cols: ["jq (free)", "Python's json module (free)", "AutoCat JSON formatter"],
    rows: [
      ["Sorts keys", "Yes — -S / --sort-keys", "Yes — json.dumps(..., sort_keys=True)", "Yes — the “Sort keys A–Z” button"],
      ["Every depth or the top level", "Every object, at every depth", "Every object", "Every object, at every depth"],
      ["Array order", "Untouched", "Untouched", "Untouched — arrays keep the order they arrived in"],
      ["Upper case before lower", "Yes — code points, so Z sorts before a", "Yes — code points, so Z sorts before a", "Yes — code unit order, Z (90) before a (97)"],
      ["Indentation alongside", "2 spaces by default, --indent to change it", "indent=2 or none", "2 spaces, 4 spaces or a tab"],
      ["Validates on the way", "Errors on invalid JSON with a position", "Raises JSONDecodeError with line and column", "Validate, with the line and column of the error"],
      ["What you need installed", "A jq binary for your platform", "Python, which most machines already have", "Nothing"],
      ["Where it runs", "Your shell", "Your Python", "Your tab — nothing sent"],
      ["Account", "—", "—", "Never asked"],
      ["Works with the network off", "Yes", "Yes", "Yes, once the page has loaded"],
      ["A 5 MB document", "Streams it through the filter", "Loads it into memory first", "Loads it into the tab first"],
      ["Two documents one value apart", "The same output, one line of change", "The same output, one line of change", "The same output, 1 line of difference"]
    ],
    strengthHead: "Where jq and Python are still the better tool",
    strength: [
      "jq does not stop at sorting. The same filter can pick a subtree, rename a key, drop a field and sort what remains, which is what a comparison between two API versions actually needs — the sort is one flag among many rather than a page's whole purpose. It also streams, so a 500 MB export is a pipe rather than a browser tab.",
      "Python is the answer when the job repeats: twenty lines that read two files, sort both, and write a diff into a report is a script somebody can run next month. json.load also gives a real traceback with a line and column when the document is broken, which is more than a formatter can say."
    ],
    limitsHead: "Where sorting keys does not help",
    limits: [
      "Sorting fixes order, not formatting. Two documents with the same keys and values still differ if one indents with tabs, escapes its unicode, or writes 1.0 where the other writes 1 — and those are the differences a JSON-aware comparison exists to look past. Sorting is the first step; a semantic diff is the second.",
      "The other limit is that JSON has no order to restore: an array's order is meaningful and is never sorted, and an object's order was never meaningful in the first place. If a consumer depends on key order — some parsers do, wrongly — sorting the keys will break it, and the fix belongs at that consumer rather than in the file."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Paste, sort, copy — and the error line if it is not JSON.",
    tools: [
      ["JSON Formatter", "Sort keys A–Z at every depth, format, minify and validate, with the line and column of an error.", "Open /dev/json-formatter.html"],
      ["JSON Minifier", "The other half of the same box: one line, for a payload that is too big to paste anywhere.", "Open /dev/json-formatter.html"],
      ["JSON Diff", "Compare the two sorted documents and read only the values that moved.", "Open /dev/diff-checker.html"],
      ["CSV ⇄ JSON", "When the pair to compare is a spreadsheet and its JSON export rather than two JSON files.", "Open /dev/csv-json-converter.html"]
    ],
    stepsHead: "Sorted keys in three steps",
    steps: [
      ["Validate before sorting", "A sort of an invalid document is a sort of a text file. Press Validate first: a missing comma or an unquoted key is reported with a line and a column, and fixing that is what makes the rest of the steps meaningful."],
      ["Sort, then read one object", "Sorting is recursive, so the top of the document tells you very little. Read one nested object and check that its keys are in order too — a sorter that only touched the top level is the failure mode worth ruling out."],
      ["Sort both sides and diff", "Do the same to the other version, then compare the two sorted documents. Everything that is left is a value that changed, and the count of differences is now the count of real edits rather than the count of lines."]
    ],
    stripTitle: "autocat · sort json keys · what leaves the tab",
    strip: [
      ["Document sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Saved between visits", "nothing", "ok"],
      ["Custom sort order", "none — A–Z by code unit, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Sorting JSON keys: the questions that come up",
    faq: [
      ["Does key order matter in JSON?", "No. RFC 8259 calls an object an unordered collection of name/value pairs, so two documents with the same pairs in a different order are identical as JSON. Order matters only to the text — a diff, a checksum, a byte comparison — which is exactly where the churn comes from."],
      ["Why does an upper-case key sort before a lower-case one?", "Because all three tools sort by code point, and Z is 90 while a is 97. A case-insensitive sort would interleave them, which is friendlier to read and wrong for a stable file: two keys that differ only in case would then depend on the sort's stability. Code point order is boring and identical everywhere."],
      ["Are arrays sorted too?", "No, and they should not be. An array is ordered data — a list of transactions, a queue, the steps of a process — so sorting it changes the meaning. Only the keys of objects are sorted, at every depth."],
      ["Can I sort by a custom order?", "Not on the AutoCat page: the button is A–Z by code unit and nothing else. jq can rebuild an object with keys in any order you name, and a script can too, but a fixed custom order is a schema decision rather than a formatting one."],
      ["Will sorting change the file's meaning?", "Not for any correct JSON parser. For a consumer that iterates keys in file order and depends on it, yes — and that consumer is already broken, because JSON gives it no guarantee. Sort a copy, or sort on the way into the comparison rather than into the file you ship."],
      ["What about duplicate keys?", "JSON permits them syntactically and says nothing about which one wins; most parsers keep the last. Sorting does not resolve a duplicate — it puts the two copies of the key next to each other, which is the fastest way to see that the document has one."]
    ],
    sources: [
      ["jq 1.8 manual — --sort-keys / -S", "https://jqlang.org/manual/"],
      ["Python — json.dumps, sort_keys", "https://docs.python.org/3/library/json.html"],
      ["RFC 8259 — an object is an unordered collection of name/value pairs", "https://www.rfc-editor.org/rfc/rfc8259.html#section-4"],
      ["AutoCat — JSON formatter (the tool this page links)", "https://autocatsol.com/dev/json-formatter.html"]
    ],
    finePrint: "The jq manual, Python's json documentation and RFC 8259 were read on 12 December 2026. Neither jq nor Python has an allowance to state — both are free software — and the ordering claim is the code-point comparison their documents describe. AutoCat's column describes the JSON formatter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "six-digit-pin-generator",
    key: "RANDOM.ORG & Bitwarden",
    title: "Six-Digit PIN Generator Drawn in Your Own Browser",
    desc: "Make a six-digit PIN or a one-time code with the browser's own random source, not a server draw — beside RANDOM.ORG's string generator and Bitwarden's password generator.",
    keywords: "6 digit code generator, six digit pin generator, random pin number, 4 digit pin generator, one time code generator, numeric code random",
    eyebrow: "Alternatives · PIN codes",
    h1: "A million codes, and the question is who drew yours",
    lede: "A six-digit PIN has 1,000,000 possible values — about 20 bits — which is plenty for a door, a locker or a test fixture and nowhere near enough for anything that guards money. The number itself is easy to produce; the part worth thinking about is where it is produced. RANDOM.ORG draws from atmospheric noise on its server, up to 10,000 strings of up to 32 characters, with numeric digits as one of its character sets. Bitwarden's free generator opens with 14 characters and A–Z, a–z, 0–9 and symbols, plus a strength and crack-time readout. AutoCat's generator draws in the tab from the browser's cryptographic random source, with digits as a character set, a length from 4 to 128, and ten options per click.",
    badges: ["Digits only", "In the tab", "No account"],
    verdictHead: "Pick the source before the number: a PIN is only as good as the randomness behind it.",
    verdict: [
      "<b>RANDOM.ORG</b> is the one with a physical source and a published argument for it: atmospheric noise, a service that has explained its randomness for years, and a form that will draw up to 10,000 numeric strings at once. Its strength is a large batch from a source you can read about; its shape is a request to a server.",
      "<b>Bitwarden</b> is the general-purpose generator most people already trust: free on the web, 14 characters by default, four character sets, and a strength and crack-time estimate that updates as you change them. A PIN is not its default shape, and it will make one when the sets are narrowed.",
      "<b>AutoCat</b> is the narrow version: length 4 to 128, digits only if that is all you tick, ten at a time, with the entropy in bits and an estimate of how long an offline attack would take. Nothing leaves the tab, so a code that will become somebody's lock never crosses a network."
    ],
    cols: ["RANDOM.ORG string generator (free)", "Bitwarden generator (free)", "AutoCat password generator"],
    rows: [
      ["Digits only", "Yes — numeric digits as a character set", "A character-set list that includes 0-9", "Yes — tick Digits 0–9 and nothing else"],
      ["Length", "Up to 32 characters a string", "A length field, 14 by default", "4 to 128 characters, typed"],
      ["How many at once", "Up to 10,000 strings", "One at a time", "Ten options per click, with a copy-all"],
      ["Where the randomness comes from", "Atmospheric noise, drawn on their server", "The browser's random source, per its own page", "The browser's cryptographic random source"],
      ["Every string unique", "An option, like raffle tickets", "—", "No — repeats allowed, like dice"],
      ["A leading zero", "Possible — a string, not a number", "Possible", "Possible — the PIN is a string, so 042918 stays 042918"],
      ["Entropy shown", "—", "A strength and a crack-time estimate", "Bits, and an offline crack estimate"],
      ["Where the draw happens", "Their server", "The browser", "Your tab"],
      ["Account", "Not required", "Not required on the generator page", "Never asked"],
      ["Works with the network off", "No", "—", "Yes, once the page has loaded"],
      ["A six-digit PIN's search space", "1,000,000 codes", "Shown as a crack time", "1,000,000 — about 19.9 bits, stated"]
    ],
    strengthHead: "Where RANDOM.ORG and Bitwarden are still the better tool",
    strength: [
      "RANDOM.ORG's whole point is a source that is not a computer: atmospheric noise sampled and offered as a service, with a long public explanation of why that matters. For a raffle, a draw that has to be defensible to an audience, or a large batch of codes at once, that is a better answer than any browser, and its unique-string option makes a set of tickets in one request.",
      "Bitwarden's generator is the one to use for a password rather than a PIN: length and four character sets, a strength meter, a crack-time estimate, and a passphrase mode from a word list. It is also the generator a team is most likely to have a policy about, which is worth something no single-purpose page has."
    ],
    limitsHead: "What a six-digit code is good for",
    limits: [
      "Twenty bits of entropy is a lock, not a secret. A million possibilities is fine against a person guessing at a door with a 3-attempt lockout and hopeless against an offline attacker who has the hash: at a billion guesses a second, every six-digit PIN is exhausted in a millisecond. That is why a PIN belongs on a device that counts attempts and never on a password field, a voucher system worth money, or anything an API will try without a limit.",
      "The second limit is the draw. Math.random() in a browser is not a cryptographic source, and a code generated from it can be predictable given enough outputs; a page that uses crypto.getRandomValues is drawing from the platform's secure source, which is the same one a password manager uses. And a PIN written into a shared document stops being a PIN — the distribution is the attack, and no generator fixes that."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Digits, a length, ten at a time, drawn in the tab.",
    tools: [
      ["Password Generator", "Digits only for a PIN, or letters and symbols for a password, with entropy in bits and ten options a click.", "Open /dev/password-generator.html"],
      ["Passphrase Generator", "When the code has to be remembered rather than typed on a keypad — words from the EFF list.", "Open /dev/password-generator.html"],
      ["Random String", "The longer version: an API key or a token at 32 characters and up.", "Open /dev/password-generator.html"],
      ["QR Generator", "Put the number in a code so the phone reads it instead of the person typing it.", "Open /dev/qr-generator.html"]
    ],
    stepsHead: "A six-digit PIN in three steps",
    steps: [
      ["Narrow the character set to digits", "A PIN is a number string: untick the letters and symbols so nothing but 0–9 can appear. A leading zero is preserved because the result is a string — 042918 is a six-digit PIN, and a generator that treated it as a number would hand back five digits."],
      ["Set the length and read the entropy", "Six digits is 19.9 bits; four is 13.3. The page prints the number rather than a colour, because the useful question is not “is this strong” but “how many attempts would exhaust it” — and for a six-digit code the answer is under a second offline."],
      ["Generate ten, pick one, and destroy the list", "Ten options make it easy to choose one that is not memorable — 123456 and 111111 are the first two guesses anybody makes. Copy the one you keep and close the tab; a code left in a screenshot or a note is a code somebody else has."]
    ],
    stripTitle: "autocat · pin code · what leaves the tab",
    strip: [
      ["Code sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Generated code stored", "nothing", "ok"],
      ["Rate limiting", "none — a page cannot lock a door", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "PIN codes: the questions that come up",
    faq: [
      ["How many possible six-digit PINs are there?", "1,000,000 — the numbers 000000 to 999999, about 19.9 bits of entropy if each is equally likely. A four-digit PIN is 10,000 values, 13.3 bits. Neither is a secret worth protecting a balance with, and both are fine for a device that counts failed attempts."],
      ["Is a random six-digit PIN safer than one I choose?", "Against a person who knows you, yes — birthdays, anniversaries and repeated digits are the first guesses. Against an attacker with the hash, the difference is small: a million values fall to a modern GPU in under a second either way, so the length matters more than the choice."],
      ["Why is my code missing a leading zero?", "Because it was treated as a number somewhere. 042918 as an integer is 42918, five digits. On this page the result is a string, so the zero is kept — but a spreadsheet cell, a JSON number or a database integer column will strip it unless the field is text."],
      ["Does the browser's random number generator count?", "Math.random() does not — it is a fast statistical generator and its outputs can be predicted from enough of them. crypto.getRandomValues() does: it is the platform's cryptographic source, seeded by the operating system, and it is what a password manager uses. This page draws from the latter."],
      ["Should I use a PIN for a voucher or a gift code?", "Only with rate limiting on the other side. A six-digit code is 1,000,000 values, so a system that lets an attacker try 1,000 codes a minute will find a live one within a day. Codes worth money need eight or more characters, plus a limit on attempts — the generator cannot supply either."],
      ["What about a one-time code from an app?", "That is a different mechanism: a TOTP code is derived from a shared secret and the clock, changes every 30 seconds, and is useless without the secret. A PIN generated here is a fixed value for a lock — it does not change and does not expire, which is exactly why its length is chosen for the threat it faces."]
    ],
    sources: [
      ["RANDOM.ORG — random string generator: 10,000 strings, 32 characters, numeric digits, a unique option, atmospheric noise", "https://www.random.org/strings/"],
      ["Bitwarden — free password generator: character sets, a strength and crack-time readout", "https://bitwarden.com/password-generator/"],
      ["AutoCat — password generator (the tool this page links)", "https://autocatsol.com/dev/password-generator.html"]
    ],
    finePrint: "The RANDOM.ORG and Bitwarden pages were read on 12 December 2026. Neither prints a price for the generator pages read here, so none is claimed; both are free to open. The entropy figures are arithmetic — log2 of the number of possible values — worked on this page, not a vendor's claim. AutoCat's column describes the password generator on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { TWELFTH_B };
