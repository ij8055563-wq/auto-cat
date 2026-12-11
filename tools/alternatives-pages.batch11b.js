/* =====================================================================
   /alternatives/ batch eleven, part two — five more jobs:

     · whether a string is a well-formed Solana address
     · a base58 private key turned into a 64-byte array
     · pyeong and square metres, the pair the big converters skip
     · a unified diff you can apply, not just read
     · the Unix timestamp right now, and which unit it is in

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the pages named in each sources block: Formo's
   address validator (base58, 32 bytes, on or off the Ed25519 curve,
   known programs labelled) and PGento's (bulk, hex, free and unlimited,
   no sign-up); Solana's own docs (a keypair is a 64-byte array — 32
   secret then 32 public — written to ~/.config/solana/id.json by the
   CLI, and an address is 32 bytes in base58 of 32 to 44 characters);
   CyberChef (open source, Apache 2.0, runs from one file, files to
   about 2 GB) and App DevTools' Base58 page; unitconverters.net's area
   converter (66 units, 1 square foot = 0.09290304 m²) and Omni's
   (13 units, pyeong not among them); Diffchecker (unified view free to
   try and unlimited on Pro, adjustable precision, merge view) and
   DiffNow (paste or upload Word/Excel/PowerPoint/PDF, deleted during
   the comparison, a share link); unixtimestamp.com (the current epoch,
   GMT and your zone, a relative line, the 2038 explanation) and
   EpochConverter (four units to copy, ISO 8601 and RFC 3339 inputs,
   a page on the 2038 problem).
   ===================================================================== */
"use strict";

const ELEVENTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "solana-address-validator",
    key: "Formo & PGento",
    title: "Check a Solana Address: 32 to 44 Characters, No Checksum",
    desc: "Test whether a string is a well-formed Solana address, why 0, O, I and l cannot appear, and what two free validators check beyond base58 — with Solana's own 32-byte rule.",
    keywords: "solana address validator, validate solana address, is this a valid solana address, solana address checker, solana address length, solana wallet address check, base58 address validator",
    eyebrow: "Alternatives · Solana address check",
    h1: "A Solana address has no checksum, so “valid” is a smaller word than it sounds",
    lede: "Every Solana address is a 32-byte value written in base58 — the same alphabet Bitcoin uses, with 0, O, I and l left out because they are the characters people confuse. Thirty-two bytes become 32 to 44 characters depending on leading zeros, and there is no checksum anywhere in the string: a typo usually produces a different, well-formed address rather than an error. Formo's free validator decodes the string, checks the length and tests whether the 32 bytes are a point on the Ed25519 curve; PGento's checks the same shape in bulk and shows the hex. AutoCat's Base58 converter decodes to hex and to [u8; 32], prints the byte count, and names the character that broke the alphabet.",
    badges: ["32-byte check", "Bad character named", "No account"],
    verdictHead: "Use a validator to catch the obvious, and compare the whole address for the rest.",
    verdict: [
      "<b>Formo</b> goes one step past the alphabet: it decodes the string, checks that it is exactly 32 bytes and tests the point on the Ed25519 curve, which separates a wallet key from a program-derived address. The distinction is real and the page explains why it does not tell you which one you are looking at.",
      "<b>PGento</b> is built for lists: paste several addresses and get valid or invalid with the hex of each, free and unlimited with no sign-up. Its page is explicit that a valid format does not prove the address is the one you meant.",
      "<b>AutoCat</b> is the converter rather than the checker, and that is the useful part here: the same 32 bytes as hex and as a [u8; 32] array, with the base58 length printed beside them, so an address can be compared to the bytes another system holds."
    ],
    cols: ["Formo validator (free)", "PGento validator (free)", "AutoCat Base58 converter"],
    rows: [
      ["Checks the alphabet", "Yes", "Yes, with the reason", "Yes, and it names the character"],
      ["Alphabet", "58 symbols — 0, O, I and l excluded", "58 symbols", "58 symbols, and the excluded one is named"],
      ["Decodes to 32 bytes", "Yes", "Yes, with the hex", "Yes — byte count and [u8; 32]"],
      ["Ed25519 curve test", "Yes — on the curve or off it", "Not offered", "Not offered"],
      ["Bulk input", "Not stated", "Yes, a list", "One value at a time"],
      ["Known addresses labelled", "System program, token programs, USDC", "The system program and common mints", "System, Token, Token account, USDC"],
      ["Wallet or token account", "Cannot tell — that needs the network", "Cannot tell", "Cannot tell — the bytes are the same shape"],
      ["Where the address goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "Not stated", "Not stated", "Yes, once the page has loaded"],
      ["Length", "32 to 44 characters", "32 to 44", "Printed, with the byte count beside it"]
    ],
    strengthHead: "Where Formo and PGento are still the better tool",
    strength: [
      "Formo's curve test is the one check a plain decoder cannot make. Wallet keypairs are points on the Ed25519 curve; program-derived addresses are deliberately chosen off it, and only their program can sign for them. Knowing which side a value falls on does not identify the account, as Formo's page says, but it does tell you whether a private key for it could exist at all.",
      "PGento is the practical answer for a spreadsheet: a list in, a status and a hex value per line out, free and without a sign-up. Its page also names what the check cannot do — a single-character typo can stay structurally valid — which is the sentence that keeps a bulk check from being mistaken for a safety guarantee."
    ],
    limitsHead: "What a Solana address check cannot promise",
    limits: [
      "There is no checksum in the format, so a wrong character is not detectable by design. Base58 alphabet errors are caught — a 0 where an o should be, an O, an I, an l — but a transposed pair of valid characters decodes to 32 perfectly good bytes and a different address. The mitigation is procedural: compare the first and last four characters with the source, and send a small test amount first.",
      "A valid shape also says nothing about what the address is. A wallet, a token account, a mint and a program all look the same; an address nobody has used and an address holding a million dollars are identical strings. Proving control needs a signature, and proving existence needs a lookup on the network, which none of these pages performs."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The address as bytes, and the character that is not base58.",
    tools: [
      ["Base58 Converter", "Base58 to hex and to [u8; 32], both directions, with the byte count and a bad character named.", "Open /dev/base58.html"],
      ["Base58 ↔ Private Key", "The same decoder for a keypair: 64 bytes rather than 32.", "Open /dev/base58.html"],
      ["Rent-Exempt Deposit", "What a new token account at that address will need to hold before it can exist.", "Open /dev/lamports-rent.html"],
      ["Priority Fee", "What sending to it will cost in fees, before the transaction is built.", "Open /dev/priority-fee.html"]
    ],
    stepsHead: "An address check in three steps",
    steps: [
      ["Paste the string exactly", "No spaces, no ellipsis from a copied block-explorer display. A shortened address is the commonest false failure, and it usually fails on length rather than on a character."],
      ["Read the length and the byte count", "A well-formed address is 32 to 44 characters and decodes to exactly 32 bytes. A 43-character string that decodes to 31 bytes is a truncated copy; a 45-character one is not a Solana address at all."],
      ["Compare the ends, not the middle", "Because there is no checksum, the only reliable check is against the source: the first four and last four characters, from the place the address was given to you. Then send a small amount before the rest."]
    ],
    stripTitle: "autocat · solana address · what leaves the tab",
    strip: [
      ["Address sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Address stored between visits", "nothing", "ok"],
      ["Checksum", "none exists in the format, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Solana addresses: the questions that come up",
    faq: [
      ["How long is a Solana address?", "32 to 44 characters, because it is a 32-byte value in base58 and leading zero bytes encode as single leading 1s. The usual length is 44 or 43; a short string of 1s is the system program's address, which is 32 zero bytes."],
      ["Why does Solana not use a checksum?", "Because the address is the key itself. Bitcoin and Ethereum add check characters to catch typos in a shorter payload; a Solana address already carries 256 bits, and base58 already excludes the four characters that look alike. The trade is that a typo is not flagged, which is why every wallet shows the address in full and asks you to compare it."],
      ["Can a validator catch a typo?", "Only the kind that leaves the alphabet or the length. A character changed for another valid base58 character still decodes to 32 bytes, so it passes every format check. The address it produces may be one nobody controls, which is a permanent loss rather than an error message."],
      ["Is a program-derived address valid?", "Yes. A PDA is derived from a program id and some seeds, has no private key, and is a perfectly valid address with the same 32-byte shape. A validator that tests the Ed25519 curve will report it as off the curve; that is a property, not a defect."],
      ["Does a valid address mean the wallet exists?", "No. Addresses exist whether or not an account has been created at them, and a wallet app can show an address before it holds anything. Existence, balance and owner all need a network lookup, which neither of the two validators nor this page makes."],
      ["Can I check a list of addresses at once?", "PGento's validator takes a list, one per line, and returns a status and hex for each. AutoCat's converter reads one value at a time, because the job there is converting rather than clearing a spreadsheet."]
    ],
    sources: [
      ["Formo — free Solana address validator: base58, 32 bytes, the Ed25519 curve test", "https://formo.so/tools/solana-address-validator"],
      ["PGento — Solana address validator: bulk, hex, free and unlimited, no sign-up", "https://pgento.com/tools/solana-address-validator"],
      ["Solana docs — accounts: every address is a 32-byte value, displayed as base58", "https://solana.com/docs/core/accounts"],
      ["AutoCat — Base58 converter (the tool this page links)", "https://autocatsol.com/dev/base58.html"]
    ],
    finePrint: "Both validator pages and the Solana documentation were read on 12 December 2026. Neither validator prints a limit on how many addresses it will check, so no cap is claimed here; Formo's single-or-list input and PGento's bulk field are described as each page states them. AutoCat's column describes the Base58 converter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "solana-private-key-bytes",
    key: "CyberChef & App DevTools",
    title: "Solana Private Key to a 64-Byte Array, Kept Off Every Server",
    desc: "Turn the base58 key a wallet exports into the 64-number array the CLI expects, and see why the array is 32 bytes of secret plus 32 of public key — with nothing uploaded.",
    keywords: "solana private key to byte array, base58 private key solana, solana keypair bytes, id json key array, solana secret key 64 bytes, convert base58 to byte array, solana key file format",
    eyebrow: "Alternatives · Solana key bytes",
    h1: "The same key in two spellings: 87 characters, or sixty-four numbers",
    lede: "Solana's documentation is precise about this: the CLI stores a keypair as a JSON file holding a 64-byte array, the 32-byte secret followed by the 32-byte public key, by default at ~/.config/solana/id.json. Wallet apps export the same key as one base58 string, which for 64 bytes runs 87 or 88 characters. Converting between them is decoding, not hashing: no password, no key derivation, just the same bytes in another notation. CyberChef does it as one operation in a recipe and can run from a single offline file; App DevTools has a one-click Base58 pair. AutoCat's Base58 converter goes base58 ⇄ hex ⇄ byte array in either direction, prints the byte count, and names the character that broke the alphabet.",
    badges: ["Base58 ⇄ [u8; 64]", "Offline after load", "Nothing uploaded"],
    verdictHead: "Any converter will do this. The one thing that matters is that the key never leaves the machine it is on.",
    verdict: [
      "<b>CyberChef</b> is the safest of the free converters to keep: it is an Apache-2.0 single page that can be saved and opened from disk, it takes a file dragged in — up to about 2 GB, as its page says — and it has a Base58 operation in a recipe you can see. It is also a general tool, so the output is a hex or decimal stream you then read as bytes.",
      "<b>App DevTools</b> is the shortest path for one value: paste base58, get hex, no account. It is a converter without a key-format opinion, so the 64-byte structure is yours to check.",
      "<b>AutoCat</b> prints the byte count next to the array and offers [u8; 32] and [u8; 64] as output shapes, which is exactly the question this job asks — whether the value in front of you is an address or a keypair. Nothing is stored or sent, and the page is one static file."
    ],
    cols: ["CyberChef (free)", "App DevTools Base58 (free)", "AutoCat Base58 converter"],
    rows: [
      ["Base58 to bytes", "Yes, as one operation in a recipe", "Yes", "Yes, in either direction"],
      ["Byte output", "Hex, decimal or raw — your choice", "Hex", "[u8; 32] and [u8; 64], plus hex"],
      ["Byte count printed", "Yes", "Not stated", "Yes, with the base58 length beside it"],
      ["A bad character", "The operation fails", "The decode fails", "Named, with its position"],
      ["Runs", "One HTML file in your browser", "Their page", "Your tab — nothing sent"],
      ["Reads a file", "Drag one in, up to about 2 GB", "Paste only", "Paste only"],
      ["Account", "None — open source, Apache 2.0", "Not required", "Never asked"],
      ["Works with the network off", "Yes, the file can be kept", "Not stated", "Yes, once the page has loaded"],
      ["Key lengths", "Whatever you paste", "Whatever you paste", "32 bytes is an address, 64 a keypair — printed"],
      ["What it does with a secret", "Nothing special; it is a converter", "Nothing special", "Nothing stored or sent, and the page says so above the box"]
    ],
    strengthHead: "Where CyberChef and App DevTools are still the better tool",
    strength: [
      "CyberChef is a whole workshop: Base58, hex, byte arrays, hashing, compression and hundreds of other operations chained in a visible recipe, with the input and output both on screen. For the messier version of this job — a key inside a JSON file, a hex string with colons, a key that has to be checked against a known address — the recipe is the explanation as well as the tool.",
      "App DevTools is the least ceremony: one box, one button, one answer, no account, no explanation to read. When the job is a single value and the person doing it already knows the format, that is the right amount of tool."
    ],
    limitsHead: "What this conversion cannot do for you",
    limits: [
      "The first limit is not technical. A private key on a machine that reaches the internet can be lost by a single paste, and no converter can undo that. The defensive habit is to keep such a file on the machine and open a local tool — or, better, never export the key at all: a hardware wallet, or a key stored by a wallet that signs without revealing it, removes this job entirely.",
      "The second is that a successful decode proves nothing. Any 64 bytes decode to 64 bytes; whether the public half in bytes 32 to 63 matches the address you expect is a separate comparison, and getting the two halves in the wrong order produces a file that fails only when the CLI tries to sign. Copy the array into the file, then check that the CLI prints the same address before sending anything."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The bytes, the count, and the character that is not base58.",
    tools: [
      ["Base58 Converter", "Base58 ⇄ hex ⇄ byte array in either direction, with [u8; 32] and [u8; 64] output.", "Open /dev/base58.html"],
      ["Address Check", "Which is which: an address is 32 bytes and 32 to 44 characters, never 87.", "Open /dev/base58.html"],
      ["File Checksum", "A SHA-256 of the key file, so a copy can be compared without opening it.", "Open /dev/uuid-hash.html"],
      ["Rent-Exempt Deposit", "What the wallet at that address needs to hold before it can own token accounts.", "Open /dev/lamports-rent.html"]
    ],
    stepsHead: "A keypair conversion in three steps",
    steps: [
      ["Know which spelling you have", "87 or 88 base58 characters is a 64-byte keypair; 32 to 44 is an address. If the string you have is the shorter one, it is a public key and there is nothing to export — decoding it gives the address bytes, not a signing key."],
      ["Decode to bytes", "Paste the base58 string into a decoder that runs locally. The output should be 64 bytes; the first 32 are the secret, the last 32 the public key, in that order. A 32-byte result means the string was an address."],
      ["Write the array and check the address", "Write the 64 numbers into the JSON file the CLI reads, then ask the CLI for its address and compare it with the wallet that exported the key. If the address differs, the halves are in the wrong order or the string was truncated — and that is the moment to stop, not after a transfer."]
    ],
    stripTitle: "autocat · keypair bytes · what leaves the tab",
    strip: [
      ["Key sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Key stored between visits", "nothing", "ok"],
      ["Network requests", "none — the page fetches nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Solana key formats: the questions that come up",
    faq: [
      ["Why is a Solana keypair 64 bytes?", "Because it is an Ed25519 keypair stored whole: 32 bytes of secret key followed by the 32-byte public key that the secret derives. Storing both halves means a reader can display the address without deriving it, which is why the CLI's id.json is 64 numbers rather than 32."],
      ["Is the first half the private key?", "Yes. Bytes 0 to 31 are the secret seed and bytes 32 to 63 are the public key, in the file the Solana CLI writes. A file with the halves swapped still has 64 bytes and still looks plausible; it fails when the CLI derives the public key and finds it does not match the address you expected."],
      ["Can I convert the array back to base58?", "Yes — it is the same bytes in the other notation, so an encoder gives the string a wallet app expects. Check the length: 64 bytes in base58 is 87 or 88 characters, and anything shorter means the array was not 64 bytes."],
      ["Is it safe to paste a private key into a website?", "No. A page can phone home in ways you cannot see, and a key that reaches a server should be treated as lost. Use a local tool, an offline copy of CyberChef, or the converter here with the network disconnected — and for anything holding real money, keep the key in hardware and never export it."],
      ["Where does the CLI keep the file?", "By default at ~/.config/solana/id.json, as Solana's documentation says, and solana config get prints the path if it was changed. The file is an unencrypted JSON array of 64 numbers, which is why Anza's own docs describe file-system wallets as the least secure way to store SOL."],
      ["Does a base58 decoder check the key is valid?", "Only that it decodes. Any 64 bytes are a byte array; whether they form a working keypair is a question for the curve and for the address that comes out of it. Decode, write, and check the address — three steps, and the third is the one that catches a mistake."]
    ],
    sources: [
      ["Solana docs — wallets and signatures: a keypair, the 32-byte address, and the CLI's 64-byte array", "https://solana.com/developers/docs/core/wallets.md"],
      ["Solana docs — load a local keypair: ~/.config/solana/id.json and the 64-byte JSON array", "https://solana.com/developers/cookbook/development/load-keypair-from-file"],
      ["CyberChef — open source, runs from one file, files up to about 2 GB", "https://gchq.github.io/CyberChef/"],
      ["App DevTools — Base58 encoder and decoder", "https://www.appdevtools.com/base58-encoder-decoder"],
      ["AutoCat — Base58 converter (the tool this page links)", "https://autocatsol.com/dev/base58.html"]
    ],
    finePrint: "The Solana documentation pages and both converters were read on 12 December 2026. App DevTools does not state a byte limit or an offline mode, so those cells say so rather than guessing. AutoCat's column describes the Base58 converter on this site, which is free, needs no account and makes no request with the value you paste."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pyeong-to-square-meters",
    key: "unitconverters.net & Omni Calculator",
    title: "Pyeong to Square Metres: the Unit the Big Converters Leave Out",
    desc: "Convert pyeong to m² at 400/121, read a Korean apartment both ways, and see the 66-unit and 13-unit converters that do not list pyeong at all.",
    keywords: "pyeong to square meters, 평 to m2, pyeong calculator, korean apartment pyeong, 84 square meters in pyeong, pyeong to square feet, 평수 계산",
    eyebrow: "Alternatives · Pyeong",
    h1: "25.4 pyeong is 84 m² — the number behind every Korean listing",
    lede: "A pyeong is a square six Korean cheok on a side, and a cheok is 10/33 of a metre, so one pyeong is (20/11)² = 400/121 m², which is 3.305785 m² to six decimals. It is not a metric unit and it is not offered by the two converters most people land on: unitconverters.net lists 66 area units from square micrometres to homesteads, and Omni's area converter lists 13, and pyeong is in neither list. AutoCat's Unit Converter carries pyeong in its area category, so 84 m² and 25.41 pyeong are one flip apart.",
    badges: ["400/121, exactly", "Both directions", "No account"],
    verdictHead: "Use a big converter for the obscure units, and this one for the number on a Korean listing.",
    verdict: [
      "<b>unitconverters.net</b> is the widest area converter of the three: 66 units, including the US survey foot, roods, arpents and barns, each with a page of its own and the exact factor printed. If the unit is anything other than pyeong, it is probably already there.",
      "<b>Omni</b> is the one to read rather than use blindly: 13 units, metric and imperial, with an explanation of what an acre or a hectare is for. Its length and square-footage calculators are one click away when the area has to be measured before it is converted.",
      "<b>AutoCat</b> is the one with pyeong in it. The area category converts between pyeong, m², ft² and the rest as you type, with the factor printed, so an 84 m² listing and its 25.41 pyeong are the same number on one screen."
    ],
    cols: ["unitconverters.net area", "Omni area converter", "AutoCat Unit Converter"],
    rows: [
      ["Pyeong", "Not listed", "Not listed", "Listed — 400/121 m² exactly"],
      ["Area units", "66, from square micrometres to homesteads", "13, metric and imperial", "One area category, pyeong among its units"],
      ["Pyeong to m²", "—", "—", "3.305785 m² per pyeong, both directions"],
      ["1 pyeong in ft²", "—", "—", "35.5832 ft²"],
      ["1 square foot", "0.09290304 m² exactly", "—", "0.09290304 m², printed with the factor"],
      ["84 m²", "904.17 ft²", "904.17 ft²", "25.41 pyeong"],
      ["59 m²", "635.07 ft²", "635.07 ft²", "17.85 pyeong"],
      ["Precision", "A decimal answer per unit", "A decimal answer per unit", "4 to 10 significant digits, your choice"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where unitconverters.net and Omni are still the better tool",
    strength: [
      "unitconverters.net is the reference for the units nobody uses daily: the survey foot, the rood, the arpent, the barn. Each unit has a page with the exact factor to the square metre, which is what a legal or historical document needs, and the list is long enough that a search usually ends there.",
      "Omni explains as it converts. Its area page says what an acre is for, keeps metric and imperial side by side, and links to a square-footage calculator for the case where the area is not known yet — reading a plan, measuring a room, working out how much paint a wall needs."
    ],
    limitsHead: "Why pyeong is awkward, and where the number misleads",
    limits: [
      "The pyeong is not a metric unit and it is not used in Korean property law, which counts floor area in square metres; it survives in conversation and in the parentheses of a listing. Because the conversion is exact — 400/121 m² — the arithmetic is simple, but the number it converts is often rounded to the nearest pyeong before you see it, so 25 pyeong may be anything from 82 to 84 m².",
      "The bigger confusion is which area is being quoted. An 84 m² figure in a Korean listing is usually 전용면적, the exclusive floor area of the unit; the 공급면적, which includes the share of corridors and stairs, is larger — often around 110 m² for the same flat. Converting the wrong one gives a pyeong number that is technically right and practically wrong."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Pyeong, metres and feet in one box, with the factor shown.",
    tools: [
      ["Unit Converter", "Nine categories with pyeong in the area one, both directions, the factor printed.", "Open /dev/unit-converter.html"],
      ["CM to Feet", "The same converter for height, where the rounding trap is the same one.", "Open /dev/unit-converter.html"],
      ["MB to GB", "The other conversion people get wrong by a factor — decimal against binary.", "Open /dev/unit-converter.html"],
      ["Percentage Calculator", "The 전용률: 84 of 110 is 76%, which is the number a listing usually hides.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A pyeong conversion in three steps",
    steps: [
      ["Enter the number and pick pyeong", "Type the figure from the listing and choose pyeong on one side. The other side updates as you type, in the unit you chose for it — square metres for a contract, square feet for an audience outside Korea."],
      ["Read the factor, not just the answer", "The table under the boxes prints the factor it used: 1 pyeong = 400/121 m² = 3.305785 m². That is the number to quote when somebody asks where the answer came from, and it is exact rather than rounded."],
      ["Check which area you converted", "If the figure came from a Korean listing, confirm whether it is 전용면적 or 공급면적 before converting. 84 m² of exclusive area is about 25.4 pyeong; the same flat's supply area is nearer 33 pyeong, and both numbers appear in the same advert."]
    ],
    stripTitle: "autocat · pyeong · what leaves the tab",
    strip: [
      ["Numbers sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Value stored between visits", "nothing", "ok"],
      ["Pyeong definition", "400/121 m², shown with the answer", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Pyeong: the questions that come up",
    faq: [
      ["How many square metres is one pyeong?", "Exactly 400/121, which is 3.305785123966942 m². The exact fraction comes from the definition: a pyeong is a square six cheok on a side, and a cheok is 10/33 m, so the side is 20/11 m and the area is 400/121 m²."],
      ["How many pyeong is 84 m²?", "25.41 pyeong at the exact factor. Korean listings round it to 25 pyeong, which is why the two figures are seen together; the rounding is in the listing, not in the conversion."],
      ["Why is pyeong missing from the big converters?", "Because it is a local unit that most of the world never uses. unitconverters.net's area page lists 66 units and Omni's lists 13; both are built around metric and imperial units and neither carries pyeong. A converter that has it is either Korean or built for Korean audiences."],
      ["Is pyeong still a legal unit in Korea?", "Not for transactions. Korean property documents and law use square metres, and the pyeong is a conversational unit that survives in listings and in estate-agent speech. That is why a contract will show ㎡ and the advert next to it will show 평."],
      ["What is the difference between 전용면적 and 공급면적?", "전용면적 is the floor area inside the flat's own walls; 공급면적 adds the share of corridors, stairs and other common space allocated to it. The same 84 ㎡ flat is often advertised with a supply area near 110 ㎡, and the pyeong figure changes accordingly."],
      ["How do I convert pyeong to square feet?", "Multiply by 35.5832. One pyeong is 400/121 m² and one square foot is 0.09290304 m², so a pyeong is 35.58317 ft²; 25.41 pyeong is about 904 ft², which is the same 84 m² in the other notation."]
    ],
    sources: [
      ["unitconverters.net — area converter: 66 units including the US survey foot, with 1 ft² = 0.09290304 m²", "https://www.unitconverters.net/area-converter.html"],
      ["Omni Calculator — area converter: 13 units, metric and imperial, no pyeong", "https://www.omnicalculator.com/conversion/area-converter"],
      ["AutoCat — Unit Converter (the tool this page links), whose area table gives 1 pyeong = 400/121 m²", "https://autocatsol.com/dev/unit-converter.html"]
    ],
    finePrint: "Both converter pages were read on 12 December 2026. Neither lists pyeong, which is the reason this page exists; the 66 and 13 unit counts are the ones each page prints, and the square-foot figures are worked here from unitconverters.net's own exact factor of 0.09290304 m² to the square foot rather than quoted from either page. AutoCat's column describes the unit converter on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "unified-diff-patch",
    key: "Diffchecker & DiffNow",
    title: "Make a Unified Diff or a Patch From Two Files, in the Tab",
    desc: "Produce a .diff a reviewer can apply, not just a highlighted view: compare two versions, copy the patch and download it, beside Diffchecker's unified view and DiffNow's saved reports.",
    keywords: "unified diff generator, create a patch file, diff to patch, git diff format online, download .diff, compare files and export patch, patch from two texts",
    eyebrow: "Alternatives · Diff to patch",
    h1: "A diff you can read is not the same as a patch you can apply",
    lede: "A comparison view answers “what changed”; a patch answers “what do I do about it”, and the two are different files. The patch is the unified format with three lines of context around each hunk, a header naming the files, and markers for a missing final newline — the thing a code review tool applies for you. Diffchecker's comparison is free with no account, and its page is explicit that the unified view and the live editor are free to try and unlimited on Pro. DiffNow takes pasted text or two documents including Word, Excel, PowerPoint and PDF, deletes them during the comparison, and offers a share link. AutoCat's Diff Checker compares two texts word by word and hands over the patch itself: copy it as text or download a .diff file.",
    badges: ["Patch, not just a view", ".diff download", "Nothing uploaded"],
    verdictHead: "Read the diff in the tool you like, and take the patch from the one that gives you a file.",
    verdict: [
      "<b>Diffchecker</b> is the most comfortable reading surface of the three: side by side or unified, adjustable precision between character and word, syntax highlighting, custom ignore rules for timestamps and build numbers, and a merge view that builds a combined result. The unified view and the live editor are listed as free to try and unlimited on Pro, so the patch-shaped view is the part behind the plan.",
      "<b>DiffNow</b> is the one to use when the versions are documents rather than text: Word, Excel, PowerPoint and PDF files can be uploaded, and its page says pasted text and uploaded files are deleted during the comparison, with reports visible only to you. It is built for the case where two people have to agree on what changed.",
      "<b>AutoCat</b> does the narrower job and finishes it: both views, word-level marks inside changed lines, case and whitespace toggles, and the patch as text to copy or a .diff to download. The final-newline marker git uses is printed as its own row, which is the difference a patch either applies or rejects."
    ],
    cols: ["Diffchecker (free)", "DiffNow (free)", "AutoCat Diff Checker"],
    rows: [
      ["Unified view", "Free to try; unlimited on Pro", "Side-by-side, with changes marked", "Side-by-side and unified"],
      ["Context lines in a patch", "Not stated", "Not stated", "3 around each hunk, git's own default"],
      ["One changed line, in a 1,000-line file", "The change and its context", "The change and its context", "1 hunk, 7 lines in the patch"],
      ["Copy the patch as text", "Not stated", "A share link to the comparison", "Yes — the patch, as text"],
      ["Download a .diff", "Not stated", "Not stated", "Yes — a .diff file"],
      ["Ignore case and whitespace", "Custom ignore rules", "Whitespace, case and blank lines", "Case and whitespace toggles"],
      ["Word-level highlight", "Yes, adjustable precision", "Lines, words and characters", "Word by word, inside changed lines"],
      ["Files from disk", "Two files dropped in", "Word, Excel, PowerPoint and PDF too", "2 text files"],
      ["Where the texts go", "Their page", "Their page; deleted during the comparison", "Your tab — nothing sent"],
      ["Account", "Not required for a comparison", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Output", "A comparison, and a merge view", "A comparison with a share link", "A diff, a patch and a .diff file"]
    ],
    strengthHead: "Where Diffchecker and DiffNow are still the better tool",
    strength: [
      "Diffchecker reads a change the way a reviewer needs to: the two sides scroll together, syntax is coloured by language, ignore rules can be told to skip build numbers and timestamps, and the merge view lets a person accept one side's change at a time. None of that is about producing a file, and all of it is about deciding what the file should say.",
      "DiffNow is built for documents and for two people: upload the Word or PDF versions, compare, and share a link to the result, with the page's own statement that the files are deleted during the comparison and the report is visible only to whoever holds it. That is the workflow around a contract, not around a source file."
    ],
    limitsHead: "Why a patch fails when the diff looked right",
    limits: [
      "A patch applies only against the exact text it was made from. Three lines of context that do not match — because the file was reformatted, because line endings changed from CRLF to LF, because the file was saved with or without a final newline — and the tool rejects the hunk. That is why the no-newline marker exists: a file whose last line differs only by its terminator is a real difference, and a comparison that calls it “no changes” produces a patch that cannot be applied.",
      "The other limit is what a text diff cannot see at all: a moved block reads as a deletion and an addition, a renamed file as two files, a binary change as noise. A patch is a text document, and anything that is not text has to be handled by the version control system rather than by a diff page."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Two texts in, a patch out, with nothing uploaded.",
    tools: [
      ["Diff Checker", "Side-by-side and unified, word-level marks, a patch to copy and a .diff to download.", "Open /dev/diff-checker.html"],
      ["JSON Diff", "The same comparison with JSON structure read rather than characters.", "Open /dev/diff-checker.html"],
      ["Text SHA-256", "A fingerprint of each version, so a patch can be tied to the file it was made from.", "Open /dev/uuid-hash.html"],
      ["File Checksum", "The same check for the files themselves, before and after the patch lands.", "Open /dev/uuid-hash.html"]
    ],
    stepsHead: "A patch in three steps",
    steps: [
      ["Paste the original and the changed text", "Left is the file as it is, right is the file as it should be. Paste the whole file rather than the region, because the context lines around a hunk come from the text you gave the tool."],
      ["Turn on the toggles the change needs", "Ignore whitespace when only indentation moved; leave case sensitivity on unless the language ignores case. Both toggles change the patch, so decide before copying rather than after a patch fails."],
      ["Copy the patch, or download the .diff", "The patch is unified format, ready to paste into a message or feed to git apply. Download the .diff when the file has to travel; both carry the same hunks, including the final-newline marker when the two versions differ only by it."]
    ],
    stripTitle: "autocat · unified diff · what leaves the tab",
    strip: [
      ["Text files sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Versions stored between visits", "nothing", "ok"],
      ["Patch available", "yes — copied or downloaded as .diff", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Unified diffs and patches: the questions that come up",
    faq: [
      ["What is a unified diff?", "A text format that shows changed lines with one line of context around them in its shortest form and three by default, prefixed by a space, a minus for a removed line and a plus for an added one. Each change is a hunk with a header giving the line numbers and count, and the whole file is preceded by two lines naming the versions. It is what git diff prints and what git apply reads."],
      ["How do I apply the patch I downloaded?", "With git apply, or patch -p1, from the directory the paths in the header refer to. If the paths look wrong, read the header: a patch made with full paths needs -p0 or a wider strip level. The commonest failure is not the hunks but the path prefix."],
      ["Why did my patch fail with “No newline at end of file”?", "Because one version ends with a newline and the other does not. That is a real difference in a text file, and a patch that ignores it will not apply cleanly. A comparison that reports the two files as identical is hiding the difference rather than fixing it."],
      ["Why does a whitespace change show up as every line?", "Because it is every line: re-indenting a block changes each one. Turn on the whitespace toggle to read the change, but keep in mind that the patch will still carry the indentation if you export the version with whitespace ignored — decide which version you are shipping."],
      ["Can I compare a Word document or a PDF?", "DiffNow accepts Word, Excel, PowerPoint and PDF for a comparison, which is the right tool when the versions are documents. A text diff page reads text; a binary format has to be extracted first, and what comes out is a different question from what changed in the source."],
      ["Is a diff the same as a merge?", "No. A diff describes the difference between two versions; a merge decides what the third, combined version should be, often with a person choosing per hunk. Diffchecker's merge view is the bridge between the two, and a patch is the artefact a diff produces when the decision is already made."]
    ],
    sources: [
      ["Diffchecker — unified view and live editor free to try and unlimited on Pro; merge view, ignore rules, precision", "https://www.diffchecker.com/"],
      ["DiffNow — paste or upload Word, Excel, PowerPoint and PDF; deleted during the comparison; share a report", "https://www.diffnow.com/"],
      ["AutoCat — Diff Checker (the tool this page links), with the copy-patch and .diff download controls", "https://autocatsol.com/dev/diff-checker.html"]
    ],
    finePrint: "Both comparison pages were read on 12 December 2026. Neither prints a size or file-count limit for the free tier, so no cap is claimed here; what each free tier includes is described the way its page states it. AutoCat's column describes the diff checker on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "current-unix-timestamp",
    key: "unixtimestamp.com & EpochConverter",
    title: "What Is the Unix Timestamp Right Now? Seconds, Not Milliseconds",
    desc: "The current epoch time, copied as seconds or milliseconds, with the UTC date it means and where a 13-digit value lands — beside two free epoch converters that show the same clock.",
    keywords: "current unix timestamp, unix timestamp now, epoch time now, what is the unix timestamp, current epoch seconds, unix time right now, timestamp now in milliseconds",
    eyebrow: "Alternatives · Current epoch",
    h1: "The clock in seconds since 1970, and the digit that says which unit",
    lede: "Unix time is the number of seconds since 1 January 1970 at 00:00 UTC, not counting leap seconds, so it is the same number everywhere and needs no time zone to be read — which is exactly why databases store it. The unit is the trap: a 10-digit value is seconds, a 13-digit one is milliseconds, and mixing them lands a date in 1970 or in the year 55,000. unixtimestamp.com puts the current value at the top of the page with the GMT and local readings and a relative line; EpochConverter shows the same clock with seconds, milliseconds, microseconds and nanoseconds each ready to copy, and accepts ISO 8601 and RFC 3339 as input. AutoCat's Timestamp Converter does the same with a clock you can take a value from and stop following.",
    badges: ["Live clock", "Four units", "No account"],
    verdictHead: "For the number right now, any of the three. For the number in your own log line, read the digit count first.",
    verdict: [
      "<b>unixtimestamp.com</b> is the plainest of the three: the current value at the top, then the GMT reading, your own zone and a relative line, and a table of how many seconds an hour, a day, a week and a year are. Its 2038 explanation is on the same page, which is where most people first meet it.",
      "<b>EpochConverter</b> carries more: the current value with seconds, milliseconds, microseconds and nanoseconds each copyable, inputs in ISO 8601, RFC 3339, RFC 5322 and HTTP-date forms, and the start and end of the year, month and day as epochs. It is a reference page as much as a clock.",
      "<b>AutoCat</b> is the clock plus the converter: take the value, stop the clock, then read it in UTC, KST, JST, IST, EST, PST or your own zone — or paste a value from a log and see which of the four units it was in, with the digit count printed beside it."
    ],
    cols: ["unixtimestamp.com (free)", "EpochConverter (free)", "AutoCat Timestamp Converter"],
    rows: [
      ["The current value", "At the top of the page", "At the top of the page", "A clock you can take a value from and freeze"],
      ["Units to copy", "Seconds", "Seconds, milliseconds, microseconds and nanoseconds", "All four, each on its own line"],
      ["Digits in the value", "10 for seconds", "10, 13, 16 or 19", "10, 13, 16 or 19 — counted and named"],
      ["Readable forms", "GMT, your time zone and a relative line", "The same second in all four units, ready to copy", "UTC, KST, JST, IST, EST, PST and your own zone"],
      ["Input formats", "A timestamp or a date", "ISO 8601, RFC 3339, RFC 5322, HTTP-date", "A timestamp, or a date and a time in a zone"],
      ["Which unit a value is in", "Read from the digit count", "Read from the digit count", "Read and labelled, with the digits counted"],
      ["A 32-bit overflow", "Explained: 19 January 2038", "Its own page on the 2038 problem", "Not the subject of this page — the date range is"],
      ["Year, month and day boundaries", "—", "Epoch values for the start and end of each", "—"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Where the value goes", "Their page", "Their page", "Your tab — nothing sent"]
    ],
    strengthHead: "Where the two converters are still the better tool",
    strength: [
      "unixtimestamp.com is the page people quote, and its reference tables are why: how many seconds an hour, a day, a week, a month of 30.44 days and a year of 365.24 days contain, plus the one-line snippet for getting the current value in a dozen languages. When the question is “what does this number mean”, the table answers it without a calculator.",
      "EpochConverter goes further in both directions: four units to copy, the start and end of the year, month and day as epoch values, and inputs in the date formats an API actually sends. The 2038 problem has a page of its own, which is more than a sentence about 32-bit integers."
    ],
    limitsHead: "Where the number is less simple than it looks",
    limits: [
      "Unix time has no time zone and no leap seconds, which is a feature and a trap. It is the same integer everywhere, so it is perfect for storage and ordering; but converting it to a local time needs the zone, and the zone rules change — a date in a future year may be read with a daylight-saving rule that has not been decided yet. The converter shows the rule it used; it cannot know the next one.",
      "The unit is the other trap. Seconds, milliseconds, microseconds and nanoseconds are all in use, and the same digits mean wildly different dates. A value read in the wrong unit is still a valid date, which is why it survives review: 1,797,023,359 is 2026 and 1,797,023,359,000 is also 2026, but 1,797,023,359,000,000 read as seconds is the year 58,913,000. Print the unit next to the value, always."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The clock, the four units, and the zone you actually care about.",
    tools: [
      ["Timestamp Converter", "The current epoch, four units, eight zones and the digit count read back to you.", "Open /dev/timestamp-converter.html"],
      ["Date to Epoch", "A date and time in a zone, turned into the seconds and milliseconds a database wants.", "Open /dev/timestamp-converter.html"],
      ["Date Calculator", "The days between two epoch values once they are dates, and a date N days from now.", "Open /dev/date-calculator.html"],
      ["Time Zones", "Which hour a timestamp lands on in another city, with daylight saving applied.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "Reading the clock in three steps",
    steps: [
      ["Take the current value", "The clock runs until you stop it. Copy the seconds for a database, or the milliseconds for JavaScript's Date, and note which one you copied — the two differ by three digits and both are current."],
      ["Convert it in the zone you mean", "The epoch is UTC; the date you care about usually is not. Read it in your zone and in UTC side by side, and check the offset the page prints, because an hour lost to daylight saving is the classic off-by-one in a timestamp bug."],
      ["Count the digits on the way back", "Ten digits is seconds, thirteen milliseconds, sixteen microseconds, nineteen nanoseconds. A converter that names the unit it read is doing the work a second pair of eyes would, which is why the digit count is printed beside the answer."]
    ],
    stripTitle: "autocat · current epoch · what leaves the tab",
    strip: [
      ["Value sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Session stored between visits", "nothing", "ok"],
      ["Unit of a pasted value", "read and printed, not assumed", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Unix time: the questions that come up",
    faq: [
      ["What is the Unix timestamp right now?", "The number of seconds since 1 January 1970 at 00:00 UTC, not counting leap seconds. The clock at the top of this page and both comparison pages show the same value, because it does not depend on where the reader is — only on the moment."],
      ["Is the timestamp in seconds or milliseconds?", "Both are in use. Ten digits is seconds; thirteen is milliseconds, which is what JavaScript's Date.now() returns. Sixteen and nineteen digits are microseconds and nanoseconds, and the same digits read in the wrong unit give a date thousands of years away rather than an error."],
      ["Why is my timestamp showing 1970?", "Because it was read as seconds when it was milliseconds, or because the value is genuinely zero. A 13-digit value divided by a thousand once too often lands near the epoch; a missing digit in a log line does the same. Count the digits before converting."],
      ["Does Unix time count leap seconds?", "No. It treats every day as 86,400 seconds, so it stays in step with UTC except for the leap seconds that have been inserted since 1972. That is why a leap second can make two systems disagree for a moment, and why the value is stable for storage even though it is not a perfect measure of elapsed time."],
      ["What happens in 2038?", "A signed 32-bit counter of seconds overflows on 19 January 2038, at 03:14:08 UTC, and wraps to a negative number. Systems that store time in 32 bits have to move to 64 before then; systems that already use 64-bit integers are unaffected for about 292 billion years."],
      ["Which zone is a Unix timestamp in?", "None. It is a count, not a clock reading, so the zone only matters when it is turned into a date. That is why the same value can be a different day in Seoul and in Los Angeles, and why a converter that shows both is more useful than one that shows only UTC."]
    ],
    sources: [
      ["unixtimestamp.com — the current epoch, GMT and your zone, the relative line, the 2038 explanation", "https://www.unixtimestamp.com/"],
      ["EpochConverter — four units to copy, ISO 8601 and RFC 3339 input, the 2038 page", "https://www.epochconverter.com/"],
      ["AutoCat — Timestamp Converter (the tool this page links)", "https://autocatsol.com/dev/timestamp-converter.html"]
    ],
    finePrint: "Both converter pages were read on 12 December 2026. Neither publishes a limit on the number of conversions, so no cap is claimed here; the units and input formats described are the ones each page lists. AutoCat's column describes the timestamp converter on this site, which is free, needs no account and stores nothing."
  }
];

module.exports = { ELEVENTH_B };
