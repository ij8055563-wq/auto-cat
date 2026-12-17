/* ---------- guides 43 to 44 · the audit batch (2026-12-17) ----------

   Five pages that match, one for one, the five Dev.to articles whose bodies
   describe a measurement rather than a trade: a breadcrumb attribute that
   names the wrong page, a stylesheet whose media queries all point the same
   way, a DOM budget counted in elements, a validator's findings, and a URL
   design with two idioms in one sitemap. Every number below is one this site
   measured on 2026-12-11 and has already published, so the page and the
   article it will be matched to cannot disagree.
   ------------------------------------------------------------------------- */

const GUIDES9 = [
  /* ==================================================================
     43 · aria-current and the breadcrumb state
     ================================================================== */
  {
    slug: "aria-current-and-breadcrumb-state",
    key: "ARIA state",
    date: "2026-12-17",
    published: "17 December 2026",
    checked: "17 December 2026",
    modified: "2026-12-17",
    short: ["Read a wrong aria-current", "Page, step or location — and 701 breadcrumbs that lie"],
    title: "aria-current and the Breadcrumb State That Lies",
    desc: "aria-current is a vocabulary, not a flag: only page means the page you are on. A section chip marked page tells a screen reader the wrong thing on every page.",
    keywords: "aria-current, aria-current page, aria current true, breadcrumb accessibility, screen reader navigation, aria-label audit, accessible current page",
    eyebrow: "Guide 43 · ARIA state",
    h1: "aria-current: page, step or location — and why a breadcrumb lies",
    lede: "A breadcrumb is the cheapest accessibility markup on a page and the easiest to get wrong, because it is one attribute copied by a template. On a 750-page static site I counted 1,252 of them: every one used the same value, and 701 of those announced \"this is the current page\" about a page the reader was not on.",
    badges: ["1,252 aria-current", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Only the last crumb is the page you are on",
      lines: [
        "<b>Only the last crumb is <code>page</code>.</b> It is the one link in the trail that points at the document the reader already has open.",
        "<b>A section chip is <code>true</code>, not <code>page</code>.</b> A link to <code>/guides/</code> from inside a guide is \"you are somewhere in this section\"; <code>location</code> if it points at a place inside the same document.",
        "<b>One <code>page</code> per document, resolving to that document.</b> Two is not a style question: it makes a position marker into noise.",
        "<b>Compare resolved paths, not strings.</b> A relative <code>../guides/</code> and an absolute <code>https://…/guides/</code> are the same target, and a string check fails the correct one.",
      ],
    },
    sections: [
      {
        h2: "What the attribute actually promises",
        blocks: [
          { p: "<code>aria-current</code> is a state attribute whose value is a vocabulary rather than a flag. The values are <code>page</code>, <code>step</code>, <code>location</code>, <code>date</code>, <code>time</code>, <code>true</code> and <code>false</code>, and assistive technology reads them differently." },
          { table: {
            head: ["Value", "What it claims", "NVDA and JAWS announce", "Where it belongs"],
            rows: [
              ["<code>page</code>", "this link is the page being displayed", "\"current page\"", "the last crumb, a page in a paginated list"],
              ["<code>step</code>", "this is the current step of a process", "\"current step\"", "checkout, wizard, multi-page form"],
              ["<code>location</code>", "the current location inside a container", "\"current location\"", "a crumb above the leaf, a point on a map or in a diagram"],
              ["<code>date</code>", "the current day in a set of days", "\"current date\"", "a calendar grid"],
              ["<code>time</code>", "the current hour in a timetable", "\"current time\"", "a schedule"],
              ["<code>true</code>", "this one, of this set", "\"current\"", "a section chip, a filter already applied"],
              ["<code>false</code>", "not current", "nothing", "identical to leaving the attribute off"],
            ],
          } },
          { p: "With no framework involved, the attribute is mostly met twice: once in the stylesheet as <code>[aria-current=\"page\"]</code>, which draws the highlight, and once in the ear of somebody using a screen reader. That is why the mistake below is invisible to the person who made it — the highlight is in the right place, and only the announcement is wrong." },
          { note: "The attribute changes nothing visually on its own. The browser does not style it, does not scroll to it and does not block the link. Every visible consequence comes from CSS you wrote, and every spoken consequence comes from the token you chose." },
        ],
      },
      {
        h2: "Where 1,252 of them came from",
        blocks: [
          { p: "The site is 753 static HTML files, 750 of them in the sitemap, generated by a Python script with no build step. 743 of the 753 files carry at least one <code>aria-current</code>; 509 pages carry exactly two and 234 carry exactly one. Ten pages carry none." },
          { p: "All 1,252 sit on an <code>&lt;a&gt;</code> element, and all 1,252 use the value <code>page</code>. Across the site there is not one use of <code>true</code>, <code>location</code>, <code>step</code>, <code>date</code>, <code>time</code> or <code>false</code>. Hand-written navigation does not end up that uniform: two code paths wrote breadcrumbs, and both hard-coded the same token. The two-per-page pattern is a section chip (\"Guides\", \"Scan\", \"Glossary\") plus the last crumb, and on the pages where both exist, both say <code>page</code>." },
        ],
      },
      {
        h2: "Resolving every href: 551 right, 701 wrong",
        blocks: [
          { p: "Counting is easy once each <code>href</code> is resolved against the page it sits on." },
          { table: {
            head: ["Target of the <code>aria-current=\"page\"</code> link", "Count", "Example"],
            rows: [
              ["The page it sits on", "551", "<code>git-cheat-sheet.html</code> on that cheatsheet"],
              ["The section index above the page", "611", "<code>/cheatsheets/</code> on each of 19 cheatsheets"],
              ["A section index in another language", "90", "<code>/guides/</code> on <code>/de/guides/…</code>"],
              ["<b>Total</b>", "<b>1,252</b>", ""],
            ],
          } },
          { p: "The 611 are the common shape of the error: a page sits inside a section, the chip links to the section index, and the chip claims to be the current page. The biggest groups are <code>/scan/</code> (290), <code>/qa/</code> (101), <code>/errors/</code> (71), <code>/glossary/</code> (61), <code>/compare/</code> (32) and <code>/cheatsheets/</code> (19). Since 509 pages carry a chip <em>and</em> a crumb, most of them announce two \"current page\" links at once, and only one of them is true." },
          { p: "The 90 are worse, because they cross a language boundary: a guide in German carries a \"Guides\" crumb pointing at the English <code>/guides/</code>, so a German reader on <code>/de/guides/…</code> is told, in German, that the English index is the page they are on. The attribute is doing three jobs at once — highlight, position, language — and only the highlight is right." },
        ],
      },
      {
        h2: "What a screen reader does with a wrong one",
        blocks: [
          { p: "Two behaviours matter, and neither is exotic." },
          { p: "<b>Announcement.</b> When focus lands on the section chip, the reader says the link name followed by \"current page\". A reader who has just opened <code>/errors/account-frozen-error.html</code> hears \"Errors, current page, link\" and then \"Account frozen error, current page, link\". One of those navigates to a 71-page index. Screen reader users use that phrase as a position marker, so a duplicate turns a marker into noise." },
          { p: "<b>The link list.</b> NVDA's elements list and VoiceOver's rotor show the state per entry and list both links separately, so filtering by \"links\" gives no way to tell which one leaves the page." },
          { p: "There is a third, quieter effect: the highlight and the announced state come from the same selector, so they are wrong in the same direction. A sighted mouse user sees a chip that behaves correctly. The markup is only wrong for the people who cannot see the highlight." },
        ],
      },
      {
        h2: "Relative and absolute hrefs are the same target",
        blocks: [
          { p: "Inside the 551 correct ones there is a split: 461 write a relative href and 90 write an absolute <code>https://</code> URL. Both resolve to the same document, but two generators disagree about what a breadcrumb link looks like — and a check that compares strings would call 90 correct pages broken while passing the 611 that are wrong." },
          { p: "Resolve first, then compare <code>urlparse(urljoin(page_url, href)).path</code> against <code>urlparse(page_url).path</code>, and put the report on the resolved path. That single choice is the difference between a check people trust and a check people switch off." },
        ],
      },
      {
        h2: "The twenty-line check",
        blocks: [
          { p: "The fix is a template change — the chip becomes <code>aria-current=\"true\"</code>, only the last crumb stays <code>page</code> — but the reason the defect survived a month of audits is that nothing compared the href to the page. So the check comes first." },
          { pre: "from urllib.parse import urljoin, urlparse\n\nfor page, html in pages.items():\n    page_url = BASE + page\n    for href, value in aria_current_links(html):\n        target = urlparse(urljoin(page_url, href)).path\n        if value == \"page\" and target != urlparse(page_url).path:\n            report(page, href, value)   # fail the build" },
          { p: "Two assertions do the work: never more than one <code>aria-current=\"page\"</code> in a document, and it must resolve to the document it is in. Everything else may be <code>true</code>, or nothing at all." },
          { note: "ARIA allows one <code>aria-current</code> per <em>set</em> of related items, so a page with a breadcrumb set and a separate tab set is not automatically wrong. What breaks the document is two <code>page</code> values in sets a reader meets as one navigation, which is exactly what a section chip and a crumb inside the same <code>&lt;nav&gt;</code> produce." },
        ],
      },
      {
        h2: "The rest of the ARIA in the same sweep",
        blocks: [
          { p: "A generator that gets one attribute wrong usually gets more wrong, so the same script counted the rest: 16,259 <code>aria-*</code> attributes in total, of which <code>aria-label</code> 7,212, <code>aria-hidden</code> 6,803, <code>aria-live</code> 458 (every one <code>polite</code>), <code>aria-labelledby</code> 403 and <code>aria-pressed</code> 54. The 599 <code>role=\"status\"</code> elements already imply <code>polite</code>, and 308 of them spell it out anyway. None of that is fatal; all of it is the same habit, and the whole sweep runs in the pass that writes the sitemap." },
        ],
      },
    ],
    howto: {
      name: "How to check a breadcrumb in six steps",
      description: "Count the tokens, resolve every href against its own page, fix the template, listen to one trail with a screen reader and fail the build on two assertions.",
      totalTime: "PT6M",
      steps: [
        { name: "List every aria-current with its element and value", text: "A count per token first: if the only value on the site is page, a template wrote it, and the page count per token tells you which template." },
        { name: "Resolve each href against its page", text: "Relative and absolute alike; compare paths, not strings, because a relative ../guides/ and an absolute https://…/guides/ are the same target." },
        { name: "Keep one page per document, pointing at itself", text: "Everything else becomes true, or location if it points inside the same document. The last crumb is the only page in the trail." },
        { name: "Load one page with a screen reader and listen to the trail", text: "VoiceOver rotor or the NVDA elements list; the duplicate is audible in five seconds because both links announce current page." },
        { name: "Check the highlight against the same selector", text: "The CSS should select [aria-current=\"page\"] for the leaf and [aria-current=\"true\"] for the chip, so the visible state and the spoken one cannot drift apart." },
        { name: "Fail the build on the next deploy", text: "Two assertions, twenty lines, no browser and no network: never more than one page per document, and it must resolve to the document it sits in." },
      ],
    },
    toolsHead: "Read the state, then check the colours around it",
    toolsIntro: "A breadcrumb's wrong token is invisible; the styles that draw the right one are measurable, and so is the diff that fixes it.",
    tools: [
      ["WCAG contrast and alpha", "The state you can see, measured: focus rings, chip text and dark mode on the same page.", "/guides/wcag-contrast-and-alpha-blending"],
      ["WCAG contrast checker", "Pass or fail for the two colours a chip actually uses, with the ratio printed beside the verdict.", "/alternatives/wcag-contrast-checker"],
      ["Colour converter", "The chip's alpha value, composited onto the page before it is judged.", "/dev/color-converter.html"],
      ["Diff checker", "The template change itself, reviewed with whitespace on before it goes to 750 pages.", "/dev/diff-checker.html"],
    ],
    faq: [
      ["Does aria-current=\"page\" change how the link works?", "No. It is a state, not a behaviour: the browser does not disable the link, does not remove it from the tab order and does not style it. Everything a sighted user notices comes from CSS selecting the attribute, and everything a screen reader says comes from the value you chose. A page whose chip is wrong looks perfect and reads wrong, which is why the defect survives design review."],
      ["What is the difference between true and page?", "true means \"this one, of this set\" and is announced as \"current\"; page claims the link is the page currently displayed and is announced as \"current page\". A section index is the first, the leaf of a trail is the second. Using page for both is the one-word bug that produced 611 wrong announcements on a site of this size, and it is a template edit rather than 611 edits."],
      ["Should a breadcrumb link on the current page be a link at all?", "It can be, and keeping it as a link is friendlier than a dead span: the announcement already says the reader is there, and activating it simply reloads the page. Whatever you choose, the attribute goes on one element only, and that element's href must resolve to the document it sits in. A span cannot carry an href, so if you drop the link you also drop the thing the check compares."],
      ["Why not just mark the whole breadcrumb aria-hidden?", "Because a breadcrumb is navigation a screen reader user benefits from most: it is how a page announces where it sits without reading the whole layout. Hiding it removes the trail, and the wrong token only mis-names one link in it. Fix the value, keep the trail, and let the last crumb be the one that says page."],
    ],
    seeAlso: ["media-query-and-dark-mode-audit", "html-validator-findings", "wcag-contrast-and-alpha-blending", "review-a-diff-before-you-commit"],
  },

  /* ==================================================================
     44 · media queries and dark mode
     ================================================================== */
  {
    slug: "media-query-and-dark-mode-audit",
    key: "Responsive CSS",
    date: "2026-12-17",
    published: "17 December 2026",
    checked: "17 December 2026",
    modified: "2026-12-17",
    short: ["Audit media queries", "25 breakpoints, zero prefers-color-scheme"],
    title: "Media Query and Dark Mode Audit: 25 Breakpoints",
    desc: "Count the declarations before resizing anything: 25 breakpoints, all max-width, zero prefers-color-scheme, no pointer query, and 46% of the CSS that cannot match.",
    keywords: "media query audit, prefers-color-scheme, color-scheme dark, prefers-reduced-motion css, pointer coarse hover none, css breakpoints, unused css selectors",
    eyebrow: "Guide 44 · Responsive CSS",
    h1: "Auditing media queries: 25 breakpoints, zero prefers-color-scheme",
    lede: "Responsive rules are the part of a stylesheet nobody re-reads: written once at one in the morning, copied into a template, inherited by every page that links it. On 750 static pages I parsed every @media condition — 508 blocks, inline and shared — and the declarations describe the site's habits more honestly than any screenshot.",
    badges: ["508 @media blocks", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Count declarations, not screenshots",
      lines: [
        "<b>Count declarations, not screenshots.</b> A page with one breakpoint can look fine at 390 pixels; the question is how much thought is in the files.",
        "<b>Every width query pointing the same way is a decision.</b> All 502 are <code>max-width</code>, so desktop is the base layout and mobile is the exception layer.",
        "<b>Zero <code>prefers-color-scheme</code> is legitimate; zero <code>color-scheme</code> is not.</b> The page is dark; the form controls, scrollbars and caret are still the browser's light defaults.",
        "<b>A motion guard belongs in the shared sheet.</b> The page that animates most is the only one that guards carefully, and the 25 pages that animate least have no guard at all.",
      ],
    },
    sections: [
      {
        h2: "Where the media queries actually live",
        blocks: [
          { p: "The site is 750 static HTML files with no Sass, no framework and no build step beyond the script that writes them, so every query is a line somebody typed." },
          { table: {
            head: ["Where", "<code>@media</code> blocks", "Pages that carry them"],
            rows: [
              ["Inline <code>&lt;style&gt;</code> blocks", "488", "46 of 750"],
              ["The 10 shared CSS files", "20", "2,091 link tags"],
              ["<b>Total</b>", "<b>508</b>", "—"],
            ],
          } },
          { p: "704 of the 750 pages declare no media query of their own. They inherit everything from the stylesheet they link, and after following the links a page ends up with a very uneven number of blocks in what it actually loads: 293 pages carry exactly 10, and 123 and 134 carry 14 and 15. The two clusters are the same page type differing by one linked file, and a glossary page ends up inheriting more responsive rules written for other page types than for a glossary." },
          { note: "This is an audit of declarations, not of rendered layout. A single breakpoint is not a defect. The defect is five page families sharing 25 values without a scale to pick from." },
        ],
      },
      {
        h2: "25 breakpoints, all pointing the same way",
        blocks: [
          { p: "Across 502 width-based queries there are exactly 25 distinct values. 560px alone accounts for 201 of them — 40% of the site — and seven of the ten shared files have exactly one query, at that width. The tail is 14 values that appear once, twice or three times each: 1,120, 1,080, 1,040, 1,039, 1,000, 940, 880, 860, 780, 768, 700, 460, 400 and 360." },
          { table: {
            head: ["Breakpoint", "Queries", "Inline", "Shared"],
            rows: [
              ["560px", "201", "185", "16"],
              ["720px", "71", "71", "0"],
              ["900px", "49", "49", "0"],
              ["640px", "41", "40", "1"],
              ["760px", "37", "37", "0"],
              ["620px", "18", "18", "0"],
              ["820px", "17", "16", "1"],
              ["520px", "15", "14", "1"],
              ["420px", "12", "12", "0"],
              ["380px", "10", "10", "0"],
              ["980px", "7", "7", "0"],
            ],
          } },
          { p: "The pair I like least is 1,040 and 1,039, one pixel apart, in the same file: one rule collapses a grid to a single column, and a second rule a pixel away was added later for a different element. Both work. Both exist because there was no scale to choose from." },
          { p: "And every one of the 502 is <code>max-width</code>. There is not a single <code>min-width</code> query on the site, which means every desktop rule is the base and every mobile rule is an override — the direction that makes overrides multiply." },
        ],
      },
      {
        h2: "Dark mode: zero queries, and what that costs",
        blocks: [
          { p: "There is no <code>prefers-color-scheme</code> anywhere in 1.27 MB of CSS. There is also no <code>@supports</code>, no <code>prefers-contrast</code>, no <code>forced-colors</code> and exactly one <code>@media print</code>." },
          { p: "The site is dark by definition, which is a design decision worth keeping. What it costs is narrower than it looks, and two lines fix it:" },
          { ul: [
            "Every <code>&lt;meta name=\"theme-color\"&gt;</code> is <code>#06040F</code> on 749 pages and <code>#05060B</code> on one — so the phone's browser chrome is dark.",
            "No page sets <code>color-scheme</code>, so form inputs, selectors, scrollbars and the text caret still render in light-mode defaults on a near-black page.",
            "A reader whose system is set to light still gets the dark page, which is fine; a reader using Windows high-contrast mode gets the browser's own colours with nothing tuned for them, because there is no <code>forced-colors</code> block to test.",
          ] },
          { warn: "Adding <code>prefers-color-scheme: light</code> support is not the fix for a site that is intentionally dark. <code>color-scheme: dark</code> and one <code>theme-color</code> are. Those tell the browser how to draw its own furniture; a second palette is a design project." },
        ],
      },
      {
        h2: "A palette pasted into 37 pages, and the drift it collected",
        blocks: [
          { p: "The colour tokens are declared 610 times across 47 pages. Fifteen of them are pasted into 36 to 38 pages each with identical values: <code>--bg #06040f</code>, <code>--bg-2 #0b0718</code>, <code>--panel rgba(255,255,255,.035)</code>, <code>--line rgba(153,69,255,.24)</code>, <code>--text #F3F0FF</code>, <code>--muted #A79FC4</code>, <code>--purple #9945FF</code>, <code>--green #14F195</code>, <code>--radius 18px</code>." },
          { p: "With no build step to hoist them, pasting is expected. The drift is the interesting part: one page declares the same palette under a different naming convention — <code>--bg2</code>, <code>--panel2</code>, <code>--line2</code>, <code>--muted2</code> with no hyphen — and slightly different values. It is the embed page, the one designed to live inside somebody else's iframe, and it carries a second version of the theme that nobody will ever compare against the first." },
        ],
      },
      {
        h2: "Motion: the page that animates most guards most carefully",
        blocks: [
          { p: "The site has 15 <code>@keyframes</code> definitions and 20 <code>animation</code> declarations across four pages: the homepage (13 and 16), the embed page, the whitepaper and the PDF merge tool. Transitions are far more common — 123 declarations on 28 pages." },
          { p: "<code>prefers-reduced-motion</code> appears five times, at three levels of thoroughness. The homepage turns off animation, transition and smooth scrolling, and also resets the <code>.reveal</code> elements to visible. The embed page and the whitepaper have a shorter version without the <code>.reveal</code> fallback. <code>/dev/</code> and <code>/dev-tools/</code> only remove a card transform on hover." },
          { p: "So a reader who turns motion off in their operating system gets a still homepage and a still-hopping card grid everywhere else — and the 25 pages that animate least, buttons and cards, have no guard at all. The fix is not five copies of the block; it is one copy in the shared sheet, inherited." },
        ],
      },
      {
        h2: "534 hover rules and no pointer query",
        blocks: [
          { p: "<code>:hover</code> appears 534 times (496 inline, 38 in the shared files) and <code>:focus-visible</code> 416 times, which is a healthy ratio for keyboard users. But there is not one <code>(hover: none)</code> or <code>(pointer: coarse)</code> condition on the site, so every hover state is written for a mouse and applied unchanged on a phone, where it sticks after a tap." },
          { p: "That is a two-line fix and it belongs beside the breakpoints: keep the hover-only affordance inside <code>@media (hover: hover)</code> and give the coarse-pointer case the visible state directly." },
        ],
      },
      {
        h2: "The CSS that arrives and cannot apply",
        blocks: [
          { p: "The ten stylesheets are 61,868 bytes together. Across 750 page loads the pages request 19,536,560 bytes of CSS — 315 times the unique size, because each page links two to five files and ignores most of what comes back." },
          { p: "A 27-page sample across nine page families makes it concrete: their CSS declares 2,916 class selectors and 1,342 of them (46%) match no element on the page. A glossary page pulls in five stylesheets — 39,729 bytes — to style a definition list." },
          { p: "None of this shows in a screenshot. It shows in the network panel, at four files and 40 KB per page for a reader who came for one paragraph." },
        ],
      },
    ],
    howto: {
      name: "How to audit a stylesheet in six steps",
      description: "Collect the pages, parse every condition, grep for the four features you expect and do not find, then measure what arrives against what can match.",
      totalTime: "PT6M",
      steps: [
        { name: "Collect the pages from the sitemap, not from a crawl", text: "750 URLs, one HTTP client, no JavaScript; the HTML is what a reader gets first, and the sitemap is the list the site itself claims." },
        { name: "Extract every inline style block and follow every link rel=stylesheet", text: "Ten files in, the site's whole responsive surface is in memory, and each page's inherited set can be counted separately from its own." },
        { name: "Parse each @media condition and count the breakpoint values", text: "Print a table of value to queries; the concentration at one value is the finding, and 201 of 502 at 560px is the shape to look for." },
        { name: "Grep four things you expect and do not find", text: "prefers-color-scheme, color-scheme, prefers-reduced-motion and (hover:. Each absence is a decision to make explicit, and none of them needs a browser." },
        { name: "Compare selectors to the DOM", text: "Parse each page, collect its classes, subtract the selectors that match nothing; the percentage is the price of per-family stylesheet links." },
        { name: "Write the five changes down with the number each one moves", text: "A shared sheet with two min-width queries, the motion guard hoisted, color-scheme dark, per-family links, keyframes moved out of the page." },
      ],
    },
    toolsHead: "Measure the palette the stylesheet already ships",
    toolsIntro: "Four pages that put a colour, a ratio and the composited result beside each other, so a dark theme is a measurement rather than an opinion.",
    tools: [
      ["WCAG contrast and alpha", "The dark palette's contrast pairs, flattened before they are measured.", "/guides/wcag-contrast-and-alpha-blending"],
      ["Colour converter", "HEX, RGB and HSL with alpha, plus a verdict on the pair.", "/dev/color-converter.html"],
      ["Colour shades generator", "An eleven-step scale from one brand colour, which is what makes surfaces testable.", "/alternatives/color-shades-generator"],
      ["WCAG contrast checker", "Pass or fail for a single pair, when that is the whole question.", "/alternatives/wcag-contrast-checker"],
    ],
    faq: [
      ["Do I need prefers-color-scheme if my site is dark?", "No, and adding a light theme to satisfy a checkbox is worse than not having one. What a dark-only site should declare is color-scheme: dark, so the browser draws form controls, scrollbars and the caret to match, and a single theme-color so the phone's chrome agrees with the page. A second palette is a design project with a contrast budget of its own."],
      ["Is 25 breakpoints bad on its own?", "Not by itself — a breakpoint is just a number, and 25 of them can all be right. The problem is the shape they make: every one is max-width, so the desktop rules are the base and every smaller viewport is an override, which is how you end up with 1,040 and 1,039 in the same file. Two min-width queries at 560 and 900 replace the set and reverse the direction."],
      ["Why does my phone keep a hover state after a tap?", "Because the rule was written without a pointer query. Touch devices match :hover on tap and keep it until something else is tapped, so a card stays lifted and a link stays underlined. Wrapping the hover-only style in @media (hover: hover) and giving (pointer: coarse) the visible state directly is the whole fix, and it costs two lines."],
      ["How much unused CSS is normal?", "On a site that links a shared sheet per page family, some is normal; 46% of the declared class selectors matching nothing on a sample page is the price of five stylesheets for a definition list. The number that pays for the fix is bytes per page load, not the percentage: 40 KB of CSS for one paragraph is worth a per-family link, and 4 KB is not worth the build step."],
    ],
    seeAlso: ["aria-current-and-breadcrumb-state", "dom-depth-and-node-budget", "wcag-contrast-and-alpha-blending", "html-validator-findings"],
  },
];

module.exports = { GUIDES9: GUIDES9 };
