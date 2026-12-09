#!/usr/bin/env node
/* =====================================================================
   The /cheatsheets/ cluster — six cheat sheets for developer long-tail
   searches, written for a page a search result can quote.

   What this cluster is for (playbook 1209 #116): a developer searching
   "cron expressions cheat sheet", "javascript regex cheat sheet" or "jwt
   claims" wants one page of tables and the traps, not a tutorial. Each
   sheet here is that page: the shapes worth memorising in a table, the
   handful of lines that do not mean what they look like, engine output
   read on 2026-12-10, and a link into the free tool that does the work
   in the tab (/dev/cron-parser.html, /dev/regex-tester.html,
   /dev/jwt-decoder.html).

   Three rules held by tests/cheatsheets-pages.test.js:
     - the ticker "$AUTOCAT", holder counts and referral chips stay off
       these pages: a developer looking for a cron line should not land
       on a coin page;
     - each page carries FAQPage + BreadcrumbList structured data that
       matches the questions printed on the page, and a WebPage whose
       dateModified is TODAY;
     - the tool links are paths that exist in this repository, and the
       /cheatsheets/ hub lists every sheet.

   Every number quoted on the three pages was produced on 2026-12-10:
   the cron counts are a walk of every date from 2027-01-01 to
   2036-12-31 (522 Fridays, 120 thirteenths, 15 of them both, 627 in the
   union); the regex outputs came from node v22.14.0 by running each
   pattern in this file's header on the strings shown; the JWT token and
   its verification output were produced by node's crypto module with
   the demo secret written on the page. Nothing is quoted from memory.
   ===================================================================== */
"use strict";

const TODAY = "2026-12-10";

const HUB = {
  title: "Developer Cheat Sheets: Cron, Regex, JWT, Base64, Time, HTTP | AutoCat",
  desc: "Six cheat sheets for the parts of the job nobody memorises — cron expressions and the OR trap, JavaScript regex flags, every JWT claim, Base64 vs Base64URL, Unix seconds against milliseconds, and the HTTP status codes worth knowing.",
  keywords: "developer cheat sheets, cron expressions cheat sheet, javascript regex cheat sheet, jwt claims cheat sheet, base64url cheat sheet, unix timestamp cheat sheet, http status codes cheat sheet",
  lede: "Six sheets, each one page: the lines worth keeping, a table of what each one really does, and the traps that only show up in production — the cron day-of-month OR rule, a /g regex that remembers where it stopped, a JWT that decodes perfectly and verifies to nothing, a Base64 string that arrives with a space in it, a timestamp three digits too long, and a 403 where a 401 belonged. Every example was run on 10 December 2026 and names the runtime it was run in."
};

