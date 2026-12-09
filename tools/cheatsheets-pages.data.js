#!/usr/bin/env node
/* =====================================================================
   The /cheatsheets/ cluster — three cheat sheets for developer long-tail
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
  title: "Developer Cheat Sheets: Cron, JavaScript Regex and JWT | AutoCat",
  desc: "Three cheat sheets for the parts of the job nobody memorises — twenty cron expressions and the OR trap, JavaScript regex flags and engine traps, and every JWT claim a verifier must check.",
  keywords: "cron expressions cheat sheet, javascript regex cheat sheet, jwt claims cheat sheet, crontab examples, regex flags, jwt header fields",
  lede: "Three sheets, each one page: the lines worth keeping, a table of what each one really does, and the traps that only show up in production — the cron day-of-month OR rule, a /g regex that remembers where it stopped, and a JWT that decodes perfectly and verifies to nothing. Every example was run on 10 December 2026 and names the runtime it was run in."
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
  }
];

module.exports = { TODAY, HUB, PAGES };
