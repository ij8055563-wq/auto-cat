/* =====================================================================
   /alternatives/ — pages 11 to 15 (SQL, UUID, Markdown, word count, CSV).

   Same shape as tools/alternatives-pages.data.js and .batch2/.batch3.
   Opened 2026-12-12. Every competitor number below is a vendor's own
   published free-tier figure or a named third-party measurement, read on
   12 December 2026 and named in the page's sources block:

     · dpriver.com's own privacy page — “you send your SQL script to our
       server … We never store your SQL queries on our server”
     · sqlformat.org — in-browser Pyodide, API at 500 requests/hour/IP,
       IP logged, errors to Sentry
     · uuidgenerator.net — a value per page load from their host, and a
       GET API under /api/version4 and /api/version7
     · uuidtools.com — up to 1,000 per request, generated from the
       operating system's CSPRNG on the server, API 60 requests/minute/IP
     · dillinger.io — free, no signup, Monaco editor, drafts in browser
       storage, works offline after load
     · hackmd.io/pricing — Free: 3 teammates, 1 MB per image, 400 API
       calls a month, the recent 10 versions, PDF export on Prime
     · wordcounter.net — free with no paid tier, pasted text stays in the
       browser, a PDF/DOC/DOCX/ODT upload is parsed on their side,
       signed-in texts are transferred to their servers
     · charactercountonline.com — no maximum length, paste-first
     · tableconvert.com — client-side, 10 MB file cap on the free converter
     · convertcsv.com — client-side, RFC 4180, JSONLines and nested output,
       CLI/desktop/API for the sizes a browser cannot hold
   ===================================================================== */
"use strict";