const PAGES = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "cron-expressions-cheatsheet",
    tag: "cron · scheduling",
    question: "Cron expressions cheat sheet: 20 lines and what each one really does",
    shortQ: "The cron expressions cheat sheet",
    card: "Twenty cron lines with what each one actually runs, from every five minutes to the Friday-the-13th line that fires 627 times.",
    title: "Cron Expressions Cheat Sheet: 20 Lines and the OR Trap | AutoCat",
    desc: "Twenty cron expressions you actually need, each with what it really runs — plus the day-of-month OR day-of-week rule that turns one line into 627 runs, and what changes in Quartz.",
    keywords: "cron expressions cheat sheet, crontab examples, cron every 5 minutes, cron day of week, cron */15, crontab percent, quartz cron expression, crontab friday the 13th",
    lede: "A crontab is five fields and a command, and twenty lines cover most of what anyone ever needs. The trouble is that three of those lines do not mean what they read: a line naming both day fields fires on either, a percent sign becomes a newline before the shell sees it, and the same six numbers mean something else in Quartz. Here is each line with what it actually runs, counted on a calendar.",
    short: [
      { b: "Five fields, in this order.", t: "minute, hour, day-of-month, month, day-of-week. `*` is every value, `,` lists, `-` ranges, `/` steps — so `*/15` in the minute field is 0, 15, 30 and 45." },
      { b: "Both day fields are ORed.", t: "When day-of-month and day-of-week both name days, the line fires on either one. `0 0 13 * 5` runs every 13th and every Friday — 627 runs in ten years, not the 15 it looks like." },
      { b: "Quartz is a different language.", t: "A Quartz CronTrigger has six or seven fields with seconds first, counts Sunday as 1, and needs `?` in one day field. `L`, `W` and `#` do not exist in Vixie cron, and `0` is not a weekday there." }
    ],
    blocks: [
      { h: "The five fields", p: [
        "Vixie cron — the implementation behind Debian and Ubuntu's cron, cronie on RHEL and most BSDs, and BusyBox in a lot of containers — reads five fields and a command. Month and weekday names are accepted in the three-letter form, and case does not matter."
      ], table: {
        head: ["Field", "Values", "Special characters"],
        rows: [
          ["minute", "0–59", "<code>*</code> <code>,</code> <code>-</code> <code>/</code>"],
          ["hour", "0–23", "<code>*</code> <code>,</code> <code>-</code> <code>/</code>"],
          ["day of month", "1–31", "<code>*</code> <code>,</code> <code>-</code> <code>/</code>"],
          ["month", "1–12 or JAN–DEC", "<code>*</code> <code>,</code> <code>-</code> <code>/</code>"],
          ["day of week", "0–7 or SUN–SAT (0 and 7 are Sunday)", "<code>*</code> <code>,</code> <code>-</code> <code>/</code>"]
        ]
      }, after: [
        "A step starts at the field's own minimum, not at zero. That is why <code>*/3</code> in the month field is January, April, July and October, and <code>*/2</code> in the day-of-week field is Sunday, Tuesday, Thursday and Saturday."
      ] },

      { h: "Twenty lines, and the catch in each", p: [
        "Every line below is a full schedule. The last column is the part that costs an afternoon if nobody says it out loud."
      ], table: {
        head: ["Expression", "What it runs", "The catch"],
        rows: [
          ["<code>* * * * *</code>", "every minute", "1,440 runs a day — a health check at this rate is a load test"],
          ["<code>*/5 * * * *</code>", "every five minutes, on the 0s", ":00 :05 :10 … :55, twelve an hour, all on the edge of the clock"],
          ["<code>0 * * * *</code>", "top of every hour", "a job that takes 61 minutes overlaps itself every hour"],
          ["<code>30 2 * * *</code>", "02:30 every day", "the hour a spring DST change skips: on that day it may not run at all"],
          ["<code>0 9 * * 1-5</code>", "09:00 Monday to Friday", "1 is Monday here — a cron that reads 1 as Sunday is not this one"],
          ["<code>0 0 * * 0</code>", "Sunday at midnight", "7 is also Sunday, so two people write the same line two ways"],
          ["<code>0 0 1 * *</code>", "the first of every month", "midnight in the host's timezone, not UTC unless TZ says so"],
          ["<code>0 0 1,15 * *</code>", "the 1st and the 15th", "comma lists values, and a space after the comma breaks the line"],
          ["<code>0 4 * * 6</code>", "04:00 on Saturday", "6 is Saturday, not Sunday"],
          ["<code>0 22 * * 1-5</code>", "22:00 on weekdays", "261 weekdays in 2027: a nightly report is 261 emails, not 365"],
          ["<code>0 6,18 * * *</code>", "06:00 and 18:00 every day", "two runs from one line; the 18:00 half is not repeated"],
          ["<code>*/15 9-17 * * 1-5</code>", "every 15 minutes, 09:00–17:45", "36 runs a weekday, 9,396 in 2027 — check what that costs"],
          ["<code>0 9-17/2 * * *</code>", "09, 11, 13, 15 and 17 o'clock", "a step inside a range starts at the range's start, not at 0"],
          ["<code>0 0 1 */3 *</code>", "1 January, April, July, October", "<code>*/3</code> on months starts at 1; call it quarterly only if that is what you meant"],
          ["<code>0 0 29 2 *</code>", "29 February", "three runs in 2027–2036 — a leap-year-only job, silently"],
          ["<code>0 0 13 * 5</code>", "every 13th, plus every Friday", "the OR rule: 627 runs in ten years where Friday the 13th is 15"],
          ["<code>0 0 * * 1#1</code>", "the first Monday (Quartz)", "Vixie cron has no <code>#</code>; the line is rejected or misread"],
          ["<code>0 0 L * ?</code>", "the last day of the month (Quartz)", "<code>L</code> and <code>?</code> are Quartz; Vixie needs a guard instead"],
          ["<code>@daily</code> <code>@reboot</code>", "00:00 daily; when the daemon starts", "nicknames are Vixie/cronie, not POSIX — and <code>@reboot</code> is daemon start, not boot"],
          ["<code>0 0 1 1 *</code>", "New Year's midnight, host time", "a container on UTC celebrates in Seoul at 09:00"]
        ]
      } },

      { h: "The line that is not Friday the 13th", p: [
        "The rule is in the man page, word for word: <i>\"The day of a command's execution can be specified by two fields — day of month, and day of week. If both fields are restricted (i.e., aren't *), the command will be run when either field matches the current time.\"</i>",
        "Walk the calendar from 2027 to 2036 and the cost is visible:"
      ], code: { lines: [
        "0 0 13 * 5  /usr/local/bin/payroll.sh",
        "",
        "# every 13th of the month      -> 120 runs",
        "# every Friday                 -> 522 runs",
        "# both (a Friday the 13th)     ->  15 of those days",
        "# what this line actually runs -> 627",
        "# what the author meant        ->  15"
      ] }, after: [
        "The same arithmetic on <code>0 3 1 * 1</code> — \"the first Monday\", as most people read it — is 522 Mondays plus 120 firsts of the month, minus the 18 days that are both: <b>624 runs</b> where 18 were meant. No error, no warning, no line in a log that says the schedule is wrong; the job simply runs thirty-five times more often than it was written to."
      ], warn: "A field that begins with an asterisk counts as unrestricted in Vixie's implementation — <code>*/2</code> in the day-of-week field does not trigger the OR rule. The union only happens when both day fields name concrete days." },

      { h: "Day-of-week numbering, side by side", p: [
        "This is the second most common reason a line runs on the wrong day. The number 1 means Monday in one implementation and Sunday in the other, and neither will tell you which one you are running."
      ], table: {
        head: ["Day", "Vixie cron (5 fields)", "Quartz CronTrigger (6 or 7 fields)"],
        rows: [
          ["Sunday", "<code>0</code> or <code>7</code>", "<code>1</code>"],
          ["Monday", "<code>1</code>", "<code>2</code>"],
          ["Friday", "<code>5</code>", "<code>6</code>"],
          ["Saturday", "<code>6</code>", "<code>7</code>"]
        ]
      }, after: [
        "Quartz also has no weekday <code>0</code> at all, so <code>0 0 0 ? * 0</code> fails to parse while <code>0 0 0 ? * 1</code> quietly means Sunday. When a schedule lives in a framework, read the framework's cron parser, not the host's man page."
      ] },

      { h: "Three ways to ask for the first Monday", ul: [
        "<b>crontab with a guard.</b> Run it every Monday and let the job decide: <code>0 0 * * 1 [ \"$(date +\\%d)\" -le 7 ] &amp;&amp; /usr/local/bin/report.sh</code>. The guard is a shell test, so it needs <code>sh</code>, and the percent must be escaped.",
        "<b>systemd timer.</b> <code>OnCalendar=Mon *-*-01..07</code> says both parts in one expression and ANDs them. <code>systemd-analyze calendar 'Mon *-*-01..07'</code> prints the next runs, so the answer is checked, not assumed.",
        "<b>Quartz.</b> <code>0 0 0 ? * 2#1</code> — <code>#1</code> is the first occurrence of that weekday in the month. It is Quartz-only syntax and does not survive a copy into a crontab."
      ] },

      { h: "The percent sign eats the rest of the line", p: [
        "In a crontab, an unescaped <code>%</code> is replaced with a newline before the shell sees the line, and everything after the first one becomes the command's standard input. A command that uses <code>date</code>'s format characters works in the terminal and truncates in cron:"
      ], code: { lines: [
        "0 0 * * * echo \"run at $(date +%Y-%m-%d)\" >> /var/log/job.log",
        "#                     ^ the command ends here; %Y-%m-%d becomes stdin",
        "",
        "0 0 * * * echo \"run at $(date +\\%Y-\\%m-\\%d)\" >> /var/log/job.log",
        "#                       ^ escaped: the shell receives the format string"
      ] }, after: [
        "The same escaping rule applies inside a backtick or <code>$( )</code>, which is where people forget it. If the line is long enough to need a script, put it in a script — a crontab is five fields plus one command, not a place for logic."
      ] },

      { h: "Quartz: the same job, written correctly", p: [
        "Quartz takes seconds first, then minute, hour, day-of-month, month, day-of-week and an optional year. It requires <code>?</code> in one of the two day fields, so the ambiguity above cannot be written — but that also means Quartz cannot AND a day of month with a day of week in one expression, so \"Friday the 13th\" still needs a check inside the job."
      ], table: {
        head: ["Want", "Quartz expression", "Note"],
        rows: [
          ["09:00 on weekdays", "<code>0 0 9 ? * MON-FRI</code>", "<code>?</code> in day-of-month, names in day-of-week"],
          ["last day of the month", "<code>0 0 0 L * ?</code>", "<code>L</code> is 28, 29, 30 or 31 as the month requires"],
          ["the third Friday", "<code>0 0 0 ? * FRI#3</code>", "no run in a month without a third Friday"],
          ["nearest weekday to the 15th", "<code>0 0 0 15W * ?</code>", "<code>15W</code> moves to Friday or Monday, never across a month"],
          ["Friday the 13th", "not expressible", "Quartz does not AND the two day fields; guard inside the job"]
        ]
      } },

      { h: "Before it ships, print the next ten runs", p: [
        "Every one of the mistakes above is visible in a next-run list, and invisible in the line itself. Paste the expression into the [[cron parser|/dev/cron-parser.html]]: it reads the five fields in plain English and prints the next ten runs. For <code>0 0 13 * 5</code> the list alternates between Fridays and the 13th, which is the fastest way to see the OR rule on your own schedule. It refuses Quartz's <code>L</code>, <code>W</code>, <code>#</code> and seconds field instead of guessing, because those mean different things depending on the implementation.",
        "The long-form version of the OR rule, with the same calendar counts, is the Q&amp;A answer [[why cron day-of-month and day-of-week are ORed|/qa/cron-day-of-month-day-of-week-or-rule.html]]."
      ] }
    ],
    faq: [
      { q: "Why does my cron line run on days I did not name?", a: "Because both day fields are restricted and cron ORs them. If day-of-month is 13 and day-of-week is 5, the command runs on every 13th and every Friday — 627 times in the ten years from 2027, where the 15 Fridays that fall on the 13th are all you wanted. Put the second condition inside the job, or move the schedule to a systemd timer where OnCalendar= ANDs the two parts." },
      { q: "Does */5 in the hour field mean five past the hour?", a: "No. A step in a field means every fifth value of that field, starting from its minimum: */5 in the hour field is 00:00, 05:00, 10:00, 15:00 and 20:00 — five runs a day, not one at :05. Five past the hour is 5 in the minute field." },
      { q: "Why does the command work in my shell and fail in cron?", a: "Four usual reasons, in order: cron runs /bin/sh with a minimal PATH, so a binary that is in your interactive PATH is not on cron's; an unescaped % truncates the line; the working directory is the user's home, not where you tested; and cron has no terminal, so anything that asks a question or reads stdin hangs or gets nothing. Put absolute paths in the line and let a script hold the rest." },
      { q: "Is the day-of-week number the same in every cron?", a: "No. Vixie cron, cronie and BusyBox count 0 and 7 as Sunday and 1 as Monday; Quartz counts 1 as Sunday and 7 as Saturday and rejects 0. A schedule copied from a Java or .NET project into a crontab therefore runs on the wrong day, silently. Check which implementation the host runs before you trust the number." },
      { q: "How do I run a job every 30 seconds with cron?", a: "You cannot: five fields have a one-minute minimum, and a line with seconds is either rejected or read as a different field. Use a systemd timer with OnUnitActiveSec=30s, or a long-running process that sleeps — and if you keep cron, make the job take a lock so a run that overruns the minute does not start a second copy." }
    ],
    links: [
      { h: "/dev/cron-parser.html", t: "Cron Expression Parser", d: "Five fields in plain English, the next ten run times and a field-by-field builder — in the tab, nothing sent anywhere." },
      { h: "/qa/cron-day-of-month-day-of-week-or-rule.html", t: "Q&A: why the two day fields are ORed", d: "The same rule with the man-page wording, the calendar arithmetic and the three ways to get an AND." },
      { h: "/dev/date-calculator.html", t: "Date Calculator", d: "Weekday of a date and the days between two — the arithmetic behind a run count like the ones above." },
      { h: "/dev/timestamp-converter.html", t: "Unix Timestamp Converter", d: "The other half of a scheduling bug: an epoch number in a log line turned into a date in UTC or a named zone." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "javascript-regex-cheatsheet",
    tag: "JavaScript · RegExp",
    question: "JavaScript regex cheat sheet: flags, patterns and the five traps",
    shortQ: "The JavaScript regex cheat sheet",
    card: "Every flag, twenty patterns, and the five traps that only bite in JavaScript: a stateful g, a Unicode class that needs u, lookbehind on older Safari.",
    title: "JavaScript Regex Cheat Sheet: Flags, Patterns, Traps | AutoCat",
    desc: "What each JavaScript regex flag changes, twenty patterns worth keeping, and the five traps that only bite here — a stateful /g, \\p without u, lookbehind on older Safari.",
    keywords: "javascript regex cheat sheet, js regex flags, regex lookbehind safari, regex lastindex, unicode property escapes, regex test true then false, regex catastrophic backtracking",
    lede: "Most regular expressions that break in JavaScript break for one of five reasons, and none of them is the pattern you see in the debugger: a /g regex that remembers where it stopped, a Unicode class that needs a flag to mean anything, lookbehind on a browser that predates it, a $ that is stricter than the PCRE you copied from, and a nested quantifier that turns one short string into a minute of CPU. Each one below was run in node v22.14.0 and the output is quoted.",
    short: [
      { b: "A flag changes what the pattern means.", t: "`g` finds every match, `i` folds case, `m` makes `^` and `$` per line, `s` lets `.` match a newline, `u` turns on Unicode, `y` anchors at `lastIndex`, and `d` adds match indices." },
      { b: "`g` makes the regex an object with state.", t: "A `/g` regex carries `lastIndex`. `r.test(s)` twice on the same string returns true, then false, because the second call starts where the first stopped." },
      { b: "`\\p{…}` without `u` is the letter p.", t: "`/\\p{L}/` in a non-Unicode regex matches the literal text `p{L}`, so it neither throws nor works — the worst combination." }
    ],
    blocks: [
      { h: "Flags, one line each", p: [
        "Flags are part of the pattern, not a setting on the call: <code>/a/g</code> and <code>/a/</code> are two different objects with two different behaviours. Every flag below is in the language today; the table names the one trap each carries."
      ], table: {
        head: ["Flag", "What changes", "The trap"],
        rows: [
          ["<code>g</code>", "finds every match, not the first", "the regex keeps <code>lastIndex</code> between calls"],
          ["<code>i</code>", "case-insensitive matching", "it is case folding, so <code>/i/i.test(\"İ\")</code> is false"],
          ["<code>m</code>", "<code>^</code> and <code>$</code> match at every line break", "without it, a multi-line string is one line"],
          ["<code>s</code>", "<code>.</code> matches a newline as well", "older code writes <code>[^]</code> for the same thing"],
          ["<code>u</code>", "Unicode mode: <code>\\p{…}</code>, <code>\\u{1F600}</code>, code points", "a pattern that only works with it does not throw without it — it matches text"],
          ["<code>y</code>", "sticky: match only at <code>lastIndex</code>", "stateful like <code>g</code>, and resets when a match fails"],
          ["<code>d</code>", "adds <code>.indices</code> for every group", "newer than the rest; a polyfill reads nothing"],
          ["<code>v</code>", "Unicode sets: <code>[\\p{L}--[a-z]]</code>, nested classes", "replaces <code>u</code>; the two cannot be combined"]
        ]
      } },

      { h: "Twenty patterns worth keeping", p: [
        "Each row was run against the string in the middle column on 10 December 2026. None of them validates anything the way a parser does — a shape check is a filter, not a proof, and the note says where each one stops."
      ], table: {
        head: ["Pattern", "Matches", "Where it stops"],
        rows: [
          ["<code>/^[\\w.+-]+@[\\w-]+\\.[\\w.]+$/</code>", "<code>lee.jun+tag@mail.example.co.kr</code>", "a shape, not an address that exists"],
          ["<code>/^\\d{4}-\\d{2}-\\d{2}$/</code>", "<code>2026-12-10</code>", "it also accepts <code>2026-13-45</code>: shape, not a date"],
          ["<code>/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i</code>", "a v4 UUID", "a UUID that is well formed and not yours"],
          ["<code>/https?:\\/\\/[^\\s\"'&lt;&gt;]+/</code>", "a URL in prose", "stops at the first quote or angle bracket"],
          ["<code>/^#[0-9a-f]{3,8}$/i</code>", "<code>#1AE</code>", "accepts 5 and 7 digits, which no browser renders"],
          ["<code>/\\b\\d{1,3}(?:,\\d{3})+\\b/</code>", "<code>1,234,567</code>", "does not read the number; grouping only"],
          ["<code>/&lt;(\\w+)[^&gt;]*&gt;/</code>", "the first tag name of an HTML string", "not a parser: a <code>&gt;</code> in an attribute ends it"],
          ["<code>/\\s+/g</code>", "one run of whitespace", "with a <code>replace</code>, collapses all of it to one space"],
          ["<code>/^\\s+|\\s+$/g</code>", "leading or trailing whitespace", "<code>String.prototype.trim</code> is clearer and faster"],
          ["<code>/(\\d{4})-(\\d{2})-(\\d{2})/</code>", "a date with three groups", "use named groups when there are more than two"],
          ["<code>/(?&lt;y&gt;\\d{4})-(?&lt;m&gt;\\d{2})-(?&lt;d&gt;\\d{2})/</code>", "the same, addressable by name", "<code>.groups</code> is undefined when there is no match"],
          ["<code>/(?&lt;=\\$)\\d+(?:\\.\\d{2})?/</code>", "<code>19.99</code> in \"price $19.99\"", "lookbehind: Safari 16.4 and later"],
          ["<code>/(\\w)\\1+/</code>", "<code>oo</code>, <code>kk</code>, <code>ee</code> in \"bookkeeper\"", "backreferences cannot be used in a lookbehind"],
          ["<code>/[^\\x00-\\x7F]/</code>", "any non-ASCII character", "counts an emoji as one code unit, not one character"],
          ["<code>/[\\u{1F300}-\\u{1FAFF}]/u</code>", "an emoji", "needs <code>u</code>; ranges over code points are not ranges over UTF-16"],
          ["<code>/\\p{Script=Hangul}/u</code>", "안녕", "needs <code>u</code>; without it, the literal text again"],
          ["<code>/^\\p{L}[\\p{L}\\p{N}_-]{2,31}$/u</code>", "이준열", "letters from any script, so it accepts names you did not expect"],
          ["<code>/&lt;[^&gt;]*&gt;/g</code>", "every tag in a string", "a way to strip markup from text you trust, never to sanitise HTML"],
          ["<code>/\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?/i</code>", "<code>1.5e-3</code>", "<code>\\d</code> is ASCII; use <code>\\p{Nd}</code> for other digits"],
          ["<code>/[.*+?^${}()|[\\]\\\\]/g</code>", "a regex metacharacter", "the escape you write by hand; <code>RegExp.escape</code> is not everywhere yet"]
        ]
      } },

      { h: "Trap 1: a /g regex remembers where it stopped", p: [
        "<code>test</code> and <code>exec</code> move <code>lastIndex</code> forward on a global regex. The same object, the same string, two answers:"
      ], code: { lines: [
        "const r = /a/g;",
        "r.test(\"a\")   // true",
        "r.lastIndex    // 1",
        "r.test(\"a\")   // false  <- starts at index 1, and the string is one character",
        "",
        "r.lastIndex = 0;          // or drop the g and keep one regex for the shape"
      ] }, after: [
        "A regex created inside the function is safe, because it starts at zero every call; a regex in a module-level constant is not. <code>String.prototype.replace</code> resets <code>lastIndex</code> to 0 when it finishes, which is why the same regex behaves in one place and not the other. The same statefulness is what <code>y</code> is built on: a sticky regex matches only at <code>lastIndex</code>, and a failed match resets it."
      ] },

      { h: "Trap 2: \\p{…} without u matches the letter p", p: [
        "Unicode property escapes are a Unicode-mode feature. In a non-Unicode regex, <code>\\p</code> is an identity escape — the letter p — and the braces are a literal <code>{…}</code>. Nothing throws, and the pattern is not what it looks like."
      ], code: { lines: [
        "/\\p{L}/u.test(\"é\")   // true   <- Unicode mode: a letter",
        "/\\p{L}/.test(\"é\")    // false  <- no u: p, then the text {L}",
        "/\\p{L}/.test(\"p{L}\") // true   <- and here is what it was matching",
        "",
        "/\\d/.test(\"٣\")       // false  <- \\d is ASCII 0-9",
        "/\\p{Nd}/u.test(\"٣\")  // true   <- any script's decimal digit"
      ] }, note: "The <code>u</code> flag also changes what a character is: an emoji is one code point but two UTF-16 units, and <code>/./</code> without <code>u</code> matches half of it. If a pattern uses <code>\\p{…}</code>, <code>\\u{…}</code> or works with emoji, it needs <code>u</code> — or <code>v</code>, which replaces it rather than adding to it." },

      { h: "Trap 3: lookbehind is newer than the pattern you copied", p: [
        "<code>(?&lt;=…)</code> and <code>(?&lt;!…)</code> are ES2018 and every current engine has them, but Safari shipped lookbehind only in 16.4 (March 2023), so an iPhone on a older iOS throws a <code>SyntaxError</code> — and because a regex literal is parsed with the script, the throw takes the whole file down, not just the one function."
      ], code: { lines: [
        "\"price: 42\".match(/(?<=: )\\d+/)[0]   // \"42\"   <- node v22.14.0",
        "",
        "// what an older Safari sees: SyntaxError, at parse time",
        "// Invalid regular expression: invalid group specifier name",
        "",
        "// the same match without lookbehind",
        "const m = \"price: 42\".match(/: (\\d+)/);   // m[1] === \"42\"",
        "m &amp;&amp; m[1]                        // capture the prefix, then take the group"
      ] }, after: [
        "If the audience includes older iOS, capture the prefix and read the group — one extra pair of parentheses instead of a syntax error. Constructing the pattern with <code>new RegExp</code> moves the throw from parse time to run time, so a <code>try/catch</code> can fall back; that is a repair after the fact, not a substitute for testing on the browser you actually ship to."
      ] },

      { h: "Trap 4: $ is stricter than PCRE, and . is looser than you think", p: [
        "In JavaScript, <code>$</code> without <code>m</code> matches only the very end of the input — not the position before a trailing newline, as PCRE, Python and Ruby allow. A validator copied from a server-side pattern therefore rejects a value with a newline at the end that the server accepted, and a form that works in the API fails in the browser."
      ], code: { lines: [
        "/^\\w+$/.test(\"abc\\n\")   // false  <- PCRE and Python say true",
        "/b$/.test(\"ab\\n\")        // false  <- no implicit allowance for a final newline",
        "",
        "/a.b/.test(\"a\\nb\")       // false  <- . stops at a line terminator",
        "/a.b/s.test(\"a\\nb\")      // true   <- s is the same as [^]",
        "/a[^]b/.test(\"a\\nb\")     // true   <- the pre-s flag idiom"
      ] }, after: [
        "The other side of the same coin: <code>.</code> is not \"any character\", it is \"any character except a line terminator\", and that set includes <code>\\n</code>, <code>\\r</code>, U+2028 and U+2029. Text pasted from a chat window can carry U+2028 where you expect a space."
      ] },

      { h: "Trap 5: a nested quantifier, and 24 characters", p: [
        "Catastrophic backtracking needs no long input. <code>(a+)+$</code> against a string that is almost all a's and then one character that fails the anchor is the classic, and the cost doubles with every extra a:"
      ], code: { lines: [
        "/(a+)+$/.test(\"a\".repeat(24) + \"!\")   // false, after ~770 ms",
        "// 25 a's: ~1.5 s   26: ~3.1 s   27: ~6.5 s — it doubles per character",
        "",
        "// the same check with nothing to backtrack into",
        "/^a+$/.test(\"a\".repeat(24) + \"!\")      // false, in well under a millisecond"
      ] }, warn: "Measured on node v22.14.0 in a fresh process per line: 24 a's took about 0.77 s, 25 took 1.5 s, 26 took 3.1 s and 27 took 6.5 s — every extra character doubles it. The input arrives from the network. Bound the length before the regex runs, and prefer a pattern with no nested quantifier over one that is only \"usually\" fine." },

      { h: "The API each method wants", p: [
        "Half of the \"regex is broken\" reports are a method with the wrong flag, not a pattern with the wrong shape."
      ], ul: [
        "<b><code>matchAll</code></b> throws <code>TypeError: String.prototype.matchAll called with a non-global RegExp argument</code> unless the regex has <code>g</code>. <code>match</code> with <code>g</code> returns the whole matches and no groups; without <code>g</code> it returns the first match with its groups.",
        "<b><code>split</code></b> keeps the separators when the pattern has a capture group: <code>\"a.b\".split(/(\\.)/)</code> is <code>[\"a\", \".\", \"b\"]</code>, and <code>\"a,,b\".split(\",\")</code> keeps the empty string.",
        "<b><code>replace</code></b> replaces one match with a string pattern or regex without <code>g</code>; <code>replaceAll</code> replaces every one and throws on a non-global regex. <code>$&amp;</code> is the match, <code>$1</code> and <code>$&lt;name&gt;</code> are groups, <code>$$</code> is a literal dollar.",
        "<b><code>test</code></b> is for the yes/no question and is stateful with <code>g</code>; <code>search</code> returns an index and ignores <code>g</code>; <code>exec</code> loops only while <code>lastIndex</code> advances, which is why a zero-length match needs a manual bump."
      ], code: { lines: [
        "\"a1b2\".replace(/(\\d)/g, \"[$1]\")     // \"a[1]b[2]\"",
        "\"x\".replace(/x/, \"$&amp;$&amp;\")            // \"xx\"",
        "\"a\".replace(/(b)?a/, \"[$1]\")        // \"[]\"   <- an unmatched group is empty",
        "",
        "\"2026-12-10\".match(/(?&lt;y&gt;\\d{4})-(?&lt;m&gt;\\d{2})-(?&lt;d&gt;\\d{2})/).groups",
        "// { y: '2026', m: '12', d: '10' }"
      ] } },

      { h: "Escaping a string into a pattern", p: [
        "When a value from a form becomes part of a pattern, every metacharacter has to be neutralised or the value is read as syntax: <code>a.b</code> matches <code>axb</code>, and a <code>(</code> in a search box is a <code>SyntaxError</code>. There is no escaping helper in every runtime yet — <code>RegExp.escape</code> is <code>undefined</code> in node v22.14.0 — so the one-liner is still the portable answer:"
      ], code: { lines: [
        "const esc = s => s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&amp;\");",
        "",
        "new RegExp(\"^\" + esc(\"a.b*c(d)\") + \"$\").test(\"a.b*c(d)\")   // true",
        "new RegExp(\"^a.b$\").test(\"axb\")                                // true  <- the dot was syntax"
      ] }, note: "Escape first, then choose flags. Building the pattern from user text and passing <code>i</code> is fine; passing <code>g</code> to a regex you reuse is what produces the true-then-false report." },

      { h: "Checking a pattern without shipping it", p: [
        "The [[regex tester|/dev/regex-tester.html]] runs a pattern and a test string in the tab, prints every match with its groups, and lets you toggle each flag to see what changes. It does the work locally — the pattern and the string never leave the page — and it shows the match list rather than only a green tick, because a pattern that matches the wrong span is the bug most of the time.",
        "The adjacent Q&amp;A answer [[why JSON.parse corrupts 18-digit IDs|/qa/why-json-parse-breaks-18-digit-ids.html]] is the other side of this: a value that a regex cannot see, because the damage happened before the text was ever a string."
      ] }
    ],
    faq: [
      { q: "Why does test() return true and then false on the same string?", a: "Because the regex has the g flag and keeps lastIndex between calls. The first call matches at index 0 and leaves lastIndex past the match; the second call starts there and finds nothing, so it returns false and resets lastIndex to 0. Drop the g when you only need a yes/no answer, or create the regex inside the function so every call starts at zero." },
      { q: "How do I match across line breaks?", a: "Three ways, in order of clarity: add the s flag so . matches a newline, use [^] which matches anything including a newline, or name what you want with \\s which already includes line breaks. For a block of text between two markers, [\\s\\S]*? is the idiom that works in every engine, including ones that predate the s flag." },
      { q: "Is lookbehind safe to use in a browser?", a: "On current engines, yes: Chrome 62+, Firefox 78+ and Safari 16.4+ have it, which is about 97% of global usage. On an older iOS the regex literal throws a SyntaxError while the script is being parsed, so the whole file fails, not just the call. If you must support those versions, capture the prefix and read the group instead." },
      { q: "How do I put user input into a regex without breaking it?", a: "Escape every metacharacter first: s.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\"). Then build the pattern. RegExp.escape is arriving in engines but is not universal yet, and a value that contains ( or [ otherwise throws, while one that contains . or * silently matches something else." },
      { q: "Why is my regex so slow on a short string?", a: "Almost always a nested quantifier such as (a+)+ or (.*)*, which lets the engine try an exponential number of ways to split the same input. A 24-character string took about 0.77 s on node v22.14.0 with (a+)+$ and every extra character doubled it — 27 a's took 6.5 s. Bound the input length, and rewrite the pattern so there is nothing to backtrack into." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex Tester", d: "Live match list with groups and indices, every flag as a toggle, and the pattern kept in the tab." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "Q&A: the ID that changes after JSON.parse", d: "A number a regex can never fix, because the digits were gone before the value was a string." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "For the payload a pattern is reading: format, validate, and see long integers exactly as written." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "When the regex output is almost right: two versions of the text, line by line." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "jwt-claims-and-headers-cheatsheet",
    tag: "Auth · JWT",
    question: "JWT claims and headers cheat sheet: what each field means and what to check",
    shortQ: "The JWT claims and headers cheat sheet",
    card: "Seven registered claims and every header field, with the check a verifier owes each one and the forgery that fails it in one line.",
    title: "JWT Claims and Headers Cheat Sheet: iss, sub, aud, exp | AutoCat",
    desc: "Every registered JWT claim and header field in one table — iss, sub, aud, exp, nbf, iat, jti, alg, kid, crit — what a verifier must check on each, and why decoding proves nothing.",
    keywords: "jwt claims cheat sheet, jwt header fields, iss sub aud exp nbf iat jti, jwt decode vs verify, alg none attack, jwt kid, jwt validation checklist",
    lede: "A JWT is two base64url JSON objects and a signature. The objects are readable by anyone and mean nothing until the signature is checked, and the signature means nothing until the claims are checked. This sheet is the two tables — every registered claim, every header field, and the check a verifier owes each one — plus a verification written out in full, with the output it printed on 10 December 2026.",
    short: [
      { b: "Seven registered claims do the work.", t: "`iss` who made it, `sub` who it is about, `aud` who it is for, `exp` when it stops, `nbf` when it starts, `iat` when it was made, `jti` which token this is. Every time is seconds, not milliseconds." },
      { b: "The header describes the token, not the user.", t: "`alg` names the signature algorithm, `kid` names the key, `typ` names the type, `crit` names extensions a verifier must understand. None of it may choose what you trust." },
      { b: "Decode is not verify.", t: "The first two segments need no key at all, so anyone can write them. Only the third, recomputed with the key, says the claims are genuine." }
    ],
    blocks: [
      { h: "The three segments", p: [
        "A JWS is <code>header.payload.signature</code>, each segment base64url (RFC 4648 §5 — <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>, padding dropped). This token was issued on the page for the export below; the signature is HMAC-SHA-256, which is 32 bytes, which is 43 characters in base64url."
      ], code: { lines: [
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQ4MSIsInJvbGUiOiJ2aWV3ZXIiLCJpc3MiOiJodHRwczovL2FwaS5leGFtcGxlLmNvbSIsImF1ZCI6Imh0dHBzOi8vYXBwLmV4YW1wbGUuY29tIiwiaWF0IjoxNzk2MDAwMDAwLCJleHAiOjE3OTYwMDM2MDAsImp0aSI6IjhmM2MxZSJ9.cvnxGnrqMmPotkfuUgjq7H3wd5e527lwJaXo2gDvdcc",
        "",
        "header    {\"alg\":\"HS256\",\"typ\":\"JWT\"}",
        "payload   {\"sub\":\"user_481\",\"role\":\"viewer\",\"iss\":\"https://api.example.com\",",
        "           \"aud\":\"https://app.example.com\",\"iat\":1796000000,",
        "           \"exp\":1796003600,\"jti\":\"8f3c1e\"}",
        "signature 43 characters  <- never read by a decoder, only recomputed by a verifier",
        "",
        "iat 1796000000  ->  2026-11-30T00:53:20.000Z",
        "exp 1796003600  ->  2026-11-30T01:53:20.000Z"
      ] }, after: [
        "A five-segment token is a JWE and is encrypted; if you can read the claims without a key, it is a JWS. That single test tells you which of the two you are holding, and only one of them hides anything."
      ] },

      { h: "Header fields", p: [
        "RFC 7515 defines these. Only <code>alg</code> is required, and every other field is a hint that a verifier has to decide whether to believe."
      ], table: {
        head: ["Field", "Meaning", "What a verifier does with it"],
        rows: [
          ["<code>alg</code>", "the signature algorithm (HS256, RS256, ES256, EdDSA)", "checks it equals the algorithm it expects for this key; never selects the algorithm from it"],
          ["<code>typ</code>", "the media type, usually <code>JWT</code>", "rejects a token issued for another purpose when the app sets one"],
          ["<code>cty</code>", "the content type; <code>JWT</code> means a nested token", "unwraps once, not in a loop"],
          ["<code>kid</code>", "which key signed it", "looks the key up in its own set; never builds a file path or a URL from it unchecked"],
          ["<code>jku</code>", "a URL for a JWK Set", "ignores it, or fetches only from an allowlist — otherwise it is SSRF with a signature"],
          ["<code>jwk</code>", "the public key inline", "ignores it: a key in the token cannot vouch for the token"],
          ["<code>x5u</code>, <code>x5c</code>, <code>x5t</code>", "certificate URL, chain, thumbprint", "same rule: only from a trusted source, never from the token"],
          ["<code>crit</code>", "extensions the verifier must understand", "rejects the token if it does not implement every name listed"]
        ]
      }, warn: "The header is attacker-controlled text that arrives before any check. Reading <code>alg</code> to decide which algorithm to use, or <code>jku</code> to decide which key to fetch, hands the attacker the choice of both. Pin the algorithm and the key on the server, then confirm the token agrees." },

      { h: "Registered claims", p: [
        "RFC 7519 §4.1 defines seven. All three time claims are NumericDate: seconds since 1970-01-01T00:00:00Z, and a non-integer is allowed. Milliseconds is the most common wrong unit in the wild, and it fails in the direction that hurts — a token whose <code>exp</code> is in milliseconds is valid until the year 58,000."
      ], table: {
        head: ["Claim", "Type", "What it means", "What a verifier must check"],
        rows: [
          ["<code>iss</code>", "string (StringOrURI)", "who issued the token", "equals the issuer you configured for this audience"],
          ["<code>sub</code>", "string", "who the token is about", "exists, and maps to a principal in your own store"],
          ["<code>aud</code>", "string or array of strings", "who the token is for", "contains your audience — as a string or as one element of the array"],
          ["<code>exp</code>", "number (NumericDate)", "when it stops being valid", "now is before it, with a small allowed clock skew"],
          ["<code>nbf</code>", "number", "when it starts being valid", "now is after it, with the same skew"],
          ["<code>iat</code>", "number", "when it was issued", "sanity: not in the future, not older than the re-auth window"],
          ["<code>jti</code>", "string, case-sensitive", "which token this is", "recorded and refused a second time, if replay matters"]
        ]
      }, after: [
        "Both <code>aud</code> and <code>iss</code> are optional in the format and mandatory in practice: a token is the only thing between an attacker and your API, and \"signed by anyone who can sign\" is not an audience. RFC 7519 §4.1.3 says a verifier that cannot process <code>aud</code> must reject the token rather than ignore the claim."
      ] },

      { h: "What verification looks like, written out", p: [
        "The steps below are the ones a library performs, in the order that matters: algorithm pinned, signature compared in constant time, then each claim against configuration, then the clock. Output is from node v22.14.0 with the demo secret printed in the code, so it can be re-run line for line."
      ], code: { lines: [
        "function verify(token, opts) {",
        "  const [h, p, s] = token.split(\".\");",
        "  const head = JSON.parse(Buffer.from(h, \"base64url\").toString(\"utf8\"));",
        "  if (head.alg !== opts.alg) return \"rejected: alg\";          // pin, do not negotiate",
        "",
        "  const expected = crypto.createHmac(\"sha256\", secret)",
        "    .update(h + \".\" + p).digest(\"base64url\");",
        "  const a = Buffer.from(expected), b = Buffer.from(s);",
        "  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return \"rejected: signature\";",
        "",
        "  const c = JSON.parse(Buffer.from(p, \"base64url\").toString(\"utf8\"));",
        "  if (c.iss !== opts.iss) return \"rejected: iss\";",
        "  const aud = Array.isArray(c.aud) ? c.aud : [c.aud];",
        "  if (!aud.includes(opts.aud)) return \"rejected: aud\";",
        "  if (opts.now >= c.exp) return \"rejected: exp\";",
        "  if (c.nbf !== undefined &amp;&amp; opts.now < c.nbf) return \"rejected: nbf\";",
        "  return \"ok: \" + c.sub + \" / \" + c.role;",
        "}",
        "",
        "verify(token, opts)                    // \"ok: user_481 / viewer\"",
        "verify(forged, opts)                   // \"rejected: signature\"   <- role changed to admin",
        "verify(noneToken, opts)                // \"rejected: alg\"         <- alg: none",
        "verify(token, { ...opts, now: 1796003700 })  // \"rejected: exp\""
      ] }, after: [
        "The signature comparison goes through <code>timingSafeEqual</code> with a length check first, because a byte-by-byte <code>===</code> on a secret-derived value leaks how much of a guess was right. The alg check comes before the HMAC on purpose: the algorithm is not a request from the client, it is a configuration on the server that the token is asked to match."
      ] },

      { h: "The four attacks those checks exist for", table: {
        head: ["Attack", "How it works", "What stops it"],
        rows: [
          ["<code>\"alg\":\"none\"</code>", "the header says no signature, the third segment is empty, and a verifier that believes the header accepts it", "never reading <code>alg</code> to choose the algorithm, and rejecting <code>none</code>"],
          ["RS256 rewritten as HS256", "the server publishes an RSA public key; the attacker signs with HS256 using that public key as the HMAC secret, and a verifier that follows the header computes the same HMAC", "pinning the algorithm to the key, and checking the key type"],
          ["Edited claims", "change <code>sub</code>, <code>role</code> or <code>exp</code> and keep the signature", "the signature comparison itself — this is the one case where decoding is genuinely harmless"],
          ["Replay", "send a captured token again before it expires", "<code>jti</code> recorded server-side, or a short <code>exp</code>, or both"]
        ]
      } },

      { h: "Five mistakes that look like working code", ul: [
        "<b>Comparing <code>aud</code> with <code>===</code> when it may be an array.</b> When <code>aud</code> is <code>[\"https://app.example.com\"]</code>, <code>c.aud === \"https://app.example.com\"</code> is false — so either the check is skipped for multi-audience tokens or every one of them is rejected. Normalise to an array first.",
        "<b>Reading <code>exp</code> as milliseconds.</b> <code>1796003600000 &gt;= 1796000100</code> is true; that date, read as seconds, is the year 58,883. A token with the wrong unit never expires in practice.",
        "<b>Accepting a token with no <code>exp</code> at all.</b> The claim is optional in the format. If the app requires it, require it explicitly; a token with no expiry is a password that never changes.",
        "<b>Treating <code>iat</code> as a validator.</b> Most libraries do not check it, and a token from a year ago with a valid signature and a future <code>exp</code> passes every check. If sessions must age out, that is a separate rule.",
        "<b>Authorising from the claims alone.</b> <code>role: \"viewer\"</code> is a claim, not a fact: it was true when the token was issued, and it is not re-checked until the token expires. Privilege changes need short tokens, a revocation list, or a lookup on the server."
      ] },

      { h: "Reading a token you are debugging", p: [
        "When a login fails, the useful thing is the difference between the clock and the claims, and a decoder shows it in one glance: <code>exp</code> four minutes ago explains a 401 that has nothing to do with the code you just changed. What it cannot show is whether the signature is valid — a decoder has no key by design, and the [[JWT decoder|/dev/jwt-decoder.html]] says so on the page rather than implying a green tick."
      ], code: { lines: [
        "exp  1796003600  ->  2026-11-30T01:53:20.000Z",
        "now             ->  2026-11-30T01:57:40.000Z    4 min 20 s later",
        "",
        "// tolerated skew is usually 30-120 s, so a token can pass a moment after it should fail",
        "// and a token with no exp passes for as long as the signature holds"
      ] }, note: "Never paste a production token into a decoder that posts it to a server. A JWT is a bearer credential: whoever holds the bytes can use them until <code>exp</code>, and a decoder's server is someone else's machine. A local page that does the base64url work in the tab sends nothing." },

      { h: "Where the whole sheet is applied", p: [
        "The [[JWT decoder|/dev/jwt-decoder.html]] prints the header, the payload and the three time claims as UTC dates, and states on the page that it has not verified anything. The [[Base64 &amp; URL tool|/dev/base64-url.html]] does the encoding underneath when a segment will not parse, and the security answer [[why decoding a JWT is not verifying it|/qa/jwt-decode-vs-verify-security.html]] walks the same ground with the three attacks in code."
      ] }
    ],
    faq: [
      { q: "What is the difference between the JWT header and the payload?", a: "The header describes the token: which algorithm signed it, which key was used, and what type it is. The payload carries the claims: who issued it, who it is about, who it is for, and when it is valid. Both are base64url JSON and both are readable by anyone holding the token; only the third segment depends on a key, and only it can tell you whether either object is genuine." },
      { q: "Is it safe to paste a JWT into an online decoder?", a: "Only into one that does the work in the browser and sends nothing. A JWT is a bearer credential — whoever sees the string can use it until it expires, with no further proof of identity — so a decoder that posts it to a server hands your session to that server's operator. Check the page's network activity rather than its privacy sentence." },
      { q: "Why does a JWT with no exp never expire?", a: "Because exp is optional in RFC 7519 and many verifiers treat a missing claim as 'no restriction' rather than 'no token'. Nothing in the signature or the format implies an expiry; if your application needs one, reject a token without it explicitly, and set a lifetime when you mint." },
      { q: "Should I check aud if my API is the only consumer?", a: "Yes. aud is how a token issued for one service is refused by another — the same issuer, the same signing key, a different audience. If the claim is absent or does not list you, reject the token: accepting it means any token from that issuer is a key to every service that shares the key." },
      { q: "Does a valid signature mean the user is allowed to do this?", a: "No. A signature proves the claims were issued by the issuer and have not changed; it says nothing about whether this request is permitted now. Authorization is a separate decision made on the server against current state, and a role claim is only a hint from the moment the token was issued." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "JWT Decoder", d: "Header, payload and claims with exp, nbf and iat as UTC times — and a line saying it has not verified anything." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "Q&A: decode is not verify", d: "The forgery in three lines, the three attacks verification stops, and what is safe to do in a browser." },
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder / Decoder", d: "The encoding under a JWT, both ways and UTF-8 safe, including the base64url variant without padding." },
      { h: "/dev/uuid-hash.html", t: "UUID & Hash Tool", d: "SHA-256 of a string or a file, if you want to check a signature by hand." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "base64-url-encoding-cheatsheet",
    tag: "Encoding · Base64",
    question: "Base64 vs Base64URL cheat sheet: two alphabets, one padding rule",
    shortQ: "The Base64 vs Base64URL cheat sheet",
    card: "The two alphabets side by side, the padding rule in one table, and the reason a Base64 string sent in a query string arrives with a space in it.",
    title: "Base64 vs Base64URL Cheat Sheet: Alphabet, Padding, URLs | AutoCat",
    desc: "Base64 and Base64URL differ by two characters and two equals signs: + and / become - and _, padding is dropped, and a plus sign in a query decodes to a space.",
    keywords: "base64 vs base64url, base64url padding, base64 url safe alphabet, base64 in query string, jwt base64url, pkce code challenge, base64 size increase, btoa utf-8",
    lede: "Base64 turns three bytes into four characters. Base64URL turns two of those characters into something a URL will not eat, and drops the padding. That is the whole difference, and it sits behind three bugs that look unrelated: a JWT segment that will not parse, a signed link that works in one client and not another, and a token that decodes to different bytes after a round trip through a query string. Every byte below was encoded on node v22.14.0 on 10 December 2026.",
    short: [
      { b: "Both alphabets are 64 characters.", t: "`A`–`Z`, `a`–`z` and `0`–`9` are the same in both; the last two are `+` and `/` in base64 and `-` and `_` in base64url." },
      { b: "Padding is a length rule.", t: "One byte left over becomes `==`, two become `=`, none stays bare — so `a` is `YQ==` while `abc` is `YWJj`." },
      { b: "A URL is where base64 breaks.", t: "`+` in a query string decodes as a space, so `Pz8+` arrives as `Pz8 ` and decodes to other bytes; base64url spells the same bytes `Pz8-`." }
    ],
    blocks: [
      { h: "One encoding, two alphabets", p: [
        "Both alphabets write six bits per character from a set of 64. RFC 4648 §4 defines the first; §5 swaps the two characters that mean something in a URL or a filename and calls the result base64url. Everything else — bit order, grouping, the four-for-three ratio — is identical, which is why a string can move from one to the other with two replacements and no re-encoding."
      ], table: {
        head: ["Value", "Base64 (RFC 4648 §4)", "Base64URL (§5)"],
        rows: [
          ["0–25", "<code>A</code> to <code>Z</code>", "same"],
          ["26–51", "<code>a</code> to <code>z</code>", "same"],
          ["52–61", "<code>0</code> to <code>9</code>", "same"],
          ["62", "<code>+</code> (plus)", "<code>-</code> (hyphen)"],
          ["63", "<code>/</code> (slash)", "<code>_</code> (underscore)"],
          ["pad", "<code>=</code>", "omitted where the length is known"]
        ]
      }, after: [
        "Encode the byte values 0 to 63 in one string and the difference appears in the last block: base64 ends <code>PD0+Pw==</code>, base64url ends <code>PD0-Pw</code>. Same bits, same decoder loop, two characters of difference — and those two characters are the entire reason the variant exists."
      ] },

      { h: "Padding is arithmetic, not style", p: [
        "The encoder works on groups of three bytes and writes each group as four characters. When the input does not divide by three, it writes the characters the remaining bits fill and marks the rest with <code>=</code>. The number of pads is decided by the input length modulo three, and by nothing else."
      ], table: {
        head: ["Input length mod 3", "Characters in the last group", "Padding", "Example"],
        rows: [
          ["0", "4", "none", "<code>abc</code> → <code>YWJj</code>"],
          ["1", "2", "<code>==</code>", "<code>a</code> → <code>YQ==</code>"],
          ["2", "3", "<code>=</code>", "<code>ab</code> → <code>YWI=</code>"]
        ]
      }, after: [
        "Measured on node v22.14.0: <code>M</code> is <code>TQ==</code>, <code>Ma</code> is <code>TWE=</code>, <code>Man</code> is <code>TWFu</code> — the three canonical examples, and the only three shapes a group can take. The rule then repeats per group: <code>abcd</code> is four bytes, one full group plus one, so it is <code>YWJjZA==</code>. Two consequences follow: the encoded length is always <code>4 × ceil(n / 3)</code>, and a pad character can never appear anywhere but at the end. A decoder that finds <code>=</code> in the middle is reading something that is not base64."
      ] },

      { h: "A third larger, every time", p: [
        "Three bytes become four characters, so encoded text is a third larger than the bytes it carries. A 1 MiB buffer becomes 1,398,104 characters — and it is that number, not the original 1,048,576 bytes, that overflows the column, the cookie or the header."
      ], code: { lines: [
        "Buffer.alloc(1048576).toString(\"base64\").length   // 1398104",
        "Math.ceil(1048576 / 3) * 4                          // 1398104",
        "",
        "// a small payload, same rule",
        "Buffer.byteLength(\"한\", \"utf8\")                      // 3 bytes",
        "Buffer.from(\"한\", \"utf8\").toString(\"base64\")        // \"7ZWc\", 4 characters"
      ] }, warn: "Base64 is an encoding, not encryption. It has no key and hides nothing: every decoder in this sheet read the plaintext back, and <code>atob</code> needs no secret. Text that was base64-encoded to protect it was only made unreadable at a glance." },

      { h: "Base64URL is the one that survives a URL", p: [
        "URLs reserve characters of their own. In a query string <code>+</code> is defined to mean a space, <code>/</code> separates path segments, and <code>=</code> separates a key from its value — the characters base64 produces most often in binary data. RFC 4648 §5 says it plainly: the pad character <i>\"is typically percent-encoded when used in an URI, but if the data length is known implicitly, this can be avoided by skipping the padding\"</i>."
      ], table: {
        head: ["Character", "In base64", "What a URL does with it", "Base64URL"],
        rows: [
          ["<code>+</code>", "value 62", "decodes as a space in a query string", "<code>-</code>"],
          ["<code>/</code>", "value 63", "ends or starts a path segment", "<code>_</code>"],
          ["<code>=</code>", "padding", "must be escaped in some positions", "dropped"]
        ]
      }, after: [
        "The same three bytes have a different string in each alphabet: <code>??&gt;</code> is <code>Pz8+</code> in base64, <code>Pz8-</code> in base64url, and <code>Pz8%2B</code> if base64 is percent-encoded instead. All three decode to the bytes <code>3f 3f 3e</code>; only the last two can be pasted into a URL without some client on the way mangling them."
      ] },

      { h: "Where the plus sign becomes a space", p: [
        "The bug is rarely in the encoder. It is in whatever reads the string afterwards: a query parser applies the rule that <code>+</code> means space, and the signature check or the JSON decode then runs over bytes nobody sent."
      ], code: { lines: [
        "const b64 = Buffer.from(\"??>\").toString(\"base64\");   // \"Pz8+\"",
        "",
        "// string concatenation: the plus travels as a plus",
        "\"https://example.com/verify?t=\" + b64",
        "// and the server's query parser reads  t=Pz8   <- the plus became a space",
        "",
        "// base64url: nothing to mangle",
        "Buffer.from(\"??>\").toString(\"base64url\")             // \"Pz8-\"",
        "",
        "// measured: two parsers, one input",
        "new URLSearchParams(\"t=a+b&u=a%2Bb\").get(\"t\")        // \"a b\"",
        "new URLSearchParams(\"t=a+b&u=a%2Bb\").get(\"u\")        // \"a+b\"",
        "encodeURIComponent(\"+/=\")                            // \"%2B%2F%3D\""
      ] }, after: [
        "A client that builds the query from a parameter object escapes the plus for you — <code>URLSearchParams</code> writes <code>%2B</code> — and a client that concatenates a string does not. That is why the same signed link opens from one app and returns a signature error from another, with the text on the screen identical in both."
      ] },

      { h: "JWT: base64url with the padding cut", p: [
        "JOSE fixes the variant in one sentence. RFC 7515 §2 defines base64url as <i>\"Base64 encoding using the URL- and filename-safe character set defined in Section 5 of RFC 4648, with all trailing '=' characters omitted (as permitted by Section 3.2) and without the inclusion of any line breaks, whitespace, or other additional characters\"</i>, and adds that the encoding of an empty octet sequence is the empty string. A JWT is three such strings joined by dots."
      ], code: { lines: [
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQ4MSIsInJvbGUiOiJ2aWV3ZXIiLCJpc3MiOiJodHRwczovL2FwaS5leGFtcGxlLmNvbSIsImF1ZCI6Imh0dHBzOi8vYXBwLmV4YW1wbGUuY29tIiwiaWF0IjoxNzk2MDAwMDAwLCJleHAiOjE3OTYwMDM2MDAsImp0aSI6IjhmM2MxZSJ9.cvnxGnrqMmPotkfuUgjq7H3wd5e527lwJaXo2gDvdcc",
        "",
        "header     36 characters   {\"alg\":\"HS256\",\"typ\":\"JWT\"}",
        "payload   196 characters   seven claims in UTF-8 JSON",
        "signature  43 characters   32 bytes of HMAC-SHA-256, 44 characters minus one pad"
      ] }, after: [
        "The lengths are a checksum in themselves. 32 bytes is 2 modulo 3, so its unpadded encoding is 43 characters: an HS256 token whose third segment is 44 characters ends in <code>=</code> and was produced by something that did not read RFC 7515. A payload segment containing <code>+</code> or <code>/</code> is not base64url either, whatever a forgiving decoder does with it."
      ] },

      { h: "PKCE: base64url over a SHA-256 digest", p: [
        "OAuth's PKCE uses the same encoding with rules exact enough to check. RFC 7636 §4.1: the <code>code_verifier</code> is a random string of unreserved characters (<code>A–Z a–z 0–9 - . _ ~</code>), 43 to 128 of them. §4.2: for the S256 method the <code>code_challenge</code> is <code>BASE64URL-ENCODE(SHA256(ASCII(code_verifier)))</code>, always 43 characters because the digest is 32 bytes. The RFC's own Appendix B vector reproduces on node v22.14.0 exactly:"
      ], code: { lines: [
        "const verifier = \"dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk\";   // 43 chars",
        "crypto.createHash(\"sha256\").update(verifier).digest(\"base64url\")",
        "// \"E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM\"             // 43 chars",
        "",
        "// the same digest in standard base64 always ends in one '='",
        "// and may carry + or /, which the token endpoint will reject"
      ] }, after: [
        "A challenge that ends in <code>=</code>, or carries <code>+</code> or <code>/</code>, is a standard base64 encode where base64url was required. The authorization server rejects it at the token endpoint — after the user has signed in and the redirect has already happened, which is the most expensive place to find a two-character mistake."
      ] },

      { h: "The five decoding traps", ul: [
        "<b><code>btoa</code> takes bytes, not text.</b> <code>btoa(\"한\")</code> throws <code>InvalidCharacterError: Invalid character</code>, because the argument is a binary string and the code point is above 255. Encode to UTF-8 bytes first and decode back through <code>TextDecoder</code>; that step is yours to do, not <code>btoa</code>'s.",
        "<b><code>atob</code> forgives missing padding and rejects the other alphabet.</b> Measured: <code>atob(\"YQ\")</code> returns <code>a</code>, while <code>atob(\"-_8\")</code> throws <code>InvalidCharacterError</code> — the forgiving-base64 decoder knows <code>+</code> and <code>/</code> only. Restore both padding and alphabet before handing it a base64url string.",
        "<b>Node's decoder is more forgiving than the RFC.</b> RFC 4648 §3.3 says implementations must reject characters outside the alphabet; <code>Buffer.from(\"YQ!!\", \"base64\")</code> returns <code>a</code> and reports nothing. Corruption that would stop a strict decoder passes through this one silently.",
        "<b>One payload, several valid strings.</b> The last character of an unpadded group carries bits that are not data. RFC 4648 §3.5 requires encoders to set them to zero and allows decoders to reject a string where they are not; <code>YR==</code> and <code>YQ==</code> both decode to <code>a</code>, so a signature or a dedupe key over the text sees two values for one payload.",
        "<b>A decoder that accepts both alphabets hides the bug.</b> <code>Buffer.from(\"Pz8+\", \"base64url\")</code> decodes here, because Node accepts <code>+</code> in both modes, while a strict server reads the same string as invalid. Local success is not a test of the wire format."
      ] },

      { h: "Rules worth keeping", ul: [
        "Use base64url wherever the string becomes a URL, a filename, a cookie value or a JWT segment; use base64 for bodies and data URIs, which expect the standard alphabet.",
        "Drop the padding only where the length is known or can be derived, and put it back before a decoder that requires it.",
        "If base64 has to travel in a URL, escape it: <code>+</code> becomes <code>%2B</code>, <code>/</code> becomes <code>%2F</code>, <code>=</code> becomes <code>%3D</code>.",
        "Encode bytes, not characters: UTF-8 first, then base64, and the reverse order on the way back.",
        "Do not treat a base64 string as proof of anything. It is reversible without a key and readable by anyone who receives it."
      ] },

      { h: "Encoding and decoding in the tab", p: [
        "The [[Base64 &amp; URL tool|/dev/base64-url.html]] handles both alphabets and all three escapes in one page, UTF-8 safe, with the string never leaving the browser — it shows the padded and unpadded forms side by side, which is the quickest way to see why a JWT segment has no <code>=</code>.",
        "The long-form answer [[why JWTs use base64url and where the padding went|/qa/base64-vs-base64url-jwt-padding.html]] starts from a token that failed a signature check and takes the same two characters apart."
      ] }
    ],
    faq: [
      { q: "When should I use base64url instead of base64?", a: "Whenever the string will be read as part of a URL, a filename, a cookie value or a JWT segment. Base64's plus and slash mean something else in a URL, and the equals sign has to be escaped in some positions; base64url replaces all three, so nothing needs encoding. For a body, a data URI or a database column, standard base64 with padding is the usual choice, and it is what most decoders outside JOSE expect." },
      { q: "Do I have to strip the = padding?", a: "Only where the specification says the length is known or the recipient accepts unpadded input: JWT and JWK require it stripped, PKCE requires the 43-character unpadded challenge, and many URL-safe uses skip it. A general-purpose decoder expects padding, so keep it or restore it — atob happens to tolerate a missing pad, which is not a promise every decoder makes." },
      { q: "Why does my base64 decode to different bytes after a URL round trip?", a: "Because a plus sign in a query string is defined to mean a space. If the encoded value contains a plus and is concatenated into a URL without escaping, the server receives a space in that position and decodes different bytes, or fails outright. Use base64url, or percent-encode + / and = as %2B %2F %3D." },
      { q: "Why does btoa throw on Korean or an emoji?", a: "btoa converts a binary string, one character per byte, so any code point above 255 throws InvalidCharacterError. Encode the text to UTF-8 bytes first with new TextEncoder().encode(text), turn those bytes into a binary string, and pass that; to decode, atob to bytes and run TextDecoder. Buffer.from(text, 'utf8').toString('base64') does the same in Node." },
      { q: "Is base64url encryption?", a: "No. It is an encoding with a public algorithm and no key: anyone holding the string can decode it in one line, and every example on this page was decoded here without a secret. It exists so binary data can travel through text channels, not to protect it." }
    ],
    links: [
      { h: "/dev/base64-url.html", t: "Base64 &amp; URL Encoder / Decoder", d: "Both alphabets, padding on or off, and percent-encoding — UTF-8 safe, in the tab, nothing uploaded." },
      { h: "/qa/base64-vs-base64url-jwt-padding.html", t: "Q&A: why a JWT is base64url without the equals", d: "The two characters and the two pads, starting from a token whose signature check failed." },
      { h: "/dev/jwt-decoder.html", t: "JWT Decoder", d: "The header, payload and time claims of a token, with a line saying it has verified nothing." },
      { h: "/dev/uuid-hash.html", t: "UUID & Hash Tool", d: "SHA-256 of text or a file in hex and base64url — the digest PKCE encodes." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "unix-timestamp-epoch-cheatsheet",
    tag: "Time · Unix epoch",
    question: "Unix timestamp cheat sheet: seconds, milliseconds and the 2038 wall",
    shortQ: "The Unix timestamp cheat sheet",
    card: "Seconds against milliseconds on the same date, the 2038 wall read in three numbers, and what a date string without an offset means to the parser that reads it.",
    title: "Unix Timestamp Cheat Sheet: Seconds, Milliseconds, 2038 | AutoCat",
    desc: "The same moment as 10 digits and as 13, the 2038 wall in three numbers, the 2106 one, JavaScript's own limits, and what a date string without an offset means.",
    keywords: "unix timestamp cheat sheet, epoch seconds vs milliseconds, 2038 problem, unix time 2038, timestamp to date, iso 8601 format, date now milliseconds, 2106 problem",
    lede: "A Unix timestamp is a count of seconds from 1970-01-01T00:00:00Z, and almost every bug about it is one of three: the value was milliseconds, the value was seconds and the counter is 32 bits, or the value was a string and the string had no offset. Each one produces a date rather than an error, which is what makes them survive review. Every number below was computed on node v22.14.0 on 10 December 2026, in Asia/Seoul (UTC+9) where the local examples are concerned.",
    short: [
      { b: "Seconds and milliseconds differ by three digits.", t: "`2026-12-10T00:00:00Z` is `1796860800` in seconds and `1796860800000` in milliseconds; hand the wrong one to `new Date()` and the date moves to 1970 or to the year 58,910." },
      { b: "The signed 32-bit wall is 19 January 2038.", t: "`2147483647` seconds is `2038-01-19T03:14:07Z`; one second later overflows a 32-bit `time_t` and lands in 1901." },
      { b: "A date string with no offset is local time.", t: "`2026-12-10T00:00:00` is parsed in the machine's own zone, while `2026-12-10` alone is UTC midnight — a nine-hour difference in Seoul." }
    ],
    blocks: [
      { h: "The epoch, and the two units measured from it", p: [
        "Unix time counts from 1970-01-01T00:00:00Z, in seconds, and it ignores leap seconds: POSIX defines a day as exactly 86,400 seconds, so the count is of nominal seconds rather than SI seconds elapsed. That single decision is why a timestamp is a plain integer and why it is not quite the elapsed time a physicist would expect."
      ], table: {
        head: ["Unit", "Digits for a 2026 date", "2026-12-10T00:00:00Z", "Where it turns up"],
        rows: [
          ["seconds", "10", "<code>1796860800</code>", "C <code>time_t</code>, JWT <code>exp</code> and <code>iat</code>, Unix <code>date +%s</code>, most REST APIs"],
          ["milliseconds", "13", "<code>1796860800000</code>", "<code>Date.now()</code>, Java <code>currentTimeMillis()</code>, many JSON APIs"],
          ["microseconds", "16", "<code>1796860800000000</code>", "Go <code>UnixMicro</code>, some database drivers"],
          ["nanoseconds", "19", "<code>1796860800000000000</code>", "Go <code>UnixNano</code>, container and tracing timestamps"]
        ]
      }, after: [
        "The digit count is the fastest sanity check there is. Ten digits covers 2001-09-09 to 2286-11-20 as seconds, and thirteen digits covers the same span as milliseconds, a thousand times finer — so both windows end on the same day in 2286. A 10-digit value is almost always seconds and a 13-digit value is almost always milliseconds, which is why the heuristic below works on real data and why it is still a guess."
      ] },

      { h: "The same number in two units", p: [
        "Both are integers and neither carries its unit, so nothing throws when one is read as the other. The value simply becomes a different date — in range, plausible-looking, and wrong."
      ], code: { lines: [
        "new Date(1796860800000).toISOString()    // \"2026-12-10T00:00:00.000Z\"   milliseconds",
        "new Date(1796860800).toISOString()       // \"1970-01-21T19:07:40.800Z\"   the same number as ms",
        "",
        "1796860800 * 1000                         // 1796860800000    seconds -> milliseconds",
        "Math.floor(1796860800000 / 1000)          // 1796860800       milliseconds -> seconds",
        "new Date(1796860800 * 1000).toISOString() // \"2026-12-10T00:00:00.000Z\""
      ] }, after: [
        "The first two lines are the whole bug. A 13-digit value from an API is milliseconds and <code>new Date()</code> reads it correctly; the same value divided by a thousand once too often is seconds, and <code>new Date()</code> reads it as milliseconds and lands in January 1970 — where the date is wrong but always parses."
      ] },

      { h: "The 2038 wall, in three numbers", p: [
        "A signed 32-bit integer holding seconds runs out at 2^31 − 1. That is the wall: not a date anyone chose, just the top of the type. The numbers around it are worth knowing because the failure looks like a date, not like an error."
      ], table: {
        head: ["Value", "As seconds (UTC)", "What happens"],
        rows: [
          ["<code>2147483647</code>", "<code>2038-01-19T03:14:07Z</code>", "the last second a signed 32-bit <code>time_t</code> can hold"],
          ["<code>2147483648</code>", "<code>2038-01-19T03:14:08Z</code>", "fine unsigned; as a signed value it overflows to −2147483648"],
          ["<code>−2147483648</code>", "<code>1901-12-13T20:45:52Z</code>", "where the wrapped value lands — a date in the past that passes most checks"],
          ["<code>4294967295</code>", "<code>2106-02-07T06:28:15Z</code>", "the top of an unsigned 32-bit count"]
        ]
      }, after: [
        "Measured, including the wrap: <code>2147483648 | 0</code> is <code>−2147483648</code>, which formats as 1901-12-13. A C program storing seconds in an <code>int</code> behind a 32-bit <code>time_t</code> does the same thing, and the record it writes is a valid date 136 years in the past rather than an error anyone notices.",
        "The wall is 24,855 days after the epoch — about 68 years. Everything that stores 64-bit seconds, current 64-bit Linux included, is unaffected; the exposure is 32-bit embedded targets, older file formats and databases with a 32-bit field, and code that narrows a 64-bit value because the column was defined decades ago."
      ] },

      { h: "JavaScript is not 32-bit, and has a different wall", p: [
        "A JavaScript <code>Date</code> is a double holding milliseconds. That makes 2038 a non-event here and moves the wall to ±100,000,000 days from the epoch, which is ±8.64e15 milliseconds. A different limit, not the absence of one."
      ], code: { lines: [
        "new Date(8.64e15).toISOString()        // \"+275760-09-13T00:00:00.000Z\"",
        "new Date(-8.64e15).toISOString()       // \"-271821-04-20T00:00:00.000Z\"",
        "new Date(8640000000000001).toString()  // \"Invalid Date\"",
        "new Date(\"x\").toISOString()           // RangeError: Invalid time value",
        "",
        "Number.MAX_SAFE_INTEGER                // 9007199254740991",
        "Number(1796860800123456789n)           // 1796860800123456800, last digits gone"
      ] }, after: [
        "Two limits, both easy to mistake for 2038. The first is the <code>Date</code> range above. The second is exact integer arithmetic, which stops at 2^53 − 1 — about 104 days if the unit is nanoseconds, so every nanosecond timestamp after April 1970 is past it and has to travel as a string or a <code>BigInt</code>. The last three digits are lost the moment it becomes a <code>Number</code>, silently."
      ] },

      { h: "ISO-8601: what a string without an offset means", p: [
        "<code>Date.parse</code> accepts ISO 8601 and one rule decides the rest: a date-only form is UTC, a date-time form with no offset is local. The same two strings therefore describe two different instants, and on a machine in Seoul the difference is nine hours — enough to move the date."
      ], table: {
        head: ["String", "Read as", "Resulting instant (Asia/Seoul, UTC+9)"],
        rows: [
          ["<code>2026-12-10</code>", "UTC midnight", "<code>2026-12-10T00:00:00.000Z</code>"],
          ["<code>2026-12-10T00:00:00</code>", "local midnight", "<code>2026-12-09T15:00:00.000Z</code>"],
          ["<code>2026-12-10T00:00:00Z</code>", "UTC", "<code>2026-12-10T00:00:00.000Z</code>"],
          ["<code>2026-12-10T00:00:00+09:00</code>", "the stated offset", "<code>2026-12-09T15:00:00.000Z</code>"],
          ["<code>12/10/2026</code>", "implementation-defined", "<code>2026-12-09T15:00:00.000Z</code> in V8, not in the specification"]
        ]
      }, after: [
        "Measured in that zone: <code>Date.parse(\"2026-12-10\")</code> is <code>1796860800000</code> and <code>Date.parse(\"2026-12-10T00:00:00\")</code> is <code>1796828400000</code>, nine hours apart. The last row is the one to avoid — a non-ISO string is parsed by heuristics the language does not define, so the same text means December in one engine and October in another. Write the offset, write the <code>Z</code>, or pass the numbers."
      ], warn: "An out-of-range day is not always an error: <code>new Date(\"2026-02-29\")</code> returns 1 March 2026 in V8, because the parser normalises instead of rejecting. Validate the shape before parsing, and compare the components after." },

      { h: "Conversions worth keeping at hand", code: { lines: [
        "// now",
        "Math.floor(Date.now() / 1000)              // seconds, 10 digits",
        "Date.now()                                 // milliseconds, 13 digits",
        "",
        "// seconds -> the string a log wants",
        "new Date(1796860800 * 1000).toISOString()  // \"2026-12-10T00:00:00.000Z\", always UTC",
        "",
        "// a string -> seconds",
        "Math.round(Date.parse(\"2026-12-10T00:00:00Z\") / 1000)   // 1796860800",
        "",
        "// a value whose unit is not known",
        "const toMs = n => (Math.abs(n) < 1e11 ? n * 1000 : n);   // 1e11 s is the year 5138",
        "",
        "// show it in a zone without moving the instant",
        "new Intl.DateTimeFormat(\"en-GB\", { timeZone: \"Asia/Seoul\", dateStyle: \"medium\", timeStyle: \"medium\" }).format(1796860800000)"
      ] }, after: [
        "The threshold is not a law, it is where the two ranges stop overlapping: 1e11 seconds is 5138-11-16, so any value below it is far more likely to be seconds than milliseconds. Where the unit is known from a schema — a JWT <code>exp</code>, a <code>time_t</code>, a column comment — read the schema instead of counting digits."
      ] },

      { h: "Wall clock, monotonic clock, and the second that repeats", p: [
        "Three different things get called \"the time\". A Unix timestamp is a wall clock: it counts calendar seconds and can move backwards when the host's clock is corrected. <code>performance.now()</code> is monotonic — milliseconds since the page's time origin, unaffected by an NTP step — and is the right input for measuring how long something took."
      ], code: { lines: [
        "performance.timeOrigin      // 1796857084829.707, the epoch time this page loaded",
        "performance.now()           // milliseconds since then, fractional and monotonic",
        "",
        "// elapsed time: the second version cannot go negative",
        "const t0 = Date.now();   /* work */   Date.now() - t0",
        "const p0 = performance.now();   /* work */   performance.now() - p0"
      ] }, after: [
        "And the second that repeats: Unix time does not count leap seconds, so a UTC day is defined as 86,400 seconds even when one is inserted. Two events a leap second apart can carry the same timestamp, and a duration computed from timestamps can be a second short of the clock on the wall. That is a deliberate trade — every day keeps the same length — and 27 leap seconds have been inserted under it since 1972."
      ] },

      { h: "The same idea, six different zeros", p: [
        "An epoch is only where counting started, and each platform picked its own. A value that looks like a Unix timestamp can therefore be seconds since a different origin, which reads as a plausible date that is wrong by centuries."
      ], table: {
        head: ["Epoch", "Origin (UTC)", "Unit"],
        rows: [
          ["Unix / POSIX", "1970-01-01T00:00:00Z", "seconds, or milliseconds by convention"],
          ["NTP", "1900-01-01T00:00:00Z", "32-bit seconds plus a fraction"],
          ["Windows FILETIME", "1601-01-01T00:00:00Z", "100-nanosecond intervals"],
          [".NET DateTime ticks", "0001-01-01T00:00:00Z", "100-nanosecond intervals"],
          ["GPS time", "1980-01-06T00:00:00Z", "seconds, with no leap seconds"],
          ["Apple CF absolute time", "2001-01-01T00:00:00Z", "seconds since 2001"]
        ]
      } },

      { h: "Reading one without guessing", p: [
        "The [[timestamp converter|/dev/timestamp-converter.html]] takes the same number as seconds, milliseconds, microseconds or nanoseconds — the unit you choose, not one it guesses — and prints the instant in UTC and in a named zone. The value never leaves the tab.",
        "The longer answer [[why Date.now() breaks a 10-digit timestamp API|/qa/unix-timestamp-seconds-vs-milliseconds-bug.html]] takes the 1970 date apart line by line, and the [[date calculator|/dev/date-calculator.html]] is for the other question — how many days sit between two dates, which is not a timestamp problem at all."
      ] }
    ],
    faq: [
      { q: "How do I tell whether a timestamp is seconds or milliseconds?", a: "Count the digits: 10 is seconds and 13 is milliseconds for every date between 2001 and 2286. Outside that range, do not guess — 1e11 seconds is already the year 5138, so the common heuristic treats anything below 1e11 as seconds. A schema, a column type or the API's documentation is better evidence than the digit count." },
      { q: "Why does my timestamp show 1970?", a: "A seconds value read as milliseconds, or a missing value defaulted to zero. new Date(1796860800) is 1970-01-21, while new Date(1796860800000) is 2026-12-10; the wrong one parses without an error and is simply a different date. Multiply by 1000 once, at the boundary where the unit changes, and name the variable so the next reader knows which unit it holds." },
      { q: "What actually happens in 2038?", a: "A 32-bit signed seconds counter reaches 2,147,483,647 at 2038-01-19T03:14:07Z and wraps to −2,147,483,648, which formats as 1901-12-13T20:45:52Z. Code that stores time in 64 bits, including current 64-bit Linux and JavaScript's Date, is unaffected; the exposure is 32-bit systems, older file formats and databases, and casts that narrow a 64-bit value." },
      { q: "Is a Unix timestamp a count of real seconds?", a: "No. It counts seconds on a calendar that ignores leap seconds, so two timestamps 86,400 apart always describe the next day even when a leap second was inserted between them. That is why it is stable for arithmetic and why it is not the value to measure elapsed physical time with — performance.now() is monotonic and is." },
      { q: "Why does new Date('2026-12-10') differ from new Date('2026-12-10T00:00:00')?", a: "The date-only form is defined as UTC midnight; the date-time form without an offset is defined as local time. In Asia/Seoul they are nine hours apart, enough to show the wrong day in a report. Include the offset, or the Z, or build the date from numbers when the zone matters." }
    ],
    links: [
      { h: "/dev/timestamp-converter.html", t: "Unix Timestamp Converter", d: "Seconds, milliseconds, microseconds and nanoseconds to a date in UTC or a named zone — in the tab." },
      { h: "/qa/unix-timestamp-seconds-vs-milliseconds-bug.html", t: "Q&A: Date.now() and the 10-digit timestamp", d: "Why the same integer is 2026 in one call and 1970 in another, and where to multiply." },
      { h: "/dev/date-calculator.html", t: "Date Calculator", d: "Days between two dates, a date plus N days, and the weekday a date falls on." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter &amp; Validator", d: "For the payload the timestamp arrived in: long integers shown exactly as written." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "http-status-codes-cheatsheet",
    tag: "HTTP · APIs",
    question: "HTTP status codes cheat sheet: 100 to 511 and the pairs people mix up",
    shortQ: "The HTTP status codes cheat sheet",
    card: "Every code worth knowing with the header it owes, and the pairs that get confused: 401 and 403, 502 and 504, 429 and the Retry-After it should carry.",
    title: "HTTP Status Codes Cheat Sheet: 1xx to 5xx and the Pairs | AutoCat",
    desc: "The status codes a real API sends, 100 to 511, with the RFC line behind each — plus 401 vs 403, 429 and Retry-After, 502 vs 504, and the retries that make it worse.",
    keywords: "http status codes cheat sheet, 401 vs 403, 429 retry-after, 502 vs 504, http status code list, 422 unprocessable content, 3xx redirect, 503 service unavailable",
    lede: "A status code is one digit of class and two of detail, and the class is the part every client reads first. The detail is where the arguments are: whether a 403 should have been a 401, whether a 429 should carry a time, whether a 504 means the upstream is slow or the gateway gave up. This sheet is the codes worth knowing, each with the RFC line behind it, and the pairs that are worth getting right because the wrong one changes what every client and every log does next.",
    short: [
      { b: "The first digit is the whole message.", t: "1xx interim, 2xx the request worked, 3xx look elsewhere, 4xx the request is the problem, 5xx the server is. A client must treat an unknown code as its class." },
      { b: "401 is missing proof; 403 is insufficient proof.", t: "A 401 must carry `WWW-Authenticate` and invites a retry with credentials; a 403 says the credentials were understood and are not enough, so retrying them changes nothing." },
      { b: "429 and 503 name a time to come back.", t: "Both may carry `Retry-After`, as seconds or as an HTTP date; retrying before it is how one rate limit becomes an outage." }
    ],
    blocks: [
      { h: "The five classes, in the registry's words", p: [
        "The IANA registry defines each class in a line, and RFC 9110 §15 makes them binding on clients: <i>\"a client MUST understand the class of any status code, as indicated by the first digit, and treat an unrecognized status code as being equivalent to the x00 status code of that class.\"</i> A 471 is a 400 to a client that has never heard of it."
      ], table: {
        head: ["Class", "Registry meaning", "Who has to act"],
        rows: [
          ["1xx", "Informational — request received, continuing process", "nobody yet; the response is interim"],
          ["2xx", "Success — the action was successfully received, understood and accepted", "the client reads the result"],
          ["3xx", "Redirection — further action must be taken to complete the request", "the client follows Location or uses its cache"],
          ["4xx", "Client Error — the request contains bad syntax or cannot be fulfilled", "the client changes the request"],
          ["5xx", "Server Error — the server failed to fulfil an apparently valid request", "the server, or whoever runs it"]
        ]
      } },

      { h: "1xx: answers that arrive before the answer", p: [
        "A 1xx response is interim: it is followed by a final response on the same request, and a client must be able to parse one or more of them. They exist so a server can say something useful while it is still working."
      ], table: {
        head: ["Code", "Name", "What it means", "Reference"],
        rows: [
          ["100", "Continue", "the request line and headers arrived, send the body — the answer to <code>Expect: 100-continue</code>", "RFC 9110 §15.2.1"],
          ["101", "Switching Protocols", "the server is changing protocol as the client asked in <code>Upgrade</code>", "RFC 9110 §15.2.2"],
          ["103", "Early Hints", "here are headers, usually <code>Link: rel=preload</code>, to act on before the final response", "RFC 8297"]
        ]
      }, after: [
        "The practical value of 103 is a font or a stylesheet fetched while the server is still rendering; the practical value of 100 is not sending a 100 MB upload to a server that was going to reject it. Neither shows up as a response of its own in a browser's network panel, which is why they surprise people reading logs."
      ] },

      { h: "2xx: success, with a location or a body", table: {
        head: ["Code", "Name", "Send it when", "The header it owes"],
        rows: [
          ["200", "OK", "the request worked and there is a body", "<code>Content-Type</code> on the body"],
          ["201", "Created", "a new resource exists at the URI you return", "<code>Location</code>, if there is one"],
          ["202", "Accepted", "the work is queued, not done", "a way to check later, in the body"],
          ["204", "No Content", "it worked and there is deliberately no body", "none — a body would be a protocol error"],
          ["206", "Partial Content", "a range request was satisfied", "<code>Content-Range</code>"],
          ["207", "Multi-Status", "a WebDAV batch, one status per part", "a body of statuses"],
          ["226", "IM Used", "a delta was applied to the representation", "the delta's own explanation"]
        ]
      }, after: [
        "The pair worth separating is 200 and 202. A 200 says the work happened; a 202 says the request was taken and nothing has happened yet, so the client needs a second address to ask about it — a job id, a <code>Location</code>, a status endpoint. Returning 200 for queued work is how clients end up polling something that was never going to be ready."
      ] },

      { h: "3xx: the method decides whether it survives", p: [
        "All of these say look at another URI. What bites is whether the method and body are replayed, and whether the redirect is cached. RFC 9110 §15.4.3 puts the historical problem in one line for 302: <i>\"For historical reasons, a user agent MAY change the request method from POST to GET for the subsequent request.\"</i>"
      ], table: {
        head: ["Code", "Name", "Permanent?", "What the client does"],
        rows: [
          ["301", "Moved Permanently", "yes, cacheable", "repeats the request at the new URI; MAY turn POST into GET"],
          ["302", "Found", "no", "temporarily elsewhere; MAY turn POST into GET"],
          ["303", "See Other", "no", "follows with a GET — a POST's answer, for a browser"],
          ["304", "Not Modified", "not applicable", "uses its stored copy; no body is sent"],
          ["307", "Temporary Redirect", "no", "repeats the same method and body"],
          ["308", "Permanent Redirect", "yes, cacheable", "repeats the same method and body, permanently"]
        ]
      }, after: [
        "303 and 307 are the two unambiguous ones: 303 always becomes a GET, 307 always keeps the method. 301 and 302 keep the method in modern clients that follow the RFC, but the historical POST-to-GET allowance is still in the text — which is why an API that answers a POST with a 301 finds its JSON body replaced by a GET with no body.",
        "304 is not really a redirect: <i>\"A 304 response is terminated by the end of the header section; it cannot contain content or trailers.\"</i> Sending a body with one is a bug that some proxies accept and some clients hang on."
      ] },

      { h: "4xx: the request is the problem", table: {
        head: ["Code", "Name", "Send it when", "The tell"],
        rows: [
          ["400", "Bad Request", "the request cannot be parsed — broken JSON, missing syntax", "not for validation; that is 422"],
          ["401", "Unauthorized", "there is no valid authentication credential", "MUST carry <code>WWW-Authenticate</code>"],
          ["403", "Forbidden", "the credentials are valid and insufficient", "retrying the same credentials cannot help"],
          ["404", "Not Found", "there is no such resource, or you will not say", "also the honest answer when hiding a 403"],
          ["405", "Method Not Allowed", "the path exists, the method does not", "MUST carry <code>Allow</code>"],
          ["406", "Not Acceptable", "nothing you can produce matches <code>Accept</code>", "list what you can produce"],
          ["408", "Request Timeout", "the request did not arrive complete in time", "the client may repeat it"],
          ["409", "Conflict", "the request conflicts with current state", "tell the client how to resolve it"],
          ["410", "Gone", "it existed and is deliberately gone", "prefer it to 404 when the loss is permanent"],
          ["412", "Precondition Failed", "<code>If-Match</code> did not hold", "the client's copy is stale"],
          ["413", "Content Too Large", "the body exceeds your limit", "say the limit; <code>Retry-After</code> if it is temporary"],
          ["415", "Unsupported Media Type", "the <code>Content-Type</code> is not one you handle", "list the types you do"],
          ["416", "Range Not Satisfiable", "the byte range is past the end", "<code>Content-Range: bytes */length</code>"],
          ["417", "Expectation Failed", "an <code>Expect</code> you cannot meet", "say which expectation"],
          ["421", "Misdirected Request", "the connection is not authoritative for this host", "the client retries on a new connection"],
          ["422", "Unprocessable Content", "the syntax is fine and the meaning is not", "field-level detail in the body"],
          ["425", "Too Early", "the request may be a replay and you will not risk it", "retry once the handshake settles"],
          ["426", "Upgrade Required", "the client must switch protocol first", "MUST carry <code>Upgrade</code>"],
          ["428", "Precondition Required", "you refuse unconditional writes", "require <code>If-Match</code>"],
          ["429", "Too Many Requests", "the client is over its rate limit", "<code>Retry-After</code>, if you know it"],
          ["431", "Request Header Fields Too Large", "the header block is over your limit", "name the header, if you can"],
          ["451", "Unavailable For Legal Reasons", "a legal demand forbids it", "explain the demand in the body"]
        ]
      } },

      { h: "5xx: the request was fine and something else was not", table: {
        head: ["Code", "Name", "What it says", "The header it owes"],
        rows: [
          ["500", "Internal Server Error", "an unexpected condition stopped the server", "none — but a log line with an id"],
          ["501", "Not Implemented", "this server does not support the method at all", "a body naming what it does"],
          ["502", "Bad Gateway", "a proxy got an invalid response from upstream", "none — the upstream's name belongs in the log"],
          ["503", "Service Unavailable", "temporary overload or maintenance", "<code>Retry-After</code>, if the wait is known"],
          ["504", "Gateway Timeout", "a proxy got no timely response from upstream", "none — the timeout belongs in the log"],
          ["505", "HTTP Version Not Supported", "the major version is not spoken here", "a body naming what is"],
          ["511", "Network Authentication Required", "a captive portal wants credentials first", "the login page, in the body"]
        ]
      }, after: [
        "501 and 505 are about the protocol itself and are almost never the right answer from an application. 500 is the honest answer when something in your code failed; a 400 there blames the caller for your bug, and the caller's logs and yours then disagree about whose fault it was."
      ] },

      { h: "401 or 403: the pair to get right", p: [
        "RFC 9110 §15.5.2 is exact about the first: <i>\"The 401 (Unauthorized) status code indicates that the request has not been applied because it lacks valid authentication credentials for the target resource. The server generating a 401 response MUST send a WWW-Authenticate header field … containing at least one challenge applicable to the target resource.\"</i> §15.5.4 is equally exact about the second: <i>\"indicating that the server understood the request but refuses to fulfill it.\"</i>"
      ], table: {
        head: ["Situation", "Answer", "Why"],
        rows: [
          ["no token, or an expired one", "<code>401</code> + <code>WWW-Authenticate</code>", "the client can fix it by authenticating"],
          ["a token with the wrong audience or a bad signature", "<code>401</code>", "the credential is not valid for this resource"],
          ["a valid token without the role for this action", "<code>403</code>", "re-authenticating changes nothing"],
          ["a resource you will not admit exists", "<code>404</code>", "§15.5.4 allows hiding a forbidden resource behind 404"],
          ["an OAuth token missing a scope", "<code>403</code> + <code>WWW-Authenticate: Bearer error=\"insufficient_scope\"</code>", "the challenge can name the scope needed"]
        ]
      }, after: [
        "A 401 without <code>WWW-Authenticate</code> is non-conforming and leaves the client unable to choose a method — basic, bearer, a signature. <code>WWW-Authenticate: Bearer realm=\"api\", error=\"invalid_token\"</code> is what a token client reads to know it should refresh rather than retry the same token forever."
      ] },

      { h: "429 and the Retry-After that turns a spike into a queue", p: [
        "RFC 6585 §4: <i>\"The 429 status code indicates that the user has sent too many requests in a given amount of time ('rate limiting').\"</i> It continues: responses <i>\"SHOULD include details explaining the condition, and MAY include a Retry-After header indicating how long to wait before making a new request\"</i>, and a 429 <i>\"MUST NOT be stored by a cache\"</i>. RFC 9110 §10.2.3 defines the field: <i>\"The Retry-After field value can be either an HTTP-date or a number of seconds to delay after receiving the response.\"</i>"
      ], code: { lines: [
        "HTTP/1.1 429 Too Many Requests",
        "Retry-After: 120",
        "Content-Type: application/json",
        "",
        "{ \"error\": \"rate_limited\", \"limit\": 60, \"window\": \"1m\", \"retry_after\": 120 }",
        "",
        "// both forms exist and both must be parsed",
        "Retry-After: 120                             // seconds from now",
        "Retry-After: Fri, 31 Dec 1999 23:59:59 GMT   // an absolute time"
      ] }, after: [
        "Two failures matter more than the code. Retrying immediately ignores the number you just sent, and a client fleet that does it at once turns one spike into a sustained outage. Retrying a 429 on a POST without an idempotency key can also create the resource twice, because the first request may have succeeded and been limited on the second. 503 carries the same field for the same reason: <i>\"The server MAY send a Retry-After header field … to suggest an appropriate amount of time for the client to wait before retrying the request.\"</i>"
      ] },

      { h: "502 or 504: which side of the proxy failed", p: [
        "Both are gateway errors and the distinction is one word: invalid versus late. RFC 9110 §15.6.3: <i>\"The 502 (Bad Gateway) status code indicates that the server, while acting as a gateway or proxy, received an invalid response from an inbound server it accessed while attempting to fulfill the request.\"</i> §15.6.5: <i>\"The 504 (Gateway Timeout) status code indicates that the server, while acting as a gateway or proxy, did not receive a timely response from an upstream server it needed to access in order to complete the request.\"</i>"
      ], table: {
        head: ["Code", "What came back from upstream", "Where to look first"],
        rows: [
          ["<code>502</code>", "nothing usable — a reset, a malformed status line, a certificate that did not verify", "the upstream's process: crashed, restarting, TLS misconfigured"],
          ["<code>504</code>", "nothing in time — the read timed out", "the upstream's latency: a slow query, a lock, a queue that is not draining"],
          ["<code>408</code>", "nothing from the client in time", "the client's connection — a different party entirely"],
          ["<code>503</code>", "the gateway itself is not taking work", "your own pool: no healthy upstreams, or maintenance"]
        ]
      }, after: [
        "A 504 is the only one that says a gateway waited and gave up; the 408 in the table is the client's timeout, at the other end of the same connection. That is why raising the gateway timeout usually moves the failure from 504 to 500 without fixing anything: the upstream still fails, only later.",
        "A 502 caused by a body that is not HTTP at all is common when an upstream port speaks TLS to a plaintext listener, or the reverse. The proxy's log has the status line it could not parse; the application log has nothing, because the request never reached the application."
      ] },

      { h: "How a client should read one", ul: [
        "<b>Retry</b> 408, 429, 502, 503 and 504 — after <code>Retry-After</code> when it is there, with exponential backoff and jitter when it is not.",
        "<b>Do not retry</b> 400, 401, 403, 404, 405, 409 or 422: the same request gets the same answer. A 401 is retried once with a refreshed token, never with the same one.",
        "<b>Retry a POST only with an idempotency key.</b> A 502 or a 504 does not say whether the write happened, so a blind retry duplicates it.",
        "<b>Read the class, not only the code.</b> An unknown 4xx is a 400 and an unknown 5xx is a 500; a client that switches on exact numbers stops at the first code it has never seen.",
        "<b>Log the body.</b> A status code is a category; the body is usually the sentence that names the field that was wrong."
      ] },

      { h: "Codes that are not in the registry", p: [
        "Not every three-digit number on the wire came from an RFC. The registry is the authority, and a code outside it is a vendor's convention that a generic client can only read by its class."
      ], table: {
        head: ["Code", "Where it comes from", "What it means"],
        rows: [
          ["418", "the registry lists it as Unused", "a joke that spread; do not build on it"],
          ["444", "nginx", "closes the connection and sends nothing at all"],
          ["499", "nginx", "the client closed the request before nginx answered"],
          ["520–527", "Cloudflare", "origin errors: unknown, down, timed out, unreachable, TLS"],
          ["509", "unassigned", "bandwidth-limit folklore that was never registered"]
        ]
      } },

      { h: "Where the payload goes next", p: [
        "Status codes are read next to bodies, and the body that fails to parse is usually JSON with one long integer in it — an id or a timestamp that JavaScript rounds. The [[JSON formatter|/dev/json-formatter.html]] formats, validates and shows every long integer exactly as written, in the tab, with nothing uploaded.",
        "The developer-tools hub at [[/dev-tools/|/dev-tools/]] lists the same tools without the everyday calculators, and the [[Solana error pages|/errors/]] name the failures that arrive with a 500 and a message rather than a code you can look up."
      ] }
    ],
    faq: [
      { q: "When should I return 401 and when 403?", a: "401 when the request has no valid authentication credential — missing, expired, signed for another audience — and it must carry WWW-Authenticate so the client knows which method to use. 403 when the credential is valid and understood and still not enough, for example a role or a scope the caller does not hold; re-authenticating changes nothing, so the client should not retry with the same token." },
      { q: "Does a 429 have to include Retry-After?", a: "It is a MAY in RFC 6585, not a MUST, but a 429 without it leaves the client to guess and most clients guess immediately. Send it when you know the window, in either allowed form — delay seconds or an HTTP-date — and remember that a 429 must not be stored by a cache. A 503 may carry the same field to say when the service is expected back." },
      { q: "What is the difference between 502 and 504?", a: "502 means the gateway received an invalid response from the upstream: a reset connection, a malformed status line, a failed TLS handshake. 504 means the upstream did not answer within the gateway's timeout. 502 and 504 both put the fault behind the proxy, but 502 points at the upstream's process and 504 at its latency, while a 408 is the client's own connection timing out — three different places to look." },
      { q: "Should a validation error be 400 or 422?", a: "400 when the request cannot be parsed at all — broken JSON, a missing required header — and 422 when the syntax is correct and the content is semantically wrong: a date that is not a date, an amount below the minimum. RFC 9110 §15.5.21 defines 422 for exactly that case and notes a 415 is then inappropriate. Many APIs answer 400 for both, which is allowed, but the body should still name the field." },
      { q: "Is it wrong to return 200 with an error in the body?", a: "It hides the failure from everything between you and the caller: caches store the response, retry middleware sees success, metrics count it as healthy, and the client's error handler never runs. If the request failed, say so in the status line and put the detail in the body. A 200 whose body says error is the most expensive kind of success." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter &amp; Validator", d: "Format, validate and read the body that came with the status — long integers included, nothing uploaded." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the work either side of an HTTP response: JSON, CSV, Base64, regex, JWT, timestamps." },
      { h: "/errors/", t: "Solana error pages", d: "The errors that arrive with a 500 and a message: what caused each and what to change." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "When two responses differ and the status is the same: compare them line by line." }
    ]
  }
];

module.exports = { TODAY, HUB, PAGES };
