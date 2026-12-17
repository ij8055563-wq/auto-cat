/* ---------- guides 45 to 46 · the audit batch (2026-12-17) ---------- */

const GUIDES9B = [
  /* ==================================================================
     45 · DOM depth and node budget
     ================================================================== */
  {
    slug: "dom-depth-and-node-budget",
    key: "Markup budget",
    date: "2026-12-17",
    published: "17 December 2026",
    checked: "17 December 2026",
    modified: "2026-12-17",
    short: ["Budget the DOM", "625,488 elements, 13 levels, 2,831 empty pairs"],
    title: "DOM Depth and Node Budget: 1,500 Elements, 12 Levels",
    desc: "A node budget of 1,500 and a depth budget of 12, checked from the sitemap: 625,488 elements, 2,831 empty pairs, and zero language classes on 10,925 code elements.",
    keywords: "dom depth, node budget, dom nodes per page, elements per kilobyte, empty elements aria-hidden, table nesting depth, html structure audit",
    eyebrow: "Guide 45 · Markup budget",
    h1: "DOM depth and node budget: what 625,488 elements measure",
    lede: "A page can be twice as heavy and half as expensive. Bytes measure the download; the tree measures what the browser has to do with it afterwards. On 750 generated pages I walked every parsed element — 625,488 of them — and came out with two budgets simple enough to fail a build on.",
    badges: ["625,488 elements", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Budget the tree, not the file",
      lines: [
        "<b>Budget the tree, not the file.</b> No page above 1,500 elements and no element deeper than 12; the site's current maximum is 13, on one page, so this is the status quo rather than an aspiration.",
        "<b>Elements per kilobyte is the number to watch.</b> It separates a page that is long from a page that is expensive: 3.8 per KB on the heaviest page, 30.4 on a 48 KB asset page.",
        "<b>Tables pay for their wrappers.</b> A cell inherits every wrapper around the table, so one decorative div removed moves 12,000 cells up a level at once.",
        "<b>Every empty pair needs <code>aria-hidden=\"true\"</code> or an <code>id</code>.</b> That one rule catches 910 of 2,831 empty elements, and 845 of them are the same three dots.",
      ],
    },
    sections: [
      {
        h2: "What was measured, and how",
        blocks: [
          { ul: [
            "750 URLs from <code>sitemap.xml</code>, fetched anonymously on 2026-12-11; 750 of 750 answered 200.",
            "Each document parsed with libxml2 through lxml, which recovers broken markup roughly the way a browser does.",
            "Depth counted with the <code>html</code> element at level 1.",
            "An <em>empty element</em> is a real open/close pair with no child element and no non-whitespace text. Void elements — <code>meta</code>, <code>link</code>, <code>br</code>, <code>img</code> — are excluded, because being empty is their job.",
          ] },
          { pre: "import lxml.html\n\ndef measure(url):\n    doc = lxml.html.fromstring(fetch(url))\n    els = [e for e in doc.iter() if isinstance(e.tag, str)]\n    depth, stack = {}, [(doc, 1)]\n    while stack:\n        el, d = stack.pop()\n        for child in el:\n            if isinstance(child.tag, str):\n                depth[child] = d + 1\n                stack.append((child, d + 1))\n    empty = [e for e in els if len(e) == 0 and not (e.text and e.text.strip())]\n    return len(els), max(depth.values()), len(empty)" },
          { note: "The numbers below come from the deployed files, not from a template's intentions. That is the point of keeping a site as flat HTML: the audit is a script over the output, and it can be re-run against any other static site by pointing it at another sitemap." },
        ],
      },
      {
        h2: "625,488 elements, median 501 per page",
        blocks: [
          { table: {
            head: ["Measure", "Value"],
            rows: [
              ["Pages measured", "750"],
              ["Elements, total", "625,488"],
              ["Elements per page, mean", "834"],
              ["Elements per page, median", "501"],
              ["Smallest page", "78 (<code>/embed.html</code>)"],
              ["Largest page", "3,918 (<code>/</code>)"],
              ["Text nodes", "365,170"],
              ["Elements per text node", "1.71"],
              ["<code>class</code> attributes", "72,451"],
              ["<code>style</code> attributes", "526"],
              ["<code>id</code> attributes", "3,654"],
            ],
          } },
          { p: "1.71 elements per text node is healthy for a content site: the markup is wrapping text rather than wrapping other wrappers. The distribution is not healthy. The median is 501 and the tenth percentile is 367, but the seventh decile jumps to 1,460 and one page carries 3,918 — and that gap is a page family, not noise." },
        ],
      },
      {
        h2: "Depth: nothing past 13, and 415 pages stop at exactly 10",
        blocks: [
          { table: {
            head: ["Level", "Elements", "Share"],
            rows: [
              ["1", "750", "0.1%"],
              ["2", "1,501", "0.2%"],
              ["3", "30,499", "4.9%"],
              ["4", "3,410", "0.5%"],
              ["5", "16,868", "2.7%"],
              ["6", "65,841", "10.5%"],
              ["7", "149,915", "24.0%"],
              ["8", "141,075", "22.6%"],
              ["9", "208,980", "33.4%"],
              ["10", "5,425", "0.9%"],
              ["11", "1,200", "0.2%"],
              ["12", "19", "0.0%"],
              ["13", "5", "0.0%"],
            ],
          } },
          { p: "Level 9 holds a third of the entire site, and only 6,649 elements (1.06%) sit at level 10 or deeper. The tree is wide and shallow: almost everything lives in flat lists hanging at one depth, and the wrapper stack above them is short." },
          { p: "Per page, the maximum depth is 10 for 415 pages, 9 for 293, 11 for 30 pages, 12 for two and 13 for exactly one — the homepage. Nothing reaches 14. A depth budget of 12 is therefore not a stretch target; it is one page away from being the current state." },
        ],
      },
      {
        h2: "Where the envelope is built",
        blocks: [
          { p: "The average depth per tag shows which elements carry the stack." },
          { table: {
            head: ["Tag", "Elements", "Average depth"],
            rows: [
              ["<code>header</code>, <code>main</code>, <code>footer</code>", "750 / 749 / 749", "2.00"],
              ["<code>nav</code>", "2,202", "4.00"],
              ["<code>section</code>", "5,806", "3.98"],
              ["<code>div</code>", "18,521", "4.95"],
              ["<code>h2</code>", "7,205", "4.96"],
              ["<code>ul</code>", "3,466", "5.00"],
              ["<code>table</code>", "840", "5.03"],
              ["<code>p</code>", "20,814", "5.21"],
              ["<code>li</code>", "106,349", "5.99"],
              ["<code>a</code>", "144,763", "6.51"],
              ["<code>code</code>", "10,925", "6.99"],
              ["<code>tr</code>", "6,025", "7.05"],
              ["<code>span</code>", "114,797", "7.68"],
              ["<code>td</code>", "13,831", "8.05"],
              ["<code>th</code>", "2,040", "8.19"],
            ],
          } },
          { p: "<code>header</code>, <code>main</code> and <code>footer</code> sit at depth 2 on essentially every page, which is exactly right. The cost shows up lower down, and it is concentrated in tables." },
        ],
      },
      {
        h2: "A table cell is the deepest thing on the page",
        blocks: [
          { p: "A <code>table</code> averages depth 5.03, a row 7.05 and a cell 8.19. Of 15,871 cells, 11,911 (75%) sit at level 8, 2,781 at level 9 and 26 reach 10 and 11. On 284 pages the single deepest element is a <code>th</code> — a table header cell is the most deeply nested thing on 38% of the site." },
          { p: "The reason is arithmetic rather than a mistake. A cell inherits the depth of every wrapper around the table, plus one for the row, plus one for itself: <code>section &gt; div.card &gt; div.card-body &gt; table &gt; tbody &gt; tr &gt; th</code>. The table is only five deep; the cell pays for everything the table sits in." },
          { p: "That is the argument for keeping tables out of decorative wrappers. On these pages, one wrapper removed around a table moves twelve thousand cells up a level at once, which is a cheaper improvement than editing twelve thousand rows." },
        ],
      },
      {
        h2: "One page family owns two thirds of the nodes",
        blocks: [
          { table: {
            head: ["Family", "Pages", "Elements", "Share", "Elements per KB"],
            rows: [
              ["<code>/scan/</code>", "289", "421,957", "67.5%", "30.4"],
              ["<code>/qa/</code>", "100", "50,806", "8.1%", "15.2"],
              ["<code>/errors/</code>", "70", "34,377", "5.5%", "12.5"],
              ["<code>/glossary/</code>", "60", "23,387", "3.7%", "11.6"],
              ["<code>/compare/</code>", "31", "12,931", "2.1%", "13.9"],
              ["<code>/dev/</code>", "32", "9,415", "1.5%", "3.7"],
              ["<code>/guides/</code>", "22", "8,391", "1.3%", "10.7"],
              ["<code>/</code> (homepage)", "1", "3,918", "0.6%", "3.8"],
            ],
          } },
          { p: "The 289 asset pages carry 300 list items and 341 links each, which is the whole reason the site has 106,349 <code>li</code> elements. The homepage is 1,017,940 bytes with 3,918 elements (3.8 per KB); an asset page is 48 KB with 1,460 elements (30.4 per KB). The homepage is 21 times heavier and still has fewer than three times the nodes." },
          { p: "Elements per kilobyte is the number to watch, because it is the one that distinguishes an expensive page from a long one." },
        ],
      },
      {
        h2: "2,831 empty elements, and 845 bare italics",
        blocks: [
          { table: {
            head: ["Tag", "Pairs", "Pages", "What they are"],
            rows: [
              ["<code>span</code>", "1,594", "603", "1,450 with <code>aria-hidden=\"true\"</code>, 98 class-only, 45 JS mounts"],
              ["<code>i</code>", "873", "287", "845 with no class and no <code>aria-hidden</code> at all"],
              ["<code>div</code>", "184", "20", "176 with an <code>id</code>, used as script mount points"],
              ["<code>p</code>", "82", "26", "72 with an <code>id</code>, filled by script"],
              ["<code>iframe</code>", "42", "39", "ad and embed slots"],
              ["<code>tbody</code>", "21", "19", "20 with an <code>id</code>: mount points a tool script fills"],
              ["<code>th</code>", "7", "7", "header cells with no text"],
              ["<code>select</code>, <code>ul</code>, <code>canvas</code>, <code>td</code>, <code>button</code>", "21", "15", "script mounts and placeholders"],
            ],
          } },
          { p: "Of the 2,831, 1,457 carry <code>aria-hidden=\"true\"</code>, 336 carry an <code>id</code> for a script to fill, 128 carry only a class, and <b>910 are bare</b> — no class, no <code>id</code>, no ARIA." },
          { p: "The bare ones are the interesting ones. 287 pages contain three empty <code>&lt;i&gt;&lt;/i&gt;</code> elements each, the three dots of a fake terminal window, with no class and no <code>aria-hidden</code>. The same site renders its real decorative dots as <code>&lt;span class=\"dot\" aria-hidden=\"true\"&gt;&lt;/span&gt;</code>, so the correct pattern already exists elsewhere in the codebase. That is 845 elements announced as an empty italic, three per page, on 38% of the site." },
          { p: "The empty <code>tbody</code> elements look like damage and are not: 20 of the 21 carry an <code>id</code> and are the mount points the <code>/dev/</code> scripts fill. They are blank only until the script runs — which is also why those tables paint a header and two borders before the rows arrive." },
        ],
      },
      {
        h2: "840 tables, zero captions, zero nesting",
        blocks: [
          { p: "Every table has a <code>tbody</code>, no table is nested inside another, the largest is 30 rows by 7 columns, and there are five <code>colspan</code> and no <code>rowspan</code>. 293 of the 840 have no <code>thead</code> at all — which is where the audit started, and the reason everything else got measured. A missing <code>thead</code> is not a depth problem, but it is the same kind of omission: structure that a generator could have written and did not." },
        ],
      },
      {
        h2: "10,925 code elements, one class attribute",
        blocks: [
          { table: {
            head: ["Measure", "Value"],
            rows: [
              ["<code>code</code> elements", "10,925"],
              ["Inside a <code>pre</code>", "357"],
              ["Inline, outside a <code>pre</code>", "10,568"],
              ["<code>pre</code> elements", "377"],
              ["<code>pre</code> without a <code>code</code> child", "20"],
              ["<code>code</code> with a <code>class</code>", "1"],
              ["<code>code</code> with a <code>language-*</code> class", "0"],
            ],
          } },
          { p: "Every code block is a <code>&lt;pre&gt;&lt;code&gt;</code> pair, 20 <code>pre</code> elements have no <code>code</code> child, and not one of the 10,925 <code>code</code> elements declares a language. That means no hook for a highlighter and no hook for a copy button except the <code>pre</code> itself, which is why the copy script has to find <code>pre</code> and read its text. The inline count is concentrated too: <code>/errors/</code> alone holds 5,364, <code>/qa/</code> 1,976 and <code>/cheatsheets/</code> 1,548 — 81% of all inline <code>code</code> in three families." },
        ],
      },
      {
        h2: "The four rules I now check before publishing",
        blocks: [
          { ol: [
            "<b>Node budget:</b> no page above 1,500 elements. That covers the median and flags the 289 asset pages, the one family that pushes against it.",
            "<b>Depth budget:</b> no element deeper than 12. Today's maximum is 13, on one page.",
            "<b>Empty-pair lint:</b> every empty non-void pair must carry <code>aria-hidden=\"true\"</code> or an <code>id</code>. That rule catches 910 of 2,831.",
            "<b>Code contract:</b> every <code>code</code> inside a <code>pre</code> gets <code>class=\"language-&lt;name&gt;\"</code>, so a highlighter and a copy button have something to read. Today that number is zero.",
          ] },
          { pre: "def lint(doc):\n    problems = []\n    for el in doc.iter():\n        if not isinstance(el.tag, str) or el.tag in VOID:\n            continue\n        if len(el) == 0 and not (el.text and el.text.strip()):\n            if el.get(\"aria-hidden\") != \"true\" and not el.get(\"id\"):\n                problems.append((\"empty\", el.tag, el.get(\"class\")))\n    for pre in doc.xpath(\"//pre\"):\n        code = pre.find(\"code\")\n        if code is not None and not (code.get(\"class\") or \"\").startswith(\"language-\"):\n            problems.append((\"no-lang\", \"pre>code\", None))\n    return problems" },
          { warn: "A node budget is not a rendering benchmark. 1,500 elements is a line you can draw from the sitemap with no browser, and it catches the page family that grew by template rather than by accident. If you need real paint numbers, measure those separately; do not bend the structural budget to imitate them." },
        ],
      },
    ],
    howto: {
      name: "How to audit a static site's tree in six steps",
      description: "Walk the sitemap, parse with a recovering parser, count elements and depth and empty pairs, then group by page family and divide by kilobytes.",
      totalTime: "PT8M",
      steps: [
        { name: "Walk the sitemap, not a crawler", text: "Every URL, one HTTP client, no JavaScript; the HTML is the document the audit is about, and the sitemap is the site's own claim about which pages exist." },
        { name: "Parse with a recovering parser", text: "lxml or an equivalent; broken markup is part of what you are measuring, and a strict parser will stop at the first defect instead of counting it." },
        { name: "Count elements, maximum depth and empty pairs", text: "Set html at level 1 so depth numbers are comparable between pages, and treat void elements separately because being empty is their job." },
        { name: "Group by page family and divide by kilobytes", text: "The family table and the elements-per-KB column are what turn a total into a decision: 30.4 elements per KB on an asset page is the finding, not 625,488." },
        { name: "Break down by tag", text: "header at depth 2 and th at 8.19 tell you where the wrapper stack is spent, and a cell's depth is the sum of everything the table sits in." },
        { name: "Write four assertions and run them in the build that writes the sitemap", text: "Node budget, depth budget, empty-pair lint and the code language contract; all four are string and tree checks over output you just wrote." },
      ],
    },
    toolsHead: "Look at the change before it reaches 12,000 cells",
    toolsIntro: "The tree is cheap to measure and expensive to change by hand, so the four pages here are about seeing a template edit clearly.",
    tools: [
      ["Diff checker", "Old and new HTML side by side, with the change counts that say how far a template edit reached.", "/dev/diff-checker.html"],
      ["A diff before you commit", "The method for reading that change while it is still one wrapper rather than 750 pages.", "/guides/review-a-diff-before-you-commit"],
      ["Regex tester", "The share of this audit that is regular expressions over generated HTML, tried against a real page first.", "/dev/regex-tester.html"],
      ["HTML validator findings", "The defects a validator sees and a tree audit cannot.", "/guides/html-validator-findings"],
    ],
    faq: [
      ["How many DOM nodes is too many?", "There is no universal number, and the useful one is relative to your site: a median page here is 501 elements and the budget is 1,500, which is roughly three times the median. Pick the budget from your own distribution, then watch elements per kilobyte, because a 48 KB page with 1,460 elements costs more to render than a 1 MB page with 3,918."],
      ["Does DOM depth actually affect performance?", "Depth costs less than node count in most engines, and selector matching, style recalculation and layout all get cheaper when the tree is shallow. The practical reason to budget it is different: depth is a proxy for the wrappers you added and forgot, and removing one of them usually improves the markup as well as the tree."],
      ["Why does an empty i element matter if nothing is visible?", "Because it is not empty to a screen reader. An i with no text and no aria-hidden is announced as an empty italic, so a decorative terminal dot becomes three unexplained items per page. Either give it aria-hidden=\"true\" or use a span with the class the rest of the site already uses for the same dot."],
      ["Should I count elements per page or per kilobyte?", "Both, and they answer different questions. Elements per page is a template budget you can fail a build on; elements per kilobyte is the efficiency of the markup, and it is the column that separated the 48 KB asset page at 30.4 from the 1 MB homepage at 3.8. A site can be long and cheap, or short and expensive."],
    ],
    seeAlso: ["html-validator-findings", "media-query-and-dark-mode-audit", "review-a-diff-before-you-commit", "aria-current-and-breadcrumb-state"],
  },

  /* ==================================================================
     46 · HTML validator findings
     ================================================================== */
  {
    slug: "html-validator-findings",
    key: "Validation",
    date: "2026-12-17",
    published: "17 December 2026",
    checked: "17 December 2026",
    modified: "2026-12-17",
    short: ["Read a validator", "962 named divs, one template, four rules"],
    title: "HTML Validator Findings: 962 Named Divs, 4 Rules",
    desc: "A div with aria-label and no role is invalid, and 962 of them sat on 585 pages. What the Nu checker says, why it rate-limits, and the 40 lines that catch the rest.",
    keywords: "html validator, w3c nu checker, aria-label on div, role generic, duplicate id, anchor inside anchor, html validation checklist",
    eyebrow: "Guide 46 · Validation",
    h1: "What an HTML validator found: 962 aria-label divs and three more rules",
    lede: "An HTML validator answers one page at a time, in one sentence, and it will not walk 750 pages for you. Here is what it said about ten pages of a 750-page static site, the 962 instances of the same error my own scanner found in the remaining 740, and the three other defects that turned up while counting.",
    badges: ["962 invalid divs", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Name the role you meant, not just the box",
      lines: [
        "<b>A <code>div</code> with <code>aria-label</code> and no <code>role</code> is invalid.</b> A <code>div</code> is <code>generic</code>, ARIA forbids a name on <code>generic</code>, so the label is dropped and the element stays a plain box in the accessibility tree.",
        "<b>Name the role you meant.</b> <code>role=\"group\"</code> on the strip, or use <code>section</code>/<code>nav</code>, which become <code>region</code> and <code>navigation</code> as soon as they have a name.",
        "<b>Validate a sample, check the rest with strings.</b> The Nu checker rate-limits hard — ten pages, then <code>429</code> — while four string rules over the same HTML cover the site in under a second.",
        "<b>The same error is usually in a template.</b> 578 of the 962 sit in one reusable strip, so the fix is one attribute in one file, not 962 edits.",
      ],
    },
    sections: [
      {
        h2: "The message, word for word",
        blocks: [
          { p: "The first page sent to the W3C Nu checker came back with this error, and 585 of the 750 pages had it:" },
          { note: "The “aria-label” attribute must not be specified on any “div” element unless the element has a “role” value other than “caption”, “code”, “deletion”, “emphasis”, “generic”, “insertion”, “paragraph”, “presentation”, “strong”, “subscript”, or “superscript”." },
          { p: "That is the whole rule, and it is worth reading twice. A <code>div</code> with a name and no role is still a generic box. ARIA does not let you name a generic box, so the name is discarded — the text was never going to be announced by anything, and no amount of testing in a browser would have shown that, because nothing visible changes." },
        ],
      },
      {
        h2: "What was actually run",
        blocks: [
          { ul: [
            "All 750 URLs from <code>sitemap.xml</code>, fetched anonymously on 2026-12-11; 750 of 750 answered 200, 33,233,489 bytes of HTML.",
            "Ten pages sent to <code>validator.w3.org/nu</code> with <code>out=json</code>: the scan hub, five token pages, the Q&amp;A hub and three Q&amp;A pages. It accepted ten and then answered <code>429</code> for every page after them.",
            "A local scanner over all 750 pages for four rules: <code>div</code> with <code>aria-label</code> and no <code>role</code>, an anchor inside an anchor, a duplicated <code>id</code>, and the number of <code>h1</code> elements.",
          ] },
          { table: {
            head: ["Page", "Errors", "Rule"],
            rows: [
              ["<code>/scan/</code>", "2", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/scan/spx.html</code>", "1", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/scan/zec.html</code>", "1", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/scan/tao.html</code>", "1", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/scan/usduc.html</code>", "1", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/scan/googlx.html</code>", "1", "<code>aria-label</code> on a <code>div</code>"],
              ["<code>/qa/</code> and three Q&amp;A pages", "0", "—"],
            ],
          } },
          { p: "Ten pages, seven errors, no warnings, one rule. A validator that agrees with itself across ten pages of ten different types is telling you the defect is structural, not incidental." },
        ],
      },
      {
        h2: "962 across 750 pages",
        blocks: [
          { p: "The local scanner found <b>962 <code>div</code> elements with an <code>aria-label</code> and no <code>role</code>, on 585 pages</b> — 78% of the site. Most pages carry one or two; the homepage carries fourteen." },
          { table: {
            head: ["Divs per page", "Pages"],
            rows: [
              ["1", "310"],
              ["2", "184"],
              ["3", "90"],
              ["14", "1"],
              ["0", "165"],
            ],
          } },
          { p: "They are not scattered, and the class names prove it. Five template blocks produce almost all of them:" },
          { table: {
            head: ["Class", "Elements", "What it is"],
            rows: [
              ["<code>.ft-foot</code>", "578", "the fast-trade strip under every article"],
              ["<code>.termstrip</code>", "273", "the \"what the terminal checks\" strip"],
              ["<code>.toc</code>", "91", "the table of contents block"],
              ["<code>.foot-scans</code>", "10", "token links in the footer"],
              ["<code>.topscans</code>, <code>.ad-scan</code>, others", "10", "small blocks"],
            ],
          } },
          { p: "One reusable strip, copied into 578 pages, owns most of the defect. That is the useful shape of a validator finding: not 962 problems, one component and a build that does not check it." },
        ],
      },
      {
        h2: "The labels disagree with each other",
        blocks: [
          { p: "ARIA names are announced verbatim, which makes a label worth checking as text and not only as markup. The same strip carries two spellings:" },
          { table: {
            head: ["<code>aria-label</code>", "Elements"],
            rows: [
              ["<code>Fast trade and snipe</code>", "580"],
              ["<code>Fast Trade and Snipe</code>", "376"],
            ],
          } },
          { p: "Same component, same place on the page, two capitalisations — and on the translated pages the label is translated too, with its own inconsistency: ten Korean pages say <code>⚡ 빠른 거래 &amp; 스나이프</code>, nine Japanese pages <code>⚡ 高速トレード＆スナイプ</code>, nine Spanish <code>⚡ Trading rápido y snipe</code>. A screen reader on a Korean page switches voice for <code>&amp;</code> and then switches back." },
        ],
      },
      {
        h2: "Why it is invalid, and three fixes in order",
        blocks: [
          { p: "<code>div</code> has the implicit role <code>generic</code>, and the ARIA specification prohibits a name on <code>generic</code> because there is no role for the name to attach to. Adding <code>aria-label</code> does not promote the box to a group or a region; you have to say which one you mean." },
          { ol: [
            "<b>Name the role you actually want.</b> The fast-trade strip is a group of links, so <code>role=\"group\"</code> beside the existing label is correct and costs one attribute.",
            "<b>Use an element that already has the role.</b> <code>section</code> with an accessible name becomes <code>region</code>, which is why 3,330 <code>section</code> elements on the site are not flagged; <code>nav</code> becomes <code>navigation</code>, covering 2,202 more.",
            "<b>Drop the label and put the text on the page.</b> If the strip has a visible heading, <code>aria-labelledby</code> pointing at it beats a hidden string nobody sees and few maintain.",
          ] },
          { table: {
            head: ["Element", "Instances", "Valid without <code>role</code>?"],
            rows: [
              ["<code>section</code>", "3,330", "yes, becomes <code>region</code> when named"],
              ["<code>nav</code>", "2,202", "yes, becomes <code>navigation</code>"],
              ["<code>div</code>", "962", "no, stays <code>generic</code>"],
              ["<code>aside</code>", "69", "yes, becomes <code>complementary</code>"],
              ["<code>input</code>, <code>button</code>, <code>select</code>, <code>textarea</code>", "104", "yes, nameable"],
            ],
          } },
          { p: "More than 5,700 of those elements are written correctly. The 962 <code>div</code>s are the only ones that needed a role and did not get one — which is a good reason to keep using <code>section</code> and <code>nav</code> for anything that holds a set of links." },
        ],
      },
      {
        h2: "Three more defects from the same count",
        blocks: [
          { p: "<b>An anchor inside an anchor, twice, on one page.</b> On <code>/easy/</code>, each card is one big link, and the description inside one card contains another link, in both the English and the Korean text:" },
          { pre: "<a class=\"card\" href=\"/dev/loan-calculator.html\">\n  <em><span class=\"t-en\">… <a href=\"/dev/compound-interest-calculator.html\">How savings grow</a> is the sister page.</span>\n      <span class=\"t-ko\">… <a href=\"/dev/compound-interest-calculator.html\">복리로 모으는 돈</a>은 옆 페이지입니다.</span></em>\n</a>" },
          { p: "A parser closes the outer anchor when the inner one opens, so the card's clickable area splits in two and the rest of the text sits outside any link. It looks fine; the keyboard result does not. Either move the inline link out of the card or stop wrapping the whole card in an anchor." },
          { p: "<b>Two duplicate IDs, both created the same way.</b> On <code>/dev/lamports-rent.html</code> the input is <code>id=\"rate\"</code> and a heading below it is also <code>id=\"rate\"</code>; on <code>/dev/loan-calculator.html</code> the same pair is <code>id=\"extra\"</code>. A <code>&lt;label for&gt;</code> resolves to the first match in tree order, so the label works — but <code>#rate</code> in a URL jumps to the input instead of the section, and a screen reader meets two elements with the same identity." },
          { p: "<b>Two heading outliers.</b> <code>/embed.html</code> is a widget and has no <code>h1</code>; <code>/dev/regex-tester.html</code> has two. The other 748 pages have exactly one." },
        ],
      },
      {
        h2: "What came out clean",
        blocks: [
          { p: "Worth writing down, because a generator producing 750 pages usually fails in more places than this: 0 duplicate attributes on any element, 0 end tags on void elements, 0 obsolete elements, 0 empty <code>href</code> values, 59 <code>img</code> elements with 58 real ones all carrying <code>alt</code> (the one bare <code>&lt;img&gt;</code> lives inside a JavaScript comment), and 748 of 750 pages with exactly one <code>h1</code>. The remaining text-level defect is 94 unescaped ampersands in visible text on 52 pages, nearly all in code samples and prose (<code>Q&amp;A</code>, <code>R&amp;D</code>) — the parser recovers, the validator shrugs, and it is not worth a build failure on its own." },
        ],
      },
      {
        h2: "The 40 lines that would have caught all of it",
        blocks: [
          { p: "The generator already walks every page once to write the sitemap, so the check goes there." },
          { pre: "# fail(page, reason) appends to a list; the build exits non-zero if it is not empty\nfor tag in re.findall(\"<div[^>]*>\", html):\n    if \"aria-label=\" in tag and \"role=\" not in tag:\n        fail(page, \"div with aria-label and no role\")\n\nids = re.findall(' id=\"([^\"]+)\"', html)\nif len(ids) != len(set(ids)):\n    fail(page, \"duplicate id\")\n\nif html.count(\"<h1\") != 1:\n    fail(page, \"expected exactly one h1\")" },
          { p: "None of these needs a browser, a headless engine or the network. They are string checks over the HTML the build just wrote, and they run in under a second for all 750 pages." },
          { note: "For the rules you cannot reasonably reimplement — the ARIA naming rules are a specification, not a regex — the Nu checker is the part that knows them. Send it one page per deploy to catch regressions, and expect <code>429</code> if you send more; a build that hammers it will simply be refused." },
        ],
      },
    ],
    howto: {
      name: "How to validate without wasting the validator",
      description: "Pick a sample that covers page types, ask for JSON, expect the rate limit, and reimplement the four rules that are regex-shaped.",
      totalTime: "PT5M",
      steps: [
        { name: "Pick a sample that covers page types", text: "A hub, a leaf, a data table, a code-heavy page; ten pages of ten types beat 750 pages of one, because agreement across types says the defect is structural." },
        { name: "Ask for JSON", text: "out=json turns the response into a structure your build can read; the HTML report is for humans, and the JSON is what a deploy can compare against the last one." },
        { name: "Expect a rate limit and design around it", text: "Ten pages, then 429; validate one page on every deploy and keep the rest as local string rules, so a refusal never looks like a clean result." },
        { name: "Reimplement the rules that are regex-shaped", text: "div with aria-label and no role, duplicate id, h1 count, anchor inside anchor — four checks, no network, under a second for the whole site." },
        { name: "Read the finding as a component", text: "Group the instances by class name; the class that appears 578 times is the file to edit, and the other four rows are cleanup." },
        { name: "Fix, then re-validate the same page", text: "The value of the sample is that it is the same sample next time, so a regression shows up as a new error on a page whose count you already know." },
      ],
    },
    toolsHead: "Test the rule on the page that fails it",
    toolsIntro: "The validator tells you the rule once; these pages are how you check the pattern against real markup without sending 750 pages to a service.",
    tools: [
      ["Regex tester", "The div-with-aria-label pattern against a real page's HTML, before it goes into a build.", "/dev/regex-tester.html"],
      ["A regex before it ships", "The four checks are regular expressions; test them before they fail a build on a page that was fine.", "/guides/test-a-regex-before-it-ships"],
      ["Diff checker", "One attribute in one template file, reviewed before it reaches 578 pages.", "/dev/diff-checker.html"],
      ["DOM depth and node budget", "The structural audit that sent these pages to the validator in the first place.", "/guides/dom-depth-and-node-budget"],
    ],
    faq: [
      ["Why is aria-label on a div invalid?", "Because div has the implicit role generic, and ARIA does not allow a name on generic — there is no role for the name to attach to. The label is not announced, the element stays a plain box, and the markup reads as if it were labelled. Adding role=\"group\", or using a section or nav, gives the name something to belong to."],
      ["Is one validation error per page worth a build failure?", "This one is, because it repeats from a template: 962 instances, five components, one attribute each. A rule that fires on a class name you can count is worth failing for; a rule about an unescaped ampersand in prose is not, and keeping the two in the same bucket is how a build check gets switched off."],
      ["Why did the validator stop after ten pages?", "Because it rate-limits unauthenticated submissions, and it is right to: the service is answering a specification question, not running your CI. The pattern that works is one page per deploy for the rules you cannot express locally, plus local string checks for the rules you can."],
      ["Does a validator catch accessibility problems?", "Only the ones the specification can express. It catches a name on a generic box, a duplicate id and a nested anchor; it cannot see that a label says the wrong thing, that a contrast pair fails, or that a breadcrumb names a page the reader is not on. Those three are the other guides in this batch, and all of them needed a count of their own."],
    ],
    seeAlso: ["aria-current-and-breadcrumb-state", "dom-depth-and-node-budget", "review-a-diff-before-you-commit", "test-a-regex-before-it-ships"],
  },
];

module.exports = { GUIDES9B: GUIDES9B };
