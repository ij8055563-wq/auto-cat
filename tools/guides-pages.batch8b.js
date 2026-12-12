/* ---------- guides 36 to 39 ---------- */

const GUIDES8B = [
  /* ==================================================================
     36 · Password entropy
     ================================================================== */
  {
    slug: "password-entropy-and-passphrases",
    key: "Password entropy",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Measure a password", "Entropy in bits, not vibes"],
    title: "Password Entropy in Bits: Why Length Beats Cleverness",
    desc: "What a password's strength really measures: bits of entropy, the four-character-alphabet arithmetic, why a six-word passphrase is easier to remember, and what a hash's speed changes.",
    keywords: "password entropy bits, strong password generator, diceware passphrase, eff wordlist, password strength measure, salted hash attack speed, passphrase vs password",
    eyebrow: "Guide 36 · Account security",
    h1: "Password entropy in bits, and why length beats cleverness",
    lede: "A password is only as strong as the number of possibilities the person who made it chose from. That number can be counted, and once it is a number you can compare two passwords instead of arguing about which one looks safer.",
    badges: ["Entropy in bits", "Local generation", "EFF wordlist", "Free", "176 tools · $0"],
    quick: {
      head: "Count the possibilities, then double-check how fast they can be tried",
      lines: [
        "<b>Bits are the base-2 logarithm of the choices.</b> Every bit doubles the work, so 20 characters from all four sets (about 129 bits) is not twice as good as 10 (about 60), it is 2 to the 69 times as good.",
        "<b>Cleverness is a pattern.</b> A word with an exclamation mark and a year is a few thousand options, and a dictionary attack walks through them while you read this sentence.",
        "<b>Memory changes the shape, not the maths.</b> Six words from a 1,296-word list carry about 62 bits and survive being typed on a phone; a random string of the same strength does not.",
        "<b>The hash decides how fast the guessing is.</b> A fast unsalted hash exposes the whole keyspace; a slow memory-hard one turns the same password into a different problem."
      ]
    },
    sections: [
      {
        h2: "What the number measures",
        blocks: [
          { p: "If a generator picks a password uniformly from a set of possibilities, the strength is exactly the size of that set: <code>alphabet ^ length</code>. Expressed in bits it is <code>length × log2(alphabet)</code>, which is why a longer password is not a marginal improvement but a multiplying one. Twenty characters drawn from a pool of 88 gives about 10 to the 39 possibilities; sixteen characters from the same pool gives roughly 10 to the 31 — the four extra characters are a factor of 10 to the 8, not a rounding." },
          { table: {
            head: ["Alphabet", "Bits per character", "16 characters", "20 characters"],
            rows: [
              ["26 lowercase", "4.70", "about 75 bits", "about 94 bits"],
              ["52 letters", "5.70", "about 91 bits", "about 114 bits"],
              ["62 letters and digits", "5.95", "about 95 bits", "about 119 bits"],
              ["88 printable", "6.46", "about 103 bits", "about 129 bits"]
            ]
          } },
          { p: "The same arithmetic explains why a passphrase can be both weaker per character and better in practice. A word from the EFF short list — 1,296 words — carries 10.34 bits, so six words carry about 62 bits in fourteen or so characters a person can actually hold in their head. A password is not better for being unmemorable; it is better for having more bits, and then the question is whether it survives storage." }
        ]
      },
      {
        h2: "Why a person's password is not random",
        blocks: [
          { p: "A generator's bits describe the generator. A password a person made has far fewer possibilities than its length suggests, because people choose from a much smaller space: a name, a word, a season, a year, a substitution like <code>a</code> to <code>@</code>, and one punctuation mark at the end. Every one of those habits is in the wordlists and rule files an attacker runs first, which turns a fourteen-character password into a few thousand candidates." },
          { ul: [
            "<b>Capital first letter, digit last</b> is the single most common shape, and cracking tools generate it as a rule rather than a guess.",
            "<b>Leetspeak substitutions</b> are in the ruleset as a transform, so <code>p@ssw0rd</code> costs an attacker nothing extra.",
            "<b>Reuse</b> is the real collapse: one breach anywhere removes the guessing entirely for every site where the same password was used.",
            "<b>Dates and names</b>, including your own and your family's, are the first candidates, because a public profile supplies them."
          ] },
          { note: "That is why modern guidance dropped the composition rules that produced <code>Password1!</code> everywhere. Length, an unpredictable choice, no reuse and a second factor do the work; a rule that forces one capital and one symbol mostly produces the same capital and the same symbol on every account a person owns." }
        ]
      },
      {
        h2: "Where the random bytes come from",
        blocks: [
          { p: "A generator is only as good as its random source. Browsers expose <code>crypto.getRandomValues()</code>, which draws from the operating system's cryptographic source; <code>Math.random()</code> does not, and is predictable enough that a value built from it can be guessed from a few outputs. Any page that generates an identifier, a key or a password through the second one is producing something that looks random and is not." },
          { p: "The second detail is how a letter is drawn from the pool. Taking a 32-bit random number and computing a remainder — the modulo operator — makes the first few characters of the alphabet slightly more likely than the rest, because the pool does not divide the range evenly. The bias is tiny and it grows with the size of the pool, but the fix costs nothing: reject a draw that falls outside the largest even multiple of the pool size and draw again. Rejection sampling is what the password page does, and it is worth knowing to ask about." },
          { fine: "A passphrase has a subtler version of the same issue. Choosing words uniformly means the list size must be a power of two for the bit count to be exact — the EFF list of 1,296 words is not, so six words are about 62.0 bits rather than a round 62, which is the sort of rounding that changes nothing in practice and everything in a claim." }
        ]
      },
      {
        h2: "Four attack speeds, and what each one says",
        blocks: [
          { p: "Bits are the work of guessing once, so the time to break a password is the size of the space divided by the rate the attacker can try candidates. Two rates matter, and they differ by about nine orders of magnitude." },
          { ul: [
            "<b>A rate-limited online service.</b> A hundred attempts per second is already generous for a login endpoint, and a decent one locks or slows long before the third digit. A password of 40 bits is hopeless here and 60 bits is comfortable.",
            "<b>An offline attack on a fast hash.</b> A GPU cluster against an unsalted MD5 or SHA-1-shaped hash reaches around a hundred billion guesses per second, which turns 60 bits into something measured in hours rather than centuries.",
            "<b>An offline attack on a slow, memory-hard hash.</b> A deliberately expensive hash costs the defender a few milliseconds per login and the attacker the same per guess, which brings the rate down by three or four orders of magnitude.",
            "<b>A breach list.</b> The fastest attack of all is not cracking: it is trying the passwords other people already lost. A strong password on a site that leaked it is a leaked password."
          ] },
          { p: "This is the reason the honest advice has changed shape. A password's bits protect it against guessing; a password hash's cost protects it against a leaked database; and a second factor protects both, because a correct password is then no longer enough to sign in. None of the three replaces the others, and a page that reports only a coloured strength badge is telling you about one of them." }
        ]
      },
      {
        h2: "The choices that pick a policy",
        blocks: [
          { p: "A generator has to be told what kind of password the destination will accept, and each instruction trades strength for something else. Knowing what each one costs is the difference between a good default and a password that gets rejected at the sign-up form." },
          { table: {
            head: ["Setting", "What it changes", "What it costs"],
            rows: [
              ["At least one of each set", "Guarantees a digit, a symbol and both cases", "A slightly uneven distribution, so the entropy figure becomes a close estimate"],
              ["Exclude look-alikes", "Removes I, l, 1, O and 0", "A few bits, and far fewer retries on a phone keypad"],
              ["Length 16 instead of 20", "Four characters", "About 26 bits from the 88-character pool"],
              ["Passphrase, six words", "Memorability", "About 62 bits — plenty for a master password, thin for a disk-encryption key"],
              ["Separator and capitalisation", "Readability", "Nothing measurable if the words and separators are chosen by the generator"]
            ]
          } },
          { p: "For a password manager's master password the calculus is different from a website login. It is typed every day on a keyboard you trust, it cannot be reset by email, and it unlocks everything else, so memorability matters as much as length and the passphrase wins. For a service the manager fills in, no human ever types it, so the longest value the form accepts from the widest pool is the right answer." }
        ]
      },
      {
        h2: "What to do with the password after it is generated",
        blocks: [
          { p: "The generator is one step. The steps around it decide whether the bits survive." },
          { ol: [
            "Copy it straight into the password manager. A value pasted into a chat window, a note or a browser console has already travelled.",
            "Use a different one for every account. Reuse is the one habit that makes every other measurement irrelevant.",
            "Turn on a second factor where it exists, and prefer an app or a hardware key over a text message.",
            "Change a password when there is a reason — a breach, a shared device, a person leaving — not on a calendar.",
            "Write down how the password was made, not the password: length, pool, and whether a passphrase was used. That is the part you will need to repeat."
          ] },
          { warn: "The one thing not to do is to test a password you actually use. A strength checker needs the password to measure it, and the measurement is worth less than the exposure. Check the policy — length, pools, word count — and generate a fresh value instead of feeding an old one into a page." }
        ]
      }
    ],
    howto: {
      name: "How to measure and generate a password",
      description: "Decide the pool and the length, read the bits, match the figure to where the password will be used, then store it without letting it travel.",
      totalTime: "PT5M",
      steps: [
        { name: "Choose what the password is for", text: "A site a manager fills in wants the longest value from the widest pool the form accepts. A master password or a Wi-Fi key wants the passphrase tab." },
        { name: "Read the bits, not the badge", text: "The entropy figure is length times log2 of the pool. An option that guarantees a character from each set makes the figure an estimate, and the page says so." },
        { name: "Match the figure to the attack", text: "Under 60 bits for anything that can reset by email, 80 and up for long-lived credentials, and remember that a fast unsalted hash makes 60 bits a matter of hours offline." },
        { name: "Generate and regenerate", text: "Every result has the same strength, so pressing generate again for one you like costs nothing. Take the one that looks unremarkable." },
        { name: "Copy it once, straight into the manager", text: "No chat window, no note, no screenshot. Then set the second factor and close the tab." }
      ]
    },
    toolsHead: "Generate, measure and remember",
    toolsIntro: "The generator reports the arithmetic; the pages below cover the passphrase and the strings that are not passwords.",
    tools: [
      ["Password generator", "Random passwords and passphrases from the browser's own random source, with entropy in bits and four attack speeds.", "/dev/password-generator.html"],
      ["Passphrase generator", "Word-based values for the things a person has to memorise: a master password, a laptop login, a Wi-Fi key.", "/alternatives/passphrase-generator.html"],
      ["Random string generator", "The same secure source for API keys, salts and identifiers, where no memory is involved at all.", "/alternatives/random-string-generator.html"],
      ["Six-digit PIN generator", "When the destination accepts a PIN, what six digits are worth and why the attempt limit is doing the work.", "/alternatives/six-digit-pin-generator.html"]
    ],
    faq: [
      ["How many bits does a password need?", "There is no single number, because the answer depends on how fast an attacker can guess. Against a rate-limited login, 40 bits is beyond a realistic online attack and 60 is comfortable. Against an offline attack on a fast unsalted hash at a hundred billion guesses per second, 60 bits is measured in hours, 80 in years, and 100 is out of reach. A practical rule: 60 bits minimum for anything that can be reset by email, 80 and up for long-lived credentials and disk encryption, and a second factor on anything that matters."],
      ["Is a passphrase weaker than a random password?", "Per character, yes, and in practice it is often the stronger choice for the passwords a human must remember. Six words from a 1,296-word list carry about 62 bits in fourteen or so characters, which is comparable to a twelve-character random string and far more likely to be typed correctly under pressure. The rule that matters is that the words must be chosen by the generator, not by you — a phrase you composed follows the same patterns a dictionary attack already tries."],
      ["Does adding a symbol make a password stronger?", "Far less than adding a character does. One symbol at the end of a word is a rule an attacker's tool generates automatically, so it adds almost nothing to the count of possibilities. Four more characters from the full pool add about 26 bits, which is a factor of roughly 67 million. If a form demands a symbol, satisfy it — but spend your effort on length."],
      ["What does the hash have to do with my password?", "Everything, once a database leaks. A password is never stored, only a hash of it, and the cost of guessing depends on how expensive that hash is to compute. A fast hash lets an attacker try a hundred billion candidates per second; a memory-hard one brings that down by orders of magnitude and makes each guess cost the same as a legitimate login. That is also why the same password is weaker on an old site than on a modern one, and why reusing it across both is the habit worth breaking first."]
    ],
    seeAlso: ["verify-a-checksum-before-you-run-a-file", "uuid-v4-or-v7-for-a-new-table", "wcag-contrast-and-alpha-blending"]
  },

  /* ==================================================================
     37 · Verifying a checksum
     ================================================================== */
  {
    slug: "verify-a-checksum-before-you-run-a-file",
    key: "Checksum verification",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Verify a checksum", "SHA-256 before you run it"],
    title: "Verify a SHA-256 Checksum Before You Run the File",
    desc: "How to check a download against its published SHA-256: where the digest has to come from, why hex and Base64 spellings are the same digest, and what a hash cannot prove.",
    keywords: "verify sha256 checksum, sha256sum compare, file integrity check, hash vs signature, base64 vs hex digest, checksum mismatch download",
    eyebrow: "Guide 37 · File integrity",
    h1: "Verifying a checksum before you run the file",
    lede: "A checksum answers one question honestly: are these the exact bytes someone published a digest for. It does not answer who published it, and the difference between those two questions is where most of the risk lives.",
    badges: ["SHA-1 · 256 · 512", "64 MB local hashing", "Digest compare", "Free", "176 tools · $0"],
    quick: {
      head: "Hash the file you have, compare it with the digest you were given",
      lines: [
        "<b>A digest is fixed-size.</b> SHA-1 is 160 bits and 40 hex characters, SHA-256 is 256 bits and 64, SHA-512 is 512 bits and 128. A value of the wrong length is not that digest.",
        "<b>Spellings are not values.</b> Hex and Base64 of the same digest are the same bytes; a comparison should normalise case, padding and a <code>sha256:</code> prefix before it decides.",
        "<b>The channel matters more than the algorithm.</b> A digest published next to the file it verifies proves the download completed, not that the publisher is who the page says.",
        "<b>A hash is not a signature.</b> Only a signature ties a file to a key you already trust; SHA-256 ties it to a string you were handed."
      ]
    },
    sections: [
      {
        h2: "What the digest is",
        blocks: [
          { p: "A cryptographic hash takes any input — a text, a 4 GB image, a whole disk — and returns a fixed-length value. Change one bit of the input and the output changes completely and unpredictably; the same input always gives the same output. That is all a checksum is, and it is enough for two jobs: detecting corruption, and confirming that two files are byte-identical." },
          { table: {
            head: ["Algorithm", "Output", "Hex characters", "Where you still meet it"],
            rows: [
              ["SHA-1", "160 bits", "40", "Old release pages, git object ids, legacy signatures"],
              ["SHA-256", "256 bits", "64", "Almost every download page and package registry today"],
              ["SHA-512", "512 bits", "128", "Long-lived archives and some signing tools"],
              ["MD5", "128 bits", "32", "Checksums for accidental corruption only — collisions are trivial to construct"]
            ]
          } },
          { p: "Length is the first check, and it catches the most common mistake: comparing a SHA-1 digest with a SHA-256 one, or pasting a truncated value out of a table that wrapped the line. The second check is that the value is hexadecimal at all — a Base64 digest uses letters beyond F and often ends in padding, and the two spellings of the same digest are not the same characters." }
        ]
      },
      {
        h2: "Where the digest has to come from",
        blocks: [
          { p: "A hash proves integrity against a reference. If the reference travelled the same way as the file, the pair proves only that the trip did not corrupt either — an attacker who can replace one can replace both. This is the part a checksum page cannot fix, and it is worth saying plainly rather than implying that a green match means safe." },
          { ul: [
            "<b>Best:</b> a digest on a page served over HTTPS from the project's own domain, read in a browser you trust, ideally cross-checked against a second source.",
            "<b>Reasonable:</b> a digest from a package manager's signing key, because the manager verifies a signature rather than a string.",
            "<b>Weak:</b> a digest in the same forum post, mirror or email that delivered the link. It confirms the download completed; it does not confirm who wrote the file.",
            "<b>Not a check:</b> the file's name, its size, or a screenshot of its properties. All three are easy to reproduce."
          ] },
          { note: "Signatures are the next step up, and they answer the other question. A signed release is verified with the publisher's public key — the file is hashed, the signature is checked against the hash, and the result says that whoever holds that key produced this file. The hash is still doing the work; the signature is what makes the hash mean something about a person." }
        ]
      },
      {
        h2: "Computing it in the tab versus in a shell",
        blocks: [
          { p: "Both are the same arithmetic. A shell has the advantage of size and scriptability; a browser tab has the advantage of not needing anything installed and of never sending the file anywhere, which matters for a document you would rather not upload." },
          { ul: [
            "<b>In the tab:</b> the file is read with the File API, hashed through <code>crypto.subtle.digest</code> and printed as hex and Base64. The page caps a dropped file at 64 MB, which is a memory decision rather than a cryptographic one.",
            "<b>On Linux and macOS:</b> <code>sha256sum file</code> or <code>shasum -a 256 file</code>, and <code>sha256sum -c</code> against a published list.",
            "<b>On Windows:</b> <code>Get-FileHash -Algorithm SHA256 file</code> in PowerShell, or <code>certutil -hashfile file SHA256</code>.",
            "<b>In a script:</b> compare in code rather than by eye — a 64-character value is not something a person compares reliably, and a partial match is not a match."
          ] },
          { warn: "Hash the file, not a copy of its text. A text editor that saves with a different line ending, or a terminal that appends a newline when you paste, produces different bytes and therefore a different digest. If a text file's checksum disagrees and the file looks fine, check the endings and the trailing newline before assuming the download is broken." }
        ]
      },
      {
        h2: "Reading a mismatch without panicking",
        blocks: [
          { p: "Most mismatches are not attacks. The order below resolves nearly all of them, cheapest first." },
          { ol: [
            "Check the length and the alphabet of the digest you were given. A 40-character value compared against a 64-character one is a mismatch by construction.",
            "Confirm you hashed the file and not a stub: a failed download often leaves a small HTML error page with the right file name.",
            "Normalise the spellings. Upper and lower case are the same digest, a <code>sha256:</code> prefix is a label, and Base64 is the same 32 bytes in a different notation.",
            "Re-download from the original link and hash again. A truncated transfer is the single most common cause.",
            "Only then treat it as a real difference: an intercepted download, a modified mirror, or a version that was replaced without the page being updated."
          ] },
          { p: "A mismatch you cannot explain is a reason not to run the file, and that decision costs nothing. There is no version of this where running it first and finding out later is the better order." }
        ]
      },
      {
        h2: "What a matching digest still does not prove",
        blocks: [
          { p: "It is worth being precise here, because a green match invites more confidence than the arithmetic supports." },
          { ul: [
            "<b>Not who made it.</b> Anyone can publish a digest of anything. Without a signature or a trusted registry, the match says the bytes are the ones the digest describes.",
            "<b>Not that it is safe.</b> A correctly hashed installer can be malware if the publisher's page or account was compromised. The hash does not have an opinion about behaviour.",
            "<b>Not that it is the version you meant.</b> An old, correctly hashed release with a known bug matches its digest perfectly.",
            "<b>Not that nothing else changed.</b> A hash covers one file. A package that installs twelve files needs twelve checks, or one signature over the set."
          ] },
          { p: "So the practical rule is short. Verify the hash every time a download page publishes one, because it is cheap and it catches corruption and mirror substitution. Verify a signature when the publisher offers one, because that is the part that answers who. And keep the two sentences separate when you tell someone else what you checked." }
        ]
      }
    ],
    howto: {
      name: "How to verify a download against its SHA-256",
      description: "Hash the file you actually have, then compare the result with the published digest after normalising the spelling.",
      totalTime: "PT4M",
      steps: [
        { name: "Get the digest from the publisher's own page", text: "Over HTTPS, from the project's domain or a signed package registry. A digest that arrived with the download link proves less than one you went and looked up." },
        { name: "Check its length and alphabet", text: "64 hex characters for SHA-256, 40 for SHA-1, 128 for SHA-512. A value of another length is a different algorithm or a truncated paste." },
        { name: "Hash the file where it sits", text: "Drop it on the page for a local digest, or run sha256sum, shasum -a 256 or Get-FileHash. Do not open and re-save the file first." },
        { name: "Compare the bytes, not the characters", text: "Paste both into the compare boxes: case, a sha256: prefix, padding and Base64 versus hex are all normalised to the bytes behind them, so a match is a real match." },
        { name: "Resolve a mismatch in order", text: "Length, then the file itself, then the spelling, then a fresh download. Treat an unexplained difference as a reason not to run the file." },
        { name: "Move to a signature if one exists", text: "A hash ties the file to a string; a signature ties it to a key. Check the signature when the publisher publishes one, and say which of the two you verified." }
      ]
    },
    toolsHead: "Hash it, compare it, read what it means",
    toolsIntro: "One page computes and compares; the others cover the shell commands and the signature above the hash.",
    tools: [
      ["UUID and hash tool", "SHA-1, SHA-256 and SHA-512 of text or a dropped file, in hex and Base64, with a compare box that normalises both spellings.", "/dev/uuid-hash.html"],
      ["File checksum, no upload", "The same file hashing explained for the case where the file must not leave the machine at all.", "/alternatives/file-checksum-sha256-no-upload.html"],
      ["Text SHA-256", "Hashing a string rather than a file, and why a trailing newline changes the answer.", "/alternatives/text-sha256-hash.html"],
      ["OpenSSL and X.509 sheet", "The commands behind a signature, the certificate that carries the key, and how verification reports a failure.", "/cheatsheets/openssl-x509-cheatsheet.html"]
    ],
    faq: [
      ["Is SHA-256 enough to know a download is safe?", "It is enough to know the file is the one the digest describes, which is a different sentence. Anyone can compute a digest of anything, so a matching hash proves the bytes were not corrupted or substituted between the publisher and you — as long as the digest itself reached you by a trustworthy route. It says nothing about whether the publisher is who the page claims, whether their site was compromised, or whether the program behaves. A signature over the hash is what adds the who."],
      ["Why do two tools show different hashes for the same file?", "Usually because one of them is not hashing the same bytes. A text editor that saved with different line endings, a terminal that appended a newline to a pasted value, or a tool that hashed the file name rather than its content will all produce a different digest. The other possibility is the algorithm: a 40-character SHA-1 value and a 64-character SHA-256 value are different measurements of the same file, and neither is wrong."],
      ["My checksum does not match — is the file malicious?", "Not necessarily, and the cheap explanations come first. A truncated download, a saved error page with the right name, an outdated digest on the page, a different release version, or a hex value compared against a Base64 one account for most mismatches. Check the length and spelling of the digest, re-download from the original link and hash again. If it still differs, treat it as unanswered rather than safe, and do not run the file while it is."],
      ["Can I verify a hash with nothing installed?", "Yes — a browser tab can read a dropped file and hash it through the Web Crypto API without sending it anywhere, which is the useful property when the file is a document you would rather not upload to a third-party checker. The page caps a file at 64 MB because it holds the bytes in memory to hash them; for anything larger, the shell command that streams the file is the better tool."]
    ],
    seeAlso: ["password-entropy-and-passphrases", "review-a-diff-before-you-commit", "preview-a-readme-before-you-publish-it"]
  },

  /* ==================================================================
     38 · Previewing a README
     ================================================================== */
  {
    slug: "preview-a-readme-before-you-publish-it",
    key: "Markdown preview",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Preview a README", "Before it goes public"],
    title: "Preview a README Before It Goes Public: Markdown Traps",
    desc: "What renders differently in a README than in your editor: table separators, code fences in lists, relative links, images that phone home, and HTML that GitHub allows and a safe preview does not.",
    keywords: "markdown preview, readme preview, github flavored markdown, markdown table separator, code fence in list, relative links readme, sanitize markdown html",
    eyebrow: "Guide 38 · Documentation",
    h1: "Previewing a README before it goes public",
    lede: "Markdown looks like plain text until the moment it is rendered, and a README is the one file strangers read first. A preview is a cheap way to see the version of your document that everyone else gets.",
    badges: ["GitHub-flavoured subset", "Escaped HTML", "Anchors and tables", "Free", "176 tools · $0"],
    quick: {
      head: "Render it, then read it as a stranger would",
      lines: [
        "<b>A table needs its separator row.</b> Without the <code>|---|</code> line under the header it is a paragraph of pipes, which is the most common broken README element.",
        "<b>A fence inside a list needs indentation.</b> The backticks have to sit under the list item's text, or the fence closes the list and the rest of the list becomes code.",
        "<b>Relative links resolve where the file is read.</b> <code>./docs/setup.md</code> works on the repository page and can point nowhere in a published package.",
        "<b>An image is a network request.</b> Every remote image in a rendered README tells its host who read the page and from where — a preview that does not load it can show you that before it ships."
      ]
    },
    sections: [
      {
        h2: "Why the rendered version is the real document",
        blocks: [
          { p: "Markdown's promise is that plain text reads well and renders better. The promise holds only if the renderer agrees with you about what you wrote. Two renderers — an editor's preview pane, a repository's page, a static-site generator, a chat app — can disagree about a table, a fence inside a list, a link, or a block of HTML, and usually do. The document a reader sees is the one the renderer produced, not the one in your head." },
          { p: "The order that avoids surprises is short: write it, render it with a renderer whose rules you can predict, read the rendered output as though you had never seen the file, then check the one thing no renderer can check for you — that the links and commands in it are still true." }
        ]
      },
      {
        h2: "The four elements that break first",
        blocks: [
          { table: {
            head: ["Element", "What goes wrong", "The fix"],
            rows: [
              ["Table", "Header and cells render as one paragraph of pipes", "A separator row under the header: pipes, dashes, optional colons for alignment"],
              ["Code fence in a list", "The fence ends the list; the rest becomes code", "Indent the fence to the item's text, and keep the whole block inside the item"],
              ["Relative link", "Works on the repository page, dead in a package or a mirror", "Use a path relative to the file, and check it from where the file is actually read"],
              ["Long line without breaks", "A URL widens the page and every table cell with it", "Wrap it in a link label, or a fence if it must be copyable"]
            ]
          } },
          { p: "The table separator is worth learning properly because it also carries alignment. A colon on the left of the dashes aligns that column left, on the right aligns it right, on both centres it, and the number of dashes does not matter as long as there is at least one per column. What matters is that the row exists and has the same number of cells as the header." },
          { p: "Fences inside lists fail for a structural reason: a fence is a block element, and a list item holds blocks only while they are indented to the item's content column. Put the backticks at column zero inside an item and the list ends there — which is why a README's numbered steps sometimes turn into a wall of monospace halfway down." }
        ]
      },
      {
        h2: "Links, images and what a preview can tell you",
        blocks: [
          { p: "A link in a rendered document is a promise that something is at the other end, and a preview is the only cheap place to test it. Two rules cover most of it: a relative path is resolved against the file's location, so the same text works in one context and fails in another; and an absolute path starting with a slash is resolved against the site root, which exists on a web host and does not exist in a package or a downloaded folder." },
          { ul: [
            "<b>Check relative paths from the destination.</b> A README read inside a published package has no repository beside it, so <code>../docs/</code> points outside the package.",
            "<b>Check case.</b> A path that works on a case-insensitive filesystem fails on a case-sensitive host, which is where most documentation deploys land.",
            "<b>Check anchors.</b> A heading anchor is generated from the heading text, so renaming a heading silently breaks every link to it.",
            "<b>Check images.</b> A remote image is a request; a private image host is a broken image for everyone who is not signed in."
          ] },
          { note: "This previewer does something a repository page does not: it never turns an image into a request. It renders <code>![alt](url)</code> as a labelled link and fetches nothing, so a README full of screenshots loads instantly and tells nobody that you opened it. That is a difference to be aware of rather than a bug — the picture will appear on the repository page, and not here." }
        ]
      },
      {
        h2: "HTML: allowed there, escaped here",
        blocks: [
          { p: "GitHub-flavoured Markdown passes a subset of raw HTML through: <code>details</code>, <code>summary</code>, <code>img</code>, <code>br</code>, <code>kbd</code> and a few others render, with attributes filtered and scripts removed. A safe, self-contained previewer does the opposite and escapes every tag, so <code>&lt;details&gt;</code> appears as the characters you typed. Both behaviours are defensible, and the difference is the one thing that most often makes a preview look wrong." },
          { p: "Knowing which one you are looking at matters when the source came from somewhere you do not control. A Markdown file is data until a renderer turns it into a page; if that page renders raw HTML without sanitising it, a <code>script</code> tag, an <code>onerror</code> attribute or a <code>javascript:</code> link in a pull request description becomes code running in a reader's session. That is why sanitising renderers strip tags and check link schemes against an allow list rather than trusting the text." },
          { warn: "Copying the escaped HTML out of a safe previewer into a page that renders HTML is a deliberate step, and it is the right one: the markup has no script, no style and no event handler, and its links were already filtered. Copying raw HTML from an untrusted Markdown file into the same page is the mistake that the escaping was protecting you from." }
        ]
      },
      {
        h2: "Reading a README as a stranger",
        blocks: [
          { p: "The rendering is correct and the document is still unhelpful, which is a different problem and the one worth more time. A stranger arrives with two questions — what is this, and what do I type — and a preview read at arm's length answers them or does not." },
          { ol: [
            "Read the first screen only. Does it say what the project is, in a sentence, without requiring the rest of the page?",
            "Find the install line and the first command. Can they be copied without editing a placeholder you did not notice?",
            "Look for the state of the project: version, licence, whether it is maintained. A README with none of the three is a README that will mislead someone in a year.",
            "Follow one link to a file in the repository. If it is dead, the rest of the links deserve the same doubt.",
            "Read the code fences as a terminal would: a prompt character pasted with the command, a line break that splits one command into two, a trailing space inside a path."
          ] },
          { p: "Release notes are the same job with a shorter shelf life. Version numbers, dates and links are the parts a reader checks, and the parts most likely to disagree with the tag they were published under — so a preview that renders the list and shows the anchors is a cheap way to catch a link to a heading you renamed ten minutes ago." }
        ]
      }
    ],
    howto: {
      name: "How to preview a README before publishing it",
      description: "Render the file, check the four fragile elements, then read the first screen the way a first-time visitor does.",
      totalTime: "PT6M",
      steps: [
        { name: "Paste the Markdown and read the preview", text: "The rendered pane updates as you type. A long paste settles after a pause rather than locking the tab." },
        { name: "Check tables and fences first", text: "A table without its separator row and a fence that closed its list are the two failures that change the shape of a page." },
        { name: "Check the links and the anchors", text: "Relative paths are resolved where the file is read. Renamed headings break anchors, and a path that works locally can fail on a case-sensitive host." },
        { name: "Decide what the HTML means", text: "This previewer escapes every tag, so details blocks and inline HTML appear as text. That is the safe behaviour; remember it is not what the repository page will show." },
        { name: "Read the first screen as a stranger", text: "What is this, and what do I type. If the answer needs the rest of the page, the first paragraph is the thing to rewrite." },
        { name: "Export only what you mean to paste", text: "Copy the escaped HTML for a CMS block, or download a complete page. The output carries no script and no unvetted link." }
      ]
    },
    toolsHead: "Render it, then verify what it points at",
    toolsIntro: "The preview shows the document; the pages below cover the syntax and the conversion underneath it.",
    tools: [
      ["Markdown preview", "Live rendering with anchors, tables and task lists, escaped HTML output and a downloadable standalone page.", "/dev/markdown-preview.html"],
      ["Markdown cheat sheet", "The syntax a README actually uses, with the separator row and fence indentation written correctly.", "/alternatives/markdown-cheat-sheet.html"],
      ["Markdown to HTML", "The conversion on its own, for the case where the output is going into a template rather than a repository.", "/alternatives/markdown-to-html-converter.html"],
      ["Markdown table generator", "Building the separator row and the pipes by hand is where tables break; this makes a pasteable one.", "/alternatives/markdown-table-generator.html"]
    ],
    faq: [
      ["Why do my tables show up as a paragraph of pipes?", "Because a GitHub-flavoured table needs a separator row directly under the header line: pipes, dashes and dashes for every column, with optional colons for alignment. Without it the renderer has no way to know the first line is a header rather than a sentence containing pipes, so it treats the whole block as text. The separator also has to have the same number of cells as the header, which is the second most common reason a table renders wrong."],
      ["Does this preview render exactly what GitHub will show?", "No, and the difference is deliberate. This page escapes every HTML tag and filters links against an allow list, so a details block, a keyboard tag or an embedded iframe appears as text rather than as an element. GitHub allows a sanitised subset of HTML and will render some of those. Tables, headings, lists, task lists, code fences and links behave the same way; raw HTML is where the two disagree, and a safe previewer errs towards showing you the characters."],
      ["Why does my image not appear in the preview?", "Because the previewer renders an image as a labelled link instead of loading it. Loading it would send a request to whatever host the image sits on, which tells that host the page was opened and from where — an unnecessary disclosure for a preview. Keep the alt text informative: it is what a reader sees before clicking, what appears if the host is unreachable, and what a screen reader announces."],
      ["Can a README contain malicious Markdown?", "The Markdown itself is text; the risk appears when a renderer turns it into a page and passes raw HTML through without sanitising it. A script tag, an event-handler attribute or a javascript: link in a pull request description can then run in a reader's session. That is why a previewer that escapes tags and filters link schemes is the safer place to read unfamiliar Markdown, and why copying its output into a page is safe in a way that pasting the raw source is not."]
    ],
    seeAlso: ["review-a-diff-before-you-commit", "convert-large-json-csv-locally", "wcag-contrast-and-alpha-blending"]
  },

  /* ==================================================================
     39 · Testing a regex
     ================================================================== */
  {
    slug: "test-a-regex-before-it-ships",
    key: "Regex testing",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Test a regex", "Flags, groups, backtracking"],
    title: "Test a Regex Before It Ships: Flags, Groups and Backtracking",
    desc: "How to test a JavaScript regular expression properly: what each flag changes, why a global regex remembers its last match, how to read capture groups, and how to spot catastrophic backtracking.",
    keywords: "regex tester, javascript regex flags, capture group test, regex replace preview, redos catastrophic backtracking, regex lastindex bug",
    eyebrow: "Guide 39 · Text patterns",
    h1: "Testing a regular expression before it ships",
    lede: "A regex that matches your one example is not tested. What makes it safe is knowing which flag it depends on, what it does with the input it should reject, and how long it takes on an input designed to be hostile.",
    badges: ["Real JS engine", "Match and group list", "Replace preview", "Free", "176 tools · $0"],
    quick: {
      head: "Test the rejections, not the match",
      lines: [
        "<b>Six flags, six behaviours.</b> g finds every match, i folds case, m moves the anchors to each line, s lets a dot cross a newline, u reads code points, y matches only at <code>lastIndex</code>.",
        "<b>A global regex remembers.</b> A <code>/x/g</code> object carries <code>lastIndex</code> between calls, which is why the second call returns a different answer than the first.",
        "<b>An unmatched group is undefined, not empty.</b> Building a string from a group that did not participate in the match produces the word undefined, in code that looked correct.",
        "<b>Nested quantifiers can take exponential time.</b> <code>(a+)+b</code> against a long run of a's is the standard shape of a pattern that hangs a server."
      ]
    },
    sections: [
      {
        h2: "What the tool is actually running",
        blocks: [
          { p: "A regex tester is only useful if it runs the same engine as your code, because the same pattern is a different language in JavaScript, PCRE, Python and Go. This page runs the browser's own <code>RegExp</code> and <code>String.prototype.replace</code>, so a match list or a replacement preview here is the result your script would produce, not an approximation of it." },
          { p: "That distinction is worth taking seriously. Backreferences, lookbehind, named groups, possessive quantifiers and recursion support differ between engines, and a pattern that works in one can be a syntax error in another. If the code runs in Node, a test in a browser tab runs the same V8 engine. If it runs in PostgreSQL, it does not." }
        ]
      },
      {
        h2: "The six flags, and what each one silently changes",
        blocks: [
          { table: {
            head: ["Flag", "What it does", "How you notice it is missing"],
            rows: [
              ["g", "Finds every non-overlapping match instead of the first", "One row in the match list; replace changes one occurrence"],
              ["i", "Case-insensitive comparison, Unicode-aware with u", "A log line beginning Error never matches a pattern for error"],
              ["m", "Anchors match at every line break", "Only the first line of a multi-line input matches"],
              ["s", "A dot also matches a newline", "A pattern like start.*end stops at the end of the first line"],
              ["u", "Reads code points instead of UTF-16 units", "An emoji is split in half, or a property escape throws"],
              ["y", "Matches only at lastIndex and does not skip ahead", "The pattern matches nothing at all when tested by hand"]
            ]
          } },
          { p: "Two of these cause bugs that survive review. Without <code>s</code>, a dot stops at a newline, which is the answer to almost every question that begins with why does my pattern stop at the first line. Without <code>u</code>, a pattern that counts characters counts UTF-16 code units, so an emoji is two of them and any index or length taken from the match is wrong for text a user typed." },
          { fine: "The <code>u</code> flag has a second effect that arrives as a surprise: a pattern that is legal without it can be a syntax error with it, because escapes such as <code>\\p</code> or a lone brace were quietly tolerated as literal characters before. Turning it on is correct; turning it on and shipping without re-testing is how a working form breaks." }
        ]
      },
      {
        h2: "The global regex that remembers",
        blocks: [
          { p: "A regular expression object carries state. With the global or sticky flag, <code>lastIndex</code> records where the previous match ended, and the next call starts there. That is what makes a <code>while (m = re.exec(s))</code> loop work, and it is also why the same pattern gives a different answer on the second call in a function that was called twice." },
          { ul: [
            "<b><code>test()</code> alternates.</b> A shared <code>/x/g</code> tested twice against the same string returns true and then false, because the second call starts after the first match.",
            "<b>A fresh literal is a fresh object.</b> A regex literal inside a function body is created on each call in modern engines, which is why the bug shows up with a module-level constant and not with a local one.",
            "<b>Resetting is explicit.</b> Set <code>lastIndex = 0</code>, or drop the g flag when the question is only whether the string matches at all."
          ] },
          { p: "The sticky flag turns this from a quirk into a feature. <code>y</code> matches only at <code>lastIndex</code> and never skips ahead, so a loop that advances the index by hand becomes a tokenizer that is easy to reason about — which is why parsers use it and forms do not." }
        ]
      },
      {
        h2: "Capture groups, and the undefined that gets printed",
        blocks: [
          { p: "Groups are numbered from 1 in the order their opening parenthesis appears in the pattern, which is not always the order they appear in the text: in <code>(\\d{4})-(\\d{2})</code> the year is the first group even though both are on the same line. A group that exists in the pattern but did not take part in the match — the other branch of an alternation, an optional part — has the value undefined, not the empty string." },
          { p: "The difference matters the moment a template is built from the result. A group that is undefined interpolated into a string becomes the word undefined, so a form that was meant to leave a field blank prints the word instead; an empty string would have printed nothing. That is the bug a match list makes visible, because the tester shows the group as unmatched rather than as a blank." },
          { table: {
            head: ["Replacement token", "Inserts"],
            rows: [
              ["$1 … $99", "The text of that numbered group"],
              ["$&amp;", "The whole match"],
              ["$&lt;name&gt;", "A named group"],
              ["$`", "Everything before the match"],
              ["$'", "Everything after the match"],
              ["$$", "A literal dollar sign"]
            ]
          } },
          { p: "Named groups are the readable form of the same thing: <code>(?&lt;year&gt;\\d{4})</code> is reachable as <code>m.groups.year</code> and as <code>$&lt;year&gt;</code> in a replacement. When a pattern has more than three groups, the names are what stop the next edit from swapping two of them." }
        ]
      },
      {
        h2: "Catastrophic backtracking, and how to test for it",
        blocks: [
          { p: "A backtracking engine tries alternatives, and a pattern that can match the same text in many different ways makes it try them all. Nested quantifiers are the standard shape: <code>(a+)+b</code> against a string of a hundred a's and no b has exponentially many ways to divide those a's between the two quantifiers, and the engine explores each one before reporting that there is no match. The input is short, the pattern looks harmless, and the request does not return." },
          { p: "It is worth being precise about which input triggers it, because that is what a test is for. The pattern is usually fine on the strings it was written for; the failure needs a long run of the repeated character followed by something that cannot match. So a test suite built from valid examples will never find it, and a test built from a hostile one always will." },
          { ul: [
            "<b>Bound the quantifiers.</b> <code>{1,64}</code> instead of <code>+</code> where the format has a real maximum turns an exponential search into a fixed one.",
            "<b>Remove the nesting.</b> <code>(a+)+</code> and <code>(a*)*</code> are almost always rewritable as a single quantified unit.",
            "<b>Anchor the pattern.</b> An unanchored pattern is tried at every starting position, which multiplies whatever cost the pattern already has.",
            "<b>Cap the input.</b> A regex is the wrong tool for an unbounded document; check the length before you match if the text comes from a user.",
            "<b>Test with the hostile string.</b> Twenty characters of the repeated unit plus one that fails is enough to show the difference between linear and exponential."
          ] },
          { warn: "An email-validation regex is the usual place this lands, because the pattern that tries to implement the whole specification is long, nested and reachable from a public form. A shorter pattern that rejects the obviously wrong and leaves the truly valid to a confirmation mail is both faster and more accurate." }
        ]
      },
      {
        h2: "A test order that finds the real problem",
        blocks: [
          { ol: [
            "Paste the pattern, not a string literal. Write <code>\\d</code>, not <code>\\\\d</code>; a copy from source code carries one layer of escaping too many.",
            "Test the strings that must match, then the ones that must not. A matcher with no rejection test has tested nothing.",
            "Add one hostile string: the repeated unit, then a character that cannot complete the pattern. Watch whether the result appears instantly or the tab stalls.",
            "Read the group list, not only the highlights. An unmatched group is where the undefined will come from.",
            "Try the replacement and count the substitutions. A typo in $1 shows up as a wrong value, and a missing g flag shows up as a count of one.",
            "Turn each flag off in turn and see what breaks. The flag a pattern depends on is the flag someone will remove in a refactor."
          ] },
          { p: "The last step is the one that pays. A pattern whose correctness silently depends on a flag is a pattern that will break in the next edit, and the only defence is knowing which flag it was." }
        ]
      }
    ],
    howto: {
      name: "How to test a regular expression before shipping it",
      description: "Match the valid cases, reject the invalid ones, count the substitutions, then try one hostile string and switch each flag off in turn.",
      totalTime: "PT7M",
      steps: [
        { name: "Paste the pattern itself", text: "Not a string literal: one backslash for \\d, not two. Copying from source code usually leaves an extra layer of escaping." },
        { name: "Set the flags and watch what changes", text: "g, i, m, s, u and y are the six that matter. The match list shows at once whether a pattern is finding one match or every match." },
        { name: "Test what must not match", text: "Real rejections: an empty string, a value one character too long, the same value with a newline in the middle. A pattern that only passes its own example is untested." },
        { name: "Read the capture groups", text: "Check that the group you are using participated. An unmatched group is undefined, and undefined interpolated into a string prints the word." },
        { name: "Preview the replacement and count it", text: "The counter under the result is how many matches were replaced. One means a missing g; a wrong value means a wrong group number." },
        { name: "Try one hostile string", text: "A long run of the repeated unit followed by a character that cannot complete the pattern. If the result is not instant, the pattern has a backtracking problem." }
      ]
    },
    toolsHead: "Test the pattern, then read the cases around it",
    toolsIntro: "The tester runs the engine; the pages below explain the two failures it is best at catching.",
    tools: [
      ["Regex tester", "Live matches, every numbered and named group, all six flags, and a replacement preview from the browser's own replace.", "/dev/regex-tester.html"],
      ["Catastrophic backtracking", "The nested-quantifier shape that turns a short input into exponential work, and the rewrites that remove it.", "/qa/regex-catastrophic-backtracking.html"],
      ["Global regex and lastIndex", "Why a shared /x/g test alternates between true and false, and what resetting the index changes.", "/qa/javascript-regex-global-lastindex.html"],
      ["JavaScript regex cheat sheet", "Groups, lookarounds, escapes and replacement tokens on one page, including the ones that need the u flag.", "/cheatsheets/javascript-regex-cheatsheet.html"]
    ],
    faq: [
      ["Why does my regex work once and fail the second time?", "Because a global or sticky regular expression carries state: lastIndex records where the previous match ended, and the next call starts there. A shared /x/g object tested twice against the same string returns true and then false. Reset lastIndex to zero before reusing it, create the regex inside the function so each call gets its own, or drop the g flag when the only question is whether the string matches at all."],
      ["What is catastrophic backtracking and how do I avoid it?", "It is a pattern that can match the same text in exponentially many ways, so an engine that backtracks tries all of them before failing. Nested quantifiers such as (a+)+ are the classic shape, and the trigger is a long run of the repeated character followed by something that cannot complete the pattern. Avoid it by bounding quantifiers to a real maximum, removing nested quantifiers, anchoring the pattern, and capping the length of the input you match against."],
      ["Why does my capture group print undefined?", "Because the group exists in the pattern but did not participate in the match — it was the other branch of an alternation, or an optional part that was absent. Its value is undefined rather than an empty string, and undefined interpolated into a template becomes the word undefined. The match list in the tester shows such a group as unmatched, which is the fastest way to see that a field you expected to be blank will not be."],
      ["Should I paste a real pattern with a real token in it into a tester?", "The test runs in the tab and sends nothing, so the risk is what happened before the paste: the clipboard, the editor's undo history, and any sync that watches the file. Replace a real token with a dummy of the same shape — the pattern's behaviour usually depends on the shape rather than the value — and keep the real one out of chat windows and screenshots entirely."]
    ],
    seeAlso: ["format-sql-without-rewriting-it", "review-a-diff-before-you-commit", "verify-a-checksum-before-you-run-a-file"]
  },
];

module.exports = { GUIDES8B: GUIDES8B };
