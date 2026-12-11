/* =====================================================================
   /alternatives/ batch eight, part one — five more jobs, each one the
   second or third question a reader of the same tool arrives with:

     · find and replace with a regex, not just test the pattern
     · put a finished query on one line, not pretty-print it
     · read the UTMs already in a campaign link, not build a new one
     · look up the hour in another city right now, not plan a meeting
     · see what an extra monthly payment does to a loan's end date

   Numbers read on LAST_CHECKED from the pages themselves: regex101 (free
   tester, 9 flavours, the diagram, debugger and flavour converter are Pro
   features listed under docs.regex101.com/application/regex101-pro/),
   ExtendsClass (free tester in 6 flavours, no cap printed), SQLFormat
   (formatting in the browser through Pyodide + sqlparse, comments
   removable, no one-line output), Instant SQL Formatter v5.4.93 (30+
   dialects, compact mode with a max line length, no signup), Google's
   Campaign URL Builder (six fields, writes a link, never reads one),
   UTM.io (workspaces, rules, custom permissions, a team tool), timeanddate's
   world clock (143 places on the page read, 7 adjusted for DST),
   WorldTimeBuddy (free to look, sign in to save settings), NerdWallet's
   Personal Loan Extra Payment Calculator (extra payments straight to
   principal, estimate not an offer) and Calculator.net's loan calculator
   (payment and total interest, no extra-payment field).
   ===================================================================== */
"use strict";

const EIGHTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "regex-replace-online",
    key: "regex101 & ExtendsClass",
    title: "Regex Find and Replace, Tested Before You Run It",
    desc: "Swap every match with $1 capture groups and read the result as you type — beside regex101, whose diagram, debugger and flavour converter are Pro features, and ExtendsClass's six-flavour tester.",
    keywords: "regex find and replace, regex replace online, regex substitution tool, bulk replace with regex, javascript regex replace test, sed replace in browser, regex replacement capture groups",
    eyebrow: "Alternatives · Regex replace",
    h1: "Find and replace with a regex, and read every swap before it lands",
    lede: "Testing a pattern tells you what it matches. Replacing with it is the other half of the job: a CSV quotation, a log line, forty table rows that need the same edit. regex101 is the tool most developers open first and it does both — with a substitute pane, and with its diagram, debugger and flavour converter behind Pro. ExtendsClass will run the same pattern in six flavours and shows you the matches. AutoCat's regex page puts the sample, the replace field and the swapped text on one screen and prints each substitution as you type, in the browser's own JavaScript engine.",
    badges: ["Replacement pane", "JavaScript engine", "No account"],
    verdictHead: "All three take a pattern. Only the swap decides whether the edit is safe to run.",
    verdict: [
      "<b>regex101</b> is the better teacher and the wider tool: nine flavours from PCRE2 to Rust, explanations of every token, and a substitute pane that reuses captured values. Its interactive diagram, the backtracking debugger and the flavour converter are the Pro features — the free page tests and explains, and that is most of what a careful pattern needs.",
      "<b>ExtendsClass</b> is the plainest of the three: paste a pattern, pick a flavour, read the highlighted matches. Six engines in one page makes it the quickest way to find out whether a pattern you copied from PHP behaves the same in JavaScript — and it never asks for an account.",
      "<b>AutoCat</b> is built around the second half: the sample, the replacement and the result sit together, so a stray $1 that captures nothing shows up as text in the output instead of in a production update. It runs the classic <em>replace</em> with $1–$9, $&amp; and named groups, all inside the tab."
    ],
    cols: ["regex101 (free)", "ExtendsClass (free)", "AutoCat regex replace"],
    rows: [
      ["What the page is built for", "Testing, explaining and substituting a pattern", "Testing one pattern across six flavours", "Testing the swap itself against a sample"],
      ["Replacement output on the page", "Yes — a substitute pane", "No — matches only", "Yes — the swapped text is the result"],
      ["Capture groups in the replacement", "Yes, numbered and named", "—", "Yes: $1–$9, $& and named groups"],
      ["Starting points on the page", "—", "—", "8 presets: email, ISO date, URL, IPv4, hex colour, Korean mobile, HTML tags, extra spaces"],
      ["Flavours offered", "9, PCRE2 (PHP) by default", "6: PHP, Python, Ruby, JavaScript, Java, MySQL", "JavaScript — the browser's own engine"],
      ["Interactive diagram of the pattern", "Pro", "No", "No"],
      ["Debugger, step by step", "Pro", "No", "No"],
      ["Converter between flavours", "Pro", "No", "No"],
      ["Flags on the pattern", "g, i, m, s, u, x, A, D, U and more", "g, i, m, s, u, y per flavour", "g, i, m, s, u, y"],
      ["Stated free cap", "No cap printed; Pro features marked", "None printed", "None from the tool"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where your text goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where regex101 and ExtendsClass are still the better tool",
    strength: [
      "A pattern is a small program, and regex101 is the only one of the three that explains it: every token, group and quantifier gets a line in the explanation panel, the railroad diagram draws the branches, and the debugger walks the backtracking one step at a time. When a lookbehind is not matching and you cannot see why, that is the page to be on — the three features behind Pro are the ones a person learning a flavour actually needs.",
      "ExtendsClass answers a different worry: whether the pattern you wrote for PHP, Python or MySQL means the same thing in JavaScript. Running the same string through six engines side by side catches the differences before a migration does, and the page never asks you to sign up to do it."
    ],
    limitsHead: "What a replacement pane still has to assume",
    limits: [
      "A replacement is only as good as the sample under it. Every page here applies your pattern to the text you pasted and nothing else, so a rule that works on three lines can still eat a fourth that behaves differently — a trailing newline, a quoted comma, a value that is empty. Run the replace, read the output, then run it on the file itself.",
      "The engine matters more than the flags. AutoCat's page runs JavaScript's own regular expressions, so a PCRE feature — atomic groups, recursion, a <code>\\K</code> — is not there and will fail the pattern rather than approximate it. regex101's Pro converter exists precisely because a pattern in one flavour is not a pattern in another."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "One sample, one pattern, one replacement — and the swapped text under it, updating as you type.",
    tools: [
      ["Regex Tester", "Pattern, flags, presets and a match list beside the replacement output — nothing uploaded.", "Open /dev/regex-tester.html"],
      ["Diff Checker", "When the safest check is the before and after, side by side.", "Open /dev/diff-checker.html"],
      ["Word Counter", "When the edit changed how long the text is.", "Open /dev/word-counter.html"],
      ["Base64 & URL Encoder", "When the replaced text has to travel inside a URL or a header.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "A replacement in three steps",
    steps: [
      ["Paste the sample and the pattern", "Drop in a few representative lines — the ones with quoted commas, empty fields and an accented character — and write the pattern above them. The match list shows what will be hit before you replace anything."],
      ["Write the replacement with its groups", "Type $1, $2 or $& where the captured text should go. The output pane updates on every keystroke, so a group that captured nothing reads as a gap in the result rather than as a surprise later."],
      ["Copy the output, not the rule", "The swapped text is the result: copy it back into the file or the query. The page keeps nothing — reload it and the sample is gone, which is the point."]
    ],
    stripTitle: "autocat · regex replace · what leaves the tab",
    strip: [
      ["Sample text sent anywhere", "0", "ok"],
      ["Replacement applied", "in the tab", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Clipboard", "only on Copy", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Regex replace, the questions that come up",
    faq: [
      ["Can I replace with a capture group instead of the whole match?", "Yes. $1, $2 and so on in the replacement stand for the groups of the pattern, $& stands for the whole match, and a named group is written $<name>. A group that did not participate in the match is replaced with an empty string, which is why the output pane matters more than the pattern looks."],
      ["Does the page run PCRE or JavaScript?", "JavaScript — the same engine the browser runs, so lookahead and lookbehind, named groups and unicode property escapes work, while PCRE-only constructs such as atomic groups, recursion or \\K do not. regex101's converter is the tool for moving a pattern between the two."],
      ["Can I replace across several lines?", "With the dot-all flag (s) a dot matches a newline, and with the multiline flag (m) ^ and $ mark every line rather than the whole text. Both are switches on the page; the sample is the place to prove the result before it touches a file."],
      ["How do I undo a replace that went wrong?", "On this page, by re-running the original text — the tab keeps nothing, so the file you edited is the only copy that matters. That is the argument for reading the output pane first: a replacement is not a preview anywhere, it is a write."]
    ],
    sources: [
      ["regex101 — free tester, 9 flavours; regex diagram, debugger and converter are the Pro features", "https://regex101.com/"],
      ["regex101 Pro — the diagram, debugger and flavour converter", "https://docs.regex101.com/application/regex101-pro/regex-diagram/"],
      ["ExtendsClass — regex tester in PHP, Python, Ruby, JavaScript, Java and MySQL", "https://extendsclass.com/regex-tester.html"],
      ["AutoCat — Regex Tester (the tool this page links)", "https://autocatsol.com/dev/regex-tester.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on pattern length, sample size or the number of tests, so no cap is claimed here; regex101's Pro mark on the three features is taken from its own documentation. AutoCat's column describes the regex page on this site, which is free, needs no account, and runs the browser's JavaScript engine."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sql-minifier-oneline",
    key: "SQLFormat & Instant SQL Formatter",
    title: "Minify SQL to One Line Without Sending the Query",
    desc: "Strip a query's newlines and comments into one line you can paste into a config or a command, beside SQLFormat's in-browser formatter and Instant SQL Formatter's compact mode.",
    keywords: "minify sql, sql one line, compress sql query, sql to single line converter, remove comments from sql, sql compressor online, strip sql comments",
    eyebrow: "Alternatives · SQL minify",
    h1: "A query on one line, without handing it to a formatter",
    lede: "A query leaves the editor in the other direction far more often than people admit: into a shell command, a YAML value, a JSON config, a Slack message that will not be reformatted, a migration file that must stay readable elsewhere. SQLFormat formats in your browser through Pyodide and can drop comments, but its output is still a formatted query. Instant SQL Formatter has a compact mode with a line length you set. AutoCat's SQL page has a minify switch that removes the whitespace and, if you want, the comments — and the result is one line you can paste anywhere.",
    badges: ["One line out", "Comments kept or dropped", "No account"],
    verdictHead: "The same query, three shapes. Two of them are still for reading.",
    verdict: [
      "<b>SQLFormat</b> is the honest one about where it runs: since the move to Pyodide the formatting happens in your browser, and it can strip comments as it formats. What it does not do is the job here — its output is a nicely indented query, because a formatter's whole purpose is line breaks.",
      "<b>Instant SQL Formatter</b> is the widest of the three, with more than thirty dialects and case rules for every kind of identifier. Its compact mode caps the line length at a number you choose, which is the closest a formatter gets to minifying; the page does not say whether the query is formatted in the tab or by the service.",
      "<b>AutoCat</b> does one thing: keyword case as you choose, one line out, and a checkbox that decides whether the comments survive. It is the shape you need for a shell command or a config value, and it parses nothing — which is why it cannot reformat a query, and also why it cannot mangle one."
    ],
    cols: ["SQLFormat (free)", "Instant SQL Formatter (free)", "AutoCat SQL minifier"],
    rows: [
      ["What the page is built for", "Formatting a query for reading", "Formatting 30+ dialects, with a dataflow diagram", "Removing whitespace and comments"],
      ["Output shape", "One clause per line", "Formatted, or compact at a line length you set", "One line"],
      ["Removes comments", "Yes, an option", "—", "Yes, with a checkbox"],
      ["Keyword case", "—", "Per keyword, function, datatype and variable", "Upper, lower or left alone"],
      ["Dialects parsed", "Generic SQL", "30+ including stored procedures", "None — it moves text, not grammar"],
      ["Runs in your browser", "Yes — Pyodide with sqlparse, as the page states", "Not stated on the page read", "Yes"],
      ["Stated free cap", "The API allows 500 requests an hour per IP", "None printed", "None from the tool"],
      ["Account or sign-up", "Not required", "No signup, as the page says", "Never asked"],
      ["Where the query goes", "Your browser, per their own page", "—", "Your tab"],
      ["Works with the network off", "After the runtime is cached", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where SQLFormat and Instant SQL Formatter are still the better tool",
    strength: [
      "A formatter knows SQL. It can find the end of a string literal that contains two dashes, tell a comment from a minus sign, and keep a dollar-quoted function body intact while it reindents everything around it. AutoCat's minifier moves whitespace with a small tokeniser and refuses to guess at the hard cases — if a query has nested quotes it is better to leave the formatting to a tool that parses the dialect.",
      "Instant SQL Formatter's thirty dialects and its case rules for every identifier are what a team with stored procedures needs, and its compact mode with a line length is a real middle ground: 80 characters a line is easier to review than either extreme. SQLFormat's advantage is the opposite one — it is plain, it runs in the tab, and its API answers 500 requests an hour from one address if you want the same output from a script."
    ],
    limitsHead: "What minifying a query actually changes",
    limits: [
      "Minification is safe only as far as the tokeniser understands the text. A line comment that runs to the end of a line, a block comment inside a string, a PostgreSQL function body in dollar quotes — each is a place where removing a newline changes the query rather than tidying it. The checkbox that keeps comments is there for exactly that reason: a query with its comments is easier to prove.",
      "A single line is also the worst shape for review. Nothing on this page will diff two versions of a minified query usefully, and a 4,000-character line in a pull request hides the one changed predicate. Minify at the point of use — the config value, the shell argument — and keep the readable file as the source."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Paste the query, choose the case, drop the comments if you want, and copy one line.",
    tools: [
      ["SQL Formatter", "Format, minify, change keyword case and download the result — nothing uploaded.", "Open /dev/sql-formatter.html"],
      ["Diff Checker", "When two versions of the query have to be compared before either runs.", "Open /dev/diff-checker.html"],
      ["JSON Formatter", "When the query is going into a JSON config and has to survive the escaping.", "Open /dev/json-formatter.html"],
      ["Text Hash", "When the query's exact bytes need a fingerprint for a migration record.", "Open /dev/uuid-hash.html"]
    ],
    stepsHead: "One line in three steps",
    steps: [
      ["Paste the query as it is", "Keep the comments in while you paste — the minifier shows you what it is about to drop, and that is the moment to notice a comment that documents a workaround someone will need later."],
      ["Choose the case and the comments", "Upper-case keywords is the convention most teams read fastest; leaving case alone is right when the query is generated and a formatter has already had its say. Untick comments only when the destination cannot hold them."],
      ["Copy the line", "The result is a single string you can paste into a shell command, a YAML value or a config field. Download it if the destination is a file — the page writes it, the tab keeps nothing."]
    ],
    stripTitle: "autocat · sql minifier · what leaves the tab",
    strip: [
      ["Query sent anywhere", "0", "ok"],
      ["Comments", "kept unless you untick", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Download", "one file, on request", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "SQL minify, the questions that come up",
    faq: [
      ["Is minifying a query the same as formatting it?", "No — they are opposites. A formatter adds the line breaks and indentation a reader needs; a minifier takes them out so the query can live in a value that cannot hold a newline, such as a shell argument, a YAML field or a command-line flag. Both pages exist on this site for that reason."],
      ["Will removing a comment break my query?", "Not usually, but the exceptions matter: MySQL's executable comments (/*! ... */) are code, and a hint such as /*+ INDEX(...) */ is read by the optimiser. The page keeps comments unless you untick the box, and it does not try to tell an executable comment from a note — that judgement is yours."],
      ["Does it change the meaning of the query?", "It should not: whitespace between tokens is collapsed, not deleted inside string literals, and a newline is only removed where it separates statements. Still, a query with a dollar-quoted body or a nested quote is a place where a text-level minifier is the wrong tool, and the page says so rather than pretending to parse."],
      ["Can I minify a whole migration file?", "A file of many statements comes out as one line of many statements, separated by semicolons, which is rarely what a migration runner wants. Minify the single query you are pasting somewhere; keep the file formatted."]
    ],
    sources: [
      ["SQLFormat — free SQL formatter that runs in the browser through Pyodide and sqlparse", "https://sqlformat.org/"],
      ["Instant SQL Formatter — 30+ dialects, compact mode with a max line length, no signup", "https://www.dpriver.com/pp/sqlformat.htm"],
      ["SQLFormat API — the documented request limit", "https://sqlformat.org/api/"],
      ["AutoCat — SQL Formatter (the tool this page links)", "https://autocatsol.com/dev/sql-formatter.html"]
    ],
    finePrint: "Both formatter pages were read on 12 December 2026. Instant SQL Formatter prints neither a size cap nor where the formatting happens, so both are marked as unstated rather than guessed; SQLFormat's request limit is the one on its own API page. AutoCat's column describes the SQL page on this site, which is free, needs no account and never sends the query."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "utm-link-decoder",
    key: "Google Campaign URL Builder & UTM.io",
    title: "Read the UTMs in a Campaign Link — Decode and Audit",
    desc: "Paste a campaign URL and see every utm_ parameter in a table, with the capitals, spaces and unknown keys that quietly break GA4 reports — beside a builder that only writes links.",
    keywords: "utm decoder, check utm parameters, campaign url decoder, utm link audit, ga4 utm parameter checker, decode google analytics campaign link, utm capitals warning",
    eyebrow: "Alternatives · UTM decoding",
    h1: "The link in your inbox already has the campaign tags. What are they?",
    lede: "Half the campaign links a marketer handles were built by someone else: an agency, a partner, a colleague who left. Reading them is its own job — Google's Campaign URL Builder writes a tagged link from six fields and cannot read one back, and UTM.io is a team workspace that enforces conventions for the links it builds. AutoCat's UTM page has a button that reads the parameters out of any URL, lays them in a table, and names the problems that cost you the attribution: capitals in a value, a space that became %20, an unknown utm_ key, a required field that is empty.",
    badges: ["Reads any URL", "Names the broken tag", "No account"],
    verdictHead: "Building a link and reading one are different jobs, and only one of them is free everywhere.",
    verdict: [
      "<b>Google's Campaign URL Builder</b> is the reference for what the parameters mean — it lists all six, marks source, medium and name-or-id as required, and writes the URL. It is also one-way: there is no field to paste an existing link into, which is why a link from a partner is usually read by eye.",
      "<b>UTM.io</b> solves the same problem one level up, for teams: workspaces, saved templates, rules that reject a link that breaks the convention, and custom parameters for affiliates and promotions. That is a real answer for an organisation with ten people building links; the page read publishes no free cap, so none is claimed here.",
      "<b>AutoCat</b> is the reader. Paste a URL, press Read parameters from the URL, and the parameters drop into the builder's fields with a table underneath — plus the warnings that matter: a capital letter in a value, a space, an unknown utm_ parameter, an empty utm_campaign. The QR code and the SVG download are there for the printed version of the same link."
    ],
    cols: ["Google URL Builder (free)", "UTM.io", "AutoCat UTM decoder"],
    rows: [
      ["What the page does", "Writes a tagged URL from 6 fields", "Team builder with rules and templates", "Reads and audits a URL you already have"],
      ["Reads an existing link", "No — it only writes", "—", "Yes, one button, then a table"],
      ["Parameters it knows", "6: source, medium, campaign, term, content, id", "Custom parameters on top of the standard set", "6 standard keys, plus any utm_ key it finds"],
      ["Warnings it raises", "No", "Rules block a link from being built", "4 kinds: capitals, spaces, unknown keys, empty required fields"],
      ["Required fields it names", "Source, medium, and campaign name or id", "Enforced by the team's rules", "utm_source, utm_medium and utm_campaign"],
      ["Custom parameters", "No", "Yes — custom parameters and attributes", "Keeps an unknown utm_ key and says so"],
      ["QR code for the result", "No", "—", "Yes, plus an SVG you can print"],
      ["Stated free cap", "None — free, no account", "No free cap printed on the page read", "None from the tool"],
      ["Account or sign-up", "Not required", "A workspace account", "Never asked"],
      ["Where the link goes", "Their page", "Their workspace", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where the builder and UTM.io are still the better tool",
    strength: [
      "Google's page is the source for the semantics, and it is worth reading once: utm_id names an ads campaign, utm_source names the search engine or newsletter, utm_medium separates paid from email from social, and the other three are optional. A builder that writes the link for you also stops you inventing a seventh parameter, which is the most common way a report ends up with two rows for one campaign.",
      "UTM.io's value is not the form, it is the enforcement: a saved convention, a template per channel and rules that refuse a link with a capital letter in the medium. For a team where links are built by five people and read by an analyst a month later, that is worth a subscription — and the page read does not print what the free plan includes, so it is not compared on a cap here."
    ],
    limitsHead: "What an audit of the link can and cannot fix",
    limits: [
      "Case and spaces are the quiet killers. GA4 treats Facebook and facebook, and Paid_Social and paid_social, as different values, so the same campaign lands in two rows and neither total is right. The page warns on a capital letter in a value, on a space encoded as %20, and on a parameter name in the wrong case — the three that survive a copy and paste.",
      "Reading a link cannot repair history. A link that has been clicked for a month with utm_medium=Paid has already written its rows, and no tool will merge them after the fact; the fix is a corrected link, and the report will carry both values until the old one stops being used. The page names the problem at the moment the link is still editable, which is the only useful moment."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Build one, or read the one you were sent — the same page does both, and the warnings are the point.",
    tools: [
      ["UTM Builder", "Build a tagged link, or read the parameters out of one, with warnings on the tags that break reports.", "Open /dev/utm-builder.html"],
      ["QR Code Generator", "Print the same link as a static code with no service behind it.", "Open /dev/qr-generator.html"],
      ["Base64 & URL Encoder", "When a value inside the link has to be encoded before it is pasted.", "Open /dev/base64-url.html"],
      ["Diff Checker", "When two versions of a campaign link have to be compared character by character.", "Open /dev/diff-checker.html"]
    ],
    stepsHead: "Reading a link in three steps",
    steps: [
      ["Paste the whole URL", "The button reads the query string, not the path, so a link with a fragment or a redirect in front of it still parses. Nothing is fetched: the URL is text in the tab."],
      ["Read the table under the fields", "Each utm_ parameter appears with its value, and a warning line sits under the ones that will split a report — capitals, spaces, an unknown key, an empty required field. The link's own difference from the fields is listed too, so you can see what was already there before you edit."],
      ["Copy the corrected link", "The corrected URL is rebuilt from the fields, so a value you changed is the value in the output. Download the QR SVG only if the link is going on something printed — a static code cannot be edited later."]
    ],
    stripTitle: "autocat · utm builder · what leaves the tab",
    strip: [
      ["Link sent anywhere", "0", "ok"],
      ["Parameters read", "in the tab", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["QR code", "SVG, made locally", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Campaign links, the questions that come up",
    faq: [
      ["How do I read the UTMs in a link somebody sent me?", "Paste the link into the builder and press Read parameters from the URL. Every utm_ parameter it finds is put in the matching field, an unknown utm_ key is kept and named, and a note appears under any value that will split the report — capitals, spaces, mixed-case parameter names. The path and any non-utm parameters stay as they were."],
      ["Why does GA4 show two rows for one campaign?", "Almost always a case or spacing difference in one of the values: Facebook and facebook, or Paid Social and paid_social. GA4 compares the strings exactly, so an edit to the link creates a second value rather than correcting the first. The page warns before the link is used, which is the only point at which it can be fixed cheaply."],
      ["Does changing the link lose the traffic it already had?", "No — earlier clicks keep the values they were tagged with. What changes is that new clicks carry the corrected value, so a report over a long window will show both until the old link stops circulating."],
      ["Is my campaign link sent anywhere when I paste it?", "No. The page parses the query string in the tab and builds the corrected URL from the fields; there is no request that carries the link. The one exception is anything you open from it yourself, such as following the URL to check it."]
    ],
    sources: [
      ["Google Analytics — Campaign URL Builder: six fields, source/medium and name-or-id required", "https://ga-dev-tools.google/campaign-url-builder/"],
      ["Google Analytics — the campaign parameters and what each one means", "https://support.google.com/analytics/answer/1033863"],
      ["UTM.io — team workspaces, rules, templates and custom parameters", "https://utm.io/"],
      ["AutoCat — UTM Builder (the tool this page links)", "https://autocatsol.com/dev/utm-builder.html"]
    ],
    finePrint: "All three pages were read on 12 December 2026. Google's builder is free with no account and prints no limit; UTM.io's page read markets the team product and does not print a free-plan cap, so that cell is left as unstated. AutoCat's column describes the UTM page on this site, which is free, needs no account and parses the link in the tab."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "current-time-in-city",
    key: "timeanddate & WorldTimeBuddy",
    title: "What Time Is It in Another City Right Now",
    desc: "The current hour in any city, with its date, UTC offset and whether it is already tomorrow — beside timeanddate's 143-place world clock and WorldTimeBuddy's saved layouts.",
    keywords: "current time in another city, what time is it in tokyo, world clock right now, time difference between two cities, utc offset right now, time in new york today, date line time difference",
    eyebrow: "Alternatives · Current time",
    h1: "The hour somewhere else, with the date it is already on",
    lede: "Less planning than a meeting planner and more than a glance at a phone: a colleague in Manila asks whether it is too late to call, a payment window closes at 17:00 New York time, a flight lands at 06:20 tomorrow in a city that is a day ahead. timeanddate's world clock shows 143 places ticking at once, and WorldTimeBuddy compares the cities you add but asks you to sign in to keep them. AutoCat's time zone page takes a city, sets it to now with one button, and prints the hour, the date, the UTC offset and whether the calendar day differs.",
    badges: ["One city, now", "Date and offset", "No account"],
    verdictHead: "Looking up the hour now is a smaller job than planning a call, and the tools differ on exactly that.",
    verdict: [
      "<b>timeanddate's world clock</b> is the reference: 143 places on the page read, with the 7 that were adjusted for daylight saving time at that moment marked, and the UTC line underneath. It is a page of clocks — you find your city by scrolling or searching, and nothing is saved for you.",
      "<b>WorldTimeBuddy</b> is a converter first: add the cities you care about and read across a row of hours. Its own instructions end with sign in to save settings, which is the trade — the comparison is free, the layout you build is an account.",
      "<b>AutoCat</b> answers the single question without a grid: pick the city, press Set to now, and read the hour, the weekday, the date on that side of the dateline and the offset in force that day. The offsets come from the browser's own time zone database, so daylight saving is whatever the device already knows."
    ],
    cols: ["timeanddate world clock (free)", "WorldTimeBuddy (free)", "AutoCat current time"],
    rows: [
      ["What the page shows", "143 places ticking at once", "The cities you add, in a row of hours", "One city at a time, with its date and offset"],
      ["Sets to the current moment", "Always live", "Live", "One button — Set to now"],
      ["Shows the date, not just the hour", "Yes, with the weekday", "Yes", "Yes, plus whether it is a different day"],
      ["UTC offset shown", "The UTC line under the clocks", "The offset on each city", "Offset in hours and minutes, and its name"],
      ["Cities available", "143 on the page read", "Any the converter knows", "The list on the page, searchable"],
      ["Daylight saving handled", "Yes — 7 places adjusted at the page read", "Yes", "Yes, from the device's own tz database"],
      ["Keeps your layout", "No account involved", "Sign in to save settings", "Nothing saved — no account"],
      ["Stated free cap", "None printed", "None for looking; saving needs the account", "None from the tool"],
      ["Account or sign-up", "Not required", "Not required to look", "Never asked"],
      ["Where the request goes", "Their page", "Their page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where timeanddate and WorldTimeBuddy are still the better tool",
    strength: [
      "A world clock answers a question a converter cannot: what are people's days doing right now. Seeing Tokyo at 5 a.m. and London at 8 p.m. in the same glance is why the timeanddate page exists, and its DST marking tells you which of those numbers moved this week. For a distributed team the page is a wall clock, not a calculator.",
      "WorldTimeBuddy's grid is the better shape when the question is a range rather than an instant: three cities across a row of hours shows the afternoon that overlaps. Saving that grid to an account is a fair price for a team that opens it every week — it just is a different product from the one-off lookup."
    ],
    limitsHead: "Where a single-city lookup stops being enough",
    limits: [
      "An offset is a fact about a date, not about a city. The page prints the offset in force at that moment and names it, but a date three months out may sit on the other side of a daylight-saving switch, and a city that changed its rules recently will follow whatever the device's database says. For a meeting in the future, the meeting planner is the right page.",
      "Two cities can be on different calendar dates as well as different hours, and that is the mistake a bare clock invites: 23:30 in Seoul is 10:30 the same morning in New York, while 01:00 in Seoul is 12:00 the previous day there. The page marks the different-day rows for that reason, and the note under the result says which day the other city is on."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Pick the city, press Set to now, and read the hour with the date beside it.",
    tools: [
      ["Time Zone Converter", "Twelve zones for one instant, with offsets and a different-day tag, and a best-hour finder for meetings.", "Open /dev/timezone-converter.html"],
      ["Unix Timestamp Converter", "When the time you care about is stored as an epoch and not as a clock.", "Open /dev/timestamp-converter.html"],
      ["Date Calculator", "When the question becomes how many days until that date there.", "Open /dev/date-calculator.html"],
      ["Pomodoro Timer", "When the call is now and you need the hour to stay honest.", "Open /dev/pomodoro-timer.html"]
    ],
    stepsHead: "The hour there, in three steps",
    steps: [
      ["Pick the city", "The list is searchable by city or country, and each city carries the zone it is in rather than a fixed offset — so a city that observes daylight saving follows it without a second choice."],
      ["Press Set to now", "The page fills the date and time with the current instant in that zone. Leave it live or freeze it: the clock keeps running while the field is empty, and typing a value stops it at what you typed."],
      ["Read the offset and the day", "Under the hour, the offset in force that day is printed with its name, and a tag says whether the calendar date there is the one you are on or the next one. Copy the table if the answer is going into a message."]
    ],
    stripTitle: "autocat · current time in a city · what leaves the tab",
    strip: [
      ["City or time sent anywhere", "0", "ok"],
      ["Offset from", "the device's tz database", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Clipboard", "only on Copy", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Current time, the questions that come up",
    faq: [
      ["Is this the same as a time zone converter?", "It is the narrow end of one. A converter takes a time you choose and shows it in several zones; this page answers what the hour is in one city at this moment, with its date and its offset. The converter on the same site is the page for a meeting, a deadline or any time that is not now."],
      ["Why is the offset different from the one I remember?", "Because daylight saving changes it twice a year in most of Europe and North America, and a few countries have changed their rules or dropped DST entirely in the last decade. The page reads the offset in force on the date shown, from the time zone database in your browser, and names it rather than printing a bare number."],
      ["What does a different-day tag mean?", "That the city is on another calendar date at the same instant — the usual case across the Pacific. It matters for anything with a deadline attached: a payment due on the 15th in New York is already the 16th in Seoul for most of the working day."],
      ["Do I need an account to keep a list of cities?", "Not on this page: there is nothing to keep. WorldTimeBuddy stores your layout behind a free sign-in, which is the right shape if you keep the same five cities; this one is for the lookup you make once."]
    ],
    sources: [
      ["timeanddate — The World Clock, 143 places on the page read with DST-marked zones", "https://www.timeanddate.com/worldclock/"],
      ["WorldTimeBuddy — world clock and converter, free to look and sign in to save", "https://www.worldtimebuddy.com/"],
      ["AutoCat — Time Zone Converter (the tool this page links)", "https://autocatsol.com/dev/timezone-converter.html"]
    ],
    finePrint: "Both clock pages were read on 12 December 2026 and the place count and DST marking are what timeanddate printed at that moment; the number of places moves as its list changes. Neither page prints a limit, so none is claimed. AutoCat's column describes the time zone page on this site, which is free, needs no account and reads offsets from the browser rather than a server."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "loan-payoff-calculator",
    key: "NerdWallet & Calculator.net",
    title: "What an Extra Payment Does to a Loan, in Numbers",
    desc: "Add $100 a month and read the new payoff date, the interest saved and the last payment, with a schedule you can download — beside two calculators that stop at the payment.",
    keywords: "loan payoff calculator, extra payment calculator, how much interest do extra payments save, pay off a loan early, loan payoff date, amortization with extra payments, pay off sooner calculator",
    eyebrow: "Alternatives · Loan payoff",
    h1: "An extra $100 a month, and the date it buys back",
    lede: "A loan calculator answers the question you ask before signing. The question after signing is different: what happens if I pay a little more each month? NerdWallet's Personal Loan Extra Payment Calculator does exactly that, and says plainly that it assumes the extra goes to principal. Calculator.net's loan page gives the payment, the total interest and nothing about extras — the payoff question lives on a different one of its calculators. AutoCat's loan page takes the extra payment on both schedules, fixed and equal-principal, prints the new payoff date, the interest saved against the same loan without it, and lets you download the schedule.",
    badges: ["Extra payments", "Two schedules", "CSV download"],
    verdictHead: "The same loan, twice: once as it is, once with the extra, and the difference is the answer.",
    verdict: [
      "<b>NerdWallet</b> frames it well: enter the balance, the APR and the current payment, then add an extra amount and read how many months it removes and the interest it saves. Its notes are the honest part — extra payments are assumed to hit principal, to start next month, and the result is an estimate rather than an offer, with the site's lender list alongside it.",
      "<b>Calculator.net's loan page</b> is the reference for the payment itself: amortised, deferred and bond forms, with total interest printed under each. There is no extra-payment field, and following it to the payoff question means a different calculator further down the site.",
      "<b>AutoCat</b> puts both numbers on one screen: the schedule without the extra, the schedule with it, the months removed and the interest saved, on a fixed payment or an equal-principal loan. The extra is applied to that month's principal and capped by what is left, and the schedule downloads as a CSV if you want to check every row."
    ],
    cols: ["NerdWallet (free)", "Calculator.net (free)", "AutoCat loan payoff"],
    rows: [
      ["The question it answers", "How much an extra amount saves", "The monthly payment and total interest", "Both, and the payoff date the extra buys"],
      ["Schedules offered", "1 — fixed payment", "3 forms: amortised, deferred, bond", "2: fixed payment and equal principal"],
      ["Extra monthly payment field", "Yes", "No — a separate calculator further down the site", "Yes, on both schedules"],
      ["Equal-principal schedule", "—", "Not offered on the loan page", "Yes, beside the fixed-payment one"],
      ["Interest saved, printed", "Yes, against the current payment", "Total interest only", "Saved against the same loan without the extra"],
      ["Runs compared", "2: the current payment and +extra", "1", "2: with and without the extra"],
      ["Schedule you can keep", "The result table on the page", "No download", "CSV download, 1 row per payment"],
      ["Month the extra lands", "Next due date, stated", "—", "The month you add it to, capped by the balance"],
      ["Prepayment penalty", "Tells you to ask the lender", "—", "Not modelled — said on the page"],
      ["Account or contact details", "Not needed for the calculator; the site sells loans", "Not needed", "Never asked"],
      ["Where the figures go", "Their page", "Their page", "Your tab"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where NerdWallet and Calculator.net are still the better tool",
    strength: [
      "NerdWallet's page is written by people who read the loan agreements: it explains that some lenders apply an extra payment to principal only when asked, that others treat it as an early payment and move the due dates, and that a prepayment fee can swallow the saving. That guidance is worth more than the arithmetic, and it is not something a calculator on someone else's site can tell you about your own contract.",
      "Calculator.net is the cleaner calculator of the two: the payment, the number of payments and the total interest are printed under the form with no lead capture, and its amortised, deferred and bond forms cover the shapes a general loan page does not. For the payment itself it is the quicker page."
    ],
    limitsHead: "What the arithmetic cannot know about your loan",
    limits: [
      "Every schedule on every one of these pages assumes a fixed rate and a payment applied exactly as written. Real loans have a daily interest accrual, a payment date that moves at a weekend, and a lender whose rules on extra payments differ — some apply them the day they arrive, some hold them until the next due date, some charge for paying early. The saving printed here is the best case for an extra payment that reaches principal immediately.",
      "The equal-principal schedule is the other trap: on that method the principal slice is fixed and the interest falls every month, so an extra payment changes the schedule more sharply than on a fixed payment — and a calculator that only models the fixed payment will understate what the extra buys. The page shows both for that reason, and neither claims to be your lender's arithmetic."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Balance, rate, term and the extra — and the schedule with and without it, side by side.",
    tools: [
      ["Loan Calculator", "Fixed payment or equal principal, an extra monthly payment, a CSV schedule — nothing uploaded.", "Open /dev/loan-calculator.html"],
      ["Compound Interest Calculator", "When the comparison is paying the loan down or letting the money grow.", "Open /dev/compound-interest-calculator.html"],
      ["Percentage Calculator", "When the rate, the fee or the discount has to be checked by itself.", "Open /dev/percentage-calculator.html"],
      ["Tip & Bill Split", "When the monthly payment is one line of a budget that has to be split.", "Open /dev/tip-split-calculator.html"]
    ],
    stepsHead: "The extra payment in three steps",
    steps: [
      ["Enter the loan as it stands", "The balance still owed, the annual rate and the term — the same three numbers your statement carries. Choose the schedule your lender uses: fixed payment is the common one, equal principal is the method some mortgage and business loans use."],
      ["Add the extra monthly amount", "The page runs the loan twice, once without the extra and once with it, and prints the difference: the payoff date, the months removed and the interest saved. The extra is applied to that month's principal and stops at zero, so a payment larger than the balance does not create a negative row."],
      ["Read the schedule, then download it", "The CSV has one row per payment with the interest, the principal, the extra and the balance left. If you want to check the lender's numbers against someone's, that is the file to compare — not the summary line."]
    ],
    stripTitle: "autocat · loan payoff · what leaves the tab",
    strip: [
      ["Loan figures sent anywhere", "0", "ok"],
      ["Extra payment applied", "to principal, capped", "ok"],
      ["Account or contact details", "not asked", "ok"],
      ["Schedule download", "CSV, on request", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Loan payoff, the questions that come up",
    faq: [
      ["How much does an extra $100 a month save?", "It depends on the rate and the term, which is the whole reason to calculate rather than guess: on a 5-year $10,000 loan at 12%, $100 a month removes well over a year and a noticeable slice of the interest, while on a 30-year mortgage at 3% the same $100 is a rounding error against the balance. The page prints the date and the saved interest for your numbers, with and without the extra."],
      ["Does the extra payment go to principal?", "On this page, yes, and it is capped by the balance. That is the assumption every calculator makes and the one your lender may not: some apply extra money to the next payment instead, which pays interest early rather than reducing the balance. NerdWallet's page says the same thing in more words, and both are right to say ask the lender."],
      ["Why is the equal-principal result different?", "Because the two schedules divide the loan differently. On a fixed payment the interest share falls slowly, so an extra payment saves less per month early on; on equal principal the principal slice is fixed at the start, so the extra shortens the loan more sharply. The page runs both methods on the same loan without the extra, so the comparison is like for like."],
      ["Is a prepayment penalty included?", "No, and no calculator can know yours. A fee of 1–2% of the balance can exceed the interest a small extra payment saves, which is why the page says so under the result instead of printing a saving that may not exist."]
    ],
    sources: [
      ["NerdWallet — Personal Loan Extra Payment Calculator: extra payments to principal, estimate not an offer", "https://www.nerdwallet.com/personal-loans/calculators/loan-payoff"],
      ["Calculator.net — Loan Calculator: payment and total interest, amortised and deferred forms", "https://www.calculator.net/loan-calculator.html"],
      ["AutoCat — Loan Calculator (the tool this page links)", "https://autocatsol.com/dev/loan-calculator.html"]
    ],
    finePrint: "Both calculator pages were read on 12 December 2026. NerdWallet's page is dated on its own site and states its assumptions; Calculator.net prints no cap and asks for nothing. Neither is a lender's quote, and neither is this page. AutoCat's column describes the loan page on this site, which is free, needs no account and keeps the figures in the tab."
  }
];

module.exports = { EIGHTH_A };
