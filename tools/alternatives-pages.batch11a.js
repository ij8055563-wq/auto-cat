/* =====================================================================
   /alternatives/ batch eleven, part one — five more jobs:

     · the words a draft repeats, and each one's share of it
     · an email pattern tested against real addresses
     · is this string a real UUID, and which kind
     · a PNG turned into a JPG without an upload
     · an SMS behind a QR code, number and message inside it

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the vendor pages named in each sources block:
   WordCounter.net (top 10 keywords with a density each, the auto-save
   in the browser, the Details panel) and SEO Review Tools' keyword
   density checker (a pasted text or a fetched URL, one-, two- and
   three-word phrases, a credit counter on the page); regex101 (ten
   flavours in the free editor; the debugger, diagram, several test
   strings and test exports listed as Pro) and ExtendsClass (six
   flavours, flags, a diagram, no account); Online Developer Tool's
   UUID validator (v1–v8, nil and max, braces accepted) and
   parseformat's (hyphenated or compact, a v7 timestamp, one per line);
   CloudConvert's pricing page (10 credits a day, 1 GB per file, five
   minutes of processing, five concurrent tasks) and iLoveIMG's free
   plan as its pricing page words it; QR Code Generator's own support
   articles (static SMS free and permanent, dynamic codes deactivated
   when a trial ends, some design elements need an account) and
   QRCode Monkey's FAQ (free, no account, no expiry, no scan limit,
   30% error correction, PNG/SVG/PDF/EPS).
   ===================================================================== */
"use strict";

