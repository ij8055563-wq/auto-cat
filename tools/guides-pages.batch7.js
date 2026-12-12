/* =====================================================================
   Guide batch 7 — guides 28 to 32 of the /guides/ cluster.

     · 28  large JSON and CSV conversion that stays on your machine
     · 29  token account rent, and how to take it back
     · 30  a slot number, a block time and your own clock
     · 31  one UTM vocabulary for a launch
     · 32  the four checks on an airdrop list

   The second half of the developer shelf. Each page hands its job to a
   free /dev/ tool or a /scan/ read and then states what that tool
   cannot prove; the Solana pages keep the same rule the rest of the
   cluster has, that a check is a measurement and not a verdict.

   Dates are per page: written and checked on 12 December 2026.
   ===================================================================== */
"use strict";

const GUIDES7 = [
  /* ==================================================================
     28 · Large JSON and CSV, converted locally
     ================================================================== */
  {
    slug: "convert-large-json-csv-locally",
    key: "Local JSON and CSV",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Convert big JSON/CSV", "No upload, no lost digits"],
    title: "Converting Large JSON and CSV Files Locally: Limits and Order",
    desc: "Converting a big JSON or CSV file in the browser or a shell: where memory runs out, why 18-digit IDs change, how quoting and a BOM break a row, and how to verify the row count.",
    keywords: "convert large json to csv, csv to json no upload, big json file browser, 18 digit id json precision, csv quoting line breaks, utf-8 bom csv excel",
    eyebrow: "Guide 28 · Data files",
    h1: "Large JSON and CSV conversion that stays on your machine",
    lede: "A 40 MB export is small enough to convert in a tab and large enough to freeze one if it is parsed twice. The order of operations decides whether the file survives.",
    badges: ["No upload", "Row count check", "RFC 4180", "Free", "176 tools · $0"],
    quick: {
      head: "Read it once, convert it once, count the rows twice",
      lines: [
        "<b>Parse once.</b> A JSON document is one string and one object graph; a second parse doubles the memory and is where the tab freezes.",
        "<b>IDs longer than 15 digits do not survive JSON.parse.</b> <code>123456789012345678</code> comes back as <code>123456789012345680</code>.",
        "<b>CSV is not a comma split.</b> A quoted cell can hold a comma, a quote or a line break, and the file can be tab- or semicolon-separated.",
        "<b>Count the rows after the write.</b> A conversion that dropped the last record looks perfect until someone sums the column."
      ]
    },
    sections: [
      {
        h2: "Where the file actually goes",
        blocks: [
          { p: "Every conversion has to hold the data somewhere. An upload service holds it on a server, in a queue and often in a log; a shell holds it in memory or streams it; a browser tab holds it in memory and nothing else. For a customer export, a wallet list or a ledger, the copy that survives the job is the part worth thinking about." },
          { ul: [
            "<b>In the tab:</b> the file is read with the File API, decoded with <code>TextDecoder</code>, converted by a script and offered as a download. Nothing is sent, and the ceiling is the tab's memory.",
            "<b>In a shell:</b> a pipeline can stream record by record, so a file larger than memory still converts — if the format allows it.",
            "<b>On a server:</b> convenient and usually unnecessary for a one-off; the file leaves your machine and the retention policy is someone else's."
          ] },
          { note: "A tab is not a server but it is not a sealed box either: an extension with page access can read what the page holds, and a synced Downloads folder copies the result somewhere else. The upload is the copy you can remove; the rest is your device's business." }
        ]
      },
      {
        h2: "Parse once, stream when you can",
        blocks: [
          { p: "There are two shapes of work here. A JSON array of records can be streamed one record at a time if the tool reads it incrementally; a single JSON object has to be complete before <code>JSON.parse</code> will touch it. CSV is line-oriented in principle, but a quoted cell can contain newlines, so a reader must track quote state rather than split on <code>\\n</code>." },
          { p: "The memory cost of the simple path is roughly the text plus the parsed objects — often three to five times the file size in a browser. V8 caps a single string at about half a gigabyte of characters, so a document past that size cannot be parsed in one piece at all, whatever the machine has free." },
          { ul: [
            "<b>Split before you convert</b> if the file is too large: by line ranges for CSV, by record for newline-delimited JSON.",
            "<b>Avoid pretty-printing a big file twice.</b> Indenting multiplies the text size, and the formatted copy is another full string.",
            "<b>Close the other tabs.</b> A chat app and a video call are the memory the conversion wanted.",
            "<b>Write the result as bytes, not as a data URL</b>, when the tool offers both; a base64 copy doubles the size again."
          ] }
        ]
      },
      {
        h2: "Numbers that change when you parse them",
        blocks: [
          { p: "JavaScript numbers are doubles: they hold integers exactly up to 2<sup>53</sup>−1, which is 9,007,199,254,740,991. An 18-digit ID or a lamport balance above that is rounded on parse, silently. <code>123456789012345678</code> becomes <code>123456789012345680</code>, and the row still looks like a number." },
          { table: { head: ["Value in the file", "After JSON.parse", "Why"], rows: [
            ["<code>9007199254740991</code>", "9007199254740991", "the last exact integer"],
            ["<code>9007199254740993</code>", "9007199254740992", "the next integer already shares a double"],
            ["<code>123456789012345678</code>", "123456789012345680", "rounded to the nearest representable double"],
            ["<code>\"123456789012345678\"</code>", "kept exactly", "a string is not a number"]
          ] } },
          { p: "The fix is at the source: export IDs as strings, or convert with a tool that keeps big integers. Python's <code>json</code> module parses integers with arbitrary precision, and <code>BigInt</code> handles them in JavaScript — but only if the value arrives as a string, because the rounding happens in the parser before your code sees it." }
        ]
      },
      {
        h2: "CSV quoting, delimiters and line breaks",
        blocks: [
          { p: "RFC 4180 is short: fields are separated by commas, a field containing a comma, a quote or a line break is wrapped in double quotes, and a quote inside a quoted field is doubled. A converter that splits on commas is correct for the files people test with and wrong for the first real export." },
          { ul: [
            "<b>A comma inside a quoted cell</b> stays part of the value: <code>\"Seoul, KR\"</code>.",
            "<b>A doubled quote</b> is one literal quote: <code>\"He said \"\"no\"\"\"</code>.",
            "<b>A line break inside a quoted cell</b> is data, not a record boundary, so a row count by <code>\\n</code> is wrong.",
            "<b>Tab and semicolon files</b> are common from Excel in some locales; the delimiter has to be detected or set, not assumed.",
            "<b>CRLF versus LF</b> is invisible until a comparison of two files reports every line as changed."
          ] },
          { warn: "A file that opens beautifully in a spreadsheet can still be malformed. Excel is forgiving; a database loader is not, and the error it gives names a line number that may be the start of a quoted cell three lines earlier." }
        ]
      },
      {
        h2: "BOM, encoding and the reader",
        blocks: [
          { p: "A UTF-8 file may start with the three bytes <code>EF BB BF</code>, a byte-order mark left by an editor or a spreadsheet. Strict CSV parsers treat those bytes as part of the first header name, so the column \"name\" arrives as \"\\uFEFFname\" and a lookup by name fails." },
          { ul: [
            "<b>For a parser:</b> write UTF-8 without a BOM, or strip exactly one BOM at the very front when reading.",
            "<b>For Excel:</b> a BOM is what makes it read UTF-8 as UTF-8 instead of the system code page, which is why a Korean CSV without one shows mojibake.",
            "<b><code>TextDecoder</code> removes the BOM by default</b>; <code>ignoreBOM: true</code> keeps it, which is the option you want only when the BOM itself matters.",
            "<b>Python:</b> <code>encoding=\"utf-8-sig\"</code> writes the BOM and strips it on read."
          ] },
          { p: "The two audiences pull in opposite directions, and both are legitimate: a loader wants clean bytes, a person wants a file that opens. Save two copies if both need one, and name them so the difference is obvious." }
        ]
      },
      {
        h2: "Verifying the conversion",
        blocks: [
          { ol: [
            "Compare the record count with the source: rows in the CSV against array length in the JSON, not lines against records.",
            "Check the first and last record in full, because truncation at the end is the failure that a row count can miss when a trailing newline is written or dropped.",
            "Count the columns in every row; a row with one extra column is a quoting bug from three lines above.",
            "Spot-check a cell that contains a comma, a quote and a line break, if the source had one.",
            "Hash the output if it will be compared later, so \"same file\" is a value and not an impression."
          ] },
          { fine: "None of these checks needs the file to leave the machine. They need the row count, the ends and one awkward cell — which is also the fastest way to tell a real converter from a demo." }
        ]
      }
    ],
    howto: {
      name: "Convert a large JSON or CSV file locally in five steps",
      description: "One paste, one download, and a row count that proves nothing was dropped.",
      totalTime: "PT6M",
      steps: [
        { name: "Open the file where it can be read without a server", text: "Use a converter that runs in the tab, or a shell pipeline; either way the original never goes to a third party." },
        { name: "Check the encoding and the BOM", text: "Decode as UTF-8, note whether a BOM is present, and decide which copy the reader needs — clean for a loader, BOM for Excel." },
        { name: "Set the delimiter and confirm the quoting", text: "Comma, tab or semicolon, with quoted cells holding commas, quotes and line breaks; never split a record on a comma or a newline." },
        { name: "Watch the numbers that do not fit in a double", text: "Treat IDs and base units as strings, and compare a long value before and after the conversion to see whether it was rounded." },
        { name: "Count the records and check both ends", text: "Compare the output count with the source, open the first and last record, and count columns in every row." }
      ]
    },
    toolsHead: "Convert in the tab, verify by hand",
    toolsIntro: "The converter handles quoted commas, line breaks and three delimiters; the two answers explain the digits and the quoting that break a row.",
    tools: [
      ["CSV and JSON converter", "Two-way conversion with a table preview and a download, in the tab — quoted commas and line breaks included.", "/dev/csv-json-converter.html"],
      ["JSON formatter", "Format, minify, sort and validate, with a precise line and column for every error.", "/dev/json-formatter.html"],
      ["18-digit IDs and JSON.parse", "Why the last two digits change, and where in the parser it happens.", "/qa/why-json-parse-breaks-18-digit-ids.html"],
      ["CSV quoting", "The comma, the quote and the line break that a split cannot survive.", "/qa/csv-quoting-comma-quote-linebreak.html"]
    ],
    faq: [
      ["How large a file can a browser convert?", "It depends on memory, not on a fixed limit: the text plus the parsed structure, often three to five times the file size. V8 also caps a single string at roughly half a gigabyte of characters, so a JSON document above that cannot be parsed in one piece regardless of free memory. In practice a few tens of megabytes convert comfortably in a tab, a few hundred is risky, and anything larger is better split or streamed in a shell."],
      ["Why did my 18-digit IDs come back with zeros at the end?", "Because JavaScript numbers are doubles and hold integers exactly only up to 2^53−1, which is 9,007,199,254,740,991. An 18-digit value is rounded to the nearest representable double during parsing, before any of your code runs, so the change cannot be undone afterwards. Export IDs as strings, or convert with a tool that keeps big integers — but a value that was already parsed and rounded is gone."],
      ["Does JSON to CSV conversion lose types?", "CSV has no types: every cell is text, so a number becomes a string, a null becomes an empty cell if nothing marks it, and a nested object has nowhere to go except a JSON string in one cell. Going back the other way, a CSV column of digits becomes a number unless you tell the converter to keep it as text. Both directions are lossy in ways that matter for IDs, leading zeros and nulls, so compare a sample before the file reaches a loader."],
      ["Which encoding should a CSV be for Excel?", "UTF-8 with a BOM, <code>EF BB BF</code>, if a person will open it in Excel — without it, Korean and other non-ASCII text shows as mojibake on a system whose default code page is not UTF-8. For a database or a script, UTF-8 without a BOM is safer, because a strict parser reads the BOM as part of the first column name. Producing both copies, named for their reader, avoids choosing between the two."]
    ],
    seeAlso: ["airdrop-list-csv-checks-before-sending", "merge-and-split-pdf-without-uploading", "jwt-claims-and-expiry-verification-checklist"]
  },

  /* ==================================================================
     29 · Token account rent
     ================================================================== */
  {
    slug: "solana-token-account-rent-and-closing",
    key: "Token account rent",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Audit token account rent", "754,475 per account"],
    title: "Solana Token Account Rent: What Each Holds and How to Reclaim It",
    desc: "A token account holds 754,475 lamports at the current rate, and closing it returns every lamport. How to audit the accounts a wallet opened, close the empty ones and read the rate yourself.",
    keywords: "solana token account rent, close token account reclaim sol, rent exempt solana, withdraw excess lamports, token account 754475, solana rent 2575",
    eyebrow: "Guide 29 · Rent",
    h1: "Token account rent: what each account holds, and how to take it back",
    lede: "Every token account a wallet opens locks a deposit that is refundable and easy to forget. After the rate fell to 2,575 lamports per byte, an account opened last year holds almost three times what a new one needs.",
    badges: ["2,575 / byte", "Refundable", "No wallet", "Free", "176 tools · $0"],
    quick: {
      head: "The deposit is a multiplication, and the product comes back",
      lines: [
        "<b>A token account holds 754,475 lamports</b> at 2,575 lamports per byte: (128 + 165) × 2,575.",
        "<b>Closing the account returns all of it</b> — the deposit and anything above it — to a destination you name.",
        "<b>An account opened before the cut holds more</b>, and the excess is yours to withdraw without closing anything.",
        "<b>Hundreds of forgotten accounts add up:</b> a hundred new ones need about 0.075 SOL, and a hundred old ones locked about 0.204."
      ]
    },
    sections: [
      {
        h2: "The deposit is a multiplication",
        blocks: [
          { p: "Solana charges for the account data a program asks the cluster to keep. The amount is the account's data size plus a fixed 128 bytes of metadata, multiplied by a rate in lamports per byte. That balance has to be there when the account is created, and it is returned when the account is closed, which makes it a refundable storage deposit rather than a fee." },
          { table: { head: ["Account", "Data bytes charged", "Deposit at 2,575 / byte"], rows: [
            ["Wallet (system account)", "128 B", "329,600 lamports"],
            ["Mint", "210 B", "540,750 lamports"],
            ["Token account / ATA", "293 B", "754,475 lamports"],
            ["Token multisig", "483 B", "1,243,725 lamports"]
          ] } },
          { p: "A Token-2022 mint or account adds its extensions to the data size, so it pays for its own bytes: the rate is the same, the length is not. Read the extension list and the allocated space, not the program's name." },
          { note: "The rate is a parameter of the cluster, not a constant in your code. Asking the cluster is the only way to quote it: <code>getMinimumBalanceForRentExemption</code> with the size returns the deposit, and dividing by 128 + size recovers the rate in force." }
        ]
      },
      {
        h2: "Why your account holds more than 754,475",
        blocks: [
          { p: "The rate has been cut in steps: 6,960 lamports per byte until September 2026, then 6,333, 5,080, and 2,575 from the step that activated in December 2026. An account created under an earlier step holds the deposit that was correct on the day it was created, and nothing trims it when the rate falls." },
          { ul: [
            "<b>The excess is not a fee.</b> It sits in the account and belongs to the account's owner, which is you.",
            "<b>Anyone can add lamports</b> to any account, so a balance above the minimum is not always a deposit.",
            "<b>Closing returns the whole balance</b>, deposit and excess together, to the destination you name.",
            "<b>WithdrawExcessLamports</b> gives back only the part above the minimum, on a token account or a mint, without closing it."
          ] },
          { p: "So an account opened at 6,960 per byte is not over-funded by mistake; it was correct when it was made, and the rate moved underneath it." }
        ]
      },
      {
        h2: "Finding the accounts worth closing",
        blocks: [
          { p: "A wallet accumulates token accounts the way a browser accumulates tabs: one per token, opened by the first transfer in, often for a token that was sold the same day. Most of them hold a zero balance and can be closed, and the deposit comes back to the wallet." },
          { ol: [
            "List the token accounts the wallet owns, with their mint and balance.",
            "Mark the ones with a zero balance and no open position on the associated market.",
            "Leave the ones a bot or a strategy still trades — closing and re-opening costs a transaction and the deposit again.",
            "Close the rest, one transaction per account, and check the wallet balance after each batch."
          ] },
          { warn: "Closing a token account with a balance destroys the tokens. Check the balance in the same read you use to decide, not one you took an hour ago while the token was still being sold." }
        ]
      },
      {
        h2: "What closing returns, and what it costs",
        blocks: [
          { ul: [
            "<b>Returned:</b> the full balance — the deposit and any excess — to the destination you name.",
            "<b>Cost:</b> one signature's base fee, 5,000 lamports, plus whatever priority fee you set for it to land.",
            "<b>Not returned:</b> the base fee and the priority fee, which are spent; the deposit is not.",
            "<b>Afterwards:</b> the account is gone, its history stays readable on chain, and the next transfer of that token opens a new account at the current, lower rate."
          ] },
          { p: "A wallet that closes twenty empty accounts at 754,475 each recovers 15,089,500 lamports, about 0.0151 SOL, for twenty transactions' worth of fees. At the old rate the same twenty accounts held 0.0408 SOL, so the recovery is real but modest per account — the case for it is a hundred accounts, or one old account holding a large excess." }
        ]
      },
      {
        h2: "Pricing it for a hundred accounts",
        blocks: [
          { p: "The arithmetic is worth doing once, because it decides whether housekeeping is worth a Saturday. At 2,575 lamports per byte a hundred token accounts need 75,447,500 lamports — 0.0754475 SOL. At the old 6,960 rate the same hundred locked 203,928,000 lamports, 0.203928 SOL." },
          { table: { head: ["Accounts", "At 6,960 / byte", "At 2,575 / byte", "Reclaimed per hundred"], rows: [
            ["10", "0.0204 SOL", "0.0075 SOL", "—"],
            ["100", "0.2039 SOL", "0.0754 SOL", "0.1285 SOL"],
            ["1,000", "2.0393 SOL", "0.7545 SOL", "1.2848 SOL"]
          ] } },
          { note: "The rate can move again. The next steps, 1,322 and 696 lamports per byte, are not scheduled, so any projection past today is an assumption, not a plan." }
        ]
      },
      {
        h2: "Read the rate before you quote it",
        blocks: [
          { ol: [
            "Call <code>getMinimumBalanceForRentExemption</code> with the exact size you care about — 0, 82, 165, 200, 355, or whatever your program allocates.",
            "Divide by 128 + size to recover the rate, and match it against the step table to see which step the cluster is on.",
            "Never cache the answer across a release: a step can activate without any change on your side.",
            "In a program, size the account from the same call; a fixed lamport amount fails the moment the rate moves."
          ] },
          { fine: "What this cannot tell you is the value of the token the account holds, whether the project will survive, or whether closing an account breaks a claim — those are questions about the token, not about rent." }
        ]
      }
    ],
    howto: {
      name: "Audit and reclaim token account rent in five steps",
      description: "Free public reads and one wallet you already hold; no account, no sign-up.",
      totalTime: "PT10M",
      steps: [
        { name: "List the wallet's token accounts with their balances", text: "One read of the wallet's token accounts, with mint, balance and the account's own address, is the whole inventory." },
        { name: "Read today's deposit for a 165-byte account", text: "Ask the cluster with getMinimumBalanceForRentExemption for the size, or read the rate from a calculator that shows it, and divide to confirm the rate." },
        { name: "Mark the empty accounts you do not trade", text: "A zero balance and no open position is closeable; an account a bot still uses is not, because re-opening costs the deposit again." },
        { name: "Close them and confirm the return", text: "Close the empty accounts, one transaction each, and check the wallet's SOL balance against the deposit you expected back." },
        { name: "Withdraw the excess on the accounts you keep", text: "For a token account or a mint you keep open, WithdrawExcessLamports returns the part above the minimum without closing the account." }
      ]
    },
    toolsHead: "Price it and check it, free",
    toolsIntro: "The calculator does the multiplication at any size; the measurement page shows the rate steps and the call that proves them.",
    tools: [
      ["Lamports and rent calculator", "Lamports to SOL and back, then the deposit for any account size at the current rate and the five steps.", "/dev/lamports-rent.html"],
      ["The rate, measured", "754,475 for a 165-byte account, the five steps, and why older guides print other numbers.", "/qa/solana-rent-2575-lamports-simd-0437.html"],
      ["Token account rent, defined", "What the deposit is, why it comes back, and what it costs to open an account again.", "/glossary/token-account-rent.html"],
      ["Token scan", "The mint behind the account: authorities, pool and the free risk summary before you keep it open.", "/scan/"]
    ],
    faq: [
      ["Is rent charged every epoch now?", "No. Rent collection over time is disabled and the <code>rent_epoch</code> field that tracked it is deprecated. What the runtime and the RPC still call the rent-exempt minimum is a balance an account must hold to exist, and the whole of it comes back when the account is closed. An account either holds the minimum and is left alone, or cannot be created at all."],
      ["Can I close a token account that still holds tokens?", "The close instruction will destroy the balance, so the account must be empty first — sell, burn or transfer what it holds, then close it. This is why an account with a dust balance from an airdrop is not automatically free money: the deposit is recoverable, but the tokens go with it. Check the balance in the same read you decide on, because a bot may have moved something into it a minute ago."],
      ["Does closing a token account erase its history?", "No. Transactions that touched the account stay on chain and remain readable; what disappears is the account's current state. A later transfer of the same token opens a new account at the current rate, with a new address derived the same way, so the token's balance history is split across two accounts rather than lost."],
      ["Why 754,475 lamports now and not the 2,039,280 in older guides?", "Because the rate fell in steps: 6,960 lamports per byte until September 2026, then 6,333, 5,080, and 2,575 from the step that activated in December 2026. (128 + 165) × 6,960 is 2,039,280 and (128 + 165) × 2,575 is 754,475. Both were correct on their day, which is why the honest way to quote a deposit is to quote the call that produced it and the rate it implies."]
    ],
    seeAlso: ["how-to-revoke-solana-token-approvals", "solana-token-check-before-buying", "onchain-timestamps-to-local-time"]
  },

  /* ==================================================================
     30 · Slot, block time and the local clock
     ================================================================== */
  {
    slug: "onchain-timestamps-to-local-time",
    key: "On-chain time",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Slot time to your clock", "432,000 slots an epoch"],
    title: "From Solana Slot Numbers to Your Local Clock, Without Guessing",
    desc: "A slot is not a time. How blockTime, skipped slots and the 432,000-slot epoch fit together, and how to turn a trade's slot into KST with two calls instead of an estimate.",
    keywords: "solana slot to time, getblocktime skipped slot, solana block time kst, slots per epoch 432000, solana slot 400ms, convert blocktime to local time",
    eyebrow: "Guide 30 · On-chain time",
    h1: "Reading a Solana timestamp: slot, block time and your own clock",
    lede: "A slot is a count, not a clock. Scripts that multiply it by 400 ms drift by hours over a month, and a skipped slot has no time at all.",
    badges: ["432,000 slots", "2 calls", "No wallet", "Free", "176 tools · $0"],
    quick: {
      head: "Ask for the block time; do not multiply 400 ms",
      lines: [
        "<b>A slot is an index.</b> <code>getBlockTime</code> turns one into a Unix time in seconds; the 400 ms target is a target, not a conversion factor.",
        "<b>432,000 slots per epoch</b>, and the slot index inside the epoch is what tells you where you are.",
        "<b>A skipped slot has no block time.</b> <code>getBlockTime</code> answers <code>-32007</code> for a skipped slot and <code>null</code> for a slot too old to keep.",
        "<b>KST is a fixed +09:00.</b> A block time is UTC seconds; the 9-hour gap is the conversion, not a rounding."
      ]
    },
    sections: [
      {
        h2: "Three numbers people call \"the time\"",
        blocks: [
          { table: { head: ["Number", "What it is", "What it is not"], rows: [
            ["slot", "a position in the ledger's sequence", "a time, or a fixed multiple of 400 ms"],
            ["blockTime", "the Unix time in seconds a leader reported for that slot", "a wall-clock guarantee, or present for every slot"],
            ["local time", "the reader's clock", "the chain's clock, though both are UTC-based"]
          ] } },
          { p: "A transaction's signature gives you a slot. A token page gives you a price and no time at all. A chart's candle gives you a timestamp from the indexer, which may be the block time or the time the indexer first saw the trade, and those two can differ by seconds." }
        ]
      },
      {
        h2: "The 400 ms target is a target",
        blocks: [
          { p: "Solana aims for one slot every 400 ms, which is 2.5 slots a second and 432,000 slots in an epoch. The target is a design goal; the actual interval varies with load, leader performance and skipped slots, so multiplying a slot difference by 400 ms is an estimate that drifts." },
          { p: "A measured run of consecutive slots shows the shape: seconds reported as 1796884371, 1796884371, 1796884371, 1796884372, 1796884372, 1796884372, 1796884372, 1796884372, 1796884373 and so on, with deltas of 0 and 1 second between neighbours. In that run four or five consecutive slots shared one second before the reported time moved on, which is why a slot is not a fixed 400 ms slice in the data you read." },
          { ul: [
            "<b>Use an estimate only for a range</b> — \"about eleven days of slots\" — never for a deadline or an expiry.",
            "<b>Convert a specific slot with <code>getBlockTime</code></b> when the answer has to be a time.",
            "<b>Epoch arithmetic is exact even when time is not:</b> <code>epoch × 432,000 + slotIndex</code> gives the absolute slot."
          ] }
        ]
      },
      {
        h2: "getBlockTime: null and -32007",
        blocks: [
          { p: "Two absences look alike in a log and mean different things. A slot that was skipped has no block, so <code>getBlockTime</code> returns an error with code <code>-32007</code>. A slot older than the node's retained history returns <code>null</code> in the result, with no error at all." },
          { ul: [
            "<b>Code -32007</b> — the slot was skipped; the chain has nothing to time.",
            "<b>Result null</b> — the node does not keep that slot's time any more.",
            "<b>A collapsed null</b> — code that catches both and returns <code>null</code> loses the difference, and a skipped slot then looks like a pruned one."
          ] },
          { p: "If the timestamp matters for a report, keep the error code and the message in the row, not just a missing value. A table of nulls cannot tell a reader whether the chain skipped the slot or the node forgot it." }
        ]
      },
      {
        h2: "From a trade to KST in two calls",
        blocks: [
          { ol: [
            "Take the signature of the transaction and read its slot, or read the slot from the token page's trade row.",
            "Call <code>getBlockTime</code> with that slot and keep the result, or the error code if there is one.",
            "Convert the seconds to a date: seconds × 1,000 for JavaScript's <code>Date</code>, or paste the value into a converter that takes seconds and prints KST.",
            "Write the time with its zone — <code>2026-12-10T03:00:00Z</code> and <code>2026-12-10 12:00 KST</code> are one instant, and a reader in another zone needs to know which one you meant."
          ] },
          { p: "The example that catches people: a block time of <code>1796884371</code> is 06:32:51 UTC, which is 15:32:51 KST — nine hours later, on the same date. Reading the UTC hour as KST moves the trade nine hours earlier than it happened." }
        ]
      },
      {
        h2: "Time zones, and the nine-hour gap",
        blocks: [
          { p: "Korea Standard Time is UTC+09:00 with no daylight saving, so a conversion to KST is a constant offset. That makes it tempting to add nine hours to a local hour and be done — until the hour is near midnight, when the date changes too." },
          { p: "A date-only string is the other trap: <code>new Date('2026-12-10')</code> is midnight UTC, not midnight KST, so it lands at 09:00 on the local clock. A day boundary computed in UTC and a day boundary computed in Seoul differ by nine hours, which is enough to move a trade into the previous day's report." },
          { ul: [
            "<b>Store and compare in UTC seconds.</b> Convert only for display.",
            "<b>Write the offset in the string</b> when a human reads it.",
            "<b>Do not add 9 hours by hand</b> when a converter can read the zone from the value.",
            "<b>Check the date, not only the hour</b>, on anything within nine hours of midnight."
          ] }
        ]
      },
      {
        h2: "What on-chain time cannot tell you",
        blocks: [
          { ul: [
            "<b>Whether the time is exact.</b> <code>blockTime</code> is reported by the validator that produced the block, and it is not an attestation.",
            "<b>An order across forks.</b> Sorting by slot is not the same as sorting by wall clock when the chain reorganises.",
            "<b>The time a price was \"real\".</b> A chart's timestamp belongs to the indexer, not to the chain.",
            "<b>A legal timestamp.</b> A transaction's block time is evidence of a ledger position, not of a signing date for a contract."
          ] },
          { fine: "For anything that needs a defensible time, record the slot, the block time, the signature and the converter you used. Those four are checkable later; a hand-rounded local time is not." }
        ]
      }
    ],
    howto: {
      name: "Turn a Solana slot into local time in four steps",
      description: "Two public reads and one conversion, with no wallet and no account.",
      totalTime: "PT4M",
      steps: [
        { name: "Read the successive slot of the transaction", text: "The transaction's signature carries the slot, and the token page's trade row shows it beside the amount." },
        { name: "Ask the cluster for that slot's block time", text: "Call getBlockTime with the slot and keep the result or the -32007 code, so a skipped slot is not recorded as a missing one." },
        { name: "Convert seconds to a date and a zone", text: "Seconds × 1,000 for a JavaScript Date, or paste the seconds into a converter that prints UTC and KST side by side." },
        { name: "Write the value with its zone and the slot", text: "Record the ISO time with its offset and the slot beside it, so the conversion can be re-checked without trusting the note." }
      ]
    },
    toolsHead: "Convert it, free",
    toolsIntro: "The converter reads seconds, milliseconds and nanoseconds and prints the zones; the two answers cover the skipped slot and the epoch arithmetic.",
    tools: [
      ["Timestamp converter", "Epoch to date and back, in seconds, milliseconds, microseconds or nanoseconds, across UTC, KST and your own zone.", "/dev/timestamp-converter.html"],
      ["getBlockTime, empty answers", "Why a skipped slot returns -32007 and an old slot returns null, and the code that keeps the difference.", "/qa/solana-getblocktime-null-vs-skipped-slot.html"],
      ["Epoch and slotIndex", "432,000 slots in an epoch, with the absolute-slot arithmetic worked out.", "/qa/solana-epochinfo-slotindex-432000.html"],
      ["Token scan", "A live read of the token whose trade you are dating, with pool, price and risk in one screen.", "/scan/"]
    ],
    faq: [
      ["How long is a Solana slot?", "The target is 400 milliseconds, and 432,000 slots make an epoch, which is about two days at the target. The real interval varies: consecutive slots can share one second or spread across four, and skipped slots leave gaps with no block at all. So 400 ms is a design goal for ranges, not a conversion factor for a specific slot; ask getBlockTime when the answer has to be a time."],
      ["Why does getBlockTime return null for a slot I can see in an explorer?", "Because the node you asked no longer keeps that block's time, or because the slot was skipped. A skipped slot answers with the RPC error code -32007 and no result; a slot outside the node's retained history answers null. An explorer may hold its own archive, so the block is visible there while your node has forgotten it. Keep the error code when you record the result, or the two cases collapse into one blank."],
      ["Can I estimate the time of a future slot?", "Only as a range. Multiply the slot difference by 400 ms and add the drift you have seen, then say it is an estimate — a deadline set from that number can be hours early after a busy week. If a future time matters, schedule against a clock (cron, a timer) rather than a slot, and use the slot only to date what has already happened."],
      ["Is blockTime in UTC?", "Yes: it is a Unix timestamp in seconds, which is UTC by definition. KST is that value plus nine hours, with no daylight saving, so a conversion is exact as long as the date rolls over correctly near midnight. The value is reported by the validator that produced the block, so it is a timestamp from the chain rather than an outside attestation of the wall clock."]
    ],
    seeAlso: ["cron-timezone-and-dst-next-run-audit", "solana-token-account-rent-and-closing", "read-pumpfun-bonding-curve-timing"]
  },

  /* ==================================================================
     31 · One UTM vocabulary for a launch
     ================================================================== */
  {
    slug: "utm-links-for-a-token-launch",
    key: "Campaign links",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Tag every campaign link", "One launch, one vocabulary"],
    title: "Tagging Campaign Links for a Token Launch: One UTM Vocabulary",
    desc: "A launch sends traffic from X, Telegram, Discord, directories and ads. How to set the five UTM fields once, keep the spelling stable, and read which channel actually arrived.",
    keywords: "utm links token launch, utm builder free, campaign tagging checklist, utm source medium naming, telegram utm, discord utm, launch traffic attribution",
    eyebrow: "Guide 31 · Campaign links",
    h1: "One UTM vocabulary for a launch, written before the first post",
    lede: "The difference between <code>X</code> and <code>x</code> in utm_source is the difference between one channel and two. A launch that tags from memory ends with forty sources and no answer.",
    badges: ["5 fields", "One vocabulary", "Runs in the tab", "Free", "176 tools · $0"],
    quick: {
      head: "Write the vocabulary once, then never improvise it",
      lines: [
        "<b>Five fields, one meaning each:</b> <code>utm_source</code> is where, <code>utm_medium</code> is how, <code>utm_campaign</code> is which push, <code>utm_content</code> is which creative, <code>utm_term</code> is which keyword.",
        "<b>Lowercase, hyphenated, stable.</b> <code>x</code>, not <code>X</code> or <code>twitter</code>; <code>launch-week1</code>, not <code>Launch Week 1</code>.",
        "<b>A tag is a label, not a cookie.</b> It survives in the URL and dies on a redirect that drops the query string.",
        "<b>Test the link before you post it.</b> Open it once, read the parameters back, then paste it into the post."
      ]
    },
    sections: [
      {
        h2: "What a UTM tag does, and does not do",
        blocks: [
          { p: "UTM parameters are five query-string keys that an analytics tool reads when a page loads. They tell the tool which channel, campaign and creative produced the visit, so a week of posting can be compared without guessing. They do not identify a person, they do not follow anyone to another site, and they do not work if the link is stripped before it reaches the page." },
          { ul: [
            "<b>In the URL:</b> the tag travels with the link, so it works from a chat, a QR code or a post where no referrer is sent.",
            "<b>Not identity:</b> two people arriving from the same link are the same row in the report.",
            "<b>Not permanent:</b> a redirect, a link shortener that rewrites the destination or a platform that proxies the URL can drop the tag.",
            "<b>Not internal:</b> a UTM link from your own home page to your own tools overwrites the session's attribution with itself."
          ] }
        ]
      },
      {
        h2: "Write the vocabulary before the launch",
        blocks: [
          { p: "The vocabulary is a table you agree on once, then copy. Its value is that it never varies: a report groups by exact string, so <code>X</code>, <code>x</code> and <code>twitter</code> are three sources and none of them is the whole channel." },
          { table: { head: ["Field", "Choose from", "Rule"], rows: [
            ["<code>utm_source</code>", "x · telegram · discord · dexscreener · google · newsletter", "the platform, lowercase, one spelling"],
            ["<code>utm_medium</code>", "social · community · cpc · email · referral", "the kind of traffic, not the platform again"],
            ["<code>utm_campaign</code>", "launch-week1 · boost-1212 · ama-jan", "the push, with a date or a week number"],
            ["<code>utm_content</code>", "thread1 · banner-a · qr-card", "the creative, when two posts share a campaign"],
            ["<code>utm_term</code>", "paid keyword", "paid search only; leave it off everything else"]
          ] } },
          { p: "Two habits keep the table honest: the campaign name carries the date, so last month's push does not merge with this month's, and the content field is used only when two creatives share a campaign — a field filled for everything stops telling anything apart." }
        ]
      },
      {
        h2: "The traps that eat a week of data",
        blocks: [
          { ul: [
            "<b>Case and spaces.</b> A space in <code>utm_campaign</code> becomes <code>%20</code>, and a capital letter creates a second row; both are legal and both split the report.",
            "<b>Duplicate keys.</b> Two <code>utm_source</code> values in one URL: the first is often used and the second silently ignored, so the report attributes the click to a value you cannot find in the post.",
            "<b>Shorteners.</b> A short link can rewrite the destination; check what the redirect lands on, with the query string intact.",
            "<b>Redirects that drop the query.</b> A landing page that redirects to a canonical URL without forwarding the parameters loses the tag at the first hop.",
            "<b>Tags on internal links.</b> A tagged link inside the site starts a new session and reassigns the visit to itself."
          ] },
          { warn: "A launch's most valuable link is often the one in a pinned post that stays up for weeks. If its campaign name carries the launch week, every click from it is dated to that week, including the ones that arrive in January." }
        ]
      },
      {
        h2: "Read what actually arrived",
        blocks: [
          { p: "A tag is only useful if someone reads the report, and the report is only useful if the numbers are compared against something that is not traffic — wallet connects, tool runs, a Telegram join. Clicks measure a headline; the conversion measures the launch." },
          { ol: [
            "Open the tagged link once yourself and read the parameters back from the address bar.",
            "After the first day, group by source and medium and check that each row is one spelling you recognise.",
            "Compare clicks with the action you care about: a source with many clicks and no connects is a title problem, not a channel problem.",
            "Keep the vocabulary in a file, not in memory, so the next launch starts from the same table."
          ] }
        ]
      },
      {
        h2: "Paid ads and the platform's own tags",
        blocks: [
          { p: "Ad platforms append their own click identifiers — <code>fbclid</code> for Meta, <code>gclid</code> for Google — and they arrive beside your UTMs, not instead of them. The platform reports the click, the analytics tool reports the visit, and the two rarely agree exactly; a difference is normal and does not mean the tag failed." },
          { ul: [
            "<b>Keep the platform's parameters.</b> Removing them breaks the ad platform's own attribution, which is the one it bills from.",
            "<b>Use utm_content for creatives.</b> It is the only field that tells two ads in one campaign apart in a plain analytics report.",
            "<b>One destination per campaign.</b> Splitting a campaign across two URLs splits the data across two rows.",
            "<b>Check the final URL the ad actually opens</b>, not the one in the editor, because a platform can add, encode or drop a parameter."
          ] },
          { note: "A campaign URL is pasted into ads, emails and posts, so it should carry nothing private: no sign-in credentials, no personal identifiers, no tracking value that identifies a person." }
        ]
      },
      {
        h2: "A launch-week checklist",
        blocks: [
          { ol: [
            "Write the five-field vocabulary for this launch and share it with everyone who will post.",
            "Build each link from the destination plus the table, and save them in one place with the channel beside each.",
            "Test three of them — one per channel — by opening the link and reading the parameters.",
            "Put the same URL behind any QR card, so the offline click is counted in the same campaign.",
            "Review after 48 hours by source and medium, and again at the end of the week with the action that matters next to the clicks."
          ] },
          { fine: "None of this needs an account: a builder writes the URL, a parser reads one back, and a QR code turns the same tagged link into something printable. What a tag cannot do is prove a wallet belongs to the person who clicked." }
        ]
      }
    ],
    howto: {
      name: "Tag a launch in five steps",
      description: "A builder, a test open and a parser; nothing is uploaded and no account is needed.",
      totalTime: "PT8M",
      steps: [
        { name: "Write the vocabulary with the date in the campaign name", text: "Choose the source, medium, campaign and content values before the first post, in lowercase and hyphenated, and keep them in a file." },
        { name: "Build each link from the destination", text: "Start with the page the click should land on, add the five fields, and never hand-append a parameter to a URL that already has one without checking the query string." },
        { name: "Open every link once and read it back", text: "A quick open shows the parameters in the address bar; a parser shows them as a table, which is where a duplicate key or a capital letter becomes visible." },
        { name: "Keep the platform's own parameters", text: "Leave fbclid, gclid and their relatives alone, and add the UTM fields beside them rather than replacing them." },
        { name: "Review by source and medium against an action", text: "After 48 hours, compare each row with connects, tool runs or joins, and retire the channels that produce clicks without an action." }
      ]
    },
    toolsHead: "Build, read and print a tagged link",
    toolsIntro: "One builder writes the URL, one parser reads a link you receive, and a QR code carries the same tag to print.",
    tools: [
      ["UTM builder", "Five fields, presets for the platforms, a copy button and a QR code — in the tab.", "/dev/utm-builder.html"],
      ["UTM link decoder", "Paste a link someone sent you and read its parameters as a table, including the ones that repeat.", "/alternatives/utm-link-decoder.html"],
      ["UTM parameter list", "What each of the five fields is for, with the conventions analytics tools expect.", "/alternatives/utm-parameters-list.html"],
      ["UTM in a QR code", "The same tagged link as a printable code, for a card or a screen.", "/alternatives/utm-qr-code-generator.html"]
    ],
    faq: [
      ["Do UTM links work on X and Telegram?", "They work wherever the full URL reaches the page. X posts, Telegram messages and Discord embeds keep the query string, so the tag arrives; a platform that shows a preview card still sends the URL underneath. The failures come from somewhere else: a shortener that rewrites the destination, a redirect that drops the query, or a link opened inside an in-app browser that strips parameters before loading."],
      ["Should I tag every link or only campaigns?", "Tag links you send to other places, and leave internal links alone. A tagged link from your own home page to your own tools starts a new session and credits the visit to the tag, which quietly overwrites the channel that brought the person in. The rule of thumb: if the link leaves your site, tag it; if it stays inside, do not."],
      ["Does a UTM parameter hurt SEO?", "Not directly. Search engines treat the parameterised URL as the same page, and a canonical tag keeps the untagged URL as the indexed one. What hurts is a tagged URL being linked as if it were distinct content, or a redirect that lands on a parameterised copy; keep the canonical on the clean URL and the tag stays a measurement."],
      ["What if a platform strips the query string?", "Then the tag is gone and the visit falls back to a referrer or to direct. Test the exact link in the exact place before the launch: some apps open links in a browser view that drops parameters, some shorteners rewrite, and some landing pages redirect without forwarding. When a channel cannot carry a tag, use a separate path or subdomain per channel instead of a parameter."]
    ],
    seeAlso: ["cron-timezone-and-dst-next-run-audit", "airdrop-list-csv-checks-before-sending", "dexscreener-filters-for-solana"]
  },

  /* ==================================================================
     32 · The four checks on an airdrop list
     ================================================================== */
  {
    slug: "airdrop-list-csv-checks-before-sending",
    key: "Airdrop lists",
    date: "2026-12-12",
    published: "12 December 2026",
    checked: "12 December 2026",
    modified: "2026-12-12",
    short: ["Checks before an airdrop", "Dedupe, sum, decode"],
    title: "Airdrop List Checks Before You Send: Dedupe, Sum and Decode",
    desc: "A distribution list fails in four places: duplicates, text that a spreadsheet turned into a number, a sum that does not match the supply, and addresses nobody decoded. A check for each.",
    keywords: "airdrop list checks, airdrop csv dedupe, solana address list excel, token distribution csv, airdrop decimals supply, base58 list validation",
    eyebrow: "Guide 32 · Airdrop lists",
    h1: "Before the airdrop: four checks on the list, not on the tool",
    lede: "A token distribution is one transaction per recipient and one chance per address. The mistakes that cost tokens are in the spreadsheet, not in the signing.",
    badges: ["4 checks", "Base58", "CSV", "Free", "176 tools · $0"],
    quick: {
      head: "One address per row, as text, decoded, summed",
      lines: [
        "<b>A wallet address is text, not a number.</b> A spreadsheet that stores it as a number loses characters that no formula brings back.",
        "<b>Duplicates cost twice.</b> A wallet listed on two rows receives two transfers, and an exact-match dedupe is one script, not a review.",
        "<b>Decode every address to 32 bytes.</b> It catches the typo, the truncation and the pasted zero in one pass.",
        "<b>Compare the sum with the supply.</b> Base units and decimals decide whether the total is one token or a millionth of one."
      ]
    },
    sections: [
      {
        h2: "One address per row, stored as text",
        blocks: [
          { p: "A spreadsheet decides what a cell is from its contents. Paste a base58 address and most will keep it as text because it contains letters; paste an all-digit identifier or paste addresses into a column already formatted as a number and the value is converted, rounded and displayed in scientific notation. The original string is still in the cell's text only until it is saved." },
          { ul: [
            "<b>Format the column as text before pasting.</b> A column formatted after a value was rounded cannot restore it.",
            "<b>Watch for scientific notation:</b> <code>1.23457E+17</code> is a number that no longer holds the digits.",
            "<b>Watch for a leading zero or a leading apostrophe</b> in exported data; one is dropped and the other is a marker, not a character.",
            "<b>Paste as plain text, then check the first three rows by eye</b> before filling the column."
          ] },
          { p: "The same problem appears with long IDs in a JSON export: a numeric field is rounded on parse, which is why an address list should be text end to end — in the export, in the sheet and in the script that reads it." }
        ]
      },
      {
        h2: "Duplicates, exact and near",
        blocks: [
          { p: "Base58 is case-sensitive, so two strings that differ only in case are two different addresses, not a duplicate. That is also why a case-insensitive dedupe is dangerous: it merges two real wallets and leaves one of them unpaid." },
          { ol: [
            "Sort the column and compare neighbours for an exact match.",
            "Count rows against distinct values, and investigate every difference.",
            "Trim whitespace and count again, because a trailing space is invisible and makes a duplicate look distinct.",
            "Never lowercase before comparing, and never fuzzy-match an address.",
            "Decide once what to do with a duplicate — merge, keep the first, or drop both — and apply it in the script, not by hand."
          ] },
          { note: "A duplicate in a list of a thousand is usually a person who entered twice, and a duplicate in a list of ten thousand is usually a join that ran twice. Both cost the same at signing time." }
        ]
      },
      {
        h2: "Decode every address to 32 bytes",
        blocks: [
          { p: "A decode catches what the eye cannot: a character that is not in the base58 alphabet, a string that is one character short, and a value pasted with a zero from a screenshot. The check is mechanical and complete, which is what a list of thousands needs." },
          { ul: [
            "<b>32 bytes exactly.</b> A decoded length of 31 or 33 stops the row.",
            "<b>No <code>0</code>, <code>O</code>, <code>I</code> or <code>l</code></b> anywhere in a base58 address; a click-to-copy from a wallet never produces one.",
            "<b>43 or 44 characters</b> is the usual length, and a shorter string can still be valid if it decodes to 32 bytes.",
            "<b>Compare against a known-good list</b> when one exists, by bytes rather than by display."
          ] },
          { p: "A conversion of the CSV to JSON and a loop over the rows is the practical way to do this at scale; a page that decodes one address at a time is for checking the ones the loop flags." }
        ]
      },
      {
        h2: "The sum, the decimals and the supply",
        blocks: [
          { p: "Token amounts are integers in the token's smallest unit. A token with six decimals sends one whole token as 1,000,000 units, and one with nine sends 1,000,000,000. A list that says 1.5 and a program that reads 1.5 as 1.5 units distributes a millionth of the intent." },
          { table: { head: ["Decimals", "1 token in base units", "1,000 recipients at 1.5 tokens"], rows: [
            ["6", "1,000,000", "1,500,000,000 units"],
            ["9", "1,000,000,000", "1,500,000,000,000 units"],
            ["0", "1", "1,500 units"]
          ] } },
          { ol: [
            "Read the mint's decimals from the mint account, not from a chart.",
            "Multiply every amount by 10^decimals in the same place, once, and store integers.",
            "Sum the result and compare it with the supply the distributing wallet holds.",
            "Keep the remainder, and decide where rounding leaves a fraction of a unit.",
            "Check the total again after the file is written, because a conversion can round."
          ] },
          { warn: "A total that exceeds the supply does not fail politely at signing time — it fails partway through the batch, after some recipients have been paid and the rest have not." }
        ]
      },
      {
        h2: "Encoding and the file a person receives",
        blocks: [
          { p: "The list usually travels twice: into a script and into a person's spreadsheet. Those two readers want different bytes. A script wants UTF-8 without a BOM and quoted fields; a Korean Excel wants a BOM so it reads UTF-8 instead of the system code page." },
          { ul: [
            "<b>Quote any field with a comma, a quote or a line break</b>, and do not put a line break in an address cell.",
            "<b>Save two copies</b> if both readers exist — <code>list.csv</code> for the script, <code>list-excel.csv</code> with a BOM for the person.",
            "<b>Check the header names</b> against what the script expects, with no invisible BOM in the first one.",
            "<b>Keep the source list</b> as it was received; every correction belongs in a new file with a date in the name."
          ] }
        ]
      },
      {
        h2: "What the list cannot tell you",
        blocks: [
          { ul: [
            "<b>Whether an address is a person.</b> A valid address can be an exchange deposit address, a contract, a bot or a wallet nobody holds the key to.",
            "<b>Whether a centralised exchange will credit it.</b> A deposit address for a token the exchange does not list may swallow the transfer.",
            "<b>Whether the holder still controls the wallet.</b> An address that once held a token may be abandoned.",
            "<b>Whether the distribution is fair.</b> The list is arithmetic; the allocation behind it is a decision, and the chain will show it."
          ] },
          { fine: "Four checks, no upload: count, decode, sum, encode. The signing tool can only be as careful as the file it was given." }
        ]
      }
    ],
    howto: {
      name: "Check an airdrop list in five steps",
      description: "A converter, a decoder and a spreadsheet; all of it local and free.",
      totalTime: "PT15M",
      steps: [
        { name: "Store every address as text", text: "Format the column as text before pasting, reject scientific notation, and check the first rows against the source by eye." },
        { name: "Dedupe on the exact string", text: "Sort, compare neighbours, trim whitespace, and never lowercase or fuzzy-match an address; count rows against distinct values." },
        { name: "Decode every address to 32 bytes", text: "Convert the list to JSON and loop, flagging anything whose decoded length is not 32 or whose characters are outside the base58 alphabet." },
        { name: "Multiply by 10^decimals and sum", text: "Read the mint's decimals, convert every amount to base units once, sum the integers and compare the total with the supply the wallet holds." },
        { name: "Save the copy each reader needs", text: "Write UTF-8 without a BOM for the script and a BOM copy for Excel, keep the original, and check the header names before the batch runs." }
      ]
    },
    toolsHead: "Check the list, free",
    toolsIntro: "The converter turns the CSV into rows a script can check, the decoder proves the bytes, and the two answers cover the spreadsheet and the encoding.",
    tools: [
      ["CSV and JSON converter", "CSV to JSON and back with quoted cells, three delimiters and a table preview — in the tab.", "/dev/csv-json-converter.html"],
      ["Base58 to bytes", "One address to hex and [u8; 32], with the bad character named where it is.", "/dev/base58.html"],
      ["Excel, UTF-8 and the BOM", "Why a Korean CSV opens as mojibake, and the three bytes that fix it.", "/qa/utf8-bom-excel-garbled-korean-csv.html"],
      ["Spot a fake address", "The lookalike and substitution patterns that a list of addresses invites.", "/guides/how-to-spot-fake-solana-contract-address.html"]
    ],
    faq: [
      ["Does Excel break wallet addresses?", "It can. A cell that looks like a number is converted to one, rounded to fifteen significant digits and displayed in scientific notation, and saving the file keeps the damaged value. A base58 address that contains letters is usually safe, but an all-digit identifier or an address pasted into a column already formatted as a number is not. Format the column as text before pasting, and compare a few rows with the source."],
      ["Should I dedupe by wallet or by person?", "By wallet, because the chain pays addresses and one person can legitimately hold several. Deduping by person requires identifying people, which a list of addresses cannot do. If a single person should not receive twice, that rule has to come from the allocation rules — one address per verified account — rather than from a guess about who owns which wallet."],
      ["Why does my airdrop total look a million times too big?", "Because the amount was multiplied by 10^decimals and then multiplied or displayed again, or because a list in whole tokens was compared with a supply in base units. A six-decimal token sends 1.5 tokens as 1,500,000 units; a total of 1,500,000 tokens against a supply of 1,000,000,000 units is the same number written twice. Convert every amount once, keep integers, and compare like with like."],
      ["Can a wrong airdrop be undone?", "Not by the chain. A confirmed transfer is final, so a mistaken recipient keeps what it received unless they choose to send it back. What can be limited is the size of the mistake: send a small test batch first, verify the amounts arrived as intended, then run the rest from the same checked file. A list is cheaper to check than a distribution is to reverse."]
    ],
    seeAlso: ["convert-large-json-csv-locally", "base58-address-typo-and-checksum-limits", "solana-scam-patterns-address-poisoning-airdrops"]
  }
];

module.exports = { GUIDES7 };
