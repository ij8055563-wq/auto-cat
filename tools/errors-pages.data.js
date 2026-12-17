/* =====================================================================
   Data for the /errors/ cluster: the sixty-five Solana error messages
   people search for most, each with what it means, why it happens and
   the fix.
   The first ten live in this file; the second ten (simulation, token
   accounts, confirmation, signing, lookup tables, invalid data, program
   runtime, unfunded accounts, program ids and Anchor seeds) live in
   tools/errors-pages.batch2.js; the third ten (wallet signing and
   sending, fees, created accounts, RPC timeouts, Anchor mut/signer/
   discriminator codes and Jito bundles) in tools/errors-pages.batch3.js;
   and the last twenty (runtime instruction errors, Token-2022 extensions,
   trading venues, RPC statuses, durable nonces, WalletNotReady, Anchor
   2019, CPI depth and privilege escalation) in tools/errors-pages.batch4.js;
   the last five of the original dictionary (custom code 0x1770 / 6000,
   Anchor account 3003, SPL Token 0x4 OwnerMismatch, ProgramAccountNotFound
   and web3.js unknown signer) in tools/errors-pages.batch5.js; and the ten
   developer messages (AlreadyProcessed, Anchor 101, ArithmeticOverflow,
   ReentrancyNotAllowed, AccountNotExecutable and the JSON-RPC codes -32601,
   -32602, -32004, -32011 and -32015) in tools/errors-pages.batch6.js;
   the five runtime-layer messages of batch 7; and the ten browser and
   developer messages the /dev/ tools answer (btoa Latin1, JSON from an
   HTML page, JWT malformed and invalid signature, base58, PDF header,
   cron fields, Failed to fetch, Can't resolve, hydration, EADDRINUSE)
   in tools/errors-pages.batch8.js; and the ten messages of batches 9 and
   10 (an empty or cut JSON body, a refused connection, the CORS check,
   the call stack, a property read on undefined, ENOENT, an invalid date,
   the OpenSSL 3 digest failure, the heap limit and a replaced chunk) in
   tools/errors-pages.batch9.js and batch10.js; and the ten that take the
   cluster to one hundred (ERR_MODULE_NOT_FOUND, ECONNRESET, ETIMEDOUT, 413,
   405, window is not defined, assignment to a constant, AbortError, an
   unexpected string in JSON and ERR_CERT_DATE_INVALID) in
   tools/errors-pages.batch11.js; and the ten that take the cluster to one
   hundred and twenty (EEXIST, EACCES, ENAMETOOLONG, ESRCH, EFBIG, ESPIPE,
   Python's UnicodeDecodeError and KeyError, SQLite's UNIQUE constraint and
   HTTP 431) in tools/errors-pages.batch13.js. All of them are merged into
   the same export.

   Shape of one entry (the builder validates every field):

     slug      file name under errors/
     code      the short label shown on chips and cards
     title     <title> (40–75 chars)
     desc      meta description (110–200 chars)
     keywords  meta keywords
     eyebrow   small line above the h1
     h1        the headline
     lede      the paragraph under the headline
     definition one sentence, also the page's "in plain words" box
     quick     { head, lines[4] } — the short answer card
     sections  [{ h2, blocks[] }] — at least five
     fix       { name, intro, steps[[label, text]] } — at least four
     tools     [[name, what it does, href]] × 4
     faq       [[question, answer]] × 4
     related   three or more slugs from this same file

   Rules kept in the copy: free public data only, no wallet, no promise of
   profit, no holder count, and every page says what its explanation cannot
   prove. The builder is tools/build-errors-pages.js.
   ===================================================================== */
"use strict";

const { ERRORS2 } = require("./errors-pages.batch2.js");
const { ERRORS3 } = require("./errors-pages.batch3.js");
const { ERRORS4 } = require("./errors-pages.batch4.js");
const { ERRORS5 } = require("./errors-pages.batch5.js");
const { ERRORS6 } = require("./errors-pages.batch6.js");
const { ERRORS7 } = require("./errors-pages.batch7.js");
const { ERRORS8 } = require("./errors-pages.batch8.js");
const { ERRORS9 } = require("./errors-pages.batch9.js");
const { ERRORS10 } = require("./errors-pages.batch10.js");
const { ERRORS11 } = require("./errors-pages.batch11.js");
const { ERRORS12 } = require("./errors-pages.batch12.js");
const { ERRORS13 } = require("./errors-pages.batch13.js");

const TODAY = "2026-12-10";
const MODIFIED = "2026-12-12";
const LAST_CHECKED = "12 December 2026";

