/* =====================================================================
   /alternatives/ batch ten, part two — five more jobs:

     · a passphrase from a published word list, with the entropy shown
     · a Wi-Fi code a guest can scan instead of typing a password
     · a Markdown table built from spreadsheet cells
     · a text colour checked against WCAG AA and AAA
     · every payment of a loan, and what an extra one saves

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the vendor pages named in each sources block:
   Bitwarden's free generator (works without an account, a passphrase
   mode with dashes, strength and estimated crack time, generated on the
   device) and EFF's dice page (a 7,776-word long list for six words, two
   1,296-word short lists for four, about 2⁷⁷ combinations for six long
   words); QR Code Generator (free static WIFI codes that never expire,
   hidden-network box, WPA/WPA2, WEP or none, 300 characters of plain
   text) and QRCode Monkey (fourteen static types including Wi-Fi, no
   account, no scan limit, error correction up to 30%, PNG, SVG, PDF and
   EPS, images cached for 24 hours); TablesGenerator (paste from a
   spreadsheet, per-column alignment, no merged cells) and the GFM tables
   extension; WebAIM's contrast checker (AA 4.5:1 and 3:1, AAA 7:1 and
   4.5:1, 3:1 for UI components, alpha, an API and a bookmarklet) and
   Coolors' contrast checker (AA and AAA, a colour-blind-friendly mode);
   Calculator.net's amortization calculator (a month table, totals) and
   Bankrate's (a chart and a Schedule tab, extra payments, principal and
   interest only), with NerdWallet's worked example as the measured figure.
   ===================================================================== */
"use strict";

const TENTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "passphrase-generator",
    key: "Bitwarden & EFF",
    title: "Passphrase Generator — EFF Word List, Entropy in Bits, No Sign-Up",
    desc: "Build a passphrase from a published word list, see the entropy it carries and the crack time it implies, and compare Bitwarden's free generator with EFF's own dice instructions.",
    keywords: "diceware passphrase generator, diceware passphrase, correct horse battery staple, eff wordlist passphrase, memorable password generator, word password generator no signup",
    eyebrow: "Alternatives · Passphrases",
    h1: "Six words from a 7,776-word list is about 77 bits, and one thing you can remember",
    lede: "A passphrase trades characters for words: longer, easier to type from memory, and — the part people skip — only as strong as the list it came from and the randomness that picked each word. EFF publishes the lists and the dice method: five dice against 7,776 long words, six words for about 2⁷⁷ combinations, or four dice against a 1,296-word short list when typing matters more. Bitwarden's free generator builds the same thing in the browser with dashes between the words and a crack-time estimate underneath. AutoCat's password generator draws a phrase from the EFF 1,296-word list with the browser's own random source and prints the entropy in bits beside it.",
    badges: ["EFF word list", "Entropy in bits", "Nothing stored"],
    verdictHead: "The words are the easy part. The list and the dice are the security.",
    verdict: [
      "<b>Bitwarden</b> is the most convenient of the three: a free page, no account needed to generate, a passphrase tab with dashes between the words and a strength and crack-time read-out, all computed on the device. An account turns the same page into a vault, which is a different service and a fair one.",
      "<b>EFF</b> is the method rather than a tool — five dice, a printed list, a phrase written on paper. Its argument is worth reading in full: a per-word entropy figure that survives being written down by a human, and the observation that a passphrase's real value is protecting something that never goes online, like a disk-encryption key or a vault's master password.",
      "<b>AutoCat</b> does the arithmetic visibly. A phrase from the 1,296-word short list is drawn with <em>crypto.getRandomValues</em> and the entropy in bits is printed beside it, so four words reads as about 41 bits and six as about 62 — numbers you can compare against the length of a character password before choosing."
    ],
    cols: ["Bitwarden generator", "EFF dice page", "AutoCat password generator"],
    rows: [
      ["How the words are chosen", "Its own list, drawn on your device", "Physical dice against a published list", "The EFF 1,296-word list, drawn with the browser's CSPRNG"],
      ["Words in a phrase", "A count you set, joined by dashes", "Six recommended from the long list", "Yes — a phrase, or 4 to 128 characters"],
      ["Entropy", "Strength and estimated crack time", "About 2⁷⁷ for six long words", "Entropy in bits, with crack-time estimates"],
      ["The list is public", "—", "Yes — one long list and two short ones, as text", "Yes — the EFF short list, 1,296 words"],
      ["Characters as well", "Both modes on the same page", "No — dice only", "Both, on one page"],
      ["Keeping the result", "A free account saves it to a vault", "Write it down; the page says where", "Copy it; nothing is stored"],
      ["Account to use it", "Not needed for the generator", "Not needed", "Never asked"],
      ["Where the phrase is made", "On your device, as the page states", "On the table in front of you", "In your tab — nothing sent"],
      ["Works without a network", "No", "Yes — dice and paper", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Bitwarden and EFF are still the better answer",
    strength: [
      "Bitwarden is where the phrase goes to work. Generating one is free and needs no account, but a free account turns the same site into a vault that remembers it, fills it, and syncs it — which is the difference between a good passphrase and a good passphrase you can use on more than one device. The crack-time estimate is also a useful sanity check on a phrase you invented yourself.",
      "EFF's page is the explanation most passphrase advice is missing: why words beat characters for memorability, what a word list of 7,776 entries buys per word, and why the phrase should be used once and for one purpose. Its printed lists are the only version of this that works with no computer at all, which is exactly the threat model a master password is for."
    ],
    limitsHead: "Where a passphrase is only as good as its source",
    limits: [
      "A word list is a known universe. Anyone attacking a passphrase knows it came from 7,776 words and can count combinations instead of guessing letters, which is why the phrase needs six words rather than four: 7,776⁴ is about 52 bits and 7,776⁶ about 77. The 1,296-word short list is easier to type and weaker per word — four words is about 41 bits, six about 62 — so the shorter list needs the longer phrase.",
      "The other limit is reuse and transcription. A passphrase typed into a web page, a chat window or a shared document is a passphrase that has left the only place it was safe, and one written on a sticky note beside the laptop is a different kind of leak. The pages here make the phrase without storing it; what happens next is the part no generator can control."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The generator, plus the two pages that arrange the rest of the account.",
    tools: [
      ["Random Password Generator", "4 to 128 characters, or a passphrase from the EFF 1,296-word list, with entropy in bits and crack-time estimates.", "Open /dev/password-generator.html"],
      ["Random String Generator", "An API key or a token longer than 32 characters, drawn in the tab rather than on a server.", "Open /dev/password-generator.html"],
      ["UUID & Hash Tool", "v4 and v7 identifiers, and a SHA-256 of the phrase, when you need to prove it without writing it down.", "Open /dev/uuid-hash.html"],
      ["Base64 & URL Encoder", "Encode a phrase for a header or a config file without pasting it into a third-party page.", "Open /dev/base64-url.html"]
    ],
    stepsHead: "A passphrase in three steps",
    steps: [
      ["Choose the list and the length", "Six words from the long list is the recommendation; four from the short list is quicker to type and weaker. The page prints the entropy as you change the count, so the trade is a number rather than a feeling."],
      ["Generate, then read it once out loud", "A phrase you cannot say from memory is a phrase you will write down. If it does not stick after two tries, generate another — the pool is large enough that a rejected phrase costs nothing."],
      ["Practise it before you need it", "Type it twice into a text box that you then close without saving, then set it as the master password. For a wallet or a vault, write the phrase on paper and store it separately from the device it protects."]
    ],
    stripTitle: "autocat · passphrase · what leaves the tab",
    strip: [
      ["Phrase sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Word list", "EFF short list, 1,296 words", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Passphrases: the questions that come up",
    faq: [
      ["How many words should a passphrase have?", "Six from EFF's long list is the published recommendation, and it is about 77 bits. Four words from a 1,296-word short list is about 41 bits, which is fine for a device you carry and thin for a vault that guards everything else. The number that matters is the combinations, not the character count."],
      ["Are dice better than a computer's random numbers?", "For a phrase made on a machine you trust, a CSPRNG is at least as good as dice and much faster. Dice exist for the case where you do not trust the machine — a hosted generator could log what it made, and a compromised browser could too. Physical dice remove that question entirely at the cost of ten minutes."],
      ["Why 1,296 words and not 7,776?", "Because 1,296 is 6⁴: four six-sided dice give a number from 1 to 1,296, so every word is one dice roll and the list fits on a page. The long list uses five dice and 7,776 words, which is more entropy per word and harder to type. Both are published by EFF as text files."],
      ["Can I use a passphrase as a wallet seed or a master password?", "It is the right shape for it — long, memorable, never typed into a website — but only if it was generated on a device you trust and never stored digitally. For a hardware wallet, the phrase is usually the device's own recovery words rather than one of these; use this page's phrase for the password that protects the backup."],
      ["What happens if I forget the phrase?", "It is gone. There is no reset and no recovery question, which is the property that makes it worth using. Paper in a drawer separate from the device is the standard answer; a password manager that holds it is the other, with the phrase for that manager kept on paper."],
      ["Is it safe to generate a phrase in a web page?", "The page draws the words with the browser's own cryptographic random source and sends nothing — which you can check in the network panel while you press the button. The trust that remains is in the script itself having loaded what it claims; that is why the tool is a static file on this site rather than a third-party widget."]
    ],
    sources: [
      ["Bitwarden — free password and passphrase generator: no account to generate, dashes between words, strength and crack time", "https://bitwarden.com/password-generator/"],
      ["EFF — dice-generated passphrases: the 7,776-word long list, the 1,296-word short lists, and about 2⁷⁷ for six words", "https://www.eff.org/dice"],
      ["EFF — the short word list used by AutoCat's generator (1,296 words, four dice)", "https://eff.org/files/2016/09/08/eff_short_wordlist_1.txt"],
      ["AutoCat — Random Password Generator (the tool this page links)", "https://autocatsol.com/dev/password-generator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on how many phrases can be generated, so no cap is claimed here; the entropy figures are EFF's own for its lists. AutoCat's column describes the password generator on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wifi-qr-code-generator",
    key: "QR Code Generator & QRCode Monkey",
    title: "Wi-Fi QR Code Generator — Guest Network, Free, Never Expires",
    desc: "Make a static Wi-Fi QR code that joins a guest to your network without the password being typed, beside QR Code Generator's free WIFI type and QRCode Monkey's, and see what the code really contains.",
    keywords: "wi-fi qr code for guests, guest wifi qr code, share wifi password qr, wifi qr code free no signup, wpa2 qr code, qr code for wifi network",
    eyebrow: "Alternatives · Wi-Fi QR",
    h1: "The code holds the password — which is the point, and the risk",
    lede: "A Wi-Fi QR code is a sentence in a format phones already know: <em>WIFI:T:WPA;S:MyNetwork;P:thepassword;H:true;;</em>. Scan it and the phone offers to join; there is no app in the middle and nothing to subscribe to. QR Code Generator keeps the WIFI type on its free static tier, prints the payload fields on the page and lets you tick a hidden network; QRCode Monkey makes the same code with fourteen static types, error correction up to 30% and PNG, SVG, PDF and EPS downloads. AutoCat's QR generator builds the Wi-Fi payload in the tab with the same fields, four error-correction levels and a PNG or SVG download.",
    badges: ["Static code", "Four EC levels", "Nothing uploaded"],
    verdictHead: "Every one of these makes a code that works forever. The password inside it is the thing to think about.",
    verdict: [
      "<b>QR Code Generator</b> is the most explicit about the payload: its Wi-Fi page names T, S, P and H, explains WPA/WPA2 against WEP and none, and points out that a hidden network needs the H flag. The static WIFI code is free and never expires; the branded, trackable version is a paid product, and the page is honest that it is a different one.",
      "<b>QRCode Monkey</b> is the better-looking free output: fourteen static content types including Wi-Fi, a 30% error-correction ceiling so a logo can cover part of the pattern, and vector files at no cost. Its FAQ is also unusually plain that images are cached on the server for 24 hours and that the codes themselves never expire.",
      "<b>AutoCat</b> keeps the payload visible while you build it and gives the four standard error-correction levels, L to H, with automatic version selection up to version 40. The Wi-Fi fields sit beside the text, URL, email, SMS and vCard types, so a café's table card and a menu link come out of the same page."
    ],
    cols: ["QR Code Generator (free)", "QRCode Monkey", "AutoCat QR generator"],
    rows: [
      ["Wi-Fi payload on the free tier", "Yes — one of eight free static types", "Yes — one of fourteen", "Yes"],
      ["Does the code expire", "No — static codes are yours forever", "No — static, with no scan limit", "No — the password is inside the image"],
      ["Editing after printing", "Only on the paid, dynamic product", "No", "No — generate a new code"],
      ["Hidden network", "A tick box that sets the H flag", "—", "—"],
      ["Security types", "WPA/WPA2, WEP or none", "—", "WPA/WPA2, WEP or none"],
      ["Error correction", "—", "Up to 30%, level H", "L, M, Q and H"],
      ["Download formats", "PNG, with colours and frames", "PNG, SVG, PDF and EPS", "PNG and SVG"],
      ["Where your network details go", "Their page, which serves the image", "Their page; images cached on the server for 24 hours", "Your tab — the payload is never sent"],
      ["Account", "Not required for a static code", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where QR Code Generator and QRCode Monkey are still the better tool",
    strength: [
      "QR Code Generator's guidance is the part worth reading before printing: which security type to pick, what happens with a hidden SSID, why the network name must match the router exactly, and where a code is useful — a rental flat, a café table, a waiting room. Its branding and scan tracking are a paid product, and for a menu that changes weekly that product is genuinely useful.",
      "QRCode Monkey's output is better for print: vector files at no charge, error correction at level H so a logo can cover up to 30% of the pattern, and a statement that the generated codes never expire and carry no scan limit. For a card that goes on a wall and stays there, that is the right combination."
    ],
    limitsHead: "What a Wi-Fi code cannot keep secret",
    limits: [
      "Anyone who photographs the code has the password. That is not a flaw in the generator; it is what the format means. A code on a café table is a public password with a nicer interface, so the network it joins should be the guest network with client isolation, a bandwidth rule and a password you are willing to change — and the change is the only revocation a static code allows.",
      "The other trap is the dynamic code. A code that points at a short link can be edited and tracked, and it also stops working when the subscription does; a Wi-Fi code has no reason to go through a redirect at all. If a generator requires an account to keep a Wi-Fi code alive, the thing being rented is a password the phone could have read from the print."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The Wi-Fi code, plus the other payloads a venue usually needs next.",
    tools: [
      ["QR Code Generator", "Text, URL, Wi-Fi, email, SMS and vCard payloads at four error-correction levels, as PNG or SVG.", "Open /dev/qr-generator.html"],
      ["vCard QR", "A contact card inside the code — the same table card, without the password in it.", "Open /dev/qr-generator.html"],
      ["UTM Builder", "Put the campaign tags on the link before it becomes a code, so the scans can be counted later.", "Open /dev/utm-builder.html"],
      ["Base58 Converter", "A Solana address into a QR payload, when the code is for a wallet rather than a network.", "Open /dev/base58.html"]
    ],
    stepsHead: "A guest Wi-Fi code in three steps",
    steps: [
      ["Type the network name exactly", "The SSID is case-sensitive and must match the router, including spaces. A code with one wrong character fails at the scan with a phone that says the network cannot be found."],
      ["Set the security type and the password", "WPA/WPA2 is the default on almost every router; WEP only if the router is old; none for an open network, where the code carries no password at all. Tick the hidden box if the SSID is not broadcast."],
      ["Choose the level and the file", "Level L is the smallest pattern and the most delicate; H survives a scuff or a logo over part of the code. Download the SVG for print and the PNG for a screen, then scan the finished file with a phone before it goes on the wall."]
    ],
    stripTitle: "autocat · wi-fi code · what leaves the tab",
    strip: [
      ["Network name and password sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Code stored between visits", "nothing", "ok"],
      ["The code expires", "no — static", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Wi-Fi codes: the questions that come up",
    faq: [
      ["Does the guest need an app to scan it?", "No. Modern iPhone and Android camera apps read the WIFI: payload directly and offer to join the network — iOS from 11 and Android from 10. An older phone needs a scanner app. The code is not a link, so nothing opens in a browser."],
      ["Can someone read the password out of the code?", "Yes. Decode the pattern — any scanner or a library in a few lines — and the SSID and password are plain text in it. Treat a Wi-Fi code on a wall as a password printed on a wall: fine for the guest network, not fine for the one your printer and your NAS are on."],
      ["The password changed. Do I need a new code?", "Yes. A static code contains the old password and cannot be edited, so a new one has to be generated and printed. This is also why the guest network should have a password you are happy to change twice a year."],
      ["What does the H flag do?", "It marks the network as hidden, so the phone connects to an SSID that is not broadcasting. Most home networks are not hidden; the box matters when the router's SSID has been turned off, which is a setting people sometimes use thinking it hides the network from attackers."],
      ["Why did a code from another site stop working?", "Because it was dynamic — the image held a short link to the generator's server, and the server stopped answering or the trial ended. A static code has no server in the middle. If a print fails after a year and nobody changed the router, that is the usual explanation."],
      ["Can I use one code for two networks?", "No — one code carries one SSID and one password. Put a second code beside it, or make the one network a guest network that all your visitors share, which is the arrangement most cafés settle on."]
    ],
    sources: [
      ["QR Code Generator — Wi-Fi QR codes: free static codes, the T/S/P/H payload, hidden networks, WPA/WPA2, WEP or none", "https://www.qr-code-generator.com/solutions/wifi-qr-code/"],
      ["QRCode Monkey — fourteen static content types including Wi-Fi, 30% error correction, vector downloads, images cached 24 hours", "https://www.qrcode-monkey.com/"],
      ["AutoCat — QR Code Generator (the tool this page links)", "https://autocatsol.com/dev/qr-generator.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of static codes, so no cap is claimed here; QR Code Generator's free tier is limited to its static types, which the page lists. AutoCat's column describes the QR generator on this site, which is free, needs no account and sends nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "markdown-table-generator",
    key: "TablesGenerator & TableConvert",
    title: "Markdown Table Generator — Paste a Spreadsheet, Copy GFM Syntax",
    desc: "Turn spreadsheet cells into a GitHub-flavoured Markdown table with the pipes and the alignment row right, and compare TablesGenerator's editor with TableConvert's 30+ formats.",
    keywords: "markdown table generator, gfm table, markdown table from excel, pipe table generator, markdown table alignment, table to markdown converter",
    eyebrow: "Alternatives · Markdown tables",
    h1: "A Markdown table is one blank line and one escaped pipe away from plain text",
    lede: "Markdown has no table element, so a table is a paragraph of pipes with a second row of dashes that sets the alignment. Get the dash count wrong and GitHub renders the file as text; leave a pipe inside a cell unescaped and the row gains a column. TablesGenerator takes a paste straight from Excel or Sheets and writes the GFM syntax back, with alignment per column and an import for CSV and .xlsx; TableConvert does the same inside a table editor that also exports 30+ formats. AutoCat's Markdown preview renders the table as you paste it, so a broken dash row is visible before the commit rather than after the push.",
    badges: ["GFM syntax", "Alignment columns", "Live preview"],
    verdictHead: "Generating the syntax is easy. Checking it is the job, and a preview is the cheapest check.",
    verdict: [
      "<b>TablesGenerator</b> is the paste-first option: cells from a spreadsheet land in a grid, columns align with a click, and the code below updates as you type. Its guide is also the clearest on the two rules that break tables — the blank line before, and the pipe that is not escaped.",
      "<b>TableConvert</b> treats the table as data: paste from Excel, edit rows in the browser with dedupe and sorting, and export to Markdown, HTML, SQL, LaTeX or one of thirty other formats. Files up to 10 MB open without a registration.",
      "<b>AutoCat</b> is the check rather than the builder. Paste the finished Markdown and the table renders with GFM rules — alignment read from the colons, raw HTML escaped, images left as links — so a table that would fail on GitHub fails here first."
    ],
    cols: ["TablesGenerator", "TableConvert", "AutoCat markdown preview"],
    rows: [
      ["Paste from Excel or Sheets", "Yes — the grid grows to fit", "Yes, or upload a file", "Paste the Markdown and read it rendered"],
      ["Alignment", "Per column, written as colons in the dash row", "Per column", "Read from the colons and previewed"],
      ["Alignments it writes", "3 — left, centre, right", "3", "3, read from the colons"],
      ["Cells in a row", "Same count in every row, checked", "Same count", "1 extra pipe ends the table, and the preview shows it"],
      ["Merged cells", "No — Markdown has none", "No", "No"],
      ["Line breaks inside a cell", "Only with an explicit break, which the page offers", "—", "GFM treats a newline as a space"],
      ["Import CSV or .xlsx", "Yes, both, or drop the file on the grid", "Yes, up to 10 MB", "—"],
      ["Export beyond Markdown", "HTML, LaTeX, CSV and text tables", "30+ formats", "HTML, or the whole page as a file"],
      ["Editing an existing table", "Paste the code back into File → Paste table data", "Paste the code into the editor", "Paste it and edit the source beside the preview"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where TablesGenerator and TableConvert are still the better tool",
    strength: [
      "TablesGenerator's editor is built for a spreadsheet paste and nothing else, which is why it is quick: every cell you copy lands in the right place, columns align with a click, and the Markdown appears underneath as you work. Its import reads .csv and .xlsx files and its other generators take the same table to HTML, LaTeX or a fixed-width text table without retyping.",
      "TableConvert's advantage is what happens after the table exists. Its editor removes duplicates, transposes, sorts and regex-replaces, and its export list covers the formats a documentation team actually needs — Markdown for the repo, HTML for the site, SQL for the fixture. The 10 MB limit is generous for a table a person pasted."
    ],
    limitsHead: "Where Markdown tables give up",
    limits: [
      "A GFM table cannot merge cells, cannot hold several paragraphs, and cannot nest. A cell with a line break collapses to a space unless the break is written as markup, and a table with one long column will scroll sideways on a narrow screen instead of wrapping. Those are not bugs in the generator; they are the limits of the syntax, and a page that pretends otherwise produces a table that looks right in a preview and wrong on a phone.",
      "The other limit is where the table is going. GitHub, GitLab and Reddit render GFM tables; Discord, Slack, WhatsApp and Telegram do not, and show the pipe characters as lines of text. Pasting a table into a chat window is the most common way a finished Markdown table disappoints, and the fix is a code block around a plain-text table rather than a Markdown one."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The preview, plus the two pages that finish a document.",
    tools: [
      ["Markdown Preview", "GitHub-style tables rendered beside the source, raw HTML escaped, images left as links, and the HTML copied or downloaded.", "Open /dev/markdown-preview.html"],
      ["Markdown to HTML", "The whole page with the table in it, exported as a file rather than a preview.", "Open /dev/markdown-preview.html"],
      ["Word Counter", "How much of a README the table is, and whether the post still fits a limit.", "Open /dev/word-counter.html"],
      ["Diff Checker", "Two versions of the table, line by line, when a column moved between drafts.", "Open /dev/diff-checker.html"]
    ],
    stepsHead: "A Markdown table in three steps",
    steps: [
      ["Copy the cells", "Select the range in Excel, Sheets or a web page and paste it into the grid; the columns come across as columns rather than as one line of tabs. A CSV or .xlsx can be imported instead."],
      ["Align the columns", "Choose left, centre or right per column. The generator writes the colons into the dash row — :--- left, :---: centre, ---: right — and a column without them is left-aligned by default."],
      ["Paste it somewhere that renders Markdown", "Put an empty line before the table, check that every row has the same number of pipes, and look at it in the preview before the commit. A table that is one dash short shows as a paragraph, which is the failure this step exists to catch."]
    ],
    stripTitle: "autocat · markdown table · what leaves the tab",
    strip: [
      ["Markdown sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Document kept between visits", "nothing", "ok"],
      ["Raw HTML in the source", "escaped, never rendered", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Markdown tables: the questions that come up",
    faq: [
      ["Why is my table showing as plain text?", "Three usual reasons: there is no line of dashes under the header, the dash row has a different number of cells from the header, or there is no blank line before the table. GitHub forgives the last one; most other processors do not. Paste the table into a preview and the mistake is usually visible in the first line."],
      ["How do I put a pipe character inside a cell?", "Escape it as \\| so the parser does not read it as a column break. A generator does this for you; a hand-written table usually does not, and the row quietly gains a column. The same applies to a backtick inside a code span, which needs a double backtick around it."],
      ["Can a Markdown table have a line break in a cell?", "Not natively — a newline ends the row. GFM renders <br> as a break, and some generators write it for you, but the source becomes markup inside a table, which is a trade. A bulleted list, a sub-table or a paragraph above the table is usually the better answer."],
      ["Why can't I merge cells?", "Because the syntax has no place to say so. Every row is a fixed set of cells, and there is no span attribute. A merged cell has to become an HTML table, which GitHub also renders, or a repeated value in each row — and the second is what most documentation settles on."],
      ["Do tables work in Discord, Slack or Telegram?", "No. Those clients do not render Markdown tables and show the pipes as text. A fixed-width table inside a code block is the usual substitute, and a screenshot is what people send when the table has to look like a table."],
      ["How do I turn a table from a chat answer into Markdown?", "Paste it into the generator's grid if the pipes are already there, or into the preview if you want to see whether it renders. The common failure is a missing dash row, because chat clients often return a table without one."]
    ],
    sources: [
      ["TablesGenerator — Markdown tables: paste from a spreadsheet, alignment per column, no merged cells, CSV and .xlsx import", "https://www.tablesgenerator.com/markdown_tables"],
      ["GitHub Flavored Markdown — the tables extension: the syntax, the dash row and what a cell cannot contain", "https://github.github.com/gfm/#tables-extension-"],
      ["TableConvert — the table editor and its 30+ export formats, free with files up to 10 MB", "https://tableconvert.com/"],
      ["AutoCat — Markdown Preview (the tool this page links)", "https://autocatsol.com/dev/markdown-preview.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of tables, so no cap is claimed here; TableConvert's 10 MB file limit is the figure its own page states. AutoCat's column describes the Markdown preview on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wcag-contrast-checker",
    key: "WebAIM & Coolors",
    title: "WCAG Contrast Checker — 4.5:1 for Text, 3:1 for Large, In the Tab",
    desc: "Check a text and background pair against WCAG AA and AAA, with the ratio computed and the large-text thresholds named, beside WebAIM's contrast checker and Coolors' colour tool.",
    keywords: "wcag aa aaa contrast checker, contrast ratio calculator, aa aaa contrast, 4.5:1 contrast, accessible text colour, colour contrast checker no signup",
    eyebrow: "Alternatives · Contrast",
    h1: "4.5:1 is the line for body text — 3:1 is the line for the headline above it",
    lede: "The rule is short and most designs still miss it: WCAG AA asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text, and AAA asks for 7:1 and 4.5:1. Large means 18 point (about 24 pixels) or 14 point bold (about 18.66 pixels), which is the part people get wrong — a 16-pixel heading is normal text and needs the 4.5. WebAIM's checker prints both verdicts for both sizes, with an API and a bookmarklet; Coolors' does the same for a pair you pick and adds a colour-blind-friendly mode. AutoCat's colour converter computes the ratio beside its WCAG verdict and previews the pair at body and heading sizes.",
    badges: ["AA and AAA", "Ratio computed", "Nothing stored"],
    verdictHead: "The formula is the same everywhere. The value is in seeing the ratio next to the text it will be used on.",
    verdict: [
      "<b>WebAIM</b> is the reference implementation people link to: foreground and background, normal and large text, AA and AAA verdicts, a transparency value with a lightness slider, and the WCAG 2.1 note that graphics and form borders need 3:1. A permalink with <em>&amp;api</em> returns the ratio as JSON, and a bookmarklet samples colours from any page.",
      "<b>Coolors</b> is the faster of the two for trying pairs: a foreground and a background, the ratio, the AA and AAA thresholds stated in a sentence, and a colour-blind-friendly mode for checking what the pair looks like to a reader who does not see it the way you do.",
      "<b>AutoCat</b> puts the ratio on the same card as the colour conversion — HEX, RGB and HSL both ways, an alpha channel over a checkerboard, and a preview at body and heading sizes — so the colour you are choosing and the verdict on it are one screen rather than two."
    ],
    cols: ["WebAIM contrast checker", "Coolors contrast checker", "AutoCat colour converter"],
    rows: [
      ["The ratio", "Computed for the pair you enter", "Computed for the pair you enter", "Computed beside the verdict"],
      ["AA verdicts", "Normal and large text, separately", "Normal text at 4.5:1", "AA and AAA on the same card"],
      ["AAA verdicts", "7:1 for normal, 4.5:1 for large", "7:1 for normal text", "Yes"],
      ["UI components at 3:1", "Named as a WCAG 2.1 rule", "—", "—"],
      ["Alpha and transparency", "An alpha value, with a lightness slider", "—", "An alpha channel over a checkerboard"],
      ["Preview on text", "Two sample lines, normal and large", "—", "Body and heading sizes"],
      ["Colour-blind check", "Links a separate WAVE report", "A colour-blind-friendly mode", "—"],
      ["API or bookmarklet", "Both — &api returns JSON, and a bookmarklet samples the page", "—", "—"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where WebAIM and Coolors are still the better tool",
    strength: [
      "WebAIM's page is the one to send to a colleague who asks why the grey looks fine and fails. It names the thresholds, defines large text in points and pixels, shows the formula's inputs and lets you shift lightness until the pair passes — and its API means a build can check a palette rather than a person checking one pair at a time. The eyedropper and the bookmarklet close the gap between a screenshot and a hex value.",
      "Coolors' strength is the speed of trying: paste two hexes, read the ratio, swap one, read it again. The colour-blind-friendly mode is the piece most contrast tools leave out, and it answers the question a ratio cannot — whether the two colours still look different once the difference in hue is gone."
    ],
    limitsHead: "What a passing ratio does not prove",
    limits: [
      "A ratio is one rule among many. Text that passes 4.5:1 can still be unreadable at 11 pixels with wide tracking on a phone in sunlight; a link distinguished only by colour fails a different success criterion at any ratio; focus states, motion, zoom and language are all accessibility questions a contrast checker cannot see. Passing AA on contrast is the beginning of the audit, not the end of it.",
      "The other limit is what the ratio is measured against. Text over a photograph, a gradient or a translucent panel has no single background colour, and the ratio computed against the average of a busy image is a polite fiction. Measure the worst pixel, or put the text on a solid panel."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The colour conversion and the verdict, plus the two pages a palette goes to next.",
    tools: [
      ["Colour Converter", "HEX, RGB and HSL both ways, alpha over a checkerboard, WCAG AA and AAA ratios and a body-size preview.", "Open /dev/color-converter.html"],
      ["Colour Shades", "An eleven-step tint and shade ladder from one hex, each step with its own verdict.", "Open /dev/color-converter.html"],
      ["Percentage Calculator", "How much lighter a tint is, when the fix has to be a percentage rather than a guess.", "Open /dev/percentage-calculator.html"],
      ["Image Compressor", "The screenshot that goes into the report, small enough to attach.", "Open /dev/image-compressor.html"]
    ],
    stepsHead: "A contrast check in three steps",
    steps: [
      ["Enter the pair", "The text colour and the background, as hex, RGB or HSL — the converter accepts all three, and a CSS colour name. If the text sits on a panel, use the panel's colour and not the page's."],
      ["Read both verdicts, not one", "The card gives AA and AAA separately, because a design can pass the first and fail the second. Large text is judged against 3:1 and 1.5:1 lower, so a heading can pass while the paragraph under it does not."],
      ["Fix the darker end", "Move the text colour rather than the background when the background is brand-locked, and darken in small steps until the ratio clears the threshold by a margin. A pair that passes at 4.6 fails the moment someone lightens it by a hair."]
    ],
    stripTitle: "autocat · contrast · what leaves the tab",
    strip: [
      ["Colour values sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Palette stored between visits", "nothing", "ok"],
      ["Thresholds", "WCAG AA and AAA, stated", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Contrast and WCAG: the questions that come up",
    faq: [
      ["What contrast ratio do I need?", "4.5:1 for normal text and 3:1 for large text at AA; 7:1 and 4.5:1 at AAA. WCAG 2.1 adds 3:1 for graphical objects and user-interface components, which covers form borders, icons and focus indicators. A ratio of 21:1 is black on white, the maximum."],
      ["What counts as large text for WCAG?", "18 point, which is about 24 pixels, or 14 point bold, about 18.66 pixels. A 20-pixel heading that is not bold is normal text and needs 4.5:1, which is the mistake that turns a design that looks accessible into one that fails on a heading."],
      ["How is the ratio calculated?", "From relative luminance: each channel is linearised, weighted 0.2126 red, 0.7152 green and 0.0722 blue, and the ratio is (L1 + 0.05) / (L2 + 0.05) with the lighter colour on top. That is why green is worth so much more than blue in the sum, and why two colours that look equally bright to you can measure very differently."],
      ["Is failing contrast illegal?", "WCAG is a standard rather than a statute, but several laws point at it — the ADA in the United States through case law, the European Accessibility Act and EN 301 549, and public-sector procurement rules in many countries. A contrast failure is the most commonly cited accessibility defect in audits, which makes it the cheapest one to fix before someone else finds it."],
      ["Why does my brand colour fail on white?", "Because a saturated brand colour is usually chosen to be noticed rather than to be read. The fix is normally a darker variant for text and the original for fills: the same hue, enough luminance difference to clear 4.5:1, and a shade ladder generated from the brand colour is the quickest way to find it."],
      ["Does a contrast checker check images and photographs?", "No. Text over a photograph has no single background, and the ratio depends on the worst pixel behind each letter. Either measure the darkest part of the image behind the text, or put the text on a solid or heavily blurred panel so a single ratio is meaningful."]
    ],
    sources: [
      ["WebAIM — Contrast Checker: AA and AAA for normal and large text, 3:1 for UI components, alpha, an API and a bookmarklet", "https://webaim.org/resources/contrastchecker/"],
      ["Coolors — Colour Contrast Checker: the AA and AAA thresholds and a colour-blind-friendly mode", "https://coolors.co/contrast-checker"],
      ["W3C — Understanding WCAG 2.1, contrast (minimum): the 4.5:1 and 3:1 rule and the definition of large text", "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html"],
      ["AutoCat — Colour Converter (the tool this page links)", "https://autocatsol.com/dev/color-converter.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026. Neither prints a limit on the number of checks, so no cap is claimed here; the thresholds quoted are the working draft of the standard rather than a vendor claim. AutoCat's column describes the colour converter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "amortization-schedule-calculator",
    key: "Calculator.net & Bankrate",
    title: "Amortization Schedule Calculator — Every Payment, and What Extra Buys",
    desc: "See each payment split into interest and principal, the balance after it and what an extra payment saves, beside Calculator.net's amortization table and Bankrate's calculator.",
    keywords: "amortization schedule table, mortgage amortization table, loan amortization calculator, principal and interest breakdown, extra payment amortization, amortization csv",
    eyebrow: "Alternatives · Amortization",
    h1: "The payment never changes; what it buys changes every month",
    lede: "On a fixed-rate loan the payment is the same for thirty years, and almost nothing else is. NerdWallet's own worked example says it plainly: $300,000 at 6.5% over 30 years is $1,896 a month, and the first payment sends $271 to the principal and $1,625 to interest; ten years in, the split is $519 and $1,378. Calculator.net prints the whole schedule with the totals underneath, Bankrate puts it behind a chart and a Schedule tab and adds extra payments, and AutoCat's loan calculator writes the schedule month by month in fixed-payment or equal-principal form, with an extra payment and a CSV download.",
    badges: ["Month by month", "Extra payments", "CSV download"],
    verdictHead: "All three show the same table. What differs is which questions the page expects you to ask next.",
    verdict: [
      "<b>Calculator.net</b> is the plainest and the longest: a table with interest, principal and ending balance for every month, the total of every payment and the total interest beneath it, and the same page for a mortgage, a car loan or a personal loan without a product being sold. Save or print the page and the schedule is the artefact.",
      "<b>Bankrate</b> adds the two things people look for: a chart of principal against interest over time, and a Schedule tab with the month-by-month view, plus an optional extra payment and the interest it saves. It is explicit that property taxes and insurance are not in the figure, which is the number most mortgage calculators quietly inflate.",
      "<b>AutoCat</b> puts both repayment methods side by side — the fixed payment everyone has, and equal principal, where the payment falls every month — with extra-payment savings, an optional first payment date, the payoff date, and a CSV of the whole schedule rather than a screenshot of it."
    ],
    cols: ["Calculator.net amortization", "Bankrate amortization", "AutoCat loan calculator"],
    rows: [
      ["The schedule", "Interest, principal and balance for every month", "A chart plus a Schedule tab", "Interest, principal and balance, fixed or equal principal"],
      ["A 30-year example", "$200,000 at 6% is $1,687.71 for 180 payments", "Your own amount and rate — no worked figure on the page", "$300,000 at 6.5% is $1,896.20 by the same formula"],
      ["The term", "10, 15, 20 or 30 years, or your own", "A term in years", "Any term, in months or years"],
      ["Totals", "Total of every payment and total interest — $103,788.46 on its example", "Principal and interest over the term", "Monthly payment, total interest and total paid"],
      ["Extra payments", "A separate extra-payment calculator", "An optional extra payment, with the saving", "An extra monthly payment and what it saves"],
      ["The other method", "Equal principal on a sibling page", "—", "Both methods on the same page"],
      ["Taxes, insurance and PMI", "Not included", "Explicitly not included", "Not included — principal and interest only"],
      ["Download", "Print or save the page", "—", "CSV of the whole schedule"],
      ["Start date", "—", "A loan start date", "An optional first payment date, and the payoff date"],
      ["An adjustable rate", "—", "Not supported, and says so", "—"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Calculator.net and Bankrate are still the better tool",
    strength: [
      "Calculator.net's page is a table and nothing else, which is what a schedule should be: every month on one page, the totals at the bottom, and the same arithmetic whether the loan is a mortgage or a used car. Print it and you have the document a lender will ask for, without an account or a rate quoted at you.",
      "Bankrate's chart answers the question the table makes you work for: how long the interest dominates. The extra-payment field and its saving sit beside it, and the page states that escrow is outside the calculation — a caveat that matters, because a real mortgage payment is the principal and interest figure plus whatever the county and the insurer take."
    ],
    limitsHead: "What a schedule leaves out",
    limits: [
      "A schedule is a model of a loan, not a statement of one. It leaves out escrow for taxes and insurance, mortgage insurance while the loan-to-value is high, origination fees, and any change in rate. It also assumes the payment is made on the first of every month, that no payment is late, and that an extra payment goes to principal rather than to the next instalment — the last of which is a lender's setting, not a calculator's.",
      "The other limit is rounding. Two calculators can differ by a few cents on every payment and by tens of dollars over thirty years, because one rounds the rate monthly and the other does not. Neither is wrong; the lender's own schedule is the one that binds, and comparing a calculated total to a statement to the cent is a way to find that difference rather than an error."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The schedule, plus the two questions that follow a loan.",
    tools: [
      ["Loan Calculator", "Fixed-payment and equal-principal schedules, the month table, extra payments, a payoff date and a CSV download.", "Open /dev/loan-calculator.html"],
      ["Loan Payoff", "What an extra payment buys back in months and in interest, on its own card.", "Open /dev/loan-calculator.html"],
      ["Compound Interest Calculator", "The same compounding from the other side — what a monthly deposit becomes instead of what a loan costs.", "Open /dev/compound-interest-calculator.html"],
      ["Percentage Calculator", "The rate as a share of the payment, and what a 0.5-point reduction is worth.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A schedule in three steps",
    steps: [
      ["Enter the amount, the rate and the term", "The rate is annual and the payment monthly, so a 6.5% loan is 0.5417% a month. The page shows the payment first, before the table, so an obvious input error stops there."],
      ["Choose the method", "Fixed payment is what almost every mortgage is; equal principal sends the same principal every month and a falling total, which costs less interest and more at the start. The two tables side by side are the point of the page."],
      ["Add the extra, then take the CSV", "An extra payment applied to principal shortens the term and cuts the interest, and the page names both. Download the CSV when the schedule has to be checked in a spreadsheet or shown to somebody."]
    ],
    stripTitle: "autocat · amortization · what leaves the tab",
    strip: [
      ["Loan figures sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Schedule kept between visits", "nothing", "ok"],
      ["Escrow, taxes and PMI", "not included — stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Amortization: the questions that come up",
    faq: [
      ["Why is almost all of my first payment interest?", "Because interest is charged on the balance that is still there, and at the start that balance is the whole loan. On $300,000 at 6.5%, one month's interest is about $1,625, and the payment is $1,896 — so $271 goes to the principal. Each month the balance is a little smaller and the interest a little less, which is why the split crosses over in the second half of the term."],
      ["What is the difference between a fixed payment and equal principal?", "A fixed payment keeps the total the same and lets the split change. Equal principal sends the same amount of principal every month, so the total starts higher and falls; it costs less interest over the term and is harder in the first years. Korean and some European mortgages use the second more often than American ones do."],
      ["What does an extra payment actually save?", "The interest on every future month the loan no longer exists, which is why the saving is larger the earlier it is made. On a 30-year loan the first years carry most of the interest, so an extra payment in year two is worth several times one in year twenty-five. The calculator shows the months removed and the interest not paid."],
      ["Should I pay weekly or fortnightly instead?", "It is the same trick in different clothes: a fortnightly payment of half the month's amount is 26 half-payments, which is 13 full ones a year instead of 12. The saving comes from the extra payment, not from the frequency, and a lender may charge for changing the schedule. Compare it against one extra monthly payment a year."],
      ["Why do two calculators disagree on the total interest?", "Rounding, and the day the first payment falls. A rate rounded to 0.5417% a month and one kept at full precision drift apart by cents per payment, and a schedule that starts in the middle of a month has a short first period. Over thirty years those cents become dollars; against a lender's statement, the statement is right."],
      ["Does the schedule include my property tax and insurance?", "No. It covers principal and interest only, which is the part that amortizes. Taxes and insurance sit in escrow, change every year, and do not reduce the balance — so a real monthly payment is the figure here plus those, and a budget built on the schedule alone will be short."]
    ],
    sources: [
      ["Calculator.net — Amortization Calculator: the month table, the total of every payment and the total interest", "https://www.calculator.net/amortization-calculator.html"],
      ["Bankrate — Amortization Calculator: a chart, a Schedule tab, extra payments, and the escrow caveat", "https://www.bankrate.com/mortgages/amortization-calculator/"],
      ["NerdWallet — Mortgage Amortization Calculator: $300,000 at 6.5% over 30 years, the first payment's split and the split at year ten", "https://www.nerdwallet.com/mortgages/calculators/amortization"],
      ["AutoCat — Loan Calculator (the tool this page links)", "https://autocatsol.com/dev/loan-calculator.html"]
    ],
    finePrint: "All three competitor pages were read on 12 December 2026. None of them prints a limit on the number of calculations, so no cap is claimed here; the $1,896 payment and the $271 / $1,625 split are NerdWallet's own worked example. AutoCat's column describes the loan calculator on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { TENTH_B };
