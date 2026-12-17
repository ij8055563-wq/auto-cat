/* ---------- guide 47 · the audit batch (2026-12-17) ---------- */

const GUIDES9C = [
  /* ==================================================================
     47 · URL design: extension vs slash
     ================================================================== */
  {
    slug: "url-design-extension-vs-slash",
    key: "URL design",
    date: "2026-12-17",
    published: "17 December 2026",
    checked: "17 December 2026",
    modified: "2026-12-17",
    short: ["Choose a URL idiom", "726 extensions, 24 slashes, one free alias"],
    title: "URL Design: Extension vs Slash, and the Free Alias",
    desc: "726 URLs ending in .html and 24 in a slash, in one sitemap. What a static host serves for free, why duplicate stems hide, and the canonical that must match.",
    keywords: "url design, trailing slash vs html, extensionless url, canonical url, duplicate slug stems, static site url structure, sitemap audit",
    eyebrow: "Guide 47 · URL design",
    h1: "URL design: extension versus slash, and the alias your host gives away",
    lede: "Every URL on a generated site is a decision made once, in code, usually late at night, and then never looked at again. On 750 URLs, 726 end in .html and 24 in a slash, both in the same sitemap — and the host quietly serves a second address for nearly every one of them. The audit below is a count, not an opinion about clean URLs.",
    badges: ["750 URLs counted", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Pick one idiom per role and write it down",
      lines: [
        "<b>Pick one idiom per role and write it down.</b> A folder for a hub, a file for a leaf; two idioms in one sitemap means two rules for canonicals, redirects and links, and two ways to get each wrong.",
        "<b>Assume the host serves an extensionless alias.</b> <code>/scan/bonk.html</code> and <code>/scan/bonk</code> return the same bytes with no redirect, so 750 sitemap URLs are roughly 1,500 live ones.",
        "<b>Generate the sitemap entry and the canonical from the same variable.</b> 749 pages self-canonicalise correctly here only because one variable feeds both, and two variables that must never drift will drift.",
        "<b>Count your stems.</b> Two pages can share a name, both self-canonicalise and both introduce themselves identically, and no crawler report calls it a duplicate.",
      ],
    },
    sections: [
      {
        h2: "What was measured",
        blocks: [
          { ul: [
            "The sitemap at the root: 137,533 bytes, 4,507 lines, 750 <code>&lt;loc&gt;</code> entries, one <code>urlset</code>, no sitemap index.",
            "Path structure for all 750: segment count, trailing slash or file extension, stem length, character set, token count.",
            "Live HTTP behaviour for a sample covering every page family: extensionless variants, trailing and double slashes, uppercase, <code>index.html</code>, and the apex/www/http chain.",
            "Every anchor in the 750 rendered pages: 144,769 <code>href</code> values, 138,016 of them internal paths.",
          ] },
          { p: "Everything below is a count, a byte size or a status code; where it was sampled rather than measured in full, it says so." },
        ],
      },
      {
        h2: "The shape: one host, three levels, nothing else",
        blocks: [
          { p: "All 750 URLs use https, one hostname, no <code>www</code>, no port, no query string, no fragment. Zero contain a question mark, a hash, an uppercase letter, an underscore or a non-ASCII character — including pages written in Korean, Japanese and Hindi, because the language lives in a folder (<code>/ko/</code>, <code>/ja/</code>, <code>/hi/</code>) and never in the slug." },
          { table: {
            head: ["Depth", "URLs", "What they are"],
            rows: [
              ["0", "1", "the homepage"],
              ["1", "24", "section hubs: <code>/scan/</code>, <code>/dev/</code>, <code>/reports/</code>"],
              ["2", "635", "every ordinary page: <code>/scan/bonk.html</code>, <code>/qa/…html</code>"],
              ["3", "90", "one locale folder plus a section plus a page"],
            ],
          } },
          { p: "Nothing is deeper than three, and that fell out of the template rather than a rule: a folder for the section, a file for the page, a locale prefix when there is one. The 90 depth-3 URLs are exactly the translated guides." },
          { p: "The thing I did not expect is that the page count per level is not a pyramid. Depth 2 holds 635 URLs — 85% of the site — because every generated page is a sibling, and <code>/scan/</code> alone holds 289 files with no sub-structure at all." },
        ],
      },
      {
        h2: "Two idioms in one sitemap",
        blocks: [
          { p: "726 URLs (96.8%) end in <code>.html</code>; 24 (3.2%) end in a slash and resolve to a folder index. Both sit in the same sitemap with the same priority range and the same <code>changefreq</code> vocabulary." },
          { p: "The split is not random — hubs are folders, leaves are files — and the family table is the whole argument in one screen:" },
          { table: {
            head: ["Family", "URLs", "Idiom"],
            rows: [
              ["<code>/scan/</code>", "289", "<code>.html</code>"],
              ["<code>/qa/</code>", "100", "<code>.html</code>"],
              ["<code>/errors/</code>", "70", "<code>.html</code>"],
              ["<code>/glossary/</code>", "60", "<code>.html</code>"],
              ["<code>/dev/</code>", "32", "<code>.html</code>"],
              ["<code>/compare/</code>", "31", "<code>.html</code>"],
              ["root level", "25", "13 folders, 12 files"],
              ["<code>/guides/</code>", "22", "<code>.html</code>"],
              ["<code>/cheatsheets/</code>", "18", "<code>.html</code>"],
              ["12 locale folders", "92", "86 files, 6 folders"],
              ["<code>/reports/</code>", "2", "<code>.html</code>"],
            ],
          } },
          { p: "Two idioms means two rules for canonicals, two rules for redirects and two ways to get both wrong — and this audit found one of the two wrong, further down this page." },
        ],
      },
      {
        h2: "Slug length: 16.7 characters on average, 83 at the longest",
        blocks: [
          { p: "Measured on the stem — the last path segment minus <code>.html</code> — because a locale prefix inflates depth without inflating keyword length." },
          { ul: [
            "Mean stem 16.7 characters, median 14, 90th percentile 34, longest 52 (<code>solana-versioned-transaction-v0-address-lookup-table</code>).",
            "Mean full URL 50.6 characters, median 50, longest 83. Zero URLs over 100.",
            "328 slugs have one token, 93 have three, 93 have four, 82 have five, 60 have six; only 4 stems begin with a digit.",
          ] },
          { p: "The single-token cluster is not laziness. 289 of those 328 are ticker pages under <code>/scan/</code>: <code>bonk</code>, <code>wif</code>, <code>popcat</code>. A token has one canonical name and stuffing <code>solana-token-price-check-bonk</code> into the URL to chase a keyword would make the URL wrong the day the ticker is renamed. The cost is that <code>/scan/</code> slugs are the least descriptive on the site; the benefit is that they are stable forever." },
          { note: "A URL over 100 characters is usually two pages wearing one slug. None of these are, and a mean of 50.6 is a good part of why the internal links agree with the sitemap." },
        ],
      },
      {
        h2: "Live behaviour: the second URL the host hands you",
        blocks: [
          { p: "Static hosting on GitHub Pages serves the file at its own path and again without the extension. Sampled per family, nine extensionless variants covering all seven file families plus a locale folder, every one of them <code>200</code>:" },
          { table: {
            head: ["Request", "Status", "Body", "Note"],
            rows: [
              ["<code>/scan/bonk.html</code>", "200", "49,436 B", "the sitemap URL"],
              ["<code>/scan/bonk</code>", "200", "49,436 B", "same bytes, no redirect"],
              ["<code>/scan//bonk.html</code>", "200", "49,436 B", "the double slash survives"],
              ["<code>/scan/bonk/</code>", "404", "9,379 B", "a slash after a file is not a folder"],
              ["<code>/scan/BONK.html</code>", "404", "9,379 B", "paths are case-sensitive"],
              ["<code>/scan/bonk.html/</code>", "404", "9,379 B", "extension then slash is not a thing"],
              ["<code>/scan/index.html</code>", "200", "227,528 B", "canonical points at <code>/scan/</code>"],
              ["<code>/scan/</code>", "200", "227,528 B", "the sitemap URL"],
              ["<code>/dev</code>", "301", "—", "redirects to <code>/dev/</code>"],
              ["<code>/dev/</code>", "200", "67,827 B", "the sitemap URL"],
              ["<code>/dev/index.html</code>", "200", "67,827 B", "canonical points at <code>/dev/</code>"],
              ["<code>http://</code> version", "301", "—", "to https"],
              ["<code>www.</code> version", "301", "—", "to the apex host"],
            ],
          } },
          { p: "If the behaviour holds for every file — and the host applies it as a hosting rule, not a per-file accident — then 726 sitemap URLs are each reachable at two addresses and the 24 folder URLs at two more. That is roughly 1,500 live URLs behind a 750-URL sitemap, with no redirect in sight." },
          { p: "One thing stands between that and a duplicate-content mess: <code>rel=canonical</code>. All 750 pages were checked. 749 carry a canonical that matches their own sitemap URL character for character. One carries none — <code>embed.html</code>, the widget other sites iframe, which is defensible and also means the one page embedded on other domains is the one with no self-reference." },
          { p: "So the aliases work out, but only because the canonical is generated from the same variable as the sitemap entry. Two build variables that must never drift is a fragile way to stay correct, and a 301 would be better; on this host there is no redirect layer and the alias cannot be turned off." },
        ],
      },
      {
        h2: "The same name, two pages",
        blocks: [
          { p: "This is the real mistake the audit found. The sitemap contains both <code>/guides.html</code> and <code>/guides/</code>: same namespace, same stem, two different pages." },
          { table: {
            head: ["URL", "Bytes", "What it is"],
            rows: [
              ["<code>/guides.html</code>", "55,868", "the earlier research-guides page, a single file"],
              ["<code>/guides/</code>", "87,000", "the current guides hub, a folder index"],
            ],
          } },
          { p: "Both self-canonicalise, and both start their title and main heading with the same words, so the two pages introduce themselves identically. The site is telling a crawler that these are two distinct pages with almost the same name, and nothing says which one is the hub — both are hubs. One was an earlier build, the other is the current one, and the only reason both exist is that the old file was never removed when the folder replaced it." },
          { p: "The wider count: 14 slug stems appear more than once across the sitemap, producing 93 extra URLs. Thirteen of those sets are legitimate — the same guide translated into locale folders, which is exactly what the prefix is for. The fourteenth is <code>guides</code>, with four URLs sharing the stem: the two above, plus <code>/ko/guides/</code> and <code>/hi/guides/</code>. A translated folder and an untranslated file ended up competing for one name." },
          { p: "The fix is boring: keep the folder, drop the file, and since this host cannot serve a redirect, point the old file's canonical at the folder. One line in the build. It was found by printing every stem and sorting by count, because no crawler report flags \"your two pages are called the same thing\"." },
        ],
      },
      {
        h2: "Internal links agree with the sitemap, almost perfectly",
        blocks: [
          { table: {
            head: ["Link form", "Count", "Share of internal paths"],
            rows: [
              ["relative, ending in <code>.html</code>", "117,628", "85.2%"],
              ["absolute to the same host, <code>.html</code>", "891", "0.6%"],
              ["relative, ending in <code>/</code>", "18,805", "13.6%"],
              ["absolute to the same host, <code>/</code>", "692", "0.5%"],
              ["relative asset (svg/png)", "11", "—"],
              ["absolute to another host", "5,927", "—"],
              ["query-only, built by JS at runtime", "579", "—"],
              ["in-page <code>#anchor</code>", "235", "—"],
              ["<code>javascript:</code>", "1", "—"],
              ["extensionless internal link", "<b>0</b>", "—"],
            ],
          } },
          { p: "Zero extensionless internal links is the number that matters most. Every one of the 118,519 <code>.html</code> links points at the canonical form rather than the free alias the host would have served just as happily. If a template had ever emitted <code>href=\"/scan/bonk\"</code> the site would have looked identical in a browser and the canonical would have been doing all the work alone." },
          { p: "The 19,497 slash links are the hub links and they cover all 24 folder URLs. The 1,583 absolute internal links are the odd ones out: the same page linked as a relative path in one place and a full <code>https://</code> URL in another, which is how a link report ends up with two strings for one page." },
        ],
      },
      {
        h2: "The sitemap as a file",
        blocks: [
          { ul: [
            "137,533 bytes for 750 URLs: 183 bytes per URL, 4,507 lines, six lines and a blank per entry.",
            "Gzipped: 6,832 bytes, 5.0% of the raw size, because the format is 90% repeated tags.",
            "One <code>urlset</code>, no sitemap index. The format's limit is 50,000 URLs, so a second file is not needed until the site is 66 times bigger.",
            "<code>lastmod</code>: five distinct dates; 583 URLs say 2026-12-10 and 163 say 2026-12-08, because a template change touches every page that includes it.",
            "<code>changefreq</code>: 454 monthly, 291 daily, 3 weekly, 2 yearly. <code>priority</code>: seven values, 439 at 0.8 and 284 at 0.7.",
          ] },
          { p: "Google has said for years that it ignores <code>changefreq</code> and <code>priority</code>. Keeping them costs 40 bytes an entry and documents intent in the file — but 291 URLs marked <code>daily</code> include pages whose content has not changed in three days. A <code>changefreq</code> that describes the template rather than the page is a lie that costs nothing and gains nothing." },
        ],
      },
      {
        h2: "The 404 is not yours until you write it",
        blocks: [
          { p: "Every failure in the live table above returns 9,379 bytes with the browser title \"Page not found · GitHub Pages\". It is the host's stock page: no navigation, no search, no link back to the section the visitor was in, no canonical, and not even the site's name in the title." },
          { p: "For a site whose entire value is \"the tool runs in your tab\", that is the one page a visitor is certain to see when a link rots. A custom 404 is a single HTML file in the repository root. 750 generated pages, and the page that handles the miss was never generated." },
        ],
      },
      {
        h2: "Rules for the next 750",
        blocks: [
          { ol: [
            "Pick one idiom — file or folder — and make the exception explicit in the table of contents, not in a template branch.",
            "Generate the sitemap entry and the canonical from the same variable; if they can drift, they will.",
            "Count stems and sort by frequency; duplicate stems are invisible in a browser and obvious in one sorted list.",
            "Assume the host serves an extensionless alias, and decide what that means before there are 726 files.",
            "Keep the two 301s you control (http, www) and document the ones you do not.",
            "Measure depth, not \"cleanliness\"; three levels is fine, and the number that matters is whether canonical, sitemap and internal links all say the same string.",
            "Write the 404 page.",
            "Treat any URL over 100 characters as two pages wearing one slug.",
          ] },
        ],
      },
    ],
    howto: {
      name: "How to audit a URL design in six steps",
      description: "Parse the sitemap, cross-tab the idioms, hit the live server with every variant, then compare canonicals, stems and every anchor form.",
      totalTime: "PT7M",
      steps: [
        { name: "Pull the sitemap and parse every loc", text: "Depth, trailing slash or extension, stem, token count, character set — one row per URL, so the whole design becomes a table you can sort." },
        { name: "Print the idioms as a cross-tab", text: "Family by extension or slash; the exception should be explainable in one sentence, and here it was hubs are folders and leaves are files." },
        { name: "Hit the live server with the variants", text: "Extensionless, trailing slash, double slash, uppercase, index.html, http and www; record status and bytes for each, and treat a 200 with the same bytes as an alias." },
        { name: "Check canonical on every page, against the sitemap string", text: "749 of 750 matching is the normal result; the one that differs is the finding, and here the finding was a page with no canonical at all." },
        { name: "Sort stems by count", text: "Translated sets are legitimate duplicates; the pair that is not translated is the mistake, and /guides.html beside /guides/ is exactly that pair." },
        { name: "Parse every anchor and count link forms", text: "Extensionless internal links, absolute-to-self links and query-string links are the three that quietly fork a URL, and zero of the first is the result to aim for." },
      ],
    },
    toolsHead: "Take the URL apart before you paste it into a build",
    toolsIntro: "Four pages about the strings inside a URL: the encoding, the parameters worth keeping, and the campaign link that must not fork the address.",
    tools: [
      ["URL encoder", "Encode and decode a path segment before you paste it into a build script.", "/alternatives/url-encoder-online"],
      ["UTM parameters list", "The query parameters worth keeping on a URL, and the ones that fork it.", "/alternatives/utm-parameters-list"],
      ["UTM builder", "Build a campaign URL without hand-editing a query string.", "/dev/utm-builder.html"],
      ["UTM links for a token launch", "The campaign-link half of URL design, with the same discipline.", "/guides/utm-links-for-a-token-launch"],
    ],
    faq: [
      ["Should I use .html extensions or trailing slashes?", "Neither is better in the abstract; consistency is what matters, plus a reason per role. Here hubs are folders and leaves are files, which is easy to generate and easy to explain — but it also means two idioms and two sets of rules, and the audit found the one place where the two idioms collided on the same name."],
      ["Why does /page work when the file is page.html?", "Because static hosts such as GitHub Pages serve the extensionless form of an existing file without a redirect. It is convenient and it is a duplicate: two addresses, same bytes, no canonical unless you write one. Decide whether you rely on it, and if you do, make sure every page carries a self-referencing canonical."],
      ["Can two pages have the same slug in different folders?", "Yes, and for translated pages it is the point: /guides/x.html and /de/guides/x.html are the same guide in two languages. What is not fine is /guides.html and /guides/ — one name, two English hubs, both self-canonicalising and both introducing themselves the same way. Sort your stems by count and the pair stands out immediately."],
      ["Does a sitemap alone prevent duplicate content?", "No. A sitemap says which addresses exist; it does not say which one is the page. The canonical does that, and the two have to name the same string. On this site the aliases only stayed harmless because one build variable wrote both, which is one refactor away from 726 pages competing with themselves."],
    ],
    seeAlso: ["utm-links-for-a-token-launch", "html-validator-findings", "aria-current-and-breadcrumb-state", "dom-depth-and-node-budget"],
  },
];

module.exports = { GUIDES9C: GUIDES9C };
