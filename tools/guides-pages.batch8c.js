/* ---------- guides 40 to 42 ---------- */

const GUIDES8C = [
  /* ==================================================================
     40 · UUID v4 or v7
     ================================================================== */
  {
    slug: "uuid-v4-or-v7-for-a-new-table",
    key: "UUID versions",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Choose v4 or v7", "Ordered keys, honest collisions"],
    title: "UUID v4 or v7 for a New Table: Ordering, Size, Collisions",
    desc: "Choosing between a random and a time-ordered UUID: what the 128 bits hold, how a random key fragments a B-tree index, what v7 leaks, and the collision arithmetic at real row counts.",
    keywords: "uuid v4 vs v7, uuid primary key, index locality uuid, uuid collision probability, rfc 9562 uuid, sortable uuid database key",
    eyebrow: "Guide 40 · Identifiers",
    h1: "UUID v4 or v7 for a new table",
    lede: "Both are 128 bits and both will be accepted by every library you have. The choice is not about correctness, it is about what the next ten million inserts do to an index, and what the identifier tells anyone who reads it.",
    badges: ["v4 and v7", "Bulk generate", "Read an existing UUID", "Free", "176 tools · $0"],
    quick: {
      head: "Random is private, ordered is cheap",
      lines: [
        "<b>A UUID is 128 bits in five groups.</b> Four bits record the version and two record the variant, so v4 carries 122 random bits and v7 carries a 48-bit millisecond timestamp plus 74 random ones.",
        "<b>Random keys scatter inserts.</b> A v4 key lands anywhere in a B-tree index, so a busy table ends up writing across every page instead of at the end.",
        "<b>v7 sorts by time as text.</b> Its first bits are the millisecond, so lexicographic order is creation order — and it also publishes when the row was made.",
        "<b>Collisions are not the deciding factor.</b> At a billion rows, 122 random bits still give odds around one in ten billion billion; v7's ordering is the reason to choose it, not its uniqueness."
      ]
    },
    sections: [
      {
        h2: "What the 128 bits actually hold",
        blocks: [
          { p: "A UUID is 128 bits written as 32 hexadecimal digits in five groups: 8-4-4-4-12. Two of those bit groups are not data at all. The version nibble says which version produced the value, and the variant bits tell a reader that the layout is the one the standard defines. Everything else is either random or derived from a clock, depending on the version." },
          { table: {
            head: ["Version", "Layout", "Use it for", "The cost"],
            rows: [
              ["v4", "122 random bits", "Row ids, request ids, file names, anything", "Does not sort; random insert order"],
              ["v7", "48-bit ms timestamp plus 74 random bits", "Primary keys and event ids read in creation order", "Publishes the creation time"],
              ["v1", "60-bit timestamp, clock sequence, node", "Legacy systems that expect it", "Older generators exposed the MAC address"],
              ["v5 / v3", "Hash of a namespace and a name", "The same input must always give the same id", "Deterministic, so guessable and enumerable"]
            ]
          } },
          { p: "For a new table the answer is essentially always v4 or v7, and the version nibble is what lets a reader tell them apart later. A pasted UUID that looks like it belongs to a v1 is worth a second look, because a v1 built by an old generator can carry the machine's network address in its last six bytes." }
        ]
      },
      {
        h2: "Why a random key is expensive to insert",
        blocks: [
          { p: "A database index is a tree kept in sorted order, and its pages are read and written as whole units. An insert that belongs at the end of the order touches the rightmost page and is cheap; an insert that belongs in the middle touches a page somewhere far away, which is not in memory, and may split it. A v4 key is random, so every insert belongs somewhere else." },
          { p: "The effect compounds. A table with ten million rows and random keys ends up with a working set of index pages spread across the whole index rather than a hot region at the end, so the cache holds a smaller fraction of what the writes need. A time-ordered key puts a batch of inserts on the same page, with a shared prefix, which is also why range queries by id become range queries by time." },
          { note: "The same reasoning is why the size of the type matters. A UUID stored as a 36-character string occupies more bytes per row than the 16 bytes it represents, and every index entry carries that overhead — which is why most engines offer a native 16-byte type, and why the choice of type is worth making on day one rather than at the first migration." }
        ]
      },
      {
        h2: "What v7 gives up",
        blocks: [
          { p: "The timestamp is the whole point of v7 and also its leak. Anyone holding the identifier knows the millisecond the row was created, to the millisecond, without querying anything. For an order id in a URL, that is a small disclosure; for an internal record whose existence at a particular moment is sensitive, it is a real one." },
          { p: "There is a second, subtler trap: within one millisecond the remaining bits are random, so two v7 values created in the same millisecond do not necessarily sort in creation order. A generator that claims monotonicity has to make the counter inside the millisecond increase, borrowing a millisecond if the counter wraps, which is what the standard's guidance allows and what the page here does." },
          { warn: "Do not build a business rule on the order of two identifiers. If the requirement is a sequence number — an invoice number, a ticket position — that is a sequence, not a UUID, and a database sequence or an explicit ordering column answers the question properly. A UUID that sorts by time is a convenience for the index, not a promise about two rows inserted in the same millisecond." }
        ]
      },
      {
        h2: "The collision arithmetic, at the scale you will reach",
        blocks: [
          { p: "With 122 random bits there are 2 to the 122 possible v4 values. The birthday bound says the chance of any collision among n values is roughly n squared divided by twice that number, which is why the answer stays uninteresting for a very long time." },
          { table: {
            head: ["Values generated", "Rough chance of one collision", "What it means"],
            rows: [
              ["1 million", "about 1 in 10 to the 25", "Nothing to plan for"],
              ["1 billion", "about 1 in 10 to the 19", "Still nothing"],
              ["10 to the 14", "about 1 in a billion", "Where the standard's own guidance draws the line"],
              ["2.7 × 10 to the 18", "about fifty-fifty", "More values than any application creates"]
            ]
          } },
          { p: "The honest conclusion is that collision risk is not why anyone picks a version. What does matter is the source of the randomness: a v4 built from a non-cryptographic generator is predictable, and a predictable id in a URL is an enumeration. Every serious library draws from the operating system's cryptographic source; a hand-rolled one may not." }
        ]
      },
      {
        h2: "Reading a UUID you were handed",
        blocks: [
          { p: "Half the time the question is not which to generate but what a value already means. The canonical form has hyphens in the five groups, but uppercase, braces and the hyphen-free form are all the same 128 bits, and a value copied out of a log may be any of them." },
          { ul: [
            "<b>The version is the first hex digit of the third group.</b> 4 means random, 7 means time-ordered, 1 means a timestamp and node.",
            "<b>The variant is the first digit of the fourth group.</b> 8, 9, a or b marks the standard layout; anything else is a legacy or non-standard value.",
            "<b>A nil UUID is all zeros</b> and a max UUID is all f's; both are sentinels rather than identifiers, and a table that contains one has a bug upstream.",
            "<b>For v7 the timestamp is readable.</b> The first 48 bits are milliseconds since the Unix epoch, so the creation time can be recovered without asking the database."
          ] },
          { p: "Reading a value is also how you find a mistake. A hyphen-free v4 that a reader treats as a SHA-256 by length, a v1 whose timestamp does not match anything in the logs, a nil where an id should be — each of those is visible in one paste, and each of them is cheaper to notice there than in a join." }
        ]
      },
      {
        h2: "A decision you can write down",
        blocks: [
          { ol: [
            "If the rows arrive in time order and the table is large, choose v7 and store it as 16 bytes.",
            "If the creation time is sensitive, or the id is shown to users, choose v4 and accept the insert cost.",
            "If two rows per millisecond must sort correctly, do not rely on the id: add an ordering column.",
            "If the same input must always produce the same id, that is v5, and it is a different tool for a different job.",
            "Whichever you pick, take the value from a library that draws on the cryptographic source, and keep the format one form everywhere — uppercase and braces are for displays, not for storage."
          ] },
          { p: "The one thing not to do is to switch versions halfway. Two key shapes in one table means the index is ordered by neither, and the migration to fix it is the expensive part. The decision is cheap on day one and awkward in month six, which is the whole reason it is worth ten minutes now." }
        ]
      }
    ],
    howto: {
      name: "How to choose and generate a UUID for a new table",
      description: "Decide between random and time-ordered from how the rows arrive and who can see the id, then generate in the version and format the destination expects.",
      totalTime: "PT4M",
      steps: [
        { name: "Write down how the rows arrive", text: "Mostly appends in time order points to v7. Mostly arbitrary, or with a creation time that must not be public, points to v4." },
        { name: "Check the type you will store", text: "Sixteen bytes natively, or 36 characters as text. The choice is a per-row and per-index cost and it is hard to change later." },
        { name: "Generate a batch in the right version", text: "Up to a hundred at a time, with the case, hyphens and braces the destination expects. Copy the batch rather than pasting one value at a time." },
        { name: "Read one value back", text: "Confirm the version nibble and the variant bits, and for v7 confirm the timestamp is the moment you generated it." },
        { name: "Test the insert pattern", text: "Load a thousand rows and look at the index: appends at the end are what v7 was chosen for, and scattered writes mean the key is random in practice." }
      ]
    },
    toolsHead: "Generate the value, then read what it says",
    toolsIntro: "The generator and reader handle the format; the pages below cover the index behaviour and the randomness behind it.",
    tools: [
      ["UUID and hash tool", "v4 and v7 in bulk with the case, hyphen and brace options, plus a reader that reports version, variant and, for v7, the creation millisecond.", "/dev/uuid-hash.html"],
      ["v4 versus v7 index locality", "Why a random key fragments a B-tree and how a time-ordered one keeps inserts at the end of the index.", "/qa/uuid-v4-vs-v7-index-locality.html"],
      ["v4 collisions and the random source", "The birthday arithmetic behind the safety margin, and why the generator must not be Math.random.", "/qa/uuid-v4-collision-and-crypto-randomuuid.html"],
      ["UUID validator", "Whether a value you were handed is a UUID at all, and which version it claims to be.", "/alternatives/uuid-validator.html"]
    ],
    faq: [
      ["Is v7 better than v4?", "It is better for one specific thing: keeping inserts at the end of a sorted index, which keeps a large table's write path cheap. It is worse for another: the identifier publishes the millisecond the row was created to anyone who holds it. Choose on which of those two facts matters more for the table in front of you, and do not switch versions inside one table, because a key that is half random and half ordered is ordered by neither."],
      ["Can two UUIDs collide?", "In principle, and not in practice at these scales. A v4 carries 122 random bits, so the chance of even one collision stays below one in a billion until about 10 to the 14 values have been generated, and a fifty-fifty chance needs around 2.7 × 10 to the 18. The realistic risk is not the arithmetic, it is the source of randomness: a value built from a predictable generator can be guessed, which matters far more than a collision in any table you will build."],
      ["Does a UUID have to be stored as text?", "No, and storing it as a 36-character string is the more expensive choice. A UUID is 16 bytes, and most engines have a native type that stores exactly those bytes; a string column stores 36 plus the length, and every index entry carries that overhead. The canonical hyphenated form is a display format. Pick the native type on day one, because changing it later rewrites the table and every index on it."],
      ["What should I use if I need invoice numbers?", "Not a UUID. A UUID that sorts by time is convenient for the index, but it is not a sequence: two values created in the same millisecond are ordered by their random bits, and a timestamp can be recovered and predicted. A number with a business meaning wants a database sequence or an explicit counter, with the uniqueness enforced by the database rather than assumed from the identifier."]
    ],
    seeAlso: ["password-entropy-and-passphrases", "format-sql-without-rewriting-it", "verify-a-checksum-before-you-run-a-file"]
  },

  /* ==================================================================
     41 · Compressing a photo
     ================================================================== */
  {
    slug: "compress-a-photo-without-losing-its-context",
    key: "Image compression",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Compress a photo", "EXIF, colour and the real size"],
    title: "Compress a Photo Without Losing Its Context: EXIF and Colour",
    desc: "Resizing and re-encoding a photo drops its EXIF, its orientation tag and often its colour profile. What that removes, what it breaks, and how to pick quality and format honestly.",
    keywords: "compress image no upload, remove exif gps, jpeg quality 80, webp vs jpeg size, resize photo browser, image orientation exif, colour profile stripped",
    eyebrow: "Guide 41 · Images",
    h1: "Compressing a photo without losing its context",
    lede: "A re-encode is a decision about which details no longer matter. Size and quality are the two you choose on purpose; location, camera settings, orientation and the colour profile are the four you change by accident.",
    badges: ["JPG · PNG · WebP", "No upload", "Batches of 20", "Free", "176 tools · $0"],
    quick: {
      head: "Resize first, then choose a format, then set quality last",
      lines: [
        "<b>Resizing is the biggest saving.</b> A 12-megapixel phone photo shown at 1600 pixels wide is throwing away pixels nobody was going to see; that step alone usually beats every quality setting.",
        "<b>Every canvas re-encode drops EXIF.</b> Location, camera model, timestamps and the orientation tag go with it — the last one can rotate a photo that relied on it.",
        "<b>Quality 80 is the usual web setting.</b> Below about 60 the blocking shows in gradients and skin; above 90 the file grows fast for a difference few screens show.",
        "<b>Keep the original.</b> A lossy save is permanent, and a second pass on the compressed file loses twice. Always encode from the source."
      ]
    },
    sections: [
      {
        h2: "What a re-encode actually does",
        blocks: [
          { p: "Compressing a photo in a browser means decoding it into pixels and encoding those pixels again. That is a different operation from trimming a file, and it explains both what you gain and what silently disappears. The decoder produces a grid of colours; the encoder writes a new file from that grid, and anything in the original that was not part of the pixel grid has nowhere to go." },
          { ul: [
            "<b>Dimensions and layout:</b> kept, minus whatever the resize removed.",
            "<b>EXIF:</b> dropped, including the GPS coordinates, the camera, the exposure settings and the timestamp.",
            "<b>Orientation tag:</b> dropped, which matters when the pixels were stored sideways and the tag was correcting them.",
            "<b>Colour profile:</b> often dropped, so a photo in a wide-gamut space is reinterpreted as sRGB and its colours shift.",
            "<b>Thumbnail:</b> dropped with the metadata block that carried it — which is good, because a JPEG's embedded thumbnail can survive a metadata strip that missed it."
          ] },
          { p: "Two of those are privacy wins and two are corrections to be aware of. Publishing a photo from a phone with its GPS intact tells anyone who downloads it where it was taken; that is the single strongest reason to re-encode before upload. Publishing it with the orientation tag stripped can show it rotated ninety degrees, and publishing it with the profile stripped can make a saturated photo look flat — both cheap to check before it goes out." }
        ]
      },
      {
        h2: "The three controls, in the order that saves bytes",
        blocks: [
          { table: {
            head: ["Control", "What it changes", "Where it matters most"],
            rows: [
              ["Longest edge", "Drops pixels; the aspect ratio is kept and small images are never enlarged", "Almost always the largest single saving"],
              ["Format", "JPEG has no transparency and softens text; PNG is lossless and larger; WebP is usually smaller than JPEG at the same quality", "Photos, screenshots and transparency have different answers"],
              ["Quality", "How much detail the encoder may discard; PNG ignores it because PNG is lossless", "The trade between a smooth sky and a visible one"]
            ]
          } },
          { p: "Resize first because it is not lossy in any way a viewer notices: a photo displayed at 800 pixels wide does not benefit from 4000. Choose the format second, because the format decides whether quality even applies. Set quality last, and only for JPEG and WebP, because it is the setting that removes detail permanently." },
          { note: "The keep-the-original option is not a gimmick. Some photos are already compressed well — a small icon, a screenshot saved as a PNG with flat colour — and re-encoding them produces a larger file. A comparison that hands you whichever is smaller is the honest behaviour, and it is the reason a batch can be run without checking each row." }
        ]
      },
      {
        h2: "What the numbers look like in practice",
        blocks: [
          { p: "There is no single saving, because a photo of a plain wall and a photo of a forest are different problems to an encoder. The ranges below are what a phone photo typically does when it is resized to 1920 pixels and encoded at quality 80, and they are useful mostly for telling you when a result is implausible." },
          { table: {
            head: ["Input", "Typical result", "What caused the saving"],
            rows: [
              ["12 MP phone photo, 3–5 MB", "250–700 KB", "Mostly the resize, some quality"],
              ["8 MP photo already at 1.5 MB", "200–500 KB", "Resize plus a careful second encode"],
              ["Screenshot, PNG, 1.2 MB", "600 KB–1.1 MB as PNG, 150–300 KB as JPEG", "PNG trims only repeated pixels; JPEG saves a lot and softens text"],
              ["Small icon, 20 KB", "often unchanged", "The original was already efficient"]
            ]
          } },
          { p: "A result that shrank by 95% was almost certainly resized rather than re-encoded, and it is worth checking the dimensions before celebrating. A result that grew means the encoder fought the content and lost — which is what the keep-original comparison is for." }
        ]
      },
      {
        h2: "The four ways a compressed photo goes wrong",
        blocks: [
          { p: "The failure modes are visible once you know where to look, and each one has a different fix." },
          { ul: [
            "<b>Halos and ringing</b> around dark edges on a light background: quality too low for the contrast in the image. Raise it, or accept a larger file.",
            "<b>Banding</b> in a smooth sky or a gradient: the encoder ran out of distinct values. This is the first thing to appear below quality 60.",
            "<b>Mushy text</b> in a screenshot or a chart: JPEG's chroma handling is designed for photographs, not for hard edges. Use PNG for anything with text.",
            "<b>Shifted colour</b> compared with the original: the profile was dropped. Check a known colour — a saturated red, a skin tone — against the source before publishing."
          ] },
          { warn: "Chrominance subsampling is the quiet one. Most JPEG encoders store colour at half resolution in each direction, on the theory that the eye resolves brightness more finely than hue. On a photograph this is invisible; on a red logo on white, or a thin coloured rule, it produces a fringe that no quality setting above it removes. PNG has no such step." }
        ]
      },
      {
        h2: "A workflow that keeps the original intact",
        blocks: [
          { ol: [
            "Copy the files you are about to compress into a working folder. Never point the tool at the only copy.",
            "Note which photos were taken in portrait orientation, and check them after the re-encode: a stripped orientation tag shows up as a sideways image.",
            "Resize to the size the destination actually displays, not to a round number. An email, a blog and a marketplace listing all have different answers.",
            "Choose the format by content: photographs to JPEG or WebP, screenshots, charts and logos to PNG, anything with transparency to PNG or WebP.",
            "Encode at 80, look at one image at 100%, then decide whether the whole batch can stay there.",
            "Keep the before-and-after numbers per file, so the next person can see what was done without re-doing it."
          ] },
          { p: "The last point is the one that saves an afternoon six months later. A folder of compressed images with no record of the settings is a folder nobody dares re-run, because the originals are gone and every further pass makes the quality worse." }
        ]
      }
    ],
    howto: {
      name: "How to compress a photo without losing what matters",
      description: "Work from a copy, resize to the displayed size, choose the format by content, then set quality and check the result against the original.",
      totalTime: "PT6M",
      steps: [
        { name: "Work on a copy", text: "Compression is lossy and permanent. Keep the original file beside the result so a second pass is never made from the first." },
        { name: "Resize to the longest edge the destination shows", text: "1920 for a full-width page, 800 for an email or a blog body, 640 for a thumbnail. The aspect ratio is kept and small images are never enlarged." },
        { name: "Choose the format by content", text: "JPEG or WebP for photographs, PNG for screenshots, charts and logos, PNG or WebP when there is transparency. Auto sends GIF to PNG and everything else to JPEG." },
        { name: "Set quality, then compare the numbers", text: "80 is the usual web setting. Read the before and after size per file, and keep the original when the re-encode came out larger." },
        { name: "Check what the re-encode removed", text: "Location and camera data are gone, which is usually the point. Look at one portrait photo for rotation and one saturated photo for a colour shift before the batch goes out." },
        { name: "Record the settings", text: "Longest edge, format and quality, written next to the batch. The next person can then reproduce it instead of guessing." }
      ]
    },
    toolsHead: "Compress, resize and convert",
    toolsIntro: "One page does the batch; the others cover resizing, converting and the format question on its own.",
    tools: [
      ["Image compressor", "Longest-edge resize, format choice and quality for up to twenty files, with the exact before and after weight per file.", "/dev/image-compressor.html"],
      ["Image compressor, no upload", "The same job explained for the case where the photo must not leave the device at all.", "/alternatives/image-compressor-no-upload.html"],
      ["Resize an image", "Dimensions only, when the file is already the right format and only the pixel count is wrong.", "/alternatives/resize-image-online.html"],
      ["WebP converter", "The format that is usually smaller than JPEG at the same quality, and where it is not supported.", "/alternatives/webp-converter-no-upload.html"]
    ],
    faq: [
      ["Does compressing an image remove the location data?", "Yes, when the compression is a decode and re-encode, which is what a browser tool does. The EXIF block is not part of the pixel grid, so the new file has nowhere to keep it: GPS coordinates, camera model, exposure settings and timestamps all go. That is the strongest practical reason to re-encode a phone photo before publishing it. It is not the same as anonymising the photo — the image itself can still show a street sign, a reflection or a landmark."],
      ["Why is my photo sideways after compressing it?", "Because the pixels were stored rotated and an orientation tag in the EXIF block was telling viewers to turn them. The re-encode drops the metadata, so the tag goes with it and the raw pixel orientation is what a viewer shows. Rotate the result explicitly, or pick a tool that applies the orientation to the pixels before encoding. It is the one metadata field whose removal changes what you see rather than what you know."],
      ["Is WebP always smaller than JPEG?", "Usually, by roughly 25 to 35 percent at comparable quality in current browsers, and it also supports transparency. Not always: on some already-optimised images, and for content with very hard edges, the difference can disappear or reverse, which is why a comparison that keeps whichever file is smaller is the safer behaviour than a blanket rule. The other consideration is support: WebP is fine on the modern web and can be a problem in older email clients and some desktop viewers."],
      ["Should I compress a screenshot as JPEG?", "Only if it has no text you need to read. JPEG's compression and its half-resolution colour are designed for photographs, so hard edges pick up fringes and letters go soft, while the file can end up smaller than the PNG. For screenshots, charts, diagrams and logos, PNG at a sensible size is usually both sharper and smaller; if the image is a photograph shown inside a screenshot, the answer is the same as for the photograph."]
    ],
    seeAlso: ["wcag-contrast-and-alpha-blending", "unit-conversion-factors-that-stay-exact", "preview-a-readme-before-you-publish-it"]
  },

  /* ==================================================================
     42 · Unit conversion
     ================================================================== */
  {
    slug: "unit-conversion-factors-that-stay-exact",
    key: "Unit conversion",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Convert units exactly", "Factors, GB vs GiB, °C"],
    title: "Unit Conversion That Stays Exact: Factors, GB vs GiB, °C",
    desc: "The conversions worth trusting and the ones that mislead: legal definitions rather than averages, temperature's offset, decimal against binary data sizes, and how many digits are real.",
    keywords: "unit converter exact factors, gb vs gib, celsius to fahrenheit formula, inch 25.4 mm, pyeong square meters, significant figures conversion, megabit megabyte",
    eyebrow: "Guide 42 · Measurements",
    h1: "Unit conversion, and the figures that do not survive it",
    lede: "Most conversions are a multiplication by a number someone defined. Three are not: temperature has an offset, data size has two competing definitions, and any answer can carry more digits than the measurement ever had.",
    badges: ["Nine categories", "Exact factors", "GB and GiB apart", "Free", "176 tools · $0"],
    quick: {
      head: "Check that the factor is a definition, then check the digits",
      lines: [
        "<b>The imperial lengths are exact.</b> Since the international yard and pound agreement, an inch is 25.4 mm by definition, so every foot, mile and pound follows without rounding.",
        "<b>Temperature is not a ratio.</b> °F is °C × 9/5 plus 32, and the offset is the part every converter that multiplies alone gets wrong.",
        "<b>GB and GiB are different numbers.</b> 10 to the 9 against 2 to the 30, which is why a 1 TB drive shows about 931 GiB and Windows calls it GB.",
        "<b>A conversion cannot add precision.</b> 3.2 m is about 10 ft, not 10.4987 ft, and a page that prints ten digits is printing noise."
      ]
    },
    sections: [
      {
        h2: "Definitions, not averages",
        blocks: [
          { p: "A conversion factor is either a legal definition or a measurement, and the two behave differently. The imperial factors in the table below are definitions agreed internationally, which is why they are exact and why an engineering handbook and a converter agree to the last digit shown. A factor taken from an average — a cup of flour in grams, a page of text in words — is a measurement, and it varies with who measured it." },
          { table: {
            head: ["Relation", "Exact value", "Note"],
            rows: [
              ["1 inch", "25.4 mm", "Exact since the international yard and pound agreement; every imperial length follows from it"],
              ["1 foot", "0.3048 m", "Twelve inches; a survey foot was 0.3048006096 m and has been retired"],
              ["1 mile", "1609.344 m", "5,280 feet; the nautical mile is a different unit, 1,852 m exactly"],
              ["1 pound", "453.59237 g", "Exact; the ounce is one sixteenth of it, 28.349523125 g"],
              ["1 US gallon", "3.785411784 L", "231 cubic inches; the imperial gallon is 4.54609 L"],
              ["1 knot", "1.852 km/h", "One nautical mile per hour, or 0.514444 m/s"],
              ["1 calorie", "4.184 J", "A food calorie is a kilocalorie: 4,184 J"],
              ["1 pyeong (평)", "400/121 m²", "About 3.305785 m², the unit Korean floor areas are quoted in"]
            ]
          } },
          { p: "The pyeong is the one on this list that most people meet without knowing its definition. It is a square of six Korean feet a side, which is 400/121 square metres — a fraction, not a decimal, which is why any rounded value drifts once it is multiplied. A 34-pyeong apartment is about 112.4 square metres, and the number on the listing is usually rounded before it reaches you." }
        ]
      },
      {
        h2: "Temperature, where multiplication alone is wrong",
        blocks: [
          { p: "Every other category in a converter is a ratio: twice the metres, twice the feet, zero metres is zero feet. Temperature is not, because the scales disagree about where zero is. Celsius puts zero at the freezing point of water, Fahrenheit puts 32 there, and Kelvin starts at absolute zero. A conversion therefore has a scale and a shift: <code>°F = °C × 9/5 + 32</code> and <code>K = °C + 273.15</code>." },
          { p: "Two consequences are worth keeping. Minus forty is the one point where Celsius and Fahrenheit meet, because <code>−40 × 9/5 + 32 = −40</code>. And a temperature difference does convert by multiplication alone: a ten-degree Celsius rise is an eighteen-degree Fahrenheit rise, with no offset, because a difference has no zero to disagree about." },
          { warn: "The offset is where a hand-written formula lands most often. A converter that multiplies by 1.8 and stops is wrong by 32 degrees at freezing and by more as the numbers move away from it, and the error is easiest to spot at a value you know: water boils at 100 °C, which is 212 °F, not 180." }
        ]
      },
      {
        h2: "Data size, and the missing sixty-nine gigabytes",
        blocks: [
          { p: "Storage is sold in decimal units and reported by some operating systems in binary ones, using the same three letters for both. One gigabyte is 1,000,000,000 bytes; one gibibyte is 1,073,741,824 bytes, which is 1024 cubed. A drive advertised as 1 TB therefore holds 1,000,000,000,000 bytes, which is about 0.9095 TiB, or 931 GiB — and a file manager that labels that number GB is the source of the complaint that the drive is short." },
          { ul: [
            "<b>Decimal (SI):</b> kB, MB, GB, TB, PB — powers of 1,000. What drive manufacturers, network engineers and most marketing use.",
            "<b>Binary (IEC):</b> KiB, MiB, GiB, TiB, PiB — powers of 1,024. What an operating system's file sizes usually mean when it says MB and GB.",
            "<b>Network speeds are a third case:</b> a 100 Mb/s connection moves 100 megabits per second, which is 12.5 megabytes per second — an eighth of the number on the box."
          ] },
          { p: "The converter on this site lists both sets side by side so they cannot be confused, and it treats a negative byte count as an error rather than converting it: a size is a magnitude, while a negative temperature or a negative length is a real value that keeps its sign." }
        ]
      },
      {
        h2: "How many digits are real",
        blocks: [
          { p: "A converter will print ten digits for any input, and most of them are noise. The rule from measurement is that an answer cannot be more precise than the least precise input: 3.2 m has two significant figures, so its imperial equivalent is 10 ft rather than 10.4987 ft; 3.20 m has three, so 10.5 ft is fair." },
          { p: "The same problem appears in cooking, where the unit looks exact and the ingredient is not. A US cup of flour is somewhere between 120 and 150 grams depending on how it was scooped, so a recipe converted to the gram is precise about a number that was never precise. In engineering the reverse trap exists: a factor that is exact by definition does not make the measurement that used it exact." },
          { note: "A practical setting: keep ten digits while you are doing arithmetic and drop to four when you paste an answer into a document a person will read. Four digits is what a real measurement usually justifies, and it is also the number that stops a reviewer asking where the rest came from." }
        ]
      },
      {
        h2: "Reading a converted answer without being fooled",
        blocks: [
          { ol: [
            "Confirm the category before the number. A length converted as a volume is a factor of a thousand out, and both answers look plausible on screen.",
            "Check the factor's origin. A defined factor is exact; an averaged one carries the spread of whatever it averaged.",
            "Check the direction. Typing into the answer box works, and a comma that groups thousands is not a decimal comma — 1,234.5 is a thousand two hundred and thirty-four point five, while 1,5 is one and a half.",
            "Look at the magnitude. A person is 1.8 m, about 5 ft 11 in; if the answer says 18 m, the unit on one side is wrong.",
            "Cut the digits to what the input supports. The precision selector is the honest version of trusting the first four numbers.",
            "Write the unit with the number every time it leaves the tool. A bare figure in a document is the failure this whole page is about."
          ] },
          { p: "The list applies to the Solana half of this site in the same way, which is why it is the last guide on the developer shelf. Lamports are a unit, SOL is a unit, and a token's decimals are a unit: the conversion is exact when the factor is the mint's own decimals and wrong the moment someone assumes nine." }
        ]
      }
    ],
    howto: {
      name: "How to convert a measurement and keep the answer honest",
      description: "Pick the right category, use a defined factor, handle temperature's offset separately and cut the digits to what the input supports.",
      totalTime: "PT4M",
      steps: [
        { name: "Pick the category first", text: "Length, weight, temperature, area, volume, speed, time, data size or energy. A wrong category gives a plausible number, which is why it is the first check." },
        { name: "Type into either box", text: "The left box is the source and the right is the answer, and typing into the answer box works the other way round. A grouping comma and a decimal comma are read differently." },
        { name: "Check that the factor is a definition", text: "Inches, pounds, gallons, knots, calories and pyeong are defined values. Cooking weights and page counts are measurements with a spread." },
        { name: "Handle temperature as a shift and a scale", text: "°F = °C × 9/5 + 32, K = °C + 273.15. A difference converts without the offset; a reading does not." },
        { name: "Separate GB from GiB", text: "Powers of 1,000 and powers of 1,024, listed side by side. A drive's advertised capacity and an operating system's file size are not disagreeing about the drive." },
        { name: "Cut the digits and keep the unit", text: "Ten digits for arithmetic, four for a document. Write the unit every time the number leaves the tool." }
      ]
    },
    toolsHead: "Convert, then read the definition behind it",
    toolsIntro: "The converter covers nine categories; the pages below handle the three cases where the factor itself is the question.",
    tools: [
      ["Unit converter", "Nine categories in both directions with defined factors, decimal and binary data sizes side by side, and a precision selector.", "/dev/unit-converter.html"],
      ["Pyeong to square metres", "The Korean floor-area unit as the fraction it is, and the rounding that listings apply before you see the number.", "/alternatives/pyeong-to-square-meters.html"],
      ["MB to GB, decimal and binary", "The two definitions of a gigabyte and the sixty-nine gigabyte difference between them.", "/alternatives/mb-to-gb-converter.html"],
      ["The other thirty-one tools", "The tool shelf these guides draw on: byte and colour converters, timers, calculators and the rest of the free /dev/ pages.", "/dev/index.html"]
    ],
    faq: [
      ["Why does a 1 TB drive show 931 GB?", "Because it holds 1,000,000,000,000 bytes, which is exactly one terabyte in decimal units, and the operating system divides by 1,024 twice more than the marketing did. The same bytes are 0.9095 TiB, or 931 GiB, and a file manager that prints them as GB is using the letters for the binary value. Nothing is missing from the drive; the two labels describe the same bytes with different definitions, which is why the converter lists both sets side by side."],
      ["What is the formula for Celsius to Fahrenheit?", "Multiply by 9/5 and add 32: 20 °C is 68 °F, and 100 °C is 212 °F. The offset is essential — a converter that multiplies alone is wrong by 32 degrees at the freezing point. The reverse is to subtract 32 and multiply by 5/9, and Kelvin is Celsius plus 273.15. A temperature difference is the exception: it converts by the ratio alone, so a 10 °C rise is an 18 °F rise with no offset."],
      ["How many square metres is one pyeong?", "400/121 square metres, which is about 3.305785 m². It is a defined fraction rather than a rounded value, so multiplying the exact fraction and rounding at the end gives a different answer from multiplying by 3.3 — small per pyeong and visible across an apartment. A 34-pyeong apartment is therefore about 112.4 m², and the figure on a listing has usually been rounded before it reaches you."],
      ["Why does the converter give me ten digits?", "Because it can, and it is not making a claim about precision. An answer cannot be more precise than its least precise input: 3.2 m supports two significant figures, so about 10 ft, not 10.4987 ft. Use the precision selector to cut the display to four digits when the number is going into a document, and keep ten while you are still doing arithmetic with it."]
    ],
    seeAlso: ["compress-a-photo-without-losing-its-context", "format-sql-without-rewriting-it", "verify-a-checksum-before-you-run-a-file"]
  },
];

module.exports = { GUIDES8C: GUIDES8C };
