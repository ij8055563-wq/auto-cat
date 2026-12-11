/* =====================================================================
   /alternatives/ batch nine, part two — five more jobs:

     · SOL in lamports, exactly and without rounding
     · what compute unit limit to set, and what a loose one costs
     · a 50-minute focus block with a 50/10 break
     · rent split between roommates, rounded to cash
     · the largest trade that stays inside a slippage tolerance

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the vendor pages named in each sources block:
   ChainMaths (free, no sign-up, exact integer maths, the 5,000-lamport
   base fee) and Builderz (no sign-up, lamports as the source of truth,
   ?lamports= and ?sol= share links, 890,880 lamports for a 0-byte
   account); Solana's compute budget docs (200,000 CUs per non-builtin
   instruction, 1,400,000 per transaction, 50,000,000 per block at 200 ms
   slots, simulate then add 10%, the priority fee charged on the requested
   limit) and Helius pricing (Free: 1M credits, 10 requests a second);
   TomatoTimers (free, no sign-up, no premium tier, custom intervals,
   ambience) and Pomofocus (free basic; Premium adds projects, yearly
   reports, CSV download, more than three templates and no ads);
   FairTally (free calculator, 2 to 10 people, equal, income or custom
   ratios, no analytics or third-party scripts) and Splitwise (an account
   per person, Pro for unlimited expenses); Jupiter's Swap API (x-api-key,
   slippageBps default 50, priceImpactPct in the quote) and DexScreener's
   pairs API (no key, 300 requests a minute, liquidity.usd).
   ===================================================================== */
"use strict";

const NINTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "sol-to-lamports",
    key: "ChainMaths & Builderz",
    title: "SOL to Lamports Converter — Exact, Nine Decimals, No Rounding",
    desc: "Turn SOL into lamports or lamports into SOL with integer maths, and add a dollar line at a price you type — beside ChainMaths and Builderz, which both convert in the browser and print the base fee.",
    keywords: "sol to lamports, convert sol to lamports, 1 sol in lamports, lamports to usd, sol nine decimals, solana smallest unit",
    eyebrow: "Alternatives · Lamports",
    h1: "One SOL is a billion lamports — and nine zeros are easy to lose",
    lede: "Solana keeps every balance, fee and rent deposit as a whole number of lamports, and a lamport is 0.000000001 SOL. That is why a wallet shows 2.5 SOL and an RPC call returns 2500000000, and why moving the decimal point by hand is the most common way to send a hundredth of what you meant. ChainMaths converts both ways with integer maths, says so, and lists the base fee of 5,000 lamports against it. Builderz does the same, treats the lamport count as the source of truth, and lets a conversion be shared in the URL. AutoCat's lamports page converts in both directions, adds a dollar line at a price you type rather than one fetched for you, and pairs the same number with the rent-exempt deposit an account of a given size has to hold.",
    badges: ["Both directions", "Integer maths", "Price typed, never fetched"],
    verdictHead: "Both converters are honest about the arithmetic. The difference is what else is on the page.",
    verdict: [
      "<b>ChainMaths</b> is the clear one: a box in each unit, exact integer maths, a typed SOL price for the dollar line, and a table of the amounts people actually meet — 5,000 lamports for a signature, 1,000,000 for 0.001 SOL. It also warns about the unit that catches developers: micro-lamports, where priority prices live and one lamport is a million of them.",
      "<b>Builderz</b> goes one step further with the priority fee: a micro-lamports-per-compute-unit box beside the conversion, a rent row for a 0-byte account at the documented rate, and a share link that carries the amount. Its page states a review date, which is a small thing that says a lot.",
      "<b>AutoCat</b> keeps the price as something you type — a dollar figure from a feed is a guess about a different second — and puts the conversion next to the rent-exempt deposit, because “how much must this account hold” is the question the lamport count is usually for."
    ],
    cols: ["ChainMaths", "Builderz", "AutoCat lamports calculator"],
    rows: [
      ["What it converts", "Lamports and SOL, both ways", "Lamports, SOL and a dollar line", "Lamports, SOL and USD, both directions"],
      ["The maths", "Exact integer maths, no floating point", "Lamports are the source of truth; SOL is built from the integer", "Whole lamports, nine decimals of SOL"],
      ["The rate used", "1 SOL = 1,000,000,000 lamports", "The same constant, stated at the top", "The same constant, and a price only if you type one"],
      ["SOL price", "Optional, typed by you", "Fetched live where the feed answers", "Typed by you — never fetched"],
      ["Base fee reference", "5,000 lamports per signature", "5,000 lamports, in the common amounts", "—"],
      ["Rent deposit", "Common amounts only", "890,880 lamports for a 0-byte account at the documented rate", "Any account size at the network rate"],
      ["Share a conversion", "—", "?lamports= or ?sol= in the URL", "No — nothing is stored"],
      ["Account or sign-up", "Not required", "Not required", "Never asked"],
      ["Where your numbers go", "Your browser", "Your browser, plus a price feed", "Your tab — nothing sent"],
      ["Works with the network off", "—", "No — the price feed needs a network", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where ChainMaths and Builderz are still the better tool",
    strength: [
      "Both pages do the one thing a converter must do and say how: integer arithmetic, no binary floating point, and a warning that 0.1 + 0.2 is not 0.3 in JavaScript. If you are about to build a transaction, that explanation is the part worth reading, because the bug it prevents is one that only shows up at nine decimals.",
      "Builderz carries the priority-fee side that most converters leave out: micro-lamports per compute unit, the multiplication, the round-up to a whole lamport — the arithmetic behind a fee that looks like a rounding error until a busy block makes it the largest line on the transaction. A share link that reproduces the conversion is a small convenience that makes a support message possible."
    ],
    limitsHead: "Where the conversion is not the whole answer",
    limits: [
      "A converted number is only as good as the price behind it. Builderz fetches a SOL price and says the USD box is empty if the feed fails; that is honest, and it is still a price from one source at one moment. AutoCat's page takes the number from you, which is worse for a quick look and better for a calculation you have to defend — the dollar figure is only ever as current as what you typed.",
      "The other gap is what the number is for. Lamports matter because an account needs a rent-exempt minimum and a transaction needs a fee; a converter that stops at the conversion leaves you to work out (128 + data bytes) × the rate yourself. That formula is on the rent page here, at the network rate of the day, which is the number that actually decides whether a new account can be funded."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The converter and the rent maths it usually leads to.",
    tools: [
      ["Lamports, SOL & Rent-Exempt Calculator", "Convert both ways, add a dollar line, and work out the deposit an account of any size must hold.", "Open /dev/lamports-rent.html"],
      ["Priority Fee & Compute Unit Calculator", "The micro-lamport side of the same unit: limit × price, plus the base fee, in lamports and dollars.", "Open /dev/priority-fee.html"],
      ["Base58 ⇄ Hex ⇄ Bytes", "When the amount is attached to an account: convert the address beside it.", "Open /dev/base58.html"],
      ["Slippage Calculator", "What it costs to turn the balance into something else, before the trade.", "Open /dev/slippage-calculator.html"]
    ],
    stepsHead: "A conversion in three steps",
    steps: [
      ["Type the amount in either unit", "Lamports in, SOL out, or the other way. The conversion is integer arithmetic on whole lamports, so 0.1 SOL is exactly 100,000,000 rather than 99,999,999.9999."],
      ["Add a price if you want a dollar line", "The SOL price is a field, not a feed. Type the number you are working to and the dollar value follows; leave it empty and the page stays in SOL."],
      ["Take the rent form with it", "Account data size in bytes, and the page prints the rent-exempt deposit at the network rate — the figure an account has to hold before it can exist, which is what a lamport balance is often being checked against."]
    ],
    stripTitle: "autocat · lamports · what leaves the tab",
    strip: [
      ["Amount sent anywhere", "0", "ok"],
      ["SOL price", "typed, never fetched", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Rounding", "whole lamports, exact", "ok"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Lamports and SOL: questions",
    faq: [
      ["How many lamports are in one SOL?", "Exactly 1,000,000,000. It is a fixed ratio, not a rate — the lamport is the smallest unit and SOL is the display unit, the way cents relate to dollars. Every SDK has the constant, usually called LAMPORTS_PER_SOL."],
      ["Why does my wallet show a different number from the RPC?", "The RPC returns lamports as a whole number and the wallet divides by a billion for display. If the two disagree after that, look for a pending transaction or a token account whose rent is reserved — an empty token account still holds lamports, and closing it returns them."],
      ["What is a micro-lamport?", "One millionth of a lamport, used only for priority-fee pricing per compute unit. A price of 10,000 micro-lamports per unit on a 200,000-unit limit is 2,000 lamports. Entering a price in lamports where micro-lamports are expected makes the fee a million times too large, which is the mistake the unit exists to cause."],
      ["Does converting SOL to lamports lose precision?", "Not when it is done in integer maths. In floating point, 0.1 + 0.2 is not 0.3, and a balance that has been through a float can be a lamport off — which is a rejected transaction when the amount has to be exact. The page works in whole lamports for that reason."],
      ["What is the rent-exempt minimum for a new account?", "It depends on how many bytes the account stores: (128 + data bytes) × the lamports-per-byte rate. At 2,575 lamports per byte — the mainnet rate this site read on 10 December 2026 — a 0-byte account needs 329,600 lamports, and a 165-byte token account needs about 754,000. The rent calculator above does the arithmetic for any size."],
      ["Is the dollar value my balance?", "Only at the price you typed. This page never fetches a price, so the dollar line is a conversion of a number you supplied, not a quote. That is deliberate for anything that has to be written down; for a live figure, use a wallet or an explorer."]
    ],
    sources: [
      ["ChainMaths — Lamports to SOL converter: free, no sign-up, exact integer maths, the 5,000-lamport base fee", "https://chainmaths.com/tools/lamports-to-sol-converter/"],
      ["Builderz — Lamports to SOL converter: no sign-up, lamports as the source of truth, share links, 890,880 lamports for a 0-byte account", "https://builderz.dev/tools/lamports-to-sol"],
      ["Solana docs — fees: 5,000 lamports per signature and the priority fee formula", "https://solana.com/docs/core/fees"],
      ["AutoCat — Lamports, SOL & Rent-Exempt Balance Calculator (the tool this page links)", "https://autocatsol.com/dev/lamports-rent.html"]
    ],
    finePrint: "Both converter pages were read on 12 December 2026. 1 SOL = 1,000,000,000 lamports is a protocol constant rather than a vendor figure, and the 5,000-lamport base fee is the one Solana's own fee documentation prints. AutoCat's column describes the lamports calculator on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "compute-unit-limit",
    key: "Solana docs & Helius",
    title: "Solana Compute Unit Limit — What to Set, and What It Costs",
    desc: "The 200,000 CU default per instruction, the 1,400,000 cap per transaction, and what an over-set limit costs in priority fee — beside Solana's own docs and Helius's fee API.",
    keywords: "compute unit limit calculator, setcomputeunitlimit, solana compute budget instructions, default 200000 compute units, max compute units per transaction, solana priority fee cost",
    eyebrow: "Alternatives · Compute units",
    h1: "A compute unit limit is a budget you pay for, used or not",
    lede: "A Solana transaction requests a compute unit limit, and the priority fee is charged on the limit you asked for — not on what the transaction used. That one sentence is the difference between a fee of 5,000 lamports and one of 5,000 plus 14,000 for units that were never needed. Solana's compute budget documentation states the constants: 200,000 CUs per non-builtin instruction by default, 1,400,000 per transaction at most, 50,000,000 per block at 200 ms slots, and a recommended method of simulating the transaction then adding a 10% margin. Helius's free plan will estimate a fee for you through its API, 1M credits a month. AutoCat's priority fee calculator takes the number you are considering and shows what it costs, including the row for a limit that was set too generously.",
    badges: ["Limit × price", "Unused units priced", "No API key"],
    verdictHead: "The docs tell you the rule, an API gives you a number. Somebody still has to choose the limit.",
    verdict: [
      "<b>Solana's docs</b> are the source: the default per instruction, the per-transaction cap, the block budget, the four ComputeBudget instructions and their constraints, and the method — simulate, then add 10%. If you are writing the transaction, this is the page that decides the number, and it is free and needs no key.",
      "<b>Helius</b> is the shortcut for the other half: a Priority Fee API that estimates what a transaction should pay right now, one credit a call on a free plan of 1M credits a month at 10 requests a second. It is a good answer to “what is the market paying”, which is not the same question as “what should my limit be”.",
      "<b>AutoCat</b> answers the question both of them leave you: given a limit and a price, what does the transaction cost in lamports, in SOL and in dollars, and what does the gap between the limit and the units actually used cost on top."
    ],
    cols: ["Solana docs", "Helius (free plan)", "AutoCat fee calculator"],
    rows: [
      ["What it gives you", "The constants, the instructions and the method", "An API that estimates a fee for a transaction", "The fee for the limit and price you choose"],
      ["Default per instruction", "200,000 CUs for a non-builtin instruction", "—", "Presets from 450 to 1,400,000"],
      ["Cap per transaction", "1,400,000 CUs", "—", "1,400,000 in the preset list"],
      ["Builtin instruction default", "3,000 CUs, per SIMD-0170", "—", "—"],
      ["Unused units", "The priority fee is charged on the requested limit, not on usage", "—", "A row prices what a loose limit costs"],
      ["Method", "Simulate, then add a 10% margin", "Priority Fee API, 1 credit a call", "Type limit and price, read the total"],
      ["Block budget", "50,000,000 CUs per block at 200 ms slots", "—", "—"],
      ["Free allowance", "Docs are free to read", "1M credits a month, 10 requests a second", "No counter"],
      ["Key or account", "None", "API key", "Never asked"],
      ["Where your numbers go", "—", "Their API", "Your tab — nothing sent"],
      ["Works with the network off", "Only if the page is cached", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where the docs and Helius are still the better tool",
    strength: [
      "The documentation is the only place that tells you what the runtime will actually do: how the default limit is assembled from builtin and non-builtin instructions, that only one of each ComputeBudget instruction is allowed and a duplicate fails the whole transaction, the heap-frame and loaded-account limits, and the block budget that decides whether a transaction fits at all. A calculator cannot teach that, and it should not try.",
      "Helius is the live half. What a transaction should pay depends on the block it lands in, and an estimate built from recent fees is better than a number typed from memory. One credit a call against a million a month is a real free tier for a small app, and the same account gives you an RPC endpoint that will simulate the transaction you are trying to size."
    ],
    limitsHead: "Where a fee estimate still leaves you choosing",
    limits: [
      "An estimate tells you what to pay; it does not tell you what limit to set, and the limit is where the money leaks. The docs recommend simulating and adding 10%, which requires a simulation, which requires a client and an RPC — three steps that a page in a browser cannot do for you. What the page here can do is show the cost of the limit you are about to set, including the part that buys nothing.",
      "The other limit is the network's, not yours. A limit of 1,400,000 is allowed on every transaction and will still fail to land if the block is full, and a priority fee that is generous today can be ordinary tomorrow. Neither the docs nor an API can decide what a transaction is worth to you — that is a budget question, and the calculator exists to put a dollar figure on it before you sign."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The fee maths, plus the two unit conversions around it.",
    tools: [
      ["Priority Fee & Compute Unit Calculator", "Limit × price in microlamports, the 5,000-lamport base fee, the total in lamports, SOL and dollars, and a back-solve for a budget.", "Open /dev/priority-fee.html"],
      ["Lamports & Rent", "The same lamports in SOL and dollars, and the rent an account has to hold.", "Open /dev/lamports-rent.html"],
      ["Slippage Calculator", "What the trade this transaction is for costs in the pool, on the other side of the fee.", "Open /dev/slippage-calculator.html"],
      ["Base58 ⇄ Hex ⇄ Bytes", "Read the program or account address in the transaction as bytes, without a wallet.", "Open /dev/base58.html"]
    ],
    stepsHead: "Setting a limit in three steps",
    steps: [
      ["Start from the default, not from the maximum", "200,000 CUs covers one ordinary instruction; add 200,000 per additional non-builtin instruction and 3,000 per builtin. Type that into the limit field rather than 1,400,000, and the fee line will show the difference immediately."],
      ["Price it before you choose", "Enter the price per CU in micro-lamports and the page multiplies and rounds up to whole lamports, adds the 5,000-lamport base fee per signature, and prints the total in SOL and at the dollar price you typed."],
      ["Then tighten it", "The page's unused-units row puts a number on the gap between the limit and a realistic usage. A limit that is 3× what the transaction needs is not a safety margin; it is a tip to the validator, paid every time."]
    ],
    stripTitle: "autocat · compute unit limit · what leaves the tab",
    strip: [
      ["Numbers sent anywhere", "0", "ok"],
      ["API key or account", "not asked", "ok"],
      ["SOL price", "typed, never fetched", "ok"],
      ["Unused units", "priced on the page", ""],
      ["Simulation", "not offered — the docs' method", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Compute units and priority fees: questions",
    faq: [
      ["What happens if I set the limit too low?", "The transaction runs out of compute and fails — the error is a compute-budget exceeded failure, and the fee is still paid. That is why the method is simulate, then add a margin: the limit has to cover the worst path through the program, not the average one."],
      ["If I set it too high, is the fee higher?", "Yes. The priority fee is ceil(unit price × unit limit ÷ 1,000,000) lamports, so it is linear in the limit you request, not in what the transaction uses. A limit of 1,400,000 at 10,000 micro-lamports is 14,000 lamports; the same transaction at a 200,000 limit is 2,000."],
      ["Is the base fee affected by the limit?", "No. The base fee is 5,000 lamports per signature, whatever the compute limit, and since SIMD-0096 the priority fee goes to the validator rather than being half burned. The limit only moves the priority part."],
      ["Where does the 200 ms slot come from?", "SIMD-0286 raised the block limits and mainnet runs 200 ms slots, which is why the block budget is 50,000,000 compute units rather than the 100,000,000 the docs record at the original 400 ms slot time. If you are budgeting a bundle or a block, the per-block number matters more than the per-transaction one."],
      ["Can I compute the fee without an API key?", "Yes — the arithmetic is public and small: limit × price ÷ 1,000,000, rounded up, plus 5,000 per signature. What an API adds is the current price the market is paying, which is an estimate, not a requirement. The page here does the arithmetic with a price you supply."],
      ["What is v1 and why do ComputeBudget instructions not apply?", "In the v1 transaction format the limits and the priority fee are set in the message config, and ComputeBudget instructions execute as no-ops that still cost 150 CUs and an instruction slot. A calculator that models the legacy and v0 behaviour will be wrong for v1 by the slot the no-op takes."]
    ],
    sources: [
      ["Solana docs — Compute Budget: 200,000 CU default, 1,400,000 cap, the simulate-then-add-10% method, and 50,000,000 CU per block", "https://solana.com/docs/core/fees/compute-budget"],
      ["Solana docs — Fees: the 5,000-lamport base fee and the priority fee formula", "https://solana.com/docs/core/fees"],
      ["Helius — pricing: Free plan with 1M credits a month and 10 requests a second", "https://www.helius.dev/pricing"],
      ["AutoCat — Priority Fee & Compute Unit Calculator (the tool this page links)", "https://autocatsol.com/dev/priority-fee.html"]
    ],
    finePrint: "The constants and the method were read from Solana's documentation on 12 December 2026, and Helius's plan limits from its pricing page the same day. Protocol constants change through SIMDs — the block budget already has — so check the page before relying on a number in production. AutoCat's column describes the fee calculator on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fifty-minute-timer",
    key: "TomatoTimers & Pomofocus",
    title: "50 Minute Timer — a 50/10 Study Block That Keeps Running",
    desc: "A 50-minute focus block with a 10-minute break, lengths you can set for any phase, and a task list — beside TomatoTimers and Pomofocus, and with no account, no sync and no app.",
    keywords: "50 minute timer, 50 10 study timer, study timer with breaks, 50 minute pomodoro, exam revision timer, timer with task list",
    eyebrow: "Alternatives · 50-minute timer",
    h1: "Fifty minutes on, ten off — the block that fits a chapter, not a sprint",
    lede: "The 25-minute pomodoro is the famous one, and it is the wrong length for a lot of work: a chapter, a past paper, a debugging session that only gets going in the second quarter of an hour. The 50/10 rhythm is the usual answer, and it is a setting rather than a different app. TomatoTimers makes the intervals adjustable and says it is free with no premium tier; Pomofocus adjusts them in its settings and keeps its premium features — projects, yearly reports, CSV downloads, more than three templates — behind a paid plan. AutoCat's timer takes any length from 1 to 180 minutes per phase, keeps a task list for the day, counts the blocks you finish, and generates its own beep, so the page works with the network off.",
    badges: ["1 to 180 minutes", "50/10 in one field", "Offline after load"],
    verdictHead: "Any of the three can run a 50-minute block. The difference is what it keeps, and who it tells.",
    verdict: [
      "<b>TomatoTimers</b> is the most generous free product of the three: custom intervals, a task list, lofi ambience scenes, themes and keyboard shortcuts, with a page that states there is no premium tier. If you want a timer that feels good to sit in front of for three hours, this is the one.",
      "<b>Pomofocus</b> is the one with a real product behind the timer — templates, daily and weekly reports, a desktop app, even a webhook — and the free tier is honest about the line: projects, yearly reports, CSV export, more than three templates and no ads are the paid features.",
      "<b>AutoCat</b> is the smallest of the three on purpose: lengths, tasks, today's count and a beep, with no account, no sync and nothing stored. A 50-minute block that survives a reload is the whole feature list, and nothing leaves the tab."
    ],
    cols: ["TomatoTimers", "Pomofocus (free)", "AutoCat pomodoro timer"],
    rows: [
      ["Focus and break lengths", "Adjustable in the custom timer", "Custom settings for each phase", "1 to 180 minutes for focus, short and long break"],
      ["A 50/10 block", "Set it in the custom timer", "Set it in settings", "Type 50 and 10; the next block takes it"],
      ["Long break every N", "The classic cycle, looped", "Settings", "Your choice of block interval"],
      ["Task list", "Yes, a checklist", "Yes, with saved templates", "Yes, one task per block"],
      ["Reports", "—", "Daily, weekly and monthly; yearly, projects and CSV are Premium", "Today's blocks and minutes only"],
      ["Sounds", "Lofi ambience scenes", "Alarm and background sounds", "A beep generated in the page, mutable"],
      ["Account", "Not required", "Not required to run a timer; needed for mobile alarms and sync", "Never asked"],
      ["Free tier", "Free with no premium tier — the page's own words", "Free; Premium adds projects, yearly reports, CSV, more than 3 templates and no ads", "$0, no counter"],
      ["Where your list lives", "Their page", "Their page, or your account", "Your tab — nothing sent"],
      ["Works with the network off", "—", "—", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where TomatoTimers and Pomofocus are still the better tool",
    strength: [
      "Study is a mood as much as a clock, and TomatoTimers has built the mood: rain, cafe, campfire and ocean ambience, seasonal themes, a duck, and keyboard shortcuts so the mouse can stay out of it. None of that makes a block more productive, and all of it makes a block easier to start — which is the actual problem a timer solves.",
      "Pomofocus has the records. Daily, weekly and monthly reports, a desktop app, and — behind the paid plan — projects, yearly hours and a CSV of the whole history. If the question is “how much did I study this term”, a page that stores nothing cannot answer it, and that is precisely the trade the free tier makes."
    ],
    limitsHead: "What a study timer should not collect",
    limits: [
      "A task list is a description of your work: “draft the resignation letter”, “revise chapter 4, the part I failed”. Storing it on someone's server is not a dramatic risk, but it is a retention policy on the contents of your day, and the page that stores nothing has nothing to leak or to migrate. AutoCat's list lives in the tab and survives a reload; close the tab and it is gone, which is the trade.",
      "The other limit is the length itself. A 50-minute block is not a magic number: research on focus is about the task, not the clock, and a block that is too long for the work invites a scroll instead of a break. The setting is the feature — this page lets any phase be anything from 1 to 180 minutes, so 90/20 and 25/5 sit on the same screen."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "One timer, one task list, today's count — and no account to keep.",
    tools: [
      ["Pomodoro Timer", "Any block length, tasks that survive a reload, today's finished count, and a beep the page generates itself.", "Open /dev/pomodoro-timer.html"],
      ["Date Calculator", "Ten days to the exam, counted in days rather than pomodoros.", "Open /dev/date-calculator.html"],
      ["Compound Interest Calculator", "The other time-block calculation: what a monthly deposit becomes over the years.", "Open /dev/compound-interest-calculator.html"],
      ["Time Zone Converter", "When the study group is in another time zone and 50 minutes has to line up.", "Open /dev/timezone-converter.html"]
    ],
    stepsHead: "A 50/10 block in three steps",
    steps: [
      ["Set the lengths before you start", "Focus 50, short break 10, long break 20 if you take one every two blocks. The page applies new lengths to the next block, so a running or paused block is never cut short by a settings change."],
      ["Put one task in the list", "One task per block: the chapter, the paper, the bug. The task stays ticked when the block ends, and the day's count and minutes go up by the block you actually finished."],
      ["Let the beep do the timing", "The sound is generated in the browser, not downloaded, so the page keeps working with the network off — and there is nothing to sign in to when the laptop wakes up mid-block."]
    ],
    stripTitle: "autocat · 50-minute timer · what leaves the tab",
    strip: [
      ["Task list sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Stored between visits", "the task list, in the tab", ""],
      ["Sound", "generated in the page", "ok"],
      ["Reports", "today only — nothing kept", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "A 50-minute timer: questions",
    faq: [
      ["Why 50 minutes instead of 25?", "Because a 25-minute block barely covers the warm-up on some work. A chapter, a past paper or a debugging session usually needs a longer uninterrupted run, and the 50/10 rhythm gives one with a break long enough to stand up. The length is a preference; the point is that it is not fixed."],
      ["Should I use a long break after two blocks or four?", "The classic pomodoro puts the long break after four 25-minute blocks, which is about the same amount of work as two 50-minute ones. If you run 50/10, a longer break every two blocks reproduces the original rhythm; every four is a slower day by choice."],
      ["Does the timer keep running if I switch tabs?", "A browser throttles background timers, so a page counting down in a hidden tab can drift. Keep it visible, or rely on the block's end time rather than on the tick — this page keeps a paused block's remaining time and progress, so coming back to a tab does not restart anything."],
      ["Is the task list saved?", "In the tab, so it survives a reload and a temporary loss of the page; it is not sent to a server and it is not synced to another device. Closing the tab ends it, which is the price of a list that never sits on someone else's disk."],
      ["What about ambient sound?", "This page generates a short beep for the end of a block and nothing else — no music, no rain. TomatoTimers and Pomofocus both have ambience, and for a long session that may be the reason to pick one of them."],
      ["Can a timer help with exam revision?", "It helps with starting, which is most of the difficulty. What it cannot do is choose what to revise: a task list of six topics and two blocks before lunch is a plan, and the timer is only the metronome. The date calculator linked above will tell you how many days there are left."]
    ],
    sources: [
      ["TomatoTimers — free pomodoro timer: no sign-up, no premium tier, custom intervals and ambience", "https://www.tomatotimers.com/"],
      ["Pomofocus — the free timer, and the Premium feature list: projects, yearly reports, CSV, more than three templates", "https://pomofocus.io/"],
      ["AutoCat — Pomodoro Timer (the tool this page links)", "https://autocatsol.com/dev/pomodoro-timer.html"]
    ],
    finePrint: "Both timer pages were read on 12 December 2026, and the feature split is the one they print: TomatoTimers states there is no premium tier, and Pomofocus lists its Premium features beside the free timer. Neither publishes a session cap. AutoCat's column describes the timer on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rent-split-calculator",
    key: "FairTally & Splitwise",
    title: "Split Rent Between Roommates — Even Share, Rounded to Cash",
    desc: "Divide the rent by the people in the flat, round each share up to a note people actually carry, and see the surplus — beside FairTally's income and custom splits and Splitwise's balances.",
    keywords: "split rent calculator, rent split between roommates, divide rent evenly, rent per person, shared house rent calculator, split bills with roommates",
    eyebrow: "Alternatives · Rent split",
    h1: "Rent divided by three — and the rounding nobody agrees on",
    lede: "Rent is the bill that gets split every month, and the hard part is rarely the division: it is the residue. $2,400 between three people is $800 each, and 1,000,000 won between three is 333,333 with one won left over, which is the kind of number that starts a group-chat argument. FairTally splits a household cost equally, by income or by custom ratios for two to ten people and says the numbers never leave the tab. Splitwise tracks who paid what across a month and settles the balances, with an account each. AutoCat's tip and bill split page is the smallest version: one amount, up to fifty people, every share rounded up to a whole currency unit, and a line showing exactly how much the rounding adds on top.",
    badges: ["Even split", "Rounded to cash", "Surplus shown"],
    verdictHead: "One page splits a number fairly, one keeps the ledger. The one that rounds to cash is the one you can collect.",
    verdict: [
      "<b>FairTally</b> is the fairer of the two when incomes differ: equal, income-based or custom ratios, two to ten people, shares rounded to cents while the total is preserved, and a page that states it has no analytics or third-party scripts. For a flat where one person earns twice another, this is the right page.",
      "<b>Splitwise</b> is the ledger rather than the calculator: who paid which bill, what each person's share was, and who owes whom at the end of the month — with equal, unequal, percent and share-based splits, and Pro for unlimited expenses and receipt scanning. It needs an account for each person, which is the price of a shared record.",
      "<b>AutoCat</b> is the cash version: one amount, the number of people, and each share rounded up to a $1, $5, $10 or 100-unit note, with the surplus printed. It does not split by income or room size — it splits what is owed into amounts people can actually hand over."
    ],
    cols: ["FairTally calculator", "Splitwise", "AutoCat tip & bill split"],
    rows: [
      ["Ways to split", "Equal, by income, or custom ratios", "Equal or unequal, by percent or by shares", "Equal — one amount, N people"],
      ["How many people", "2 to 10", "Groups of any size", "Up to 50"],
      ["That last cent", "Shares rounded to cents, the total preserved", "Balances kept to the cent", "Every share rounded up to 1, 5, 10 or 100 of the currency"],
      ["What you leave with", "Each share and a copied summary", "Balances, who owes whom, settle up", "Each share, plus the surplus the rounding leaves"],
      ["Utilities on top", "One shared cost total", "Each expense entered separately", "Add them into the bill, or split them as a second line"],
      ["Account", "Not required for the calculator; the app has a 14-day trial", "One per person", "Never asked"],
      ["Scripts on the page", "None — its page says no analytics and no third-party scripts", "—", "Ad and analytics tags only"],
      ["Monthly repeat", "Re-type or copy the split", "Recurring expenses", "Re-type; nothing is stored"],
      ["Where the numbers go", "Your tab", "Their servers", "Your tab — nothing sent"],
      ["Works with the network off", "—", "Offline mode, per its feature list", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where FairTally and Splitwise are still the better tool",
    strength: [
      "Rent is not always split equally, and pretending otherwise is how the argument starts. FairTally does income-based and custom ratios in the browser, shows each person's percentage, and states the assumption its suggestion makes — take-home income, same month, same convention — which is the part people skip. A 3:2 ratio for 60% and 40% is on the page as an example, and it is the right shape for a couple sharing with a friend.",
      "Splitwise is the only one of the three that remembers. A month of shopping, a plumber, the deposit and the rent itself become a balance per person, and the settle-up feature tells you who transfers what to whom. That is a different job from splitting one number, and it is why the account is worth it for a shared flat."
    ],
    limitsHead: "Where a split stops being arithmetic",
    limits: [
      "Room size is the split nobody's calculator quite does. A larger bedroom, an en-suite, a parking space and a balcony are worth different amounts, and the fair version is a negotiation with a number attached, not an even division. FairTally's page says plainly that it does not price bedrooms by size or amenities; if that is the split, agree the weights and use the custom ratio.",
      "And then there is cash. A third of 1,000,000 won is 333,333.33, and nobody hands over that. Rounding up to 340,000 collects 1,020,000 on a 1,000,000 rent — a 20,000 surplus that has to go somewhere. AutoCat prints it rather than hiding it, because a split that does not say where the leftover went is a split someone will question next month."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The split, the rounding, and the surplus in one card.",
    tools: [
      ["Tip & Bill Split", "One amount, up to 50 people, each share rounded up to a note, and the surplus printed beside it.", "Open /dev/tip-split-calculator.html"],
      ["Percentage Calculator", "When the split is a ratio rather than even: what 60% of the rent is, and what 3:2 works out to.", "Open /dev/percentage-calculator.html"],
      ["Date Calculator", "What a share costs per day, or how many days into the month the rent is due.", "Open /dev/date-calculator.html"],
      ["Loan Calculator", "When the rent is a mortgage and the split has interest in it.", "Open /dev/loan-calculator.html"]
    ],
    stepsHead: "An even split in three steps",
    steps: [
      ["Put the rent in the bill field", "Tax and tip stay at zero unless there is a service charge or a utilities line you want to add. The page takes the total, not the subtotal, so enter what has to be collected."],
      ["Set the people and the rounding", "People is up to 50; the rounding step is 1, 5, 10 or 100 of the currency — a whole dollar, a 100-won coin, whatever people actually carry. Every share rounds up, so the table never collects less than the bill."],
      ["Read the surplus", "The difference between the rounded total and the bill is printed, not absorbed. That is the number to put in the kitty, or to leave with whoever pays the landlord."]
    ],
    stripTitle: "autocat · rent split · what leaves the tab",
    strip: [
      ["Rent and names sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Rounding surplus", "printed on the page", "ok"],
      ["Split by income or room size", "not offered — even split only", "off"],
      ["Stored between visits", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Splitting rent: questions",
    faq: [
      ["How do you split rent fairly between roommates?", "Evenly is fair when the rooms and the incomes are similar. When they are not, the two defensible methods are by room size — the shared areas split equally, the rest by bedroom square footage — and by income, where each person pays the same percentage of what they earn. FairTally does both and this page links it; a written agreement is worth more than either calculation."],
      ["What do I do with the leftover won?", "Round every share up and put the surplus in a house fund, or leave it with whoever pays the landlord as the cost of collecting. What matters is that it is named. A split that comes to 1,020,000 on a 1,000,000 rent and does not say where the 20,000 went is the version people argue about."],
      ["Should utilities be split the same way?", "Not necessarily. Water and internet are per-flat; electricity rises with use, and a person who works from home uses more. Many flats split fixed costs evenly and usage costs by head or by agreement. This page can add utilities to the bill or split them as a second line."],
      ["Is it safe to type the rent and names into an online calculator?", "Type amounts, not names, and check where the page sends them. This page makes no request — the network panel shows nothing while you type. FairTally's page states it has no analytics or third-party scripts; Splitwise is a service that stores the balances on purpose, which is a different bargain and a fair one for a shared ledger."],
      ["Does a split need to be in writing?", "If one name is on the lease, yes — the person on the lease owes the landlord the whole rent whatever the flat agreed. A short written split, even in a group chat, is what makes the arrangement collectable between the roommates. None of these pages creates that record; Splitwise is the closest, because it keeps a ledger."],
      ["What about a partner who stays over most nights?", "The usual answer is more of the utilities than of the rent, and it is a conversation rather than a formula. Adding somebody to the split changes everyone's share, so decide it before the month starts rather than after the bills arrive."]
    ],
    sources: [
      ["FairTally — rent and bill split calculator: free, no account, 2 to 10 people, equal, income or custom ratios, no third-party scripts", "https://www.fairtally.com/fair-split-calculator"],
      ["Splitwise — the feature list: equal or unequal splits, settle up, offline mode, and the Pro features", "https://www.splitwise.com/"],
      ["AutoCat — Tip & Bill Split Calculator (the tool this page links)", "https://autocatsol.com/dev/tip-split-calculator.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026. Neither prints a limit on the number of splits, and Splitwise's expense allowance was not stated on the page read, so no number is claimed for it. AutoCat's column describes the tip and bill split page on this site, which is free and needs no account."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "slippage-tolerance-calculator",
    key: "Jupiter & DexScreener",
    title: "Slippage Tolerance Calculator — the Largest Trade Inside 1%",
    desc: "Set a tolerance and a pool, and read the largest buy or sell that stays inside it, with the price impact and the dollars it costs — beside Jupiter's quote API and DexScreener's pool data.",
    keywords: "slippage tolerance calculator, largest trade before slippage, 1 percent slippage, how much can i buy without moving price, pool depth calculator, slippage setting",
    eyebrow: "Alternatives · Slippage tolerance",
    h1: "One percent is a rule until you work out what it lets you buy",
    lede: "A slippage tolerance is a setting people leave at 1% and then blame on the pool. It is really a budget: the most the price is allowed to move against the trade, which on a given pool is a size — about $759 into a $200,000 pool before the fee and the curve take more than 1%. Jupiter's quote API returns priceImpactPct for one size and one slippageBps setting, and you find the edge by quoting again with a bigger amount. DexScreener's pairs API gives you the pool's liquidity in dollars for free and no key. AutoCat's slippage page solves the size directly: put in the pool, the fee and the tolerance, and it prints the largest trade that stays inside the rule, with the dollars lost and the effective price per token.",
    badges: ["Largest trade inside 1%", "Buy and sell", "No wallet"],
    verdictHead: "One page quotes, one page prices the pool, and the setting is yours to choose.",
    verdict: [
      "<b>Jupiter</b> is where the trade happens: a quote returns priceImpactPct, a route and an otherAmountThreshold, with slippageBps defaulting to 50 — half a percent — and the transaction failing if the output breaks the threshold. To find the largest size you can quote again with more, which is accurate and one call per attempt.",
      "<b>DexScreener</b> is the pool's side of the same question: liquidity.usd, marketCap and fdv per pair, from an API that needs no key and allows 300 requests a minute on the pairs endpoint. It tells you how deep the water is; what a size does to the price is a curve calculation on top.",
      "<b>AutoCat</b> does that calculation. Liquidity, trade size, pool fee and your tolerance in; price impact, value received, the fee, the dollars lost and the effective price per token out — plus the largest trade that stays inside the tolerance, which is the number a tolerance setting actually means."
    ],
    cols: ["Jupiter Swap API", "DexScreener API", "AutoCat slippage calculator"],
    rows: [
      ["What it gives you", "A quote for one size, with priceImpactPct", "Pool liquidity, market cap and FDV per pair", "The impact of any size, and the largest size inside your tolerance"],
      ["Key or account", "x-api-key from the developer portal", "No key", "Never asked"],
      ["Rate limit", "—", "300 requests a minute on the pairs endpoint", "None"],
      ["Default tolerance", "slippageBps defaults to 50 — half a percent", "—", "Yours to type; 1% is the page's worked example"],
      ["Finding the largest trade", "Quote again, larger, until it breaks", "Read the pool's liquidity.usd", "Solved from the curve: about $759 into a $200,000 pool at 1%"],
      ["Pool fee", "Each route lists the pool and its fee", "—", "A field, 0.25% by default"],
      ["Both directions", "ExactIn and ExactOut", "—", "Buy and sell on one curve"],
      ["What it is for", "Executing the swap", "Watching the market", "Pricing the trade before either"],
      ["Where your numbers go", "Their API", "Their API", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"]
    ],
    strengthHead: "Where Jupiter and DexScreener are still the better tool",
    strength: [
      "A quote is the truth about a trade, and no calculator can replace it: Jupiter reads the actual pool state, splits the route across venues, and returns the amount that will land, not an estimate from a constant-product curve. If the question is “what will I get if I swap now”, that is the page — and the slippageBps on the quote is the same tolerance this calculator helps you choose.",
      "DexScreener answers “is there a pool at all” better than any calculator: liquidity, volume, market cap and FDV per pair, free, no key, and 300 requests a minute — enough to watch a launch all evening. A slippage estimate built on a liquidity figure that is stale or belongs to a different pair is worse than none, and the pairs endpoint is the way to get the right one."
    ],
    limitsHead: "Where a tolerance number misleads",
    limits: [
      "Price impact is not slippage. Impact is what your own size does to the curve; slippage is the difference between the quote and the fill, which includes other people's trades landing first, the fee, and the route changing. A 1% tolerance with a 0.8% impact leaves 0.2% for everything else, which on a busy pair is not much. The page prices the impact side because it is computable; the rest is the reason a tolerance exists.",
      "The curve is an assumption too. Constant product is close for a two-token AMM pool and wrong for a concentrated-liquidity pool, where the price moves slowly until it does not. The number here is a budget, not a promise — for the pool you are actually trading, quote it, and treat the calculator's figure as the size to test rather than the size to send."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The impact maths and the tolerance check, with the units around them.",
    tools: [
      ["Slippage & Price Impact Calculator", "Pool liquidity, size, fee and tolerance in; impact, value received, loss in dollars and the largest trade inside the rule out.", "Open /dev/slippage-calculator.html"],
      ["Priority Fee & Compute Unit Calculator", "The other cost of the same transaction: the fee that does not depend on the size.", "Open /dev/priority-fee.html"],
      ["FDV & Dilution", "What the pool's market cap says about the float, which decides how deep a pool can be.", "Open /dev/fdv-calculator.html"],
      ["Lamports & Rent", "The balance side: what is left in lamports after the trade and the fee.", "Open /dev/lamports-rent.html"]
    ],
    stepsHead: "A tolerance check in three steps",
    steps: [
      ["Put in the pool and the fee", "Liquidity is the whole pool counted both sides, the way a screener prints it; the quote half is half of that figure. The pool fee is a field — 0.25% is the page's default, and the fee is part of what your tolerance has to absorb."],
      ["Type the size, or read the largest", "Enter the dollars you mean to trade and the page prints the price impact, the value you receive at spot, the fee, the loss in dollars and the effective price per token. The tolerance box answers the reverse: the largest trade that stays inside your rule."],
      ["Compare it with a real quote", "Take that size to Jupiter and read priceImpactPct on the quote. If the two disagree, the pool depth or the curve is not what the page assumed — and the quote is the one that will execute."]
    ],
    stripTitle: "autocat · slippage · what leaves the tab",
    strip: [
      ["Pool and size sent anywhere", "0", "ok"],
      ["Wallet or key", "never asked", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Tolerance solved both ways", "size to impact, impact to size", "ok"],
      ["Live pool depth", "not fetched — you type it", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Slippage and price impact: questions",
    faq: [
      ["What does a 1% slippage tolerance actually allow?", "It caps how much worse than the quote the fill may be; past that the transaction reverts. On a constant-product pool with a 0.25% fee, a 1% tolerance is about a $759 trade into $200,000 of liquidity once the fee is counted. That is why the same setting is generous on one pool and impossible on another — the tolerance is a percentage, the size it buys is not."],
      ["Why does a big trade cost more than the percentage suggests?", "Because the price moves as the trade executes. Selling into a pool walks it down the curve, so the average fill is worse than the spot price at the start, and the loss grows roughly with the square of the size. Doubling the trade roughly quadruples the impact — that is the curve, not a fee."],
      ["Is low liquidity the same as high slippage?", "It is the cause of it. A $200,000 pool and a $20,000 pool take the same trade very differently: $1,000 is half a percent in the first and nearer 5% in the second, before the fee. Market cap is a poor guide here — FDV can look large while the tradable pool is thin."],
      ["Should I raise the tolerance to get the trade through?", "Raising it lets a worse price through, which is a choice to pay more, not a fix. If a trade keeps reverting, the size is too large for the pool or bots are moving ahead of it; splitting the order or accepting a smaller size usually costs less than widening the tolerance until it lands."],
      ["What is the difference between slippage and price impact?", "Impact is your own order moving the price; slippage is the gap between the quote and the fill, which includes impact, the fee, other trades and the route. A quote's priceImpactPct is the impact only — the tolerance has to cover the rest."],
      ["Does this page need my wallet?", "No, and it never asks for one. It is arithmetic on numbers you type: pool depth, size, fee, tolerance. A wallet is only needed where the trade is actually signed, which is Jupiter or your own client, not a calculator."]
    ],
    sources: [
      ["Jupiter — Swap API quote: x-api-key, slippageBps default 50, priceImpactPct and otherAmountThreshold in the response", "https://dev.jup.ag/docs/api/swap-api/quote"],
      ["DexScreener — API reference: pairs endpoint with liquidity.usd, fdv and marketCap, no key, 300 requests a minute", "https://docs.dexscreener.com/api/reference"],
      ["AutoCat — Slippage & Price Impact Calculator (the tool this page links)", "https://autocatsol.com/dev/slippage-calculator.html"]
    ],
    finePrint: "Jupiter's quote parameters and DexScreener's rate limit were read on 12 December 2026. The $759 figure is the example this site's calculator prints for a $200,000 pool, a 0.25% fee and a 1% tolerance; a real pool's answer depends on its curve and its depth at the moment you trade. AutoCat's column describes the calculator on this site, which is free, needs no account and holds no wallet."
  }
];

module.exports = { NINTH_B };