const FOURTH = [
  /* ------------------------------------------------------------------ */
  {
    slug: "sql-formatter-online",
    key: "Instant SQL Formatter & SQLFormat.org",
    title: "SQL Formatter Online Without Sending Your Schema to a Server",
    desc: "Format or minify a query in your tab with strings, quoted names and comments carried through untouched, and see where Instant SQL Formatter and SQLFormat.org process the SQL you paste.",
    keywords: "sql formatter online, format sql without uploading, sql beautifier, instant sql formatter alternative, sqlformat alternative, sql formatter no sign up, minify sql online, sql formatter offline",
    eyebrow: "Alternatives · SQL",
    h1: "A query names your tables. Format it where it already is.",
    lede: "A formatted query is not neutral text: it names real tables, real columns and the conditions your business runs on. Instant SQL Formatter (dpriver.com) states plainly in its privacy policy that when you tidy SQL there, you send the script to their server — it is not stored, but it is received. SQLFormat.org moved the other way and now formats in the browser with a Python runtime compiled to WebAssembly, at the cost of a first load that downloads that runtime. AutoCat's SQL formatter is one static page: clauses and subqueries get their own lines, strings and quoted identifiers are carried through character for character, and it also goes the other way and minifies.",
    badges: ["Strings never rewritten", "No runtime download", "Works offline"],
    verdictHead: "Two incumbents, two compromises: one receives your query, the other makes you wait for a Python runtime. This page adds a third that does neither.",
    verdict: [
      "<b>Instant SQL Formatter</b> is the most capable free formatter of the three: 30+ dialects, stored procedures, a dataflow diagram of every query, and output as coloured HTML for a wiki. Its own policy says the free web version receives the SQL and does not store it — a promise you have to take on trust, and the desktop build is the answer for anything you would rather not send.",
      "<b>SQLFormat.org</b> formats locally now, which is the right direction, and its privacy policy matches that. What it costs is a first visit that fetches Pyodide and sqlparse before the first query formats, plus a Python module under the hood whose job is indentation, not dialect awareness.",
      "<b>AutoCat</b> is a small static page with a string-aware tokeniser: a literal containing the word SELECT is left alone, a comment stays a comment, and Format and Minify are the same parser run two ways. There is no first-load download and no request after the page loads."
    ],
    cols: ["Instant SQL Formatter (free)", "SQLFormat.org (free)", "AutoCat SQL formatter"],
    rows: [
      ["Where the SQL is processed", "Their server", "Your tab — Pyodide + sqlparse", "Your tab — one static file"],
      ["Sends your query anywhere", "Yes — the web version", "No, by its own policy", "No"],
      ["What the vendor says about storage", "“We never store your SQL queries”", "Not sent, not logged; IP logged", "Nothing to store"],
      ["Dialects named", "30+ (Oracle, DB2, Snowflake, BigQuery…)", "Dialect-agnostic, non-validating", "Dialect-agnostic, string-aware"],
      ["First load before it formats", "Instant", "A Python runtime is fetched first", "Instant"],
      ["Format: one clause per line", "Yes", "Yes", "Yes"],
      ["Indent width", "2, 3, 4 spaces or a tab", "2 or 4 spaces", "2 or 4 spaces, default 2"],
      ["Minify to one line", "Not the free web formatter", "Compact mode", "Yes — same parser"],
      ["Subqueries and CASE indented", "Yes", "Yes", "Yes"],
      ["Keyword case upper / lower / as typed", "Yes", "Yes", "Yes"],
      ["Strings and quoted names preserved", "Yes", "Yes", "Yes — never rewritten"],
      ["Stored procedures", "Yes", "Partial", "No — statements only"],
      ["Dataflow diagram / parse tree", "Yes", "No", "No"],
      ["Split a script into statements", "No", "Yes — /split and the API", "No"],
      ["API or CLI", "Desktop and parser SDK are paid", "API 500 req/hour/IP; pip module", "None — a page"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "After the runtime has loaded", "Yes, once loaded"]
    ],
    strengthHead: "Where Instant SQL Formatter and SQLFormat.org are still the better tool",
    strength: [
      "When the query is a 400-line stored procedure with PL/SQL blocks or a T-SQL cursor, use the tool built on a real parser. Instant SQL Formatter sits on General SQL Parser and names 30+ dialects including Oracle, DB2, Teradata and Snowflake; it can also print the parse tree and draw a dataflow diagram, which is a review aid neither of the other two has. That is a different job from tidying a SELECT, and it is worth the upload for SQL that has nothing private in it.",
      "SQLFormat.org has the better automation story: the same formatter as a pip module and an HTTP API (500 requests an hour per IP), so a CI script or an editor plugin can format a query without a browser at all. If the need is to format on every commit rather than once by hand, that is the right tool, and its Python module is open source under a BSD licence."
    ],
    limitsHead: "What a formatter cannot see, and what it is asked to carry",
    limits: [
      "Formatting is the one job in this cluster where the incumbents are mostly local already, so the honest comparison is not privacy alone. SQLFormat.org chose a Python runtime to keep the parser faithful; that runtime is several megabytes fetched before the first line of SQL formats, which is the price of doing it locally without writing a parser in JavaScript. It is a fair trade — just not a free one on a phone on mobile data.",
      "Instant SQL Formatter's free web version is server-side, and its policy is unusually clear about it: the script is sent, not stored. That is a reasonable promise from a company that sells the desktop edition. The distinction this page keeps making is that “received and deleted” and “never sent” are different categories, and a query naming an internal table is exactly the text where the difference is worth a click.",
      "A formatter is not a linter. None of these three tells you the query is valid, and the two that parse generically will happily lay out SQL your database would reject. The output is easier to read, not more correct."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The formatter, plus the neighbours that make sense of the same query.",
    tools: [
      ["SQL Formatter", "One clause per line, subqueries and CASE indented, strings and comments carried through, and a minify button that runs the same parser backwards.", "Open /dev/sql-formatter.html"],
      ["CSV ⇄ JSON converter", "Turn the result set a query returns into rows a spreadsheet or an API can read, in the tab.", "Open /dev/csv-json-converter.html"],
      ["JSON Formatter & Validator", "Format the JSON an API returned beside the query that asked for it, with line and column on any error.", "Open /dev/json-formatter.html"],
      ["Word counter", "For the migration note or the ticket that goes with the change — count it without pasting it into a server.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the query", "The box takes any dialect. Nothing is sent: the page has no endpoint to send it to, which is checkable in the network tab."],
      ["Choose Format or Minify", "Format gives one clause per line with subqueries indented; Minify collapses the statement to a single line and drops the comments. Keyword case is a separate control, so the shape and the case can be decided independently."],
      ["Copy the result", "Strings, quoted identifiers and comments come back exactly as they went in — a literal that contains the word SELECT is not a keyword to the formatter. Check one literal with an apostrophe in it before pasting into a migration."]
    ],
    stripTitle: "autocat · sql formatter · what leaves the tab",
    strip: [
      ["Queries sent to a server", "0", "ok"],
      ["Runtime fetched before first format", "none", "ok"],
      ["Strings and comments rewritten", "no", "ok"],
      ["Minify", "same parser, one line", "ok"],
      ["Stored procedures", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Formatting SQL privately: questions",
    faq: [
      ["Is it safe to paste a production query into an online SQL formatter?", "Only if the page formats it locally. Most free formatters — Instant SQL Formatter, CodeBeautify, EverSQL — receive the SQL on their server; dpriver's own policy says it does not store what it receives, which is a promise rather than a fact you can verify. A query with internal table names, column names and a WHERE clause carrying customer IDs is the case where reading the network tab first is worth thirty seconds."],
      ["Does SQLFormat.org send my query anywhere?", "No, by its own privacy policy: the browser formatter runs Pyodide and sqlparse in the page and the SQL is not sent to the server or to third parties. The same policy says IP addresses are logged for security and performance, and errors go to Sentry, so the page around the formatter still talks to its own hosts."],
      ["Why is SQLFormat.org slow the first time?", "Because it loads a Python runtime into the page before it can format anything. The maker's own release note mentions a slight delay on first load while Pyodide and sqlparse are fetched. After that the tab formats instantly and works offline; the cost is paid once per session."],
      ["Will this formatter break my query?", "It does not rewrite what it is not asked to rewrite: string literals, quoted identifiers and comments are carried through as text, and only whitespace, keyword case and comment removal change. The one thing it cannot do is understand a stored procedure body; format statements, not procedure definitions."],
      ["Which dialect does it support?", "All of them and none: the tokeniser is dialect-agnostic, the way SQLFormat's and Instant SQL Formatter's generic modes are. That means it lays out MySQL, PostgreSQL, T-SQL and Oracle queries with the same rules and will also lay out SQL your database would reject. For dialect-specific validation, a real parser — or the database itself — is the tool."],
      ["Can I format a whole .sql file?", "Paste it. There is no file upload, so a large dump has to be opened in a text editor and pasted in, or split into statements. That is a real limit: a 5 MB schema dump belongs in a CLI like sqlparse or sqlfluff, not in a browser box."]
    ],
    sources: [
      ["dpriver.com — Instant SQL Formatter privacy: the SQL is sent to the server, not stored", "https://www.dpriver.com/privacy_isf.php"],
      ["dpriver.com — Instant SQL Formatter: 30+ dialects, dataflow diagram, no signup", "https://www.dpriver.com/pp/sqlformat.htm"],
      ["sqlformat.org — in-browser formatting with Pyodide, IP logging, errors to Sentry", "https://sqlformat.org/"],
      ["sqlformat.org — API, 500 requests per hour per IP", "https://sqlformat.org/api/"],
      ["AutoCat — SQL Formatter", "https://autocatsol.com/dev/sql-formatter.html"]
    ],
    finePrint: "Free-tier features and privacy statements were read on 12 December 2026. The formatter on this site is a tokeniser, not a SQL parser: it preserves what it does not understand and cannot validate a statement against a dialect."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "uuid-generator-online",
    key: "uuidgenerator.net & UUIDTools.com",
    title: "UUID Generator Online — v4 and v7, Drawn in Your Tab",
    desc: "Generate up to 100 UUID v4 or time-sortable v7 values with the browser's own CSPRNG, read a UUID you were handed, and take a SHA digest — no server call, no API key, no signup.",
    keywords: "uuid generator online, uuid v4 generator, uuid v7 generator, bulk uuid generator, uuidgenerator alternative, uuidtools alternative, guid generator, uuid generator no signup",
    eyebrow: "Alternatives · UUID",
    h1: "An identifier you cannot guess is only as good as where it was made",
    lede: "Every UUID page is free and almost all of them work, so the interesting question is where the 122 random bits came from. uuidgenerator.net hands you a value on page load and its API is a URL on its own host, which means the value is drawn on their server. UUIDTools.com is explicit about the same design: up to 1,000 per request, generated from the operating system's CSPRNG — on the server. AutoCat's tool draws v4 and v7 in the tab from crypto.getRandomValues, up to 100 at a time, and also reads a UUID you were handed and takes SHA digests of text or a file.",
    badges: ["v4 and v7", "Up to 100 at once", "Drawn in the tab"],
    verdictHead: "For fixtures, any of the three is fine. For a session token, an invite code or a file name that must not be guessed, the answer changes.",
    verdict: [
      "<b>uuidgenerator.net</b> is the page most people have bookmarked: a fresh v4 on load, v1 and v7 on their own tabs, a bulk mode, and an API under /api/version4 so a script can curl a value. Every one of those values is produced on their host, which is exactly what the API proves.",
      "<b>UUIDTools.com</b> goes furthest on volume and formatting — 1,000 per request, urn:uuid:, braces, quotes, separators — and states where the randomness comes from: the operating system's cryptographically secure generator, on the server. Its API allows 60 requests a minute per IP.",
      "<b>AutoCat</b> draws v4 with crypto.getRandomValues and v7 with a millisecond timestamp plus random bits, so the values are time-sortable and never leave the tab; it also decodes a UUID (version, variant, v7 timestamp) and hashes text or a file with SHA-1/256/512."
    ],
    cols: ["uuidgenerator.net (free)", "UUIDTools.com (free)", "AutoCat UUID tool"],
    rows: [
      ["Cost", "Free", "Free", "Free"],
      ["Account needed", "No", "No", "No"],
      ["Where the value is generated", "Their server", "Their server (OS CSPRNG)", "Your tab (crypto.getRandomValues)"],
      ["Versions offered", "v1, v4, v7, nil, GUID", "v1, v3, v4, v5, v6, v7, v8, nil, max", "v4 and v7"],
      ["Bulk limit per request", "A batch from the same page", "1,000", "100"],
      ["API", "GET /api/version4, /api/version7", "GET — 60 requests/minute/IP", "None — a page"],
      ["Uppercase, braces, urn:uuid:, quotes", "Uppercase and braces", "All four, plus separators", "Uppercase, hyphens, braces"],
      ["Download the batch as a file", "Yes", "Yes (.txt)", "Yes (.txt)"],
      ["Read a UUID you were handed", "No", "Yes — a decode endpoint", "Yes — version, variant, v7 time"],
      ["Time-sortable v7", "Yes", "Yes", "Yes"],
      ["Hashing in the same tool", "No", "No", "SHA-1, SHA-256, SHA-512 of text or a file"],
      ["Request after the page loads", "Yes — the value itself", "Yes — the value itself", "None"]
    ],
    strengthHead: "Where uuidgenerator.net and UUIDTools.com are still the better tool",
    strength: [
      "UUIDTools.com covers every version in the standard and every formatting convention around it: v3 and v5 name-based UUIDs from a namespace, v6 and v8, the nil and max values, and output as one per line, comma-separated, quoted, braced, or prefixed with urn:uuid:. If the task is to produce a fixture file that matches a Microsoft registry or a Java import, it is one page and one click, and 1,000 at a time beats our 100.",
      "uuidgenerator.net has the smaller, faster surface for the common case — open the page, copy the v4 — and its API is the simplest way to get a UUID into a shell script without a library. It also does GUID with braces, which is what a .NET or Windows installer template tends to want."
    ],
    limitsHead: "Where the randomness comes from, and why it matters",
    limits: [
      "A UUID has no secret inside it, so a value made on a server is not automatically wrong — it is wrong for the cases where the identifier becomes a capability. A password-reset token, an upload path someone should not be able to guess, an invite code: for those, the value has to come from a generator whose output nobody else saw, and a page that draws it on a host you do not control is a trust decision, not a technical one.",
      "The second difference is the clock. A v4 UUID is random and cannot be sorted; a v7 UUID starts with a 48-bit millisecond timestamp, so rows created later sort later in a database index, which is why Postgres, MySQL and most new schemas have moved to it. Both sites offer v7, and so does this page — but a v1 UUID, which uuidgenerator.net also offers, encodes the machine's MAC address in some implementations, and that is a fact worth knowing before it appears in a public URL.",
      "Bulk size is the honest limit here: 100 per press in the tab, against 1,000 per request from UUIDTools.com. Pressing Generate five times gives 500 values with no server involved; a fixture of 50,000 belongs in a script with a UUID library."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The generator, the reader, and the hash tool that usually follows it.",
    tools: [
      ["UUID & Hash Tool", "v4 or v7, up to 100 at a time, uppercase and braces, copy-all or a .txt download — plus a reader that names a UUID's version, variant and v7 timestamp.", "Open /dev/uuid-hash.html"],
      ["Random password generator", "The other identifier people paste into a page: a random password or a memorable passphrase, made in the tab.", "Open /dev/password-generator.html"],
      ["Base58 ⇄ Hex ⇄ Bytes", "When the identifier has to become a Solana address or a byte array, convert it without a wallet.", "Open /dev/base58.html"],
      ["JSON Formatter & Validator", "Check the JSON that carries the new id before it goes into a request body.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Pick the version", "v4 when the value only has to be unique and unguessable; v7 when rows will be inserted in order and the index should not fragment."],
      ["Set the batch", "Up to 100 per press. Uppercase, no hyphens, or braces for a Windows-style GUID — the format is applied after the value is drawn, so nothing about it changes the randomness."],
      ["Copy or download", "Copy all, or take a .txt. For a fixture of thousands, call a UUID library in a script instead; this tool is for the ids a person needs in front of them."]
    ],
    stripTitle: "autocat · uuid · what leaves the tab",
    strip: [
      ["UUIDs sent to a server", "0", "ok"],
      ["Source of randomness", "crypto.getRandomValues", "ok"],
      ["Bulk per press", "100", ""],
      ["v7 time-sortable", "yes", "ok"],
      ["Read a UUID", "version, variant, time", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "UUIDs: questions people actually ask",
    faq: [
      ["Is a UUID generated in a browser as random as one from a server?", "Yes, if it comes from the platform's CSPRNG. crypto.getRandomValues is the same class of source a server's /dev/urandom or BCryptGenRandom is, and 122 bits of it is what a v4 UUID is. The difference is not randomness but custody: a value drawn on someone else's server was visible to that server before you saw it."],
      ["What is the difference between v4 and v7?", "A v4 UUID is 122 random bits and cannot be ordered. A v7 UUID starts with a 48-bit Unix millisecond timestamp followed by random bits, so values sort by creation time and insert into a B-tree index in order instead of scattering across it. Use v7 for rows, v4 for anything whose timestamp should not be readable."],
      ["Should I use a UUID as a database primary key?", "It is a reasonable default when ids are exposed in URLs or merged across systems. The cost is 16 bytes and, for v4, random insert order; v7 removes the second problem. A 64-bit integer is still smaller and faster if the ids never leave your own system."],
      ["Does a v1 UUID leak my MAC address?", "It can. Version 1 encodes a 48-bit node value that was historically the machine's MAC address; modern implementations often randomise it instead, but the field is there. If a v1 id is going into a public URL, prefer v4 or v7."],
      ["Can I get more than 100 at once?", "Not from this tool in one press — the values are drawn one at a time in your tab. Press Generate again for the next 100, or use a UUID library in a script for thousands. UUIDTools.com will return 1,000 in one request, from its server."],
      ["Can a UUID collide?", "Practically, no: a v4 UUID has 122 random bits, so you would need to generate about 2.7 × 10^18 values before a collision became likely. The realistic failure is not collision but truncation — a column defined as varchar(32) that drops the hyphens, or a UI that shortens the id to eight characters."]
    ],
    sources: [
      ["uuidgenerator.net — a value per page load; GET /api/version4 and /api/version7", "https://www.uuidgenerator.net/api-info"],
      ["UUIDTools.com — up to 1,000 per request, generated from the OS CSPRNG on the server", "https://uuidtools.com/"],
      ["UUIDTools.com — API: 60 requests per minute per IP", "https://uuidtools.com/docs"],
      ["AutoCat — UUID & Hash Tool", "https://autocatsol.com/dev/uuid-hash.html"]
    ],
    finePrint: "Competitor features were read on 12 December 2026. UUID layout follows RFC 9562; the generator on this site uses the browser's crypto.getRandomValues, and its quality is the quality of that browser's implementation."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "markdown-preview-online",
    key: "Dillinger & HackMD",
    title: "Markdown Preview Online — Live, Local, and Safe to Export",
    desc: "Write Markdown and read it rendered beside you, then export HTML with scripts, styles and event handlers escaped — no account, no cloud draft, and nothing uploaded to a server.",
    keywords: "markdown preview online, markdown editor live preview, dillinger alternative, hackmd alternative, markdown to html no signup, markdown preview offline, safe markdown html export",
    eyebrow: "Alternatives · Markdown",
    h1: "Previewing a draft is not publishing it — keep the two apart",
    lede: "Dillinger and HackMD are the two names in this job, and they are good at what they are: Dillinger is a free Monaco editor with drafts in local storage and cloud sync to GitHub, Dropbox, Drive, OneDrive and Bitbucket; HackMD is a collaborative workspace whose free plan holds unlimited notes for up to three teammates, with images capped at 1 MB and 400 API calls a month. AutoCat's Markdown Preview is the narrow version: source on the left, rendered document on the right, and an HTML tab that shows exactly what will be copied — escaped markup with no script, no style and no event handler.",
    badges: ["Live preview", "Scripts escaped on export", "No account"],
    verdictHead: "Choose the editor for the workspace. Choose this when the thing you are about to paste somewhere else has to be safe.",
    verdict: [
      "<b>Dillinger</b> is the best free Markdown editor of the three for writing: Monaco with Vim and Emacs keys, side-by-side preview with synchronised scrolling, drafts in browser storage, and export to Markdown, styled HTML or PDF. It does not need an account until you connect a cloud provider.",
      "<b>HackMD</b> is a workspace: real-time collaboration, comments, version history, slides and bookmarks, on a free plan that allows unlimited notes and three teammates. Notes live on their servers, which is the point of a collaborative workspace.",
      "<b>AutoCat</b> renders in the tab and, at export, escapes raw HTML instead of trusting it — a README copied from a stranger, or one you are about to paste into a CMS that accepts HTML, cannot carry a script through this tool."
    ],
    cols: ["Dillinger (free)", "HackMD (free)", "AutoCat Markdown Preview"],
    rows: [
      ["Cost", "Free, open source", "Free plan", "Free"],
      ["Account needed to write", "No", "Yes — a workspace", "No"],
      ["Editor", "Monaco (VS Code), Vim/Emacs keys", "CodeMirror, split or unified view", "A plain text box"],
      ["Live preview side by side", "Yes, synced scrolling", "Yes", "Yes"],
      ["Where the draft lives", "Browser storage; cloud if connected", "Their servers", "Nowhere — the tab only"],
      ["Drafts survive a closed tab", "Yes", "Yes", "No"],
      ["Raw HTML in the source", "Rendered", "Rendered", "Escaped on export"],
      ["Export HTML", "Styled HTML", "Yes", "Yes — escaped, no script/style/on*"],
      ["Export PDF", "Yes", "Prime plan only", "No — print the HTML"],
      ["Slides from the notes", "No", "Yes", "No"],
      ["Real-time collaboration", "No", "Yes — up to 3 teammates free", "No"],
      ["Cloud sync (GitHub, Drive, Dropbox)", "Yes, OAuth", "GitHub pushes, 20 a month free", "No"],
      ["Images", "Linked or uploaded", "1 MB per image on free", "Linked by URL"],
      ["Works offline after load", "Yes", "No", "Yes"]
    ],
    strengthHead: "Where Dillinger and HackMD are still the better tool",
    strength: [
      "For a document that lives somewhere afterwards, Dillinger does more: it connects to GitHub, Dropbox, Google Drive, OneDrive and Bitbucket over OAuth, imports an existing .md, saves changes back to the same repo, and exports PDF. It is also an editor rather than a box — Monaco brings find, multi-cursor, folding and Vim keys, which matters once the document is longer than a screen.",
      "HackMD is the answer when more than one person is writing: real-time cursors, comments, mentions, suggest edit, version history, and a published note with its own permalink. The free plan is not a demo — unlimited notes, three teammates, GitHub push and templates — but it is a workspace, so the note is on their server and PDF export is behind Prime."
    ],
    limitsHead: "What “preview” is asking the page to do with your HTML",
    limits: [
      "Markdown allows raw HTML, and every renderer decides what to do with it. A normal editor passes it through, because that is what Markdown says to do; the page then depends on the browser to sandbox it, and it usually does not. That is fine when the source is yours and the destination is a trusted repo. It is not fine when the source is a vendor's README, an LLM's answer, or a document someone mailed you, and the destination is a CMS that accepts HTML.",
      "So this tool takes the narrow position: the preview renders ordinary Markdown, and the HTML tab gives you escaped markup — block-level tags only, with script, style, iframe and every on* attribute turned into text, and links filtered to safe schemes. What you copy cannot execute, which is why it is the version to paste into a page you do not control. The cost is that an embedded widget or a custom style in the source will not survive.",
      "The other thing a preview page cannot do is keep your draft. There is no storage here — close the tab and it is gone, the same way there is no autosave to a server. For a long piece of writing, Dillinger's local storage is the safer habit; for the last look before pasting, this is the cheaper one."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The preview, and the tools that usually come before and after it.",
    tools: [
      ["Markdown Preview", "Source and rendered document side by side, an HTML tab with escaped output, copy or download the page.", "Open /dev/markdown-preview.html"],
      ["Word counter", "Words, characters, sentences, reading and speaking time for the draft, counted in the tab.", "Open /dev/word-counter.html"],
      ["Diff checker", "Compare the new draft against the one already published, line by line.", "Open /dev/diff-checker.html"],
      ["JSON Formatter & Validator", "When the Markdown is a prompt or a payload, check the JSON around it first.", "Open /dev/json-formatter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste or write the Markdown", "Headings, lists, tables, quotes, code fences and links render as you type. Nothing is sent; there is no account and no draft to save."],
      ["Read the preview, then the HTML tab", "The HTML tab is not a second rendering — it is the string the page will copy, with raw HTML escaped and links filtered."],
      ["Copy the HTML or download a page", "Use the copy button for a CMS field, or download a complete .html file you can open locally. Print to PDF from there if a PDF is what was asked for."]
    ],
    stripTitle: "autocat · markdown preview · what leaves the tab",
    strip: [
      ["Drafts saved anywhere", "0", "ok"],
      ["Requests after load", "none", "ok"],
      ["Raw HTML in export", "escaped", "ok"],
      ["Script / style / on* kept", "stripped", "ok"],
      ["PDF export", "not offered", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Markdown preview: questions",
    faq: [
      ["Is it safe to paste a Markdown file someone sent me into a preview?", "Only if the preview escapes HTML on the way out. Markdown permits raw HTML, so a renderer that passes it through will execute a script tag in a file that looks like a README. This page renders the text and escapes HTML in the version you copy, which is why it is the one to use for a document you did not write."],
      ["Why does my embedded HTML not work here?", "Because the export is escaped on purpose. Block tags are kept as text so the output is readable, but script, style, iframe and event handlers are neutralised, and links outside http, https, mailto and a few safe schemes are dropped. If you need the widget, it has to go in by hand on the page that hosts it."],
      ["Does it save my draft?", "No. There is no account and no storage: closing the tab loses the text. That is the design, but it is also the reason not to draft a long document here — Dillinger keeps drafts in local storage and HackMD keeps them on its server, which is what a long draft needs."],
      ["Can I export a PDF?", "Not directly. Download the HTML and print it to PDF, or use Dillinger, which exports PDF itself, or HackMD, where rendered PDF is part of the Prime plan."],
      ["Which Markdown flavour is it?", "CommonMark with the extensions people expect — tables, fenced code, task lists, strikethrough and autolinks. It is not a full GitHub-flavoured renderer with footnotes, front matter or syntax highlighting, and it does not run MathJax."],
      ["Can two people edit the same note?", "No. This is a single page with no server and no account, so collaboration is a different product — HackMD's free plan allows three teammates and real-time cursors, and that is the right tool for it."]
    ],
    sources: [
      ["Dillinger — free, no signup, Monaco editor, local drafts, cloud sync, PDF export", "https://dillinger.io/"],
      ["Dillinger — its own comparison with HackMD: storage in the browser, not a server", "https://dillinger.io/compare/hackmd"],
      ["HackMD — pricing: Free plan, 3 teammates, 1 MB images, 400 API calls a month", "https://hackmd.io/pricing"],
      ["AutoCat — Markdown Preview", "https://autocatsol.com/dev/markdown-preview.html"]
    ],
    finePrint: "Competitor features and plan limits were read on 12 December 2026. Rendering follows CommonMark plus common extensions; the safe-output rule (escape raw HTML, filter link schemes) is this tool's own policy, not part of the Markdown specification."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "word-counter-online",
    key: "WordCounter.net & Character Count Online",
    title: "Word Counter Online — Counts and Reading Time, No Upload",
    desc: "Characters with and without spaces, words, sentences, paragraphs, reading and speaking time and keyword density, counted as you type — and where WordCounter.net sends the text you paste.",
    keywords: "word counter online, character counter with spaces, word count tool no upload, wordcounter alternative, charactercountonline alternative, reading time calculator, essay word count, korean 1000 characters",
    eyebrow: "Alternatives · Word count",
    h1: "A draft under a word limit is not a document to hand to a server",
    lede: "WordCounter.net is the name in this job, and it is a real workspace: live counts, keyword density, reading level, reading and speaking time, grammar suggestions beside the box, and an upload for PDF, TXT, DOC, DOCX and ODT. Its privacy policy is unusually explicit about the parts that travel — a pasted draft stays in the browser, an uploaded document is parsed on their side, and texts a signed-in user saves are transferred to their servers. Character Count Online is the opposite design: one box, no maximum length, counts the instant you paste. AutoCat's counter reads the text in the tab and reports every number at once, including Korean 자기소개서 limits.",
    badges: ["Nothing uploaded", "Reading + speaking time", "한국어 1,000자"],
    verdictHead: "The counts are the easy part. This page is about which of them you can trust to be counted the same way the other side counts.",
    verdict: [
      "<b>WordCounter.net</b> is the fullest free tool: it adds keyword density, a reading-level score, grammar and spelling suggestions, writing goals and an embeddable counter, and a free account keeps multiple versions of a draft. The upload path is the part to notice — a PDF or DOCX is parsed on their server.",
      "<b>Character Count Online</b> is the fastest: paste, read the number, close. No maximum length, no account, no paid tier, and a character-first readout that is what a meta description or a caption actually needs.",
      "<b>AutoCat</b> counts characters with and without spaces, words, sentences, paragraphs, reading and speaking time and the ten words you lean on, and it checks the draft against the real platform limits — 280 for a post, 160 for an SMS, 155 for a meta description — while the text stays in the tab."
    ],
    cols: ["WordCounter.net (free)", "Character Count Online (free)", "AutoCat Word Counter"],
    rows: [
      ["Cost", "Free — no paid tier", "Free", "Free"],
      ["Account", "Not needed for counting", "Not needed", "Never asked"],
      ["Where pasted text is counted", "In the browser", "In the browser", "In the browser"],
      ["Where an uploaded document goes", "Their server (PDF/DOC/DOCX/ODT)", "No upload", "No upload — .txt is read locally"],
      ["Characters with and without spaces", "Yes", "Yes", "Yes"],
      ["Words, sentences, paragraphs", "Yes", "Yes", "Yes"],
      ["Reading time", "Reading and speaking", "No", "Reading and speaking, 200 wpm default"],
      ["Keyword density", "Top words, sidebar", "Options panel", "Top 10, stopwords removed"],
      ["Platform limit check", "No", "By hand", "Post, SMS, meta, title built in"],
      ["Grammar / spelling", "Suggestions, Grammarly link", "No", "No"],
      ["Korean 자기소개서 target", "No", "No", "공백 포함 / 제외 side by side, 1,000자"],
      ["Keeps the draft", "Auto-save; versions with an account", "No", "No"],
      ["Works with the network off", "Partly — the editor does", "No", "Yes, once loaded"]
    ],
    strengthHead: "Where WordCounter.net and Character Count Online are still the better tool",
    strength: [
      "WordCounter.net is a writing aid, not a counter: grammar and spelling suggestions, a readability score, keyword density in a sidebar, writing goals you can embed in a blog, and an auto-save that keeps the draft if the tab closes. If the task is to improve a piece of writing rather than measure it, that is the screen to be on, and no counter on this site replaces it.",
      "Character Count Online wins on speed and on the character-first reading. One box, no setup, no maximum, and the number you need — characters with spaces — is the number it leads with. For fitting a caption, a meta description or an SMS into a hard limit, that is the whole job, done in two seconds."
    ],
    limitsHead: "Where the text goes, and why the counting rule matters more",
    limits: [
      "The privacy detail that decides this page is in WordCounter.net's own policy: a paste stays in browser storage, an uploaded PDF or DOCX is parsed on their servers, and if you sign in, texts you save are transferred to them. None of that is hidden, and the site asks you not to put personal data into the free service. It is still the difference between a draft that exists on one machine and a draft that exists on two.",
      "The counting rule is the quieter problem. Tools disagree about hyphenated words, numbers, emoji, CJK characters and whether a line break counts — so a draft that reads 1,000 characters on one site can read 1,040 on another. Korean applications are the classic case: 공백 포함 and 공백 제외 are different numbers for the same text, and the one that matters is whichever the announcement named. Every counter has to name its rule, and this page names both numbers side by side.",
      "A counter measures, it does not judge. It will not tell you the essay answers the question or that the post is 40 characters too clever. It tells you a number, once, correctly, and gets out of the way."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The counter, plus the tools a finished draft usually needs.",
    tools: [
      ["Word Counter", "Characters with and without spaces, words, sentences, paragraphs, reading and speaking time, keyword density, and the platform limits that actually bite.", "Open /dev/word-counter.html"],
      ["Markdown Preview", "If the post is going out as Markdown, render it before you paste it anywhere.", "Open /dev/markdown-preview.html"],
      ["Diff checker", "Compare the trimmed draft with the previous one, word by word.", "Open /dev/diff-checker.html"],
      ["QR Code Generator", "When the short link in the copy has to become something printable.", "Open /dev/qr-generator.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste the draft", "Paste it into the box or open a .txt file, which is read with the File API in the tab. Nothing is sent and nothing is saved."],
      ["Read both character numbers", "공백 포함 and 공백 제외 sit side by side, with words, sentences, paragraphs and the reading time beside them. If the brief names one of the two, use that one."],
      ["Check the limit", "Pick the platform — post, SMS, meta description, title — and the page shows the remaining characters and how far over the draft is. Then copy and close; the numbers are not stored."]
    ],
    stripTitle: "autocat · word counter · what leaves the tab",
    strip: [
      ["Text sent to a server", "0", "ok"],
      ["Documents parsed remotely", "none", "ok"],
      ["Draft kept after closing", "no", "ok"],
      ["Characters with / without spaces", "both, side by side", "ok"],
      ["Platform limits", "post, SMS, meta, title", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Counting words: questions",
    faq: [
      ["Does this word counter upload my text?", "No. The count is done in the page by JavaScript and there is no endpoint to send anything to — the network tab shows no request carrying the text, and there is no account and no storage. That is worth checking on any counter, because the big ones do accept uploads."],
      ["Why does my word count differ between two counters?", "Because the rules differ. Hyphenated words can count as one or two, numbers and symbols can be included or skipped, CJK text can be counted per character or per word, and some sites count a line break as whitespace rather than a character. Pick the counter whose rule matches the limit you are being held to, and check the same draft in it before submitting."],
      ["How is 공백 포함 different from 공백 제외?", "공백 포함 counts every character including spaces, tabs and line breaks — that is the number Korean application forms and most platforms mean by “1,000자”. 공백 제외 counts only the non-space characters, which is usually the translation and typesetting figure. The two numbers for the same draft can differ by a hundred characters."],
      ["How is reading time calculated?", "From the word count at a steady pace — the page shows a silent reading estimate and a slower spoken estimate, because a script read aloud runs longer than the same words read silently. Both are estimates; rehearsing the script once is the only way to know the real time."],
      ["Can I count a PDF or a Word file?", "Not the binary file — this page reads .txt locally and counts pasted text. A PDF or DOCX has to be opened in its own app and copied out, or use WordCounter.net, which parses those formats on its server (which is the trade this page is about)."],
      ["Is there a maximum length?", "The practical limit is the tab's memory; several hundred thousand characters count without visible delay. There is no per-paste cap from the tool, and no daily limit, because there is no server to meter."]
    ],
    sources: [
      ["wordcounter.net — privacy: pasted text stays in the browser, uploads and saved texts go to their servers", "https://wordcounter.net/privacy-policy"],
      ["wordcounter.net — free with no paid tier, keyword density, reading and speaking time", "https://wordcounter.net/"],
      ["charactercountonline.com — no maximum word limit, paste-first counting", "https://www.charactercountonline.com/word-counter/"],
      ["AutoCat — Word Counter", "https://autocatsol.com/dev/word-counter.html"]
    ],
    finePrint: "Competitor features and privacy statements were read on 12 December 2026. Counts depend on a rule for hyphens, numbers, emoji and CJK text; this page prints both character totals rather than choosing one for you."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "csv-to-json-online",
    key: "TableConvert & ConvertCSV.com",
    title: "CSV to JSON Online — Rows, Quotes and Where They Go",
    desc: "Convert a CSV export to JSON, or JSON back to CSV, with quoted commas and line breaks parsed properly and a table preview before you copy — no 10 MB rule, no upload, both directions.",
    keywords: "csv to json online, convert csv to json, json to csv converter, tableconvert alternative, convertcsv alternative, csv to json no upload, csv quotes line breaks, csv json converter free",
    eyebrow: "Alternatives · CSV",
    h1: "A CSV export is a customer list. Convert it where it was exported",
    lede: "Both of the tools people land on have moved in the right direction: TableConvert says its conversions run in the browser, and ConvertCSV.com has said the same for years, with RFC 4180 quoting and JSONLines output. What is left to compare is the caps and the shapes — TableConvert's free converter refuses files over 10 MB, ConvertCSV.com is bounded by browser memory, and both are mostly one-way in practice. AutoCat's converter goes both ways in the same box, handles quoted commas and line breaks the way a spreadsheet writes them, and shows the parsed table before you copy a single row.",
    badges: ["Both directions", "Quotes and line breaks", "No 10 MB rule"],
    verdictHead: "The parsing is table stakes. The differences are the file-size rule, the direction, and seeing what was parsed before you export it.",
    verdict: [
      "<b>TableConvert</b> is the friendliest: paste or upload, edit the grid, then export to JSON, Markdown, SQL, YAML, XML or Excel. Its free web converter takes files up to 10 MB, and the page states the conversion happens in your browser.",
      "<b>ConvertCSV.com</b> is the veteran: RFC 4180 quoting, auto-detected separators, JSONLines and nested output, SQL query over CSV, and the widest list of target formats of the three. Client-side too, bounded by what a browser can hold — the practical ceiling sits somewhere around 50–100 MB of input.",
      "<b>AutoCat</b> keeps two directions in one box: CSV to a JSON array with a typed preview, or a JSON array back to CSV with quoting that survives a spreadsheet. No upload, no file-size rule from the tool, and the parse is visible before the copy."
    ],
    cols: ["TableConvert (free)", "ConvertCSV.com (free)", "AutoCat CSV ⇄ JSON"],
    rows: [
      ["Cost", "Free", "Free", "Free"],
      ["Account", "Not needed", "Not needed", "Never asked"],
      ["Processed in the browser", "Yes", "Yes", "Yes"],
      ["Free file-size cap", "10 MB", "No stated cap — browser memory", "No cap from the tool — tab memory"],
      ["CSV → JSON", "Yes", "Yes, with several output shapes", "Yes — array of objects"],
      ["JSON → CSV", "Not the CSV→JSON page", "Yes (JSON to CSV tool)", "Yes — same box, one toggle"],
      ["Quoted commas and line breaks", "Yes", "Yes — RFC 4180", "Yes, and semicolon or tab with it"],
      ["Delimiter auto-detection", "Yes", "Yes", "Yes — comma, semicolon, tab, pipe"],
      ["Delimiters recognised", "Comma, semicolon, tab, pipe", "Auto-detected, several", "4 — comma, semicolon, tab, pipe"],
      ["Table preview before export", "Editable grid", "No — text in, text out", "Yes — read-only preview of the parsed rows"],
      ["JSONLines / nested output", "No", "Yes", "No"],
      ["Other formats on the same page", "Markdown, SQL, YAML, XML, Excel", "XML, SQL, YAML, KML, Markdown, more", "CSV and JSON only"],
      ["Command line or API for big files", "Browser extension, API", "CLI, desktop, ConvertCSV.io API", "None — a page"],
      ["Works offline after load", "Yes", "Yes", "Yes, once loaded"]
    ],
    strengthHead: "Where TableConvert and ConvertCSV.com are still the better tool",
    strength: [
      "TableConvert turns the middle of the job into something you can see: an editable grid where a stray delimiter or an empty row is fixed before export, and thirty-odd output formats — Markdown for a README, SQL inserts for a seed, Excel for the colleague who asked for a spreadsheet. For a one-off cleaning task with a small file, that grid is faster than any script.",
      "ConvertCSV.com is the one to keep for awkward data: RFC 4180 quoting with the option to treat quotes as data, auto-detected separators, JSONLines for a stream, a nested shape for a document store, and a SQL box that can query a CSV and write the result out. It also has the CLI and desktop builds that take the job past what a browser tab can hold, which is the honest answer for a 500 MB export."
    ],
    limitsHead: "What the 10 MB rule actually decides",
    limits: [
      "A 10 MB CSV is roughly 60,000 to 100,000 rows of ordinary customer data, so the cap catches exactly the export that matters: a CRM dump, an orders table, a mailing list. Under it, all three tools do the job. Over it, TableConvert's free converter refuses the file and asks for the extension or the API, and the tab-based tools begin to depend on the device — which is a size rule too, just one nobody wrote down.",
      "The other thing that decides the result is quoting. A CSV cell can contain a comma, a line break, a double quote or a leading zero, and a converter that splits on commas will silently move a column. That is the failure that survives to production: the phone number loses its zero, the address with a comma shifts one column right, and the JSON looks plausible. All three of these tools parse quoting properly; the ones to avoid are the single-line regex converters, and the way to catch any of them is to look at the parsed table before exporting.",
      "Neither direction is reversible without loss. CSV has no types: once a numeric id with a leading zero becomes a number, it cannot be recovered from the file. Convert JSON to CSV and keep the original around — that is the only backup for the leading zeros."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, and the tools that check what came out of it.",
    tools: [
      ["CSV ⇄ JSON converter", "CSV to a JSON array or JSON back to CSV, quoted commas and line breaks parsed, semicolon and tab detected, with a preview of the rows.", "Open /dev/csv-json-converter.html"],
      ["JSON Formatter & Validator", "Validate the JSON that came out, with the exact line and column of a broken document.", "Open /dev/json-formatter.html"],
      ["SQL Formatter", "Turn the same data into INSERT statements, then lay the statement out one clause per line.", "Open /dev/sql-formatter.html"],
      ["Unix Timestamp Converter", "That exported created_at column is probably epoch seconds; read it as a date in the zone you need.", "Open /dev/timestamp-converter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Paste or load the CSV", "Paste the text, drop a file, or pick one — it is read with the File API in the tab. The delimiter is detected; a header row becomes the JSON keys."],
      ["Read the preview", "The parsed table is shown before anything is copied, so a shifted column or a lost leading zero is visible while it is still cheap to fix."],
      ["Copy or download", "Copy the JSON, or download a .json file; switch the toggle and the same box turns JSON into a quoted CSV that opens cleanly in a spreadsheet."]
    ],
    stripTitle: "autocat · csv ⇄ json · what leaves the tab",
    strip: [
      ["Rows sent to a server", "0", "ok"],
      ["File-size cap from the tool", "none", ""],
      ["Quoted commas and line breaks", "parsed", "ok"],
      ["Direction", "both ways", "ok"],
      ["Table preview before export", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "CSV and JSON: questions people actually ask",
    faq: [
      ["Is it safe to paste an exported customer list into an online CSV to JSON converter?", "Only after checking whether the conversion runs in the browser. TableConvert and ConvertCSV.com both say it does, and this page does too — the test is the network tab: if no request carries the text, the file stayed on the machine. A converter that posts the file to a server has your customer list, whatever its retention policy says."],
      ["Why did a column shift after converting?", "Almost always quoting. A cell containing a comma, a line break or a double quote has to be wrapped in quotes, and a converter that splits on commas treats the comma inside the cell as a separator. The same thing happens with a delimiter mismatch — a semicolon or tab file read as comma-separated — so check the preview before exporting."],
      ["Why did my phone numbers lose the leading zero?", "Because the value became a number. JSON has integers, CSV does not, and a converter that infers types will turn 01012345678 into a number the moment it is parsed. Keep identifiers as strings in the JSON output, or quote them in the CSV, and keep the original export as the only way back."],
      ["How big a file can this handle?", "Several megabytes convert instantly; tens of megabytes depend on the device, because the whole file is parsed in the tab. There is no 10 MB rule from the tool, but there is also no server to take the overflow — a 500 MB export belongs in a CLI like csvkit, jq or DuckDB."],
      ["Can I convert JSON back to CSV?", "Yes, on the same page: paste an array of objects and choose the other direction. Keys become the header row, and values containing a comma or a quote are wrapped so the result opens correctly in Excel or Sheets."],
      ["Does it handle JSONLines or nested JSON?", "No. It takes an array of flat objects — one row each — and writing back a single-level CSV. JSONLines and nested output are ConvertCSV.com's job, and a document store's nested structure needs a mapping step no key-value converter can guess."]
    ],
    sources: [
      ["tableconvert.com — free CSV to JSON converter, client-side, files up to 10 MB", "https://tableconvert.com/csv-to-json"],
      ["convertcsv.com — client-side conversion, RFC 4180, JSONLines and nested output", "https://www.convertcsv.com/"],
      ["AutoCat — CSV ⇄ JSON Converter", "https://autocatsol.com/dev/csv-json-converter.html"]
    ],
    finePrint: "Competitor features and caps were read on 12 December 2026. CSV has no type system: a value converted once can lose its leading zero or its precision, so keep the original export."
  }
];

module.exports = { FOURTH };
