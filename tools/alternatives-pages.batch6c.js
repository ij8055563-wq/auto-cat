/* =====================================================================
   /alternatives/ batch six, part three — a file that has to be checked, a
   file that has to change format, and a file that has to lose a page.

   These three reuse tools the cluster already links, because the job is a
   different one: verifying a download's checksum is not generating a UUID,
   converting to WebP is not compressing to a target size, and deleting a
   page is the inverse of merging. Each page therefore names its own
   incumbent and its own numbers rather than borrowing the neighbour's.

   Numbers read on LAST_CHECKED: emn178's online-tools (client-side
   JavaScript, a page per algorithm, a share link that encodes the input),
   CloudConvert's pricing page (10 conversion credits a day, 1 GB, 5 minutes,
   5 concurrent tasks, low priority on Free), Convertio's help centre and
   terms (1 GB per file, 10 credits and 10 conversion minutes per 24 hours,
   10 concurrent), Adobe's Acrobat online FAQ (100 MB, 1,500 pages for
   Delete PDF pages, sign-in required, one free transaction without it) and
   iLovePDF's pricing page (Organize PDF: 5 files, 100 MB per task free).
   ===================================================================== */
"use strict";

const SIXTH_C = [
  /* ------------------------------------------------------------------ */
  {
    slug: "file-checksum-sha256-no-upload",
    key: "emn178 online-tools & sha256sum",
    title: "SHA-256 File Checksum Without Uploading — Verify a Download",
    desc: "Drop a downloaded file, read its SHA-256, SHA-1 or SHA-512 digest in the tab, and paste the checksum the site published to get a match or a mismatch — no upload, no account.",
    keywords: "sha256 checksum, verify file hash, file checksum without uploading, sha256 online no upload, verify a download checksum, hash a file in browser",
    eyebrow: "Alternatives · File checksums",
    h1: "Check the download where the file already is",
    lede: "Verifying a download is a two-part job: compute the file's digest, then compare it with the value the publisher printed. The well-known ways to do it are a page that hashes in JavaScript, which works and is honest, or a terminal one-liner — sha256sum on Linux, shasum -a 256 on macOS, Get-FileHash in PowerShell — which is local, streams a file of any size and is the tool this site's own hash page recommends for very large files. AutoCat's page is the browser version with the comparison built in: drop the file, read SHA-1, SHA-256 and SHA-512, paste the published value and get told whether it matches.",
    badges: ["Drag a file", "Match or mismatch", "No upload"],
    verdictHead: "A terminal one-liner is the strongest answer. The page is the one you can use without opening one.",
    verdict: [
      "<b>emn178 online-tools</b> is the strongest free page for this: a separate page per algorithm, client-side JavaScript, hex or Base64 output, HMAC and a dozen algorithm families this one does not have. It also offers a share link that encodes your input into the URL — useful, and the reason to check what you press.",
      "<b>sha256sum, shasum and Get-FileHash</b> are the tools to use when the file is large: they read it as a stream, so a 4 GB ISO costs a few seconds and no memory. The cost is a terminal, and getting the invocation right — Get-FileHash needs -Algorithm SHA256 or you get whatever its default is.",
      "<b>AutoCat</b> reads the file into the tab, prints SHA-1, SHA-256 and SHA-512 in hex and Base64, and puts a compare box beside them: paste the checksum the download page published and it says match or mismatch. Nothing is uploaded, and it works with the network off."
    ],
    cols: ["emn178 online-tools (free)", "sha256sum & Get-FileHash", "AutoCat hash & compare"],
    rows: [
      ["Algorithms", "Dozens — CRC, MD, SHA-1/2/3, BLAKE, RIPEMD, HMAC", "Whatever the tool ships: SHA-256, SHA-1, MD5", "SHA-1, SHA-256, SHA-512"],
      ["Uploads the file", "No — JavaScript in the page", "No", "No — read with the File API"],
      ["Compares against a published checksum", "Paste and compare by eye", "shasum -c with a checksum file", "Yes — a box that says match or not"],
      ["File size it handles well", "Browser memory", "Any size — it streams", "A few hundred megabytes, then memory"],
      ["Output formats", "Lowercase hex, uppercase hex, Base64", "Hex", "Hex and Base64"],
      ["A share link that carries the input", "Yes — the share link encodes it into the URL", "None", "None exists"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["MD5", "Yes", "md5sum", "No — deliberately"],
      ["HMAC and keyed hashes", "Yes", "OpenSSL or PowerShell", "No"],
      ["Works with the network off", "Yes, except the CDN-hosted libraries", "Yes", "Yes, once the page has loaded"],
      ["Cost", "Free", "Built into the operating system", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where emn178 and the command line are still the better tool",
    strength: [
      "The command line is the right tool for a big file and the only one that streams. sha256sum of a 4 GB image is a few seconds and no memory pressure; Get-FileHash -Algorithm SHA256 does the same on Windows; and both can check a whole checksums file with -c, which is how distributions actually publish their sums.",
      "emn178 covers the algorithms this page does not: SHA-3, Keccak, BLAKE2 and 3, RIPEMD, CRC32, HMAC and the SHAKE family, each on its own page with hex, uppercase hex or Base64 output. If the checksum in front of you is a BLAKE3 or a CRC32, that is where it has to be computed."
    ],
    limitsHead: "What a checksum does and does not prove",
    limits: [
      "A match proves the file arrived intact, not that it is safe. If an attacker replaced the download and the checksum page with their own, both agree. A checksum is a transport check; a signature over the file is what proves authorship, and this page does not verify signatures.",
      "The comparison is where people go wrong, not the hash. Pasting a 64-character hex digest by hand invites a transposition that produces a mismatch on a good file — which is why the page has a box that compares rather than eyes that do. It also strips a leading \"SHA256:\" or \"sha256 \" from what you paste, because checksum files are printed in that form.",
      "And the browser has two honest limits. The file is read into memory, so a multi-gigabyte ISO will fail where sha256sum would not, and MD5 is deliberately absent: it is broken for anything adversarial, and offering it beside SHA-256 invites exactly the misuse the algorithm's history warns about."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The hash and the comparison, plus the tools a checksum usually sits beside.",
    tools: [
      ["UUID & Hash Tool", "Drag a file or paste text: SHA-1, SHA-256 and SHA-512 in hex and Base64, with a compare box for the published checksum.", "Open /dev/uuid-hash.html"],
      ["Base64 & URL Encoder", "When the digest arrives in Base64 rather than hex and has to be read as bytes.", "Open /dev/base64-url.html"],
      ["Diff Checker", "When you have two checksums files and want the difference, not a pass or fail.", "Open /dev/diff-checker.html"],
      ["Base58 ⇄ Hex ⇄ Bytes", "The same idea for an address: one value in every form the tooling asks for.", "Open /dev/base58.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Drop the file you downloaded", "The page reads it with the File API and never posts it. Sizes to a few hundred megabytes are fine in a desktop tab; for an ISO, use sha256sum or Get-FileHash, which stream."],
      ["Copy the digest you need", "SHA-256 is the one publishers print. Each algorithm appears in hex and Base64, with a label, because a digest pasted into the wrong field is the second most common mistake."],
      ["Paste the published checksum and read the verdict", "The compare box ignores case, whitespace and a leading algorithm label, then says match or mismatch in words. A mismatch on a large download is usually a truncated transfer — download it again before assuming anything worse."]
    ],
    stripTitle: "autocat · file checksum · what leaves the tab",
    strip: [
      ["File bytes uploaded", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Digests computed", "SHA-1, SHA-256, SHA-512", ""],
      ["Comparison against a published value", "yes, match or mismatch", "ok"],
      ["MD5", "not offered, on purpose", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "File checksums: questions people actually ask",
    faq: [
      ["How do I check a downloaded file's SHA-256?", "Get the published value from the site you downloaded from, compute the digest of the file you received, and compare the two. Either a browser page that hashes and compares, or sha256sum file (Linux), shasum -a 256 file (macOS) or Get-FileHash -Algorithm SHA256 file (Windows), then compare by eye or with shasum -c."],
      ["What does a matching checksum prove?", "That the bytes you have are the bytes the publisher hashed, so the transfer did not corrupt or truncate them. It does not prove the publisher is who you think: if the download page and its checksum were both replaced, they will agree with each other."],
      ["Why is MD5 not offered here?", "Because it is broken for adversarial use — collisions can be produced at will — and its presence next to SHA-256 invites someone to verify a security-relevant download with it. md5sum still exists for legacy comparisons, and this page would rather not be the place that muddies that."],
      ["Can I hash a very large file in the browser?", "Up to a few hundred megabytes on a desktop, because the file is read into memory. Beyond that, use a streaming tool: sha256sum and Get-FileHash read the file in chunks and cost neither memory nor time."],
      ["What if the two values differ?", "First assume the download is incomplete: check the size, download again, and re-hash. If a fresh copy still mismatches, do not run the file — the mismatch is the one signal you get before something executes."]
    ],
    sources: [
      ["emn178 online-tools — client-side hash and file-checksum pages, with the share link that encodes the input", "https://emn178.github.io/online-tools/"],
      ["AutoCat — UUID & Hash Tool, whose own guidance for files larger than a few hundred megabytes is sha256sum, shasum -a 256 or Get-FileHash", "https://autocatsol.com/dev/uuid-hash.html"],
      ["GNU Coreutils — sha256sum, including -c to check a file of checksums", "https://www.gnu.org/software/coreutils/manual/html_node/sha2-utilities.html"],
      ["AutoCat — UUID & Hash Tool (the tool this page links)", "https://autocatsol.com/dev/uuid-hash.html"]
    ],
    finePrint: "Both tools were read on 12 December 2026. SHA-1, SHA-256 and SHA-512 are defined in FIPS 180-4, and the digests this page prints are computed in the browser, so an identical input and algorithm give an identical output on any machine."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "webp-converter-no-upload",
    key: "CloudConvert & Convertio",
    title: "PNG to WebP Converter Without Uploading — Convert and Resize",
    desc: "Convert a PNG, JPG or AVIF to WebP in the browser, resize it while you do, and see the new file size in bytes before you download — with no 10-a-day credit counter and no upload.",
    keywords: "png to webp, convert image to webp, webp converter no upload, jpg to webp online, resize image and convert webp, image format converter free",
    eyebrow: "Alternatives · WebP conversion",
    h1: "Convert to WebP and resize in the same pass",
    lede: "CloudConvert and Convertio are the two converters most people reach for, and both are good: about two hundred formats, options for size and quality, and a free tier measured in conversion credits — ten a day on CloudConvert, ten per twenty-four hours on Convertio. What neither does is let you see the result before it exists: the file goes up, the converted file comes back, and the size you were trying to hit is a surprise. AutoCat's page converts to WebP, JPEG or PNG in the tab, resizes by width or scale, and shows the before and after weight in bytes on the same screen.",
    badges: ["PNG · JPG · AVIF in", "WebP out", "Size shown"],
    verdictHead: "For a hundred files in a hundred formats, a converter service. For one image that has to be under 200 KB, this.",
    verdict: [
      "<b>CloudConvert</b> is the industrial option: roughly 200 formats, an API, and options that include resizing, colour profiles and metadata. The free plan is ten conversion credits a day, files up to 1 GB, five minutes of processing and five concurrent jobs, at low priority.",
      "<b>Convertio</b> is the lighter one with the same idea: 1 GB per file on the free tier, ten credits and ten conversion minutes per twenty-four hours, ten concurrent conversions. Its paid Lite plan starts at $11.99 a month.",
      "<b>AutoCat</b> opens JPEG, PNG, WebP, GIF, AVIF, BMP and ICO, writes WebP, JPEG or PNG, resizes by width or scale, and prints the before and after size in bytes before you download. Batch it as far as the tab's memory allows — there is no credit counter because there is no server."
    ],
    cols: ["CloudConvert (free)", "Convertio (free)", "AutoCat WebP converter"],
    rows: [
      ["Free conversions", "10 credits a day", "10 credits per 24 hours", "No counter"],
      ["Maximum file size", "1 GB", "1 GB per file", "25 MB per image"],
      ["Concurrent conversions", "5", "10", "As many as the tab can hold"],
      ["Uploads the image", "Yes — to their servers", "Yes — to their servers", "No — read with the File API"],
      ["Resize while converting", "Yes — width, height, fit", "Yes — width and height", "Yes — width or a scale percentage"],
      ["Sees the new size before downloading", "After the conversion", "After the conversion", "Yes, in bytes, before and after"],
      ["Formats recognised", "About 200", "300+", "JPEG, PNG, WebP, GIF, AVIF, BMP, ICO in; JPEG, PNG, WebP out"],
      ["Account or sign-up", "A free sign-up for the credits", "Not required for the free tier", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free 10 credits a day; packages from a few euros", "Free tier; Lite $11.99 a month", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where CloudConvert and Convertio are still the better tool",
    strength: [
      "The format list is the reason these services exist. HEIC from an iPhone, RAW from a camera, TIFF, PSD, EPS, SVG rasterising, PDF pages to images, a video's first frame — none of that is a canvas operation, and a browser page that decodes what the browser itself can decode will refuse most of it. When the input is exotic, a converter service is the tool.",
      "They also carry options a one-screen page does not: colour profiles, metadata stripping, DPI, exact dimensions with a fit mode, and an API for repeating the same conversion on a schedule. For a pipeline rather than a picture, that is the difference between a tool and a service."
    ],
    limitsHead: "What a credit counter changes about a conversion",
    limits: [
      "Ten conversions a day is generous until it is not. A product page with fourteen images is a two-day job at CloudConvert's free tier and a one-day job at Convertio's, and the counter resets on the service's clock rather than yours. The cap is not the problem; the surprise is, when it lands in the middle of publishing.",
      "The upload is the other half. A 1 GB allowance sounds like room, but it means the image travels to a server, is written to storage, is converted there, and comes back — for an operation the browser already knows how to do with the canvas it is drawing on. For an unreleased product photo the question is not whether the file is deleted after the job, but who had it.",
      "And the size you were trying to hit stays hidden until after the trip. Web pages have weight budgets; a converter that answers with a file rather than a number makes you download, check, and go again. That loop is the reason this page prints the before and after weight first."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The conversion, plus the two tools a web image usually needs either side of it.",
    tools: [
      ["Image Compressor", "Choose WebP as the output format, set a quality and a width, and read the new size in bytes before the download.", "Open /dev/image-compressor.html"],
      ["QR Code Generator", "When the image to make is a code rather than a photo: PNG or SVG, drawn in the tab.", "Open /dev/qr-generator.html"],
      ["Color Converter", "When the WebP is a flat colour and the question is the hex, the HSL or the contrast ratio.", "Open /dev/color-converter.html"],
      ["Unit Converter", "When the size is a unit puzzle — KB against KiB, or a data budget in GB.", "Open /dev/unit-converter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Drop the image, or a batch of them", "JPEG, PNG, WebP, GIF, AVIF, BMP and ICO open if the browser can decode them. HEIC from an iPhone usually needs Safari or a conversion first — that is the one case where a service like CloudConvert is still the right answer."],
      ["Choose WebP, a quality and a width", "WebP at quality 80 is the usual web setting and typically lands 25 to 35 percent under a JPEG of the same quality. Set a width if the page has a layout budget; leave scale at 100% if the pixels should stay."],
      ["Read the size, then download", "The page shows the original and the result in bytes and the percentage saved. If the number is not what you need, change the quality and watch it move — no second upload, no credit spent."]
    ],
    stripTitle: "autocat · webp converter · what leaves the tab",
    strip: [
      ["Image uploaded", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Conversion credits", "none — no server", ""],
      ["New size in bytes", "shown before download", "ok"],
      ["Resize while converting", "yes, width or scale", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Converting to WebP: questions people actually ask",
    faq: [
      ["Is WebP actually smaller than JPEG?", "Usually, at the same visual quality — current browsers encode WebP about 25 to 35 percent smaller than JPEG for a photograph, and lossless WebP is smaller than PNG for most graphics. The gap narrows on already-compressed phone photos, which is why the page shows the number rather than promising one."],
      ["Does converting to WebP lose transparency?", "No. WebP has an alpha channel, so a transparent PNG converted to WebP stays transparent — unlike a conversion to JPEG, which has no alpha and gets a white background. Choose PNG or WebP for logos and screenshots; JPEG only for photographs."],
      ["Can I convert HEIC from an iPhone here?", "Not reliably. The browser must be able to decode the file to draw it, and most browsers do not decode HEIC. Safari often can; elsewhere, export as JPEG from the Photos app first, or use a converter service that has its own HEIC decoder."],
      ["Why is there a 25 MB limit per image?", "Because the image is decoded into the tab's memory and re-encoded there. At 25 MB the decoded bitmap is already large on a phone. Bigger files are a job for a desktop tool or a converter service, and the page says so rather than failing silently."],
      ["Is this a replacement for CloudConvert or Convertio?", "For JPEG, PNG, WebP, GIF and AVIF to WebP, JPEG or PNG, yes, with no credit counter. For HEIC, RAW, SVG rasterising, TIFF or an API that converts on a schedule, no — those need a decoder the browser does not have."]
    ],
    sources: [
      ["CloudConvert — pricing: Free plan 10 conversion credits a day, 1 GB files, 5 minutes, 5 concurrent tasks, low priority", "https://cloudconvert.com/pricing"],
      ["Convertio — free tier: 1 GB per file, 10 credits and 10 conversion minutes per 24 hours, 10 concurrent", "https://support.convertio.co/hc/en-us/articles/360004386774-Free-tier-limit-for-file-conversions"],
      ["Convertio — pricing, including Lite at $11.99 a month", "https://convertio.co/pricing/"],
      ["AutoCat — Image Compressor, which sets the output format (WebP, JPEG or PNG) and the width (the tool this page links)", "https://autocatsol.com/dev/image-compressor.html"]
    ],
    finePrint: "Both services' free tiers were read on 12 December 2026 and are the numbers on their own pricing and help pages; a free tier can change without notice. The WebP output on this site comes from the browser's own encoder, so its exact bytes and size vary by browser and version."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "remove-pages-from-pdf",
    key: "Adobe Acrobat online & iLovePDF",
    title: "Remove Pages From a PDF Without Uploading or Signing In",
    desc: "Drop a PDF, type the pages you want to keep, and download a new file without them — no Adobe sign-in, no 100 MB upload, no watermark and no page cap but the tab's memory.",
    keywords: "remove pages from pdf, delete pages from pdf free, pdf page remover no sign in, delete pdf pages without uploading, remove blank pages pdf, take pages out of a pdf",
    eyebrow: "Alternatives · PDF pages",
    h1: "Take the pages out, and leave the file on your disk",
    lede: "Adobe's own page for this is explicit about the flow: you drag the PDF in, Acrobat uploads it, and then you sign in to delete the pages — without an account most tools give you one free transaction and a file that Adobe deletes from its servers shortly after. iLovePDF's Organize PDF is the free alternative and it takes five files of up to 100 MB per task. Both are fine products. AutoCat's PDF page does the same job by the inverse route: you type the pages you want to keep, and the file never leaves the tab.",
    badges: ["No sign-in", "No upload", "No watermark"],
    verdictHead: "If you want to click thumbnails, use Acrobat or iLovePDF. If you already know which pages go, this is faster.",
    verdict: [
      "<b>Adobe Acrobat online</b> is the polished version: thumbnails, a trashcan, undo, and files up to 100 MB with a 1,500-page ceiling for deleting pages. It also uploads to Adobe cloud storage and asks for a sign-in to delete, save or share, with one free transaction for a visitor without an account.",
      "<b>iLovePDF</b> is the free one that works without an account: Organize PDF takes five files of up to 100 MB per task on the free tier, Remove Pages is its own tool, and the free plan carries ads and a $5-a-month Premium that lifts the caps.",
      "<b>AutoCat</b> takes the PDF, a page-range expression and nothing else: type the pages to keep — 1-3, 5, 8- — and get a new PDF with exactly those pages, in the order you typed. Split every page into its own file if you prefer. No account, no upload, no watermark."
    ],
    cols: ["Adobe Acrobat online (free)", "iLovePDF (free)", "AutoCat PDF pages"],
    rows: [
      ["Sign-in required", "Yes — \"sign in after Acrobat uploads the file\"", "No", "Never asked"],
      ["Files per task", "1", "5 on Organize PDF", "As many as you drop"],
      ["Size cap", "100 MB", "100 MB per task on Organize PDF", "No fixed cap — tab memory"],
      ["Page cap", "1,500 pages for delete, rotate and reorder", "No published page cap", "No fixed cap"],
      ["How the pages are chosen", "Tick thumbnails, press the trashcan", "Click each thumbnail", "Type the pages to keep: 1-3, 5, 8-"],
      ["Uploads the document", "Yes — to Adobe cloud storage", "Yes — to their servers", "No — read with the File API"],
      ["Watermark on the result", "No", "No", "No"],
      ["Account or sign-up", "An Adobe ID to delete, save or share", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free with limits; Acrobat Pro trial 7 days", "Free with ads; Premium $5 a month billed annually", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Acrobat and iLovePDF are still the better tool",
    strength: [
      "Seeing the pages is the honest way to choose them. A 60-page scan with three blank pages in the middle is a job for thumbnails, and Acrobat's delete flow — select, trashcan, undo — is the clearest version of it. iLovePDF's Organize PDF adds rotation and reordering in the same view, which is more than deletion.",
      "And both do the things around a PDF that this page does not: OCR a scan, convert to Word, compress, sign, fill a form. When the page you want to remove belongs to a document you are also converting, doing both in one place is the reason those products exist."
    ],
    limitsHead: "Where the upload and the sign-in land",
    limits: [
      "Adobe's sentence is unusually clear and worth reading twice: the file is uploaded first, and the sign-in comes after. Without an account, most of its tools allow one free transaction and one download, and the file is deleted from Adobe's servers after a short period — which is a promise about someone else's disk, on a document that may be a contract, a payslip or a medical record.",
      "The iLovePDF free tier is capped per task rather than per day: five files and 100 MB for Organize PDF, with ads on the page and a Premium at $5 a month billed annually to lift it. For one document that is not a barrier; for a folder of scans it is a queue.",
      "And deletion by clicking is slower than typing when you know the answer. A 400-page report where the appendix starts at page 380 is a five-character range in a box and two minutes of scrolling in a thumbnail view — which is why this page takes the inverse input, the pages to keep, and lets you leave the rest behind."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The page extraction, plus the tools a finished PDF usually needs next.",
    tools: [
      ["PDF Merge & Split", "Drop a PDF, type the pages to keep, and get a new file with those pages — or split every page into a ZIP. Nothing is uploaded.", "Open /dev/pdf-merge.html"],
      ["Image Compressor", "When the PDF you are rebuilding is too heavy because of the images inside it.", "Open /dev/image-compressor.html"],
      ["Base58 ⇄ Hex ⇄ Bytes", "When the thing inside the PDF is an address rather than a paragraph.", "Open /dev/base58.html"],
      ["Word Counter", "When the document is text first and the page limit is a word limit.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "Three steps, no upload",
    steps: [
      ["Drop the PDF", "The PDF engine is served from this site's own /vendor/ folder, so no CDN sees the file either. Nothing is posted anywhere; the file is read in the tab."],
      ["Type the pages you want to keep", "The box takes ranges and single pages: 1-3, 5, 8- keeps the first three, page five and everything from eight onwards. The pages you leave out are the ones you are deleting, which is why the expression is the whole job."],
      ["Download the new file", "The result comes back as a download from the same tab. Bookmarks and form fields are not carried over — pages only — and if the network is switched off after load, the extraction still works."]
    ],
    stripTitle: "autocat · pdf pages · what leaves the tab",
    strip: [
      ["PDF bytes uploaded", "0", "ok"],
      ["Adobe or iLovePDF account", "not asked", "ok"],
      ["Page cap", "none — tab memory", ""],
      ["Watermark", "none", "ok"],
      ["Bookmarks and form fields", "not carried over", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Removing pages from a PDF: questions people actually ask",
    faq: [
      ["How do I delete pages from a PDF without paying?", "Use a free tool that does not watermark the result, and prefer one that works on the file where it is. The catch with Adobe's free online version is not the price: it uploads the file and then asks you to sign in to delete pages, with one free transaction for a visitor who does not."],
      ["How do I remove blank pages?", "Find them first — a blank page is usually a scan artefact or an odd page count from a two-sided copy — then keep everything else by range. On a 20-page file with blanks at 4 and 11, the expression 1-3, 5-10, 12- produces an 18-page file in one step."],
      ["Does deleting pages keep the bookmarks and form fields?", "Not with this page: extraction copies pages, and document-level features — the outline, Acrobat forms, JavaScript and named destinations — do not come with them. Acrobat's own delete flow edits the document in place and keeps more, which is a reason to use it for a file you will keep working on."],
      ["What is the size limit?", "Your device's memory rather than a published cap. A few hundred pages of ordinary office documents are instant; a 300 MB scan on a phone can run out of memory, in which case split the file first or use a desktop tool."],
      ["Is this a replacement for Acrobat or iLovePDF?", "For deleting or extracting pages, yes — with no upload, no sign-in and no watermark. For OCR, conversion to Word, compression, signing or filling a form, no. Those are the jobs those products do and this page does not."]
    ],
    sources: [
      ["Adobe Acrobat online — delete PDF pages: sign in after the upload, 100 MB, 1,500 pages, one free transaction without an account", "https://www.adobe.com/acrobat/online/delete-pdf-pages.html"],
      ["Adobe — Acrobat online services FAQ: the 100 MB and 1,500-page limits, and what happens to a file when you do not sign in", "https://helpx.adobe.com/document-cloud/faq/try-acrobat-online-services.html"],
      ["iLovePDF — pricing: Organize PDF free at 5 files and 100 MB per task, Premium $5 a month billed annually", "https://www.ilovepdf.com/pricing"],
      ["AutoCat — PDF Merge & Split, which extracts a page range and splits every page (the tool this page links)", "https://autocatsol.com/dev/pdf-merge.html"]
    ],
    finePrint: "Both competitor pages were read on 12 December 2026; the quote about signing in after the upload is Adobe's own wording on its delete-pages page, and the limits are from its FAQ. Free tiers change without notice. AutoCat's column describes the tool on this site, which is free and needs no account."
  }
];

module.exports = { SIXTH_C };
