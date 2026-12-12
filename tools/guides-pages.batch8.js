/* =====================================================================
   Guide batch 8 — guides 33 to 42 of the /guides/ cluster.

     · 33  reviewing a diff before it is committed
     · 34  formatting SQL without rewriting what it says
     · 35  WCAG contrast when one of the two colours is translucent
     · 36  password entropy, measured in bits
     · 37  verifying a SHA-256 checksum before a file runs
     · 38  previewing a README before it goes public
     · 39  testing a regular expression before it ships
     · 40  choosing UUID v4 or v7 for a new table
     · 41  compressing a photo without losing its context
     · 42  unit conversion, and the figures that do not survive it

   The developer shelf, continued. Every guide hands its job to one of
   the thirty-two self-contained tools under /dev/ and then says what
   that tool cannot prove — the same rule the Solana half of the
   cluster keeps: a measurement is not a verdict.

   Dates are per page: written and checked on 12 December 2026.
   ===================================================================== */
"use strict";

const GUIDES8 = [
  /* ==================================================================
     33 · Reviewing a diff
     ================================================================== */
  {
    slug: "review-a-diff-before-you-commit",
    key: "Diff review",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Review a diff", "The marks, and what they leave out"],
    title: "Reviewing a Diff: What the Marks Show and What They Hide",
    desc: "How to read a diff before you commit: what added, removed and changed lines really count, why ignoring whitespace can hide a broken file, and what no diff can tell you.",
    keywords: "review a diff, diff checker, unified diff, ignore whitespace diff, no newline at end of file, word diff, code review checklist",
    eyebrow: "Guide 33 · Code review",
    h1: "How to review a diff before you commit it",
    lede: "A diff is the shortest list of edits that turns one text into another. It is very good at showing what changed and completely silent about whether the result works, so the review is the part a tool cannot do for you.",
    badges: ["Two versions", "Word-level marks", "Patch export", "Free", "176 tools · $0"],
    quick: {
      head: "Read the counts first, then the comments, then the code",
      lines: [
        "<b>The counts are the honest number.</b> Added, removed and changed lines are counted separately; a line whose words changed counts once, not twice.",
        "<b>Ignoring whitespace is a filter, not a fix.</b> In a Makefile a recipe line must begin with a tab, and collapsing whitespace hides the change that breaks it.",
        "<b>One differing byte is still a difference.</b> A final newline and a CRLF ending are outside the line list, which is exactly where a whole-file diff usually comes from.",
        "<b>Nothing in the marks says the code runs.</b> A green diff of a config file proves the text changed, not that the service reads the new value."
      ]
    },
    sections: [
      {
        h2: "What a diff actually computes",
        blocks: [
          { p: "A line-by-line comparison is not a summary written by a person. It is a shortest edit script: the smallest set of deletions and insertions that turns the first text into the second. Everything you see on the page is that script, painted. Removed lines are deletions, added lines are insertions, and the pairing of a deletion with the insertion that replaced it is a display decision made afterwards, so the script stays as short as it can be." },
          { p: "That is why the counts matter more than the colours. Two texts with one identical line, one removed line and one added line score 50% similarity — the score is twice the shared lines divided by the total lines of both sides — even though a reader looking at the marks would call the file rewritten. A similarity figure is a property of the text; a risk figure it is not." },
          { note: "A unified diff is the format you meet in a pull request, a patch file and a support ticket. Lines starting with a minus exist only in the old version, a plus only in the new one, a space in both, and <code>@@</code> opens each hunk with the line numbers it covers. The diff tool on this site exports the same shape, so a patch pasted into a ticket is readable by the person who receives it." }
        ]
      },
      {
        h2: "The whitespace option that hides the change you are looking for",
        blocks: [
          { p: "Ignoring whitespace collapses every run of spaces and tabs to a single space and trims both ends of each line. For text pasted out of a PDF or an email this removes the noise that makes every line look different. For source code it removes something else as well: the difference between indentation that a language assigns meaning to and indentation that is decoration." },
          { p: "The classic case is a Makefile. A recipe line has to start with a tab, and a tab replaced by spaces gives <code>missing separator</code> on the next run. With whitespace ignored, that edit produces no marks at all — the reviewer approves a file whose every recipe line is now broken. Python is the milder version of the same trap: an indentation change that moves a statement between a loop and its body is a real change of behaviour that a whitespace filter treats as none." },
          { table: {
            head: ["Option", "What it does", "What it can hide"],
            rows: [
              ["Ignore case", "Treats Total and total as the same line", "A renamed identifier, or a value that is now a different string"],
              ["Ignore whitespace", "Collapses runs of spaces and tabs, trims both ends", "Indentation that carries meaning: Makefile tabs, Python blocks"],
              ["Ignore blank lines", "Drops empty lines before comparing", "A blank line is a paragraph break in Markdown and a record separator in some data formats"],
              ["Word highlights", "Marks the words that moved inside a changed line", "Nothing — the line is still counted as changed"]
            ]
          } },
          { fine: "A useful habit: run the comparison twice, once with the filter on and once with it off. If the two results differ, the filter was hiding something and you now know which lines it was hiding." }
        ]
      },
      {
        h2: "One byte outside the line list",
        blocks: [
          { p: "Two files can hold the same characters and still differ in their last byte. A text file that ends with a newline and the same file without one compare as identical by line in most tools, so a saved file that lost its terminator looks like no change at all. The tool here counts that ending as a differing line end on each side, so the file falls below 100% and the result ends with the same note git prints: <code>\\ No newline at end of file</code>." },
          { p: "The same thing happens with line endings. A file saved on Windows ends every line with a carriage return and a line feed; the same code saved on macOS or Linux ends with a line feed alone. Compared character by character, every single line differs. That is the most common reason a one-line edit shows up as a whole-file rewrite, and it is worth spending thirty seconds confirming it before you ask a colleague what they did." },
          { warn: "Do not fix a line-ending diff by rewriting the file in another editor. That produces one commit in which every line changed, and the actual edit is now impossible to find in the history. Normalise the ending in its own commit, or tell the repository which ending it expects — in git that is a line in <code>.gitattributes</code>, not a setting each developer remembers to apply." }
        ]
      },
      {
        h2: "Reading a patch the way a reviewer reads it",
        blocks: [
          { p: "A patch arrives with a few lines of context above and below each change, so you can see the change in the code it lives in. Read the context first: it tells you which function, which class or which block of a config file you are looking at, and a change that looks harmless in isolation can be obviously wrong there. Then read the marks themselves, then the lines the marks do not touch but the change depends on." },
          { ul: [
            "<b>Count the hunks before you read them.</b> A patch that claims to edit one function but opens nine hunks is not the change it says it is.",
            "<b>Look for what is missing.</b> A new function with no caller, a new column with no migration, an error branch with no log — absences do not appear in a diff.",
            "<b>Read the deletions twice.</b> A removed line is easy to skim because it is gone, and the guard, the null check or the timeout you removed is exactly what the marks are asking you to notice.",
            "<b>Check the file list, not just the text.</b> A file you did not expect, at a path with a plausible name, is how a secret or a build artefact joins a commit."
          ] },
          { p: "Word-level marks help most where lines are long: minified JSON, a single-line config value, a paragraph of documentation. They do not change the line counts, so a line with one word replaced still counts as one changed line, which is the number a reviewer should be quoting when they say how big the change is." }
        ]
      },
      {
        h2: "What no diff can show you",
        blocks: [
          { p: "A text comparison sees text. Everything a change does outside the bytes is invisible to it, and those are the failures that reach production." },
          { ul: [
            "<b>Whether the program runs.</b> A syntax-valid edit, a renamed key nothing reads, an environment variable that is set in staging and not in production: the marks are identical either way.",
            "<b>Encoding.</b> A file re-saved from UTF-8 to a legacy Korean or Western encoding can produce lines that look like noise, or in the worst case the same characters in the editor and different bytes on disk.",
            "<b>File mode and ownership.</b> A script that lost its executable bit shows no textual change at all. Git has a mode line for this; a plain text diff does not.",
            "<b>Renames and moves.</b> A file moved and a file deleted plus a file created look the same in a text diff, and review attention is not the same for each.",
            "<b>Generated files.</b> A lockfile or a compiled bundle can change by thousands of lines because one dependency moved. Reviewing it line by line is not review; reading the one line that caused it is."
          ] },
          { p: "There is a second limit that matters to anyone pasting code into a comparison page: whatever you paste leaves your clipboard, sits in an undo buffer, and may sit in a sync history. The comparison runs in the tab and sends nothing, but the paste happened before the page saw it. For a file with a live key in it, redact the value first — the diff of everything around it is just as informative." }
        ]
      },
      {
        h2: "A review order that catches the expensive mistakes",
        blocks: [
          { p: "The order below is the one that fails cheapest. Each step takes seconds and each one can stop the review before the slow part starts." },
          { ol: [
            "Open the file list. Any path you did not expect is the first question.",
            "Read the counts. A change that is ten times larger than described needs its description fixed before its code is read.",
            "Compare once with filters off. Confirm that the noise is noise and not indentation that carries meaning.",
            "Read the deletions. Guards, limits and error handling are removed far more often than they are added.",
            "Read the additions in their context lines, then check the thing the diff cannot show: does the caller exist, does the migration run, is the value actually read anywhere.",
            "Write the one sentence the commit message needs, naming what changed and why. If the sentence does not fit the diff, one of the two is wrong."
          ] }
        ]
      }
    ],
    howto: {
      name: "How to review a diff in six steps",
      description: "Compare the two versions with the filters off first, read the counts, then the deletions, then the code the marks cannot see.",
      totalTime: "PT6M",
      steps: [
        { name: "Paste both versions", text: "Put the old file on the left and the new one on the right. The comparison runs as you type; there is no compare button to forget." },
        { name: "Read the counts with no filters on", text: "Added, removed and changed lines and the similarity score, before any option is switched on. This is the shape of the change, and it is what you quote in the review." },
        { name: "Turn on one filter at a time", text: "Ignore whitespace or blank lines for text pasted from a document, never for code whose indentation means something. If the result changes, note which lines the filter hid." },
        { name: "Check the line endings and the final newline", text: "A whole-file diff on a one-line edit is almost always an ending. Confirm it here before you ask anyone what they changed." },
        { name: "Read every deletion", text: "The removed guard, limit or error branch is the part a reviewer skims past. Read the minus lines before the plus lines." },
        { name: "Export the patch and name the change", text: "Copy the unified diff into the ticket or pull request, and write the one sentence that says what changed and why. If the sentence does not match the diff, stop." }
      ]
    },
    toolsHead: "Compare, read and export the change",
    toolsIntro: "Four free pages that do the comparison, the export and the review of the review.",
    tools: [
      ["Diff checker", "Two texts compared line by line, word marks inside a changed line, ignore options and a unified patch you can download.", "/dev/diff-checker.html"],
      ["Ignore-whitespace comparison", "The same job when the only real change is indentation or spacing, and what that filter costs you.", "/alternatives/diff-checker-ignore-whitespace.html"],
      ["Unified patch reader", "How a patch file is laid out: hunks, context lines and the header a reviewer reads first.", "/alternatives/unified-diff-patch.html"],
      ["JSON diff", "Compare two JSON documents by key and path instead of by line, which is the readable version for config files.", "/alternatives/json-diff-checker.html"]
    ],
    faq: [
      ["Does a diff checker upload my code?", "Not this one. The comparison runs in the browser: the two texts are read from the boxes, compared in JavaScript and drawn on the page, and there is no upload endpoint behind the tool. What leaves your machine is whatever you did before the paste — the clipboard, the editor's undo history and any sync service that watches the folder the file came from. For a file that holds a live key, replace the value before pasting; the diff of the surrounding lines is just as useful."],
      ["Why does my diff show every line changed after a small edit?", "Almost always a line-ending or encoding change rather than a content change. A file saved on Windows ends its lines with a carriage return plus a line feed, and the same file saved on macOS or Linux ends them with a line feed alone, so every line differs by one invisible character. Confirm it by comparing with whitespace ignored, which treats the stray carriage return as trailing space, and then fix the cause rather than the file: normalise the ending in its own commit, or record the expected ending in .gitattributes so the next person does not repeat it."],
      ["Is a high similarity score a sign the change is safe?", "No. Similarity is twice the shared lines divided by the total lines of both versions, so it measures how much text the two files have in common and nothing else. A one-character change to a comparison operator, a port number or a permission mask scores 99% and can be the most consequential edit in the release. Read the marks at the point of change and the context around them; use the score to judge size and noise, never risk."],
      ["What should I look for that a diff will not show me?", "Anything that is not a character in the file: whether the code compiles and runs, whether the renamed key is read anywhere, whether the migration has been applied, whether the environment variable exists in production, whether a script kept its executable bit, and whether a file that looks moved was actually deleted and recreated. A diff is a measurement of text, so the review still has to ask the questions that are about behaviour."]
    ],
    seeAlso: ["convert-large-json-csv-locally", "preview-a-readme-before-you-publish-it", "format-sql-without-rewriting-it"]
  },

  /* ==================================================================
     34 · Formatting SQL
     ================================================================== */
  {
    slug: "format-sql-without-rewriting-it",
    key: "SQL formatting",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Format a SQL query", "Without changing what it says"],
    title: "Formatting SQL Without Rewriting It: Strings, Comments, Case",
    desc: "How a SQL formatter should treat string literals, dollar-quoted bodies, comments and keyword case, where a tidy-up can change a name, and what a formatter cannot validate.",
    keywords: "sql formatter, format sql query, sql keyword case, postgres dollar quoted string, sql comment minify, readable where clause, sql formatter online",
    eyebrow: "Guide 34 · Data queries",
    h1: "Formatting a SQL query without rewriting what it says",
    lede: "A formatter has one job: decide where the spaces and line breaks go. The moment it touches anything else — a string, a quoted name, a comment — it is editing your query on your behalf, which is the one thing a reviewer will not notice.",
    badges: ["Dialect-neutral", "Literals preserved", "One clause per line", "Free", "176 tools · $0"],
    quick: {
      head: "Whitespace is safe to move; everything else is not",
      lines: [
        "<b>A formatter should tokenize, not pattern-replace.</b> A value containing a comma, a semicolon or <code>--</code> must survive as one token, not be mistaken for SQL.",
        "<b>Keyword case is the only place it can change a name.</b> ORDER, GROUP and KEY are reserved words and also common column names; when in doubt, leave the case as typed.",
        "<b>Minifying is not free.</b> A line comment ends at the line break, so dropping that break can swallow the clause that followed it.",
        "<b>A formatted query is not a fixed query.</b> Balanced brackets are checked; grammar, missing commas and unknown columns are not."
      ]
    },
    sections: [
      {
        h2: "Why a one-line query is hard to review",
        blocks: [
          { p: "Queries arrive as one long line for the same reason logs do: somewhere in the chain a newline was cheap to remove. A four-hundred-character SELECT pasted into a chat message or a ticket is not unreadable because it is long, but because the structure that a person reads — clause, condition, subquery, join — has been flattened into a single level." },
          { p: "Formatting restores that structure. One clause per line, a subquery indented one level inside its brackets, each AND and OR in a five-condition WHERE on its own line. Nothing about the query changed; what changed is that a reader can now see the condition that is wrong, which is usually the fourth one and usually a filter that turns a left join into an inner join." }
        ]
      },
      {
        h2: "What has to survive untouched",
        blocks: [
          { p: "The naive way to format SQL is to replace patterns in the text: a regular expression that finds keywords and puts line breaks around them. It works on the sample and fails on real code, because SQL puts its own keywords inside strings all the time. A tokenizer that reads the query in order knows the difference between the word <code>SELECT</code> and the characters <code>'SELECT'</code>." },
          { table: {
            head: ["Construct", "What breaks a naive formatter", "What this page does"],
            rows: [
              ["String literal", "A comma or a keyword inside it is rewritten", "Kept character for character, doubled quotes and escapes included"],
              ["Quoted identifier", "Case and quotes are normalised, so a quoted name changes", "Quotes and case kept: <code>\"order\"</code> stays itself"],
              ["PostgreSQL dollar quote", "<code>$$ … $$</code> body is split at its semicolons", "One token from opening to closing tag"],
              ["Line comment", "Moved, or its terminating newline dropped, swallowing code", "Text kept and the line it ended on still ends there"],
              ["Prefixed literal", "<code>E'…'</code> and <code>U&amp;'…'</code> are read as a word and a string", "Prefix stays attached, in formatted and minified output"],
              ["BETWEEN range", "The AND inside it is broken onto its own line", "The range stays on one line, because it reads as one condition"]
            ]
          } },
          { p: "The prefixed literal is worth a second look, because it is quiet. <code>E'line1\\nline2'</code> is a PostgreSQL escape string whose backslash is part of the literal. A formatter that reads <code>E</code> as a word and the quoted part as an ordinary string will print <code>E 'line1\\nline2'</code> with a space in it — and that space makes it a different query, since the server no longer sees an escape string there. Any formatter that can do that cannot be trusted with a migration script." }
        ]
      },
      {
        h2: "Keyword case is a formatting choice with one sharp edge",
        blocks: [
          { p: "Upper-casing keywords is the usual house style and it makes a query easier to scan, because the words the engine owns stand out from the names you chose. It also changes nothing about how the query runs: SQL keywords are case-insensitive in every engine this page targets, so <code>select</code>, <code>Select</code> and <code>SELECT</code> are the same instruction." },
          { p: "The sharp edge is a name that is also a keyword. <code>order</code>, <code>group</code>, <code>desc</code>, <code>key</code> and <code>limit</code> are reserved in most engines and are also the most natural column names in a schema someone else designed. A formatter that does not know your schema cannot tell the column from the clause, so a column named <code>order</code> comes back as <code>ORDER</code>. Unquoted identifiers are folded by the engine, which is why this usually still runs — and why the reviewer who reads the diff sees a change they did not make." },
          { note: "Two safe habits: leave the case as typed when the query is somebody else's, and quote a name that collides with a keyword in the first place. A quoted identifier keeps its quotes and its case through any formatter worth using, and the next person cannot break it by reformatting." },
          { warn: "A formatter is not a linter and not a validator. It will tell you that a bracket does not balance, because that is a count it can do while tokenizing. It will not tell you that a comma is missing between two select items, that the function you called has no such signature, or that a construct you used belongs to MySQL and not to PostgreSQL. A broken query formats beautifully and fails on the server." }
        ]
      },
      {
        h2: "Minify, and where it costs you",
        blocks: [
          { p: "Minifying is the reverse job: one line, no comments, no indentation. It has two honest uses. It makes a before-and-after comparison of two queries possible in a narrow window, and it removes the line breaks that a driver or a shell mangles. It is not a form of optimisation — the engine's parser is indifferent to your whitespace, and a query that is slow formatted is exactly as slow on one line." },
          { ul: [
            "<b>A line comment ends at the newline.</b> Remove the newline and the comment continues to the end of the query, taking the rest with it. That is why this page drops comments when it minifies, and offers to keep them as block comments if you need them.",
            "<b>Error messages point at line numbers.</b> A minified query that fails gives you one enormous line; keep the formatted version for debugging and minify a copy.",
            "<b>Two statements need a separator.</b> Semicolons are the only structural punctuation the minifier must keep, which is a good reason not to hand-edit the output afterwards."
          ] },
          { p: "A migration script is the case where both directions matter. Statements separated by semicolons are laid out with a blank line between them when formatted, which makes a file of forty statements reviewable. Minified, that same file is one line and a reviewer will not read it. Format the file you store, and minify only what you have to paste somewhere that cannot take a newline." }
        ]
      },
      {
        h2: "Reading a query you did not write",
        blocks: [
          { p: "Most queries a formatter is pointed at are not yours. The order below is what makes someone else's query legible in a couple of minutes, and it is the same order whether the query came from a log, a support ticket or a codebase you have just been handed." },
          { ol: [
            "Format it and find the outermost FROM. That is the starting table and the scale of everything else.",
            "Read the joins in order and ask of each one whether it multiplies or filters: a join that can match several rows per input row is how a report doubles.",
            "Read the WHERE as a set of separate claims about one row, not as prose. Each AND narrows; each OR can widen the result back out.",
            "Find every aggregate and check what else is in the select list, then check the GROUP BY against it.",
            "Look at the ORDER BY and the LIMIT together. A LIMIT without a deterministic order returns an arbitrary slice, which changes run to run.",
            "Read the subqueries last, and ask of each whether it could be a join — and whether it returns NULL, which is where NOT IN goes wrong."
          ] },
          { p: "None of that is formatting, and that is the point: the formatter's whole contribution is to make the six questions askable at all. The rest of the reading is done by the person who knows what the result is supposed to be." }
        ]
      }
    ],
    howto: {
      name: "How to format a SQL query safely",
      description: "Paste the query, choose formatting, check that literals and comments came through untouched, then read the clause order before rewriting anything.",
      totalTime: "PT5M",
      steps: [
        { name: "Paste the query as it arrived", text: "Any dialect and any length. The page tokenizes the text, so a comma or a comment marker inside a value is not read as SQL." },
        { name: "Format before you read", text: "One clause per line, subqueries indented, each AND and OR in a condition on its own line, with the AND of a BETWEEN range left alone." },
        { name: "Check the literals came through", text: "Find each string, quoted name and dollar-quoted body in the output and compare it with the input. If one of them moved, changed case or gained a space, stop." },
        { name: "Set the keyword case", text: "Uppercase for house style, or leave as typed when the query uses a reserved word as a column name. Quoting the name is the better long-term answer." },
        { name: "Read the query in clause order", text: "FROM, joins, WHERE, GROUP BY, ORDER BY, LIMIT. Ask of each join whether it multiplies rows and of each condition whether it narrows or widens." },
        { name: "Export or minify a copy", text: "Copy the formatted query into the ticket; minify only the copy that has to travel without line breaks, and keep the readable one for the error message." }
      ]
    },
    toolsHead: "Read the query, then check what it does",
    toolsIntro: "The formatter does the layout; the pages below ask the questions that layout makes possible.",
    tools: [
      ["SQL formatter", "One clause per line, indented subqueries, a readable condition, or a single-line minify that keeps literals intact.", "/dev/sql-formatter.html"],
      ["Join fan-out check", "Why a join that matches several rows per input doubles a sum, and how to prove it before the number reaches a report.", "/qa/sql-join-fanout-double-count.html"],
      ["LEFT JOIN that became inner", "The WHERE clause that silently converts an outer join, and the shape of the filter that keeps it outer.", "/qa/sql-left-join-filter-where-becomes-inner.html"],
      ["SQL cheat sheet", "Clause order, join types, NULL behaviour and the aggregate rules on one page you can paste into a review comment.", "/cheatsheets/sql-cheat-sheet.html"]
    ],
    faq: [
      ["Does formatting a SQL query change how it runs?", "Not if the formatter only moves whitespace and changes keyword case. SQL keywords are case-insensitive, the parser does not care about indentation, and the plan is chosen from the query's structure rather than its layout. What can change how it runs is a formatter that also edits strings, quoted identifiers, dollar-quoted bodies or comments, because those are content rather than layout. That is why the check after formatting is always the same: find every literal in the output and compare it with the input."],
      ["Why did my column named order come back as ORDER?", "Because a formatter without your schema cannot tell a reserved word used as a name from the keyword itself. ORDER, GROUP, KEY, DESC and LIMIT are all reserved in most engines and all common column names. Either choose the leave-as-typed keyword option, or quote the name so the formatter treats it as an identifier — quoting is the durable fix, because it also stops the next tool from making the same guess."],
      ["Can I minify a query that has comments in it?", "Only if you keep them, and as block comments rather than line comments. A line comment ends at the newline that minifying removes, so everything after it on that line — including the rest of the query — becomes comment text. Dropping comments entirely is the safer default; keeping them is for the case where a comment carries a ticket number someone will search for later."],
      ["Does the formatter check that my query is correct?", "No. It counts brackets, which catches the most common paste accident, and it does nothing else: it does not parse grammar, does not know your tables or columns, and does not tell you that a construct belongs to another dialect. It is a layout tool. Correctness is checked by the server that runs the query, and by reading the clauses in order before you send it there."]
    ],
    seeAlso: ["convert-large-json-csv-locally", "review-a-diff-before-you-commit", "verify-a-checksum-before-you-run-a-file"]
  },

  /* ==================================================================
     35 · WCAG contrast with transparency
     ================================================================== */
  {
    slug: "wcag-contrast-and-alpha-blending",
    key: "Contrast and alpha",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Check WCAG contrast", "Blend the alpha, then measure"],
    title: "WCAG Contrast With Transparency: Blend First, Then Measure",
    desc: "How to check WCAG AA and AAA contrast when one colour is translucent: composite the alpha over what sits behind it, then use the relative-luminance formula on the result.",
    keywords: "wcag contrast checker, contrast ratio alpha, aa aaa text contrast, relative luminance formula, translucent text accessibility, color converter hex alpha",
    eyebrow: "Guide 35 · Accessibility",
    h1: "WCAG contrast when one of the two colours is translucent",
    lede: "A contrast ratio is measured between two solid colours. Put a translucent layer in front of one of them and the pair you think you are checking is not the pair a reader sees — the number comes out generous exactly when the text is hardest to see.",
    badges: ["AA and AAA", "Alpha aware", "HEX · RGB · HSL", "Free", "176 tools · $0"],
    quick: {
      head: "Composite the alpha first, then run the formula",
      lines: [
        "<b>The formula is fixed.</b> Linearize each channel, weight them 0.2126, 0.7152 and 0.0722, then divide the brighter luminance plus 0.05 by the darker plus 0.05.",
        "<b>The thresholds depend on size.</b> Body text needs 4.5:1 for AA and 7:1 for AAA; large text — about 24px, or 18.66px bold — needs 3:1 and 4.5:1.",
        "<b>Transparency is not a colour.</b> A text colour at 50% alpha over white is a lighter colour, and that lighter colour is what has to pass.",
        "<b>A passing ratio can still fail.</b> Thin weights, coloured text on a photograph and focus rings on a busy background all lose contrast the ratio does not see."
      ]
    },
    sections: [
      {
        h2: "What the ratio is actually measuring",
        blocks: [
          { p: "WCAG's contrast ratio is a comparison of relative luminance: how much light a colour reflects, from 0 for black to 1 for white. Each sRGB channel is made linear — divided by 12.92 below a small threshold, and otherwise raised to the power 2.4 after adding 0.055 and dividing by 1.055 — then the three are weighted by the eye's sensitivity: 0.2126 red, 0.7152 green, 0.0722 blue. The ratio is the brighter result plus 0.05, divided by the darker plus 0.05, which is why it runs from 1:1 to 21:1 and never below 1." },
          { p: "The same pair can pass or fail depending on the size of the type, and that is by design rather than a loophole. Large text is defined as roughly 18pt, or 14pt bold — 24px and 18.66px at the usual 96 dpi — and its thresholds are lower because thick strokes carry more edge information to the eye. The four numbers worth memorising are 4.5:1 and 3:1 for AA, and 7:1 and 4.5:1 for AAA, in that order for body and large text. Non-text interface parts — icons, borders, focus rings — sit at 3:1." },
          { note: "Nothing about this is a browser feature. It is arithmetic over the two colours you chose, which is why it can be checked in a tab on a static file and why the answer does not depend on the operating system's colour settings, a night-light filter or the display's brightness." }
        ]
      },
      {
        h2: "Why alpha breaks the number",
        blocks: [
          { p: "A colour with an alpha channel is not a colour; it is a recipe for modifying whatever is behind it. <code>#00000000</code> over white produces white. Over black it produces black. The same value measures 21:1 in one place and 1:1 in the other, and a checker that ignores the alpha and reads the RGB channels will confidently report the first while the page shows the second." },
          { p: "The fix is one extra step: composite before measuring. Each channel of the text colour is blended onto the background colour by its alpha, giving an opaque colour, and that result is blended onto the page colour if the background itself is translucent. Only then does the luminance formula apply. In practice the order matters — a translucent card over a translucent overlay has to be flattened from the bottom up, not top down." },
          { table: {
            head: ["Text colour", "Behind it", "Ratio if alpha is ignored", "Ratio actually shown"],
            rows: [
              ["#00000000 (fully transparent)", "White", "21:1, the ratio of black", "1:1 — nothing is visible"],
              ["#00000080 (black at 50%)", "White", "21:1", "about 4.0:1"],
              ["#FFFFFF80 (white at 50%)", "Black", "21:1", "about 4.0:1"],
              ["#14F195 (opaque)", "White", "its own honest value", "the same value"]
            ]
          } },
          { warn: "Disabled controls are the usual place this hides. A grey button label at 60% opacity over a tinted card is three blends deep, and it often lands near 2:1. That may be an accepted pattern for a disabled state — WCAG exempts inactive components — but it must be a decision, not the result of a checker that read the hex and skipped the alpha." }
        ]
      },
      {
        h2: "Colour on a photograph or a gradient",
        blocks: [
          { p: "A ratio needs a single background colour. Banner text over a photo does not have one, so a single number is either the best case or the worst case and neither is the answer. The honest method is to check the lightest and the darkest part of the image behind the text and take the worse of the two, then fix the design until the worse case passes." },
          { p: "Two fixes work better than picking a better colour. A scrim — a semi-transparent dark layer between the image and the text — turns a photograph into one translucent colour, which can then be checked like any other pair. A solid text plate around the text does the same thing with a harder edge. Both are checkable; a text shadow is not, because a shadow improves perceived legibility without changing any measured colour pair." },
          { fine: "A gradient is the same problem in one dimension. Sample it at both ends, and at the point where the text sits, not at the middle of the element — centered text on a radial gradient is exactly where the lightest value usually is." }
        ]
      },
      {
        h2: "Where a passing ratio is still not enough",
        blocks: [
          { p: "The ratio describes two colours, and text is more than two colours. These are the cases where a page can be formally compliant and still hard to read, and they are worth checking before a complaint arrives." },
          { ul: [
            "<b>Thin weights.</b> The same colour pair at 300 weight has thinner strokes than at 600, and the perceived contrast drops with the stroke width. A pair that just passes at 4.5:1 is not the pair to use for the lightest weight on the page.",
            "<b>Small caps and letter-spacing.</b> Tracking opens gaps inside a word, which reduces the density of the glyph mass a reader's eye integrates.",
            "<b>Focus rings.</b> A ring that passes against the page but not against the button behind it disappears exactly when it matters. Check it against both.",
            "<b>Dark mode.</b> The same palette inverted is a different pair of colours with a different ratio, and the accent that passed on white rarely passes on near-black at the same weight."
          ] },
          { p: "There is also a colour-vision angle the ratio does not cover. Two colours can sit at 6:1 and still be indistinguishable to a reader with deuteranopia, which is why a link colour inside body text should be distinguished by more than hue — an underline, a weight change or a marker. The ratio answers whether the text can be seen, not whether two states can be told apart." }
        ]
      },
      {
        h2: "Picking a palette that stays checkable",
        blocks: [
          { p: "The practical reason teams fail this check is not one bad colour, it is a palette built by eye and tested at the end. The eleven-step scale the colour page generates — 50 through 950, the brand colour at 500 — makes the testing cheap, because the light background and the dark text already come from the same scale and their ratio is predictable." },
          { ul: [
            "500 is the brand colour; 50 to 200 are the tinted surfaces; 700 to 950 are the text and border values.",
            "Put body text at 900 or 950 on a 50 surface, not 500 on 50. The accent is for large text and non-text parts.",
            "Check the pair, not the swatch: the same 500 reads differently on 50 than on 900.",
            "Keep the HEX value as the source of truth. HSL is for choosing a shade by eye, and a round-tripped HSL value can land one step away from where it started."
          ] },
          { p: "That last point saves a real argument. HSL is easier for a person to adjust — keep the hue, lower the lightness — which is exactly why a designer will hand back a value that has been through HSL and come back slightly different. Storing the HEX and using HSL for choosing keeps the measured number and the designed colour the same thing." }
        ]
      }
    ],
    howto: {
      name: "How to check contrast when a colour is translucent",
      description: "Flatten the alpha onto what sits behind it, then measure the resulting pair at both text sizes, and check the design cases the ratio cannot see.",
      totalTime: "PT5M",
      steps: [
        { name: "Write both colours down as they are computed", text: "The text colour including its alpha, and the colour actually behind it — not the page colour if a card sits in between." },
        { name: "Flatten from the bottom up", text: "Blend the background onto the page, then blend the text onto that result. A translucent pair read top down gives a different, usually kinder, number." },
        { name: "Measure the flattened pair", text: "Linearize each channel, apply the 0.2126, 0.7152 and 0.0722 weights, and divide the brighter luminance plus 0.05 by the darker plus 0.05." },
        { name: "Compare at both sizes", text: "4.5:1 for body text and 3:1 for large text at AA; 7:1 and 4.5:1 at AAA. The same number appears twice in the verdict for a reason." },
        { name: "Check the cases a number cannot see", text: "Thin weights, text over a photograph or gradient, focus rings against their own background, and the dark-mode version of the same pair." },
        { name: "Take the palette, not just the pair", text: "Store the value as HEX, use the eleven-step scale for surfaces and text, and re-check the pairs you actually ship rather than the one you tested." }
      ]
    },
    toolsHead: "Measure the pair, then build the scale",
    toolsIntro: "Four pages that turn one colour into the three notations, a verdict and a palette you can test.",
    tools: [
      ["Color converter and contrast checker", "HEX, RGB and HSL both ways with alpha, and a WCAG AA/AAA verdict on the real text pair, flattened before it is measured.", "/dev/color-converter.html"],
      ["WCAG contrast checker", "The same thresholds stated as a single pass-or-fail page, useful when the question is only whether the pair passes.", "/alternatives/wcag-contrast-checker.html"],
      ["Colour shades generator", "An eleven-step tint and shade scale from one brand colour, which is what makes the surfaces testable in the first place.", "/alternatives/color-shades-generator.html"],
      ["HEX, RGB and HSL converter", "The conversion on its own, when a value has to move between a design file and a stylesheet.", "/alternatives/color-converter-online.html"]
    ],
    faq: [
      ["Why does my transparent text colour pass the contrast check but look invisible?", "Because the checker measured the RGB channels and skipped the alpha. A colour at zero alpha has whatever RGB the hex says, and the formula happily reports 21:1 for black on white while the reader sees nothing at all. The measurement has to be taken on the composited colour: blend the text colour onto the background by its alpha, blend the background onto the page if it is translucent too, and measure the two opaque results."],
      ["What ratio do I need for normal body text?", "4.5:1 for WCAG AA and 7:1 for AAA. Large text — around 24px regular, or 18.66px bold and above — needs 3:1 at AA and 4.5:1 at AAA, and non-text parts such as icons and focus rings need 3:1 at both levels. The size rule is not an exemption for small text on a large screen: it is about stroke thickness, so a thin font at a large size should still be judged closer to the body-text threshold."],
      ["Is 21:1 the maximum, and what is 1:1?", "21:1 is black against white, the widest pair the formula can produce. 1:1 is a colour against itself, or anything that ends up compositing to the same colour — which is what a fully transparent layer measures once the alpha is taken into account. A ratio never falls below 1 because luminance is never negative, so a result of 0.8 in a tool means the tool is measuring something other than a contrast ratio."],
      ["Does passing WCAG mean the text is readable?", "It means the two colours have enough luminance difference at that size. Readability also depends on weight, letter-spacing, the background behind the text — a photograph, a gradient, a busy pattern — and on whether two states can be told apart by a reader with colour-vision deficiency. Use the ratio as the floor, not the finish, and check the lightest and darkest part of an image background separately and take the worse result."]
    ],
    seeAlso: ["preview-a-readme-before-you-publish-it", "compress-a-photo-without-losing-its-context", "review-a-diff-before-you-commit"]
  },
];

module.exports = { GUIDES8: GUIDES8 };
