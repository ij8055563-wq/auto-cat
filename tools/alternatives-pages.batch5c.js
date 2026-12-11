/* =====================================================================
   /alternatives/ batch five, part three — the developer and Solana pages.
   These are the jobs where the free option is an API key with a monthly
   credit ceiling, and the page's argument is arithmetic you can do in the
   tab: dilution, byte order, and the fee that a transaction pays before
   it is signed. Numbers read on LAST_CHECKED from the vendors' own pricing
   and API pages; where a figure is a protocol constant it is labelled as
   one rather than dressed as a vendor claim.
   ===================================================================== */
"use strict";

const FIFTH_C = [
  /* ------------------------------------------------------------------ */
  {
    slug: "fdv-calculator-crypto",
    key: "Token Terminal & DexScreener",
    title: "FDV Calculator — Dilution, Unlocks and the Price They Imply",
    desc: "Put price and both supplies in and read the market cap, the FDV, the dilution multiple and the price full dilution implies — the arithmetic every token page leaves out.",
    keywords: "fdv calculator, fully diluted valuation, market cap vs fdv, token dilution calculator, unlock schedule calculator, circ supply vs total supply, token terminal alternative, dexscreener fdv",
    eyebrow: "Alternatives · Token valuation",
    h1: "Market cap prices what exists. FDV prices what is coming",
    lede: "A pair page shows two numbers side by side and rarely explains the gap: DexScreener's public API returns both <em>marketCap</em> and <em>fdv</em> for the same pair, and on a real token they differ by however much of the supply is still locked. Token Terminal indexes the same metrics and sells the dashboards. AutoCat's calculator is the step between them: price, circulating supply and total supply in, then the dilution multiple, the price that full dilution implies at the same market cap, and what an unlock row does to a position you already hold.",
    badges: ["Both numbers", "Unlock rows", "No account"],
    verdictHead: "A pair page tells you the gap. The calculator tells you what closing it costs.",
    verdict: [
      "<b>DexScreener</b> is where most people meet the pair: price, liquidity, volume and — in the API — <em>marketCap</em> and <em>fdv</em> for the same token, free, with no key. It is a market view, not a valuation tool: it will not take a supply schedule and tell you what the price does when a cliff unlocks.",
      "<b>Token Terminal</b> is the other end: full historical data and a free tier with three custom dashboards, Pro at $350 a month for unlimited dashboards and CSV exports, and a custom-priced API. That is a professional seat for comparing protocols, not a one-off calculation.",
      "<b>AutoCat</b> does the one-off: three fields in, and out come the market cap, the FDV, the multiple between them, the price at full dilution for the same market cap, and the effect of unlock rows you add — on the token and on a position size you type."
    ],
    cols: ["DexScreener (free)", "Token Terminal (free → Pro)", "AutoCat FDV calculator"],
    rows: [
      ["Market cap and FDV for a token", "Yes — marketCap and fdv in the public API, no key", "—", "Yes, computed from price and the 2 supplies you type"],
      ["Dilution multiple", "—", "—", "Yes — FDV ÷ market cap, printed"],
      ["Price at full dilution", "—", "—", "Yes, at the same market cap"],
      ["Unlock rows against a position", "—", "—", "Yes — what a $1,000 holding is worth after an unlock"],
      ["Historical data and dashboards", "—", "Yes — full history and 3 custom dashboards on the free tier", "—"],
      ["CSV export", "—", "On Pro, $350 a month", "—"],
      ["API access", "A free public endpoint, no key", "Custom pricing, 250,000 requests a day", "—"],
      ["Account", "No", "Yes — a free account", "Never asked"],
      ["Where the supplies come from", "Its own pair index", "Its own protocol index", "You type them, or paste from the pair page"],
      ["Works offline after the page loads", "—", "—", "Yes"]
    ],
    strengthHead: "Where DexScreener and Token Terminal are still the better tool",
    strength: [
      "DexScreener is the live market: liquidity, volume, buys and sells, and the pair's own FDV refreshed continuously. Nothing in a calculator replaces that, because the calculator only knows the numbers you typed — the moment the price moves, so does the true FDV.",
      "Token Terminal indexes what a one-off calculator cannot: revenue, fees, active users and the valuation multiples built on them, comparably across protocols, with exports. If the question is <em>is this protocol cheap against its peers</em>, that is a dataset question and a $350 seat is a fair price for it."
    ],
    limitsHead: "What the dilution number actually decides",
    limits: [
      "FDV is not a forecast. A token with a $1.6 billion FDV and 12% circulating is priced as if all of it were sellable at today's price, and the market knows it is not. The useful reading is the multiple, not the headline: if FDV is 8× market cap, every dollar of new demand has eight times as much supply to absorb once the cliffs open.",
      "\"Total supply\" is a moving target. Burned tokens, a mint authority that still exists, a treasury that will never sell and a team allocation that will — all sit inside the same number on a pair page. The calculator lets you enter the supply you believe and see how the answer changes, which is more honest than picking one figure and calling it the supply.",
      "And an unlock is a schedule, not a date. Six monthly tranches of 2% hit differently from one 12% cliff, even at the same total, because the first leaks into the book slowly and the second is a single decision by whoever receives it. Add the rows and look at the implied price, not just at the sum."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The calculator, and the pages that check the token behind the numbers.",
    tools: [
      ["FDV & Dilution Calculator", "Price, circulating supply and total supply in; market cap, FDV, the multiple, the full-dilution price and the unlock rows out.", "Open /dev/fdv-calculator.html"],
      ["Slippage & Price Impact", "The other half of a large position: what selling it does to the pool it has to sell into.", "Open /dev/slippage-calculator.html"],
      ["Lamports & Rent Calculator", "The on-chain cost nobody counts: the rent-exempt deposit an account holds, in lamports and SOL.", "Open /dev/lamports-rent.html"],
      ["Token scans", "The supply question often starts with a holder check — the pool stripped out, the team's share, the wallets that look bundled.", "Open /scan/"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Type the price and the two supplies", "Circulating supply is what market cap uses; total supply is what FDV uses. If a pair page shows different numbers, use those — this calculator is arithmetic, not an index."],
      ["Read the multiple before the dollar figure", "FDV ÷ market cap is the number that decides how much future selling the price already assumes. An 8× token is not expensive or cheap by itself; it is a statement about supply."],
      ["Add the unlock rows", "Each row takes a percentage of supply and a date, and the page prints the price the same market cap implies after it — then the same maths against a position size you type."]
    ],
    stripTitle: "autocat · fdv · what leaves the tab",
    strip: [
      ["Price and supplies sent anywhere", "0", "ok"],
      ["Account or API key", "not asked", "ok"],
      ["Unlock rows stored", "nothing — the tab only", "ok"],
      ["Dilution multiple printed", "yes", "ok"],
      ["Full-dilution price printed", "yes", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "FDV and dilution: questions people actually ask",
    faq: [
      ["What is the difference between market cap and FDV?", "Market cap is price × circulating supply: what the market says the tradeable tokens are worth. FDV is price × total supply: what all of them would be worth at today's price. Neither is a valuation you can spend — the gap between them is the supply still to come."],
      ["Why is FDV usually higher than market cap?", "Because almost every token starts with most of its supply locked. A launch with 12% circulating at a $102 million market cap carries an $850 million FDV — an 8.3× multiple, which is the market pricing supply it has not seen yet."],
      ["Is a high FDV bad?", "Not by itself. A high multiple with a slow, well-distributed unlock and real revenue is a different thing from the same multiple with one cliff three weeks away. The number to watch is FDV against the demand that has to absorb it, which is why the unlock rows sit on the same page."],
      ["Where do I find total supply?", "From the token's own mint or from the pair page you are reading — DexScreener's API returns an fdv per pair, and dividing it by the price gives the supply they used. The calculators that ask you to type it are telling the truth: there is no single canonical supply number across the trackers."],
      ["What does an unlock do to my position?", "It does not change how many tokens you hold; it changes what each is worth if new supply meets the same demand. A 20% unlock with no new buyers is roughly a 17% price fall for the same market cap — the calculator shows that before you have to feel it."],
      ["Does this page read the chain?", "No. It is arithmetic on the numbers you enter, which is why it works offline and why it cannot be wrong about a price you typed correctly. For live supply and holders, the scan pages read public data."]
    ],
    sources: [
      ["DexScreener — public pairs API returning marketCap and fdv per pair (read via api.dexscreener.com, no key)", "https://docs.dexscreener.com/api/reference"],
      ["Token Terminal — pricing (Free: full historical data, 3 custom dashboards; Pro $350/month; API 250,000 requests/day)", "https://tokenterminal.com/pricing"],
      ["AutoCat — FDV, Market Cap & Dilution Calculator (the tool this page links)", "https://autocatsol.com/dev/fdv-calculator.html"]
    ],
    finePrint: "Pricing and API fields were read on 12 December 2026; the DexScreener figures quoted in this page's examples came from its public API on the same day. FDV is arithmetic on a snapshot price, and a snapshot is not a forecast."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "base58-decoder-solana",
    key: "AppDevTools & CyberChef",
    title: "Base58 Decoder for Solana Addresses — Hex and [u8; 32]",
    desc: "Convert a Solana address between Base58, hex and a Rust byte array in one page, with the byte length and the exact position of a bad character — no upload, no account.",
    keywords: "base58 decoder, solana address to hex, base58 to bytes, base58 to u8 array, base58 encoder decoder online, appdevtools base58 alternative, cyberchef base58, solana address format",
    eyebrow: "Alternatives · Base58",
    h1: "An address is the same 32 bytes in three costumes",
    lede: "Base58 is what a Solana address looks like in a wallet, an explorer and an RPC call; hex is what it looks like in a log; and a list of numbers is what a Rust or Anchor program wants in a <em>[u8; 32]</em>. AppDevTools has a free page for each direction — encode, decode, to hex, from hex — and CyberChef can do the same as operations in a recipe you build. AutoCat's page converts all three forms at once, prints the byte length, and points at the character that broke the input instead of failing silently.",
    badges: ["Three forms at once", "Byte length shown", "No upload"],
    verdictHead: "Use CyberChef for the recipe. Use one page for a single address.",
    verdict: [
      "<b>AppDevTools</b> is free, and its own page says it aims to keep tools client-side — which is the right instinct for an address you are pasting. The cost of that design is four separate pages for one job: text to Base58, Base58 to text, Base58 to hex, hex to Base58.",
      "<b>CyberChef</b> is the Swiss army knife: <em>From Base58</em> and <em>To Base58</em> are two operations you chain with hex or an array output, and the recipe can be saved and reused. It is the better tool for a repeated transformation and the slower one for a single address from a bug report.",
      "<b>AutoCat</b> is the single address: paste any of the three forms and the other two appear, with the byte length, the leading-zero note for addresses that start with 1, and the index of a character that cannot be Base58."
    ],
    cols: ["AppDevTools (free)", "CyberChef (free, open source)", "AutoCat converter"],
    rows: [
      ["Base58 ⇄ text", "Two pages, one for each direction", "Two operations", "One page, both directions"],
      ["Base58 ⇄ hex", "Two more pages", "Chained operations", "Same page"],
      ["Byte array for Rust or Anchor", "—", "Array output with a delimiter", "Yes — [u8; 32] and [u8; 64] forms"],
      ["Byte length shown", "—", "Output length", "Yes, with a note on 32 versus 64 bytes"],
      ["A bad character located", "—", "—", "Yes — the character and its 1-based index"],
      ["Recipe you can save and reuse", "No", "Yes — that is the design", "No"],
      ["Account", "No", "No", "Never asked"],
      ["Works offline after the page loads", "—", "Yes — the app is a single page you can keep", "Yes"]
    ],
    strengthHead: "Where AppDevTools and CyberChef are still the better tool",
    strength: [
      "CyberChef is genuinely more powerful: Base58 sits beside Base64, hex, protobuf, gzip and a hundred other operations, so a value that has to come out of one encoding and into another is one recipe rather than three tabs. If the same conversion runs every week, saving the recipe pays for the learning curve immediately.",
      "AppDevTools has the breadth of a directory and keeps its tools small: one input, one output, no recipe to build, and a page for the reverse direction next to it. For someone who needs Base58 to text and nothing else, that is the shortest path."
    ],
    limitsHead: "Why a Base58 address is easy to get wrong",
    limits: [
      "Base58 is not a checksum. Solana's display form is the raw 32 bytes in Base58 with no trailing checksum, so a mistyped character usually produces a different but well-formed address rather than an error — which is why wallets and scanners check the length instead. This page shows the byte length for exactly that reason: 32 bytes is a key, 64 is a signature, and anything else is a typo.",
      "Leading zeros survive as leading ones. Base58 has no zero digit, so each leading zero byte becomes a <em>1</em> at the front of the string, and an address with two of them starts with <em>11</em>. Decoders that trim or strip those characters change the value they claim to decode.",
      "And the alphabet excludes four characters on purpose: <em>0</em>, <em>O</em>, <em>I</em> and <em>l</em>. Paste one of them and the input is not Base58 at all — which is a different failure from a wrong address, and the reason this page points at the character rather than saying <em>invalid</em>."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter, and the pages an address usually leads to.",
    tools: [
      ["Base58 ⇄ Hex ⇄ Bytes", "Base58, hex and [u8; 32] on one page, byte length printed, the bad character located by index, nothing uploaded.", "Open /dev/base58.html"],
      ["JWT Decoder", "The other encoded blob in a Solana stack: read a token's header and claims without sending it anywhere.", "Open /dev/jwt-decoder.html"],
      ["UUID & Hash Tool", "Program-derived addresses are hashed before they are Base58-encoded; read the digest side of the same problem.", "Open /dev/uuid-hash.html"],
      ["Token scans", "Paste the address you just decoded and read holders, authorities and liquidity instead of bytes.", "Open /scan/"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Paste the form you have", "A Base58 mint, a hex string from a log, or a byte array copied out of Rust. The page recognises which one it is looking at."],
      ["Read the other two, and the length", "32 bytes is a public key or mint, 64 is a signature; anything else means the input is not what it claims to be."],
      ["Copy the form the tool wants", "The byte array comes out as a Rust literal with the length in the type, which is the form Anchor and Solana programs actually take."]
    ],
    stripTitle: "autocat · base58 · what leaves the tab",
    strip: [
      ["Address sent to a server", "0", "ok"],
      ["Account or API key", "not asked", "ok"],
      ["Alphabet", "Bitcoin Base58, no 0 O I l", "ok"],
      ["Byte length printed", "yes", "ok"],
      ["Bad character index printed", "yes", ""],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Base58 and Solana addresses: questions people actually ask",
    faq: [
      ["Why does a Solana address look like that?", "Because it is 32 bytes written in Base58, an alphabet of 58 characters chosen to avoid the pairs people confuse when copying by hand: 0 and O, I and l. The result is 32 to 44 characters and matches /^[1-9A-HJ-NP-Za-km-z]{32,44}$/, the check this site's scanner uses."],
      ["Can I decode an address to find out who owns it?", "No. The bytes identify an account, not a person; the mapping lives in the ledger, not in the encoding. Decoding tells you the 32 bytes and nothing about ownership — read the account on an explorer or the RPC for that."],
      ["What is the difference between an address and a signature?", "Length and purpose. An address is a 32-byte public key; a transaction signature is 64 bytes. Both are Base58 in Solana's display form, which is why a 64-byte signature pasted into a wallet field looks plausible and fails."],
      ["Why does my address start with several 1s?", "Those are leading zero bytes. Base58 has no zero character, so each leading zero byte is encoded as a 1 to keep the length and the value intact. Two leading zeros give 11 at the front, and the byte array will start with two 0s."],
      ["Is CyberChef safe for a private key?", "CyberChef runs in your browser unless you add operations that call out; the Base58 operations do not. That said, a private key should not be pasted into any web page at all — a browser extension can read the DOM, and this converter is for public addresses and signatures."],
      ["Why does it say invalid instead of converting?", "Because 0, O, I and l are not in the alphabet, or the length is not what the form needs. The page tells you which character and where, so a copy that picked up a stray character from a chat window is visible rather than mysterious."]
    ],
    sources: [
      ["App DevTools — Base58 encoder and decoder (free, client-side by the site's own account)", "https://www.appdevtools.com/base58-encoder-decoder"],
      ["App DevTools — about (free forever; tools kept client-side where possible)", "https://www.appdevtools.com/about"],
      ["CyberChef — GCHQ's open-source data manipulation tool, with From/To Base58 operations", "https://github.com/gchq/CyberChef"],
      ["AutoCat — Base58 ⇄ Hex ⇄ Byte Array Converter (the tool this page links)", "https://autocatsol.com/dev/base58.html"]
    ],
    finePrint: "Both tools were read on 12 December 2026. The alphabet and the 32-to-44 character range are properties of Base58 and of a 32-byte key, not vendor claims; address length limits are enforced by the wallets and programs that read them."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "solana-priority-fee-calculator",
    key: "Helius & getRecentPrioritizationFees",
    title: "Solana Priority Fee Calculator — Compute Units to Dollars",
    desc: "Work out what a transaction pays before you sign it: compute unit limit × price per unit in micro-lamports, plus the 5,000-lamport base fee, in lamports, SOL and dollars.",
    keywords: "solana priority fee calculator, compute unit price, microlamports per cu, solana transaction fee, base fee 5000 lamports, helius priority fee api, priority fee too low, solana fee estimate",
    eyebrow: "Alternatives · Solana fees",
    h1: "The fee, before the transaction exists",
    lede: "A Solana fee is two numbers added: a flat 5,000 lamports per signature, and an optional priority fee equal to the compute unit limit times the price you bid per unit, in micro-lamports. The second number is the one that decides whether a transaction lands. Helius sells an API that suggests it, calling recent slots on your behalf; the public RPC answers the same question raw through <em>getRecentPrioritizationFees</em>, a list of per-slot bids with no interpretation. AutoCat's calculator is the step after both: put in the unit limit and the price, and read the total in lamports, SOL and dollars before you sign anything.",
    badges: ["CU × price", "Base fee included", "No account"],
    verdictHead: "Estimating a fee needs recent data. Checking one is arithmetic — and arithmetic should not need an API key.",
    verdict: [
      "<b>Helius</b> is the production answer: a Priority Fee API that reads recent slots and suggests a level, on a free tier of 1 million credits a month at 10 requests a second, and a $49 plan that raises it to 10 million credits and 50 requests a second. If a bot has to bid on every transaction, that is the right shape.",
      "<b>The public RPC's</b> <em>getRecentPrioritizationFees</em> gives you the raw material for free: one entry per recent slot with the bid that landed in it, no key and no interpretation. What it does not do is tell you which percentile to use, or what the total will cost.",
      "<b>AutoCat</b> is the last step: unit limit, price per unit and the number of signatures in, and the total out in lamports, SOL and dollars, with presets for a transfer, an SPL transfer and a swap, and the 1.4 million unit ceiling printed where it applies."
    ],
    cols: ["Helius (free plan)", "getRecentPrioritizationFees", "AutoCat calculator"],
    rows: [
      ["Suggests a price per compute unit", "Yes — the Priority Fee API", "Returns the recent bids; you choose the percentile", "No — you type the price, and it costs the transaction"],
      ["Reads recent slots", "Yes", "Yes, one entry per recent slot", "No — no request is made"],
      ["Requests a second", "10 on the free plan, 50 on Developer ($49/month)", "Whatever the public endpoint allows", "None"],
      ["Credits or quota", "1M credits a month free, 10M on Developer", "None published for the public endpoint", "None"],
      ["Base fee in the total", "Per transaction, on the network", "5,000 lamports per signature", "5,000 lamports per signature, printed in the total"],
      ["Total in lamports, SOL and dollars", "—", "—", "Yes"],
      ["Presets for a transfer, an SPL transfer, a swap", "No", "No", "Yes, with the unit estimate each implies"],
      ["Account or API key", "Yes — an API key", "No", "Never asked"],
      ["Works offline after the page loads", "—", "—", "Yes"]
    ],
    strengthHead: "Where an RPC provider is still the better tool",
    strength: [
      "A fee that lands needs data from the last few seconds, and a calculator in a tab cannot have it. Helius's API reads recent slots and returns a suggested level per account or globally, which is the difference between a guess and a bid — and its paid tiers exist because bidding on every transaction is a rate-limit problem, not an arithmetic one.",
      "The public RPC is the honest free version of the same input: <em>getRecentPrioritizationFees</em> returns the bids that landed, one per slot, so a client can take its own percentile. It costs nothing and needs no key, which makes it the right first call for anything that only needs an order of magnitude."
    ],
    limitsHead: "What the two numbers mean",
    limits: [
      "The priority fee is not a tip to a validator in the old sense — since SIMD-0096 it is burned rather than shared, so the fee buys ordering and nothing else. A transaction with a zero priority fee still pays the 5,000-lamport base fee per signature and still lands, if the network is quiet and the block has room.",
      "Compute units are the other half, and the ceiling is 1.4 million per transaction. A limit set too low fails with an exceeded-budget error before the program finishes; a limit set too high does not cost more at the same price, because you are charged the limit you set, not the units you used — which is the trap: an inflated limit with a real price multiplies.",
      "And the dollar figure is a snapshot. The calculator asks for a SOL price rather than fetching one, so it works offline and cannot be stale without you knowing; the fee in lamports is the part that will still be true tomorrow."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The calculator, and the pages around a transaction that will not land.",
    tools: [
      ["Priority Fee & CU Calculator", "Compute unit limit, price per unit in micro-lamports, signature count, and the total in lamports, SOL and dollars.", "Open /dev/priority-fee.html"],
      ["Lamports & Rent Calculator", "The other lamports number: the rent-exempt deposit an account holds, and what closing it returns.", "Open /dev/lamports-rent.html"],
      ["Slippage & Price Impact", "The other cost of the same swap: what the pool charges before the fee is even paid.", "Open /dev/slippage-calculator.html"],
      ["Errors — priority fee and CU failures", "When the transaction fails anyway: the budget-exceeded and fee-too-low logs, in plain language.", "Open /errors/"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Pick the transaction shape", "A transfer, an SPL transfer or a swap each carry a typical unit estimate. Start from the preset and adjust it to what the simulation reported."],
      ["Enter the price per unit", "Micro-lamports per compute unit is what a wallet shows and what an RPC returns. The page multiplies by the limit and divides by a million, and shows the arithmetic."],
      ["Read the total, then sign", "Lamports, SOL and dollars, with the base fee already in it. If the number looks wrong, the unit limit is usually the reason, not the price."]
    ],
    stripTitle: "autocat · priority fee · what leaves the tab",
    strip: [
      ["Transaction data sent anywhere", "0", "ok"],
      ["Account or API key", "not asked", "ok"],
      ["Base fee included", "5,000 lamports per signature", "ok"],
      ["Compute unit ceiling shown", "1,400,000", "ok"],
      ["Total in lamports, SOL and dollars", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Solana priority fees: questions people actually ask",
    faq: [
      ["How is a Solana transaction fee calculated?", "Base fee plus priority fee. The base fee is 5,000 lamports per signature. The priority fee is the compute unit limit multiplied by the price you set per unit in micro-lamports, divided by a million. A 200,000-unit transaction at 1,000 micro-lamports per unit pays 200,000,000 micro-lamports, which is 0.0002 SOL, on top of the 5,000."],
      ["What does 1,000 micro-lamports per CU actually mean?", "One micro-lamport is a millionth of a lamport, so 1,000 micro-lamports per unit is 0.001 lamports per unit. Across 200,000 units that is 200 lamports — small, which is why the unit limit and the price multiply before anyone notices."],
      ["Why did my transaction fail with a compute budget error?", "Because the limit was lower than the program needed, and the runtime stopped it rather than let it run unbounded. Simulate first: the simulation reports units consumed, and the limit should be that number plus a margin, not the 1.4 million ceiling."],
      ["Should I set the limit to the maximum?", "No. You are charged the limit you request at the price you bid, not the units you actually use — so an inflated limit with a real price multiplies the fee for nothing. Set the limit from the simulation and raise only the price when you need to compete for a block."],
      ["Is the priority fee still paid to validators?", "Since SIMD-0096 it is burned, not shared. That changes who benefits, not what you pay: the fee buys ordering priority in the block, and the base fee is what pays for the signature check either way."],
      ["Do I need an RPC provider's API to pick a fee?", "Only if you need a live suggestion on every transaction. The public RPC's getRecentPrioritizationFees returns the bids that landed in recent slots for free — take a percentile yourself, or use the calculator here once you know the price you are willing to bid."]
    ],
    sources: [
      ["Helius — pricing (Free: $0, 1M credits, 10 requests/sec; Developer: $49/month, 10M credits, 50 requests/sec)", "https://www.helius.dev/pricing"],
      ["Helius — Priority Fee API documentation (smart transaction fee estimation)", "https://docs.helius.dev/solana-apis/priority-fee-api"],
      ["Solana JSON-RPC — getRecentPrioritizationFees, read from api.mainnet-beta.solana.com (per-slot prioritizationFee values, no key)", "https://solana.com/docs/rpc/http/getrecentprioritizationfees"],
      ["AutoCat — who receives the priority fee since SIMD-0096", "https://autocatsol.com/qa/solana-priority-fee-to-validator-simd-0096.html"],
      ["AutoCat — Priority Fee & Compute Unit Calculator (the tool this page links)", "https://autocatsol.com/dev/priority-fee.html"]
    ],
    finePrint: "Helius's plan numbers were read on 12 December 2026, and getRecentPrioritizationFees was called on the public mainnet endpoint the same day (it returned one prioritizationFee per recent slot). The 5,000-lamport base fee and the 1.4 million compute unit ceiling are protocol constants, not vendor terms."
  }
];

module.exports = { FIFTH_C };