const ERRORS = [

  /* ======================= 01 · 0x1 ======================= */
  {
    slug: "custom-program-error-0x1",
    code: "0x1",
    short: "Custom program error 0x1",
    title: "Custom Program Error 0x1 on Solana: Insufficient Funds Fix",
    desc: "What \"Custom program error: 0x1\" means on Solana — too few lamports or too few tokens, which program returned it, and the exact arithmetic that fixes it.",
    keywords: "custom program error 0x1, solana insufficient funds, phantom custom program error, solana transaction failed 0x1, spl token error 1, solana not enough sol for fee",
    eyebrow: "Error 01 · Instruction error",
    h1: "Custom program error: 0x1 — the amount does not fit",
    lede: "0x1 is the most common error message in Solana support threads, and it is also one of the few that is almost never a mystery. A program asked for a transfer and the account could not cover it: too few lamports for a SOL transfer plus the fee, or too few of the token for a token transfer. This page shows which program returned the 0x1, the three balances that have to line up, and the fix for each case.",
    definition: "Custom program error 0x1 is the instruction error code 1 returned by a Solana program. In the System Program it means the payer cannot cover the transfer plus the fee; in the SPL Token program it means the token account does not hold at least the requested amount.",
    quick: {
      head: "0x1 means the amount does not fit — in lamports or in tokens",
      lines: [
        "<b>What you see:</b> Phantom's \"Custom program error: 0x1\" or Solscan's <code>InstructionError [1, {Custom: 1}]</code>. The 1 is a code the program defines, not a Solana-wide number.",
        "<b>Which program failed</b> decides the meaning: System Program → lamports for the transfer plus the fee; SPL Token or Token-2022 → the token amount in the account.",
        "<b>Check in the right unit:</b> SOL for fees and rent, the token's own decimals for the amount. A balance of \"1,000\" tokens can be 0.001 of a mint with six decimals.",
        "<b>The fix is arithmetic, not a retry:</b> add SOL, lower the size by the fee and the rent-exempt floor, or move the tokens into the account the instruction actually debits."
      ]
    },
    sections: [
      {
        h2: "Where the 0x1 comes from",
        blocks: [
          { p: "A Solana instruction returns <code>Custom(n)</code> when the program itself decides something is wrong. The number is defined per program, so 0x1 in the System Program and 0x1 in the SPL Token program are two different complaints that happen to share a number. That is why the first useful step is not to search the message, but to read the program id in the error." },
          { table: {
            head: ["Program", "What code 1 means there", "Typical trigger"],
            rows: [
              ["System Program (1111…1111)", "Insufficient funds for instruction", "A SOL transfer or account creation whose amount plus fee exceeds the balance."],
              ["SPL Token (Tokenkeg…)", "InsufficientFunds", "A token transfer larger than the source token account's balance."],
              ["Token-2022 (TokenzQd…)", "InsufficientFunds, plus extension checks", "The same shortfall, often with a transfer fee taken out of the amount in flight."],
              ["Anchor-based program", "Rarely 1 — Anchor errors start at 6000", "Seeing a plain 1 usually means the token program under it failed, not the app."],
              ["Raydium / Jupiter router", "Vendor-specific enum", "A route that could not fill; a 0x1 here is usually a wrapped-SOL shortfall inside the route."]
            ]
          } },
          { p: "Wallets shorten the line. Phantom shows the message without the program, and the program id sits one tap away under \"View details\" or in the explorer link. Read it before changing anything." }
        ]
      },
      {
        h2: "The three balances that have to line up",
        blocks: [
          { p: "For a SOL-denominated instruction, the balance that matters is not your spendable-looking number. Three amounts compete for the same lamports: the transfer, the network fee, and — if the transaction creates an account — that account's rent-exempt minimum. A wallet that shows 0.010 SOL can still fail a 0.010 SOL transfer, because the fee and the rent floor come out of the same purse." },
          { ul: [
            "<b>Transfer amount</b> — what the instruction moves.",
            "<b>Fee</b> — 5,000 lamports per signature, plus a priority fee when the transaction sets one. A congested moment can raise this several times over.",
            "<b>Rent-exempt minimum</b> — 0.000754475 SOL for a 165-byte token account, 0.000329600 SOL for an empty system account. Creating an associated token account in the same transaction brings this cost along.",
            "<b>Existing rent you cannot spend</b> — every token account you own holds its own rent-exempt floor. Those lamports show in some balances but cannot be transferred out until the account is closed."
          ] },
          { p: "For a token-denominated instruction the same idea applies in the mint's smallest unit. The wallet displays the UI amount, the program compares raw amounts, and the two differ by the mint's decimals. A \"max\" button that fills the UI amount, then lets a fee come out of the same account, is a classic way to produce this error on a transfer that looks affordable." }
        ]
      },
      {
        h2: "Case A: the shortfall is SOL",
        blocks: [
          { p: "This is the everyday case: a swap, a mint, or a transfer of nearly your whole balance. The transaction builds, simulates, and fails with 0x1 from the System Program because the payer cannot cover the amount plus fee plus any account creation." },
          { ol: [
            "Open the transaction in the explorer and read the instruction index in the error. That tells you which transfer failed, not just that one did.",
            "Subtract from the balance: the amount, 0.000005 SOL per signature, the priority fee the transaction set, and 0.000754475 SOL per token account it creates.",
            "Keep a working buffer of at least 0.01 SOL in the wallet. It covers a normal transaction and a few failed attempts, which cost the fee each time.",
            "If you are moving everything out, do it in two steps: close the empty token accounts first (that returns their rent), then send the SOL."
          ] },
          { note: "A failed transaction still pays its fee. Ten retries at 0.0001 SOL of priority fee each is 0.001 SOL spent on nothing, and it is the reason a wallet that \"had enough\" a minute ago no longer does." }
        ]
      },
      {
        h2: "Case B: the shortfall is the token",
        blocks: [
          { p: "When 0x1 comes from the token program, the token account being debited holds less than the instruction asks for — or the instruction is debiting a different account than the one you are looking at." },
          { ul: [
            "<b>Decimals</b> — the most common cause. A token with six decimals moves in units of 0.000001; asking for 1.5 when the balance is 1.0 fails no matter what the chart says.",
            "<b>The wrong account</b> — a wallet can hold several token accounts for the same mint (one per owner context, or leftovers from old tools). The dApp debits the associated account; the balance you see may be in another one.",
            "<b>Transfer fee</b> — Token-2022 mints can take a fee out of the transferred amount, so the recipient receives less than the instruction asked to move. Some routers then fail their own follow-up check with the token program's 1.",
            "<b>Frozen account</b> — a frozen account reports a balance but cannot send. The error is usually AccountFrozen (17), yet a router that treats every non-success as a shortfall can surface it as 0x1."
          ] },
          { p: "The check costs one click: open the mint in an explorer, read its decimals and its owner program, then open the token account the transaction names and compare raw amounts. AutoCat's RugCheck panel shows the same decimals and authorities next to the price, so the unit question is answered before the trade is built." }
        ]
      },
      {
        h2: "What 0x1 does not tell you",
        blocks: [
          { p: "The code says the amount did not fit. It says nothing about whether the token is safe, whether the pool is deep, or whether the RPC is healthy. Those are separate checks and each one has its own page." },
          { p: "It also does not tell you how much you are short. Programs return a code, not a number; the missing amount is yours to compute from the balance, the fee and the rent floor. Repeating the same transaction without changing any of the three reproduces the same error, which is why \"try again\" rarely works for 0x1." },
          { warn: "If someone offers to \"unlock\" the transaction or asks for your seed phrase to fix a 0x1, that is a theft attempt. The error is local arithmetic; nobody else can fix it for you, and nobody needs your keys to try." }
        ]
      }
    ],
    fix: {
      name: "Fix Custom program error 0x1 in five steps",
      intro: "Work in the order the runtime checks: read the program, compare the balances, correct one of them, then send once.",
      steps: [
        ["Read the full error line", "In Phantom, open the transaction details; in an explorer, open the failed transaction. Note the instruction index and the program id — System Program, SPL Token, Token-2022 or a router."],
        ["Compare the balance to the amount plus costs", "For SOL: amount + 0.000005 per signature + priority fee + 0.000754475 per created token account. For tokens: raw amount at the mint's decimals, in the exact account the instruction debits."],
        ["Correct the amount or the balance", "Add SOL, lower the size, close empty token accounts to reclaim rent, or move the tokens into the account the dApp uses."],
        ["Send once with a fresh blockhash", "Build the transaction again rather than resending the old bytes; the old blockhash may already be expired, which would add a second error to the first."],
        ["If it repeats, stop and measure", "A third identical failure means one of the three numbers is still wrong. Read the simulation log — it names the failing instruction and the program, which is the number you need."]
      ]
    },
    tools: [
      ["RugCheck panel", "Mint decimals, mint and freeze authority, and the owner program of the mint on one screen.", "/#scanPanel"],
      ["Pre-trade 8-point gate", "Balance, authorities, pool depth and exit checks in the order a transaction fails.", "/#scanPanel"],
      ["Pool-depth ladder", "What your size does to the average fill, so the amount you enter is one the pool can absorb.", "/#whale-cluster"],
      ["Live token scans", "71 worked examples of the same checks on real mints, free public data only.", "/scan/"]
    ],
    faq: [
      ["What does Custom program error 0x1 mean?", "It is instruction error code 1 from a program. In the System Program it means the payer cannot cover the transfer plus the fee; in the SPL Token program it means the token account holds less than the transferred amount. The program id in the error tells you which of the two you have."],
      ["Why does 0x1 appear when my wallet shows enough SOL?", "Because the number shown is not the number spendable. The fee, the priority fee and the rent-exempt minimum for any account the transaction creates all come out of the same balance, and every token account you own locks 0.000754475 SOL of its own until it is closed."],
      ["Does a failed transaction with 0x1 cost me anything?", "Yes, the network fee — 5,000 lamports per signature plus whatever priority fee the transaction set. Nothing is swapped or transferred. A failed transaction is not free, which is why repeated retries can drain a small balance."],
      ["Is 0x1 a sign that a token is a scam?", "No. It is an arithmetic failure in your own transaction. A token can be entirely honest and still return 0x1 when the amount exceeds the balance, and a token can be a rug and never return it at all. Judge the token by its authorities, its pool and its holders, not by this error."]
    ],
    related: ["slippage-tolerance-exceeded-6001", "insufficient-lamports-for-rent", "account-not-initialized"]
  },

  /* ======================= 02 · 0x1771 / 6001 ======================= */
  {
    slug: "slippage-tolerance-exceeded-6001",
    code: "6001",
    short: "Slippage tolerance exceeded",
    title: "Slippage Tolerance Exceeded (0x1771 / 6001): Solana Swap Fix",
    desc: "Why a Solana swap fails with 0x1771 or 6001 on Jupiter and Raydium, what price impact and pool depth have to do with it, and how to size the trade instead of raising slippage.",
    keywords: "slippage tolerance exceeded, 0x1771, 6001 solana, jupiter slippage error, raydium slippage error, solana swap failed slippage, price impact memecoin",
    eyebrow: "Error 02 · Swap router",
    h1: "Slippage tolerance exceeded: 0x1771 and 6001 are one number",
    lede: "The swap quoted one price and the pool would have filled another, so the router refused it — that is the whole message. The interesting part is why the two prices drift apart within a second, and what to change so the next attempt fills at a price you actually wanted rather than at the worst price you allowed.",
    definition: "0x1771 is hexadecimal for 6001, the code a Solana router returns when the price a swap would execute at is worse than the slippage tolerance in the request. The transaction is rejected before it settles, so nothing is swapped and only the network fee is spent.",
    quick: {
      head: "The pool could not fill your size inside the tolerance you set",
      lines: [
        "<b>0x1771 = 6001.</b> One is hex, the other decimal; Jupiter, Raydium and most launchpad routers use the same decimal code for the same complaint.",
        "<b>Two prices:</b> the quote is a snapshot, the fill is computed a slot later against a pool that other people are also trading.",
        "<b>Raising slippage is the expensive fix.</b> It converts \"the price moved\" into \"I accept any price in a wider band\", which is exactly the band a sandwich bot wants.",
        "<b>The durable fix is size:</b> read the depth ladder, trade an amount the pool can absorb, and split the order when it cannot."
      ]
    },
    sections: [
      {
        h2: "0x1771 and 6001 are the same number",
        blocks: [
          { p: "Solana reports program errors as <code>Custom(n)</code> where n is a 32-bit integer, and explorers print it in hexadecimal. 0x1771 is 6001 in decimal — the code most routers use for \"slippage tolerance exceeded\". Seeing one or the other is not two bugs; it is one bug printed in two bases." },
          { ul: [
            "<b>Jupiter</b> returns 6001 from its swap program when the route cannot meet the <code>slippageBps</code> in the request.",
            "<b>Raydium</b> AMM and CPMM pools return their own slippage code, which surfaces through the same aggregator path as 6001 when the router wraps the failure.",
            "<b>Launchpad routers</b> — pump.fun and similar — use the bonding curve's own error, but the UI text is the same \"slippage\" sentence because the cause is the same.",
            "<b>Token-2022 transfer fees</b> can also produce it: the router expects a net amount, the fee reduces it, and the minimum-out check fails."
          ] },
          { p: "The error is a refusal, not a loss. The swap did not happen; the SOL or tokens stayed in your wallet minus the transaction fee. That is the router doing its job, and it is the reason the message is worth reading rather than clicking through." }
        ]
      },
      {
        h2: "Why the quote and the fill disagree",
        blocks: [
          { p: "An AMM pool prices your trade along a curve. The quote is computed from the pool's reserves at one moment; the fill is computed from the reserves at execution, after whatever else landed in between. On a busy memecoin that gap is measured in milliseconds, and several different things widen it." },
          { table: {
            head: ["What moved", "What you see", "What actually helps"],
            rows: [
              ["Your size against a thin pool", "Price impact of 8–20% on a pool with a few thousand dollars of depth", "Smaller size, split across two transactions, or a different pool"],
              ["Someone else's trade in the same slot", "Quote fine, then 6001 on a trade that worked a minute ago", "Refresh the quote and retry once at a sane tolerance"],
              ["A sandwich around your swap", "Fails at 1% tolerance, fills poorly at 20%", "Keep tolerance tight, raise priority fee, use a protected route"],
              ["Stale quote in the UI", "The number on screen predates the pool by several seconds", "Re-quote immediately before signing"],
              ["Token-2022 transfer fee", "Amount received is short of the minimum out", "Account for the fee in the minimum, or avoid the token"]
            ]
          } },
          { p: "Notice that only one row is about the slippage setting. The rest are about size, timing and the pool. That is why the same trader gets this error on one token and never on another with the same settings." }
        ]
      },
      {
        h2: "Slippage is a limit, not a target",
        blocks: [
          { p: "Slippage tolerance says \"fill me if the average price is no worse than this\". It does not make the price better, and raising it does not increase the chance of a good fill — only the range of bad fills you will accept. On Solana a wide tolerance is also an invitation: a searcher can move the pool, let your transaction fill at the edge of your band, and put the pool back." },
          { ul: [
            "<b>0.1–0.5%</b> — deep, mature pools with steady volume. A swap that needs more than this is telling you the pool is not deep.",
            "<b>1–2%</b> — the usual memecoin range on a pool with real but modest depth.",
            "<b>3–5%</b> — thin pools, small size, and you accept that a bad fill is possible.",
            "<b>Above 10%</b> — you are not buying the token, you are buying whatever the pool decides to hand you. At this point the depth ladder is the document you need, not the settings panel."
          ] },
          { note: "A practical test: if the trade needs a tolerance above 5% to pass, halve the size and try again at the same tolerance. If it still fails, the pool is too thin for the trade, whatever the tolerance says." }
        ]
      },
      {
        h2: "Sizing the trade to the pool instead",
        blocks: [
          { p: "Every pool has a curve, and the curve says what an order of a given size does to the average price. For a constant-product pool the price impact of a buy is roughly <code>size / (reserve + size)</code>: a trade equal to 1% of the quote reserve moves the average price by about 1%. That single ratio explains most 6001 errors before any settings are touched." },
          { ol: [
            "Read the pool's quote-side reserve — the SOL side for a SOL/token pool — not the market cap.",
            "Divide your size by that reserve. Above 2–3% you are the move; the quote you saw is already stale by your own order.",
            "Use the depth ladder to see the average fill for 0.5, 1, 2 and 5 SOL rather than the spot price.",
            "If the size you want is larger than the pool can absorb, split it into several transactions minutes apart, or accept the impact knowingly."
          ] },
          { p: "AutoCat prints the same ladder from free public pool data and pairs it with a sell-impact simulator, so the exit is measured with the entry. A trade that is cheap to enter and expensive to leave is the expensive kind." }
        ]
      },
      {
        h2: "What 6001 does not mean",
        blocks: [
          { p: "It does not mean the token rug-pulled. A pool can refuse a trade and still be a real pool with real liquidity; the refusal is about the price, not about the token's honesty. The rug checks — mint and freeze authority, LP burn or lock, holder concentration — are separate and each takes a minute." },
          { p: "It also does not prove a sandwich. A wide slippage fill on a busy token looks the same in the wallet as a sandwich, and only the tape around your transaction distinguishes them: look at the swaps immediately before and after yours in the same slot." },
          { warn: "Raising tolerance until it passes is the one change that always works and is almost always the wrong one. If 2% failed twice, the answer is a smaller trade or a different pool, not 25%." }
        ]
      }
    ],
    fix: {
      name: "Fix slippage tolerance exceeded in five steps",
      intro: "Measure the pool before touching the settings; the number that fixes 6001 is usually size, not tolerance.",
      steps: [
        ["Re-quote and read the price impact", "Get a fresh quote and look at the impact figure, not the price. Anything above 3% on the size you entered is the error's cause written in advance."],
        ["Compare size to pool depth", "Read the SOL-side reserve and divide your size by it. Above 2–3% you are the move in the pool."],
        ["Lower the size or split the order", "Halve it, or split into two transactions a few minutes apart. Retry at the same tolerance to confirm the diagnosis."],
        ["Set a tolerance you can defend", "1–2% for a normal pool, 3–5% only for a small size in a thin pool. Never raise it to make an oversized trade pass."],
        ["Retry once with a fee that lands", "A realistic priority fee and a fresh blockhash; a transaction that lands late sees a different pool and fails for the same reason."]
      ]
    },
    tools: [
      ["Pool-depth ladder", "Average fill for 0.5, 1, 2 and 5 SOL against the live pool, from free public data.", "/#whale-cluster"],
      ["Sell-impact simulator", "What your exit does to the price, so the band you accept is measured on both sides.", "/#whale-cluster"],
      ["RugCheck panel", "Authorities and LP state next to the price, for the checks slippage cannot answer.", "/#scanPanel"],
      ["Live token scans", "%SCANS% tokens with pool depth and tape, to practise the size-to-depth ratio on real numbers.", "/scan/"]
    ],
    faq: [
      ["What is error 0x1771 on Solana?", "0x1771 is 6001 written in hexadecimal. It is the router's \"slippage tolerance exceeded\" code: the swap would have executed at a price worse than the tolerance in the request, so it was rejected before settling. Nothing was swapped; only the network fee was spent."],
      ["Why does Jupiter say slippage tolerance exceeded when I set 10%?", "Because tolerance is a limit on the average fill, not a guarantee of one. On a thin pool a large order moves the price by more than 10% along the curve, or another trade lands in the same slot. The fix is a smaller size or a deeper pool, not a wider band."],
      ["Is it safe to raise slippage to 20% or more?", "It makes the swap more likely to fill and each fill potentially worse. A wide band is what a sandwich bot needs to profit from your transaction. If a trade needs 20% tolerance to pass, the pool is telling you it cannot absorb the size."],
      ["Does a failed swap cost me money?", "Only the network fee — 5,000 lamports per signature plus the priority fee the transaction set. The SOL or tokens you were swapping stay in your wallet. Repeated failures at a high priority fee can add up, which is another reason to fix the cause first."]
    ],
    related: ["custom-program-error-0x1", "compute-budget-exceeded", "blockhash-not-found-expired"]
  },

  /* ======================= 03 · blockhash ======================= */
  {
    slug: "blockhash-not-found-expired",
    code: "Blockhash",
    short: "Blockhash not found / expired",
    title: "Blockhash Not Found or Transaction Expired: Solana Fix",
    desc: "Why Solana returns \"Blockhash not found\" or \"Transaction expired\", how long a blockhash lives, and how to resubmit so the transaction lands the first time.",
    keywords: "blockhash not found solana, transaction expired solana, solana transaction not confirmed, lastValidBlockHeight, solana resend transaction, phantom transaction expired",
    eyebrow: "Error 03 · Transaction lifetime",
    h1: "Blockhash not found and Transaction expired",
    lede: "A Solana transaction carries an expiry date disguised as a hash. It is a recent blockhash, and it stops being valid about 150 blocks after it was issued — roughly a minute. When a transaction is built and does not land inside that window, the network answers with one of these two messages, and the difference between them tells you whether to resubmit or to rebuild.",
    definition: "Every Solana transaction includes a recent blockhash that stays valid for about 150 blocks, roughly 60 to 90 seconds. \"Blockhash not found\" means a node cannot match that hash to its recent history; \"Transaction expired\" means the hash aged out before the transaction landed.",
    quick: {
      head: "The transaction missed its deadline, not the network",
      lines: [
        "<b>A blockhash is a deadline.</b> About 150 blocks at roughly 400ms each, so 60–90 seconds from issue to expiry.",
        "<b>\"Not found\"</b> usually means the node you asked never saw that hash — wrong cluster, lagging RPC, or a hash fetched from a different endpoint.",
        "<b>\"Expired\"</b> means it was valid once and the window closed before the transaction landed; the fee may still have been charged.",
        "<b>Resending the same bytes cannot help.</b> Check the signature, then rebuild the transaction with a fresh blockhash and a fee that lands."
      ]
    },
    sections: [
      {
        h2: "The blockhash is a deadline you carry with the transaction",
        blocks: [
          { p: "Solana does not have a nonce in the Ethereum sense by default. A transaction names a recent blockhash, and validators accept it only while that hash is inside the recent-block window — 150 blocks. Slots target 400ms, so the window is about a minute, sometimes a little more when the chain runs slow and less when it runs fast." },
          { p: "The practical consequences are unusual if you come from other chains: a transaction is not \"pending\" for hours. It is valid for a minute and then it is dead, and a dead transaction needs a new one built, not a nudge. Wallets that show a spinner for ten minutes are showing a state the chain does not have." },
          { ul: [
            "<b>lastValidBlockHeight</b> — the field to watch. Poll the block height; once it passes this number, stop waiting and rebuild.",
            "<b>Duplicate signature</b> — if the first attempt did land, resending the same bytes returns \"already processed\" rather than executing twice.",
            "<b>Durable nonce</b> — an advanced alternative that replaces the blockhash with a stored nonce, giving a transaction with no expiry window. Most wallets do not expose it."
          ] }
        ]
      },
      {
        h2: "Two messages, two different problems",
        blocks: [
          { p: "They look alike and are handled differently. Reading which one you have saves the wasted retry." },
          { table: {
            head: ["Message", "What it means", "What to do"],
            rows: [
              ["Blockhash not found", "This node has no record of that hash in its recent window", "Confirm the cluster (mainnet vs devnet) and re-fetch from the RPC you send to"],
              ["Transaction expired", "The hash was valid, the window closed, the transaction never landed", "Rebuild with a fresh blockhash and a higher priority fee"],
              ["This transaction has already been processed", "It landed; the client is asking twice", "Look up the signature — the result you want is already on chain"],
              ["Signature not found", "The node has not seen this signature", "Wait a few seconds, then query a different RPC; do not assume it failed"]
            ]
          } },
          { p: "\"Blockhash not found\" also appears when a transaction is built against one cluster and sent to another — a devnet hash sent to mainnet, or a hash from a stale endpoint. The hash is valid, just not there. Checking the endpoint in the wallet settings is one click and resolves a surprising share of these." }
        ]
      },
      {
        h2: "Why a transaction lands too late",
        blocks: [
          { p: "Between signing and landing there is a queue that nobody controls. The fee buys position in it; the blockhash runs out regardless." },
          { ul: [
            "<b>Fee below the market</b> — during a busy mint or an airdrop, the queue jumps from thousands of lamports to millions. A transaction priced for a quiet afternoon waits.",
            "<b>Leader skipped the slot</b> — the validator that should have produced the next block missed it, eating part of the window.",
            "<b>Client-side delay</b> — a wallet that waits for user confirmation, or a bot that sleeps between quote and send, can spend half the window before broadcasting.",
            "<b>Dropped without error</b> — the transaction reached no leader's queue; from the client side it simply never appears."
          ] },
          { p: "A useful habit: build and send in one motion, immediately before the action matters. A transaction built, then parked in a confirmation dialog while you read a chart, is a transaction that will expire." }
        ]
      },
      {
        h2: "How to resubmit without making it worse",
        blocks: [
          { p: "The correct loop is short: check the signature, and if it is not on chain and the block height has passed lastValidBlockHeight, build a new transaction. Re-sending old bytes only burns RPC calls." },
          { ol: [
            "Query the signature status with <code>getSignatureStatuses</code> before anything else. If it is confirmed, stop — the work is done.",
            "Read <code>lastValidBlockHeight</code> from the response and compare it with the current block height.",
            "If the height has passed, fetch a new blockhash and sign a new transaction with the same instructions.",
            "Set a priority fee that matches the moment, and set a compute unit limit from a simulation rather than the default.",
            "Keep a retry count. Three attempts with fresh hashes is a diagnosis; thirty is a script with a bug."
          ] },
          { note: "The fee on a failed attempt is usually still charged, because the transaction did execute and fail — an expired transaction never executed, so it is not charged, but the attempt that landed and failed is. Either way, a loop that rebuilds every second is a loop that pays every second." }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It does not mean your funds are gone, and it does not mean the token rejected you. An expired transaction is a transaction that never ran; the accounts are exactly as they were." },
          { p: "It also does not mean the RPC is broken, though a lagging RPC makes the message more likely. The same wallet, same token and a fee that lands will go through in a second, which is the cheapest way to tell the difference between a timing problem and a real one." },
          { warn: "If a support account DMs you offering to \"recover\" an expired transaction, it is a scam. There is nothing to recover; there is only a transaction to rebuild, and you can do that yourself." }
        ]
      }
    ],
    fix: {
      name: "Fix Blockhash not found or Transaction expired in five steps",
      intro: "Check the signature first, then rebuild rather than resend.",
      steps: [
        ["Look up the signature", "Copy the transaction signature from the wallet and query it in an explorer. Confirmed means done; unknown means it never landed."],
        ["Check the cluster and the endpoint", "\"Blockhash not found\" on a hash that should be valid is usually a devnet/mainnet mismatch or an RPC that was switched mid-session."],
        ["Compare block height to lastValidBlockHeight", "If the height has passed it, the transaction is dead by definition. No amount of waiting revives it."],
        ["Rebuild with a fresh blockhash and a real fee", "Same instructions, new hash, a priority fee that matches current conditions, and a compute limit from simulation."],
        ["Cap the retries and read the third failure", "If three fresh attempts fail the same way, the cause is not the blockhash — it is the instruction, the account or the fee. Read the simulation log."]
      ]
    },
    tools: [
      ["Live token scans", "Signature-level detail and pool state on %SCANS% tokens, to see what a landed transaction looks like.", "/scan/"],
      ["Pre-trade 8-point gate", "Builds the habit of checking the transaction's inputs before it is signed, which is when expiry starts.", "/#scanPanel"],
      ["RugCheck panel", "Authorities and LP state, so a failed attempt is not followed by a worse decision.", "/#scanPanel"],
      ["30 Telegram commands", "Check a mint or a pool from the chat you are already in, without opening a wallet.", "https://t.me/autocat_sol_ai_bot?start=web_scan"]
    ],
    faq: [
      ["How long is a Solana blockhash valid?", "About 150 blocks. With slots targeted at 400ms that is roughly 60 seconds, and it drifts with network conditions. The exact field to watch is lastValidBlockHeight: when the chain's block height passes it, the transaction can no longer land."],
      ["Why does Phantom say transaction expired when I just signed it?", "Because the hash was fetched earlier — when the form was opened, or when the quote was requested — and the window closed during the confirmation. Wallets rebuild on retry; if yours does not, reject and start the swap again."],
      ["Did my money leave if the transaction expired?", "No. An expired transaction never executed, so no transfer happened. If an attempt did land and then failed inside an instruction, that attempt paid its fee but still moved nothing. Check the signature to know which of the two you have."],
      ["Can I resend an expired transaction?", "Not usefully. The bytes carry the dead blockhash, so validators reject them. You need a new transaction with a fresh blockhash; the instructions can be identical. Some clients hide this behind a retry button that does exactly that."]
    ],
    related: ["rpc-429-rate-limit", "compute-budget-exceeded", "transaction-too-large"]
  },

  /* ======================= 04 · AccountNotInitialized ======================= */
  {
    slug: "account-not-initialized",
    code: "3012",
    short: "AccountNotInitialized (3012)",
    title: "AccountNotInitialized on Solana: Cause and Fix (3012)",
    desc: "InstructionError AccountNotInitialized explained: the token account or state account the instruction needs was never created, or the wrong account was passed.",
    keywords: "accountnotinitialized solana, custom program error 3012, associated token account not initialized, solana token account does not exist, anchor account not initialized",
    eyebrow: "Error 04 · Account state",
    h1: "AccountNotInitialized: the account exists, the data does not",
    lede: "A Solana account can exist and still be unusable for a job. It has lamports, it has an address, and its data is empty or belongs to something else. An instruction that expects a token account or an initialised program state finds that empty shell and returns AccountNotInitialized — a message about missing setup, not about missing funds.",
    definition: "AccountNotInitialized — custom error 3012 in Anchor-based programs, and the UninitializedState family in the token programs — means an instruction was given an account that exists on chain but was never initialised for that job, most often an associated token account that has not been created yet.",
    quick: {
      head: "Create the account, then send again",
      lines: [
        "<b>Most common case:</b> the recipient's associated token account (ATA) for that mint does not exist yet, and something in the path sends without creating it.",
        "<b>Second case:</b> a program call expecting an initialised state account — a position, a pool, a config — was given a fresh address.",
        "<b>Third case:</b> the account exists but belongs to the other token program, which shows up as a different error with the same practical fix.",
        "<b>Fixing it costs about 0.00075 SOL</b> of rent for a token account, and most wallets do it for you when they send a token."
      ]
    },
    sections: [
      {
        h2: "An account is not a thing until something initialises it",
        blocks: [
          { p: "On Solana, an address is just a 32-byte public key. An account at that address holds lamports, an owner program, and a data buffer. A brand-new associated token account can be addressed before it exists: the address is derived from the owner and the mint, so the wallet knows where the tokens would go — but there is nothing there yet." },
          { ul: [
            "<b>Not created</b> — no account at the ATA address. Sending tokens there requires creating it in the same transaction.",
            "<b>Created but empty</b> — a system account with lamports and no token data. The token program has not initialised it.",
            "<b>Initialised for something else</b> — data of the wrong type, or of the same type with the wrong mint.",
            "<b>Closed</b> — a token account that was closed to reclaim rent. The address is reusable, and the old balance is not there."
          ] },
          { note: "AccountNotInitialized is a setup error. It is worth separating that from the errors about amounts and authorities: this one never means \"you are too poor\" or \"the token is frozen\"." }
        ]
      },
      {
        h2: "The five situations that produce it",
        blocks: [
          { table: {
            head: ["Situation", "Where it shows up", "What is missing"],
            rows: [
              ["First time a wallet receives a mint", "Wallet or exchange send, custom script", "The recipient's ATA for that mint"],
              ["Opening a position or pool in an app", "Anchor program, 3012", "The state account the program must initialise first"],
              ["A token transfer from a program", "Custom contract call", "The destination ATA, if the program does not create it"],
              ["Token-2022 with an extension", "Transfer with fee or hook", "The extension account or the initialised account type"],
              ["A closed account reused", "Old scripts, dashboards", "The account was closed; it must be created again"]
            ]
          } },
          { p: "The first row accounts for most of the traffic. A wallet that has never held a particular token has no token account for it, and the transfer instruction cannot create one on the recipient's behalf for free — the sender pays the rent, and the transaction must say so." }
        ]
      },
      {
        h2: "The fix for a transfer: create the ATA in the same transaction",
        blocks: [
          { p: "The standard construction is two instructions: <code>createAssociatedTokenAccountIdempotent</code>, then the transfer. The idempotent version does nothing if the account already exists, which makes it safe to include on every send and removes the need to branch on the recipient's state." },
          { ol: [
            "Derive the ATA from the recipient's wallet and the mint — the wallet does this for you.",
            "Add the create instruction before the transfer in the same transaction.",
            "Fund it with at least 0.000754475 SOL of rent; the instruction pays it from the payer.",
            "Send both together. A transaction that creates the account and fails the transfer still leaves the account in place, which is fine and reusable."
          ] },
          { p: "Most wallets and exchanges handle this silently — that is why the error often appears in scripts and bots rather than in Phantom. If you are writing the send yourself, the create instruction is not optional; if you are using a dApp that fails here, the dApp is paying for the account and its logic has a gap." }
        ]
      },
      {
        h2: "The fix for a program call: read the account list",
        blocks: [
          { p: "In an Anchor program the accounts are passed in a fixed order, and each one has constraints: a PDA with a seed, a system-owned account with a given size, an account owned by the program. Passing a fresh keypair where an initialised state account is expected produces 3012 with an index pointing at the account." },
          { ul: [
            "<b>Anchor error 3012</b> — <code>AccountNotInitialized</code>: the account at that position has no data.",
            "<b>Read the index</b> in the error. It names the account in the accounts list, which turns a vague error into a specific one.",
            "<b>init_if_needed</b> — the program can create it, but only if its IDL says so. A program that requires a separate init instruction will not do it for you.",
            "<b>PDA seeds</b> — a wrong seed derives a different address that has never been initialised. Check the seeds before assuming the account is broken."
          ] },
          { p: "For Token-2022, an account can be initialised for the base mint but not for an extension the instruction needs. The extension data lives in the same account, so the error reads as \"not initialized\" when the real answer is \"this mint's extension was never enabled\"." }
        ]
      },
      {
        h2: "What AccountNotInitialized does not mean",
        blocks: [
          { p: "It does not mean the token is unsafe, the wallet is hacked, or the transfer is lost. In nearly every case nothing moved and nothing was lost but the fee — the transaction failed before the transfer executed, which is the cleanest kind of failure." },
          { p: "It also does not mean you need to send tokens to a \"creator\" or an \"activation\" wallet. Any instruction to fund an unknown address to unblock an error is a theft pattern, and this error never requires it: the only account that needs funding is the one the transaction itself names." },
          { warn: "If a dApp asks you to send SOL to a personal wallet to \"initialise\" your account, close it. Legitimate initialisation creates an account whose rent stays yours and returns when you close it." }
        ]
      }
    ],
    fix: {
      name: "Fix AccountNotInitialized in four steps",
      intro: "Find out which account is uninitialised, then create it properly.",
      steps: [
        ["Read the account index in the error", "The instruction index tells you which instruction failed; the account index tells you which account in its list was not initialised."],
        ["Check whether the account exists", "Query the address. No account means it was never created; an account with zero data means it was never initialised."],
        ["Create it the right way", "A token account: createAssociatedTokenAccountIdempotent with about 0.00075 SOL of rent. A program state account: the program's own init instruction, not a transfer."],
        ["Repeat the original instruction", "Now that the account is initialised, the same instruction should pass. If it returns a different error, that error is the real one and this one was the prerequisite."]
      ]
    },
    tools: [
      ["RugCheck panel", "Mint state, decimals and authorities — the checks that tell you whether creating an account for this mint is worth it.", "/#scanPanel"],
      ["Bundle X-ray", "Whether the recipients of a token are fresh accounts or one hand, before you create accounts for them.", "/#bubblePanel"],
      ["Live token scans", "Real mints with account and pool detail, useful while writing a send script.", "/scan/"],
      ["8-point pre-trade gate", "The checks in the order a transaction needs them, setup included.", "/#scanPanel"]
    ],
    faq: [
      ["What does AccountNotInitialized mean on Solana?", "An instruction was given an account that exists on chain but has no data initialised for the job — usually a token account that has not been created yet. The transaction failed before transferring anything; creating the account and repeating the instruction resolves it."],
      ["Why does a token send fail the first time to a new wallet?", "Because the recipient has no associated token account for that mint, and a transfer instruction cannot create one unless the transaction includes a create instruction. Most wallets add it automatically; scripts and some dApps do not."],
      ["What is error 3012?", "It is the Anchor framework's AccountNotInitialized code, 3000 plus 12. Anchors programs number their errors from 6000, so 3012 sits in the framework's own range. The message is the same as the token program's uninitialised account: the account needs initialising."],
      ["Does fixing this cost anything?", "About 0.000754475 SOL of rent for a token account, paid once and recoverable when the account is closed. Nothing is paid to a person; the lamports stay in an account that belongs to whoever created it."]
    ],
    related: ["insufficient-lamports-for-rent", "account-owned-by-wrong-program", "account-frozen-error"]
  },

  /* ======================= 05 · AccountOwnedByWrongProgram ======================= */
  {
    slug: "account-owned-by-wrong-program",
    code: "Owner",
    short: "AccountOwnedByWrongProgram",
    title: "AccountOwnedByWrongProgram: Token vs Token-2022 on Solana",
    desc: "Why Solana returns AccountOwnedByWrongProgram when a Token account meets a Token-2022 instruction (or the reverse), how to read a mint's owner, and what to do.",
    keywords: "accountownedbywrongprogram, token 2022 error, solana token program mismatch, tokenkeg tokenzqd, spl token vs token 2022, solana swap token 2022 failed",
    eyebrow: "Error 05 · Program mismatch",
    h1: "AccountOwnedByWrongProgram: two token programs, one account format",
    lede: "Solana has two token programs and they look almost identical from the outside. A mint belongs to one of them, and so does every token account for that mint. Hand an account to the other program and it refuses with AccountOwnedByWrongProgram — an error that names the real problem, if you know which program owns what.",
    definition: "AccountOwnedByWrongProgram means the account passed to an instruction is owned by a different program than the one that must read or write it. On Solana the usual case is a token account owned by the SPL Token program handed to a Token-2022 instruction, or the other way round.",
    quick: {
      head: "The token has a program, and the tool used the other one",
      lines: [
        "<b>Two programs:</b> SPL Token (<code>Tokenkeg…</code>) and Token-2022 (<code>TokenzQd…</code>). Each mint belongs to exactly one.",
        "<b>Accounts follow the mint.</b> A Token-2022 mint's accounts are Token-2022 accounts; the classic program cannot touch them.",
        "<b>Where it bites:</b> older bots, scripts copied from a 2021 tutorial, and wallets that route every mint through the classic program.",
        "<b>The fix is routing, not repair:</b> read the mint's owner program and call that program. Nothing is wrong with the account."
      ]
    },
    sections: [
      {
        h2: "Two token programs, one visible difference",
        blocks: [
          { p: "SPL Token has been the default since 2020. Token-2022 is its successor: same account layout for the base fields, plus optional extensions — transfer fees, permanent delegate, transfer hooks, confidential transfers, default-frozen state. A mint decides which program owns it at creation, and that decision is permanent." },
          { table: {
            head: ["Program", "Program id", "What it means for you"],
            rows: [
              ["SPL Token", "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", "The classic program; almost every older tool supports it"],
              ["Token-2022", "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb", "Extensions are possible; support depends on the tool"],
              ["Associated Token Program", "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL", "Derives and creates the ATA, whichever token program owns the mint"]
            ]
          } },
          { p: "The failure is not subtle once you look for it: the explorer shows the mint's owner program at the top of the account page, and every tool that fails on a Token-2022 mint is telling you it hard-codes the other program id." }
        ]
      },
      {
        h2: "How to tell which program owns a mint",
        blocks: [
          { ol: [
            "Open the mint address in an explorer and read the \"Owner Program\" field — it is either Tokenkeg or TokenzQd.",
            "Or read it from the pool: a pool that trades the token names the program it calls in its own instructions.",
            "In AutoCat, the RugCheck panel labels the token program next to the authorities, so the answer is on screen before a transaction is built.",
            "Write it down for the tokens you trade often. It does not change, and it explains a whole class of tool failures."
          ] },
          { note: "A mint's owner program is not a risk score. Token-2022 is used by serious projects and by honeypots alike; the program tells you which features are possible, not whether they were used well." }
        ]
      },
      {
        h2: "Where the mismatch actually comes from",
        blocks: [
          { ul: [
            "<b>A bot built before Token-2022 existed</b> — it calls the classic program for every mint and fails on the ones that do not belong to it.",
            "<b>A script copied from a tutorial</b> — the program id is a constant in the code, and nothing in the script checks the mint.",
            "<b>A router choosing the wrong leg</b> — aggregators usually handle both, but a hand-built route can mix a Token-2022 pool with a classic transfer.",
            "<b>A wallet that reuses one account type</b> — some wallets create a classic account and then try to use it with a Token-2022 mint.",
            "<b>A token that migrated</b> — rare, but a project can issue a new mint under the other program; the old address stays classic."
          ] },
          { p: "In every case the account is fine and the caller is wrong. That is why the error message is unusually helpful: it is one of the few that tells you which component to change." }
        ]
      },
      {
        h2: "What to do about it",
        blocks: [
          { p: "For a trader, the practical question is whether the tool supports Token-2022. Most modern wallets do; older Telegram bots and some portfolio trackers do not. If a swap fails with this error on a single token while everything else works, that token is Token-2022 and the route needs a program that knows it." },
          { p: "For a developer, the fix is to derive the token program from the mint account rather than assuming it: read the mint's owner, then build the instruction against that program. Both programs share the transfer instruction shape, so one code path with a program id parameter covers most cases. Extensions still need their own handling." },
          { warn: "Nobody can \"convert\" a Token-2022 account to a classic one, and any service that claims to is either confused or lying. The mint's program is fixed; you change the tool, not the account." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token's safety. Token-2022 enables transfer fees, permanent delegates and transfer hooks; whether this mint uses them is a separate check, and a more important one than the program id." },
          { p: "It also does not mean the swap is impossible. It means this route, in this tool, cannot do it. A wallet that supports Token-2022 will trade the same token at the same pool without the error." },
          { p: "And it does not mean your funds are stuck. The account still holds what it held; you need a client that speaks its program." }
        ]
      }
    ],
    fix: {
      name: "Fix AccountOwnedByWrongProgram in four steps",
      intro: "Identify the mint's program, then use a client that calls it.",
      steps: [
        ["Read the mint's owner program", "Open the mint in an explorer or the RugCheck panel. Tokenkeg means classic, TokenzQd means Token-2022."],
        ["Check the tool's support", "Wallets and routers that list Token-2022 support will work; older bots and scripts that hard-code Tokenkeg will not."],
        ["Route through a client that knows the program", "Use a wallet or aggregator that derives the program from the mint, and confirm the pool is the same one you priced."],
        ["Check the extensions before trading", "Transfer fee, permanent delegate and transfer hook change what the token can do to your balance. Read them, because a Token-2022 token can be honest or hostile."]
      ]
    },
    tools: [
      ["RugCheck panel", "Shows the token program and the authorities side by side, so the mismatch is visible before the trade.", "/#scanPanel"],
      ["Token-2022 guide", "What each extension can do, from transfer fees to permanent delegates, with the free check for each.", "/guides/token-2022-freeze-authority-risks.html"],
      ["Token-2022 term page", "The short definition and the on-chain check, for when you need the vocabulary.", "/glossary/token-2022.html"],
      ["Live token scans", "Tokens that exercise both programs, with the same checks applied.", "/scan/"]
    ],
    faq: [
      ["What does AccountOwnedByWrongProgram mean?", "The account you passed is owned by a different program than the instruction expects. In practice it is a Token-2022 mint used with the classic SPL Token program, or the reverse. The account is valid; the caller used the wrong program."],
      ["How can I tell if a token is Token-2022?", "Open the mint in an explorer and read the owner program: TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb means Token-2022, TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA means the classic program. The RugCheck panel on AutoCat shows the same label."],
      ["Why did my swap work on one token and fail on another?", "The failing token is owned by the other token program and the route you used only speaks one of them. That is a tool limitation, not a problem with your wallet or your funds."],
      ["Is Token-2022 more dangerous than the classic token program?", "It is more capable, and capability cuts both ways: transfer fees can tax a sale, a permanent delegate can move your tokens, and a transfer hook can block a transfer. None of that is automatic — check the mint's extensions before trading."]
    ],
    related: ["account-frozen-error", "account-not-initialized", "custom-program-error-0x1"]
  },

  /* ======================= 06 · compute budget ======================= */
  {
    slug: "compute-budget-exceeded",
    code: "CU",
    short: "Compute budget exceeded",
    title: "Compute Budget Exceeded on Solana: CU Limits and Fees",
    desc: "What \"Computational budget exceeded\" means, how the 200k per-instruction and 1.4M per-transaction CU limits work, and how to raise the limit without overpaying.",
    keywords: "compute budget exceeded, solana compute units, computational budget exceeded, setcomputeunitlimit, solana transaction failed compute, priority fee compute units",
    eyebrow: "Error 06 · Compute units",
    h1: "Compute budget exceeded: the transaction ran out of CU",
    lede: "Solana bills execution in compute units, and every transaction carries a budget for them. When an instruction needs more CU than it was given, the runtime stops it and rolls the whole transaction back. The message is one of the more fixable ones: the budget is a parameter you set, and the amount you actually need is a number the network will tell you before you send.",
    definition: "Every Solana transaction has a compute budget measured in compute units: 1.4 million CU per transaction, with a per-instruction default of 200,000. \"Compute budget exceeded\" means an instruction used more CU than its limit, so the transaction was rolled back in full.",
    quick: {
      head: "An instruction asked for more CU than the transaction gave it",
      lines: [
        "<b>Two limits:</b> 200,000 CU per instruction by default and 1.4 million CU per transaction, set by two ComputeBudget instructions.",
        "<b>Simulation tells you the number</b> — <code>simulateTransaction</code> returns <code>unitsConsumed</code>, which is the limit you should set plus a margin.",
        "<b>The fee is limit × price</b> — a high CU limit with a high price costs more, so set the limit from simulation and the price from the moment.",
        "<b>It rolled back completely</b> — no partial swap, no partial transfer. Only the fee was spent."
      ]
    },
    sections: [
      {
        h2: "CU is gas, counted per instruction",
        blocks: [
          { p: "Every instruction on Solana consumes compute units: a few thousand for a simple transfer, tens of thousands for a swap with several accounts, more for anything with loops or many cross-program calls. The runtime enforces two ceilings — one per instruction and one per transaction — and a transaction that crosses either is rejected." },
          { ul: [
            "<b>Per instruction:</b> 200,000 CU unless the transaction raises it with <code>ComputeBudgetProgram.setComputeUnitLimit</code>.",
            "<b>Per transaction:</b> 1,400,000 CU, the hard ceiling no setting can exceed.",
            "<b>Price:</b> <code>setComputeUnitPrice</code> sets micro-lamports per CU, which is what a priority fee actually is on Solana.",
            "<b>Scheduling:</b> the fee is charged on the limit you set, not on the CU used, so an inflated limit costs money even on a quiet block."
          ] },
          { p: "A transaction without either instruction gets the defaults, which is why the same swap works in one wallet and fails in another: the wallet that sets a limit knows how much the route needs, and the one that does not is guessing 200,000." }
        ]
      },
      {
        h2: "What actually burns CU",
        blocks: [
          { table: {
            head: ["Instruction", "Typical CU", "Why it varies"],
            rows: [
              ["SOL transfer", "150", "Fixed; a signature and a balance move"],
              ["SPL Token transfer", "4,500–6,000", "Account lookups, optional checks"],
              ["Create an associated token account", "20,000–25,000", "Derivation plus account init"],
              ["Swap through an aggregator", "80,000–400,000", "Number of hops and accounts in the route"],
              ["Token-2022 with transfer hook", "+30,000 and up", "The hook program runs on every transfer"],
              ["A loop over holders", "Rises fast", "CU per iteration; the transaction ceiling arrives quickly"]
            ]
          } },
          { p: "The pattern is that the error appears when an instruction grows: a route gains a hop, a token gains an extension, a batch adds recipients. The wallet or bot kept the old limit and the new shape does not fit." }
        ]
      },
      {
        h2: "Raising the limit is two instructions",
        blocks: [
          { p: "The fix is to prepend a ComputeBudget instruction with a limit that covers the instruction's real need. The limit is per transaction in this instruction, and it applies to each instruction's budget as well, which is why a single number is enough for most transactions." },
          { ol: [
            "Simulate the transaction unchanged and read <code>unitsConsumed</code> from the simulation result.",
            "Set the limit to about 1.2× that number — a margin for state that changed between simulation and execution, not a round 1.4 million.",
            "Add <code>setComputeUnitPrice</code> with a price that matches current congestion; the two instructions together are the whole priority-fee mechanism.",
            "Re-simulate once. If consumption is now above the new limit, the route changed shape, and the limit has to follow it."
          ] },
          { note: "Setting 1.4 million CU on everything is not a fix, it is a surcharge: the fee is limit × price, so the same price on a 7× larger limit is a 7× larger fee for headroom you did not need." }
        ]
      },
      {
        h2: "What the fee actually charges",
        blocks: [
          { p: "The priority fee is <code>compute unit limit × compute unit price</code>, in micro-lamports, and a lamport is a million micro-lamports. A limit of 200,000 at 10,000 micro-lamports per CU is 2,000,000,000 micro-lamports — 2,000 lamports, or 0.000002 SOL. The same price at a 1,400,000 limit is 14,000 lamports, seven times as much. Both may land; only one is priced for the transaction it carries." },
          { p: "This is also why a failed compute-budget transaction still costs: the fee is charged on the limit set, whether or not the instruction completes. A loop that retries with a huge limit pays the huge fee each time." }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It does not mean the network is congested, and it does not mean you are out of SOL. Congestion produces a different symptom — a transaction that never lands — and a SOL shortfall produces 0x1. This one is arithmetic about execution, and the number is knowable before you send." },
          { p: "It also does not mean the token or pool is at fault. A route that needs 400,000 CU is not a bad route; it is a route with more accounts than the default budget allows." },
          { warn: "If a dApp's only advice is to raise the limit to the maximum, it has not measured its own transaction. A simulation takes a second and gives the number." }
        ]
      }
    ],
    fix: {
      name: "Fix compute budget exceeded in four steps",
      intro: "Measure, set, price — in that order.",
      steps: [
        ["Read which instruction ran out", "The error names the instruction index. A swap that failed at index 2 having used 200,000 CU is a swap that needs a bigger budget, not a different pool."],
        ["Simulate and read unitsConsumed", "Simulation returns the CU the transaction actually used. That number, plus a margin, is the limit to set."],
        ["Set the limit and a matching price", "1.2× the simulated usage, and a price per CU that reflects the current moment. Do not default to 1.4 million."],
        ["Re-simulate before sending", "A second simulation catches a route that changed shape. If it now consumes more than the limit, adjust — the error will otherwise repeat at the new number."]
      ]
    },
    tools: [
      ["Pool-depth ladder", "A route with fewer hops needs less CU for the same size, measured on live pools.", "/#whale-cluster"],
      ["RugCheck panel", "Token-2022 extensions are the usual reason a transfer's CU grows; this shows them before the trade.", "/#scanPanel"],
      ["8-point pre-trade gate", "The checks that make a transaction's shape predictable, which is what a CU limit needs.", "/#scanPanel"],
      ["Live token scans", "%SCANS% tokens with the tape and pool detail that explain why a route got heavier.", "/scan/"]
    ],
    faq: [
      ["What does Computational budget exceeded mean?", "An instruction consumed more compute units than the transaction allowed. Solana gives 200,000 CU per instruction by default and 1.4 million per transaction; when an instruction crosses either, the whole transaction is rolled back and only the fee is charged."],
      ["How many compute units does a Solana transaction need?", "It depends on the instructions. A SOL transfer uses a few hundred; a token transfer a few thousand; a swap through an aggregator tens to hundreds of thousands; anything with a Token-2022 transfer hook or a loop over accounts can pass a million. Simulation returns the exact number for the transaction you built."],
      ["Is a higher CU limit more expensive?", "Yes, when a priority price is set, because the fee is limit × price. Raising the limit from 200,000 to 1,400,000 at the same price multiplies the priority fee by seven. Set the limit from simulation and raise the price only when the transaction needs to land faster."],
      ["Did I lose my tokens when the transaction failed?", "No. A transaction that exceeds its compute budget is rolled back entirely: no swap, no transfer, no account created. The network fee was charged because the transaction was processed, but the state is exactly as it was before."]
    ],
    related: ["transaction-too-large", "custom-program-error-0x1", "blockhash-not-found-expired"]
  },

  /* ======================= 07 · rent ======================= */
  {
    slug: "insufficient-lamports-for-rent",
    code: "Rent",
    short: "Insufficient lamports for rent",
    title: "Insufficient Lamports for Rent: Solana Simulation Failed",
    desc: "Why Solana says \"insufficient funds for rent\", what the rent-exempt minimum of a token account is, and the cheapest way to fix it or get it back.",
    keywords: "insufficient lamports for rent, solana rent exempt, simulation failed insufficient funds for rent, solana token account rent, close token account reclaim sol",
    eyebrow: "Error 07 · Rent",
    h1: "Insufficient lamports for rent: the account's floor",
    lede: "Solana keeps state cheap by requiring every account to hold a small deposit. Hold less than that deposit and the account is not allowed to exist, so a transaction that would create or leave one below the floor is rejected before it runs. The number is small, fixed and knowable in advance — which makes this one of the most predictable errors on the network.",
    definition: "Solana has no ongoing rent charge while an account holds its rent-exempt minimum. \"Insufficient lamports for rent\" means a transaction would create, or leave, an account below that minimum, so the runtime rejects it during simulation.",
    quick: {
      head: "A new account needs about 0.00075 SOL of deposit",
      lines: [
        "<b>The floor:</b> the rent-exempt minimum for a 165-byte token account is 0.000754475 SOL; an empty system account needs 0.000329600 SOL.",
        "<b>It is a deposit, not a fee.</b> The lamports stay in the account and come back when it is closed.",
        "<b>Where it appears:</b> creating a token account, opening a position, or sending almost everything out of a wallet.",
        "<b>The fix:</b> fund the account, keep a 0.01 SOL buffer, and use the idempotent create instruction so an existing account is not re-created."
      ]
    },
    sections: [
      {
        h2: "Rent is a floor, not a subscription",
        blocks: [
          { p: "Solana's original rent model charged per epoch; the modern rule is simpler. An account must hold at least the rent for two years of its own size — the rent-exempt minimum — and then it is left alone. Hold less and the runtime will not let the account exist in that state." },
          { table: {
            head: ["Account", "Size", "Rent-exempt minimum"],
            rows: [
              ["System account (empty)", "0 bytes", "0.000329600 SOL"],
              ["SPL token account", "165 bytes", "0.000754475 SOL"],
              ["Mint account", "82 bytes", "0.000540750 SOL"],
              ["Token-2022 account with extensions", "More than 165 bytes", "Proportional to size"]
            ]
          } },
          { p: "The exact figure comes from <code>getMinimumBalanceForRentExemption</code> with the account's size — (128 + bytes) × the network's lamports-per-byte rate, which mainnet and devnet returned as 2,575 on 10 December 2026 — and the table above is the common case; a mint with extensions or a program account with a large buffer needs more." }
        ]
      },
      {
        h2: "The five ways a transaction hits the floor",
        blocks: [
          { ul: [
            "<b>Creating a token account</b> without the 0.00075 SOL of rent in the payer's balance — the everyday case.",
            "<b>Sending nearly all of a wallet</b> so the wallet itself would fall below its own floor. A wallet with no token accounts still needs 0.00033 SOL.",
            "<b>Opening a program position</b> — a concentrated-liquidity position account, a stake account, a config account — each has its own size and floor.",
            "<b>Closing and reopening</b> in one transaction: the lamports returned by the close are not available to fund the new account in the same instruction order.",
            "<b>A Token-2022 mint with extensions</b>, where the account is larger than the 165 bytes the tool assumed."
          ] },
          { note: "The message often arrives as \"Transaction simulation failed: insufficient funds for rent\" while the wallet shows a healthy balance. The balance is usually right; the transaction is trying to create something the balance cannot also carry." }
        ]
      },
      {
        h2: "The fix, and what it costs",
        blocks: [
          { ol: [
            "Keep at least 0.01 SOL in any wallet that trades. That covers a token account's rent, a fee or two, and a small priority fee.",
            "When a dApp creates an account, check that the amount it asks for includes the rent — most do it silently, some ask you to add it.",
            "Use <code>createAssociatedTokenAccountIdempotent</code> so a second attempt does not try to create (and fund) an account that already exists.",
            "If you are moving everything out, close empty token accounts first; the rent comes back to the wallet and covers the final transfer's fee."
          ] },
          { p: "The cost is a deposit, not a purchase. The 0.00075 SOL sits in an account you control, and closing that account returns it. That is why the cheapest fix is usually to reclaim rent from old empty accounts rather than to add new SOL." }
        ]
      },
      {
        h2: "Reclaiming the rent you already paid",
        blocks: [
          { p: "Every empty token account in a wallet holds about 0.00075 SOL. A wallet that has traded a hundred memecoins can hold a few hundred of them, several tenths of a SOL of refundable deposit sitting idle — and it is also the reason a \"max\" transfer fails the rent check." },
          { ul: [
            "<b>Close empty accounts</b> with the token program's close instruction; most wallets do this in one step for all empty accounts.",
            "<b>Never close an account with a balance</b> — the tokens in it are burned by the close. Some tools warn, some do not.",
            "<b>Closing costs a fee</b> of 0.000005 SOL plus priority, so close a batch rather than one at a time.",
            "<b>Reopening is cheap:</b> the next transfer to that mint creates the account again, with rent paid from the sender."
          ] },
          { p: "AutoCat does not ask for a wallet, so it cannot close anything for you; the point of mentioning it here is that the rent you are short of is often already in your own wallet, in accounts holding nothing." }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It is not a fee increase, and it is not the network asking for more than it did last week. The floor is a function of account size and is checked the same way on every node." },
          { p: "It also does not mean the token or the dApp is a scam — though a dApp that quietly pockets the rent instead of creating an account you control is a different problem worth noticing. The lamports should land in an account whose address is derived from your wallet and the mint." },
          { warn: "If a site asks you to send SOL to a personal address \"for rent\", stop. Rent is paid into the account being created, not to a person." }
        ]
      }
    ],
    fix: {
      name: "Fix insufficient lamports for rent in four steps",
      intro: "Find the account being created, then fund exactly that.",
      steps: [
        ["Read which account the transaction creates", "The simulation log names the instruction and the account index. A token account, a position and a mint each have a different floor."],
        ["Compute the floor for that size", "0.000754475 SOL for a 165-byte token account, 0.000329600 SOL for an empty system account, more for extensions or large program accounts."],
        ["Fund it from the payer, or reclaim rent first", "Top up the wallet with a small buffer, or close empty token accounts to bring the deposit back before this transaction runs."],
        ["Retry with the idempotent create", "The idempotent instruction skips creation when the account exists, so a retry after a partial success does not ask for the rent twice."]
      ]
    },
    tools: [
      ["RugCheck panel", "Mint type and extensions, which decide how large the account this transaction creates will be.", "/#scanPanel"],
      ["8-point pre-trade gate", "Account creation, authorities and size checks in the order a transaction needs them.", "/#scanPanel"],
      ["Live token scans", "%SCANS% tokens whose accounts you can look up, to see the sizes and floors in practice.", "/scan/"],
      ["30 Telegram commands", "Check a mint's program and extensions from chat before a transaction creates an account for it.", "https://t.me/autocat_sol_ai_bot?start=web_scan"]
    ],
    faq: [
      ["What does insufficient lamports for rent mean?", "The transaction would leave an account below Solana's rent-exempt minimum, the deposit every account must hold. It is rejected during simulation, before anything executes. For a token account the minimum is 0.000754475 SOL."],
      ["Do I get the rent back?", "Yes. Rent-exempt lamports stay in the account and are returned when the account is closed. Closing an empty token account returns about 0.00075 SOL to the wallet, minus the transaction fee."],
      ["Why does a \"send max\" transfer fail with this error?", "Because max leaves nothing for the fee and for the wallet's own rent floor, and if the transaction also creates a token account it needs that account's deposit too. Send slightly less than the displayed balance, or close empty accounts first."],
      ["How much SOL should I keep in a trading wallet?", "At least 0.01 SOL for a normal trade — a fee, a small priority fee and one token account's rent. If you trade new mints often, keep 0.05 SOL so a failed attempt does not leave you short for the next one."]
    ],
    related: ["account-not-initialized", "custom-program-error-0x1", "compute-budget-exceeded"]
  },

  /* ======================= 08 · transaction too large ======================= */
  {
    slug: "transaction-too-large",
    code: "1232 B",
    short: "Transaction too large",
    title: "Transaction Too Large on Solana: 1232 Bytes and Lookup Tables",
    desc: "\"Transaction too large\" means the message passed Solana's 1232-byte packet limit. Why many accounts cause it, and how lookup tables and splitting fix it.",
    keywords: "transaction too large solana, 1232 bytes, solana transaction size limit, address lookup table solana, too many accounts solana, versioned transaction",
    eyebrow: "Error 08 · Packet size",
    h1: "Transaction too large: the 1232-byte envelope",
    lede: "A Solana transaction is a UDP packet before it is anything else, and a packet has a size. The serialized message — every account key, every signature, every instruction byte — has to fit in 1232 bytes. Batch airdrops, multi-hop routes and instructions with long account lists run into that wall, and the fix is structural rather than a setting.",
    definition: "A Solana transaction must fit in a 1232-byte packet. \"Transaction too large\" means the serialized message — accounts, signatures and instruction data — exceeded that, which usually happens when one transaction touches many accounts.",
    quick: {
      head: "Too many accounts for one packet, not a network error",
      lines: [
        "<b>The ceiling is 1232 bytes</b> for the whole serialized transaction, signatures included — 64 bytes per signature before any data.",
        "<b>Each account key is 32 bytes.</b> A transaction touching 30 accounts spends nearly 1,000 bytes before the first instruction.",
        "<b>Two fixes:</b> Address Lookup Tables (one byte per account index) or split the work into several transactions.",
        "<b>Nothing was sent.</b> The client refused to build it; no fee, no partial effect."
      ]
    },
    sections: [
      {
        h2: "Where the 1232 bytes go",
        blocks: [
          { p: "The number is not arbitrary: 1232 bytes is the size a transaction can occupy in a single network packet on Solana's transport. Inside it, every signature takes 64 bytes, every account address 32, and each instruction adds its program id index plus its data." },
          { ul: [
            "<b>Signatures</b> — 64 bytes each. A transaction with three signers spends 192 bytes before its first account.",
            "<b>Account keys</b> — 32 bytes per unique account, and every account an instruction names has to be in the list.",
            "<b>Instruction data</b> — variable; a memo or a long argument list adds bytes quickly.",
            "<b>Overhead</b> — headers, counts and the blockhash (32 bytes): roughly 100 bytes of fixed cost."
          ] },
          { p: "A useful mental budget: 1232 − 64 − 32 ≈ 1,136 bytes for everything else. Divide by 32 and a transaction has room for roughly 30 accounts if it carries one signature and no data at all. Real transactions carry fewer." }
        ]
      },
      {
        h2: "The shapes that hit the ceiling",
        blocks: [
          { table: {
            head: ["Transaction shape", "Accounts touched", "Why it overflows"],
            rows: [
              ["Airdrop to 20 recipients", "20 ATAs + source + payer", "One address per recipient, plus one per created account"],
              ["Multi-hop swap", "4–8 pools", "Each hop names its pools, vaults and token accounts"],
              ["Batch transfer from a treasury", "20–40", "The classic case; the wallet builds one transaction"],
              ["Instruction with a long memo", "Few", "Instruction data counts, and memos are unbounded"],
              ["Token-2022 with transfer hook", "10+", "The hook program's accounts join the list"]
            ]
          } },
          { p: "The message usually arrives with the measured size, for example \"Transaction too large: 1876 > 1232\". That number is useful: it tells you how much has to come out, whether by lookup table or by splitting." }
        ]
      },
      {
        h2: "Fix one: Address Lookup Tables",
        blocks: [
          { p: "A versioned transaction can reference an on-chain lookup table, and each account in it becomes a one-byte index instead of a 32-byte key. A transaction that names 30 accounts can shrink by more than 900 bytes, which is the difference between failing and fitting." },
          { ol: [
            "Find or create a lookup table that contains the accounts the transaction uses — pools, vaults, ATAs.",
            "Build a versioned transaction (v0) that references the table.",
            "Sign and send as usual; the runtime resolves the indices from the table.",
            "Remember the table itself is an on-chain account, so it must exist and be warm at execution time."
          ] },
          { note: "Lookup tables compress the account list, not the instruction data. A transaction with a huge memo still overflows and still has to be split." }
        ]
      },
      {
        h2: "Fix two: split the work",
        blocks: [
          { p: "When the accounts themselves are the payload — a batch of transfers to twenty different wallets — no amount of compression gets it into one packet, and splitting is the honest answer. Each transaction is then independent, which changes what \"all or nothing\" means." },
          { ul: [
            "<b>Chunk size:</b> 5–10 recipients per transaction is a safe default for a transfer batch with one signature.",
            "<b>Atomicity:</b> split transactions can partially succeed. Decide in advance whether that is acceptable, and record the successful signatures.",
            "<b>Fees:</b> each transaction pays its own base fee and priority fee, so a split batch costs more.",
            "<b>Timing:</b> each transaction needs a fresh blockhash and can expire independently; send them in sequence with a status check between."
          ] }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It is not a network failure and not a wallet bug, and it costs nothing — the transaction was never broadcast, so there is no fee and no partial state." },
          { p: "It also does not mean the operation is impossible, only that it does not fit in one packet. That distinction matters for scripts: a batch that fails this way is usually fixed by a loop, not by a different RPC." },
          { warn: "Do not solve it by removing the checks that make the transaction large — dropping an account from a swap is how a route silently becomes a worse trade." }
        ]
      }
    ],
    fix: {
      name: "Fix transaction too large in four steps",
      intro: "Read the measured size, then either compress the account list or split the batch.",
      steps: [
        ["Read the size in the message", "\"1876 > 1232\" says you are 644 bytes over. That tells you whether a lookup table can save enough or the work must be split."],
        ["Count the accounts", "Each unique account is 32 bytes and each signature 64. If the count is above 30, addresses are the problem."],
        ["Try a lookup table", "For repeated account sets — a pool, its vaults, a set of ATAs — a table turns 32 bytes into 1 and usually fits."],
        ["Otherwise split and track signatures", "Chunks of 5–10 recipients, each with its own fresh blockhash, and a status check between chunks so a partial batch is known rather than assumed."]
      ]
    },
    tools: [
      ["Live token scans", "Pool and account detail for the tokens in a route, so the account list is known before the transaction is built.", "/scan/"],
      ["Pool-depth ladder", "A route with fewer hops is also a transaction with fewer accounts — and a better fill.", "/#whale-cluster"],
      ["RugCheck panel", "Token-2022 extensions that add accounts to every transfer of that mint.", "/#scanPanel"],
      ["8-point pre-trade gate", "Shape the transaction before it is built, rather than after it fails.", "/#scanPanel"]
    ],
    faq: [
      ["What is the maximum transaction size on Solana?", "1232 bytes for the serialized transaction, signatures included. It comes from the network packet size rather than from a compute limit, so it cannot be raised by a fee or a setting."],
      ["How many accounts fit in one Solana transaction?", "Roughly 30 unique accounts with one signature and no instruction data, fewer as either grows. Every signature takes 64 bytes and every account key 32, out of 1232."],
      ["Do address lookup tables always fix it?", "No. They compress account keys from 32 bytes to one byte each, which solves transactions that are large because of many accounts. A transaction that is large because of instruction data or an enormous account list still has to be split."],
      ["Was anything sent when the transaction was too large?", "No. The client could not serialize a valid transaction, so nothing reached the network: no fee, no partial transfer, no signature to look up. You can rebuild it safely."]
    ],
    related: ["compute-budget-exceeded", "account-not-initialized", "rpc-429-rate-limit"]
  },

  /* ======================= 09 · frozen ======================= */
  {
    slug: "account-frozen-error",
    code: "17",
    short: "Account is frozen",
    title: "Account Frozen on Solana: Freeze Authority and the Fix",
    desc: "\"Account is frozen\" (SPL Token error 17) means the freeze authority locked the account. Who can thaw it, how to check before buying, and the Token-2022 version.",
    keywords: "account is frozen solana, accountfrozen, spl token error 17, solana freeze authority, token 2022 default frozen, cannot sell frozen token",
    eyebrow: "Error 09 · Freeze authority",
    h1: "Account is frozen: the mint can lock your balance",
    lede: "A frozen token account still shows its balance and still receives transfers — it just cannot send. The switch belongs to the mint's freeze authority, a single address that can lock any holder's account, and on Solana that authority is public and readable before you buy. This page is about reading it, and about what is left to do once an account is already frozen.",
    definition: "AccountFrozen is the SPL Token error code 17 (0x11) returned when a token account has been frozen by the mint's freeze authority. A frozen account can receive tokens but cannot send or close them until that authority thaws it.",
    quick: {
      head: "Somebody with the freeze authority pressed a switch on your account",
      lines: [
        "<b>The error:</b> \"Account is frozen\" or custom code 17 (0x11) from the token program. The balance is still there; the ability to move it is not.",
        "<b>Only the mint's freeze authority can thaw it.</b> If that address is a wallet you do not control, there is no on-chain action you can take.",
        "<b>Check before buying:</b> a non-null freeze authority means the token can be frozen at any time — for everyone, or just for you.",
        "<b>Token-2022 goes further:</b> default-frozen state and permanent delegate can block or move balances without a freeze instruction."
      ]
    },
    sections: [
      {
        h2: "What a frozen account can and cannot do",
        blocks: [
          { p: "Freezing is a flag on the token account, not on the mint and not on the wallet. A frozen account can still receive the mint's tokens, still appears in a portfolio, still shows a balance — and every instruction that would move tokens out of it fails with AccountFrozen. Closing it also fails, so the rent stays locked with it." },
          { ul: [
            "<b>Can:</b> receive transfers, be read, appear in balances.",
            "<b>Cannot:</b> send, burn, approve a delegate, close.",
            "<b>Does not affect:</b> other token accounts of the same wallet, other mints, SOL."
          ] },
          { p: "That asymmetry is what makes the error confusing: the token is visibly in the wallet, the price is on the chart, and the sell button fails. Nothing is hidden; the account state says frozen and explorers show it." }
        ]
      },
      {
        h2: "Who holds the switch",
        blocks: [
          { p: "The mint account names a freeze authority. While that field holds an address, that address can freeze any token account of the mint and thaw it again. When the field is null, no one can freeze anything — the authority was revoked, and that is a one-way action." },
          { table: {
            head: ["Freeze authority", "What it means", "What you can do"],
            rows: [
              ["Null / revoked", "Nobody can freeze your account", "Nothing to check again; the state is permanent"],
              ["A program or multisig", "Freezing needs a governed decision", "Read what the program does; it could be a compliance design"],
              ["The deployer's wallet", "One person can freeze you at will", "Treat the exit as conditional and size accordingly"],
              ["A wallet you do not know", "An unknown third party holds your exit", "Assume the exit can be closed without notice"]
            ]
          } },
          { p: "Revoked is not the same as safe and held is not the same as hostile: a regulated stablecoin keeps a freeze authority on purpose, and a memecoin that keeps one on the deployer's wallet is a different proposition. The check tells you who holds the exit, not what they intend." }
        ]
      },
      {
        h2: "How to check it before you buy",
        blocks: [
          { ol: [
            "Open the mint in an explorer and read the freeze authority field. Null means revoked.",
            "In AutoCat's RugCheck panel the same field appears as a flag next to the mint authority and the LP state.",
            "For Token-2022, check the extensions too: default-frozen state freezes new accounts on creation, and a permanent delegate can move balances with no freeze at all.",
            "Write down the answer for the tokens you hold. The authority can be revoked later, but it cannot be added back after revocation."
          ] },
          { p: "The check takes a minute and answers a question the chart cannot: if the team decides to lock the exit, how quickly can they, and who has to agree." }
        ]
      },
      {
        h2: "If your account is already frozen",
        blocks: [
          { p: "There is one legitimate route: the freeze authority thaws the account. That means asking the issuer and waiting, and for a memecoin with an anonymous deployer the realistic answer is that nobody will answer. There is no instruction a holder can send to unfreeze their own account, and no tool can do it for them." },
          { warn: "Any service that offers to unfreeze a token account for a fee is taking your money. Only the address in the mint's freeze authority field can sign the thaw instruction, and it does not need your help or your seed phrase to do it." },
          { p: "What you can do is record it and learn from the shape: which field was non-null when you bought, what the panel said, and whether the token's documentation mentioned freezing. The next token with the same shape gets skipped or sized down." }
        ]
      },
      {
        h2: "What frozen does not mean",
        blocks: [
          { p: "It does not mean the price is zero. The token can still trade between accounts that are not frozen, so the chart keeps moving while your account cannot. It also does not mean the whole project is a scam: freezing is a legitimate compliance tool used by regulated issuers, and abuse of it is what the check is for." },
          { p: "And it does not prove the deployer froze you specifically. A default-frozen Token-2022 mint freezes every new account until the issuer thaws it, which is a design choice visible in the extensions before you buy." }
        ]
      }
    ],
    fix: {
      name: "Read a frozen state and act on it in four steps",
      intro: "Confirm the state, find the authority, then decide — there is no local fix.",
      steps: [
        ["Confirm it is the freeze flag", "Open the token account in an explorer. \"State: frozen\" is the flag; a transfer that fails with code 17 is the same fact from the other side."],
        ["Read the mint's freeze authority", "Null means the account should not be frozen and the error is something else. A named address is the only party that can thaw it."],
        ["Decide whether to ask", "If the authority is a known issuer with support, ask. If it is an anonymous deployer, treat the balance as unrecoverable and stop spending fees on retries."],
        ["Check the extensions on the next token", "Default-frozen state, permanent delegate and transfer hook each change what the issuer can do. Read them before the buy, not after."]
      ]
    },
    tools: [
      ["RugCheck panel", "Freeze and mint authority, LP state and token program on one screen, before the buy.", "/#scanPanel"],
      ["Freeze authority term page", "The definition and the on-chain check, one page.", "/glossary/freeze-authority.html"],
      ["Token-2022 freeze risks guide", "What each Token-2022 extension can do to a balance, with the check for each.", "/guides/token-2022-freeze-authority-risks.html"],
      ["Live token scans", "%SCANS% tokens with the same authority fields displayed, to compare shapes.", "/scan/"]
    ],
    faq: [
      ["What does Account is frozen mean on Solana?", "The token account has the frozen flag set by the mint's freeze authority. It can still receive tokens but cannot send, burn or close them. Only that authority can thaw it, and if it is a wallet you do not control, there is nothing you can do on chain."],
      ["Can I unfreeze my own token account?", "No. The thaw instruction must be signed by the address in the mint's freeze authority field. A holder cannot thaw their own account, and no third-party service can either — offers to do so are scams."],
      ["How do I know a token can be frozen before I buy?", "Read the mint's freeze authority: null means nobody can freeze, a named address means that address can. The RugCheck panel shows it as a flag. For Token-2022, also check default-frozen state and permanent delegate."],
      ["Is a token with a freeze authority always a scam?", "No. Regulated stablecoins freeze accounts on legal request, and some projects keep the authority as a safety switch. The question is who holds it and whether you accept that party controlling your exit — a decision you can make before buying."]
    ],
    related: ["account-owned-by-wrong-program", "custom-program-error-0x1", "account-not-initialized"]
  },

  /* ======================= 10 · 429 ======================= */
  {
    slug: "rpc-429-rate-limit",
    code: "429",
    short: "429 Too Many Requests",
    title: "Solana RPC 429 Too Many Requests: Free Endpoint Limits",
    desc: "Why a Solana RPC answers 429 Too Many Requests, what the free endpoints count, and how to back off, batch and cache so a zero-cost bot keeps running.",
    keywords: "solana rpc 429, too many requests solana, solana public rpc rate limit, helius 429, solana json rpc rate limited, free rpc endpoint limits",
    eyebrow: "Error 10 · RPC limits",
    h1: "429 Too Many Requests: the endpoint's limit, not the chain's",
    lede: "This one is not a Solana error at all. It is an HTTP status from the server you asked, saying your client sent more requests in its window than the plan allows. Every free endpoint has a number, most of them are smaller than people expect, and the fix is a change in how a client polls rather than a change in what it asks.",
    definition: "HTTP 429 Too Many Requests is a rate-limit response from a JSON-RPC endpoint: the client sent more calls in the provider's window than its plan allows. The chain is unaffected; the request was refused before any node read it.",
    quick: {
      head: "Your client is asking faster than the endpoint allows",
      lines: [
        "<b>429 comes from the server</b>, not from a program. Nothing about the token or the transaction is being judged.",
        "<b>Free tiers count per second and per method</b>, and heavy calls like <code>getProgramAccounts</code> are often limited separately or disabled.",
        "<b>Back off first:</b> exponential delay with jitter, and respect <code>Retry-After</code> when it is present.",
        "<b>Then reduce the calls:</b> batch requests, use <code>getMultipleAccounts</code>, cache account data, and poll on demand instead of on a timer."
      ]
    },
    sections: [
      {
        h2: "What a 429 actually is",
        blocks: [
          { p: "A Solana RPC is an HTTP server in front of a node. It has a capacity plan, and when a client exceeds it the server answers 429 instead of doing the work. The response may carry a JSON-RPC error body, a plain text message, or nothing at all — which is why clients that only parse JSON bodies sometimes report a mysterious failure instead of a rate limit." },
          { ul: [
            "<b>429</b> — too many requests in the window; wait and retry.",
            "<b>403</b> — often a blocked method or a banned client, not a rate limit.",
            "<b>-32005 / -32603</b> — JSON-RPC level errors from the provider, sometimes a disguised limit.",
            "<b>A timeout with no response</b> — capacity pressure that never reached the limiter."
          ] },
          { p: "The distinction matters because a retry loop fixes 429 and makes a 403 worse. Read the status before deciding which one you have." }
        ]
      },
      {
        h2: "What counts against the limit",
        blocks: [
          { table: {
            head: ["Call", "Weight", "Why it matters"],
            rows: [
              ["getAccountInfo", "Light", "Cheap, but a one-second poll is 3,600 calls an hour"],
              ["getMultipleAccounts", "Light per account", "One call for 100 accounts instead of 100 calls"],
              ["getSignaturesForAddress", "Heavy", "Often limited to a lower rate, and expensive per call"],
              ["getProgramAccounts", "Very heavy", "Disabled on many free endpoints; a scan across a program is not a free operation"],
              ["sendTransaction", "Metered", "Retries count; a client that resends every second is a client that gets limited"],
              ["WebSocket subscription", "One connection", "Cheaper than polling for live account changes"]
            ]
          } },
          { p: "The arithmetic is unforgiving. Twenty mints polled every second is 72,000 calls an hour; no free tier carries that. The same twenty mints, polled only when a user opens the page, is a few hundred calls a day." }
        ]
      },
      {
        h2: "Fix one: back off properly",
        blocks: [
          { p: "A retry loop without a delay is a way to turn a soft limit into a hard block. The convention that works is exponential backoff with jitter: wait a short random interval, double it on each failure, and cap it at a sensible maximum." },
          { ol: [
            "Read <code>Retry-After</code> if the response carries it; that header is the server telling you exactly how long to wait.",
            "Otherwise wait 0.5s, then 1s, 2s, 4s, capped at 30s, with random jitter so several clients do not retry in step.",
            "Cap the number of retries and surface the failure rather than hiding it in an infinite loop.",
            "Apply the same policy to <code>sendTransaction</code>: resending every 400ms burns the limit and rarely lands faster."
          ] }
        ]
      },
      {
        h2: "Fix two: ask for less",
        blocks: [
          { ul: [
            "<b>Batch:</b> JSON-RPC accepts an array of calls in one request. Most providers count batched calls individually but the round-trips drop, which helps latency and connection limits.",
            "<b>Aggregate:</b> <code>getMultipleAccounts</code> replaces N calls with one; a portfolio view of 50 tokens is one call, not fifty.",
            "<b>Cache with a timestamp:</b> mint data changes rarely. A 60-second cache on authorities and decimals removes most of the traffic.",
            "<b>Subscribe:</b> a WebSocket subscription on an account is one connection instead of a poll loop.",
            "<b>Ask on demand:</b> a dashboard that refreshes every second when nobody is looking is pure waste; refresh when the tab is visible."
          ] },
          { note: "A useful target: a free-data tool can read a token's full state in one or two calls. If a page needs twenty, the page is the thing to fix — this is also why AutoCat's pages are static and read data once per view rather than polling." }
        ]
      },
      {
        h2: "What 429 does not mean",
        blocks: [
          { p: "It does not mean the token is bad, the transaction failed, or the network is down. The request was refused by a server before any node saw it; the state on chain is exactly as it was." },
          { p: "It also does not mean the endpoint is broken. Free endpoints are shared with everyone else building on them, and 429 is the honest answer when the shared budget runs out. The same call a second later may succeed." },
          { p: "And it does not mean you have to pay. A poll that becomes an on-demand read, and fifty calls that become one batch, usually fit inside a free tier that looks much too small at first glance." }
        ]
      }
    ],
    fix: {
      name: "Fix 429 Too Many Requests in four steps",
      intro: "Slow down first, then reduce — in that order, because reducing while retrying hides the real load.",
      steps: [
        ["Read the status and headers", "429 is a limit; 403 is a block. Check Retry-After; if it is there, that is the answer to how long to wait."],
        ["Add backoff with jitter", "0.5s doubling to 30s, random jitter, a retry cap. Apply the same policy to every call including sendTransaction."],
        ["Cut the calls", "Batch arrays, getMultipleAccounts, a 60-second cache on slow-changing data, and a WebSocket where the data is live."],
        ["Move polling to demand", "Refresh when the page is visible and the user asked, not on a timer. The largest saving is usually the poll nobody is watching."]
      ]
    },
    tools: [
      ["Live token scans", "Static pages that read free public data once per view — the shape that avoids a 429 by design.", "/scan/"],
      ["RugCheck panel", "Authorities, decimals and LP state in one read, instead of several calls per token.", "/#scanPanel"],
      ["30 Telegram commands", "Ask for one number at a time from chat, which is cheaper than a dashboard poll.", "https://t.me/autocat_sol_ai_bot?start=web_scan"],
      ["Glossary", "The terms behind the calls — slot, epoch, account — so the request you send is the one you need.", "/glossary/"]
    ],
    faq: [
      ["Why do I get 429 Too Many Requests from a Solana RPC?", "The endpoint received more calls in its window than your plan allows. It is an HTTP rate limit from the provider, not a Solana program error: the request was refused before a node processed it, so nothing on chain changed."],
      ["Does the public Solana RPC have a rate limit?", "Yes. The public mainnet endpoint is shared and meters requests per second, and heavy methods such as getProgramAccounts are restricted or disabled. Free tiers from providers have similar limits with different numbers."],
      ["How do I retry after a 429 without making it worse?", "Exponential backoff with jitter — half a second doubling to a cap of about 30 seconds — and honour Retry-After when the response includes it. Add a retry cap so a failure surfaces instead of looping forever."],
      ["Do I need a paid RPC endpoint?", "Not for a read-only tool that caches. Batching, getMultipleAccounts, a short cache and on-demand refreshes usually fit a free tier. A bot polling dozens of accounts every second does not, and that is a design choice rather than a limit to pay past."]
    ],
    related: ["blockhash-not-found-expired", "compute-budget-exceeded", "transaction-too-large"]
  }
];

module.exports = { ERRORS: ERRORS.concat(ERRORS2, ERRORS3, ERRORS4, ERRORS5, ERRORS6, ERRORS7, ERRORS8, ERRORS9, ERRORS10, ERRORS11, ERRORS12, ERRORS13), TODAY, MODIFIED, LAST_CHECKED };
