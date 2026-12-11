/* =====================================================================
   /alternatives/ batch six, part two — focus, slippage and rent.

   Three pages where the free option exists and is generous, and the
   argument is about shape rather than price: a timer whose reports need a
   login and whose mobile alarm needs an account, a swap whose price impact
   arrives only inside a quote for a wallet, and a storage deposit whose
   published rate has been cut four times since September 2026.

   Numbers read on LAST_CHECKED: Pomofocus's own free/premium split and the
   $3 a month price reported from its checkout on 2 November 2026, TomatoTimer
   (free, no account, no ads), Jupiter's quote API (`priceImpact`, and a
   quote without a `taker`), its Manual Mode default of 0.5% slippage, the
   Solana developer documentation's rent formula and its 5,080 lamports per
   byte example from October 2026, and the mainnet rate this site's own
   calculator measured on 10 December 2026 (754,475 lamports for 165 bytes,
   which is 2,575 lamports per byte).
   ===================================================================== */
"use strict";

const SIXTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "pomodoro-timer-no-account",
    key: "Pomofocus & TomatoTimer",
    title: "Pomodoro Timer Without an Account — 25/5/15, Offline, Free",
    desc: "A 25/5/15 focus timer with a task checklist, a beep you can mute and today's finished-block count — no sign-in for the reports, no account for the mobile alarm, nothing stored.",
    keywords: "pomodoro timer, online pomodoro timer no sign up, 25 minute timer, study timer with tasks, pomodoro timer offline, focus timer no account",
    eyebrow: "Alternatives · Focus timers",
    h1: "A focus block, a checklist, and nothing to sign in to",
    lede: "Pomofocus is the timer most people end up on and it is free for the timer itself — the ad-supported page opens on 25:00 and starts. What needs an account is everything around it: its reports say they are available when you are logged in, its mobile alarm needs an account and the app on your home screen, and Premium ($3 a month) removes the ads. TomatoTimer is the other end: no account, no ads, a countdown and nothing else. AutoCat's page is the middle — block lengths you can change, a task checklist, a beep you can mute, and today's finished-block count that lives in the tab.",
    badges: ["25/5/15, adjustable", "Task checklist", "No account"],
    verdictHead: "Both alternates are good at what they do. The question is which part needs a login.",
    verdict: [
      "<b>Pomofocus</b> is the best free timer with tasks: pomodoro estimates per task, an estimated finish time for the day, up to three templates, background sounds, and a report of focus time by day, week and month — that last one behind a free login.",
      "<b>TomatoTimer</b> is the respectability of doing one thing: a countdown, keyboard shortcuts, a tone you can adjust, no account and no ads. Its history lives in one browser's local storage, and a phone that switches apps pauses the countdown.",
      "<b>AutoCat</b> runs the 25/5/15 cycle with any block length from 1 to 180 minutes, keeps a checklist of the day's tasks, beeps once at the end of a block if you leave the sound on, and counts the focus blocks you finished today. Reload the tab and the count is gone — there is nowhere for it to go."
    ],
    cols: ["Pomofocus (free)", "TomatoTimer (free)", "AutoCat pomodoro"],
    rows: [
      ["Block lengths", "Custom focus, short and long break", "Custom focus, short and long break", "1 to 180 minutes, any block"],
      ["Task list", "Yes, with a pomodoro estimate each", "Yes, free text", "Yes, a checklist for today"],
      ["Free task templates", "3", "—", "—"],
      ["Estimated finish time for the day", "Yes", "No", "No"],
      ["Focus history", "Daily, weekly and monthly — with a free login", "That browser's local storage", "Today's count only, in the tab"],
      ["Mobile alarm with the screen off", "Web push, needs an account and the home-screen app", "No — iOS pauses it in the background", "No — the tab has to stay open"],
      ["Account or sign-up", "Not for the timer; needed for reports and the mobile alarm", "Not required", "Never asked"],
      ["Ads", "Yes — Premium removes them", "No", "One ad frame below the content"],
      ["Data kept between visits", "Your tasks and reports, on their servers when logged in", "Tasks and history in local storage", "Nothing"],
      ["Works with the network off", "No", "Yes, once the page has loaded", "Yes, once the page has loaded"],
      ["Cost", "Free with ads; Premium $3 a month, $18 a year or $54 once", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Pomofocus and TomatoTimer are still the better tool",
    strength: [
      "Pomofocus keeps a record. A weekly report of focused hours is the only way to know whether the technique is working, and a timer that forgets on reload cannot produce one. Its task estimates and finish-time line are also genuinely useful before a deadline: 6 pomodoros for the report is a plan, 25 minutes is a mood.",
      "TomatoTimer's advantage is that it asks nothing and stays out of the way — no account, no ads, keyboard shortcuts that work without looking, and a tone you can turn down. For someone who wants a countdown and no dashboard, that is the cleaner tool, and it does not need a company behind it to keep working."
    ],
    limitsHead: "Where a login starts to tax the timer",
    limits: [
      "The tax is small and it compounds. Pomofocus reports need a login, its mobile alarm needs an account and a home-screen install, and a November 2026 comparison of the two reports that Pomofocus's own help text says the alarm sound is not currently supported on iOS — so the phone scenario that motivated the feature is the one that partly fails. If the point of a focus timer is to remove friction, an account screen at the start is friction.",
      "Storing the record on a server also decides where it lives. A study log is mildly personal — what you were working on, when you stopped — and the trade for a weekly chart is a small account with a company that also serves ads. Neither choice is wrong; it should be a choice, which is why this page states what it does not keep.",
      "And a tab is not a phone app. Closing the browser or locking a phone stops this timer exactly as it stops TomatoTimer's; the honest answer is that a browser timer is for work you are doing at that machine, and a background timer is a different product."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The timer, plus the two tools a focused hour usually asks for.",
    tools: [
      ["Pomodoro Timer", "25/5/15 by default, block lengths from 1 to 180 minutes, a task checklist, a mute-able beep and today's finished-block count.", "Open /dev/pomodoro-timer.html"],
      ["Word Counter", "The other half of a writing block: characters, words and the reading time of what came out of it.", "Open /dev/word-counter.html"],
      ["Time Zone Converter", "When the study session is a call with someone in another zone.", "Open /dev/timezone-converter.html"],
      ["Date Calculator", "When the deadline is a date and the question is how many days of blocks are left.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Set the block and press start", "25/5/15 is the default cycle and each length can be changed from 1 to 180 minutes. Start, pause and reset are the whole control surface — there is no setup wizard and no account prompt."],
      ["Add what you are working on", "The checklist takes one line per task. Ticking a task off is for you; nothing is submitted, and reloading the page starts a new day with an empty list."],
      ["Read the count, not the chart", "A finished focus block adds one to today's count, and a skipped one does not. The number is the whole record, it lives in the tab, and when the tab closes it is gone — which is the design."]
    ],
    stripTitle: "autocat · pomodoro · what leaves the tab",
    strip: [
      ["Tasks or report sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Block lengths", "1 to 180 minutes", ""],
      ["Today's finished blocks", "counted, not stored", ""],
      ["Ads inside the timer", "none", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Pomodoro timers: questions people actually ask",
    faq: [
      ["What is the Pomodoro Technique?", "Work in a fixed block — traditionally 25 minutes — then take a short break of 5, and after four blocks take a longer one of 15 to 30. The technique is Francesco Cirillo's, from the late 1980s, and the point is not the numbers but the decision to stop at a boundary instead of when the work feels done."],
      ["Does the timer keep running if I close the tab?", "No, and neither does any browser timer. The countdown is kept in the page, so closing the tab or locking a phone stops it. Pomofocus offers a mobile alarm through web push with an account and a home-screen install; that is a different mechanism, and a November 2026 comparison of the two reports its help text saying the sound is not supported on iOS."],
      ["Why count finished blocks instead of minutes?", "Because a block is a commitment and a minute is a measurement. Four finished blocks is a day that went to plan; 96 minutes could be six abandoned starts. The count here is deliberately crude — one per completed focus block, zero for a skipped one."],
      ["Can I change the 25 and 5 minutes?", "Yes. Every block length — focus, short break and long break — takes any value from 1 to 180 minutes, so 50/10 or 90/20 work the same way. The default stays 25/5/15 because that is what the technique describes."],
      ["Is this a replacement for Pomofocus?", "For a timer with tasks, yes. For a weekly report of where your hours went, no: that needs a record kept across visits, which this page deliberately does not keep, and Pomofocus offers behind a free login."]
    ],
    sources: [
      ["Pomofocus — free and premium features on its own home page", "https://pomofocus.io/"],
      ["Pomofocus — premium price ($3 a month, $18 a year, $54 lifetime) and the login requirement for reports, reported 2 November 2026", "https://stintfocus.com/compare/stint-vs-pomofocus"],
      ["TomatoTimer — free, no sign-up, keyboard shortcuts, local history", "https://www.tomatotimers.com/"],
      ["AutoCat — Pomodoro Timer (the tool this page links)", "https://autocatsol.com/dev/pomodoro-timer.html"]
    ],
    finePrint: "Both timers were read on 12 December 2026. Pomofocus's prices are the ones reported from its checkout on 2 November 2026 and can change; its feature split is quoted from its own page. AutoCat's column describes the tool on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "slippage-calculator-crypto",
    key: "Jupiter & DexScreener",
    title: "Slippage and Price Impact Calculator — Before You Sign",
    desc: "Work out what a trade size does to a pool before you connect a wallet: liquidity and size in, the percentage the curve takes, the tokens you receive and the dollars lost.",
    keywords: "slippage calculator, price impact calculator, crypto slippage calculator, amm price impact, what slippage should i set, slippage calculator no wallet",
    eyebrow: "Alternatives · Slippage",
    h1: "What your size does to the pool, before the wallet opens",
    lede: "Jupiter answers this question better than anything else on Solana — its quote returns a priceImpact figure, and you can ask for a quote without a wallet by leaving the taker out — but the answer arrives inside a quote for a specific route, and the swap you then sign needs a wallet. DexScreener shows you the pool. Neither is a page where you type a size and read what the curve charges, which is the one thing worth knowing before you decide how much to trade.",
    badges: ["Pool depth in", "$ impact out", "No wallet"],
    verdictHead: "A quote is the answer for a route. This is the answer for a size.",
    verdict: [
      "<b>Jupiter</b> is the execution layer and the honest source for a real route: priceImpact as a percentage, slippage set by RTSE in Ultra mode or by you in Manual mode (0.5% is the default preset), and every fee named. What it will not do is price a hypothetical size against a pool you describe.",
      "<b>DexScreener</b> shows what the pool holds — liquidity, volume, price — and refreshes it continuously. It is where you find out that the pool has 80,000 dollars in it; it does not tell you what selling 10,000 into it costs.",
      "<b>AutoCat</b> takes the pool's two reserves, or its liquidity and a price, plus the size you want to trade, and applies the constant-product curve: the percentage the trade moves the price, the tokens you receive, and the dollars the impact costs against the quoted price."
    ],
    cols: ["Jupiter (free)", "DexScreener (free)", "AutoCat slippage"],
    rows: [
      ["Price impact for a size you choose", "Yes — the priceImpact field in a quote", "No — it shows the pool", "Yes, from the reserves you type"],
      ["Needs a wallet", "To sign; a quote works without a taker", "No", "Never asked"],
      ["Needs a request to their API", "Yes — a quote per calculation", "Yes — the pair endpoint", "No — the arithmetic runs in the tab"],
      ["Pool depth you can set yourself", "No — it reads live pools", "No", "Yes — reserves or liquidity and price"],
      ["Default slippage tolerance", "0.5% preset in Manual mode; RTSE sets it in Ultra", "—", "You type the impact; the page does not set a tolerance"],
      ["Selling 10% of a two-sided pool", "The quote says — it depends on the route", "—", "About 21% mid-price move, 9% average fill"],
      ["Route and fees in the number", "Yes — route, platform fee, network fee", "Volume and liquidity only", "No — impact before fees, stated as such"],
      ["Anti-sniper tax warning", "Yes, with the fee and implied FDV", "No", "No"],
      ["Account or API key", "No account to quote; a key for heavy API use", "No account", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "Free to quote", "Free", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where Jupiter and DexScreener are still the better tool",
    strength: [
      "Jupiter's number is the real one. It aggregates every pool and market maker on Solana and returns the impact for the route it would actually take, including split routes that reduce it. A constant-product calculation assumes one pool and no routing, which is exactly the case where the answer is worst — a token with three pools trades better than any single pool suggests.",
      "DexScreener is the live picture and the one place where the pool you are about to trade shows its depth without you typing anything: liquidity, 24-hour volume, buy and sell counts, and the price. Checking it before a size is the habit that keeps the calculator honest, because the reserves change while you read."
    ],
    limitsHead: "What a quote and a chart each leave out",
    limits: [
      "A quote is a quote for now. Jupiter refreshes prices every second, but the number you read is stale the moment the next block lands — the page warns about volatility and RTSE sizes the tolerance around it. A calculation from typed reserves is stale in the same way; its advantage is that you can see the assumption, not that it stays true.",
      "Neither answer separates impact from fee. On a memecoin the anti-sniper tax, the platform fee and the priority fee can each be larger than the impact you are calculating, and only Jupiter's quote breaks them out. The calculator here shows impact alone and says so, because impact is the part a curve decides and the part a size controls.",
      "And a constant-product formula overstates the cost of a trade against a concentrated-liquidity pool, which is most of Solana's serious volume now. Where the pool is a CLMM, the real curve is steeper near the price and the impact of a small trade is smaller than x × y = k says. Treat the result as the ceiling a plain pool would charge."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The impact, plus the neighbours you check before a large trade.",
    tools: [
      ["Slippage & Price Impact", "Pool reserves or liquidity, trade size and direction in; the percentage impact, the tokens received and the dollars it costs out.", "Open /dev/slippage-calculator.html"],
      ["Priority Fee & CU Calculator", "The other cost of the same transaction: compute units times the price you bid, plus the 5,000-lamport base fee.", "Open /dev/priority-fee.html"],
      ["FDV & Dilution Calculator", "When the size is a position, not a trade: what the unlock schedule does to it.", "Open /dev/fdv-calculator.html"],
      ["Token scans", "When the pool is the thing to check first — holders, authorities, liquidity and the score.", "Open /scan/"]
    ],
    stepsHead: "Three steps, no wallet",
    steps: [
      ["Read the pool's depth", "Liquidity and price on the pair page, or the two reserves if you have them. Type what the pool holds now; the calculation is only as current as that number, which is why it says so on the page."],
      ["Type the size you are considering", "The answer changes faster than intuition suggests: 1% of the pool moves the price about 2%, 10% moves it about 21%, and the average fill on that 10% is about 9% below the price you started at. The page prints the percentage and the dollars side by side."],
      ["Compare it against the tolerance you will sign", "If the impact is above the slippage tolerance in your wallet, the transaction fails rather than overpaying. Read both numbers before you set the tolerance, not after."]
    ],
    stripTitle: "autocat · slippage · what leaves the tab",
    strip: [
      ["Wallet connection", "none", "ok"],
      ["Reserves or size sent anywhere", "0", "ok"],
      ["Account or API key", "not asked", "ok"],
      ["Impact and dollars shown", "yes, side by side", "ok"],
      ["Routing or fees included", "no — impact only", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Slippage and price impact: questions people actually ask",
    faq: [
      ["What is the difference between price impact and slippage tolerance?", "Price impact is what your trade does to the pool and therefore to the price you get. Slippage tolerance is the maximum difference from the quoted price you will accept before the transaction fails. Impact is physics; tolerance is a setting, and setting it below the impact guarantees a failed swap."],
      ["How much does selling 10% of a pool move the price?", "About 21% on a constant-product pool: the base reserve drops to 90% while the quote reserve rises to about 109%, so the mid price goes up by roughly a fifth. The average fill is a smaller number — about 9% worse than the price before the trade — because you are selling into a curve rather than at one price. The page prints the blended figure, which is what you actually pay."],
      ["What slippage should I set?", "Above the impact you expect and below what a sandwich attacker would find worth taking. On a deep pool 0.5% is generous; on a thin one the impact alone may be 3%, and a tolerance below that means the swap never lands. Jupiter's Manual mode defaults to 0.5% and Ultra sets it per swap, which is a reasonable place to start."],
      ["Why does my transaction fail with a slippage error?", "Because the price moved past your tolerance between the quote and the landing. The fix is not always a higher tolerance: check the impact of the size first, split the trade, or wait for the pool to deepen. Error 6001 on Solana is this failure, and its own page explains the log line."],
      ["Is this a replacement for Jupiter's quote?", "No. For a real route with splits and market makers, Jupiter's quote is the number that matters. This page prices a single pool from reserves you type, which is what you want when you are deciding a size before you connect anything."]
    ],
    sources: [
      ["Jupiter — quote API returns priceImpact, and a quote works without a wallet (omit taker)", "https://developers.jup.ag/docs/guides/how-to-build-a-swap-with-ultra"],
      ["Jupiter — Ultra mode: RTSE sets slippage; Manual mode: 0.5% default preset", "https://docs.jup.ag/user-docs/trade/spot/manual-mode"],
      ["Jupiter — what the swap form shows, including RTSE and the anti-sniper fee warning", "https://docs.jup.ag/user-docs/trade/spot/ultra-mode"],
      ["AutoCat — Slippage & Price Impact Calculator (the tool this page links)", "https://autocatsol.com/dev/slippage-calculator.html"]
    ],
    finePrint: "Jupiter's documentation was read on 12 December 2026; its slippage behaviour is described there and can change without notice. The constant-product examples on this page assume one pool with no routing and no fees, which the page states — a real quote from Jupiter will differ."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "solana-rent-exempt-calculator",
    key: "Solana docs & getMinimumBalanceForRentExemption",
    title: "Solana Rent-Exempt Calculator — Lamports to SOL at Today's Rate",
    desc: "Work out the rent-exempt deposit an account needs at the rate mainnet is charging today, with the SIMD-0437 rate history beside it, and convert lamports to SOL in both directions.",
    keywords: "solana rent exempt, lamports to sol calculator, rent exempt minimum solana, solana account rent calculator, lamports converter, solana rent rate simd-0437",
    eyebrow: "Alternatives · Solana rent",
    h1: "The deposit an account needs — at the rate that is live now",
    lede: "Every Solana account holds a minimum balance of (128 + its data size) × the lamports-per-byte rate, and the rate has been cut three times since September 2026: 6,960 until 3 September, 6,333 after it, 5,080 from 11 September, and 2,575 measured on mainnet on 10 December. The developer documentation's worked example still prints 5,080; a tutorial written last autumn prints 6,960; the RPC returns the truth for one size per request. AutoCat's calculator keeps the schedule, starts from today's rate, and converts lamports to SOL both ways.",
    badges: ["Today's rate", "Rate history", "No RPC key"],
    verdictHead: "The RPC is authoritative. The docs are the explanation. This page is the arithmetic in between.",
    verdict: [
      "<b>The Solana documentation</b> is where the formula lives, stated exactly: (128 + data bytes) × lamports per byte, with the 128 named as account metadata and the advice not to hard-code the rate. Its table was written in October 2026 at 5,080, which is one step behind what mainnet is charging today.",
      "<b>getMinimumBalanceForRentExemption</b> is the live answer and the one to trust for money: one call, one size, one number the network computed. It needs an endpoint, and most providers want a key for steady use.",
      "<b>AutoCat</b> holds the schedule — 6,960, 6,333, 5,080, 2,575 and the steps down to 696 — starts on today's rate, takes a data size or a preset, and prints the minimum balance and the same number in SOL. Lamports to SOL works in both directions."
    ],
    cols: ["Solana docs (free)", "getMinimumBalanceForRentExemption", "AutoCat rent calculator"],
    rows: [
      ["The formula", "Yes — (128 + bytes) × lamports per byte", "Behind the method, not shown", "Yes, written out on the page"],
      ["Rent-exempt minimum for a size you type", "Worked by hand", "Yes — one request per size", "Yes, computed"],
      ["The rate it uses", "5,080 lamports per byte, printed October 2026", "The live rate on the cluster you ask", "2,575 today, measured on mainnet 10 December 2026"],
      ["Rate history on the page", "One number", "No", "Yes — 6,960, 6,333, 5,080, 2,575 and the steps to 696"],
      ["Lamports to SOL and back", "No", "Lamports only", "Yes, both directions"],
      ["Token account default (165 bytes)", "1,488,440 lamports at 5,080", "Whatever the network returns", "754,475 lamports at 2,575"],
      ["Needs a network request", "No", "Yes — one per size", "No"],
      ["Account or API key", "None", "An endpoint; a key on most providers", "Never asked"],
      ["Works with the network off", "Yes, it is text", "No", "Yes, once the page has loaded"],
      ["Cost", "Free", "Free on the public endpoint, rate-limited", "Free — 176 tools on this site"]
    ],
    strengthHead: "Where the documentation and the RPC are still the better tool",
    strength: [
      "The RPC cannot be stale and cannot be wrong, which is the property that matters when you are about to fund an account. getMinimumBalanceForRentExemption answers for the exact size, on the exact cluster, at the moment you ask, and a program that hard-codes anything else will eventually disagree with the network it runs on.",
      "The documentation is the only one of the three that explains what the deposit is for: a refundable balance, not a fee, with rent collection disabled and the rent_epoch field deprecated. If the question is why an account needs the money at all — and whether closing it returns the balance — the docs answer that and a calculator does not."
    ],
    limitsHead: "Where a printed number goes out of date",
    limits: [
      "A tutorial's number is a snapshot and reads like a fact. SIMD-0437 cut the rent-exempt minimum in stages, and every stage invalidates every worked example that came before it: an account funded at 6,960 now holds about twice the minimum, and an article that says a token account costs 0.00203928 SOL is describing a rate that has been superseded three times.",
      "The other trap is the 128 bytes. A calculator that multiplies the data size alone understates every account by 128 × rate — at 2,575 that is 329,600 lamports, and it is the reason an empty wallet still needs a balance at all. The page adds the 128 explicitly rather than hiding it in a constant.",
      "And the rate is a network parameter, not a law. Its value comes from the Rent sysvar and changes through feature activation, so any page — this one included — is a reading of the schedule rather than a promise. When it moves again, the RPC is right and this page is history until it is updated."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The deposit, and the three calculators that sit next to a transfer.",
    tools: [
      ["Lamports, SOL & Rent-Exempt Balance", "Lamports to SOL and back, the (128 + bytes) × rate minimum, presets for a wallet and a 165-byte token account, and the rate history.", "Open /dev/lamports-rent.html"],
      ["Priority Fee & CU Calculator", "The other lamports number in the same transaction: compute units times the price, plus the base fee.", "Open /dev/priority-fee.html"],
      ["Solana errors", "When funding the account still fails: the insufficient-funds and account-not-found logs, in plain language.", "Open /errors/"],
      ["Token scans", "When the account you are funding belongs to a token — read holders, authorities and liquidity first.", "Open /scan/"]
    ],
    stepsHead: "Three steps, no account",
    steps: [
      ["Say what the account is", "A wallet is 0 bytes of data, a classic token account is 165, an associated token account the same, and a program-owned record is whatever its struct serialises to. The presets cover the first three; anything else is a number you type."],
      ["Read the minimum, not the table", "The page shows (128 + bytes) × rate worked out, and names the rate it used — 2,575 today — so the answer can be re-derived by hand and checked against the network later."],
      ["Convert both ways", "Lamports to SOL divides by a billion; SOL to lamports multiplies. Rent-exempt deposits are small numbers, so the page prints the SOL figure to nine decimals rather than rounding to something that looks like zero."]
    ],
    stripTitle: "autocat · rent-exempt · what leaves the tab",
    strip: [
      ["RPC request or API key", "none", "ok"],
      ["Data size sent anywhere", "0", "ok"],
      ["Rate source", "SIMD-0437 schedule, 2,575 today", ""],
      ["128-byte overhead", "added explicitly", "ok"],
      ["Lamports ⇄ SOL", "both directions", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Solana rent and lamports: questions people actually ask",
    faq: [
      ["What is the rent-exempt minimum on Solana?", "The balance an account must hold to keep its data on the network: (128 + data bytes) × the current lamports-per-byte rate. At 2,575 lamports per byte a 165-byte token account needs 754,475 lamports, which is 0.000754475 SOL. The 128 bytes are the account's own metadata."],
      ["Is rent a fee?", "No. It is a refundable deposit: nothing is deducted over time, rent collection is disabled, and the whole balance comes back when the account is closed. That is why an empty wallet that once held tokens cannot simply be abandoned without giving its lamports back to someone."],
      ["Why do older guides say 6,960 lamports per byte?", "Because that was the rate until 3 September 2026. SIMD-0437 then cut it in stages — 6,333, 5,080, 2,575 — and the schedule continues down to 696. Every worked example written before a cut describes a world that no longer exists, which is why this page prints the date of its rate."],
      ["How do I get the exact figure for my account?", "Ask the network: getMinimumBalanceForRentExemption with the account's data length returns the minimum for that size on that cluster right now. It is one JSON-RPC call, and it is the only answer that cannot be stale."],
      ["Why does my account hold more than the minimum?", "Because it was funded when the rate was higher, or someone sent it lamports, or it once held more data. Balances do not shrink automatically when the rate falls; the surplus stays until the account is closed or spent."]
    ],
    sources: [
      ["Solana developer documentation — rent (storage deposit): the formula, the 128-byte overhead, the 5,080 lamports per byte example of October 2026, and getMinimumBalanceForRentExemption", "https://solana.com/developers/docs/core/rent"],
      ["SIMD-0436 — reduce lamports per byte to 3,480, the proposal behind the staged cuts", "https://github.com/solana-foundation/solana-improvement-documents/blob/main/proposals/0436-reduce-rent-exempt-minimum-by-2x.md"],
      ["Solana JSON-RPC — getMinimumBalanceForRentExemption: the live minimum for a given account size", "https://solana.com/docs/rpc/http/getminimumbalanceforrentexemption"],
      ["AutoCat — Lamports, SOL & Rent-Exempt Balance Calculator (the tool this page links)", "https://autocatsol.com/dev/lamports-rent.html"]
    ],
    finePrint: "The documentation was read on 12 December 2026 and prints 5,080 lamports per byte as of October 2026; the mainnet rate quoted here was measured by this site's own calculator on 10 December 2026 from getMinimumBalanceForRentExemption for a 165-byte account. The rate is a network parameter and moves through feature activation, so ask the RPC before moving money."
  }
];

module.exports = { SIXTH_B };