const ELEVENTH_A = [
  /* ------------------------------------------------------------------ */
  {
    slug: "keyword-density-checker",
    key: "WordCounter & SEO Review Tools",
    title: "Keyword Density Checker for a Draft Nobody Has to Upload",
    desc: "See the top terms in a draft, how often each repeats and what share of the text it is, beside WordCounter's top-10 panel and SEO Review Tools' one-, two- and three-word counts.",
    keywords: "keyword density checker, keyword density, word frequency counter, most repeated words in text, seo keyword density, phrase frequency counter, keyword stuffing check",
    eyebrow: "Alternatives · Keyword density",
    h1: "The words a draft repeats, counted where the draft already is",
    lede: "WordCounter.net prints the top 10 keywords and their density under Details, and keeps what you type in this browser's storage as you go. SEO Review Tools takes a pasted text or a URL and counts one-, two- and three-word phrases, which is how a phrase shows up as repetition rather than a single word. Both are free and neither asks for an account before it answers. AutoCat's Word Counter counts characters, words, sentences and paragraphs as you type and prints a keyword table with each term's count and its share of the text — the same numbers, in a tab that is not keeping a copy.",
    badges: ["Top terms with their share", "Nothing uploaded", "No account"],
    verdictHead: "Three tools, three slightly different densities. Read the ranking, not the percentage.",
    verdict: [
      "<b>WordCounter</b> is the one most people already have open, and the Details panel is why: unique words, the longest sentence, reading level and reading and speaking time arrive with the density list, so the whole diagnosis is in one place.",
      "<b>SEO Review Tools</b> is the better fit once the text is published: paste a URL and its page body is fetched and split into one-, two- and three-word phrases. That is the view that shows a phrase repeating across a page, which a single-word count cannot.",
      "<b>AutoCat</b> counts every word on the page as you type, including the ones a stop list would remove, and prints each term's count and share of the total. Nothing is fetched, saved or sent, so an unpublished draft stays unpublished."
    ],
    cols: ["WordCounter.net (free)", "SEO Review Tools (free)", "AutoCat Word Counter"],
    rows: [
      ["Where the text is read", "Their server, with an auto-saved copy in this browser", "Their server, from pasted text or a fetched URL", "Your browser tab"],
      ["Reads a URL", "No", "Yes — the page's body", "No — paste the text"],
      ["Terms counted", "The top 10 words and phrases", "One-, two- and three-word phrases", "Every word, ranked, with its share"],
      ["Density shown as", "A percentage per term", "A frequency and a density per phrase", "A count and a share of the text, per row"],
      ["Stop words", "Included", "Included in the phrase counts", "Included — the table is the whole text"],
      ["What else the panel shows", "Unique words, the longest sentence, reading level, reading and speaking time", "The page's other on-page checks", "Characters, words, sentences, paragraphs and reading time"],
      ["Keeps the draft", "Yes — auto-save in this browser", "No", "No — nothing is stored"],
      ["Reading speeds offered", "A reading time and a speaking time", "Not offered", "4 reading paces, 150 to 300 wpm"],
      ["Account", "Not required", "Not required for a check", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["A 1,000-word draft with one term 20 times", "The top 10 terms, each with a density", "1-, 2- and 3-word phrases with counts", "20 counts, a 2% share of the text, computed"]
    ],
    strengthHead: "Where WordCounter and SEO Review Tools are still the better tool",
    strength: [
      "WordCounter's Details panel is the most complete free read of a piece of writing: unique words, characters with and without spaces, sentences, the longest sentence in words, reading level, and both a reading and a speaking time. If the question is not just which word repeats but how the whole draft reads, that panel answers more of it than a density table can.",
      "SEO Review Tools is built for pages rather than drafts. It takes a URL, or a pasted body, and reports one-, two- and three-word combinations with a count and a density each; the same service sells an API for doing it at scale. A phrase like “Solana rug check” repeating four times is invisible in a single-word table and obvious in its two-word one."
    ],
    limitsHead: "What a density number cannot tell you",
    limits: [
      "Density is a property of a tokeniser as much as of a text. Splitting on spaces makes “rug-check” one term, “rug check” two, and a Korean noun with a particle attached a different word every time it is used — so two tools can report different numbers for the same paragraph without either being wrong. Read the top of the list for repetition, and treat a percentage as a comparison between drafts, not a target.",
      "Google's own documentation describes keyword stuffing as a spam signal, and leaked ranking material names a stuffing score; it has never published a density figure that ranks better. A page can sit at 3% and read badly, or at 6% and read well, because the number does not know where the words are — title, headings, body, alt text and links carry different weight, and none of that is in a frequency table."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The count, the share, and the rest of the text's numbers, in the same box.",
    tools: [
      ["Word Counter", "Characters, words, sentences and paragraphs as you type, with a keyword table ranked by count and share.", "Open /dev/word-counter.html"],
      ["Character Limits", "The same text against 280 for X, 160 for an SMS, 60 for a title and 2,200 for a caption.", "Open /dev/word-counter.html"],
      ["Reading Time", "How long the draft takes to read, and to say out loud at a speaking pace.", "Open /dev/word-counter.html"],
      ["Markdown Preview", "Render the draft with its headings and tables before it goes anywhere.", "Open /dev/markdown-preview.html"]
    ],
    stepsHead: "A density read in three steps",
    steps: [
      ["Paste the draft", "Paste the whole text, headings included. Headings decide what the page is about, so leaving them out hides the repetition that matters most."],
      ["Read the top of the table", "The first ten rows are the terms the text leans on. A term near the top that is not the subject of the page is the one worth changing."],
      ["Compare two drafts, not two tools", "Take the same text to a second tool and expect a different percentage — different tokenisers, different stop lists. Compare this draft with the next one, measured the same way, and the number means something."]
    ],
    stripTitle: "autocat · keyword density · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Draft stored between visits", "nothing", "ok"],
      ["Stop words removed", "no — every word counted, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Keyword density: the questions that come up",
    faq: [
      ["What is a good keyword density?", "There is no published number that ranks better, and the tools disagree on how to measure it because they split text differently. A common editorial habit is to keep the main term in the title, the first paragraph and one or two headings, and to notice when a term appears in every paragraph — which is a reading problem before it is a percentage problem."],
      ["Why does this tool give me a different percentage from another one?", "Because a tokeniser decides what a word is. Splitting on whitespace makes “don't” one word and “do not” two; a stop list removes “the” and “and” from one tool and not another; punctuation attached to a word may or may not be stripped. Two defensible measurements of the same paragraph will differ, so use one tool consistently rather than comparing two."],
      ["Does keyword density still matter for SEO?", "Less than it used to, and never on its own. Search engines read a page's meaning, its links and its structure; density is a rough signal for over-optimisation rather than a lever. Google's spam documentation names keyword stuffing as spam, and a page whose text repeats a phrase unnaturally is worse for a reader whether or not a number flags it."],
      ["Should I remove stop words before counting?", "Only if you are looking for phrases. Removing “the” makes a three-word phrase table readable; keeping every word makes the share of the text add up to the text. The AutoCat table keeps everything and says so, because a share that quietly excludes half the words is a share of something else."],
      ["Does this work for Korean text?", "It counts by whitespace, so a Korean noun written with different particles — 평수, 평수가, 평수를 — is counted as different words. That understates the repetition of the noun itself. For Korean copy, read the table as a list of surface forms, or search the text for the stem in your editor."],
      ["Is my draft saved anywhere?", "Not by this page: the text lives in the tab and goes when the tab does. WordCounter.net, by contrast, auto-saves what you type in your browser's storage so a closed tab does not lose it — useful, and a different promise from “nothing is kept”."]
    ],
    sources: [
      ["WordCounter.net — the top 10 keywords and their density, the Details panel and the auto-save note", "https://wordcounter.net/"],
      ["SEO Review Tools — keyword density checker: a pasted text or a URL, one-, two- and three-word phrases, a credit counter", "https://www.seoreviewtools.com/keyword-density-check/"],
      ["Google Search Central — keyword stuffing, in its own words", "https://support.google.com/webmasters/answer/66358"],
      ["AutoCat — Word Counter (the tool this page links)", "https://autocatsol.com/dev/word-counter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither publishes a limit on the length of the text it will read, so no cap is claimed here; the panels described are the ones each page lists. AutoCat's column describes the word counter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "email-regex-tester",
    key: "regex101 & ExtendsClass",
    title: "Email Regex, Tested Against the Addresses People Actually Type",
    desc: "Run an email pattern over real addresses, see which ones slip through, and compare regex101's free flavours and ExtendsClass with the pattern the HTML standard itself uses.",
    keywords: "email regex, regex for email validation, email validation pattern, validate email with regex, html5 email regex, email regex javascript, test email regex",
    eyebrow: "Alternatives · Email regex",
    h1: "An email pattern is a guess until it meets the addresses people really type",
    lede: "The HTML standard's own definition of a valid email address is deliberately simple, and the specification says so: it calls the shape a willful violation of RFC 5322, chosen because a full implementation would reject addresses people actually have. Every email regex is somewhere on that trade-off. regex101's free editor carries ten flavours and puts its debugger, diagram and several test strings behind Pro; ExtendsClass carries six flavours and a diagram with no account at all. AutoCat's Regex Tester runs the JavaScript engine of your browser, has an Email preset, highlights every match and previews the replacement — so a pattern can be read against a list of addresses before it is pasted into a form.",
    badges: ["Ten flavours on regex101", "Runs in the tab", "No account"],
    verdictHead: "Use the browser's own rule for a form, and a stricter pattern only where a bounce is expensive.",
    verdict: [
      "<b>regex101</b> is the reference workbench: ten flavours including PCRE2, JavaScript, Python, Go, Java, .NET and Rust, a token-by-token explanation, and a debugger that steps through backtracking. The debugger, the diagram, several test strings at once and test exports are listed under Pro; the editor, the explanation and the match list are free.",
      "<b>ExtendsClass</b> is the one to open when the pattern has to work in PHP, Python, Ruby or MySQL as well as JavaScript: six flavours, a flag per flavour, and a diagram beside the box, with no account mentioned anywhere on the page.",
      "<b>AutoCat</b> is the smallest of the three and the only one that cannot see the list: the JavaScript engine of your browser, an Email preset, live highlighting, every capture group and a replacement preview, all in the tab. That is enough to answer whether a pattern accepts the addresses in front of you."
    ],
    cols: ["regex101 (free)", "ExtendsClass (free)", "AutoCat Regex Tester"],
    rows: [
      ["Flavours", "10: PCRE2, JavaScript, Python, Go, Java, .NET, Rust, POSIX ERE and BRE, legacy PCRE", "6: Python, PHP, Ruby, JavaScript, Java and MySQL", "1: the JavaScript engine in your browser"],
      ["Explanation of the pattern", "Yes — token by token", "Not offered", "Not offered"],
      ["Step debugger", "Pro", "Not offered", "Not offered"],
      ["Diagram of the pattern", "Pro", "Yes, free", "Not offered"],
      ["Several test strings at once", "Pro", "1 at a time", "1 at a time"],
      ["Capture groups listed", "Yes, numbered", "Yes", "Every group, $1 upward, read before you copy"],
      ["Replacement preview", "Yes, with groups", "Yes", "Yes — $1 groups, read before you copy"],
      ["Where the string is tested", "Their page", "Their page", "Your tab — nothing sent"],
      ["Account", "Optional; Pro for the debugger", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["The HTML standard's pattern", "Paste it, pick JavaScript", "Paste it, pick JavaScript", "The Email preset runs the same shape"]
    ],
    strengthHead: "Where regex101 and ExtendsClass are still the better tool",
    strength: [
      "regex101 explains a pattern the way a compiler explains an error: each token named, each capture group numbered, and a debugger that shows where the engine backtracked and why it failed. For a pattern that has to be maintained by somebody else in six months, that explanation is worth more than the match list. Its ten flavours also settle the question a browser cannot: whether the same pattern means the same thing in Python or Go.",
      "ExtendsClass is the quiet alternative: six flavours, a flag list that changes with the flavour, and a diagram of the expression drawn beside the box, with no account and no upsell between you and the answer. When the job is a one-line check in PHP or MySQL, it is the shortest path."
    ],
    limitsHead: "What no email regex can decide",
    limits: [
      "A pattern answers whether a string has the shape of an address, not whether mail sent to it arrives. Deliverability depends on the domain's MX records, the mailbox existing, the receiving server's policy and the sender's reputation — none of which a regular expression can see. The useful division is: the pattern rejects obvious mistakes at the form, and a confirmation email proves the rest.",
      "The harder limit is the pattern itself. RFC 5322 allows quoted local parts, comments and address literals in brackets; a regex that implements all of it is unreadable and still cannot reject a valid-looking address that does not exist. That is why the HTML standard chose a simple shape and said plainly that it was violating the RFC — and why the most common email regex on the internet is a compromise, not a specification. Catastrophic backtracking is the other trap: a nested quantifier can hang the tab on one long string, which a tester will show you and a form will not."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The pattern, the addresses and the answer, in one tab.",
    tools: [
      ["Regex Tester", "Live highlighting, every capture group, flags, and an Email preset to start from.", "Open /dev/regex-tester.html"],
      ["Regex Replace", "What the pattern would do to the list — read every swap before it lands.", "Open /dev/regex-tester.html"],
      ["Character Limits", "An address over 254 characters, and the local part over 64, are the two limits worth knowing.", "Open /dev/word-counter.html"],
      ["URL Encoder", "An address in a query string needs its @ and + percent-encoded.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "An email pattern in three steps",
    steps: [
      ["Start from the Email preset", "Load the preset and read it: an at-sign, a domain, a dot, and a rule for the characters allowed before the at-sign. Most “email regex” searches want exactly this shape, and most failures come from a pattern that is far more ambitious."],
      ["Paste the addresses that matter", "Use the ones your form actually receives — plus addressing, a subdomain, a long local part, a single-letter domain. A pattern that passes a@b.com and fails first.last+tag@mail.example.co.uk has told you which half to fix."],
      ["Read the match list, then the groups", "Every match is highlighted and every capture group is listed. If the whole address is not inside the match, the pattern is matching a part of it — the most common reason a form accepts a truncated address."]
    ],
    stripTitle: "autocat · email regex · what leaves the tab",
    strip: [
      ["Pattern and addresses sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Test strings stored", "nothing", "ok"],
      ["Engine", "your browser's JavaScript, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Email regex: the questions that come up",
    faq: [
      ["Which email regex should I use?", "For a form, the shape the HTML standard uses: something before an at-sign, a domain with at least one dot, no spaces. It accepts a@b, which is a valid address in the standard's terms, and rejects the mistakes people actually make. Only use a stricter pattern where a bounce costs money, and test it against the addresses your users really have before it goes live."],
      ["Why does my regex accept a@b?", "Because the standard does. The HTML specification's validation deliberately allows a bare hostname, and it explains the choice as a willful violation of RFC 5322 for practicality. If your product needs a dot in the domain, add it — but then the pattern is yours, not the browser's, and it should be tested as such."],
      ["Does this handle plus addressing?", "Only if the pattern says so. A local part with + in it is valid and extremely common for filtering, and a character class that omits + rejects those addresses. Adding + to the allowed set is one character; testing it against first.last+tag@example.com is the step people skip."],
      ["Why does my pattern allow two dots in a row?", "Because a character class like [a-z.]+ allows a dot anywhere, including at the start, at the end, and twice together. The fix is to make the dots explicit — segments joined by dots — rather than to add another exclusion. A pattern built from segments is longer and easier to reason about than one built from a negated class."],
      ["Is there a perfect email regex?", "No. RFC 5322 is broad enough that a full pattern is unreadable, and even a perfect syntax check cannot tell whether the mailbox exists. The practical answer is a simple pattern at the form plus a confirmation email, which is what most services do and what the browsers implement."],
      ["Does this send my addresses anywhere?", "No. The tester is one static page and the pattern runs in your browser's JavaScript engine, so the list stays in the tab. The two comparison tools run in their own pages as well, which is fine for a test list and worth remembering for a customer export."]
    ],
    sources: [
      ["regex101 — the free editor and its flavours", "https://regex101.com/"],
      ["regex101 Pro — the debugger, diagram, several test strings and test exports it lists", "https://docs.regex101.com/application/regex101-pro/"],
      ["ExtendsClass — regex tester: six flavours, flags and a diagram", "https://extendsclass.com/regex-tester.html"],
      ["WHATWG HTML Standard — the email state and its valid e-mail address rule", "https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address"],
      ["AutoCat — Regex Tester (the tool this page links)", "https://autocatsol.com/dev/regex-tester.html"]
    ],
    finePrint: "All four competitor and specification pages were read on 12 December 2026. regex101's free tier is described by what its Pro page lists as paid, not by a published quota, so no number is claimed here. AutoCat's column describes the regex tester on this site, which is free, needs no account and keeps nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "uuid-validator",
    key: "Online Developer Tool & parseformat",
    title: "UUID Validator: Version, Variant and the Digits That Decide",
    desc: "Check whether a string is a real UUID, which version the 13th digit claims and whether the variant bits agree — beside two browser validators and the bit rules in RFC 9562.",
    keywords: "uuid validator, validate uuid, is this a valid uuid, guid validator, uuid version checker, uuid variant bits, check uuid format",
    eyebrow: "Alternatives · UUID validation",
    h1: "Thirty-six characters, and two of them decide what kind of UUID it is",
    lede: "A UUID is 128 bits written as 8-4-4-4-12 hexadecimal digits, and the layout alone proves very little: the first digit of the third group is the version and the first digit of the fourth is the variant, so 550e8400-e29b-41d4-a716-446655440000 and the same string with a 9 in place of the 4 are both 36 characters and only one of them is a version. Online Developer Tool's validator checks the layout against versions 1 to 8 and flags the nil and max values; parseformat accepts the compact 32-digit form as well, reads the variant, and shows the timestamp inside a v7. AutoCat's UUID tool inspects an existing value the same way and draws new v4 and v7 identifiers in the tab.",
    badges: ["Version and variant read", "Nothing uploaded", "No account"],
    verdictHead: "Any of the three will tell you the version. Read the variant too, because the version digit alone can agree on a UUID that is not RFC-compliant.",
    verdict: [
      "<b>Online Developer Tool</b> is the clearest of the two on failure: it names the digit that broke the rule — a version digit of 9, a missing hyphen, a character outside hexadecimal — and it accepts curly braces, which is what a copy from some systems produces.",
      "<b>parseformat</b> takes the compact 32-hex form and expands it to the canonical one, reports the variant as RFC 4122 or another family, and prints the timestamp carried by a v7. It also accepts a list, one value per line, which is the shape a database export arrives in.",
      "<b>AutoCat</b> reads the same fields and one more: the 16 bytes the identifier is made of, as hex and as Base64, which is what an API that wants a binary column needs. It also generates v4 and v7 in the same page, so a value and its check live together."
    ],
    cols: ["Online Developer Tool validator", "parseformat validator", "AutoCat UUID & hash"],
    rows: [
      ["Layout accepted", "8-4-4-4-12; curly braces are fine", "Hyphenated, or compact 32 hex digits", "Hyphenated or compact, upper or lower case"],
      ["Versions recognised", "1 to 8, with nil and max flagged", "Any version, with a v7 timestamp", "The version nibble, with v1 and v7 timestamps"],
      ["Variant", "8, 9, a or b accepted", "RFC 4122 and other variants, named", "The variant bits, named"],
      ["Bulk input", "One value at a time", "One value per line", "One value at a time"],
      ["What comes back", "Valid or invalid, with the version", "Canonical form, version, variant, v7 time", "Version, variant, timestamp, and the 16 bytes as hex and Base64"],
      ["A version digit of 9", "Named as invalid", "Reported as a non-standard version", "Named, with the nibble it read"],
      ["Where the string goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "Not stated", "Yes, once the page has loaded", "Yes, once the page has loaded"],
      ["550e8400-e29b-41d4-a716-446655440000", "Valid, version 4", "Version 4, RFC 4122 variant", "Version 4, RFC 4122 variant, 16 bytes"]
    ],
    strengthHead: "Where the two validators are still the better tool",
    strength: [
      "Online Developer Tool's validator is written as a teaching page: it lists the exact rules it applies — 32 hex digits, a version digit from 1 to 8, a variant digit of 8, 9, a or b — and shows three worked examples, one of which is a version digit of 9 that looks perfectly ordinary. If a value is being rejected and nobody can see why, that explanation is the fastest way to the answer.",
      "parseformat's validator handles the two shapes a real dataset contains: the canonical hyphenated form and the compact 32-digit one, expanding the second so both can be compared, and reading the timestamp out of a v7 rather than just its version. Its one-per-line input turns a column of identifiers into a list of answers."
    ],
    limitsHead: "What “valid” does not mean for a UUID",
    limits: [
      "No validator checks a registry, because there is none: a UUID is valid if its bits follow the layout, which means the nil UUID — all zeros — is a valid UUID and a placeholder people use on purpose. A value can be structurally perfect and still be a duplicate, a typo that happens to keep the shape, or an identifier from another system that will never match a row.",
      "The variant is where most quick checks stop short. RFC 9562 requires the two most significant bits of the fourth group's first digit to be 10, which is why the digit is 8, 9, a or b; a value with a 4 in that position can carry a valid-looking version digit and still not be an RFC UUID. Version numbers beyond 8 and the older reserved ranges are likewise structural rather than meaningful, so read the whole answer rather than the first word."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The value read, and a new one drawn, in the same page.",
    tools: [
      ["UUID Generator", "v4 and v7 in bulk, drawn by the browser's own CSPRNG, with the version and variant read back.", "Open /dev/uuid-hash.html"],
      ["Text SHA-256", "What a name-based v3 or v5 would hash from, and the digest you would build it on.", "Open /dev/uuid-hash.html"],
      ["File Checksum", "The same hash family applied to a file, to check the export the identifiers came in.", "Open /dev/uuid-hash.html"],
      ["Base58 Decoder", "The other identifier format in this stack: Solana addresses are 32 bytes of base58, not UUIDs.", "Open /dev/base58.html"]
    ],
    stepsHead: "A UUID check in three steps",
    steps: [
      ["Paste the value as it arrived", "Keep the braces, the uppercase or the compact form. A validator that accepts all three is telling you the input was fine; one that rejects a brace is telling you about its parser, not about the identifier."],
      ["Read the version digit, then the variant", "The version is the first hex digit of the third group — the 13th character of the whole string. The variant is the first digit of the fourth group and has to be 8, 9, a or b for an RFC 9562 UUID. A value that passes one and fails the other is not the kind of identifier you think it is."],
      ["Check what the version implies", "A v4 holds random bits and no timestamp; a v7 starts with a 48-bit Unix millisecond clock, so two v7s created in order sort in order. If the field is supposed to be time-ordered, the version digit is the first thing to look at."]
    ],
    stripTitle: "autocat · uuid validation · what leaves the tab",
    strip: [
      ["Identifier sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Value stored between visits", "nothing", "ok"],
      ["Registry check", "none exists — the bits are all there is", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "UUID validation: the questions that come up",
    faq: [
      ["What makes a UUID valid?", "Thirty-two hexadecimal digits in the 8-4-4-4-12 layout, with a version digit from 1 to 8 at the start of the third group and a variant digit of 8, 9, a or b at the start of the fourth. Case does not matter, and neither does the form — hyphenated and compact spellings are the same 128 bits."],
      ["Why is a version digit of 9 invalid?", "Because RFC 9562 defines versions 1 to 8 and leaves 9 to 15 unassigned. A 9 in that position produces a string that looks like a UUID and cannot be interpreted as one: no reader knows what the following bits mean, so the honest answer is that it is not a UUID of any known version rather than a broken one."],
      ["What is the nil UUID?", "00000000-0000-0000-0000-000000000000 — all 128 bits zero. It is a valid UUID and is used as a placeholder, a default, or a “no value” sentinel in databases. The all-ones value is its counterpart, the max UUID, added in RFC 9562. Both pass a structural check, which is why a validator that flags them is being helpful rather than strict."],
      ["Can two version-4 UUIDs collide?", "In principle yes, in practice no. A v4 carries 122 random bits, so the chance of a collision is about one in 2^61 for a billion values — the birthday bound, not a per-value risk. What actually produces duplicates is a broken random source, which is why generators use the platform's cryptographic RNG and why a page that draws its own pseudo-random numbers is worth avoiding."],
      ["Where is the timestamp in a version-7 UUID?", "In the first 48 bits, as Unix milliseconds, followed by the version and 74 random bits. That is what makes v7 sort by creation time and what lets a parser print the moment it was made — which the two comparison tools and AutoCat all do when the version digit is 7."],
      ["Does a UUID validator check whether the value exists?", "No, and no other validator does either. A UUID is not registered anywhere; it is a 128-bit number with a layout. Whether it matches a row in a database is a question for that database, and whether it was generated on the machine you think is a question for the system that issued it."]
    ],
    sources: [
      ["Online Developer Tool — UUID validator: the rules it applies, nil and max, worked examples", "https://onlinedevelopertool.com/uuid-validator/"],
      ["parseformat — UUID validator: hyphenated and compact forms, variant, v7 timestamp, one per line", "https://parseformat.com/uuid-validator"],
      ["RFC 9562 — the version and variant bit layouts this page reads", "https://www.rfc-editor.org/rfc/rfc9562.html"],
      ["AutoCat — UUID & hash tool (the tool this page links)", "https://autocatsol.com/dev/uuid-hash.html"]
    ],
    finePrint: "Both validator pages and RFC 9562 were read on 12 December 2026. Neither validator prints a limit on how many values it will read, so no cap is claimed here; the input shapes described are the ones each page lists. AutoCat's column describes the UUID tool on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "png-to-jpg-converter",
    key: "iLoveIMG & CloudConvert",
    title: "PNG to JPG Without Uploading the Picture Anywhere",
    desc: "Turn a PNG into a JPG inside the tab, watch the bytes fall as quality drops, and compare iLoveIMG's free plan and CloudConvert's ten credits a day and 1 GB file cap.",
    keywords: "png to jpg, convert png to jpg, png to jpg converter free, png to jpeg online, screenshot png to jpg, flatten png transparency to jpg, png to jpg no upload",
    eyebrow: "Alternatives · PNG to JPG",
    h1: "A PNG becomes a JPG, and the transparency has to go somewhere",
    lede: "PNG is lossless and carries an alpha channel; JPEG is lossy and has none, which is the whole of the conversion in one sentence: every transparent pixel has to be given a colour before the file can be a JPG. iLoveIMG converts PNG to JPG in batches on its servers, and its pricing page sums the free plan up as the essential tools with limited document processing. CloudConvert's pricing page states the free tier plainly — 10 conversion credits a day, 1 GB per file, five minutes of processing, five concurrent tasks. AutoCat's Image Compressor encodes the same PNG to JPEG in the tab at a quality you choose, at a pixel width you choose, and prints the exact byte count before you save it.",
    badges: ["Quality and width in one pass", "Exact bytes shown", "No account"],
    verdictHead: "Both converters are good at the batch. The decision is whether the picture should travel at all.",
    verdict: [
      "<b>iLoveIMG</b> is the one to reach for when the input is not a PNG: its convert-to-JPG page takes PNG, GIF, TIF, PSD, SVG, WEBP, HEIC and camera RAW, which is a set no browser tab can open. The free plan is the essential tools with limited processing, as its pricing page words it.",
      "<b>CloudConvert</b> is the most explicit about its free tier of the two: 10 credits a day, 1 GB per file, five minutes of processing and five concurrent tasks, all printed on the pricing page. Its conversion options cover resolution, quality and file size, which is more control than the free iLoveIMG converter offers.",
      "<b>AutoCat</b> encodes one image at a time to JPEG with a quality slider and a pixel width, shows the original and the result in bytes, and packs several files into a ZIP. The ceiling is the tab's memory rather than a credit, and there is no counter to run out of."
    ],
    cols: ["iLoveIMG convert to JPG (free)", "CloudConvert (free)", "AutoCat Image Compressor"],
    rows: [
      ["Files per job", "Several at once — “convert multiple PNG to JPG online at once”, as the page puts it", "5 concurrent tasks; 5 minutes of processing", "As many as the tab can hold"],
      ["Free allowance", "The free plan: essential tools, limited processing", "10 conversion credits a day", "No counter"],
      ["Max file size", "—", "1 GB", "The tab's memory, stated"],
      ["Options before converting", "—", "Resolution, quality and file size", "A quality slider from 10 to 100 and a pixel width"],
      ["Input formats", "PNG, GIF, TIF, PSD, SVG, WEBP, HEIC and camera RAW", "PNG, JPG, GIF, WEBP and HEIC among many others", "JPG, PNG and WebP — what the browser can decode"],
      ["Transparency", "—", "—", "Flattened onto a background; a JPG has no alpha, and the page says so"],
      ["Where the file is converted", "Their server", "Their server", "Your browser tab"],
      ["Download the whole job as a ZIP", "—", "—", "ZIP of the converted set"],
      ["Account", "Not required on the free plan", "Sign-up for the free tier", "Never asked"],
      ["A 4 MB screenshot", "Within the free plan's limited processing", "Within the 1 GB file limit and the 10-credit day", "The exact bytes at the quality you choose are printed first"]
    ],
    strengthHead: "Where iLoveIMG and CloudConvert are still the better tool",
    strength: [
      "iLoveIMG's format list is the reason to keep it: HEIC from an iPhone, PSD from an editor, SVG from a design tool and camera RAW all convert to JPG there, and a browser tab cannot decode any of them without a library the size of the page. Its batch flow also accepts a mixed set and returns one ZIP, which is a different job from converting a screenshot.",
      "CloudConvert is the clearer contract. Ten credits a day, 1 GB per file, five minutes of processing, five tasks at once — every number a user needs to plan a job is on the pricing page, and the conversion options let you set resolution, quality and a target size rather than accept one quality for every image."
    ],
    limitsHead: "What the conversion costs you",
    limits: [
      "Transparency is the first casualty: a JPG has no alpha channel, so a logo with a transparent background becomes a rectangle of whatever colour the converter chose. If the transparency matters, the format is PNG or WebP, not JPG — converting to JPG and back does not recover it.",
      "The second is text and line art. JPEG's 8×8 blocks smear sharp edges, so a screenshot of code or a chart with thin lines looks worse at the same file size than a PNG or a WebP would. The third is metadata: orientation, colour profile and EXIF are often dropped in a canvas-based conversion, which is why a phone photo can come out sideways — the browser writes the pixels as decoded, so check the rotation before sending the file on."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The picture, its new weight, and nothing leaving the tab.",
    tools: [
      ["Image Compressor", "Encode to JPEG at a quality you choose, resize to a width, and read both byte counts before saving.", "Open /dev/image-compressor.html"],
      ["WebP Converter", "The other answer to the transparency problem: smaller than both and it keeps the alpha.", "Open /dev/image-compressor.html"],
      ["Image Resize", "Fit the photo to 1280, 800, 640 or an exact width before it becomes a JPG.", "Open /dev/image-compressor.html"],
      ["Image to Base64", "When the JPG should be inlined in a page rather than served as a file.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "A PNG to JPG in three steps",
    steps: [
      ["Drop the PNG in", "The page reads it with the File API, so the picture is decoded in the tab. The original and the result are listed side by side with their byte counts, which is the first number to look at — a PNG of a screenshot can be ten times the weight of the same image as a JPG."],
      ["Choose JPEG and a quality", "The output format is a control, not a guess: pick JPEG. Quality 80 is the usual compromise; below 60 the blocks start to show on gradients and photographs of faces, while a flat graphic can take 70 without a visible change."],
      ["Read the bytes, then download", "The result's size updates as the quality moves, so the target size is a slider rather than a re-upload. Download the single file, or take a ZIP when several images were dropped together."]
    ],
    stripTitle: "autocat · png to jpg · what leaves the tab",
    strip: [
      ["Image sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Image stored between visits", "nothing", "ok"],
      ["Transparency kept", "no — a JPG has none, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "PNG to JPG: the questions that come up",
    faq: [
      ["Why did my transparent PNG come out with a white background?", "Because a JPG has no alpha channel. Every transparent pixel needs a colour, and white is the usual default. If the background matters, convert to WebP instead — it keeps transparency and is supported by every current browser — or accept PNG for that one image."],
      ["What quality should I use for a JPG?", "80 is a good default. Photographs and gradients tolerate 70 to 80 with little visible change; line art, screenshots and text want 90 or a lossless format. The useful check is to look at the result at the size it will be displayed, not at 400%: the blocks JPEG leaves are a display-size problem."],
      ["Why is my JPG bigger than the PNG?", "Usually because the PNG was flat colour — a screenshot or a logo — where PNG's lossless compression is already efficient and JPEG's overhead adds bytes. JPEG wins on photographs, not on graphics. If the source is a diagram, keep it as PNG or WebP."],
      ["Does the conversion remove EXIF and the colour profile?", "In a browser-based conversion, yes: the canvas gives you decoded pixels, so EXIF, GPS and most of the colour profile are not carried over. That is often what you want for a public upload, and it is worth knowing when the photo's orientation depended on an EXIF tag."],
      ["Can I convert several images at once?", "In the tab, yes — drop them together and they are processed one after another, with a ZIP for the set. On CloudConvert the free tier runs five tasks at once, and on iLoveIMG the batch is the point of the page."],
      ["Is it safe to put a passport scan or a payslip through a converter?", "On a server-based converter, the file is uploaded and then deleted on the provider's schedule; on a tab-based one it never leaves the machine. For a document that identifies you, the second kind is the safer default, and the page should say which kind it is."]
    ],
    sources: [
      ["iLoveIMG — convert PNG to JPG, and the formats the converter takes", "https://www.iloveimg.com/convert-to-jpg/png-to-jpg"],
      ["iLoveIMG — pricing: the free plan as “essential tools, limited document processing”", "https://www.iloveimg.com/pricing"],
      ["CloudConvert — pricing: 10 credits a day, 1 GB per file, 5 minutes, 5 concurrent tasks on the free tier", "https://cloudconvert.com/pricing"],
      ["CloudConvert — PNG to JPG: the resolution, quality and file size options", "https://cloudconvert.com/png-to-jpg"],
      ["AutoCat — Image Compressor (the tool this page links)", "https://autocatsol.com/dev/image-compressor.html"]
    ],
    finePrint: "All four competitor pages were read on 12 December 2026. Where a vendor does not print a number — iLoveIMG's per-task file and size caps, its deletion window, its quality options — the cell says so rather than repeating a figure from a review. AutoCat's column describes the image compressor on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sms-qr-code-generator",
    key: "QR Code Generator & QRCode Monkey",
    title: "SMS QR Code: a Scan That Opens a Text, Already Addressed",
    desc: "Put a number and a message in a static QR code that opens the messaging app, and compare QRCG's free static SMS type with QRCode Monkey's no-account code and 30% recovery.",
    keywords: "sms qr code, sms qr code generator, qr code to send an sms, text message qr code, prefill sms qr code, sms qr free no signup, qr code phone number message",
    eyebrow: "Alternatives · SMS QR",
    h1: "The code carries the number and the words; the phone does the sending",
    lede: "An SMS QR code is a URL with a different scheme — the number and the message are encoded into the pattern, and the camera app hands them to the messaging app as a draft. QR Code Generator (QRCG, now part of Bitly) offers SMS among its static types, and its own support pages say a static code is free, needs no account, and never expires. QRCode Monkey makes static codes free with no account at all, allows a logo up to 30% coverage, and says plainly that its codes never expire and have no scan limit. AutoCat's QR generator has an SMS tab beside text, Wi-Fi, email and contact card, and encodes the code in the tab — no image API, no account, PNG or SVG out.",
    badges: ["Number and message inside", "Never expires", "No account"],
    verdictHead: "A static SMS code is a one-way door: the address is in the pattern, so print it only when the number will not change.",
    verdict: [
      "<b>QR Code Generator</b> is the careful choice for a printed campaign: SMS is one of its static types, the support pages state that static codes do not expire when a trial ends, and some of the design frames and logos need an account — which is also the point at which a dynamic code starts being offered.",
      "<b>QRCode Monkey</b> is the no-account route to a better-looking code: colours, body and eye shapes, a logo up to 30% of the symbol, and PNG, SVG, PDF or EPS out. Its FAQ says its codes never expire and have no scan limit; there is no signup in the way.",
      "<b>AutoCat</b> puts the number and the message in an SMS tab and encodes locally, with the error-correction level and quiet zone exposed. Nothing is fetched, so a test number in a draft code never reaches a server, and the SVG it produces is a vector a printer can use."
    ],
    cols: ["QR Code Generator (free static)", "QRCode Monkey (free)", "AutoCat QR generator"],
    rows: [
      ["SMS fields", "Phone number and message", "—", "Phone number and message"],
      ["Content types on the page", "URL, vCard, text, email, SMS, Wi-Fi and Bitcoin", "URL, text and email among its types", "Text or URL, Wi-Fi, email, SMS and contact card"],
      ["Expiry", "Never, for a static code", "Never — “they do not expire and will work forever”", "Never — there is no expiry field"],
      ["Scans", "No limit on a static code", "No limit", "No limit — it is a file"],
      ["Design", "Colours and frames; some frames and logos need an account", "Colours, body and eye shapes, a logo up to 30% coverage", "Colours, error-correction level and quiet zone"],
      ["Formats", "PNG and SVG", "PNG, SVG, PDF and EPS", "PNG and SVG"],
      ["Error correction", "Not stated", "Up to 30% of the symbol recoverable", "L 7%, M 15%, Q 25%, H 30%"],
      ["Capacity at level H", "Not stated", "Not stated", "1,273 bytes — a number and a long message, far inside it"],
      ["Account", "Not needed for a basic static code", "Never asked", "Never asked"],
      ["Where the code is made", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where QRCG and QRCode Monkey are still the better tool",
    strength: [
      "QR Code Generator's design library is the deep one: frames, logos, colours and shapes as presets, and behind the account a dynamic code that can be repointed after printing and counts its scans. For a campaign where the landing page will change, that is the feature that matters — and the support pages are explicit that only dynamic codes stop working when a trial ends.",
      "QRCode Monkey's free output is unusually complete: PNG, SVG, PDF and EPS, a logo up to 30% coverage with the error correction to carry it, and a template gallery. For a printed code that has to look designed, it is the free option that most often does not need a paid plan."
    ],
    limitsHead: "Where an SMS code stops being simple",
    limits: [
      "The pattern holds a URI, and phones disagree about what to do with it. Android and iOS both read smsto: and SMS: forms, but whether the message is pre-filled, whether the app opens on a dual-SIM phone without asking which SIM, and whether the number needs a country code all depend on the device. A code tested on one phone is not tested on the other.",
      "The second limit is the format's own: a static code cannot be edited or counted. If the number changes — a new support line, a campaign-specific SIM — every printed copy is wrong. Dynamic codes solve that by putting a redirect in the pattern, and the redirect is what stops working when the subscription does."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The number, the message and the square, with nothing uploaded.",
    tools: [
      ["QR Generator", "Text or URL, Wi-Fi, email, SMS and contact card, encoded in the tab at four error-correction levels.", "Open /dev/qr-generator.html"],
      ["Wi-Fi QR", "The same job for a guest network: SSID, password and security type inside the code.", "Open /dev/qr-generator.html"],
      ["vCard QR", "A contact card instead of a text, so the scan saves the number rather than opening a draft.", "Open /dev/qr-generator.html"],
      ["UTM Builder", "The link behind a scan that has to be measured — tags, not a redirect.", "Open /dev/utm-builder.html"]
    ],
    stepsHead: "An SMS code in three steps",
    steps: [
      ["Write the number in full", "Use the international form with the country code, +82 for Korea, and no spaces or dashes. A local number works on a phone in that country and fails for everyone else, which is exactly the mistake a printed code cannot fix."],
      ["Write the message as the reader would send it", "Keep it short and leave nothing that has to be edited: the code opens a draft, it does not send. A message that begins with the sender's own name reads oddly when it arrives as the customer's words."],
      ["Pick the recovery level and test on both phones", "M (15%) is the usual choice for a clean print; H (30%) is what a logo needs. Scan the finished code with an Android and an iPhone, and check the draft it opens before the file goes to a printer."]
    ],
    stripTitle: "autocat · sms qr · what leaves the tab",
    strip: [
      ["Number and message sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Code stored between visits", "nothing", "ok"],
      ["Expiry or scan limit", "none — a static file", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "SMS QR codes: the questions that come up",
    faq: [
      ["Does scanning an SMS code send the message?", "No. The scan opens the messaging app with the number and the text filled in, and the person still has to press send. That is deliberate in the URI scheme and it is also the reason these codes are safe to print: a scan cannot cost anybody money without a second tap."],
      ["Which QR content type should I use for a phone number?", "SMS if the scan should open a draft message, and a vCard if the scan should save the contact. They look identical on paper and behave completely differently on the phone, so decide which action the reader is meant to take before designing the code."],
      ["Can I change the number after printing?", "Not in a static code — the number is in the pattern. A dynamic code puts a short URL in the pattern instead and can be repointed, but then the code depends on the provider's redirect staying alive, which is what a lapsed subscription switches off."],
      ["Why does my code open the wrong app on an iPhone?", "Because the scheme in the pattern decides. Some phones hand sms: links straight to Messages and some ask, and a code that uses an http link instead will open the browser. Test on the devices your audience uses rather than assuming one behaviour."],
      ["How much text fits in an SMS QR code?", "The message plus the number has to fit the symbol's capacity at the recovery level you choose: about 2,953 bytes at level L, 2,331 at M, 1,663 at Q and 1,273 at H for byte-mode data. A short sentence and a number are far inside all four, which is why SMS codes are usually small and easy to scan."],
      ["Do these codes expire?", "Not the pattern — a static code holds its data and has nothing to expire. What can stop working is the destination: a number that is reassigned, a link that 404s, or a dynamic redirect whose plan ended. Keep the number alive and the code keeps working."]
    ],
    sources: [
      ["QR Code Generator support — creating a static QR code without an account, and the types it offers", "https://support.qr-code-generator.com/hc/en-us/articles/7664248839053-How-can-I-create-a-Static-QR-Code-without-an-account"],
      ["QR Code Generator support — static codes do not expire; dynamic codes stop when the trial ends", "https://support.qr-code-generator.com/hc/en-us/articles/7664170522893-What-is-the-difference-between-Dynamic-and-Static-Codes"],
      ["QRCode Monkey — free codes, no account, no expiry, no scan limit, 30% error correction, PNG/SVG/PDF/EPS", "https://www.qrcode-monkey.com/"],
      ["AutoCat — QR generator (the tool this page links)", "https://autocatsol.com/dev/qr-generator.html"]
    ],
    finePrint: "The QRCG support articles and the QRCode Monkey page were read on 12 December 2026. QRCG does not print a scan limit or an expiry date for static codes, and QRCode Monkey does not list SMS fields on the page read, so those cells say so rather than guessing. AutoCat's column describes the QR generator on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { ELEVENTH_A };
