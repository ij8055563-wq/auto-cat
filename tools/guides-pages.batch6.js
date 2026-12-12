/* =====================================================================
   Guide batch 6 — guides 23 to 27 of the /guides/ cluster.

     · 23  merge and split a PDF without uploading it
     · 24a a JWT's claims and expiry, as a checklist
     · 25  five Solana scam patterns and one check for each
     · 26  Base58 address typos on a format with no checksum
     · 27  cron across time zones and DST

   Why these exist: the cluster was thirty-two pages of Solana market
   risk and nothing else, while the /dev/ tools beside it answer a
   second kind of question — a document that must not be uploaded, a
   token that must not be trusted, a schedule that must not fire twice.
   Each guide below hands the job to one free tool that runs in the tab
   and then says what that tool cannot prove.

   Same rules as batches 1-5: free public data and the site's own live
   tools only, no holder count, no profit promise, and every step names
   its limit. The dates are per page: these five were written and
   checked on 12 December 2026, so they carry that day instead of the
   day the first guide shipped.
   ===================================================================== */
"use strict";

const GUIDES6 = [
  /* ==================================================================
     23 · Merge and split a PDF without uploading it
     ================================================================== */
  {
    slug: "merge-and-split-pdf-without-uploading",
    key: "PDF merge and split",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Merge and split PDFs", "Order first, no upload"],
    title: "Merge and Split PDFs Without Uploading: a Page-Order Workflow",
    desc: "How to merge several PDFs in the right order and pull a page range out of one, inside the browser tab: what page ranges mean, where a merge breaks, and the checks before you send it.",
    keywords: "merge pdf without uploading, split pdf pages no upload, combine pdf files free, pdf page range extract, merge pdf in browser, private pdf merge",
    eyebrow: "Guide 23 · PDF workflow",
    h1: "Merge and split PDFs without uploading them: the page-order workflow",
    lede: "A merged PDF is an argument in page order, and a split file is one page that has to stand on its own. Both jobs run in the browser tab; the part that fails is almost never the tool.",
    badges: ["Runs in the tab", "No upload", "Page ranges", "Free", "176 tools · $0"],
    quick: {
      head: "Order first, then ranges, then a page-count check",
      lines: [
        "<b>Decide the order before you open a tool.</b> The merge order becomes the page numbers, the bookmark order and the order of any signature page.",
        "<b>Page ranges are 1-indexed and inclusive.</b> <code>1-3,5</code> is four pages; an open end runs to the last page, and a range that runs past it is clamped with a message rather than silently cut.",
        "<b>Split for the recipient.</b> One statement page goes out as one file, named after the account and the month, with the rest left in the original.",
        "<b>Verify page count and text after the write.</b> A merge that produced eleven pages from twelve files is a silent failure until a reader notices it."
      ]
    },
    sections: [
      {
        h2: "Why the upload is the part worth removing",
        blocks: [
          { p: "A PDF that arrives at you as a work document usually carries something a server should not keep: a signed contract, a passport scan, a payslip, a bank statement, a lease with a deposit figure on it. An upload-based merge site needs that file on its disk to do the work, and what happens to the copy afterwards is described in a policy you did not read." },
          { p: "A page can do the same job without sending anything. The browser hands the file to a script as bytes, the script rearranges the page objects, and the browser offers the result as a download. Nothing leaves the machine, which also means the tool keeps working with the network off." },
          { note: "No upload is a claim about the tool, not about your device. A browser extension with file access, a work laptop with endpoint software, or a synced Downloads folder can still see what the page handles. The upload is the one copy you can remove today." }
        ]
      },
      {
        h2: "The order is the document",
        blocks: [
          { p: "Merge order is not cosmetic. Most readers number pages from the merged file, so the first file you pick becomes page 1 and every page number in a table of contents, a footer or a reference in an email shifts with it. If the packet has a cover sheet, a signed page and an appendix, the order is cover, body, signature, appendix — and it is decided by what the recipient has to do, not by the order the files arrived in." },
          { ul: [
            "<b>Read the first page of each file before adding it.</b> Two files named the same thing, one of them a draft, is the most common merge error.",
            "<b>Keep scans and text together but check rotation.</b> A page scanned sideways stays sideways after a merge; fix it in the source file first.",
            "<b>A signature page stays where it was signed.</b> Moving it after the fact changes what the signed page refers to.",
            "<b>Bookmarks and forms survive a merge only sometimes.</b> Form fields with the same name in two files can merge into one field, so test a form packet by filling it after the merge."
          ] }
        ]
      },
      {
        h2: "What a page range actually means",
        blocks: [
          { p: "Every in-tab PDF tool worth using reads ranges the same way a print dialog does: pages counted from one, both ends included. The differences show up at the edges, and a good tool says so instead of guessing." },
          { table: { head: ["You type", "You get", "The edge"], rows: [
            ["<code>3</code>", "page 3 only", "one-based: page 1 is the first"],
            ["<code>1-3</code>", "pages 1, 2 and 3", "both ends included"],
            ["<code>1-3,5</code>", "pages 1, 2, 3 and 5", "comma-separated, order kept as typed"],
            ["<code>8-</code>", "page 8 to the last page", "open end"],
            ["<code>1-99</code> on a 5-page file", "pages 1-5, with a note", "out of range is clamped, not dropped"],
            ["<code>1-3,2-4</code>", "pages 1-4 once", "a page typed twice is copied once"]
          ] } },
          { p: "Those last two rows are the ones that used to be silent. AutoCat's own PDF page was measured on 12 December 2026 and clamped <code>1-99</code> on a five-page file to 1-5 without a word, and copied pages 2 and 3 twice for <code>1-3, 2-4</code>. Both now print a note under the box while you type: <code>1-99 runs past page 5, so only 1-5 is taken.</code> and <code>Pages 2-3 came up more than once, so each is copied once.</code>" },
          { warn: "A duplicate page in a contract packet is not harmless. The recipient signs the copy they read, and a page that appears twice reads as two different clauses if either copy was edited later." }
        ]
      },
      {
        h2: "Splitting one file into the pages people need",
        blocks: [
          { p: "Splitting is usually about disclosure: one page of a statement for an accountant, one invoice for a reimbursement, one signed page for a file. Pull the range out and leave the original untouched — a tool that rewrites the source file takes the rest of the document with it." },
          { ul: [
            "<b>Name the result after its contents</b> — <code>statement-2026-11-p3.pdf</code> survives an inbox better than <code>document (4).pdf</code>.",
            "<b>Open the split file on its own.</b> A page that reads fine inside a 40-page document can lose an embedded font when it travels alone.",
            "<b>One file per page only when the pages are independent.</b> Splitting a form and its instructions into two files creates two things to lose.",
            "<b>Check the page count after the split</b> against the range you asked for, and check that the last page is the page you expected."
          ] }
        ]
      },
      {
        h2: "The checks before you send",
        blocks: [
          { ol: [
            "Count the pages of the result and compare it with the plan: 3 files of 2, 4 and 1 pages should be 7, not 6.",
            "Search the result for a word that only appears on the page you care about — a name, an invoice number — to prove the text layer came through.",
            "Check the first and last page by eye: a merge often gets the middle right and the cover wrong.",
            "Look at the orientation of any scan, and at whether a two-page spread was scanned as one page.",
            "Open the file in a second viewer. If it opens in the browser and not in a desktop reader, the recipient may be the one who finds out."
          ] },
          { note: "File size is the tell for images. A 12-page text document that grew from 300 KB to 18 MB is carrying scans you did not intend to send." }
        ]
      },
      {
        h2: "What this workflow cannot do",
        blocks: [
          { ul: [
            "<b>It cannot validate a digital signature.</b> A signature covers the bytes it was made over; merging, splitting or even re-saving changes those bytes, so an existing signature stops verifying. The merge is not broken — the document it signed is gone.",
            "<b>It cannot read a password-protected file.</b> Unlock the file in the reader that made it, save an unlocked copy, and merge that.",
            "<b>It cannot make a scan searchable.</b> Text recognition is a different job; a merged scan stays an image.",
            "<b>It cannot repair a damaged file.</b> A truncated download fails the <code>%PDF-</code> header check before any page is read, which is the error a merge tool reports as \"not a PDF\"."
          ] },
          { fine: "Everything above is about the document's structure. None of it says anything about whether the person receiving the file should have it — that decision stays with you." }
        ]
      }
    ],
    howto: {
      name: "Merge and split a PDF in five steps",
      description: "No install, no account, no upload: the file is read in the tab and the result is a download.",
      totalTime: "PT5M",
      steps: [
        { name: "List the files in the order the recipient reads them", text: "Write the order down before opening the tool — cover, body, signature, appendix — and check the first page of each file against that list." },
        { name: "Merge into one file and set nothing else", text: "Add the files in that order, produce the merged document, and open the result before you change anything about it." },
        { name: "Pull the range out with one-based, inclusive ranges", text: "Type the pages the way a print dialog reads them, with a comma between ranges, and read the note the tool prints when a range runs past the last page." },
        { name: "Check page count, text and orientation", text: "Count the pages against the plan, search for a word that belongs to one page only, and look at the first and last page in full." },
        { name: "Keep the original and name the output for its contents", text: "Leave the source file as it was, and name the merged or split file after what it holds and when it was made." }
      ]
    },
    toolsHead: "Do it in the tab, then check it",
    toolsIntro: "One tool does the merge and the split; the pages around it explain the edge cases and the error a broken download gives.",
    tools: [
      ["PDF merge and split", "Merges several files in your order and pulls a page range out of one — all in the tab, nothing uploaded.", "/dev/pdf-merge.html"],
      ["Merge without an upload", "The same job written against the upload sites it replaces, with what each one keeps.", "/alternatives/pdf-merge-without-upload.html"],
      ["Extract one page range", "One range out of a long file, with the original left exactly as it was.", "/alternatives/extract-pages-from-pdf.html"],
      ["When the file is not a PDF", "The %PDF- header check and the error a truncated download produces.", "/errors/pdf-header-not-found.html"]
    ],
    faq: [
      ["Is merging a PDF in a browser tab safe?", "The file is read by the page's own script, so no copy is sent to a server and the tool works with the network off. The limits are the ones on your device: a browser extension that can read page data, endpoint software on a work laptop or a synced Downloads folder can still see the file, and the tab's memory is what caps the file size. Compared with an upload site, the copy you remove is the one on someone else's disk, which is the copy you cannot delete later."],
      ["Can I merge a password-protected PDF?", "Not directly. An encrypted PDF has to be unlocked before its pages can be read, so open it in the reader that knows the password, save an unlocked copy, and merge that one. Keep the encrypted original where it was — an unlocked copy of a payslip or a contract is a different file with different handling rules, and it should not sit in a shared folder after the merge."],
      ["Why did the merged file lose its digital signature?", "Because a signature covers the exact bytes it was created over. Merging adds page objects and rewrites the cross-reference table, so the bytes differ and every verifier reports the signature as invalid — not because the merge is broken, but because the document that was signed no longer exists. If a signature has to survive, merge first and sign the result, or keep the signed file untouched and send the extra pages as a second file."],
      ["Does splitting a PDF reduce its quality?", "No, if the split copies page objects rather than re-rendering them; the text stays text and the images keep their original encoding. Quality drops when a tool prints the pages to a new document, because that re-encodes images at a chosen resolution. A split file that grew much smaller than its share of the original, or whose text can no longer be selected, was re-rendered rather than copied."]
    ],
    seeAlso: ["jwt-claims-and-expiry-verification-checklist", "convert-large-json-csv-locally", "cron-timezone-and-dst-next-run-audit"]
  },

  /* ==================================================================
     24 · A JWT's claims and expiry as a checklist
     ================================================================== */
  {
    slug: "jwt-claims-and-expiry-verification-checklist",
    key: "JWT verification",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Verify a JWT", "Claims, clock, signature"],
    title: "JWT Claims and Expiry: a Verification Checklist for Developers",
    desc: "A seven-point JWT check: decode without trusting, read exp and nbf as seconds, compare aud and iss, refuse alg none, and verify the signature where it can actually be verified.",
    keywords: "jwt claims checklist, jwt expiration verification, decode jwt exp nbf iat, jwt alg none, jwt audience issuer check, jwt clock tolerance, verify jwt signature",
    eyebrow: "Guide 24 · Auth",
    h1: "JWT claims and expiry: the checklist a decoder cannot do for you",
    lede: "A JWT decoder answers what a token says. It never answers whether the token is real, current or meant for you — and those three questions are the ones that decide access.",
    badges: ["7 checks", "Runs in the tab", "No key needed", "Free", "176 tools · $0"],
    quick: {
      head: "Decode first, verify second, never the other way round",
      lines: [
        "<b>The three parts are base64url, not encryption.</b> Anyone holding a token can read its header and payload; the signature is a third part that a decoder does not touch.",
        "<b><code>exp</code>, <code>nbf</code> and <code>iat</code> are NumericDate seconds.</b> A 13-digit millisecond value used as seconds lands in the year 58,910.",
        "<b>Verification needs a key and an algorithm you chose.</b> A page that prints \"valid\" without either is telling you it parsed some JSON.",
        "<b>Access is decided by <code>aud</code>, <code>iss</code> and scope as well.</b> A correctly signed token issued for another service is still the wrong token."
      ]
    },
    sections: [
      {
        h2: "What the three parts are",
        blocks: [
          { p: "A JWT is three base64url strings joined by dots: header, payload, signature. The first two are readable by anyone who has the string — base64url is an alphabet, not a lock — and the third is a digest over the first two, made with a key the issuer holds." },
          { p: "base64url differs from ordinary base64 in three characters: <code>+</code> becomes <code>-</code>, <code>/</code> becomes <code>_</code>, and the trailing <code>=</code> padding is dropped. That is why a token can travel in a URL or a header without escaping, and why pasting one into a decoder that expects standard base64 can fail on a character that is perfectly valid." },
          { note: "A token with two dots and an empty third segment is not a JWT with no signature. It is an unsigned token, and whether that is acceptable is a decision your verifier has to make explicitly — never one the token gets to make." }
        ]
      },
      {
        h2: "The claims that decide access",
        blocks: [
          { table: { head: ["Claim", "What it says", "How it is misread"], rows: [
            ["<code>exp</code>", "the instant the token stops being valid, in seconds", "compared with <code>Date.now()</code> in milliseconds, so it reads as expired in 1970 or valid until year 58,910"],
            ["<code>nbf</code>", "the instant the token starts being valid", "ignored by verifiers that only look at <code>exp</code>, so a token minted for later is accepted now"],
            ["<code>iat</code>", "when it was issued", "trusted as proof of freshness by a client, though it is written by the issuer"],
            ["<code>aud</code>", "the service the token is for", "not checked, so a token for the billing API opens the admin API"],
            ["<code>iss</code>", "who issued it", "not checked, so a token from any tenant of a shared identity provider is accepted"],
            ["<code>sub</code>", "the subject, usually a user id", "read as a display name, or as an email address it does not promise to be"],
            ["<code>jti</code>", "an id for this token", "never stored, so a revoked token stays valid until it expires"]
          ] } },
          { p: "The first four are the ones a bug usually touches. <code>aud</code> and <code>iss</code> are the ones a correctly working implementation usually forgets, because a single-service setup passes every test without them and a second service exposes the gap." }
        ]
      },
      {
        h2: "Clock and units: the 13-digit mistake",
        blocks: [
          { p: "NumericDate is seconds since the epoch. JavaScript's <code>Date.now()</code> is milliseconds, and mixing the two is the most common JWT bug there is, because the two values look like the same kind of number." },
          { p: "A token issued at <code>1796858291</code> with <code>nbf</code> two seconds later and <code>exp</code> sixty seconds after that is three ten-digit numbers. Multiply a millisecond timestamp by one more thousand — <code>1796859184997</code> — and read it as seconds, and the verifier places the expiry at <code>+058910-03-15T07:23:17.000Z</code>. The token is then valid until the year 58,910, which is the same as never expiring." },
          { p: "The opposite direction fails loudly instead: a ten-digit value compared with milliseconds reads as January 1970, so a developer sees \"expired at 1970-01-01\" and starts looking at the issuer rather than at the units." },
          { ul: [
            "<b>Compare seconds with seconds.</b> <code>Math.floor(Date.now() / 1000)</code>, or the library's own clock.",
            "<b>Allow a small tolerance, and make it explicit.</b> A <code>nbf</code> two seconds in the future raises <code>NotBeforeError: jwt not active</code> at zero tolerance and passes at five; both behaviours are correct, but only one is written down in your config.",
            "<b>Watch the server clock.</b> A container without NTP drifts, and a drifted clock rejects valid tokens before it ever accepts an invalid one."
          ] }
        ]
      },
      {
        h2: "Algorithm, key and the alg:none trap",
        blocks: [
          { p: "The header's <code>alg</code> tells a verifier how to check the signature. If the verifier takes that value from the token instead of from its own configuration, the token chooses its own lock. <code>alg: none</code> is the historical version: a naive verifier reads \"no signature required\" and accepts, and every well-known library has refused it for years." },
          { p: "The subtler version is key confusion between symmetric and asymmetric algorithms. A verifier configured for RS256 that accepts HS256 from the token will use the public key as an HMAC secret, and the public key is public — so anyone can mint a token that verifies." },
          { ol: [
            "Pin the accepted algorithms in the verifier, and reject anything else before reading the payload.",
            "Select the key by <code>kid</code> from a key set you fetched yourself, and cache it with its own expiry.",
            "Verify the signature over <code>header.payload</code> exactly as it arrived, before any JSON parsing of the payload.",
            "Reject a token whose header names an algorithm your key material cannot check."
          ] },
          { warn: "A decoder in a browser tab can show you <code>alg</code>, and nothing more. It has no key, so it cannot tell you whether the signature is right — only whether the token's own header claims an algorithm you expect." }
        ]
      },
      {
        h2: "What a browser decoder can and cannot prove",
        blocks: [
          { p: "The free JWT decoder on this site turns the header and payload into readable JSON and prints <code>exp</code>, <code>nbf</code> and <code>iat</code> as UTC times, which is the fastest way to answer \"has this token expired, and when does it start\". It never claims the signature is verified, because it has nothing to verify with." },
          { ul: [
            "<b>It proves the token parses and what the claims say.</b> That is useful when debugging an integration or pasting a token from a bug report.",
            "<b>It cannot prove the issuer issued it.</b> A forged payload decodes exactly as well as a real one.",
            "<b>It cannot tell you whether the audience is right</b> unless you know which service the token was meant for.",
            "<b>A token is a bearer credential.</b> Anyone who reads it can use it until it expires, so paste it only into a tool that runs on your own machine and treat a token in a chat message as already leaked."
          ] }
        ]
      },
      {
        h2: "The seven-point checklist",
        blocks: [
          { ol: [
            "Split the token on dots and require exactly three parts, or an explicitly allowed unsigned form.",
            "Decode the header and check <code>alg</code> against the algorithms your verifier accepts.",
            "Decode the payload and read <code>exp</code>, <code>nbf</code> and <code>iat</code> as seconds, with a tolerance you chose.",
            "Check <code>aud</code> against your own identifier and <code>iss</code> against the issuer you trust.",
            "Check <code>sub</code> and scope against the resource being requested — an authenticated user is not an authorised one.",
            "Verify the signature server-side with the key for that <code>kid</code>, over the bytes as received.",
            "Record <code>jti</code> if revocation matters, and decide what happens to a token that is still within <code>exp</code> but has been revoked."
          ] },
          { note: "Six of the seven checks are cheap and local. The one that needs a key is the only one a client cannot do for the server, which is exactly why the client must not be the one deciding access." }
        ]
      }
    ],
    howto: {
      name: "Check a JWT in six steps",
      description: "Decoding takes a second; the decisions about the claims are what the six steps are for.",
      totalTime: "PT6M",
      steps: [
        { name: "Split the token and count the parts", text: "Require three dot-separated segments, or an explicitly allowed unsigned token, and reject anything else before decoding." },
        { name: "Decode the header and check the algorithm", text: "Read alg and kid, compare alg with the list your verifier accepts, and refuse anything the key material cannot check." },
        { name: "Decode the payload and convert the dates", text: "Print exp, nbf and iat as UTC times and confirm they are ten-digit seconds, not thirteen-digit milliseconds." },
        { name: "Compare audience, issuer and subject", text: "Check aud against your service, iss against the issuer you trust, and sub and scope against the resource being asked for." },
        { name: "Verify the signature where the key is", text: "Verify server-side over header.payload as received, with the key selected by kid from a set you fetched yourself." },
        { name: "Decide what a revoked token does", text: "If the token can be revoked before exp, store jti and check it; if not, say so and shorten the lifetime." }
      ]
    },
    toolsHead: "Decode it in the tab, verify it on the server",
    toolsIntro: "The decoder reads claims and dates; the two answers below explain why that is not verification, and where the clock breaks.",
    tools: [
      ["JWT decoder", "Header, payload and claims, with exp, nbf and iat printed as UTC — in the tab, and honest about the signature.", "/dev/jwt-decoder.html"],
      ["Decoding is not verifying", "What a decoder does not touch, with the forged-payload example and the verifier that catches it.", "/qa/jwt-decode-vs-verify-security.html"],
      ["The exp and nbf time-zone bug", "Two seconds of nbf, a 43-second token and the 9-hour gap between a UTC day and a local one.", "/qa/jwt-exp-nbf-timezone-utc-bug.html"],
      ["JWT claims cheat sheet", "The registered claims and headers on one page, for the moment the token is open beside the code.", "/cheatsheets/jwt-claims-and-headers-cheatsheet.html"]
    ],
    faq: [
      ["Is it safe to paste a JWT into an online decoder?", "Only if the tool runs entirely in your browser and you trust the page. A JWT is a bearer credential: whoever holds the string can use it until it expires, without any further proof. A decoder that runs in the tab sends nothing, and the one on this site has no upload endpoint, but the token still sits in the page's memory and could be read by an extension with access. For a token from a production system, decode it on your own machine."],
      ["Why does my JWT show an expiry in 1970?", "Because a ten-digit seconds value was compared with milliseconds. January 1970 is what a value like 1,796,858,291 looks like when it is read as milliseconds since the epoch. The token is fine; the comparison is not. Divide by 1,000 before comparing, or compare seconds with seconds. The reverse mistake — a 13-digit millisecond value read as seconds — does not fail loudly; it puts the expiry tens of thousands of years away, which is worse."],
      ["Can a client-side expiry check replace server verification?", "No. A client check is a convenience that stops the app from sending a request it knows will fail; the server still has to verify the signature, the audience and the issuer, because the client and everything it holds can be modified. A token with a valid-looking <code>exp</code> and a forged payload passes every client check there is. Treat the client as a display, the server as the gate."],
      ["What does clock tolerance do in a JWT verifier?", "It widens the window around <code>nbf</code> and <code>exp</code> so small clock differences between machines do not reject a valid token. With zero tolerance, a token whose <code>nbf</code> is two seconds ahead raises <code>NotBeforeError: jwt not active</code>; with five seconds of tolerance the same token verifies. The value should be small and written down — a large tolerance is an expired token with extra steps."]
    ],
    seeAlso: ["convert-large-json-csv-locally", "merge-and-split-pdf-without-uploading", "cron-timezone-and-dst-next-run-audit"]
  },

  /* ==================================================================
     25 · Five scam patterns, one check each
     ================================================================== */
  {
    slug: "solana-scam-patterns-address-poisoning-airdrops",
    key: "Scam patterns",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Five Solana scams", "One check for each"],
    title: "Five Solana Scam Patterns and the One Check That Catches Each",
    desc: "Address poisoning, fake airdrops, impersonation tokens, dust refunds and approval drainers: five patterns that copy something you already trust, and the exact check that separates them.",
    keywords: "solana scam patterns, address poisoning solana, fake airdrop claim site, solana impersonation token, dust attack refund scam, solana approval drainer",
    eyebrow: "Guide 25 · Scam patterns",
    h1: "Five Solana scam patterns, and the five-step check that catches each",
    lede: "Most Solana scams are not a broken contract. They are a copy of something you already trust — a past transfer, a project's ticker, a support account — placed where you will read it as real.",
    badges: ["5 patterns", "1 check each", "Free public data", "No wallet", "176 tools · $0"],
    quick: {
      head: "Compare the whole address, not the two ends of it",
      lines: [
        "<b>Address poisoning</b> puts a lookalike into your transaction history, hoping you copy it next time. Compare all 32 bytes, not the first and last four characters.",
        "<b>A claim link is never a reason to sign.</b> An airdrop that needs a signature to \"unlock\" is asking for your tokens, not giving you theirs.",
        "<b>A ticker is not an identity.</b> A token reusing a real name is checked against the official mint address, never against the name.",
        "<b>Dust with a refund request is bait.</b> Nothing legitimate needs you to send SOL back to an address you did not choose."
      ]
    },
    sections: [
      {
        h2: "Why each pattern works on a careful person",
        blocks: [
          { p: "None of the five depends on you being careless. Each one is built from something you legitimately did: you transferred to a friend, you followed a project, you claimed a drop, you received a token, you connected a wallet to a dApp. The scam inserts itself one step after a real action, where a habit takes over." },
          { ul: [
            "<b>Address poisoning</b> imitates a past transfer inside your own history.",
            "<b>The fake airdrop</b> imitates a claim you may already have done elsewhere.",
            "<b>The impersonation token</b> imitates a project by name and ticker.",
            "<b>The dust refund</b> imitates a mistake someone made to you.",
            "<b>The approval drainer</b> imitates a dApp you have used."
          ] },
          { note: "The check for all five has the same shape: stop reading the story and read the object — the full address, the mint, the transaction's instructions, the domain. The story is the part that was built for you." }
        ]
      },
      {
        h2: "1 · Address poisoning in your own history",
        blocks: [
          { p: "A small transfer arrives from an address whose first four and last four characters match one you send to regularly. It costs the sender a fraction of a cent per wallet. Later, in a hurry, you open your history, copy the familiar-looking address without reading the middle, and send the real amount to the attacker." },
          { p: "The middle is the whole address. Base58 has no checksum, so a lookalike is not a corrupted version of your friend's address; it is a different, perfectly valid address that happens to share its visible ends. Wallets that display truncated addresses make this pattern cheap to run and hard to see." },
          { ol: [
            "Never copy a recipient from transaction history. Keep the address in your own notes or address book, entered once from a source you checked.",
            "When you must compare two addresses, compare the full string, or decode both to bytes and compare the 32-byte values.",
            "Treat an unexpected tiny incoming transfer as a label, not a payment: it exists to be copied."
          ] }
        ]
      },
      {
        h2: "2 · The airdrop that needs a signature",
        blocks: [
          { p: "A token you never bought appears in your wallet, and with it a claim site. The site asks you to connect and sign. What the signature does is written in the transaction, not in the page: a <code>SetAuthority</code> that hands over your account, an approval that lets the site move a token, or a transfer of everything visible." },
          { p: "The page cannot do anything your signature does not authorise, which is why the request is dressed up as an unlock, a verification or an eligibility check. A genuine distribution does not need your signature at all: tokens are sent to addresses, not claimed with a key." },
          { ul: [
            "<b>Read the request in the wallet, not in the page.</b> The wallet shows the program, the instruction and the account being changed.",
            "<b>Refuse any request that changes an authority</b> — mint, freeze, owner or delegate — from a site you did not open on purpose.",
            "<b>Revoke afterwards if you already signed.</b> An approval can be removed; a transferred balance cannot."
          ] },
          { warn: "A signature is not a login. If a site calls it \"connect to verify\" and the wallet shows a transaction rather than a message, the site is asking for an authority, whatever the page says." }
        ]
      },
      {
        h2: "3 · Impersonation tokens and copied sites",
        blocks: [
          { p: "A new token uses a well-known project's name, ticker and logo, sometimes with a Unicode character swapped in the ticker. The pool is real, the price chart is real, and the site is a copy of the project's site on a lookalike domain. The only thing that differs is the mint address, and nothing in a chart shows it prominently." },
          { ol: [
            "Get the mint from the project's own pinned post or the pool you already trade in — not from a search result, not from a reply.",
            "Compare the full mint address, and decode it to bytes if two versions differ only in case.",
            "Check the domain character by character before connecting; a homoglyph or an extra hyphen is enough.",
            "Read the mint's authorities and Token-2022 extensions before buying, because an impersonation token has no reason to be safe underneath."
          ] },
          { p: "The chart and the pool can be entirely genuine while the token is worthless. A scam token can have deep liquidity that the deployer owns, so depth proves the market exists, not that anyone else is buying." }
        ]
      },
      {
        h2: "4 · Dust and the refund request",
        blocks: [
          { p: "A transfer you did not expect arrives with a memo, or a message follows it: \"sent by mistake, please return\". The amount is small enough to feel like a rounding error and large enough to feel unfair to keep. Returning it is the point of the pattern: the return proves the two wallets are controlled by one person, and it pays the attacker directly." },
          { p: "There is no on-chain way to undo a transfer, and no legitimate protocol asks a stranger to return dust. A real sender who made a mistake can see the address they sent to and has no claim on your cooperation; a scammer needs it." },
          { ul: [
            "<b>Do not return to an address you did not choose.</b> The refund is a payment, and it is unrecoverable like any other.",
            "<b>Do not reply to the memo or the DM.</b> A reply confirms the wallet is active and read by a person.",
            "<b>Keep the token out of sight.</b> Most wallets let you hide a token without touching the account that holds it."
          ] }
        ]
      },
      {
        h2: "5 · The approval drainer behind a familiar dApp",
        blocks: [
          { p: "A site copies a dApp's interface and asks you to connect a wallet, then to approve spending. The approval is the attack: an unlimited delegate over a token you hold, or an authority change, which the site can exercise later when nobody is watching the page." },
          { ol: [
            "Check the domain before connecting, and check it again after a redirect from a link in a DM.",
            "Approve a limited amount where the token supports it, and revoke when the job is done.",
            "Review existing approvals periodically: a wallet that has connected to a dozen sites carries a dozen permissions.",
            "Use a separate wallet for new sites, holding only what that experiment needs."
          ] },
          { note: "Revoking is a transaction and costs a fee, so the habit costs something. It is still cheaper than the alternative, and a wallet with no approvals cannot be drained by one." }
        ]
      },
      {
        h2: "What these five checks cannot do",
        blocks: [
          { ul: [
            "<b>They cannot see intent.</b> A lookalike address and a legitimate second wallet held by the same person look identical on chain.",
            "<b>They cannot recover a transfer.</b> A confirmed transaction is final; no check brings it back.",
            "<b>They cannot make a token safe.</b> They can show that a mint's authorities are revoked and its pool is deep, which is not the same as the team being honest.",
            "<b>They cannot tell you who is behind a support account.</b> A DM offering help after a loss is the sixth pattern, and the answer is the same: verify the handle against the project's own page, and never share a seed phrase with anyone."
          ] },
          { fine: "The one habit under all five: read the object, not the story. The address, the mint, the instruction and the domain are facts; the message around them was written to make you skip." }
        ]
      }
    ],
    howto: {
      name: "Run the five-step scam check",
      description: "Each step takes under a minute and needs no wallet connection.",
      totalTime: "PT5M",
      steps: [
        { name: "Compare the full address, not the ends", text: "Decode both addresses and compare the 32 bytes, or compare the whole string character by character; never copy a recipient out of transaction history." },
        { name: "Read what the signature actually authorises", text: "In the wallet, read the program and instruction a request produces; refuse any authority change or approval from a site you did not open on purpose." },
        { name: "Check the mint against an official source", text: "Take the mint from the project's pinned post or the pool you already trade in, and compare the whole address, including case." },
        { name: "Refuse every refund request", text: "Do not send anything back to an address you did not choose, and do not reply to a memo or a DM that asks you to." },
        { name: "Review and revoke approvals", text: "List the approvals the wallet carries, revoke the ones a finished job left behind, and keep experiments in a wallet that holds little." }
      ]
    },
    toolsHead: "Read the object, free",
    toolsIntro: "Four pages that turn the story into something checkable: an address, a risk read, a signature and an approval list.",
    tools: [
      ["Base58 to bytes", "Turn an address into its 32 bytes and its hex, so a lookalike can be compared exactly.", "/dev/base58.html"],
      ["Token scan", "Price, pool depth, authorities and the free risk summary for the mint in front of you.", "/scan/"],
      ["Drainer signatures", "What a SetAuthority request looks like before you sign it, and what it costs to revoke.", "/guides/solana-wallet-drainer-signatures.html"],
      ["Revoke approvals", "The approval list a wallet carries, and how to remove one without closing the account.", "/guides/how-to-revoke-solana-token-approvals.html"]
    ],
    faq: [
      ["How do I know an address is a copy of one I use?", "Compare the whole string, or decode both addresses to bytes and compare those. Truncated displays hide the middle, which is exactly where a poisoning address differs. A wallet address is 32 bytes written in base58, usually 43 or 44 characters, so anything shorter was cut off before it reached you. If you saved the address once from a verified source, read it from that saved copy rather than from a chat or a history list."],
      ["Can a dust transfer steal anything on its own?", "No. An incoming transfer gives you an asset; it cannot move what you already hold. The danger is what you do next: copying the sender's address as a recipient, or replying to the memo, or returning the amount. The token itself may be worthless, and interacting with a token's own program is where a transfer hook or a malicious extension could matter, so the safest response is to leave it alone and hide it in the wallet."],
      ["A token with a real project's name appeared in my wallet — is it the real one?", "Almost certainly not, and the name is not evidence either way. Take the mint address from the project's own pinned post or from the pool you already trade in, then compare it with the token in your wallet. An impersonation token can have a real pool and a real chart, because anyone can create both. If the mint differs at any character, it is a different token, whatever it is called."],
      ["I already signed a claim site — what now?", "Move what the compromised authority can reach to a fresh wallet you control, then revoke the approval from the wallet that granted it. If the signature changed an authority you no longer hold, the account is gone and no revoke can bring it back; the remaining move is to stop using that wallet for anything that holds value. Do not accept help from anyone who messages you after the loss — a recovery offer is the same scam with a second step."]
    ],
    seeAlso: ["how-to-spot-fake-solana-contract-address", "solana-wallet-drainer-signatures", "how-to-revoke-solana-token-approvals"]
  },

  /* ==================================================================
     26 · Base58 typos
     ================================================================== */
  {
    slug: "base58-address-typo-and-checksum-limits",
    key: "Base58 typos",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Catch an address typo", "32 bytes, no checksum"],
    title: "Base58 Address Typos: a 32-Byte Check for a Format With No Checksum",
    desc: "Solana addresses carry no checksum, so one wrong character is a valid address for another wallet. Decode to 32 bytes, compare the bytes, and confirm the account before you send.",
    keywords: "solana address typo, base58 checksum, solana address invalid, base58 32 bytes, solana address length, check solana address before sending",
    eyebrow: "Guide 26 · Addresses",
    h1: "Catching a Base58 typo when the format has no checksum to catch it",
    lede: "Base58 was chosen to be short and easy to copy, not safe to mistype. On Solana a single wrong character does not fail a check — it becomes someone else's address.",
    badges: ["32 bytes", "No checksum", "Runs in the tab", "Free", "176 tools · $0"],
    quick: {
      head: "Decode it, count the bytes, compare the bytes",
      lines: [
        "<b>Every 32-byte string is a valid Solana address.</b> There is no checksum field, so a typo produces a working address rather than an error.",
        "<b>Four characters never appear:</b> <code>0</code>, <code>O</code>, <code>I</code> and <code>l</code>. Typing one fails immediately; changing any other character usually does not.",
        "<b>A correct address decodes to exactly 32 bytes</b> and is 43 or 44 characters long, never 42, never 45.",
        "<b>\"Account not found\" is not proof of a typo.</b> An unused address and a mistyped one answer the same way."
      ]
    },
    sections: [
      {
        h2: "Why a typo can be a valid address",
        blocks: [
          { p: "A Solana public key is 32 bytes. Base58 writes those bytes with an alphabet of 58 characters chosen to avoid lookalikes, and it adds nothing else: no version byte, no checksum, no length marker. Any 32 bytes are a valid public key, so any correctly spelled base58 string of the right length is a valid address — including one you produced by hitting the wrong key." },
          { p: "Bitcoin's base58check adds four checksum bytes, which is why a mistyped Bitcoin address is usually rejected by the wallet. Solana deliberately does not, because the checksum cost characters in a format used constantly in URLs and QR codes, and because an address is meant to be copied rather than typed." },
          { table: { head: ["Character typed", "What happens", "Why"], rows: [
            ["<code>0</code>, <code>O</code>, <code>I</code>, <code>l</code>", "decode fails at that character", "not in the alphabet: 123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"],
            ["any other wrong character", "a different, valid address", "58 choices all decode"],
            ["case flip", "a different, valid address", "base58 is case-sensitive"],
            ["two characters swapped", "usually a different, valid address", "no positional checksum"],
            ["one character dropped", "sometimes invalid, sometimes valid", "43 characters can still decode to 32 bytes"]
          ] } }
        ]
      },
      {
        h2: "Decode to bytes, then compare bytes",
        blocks: [
          { p: "Comparing two base58 strings by eye is a memory test; comparing their bytes is a fact. Decoding also settles the length question, because the number of bytes is what the protocol uses and the number of characters is only how those bytes were written." },
          { ul: [
            "<b>32 bytes exactly.</b> A decoded length of 31 or 33 is a corrupted or truncated address, not a wallet.",
            "<b>43 or 44 characters in base58.</b> 32 bytes need 44 characters at most, and leading zero bytes are written as leading <code>1</code>s, which can make the string shorter than a naive estimate.",
            "<b>Compare hex, not text.</b> A hex string of 64 characters has one spelling; base58 of the same bytes can differ in case and still be the same value — but a case difference in an address you typed is a different address.",
            "<b>Keep the compare case-sensitive.</b> Two strings that differ only in case are different addresses, even though a case-insensitive tool would call them equal."
          ] }
        ]
      },
      {
        h2: "The checks that catch a wrong recipient",
        blocks: [
          { p: "The real defence is not a checksum but a source you trust and a routine that never improvises. Four checks, in the order they cost you time:" },
          { ol: [
            "<b>Read it from where it was saved.</b> An address book entry, a contact card or a QR code from the recipient beats any transcription.",
            "<b>Compare the full string with the source</b>, or decode both and compare the bytes; a middle-character difference is the one that hurts.",
            "<b>Send a small test amount first</b> on any new recipient, confirm it arrived, then send the rest.",
            "<b>Confirm the receiving account exists</b> — a funded address answers with an owner and a balance, while an unused one answers empty, which is exactly what a typo looks like."
          ] },
          { warn: "The last check cannot be inverted. A fresh address with no history is legitimate and empty; a mistyped address is also empty. \"No account\" tells you the address has not been used, not that it was typed wrong." }
        ]
      },
      {
        h2: "Where typos actually enter",
        blocks: [
          { ul: [
            "<b>From a screenshot.</b> Text recognition confuses <code>l</code> and <code>1</code>, <code>O</code> and <code>0</code>, and often drops a character at a line break.",
            "<b>From a chat with formatting.</b> Zero-width characters, a non-breaking space or an auto-linked scheme can travel with the address and survive a copy.",
            "<b>From a phone keyboard.</b> Autocapitalisation changes the first letter, and case matters.",
            "<b>From a truncated display.</b> Wallets that show <code>AbCd…WxYz</code> invite a comparison of the ends, which is the address-poisoning pattern.",
            "<b>From a spreadsheet.</b> A long value pasted into a numeric cell loses digits before you ever copy it out."
          ] },
          { p: "Each of these leaves the same signature: a string that decodes to 32 bytes and looks right at both ends. The decode is the only step that treats the whole string as data." }
        ]
      },
      {
        h2: "A send routine that survives a typo",
        blocks: [
          { ol: [
            "Decode the address and confirm it is exactly 32 bytes.",
            "Compare the decoded hex with the hex of the address you trust, if you have one; if not, compare the full string with the source you read it from.",
            "Send a small amount and wait for confirmation, not for the pending state.",
            "Check that the recipient's balance or history shows the transfer before sending the rest.",
            "Keep the address in the address book after the first success, and stop copying it from anywhere else."
          ] },
          { note: "A test transfer costs a base fee and a priority fee, and it is the only step on this list that proves the address belongs to who you think — because it proves a human on the other side can see it." }
        ]
      },
      {
        h2: "What a decode cannot tell you",
        blocks: [
          { ul: [
            "<b>It cannot tell you who owns the address.</b> A valid address may be an exchange deposit address, a contract, a burn address or a stranger.",
            "<b>It cannot catch a completed substitution.</b> If the string was replaced from the start with another valid address, decoding says 32 bytes and nothing more.",
            "<b>It cannot undo a send.</b> A confirmed transfer is final; the routine above is the whole protection.",
            "<b>It cannot verify a signature.</b> Decoding shows the key, not the key's holder."
          ] },
          { fine: "The habit that covers all four: copy from a source you saved, decode once, send a test. None of the three needs an account, a wallet or a paid service." }
        ]
      }
    ],
    howto: {
      name: "Check an address before sending in five steps",
      description: "One paste and one test transfer, with nothing installed and no wallet connected to the checker.",
      totalTime: "PT5M",
      steps: [
        { name: "Paste the address into a Base58 decoder", text: "The decoder shows hex and a byte array, so the string stops being a sequence of letters and becomes data you can compare." },
        { name: "Count the decoded bytes", text: "Require exactly 32; 31 or 33 is a corrupted address and 43 or 44 characters is the normal spelling of 32 bytes." },
        { name: "Compare the whole address with its source", text: "Compare against the saved entry or the recipient's own message, character by character, and never against a truncated display." },
        { name: "Send a test amount and wait for confirmation", text: "Confirm the transfer in the recipient's history before sending the rest; a pending state proves nothing yet." },
        { name: "Save the address after the first success", text: "Keep it in the address book and stop copying it from chats, screenshots or history." }
      ]
    },
    toolsHead: "Decode and compare, free",
    toolsIntro: "One converter does the byte check; the pages beside it explain the missing checksum and the address a lookalike copies.",
    tools: [
      ["Base58 to hex", "Address to hex and to a [u8; 32] array, with a bad character pointed out where it is.", "/dev/base58.html"],
      ["Why Solana has no checksum", "The alphabet, the 32 bytes and what a Bitcoin-style checksum would have caught.", "/qa/solana-base58-no-checksum-pitfalls.html"],
      ["Spot a fake address", "The substitution and lookalike patterns, and the full-address comparison that catches them.", "/guides/how-to-spot-fake-solana-contract-address.html"],
      ["Token scan", "Once the mint is right, read its authorities, pool and risk summary before buying.", "/scan/"]
    ],
    faq: [
      ["Does Solana use a checksum on addresses?", "No. A base58 Solana address is the 32-byte public key written out, with no version prefix and no checksum suffix. Bitcoin's base58check adds four checksum bytes, so a typo is usually rejected; Solana does not, which is why a mistyped address is accepted by every wallet as a different destination. The only reliable checks are reading the address from a saved source, decoding it to 32 bytes and sending a test amount."],
      ["Why is a Solana address sometimes 43 characters and sometimes 44?", "Because base58 is not a fixed 8 bits per character. Thirty-two bytes need 44 characters at most, and a leading zero byte is written as a leading <code>1</code>, which is a single character for a whole byte. The bytes are always 32; the spelling varies with the leading values. A shorter string is fine if it still decodes to 32 bytes, and a 45-character string is never a Solana address."],
      ["Can a typo send my tokens to a wallet someone actually owns?", "Yes, and that is the uncomfortable part. Changing one character usually produces another valid 32-byte key. Whether anyone holds its private key is unknown and unknowable from the address, so the tokens may be lost forever or may land in a stranger's wallet that was never intended. Either way the transaction is final, which is why the test send exists: it turns the question into a small, known loss instead of a large one."],
      ["What does a leading '1' mean in a Solana address?", "A <code>1</code> is zero in base58, and leading <code>1</code>s represent leading zero bytes of the 32-byte key. They are part of the address and must be kept: dropping one changes the bytes and produces a different key. The same rule makes a dropped or added character at the end just as dangerous, because there is nothing in the format that notices."]
    ],
    seeAlso: ["how-to-spot-fake-solana-contract-address", "solana-scam-patterns-address-poisoning-airdrops", "airdrop-list-csv-checks-before-sending"]
  },

  /* ==================================================================
     27 · Cron across time zones and DST
     ================================================================== */
  {
    slug: "cron-timezone-and-dst-next-run-audit",
    key: "Cron time zones",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Audit a cron schedule", "Clock, DST, next runs"],
    title: "Cron Across Time Zones and DST: an Audit of the Next Ten Runs",
    desc: "Cron has no time-zone field. What sets the clock a job runs on, how DST skips an hour or repeats one, and how to read the next ten run times before a schedule is trusted.",
    keywords: "cron timezone, cron dst, cron runs twice dst, crontab timezone utc, cron next run times, cron job wrong hour, cron 2:30 spring forward",
    eyebrow: "Guide 27 · Scheduling",
    h1: "Cron, time zones and DST: audit the next ten runs, not the expression",
    lede: "A cron expression describes a wall clock, and the wall clock belongs to the machine that runs it. Most \"the job fired at the wrong time\" reports are a time-zone mismatch, not a syntax error.",
    badges: ["Next 10 runs", "5 clocks", "Runs in the tab", "Free", "176 tools · $0"],
    quick: {
      head: "Find the clock first, then read the runs",
      lines: [
        "<b>Cron has no time-zone field.</b> The five fields are read on the host's clock, which is UTC on most servers and local time on a laptop.",
        "<b>DST makes an hour disappear and an hour repeat.</b> A 02:30 job does not run on the spring-forward day; an hourly job can run twice on the fall-back day.",
        "<b>KST has no DST.</b> Asia/Seoul is a fixed +09:00, so a job pinned to it keeps its hour all year — and drifts against a UTC schedule only if someone changes one of them.",
        "<b>Read the next ten runs in two zones</b> before trusting the expression; the tenth run is where a monthly or yearly mistake shows up."
      ]
    },
    sections: [
      {
        h2: "Cron has no time-zone field",
        blocks: [
          { p: "The five fields are minute, hour, day of month, month and day of week. There is no sixth field for a zone, no suffix for an offset and no way to write \"09:00 in Seoul\" in the expression itself. The clock comes from the process: the daemon's <code>TZ</code>, the container's environment, or the platform's own default." },
          { p: "Some implementations read a zone from the crontab, as a <code>CRON_TZ</code> or <code>TZ</code> line above the entries, and some ignore both. systemd timers have their own <code>OnCalendar</code> syntax with an explicit zone. A hosted scheduler usually runs everything in UTC and lets the UI show a local preview, which is a different clock again." },
          { table: { head: ["Where the job runs", "What the clock usually is", "The trap"], rows: [
            ["a VPS crontab", "the machine's local time, often UTC", "installed as a local-time image, then changed to UTC later"],
            ["a container", "UTC unless TZ is set", "the image sets TZ in one layer and the entrypoint overrides it"],
            ["systemd timer", "<code>OnCalendar</code> in local time unless a zone is given", "the host zone changes at a migration"],
            ["GitHub Actions", "UTC only", "the expression looks local and is not"],
            ["a hosted cron UI", "UTC behind a local preview", "the preview is right and the schedule is not"]
          ] } }
        ]
      },
      {
        h2: "The three clocks in one job",
        blocks: [
          { p: "A scheduled job usually touches three clocks, and the bug is almost always a disagreement between two of them. The scheduler decides when to start; the application decides what \"today\" means; the database decides how a timestamp is stored." },
          { ul: [
            "<b>The scheduler clock</b> is the one the expression is read on.",
            "<b>The application clock</b> is whatever the runtime's default zone is — often UTC, sometimes the host's, occasionally a hard-coded local zone in a framework config.",
            "<b>The database clock</b> may store UTC while a query groups by a local date, which shifts the daily boundary by nine hours in Seoul.",
            "<b>The report clock</b> is the reader's, and it is the one that decides whether yesterday's numbers look complete."
          ] },
          { note: "A job that runs at 00:05 UTC reports \"yesterday\" for a reader in Seoul at 09:05, and \"today\" for a reader in New York at 19:05 the previous evening. Neither is wrong; the schedule and the audience are simply on different clocks." }
        ]
      },
      {
        h2: "What DST does to a schedule",
        blocks: [
          { p: "Daylight saving moves the wall clock, not the timeline. In the spring the clock jumps from 02:00 to 03:00 local, so a job set for 02:30 has no 02:30 that day and most cron implementations simply skip it. In the autumn the clock falls back from 02:00 to 01:00, so the hour between 01:00 and 02:00 happens twice and an hourly job can run twice — or the second pass is skipped, depending on the daemon." },
          { p: "Korea does not observe daylight saving: Asia/Seoul has been a fixed +09:00 since 1988, so a schedule written for a Korean audience keeps its hour every day of the year. A job that must follow a US or European business day is the one that needs the audit, because its local time moves twice a year while UTC does not." },
          { ul: [
            "<b>US Eastern:</b> second Sunday in March and first Sunday in November.",
            "<b>Europe:</b> last Sunday in March and last Sunday in October.",
            "<b>Neither zone appears in the cron expression.</b> The transition is applied by the system's zone database, which is why an outdated tzdata package can move a job by a week.",
            "<b>A finance or payroll job tied to a local hour</b> should either run in UTC with the mapping written down, or run a few hours away from the transition."
          ] },
          { warn: "A missed 02:30 run on the spring-forward day is silent. There is no error, no retry and no log line unless the job itself writes one, so the first sign is a report that never arrived." }
        ]
      },
      {
        h2: "Six fields, seconds and the day-of-week rule",
        blocks: [
          { p: "Not every cron is five fields. Quartz-style expressions add seconds as the first field and a year as an optional seventh, which is why an expression pasted from a Java scheduler into a Linux crontab fires at a surprising rate. The weekday numbering also differs: Quartz counts 1 as Sunday and 7 as Saturday, while a Linux crontab counts 0 as Sunday." },
          { p: "The day-of-month and day-of-week fields are ORed when both are restricted, not ANDed. <code>0 0 13 * 5</code> fires on every 13th and every Friday — 627 runs across 2027-2036 — rather than on the 15 Fridays that fall on a 13th. Reading the expression as \"Friday the 13th\" is a common reason a job runs ten times more often than expected." },
          { ul: [
            "<code>*/5</code> in the minute field means every five minutes; a bare <code>5</code> means five minutes past the hour.",
            "<code>0 9 * * *</code> is 09:00 on whatever clock the daemon uses — not 09:00 for your reader.",
            "A restricted day-of-month with a restricted day-of-week runs on either match.",
            "Seconds in the first field turn a five-minute schedule into a five-second one."
          ] }
        ]
      },
      {
        h2: "Read the next ten runs, in two zones",
        blocks: [
          { ol: [
            "Write down the clock the job actually runs on, not the one you assume.",
            "Paste the expression into a parser and read the next ten runs in that clock.",
            "Convert the boundary runs — the first, the tenth and any that land near midnight — into the business zone and into UTC.",
            "Check a monthly expression across a month boundary, and a yearly one across the transition dates.",
            "If a run lands in a DST gap, move the job to 03:30 local or run it in UTC and document the local hour it corresponds to."
          ] },
          { p: "Ten runs is the smallest number that exposes the usual mistakes: a monthly job that only fires on the 31st, a weekly job whose weekday numbering is off by one, and a daily job whose local hour shifts twice a year." }
        ]
      },
      {
        h2: "A quarterly audit that takes ten minutes",
        blocks: [
          { ul: [
            "<b>List every job with the clock it runs on.</b> The list is the inventory; the expressions are details.",
            "<b>Pin critical jobs to UTC</b> and write the local hour beside them, so a host migration cannot move them.",
            "<b>Alert on absence, not only on failure.</b> A job that never started writes no error; a dead-man check notices the missing heartbeat.",
            "<b>Record the expected next run</b> for the jobs that matter, and compare it after any infrastructure change.",
            "<b>Check tzdata with the rest of the image.</b> An outdated zone database moves a DST transition or a historical offset without touching your code."
          ] },
          { fine: "Everything here can be checked without a shell: a parser, a zone converter and the expression are enough to see the next ten runs. What no parser can tell you is which clock the production host is really on — that is a one-line check on the host itself." }
        ]
      }
    ],
    howto: {
      name: "Audit a cron schedule in five steps",
      description: "No install: the parser and the zone converter run in the tab, and the host check is one command.",
      totalTime: "PT10M",
      steps: [
        { name: "Find the clock the daemon uses", text: "Read TZ from the daemon's environment, and from the container or timer unit that starts it; on the host, date prints the zone and timedatectl prints the rest." },
        { name: "Read the next ten runs on that clock", text: "Paste the expression into a parser and read ten upcoming runs, not the next one, so a monthly or weekday mistake has room to appear." },
        { name: "Convert the boundary runs to the business zone", text: "Take the first, the tenth and any run near midnight, and convert them to the zone the report's readers use and to UTC." },
        { name: "Check the two DST transition dates", text: "Look at the spring-forward and fall-back dates in the relevant zone, and move any job that lands in the missing or repeated hour." },
        { name: "Add an absence alert and record the expected next run", text: "A dead-man check notices a job that never started, and the recorded next run is what you compare after a migration." }
      ]
    },
    toolsHead: "Read the schedule, free",
    toolsIntro: "The parser gives the next ten runs in plain English; the converter puts them on the reader's clock, and the two answers explain the fields people misread.",
    tools: [
      ["Cron parser", "Any five-field expression in plain English with the next ten run times, in the tab.", "/dev/cron-parser.html"],
      ["Time-zone converter", "One instant across UTC, KST, JST, IST, EST, PST and your own zone.", "/dev/timezone-converter.html"],
      ["Five fields or six", "Why a Quartz expression fires every second in a Linux crontab, and the weekday numbering difference.", "/qa/cron-five-vs-six-fields-seconds.html"],
      ["Day-of-month OR day-of-week", "Why \"Friday the 13th\" runs 627 times in ten years instead of 15.", "/qa/cron-day-of-month-day-of-week-or-rule.html"]
    ],
    faq: [
      ["Does cron follow daylight saving time?", "It follows the clock it is given. If the daemon runs in a zone with DST, the expression is read against the local wall clock, so the job's UTC time moves by an hour twice a year. A job at 02:30 local is skipped on the spring-forward day, because 02:30 does not exist, and a job in the 01:00-02:00 window on the fall-back day can run twice. Running the job in UTC avoids both, at the cost of a local hour that changes twice a year instead."],
      ["How do I run a job at 09:00 Seoul time regardless of the server?", "Run it on a clock that is Seoul time, or compute from UTC. Asia/Seoul is a fixed +09:00 with no DST, so 09:00 KST is 00:00 UTC every day of the year: <code>0 0 * * *</code> on a UTC host. Writing the job as <code>0 9 * * *</code> on a UTC host runs it at 18:00 KST. If the host's zone is uncertain, set the zone explicitly in the timer or the crontab's TZ line where the implementation supports it, and verify with the next ten runs."],
      ["Why did my 02:30 job not run in March?", "Because the local clock went from 02:00 to 03:00 that day and 02:30 never happened. Most cron implementations skip a run in the gap rather than fire it at 03:00, and none of them report the skip. Move the job to 03:30 local, or run it in UTC and accept that its local hour shifts by one on each side of the transition."],
      ["Is '0 9 * * *' UTC or local time?", "It depends on the daemon, and that is the whole problem. On a Linux host whose TZ is UTC — the default on most servers and containers — it is 09:00 UTC. On a laptop or a server left on local time it is 09:00 in that zone. GitHub Actions and many hosted schedulers run only in UTC. The expression cannot tell you which; the host's environment can, and the next ten runs confirm it."]
    ],
    seeAlso: ["onchain-timestamps-to-local-time", "convert-large-json-csv-locally", "utm-links-for-a-token-launch"]
  }
];

module.exports = { GUIDES6 };
