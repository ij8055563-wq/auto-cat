#!/usr/bin/env node
/* =====================================================================
   Batch 25 (2026-12-21): 100 Solana DeFi, DEX, liquidity, swap, Jito tip,
   priority fee and LST answers. Wired into qa-pages.data.js (800 -> 900).
   Schema identical to tools/qa-pages.batch22_solana.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    slug: "solana-jupiter-split-route-multiple-pools",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Routing",
    question: "Why does Jupiter split my swap across several pools instead of using one?",
    shortQ: "Jupiter splits a swap across several pools because no single pool can fill a large order at the best price: it compares routes across Raydium, Orca, Meteora and others, then divides the amount between them to keep price impact down",
    title: "Jupiter Split Routes: Why One Swap Uses Several Pools | AutoCat",
    desc: "Jupiter compares routes across Solana AMMs and can split one swap across several pools so no single pool takes the full price impact. The trade is lower impact for more instructions.",
    keywords: "jupiter split route, jupiter route plan, jupiter multiple pools, solana dex aggregator routing, jupiter split swap price impact, jupiter routePlan percent, jupiter multi-hop swap",
    lede: "An aggregator like Jupiter does not only pick a DEX — it picks a set of legs. For a large order it may send part of your input to a Raydium pool and the rest to an Orca or Meteora pool in the same transaction, because pushing the whole amount through one pool would walk that pool's price curve further than splitting does. The split is printed in the quote's <code>routePlan</code>, leg by leg.",
    short: [
      { b: "A split is one swap in parts.", t: "Jupiter divides your input amount between several route legs, for example 60% through one Raydium pool and 40% through an Orca pool, and both legs run inside the same transaction." },
      { b: "Splitting spreads price impact.", t: "Each pool takes only part of the order, so each moves less along its own curve. For a large trade the combined output is usually better than any single pool's quote." },
      { b: "More legs cost more compute.", t: "Every leg adds instructions and compute units, so a split route may need a higher compute unit limit and therefore a slightly larger priority fee than a simple one-hop swap." }
    ],
    blocks: [
      {
        h: "What a split route looks like",
        p: [
          "A quote for 1 SOL into a small token might come back with three legs: two that swap SOL into USDC on different pools, and one that swaps the combined USDC into the token. Jupiter decides the percentages from each pool's current reserves and the pool fee tiers.",
          "The percentages below are illustrative — the actual split depends on live reserves and changes every time you re-quote."
        ],
        table: {
          head: ["Route leg", "Pool", "Share", "Why it is used"],
          rows: [
            ["SOL → USDC", "Raydium CLMM", "60%", "Deepest pool for the pair takes most of the size"],
            ["SOL → USDC", "Orca Whirlpool", "40%", "Second pool absorbs the rest without moving one curve too far"],
            ["USDC → TOKEN", "Meteora DLMM", "100%", "The only market with enough depth for the token leg"]
          ]
        }
      },
      {
        h: "Reading the split in the quote response",
        p: [
          "The quote API returns <code>routePlan</code> as an array. Each entry has a <code>swapInfo</code> object naming the AMM and raw amounts, plus <code>percent</code> for how much of the input that leg receives. Amounts are raw base units, so divide by <code>10^decimals</code> before comparing them with your order."
        ],
        code: {
          lines: [
            "// GET https://lite-api.jup.ag/swap/v1/quote?inputMint=So111...112&outputMint=...&amount=1000000000",
            "routePlan: [",
            "  { swapInfo: { label: \"Raydium CLMM\", inAmount: \"600000000\", outAmount: \"...\" }, percent: 60 },",
            "  { swapInfo: { label: \"Orca Whirlpool\", inAmount: \"400000000\", outAmount: \"...\" }, percent: 40 },",
            "  { swapInfo: { label: \"Meteora DLMM\", inAmount: \"...\", outAmount: \"...\" }, percent: 100 }",
            "]",
            "",
            "// top-level inAmount and outAmount are the totals for the whole swap"
          ]
        }
      },
      {
        h: "When a split helps and when it does not",
        p: [
          "Splitting helps when two or more pools hold real depth for the same pair. It does not lower the pool fee rate: every leg pays that pool's fee, so splitting a tiny order across a cheap pool and an expensive one can cost more than it saves.",
          "Jupiter also stops splitting once the extra instruction cost and compute budget outweigh the price gain. If you are debugging a failed swap, check how many legs the route has — a longer route can exceed the compute limit you set."
        ],
        warn: "A split route still has one <code>outAmount</code> and one slippage tolerance for the whole order. Do not judge it by the first leg's price; compare the top-level <code>outAmount</code> with the expected output."
      }
    ],
    faq: [
      { q: "Is a split route safer than a single-pool swap?", a: "Not safer or riskier by itself — it is the same Swap instruction flow through more pools. You are exposed to more AMM programs, so a route can fail if any leg fails, and the transaction takes more compute units." },
      { q: "Why did Jupiter split my swap when I picked a small amount?", a: "It usually does not split small orders unless two pools are both very thin or one has a much better fee tier. Check routePlan percentages: a split under a few percent is often just leftover routing between hops." },
      { q: "Can I force Jupiter to use one pool only?", a: "Yes. Pass onlyDirectRoutes=true to allow single-hop routes only, or use dexes=Raydium to restrict the route to one DEX program. Both can give you a worse price on a large order." },
      { q: "Does each split leg pay a priority fee?", a: "No. The priority fee is set per compute unit for the whole transaction, and the base fee is charged per signature. More legs raise the compute units the swap consumes, which can raise the priority fee when it is priced on a high CU limit." }
    ],
    links: [
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "What an aggregator does when it compares and splits routes across AMMs." },
      { h: "/qa/solana-swap-effective-price-vs-spot-price.html", t: "Effective price vs spot price", d: "Why the average fill price of a split swap is worse than the spot price." },
      { h: "/guides/calculate-amm-slippage-before-selling.html", t: "Calculate AMM slippage first", d: "Estimate how far your order pushes a pool before you sign." }
    ]
  },
  {
    slug: "solana-jupiter-exact-out-swap",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Swap",
    question: "What is an exact-out swap on Jupiter, and when should I use it?",
    shortQ: "An exact-out swap asks Jupiter for a precise output amount — you specify how many tokens you want to receive and the quote sets a maximum you are willing to pay, which slippage applies to instead of the output",
    title: "Jupiter Exact-Out Swaps: Buy a Precise Amount of a Token | AutoCat",
    desc: "Jupiter's ExactOut swap mode fixes the output amount and caps the input, the opposite of ExactIn. Use it to buy an exact token quantity or repay a debt instead of guessing the input.",
    keywords: "jupiter exact out swap, jupiter swapMode ExactOut, solana swap exact output, jupiter quote swapMode, exact out vs exact in jupiter, buy exact amount solana token, jupiter api swap mode",
    lede: "Most swaps are exact-in: you say how much you are selling and accept whatever comes out. <code>ExactOut</code> is the reverse. You say how much of the output token you want — 10,000 tokens, or exactly 500 USDC to repay a loan — and Jupiter quotes the SOL or token input needed, with your slippage tolerance applied as the most input you will pay. The guardrail moves from “minimum received” to “maximum paid”.",
    short: [
      { b: "Input and output swap roles.", t: "In ExactOut mode the amount field is the output token and the threshold is the maximum input you will spend, not the minimum output you will accept." },
      { b: "Use it when the output matters.", t: "Buying a round token quantity, repaying a specific loan amount or sizing a swap to leave a precise balance are all exact-out cases." },
      { b: "It is not available on every route.", t: "Some pools and aggregator legs only quote exact-in. If ExactOut has no route, you have to estimate the input in ExactIn mode instead." }
    ],
    blocks: [
      {
        h: "ExactIn against ExactOut on the same pair",
        p: [
          "The two modes use the same quote and swap endpoints; only <code>swapMode</code> and what the <code>amount</code> and <code>otherAmountThreshold</code> fields mean change. Here is how the same order reads in each mode."
        ],
        table: {
          head: ["Field", "ExactIn", "ExactOut"],
          rows: [
            ["amount (request)", "Input you sell, in raw units", "Output you want, in raw units"],
            ["outAmount (quote)", "Expected output", "Requested output (or close to it)"],
            ["otherAmountThreshold", "Minimum output after slippage", "Maximum input after slippage"],
            ["slippageBps applies to", "Output", "Input"],
            ["Typical use", "Selling a known amount", "Buying or repaying an exact amount"]
          ]
        }
      },
      {
        h: "Calling the quote API with ExactOut",
        p: [
          "Add <code>swapMode=ExactOut</code> and put the desired output in <code>amount</code>. Check that the response echoes <code>swapMode: \"ExactOut\"</code>; if the route is unavailable the API returns an error instead of silently switching modes."
        ],
        code: {
          lines: [
            "# want exactly 1,000,000 token units (6 decimals) = 1000000000 raw units",
            "GET https://lite-api.jup.ag/swap/v1/quote",
            "  ?inputMint=So11111111111111111111111111111111111111112",
            "  &outputMint=<TOKEN_MINT>",
            "  &amount=1000000000",
            "  &slippageBps=100",
            "  &swapMode=ExactOut",
            "",
            "# response (abridged)",
            "# {",
            "#   \"swapMode\": \"ExactOut\",",
            "#   \"inAmount\": \"<SOL lamports needed>\",",
            "#   \"outAmount\": \"1000000000\",",
            "#   \"otherAmountThreshold\": \"<maximum inAmount you will pay>\"",
            "# }"
          ]
        }
      },
      {
        h: "Things that trip people up",
        p: [
          "ExactOut quotes are usually a little worse than exact-in for the same trade because the router has to solve for the input across split legs. Routes that rely on split percentages are also harder to price exactly, so Jupiter may return a single-route answer.",
          "The easiest way to make an exact-out error is to pass the amount in human units instead of raw units. A 6-decimal token needs 1,000,000 raw units for one token; asking for <code>amount=1</code> will quote a route that delivers one base unit."
        ],
        warn: "Do not treat <code>outAmount</code> as guaranteed until the transaction lands. Slippage here protects the input cap, not the output; a pool can still fill at a worse rate up to that cap."
      }
    ],
    faq: [
      { q: "Does Jupiter's web interface support exact-out swaps?", a: "The swap page shows both fields in its review estimate, but the ExactOut mode itself is mainly used through the API and some wallets. In the interface you can enter an output amount and it will quote the input, then submit as ExactOut where supported." },
      { q: "Why does ExactOut say there is no route when ExactIn works?", a: "Not every AMM leg exposes exact-output quoting, and split routes are harder to solve backwards. Try a smaller amount, a different pair or ExactIn mode, then adjust the input by hand." },
      { q: "Is slippage on an exact-out swap the same as on a normal swap?", a: "The number is used the same way, in basis points, but it caps your input rather than flooring your output. With slippageBps=100 (1%) your maximum cost is the quoted input plus 1%." },
      { q: "When is exact-out the wrong choice?", a: "When you are selling an entire token balance you already hold. You want to sell all of it, so exact-in with the full balance as the amount is simpler and does not leave dust behind." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "How a basis-point tolerance applies to a quote in either swap mode." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "How a market swap differs from an order that waits for a price." },
      { h: "/qa/solana-jupiter-expected-output-vs-minimum-received.html", t: "Expected vs minimum received", d: "Which quote number is the estimate and which is the bound you sign." }
    ]
  },
  {
    slug: "solana-jupiter-route-not-found",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Routing",
    question: "Why does Jupiter say it cannot find a route for my token?",
    shortQ: "Jupiter returns no route when none of its indexed AMM pools can fill the order, or when the token is filtered out of its list — usually a brand-new token, a token-2022 mint with an unsupported extension, a tiny pool, or the wrong mint address",
    title: "Jupiter Route Not Found: Why No Swap Route Exists | AutoCat",
    desc: "Jupiter says no route when its indexed pools cannot fill the trade: too little liquidity, a token-2022 extension it cannot route, a launchpad coin still on a bonding curve, or a copycat mint.",
    keywords: "jupiter route not found, jupiter no route available, jupiter cannot find route, solana token not swappable jupiter, jupiter usd route, jupiter quote error, solana swap route not found",
    lede: "A route exists only when at least one AMM pool that Jupiter indexes holds both tokens with enough liquidity to fill the amount. The aggregator does not see a token on a chart and invent a path; it asks each indexed program for a quote. When every program returns nothing or the token is filtered, the quote request fails with a route-not-found error.",
    short: [
      { b: "There is no pool to route through.", t: "A new token may still be on a launchpad bonding curve, have a pool below the minimum liquidity, or have not been indexed yet." },
      { b: "The token may be filtered.", t: "Jupiter's strict token list and route filters exclude unverified tokens and mints with some Token-2022 extensions such as transfer hooks or permanent delegates." },
      { b: "Check the mint address first.", t: "A copycat token with a similar name has no pool at all. Paste the contract address from the project's own channel, not from a search result." }
    ],
    blocks: [
      {
        h: "Common causes, in the order to check them",
        table: {
          head: ["Cause", "What you see", "Fix"],
          rows: [
            ["Token not yet indexed", "No route on jup.ag, but a pool exists on Raydium or Meteora", "Wait for indexing, or swap directly on the pool's DEX page"],
            ["Bonding-curve launchpad token", "Pool has no AMM yet; only the launchpad curve", "Trade on the launchpad until migration completes"],
            ["Liquidity below minimum", "Quote errors for the amount, but works for a tiny amount", "Try a smaller amount, or a different pair"],
            ["Token-2022 with a transfer hook or fee extension", "No route or a swap that fails on a token program check", "Use a wallet or DEX that supports the extension; hooks need the hook program passed in"],
            ["Wrong mint (copycat)", "No route, no holders, no pool", "Re-check the contract address from the official source"],
            ["Strict list filter", "Route exists in the API but the UI hides the token", "Untoggle the verified list only if you trust the mint"]
          ]
        }
      },
      {
        h: "How to confirm which one it is",
        p: [
          "First ask the quote API directly. If the API answers with a route while the website says nothing, the problem is the UI's token filter, not liquidity. If the API also returns no route, check whether the token has a pool on any DEX."
        ],
        code: {
          lines: [
            "# 1. ask Jupiter for a quote in ExactIn mode",
            "curl \"https://lite-api.jup.ag/swap/v1/quote?inputMint=So11111111111111111111111111111111111111112&outputMint=<MINT>&amount=10000000&slippageBps=100\"",
            "",
            "# 2. check the mint details Jupiter knows about",
            "curl \"https://lite-api.jup.ag/tokens/v2/search?query=<MINT>\"",
            "",
            "# 3. try the same mint on a smaller amount (e.g. 0.001 SOL = 1000000 lamports)",
            "# a route that appears only at tiny size means liquidity is below the minimum for your size"
          ]
        }
      },
      {
        h: "When the token is a Token-2022 mint",
        p: [
          "Standard SPL tokens route through the classic Token program. Token-2022 mints route only if the extensions are compatible with the DEXs that hold them. Transfer fees are usually handled inside the pool, but transfer hooks and permanent delegates are not supported by most AMMs because the extra accounts must be passed in every swap instruction.",
          "You can check which program owns the mint with <code>getAccountInfo</code> on the mint address and reading the <code>owner</code> field: <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code> is the original Token program, <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code> is Token-2022."
        ],
        note: "A token that cannot be routed on Jupiter can still be sold directly through the pool that holds its liquidity. The pool address is the market, not the aggregator."
      }
    ],
    faq: [
      { q: "Does Jupiter route tokens that are not on its verified list?", a: "The API can route any token with a pool unless you turn on strict filters. The website hides unverified tokens by default; toggling the list off lets you trade them, but you are trading a token nobody has vetted." },
      { q: "Why can I buy a token on Jupiter but not sell it?", a: "A pool that exists for buying can still be too thin to quote a sell of your whole balance, or the token may have a freeze or transfer restriction. Try selling a smaller part at a time and check the token's authorities." },
      { q: "How long does a new token take to appear on Jupiter?", a: "Indexing usually follows the first real pool, not the launch. A token on a bonding curve has no AMM route until it migrates; after migration it typically appears within minutes to hours." },
      { q: "Is 'route not found' the same as 'no quotes available' in Phantom?", a: "Usually yes. Phantom asks the same aggregator and shows its own wording. The causes across wallets are the same: no indexed pool, liquidity too low, or a token program the router cannot handle." }
    ],
    links: [
      { h: "/qa/solana-phantom-no-quotes-available-swap.html", t: "Phantom: no quotes available", d: "What Phantom's own no-quote error means and which causes it shares with Jupiter." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "Token-2022 token will not swap", d: "Why a Token-2022 balance can exist yet fail on an AMM swap." },
      { h: "/guides/how-to-spot-fake-solana-contract-address.html", t: "Spot a fake contract address", d: "How to confirm you have the real mint before chasing a route." }
    ]
  },
  {
    slug: "solana-jupiter-expected-output-vs-minimum-received",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Quote",
    question: "What is the difference between expected output and minimum received on a Jupiter swap?",
    shortQ: "Expected output is the quote's estimate of what the swap returns at current prices, and minimum received is that number minus your slippage tolerance — the floor the transaction is allowed to fill at before it reverts",
    title: "Jupiter: Expected Output vs Minimum Received Explained | AutoCat",
    desc: "Jupiter's expected output is the quoted outAmount. Minimum received is outAmount minus slippage and is written into the transaction as otherAmountThreshold, so the swap reverts below it.",
    keywords: "jupiter minimum received, jupiter expected output, jupiter otherAmountThreshold, jupiter slippage minimum received, solana swap minimum received meaning, jupiter quote outAmount, jupiter swap review",
    lede: "On the Jupiter review screen two numbers describe the same trade. The larger one — expected or quoted output — is what the route returns if the pools are exactly as they were at quote time. The smaller one — minimum received — is the floor that gets written into the transaction, calculated as quoted output reduced by your slippage tolerance. If the pools move so far that the fill would be below that floor, the transaction fails instead of filling.",
    short: [
      { b: "Expected output is an estimate.", t: "It is the quote's outAmount for your input, already including pool fees and price impact at the moment the quote was taken. It is not a promise about the next block." },
      { b: "Minimum received is the on-chain floor.", t: "It equals outAmount × (1 − slippage), and the swap program receives it as otherAmountThreshold. A fill below that value reverts." },
      { b: "Slippage is room, not a fee.", t: "A wider tolerance lowers minimum received and lets the swap fill at a worse price instead of failing. You only pay the worse price when the market actually moves that far." }
    ],
    blocks: [
      {
        h: "The numbers for a 1,000,000 token quote",
        p: [
          "Assume a quote returns 1,000,000 tokens for 0.5 SOL. The table shows what minimum received becomes at common slippage settings. The quote does not change; only the floor moves."
        ],
        table: {
          head: ["Slippage setting", "Formula", "Minimum received", "What it means"],
          rows: [
            ["0.1% (10 bps)", "1,000,000 × 0.999", "999,000", "Tight floor; fails on small price moves"],
            ["0.5% (50 bps)", "1,000,000 × 0.995", "995,000", "Common for major pairs"],
            ["1% (100 bps)", "1,000,000 × 0.990", "990,000", "Common for established memecoins"],
            ["5% (500 bps)", "1,000,000 × 0.950", "950,000", "Thin pool; also room for a sandwich"]
          ]
        }
      },
      {
        h: "Where the two numbers live in the API",
        p: [
          "The quote response gives <code>outAmount</code> (expected, raw units) and <code>otherAmountThreshold</code> (minimum received for ExactIn, maximum paid for ExactOut). The swap transaction embeds the threshold; the wallet is not recalculating it from the displayed quote."
        ],
        code: {
          lines: [
            "// quote response fields that matter",
            "{",
            "  \"inAmount\": \"500000000\",      // 0.5 SOL in lamports",
            "  \"outAmount\": \"1000000000\",     // expected: 1,000,000 tokens (6 decimals)",
            "  \"otherAmountThreshold\": \"995000000\", // minimum received at 0.5% slippage",
            "  \"slippageBps\": 50,",
            "  \"priceImpactPct\": \"0.0042\"     // 0.42%, already reflected in outAmount",
            "}",
            "",
            "// minimum = outAmount * (10000 - slippageBps) / 10000"
          ]
        }
      },
      {
        h: "Why the fill differs from expected output",
        p: [
          "Between the quote and the block that includes your transaction, other swaps change the pool reserves. A swap that lands a second later can fill anywhere between the floor and the expected output depending on price movement, the direction of those trades, and whether a searcher got in front of you.",
          "The difference between expected output and what you actually receive is not a fee. It is a mix of fresh market movement and, when slippage is wide, sandwich activity. Compare the landed fill with the quote to see which one you got."
        ],
        warn: "A wide slippage setting does not improve the expected output. It only lowers the minimum received. If a fill arrives far below expected, a wider tolerance let it through instead of reverting."
      }
    ],
    faq: [
      { q: "Is minimum received guaranteed?", a: "It is enforced by the swap program for that transaction: if the pool cannot deliver at least that amount, the instruction reverts. What is not guaranteed is that the transaction lands at all before the quote expires." },
      { q: "Why is my received amount higher than expected output?", a: "Price moved in your favour between the quote and the fill, or another route leg gave a better fill. Jupiter pays out what the pools deliver, not the quoted number." },
      { q: "Does price impact already sit inside expected output?", a: "Yes. outAmount is what the route returns after pool fees and your own price impact. Slippage only decides how much further below that number the swap may fill." },
      { q: "Which number does the transaction store?", a: "otherAmountThreshold. For an exact-in swap it is the minimum output; for an exact-out swap it is the maximum input. It is fixed when the swap transaction is built." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "Tolerance versus the price movement a trade actually receives." },
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "Why your own order moves the pool price before any slippage." },
      { h: "/qa/solana-jupiter-exact-out-swap.html", t: "Jupiter exact-out swaps", d: "How the same threshold flips from minimum output to maximum input." }
    ]
  },
  {
    slug: "solana-jupiter-swap-fee-breakdown",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Fees",
    question: "What fees are included in a Jupiter swap, and who keeps each one?",
    shortQ: "A Jupiter swap bundles several costs: the AMM pool fee inside the quoted price, Solana's 5,000-lamport base fee per signature, an optional priority fee, rent for any new token account, and an optional platform fee the app sets — Jupiter itself takes no separate swap fee on a standard route",
    title: "Jupiter Swap Fees Explained: Who Keeps Each One | AutoCat",
    desc: "A Jupiter swap has several separate cost lines: pool fee inside the quote, Solana base fee, priority fee, token account rent and any integrator platform fee. Here is who gets each.",
    keywords: "jupiter swap fees, jupiter fee breakdown, solana swap cost breakdown, jupiter platform fee, solana priority fee swap, token account rent swap, jupiter swap fee percentage",
    lede: "The number that matters — how much token you get out — is set by the pool's fee and your price impact, both folded into the quote. What sits separately on the transaction is Solana's own cost: a base fee for every signature, the priority fee that buys scheduling, rent for token accounts the swap creates, and whatever platform fee the app you use adds on top.",
    short: [
      { b: "The pool fee is inside the quote.", t: "Each AMM leg keeps its swap fee (for example 0.25% on a Raydium v4 pool) in the input token. It is already reflected in outAmount, so it never appears as its own line." },
      { b: "Solana charges base and priority fees.", t: "The base fee is 5,000 lamports per signature. The priority fee is compute unit price × compute unit limit divided by 1,000,000, charged whether the swap succeeds or fails." },
      { b: "Rent is a deposit, not a fee.", t: "A new token account reserves 754,475 lamports (0.000754 SOL) at today's 2,575 lamports/byte rent rate. It is refunded when you close the account." }
    ],
    blocks: [
      {
        h: "Every cost line in one swap",
        table: {
          head: ["Cost", "Typical amount", "Who keeps it", "Refundable"],
          rows: [
            ["AMM pool fee", "0.01%–1% of the trade, by pool", "Liquidity providers (protocol cut varies by pool)", "No"],
            ["Base fee", "5,000 lamports per signature", "Validator / network", "No"],
            ["Priority fee", "CU price × CU limit ÷ 1,000,000", "Validator (block producer)", "No"],
            ["Token account rent", "754,475 lamports per new ATA", "Held by the account itself", "Yes, on close"],
            ["Platform fee", "0% or the app's bps (e.g. 50 bps)", "The app that set platformFeeBps", "No"],
            ["Jito tip (optional)", "Set by you when bundling", "Validator via Jito", "No"]
          ]
        }
      },
      {
        h: "How the swap API adds a platform fee",
        p: [
          "Jupiter's swap API accepts <code>platformFeeBps</code> and a <code>feeAccount</code>. When an app passes them, the fee is taken in the input token and sent to that token account on every swap. When the field is absent — as on a standard quote from Jupiter's own site — there is no Jupiter swap fee.",
          "Wallet apps, Telegram bots and portfolio trackers often add their own fee. That fee behaves exactly like platformFeeBps: it is a line in the swap transaction paying the app's token account."
        ],
        code: {
          lines: [
            "# platform fee request fields (Jupiter Swap API v1)",
            "platformFeeBps=50            # 0.5% taken from the input token",
            "feeAccount=<token account owned by the app>",
            "",
            "# a quote without those fields has no platform fee",
            "# the quote response echoes platformFee { amount, feeBps } when one is set"
          ]
        }
      },
      {
        h: "Why a small swap can show a large SOL cost",
        p: [
          "A first swap with a new token often has to create an associated token account (ATA) for that token, which reserves its rent-exempt deposit. At the post-SIMD-0437 rate a 165-byte token account needs 754,475 lamports, so a swap quoted at 0.000005 SOL in fees can show about 0.00076 SOL leaving your wallet on the first trade.",
          "That SOL is not spent — it sits in the token account and comes back when you close the account after selling out. The true cost is the base fee, the priority fee and the pool fee."
        ],
        note: "The priority fee is charged on the compute unit limit you declare, not on the compute units the swap actually uses. A generous limit with a busy priority level is the usual reason a swap's SOL fee looks high."
      }
    ],
    faq: [
      { q: "Does Jupiter charge a fee to use its swap?", a: "The aggregator does not add a token fee to a standard route. Fees appear when an integrating app sets platformFeeBps, and those go to the app's fee account, not to Jupiter." },
      { q: "Is the ATA rent really returned?", a: "Yes, if you close the token account after the balance is zero. The rent stays in the account until then; closing returns the 754,475 lamports to your SOL balance." },
      { q: "Why is the fee line different from the quote's price impact?", a: "Price impact and pool fees change how many tokens you receive. The SOL fee line is the network cost of sending the transaction, paid in SOL on top of the trade." },
      { q: "Can I lower the priority fee on a swap?", a: "Yes, in the wallet or Jupiter's swap settings set a custom priority fee. Too low and the transaction may not land before its blockhash expires; the next block does not require the highest fee, just one competitive for the accounts you touch." }
    ],
    links: [
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "Why every fee is a multiple of 5,000", d: "The base fee per signature that every Solana transaction starts with." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the priority fee is calculated", d: "Why the declared compute unit limit sets the priority fee you pay." },
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "Token account rent is 754,475 now", d: "The current rent-exempt deposit for a 165-byte token account." }
    ]
  },
  {
    slug: "solana-jupiter-priority-fee-auto-setting",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Priority fee",
    question: "How does Jupiter choose the priority fee for a swap, and what does the auto setting do?",
    shortQ: "In auto mode Jupiter simulates the swap to set the compute unit limit, then prices the priority fee from recent network fees or a chosen priority level, and writes both into ComputeBudget instructions inside the transaction you sign",
    title: "Jupiter Priority Fee: What the Auto Setting Actually Does | AutoCat",
    desc: "Jupiter's auto priority fee simulates the route for a compute unit limit and sets a per-CU price from recent fee data. You can override it with a custom lamport amount or a capped priority level.",
    keywords: "jupiter priority fee auto, jupiter swap priority fee, jupiter prioritizationFeeLamports, jupiter dynamic compute unit limit, solana swap priority fee jupiter, jupiter custom priority fee, jupiter priorityLevelWithMaxLamports",
    lede: "Jupiter builds your swap transaction and adds <code>ComputeBudget</code> instructions for it. In auto mode it simulates the route to find how many compute units the swap needs, then picks a compute unit price from recent chain conditions. Both numbers land in the transaction before your wallet shows it, so the fee you see on the review screen is already Jupiter's estimate rather than the network's fixed rate.",
    short: [
      { b: "Auto is two instructions, not one.", t: "Jupiter sets a compute unit limit from a simulation of the route and a compute unit price for priority, then packs both as ComputeBudget instructions." },
      { b: "Auto follows recent demand.", t: "The price is chosen from recent prioritization fee data, not a constant. In a quiet block it is low; during congestion it rises so the swap can land." },
      { b: "You can override it.", t: "Pass a fixed lamport amount, or a priority level with a maximum cap, or turn priority fee off entirely in a wallet setting." }
    ],
    blocks: [
      {
        h: "How the auto fee is built",
        table: {
          head: ["Step", "What Jupiter does", "Where you see it"],
          rows: [
            ["Simulate the route", "Runs the swap instructions against current state to measure compute units", "The transaction's compute unit limit"],
            ["Pad the limit", "Raises the simulated figure with a safety margin", "Higher limit means higher priority fee at the same price"],
            ["Choose CU price", "Estimates from recent prioritization fee data for the accounts involved", "ComputeBudget setComputeUnitPrice"],
            ["Build the swap", "Adds the ComputeBudget instructions to the transaction", "Wallet review screen's network fee"]
          ]
        }
      },
      {
        h: "Overriding the fee in the swap API",
        p: [
          "The swap request accepts <code>prioritizationFeeLamports</code> as <code>\"auto\"</code>, a number, or an object with <code>priorityLevelWithMaxLamports</code>. Set <code>dynamicComputeUnitLimit: true</code> to let Jupiter set the limit from simulation; leave it false and the limit falls back to a fixed figure."
        ],
        code: {
          lines: [
            "// 1. auto (default on the website)",
            "\"prioritizationFeeLamports\": \"auto\"",
            "",
            "// 2. fixed total lamports added as the priority fee",
            "\"prioritizationFeeLamports\": 100000",
            "",
            "// 3. a named level with a ceiling",
            "\"prioritizationFeeLamports\": {",
            "  \"priorityLevelWithMaxLamports\": {",
            "    \"priorityLevel\": \"high\",",
            "    \"maxLamports\": 1000000",
            "  }",
            "}",
            "",
            "\"dynamicComputeUnitLimit\": true"
          ]
        }
      },
      {
        h: "When auto overpays",
        p: [
          "Auto is designed to land, not to be cheap. It pads the compute limit for safety, and the fee is computed from that padded limit, so a swap that uses 120,000 CU may still be billed on a 250,000 CU limit. During a quiet period the overpayment is a few thousand lamports.",
          "If you are doing many swaps, set <code>dynamicComputeUnitLimit</code> and cap the priority level, then compare the landed fee with what auto would have charged. A swap that is not time-sensitive can use a low fixed fee and simply retry if the blockhash expires."
        ],
        warn: "The auto setting never makes your price better — it only affects whether the transaction lands. Do not raise the fee to fix a price problem; fix slippage or the route instead."
      }
    ],
    faq: [
      { q: "Is Jupiter's auto priority fee the same as Jito's tip?", a: "No. Auto sets a normal priority fee in the block's fee market. A Jito tip is a separate SOL transfer in a Jito bundle and competes in Jito's auction instead." },
      { q: "What priority level should I choose?", a: "Medium is the usual balance for a normal swap. High or very high only when you need the swap in the next slot or two, such as during a fast price move; pair it with a max lamport cap so a congestion spike cannot overcharge you." },
      { q: "Does the compute unit limit change the swap result?", a: "No, as long as the limit covers what the swap uses. Set it too low and the transaction fails with an out-of-compute error; set it too high and the priority fee rises because the fee is charged on the limit." },
      { q: "Where can I see what Jupiter actually set?", a: "Open the transaction in Solscan or the Solana Explorer and find the ComputeBudget instructions: setComputeUnitLimit shows the limit and setComputeUnitPrice shows the micro-lamports per CU." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and the CU limit", d: "How the declared compute unit limit turns a unit price into lamports." },
      { h: "/qa/solana-computebudget-instruction-tags.html", t: "The four ComputeBudget tags", d: "What the bytes inside the ComputeBudget instructions mean." },
      { h: "/dev/priority-fee.html", t: "Priority fee calculator", d: "Work out the lamports a CU price and limit produce before you swap." }
    ]
  },
  {
    slug: "solana-jupiter-api-429-rate-limit",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · API",
    question: "Why is the Jupiter API returning 429 Too Many Requests?",
    shortQ: "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP with many users gets HTTP 429 until it slows down, uses an API key, or caches results",
    title: "Jupiter API 429 Too Many Requests: Causes and Fixes | AutoCat",
    desc: "Jupiter returns 429 when quote, swap or price requests exceed the rate limit for your IP or API key. Back off, add an API key on api.jup.ag, cache token data, and stop polling quotes.",
    keywords: "jupiter api 429, jupiter rate limit, jupiter api too many requests, jupiter quote api limit, jupiter api key, lite-api.jup.ag 429, solana jupiter api error",
    lede: "Jupiter exposes the lite endpoint at <code>lite-api.jup.ag</code> for low-volume use and the keyed endpoint at <code>api.jup.ag</code> for higher limits. Both count requests per time window. A bot that requests a fresh quote every second, or a browser extension that fans out one request per token in a wallet, runs into the limit quickly and gets HTTP 429 with a short error body.",
    short: [
      { b: "429 is the rate limiter, not an outage.", t: "The API is reachable and rejecting the volume. Retrying immediately makes the block longer; wait and back off." },
      { b: "Move to the keyed endpoint for real load.", t: "Pass an API key to api.jup.ag for a higher limit. The lite endpoint is meant for demos and light use." },
      { b: "Cache what does not change.", t: "Token lists and mint metadata change rarely. Quote only when the user is about to trade, and reuse a quote for a few seconds instead of polling." }
    ],
    blocks: [
      {
        h: "What counts against the limit",
        table: {
          head: ["Endpoint family", "Called for", "Cacheable"],
          rows: [
            ["/swap/v1/quote", "Every quote refresh", "Only for seconds — prices move"],
            ["/swap/v1/swap", "Building the transaction", "No — sign immediately"],
            ["/price/v3", "USD prices for tokens", "Yes, short windows"],
            ["/tokens/v2/search", "Token names, symbols, decimals", "Yes, minutes to hours"],
            ["/ultra/v1/order", "Ultra swap orders", "No"]
          ]
        }
      },
      {
        h: "A backoff wrapper that respects 429",
        p: [
          "Handle 429 as a normal response: read any <code>Retry-After</code> header, wait with exponential backoff and jitter, and cap retries. Do not parallelise retries — that is what triggered the limit."
        ],
        code: {
          lines: [
            "async function jupFetch(url, opts = {}, tries = 4) {",
            "  let wait = 500;",
            "  for (let i = 0; i < tries; i++) {",
            "    const res = await fetch(url, {",
            "      ...opts,",
            "      headers: { ...(opts.headers || {}), \"x-api-key\": process.env.JUP_API_KEY || \"\" }",
            "    });",
            "    if (res.status !== 429) return res;",
            "    const retryAfter = Number(res.headers.get(\"retry-after\"));",
            "    const delay = retryAfter ? retryAfter * 1000 : wait + Math.random() * 250;",
            "    await new Promise(r => setTimeout(r, delay));",
            "    wait *= 2;",
            "  }",
            "  throw new Error(\"Jupiter rate limit: gave up after retries\");",
            "}"
          ]
        }
      },
      {
        h: "Designing a bot that stays under the limit",
        p: [
          "Quote once per user action, not on a timer. If a dashboard needs live prices for many tokens, call the price endpoint once with a comma-separated <code>ids</code> list rather than once per token. Cache token metadata for the session.",
          "When many users share one server IP, every user's quote counts against the same key. Issue one quote per order and reuse it for the few seconds a confirmation screen stays open; re-quote only right before signing."
        ],
        note: "If you use a proxy or a VPN, your IP may be shared with other callers who already exhausted the lite limit. A keyed endpoint identifies your traffic separately."
      }
    ],
    faq: [
      { q: "Does Jupiter publish the exact rate limit?", a: "The limit is tiered by endpoint and plan and is not fixed in the docs. Treat lite as low-volume only, add an API key for production, and always implement 429 backoff regardless of the plan." },
      { q: "Why do I get 429 from a browser page but not from curl?", a: "The browser page also loads the site's other API calls and may be behind a shared office or VPN IP. The limit is on the IP or key across all callers, not on one tab." },
      { q: "Can I get around the limit by changing IP?", a: "It is a rate limit, not a ban, so your service will keep tripping it at the same volume. Fix the request pattern or buy the higher tier; rotating IPs is fragile and often blocked." },
      { q: "Is a 429 charged?", a: "No. A rejected request is not billed and does not build a transaction. It only costs you latency, which matters when the quote would already be stale by the time you retry." }
    ],
    links: [
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 and backoff", d: "The same rate-limit pattern on the RPC side, with Retry-After handling." },
      { h: "/qa/solana-jupiter-price-api-v3.html", t: "Jupiter Price API v3", d: "How to batch token price lookups in one call instead of one per token." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "What the quote endpoint is doing behind each request." }
    ]
  },
  {
    slug: "solana-jupiter-price-api-v3",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Price API",
    question: "How do I get the current USD price of a Solana token from Jupiter's Price API?",
    shortQ: "Call the Price API v3 endpoint with a comma-separated list of mint addresses in ids, and read usdPrice from the object keyed by each mint — it is a spot price from Jupiter's routing data, not a tradeable quote",
    title: "Jupiter Price API v3: Get a Solana Token's USD Price | AutoCat",
    desc: "Jupiter Price API v3 returns usdPrice per mint from GET /price/v3?ids=... in one call. Learn the response shape, the v2 difference, and when a quote is the better price source.",
    keywords: "jupiter price api, jupiter price v3, lite-api.jup.ag price v3, solana token usd price api, jupiter usdPrice, jupiter token price endpoint, get solana token price api",
    lede: "Jupiter's Price API returns a USD price for any mint its routers know, derived from the pools it indexes. Version 3 takes a list of mints on one GET request and answers with one object per mint. It is the right call for showing a portfolio value or a token's dollar price; it is not the number to use when you are about to execute a swap, because the execution price comes from a quote.",
    short: [
      { b: "One call, many mints.", t: "Pass several mint addresses separated by commas in ids. The response is keyed by mint, so you do not need one request per token." },
      { b: "Read usdPrice, not a formatted string.", t: "In v3 the price arrives as a number under usdPrice with decimals and a block id. v2's nested data object and string price field are the format old code expects." },
      { b: "Price is not a quote.", t: "The Price API gives a spot USD value. For a swap use /swap/v1/quote, which includes pool fees and price impact for your actual size." }
    ],
    blocks: [
      {
        h: "The request and the response",
        code: {
          lines: [
            "GET https://lite-api.jup.ag/price/v3?ids=So11111111111111111111111111111111111111112,EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
            "",
            "// 200 OK (abridged shape)",
            "{",
            "  \"So11111111111111111111111111111111111111112\": {",
            "    \"usdPrice\": 0,",
            "    \"decimals\": 9,",
            "    \"blockId\": 0,",
            "    \"priceChange24h\": 0",
            "  },",
            "  \"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v\": {",
            "    \"usdPrice\": 1,",
            "    \"decimals\": 6,",
            "    \"blockId\": 0",
            "  }",
            "}",
            "",
            "// example only: the real response carries live numbers under these fields"
          ]
        }
      },
      {
        h: "v2 and v3 return different shapes",
        table: {
          head: ["Detail", "Price API v2", "Price API v3"],
          rows: [
            ["URL path", "/price/v2", "/price/v3"],
            ["Response root", "data object", "object keyed directly by mint"],
            ["Price field", "price (string)", "usdPrice (number)"],
            ["Missing token", "id present with price null", "id usually absent"],
            ["Extra fields", "mintSymbol, vsToken", "decimals, blockId, priceChange24h"]
          ]
        }
      },
      {
        h: "Handling tokens that have no price",
        p: [
          "A brand-new token with no indexed liquidity may be missing from the response or come back with a zero price. Treat absence as unknown, not as zero, or a portfolio will show fake losses. Fall back to the last good value, or mark the token unpriced in the UI.",
          "For a SOL-denominated value, it is usually more stable to price the token in SOL through a quote and multiply by the SOL/USD price, than to ask for two separate USD prices whose block times differ."
        ],
        note: "Prices come from the same pools the router uses. A token whose only pool is a thin one can show a large usdPrice that you could not actually sell at — check the quote or the pool depth before trusting it for a position size."
      }
    ],
    faq: [
      { q: "Is the Jupiter Price API free?", a: "The lite endpoint is usable at low volume without a key and is subject to rate limits. Production apps should use a keyed endpoint and cache prices for the seconds they stay fresh." },
      { q: "Why does the price differ from DexScreener?", a: "Each service picks its pools and weights them differently. Jupiter's price reflects the routes its router indexes; a token with several pools can show a slightly different last price on each site." },
      { q: "How fresh is the price?", a: "It is computed from recent pool state at the block named in blockId. For a trading decision, compare blockId with the current slot and re-quote when it lags." },
      { q: "Can I get historical prices?", a: "No, the Price API returns current spot prices only. For history you need a chart or historical data provider, or read the pool's swap events yourself." }
    ],
    links: [
      { h: "/qa/solana-jupiter-api-429-rate-limit.html", t: "Jupiter API 429 rate limits", d: "How batching price ids avoids tripping the request limit." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "How routes, pools and fee tiers produce different quoted prices." },
      { h: "/qa/solana-swap-effective-price-vs-spot-price.html", t: "Spot price vs effective price", d: "Why the USD price is not what your large swap will fill at." }
    ]
  },
  {
    slug: "solana-jupiter-onlydirectroutes-restrict-intermediate",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · API",
    question: "What do onlyDirectRoutes and restrictIntermediateTokens do in a Jupiter quote?",
    shortQ: "onlyDirectRoutes=true removes multi-hop routes so the swap uses one pool, and restrictIntermediateTokens=true keeps routes from hopping through obscure intermediate tokens — both make a route simpler and safer to verify at the cost of a possibly worse price",
    title: "Jupiter onlyDirectRoutes and restrictIntermediateTokens | AutoCat",
    desc: "onlyDirectRoutes forces single-hop Jupiter routes and restrictIntermediateTokens blocks obscure middle tokens. Both flags trade route quality for a simpler, easier-to-verify swap transaction.",
    keywords: "jupiter onlyDirectRoutes, jupiter restrictIntermediateTokens, jupiter quote parameters, jupiter direct route swap, jupiter multi hop route, jupiter swap flags, jupiter route filter",
    lede: "Jupiter's quote parameters are mostly about price, but two flags change which routes are allowed at all. <code>onlyDirectRoutes</code> bans intermediate hops: SOL to TOKEN must go through a pool that holds both. <code>restrictIntermediateTokens</code> still allows hops, but only through a small set of trusted intermediate mints. Both reduce the number of programs and token accounts a transaction touches.",
    short: [
      { b: "onlyDirectRoutes removes hops.", t: "With it set, the route cannot pass through USDC or wSOL in the middle. You get a single pool swap — fewer instructions, fewer accounts, simpler to inspect." },
      { b: "restrictIntermediateTokens narrows the middle.", t: "Multi-hop routes stay possible, but only through Jupiter's vetted intermediate list instead of any token a pool happens to pair with." },
      { b: "Both can worsen the price.", t: "If the direct pool is thin or the best route needs a trusted hop that is not on the list, the quote is worse or unavailable. Use them for safety or debugging, not for best execution." }
    ],
    blocks: [
      {
        h: "What the two flags compare",
        table: {
          head: ["Parameter", "What it restricts", "Result", "Best used for"],
          rows: [
            ["onlyDirectRoutes=true", "No intermediate mint at all", "One hop, one pool", "Inspecting a transaction, tiny swaps, reducing failures"],
            ["restrictIntermediateTokens=true", "Only trusted intermediate mints allowed", "Multi-hop through approved mints only", "Apps showing a verified route to users"],
            ["Neither (default)", "Nothing", "Any indexed route and split", "Best price on normal swaps"]
          ]
        }
      },
      {
        h: "Request with the flags",
        code: {
          lines: [
            "GET https://lite-api.jup.ag/swap/v1/quote",
            "  ?inputMint=So11111111111111111111111111111111111111112",
            "  &outputMint=<TOKEN_MINT>",
            "  &amount=100000000",
            "  &slippageBps=100",
            "  &onlyDirectRoutes=true",
            "  &restrictIntermediateTokens=true",
            "",
            "// routePlan will show a single swapInfo when onlyDirectRoutes is on",
            "// if no direct pool has enough liquidity the API returns an error"
          ]
        }
      },
      {
        h: "When a hop is the only market",
        p: [
          "Most new Solana tokens launch with a SOL pair only. A token with no SOL pool but a small USDC pool needs a hop through USDC, so <code>onlyDirectRoutes</code> would leave you with no route at all. Similarly a long-tail token that pairs only with another memecoin may need that token as a hop, which <code>restrictIntermediateTokens</code> would block.",
          "For debugging a failed swap, turning on these flags tells you whether the failure sits in a hop leg or in the direct pool. If the direct-only route succeeds, the problem was one of the intermediate pools or its program."
        ],
        warn: "A restricted route is not automatically safe. A direct pool can still be a scam pool with a fake token. Route flags change how the swap is built, not who the token is."
      }
    ],
    faq: [
      { q: "Does onlyDirectRoutes disable split routes?", a: "It removes both multi-hop legs and the extra hops that splits usually need. A single pool still fills one leg, so the route collapses to one swap with one percent value." },
      { q: "Which intermediate tokens are trusted?", a: "Jupiter maintains the list of mints it considers safe and liquid as routing intermediates, such as SOL, USDC and USDT. The list changes over time; check the routePlan labels on the quote to see which mints are used." },
      { q: "Why would an app set restrictIntermediateTokens?", a: "It keeps a user's swap from being routed through a random low-liquidity token that was paired by a third party, which reduces the number of programs and accounts the transaction must trust." },
      { q: "Do these flags change fees?", a: "They do not change the swap fee formula, but they change the pools used. A worse route means more price impact, and more hops means higher compute units and possibly a higher priority fee." }
    ],
    links: [
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "How an aggregator chooses between direct and multi-hop routes." },
      { h: "/qa/solana-jupiter-split-route-multiple-pools.html", t: "Why Jupiter splits a swap", d: "What the default route looks like when these flags are off." },
      { h: "/qa/solana-router-program-id-verify.html", t: "Check which program a swap calls", d: "Verify the programs in a built route before you sign." }
    ]
  },
  {
    slug: "solana-jupiter-route-plan-read",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · API",
    question: "How do I read the routePlan in a Jupiter quote response?",
    shortQ: "routePlan is an ordered array of legs: each entry has swapInfo with the AMM label, ammKey, input and output mints, raw inAmount and outAmount plus feeAmount, and a percent for that leg's share of the input — convert raw amounts with token decimals before displaying them",
    title: "How to Read Jupiter's routePlan Array (Leg by Leg) | AutoCat",
    desc: "A Jupiter quote's routePlan lists each leg it will execute: pool label, ammKey, mints, raw amounts, fee and percent. Learn the fields and how to turn them into a readable route.",
    keywords: "jupiter routePlan, jupiter quote response, jupiter swapInfo, jupiter ammKey, jupiter quote legs, jupiter route plan percent, jupiter api response fields",
    lede: "The top-level <code>outAmount</code> of a Jupiter quote tells you what the whole swap returns. <code>routePlan</code> tells you how: which AMMs, which mints, in what order, and what share of the input each leg gets. It is the field to read when you want to explain a price, debug a failed swap, or check that a suspicious token is not being used as an intermediate hop.",
    short: [
      { b: "Each entry is one swap leg.", t: "swapInfo names the AMM and the two mints. The legs are ordered: the output mint of one leg is the input of the next when the route hops." },
      { b: "percent is the split share.", t: "For a split route, percent says what portion of the input went through that leg. In a simple chain every leg shows 100." },
      { b: "Amounts are raw base units.", t: "inAmount, outAmount and feeAmount are integers in the token's smallest unit. Divide by 10^decimals for each mint before showing a number." }
    ],
    blocks: [
      {
        h: "The fields inside one routePlan entry",
        table: {
          head: ["Field", "Meaning", "Example"],
          rows: [
            ["swapInfo.ammKey", "Public key of the pool or AMM account", "58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwMihLYQo2"],
            ["swapInfo.label", "AMM name Jupiter displays", "Raydium CLMM"],
            ["swapInfo.inputMint / outputMint", "The pair this leg trades", "SOL → USDC"],
            ["swapInfo.inAmount / outAmount", "Raw amounts for this leg", "600000000 → ..."],
            ["swapInfo.feeAmount / feeMint", "Fee taken by the AMM on this leg", "1500000 / USDC"],
            ["percent", "Share of the input routed here", "60"],
            ["bps", "Optional basis-point share for split routes", "null or number"]
          ]
        }
      },
      {
        h: "Turning routePlan into a readable route",
        code: {
          lines: [
            "function describeRoute(quote, decimals) {",
            "  const d = (m) => decimals[m] ?? 0;",
            "  const fmt = (raw, mint) => (Number(raw) / 10 ** d(mint)).toLocaleString();",
            "  return quote.routePlan.map((leg) => {",
            "    const s = leg.swapInfo;",
            "    const share = leg.percent != null ? ` ${leg.percent}%` : \"\";",
            "    return `${s.label}${share}: ${fmt(s.inAmount, s.inputMint)} → ${fmt(s.outAmount, s.outputMint)}`;",
            "  }).join(\" | \");",
            "}",
            "",
            "// Raydium CLMM 60%: 0.6 → 95.1 | Orca Whirlpool 40%: 0.4 → 63.3 | Meteora DLMM 100%: 158.4 → 1,000,000"
          ]
        }
      },
      {
        h: "Reading it for errors and safety",
        p: [
          "A route with more legs has more programs that can fail. Count the entries before you sign: a four-leg split route uses more compute units and may need a higher limit than the wallet's default.",
          "Check the intermediate mints. A route that goes SOL → obscure_token → your_token means a pool involving that obscure token is either mispriced or being used to fill your order. If you did not expect that hop, turn on <code>restrictIntermediateTokens</code> and re-quote.",
          "After the swap lands, compare the landed amounts with the routePlan. If a leg shows a large feeAmount relative to its outAmount, the pool's fee tier is doing much of the work — that is the fee you pay for that leg."
        ],
        note: "ammKey is the pool account, not the token mint. Looking it up on Solscan shows the pool's reserves, fee tier and program, which is the quickest way to confirm the label Jupiter returned."
      }
    ],
    faq: [
      { q: "Why do some legs have percent set to null?", a: "For multi-hop chain routes and exact-out quotes, the split percentage is not meaningful for every leg. Treat null as 100% of the flow that reaches that leg rather than an error." },
      { q: "What is feeAmount on each leg?", a: "It is the AMM's swap fee on that leg, in the fee mint (usually the input token), already deducted from outAmount. It is not Jupiter's fee or the network fee." },
      { q: "Why does the route change between two identical quote calls?", a: "Pools move between requests. Jupiter re-evaluates reserves and fees on every quote, so a few seconds can change both the label order and the split percentages." },
      { q: "Is the routePlan the final transaction instruction list?", a: "No. The swap transaction adds account creation, wrap and unwrap for wSOL, ComputeBudget instructions and token transfers around these legs. routePlan is the swap portion's summary." }
    ],
    links: [
      { h: "/qa/solana-jupiter-split-route-multiple-pools.html", t: "Why Jupiter splits across pools", d: "How the percent field maps to a split route." },
      { h: "/qa/solana-jupiter-onlydirectroutes-restrict-intermediate.html", t: "Direct routes and intermediate tokens", d: "Two flags that change what routePlan is allowed to contain." },
      { h: "/qa/solana-defi-program-ids-jupiter-raydium-orca-meteora.html", t: "DEX program IDs", d: "Match a routePlan leg's AMM label to the program that executes it." }
    ]
  },

  {
    slug: "solana-dex-aggregator-vs-direct-pool-swap",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · DEX",
    question: "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
    shortQ: "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler — one program, fewer compute units and less to verify — so the right choice depends on the trade size and how much you trust the route",
    title: "Jupiter vs Swapping Directly on Raydium or Orca | AutoCat",
    desc: "Jupiter compares pools and splits routes for a better price. A direct Raydium or Orca swap uses one program with less compute. Here is when each wins on Solana.",
    keywords: "jupiter vs raydium swap, dex aggregator vs direct swap solana, swap directly on raydium, jupiter aggregator better price, solana swap route choice, orca direct swap, jupiter raydium orca comparison",
    lede: "A DEX pool quotes one price from one curve. Jupiter asks many pools for a quote, picks the best combination and often splits your order across several. That is why the aggregator usually wins on price, especially for size. A direct swap on Raydium or Orca skips the aggregator program: the transaction is shorter, uses fewer compute units and only trusts the pool you chose — a real advantage for small trades and for anyone who wants a route they can check by hand.",
    short: [
      { b: "Aggregator wins on price.", t: "Jupiter compares Raydium, Orca, Meteora and others and can split one order across pools, which usually beats any single pool for the same amount." },
      { b: "Direct wins on simplicity.", t: "A pool swap calls one AMM program with fewer accounts and lower compute. There is no router contract in the middle to trust or verify." },
      { b: "Size decides the gap.", t: "For a tiny swap on a deep pool the two prices are nearly identical and the direct swap's lower compute may cost less in fees. For a large order, the aggregator's split is worth much more." }
    ],
    blocks: [
      {
        h: "Side-by-side comparison",
        table: {
          head: ["Consideration", "Jupiter (aggregator)", "Direct Raydium / Orca swap"],
          rows: [
            ["Price on a large order", "Best — compares and splits across pools", "One pool's curve only"],
            ["Price on a tiny swap", "Nearly the same", "Nearly the same"],
            ["Programs to trust", "Router program plus each pool program", "One pool program"],
            ["Compute units", "Higher — more legs and account creation", "Lower — one swap instruction set"],
            ["Failure points", "Every leg must succeed", "The one pool must succeed"],
            ["Best for", "Normal trades, large size, unknown pairs", "Small trades, verifying a pool, apps that want a simple route"]
          ]
        }
      },
      {
        h: "The same swap through each route",
        p: [
          "You can compare before choosing. Ask Jupiter to quote the pair with the <code>dexes</code> parameter restricted to one AMM, and read the pool page's own quote beside it. If the numbers are within rounding, take the simpler transaction."
        ],
        code: {
          lines: [
            "# Jupiter quote, all DEXs allowed",
            "GET /swap/v1/quote?inputMint=SOL&outputMint=TOKEN&amount=1000000000&slippageBps=50",
            "",
            "# Jupiter quote forced through one DEX program",
            "GET /swap/v1/quote?...&dexes=Raydium",
            "",
            "# compare the top-level outAmount of both quotes with the amount",
            "# shown on the Raydium pool page for the same input"
          ]
        }
      },
      {
        h: "What “direct” actually saves",
        p: [
          "A direct swap still pays the same pool fee, the same base fee and the same priority-fee formula. It saves two things: the extra instructions and accounts the router adds, which lowers compute units (and thus the priority fee at a given CU price), and the need to trust a second program.",
          "The aggregator's router is a well-known program, but every route it builds also calls the pool programs named in the quote. If you are checking a transaction before signing, a direct swap is easier to read: one program, one pool, one pair of token transfers."
        ],
        warn: "A direct swap on the pool's official page is not safer if you reached that page through a sponsored ad or a lookalike domain. Verify the site and the pool address, not just the program."
      }
    ],
    faq: [
      { q: "Does Jupiter charge more fees than a direct pool?", a: "No. Jupiter does not add a swap fee to its standard route; the pool fee is the same either way. The aggregator can cost slightly more compute, which affects the priority fee, and an integrating app may add a platform fee on top." },
      { q: "Can a direct pool swap get a better price than Jupiter?", a: "Yes, when the pool moved since Jupiter's last index update, or when Jupiter's split pushed more through a pool with a higher fee. Re-quote right before signing and compare." },
      { q: "Why do some tokens only work on a direct pool?", a: "Jupiter routes only pools it has indexed and mints its router understands. A very new pool, or a Token-2022 mint with extensions the router does not pass, can require swapping directly on the DEX that hosts the pool." },
      { q: "Which is better for a bot?", a: "A bot usually wants Jupiter's route to get the best price, with a compute unit limit set high enough for a split route. A bot doing many tiny swaps on a known deep pool may prefer a direct swap for the lower and more predictable compute cost." }
    ],
    links: [
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "How an aggregator compares and splits routes across pools." },
      { h: "/qa/solana-router-program-id-verify.html", t: "Verify the program a swap calls", d: "How to read the program IDs inside a swap transaction before signing." },
      { h: "/qa/solana-defi-program-ids-jupiter-raydium-orca-meteora.html", t: "Solana DEX program IDs", d: "The program addresses behind Jupiter, Raydium, Orca and Meteora swaps." }
    ]
  },
  {
    slug: "solana-swap-price-differs-wallet-preview",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Swaps",
    question: "Why did my Solana swap execute at a different price than the wallet preview showed?",
    shortQ: "The preview is a quote from a few seconds earlier — the pool moved, slippage allowed a worse fill, or the wallet showed a mid price without price impact and platform fee — so the landed fill differs from the preview by normal execution drift, not by a bug",
    title: "Why Your Solana Swap Filled at a Different Price Than Preview | AutoCat",
    desc: "A wallet swap preview is a stale quote. Pool movement, slippage tolerance, price impact and platform fees all make the landed fill differ. Learn how much drift is normal and when to worry.",
    keywords: "solana swap price different than preview, phantom swap worse price, jupiter swap executed different price, solana swap slippage preview, wallet swap price changed, solana swap fill price, phantom swap price impact",
    lede: "When a wallet shows “you receive about X,” it is showing a quote taken at that moment. Your transaction is signed, sent, scheduled into a block and executed later — a second or several later — against pools that have changed. The fill has to fall somewhere between the expected output and the minimum received you set with slippage. Drift inside that band is how swaps work; drift outside it, or a fill below your minimum, is the case worth investigating.",
    short: [
      { b: "The preview is a quote, not a promise.", t: "Between preview and execution other swaps move the pool. The landed fill can be anywhere between expected output and the minimum received floor." },
      { b: "Slippage sets how far it may drift.", t: "With 1% slippage the swap may fill down to 99% of the preview; with 5% it may fill down to 95%. A wider tolerance turns a failed swap into a worse fill." },
      { b: "Compare the right two numbers.", t: "Check the landed output against the quote's minimum received, not against the big headline number on the preview screen." }
    ],
    blocks: [
      {
        h: "Usual reasons the fill differs from the preview",
        table: {
          head: ["Reason", "How big a gap", "What to do"],
          rows: [
            ["Pool price moved before landing", "Small, within slippage", "Nothing — normal execution drift"],
            ["Preview showed mid price without price impact", "Grows with your size", "Compare with the quote's expected output, which includes impact"],
            ["Wide slippage tolerance", "Up to the tolerance", "Tighten slippage; reduce size if impact is large"],
            ["Route changed between quote and swap", "Small to moderate", "Re-quote right before signing"],
            ["Wallet or app platform fee", "Fixed bps", "Read the fee line in the review breakdown"],
            ["Sandwich attack", "Large, near the squeeze limit", "Use lower slippage, smaller size, or Jito/MEV protection"]
          ]
        }
      },
      {
        h: "How to check what actually happened",
        p: [
          "Open the transaction on Solscan and read the token balance changes for your wallet: the input token left and output token received. Convert both with decimals to get the executed price. Compare that with the quote's <code>otherAmountThreshold</code> — if the output is at or above it, the swap did exactly what the transaction allowed."
        ],
        code: {
          lines: [
            "# copied from the quote before signing",
            "inAmount  = 500000000        # 0.5 SOL",
            "outAmount = 1000000000       # expected 1,000,000 tokens",
            "slippage  = 1%               # minimum received = 990,000 tokens",
            "",
            "# copied from Solscan token balance changes after landing",
            "received  = 993,200 tokens",
            "",
            "// 993,200 is above the 990,000 floor and below the 1,000,000 quote",
            "// -> normal drift of 0.68%, inside the slippage you signed"
          ]
        }
      },
      {
        h: "When the difference is not normal",
        p: [
          "If the landed output is below the minimum received the transaction should have reverted — so a fill far below the floor is a signal to check the mint and the program that executed. Verify the token mint in the balance change is the one you meant to buy. A different mint with a similar name is the common way a “bad fill” is actually a wrong token.",
          "If the difference is consistently near your slippage limit, the swap is very likely being sandwiched by a searcher. Lower the tolerance, split the trade into smaller pieces, or route through a protected path such as a Jito bundle or an aggregator option with MEV protection."
        ],
        warn: "Do not “fix” a wide price gap by raising slippage. That lets the next swap fill even worse. Fix the cause — size, route or protection."
      }
    ],
    faq: [
      { q: "Is a 1% worse fill normal on a Solana swap?", a: "On a large or volatile token, yes, if your slippage allowed it and the pool moved. On SOL/USDC with 0.1% slippage, a 1% drift cannot land — the swap would revert instead." },
      { q: "Why does the wallet preview show a better price than Jupiter?", a: "The wallet may display a route quote before adding its platform fee, or a cached quote from a different route. The transaction's threshold is the real bound; check the fee breakdown before signing." },
      { q: "Does a higher priority fee get me a better price?", a: "No. It only changes how fast the transaction lands. A faster landing means less time for the pool to move, which is why the fill is closer to the preview — but the price itself is still the pool's." },
      { q: "What if my swap failed instead of filling worse?", a: "That is slippage doing its job: the pool moved past your minimum received, so the program reverted and you kept your tokens. Re-quote and try again." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "How tolerance turns price movement into either a fill or a revert." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich glossary", d: "How a searcher pushes a fill toward the slippage limit." },
      { h: "/qa/solana-swap-effective-price-vs-spot-price.html", t: "Effective price vs spot price", d: "Why the chart price is never what a sizeable swap fills at." }
    ]
  },
  {
    slug: "solana-swap-effective-price-vs-spot-price",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Swaps",
    question: "What is the effective price of a swap, and why is it worse than the spot price?",
    shortQ: "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee — while spot price is just the pool's reserve ratio before your trade, so the effective price is always worse on an AMM",
    title: "Effective Price vs Spot Price on a Solana Swap | AutoCat",
    desc: "Effective price is how much you actually paid per token after price impact and fees. Spot price is the reserve ratio before your trade. An example shows why they differ.",
    keywords: "effective price swap solana, spot price vs execution price, solana swap price impact, average fill price amm, effective price formula, raydium spot price, swap execution price",
    lede: "On an AMM there is no order book with a single price. The pool holds two reserves and the ratio of those reserves is the <i>spot price</i>. Your trade walks the curve and settles at an average price — the <i>effective price</i> — that includes the pool fee and the price move your own order caused. The gap between the two is the cost of the trade before network fees.",
    short: [
      { b: "Spot is the price before you trade.", t: "Spot price is reserve of one token divided by the reserve of the other. It is the price the next tiny trade would get." },
      { b: "Effective is what you actually paid.", t: "Effective price is your input divided into your output. It is always at least as bad as spot, and gets worse as your size grows." },
      { b: "The difference has a formula.", t: "On a constant-product pool, price impact is roughly order size ÷ (reserve + order size), plus the pool fee on top." }
    ],
    blocks: [
      {
        h: "A worked example on a constant-product pool",
        p: [
          "Take a pool with 100 SOL and 1,000,000 TOKEN. Spot price is 10,000 TOKEN per SOL. Sell SOL into it with the common 0.25% pool fee and the effective price falls with every size:"
        ],
        table: {
          head: ["Sell", "Fee-adjusted input", "TOKEN received", "Effective price (TOKEN/SOL)", "Gap to spot"],
          rows: [
            ["0.1 SOL", "0.09975", "996.5", "9,965", "0.35%"],
            ["1 SOL", "0.9975", "9,876.5", "9,876", "1.24%"],
            ["5 SOL", "4.9875", "47,506", "9,501", "4.99%"],
            ["10 SOL", "9.975", "90,702", "9,070", "9.30%"]
          ]
        }
      },
      {
        h: "The formulas behind the table",
        code: {
          lines: [
            "// constant-product pool: x = SOL reserve, y = TOKEN reserve, k = x * y",
            "// fee f = 0.0025 (0.25%)",
            "dx_eff = dx * (1 - f)",
            "dy     = y * dx_eff / (x + dx_eff)",
            "",
            "spot_price      = y / x",
            "effective_price = dy / dx",
            "",
            "// price impact on input (fee-free), spot vs the new spot:",
            "impact = dx / (x + dx)",
            "",
            "// example: x=100, y=1e6, dx=1 -> impact = 1/101 = 0.99%",
            "// plus the 0.25% fee -> effective gap = 1.24%"
          ]
        }
      },
      {
        h: "Where to see both prices",
        p: [
          "The pool page on Raydium or Orca shows the spot price from reserves. The swap confirmation shows what you actually receive for your input — that is the effective price. Jupiter's quote <code>outAmount</code> divided by your <code>inAmount</code> is the effective price of the whole route, including every leg's fee and impact.",
          "For a small swap the two are close. When the effective price is several percent off spot, check whether the gap is price impact (your size against the pool) or a price difference across routes (the pool is stale and a better pool exists)."
        ],
        note: "A round trip pays the gap twice: once on the way in and once on the way out, plus fees again. That is why a token needs to rise more than twice the one-way gap just to break even."
      }
    ],
    faq: [
      { q: "Is effective price the same as average fill price?", a: "Yes. Both mean total input divided into total output. Some interfaces call it execution price or fill price; the number is the same." },
      { q: "Why does the chart show the spot price instead of the effective price?", a: "Charts show market price, which is the last traded or reserve ratio price. It is a price for tiny trades. Your own order's impact is only known once you enter a size." },
      { q: "Can the effective price ever be better than spot?", a: "On a single pool, no — impact always moves against you. Across a route, if the spot price you compared against was on a worse pool, the effective price on the better pool can look better than that other pool's spot." },
      { q: "Does slippage tolerance change the effective price?", a: "Not directly. Slippage only sets the worst effective price you will accept. The effective price is determined by the pool at the moment of execution." }
    ],
    links: [
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "Why your own order moves the pool price before any fee." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "Tolerance versus the actual difference between quote and fill." },
      { h: "/guides/calculate-amm-slippage-before-selling.html", t: "Calculate AMM slippage first", d: "Work out the effective price of a size before you sign." }
    ]
  },
  {
    slug: "solana-router-program-id-verify",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Safety",
    question: "How do I check which DEX program a swap transaction actually calls?",
    shortQ: "Open the transaction on Solscan or the Solana Explorer and list the programs in its instructions — a normal Jupiter swap calls the Jupiter program, ComputeBudget, the Token programs and the named AMM, so any unknown program or plain SOL transfer is the thing to stop on",
    title: "How to Check Which Program a Solana Swap Transaction Calls | AutoCat",
    desc: "Before signing a swap, check the programs it invokes. A normal swap uses Jupiter or a DEX program, ComputeBudget and the Token program. An unknown program or SOL transfer is a red flag.",
    keywords: "solana swap transaction programs, how to verify solana swap transaction, jupiter program id, solana transaction instructions check, solscan inspect swap, phantom transaction review, solana drainer swap",
    lede: "Your wallet signs a transaction, not a website, so the only thing that matters is what the transaction instructions say. A legitimate swap calls a small, known set of programs: an aggregator or AMM program, the ComputeBudget program, the Token program (or Token-2022), the associated token account program and occasionally System. Anything else — especially a bare SOL transfer to an address you do not know — is worth stopping for.",
    short: [
      { b: "Read the program list, not the site.", t: "In the wallet review or on a block explorer, list every program the transaction invokes. The website you clicked is not proof of what was built." },
      { b: "Know the usual programs.", t: "A Jupiter route, ComputeBudget, the Token program, the ATA program and the pool program are the normal set for a swap." },
      { b: "Stop on unknown programs.", t: "An unfamiliar program ID, a System transfer to a random address, or a SetAuthority instruction inside a “swap” is a drainer pattern." }
    ],
    blocks: [
      {
        h: "The programs a normal swap uses",
        table: {
          head: ["Program", "ID", "Why it appears"],
          rows: [
            ["Jupiter Aggregator v6", "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4", "Builds the route across pools"],
            ["ComputeBudget", "ComputeBudget111111111111111111111111111111", "Sets compute limit and priority fee"],
            ["Token program", "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", "Moves SPL tokens"],
            ["Token-2022", "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb", "Only when a leg uses a 2022 mint"],
            ["Associated Token Account", "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL", "Creates a missing token account"],
            ["Raydium AMM v4", "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8", "When a route leg uses a Raydium v4 pool"],
            ["Orca Whirlpool", "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc", "When a route leg uses an Orca Whirlpool"],
            ["System program", "11111111111111111111111111111111", "SOL transfers, wSOL wrap and rent"]
          ]
        }
      },
      {
        h: "Reading the invoked programs from RPC",
        p: [
          "When you have the transaction signature, <code>getTransaction</code> with <code>jsonParsed</code> returns the instructions with a <code>programId</code> each. Map them to the table above."
        ],
        code: {
          lines: [
            "const res = await fetch(RPC_URL, {",
            "  method: \"POST\",",
            "  headers: { \"content-type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1, method: \"getTransaction\",",
            "    params: [signature, { encoding: \"jsonParsed\", maxSupportedTransactionVersion: 0 }]",
            "  })",
            "}).then(r => r.json());",
            "",
            "const ixs = res.result.transaction.message.instructions;",
            "const programs = [...new Set(ixs.map(i => i.programId))];",
            "console.log(programs);",
            "// expected for a swap: JUP6..., ComputeBudget..., Tokenkeg..., AToken..., plus the DEX program"
          ]
        }
      },
      {
        h: "What a drainer swap looks like instead",
        p: [
          "A fake swap page often builds a transaction that does not swap at all: it asks for a <code>SystemProgram.transfer</code> of your SOL, or an <code>Approve</code> / <code>SetAuthority</code> on your token account that gives someone else permission to move everything later. Some mix one real small swap instruction with a hidden transfer so the simulation preview shows a token change and hides the SOL out.",
          "Before signing, read the wallet's balance change preview. If it shows SOL leaving to an address that is not the pool or the router, stop. A genuine swap sends SOL to a pool vault or wraps it for the swap, not to a personal wallet."
        ],
        warn: "Never sign a transaction just because the page title says “Jupiter.” Open the wallet panel, look at the program list and balance changes, and reject anything you cannot match to the swap you asked for."
      }
    ],
    faq: [
      { q: "Does Phantom show me which programs a transaction calls?", a: "Phantom shows a summary and the balance changes, and has improved transaction simulation warnings, but it does not list every program by default. You can inspect the full transaction in a block explorer after it is signed, or use a wallet that shows instruction details before signing." },
      { q: "Can a legitimate swap call more than one DEX program?", a: "Yes. A split route or multi-hop route can call Raydium, Orca, Meteora or Phoenix programs inside one swap, all coordinated by the Jupiter program. More programs is not automatically bad, as long as they are known AMMs." },
      { q: "What does a SetAuthority instruction in a swap mean?", a: "Almost always nothing good — a swap never needs to change a token account authority. A SetAuthority instruction inside a transaction presented as a swap is a signature to reject." },
      { q: "How do I check a program ID I do not recognize?", a: "Search the ID on Solscan. A real AMM or protocol program has a verified label, many transactions and a known deployer. An ID with no history that appears in a swap transaction is a reason to stop." }
    ],
    links: [
      { h: "/qa/solana-defi-program-ids-jupiter-raydium-orca-meteora.html", t: "Solana DEX program IDs", d: "The program addresses behind the main aggregator and AMMs." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Solana wallet drainer signatures", d: "The signature patterns a malicious dApp asks for." },
      { h: "/qa/solana-setauthority-drainer-signature-check.html", t: "One SetAuthority signature drains a wallet", d: "Why an authority change inside a signed transaction is dangerous." }
    ]
  },
  {
    slug: "solana-swap-fee-more-than-base-fee",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Fees",
    question: "Why does a Solana swap cost more than the 0.000005 SOL base fee?",
    shortQ: "The 5,000-lamport base fee covers only one signature; a real swap adds a priority fee for landing, rent for any new token account (754,475 lamports at today's rate, refundable later), possibly a wrap account and an app platform fee — so the first swap with a new token is the expensive one",
    title: "Why a Solana Swap Costs More Than 0.000005 SOL | AutoCat",
    desc: "A Solana swap adds a priority fee, token account rent of 754,475 lamports per new account, and sometimes a platform fee to the 5,000-lamport base fee. Here is every line and what is refundable.",
    keywords: "solana swap fee too high, solana transaction fee 0.000005, why does swap cost 0.002 sol, solana token account rent swap, solana priority fee swap cost, solana swap first time expensive, solana ata rent refund",
    lede: "Solana's base fee is 5,000 lamports per signature — 0.000005 SOL — and it is what people quote when they say Solana is cheap. A swap does not cost only that. It adds a priority fee to win scheduling, and the first time you hold a token it usually has to create an associated token account whose rent-exempt deposit now stands at 754,475 lamports. That deposit is not spent, but it does leave your SOL balance.",
    short: [
      { b: "Base fee is per signature.", t: "5,000 lamports covers the fee payer's signature. Every transaction pays it, swap or not." },
      { b: "Priority fee is the real variable.", t: "It is compute unit price × compute unit limit ÷ 1,000,000, and it is charged on the limit you declare, whether the swap succeeds or fails." },
      { b: "New token accounts hold rent.", t: "754,475 lamports per 165-byte token account at 2,575 lamports/byte. It stays in the account until you close it, then returns to you." }
    ],
    blocks: [
      {
        h: "A first swap, line by line",
        p: [
          "This example is a first swap into a token that has no associated token account yet, with a 200,000 CU limit at 100,000 micro-lamports per CU."
        ],
        table: {
          head: ["Line", "Lamports", "SOL", "Refundable"],
          rows: [
            ["Base fee (1 signature)", "5,000", "0.000005", "No"],
            ["Priority fee (100,000 × 200,000 ÷ 1,000,000)", "20,000", "0.00002", "No"],
            ["New token account rent (165 bytes)", "754,475", "0.000754475", "Yes, on close"],
            ["wSOL account (if wrapping and not yet open)", "754,475", "0.000754475", "Yes, on close"],
            ["Total worst case on a first swap", "1,533,950", "≈ 0.0015", "Most of it returned"]
          ]
        }
      },
      {
        h: "The second swap looks much cheaper",
        p: [
          "Once the token account and the wrapped SOL account exist, the swap only moves tokens between existing accounts. The same trade then costs the base fee plus the priority fee — a few thousand lamports — unless the route needs a new intermediate token account.",
          "You can see the difference in any wallet history: the first buy of a token is the expensive one, later buys and the sell are back to the base and priority fee. After selling everything, closing the empty token account returns the rent."
        ],
        code: {
          lines: [
            "# compute the priority fee yourself before signing",
            "priority_lamports = ceil(cu_price_micro_lamports * cu_limit / 1_000_000)",
            "",
            "# example: 100,000 micro-lamports per CU, 200,000 CU limit",
            "= ceil(100000 * 200000 / 1000000) = 20,000 lamports",
            "",
            "# rent for a 165-byte token account at 2,575 lamports/byte",
            "= 2575 * (165 + 128) = 754,475 lamports"
          ]
        }
      },
      {
        h: "Where an unexpected fee can come from",
        p: [
          "A large jump in SOL cost usually has one of four sources: a high compute unit limit with an auto priority fee, a new token account for the output token, a wallet or bot platform fee, or a failed transaction that still paid its priority fee.",
          "Check the transaction on Solscan and compare the fee field with the token account creations. A single swap should create at most the output token account and, when SOL is wrapped, the wSOL account."
        ],
        note: "The priority fee is not a tip and does not improve your price. If the SOL fee looks too high, lower the compute unit limit toward what the swap actually consumes or set a custom CU price."
      }
    ],
    faq: [
      { q: "Is the 0.000005 SOL fee still true in 2026?", a: "Yes, the base fee is still 5,000 lamports per signature. What changed is the rent: after SIMD-0437 the token account deposit is 754,475 lamports instead of the old 2,039,280." },
      { q: "Do I get the token account rent back?", a: "When you close the token account after its balance reaches zero. The wallet or DEX has a close-account option; some wallets do it automatically when they sweep empty accounts." },
      { q: "Why did a failed swap still cost SOL?", a: "A transaction that is included in a block pays its base and priority fee even when the swap instruction fails. Only a transaction that never lands — dropped before inclusion — costs nothing." },
      { q: "Can a swap cost less than 0.000005 SOL?", a: "No. Every transaction pays at least 5,000 lamports per signature, so the base fee is a floor. The only way a swap shows zero SOL cost in a wallet is when a dApp is the fee payer and pays it for you." }
    ],
    links: [
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "Why fees are multiples of 5,000 lamports", d: "The per-signature base fee that every transaction starts with." },
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "Token account rent is 754,475 lamports", d: "The post-SIMD-0437 rent-exempt deposit for a token account." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Check the rent deposit for an account size before you swap." }
    ]
  },
  {
    slug: "solana-raydium-amm-v4-constant-product",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · AMM v4",
    question: "How does a Raydium AMM v4 pool price a token with x × y = k?",
    shortQ: "A Raydium AMM v4 pool is a constant-product market maker: it keeps the product of its two token reserves constant, so buying one token raises its price along the curve as the reserve shrinks, and a 0.25% fee on the input is kept by liquidity providers",
    title: "Raydium AMM v4: How x × y = k Prices a Solana Token | AutoCat",
    desc: "Raydium AMM v4 is a constant-product pool: reserves multiply to a constant k, each trade moves along the curve, and a 0.25% fee goes to LPs. Worked example inside.",
    keywords: "raydium amm v4, raydium constant product, x*y=k solana, raydium pool pricing, raydium swap formula, raydium fee 0.25, raydium liquidity pool explained",
    lede: "Raydium's original pool type — AMM v4 — is the classic constant-product market maker. The pool holds a reserve of each token, and after every trade it must satisfy <code>x × y = k</code>. Because k never changes (except when liquidity is added or removed), selling into one reserve pushes the price along a smooth curve. There is no order book matching your order; the formula sets the fill.",
    short: [
      { b: "Reserves multiply to k.", t: "A pool with 100 SOL and 1,000,000 TOKEN has k = 100,000,000. Every swap changes the two reserves so their product stays the same." },
      { b: "The fee is taken from the input.", t: "AMM v4 charges 0.25% on the input token, so only 99.75% of what you sell actually moves the curve." },
      { b: "Price moves as you trade.", t: "Bigger orders shrink the output reserve more, giving a worse average price. That slippage is the curve, not a bug." }
    ],
    blocks: [
      {
        h: "Worked trade on a 100 SOL / 1,000,000 TOKEN pool",
        p: [
          "Spot price is 1,000,000 ÷ 100 = 10,000 TOKEN per SOL. Selling SOL into the pool with the 0.25% fee:"
        ],
        table: {
          head: ["Sell", "After 0.25% fee", "TOKEN out", "New SOL reserve", "New TOKEN reserve"],
          rows: [
            ["1 SOL", "0.9975 SOL", "9,876.5", "101", "990,123.5"],
            ["5 SOL", "4.9875 SOL", "47,505.7", "105", "952,494.3"],
            ["10 SOL", "9.975 SOL", "90,702.4", "110", "909,297.6"]
          ]
        }
      },
      {
        h: "The formula, in code",
        code: {
          lines: [
            "// pool reserves: x = SOL, y = TOKEN, k = x * y",
            "// fee = 0.25% (25 bps) on the input",
            "function quoteConstantProduct(x, y, dx, feeBps = 25) {",
            "  const dxEff = dx * (1 - feeBps / 10000);",
            "  const amountOut = (y * dxEff) / (x + dxEff);",
            "  const fee = dx - dxEff;",
            "  return { amountOut, fee, newX: x + dx, newY: y - amountOut };",
            "}",
            "",
            "quoteConstantProduct(100, 1000000, 1);",
            "// -> amountOut ~ 9876.47 TOKEN, fee 0.0025 SOL"
          ]
        }
      },
      {
        h: "What AMM v4 adds around the curve",
        p: [
          "An AMM v4 pool is tied to an OpenBook market ID at creation, and the pool's LP token is a minted SPL token that represents a share of the reserves. The fee is kept in the pool for liquidity providers rather than sent to Raydium; the protocol's own cut, where it applies, comes out of the fee at the pool's setting.",
          "The formula is symmetric: selling TOKEN back into the pool works with y as the input reserve. The pool never runs out of a token; the price simply goes to the extreme as one reserve approaches zero."
        ],
        warn: "x × y = k has no concept of a fair price. A thin pool will let a trade move the price 50% for a small amount. The curve is mechanism, not a guarantee that a token is worth the number it prints."
      }
    ],
    faq: [
      { q: "What is k and does it ever change?", a: "k is the product of the two reserves. It stays constant during swaps and rises when liquidity providers add liquidity (fees stay in the pool). It falls only when liquidity is removed." },
      { q: "Why does the pool need an OpenBook market?", a: "Raydium's AMM v4 was built alongside OpenBook/SRM to seed an order book from the pool. Pool creation takes an OpenBook market ID, and the pool records it as part of its state." },
      { q: "What is the difference between AMM v4 and CPMM?", a: "Both are constant-product pools. CPMM is Raydium's newer version and does not require an OpenBook market ID to create, which makes launching a pool cheaper and simpler." },
      { q: "How do I calculate the LP token price?", a: "An LP token represents a proportional stake in both reserves, so its value is the pool's total value divided by the LP supply. The pool account stores both numbers on-chain." }
    ],
    links: [
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM glossary", d: "How the newer constant-product pool compares with AMM v4." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "How walking the x × y = k curve creates price impact." },
      { h: "/qa/solana-constant-product-price-impact-formula.html", t: "Price impact formula", d: "Work out how far a trade moves a constant-product pool." }
    ]
  },
  {
    slug: "solana-raydium-clmm-tick-spacing",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "What is tick spacing on a Raydium CLMM pool, and how does it limit my range?",
    shortQ: "A Raydium CLMM pool measures price in ticks — 1.0001 to the power of the tick — and its tick spacing is a fixed step size that every range boundary must land on, so a coarse pool only lets you set ranges in wider price steps",
    title: "Raydium CLMM Tick Spacing: What It Limits in Your Range | AutoCat",
    desc: "Raydium CLMM prices move in ticks of 1.0001^tick. Each pool has a fixed tick spacing that every range boundary must be a multiple of, setting how finely you can place liquidity.",
    keywords: "raydium clmm tick spacing, raydium tick, clmm ticks explained, 1.0001 tick price, raydium clmm range ticks, raydium concentrated liquidity tick, clmm fee tier tick spacing",
    lede: "Concentrated liquidity replaces the curve with a grid. Prices on a Raydium CLMM pool are indexed by <i>ticks</i>: tick <code>i</code> corresponds to a price of <code>1.0001<sup>i</sup></code> (adjusted for the tokens' decimals). Each pool is created with a fixed <i>tick spacing</i> — the step between ticks that a position may actually use. Your lower and upper price boundaries must both be multiples of that step.",
    short: [
      { b: "Ticks are a price grid.", t: "Every tick is about 1 basis point apart in price. Deep in the grid, liquidity sits in the ticks between your two boundaries." },
      { b: "Spacing is fixed per pool.", t: "A pool's tick spacing is set when the pool is created and cannot be changed later. Every position boundary rounds to a multiple of it." },
      { b: "Coarse spacing limits precision.", t: "With a coarse spacing the narrowest range you can set is wider, which holds less concentrated liquidity per dollar than a fine-spacing pool of the same pair." }
    ],
    blocks: [
      {
        h: "Ticks, price and spacing",
        table: {
          head: ["Concept", "What it is", "Why it matters to an LP"],
          rows: [
            ["Tick", "An integer index; price = 1.0001^tick × 10^(decA−decB)", "Fees are tracked per tick range you cover"],
            ["Tick spacing", "Fixed step for a pool (e.g. 1, 10, 60, 200 in Raydium configs)", "Your lower and upper ticks must be multiples of it"],
            ["Range alignment", "Boundary price snaps to a valid tick", "A range you typed by hand may round outward"],
            ["Ticks crossed", "The ticks between your bounds that the price crosses", "More ticks = wider range = less fee per dollar"]
          ]
        }
      },
      {
        h: "Snapping a price range to valid ticks",
        p: [
          "To place a range, convert each price to a tick, then round down the lower tick and up the upper tick to the pool's spacing. The formulas use raw-unit price with the token decimals difference."
        ],
        code: {
          lines: [
            "// price in human units: tokenB per tokenA",
            "// raw price = price * 10^(decB - decA)",
            "// tick = log(raw price) / log(1.0001)",
            "const rawPrice = price * 10 ** (decB - decA);",
            "const tick = Math.log(rawPrice) / Math.log(1.0001);",
            "",
            "// snap to the pool's tickSpacing",
            "const lowerTick = Math.floor(tickLow / tickSpacing) * tickSpacing;",
            "const upperTick = Math.ceil(tickHigh / tickSpacing) * tickSpacing;",
            "",
            "// price from a tick",
            "const p = 1.0001 ** lowerTick * 10 ** (decA - decB);"
          ]
        }
      },
      {
        h: "Choosing a pool by its spacing",
        p: [
          "The same pair can have pools at different fee tiers and tick spacing. A stable or correlated pair benefits from a fine spacing because its price barely moves and tight ranges are possible. A volatile pair is usually served by a coarser spacing and a higher fee tier, where the price naturally moves across many ticks.",
          "If the pool's spacing is too coarse for the range you wanted, the range rounds wider than planned, which lowers your fee concentration. The alternative is a different pool for the same pair with a finer configuration."
        ],
        note: "The pool's tick spacing is part of the pool state, not your position. Moving to a different range never changes it — the choice is made when the pool is created."
      }
    ],
    faq: [
      { q: "Can I change a Raydium CLMM pool's tick spacing?", a: "No. Tick spacing is fixed in the pool's configuration at creation. To get a different spacing for the same pair, you have to use another pool." },
      { q: "What happens if my range does not align to the spacing?", a: "The interface snaps each boundary to the nearest valid tick — the lower bound down, the upper bound up — so the actual range is slightly wider than the one you typed." },
      { q: "Is tick spacing the same as the fee tier?", a: "No, but they are paired at pool creation. The fee tier sets what LPs earn per trade; the spacing sets how finely positions can be placed. A pool always has one of each." },
      { q: "How many ticks does a position cover?", a: "The upper tick minus the lower tick, divided by the spacing gives the number of initialized tick steps. A wider tick count spreads capital thinner and earns less fee per dollar." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "Why liquidity inside a price range earns more and stops outside it." },
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM glossary", d: "The full-range Raydium pool type that has no ticks at all." },
      { h: "/qa/solana-orca-whirlpool-ticks-to-price-calc.html", t: "Convert ticks to a price", d: "The same tick price formula on Orca Whirlpool, with a worked example." }
    ]
  },
  {
    slug: "solana-raydium-clmm-fee-tier-how-to-pick",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "How do I choose a fee tier for a Raydium CLMM pool?",
    shortQ: "Pick the fee tier by the pair's volatility and volume: low tiers (around 0.01–0.05%) suit stable or correlated pairs where trades are large and frequent, while higher tiers (0.25–1%) pay LPs for holding volatile or thin pairs — and the tier is fixed for the life of the pool",
    title: "Raydium CLMM Fee Tier: How to Pick the Right Pool | AutoCat",
    desc: "Raydium CLMM pools come in several fee tiers. Stable pairs suit low fees, volatile or thin pairs need higher ones. The tier is fixed when the pool is created, so choose the pool carefully.",
    keywords: "raydium clmm fee tier, raydium clmm fee, raydium pool fee tiers, clmm fee 0.25 1%, which raydium pool to use, raydium fee tier choose, concentrated liquidity fee tier",
    lede: "A fee tier is the percentage every swap pays into the pool, shared among liquidity providers in that range. On Raydium CLMM the same token pair can have several pools, each created with its own tier and tick spacing. Your income is not simply “higher fee equals more” — a high fee drives traders to a cheaper pool, and a low fee on a volatile pair may not compensate for the impermanent loss the range takes.",
    short: [
      { b: "Low fee for tight, busy pairs.", t: "Stablecoins and correlated pairs move little, so thin margins still make sense for traders and the volume is large." },
      { b: "High fee for volatile or thin pairs.", t: "A pair that can swing 10% a day needs a higher fee to pay the LP for the range risk it takes." },
      { b: "The tier belongs to the pool.", t: "You cannot change a pool's fee tier. Choosing a different tier means choosing a different pool for the same pair." }
    ],
    blocks: [
      {
        h: "Matching the tier to the pair",
        table: {
          head: ["Pair type", "Typical tier", "Why"],
          rows: [
            ["Stablecoin to stablecoin (USDC/USDT)", "Lowest (≈0.01–0.05%)", "Price barely moves; volume decides income"],
            ["LST to SOL (JitoSOL/SOL)", "Low to mid (≈0.05–0.25%)", "Correlated assets with small, mean-reverting gaps"],
            ["Major to SOL (USDC/SOL)", "Low to mid", "Deep volume; tight spreads attract routers"],
            ["Volatile memecoin", "High (≈0.25–1%)", "Wide price swings; LPs need compensation for range risk"],
            ["Thin new pair", "High", "Few trades, big moves; low fee earns almost nothing"]
          ]
        }
      },
      {
        h: "Compare pools before depositing",
        p: [
          "For one pair, look at volume, TVL and the tier together. A pool with half the fee but ten times the volume pays more than the high-fee pool, and a high-fee pool with no volume pays nothing.",
          "Remember that fee income only goes to liquidity whose range contains the current price. A high tier in a pool where the price has left your range earns zero, whatever the tier."
        ],
        code: {
          lines: [
            "# rough daily fee yield for a range (before impermanent loss):",
            "daily_fees = pool_volume_24h * fee_tier * (your_liquidity / active_liquidity)",
            "daily_yield = daily_fees / your_position_value",
            "",
            "# compare two pools for the same pair:",
            "# A: 0.05% tier, $4,000,000 daily volume",
            "# B: 0.25% tier, $400,000 daily volume",
            "# only fees actual sum: A = $2,000/day, B = $1,000/day"
          ]
        }
      },
      {
        h: "Why the tier cannot be changed later",
        p: [
          "Raydium creates a CLMM pool against an AMM configuration that encodes the fee and tick spacing. Positions attach to that pool; there is no admin switch to change a tier once traders and LPs rely on it. If the tier turns out wrong for the market, activity migrates to another pool created with a better tier.",
          "This is why the pool choice is the first decision — before selecting a price range. Pick the tier, then pick the range inside that pool's tick spacing."
        ],
        warn: "A low fee tier is not automatically better for you as an LP. It only means traders pay less; your income is the fee multiplied by the volume your range actually captures."
      }
    ],
    faq: [
      { q: "Which Raydium CLMM fee tiers exist?", a: "Raydium CLMM pools are created against AMM configurations with tiers ranging from about 0.01% up to 1%. The exact configurations available are visible in the pool list, and a pair may have several pools at different tiers." },
      { q: "Is a higher fee tier always better for LPs?", a: "No. Higher fees attract fewer trades and routers route around the pool. The better tier is the one whose fee times captured volume exceeds what the same capital earns elsewhere, after range risk." },
      { q: "Can I deposit into several fee tiers of the same pair?", a: "Yes, in separate pools. That splits your capital across positions, each with its own ticks and its own impermanent loss profile." },
      { q: "Does the fee tier affect tick spacing?", a: "The pool's configuration sets both, so a higher fee tier usually comes with coarser tick spacing. Your range boundaries must align to that pool's spacing." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How a price range concentrates capital and concentrates risk." },
      { h: "/qa/solana-raydium-clmm-tick-spacing.html", t: "Raydium CLMM tick spacing", d: "How the pool's fixed step size limits the ranges you can set." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "Fees vs impermanent loss", d: "How much fee income a position needs to beat divergence." }
    ]
  },
  {
    slug: "solana-raydium-clmm-price-out-of-bounds-deposit",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "Why does Raydium CLMM say my deposit price is out of bounds?",
    shortQ: "The message means your requested price range cannot be used on that pool — usually the boundaries are outside the pool's allowed tick range or not aligned to its tick spacing, the lower bound is above the upper one, or the range does not include the current price when a two-sided deposit is expected",
    title: "Raydium CLMM: \"Price Out of Bounds\" Deposit Error Fix | AutoCat",
    desc: "Raydium CLMM rejects a deposit when a price boundary is outside the pool's tick limits, misaligned to tick spacing, inverted, or excludes the current price. Here is how to fix each case.",
    keywords: "raydium price out of bounds, raydium clmm deposit error, raydium out of range deposit, raydium clmm price range error, raydium add liquidity failed, raydium tick out of bounds, raydium clmm current price range",
    lede: "A CLMM position can only exist between ticks that the pool knows about. The pool has a minimum and maximum tick, a fixed tick spacing, and a current price that sits at some tick inside that range. When the price range you enter breaks one of those rules, the deposit fails before a transaction is built — the wallet shows a price-out-of-bounds or invalid tick message.",
    short: [
      { b: "The boundaries must be valid ticks.", t: "Lower must be below upper, both inside the pool's min/max ticks, and both must land on multiples of the pool's tick spacing." },
      { b: "A two-sided deposit needs the current price inside.", t: "If the current pool price is outside your range, the position is one-sided: some UIs call that out of bounds for a balanced deposit and ask you to adjust the range or deposit a single token." },
      { b: "Reset to a preset range.", t: "The quickest fix is the Add Liquidity button's preset range around the current price, then widen or narrow it from there." }
    ],
    blocks: [
      {
        h: "Which rule your range broke",
        table: {
          head: ["Symptom", "Rule broken", "Fix"],
          rows: [
            ["Lower price set above upper price", "lower tick must be below the upper tick", "Swap the two fields"],
            ["Range outside the pool's min/max tick", "Price far from the pool's bounds", "Set a range near the current price"],
            ["Boundary does not fit the tick spacing", "Ticks must be multiples of spacing", "Round to the nearest valid tick or use a preset"],
            ["Range excludes current price", "Two-sided deposit expected", "Move the range to include current price, or deposit only the one token the range needs"],
            ["Pool has no liquidity at the current tick", "Position would be empty", "Widen the range across liquid ticks"]
          ]
        }
      },
      {
        h: "Computing a valid range",
        code: {
          lines: [
            "// 1. current pool price from pool state (sqrtPriceX96)",
            "price = (sqrtPriceX96 / 2**96) ** 2 * 10 ** (decA - decB)",
            "",
            "// 2. convert to tick and align both boundaries to tick spacing",
            "t = Math.log(price) / Math.log(1.0001)",
            "lower = Math.floor((t - span) / spacing) * spacing",
            "upper = Math.ceil((t + span) / spacing) * spacing",
            "",
            "// 3. clamp inside the pool's tick bounds",
            "lower = Math.max(lower, minTick)",
            "upper = Math.min(upper, maxTick)",
            "// 4. confirm lower < upper before submitting"
          ]
        }
      },
      {
        h: "A one-sided deposit is not an error",
        p: [
          "If you deliberately set a range entirely above the current price, the position holds only token B; entirely below, only token A. That is a valid range order — a way to place a limit-style liquidity position. The interface should show only the one token field as required.",
          "If the UI blocks the deposit with an out-of-bounds message in that case, widen the range one tick so it includes the current price in the other direction, or use the single-sided option if the pool page offers it. A position that is out of range after the price moves is normal and still holds its liquidity until you withdraw."
        ],
        note: "After changing the range, check the token amounts the page asks for. A small change in the lower tick near a boundary can flip the deposit from mostly one token to mostly the other."
      }
    ],
    faq: [
      { q: "Does out of bounds mean my liquidity is lost?", a: "No. Nothing was deposited if the transaction failed; you still hold the tokens. If a live position goes out of range later, it holds one token and simply earns no fees until the price returns." },
      { q: "Why does the UI round my price range?", a: "It snaps the boundaries to the pool's tick spacing. The rounded range is slightly wider than what you typed, and the deposit amounts adjust accordingly." },
      { q: "What is the pool's min and max tick?", a: "Raydium CLMM uses a wide global tick range roughly covering price ratios from about 5,000 to 20,000 times in each direction, set by the program. A range from zero to infinity is not a valid CLMM range; use the full preset for a full-range position." },
      { q: "Can I deposit a range far from the current price?", a: "Yes, as long as the ticks are valid and the range includes the current price somewhere or you deposit one-sided. A position far from the current price earns nothing until the price reaches it." }
    ],
    links: [
      { h: "/qa/solana-raydium-clmm-tick-spacing.html", t: "Raydium CLMM tick spacing", d: "Why range boundaries must land on multiples of the pool's tick spacing." },
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "Position is out of range", d: "What out of range means once a position is live." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How a range holds one token above or below the price." }
    ]
  },
  {
    slug: "solana-raydium-clmm-increase-liquidity-same-position",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "How do I add more liquidity to an existing Raydium CLMM position?",
    shortQ: "Open the position on Raydium, choose Add Liquidity, and deposit the token amounts the page calculates for the current price inside the same tick range — the deposit joins the existing position NFT without a new position or a new range, and fees already earned stay claimable",
    title: "How to Add More Liquidity to an Existing Raydium CLMM Position | AutoCat",
    desc: "You can top up an existing Raydium CLMM position instead of opening a new one. Open the position, press Add Liquidity, deposit in the required ratio, and the same NFT position grows.",
    keywords: "raydium add liquidity to existing position, raydium clmm increase liquidity, raydium position top up, raydium clmm deposit more, raydium clmm position nft, raydium add liquidity same range",
    lede: "A Raydium CLMM position is a single NFT that records a tick range and the liquidity inside it. Adding more liquidity does not create a second position: the position's liquidity number goes up, its accrued fees stay attached, and the NFT address is unchanged. You still have to deposit both tokens in the ratio the pool's current price calls for.",
    short: [
      { b: "Top up the same position.", t: "From the position card, use Add Liquidity. The new deposit goes into the existing tick range and the same position NFT." },
      { b: "The ratio is set by the price.", t: "The required amounts come from the current price and your range. Near a boundary, one token dominates; out of range, only one token is needed." },
      { b: "No new position rent.", t: "Because the position account already exists, the top-up skips the position-creation rent and only needs the token transfers and the swap-side approvals." }
    ],
    blocks: [
      {
        h: "Steps to add to an existing position",
        table: {
          head: ["Step", "What to do", "What to check"],
          rows: [
            ["1", "Open Raydium → Portfolio → CLMM positions", "Pick the correct pool and range card"],
            ["2", "Press Add Liquidity on the position", "The page shows the range locked to the NFT"],
            ["3", "Enter an amount for either token", "The other amount fills in from the price ratio"],
            ["4", "Check the deposit ratio and price range", "If out of range, only one token field is enabled"],
            ["5", "Sign the transaction", "No new position account; one token transfer plus the position update"]
          ]
        }
      },
      {
        h: "How much of each token the top-up needs",
        p: [
          "Inside the range the position behaves like a small constant-product pool between your two ticks. The share of each token depends on where the current price sits: in the middle, roughly equal value; near the upper tick, almost all token B; near the lower tick, almost all token A."
        ],
        code: {
          lines: [
            "// if the current price is below the range: only token A is needed",
            "// if above the range: only token B is needed",
            "// inside the range:",
            "//   amountA = L * (sqrt(P) - sqrt(Pa)) / (sqrt(P) * sqrt(Pa))",
            "//   amountB = L * (sqrt(Pb) - sqrt(P))",
            "// where Pa = lower price, Pb = upper price, P = current price",
            "// L = liquidity units added; the UI solves for L from your input"
          ]
        }
      },
      {
        h: "What does not change",
        p: [
          "The tick range, the pool, the NFT mint and the fee tier all stay the same. Fees already accrued stay claimable and keep growing with the new liquidity. The position's share of the active range's fees rises in proportion to the liquidity you add.",
          "If you want a different range, that is a new position: open a separate one with the new ticks and leave this one or withdraw it. Adding to the existing position is the right move when your view of the price range has not changed."
        ],
        warn: "Adding to an out-of-range position only accepts one token and does not start fee income until the price returns to the range. That is a range order, not a correction of the position."
      }
    ],
    faq: [
      { q: "Why does the top-up ask for a different ratio than I originally deposited?", a: "The ratio tracks the current price inside the range. The price moved since you opened the position, so a deposit now needs more of the token that has become scarce in the pool." },
      { q: "Does adding liquidity reset my fees?", a: "No. Fees accrued before and after the top-up accumulate on the same position and are claimed together. Adding liquidity does not touch the fee counters other than to bring them up to date." },
      { q: "Can I add liquidity to a position owned by another wallet?", a: "No. Only the position's owner can sign the update. The NFT can be transferred, and the new owner then controls and claims the position." },
      { q: "What if I deposit too much of one token by mistake?", a: "The page calculates the matching token amount before signing. If the ratio is wrong, the transaction reverts or the UI adjusts the input. Double-check the token fields before confirming." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How a position's token split shifts as the price moves inside a range." },
      { h: "/qa/solana-raydium-clmm-position-nft-transfer.html", t: "Raydium CLMM position NFT", d: "How the position NFT holds the liquidity and what happens when it moves." },
      { h: "/qa/solana-raydium-clmm-rebalance-position-cost.html", t: "Cost of rebalancing a position", d: "Why changing a range is a withdrawal and a new deposit, with fees." }
    ]
  },

  {
    slug: "solana-raydium-clmm-rebalance-position-cost",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "What does rebalancing a Raydium CLMM position cost in fees and slippage?",
    shortQ: "Rebalancing a Raydium CLMM position means withdrawing the old range, swapping the leftover token into the ratio the new range needs, and opening a new position — so it pays swap fees and price impact on the trade, base and priority fees on two or three transactions, and new position rent",
    title: "Raydium CLMM Rebalance: What It Costs in Fees and Slippage | AutoCat",
    desc: "Rebalancing a Raydium CLMM position is a withdraw, a swap and a new deposit. It costs pool fees and slippage on the swap, network fees on each transaction, and new position rent.",
    keywords: "raydium clmm rebalance cost, rebalance concentrated liquidity position, raydium clmm withdraw deposit fees, clmm rebalance slippage, raydium out of range rebalance, rebalance liquidity position solana",
    lede: "When the price leaves your Raydium CLMM range, the position holds one token and earns nothing. Rebalancing fixes that by moving the liquidity to a new range around the current price. It is not a settings change: the old position is withdrawn, the token mix is adjusted with a swap, and a fresh position is opened. Each of those steps has a cost, and the sum is often larger than people expect.",
    short: [
      { b: "It is a trade, not a toggle.", t: "To move a range, the old position is closed, one token is swapped to match the new ratio, and a new position is opened." },
      { b: "You pay the round trip.", t: "Withdrawing is free, but the swap to rebalance pays the pool fee and price impact, and the new deposit is another transaction." },
      { b: "Old fees stay yours.", t: "Fees accrued before you withdraw remain claimable even if the position never returns to range. Withdraw claims them along with the tokens." }
    ],
    blocks: [
      {
        h: "The cost lines of one rebalance",
        table: {
          head: ["Step", "Cost", "Notes"],
          rows: [
            ["Withdraw old position", "Base + priority fee; claim fees", "No swap fee; returns both tokens (or one if out of range)"],
            ["Swap to the new ratio", "Pool fee + price impact + priority fee", "The biggest variable cost on a thin pair"],
            ["Open new position", "Base + priority fee + position account rent", "Rent is refunded when the position is eventually closed"],
            ["Deposit into new range", "Base + priority fee", "Sometimes combined with the open in one transaction"]
          ]
        }
      },
      {
        h: "A worked cost for a $1,000 position",
        p: [
          "Suppose a $1,000 position is out of range and is entirely in the falling token. The rebalance needs to swap about $500 of it into SOL and open a range around the current price. On a pool with 1% price impact for that size and a 0.25% fee:"
        ],
        code: {
          lines: [
            "swap size          = $500",
            "pool fee (0.25%)   = $1.25",
            "price impact (~1%) = $5.00",
            "base + priority    = ~$0.01 per transaction × 2–3",
            "new position rent  = ~0.002 SOL (refundable on close)",
            "---------------------------------------------",
            "one-way cost       ≈ $6.30 + rent",
            "",
            "// if the new range goes out of range again next week,",
            "// the same cost is paid again — count rebalances per month"
          ]
        }
      },
      {
        h: "When rebalancing is worth it",
        p: [
          "A rebalance only pays if the fees the new range earns beat the cost of getting there. On a volatile pair that can leave the range every few days, frequent rebalancing can bleed the position faster than staying out of range and waiting.",
          "A common middle ground is to widen the new range so it lasts longer. The wider range earns less per dollar, but it needs fewer rebalances and pays fewer swap fees; the total usually beats the narrow range that is rebalanced after every move."
        ],
        warn: "Do not rebalance just because the APR display dropped. Out of range the position earns no fees, but withdrawing and swapping also costs. Check the fee you lost against the swap cost before you move."
      }
    ],
    faq: [
      { q: "Does withdrawing from a Raydium CLMM position cost a fee?", a: "No swap fee — it is a liquidity withdrawal and the program returns your tokens proportional to the position. You only pay the network fee for the transaction, and any unclaimed fees are paid to you at the same time." },
      { q: "Can I rebalance in a single transaction?", a: "Some interfaces batch withdraw, swap and deposit into one transaction, which saves a base fee but needs a higher compute limit. The pool fee and price impact on the swap are still paid." },
      { q: "Do I get the old position rent back?", a: "Yes, when the position account is closed after withdrawing to zero. The rent deposit returns to the wallet that paid it." },
      { q: "Should I claim fees before rebalancing?", a: "Withdrawing claims the accrued fees anyway. Claiming them first is optional; the result is the same, except claiming separately costs another transaction fee." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "Why an out-of-range position holds one token and earns nothing." },
      { h: "/qa/solana-raydium-clmm-increase-liquidity-same-position.html", t: "Add liquidity to a position", d: "The cheap top-up when the range is still the one you want." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "Fees vs impermanent loss", d: "How to tell whether the new range earns back the rebalance cost." }
    ]
  },
  {
    slug: "solana-raydium-clmm-position-nft-transfer",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "What is a Raydium CLMM position NFT, and how do I transfer or burn it?",
    shortQ: "Raydium CLMM gives each liquidity position its own NFT that records the tick range and liquidity, so transferring the NFT transfers the whole position — tokens, accrued fees and the right to withdraw — while burning it after withdrawing zero balance returns its rent",
    title: "Raydium CLMM Position NFT: Transfer, Sell or Burn It | AutoCat",
    desc: "A Raydium CLMM position is an NFT holding a tick range, liquidity and unclaimed fees. Transferring the NFT moves the whole position; burning it after withdrawing returns the rent.",
    keywords: "raydium clmm position nft, raydium position nft transfer, raydium clmm nft burn, raydium clmm position account, raydium collect fees nft, transfer liquidity position solana, raydium clmm position owner",
    lede: "In a full-range pool your share is a fungible LP token. In a concentrated pool every position is different — a different range, a different amount of liquidity — so Raydium mints an NFT per position. The NFT's token account holds no picture of value: the value is in the position account the NFT controls, and whoever owns the NFT can withdraw the liquidity and claim the fees.",
    short: [
      { b: "The NFT is the position.", t: "Its address controls the position's tick range, liquidity and unclaimed fees. Holding the NFT is holding the position." },
      { b: "Transfer the NFT, transfer everything.", t: "A normal wallet transfer of the position NFT moves the liquidity and the right to withdraw and collect fees to the new owner." },
      { b: "Burn after withdrawing.", t: "Closing a position requires zero liquidity first. Closing returns the position account's rent to the payer and destroys the NFT." }
    ],
    blocks: [
      {
        h: "What the NFT controls, and what happens on each action",
        table: {
          head: ["Action", "Requires", "Effect"],
          rows: [
            ["Transfer NFT to another wallet", "Owner signature", "New owner can withdraw, collect fees and close"],
            ["Sell on an NFT marketplace", "A marketplace that lists the position NFT", "Buyer gets the range, liquidity and fees as they stand"],
            ["Collect fees", "Owner signature (withdraw stays open)", "Fees paid out; liquidity and NFT unchanged"],
            ["Withdraw liquidity", "Owner signature", "Tokens returned in the range's ratio; fees are claimed together"],
            ["Close / burn position", "Liquidity already zero", "Position account closed; rent refunded; NFT burned"]
          ]
        }
      },
      {
        h: "Finding the position NFT on-chain",
        p: [
          "The position's NFT has a mint address; the position account is a program-derived address (PDA) tied to the NFT mint. On Solscan, the NFT's page shows the position metadata; the position account shows the tick lower and upper, liquidity and fee counters."
        ],
        code: {
          lines: [
            "# from the Raydium position page, copy the NFT mint address",
            "# then read its largest token account owner to confirm the holder",
            "",
            "# check the position state (tick bounds, liquidity)",
            "# Raydium API v3: /pools/info/ids for the pool, then read the position",
            "# via the Raydium SDK position fetch using the NFT mint:",
            "const position = await raydium.clmm.getPositionFromMint({ nftMint });",
            "",
            "# a position with liquidity > 0 is still active;",
            "# liquidity == 0 and fees owed == 0 means it is ready to close"
          ]
        }
      },
      {
        h: "Selling or lending the NFT — the risks",
        p: [
          "A position NFT is a bearer asset. Sending it to another wallet is irreversible; if you send it to the wrong address, the liquidity inside goes with it. Before accepting a position NFT from someone else, check its liquidity, tick range and unclaimed fees on the position page and the pool's current price; an out-of-range position can look cheap and be worth only one side of a falling token.",
          "Do not sign any “claim fees” transaction that comes from a site other than Raydium if it asks for permissions beyond the position. Collecting fees only needs the owner to sign inside Raydium's own interface."
        ],
        warn: "Never share the NFT's recovery phrase or private key. Transferring the NFT itself needs only a normal wallet send — there is no reason to approve a third-party contract to move it."
      }
    ],
    faq: [
      { q: "Can I transfer just part of a Raydium CLMM position?", a: "No. The NFT is the whole position. To split, open a second position with part of the liquidity (after withdrawing and redepositing) and transfer one of the NFTs." },
      { q: "What happens to unclaimed fees when I transfer the NFT?", a: "They move with the position. The new owner can collect them, so a price for the NFT should include the fees owed as well as the liquidity value." },
      { q: "Why can't I close a position with liquidity still in it?", a: "The program requires the position's liquidity to be zero before closing, so it can settle fees and release the tick accounts. Withdraw first, then close." },
      { q: "Is the position NFT the same as a compressed NFT?", a: "No. Raydium CLMM position NFTs are regular SPL NFTs, not compressed. They have a normal mint and token account and can be transferred with a regular wallet send." }
    ],
    links: [
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "Position is out of range", d: "How a CLMM position ends up holding one token and earning no fees." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "What the position NFT actually represents." },
      { h: "/qa/solana-lp-token-vs-position-nft.html", t: "LP token vs position NFT", d: "Why concentrated pools need an NFT where full-range pools use a fungible token." }
    ]
  },
  {
    slug: "solana-raydium-farm-staking-lp-rewards",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · Farm",
    question: "How does Raydium farm staking work for LP tokens, and how do I claim rewards?",
    shortQ: "A Raydium farm lets you stake your LP tokens or your CLMM position NFT to earn reward tokens emitted by the farm, on top of the pool fees — you claim rewards from the farm page, and unstaking returns your LP tokens or NFT with the liquidity intact",
    title: "Raydium Farm Staking: How LP Rewards and Claims Work | AutoCat",
    desc: "Raydium farms pay reward tokens for staking LP tokens or CLMM position NFTs. Rewards come from the farm's emissions, not from pool fees. Here is how staking, claiming and unstaking work.",
    keywords: "raydium farm staking, raydium lp rewards, raydium farm claim rewards, rayium clmm farm nft, rayium stake lp token, rayium farm apr, rayium farm unstake",
    lede: "Pool fees and farm rewards are two different incomes. The pool pays you a share of every swap fee in the pair. A Raydium farm pays you a reward token (often RAY or a partner token) for staking your liquidity receipt with the farm. For full-range pools that receipt is the LP token; for CLMM the receipt is the position NFT itself.",
    short: [
      { b: "Stake the receipt, keep the liquidity.", t: "Full-range pools stake the LP token; CLMM pools stake the position NFT. The underlying liquidity stays in the pool and keeps earning fees." },
      { b: "Farm rewards are separate from fees.", t: "Fees accrue in the pool tokens; farm rewards are paid in the farm's reward token, determined by its emission rate and your share of staked liquidity." },
      { b: "Claim, then unstake when done.", t: "Rewards are claimed on the farm page without unstaking. Unstaking returns your LP token or NFT; you then withdraw from the pool separately." }
    ],
    blocks: [
      {
        h: "Two income streams for one position",
        table: {
          head: ["Income", "Paid in", "Source", "Stops when"],
          rows: [
            ["Pool swap fees", "The pool's two tokens", "0.25% or the tier's fee per swap", "Your liquidity is out of range (CLMM) or withdrawn"],
            ["Farm rewards", "The farm's reward token(s)", "Emission schedule set by Raydium or a partner", "Farm ends or you unstake"],
            ["Staking rewards on the reward token", "None unless separately farmed", "—", "—"]
          ]
        }
      },
      {
        h: "How staking and claiming work step by step",
        code: {
          lines: [
            "1. Open the pool page on raydium.io and confirm your LP token or CLMM position",
            "2. Go to the farm attached to that pool (Farms → your pool)",
            "3. Stake LP token (full-range) or the position NFT (CLMM)",
            "   -> a farm position account records your stake and the reward debt",
            "4. Rewards accrue every slot according to the emission rate",
            "5. Press Harvest / Claim to receive the reward token in your wallet",
            "6. Press Unstake to get the LP token or NFT back (claiming is automatic)",
            "",
            "// after unstaking an LP token, withdraw from the pool to receive tokens",
            "// after unstaking a CLMM NFT, the position is back in your wallet"
          ]
        }
      },
      {
        h: "Why the farm APR is not the fee APR",
        p: [
          "Farm APR is computed from the value of the rewards emitted per year divided by the value of staked liquidity. It depends on the reward token's price — a high APR can collapse when the reward token falls — and on the emission schedule, which often ends or halves on a set date.",
          "Fee APR comes from real trading volume and stays paid in the pool tokens. When you compare farms, look at the fee APR separately and ask how long the emission has left. A farm with 200% rewards for two weeks is not the same as one with 20% for a year."
        ],
        note: "Staking in a farm is not a lock-up on Raydium: you can unstake and withdraw at any time. Any lock applies only if a separate staking program says so."
      }
    ],
    faq: [
      { q: "Do I lose my pool fees when I stake LP in a farm?", a: "No. Fees keep accruing to the LP token or position while it sits in the farm. When you unstake, the fees are still attached and are claimed when you withdraw from the pool." },
      { q: "Does staking a CLMM position NFT in a farm change its range?", a: "No. The NFT keeps its tick range and liquidity; the farm only tracks ownership for the reward calculation. Out of range still means no fees, but the farm rewards may keep accruing." },
      { q: "How often should I claim farm rewards?", a: "Claiming costs a network fee each time, so claim when the reward value is clearly above that cost or when you plan to unstake. Unstaking usually claims the remaining rewards in the same transaction." },
      { q: "What happens to the farm when it ends?", a: "The emission stops and the farm APR drops to zero. You can still unstake your LP or NFT at any time and withdraw your liquidity from the pool; no rewards are minted after the schedule ends." }
    ],
    links: [
      { h: "/qa/solana-raydium-clmm-position-nft-transfer.html", t: "Raydium CLMM position NFT", d: "What the NFT is that a CLMM farm stakes." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "Fees vs impermanent loss", d: "Why a farm APR does not cancel the divergence risk of the pool." },
      { h: "/qa/solana-wash-trading-pool-volume-apr.html", t: "Wash trading and APR", d: "How fake volume can make a pool's fee APR look better than it is." }
    ]
  },
  {
    slug: "solana-raydium-pool-reserves-onchain-read",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · Data",
    question: "How do I read a Raydium pool's reserves and price on-chain?",
    shortQ: "You can read a Raydium pool from its official API or straight from the chain: the pool account holds the two vault addresses and the price, and calling getTokenAccountBalance on each vault gives the reserves — divide the vault balances by their decimals to get the pool price",
    title: "How to Read a Raydium Pool's Reserves and Price On-Chain | AutoCat",
    desc: "Read a Raydium pool's reserves two ways: the Raydium API v3 for a fast snapshot, or the pool's vault token accounts via getTokenAccountBalance for on-chain truth. Formulas included.",
    keywords: "raydium pool reserves api, raydium pool price onchain, rayium api v3 pools info, solana getTokenAccountBalance pool vault, rayium pool account data, read raydium pool solscan, rayium pool state",
    lede: "A Raydium pool's price is not stored as a single number for you to trust — it comes from its two reserves. The pool account points at two vault token accounts, one per token. Reading each vault's token balance with RPC and dividing by the token decimals gives the reserves, and the ratio gives the price. Raydium's API does the same thing and adds TVL and fee data.",
    short: [
      { b: "Price comes from two vaults.", t: "Each vault is a token account holding one side of the pool. The spot price is the reserve of B divided by the reserve of A, with decimals applied." },
      { b: "The API is a snapshot.", t: "The Raydium API v3 returns addresses, decimals, amounts and price in one call. Use it for dashboards; verify with RPC before acting." },
      { b: "Verify with RPC before you trade.", t: "getTokenAccountBalance on each vault is the on-chain truth at that slot. A stale API price is the usual reason a swap differs from the chart." }
    ],
    blocks: [
      {
        h: "The quick way: Raydium API v3",
        code: {
          lines: [
            "GET https://api-v3.raydium.io/pools/info/ids?ids=<POOL_ID>",
            "",
            "// response data[0] (abridged)",
            "{",
            "  \"id\": \"<POOL_ID>\",",
            "  \"mintA\": { \"address\": \"So111...112\", \"decimals\": 9 },",
            "  \"mintB\": { \"address\": \"EPjFW...Dt1v\", \"decimals\": 6 },",
            "  \"price\": 0,",
            "  \"mintAmountA\": 0,",
            "  \"mintAmountB\": 0,",
            "  \"tvl\": 0,",
            "  \"vault\": { \"A\": \"<vault A>\", \"B\": \"<vault B>\" }",
            "}",
            "",
            "// price and amounts are live numbers; fields shown as 0 are placeholders"
          ]
        }
      },
      {
        h: "The on-chain way: vault balances over RPC",
        p: [
          "Take the vault addresses from the API or from the pool's Solscan page. Ask the RPC for each vault's token balance, and for both mints' decimals. The spot price is the ratio of the human amounts."
        ],
        code: {
          lines: [
            "async function poolPrice(vaultA, vaultB, decA, decB) {",
            "  const rpc = async (m, p) => (await fetch(\"https://api.mainnet-beta.solana.com\", {",
            "    method: \"POST\", headers: { \"content-type\": \"application/json\" },",
            "    body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: m, params: p })",
            "  }).then(r => r.json())).result;",
            "",
            "  const a = await rpc(\"getTokenAccountBalance\", [vaultA]);",
            "  const b = await rpc(\"getTokenAccountBalance\", [vaultB]);",
            "  const amtA = Number(a.value.uiAmountString);",
            "  const amtB = Number(b.value.uiAmountString);",
            "  return { amtA, amtB, priceBperA: amtB / amtA };",
            "}",
            "",
            "// reserve B per A = amtB / amtA; for SOL/USDC that is USDC per SOL"
          ]
        }
      },
      {
        h: "CLMM pools need the price from the pool state",
        p: [
          "A Raydium CLMM pool does not price as a simple ratio of vaults, because liquidity is concentrated in ranges. Its current price comes from the pool's <code>sqrtPriceX96</code> field: price = (sqrtPriceX96 ÷ 2<sup>96</sup>)² × 10<sup>(decA − decB)</sup>. Vault balances still show the total TVL, but they cannot give the active price on their own.",
          "The same API v3 <code>/pools/info/ids</code> endpoint returns the current price for CLMM pools too, so the fastest reliable check is API for price plus vault balances for sanity."
        ],
        warn: "An API response can lag the chain by a block or more. Before a large trade, re-read the balance or re-quote; a pool whose price moved 2% since the snapshot changes your fill."
      }
    ],
    faq: [
      { q: "Are the vault addresses the same as the pool address?", a: "No. The pool has its own account; the vaults are two SPL token accounts owned by the pool authority. Tokens sent to the pool address itself are not part of the reserves and may be lost." },
      { q: "Why does the vault balance differ from mintAmountA in the API?", a: "The API uses the pool's cached state for its display, while the vault balance is the live token account. The difference is usually a transaction landing between the two reads." },
      { q: "Does this work for Raydium CPMM pools?", a: "Yes. CPMM is also a constant-product pool with two vaults, so the vault-ratio method gives its price exactly as for AMM v4." },
      { q: "How do I get the pool ID for a pair?", a: "Open the Raydium swap page for the pair, or search the pair on Solscan and pick the pool account whose owner is the Raydium program. The API /pools/info/mint endpoint also lists pools by mint pair." }
    ],
    links: [
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth glossary", d: "How reserve size decides how far your trade moves the price." },
      { h: "/qa/solana-raydium-amm-v4-constant-product.html", t: "How x × y = k prices a pool", d: "The formula that turns vault balances into a swap quote." },
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM glossary", d: "The Raydium pool type that also prices from two vaults." }
    ]
  },
  {
    slug: "solana-raydium-clmm-position-value-different-deposit",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · LP",
    question: "Why is my Raydium CLMM position worth less than what I deposited?",
    shortQ: "A CLMM position's value falls below your deposit when the price moves — impermanent loss is real in dollars, the position holds more of the token that fell, and if the price leaves your range it sits in one token — while the fees you earned are displayed separately",
    title: "Why Your Raydium CLMM Position Is Worth Less Than You Deposited | AutoCat",
    desc: "A Raydium CLMM position loses value against a deposit when price moves: impermanent loss, a shifted token mix and out-of-range one-sidedness. Fees are shown separately.",
    keywords: "raydium clmm position value less than deposited, raydium impermanent loss, raydium clmm lost money, clmm position value dropped, raydium lp loss, concentrated liquidity loss, raydium position below deposit",
    lede: "The number under a Raydium CLMM position is the current value of the two tokens inside it plus any unclaimed fees the interface chooses to include. If that number is below what you put in, one of three things happened: the price moved and the pool traded against you (impermanent loss), the position now holds mostly the falling token, or the price left your range so it holds only one token. None of those means the position is broken.",
    short: [
      { b: "Impermanent loss is a real loss in dollars.", t: "The pool automatically sold the token that rose and bought the token that fell. Compared with simply holding both tokens, the position is worth less whenever the ratio moved." },
      { b: "Your token mix changed.", t: "Inside the range the position trades toward the weaker side. When price moves out of range, it holds 100% of one token — the one that lost value on the way out." },
      { b: "Fees sit on top of the value.", t: "Accrued fees are shown as a separate number on the position. If the page's total excludes them, it will read lower than the position's full value until you claim." }
    ],
    blocks: [
      {
        h: "What moved the position's value",
        table: {
          head: ["Cause", "What happened", "What you see"],
          rows: [
            ["Price moved against the pair", "The pool sold the riser and bought the faller", "Value below holding the original tokens — impermanent loss"],
            ["Range still active, price drifted", "Position holds mostly the weaker token", "Loss grows with the size of the move"],
            ["Price left the range", "Position holds 100% one token and earns no fees", "Out-of-range card; value follows that token"],
            ["Unclaimed fees not counted", "The page shows liquidity value only", "Total with fees is higher than the displayed number"],
            ["Token price fell in USD terms", "The pair's value fell with the market", "Position value falls even without divergence from holding"]
          ]
        }
      },
      {
        h: "The impermanent loss numbers",
        p: [
          "For a full-range 50/50 pool, the divergence from holding the same two tokens is a function of the price ratio r. Concentrated positions move this number because they sell more aggressively within the range: beyond the boundary they hold only one token."
        ],
        table: {
          head: ["Price ratio r", "Divergence (50/50 pool)", "Example"],
          rows: [
            ["0.75×", "−1.03%", "Token falls 25%"],
            ["1.5×", "−2.02%", "Token rises 50%"],
            ["0.5× or 2×", "−5.72%", "Token halves or doubles"],
            ["4×", "−20.0%", "Token quadruples"]
          ]
        },
        code: {
          lines: [
            "// full-range 50/50 impermanent loss factor",
            "IL = 2 * Math.sqrt(r) / (1 + r) - 1;",
            "// r = current price / entry price",
            "IL(2)   // -0.0572  -> 5.72% below holding",
            "IL(4)   // -0.2000  -> 20% below holding",
            "IL(0.5) // -0.0572  -> 5.72% below holding"
          ]
        }
      },
      {
        h: "Reading the position page correctly",
        p: [
          "Check the position's token amounts and multiply by their current prices; that is the liquidity value. Add the unclaimed fees shown on the position to get the total. Compare the total with what those two tokens would be worth if you had held them unpooled, not simply with the dollar amount you deposited — the market may have fallen since you deposited.",
          "A position that is out of range can be worth less than the deposit and still be the best outcome available: it is the same tokens you would hold after selling down the falling side, minus the fees you already collected."
        ],
        warn: "A negative position value on a steep drop is not a bug and not a platform taking your tokens. The tokens are in the pool's vaults and are returned in full when you withdraw."
      }
    ],
    faq: [
      { q: "When is impermanent loss no longer impermanent?", a: "When you withdraw. Until then the position's ratio can move back and the gap can narrow. Once you withdraw at a different price, the difference from holding is locked in." },
      { q: "Do fees cover the loss?", a: "Sometimes. If the fees earned since deposit exceed the divergence, the position came out ahead. The position page shows both, and the fee income is usually only large enough on high-volume pairs." },
      { q: "Why is my position worth more than I deposited?", a: "Both tokens rose, or fee income and price movement favoured the mix. A CLMM position can beat holding inside a range while the price direction matches what the position sold into." },
      { q: "Should I withdraw when the position is down?", a: "Withdrawing realises the loss and costs a transaction fee. Compare the fee income the range can still earn with the cost of moving to a new range; sometimes holding out of range is cheaper than rebalancing." }
    ],
    links: [
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss glossary", d: "Why a pool position trails simply holding the same two tokens." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "Why an out-of-range position holds one token and earns nothing." },
      { h: "/qa/solana-concentrated-liquidity-impermanent-loss.html", t: "Impermanent loss in concentrated liquidity", d: "How a narrow range changes the divergence formula." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-fee-tier-tick-spacing",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Whirlpool",
    question: "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
    shortQ: "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable and correlated pairs, while the 0.30% tier (tick spacing 64) and 1.00% tier (tick spacing 128) pay LPs for volatile tokens",
    title: "Orca Whirlpool Fee Tier and Tick Spacing: How to Choose | AutoCat",
    desc: "Orca Whirlpool pools pair a fee tier with a fixed tick spacing: low fees with fine ticks for stable pairs, 0.30% with spacing 64 and 1.00% with spacing 128 for volatile tokens.",
    keywords: "orca whirlpool fee tier, orca tick spacing, orca whirlpool fee 0.30, orca whirlpool 1%, which orca pool to use, orca concentrated liquidity fee, orca whirlpool tick 64 128",
    lede: "Every Orca Whirlpool is created with a fee tier and a tick spacing fixed together. The fee tier is what traders pay and LPs share. The tick spacing is the step size in ticks (each tick is 1.0001× in price) that a position's boundaries must land on. Low fee tiers come with fine spacing for prices that barely move; the 0.30% and 1.00% tiers use coarse spacing for tokens that swing widely.",
    short: [
      { b: "Fee tier follows volatility.", t: "Stable and correlated pairs work in the lowest tiers; volatile tokens need the 0.30% or 1.00% tier to pay the LP for range risk." },
      { b: "Tick spacing is fixed per tier.", t: "Common Whirlpools use tick spacing 64 at the 0.30% tier and 128 at the 1.00% tier. Low-fee tiers use much finer spacing, 1 to 8." },
      { b: "Same pair, several pools.", t: "A pair can have Whirlpools in different tiers. Choose the one with the depth and volume, not just the highest fee." }
    ],
    blocks: [
      {
        h: "The common Orca Whirlpool configurations",
        table: {
          head: ["Fee tier", "Typical tick spacing", "Suited to", "Notes"],
          rows: [
            ["0.01%–0.02%", "1", "Pegged stable pairs", "Deep volume, razor-thin ranges"],
            ["0.04%–0.05%", "1–8", "SOL/USDC and major LST pairs", "Usually the deepest SOL quote pools"],
            ["0.16%–0.30%", "8–64", "Blue-chip volatile pairs (0.30% uses 64)", "The common general-purpose tier"],
            ["0.65%–1.00%", "96–128", "Memecoins and thin pairs (1.00% uses 128)", "High fee compensates for range risk"]
          ]
        }
      },
      {
        h: "What tick spacing means for your range",
        p: [
          "A range boundary must be a tick that is a multiple of the pool's tick spacing. With spacing 64, the narrowest possible step covers 64 ticks — roughly a 0.64% price step. With spacing 1 you can set a range only one tick wide, around 0.01% of price.",
          "That is why low-fee pools are used for tight ranges: a stable pair's price moves fractions of a percent, so only fine spacing lets a position stay in range. A volatile token moves hundreds of ticks a day; coarse spacing does not restrict it meaningfully."
        ],
        code: {
          lines: [
            "// Whirlpool tick -> price (tokenB per tokenA, human units)",
            "price = 1.0001 ** tick * 10 ** (decimalsA - decimalsB);",
            "",
            "// a 64-tick spacing at the 0.30% tier:",
            "1.0001 ** 64 = 1.00641  // ~0.64% per spacing step",
            "",
            "// a 128-tick spacing at the 1.00% tier:",
            "1.0001 ** 128 = 1.01287 // ~1.29% per spacing step"
          ]
        }
      },
      {
        h: "Choosing between two pools of the same pair",
        p: [
          "Compare volume, TVL and fee tier together. A 0.04% pool with ten times the volume can out-earn a 0.30% pool for the same liquidity. On the other hand, if the 0.30% pool is where the token's real trading happens, its fee per trade is what pays you.",
          "Check the tick spacing before you plan a narrow range: if the tier's spacing is too coarse for the width you want, the range will snap wider than planned and earn less per dollar. If you want a tight range, pick the pool whose spacing supports it."
        ],
        note: "Orca's pool list shows each Whirlpool's fee tier and tick spacing. The pair of values is fixed when the pool is created — you cannot change either in an existing pool."
      }
    ],
    faq: [
      { q: "What is the fee tier of Orca's main SOL/USDC pool?", a: "The commonly used SOL/USDC Whirlpool is in the low-fee range around 0.04% with fine tick spacing. Orca may host more than one SOL/USDC pool at different tiers; check the pool card before depositing." },
      { q: "Why does the 1% tier use tick spacing 128?", a: "Coarser spacing reduces the number of tick accounts a swap must cross, which keeps large moves cheaper to process, and volatile tokens cross many ticks anyway, so fine spacing adds little." },
      { q: "Can I pick a tick spacing independently of the fee tier?", a: "No. Each Whirlpool fee tier comes with one tick spacing. To get a different spacing you have to use a different pool." },
      { q: "Does a higher fee tier mean higher LP income?", a: "Only if the pool still gets volume. A high tier that traders route around earns nothing. Fee times captured volume is the income." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "How Whirlpool ranges, ticks and fee tiers fit together." },
      { h: "/qa/solana-orca-whirlpool-ticks-to-price-calc.html", t: "Convert ticks to a price", d: "Turn a Whirlpool tick into a human price with decimals applied." },
      { h: "/qa/solana-orca-whirlpool-tick-array-error.html", t: "Whirlpool TickArrayNotFound", d: "Why swaps cross tick arrays of 88 ticks and when an array is missing." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-position-nft-transfer",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Positions",
    question: "How do I transfer or sell an Orca Whirlpool liquidity position?",
    shortQ: "An Orca Whirlpool position is an NFT: sending that NFT to another wallet moves the liquidity, the tick range and any unclaimed fees with it — so verify the recipient, check the unclaimed fees, and use a marketplace only if it actually supports Whirlpool position NFTs",
    title: "Transfer or Sell an Orca Whirlpool Position NFT | AutoCat",
    desc: "An Orca Whirlpool position is an NFT that owns the liquidity and unclaimed fees. Transferring the NFT moves everything. Check fees first, and sell only where position NFTs are supported.",
    keywords: "orca whirlpool position nft, transfer orca position, sell orca whirlpool position, orca position nft burn, orca liquidity position ownership, orca whirlpool nft wallet, orca close position",
    lede: "Orca gives each Whirlpool position its own NFT (the position mint). The liquidity lives in a position account controlled by that NFT, and the same account records fee growth so the owner can collect swap fees. Transferring the NFT is a plain wallet send, and it moves the position — tokens, range and unclaimed fees — to whoever receives it.",
    short: [
      { b: "The NFT owns the position.", t: "Its owner can collect fees, withdraw liquidity and close the position. Moving the NFT moves all three rights." },
      { b: "Unclaimed fees travel with it.", t: "Before sending or selling, collect fees or include them in the price. The new owner can claim anything left on the position." },
      { b: "Selling needs a marketplace that understands it.", t: "Some NFT marketplaces list Whirlpool position NFTs, some do not price them as liquidity. Check what the buyer is actually getting before listing." }
    ],
    blocks: [
      {
        h: "Actions on an Orca position NFT",
        table: {
          head: ["Action", "Where", "What moves"],
          rows: [
            ["Transfer to another wallet", "Wallet NFT send (Phantom, Solflare)", "Liquidity, tick range and unclaimed fees"],
            ["Sell", "An NFT marketplace that supports position NFTs", "Everything above, for the sale price"],
            ["Collect fees", "Orca position page", "Fees only; NFT stays in your wallet"],
            ["Withdraw liquidity", "Orca position page", "Tokens returned; position liquidity becomes zero"],
            ["Close position", "Orca position page, after liquidity is zero", "Rent refunded, NFT burned"]
          ]
        }
      },
      {
        h: "Checking a position before you transfer it",
        code: {
          lines: [
            "// on the Orca position page, note these before sending the NFT:",
            "// 1. token pair and fee tier",
            "// 2. tick lower / tick upper and whether the current price is inside",
            "// 3. liquidity (L) and the token amounts it maps to now",
            "// 4. unclaimed fees (token A and token B)",
            "// 5. the position NFT mint address (so you send the right asset)",
            "",
            "// after transfer, the new wallet opens Orca -> Portfolio -> Positions",
            "// and sees the position under its connected address"
          ]
        }
      },
      {
        h: "Why a position can be worth less than it looks",
        p: [
          "A Whirlpool position NFT is not priced by a floor or a collection. Its value is the two tokens inside plus fees owed, at the current pool price. A position whose range is far from the current price holds only one token, and a range that was opened near a top can be worth far less than the deposit even with the NFT intact.",
          "If you are buying a position NFT from someone, use the position page to compute the token amounts and fees rather than trusting the listing price. If you are sending one by mistake, act quickly: the recipient can withdraw immediately, and there is no clawback."
        ],
        warn: "Sending an NFT to the wrong address is irreversible. Double-check the recipient's address and pick the position NFT from the wallet's own asset list — never type the mint address into a random site."
      }
    ],
    faq: [
      { q: "Can I transfer only part of an Orca Whirlpool position?", a: "No, the NFT is the whole position. Withdraw part of the liquidity, open a second position with it and transfer that second NFT instead." },
      { q: "Do fees stay claimable after I transfer the NFT?", a: "Yes, but they become claimable by the new owner. Claim them before transferring if you want to keep them." },
      { q: "How do I close an Orca position after selling out?", a: "Withdraw all liquidity on the Orca position page, then use Close position to burn the NFT and receive the position account's rent back." },
      { q: "Can I use the position NFT as loan collateral?", a: "Only where a lending protocol lists that specific position type as collateral. Most Orca positions are not accepted directly; you would borrow against the underlying tokens instead." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "What a Whirlpool position is made of." },
      { h: "/qa/solana-orca-whirlpool-close-position-rent.html", t: "Close a position and reclaim rent", d: "The steps to burn the NFT after withdrawing to zero." },
      { h: "/qa/solana-lp-token-vs-position-nft.html", t: "LP token vs position NFT", d: "Why concentrated pools issue an NFT instead of a fungible LP token." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-ticks-to-price-calc",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Ticks",
    question: "How do I convert Orca Whirlpool ticks into a lower and upper price?",
    shortQ: "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus decimalsB) — lower and upper ticks become your range, and leaving out the decimal factor is the usual reason the number looks absurd",
    title: "Convert Orca Whirlpool Ticks to a Price (Formula + Example) | AutoCat",
    desc: "Orca Whirlpool price = 1.0001^tick × 10^(decimalsA − decimalsB). Convert lower and upper ticks into a human range, with a worked SOL/USDC example and code.",
    keywords: "orca whirlpool tick to price, orca tick formula, 1.0001 tick price, whirlpool sqrtPriceX96, orca tick lower upper price, orca whirlpool price calculation, solana clmm tick price",
    lede: "Whirlpool price is stored as ticks, and a tick is just an exponent: <code>1.0001<sup>tick</sup></code> gives the raw price of token B in token A's raw units. Human units add the decimals difference. A SOL/USDC position at tick −18,972 is not a negative price — it is about 150 USDC per SOL once the 9 and 6 decimals are applied.",
    short: [
      { b: "One formula covers it.", t: "Human price (B per A) = 1.0001^tick × 10^(decA − decB). Swap the sign of the decimals if you want A per B." },
      { b: "Decimals are the usual mistake.", t: "Without the 10^(decA − decB) factor a SOL/USDC tick is off by a thousand. Check the decimals of the two mints before reading a tick." },
      { b: "Ranges are two ticks.", t: "A position's lower and upper ticks each convert with the same formula; lower is the smaller price and upper the larger one in B per A." }
    ],
    blocks: [
      {
        h: "A worked SOL/USDC example",
        p: [
          "Take token A = SOL (9 decimals) and token B = USDC (6 decimals). One tick step is 1.0001× in raw price. A tick near −18,972 is about 150 USDC per SOL:"
        ],
        table: {
          head: ["Quantity", "Value", "How it is computed"],
          rows: [
            ["Tick", "−18,972", "Position's lower or upper tick"],
            ["1.0001^tick (raw price)", "≈ 0.15", "Raw USDC units per raw lamport"],
            ["Decimal factor 10^(9−6)", "× 1,000", "decA − decB = 3"],
            ["Human price", "≈ 150 USDC per SOL", "0.15 × 1,000"],
            ["Tick + 64 (one 0.30% spacing)", "≈ 150.96", "Each 64 ticks is ~0.64%"]
          ]
        }
      },
      {
        h: "Code: tick to price and back",
        code: {
          lines: [
            "const LN_1_0001 = Math.log(1.0001);",
            "",
            "// tick -> human price of B per A",
            "function tickToPrice(tick, decA, decB) {",
            "  return 1.0001 ** tick * 10 ** (decA - decB);",
            "}",
            "",
            "// human price of B per A -> tick",
            "function priceToTick(price, decA, decB) {",
            "  const raw = price * 10 ** (decB - decA);",
            "  return Math.log(raw) / LN_1_0001;",
            "}",
            "",
            "tickToPrice(-18972, 9, 6);      // ~150 USDC per SOL",
            "priceToTick(150, 9, 6);          // ~-18972.2",
            "",
            "// from sqrtPriceX96 (Q64.64):",
            "// rawPrice = (sqrtPriceX96 / 2**96) ** 2",
            "// humanPrice = rawPrice * 10 ** (decA - decB)"
          ]
        }
      },
      {
        h: "Reading a position's range from the Orca page",
        p: [
          "Orca shows the range as prices already, but the position account stores ticks and a <code>sqrtPriceX96</code>. If you read a position account directly, apply the formula to the lower and upper tick and confirm the current price (from the pool's sqrtPriceX96) sits between them.",
          "If the current price is above the upper tick, the position holds only token A; below the lower tick, only token B. When you see a single-sided position, convert the ticks to prices first — the numbers will explain why."
        ],
        note: "The price orientation matters: Whirlpool always quotes token B per token A. If the UI shows SOL per USDC instead, invert the result rather than flipping the tick sign."
      }
    ],
    faq: [
      { q: "Why is my calculated price off by exactly 1000??", a: "You applied one decimal difference and not the other, or swapped the sign. For SOL/USDC the factor is 10^(9−6) = 1,000 for USDC per SOL; for SOL per USDC it is 10^(6−9) = 0.001." },
      { q: "What is sqrtPriceX96?", a: "Whirlpool stores the square root of the raw price as a fixed-point number with 64 fractional bits. Square it after dividing by 2^96 to get the raw price, then apply the decimal factor." },
      { q: "Do ticks match between Orca and Raydium?", a: "Both use 1.0001 per tick, so the tick price formula is the same. The decimal orientation and each pool's tick spacing can differ, so the valid boundary ticks differ between pools." },
      { q: "How wide is 64 ticks?", a: "1.0001^64 ≈ 1.00641, so 64 ticks is about 0.64% of price. That is one tick spacing step in Orca's 0.30% tier, not the width of your whole range unless you choose it." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "How ticks and tick arrays structure a Whirlpool." },
      { h: "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html", t: "Orca fee tier and tick spacing", d: "Which tiers use spacing 1, 8, 64, 96 or 128." },
      { h: "/qa/solana-raydium-clmm-tick-spacing.html", t: "Raydium CLMM tick spacing", d: "The same tick formula on Raydium's concentrated pools." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-deposit-token-ratio",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Liquidity",
    question: "Why does Orca ask for a different ratio of tokens than I planned when depositing?",
    shortQ: "An Orca Whirlpool deposit must match the ratio the pool's current price implies inside your chosen tick range — near the lower tick it is almost all token A, near the upper tick almost all token B, and out of range it is only one token — so a 50/50 plan only holds when the price sits near the middle",
    title: "Why Orca Asks for a Different Token Ratio When Depositing | AutoCat",
    desc: "Orca Whirlpool deposits follow the current price inside your range, not your plan. Near a boundary one token dominates and out of range only one is needed. The math behind the ratio.",
    keywords: "orca whirlpool deposit ratio, orca add liquidity ratio, orca whirlpool token amounts, clmm deposit ratio, orca range deposit one token, orca whirlpool deposit 50 50, orca liquidity amounts",
    lede: "You cannot put any mix of two tokens into a concentrated range. The pool has to accept them in the proportion that makes the range whole at the current price. That is what makes the position symmetric around the price. The further the current price is from the edge of your range, the more the required amounts lean to one side — and if the price is outside the range entirely, the deposit is one token only.",
    short: [
      { b: "The range sets the ratio.", t: "Inside the range, the share of each token depends on where the current price sits between your lower and upper ticks." },
      { b: "Near an edge means mostly one token.", t: "Close to the upper tick the position is almost all token B; close to the lower tick almost all token A. Mid-range is roughly balanced." },
      { b: "Out of range is one-sided.", t: "If the price is outside your ticks, only one token is accepted until the price moves into the range." }
    ],
    blocks: [
      {
        h: "How the price position changes the ratio",
        p: [
          "Assume a position with equal value at the midpoint of its range. As the pool price moves toward either edge, the pool swaps one side into the other. This table shows roughly how the value splits:"
        ],
        table: {
          head: ["Current price position in the range", "Share in token A", "Share in token B"],
          rows: [
            ["At the lower tick", "100%", "0%"],
            ["25% up from lower", "≈ 75%", "≈ 25%"],
            ["Middle of the range", "≈ 50%", "≈ 50%"],
            ["75% up from lower", "≈ 25%", "≈ 75%"],
            ["At or above the upper tick", "0%", "100%"]
          ]
        }
      },
      {
        h: "The formulas Orca uses",
        code: {
          lines: [
            "// liquidity L from a token A amount (current price P inside [Pa, Pb])",
            "P  = current price, Pa = lower, Pb = upper",
            "sqrtP = Math.sqrt(P); sqrtPa = Math.sqrt(Pa); sqrtPb = Math.sqrt(Pb);",
            "",
            "amountA = L * (sqrtP - sqrtPa) / (sqrtP * sqrtPa);",
            "amountB = L * (sqrtPb - sqrtP);",
            "",
            "// if P <= Pa: amountB = 0, only token A is used",
            "// if P >= Pb: amountA = 0, only token B is used",
            "",
            "// the UI picks L from whichever token you enter,",
            "// then shows the matching amount of the other"
          ]
        }
      },
      {
        h: "Getting the mix you intended",
        p: [
          "If you want to deposit a balanced 50/50 value, set the range so the current price is near its middle. Orca's default presets do this automatically when you choose a percentage width around the current price.",
          "If you hold mostly one token, put the range on the side that uses it: a range above the current price accepts mainly token B, a range below accepts mainly token A. Or swap part of your token first so you hold the ratio the range needs — that swap itself pays the pool fee and price impact."
        ],
        warn: "The token amounts shown in the deposit form must both be in your wallet. If one is short, the transaction reverts or the interface lowers the whole deposit to fit the smaller side."
      }
    ],
    faq: [
      { q: "Can I deposit only one token into an Orca Whirlpool?", a: "Yes, if your range is entirely on one side of the current price. The position then behaves like a range order: it converts to the other token as the price enters the range." },
      { q: "Why does the deposit ratio change while I am entering amounts?", a: "The pool price or your range is moving between edits. A fixed percentage around the current price recomputes the amounts whenever the price updates." },
      { q: "Does the ratio affect the fees I earn?", a: "The total value and the range width set your share of fees. The ratio at deposit is a consequence of where the price sits in the range; it does not change the fee formula." },
      { q: "How do I deposit a specific number of tokens?", a: "Enter the amount for the token you care about; the form calculates the other. If you only want to deposit one token, either set a one-sided range or swap to get the other side first." }
    ],
    links: [
      { h: "/qa/solana-orca-whirlpool-ticks-to-price-calc.html", t: "Convert ticks to a price", d: "The P, Pa, Pb values used in the deposit formula." },
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "Why a concentrated range holds a shifting token mix." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How a range becomes one-sided outside its bounds." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-fee-apr-calculation",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · APR",
    question: "How is an Orca Whirlpool's APR calculated, and why does it drop out of range?",
    shortQ: "An Orca Whirlpool APR is the fees your share of the active liquidity would earn over a year at the pool's recent volume and fee tier — it drops out of range because a position outside its ticks captures none of the swaps and its capital sits idle in one token",
    title: "How Orca Whirlpool APR Is Calculated (and Why It Drops) | AutoCat",
    desc: "Orca Whirlpool APR is fee tier × pool volume × your share of active liquidity, annualised. Out of range a position's share of fees is zero, so the real yield drops even if the pool APR stays high.",
    keywords: "orca whirlpool apr calculation, orca apr drop, orca out of range apr, orca whirlpool fee income, orca lp apr formula, orca whirlpool estimated apr, concentrated liquidity apr",
    lede: "Orca's position page shows an APR estimate, not a deposit rate. It is built from the pool's recent swap volume, the fee tier, and how much of the <i>active</i> liquidity is yours. The pool-level number on the list is an average across everyone; your position's actual yield depends on whether the price stays inside your ticks.",
    short: [
      { b: "APR is fee rate × volume × your share.", t: "Volume flows through the pool, the fee tier takes its cut, and your liquidity's share of active liquidity decides how much of that fee you get." },
      { b: "Out of range means zero fees.", t: "A position outside its ticks does not participate in swaps. Its displayed APR falls to zero and its tokens sit in one asset until the price returns." },
      { b: "The pool APR is not your APR.", t: "The pool's headline APR assumes liquidity spread across the whole active band. A narrow position earns a larger share while in range and none when out." }
    ],
    blocks: [
      {
        h: "The fee income formula",
        code: {
          lines: [
            "// annualised fee yield for a position (ignoring compounding)",
            "pool_volume_per_day = recent 24h swap volume",
            "daily_fees_pool     = pool_volume_per_day * fee_tier",
            "your_share          = your_liquidity / active_liquidity_in_range",
            "daily_fees_you      = daily_fees_pool * your_share",
            "APR                 = daily_fees_you / position_value * 365",
            "",
            "// example: $4,000,000 daily volume, 0.30% fee tier",
            "// daily fees = $12,000",
            "// your liquidity is 2% of the active liquidity",
            "// daily fees you = $240; on a $20,000 position -> 1.2% per day ->",
            "// APR = 240 / 20000 * 365 = 438% (before impermanent loss)"
          ]
        }
      },
      {
        h: "Why the number moves so much",
        table: {
          head: ["What changed", "Effect on APR", "Why"],
          rows: [
            ["Volume spike after a listing", "Up sharply", "Fee income scales with volume"],
            ["Price leaves your range", "Falls to zero for you", "Your liquidity is inactive; the pool list still shows the pool APR"],
            ["Others add liquidity in range", "Down", "Your share of the active band shrinks"],
            ["Others leave range", "Up", "Your share of the active band rises"],
            ["Fee tier differs from another pool", "Not comparable", "A 0.30% pool and a 0.04% pool face different volume"]
          ]
        }
      },
      {
        h: "Comparing the displayed APR with what you earned",
        p: [
          "The reliable measure is fees claimed divided by the time and capital they took. Collect fees, note the date, and later compare the claim with the position value over the same period. A day where the price stayed in range and volume was normal gives the realistic daily run rate.",
          "A displayed APR sustained only by an out-of-range pool number is a trap: the pool is earning from other liquidity providers' positions, and your position is not in that set."
        ],
        note: "APR is before impermanent loss. A 400% fee APR on a token that halves can leave you below a plain SOL deposit; compare fee income with the divergence from holding."
      }
    ],
    faq: [
      { q: "Does an out-of-range Orca position still show fees owed?", a: "It keeps the fees earned before it went out of range, which you can claim. It earns no new fees until the price re-enters the ticks." },
      { q: "What is the difference between pool APR and position APR?", a: "Pool APR averages fee income over the pool's total TVL. Position APR uses your liquidity's share of the active band and your position value, so a narrow in-range position usually shows higher and an out-of-range one shows zero." },
      { q: "Is Orca APR compounded?", a: "The quoted figure is a simple annualisation of recent fee income. Real compounding happens only when you claim fees and redeposit them; until then the fees are unclaimed tokens." },
      { q: "Why does Orca APR change every minute?", a: "Both inputs update constantly: 24-hour rolling volume and the liquidity composition in the active ticks. A small pool can move from three digits to single digits within a day." }
    ],
    links: [
      { h: "/qa/solana-orca-whirlpool-harvest-rewards-fail.html", t: "Why harvesting rewards fails", d: "What happens to fees accrued while you were in range and how to collect them." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "Fees vs impermanent loss", d: "Compare the fee APR with the divergence a range position takes." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "Why narrow ranges earn more while in range and nothing outside." }
    ]
  },

  {
    slug: "solana-orca-whirlpool-close-position-rent",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Positions",
    question: "How do I close an Orca Whirlpool position and reclaim its rent?",
    shortQ: "Withdraw all liquidity from the position first, then press Close position on Orca: it burns the position NFT, closes the position account and returns its rent-exempt deposit to the wallet that paid it — a position with liquidity still in it cannot be closed",
    title: "How to Close an Orca Whirlpool Position and Reclaim Rent | AutoCat",
    desc: "Closing an Orca Whirlpool position needs zero liquidity first. Orca burns the position NFT, closes the account and returns its rent deposit. Steps and why Close is greyed out.",
    keywords: "orca close position, orca whirlpool close position rent, burn orca position nft, orca withdraw all liquidity, orca close position greyed out, orca reclaim rent, orca whirlpool position account",
    lede: "An Orca Whirlpool position is an NFT plus a position account that holds your liquidity, tick range and fee counters. That account holds a rent-exempt deposit in SOL. When you are done with the position, closing it burns the NFT and closes the account; the deposit comes back to the payer. The one rule that blocks people is that the position's liquidity has to be zero before the close instruction is allowed.",
    short: [
      { b: "Withdraw first, close second.", t: "Closing only succeeds at zero liquidity. Withdraw 100% of the position, claim any fees, then close the position." },
      { b: "Rent returns to the payer.", t: "The position account's rent-exempt deposit goes back to the wallet that originally created the position, not necessarily the current NFT owner if it changed hands." },
      { b: "Closing burns the NFT.", t: "The position NFT is burned in the close transaction. You cannot close a position and keep the NFT." }
    ],
    blocks: [
      {
        h: "Close checklist",
        table: {
          head: ["Step", "On Orca", "If it fails"],
          rows: [
            ["1. Claim accrued fees", "Position → Collect fees", "Fees are claimed automatically when liquidity goes to zero"],
            ["2. Withdraw 100% liquidity", "Position → Withdraw → Max", "Ensure the position page shows zero liquidity"],
            ["3. Close position", "Position → three dots → Close position", "If greyed out, liquidity is still non-zero or a token account has dust"],
            ["4. Receive rent", "Shown in the transaction preview", "Rent goes to the original position payer's wallet"]
          ]
        }
      },
      {
        h: "What the close transaction does",
        code: {
          lines: [
            "1. updates the position's fee and reward counters to the current slot",
            "2. checks the position liquidity == 0",
            "3. closes the position token account (returns its rent)",
            "4. burns the position mint (returns the mint rent)",
            "5. closes the position account (returns its rent to the payer)",
            "",
            "// if a reward token or fee token account is attached and empty,",
            "// it can be closed in the same transaction as well"
          ]
        }
      },
      {
        h: "Why Close is greyed out or fails",
        p: [
          "The program rejects closing a position with any liquidity left. After pressing Withdraw → Max, wait for that transaction to confirm, then Close. A confirmation still pending is the most common reason the button looks stuck.",
          "If the position was transferred to you from another wallet, the rent still goes to the wallet that paid for the position account at creation — normally the original owner. You receive the tokens and fees, but the rent may not land in your wallet; that is expected when buying a position NFT.",
          "Dust in a reward token account can also make the close transaction fail because the reward account cannot be closed while non-zero. Claim or swap the dust first."
        ],
        warn: "Do not sign a “close position” transaction from any site other than Orca's own interface or a trusted service. Closing returns tokens to your wallet; a fake close page can redirect the withdrawal instead."
      }
    ],
    faq: [
      { q: "How much rent does an Orca position return?", a: "It depends on the account sizes and the current rent rate: the position account, the NFT mint and its token account each hold a rent-exempt deposit. At the 2,575 lamports per byte rate the total is a small fraction of a cent in SOL and comes back in the close transaction." },
      { q: "Can I close a position while it is out of range?", a: "Yes. Out of range does not block closing — you withdraw the single token the position holds and then close. Only non-zero liquidity blocks it." },
      { q: "What happens if I never close a position?", a: "The NFT stays in your wallet with zero liquidity and the rent stays locked in the account. You can close it any time later; nothing expires." },
      { q: "Can I reopen a closed position?", a: "No. Closing burns the NFT. Opening a new position creates a new NFT and a new range; the tick range and liquidity from the old one are not restored." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "What the position account and its NFT represent." },
      { h: "/qa/solana-orca-whirlpool-position-nft-transfer.html", t: "Transfer or sell a position NFT", d: "What moves when the NFT changes wallet." },
      { h: "/qa/solana-orca-whirlpool-harvest-rewards-fail.html", t: "Why harvesting rewards fails", d: "Fee and reward accounts that must exist before closing or claiming." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-oracle-price",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Oracle",
    question: "What is the Orca Whirlpool oracle, and why do other Solana protocols read it?",
    shortQ: "Each Orca Whirlpool keeps its own on-chain TWAP oracle — a ring buffer of tick checkpoints written on every swap — which other Solana protocols can read to get a time-averaged price that a single trade or flash move cannot easily fake",
    title: "Orca Whirlpool Oracle: How the On-Chain TWAP Works | AutoCat",
    desc: "Every Orca Whirlpool maintains an on-chain oracle of tick checkpoints, giving a TWAP other Solana protocols can read. It resists single-trade manipulation better than spot price.",
    keywords: "orca whirlpool oracle, orca twap, whirlpool oracle account, solana dex oracle, orca oracle price, clmm twap, oracle price manipulation solana dex",
    lede: "A Whirlpool's spot price is just the current tick, and a single large trade can move it for one slot. To give other programs a steadier number, Whirlpool keeps an <i>oracle</i> account per pool. Every swap that crosses a tick writes a checkpoint of the cumulative tick value; reading two checkpoints and dividing by the elapsed time gives a time-weighted average price. Lending markets, vaults and derivatives on Solana can read that TWAP instead of the raw spot price.",
    short: [
      { b: "The oracle is built into the pool.", t: "Every Whirlpool has an oracle account that records tick cumulative values as swaps move the price. No separate oracle network is involved." },
      { b: "TWAP is harder to fake than spot.", t: "A single trade moves spot for an instant; moving a time-weighted average over minutes costs far more capital." },
      { b: "Consumers choose the window.", t: "A program reads two checkpoints and divides by the time between them — a short window reacts faster, a long window is steadier but lags." }
    ],
    blocks: [
      {
        h: "How a Whirlpool TWAP is computed",
        code: {
          lines: [
            "// each observation stores:",
            "//   tickCumulative           = sum of tick * seconds elapsed",
            "//   secondsPerLiquidityCum   = time-weighted liquidity accumulator",
            "//   initialized, observationSlot",
            "",
            "// TWAP between observation A and observation B:",
            "tickTwap = (tickCumulative_B - tickCumulative_A) / (timestamp_B - timestamp_A)",
            "priceTwap = 1.0001 ** tickTwap * 10 ** (decA - decB)",
            "",
            "// the pool keeps a ring buffer of checkpoints (Whirlpool stores 64),",
            "// so the oldest observation bounds the longest window available"
          ]
        }
      },
      {
        h: "Spot price against TWAP",
        table: {
          head: ["Property", "Spot price (current tick)", "Whirlpool TWAP"],
          rows: [
            ["Updates", "Every swap", "Averaged over the chosen window"],
            ["Cost to manipulate", "One trade", "Holding the price across many slots"],
            ["Lag", "None", "Delayed by the window length"],
            ["Best for", "Displaying a market price", "Collateral valuation, liquidations, vault accounting"]
          ]
        }
      },
      {
        h: "Why a protocol reads the Whirlpool oracle",
        p: [
          "A pool's own spot price can be pushed by a flash loan or a large swap for a few slots. A lending protocol that values collateral with that spot price could be drained by a manipulated price. A TWAP over several minutes makes the attack cost real capital, so many Solana DeFi programs read a DEX's on-chain oracle as one of their price inputs.",
          "A TWAP still needs liquidity. A thin Whirlpool's average is cheaper to push over a short window than a deep pool's, and an oracle reading is only as good as the pool it reads. Programs usually combine the TWAP with other sources or check the pool's depth."
        ],
        warn: "The Whirlpool oracle is a price reporter, not a safety guarantee. A single pool's TWAP can still be moved by someone willing to hold a bad price across slots, especially in a thin pool."
      }
    ],
    faq: [
      { q: "Does the Whirlpool oracle need a separate oracle program?", a: "No. The oracle account is part of the Whirlpool program and is updated as swaps execute the pool. It is specific to that one pool and pair." },
      { q: "Can I read the Whirlpool TWAP without a program?", a: "You can fetch the pool and oracle accounts over RPC and decode the observation fields, but most people read it through the protocol that consumes it or through a data API that exposes the TWAP." },
      { q: "How long a TWAP window can I get?", a: "Up to the age span of the checkpoints in the pool's ring buffer. If the pool has not been traded for a while, the oldest checkpoint limits the available window." },
      { q: "Is a Whirlpool TWAP the same as Pyth or Switchboard?", a: "No. Pyth and Switchboard are dedicated oracle networks that aggregate prices from many sources off-chain. The Whirlpool oracle is a single pool's on-chain time-weighted price." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "How ticks and swaps feed the pool's oracle checkpoints." },
      { h: "/qa/solana-pyth-oracle-price-stale-error.html", t: "Pyth stale price error", d: "How a dedicated oracle network fails differently from a DEX TWAP." },
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "Why a single trade moves the spot price the oracle averages over." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-position-unclaimed-fees",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Fees",
    question: "Why are my earned fees not included in my Orca position value?",
    shortQ: "Orca tracks the fees your position has earned as separate fee-owed balances on the position account, not inside its liquidity — so a position value that only counts token amounts leaves out unclaimed fees until you press Collect fees and move them to your wallet",
    title: "Why Orca Position Value Excludes Unclaimed Fees | AutoCat",
    desc: "An Orca Whirlpool position's value usually counts the liquidity tokens only. Fees owed sit in separate counters and must be collected. Learn where they are and how to claim them.",
    keywords: "orca unclaimed fees, orca whirlpool collect fees, orca position value fees, orca fee owed, orca whirlpool fees not showing, orca claim fees, orca lp fees",
    lede: "Every swap in a Whirlpool pays a fee in the input token. The program splits that fee among the positions whose range contains the current tick, in proportion to liquidity. Your share is not sent to your wallet automatically: it accumulates as <code>feeOwedA</code> and <code>feeOwedB</code> on the position account. A position card that reports “value” from its liquidity alone will therefore show less than the position is actually worth once the fees are counted.",
    short: [
      { b: "Fees sit outside the liquidity.", t: "They are recorded as owed amounts on the position account, separate from the token amounts the liquidity maps to." },
      { b: "Collect moves them to your wallet.", t: "Pressing Collect fees pays the owed tokens to your token accounts and resets the counters. You pay only the network fee." },
      { b: "Out of range stops new fees.", t: "A position outside its ticks earns no fee while the price is away, so the owed balance stops growing until it returns." }
    ],
    blocks: [
      {
        h: "Where fees live on the position",
        table: {
          head: ["Item", "Counted in “position value”?", "How to see it"],
          rows: [
            ["Liquidity token amounts", "Yes", "Position page token A and token B amounts"],
            ["Unclaimed fee owed A / B", "Usually no — shown separately", "Position page “Fees earned” or the Collect button"],
            ["Whirlpool reward tokens", "Usually no", "Rewards section of the position page"],
            ["Value after Collect", "Yes — fees become wallet tokens", "Wallet token balances"]
          ]
        }
      },
      {
        h: "Collecting fees",
        code: {
          lines: [
            "1. Open Orca -> Portfolio -> Positions",
            "2. Pick the Whirlpool position",
            "3. Press Collect fees (or Collect all on the portfolio view)",
            "4. Sign once; token A and token B fees arrive in the wallet",
            "",
            "// the transaction calls collectFees on the position:",
            "//   updates the fee growth checkpoints for the position",
            "//   transfers feeOwedA and feeOwedB to the owner's token accounts",
            "//   resets the owed counters to zero"
          ]
        }
      },
      {
        h: "Why the number can still look small",
        p: [
          "Fees are paid in the pool's input token on each trade, so on a SOL/token pool most of them arrive in whichever token the sellers used — frequently the token that is falling, which may be worth little. A high nominal fee amount in a token whose price collapsed is not a large dollar gain.",
          "A position that spends most of its time out of range earns no fees in those periods. If the displayed fee income is far below the APR you saw on the pool card, check how many of the last days the position was in range."
        ],
        note: "Collecting fees does not change the liquidity or the range, and fees do not auto-compound. Re-depositing the collected tokens is a separate deposit that changes your position's size."
      }
    ],
    faq: [
      { q: "Do Orca fees compound automatically?", a: "No. They sit as owed balances until you collect them. If you want compounding, collect and deposit the tokens back into the position." },
      { q: "Why are my fees shown in a different token than I deposited?", a: "Swaps pay fees in the token the trader sold. On a SOL/token pool both tokens can appear, whichever direction the swaps went." },
      { q: "Are fees still owed after the price leaves my range?", a: "Fees accrued while the price was in range stay owed and can be collected at any time. No new fees accrue while out of range." },
      { q: "Can I collect fees without owning the NFT?", a: "No. Collecting requires the owner of the position NFT to sign. The fees belong to whoever holds the NFT at that moment." }
    ],
    links: [
      { h: "/qa/solana-orca-whirlpool-fee-apr-calculation.html", t: "How Whirlpool APR is calculated", d: "The fee income formula the position page uses, and why it drops out of range." },
      { h: "/qa/solana-orca-whirlpool-harvest-rewards-fail.html", t: "Why harvesting rewards fails", d: "Missing reward accounts and other causes a collect can fail." },
      { h: "/qa/solana-orca-whirlpool-position-nft-transfer.html", t: "Transfer an Orca position NFT", d: "How unclaimed fees move when the NFT changes wallet." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-bin-step-meaning",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "What is bin step in a Meteora DLMM pool, and how does it move the price?",
    shortQ: "Bin step is the percentage price gap between adjacent Meteora DLMM bins, set as basis points when the pool is created: each bin has one fixed price, and price only moves in steps of (1 + binStep ÷ 10000) as the active bin shifts — a 25 bin step is 0.25% per bin",
    title: "Meteora DLMM Bin Step: How Price Moves Between Bins | AutoCat",
    desc: "Meteora DLMM divides price into bins with a fixed bin step in basis points. Price is flat inside a bin and jumps by binStep/10000 to the next. Here is the formula and what it changes.",
    keywords: "meteora dlmm bin step, meteora bin step explained, dlmm bins price, meteora dlmm bin step 25, meteora dlmm price calculation, dlmm active bin, meteora bin step meaning",
    lede: "A Meteora DLMM pool does not slide along a curve. It stacks liquidity in discrete <i>bins</i>, each bin holding one price. The gap between one bin's price and the next is fixed by the pool's <i>bin step</i>, set in basis points at creation: <code>price(n) = price(0) × (1 + binStep ÷ 10000)<sup>n</sup></code>. Inside the active bin, trades fill at one price; when a bin runs out, the active bin moves and the price jumps to the next step.",
    short: [
      { b: "Bin step is the price tick size.", t: "A bin step of 25 means each bin is 0.25% above the previous one. Bin step 100 means 1% per bin." },
      { b: "Price is flat inside a bin.", t: "Trades against one bin all fill at the same price. There is no curve movement until the bin is exhausted and the active bin changes." },
      { b: "The pool's step is fixed at creation.", t: "You choose the pool, not the step. Small steps suit stable pairs, larger steps suit volatile tokens." }
    ],
    blocks: [
      {
        h: "How bin step changes the steps",
        table: {
          head: ["Bin step (bps)", "Price change per bin", "Fits"],
          rows: [
            ["1–5", "0.01%–0.05%", "Stablecoin and pegged pairs"],
            ["10–25", "0.10%–0.25%", "Correlated pairs and majors"],
            ["50–100", "0.50%–1.00%", "Volatile tokens"],
            ["200+", "2%+", "Very volatile memecoins (check what exists for the pair)"]
          ]
        }
      },
      {
        h: "The price formula in code",
        code: {
          lines: [
            "// price of bin i, in tokenB per tokenA (human units)",
            "// price(0) is the pool's initial price",
            "function binPrice(price0, binStepBps, i) {",
            "  return price0 * (1 + binStepBps / 10000) ** i;",
            "}",
            "",
            "// bin step 25, initial price 100 TOKEN per SOL:",
            "binPrice(100, 25, 10)  // 100 * 1.0025^10  = 102.53",
            "binPrice(100, 25, -10) // 100 * 1.0025^-10 = 97.53",
            "",
            "// the active bin id changes by one each time a bin is exhausted",
            "// the pool's current price is the active bin's price"
          ]
        }
      },
      {
        h: "Why the bin step matters for your position",
        p: [
          "A smaller bin step means there are more bins per price range, so liquidity is split across more bins and the position crosses them one at a time. The price travels in finer increments and fees are collected at each bin crossed.",
          "A larger bin step means each bin holds a whole percentage point of price, so the average fill jumps in bigger steps and the liquidity in a bin can be converted all at once. When choosing a pool for an LP position, smaller stepping is usually better for tight pairs and larger stepping is normal for volatile tokens."
        ],
        warn: "A bin with almost no liquidity is a cliff. If the next bin is thin, your order crosses it and jumps to the price on the far side — a much worse fill than the current bin's price suggests."
      }
    ],
    faq: [
      { q: "Is bin step the same as tick spacing?", a: "No. A tick in a tick-based AMM (Orca, Raydium CLMM) is 1.0001× the previous token price, about 0.01%. Bin step is a separate percentage gap chosen per DLMM pool, usually larger than a single tick." },
      { q: "Can I change a DLMM pool's bin step?", a: "No. Bin step is fixed when the pool is created. A different bin step for the same pair means a different pool." },
      { q: "Why does the price sometimes not move when I buy?", a: "Until the active bin is exhausted, every trade fills at that bin's fixed price. The price only jumps to the next bin when the current one runs out." },
      { q: "What happens if I deposit in bins far from the active bin?", a: "Those bins sit idle until the price reaches them. They earn no fees while inactive and act as a range order waiting for the price to arrive." }
    ],
    links: [
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "How bins and the dynamic fee work together in a DLMM pool." },
      { h: "/qa/solana-meteora-dlmm-liquidity-shape-strategy.html", t: "DLMM liquidity shapes", d: "How Spot, Curve and Bid-Ask spread liquidity across bins." },
      { h: "/qa/solana-meteora-dlmm-impermanent-loss-bins.html", t: "Impermanent loss in DLMM bins", d: "How bin by bin conversion creates divergence from holding." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-liquidity-shape-strategy",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "What are Spot, Curve and Bid-Ask shapes in Meteora DLMM?",
    shortQ: "When you deposit into a Meteora DLMM range you choose how liquidity is spread across its bins — Spot spreads it evenly, Curve concentrates it around the current price to earn more fees while the price stays close, and Bid-Ask weights the ends of the range so more of the position converts if the price makes a large move",
    title: "Meteora DLMM Liquidity Shapes: Spot vs Curve vs Bid-Ask | AutoCat",
    desc: "Meteora DLMM lets an LP pick a liquidity shape over the range: Spot is even, Curve concentrates near the current price, and Bid-Ask weights the ends for large moves. When to use each.",
    keywords: "meteora dlmm spot curve bid ask, meteora dlmm liquidity shape, meteora dlmm strategy, dlmm spot strategy, dlmm curve strategy, dlmm bid ask, meteora dlmm deposit shape",
    lede: "A Meteora DLMM position covers a range of bins, and the shape setting decides how much of your deposit goes into each bin. Spot puts the same amount in every bin. Curve puts more near the active price so the position earns more fees while the price stays in the middle and runs out sooner at the edges. Bid-Ask puts more toward the ends of the range, so the position keeps converting as the price travels to those ends. The shape is just a distribution over the same range.",
    short: [
      { b: "Spot is an even spread.", t: "The same liquidity in every bin. Fees are moderate wherever the price goes inside the range; nothing is concentrated." },
      { b: "Curve leans toward the current price.", t: "Most liquidity sits in bins around the active bin. It earns the highest fee share while the price stays near the centre and fades quickly when the price moves away." },
      { b: "Bid-Ask leans toward the edges.", t: "More liquidity waits in the outer bins, so the position keeps filling as the price travels far — useful when you expect a large move and want to convert at better prices." }
    ],
    blocks: [
      {
        h: "What each shape does with your deposit",
        table: {
          head: ["Shape", "Distribution over the range", "Highest fee income when", "Turns one-sided when"],
          rows: [
            ["Spot", "Equal in every bin", "Price roams the whole range", "Price reaches either end"],
            ["Curve", "Heavy near the active bin, light at the edges", "Price stays close to where you deposited", "Price moves a short distance from the centre"],
            ["Bid-Ask", "Heavy in the outer bins, lighter in the centre", "Price makes a large move toward one end", "Price reaches the far end"]
          ]
        }
      },
      {
        h: "Reading the shape graph before you deposit",
        p: [
          "Meteora shows a bar chart of the bins with your deposit's shape drawn over it. Check which direction the shape leans before confirming — the labels are relative to the current active bin, and the same “Curve” looks different when the current price is near the bottom of the range rather than the middle.",
          "The shape does not change the range. If the price leaves the outer bins, the whole position is one token whatever shape you picked. A shape only decides how much liquidity waits in each part of the range."
        ],
        code: {
          lines: [
            "// a deposit amount D spread over N bins in the range",
            "// Spot:     D / N in every bin",
            "// Curve:    weights decreasing from the active bin outward",
            "// Bid-Ask:  weights increasing from the active bin outward",
            "",
            "// fee earned per bin ~ liquidity in that bin / total active bin liquidity",
            "// so while the active bin stays near the centre:",
            "//   Curve > Spot > Bid-Ask",
            "// once the price has migrated to the edge:",
            "//   Bid-Ask > Spot > Curve"
          ]
        }
      },
      {
        h: "Choosing a shape with the trade you expect",
        p: [
          "For a pair you expect to trade in a tight band, Curve concentrated near the active price usually earns the most fees per dollar — and goes out of range fastest. For a pair where you want to accumulate or exit into a big move, Bid-Ask is a range order: most of the position waits in the outer bins and converts only if the price gets there.",
          "Spot is the middle option and the safest default when you are not sure. It never goes out of range earlier than its boundaries say, and its fee share per bin is even."
        ],
        note: "Out of range the position stops earning and holds one token, as with any concentrated position. The shape changes how much liquidity is in each bin, not whether the whole position is in range."
      }
    ],
    faq: [
      { q: "Does the shape affect impermanent loss?", a: "It changes the average price at which bins convert tokens. Curve converts more near the current price and Bid-Ask converts at the edges; both still suffer divergence from holding, with different timing." },
      { q: "Can I change the shape after depositing?", a: "Not in place. The shape is just the resulting deposit distribution across bins, so changing it means withdrawing and depositing again in the new shape." },
      { q: "Which shape is best for a stablecoin pair?", a: "Spot or Curve over a narrow range around the peg. Stable prices rarely move far, so concentrating near the active bin earns more fee income while the peg holds." },
      { q: "Is Bid-Ask a limit order?", a: "Economically it is close to a range order: most tokens wait in the outer bins and convert only if the price gets there. It is still a liquidity position, not a separate limit-order instruction." }
    ],
    links: [
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "How DLMM bins and dynamic fees behave." },
      { h: "/qa/solana-meteora-dlmm-bin-step-meaning.html", t: "Meteora DLMM bin step", d: "How big each bin's price step is and why it is fixed per pool." },
      { h: "/qa/solana-meteora-dlmm-vs-orca-whirlpool-lp.html", t: "DLMM vs Orca Whirlpool", d: "Which pool type suits which kind of liquidity provision." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-vs-orca-whirlpool-lp",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · Comparison",
    question: "Meteora DLMM or Orca Whirlpool — which is better for a liquidity provider?",
    shortQ: "They solve the same problem in different shapes: Orca Whirlpool uses a continuous tick range with a fixed fee tier, while Meteora DLMM uses discrete price bins with a base plus variable fee — Whirlpool is simpler for tight ranges on majors, DLMM gives more control over price steps and fee income in volatile pools",
    title: "Meteora DLMM vs Orca Whirlpool: Which Pool for an LP? | AutoCat",
    desc: "Orca Whirlpool uses tick ranges and fixed fees; Meteora DLMM uses price bins with a base plus variable fee. Compare fee models, range precision and which suits your pair.",
    keywords: "meteora dlmm vs orca whirlpool, dlmm vs clmm solana, orca whirlpool fee vs meteora, best solana lp pool, concentrated liquidity vs dlmm, meteora vs orca liquidity, solana clmm comparison",
    lede: "Both are concentrated liquidity: you pick a price band and capital works only inside it. Orca Whirlpool is a continuous <i>tick</i> system where price moves a fraction of a percent per tick inside your range. Meteora DLMM is a <i>bin</i> system where each price bucket has one flat price and the price steps to the next bin. The fee model differs too: Whirlpool charges one fixed fee tier per pool; DLMM adds a variable fee that rises with volatility.",
    short: [
      { b: "Whirlpool is continuous, DLMM is stepped.", t: "Whirlpool price moves through ticks inside a range; DLMM holds one price per bin and jumps between bins as they empty." },
      { b: "Whirlpool fees are fixed; DLMM fees float.", t: "Whirlpool charges the pool's tier (e.g. 0.30%). DLMM adds a base fee plus a variable fee that climbs when the market is volatile." },
      { b: "Match the pool to the pair.", t: "Whirlpool's tight tick spacing suits majors and correlated pairs. DLMM's bin steps and shapes suit volatile pairs where LP income must track wider moves." }
    ],
    blocks: [
      {
        h: "The two designs side by side",
        table: {
          head: ["Feature", "Orca Whirlpool", "Meteora DLMM"],
          rows: [
            ["Price grid", "Ticks, 1.0001× each; fixed tick spacing per tier", "Bins with a fixed bin step in bps"],
            ["Price inside a step", "Continuous along the tick curve", "Flat inside the active bin"],
            ["Fee model", "One fixed fee tier per pool", "Base fee plus a variable fee tied to volatility"],
            ["Liquidity shape", "Range plus liquidity; no shape setting", "Spot, Curve or Bid-Ask distribution over bins"],
            ["Position", "NFT position", "Position tied to the pool"],
            ["Best for", "Majors, LSTs, stable pairs with tight ranges", "Volatile tokens and pairs where fee income should rise with volatility"]
          ]
        }
      },
      {
        h: "How the fee difference shows up",
        p: [
          "On a calm pair, Whirlpool's fixed 0.30% is predictable. DLMM's variable fee can be lower in quiet periods and much higher when the token is moving fast — which is exactly when a liquidity provider's range is most at risk. The higher fee is compensation for that risk, not free money.",
          "In a volatile pool, a DLMM LP may collect more fee per dollar than a Whirlpool LP in the same pair because the variable fee rises during the moves that push positions out of range. In a quiet major pair, the fixed tier usually wins on volume."
        ],
        code: {
          lines: [
            "// Whirlpool fee per swap: fixed pool fee tier",
            "fee = amountIn * feeTier;",
            "",
            "// DLMM fee per swap: base fee + variable fee scaled by volatility",
            "fee = amountIn * (baseFee + variableFee);",
            "// variableFee rises when recent price movement across bins is high",
            "// both are quoted by the pool; you do not set them"
          ]
        }
      },
      {
        h: "Which to pick for your pair",
        p: [
          "For SOL/USDC, LST/SOL or stable pairs, Whirlpool's fine tick spacing and deep volume usually make it the simpler and more reliable LP pool. For a volatile token with a wide trading range, DLMM's larger bin step and shape control let you place liquidity where it will actually be crossed.",
          "Check the pool's volume and TVL before committing either way. A well-tuned position in a shallow pool earns less than a simple position in the market's main pool for that pair."
        ],
        note: "Whichever you choose, both positions go out of range when price leaves your band. The differences are in fee mechanics and step size, not in whether the range can fail."
      }
    ],
    faq: [
      { q: "Does DLMM charge a higher fee than Whirlpool?", a: "Sometimes, by design. The variable fee adds to the base fee when volatility is high, so DLMM swaps can cost more than a fixed Whirlpool tier in fast markets and less in calm ones." },
      { q: "Which has less impermanent loss?", a: "Both have the same economic exposure to a price move outside the range. DLMM's bins convert step by step at flat prices; Whirlpool converts along a curve. The range width you pick matters more than the pool type." },
      { q: "Can I hold positions in both pools for the same token?", a: "Yes. Splitting liquidity across a Whirlpool range and a DLMM range diversifies fee sources but doubles the management and rebalance work." },
      { q: "Which is easier for a beginner LP?", a: "Whirlpool's interface is simpler: fee tier, range, deposit. DLMM adds bin step choice and liquidity shapes, which give more control but require understanding how bins cross." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "Ticks, ranges and fee tiers in the Whirlpool design." },
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "Bins, bin step and the variable fee in the DLMM design." },
      { h: "/qa/solana-meteora-dlmm-bin-out-of-range.html", t: "Why DLMM goes out of range", d: "What the out-of-range state means and when InvalidPosition appears." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-rebalance-position",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "How do I rebalance a Meteora DLMM position, and what does it cost?",
    shortQ: "Withdraw the position, swap the token you now hold mostly into the ratio the new range needs, and open a new position around the active bin — you pay the swap fee and price impact, the base and priority fees for each transaction, and the new position rent, while old fees and rewards are claimed on withdraw",
    title: "Rebalancing a Meteora DLMM Position: Steps and Cost | AutoCat",
    desc: "Rebalancing a Meteora DLMM position is withdraw, swap to the new ratio and deposit into new bins. It costs swap fees, price impact, network fees and new position rent.",
    keywords: "meteora dlmm rebalance, dlmm rebalance cost, meteora dlmm out of range rebalance, move dlmm position, meteora dlmm withdraw deposit, dlmm range rebalance fees",
    lede: "A DLMM position only earns while the active bin sits inside its range. Once the price has walked past it, the position holds one token. Moving it back around the current price means closing the position and opening a new one — the old bins cannot be edited in place. The cost is the same shape as any concentrated-LP rebalance: a swap to fix the token ratio, network fees and position rent.",
    short: [
      { b: "Withdraw and redeposit.", t: "A DLMM position's range is fixed at creation. To change it you withdraw the position (claiming fees and rewards) and deposit into new bins." },
      { b: "The swap is the main cost.", t: "The withdrawn position is mostly one token; getting the new range's ratio needs a swap that pays the pool fee and price impact." },
      { b: "Rent is refunded later.", t: "The new position account's rent is a deposit returned when that position is closed, so it is tied up capital, not a fee." }
    ],
    blocks: [
      {
        h: "Steps to move a DLMM position",
        table: {
          head: ["Step", "Action", "Watch for"],
          rows: [
            ["1", "Open the position and press Close position / Withdraw", "Claims fees and rewards; returns the bins' tokens in one asset if out of range"],
            ["2", "Swap to the ratio the new range needs", "On a one-sided deposit you may not need to swap at all"],
            ["3", "Open a new position around the active bin", "Pick bin step (pool is fixed), range and Spot/Curve/Bid-Ask shape"],
            ["4", "Deposit and confirm", "New position rent is paid here"]
          ]
        }
      },
      {
        h: "The cost, worked out",
        code: {
          lines: [
            "position value           = $2,000 (all in the falling token after out-of-range)",
            "swap ~$1,000 to SOL      -> pool fee 0.30% = $3",
            "price impact ~1.5%       = $15",
            "network fees (3 txns)    = base + priority ~ a few thousand lamports each",
            "new position rent        = ~0.002 SOL (refundable on close)",
            "-----------------------------------------------",
            "one-way cost             ≈ $18 + rent",
            "",
            "// if the token swings ±30% weekly, you may pay this every week;",
            "// widen the new range or pick a smaller size so rebalance frequency drops"
          ]
        }
      },
      {
        h: "Avoiding a rebalance that costs more than it earns",
        p: [
          "Before moving, multiply the position's daily fee income while in range by the days you expect the new range to stay in range, and compare it with the swap cost. If the new range would go out of range quickly, a wider range — lower fee per dollar but fewer rebalances — usually wins on total return.",
          "Check whether the position is truly out of range and not just at a boundary. A bin or two away means a small price move brings it back; rebalancing there pays the swap cost for nothing."
        ],
        warn: "Do not swap the whole withdrawn balance just because the new range needs a different ratio. If the new range is one-sided, you might deposit the token you already hold and swap nothing."
      }
    ],
    faq: [
      { q: "Can I edit a Meteora DLMM position's range in place?", a: "No. The bin range is part of the position. Moving to a different range means closing the position and opening a new one, which also claims its fees and rewards." },
      { q: "Are fees and rewards lost when I close a position?", a: "No. Closing/withdrawing claims the accrued fees and rewards and pays them out with the tokens, then closes the position." },
      { q: "Does rebalancing change the pool's bin step?", a: "No. Bin step belongs to the pool. You can only choose a different bin step by using a different pool for the pair." },
      { q: "Should I rebalance a DLMM position that is still in range?", a: "Usually not. If the active bin is still inside your range you are earning fees. A rebalance pays the swap cost to move to a range that may not be better than the one you have." }
    ],
    links: [
      { h: "/qa/solana-meteora-dlmm-bin-out-of-range.html", t: "Why DLMM shows out of range", d: "What the out-of-range state means and when InvalidPosition appears." },
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "How bins and dynamic fees work in a DLMM pool." },
      { h: "/qa/solana-meteora-dlmm-claim-fees-rewards.html", t: "Claim DLMM fees and rewards", d: "What a withdraw pays out and what a separate claim does." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-claim-fees-rewards",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · Fees",
    question: "How do I claim fees and rewards from a Meteora DLMM position?",
    shortQ: "Open the position on Meteora, press Claim fees and rewards — the transaction moves your share of swap fees in both tokens and any liquidity-mining rewards to your wallet without changing the position's bins or liquidity — and fees only accrue while the active bin is inside your range",
    title: "How to Claim Meteora DLMM Fees and Rewards | AutoCat",
    desc: "Meteora DLMM positions accrue swap fees in both tokens plus farm-style rewards. Claim them from the position page without withdrawing liquidity. Fees stop when out of range.",
    keywords: "meteora dlmm claim fees, meteora dlmm rewards claim, meteora dlmm fees earned, meteora dlmm harvest, dlmm claim rewards, meteora dlmm position fees, meteora lp rewards",
    lede: "A Meteora DLMM position earns two things: swap fees paid by traders, and rewards from a liquidity-mining farm attached to the pool. Both accumulate on the position account. Claiming them transfers the tokens to your wallet and leaves the bins and liquidity exactly where they are. You can claim as often or as rarely as the network fee makes worth it.",
    short: [
      { b: "Claim does not withdraw liquidity.", t: "Claiming fees and rewards only moves the accrued tokens to your wallet. Your bins and liquidity stay in the position." },
      { b: "Fees accrue only while active.", t: "When the active bin is inside your range, swaps pay fees into your position. Out of range, fees stop but accrued amounts stay claimable." },
      { b: "Rewards are a separate token.", t: "Liquidity-mining rewards come from the farm in its reward token, often not the pair's tokens, and end when the farm's emission schedule ends." }
    ],
    blocks: [
      {
        h: "What you can claim from a DLMM position",
        table: {
          head: ["Accrual", "Paid in", "Accrues when", "Claim action"],
          rows: [
            ["Swap fees (base + variable)", "Token A and token B of the pool", "Active bin inside your range", "Claim fees on the position page"],
            ["Liquidity mining rewards", "The farm's reward token(s)", "Position deposited in the farm (in range not required)", "Claim rewards (sometimes same button)"],
            ["Position rent", "SOL", "Always held by the position account", "Returned only when the position is closed"]
          ]
        }
      },
      {
        h: "Claim steps",
        code: {
          lines: [
            "1. Open Meteora -> Portfolio -> DLMM positions",
            "2. Pick the position",
            "3. Press Claim fees and rewards (or the separate buttons if shown)",
            "4. Sign the transaction",
            "   -> transaction updates the position's fee counters",
            "   -> transfers owed token A, token B and reward tokens to your wallet",
            "",
            "// the position's bin range and liquidity are unchanged",
            "// if the token account for a reward does not exist yet,",
            "// the claim transaction creates it (rent ~754,475 lamports)"
          ]
        }
      },
      {
        h: "When claiming is worth the transaction cost",
        p: [
          "Each claim is a network transaction and pays base fee plus priority fee; a reward token that is not in your wallet yet also costs the rent of its token account. Claim when the accrued value is clearly above that cost, or when you are about to withdraw — withdrawing usually claims the fees and rewards in the same transaction.",
          "If the position went out of range, the accrued fees do not disappear. They sit on the position until you claim or withdraw, even if the price never returns to the range."
        ],
        warn: "Reward tokens from a farm can fall in value and the emission can end at any time. Do not treat an unclaimed reward balance as guaranteed income; claim regularly if you are relying on it."
      }
    ],
    faq: [
      { q: "Do DLMM fees compound automatically?", a: "No. Swap fees accrue as owed balances on the position. If you want them working again, claim them and add them back as liquidity in a separate deposit." },
      { q: "Why are my fees zero after a big price move?", a: "Fees accrue only while the active bin is inside your range. Once the price left the range, no new fees were earned; the fees earned before remain claimable." },
      { q: "Are DLMM rewards paid even when out of range?", a: "Rewards are tracked by the farm for staked positions, and many DLMM farms keep paying the emission regardless of range as long as the position is in the farm. Check the farm's terms on the position page." },
      { q: "Can someone else claim the fees from my position?", a: "Only the position owner can sign the claim transaction. Fees are tied to the position account, not to whoever sees it." }
    ],
    links: [
      { h: "/qa/solana-meteora-dlmm-swap-slippage-exceeded.html", t: "DLMM swap slippage exceeded", d: "How the swap slippage setting and the variable fee change a DLMM fill." },
      { h: "/qa/solana-meteora-dlmm-bin-out-of-range.html", t: "Why DLMM goes out of range", d: "The out-of-range state and what stops earning fees." },
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "Bins, fees and rewards in the DLMM design." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-single-token-deposit",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "Can I deposit a single token into a Meteora DLMM position?",
    shortQ: "Yes — set the bin range entirely above or below the active bin so the position only needs one token, or use Meteora's Zap to swap part of your single token into the other before depositing into a two-sided range",
    title: "Meteora DLMM Single-Token Deposit: One-Sided Ranges and Zap | AutoCat",
    desc: "A Meteora DLMM position accepts one token when its bins sit on one side of the active bin. For a two-sided range, Meteora's Zap swaps part of your token first, paying the pool fee.",
    keywords: "meteora dlmm single token deposit, meteora dlmm one sided liquidity, dlmm range order, meteora zap deposit, meteora dlmm deposit one token, dlmm single sided position, meteora dlmm bid ask one token",
    lede: "A DLMM range that sits entirely on one side of the current price only has room for one token. If your bins are above the active bin, the position holds only token B; below it, only token A. That is a valid deposit — it behaves like a range order — and Meteora also offers a Zap that takes a single token and swaps the part needed to fill a two-sided range.",
    short: [
      { b: "One-sided range needs one token.", t: "Put the range entirely above or below the active bin and the deposit is single-sided: only the token that range needs is accepted." },
      { b: "Zap does the swap for you.", t: "For a two-sided range, Meteora's Zap deposits one token and swaps the matching amount internally, paying the pool fee and price impact on that swap." },
      { b: "The trade-off is time out of range.", t: "A one-sided position earns no fees until price reaches the range. It is a way to be filled at a target, not an instant fee earner." }
    ],
    blocks: [
      {
        h: "Two ways to deposit one token",
        table: {
          head: ["Method", "How", "Cost", "Position starts"],
          rows: [
            ["One-sided range", "Set the range above or below the active bin", "No swap; just the deposit tx", "Out of range, earning nothing until reached"],
            ["Zap into a two-sided range", "Toggle Zap, choose a range around the active bin", "Swaps part of your token (pool fee + impact)", "In range, earning fees immediately"]
          ]
        }
      },
      {
        h: "Setting up a one-sided range",
        code: {
          lines: [
            "// current active bin = 100",
            "// range above the price: bins 101..120 -> deposits only token B",
            "// range below the price: bins 80..99  -> deposits only token A",
            "",
            "// when the price moves into and through the range:",
            "//   each bin crossed converts part of the token at that bin's price",
            "//   if the price passes the far end, the position is all one token",
            "",
            "// Bid-Ask shape pushes most liquidity to the outer bins,",
            "// so most of the conversion happens at the far end prices"
          ]
        }
      },
      {
        h: "What one-sided liquidity actually does",
        p: [
          "A range below the current price placed with token A converts token A into token B as the price falls into the bins. A range above with token B converts token B into token A as price rises. That is a range order: you are choosing a price at which to sell one token for the other, without using the limit-order book.",
          "Because the position is one-sided and out of range at the start, it earns no fees until the active bin enters it. Once in range, it behaves like any DLMM position and the fees depend on how long the price stays inside."
        ],
        warn: "A one-sided range is not a guaranteed fill. If the price never reaches the bins, the token simply sits there. You can withdraw it at any time, but there is no order expiry that cancels it for you."
      }
    ],
    faq: [
      { q: "Why does the deposit form only show one token field?", a: "Because your chosen range is on one side of the active bin. The form only accepts the token that side holds; moving the range across the current price brings back both fields." },
      { q: "Does Meteora charge extra for Zap?", a: "Zap performs a swap inside the transaction, so you pay the pool's swap fee and price impact on the portion converted, plus the normal network fee." },
      { q: "Can I withdraw a one-sided position in the token I deposited?", a: "If the price never entered the range, you get back the same token you deposited. If the price moved through part of the range, you get a mix at the bin prices that were crossed." },
      { q: "Is a one-sided DLMM position the same as a limit order?", a: "It is economically similar — it converts at your chosen prices — but it is a liquidity position with no expiry and no partial cancel button; you manage it by withdrawing." }
    ],
    links: [
      { h: "/qa/solana-meteora-dlmm-liquidity-shape-strategy.html", t: "DLMM liquidity shapes", d: "How Bid-Ask weights outer bins for one-sided range orders." },
      { h: "/qa/solana-meteora-dlmm-bin-step-meaning.html", t: "DLMM bin step", d: "The price gap between the bins your one-sided range covers." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "How a range order differs from a market swap." }
    ]
  },
  {
    slug: "solana-meteora-dlmm-impermanent-loss-bins",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "How does impermanent loss work in Meteora DLMM bins?",
    shortQ: "Inside a single bin there is no impermanent loss because the price is flat — the loss comes step by step as the active bin crosses your bins and converts your tokens at each bin's price, and a wider bin range spreads the conversion so the average price tracks the market more loosely",
    title: "Impermanent Loss in Meteora DLMM Bins: How It Works | AutoCat",
    desc: "In a Meteora DLMM pool the price is flat inside each bin, so divergence comes from bin to bin conversion. Learn how bin step and range width change impermanent loss.",
    keywords: "meteora dlmm impermanent loss, dlmm il, impermanent loss bins, dlmm bin conversion, meteora dlmm divergence loss, concentrated liquidity impermanent loss, dlmm lp loss",
    lede: "Impermanent loss is the gap between what a liquidity position ends up holding and what you would hold if you had just kept the two tokens. In a DLMM pool the price does not slide continuously — it sits flat in a bin, then jumps to the next bin. So the position converts your tokens in discrete steps at each bin's price. Inside the range the effect is close to a concentrated tick position of the same width; outside it the position is fully converted to one token and the loss is real but no longer growing.",
    short: [
      { b: "No loss inside one bin.", t: "While the active bin does not change, trades fill at the same price and your token mix does not move." },
      { b: "Loss comes from bins crossed.", t: "Each bin the price crosses converts some of your token at that bin's price. The further the price travels, the more your mix diverges from holding." },
      { b: "Wider range, smaller divergence per dollar.", t: "A wide range spreads the conversion across many bins at prices closer to the market path, but earns less fee per dollar." }
    ],
    blocks: [
      {
        h: "What happens as the active bin walks through your range",
        p: [
          "Take a position with liquidity spread evenly across 100 bins, opened when the active bin is at the middle. As the price moves up, the active bin moves one bin at a time, and each bin it passes converts its token B into token A at that step's price."
        ],
        table: {
          head: ["Price position", "What your position holds", "Compared with holding"],
          rows: [
            ["Active bin still inside the middle", "A balanced mix", "Close to holding"],
            ["10 bins up", "More token A, less B", "Small divergence — you sold some B as price rose"],
            ["Bin range upper edge", "Nearly all token A", "Divergence matches a concentrated range of the same width"],
            ["Price far above the range", "100% token A", "Loss is fixed; holding would have been worth more"]
          ]
        }
      },
      {
        h: "The math connection to concentrated liquidity",
        code: {
          lines: [
            "// DLMM behaves like a concentrated-liquidity range with bins instead of ticks.",
            "// full-range 50/50 impermanent loss for price ratio r:",
            "IL(r) = 2 * Math.sqrt(r) / (1 + r) - 1;",
            "",
            "// concentrated range narrows the effective r that the position experiences:",
            "// price beyond [Pa, Pb] -> position is 100% one token;",
            "// the same divergence as holding that token instead of the pair.",
            "",
            "// worked: r = 2 -> IL = -5.72% for a full-range position;",
            "// a narrow range around the old price can be far worse because",
            "// it sold all of one token near the edge price."
          ]
        }
      },
      {
        h: "Reducing DLMM divergence",
        p: [
          "Choose the range width to match how long you can wait and how volatile the pair is. A narrow range earns more while in range but reaches the edge (and total conversion) on small moves. A wide range converts more gradually and takes a bigger move to go one-sided.",
          "Set the bin range around a price you expect to hold, not the price that just spiked. And compare the fee income you earned with the divergence before rebalancing — the swap to rebalance locks the loss in."
        ],
        note: "An out-of-range position that never returns is not “only an unrealised loss”. When you withdraw at that price, the conversion price is final. Indecision has a cost too."
      }
    ],
    faq: [
      { q: "Is DLMM impermanent loss the same as Orca Whirlpool?", a: "Economically yes — both are concentrated positions that convert tokens as the price moves. DLMM converts at flat bin prices in discrete steps while Whirlpool converts continuously along ticks." },
      { q: "Does the bin step change impermanent loss?", a: "It changes the granularity of the conversion. A larger bin step converts a bigger chunk at each step, which can be slightly worse or better than a fine step depending on where the price path goes." },
      { q: "Can DLMM fees offset the loss?", a: "On volatile pairs the variable fee can be large enough to outweigh divergence, but it is not guaranteed. Compare the fees you actually earned with the gap to holding before calling a position profitable." },
      { q: "What happens to my position if the price never returns to the range?", a: "It stays 100% in one token and earns nothing. You can withdraw that token at any time, and the divergence from holding the original pair is realised when you do." }
    ],
    links: [
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss glossary", d: "Why a pool position diverges from holding the same tokens." },
      { h: "/qa/solana-concentrated-liquidity-impermanent-loss.html", t: "Impermanent loss in concentrated liquidity", d: "How narrow ranges amplify divergence for the same price move." },
      { h: "/qa/solana-meteora-dlmm-bin-step-meaning.html", t: "Meteora DLMM bin step", d: "How the step size sets the size of each conversion." }
    ]
  },
  {
    slug: "solana-meteora-damm-vs-dlmm",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · Pools",
    question: "What is the difference between Meteora's DAMM and DLMM pools?",
    shortQ: "Meteora's DAMM (Dynamic AMM) is a full-range pool where liquidity covers the whole price curve with a dynamic fee, while DLMM is a concentrated pool where liquidity sits in discrete price bins — DAMM is simpler and passive, DLMM needs a range and earns more per dollar while in range",
    title: "Meteora DAMM vs DLMM: Full-Range vs Concentrated Pools | AutoCat",
    desc: "Meteora DAMM is a full-range dynamic AMM for passive liquidity; DLMM is a concentrated bin pool for active LPs. Compare fees, ranges, position types and who each suits.",
    keywords: "meteora damm vs dlmm, meteora dynamic amm, meteora damm explained, meteora pool types, damm full range pool, meteora dlmm difference, solana amm comparison",
    lede: "Meteora runs two pool families. <b>DAMM</b> (Dynamic AMM) is a full-range pool: your liquidity spreads across the entire price curve, so the position never goes out of range, and the fee adjusts with market conditions. <b>DLMM</b> is a concentrated pool: liquidity sits in bins inside a range you pick, earning a larger share while the price stays inside and nothing once it leaves. The choice is passive simplicity against active fee concentration.",
    short: [
      { b: "DAMM covers the whole curve.", t: "A full-range AMM position holds both tokens across all prices — it never goes out of range and needs no rebalancing." },
      { b: "DLMM concentrates in bins.", t: "Liquidity sits in a chosen range of price bins. It earns more fees per dollar while in range and stops when the price leaves." },
      { b: "Fees are dynamic on both.", t: "DAMM has dynamic fee parameters and DLMM adds a variable fee to its base — both charge more when the market is volatile." }
    ],
    blocks: [
      {
        h: "The two Meteora pool families",
        table: {
          head: ["Feature", "Meteora DAMM (Dynamic AMM)", "Meteora DLMM"],
          rows: [
            ["Liquidity placement", "Full price range, one curve", "Discrete bins inside a chosen range"],
            ["Goes out of range?", "Never", "Yes — stops earning until price returns"],
            ["LP effort", "Passive", "Active — choose range, shape and rebalance"],
            ["Fee", "Dynamic fee on the curve", "Base fee plus variable fee"],
            ["Best for", "Long-term passive LPs, new pairs, base liquidity", "Active LPs who can watch the range on volatile pairs"]
          ]
        }
      },
      {
        h: "How the position types differ",
        p: [
          "A DAMM deposit is a share of the whole pool: you put in both tokens in the pool's ratio and hold a proportional claim on the reserves plus fees. There is no tick range and no position NFT to manage around a price.",
          "A DLMM deposit chooses bins. Your tokens enter the specific bins you selected; if the price leaves them, the position holds one token and earns nothing until the price comes back. The upside is that a DLMM dollar earns far more fees per trade while the price is in range."
        ],
        code: {
          lines: [
            "// DAMM: share of pool = your LP tokens / total LP supply",
            "your_value = pool_tvl * (your_lp / total_lp);",
            "",
            "// DLMM: share of fees = your active liquidity / active liquidity in range",
            "//   only while the active bin is inside your bin range",
            "your_share = your_liquidity / active_range_liquidity;",
            "",
            "// a full-range DLMM position held at Spot over all bins",
            "// is roughly the same exposure as a DAMM position,",
            "// but with bin steps and the DLMM fee model."
          ]
        }
      },
      {
        h: "Which to choose",
        p: [
          "If you cannot watch a position or the pair is quiet and deep, DAMM's full-range liquidity is the lower-effort option: no range risk, no rebalances. If the pair is volatile and you can manage the range, DLMM's concentration can earn noticeably more per dollar while in range.",
          "Some liquidity providers split: a DAMM position as the base that never stops earning, and a smaller DLMM position for the active range. That spreads the risk of a range going one-sided."
        ],
        note: "DAMM is Meteora's own naming for its Dynamic AMM family; the pool's UI card says DAMM or Dynamic AMM. Meteora also runs vaults on top of these pools, which are a separate product."
      }
    ],
    faq: [
      { q: "Does a DAMM position suffer impermanent loss?", a: "Yes. Full-range AMM liquidity takes the same divergence from holding as a constant-product pool. It only avoids the extra risk of going out of range and holding one token." },
      { q: "Is DLMM always better than DAMM?", a: "No. DLMM earns more per dollar only while in range and requires rebalancing. A DAMM position that stays active through a volatile period can beat a DLMM range that went out of range early." },
      { q: "Can I move liquidity from DAMM to DLMM?", a: "They are separate pools with separate positions. You withdraw from the DAMM pool and deposit into a DLMM pool, paying the usual network fees and any swap needed to match the new ratio." },
      { q: "Which Meteora pool type has bin step?", a: "DLMM only. DAMM is a curve-based full-range pool with no bins or bin step." }
    ],
    links: [
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "How bins, bin step and dynamic fees work in the DLMM family." },
      { h: "/qa/solana-meteora-dlmm-bin-step-meaning.html", t: "DLMM bin step explained", d: "The price step between bins in a DLMM pool." },
      { h: "/qa/solana-meteora-dlmm-vs-orca-whirlpool-lp.html", t: "DLMM vs Orca Whirlpool", d: "How the bin-based model compares with tick-based concentrated liquidity." }
    ]
  },

  {
    slug: "solana-constant-product-price-impact-formula",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Swap math",
    question: "How do I calculate the price impact of a swap on a constant-product pool?",
    shortQ: "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for a 1 SOL trade into a 100 SOL reserve and 9.09% for 10 SOL — then the pool's fee makes the effective gap a little wider",
    title: "Constant-Product Price Impact Formula (with Example) | AutoCat",
    desc: "Price impact on a constant-product pool is dx/(x+dx). Work out the impact of any size from the pool reserves, then add the pool fee for the real effective price gap.",
    keywords: "price impact formula, constant product price impact, calculer price impact amm, x*y=k price impact, solana swap price impact, amm slippage formula, price impact dx x+dx",
    lede: "Price impact is arithmetic, not luck. A constant-product pool holds reserves <code>x</code> and <code>y</code> with <code>x × y = k</code>. When you sell <code>dx</code> of token A, the new reserve is <code>x + dx</code> and the output is whatever keeps the product constant. The spot price before the trade and after the trade differ by <code>dx ÷ (x + dx)</code> — the price impact on the input side. The pool fee comes on top of that.",
    short: [
      { b: "Only two numbers matter.", t: "The reserve of the token you are selling (x) and the size of your order (dx). Everything else is derived from those." },
      { b: "Impact grows faster than size.", t: "Doubling your order does not double the impact. A 1% order costs about 1%; a 10% order costs about 9%; a 50% order costs 33%." },
      { b: "Fee is separate from impact.", t: "Price impact is the curve moving. The 0.25% (or tier) pool fee is charged on input before the curve math, widening the effective gap." }
    ],
    blocks: [
      {
        h: "Impact by order size on a 100 SOL reserve",
        p: [
          "Pool: 100 SOL and 1,000,000 TOKEN. Sell SOL into it. Impact is dx ÷ (100 + dx). The output column uses the 0.25% fee."
        ],
        table: {
          head: ["Order dx", "Price impact", "Fee-adjusted output", "Effective gap vs spot"],
          rows: [
            ["0.5 SOL", "0.50%", "4,962.7 TOKEN", "0.75%"],
            ["1 SOL", "0.99%", "9,876.5 TOKEN", "1.24%"],
            ["5 SOL", "4.76%", "47,506 TOKEN", "4.99%"],
            ["10 SOL", "9.09%", "90,702 TOKEN", "9.30%"],
            ["20 SOL", "16.67%", "166,319 TOKEN", "16.84%"]
          ]
        }
      },
      {
        h: "The formula in code",
        code: {
          lines: [
            "// x = reserve of the token you sell (SOL), y = reserve of the token you buy",
            "// dx = your order size, feeBps = pool fee in basis points",
            "const impact = dx / (x + dx);             // 0.01 = 1%",
            "const dxEff  = dx * (1 - feeBps / 10000);",
            "const out    = (y * dxEff) / (x + dxEff);",
            "const effectiveGap = 1 - (out / dx) / (y / x);",
            "",
            "// example: x=100, y=1e6, dx=5, feeBps=25",
            "// impact = 5/105 = 4.76%",
            "// out    = 47507 TOKEN",
            "// effectiveGap = 4.99%"
          ]
        }
      },
      {
        h: "Where the formula breaks down",
        p: [
          "The <code>dx ÷ (x + dx)</code> formula is exact only for a plain constant-product pool. Concentrated liquidity (Raydium CLMM, Orca Whirlpool, Meteora DLMM) has much smaller reserves in the active band, so the same order moves the price further — use the pool's own quote or a slippage calculator instead of this formula.",
          "On any pool the impact you compute is your own order's effect. Other traders landing before you can add more movement; that part is slippage, not impact, and it shows up as the difference between your quote and the fill."
        ],
        warn: "Price impact is not the same as slippage tolerance. Setting a 5% tolerance does not make a 5% impact trade safe — it just lets the swap fill 5% worse than the quote."
      }
    ],
    faq: [
      { q: "Is the formula dx/(x+dx) the same as slippage?", a: "It is the price impact part. Slippage is a tolerance you set for the total difference between quote and fill, which includes impact and any market movement between the two." },
      { q: "How do I use the pool's USDC reserve instead of SOL?", a: "Use whichever token you are selling as x. The formula is symmetric: selling TOKEN into reserve y uses dy/(y+dy) with the same result." },
      { q: "Why is the effective gap bigger than the impact in my table?", a: "The pool fee is paid on the input before the curve moves, so the fee and the impact compound. The effective gap is 1 minus your average fill price divided by the spot price." },
      { q: "What impact is acceptable for a swap?", a: "Common practice keeps a single trade under 1–2% impact on major pairs. Above that, split the trade, use a deeper pool or accept that the exit cost is real." }
    ],
    links: [
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "The definition and why it is not a fee or a tolerance." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "Tolerance versus the movement a trade actually experiences." },
      { h: "/guides/calculate-amm-slippage-before-selling.html", t: "Calculate AMM slippage before selling", d: "A step-by-step walk through the same calculation for a sell." }
    ]
  },
  {
    slug: "solana-impermanent-loss-formula-50-50",
    group: "solana",
    date: "2026-12-21",
    tag: "LP · Impermanent loss",
    question: "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
    shortQ: "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 — a 2× move costs 5.72% against holding, a 4× move 20%, and a return to the entry ratio erases it",
    title: "Impermanent Loss Formula for a 50/50 Pool (Worked Example) | AutoCat",
    desc: "Impermanent loss in a 50/50 AMM pool = 2√r/(1+r) − 1. A 2x price move costs 5.72%, 4x costs 20%. Formula, table and a worked SOL/TOKEN example.",
    keywords: "impermanent loss formula, 50/50 pool impermanent loss, il formula 2 sqrt r, impermanent loss calculator, solana lp impermanent loss, divergence loss formula, constant product impermanent loss",
    lede: "Impermanent loss compares two outcomes for the same tokens: holding them unchanged, or putting them in a 50/50 AMM pool. The pool automatically sells the token that rises and buys the one that falls as the ratio changes, so when the price settles at a new ratio the pool position is worth less than holding. The gap depends only on the price ratio <code>r = price now ÷ price at deposit</code>.",
    short: [
      { b: "One formula, two cases.", t: "IL = 2√r ÷ (1 + r) − 1, for a 50/50 constant-product pool. It gives the same loss whether the ratio doubles or halves." },
      { b: "It is unrealised until you withdraw.", t: "If the price returns to the entry ratio, the loss disappears. Withdrawing at a new ratio locks in the difference from holding." },
      { b: "Fees have to exceed it.", t: "The pool pays you trading fees while you hold. Only if the fees earned beat the divergence did the position beat simply holding." }
    ],
    blocks: [
      {
        h: "Loss by price ratio",
        table: {
          head: ["Price ratio r", "Move", "IL vs holding", "Hold $1,000 becomes", "Pool becomes"],
          rows: [
            ["0.5×", "−50%", "−5.72%", "$750", "$707"],
            ["0.75×", "−25%", "−1.03%", "$875", "$866"],
            ["1×", "flat", "0%", "$1,000", "$1,000"],
            ["1.5×", "+50%", "−2.02%", "$1,250", "$1,225"],
            ["2×", "+100%", "−5.72%", "$1,500", "$1,414"],
            ["4×", "+300%", "−20.0%", "$2,500", "$2,000"]
          ]
        }
      },
      {
        h: "The formula and a worked example",
        code: {
          lines: [
            "// r = current price / entry price",
            "IL = 2 * Math.sqrt(r) / (1 + r) - 1;",
            "",
            "IL(2)   // -0.0572  = -5.72%",
            "IL(4)   // -0.2000  = -20.0%",
            "IL(0.5) // -0.0572  = -5.72%",
            "",
            "// worked: deposit $500 SOL + $500 TOKEN at $1.00",
            "// token doubles to $2.00 -> r = 2",
            "// holding: $500 + $1,000 = $1,500",
            "// pool value = $1,500 * (2*sqrt(2)/3) = $1,414.21",
            "// difference = -$85.79 = -5.72% of holding"
          ]
        }
      },
      {
        h: "Why the pool loses even when the token rises",
        p: [
          "As TOKEN rises, the pool sells it for SOL along the curve to keep the reserves' product constant. It ends up holding fewer TOKEN than you deposited and more SOL. Compared with holding the original mix, the position missed part of the rally — that missed upside is the loss.",
          "The same happens in reverse when the token falls: the pool keeps buying it on the way down and you end up holding more of the falling token. Either direction, the pool ends up with more of the loser and less of the winner than holding would."
        ],
        note: "This formula assumes a full-range 50/50 constant-product pool. Concentrated ranges, weighted pools and stable swap curves have different formulas — a concentrated range loses more for the same move by holding only one token at the edge."
      }
    ],
    faq: [
      { q: "Is impermanent loss really only 5.72% for a doubling?", a: "For a full-range 50/50 pool, yes. The loss is a percentage of what holding would be worth after the move, not of your deposit — the position can still be up in dollar terms while trailing holding." },
      { q: "What if the price goes down 50%?", a: "The formula is symmetric: a 50% drop (r = 0.5) also gives −5.72% against holding. Trailing a falling asset is as costly as trailing a rising one." },
      { q: "Do LP fees get added into the formula?", a: "No. IL is only the divergence from the price move. Add fees earned to the pool value before comparing with holding; if fees exceed the IL, staying in the pool beat holding." },
      { q: "Why is it called impermanent?", a: "Because if the ratio comes back to your entry price, the loss goes away. Once you withdraw at a different ratio, the difference is locked in — some people call it divergence loss for that reason." }
    ],
    links: [
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss glossary", d: "The definition and why fees must beat the divergence." },
      { h: "/qa/solana-concentrated-liquidity-impermanent-loss.html", t: "Impermanent loss in concentrated liquidity", d: "Why a narrow range diverges more than the 50/50 formula." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "How much fee income beats it", d: "Breakeven maths between fee APR and divergence." }
    ]
  },
  {
    slug: "solana-concentrated-liquidity-impermanent-loss",
    group: "solana",
    date: "2026-12-21",
    tag: "LP · Impermanent loss",
    question: "How is impermanent loss different in a concentrated liquidity position?",
    shortQ: "A concentrated liquidity position holds all its capital inside a narrow price range, so it sells the rising token far faster than a full-range pool — the divergence for the same price move is larger, and once the price leaves the range the position is 100% in one token and stops earning fees",
    title: "Impermanent Loss in Concentrated Liquidity vs Full-Range | AutoCat",
    desc: "Concentrated liquidity earns more fees but takes bigger impermanent loss: the narrow range converts tokens faster and ends 100% in one token when the price leaves the range.",
    keywords: "concentrated liquidity impermanent loss, clmm impermanent loss, narrow range il, orca whirlpool impermanent loss, raydium clmm il, concentrated liquidity divergence, clmm range loss",
    lede: "Concentrated liquidity multiplies both fee income and divergence. A position inside a narrow range behaves like a tiny constant-product pool with far smaller reserves: a small price move converts most of one token into the other. If the price runs past the upper tick, the position is 100% the weaker token and its value tracks that token alone. The 50/50 formula understates what happened — the position had all its capital in a small range where the conversion was concentrated.",
    short: [
      { b: "Narrow range converts faster.", t: "With smaller virtual reserves, the same percentage price move converts a much larger share of your position than it would in a full-range pool." },
      { b: "Out of range means one token.", t: "Above the upper tick the position is all token A; below the lower tick, all token B. It earns no fees until the price returns." },
      { b: "More fees, more risk.", t: "Concentration earns a larger fee share per dollar while in range, and that is the compensation for the larger divergence and the chance of being out of range." }
    ],
    blocks: [
      {
        h: "Full-range against a narrow range for the same move",
        p: [
          "Illustrative comparison for a position worth $1,000 with equal value at entry, price rising 2×. The narrow position was placed in a ±10% band around the entry price and the price has run well past its upper bound."
        ],
        table: {
          head: ["Position", "What it holds after a 2× move", "Value vs holding", "Fees while moving"],
          rows: [
            ["Full-range 50/50", "More token A, less token B", "≈ −5.72%", "Low, spread over the whole curve"],
            ["Narrow range, still in range", "Mostly token A, very little token B", "Divergence plus missed B upside", "High while inside"],
            ["Narrow range, price above upper tick", "100% token A", "All the upside beyond the upper price was sold", "Zero while out of range"]
          ]
        }
      },
      {
        h: "The intuition in numbers",
        code: {
          lines: [
            "// full-range pool: reserves x = 100 SOL, y = 1,000,000 TOKEN",
            "// selling 10 SOL -> impact dx/(x+dx) = 10/110 = 9.09%",
            "",
            "// concentrated position covering only ~1% of the curve",
            "// -> effective reserves are ~100x smaller for the same deposit",
            "// the same 10 SOL trade moves its price far past the range:",
            "// the position converts to 100% token A before the pool's",
            "// full-range equivalent has moved 1%",
            "",
            "// consequence: your fee share rises by the concentration factor,",
            "// and so does the chance (and size) of divergence"
          ]
        }
      },
      {
        h: "Managing concentrated divergence",
        p: [
          "The loss is controlled by range width and by when you withdraw. A wider range takes a larger move to go one-sided and diverges more slowly, at the cost of a lower fee share per dollar. A narrower range earns more while in range and is far more likely to end up out of range.",
          "Because an out-of-range position is 100% one token, its value at that point is simply that token's price movement. If you would not want to hold that token alone at the upper or lower bound of your range, the range is too narrow for your view."
        ],
        warn: "A high fee APR on a narrow range is quoted while the price is inside the range. The real return includes the divergence accumulated by the time you exit and any period spent out of range."
      }
    ],
    faq: [
      { q: "Is concentrated liquidity impermanent loss always worse than 50/50?", a: "For the same price move and the same starting value, a narrow position that exits its range can trail holding by much more, because it sold all its base token near the boundary. If the price stays inside a balanced range, the gap can be smaller or larger depending on where the price ends relative to the range." },
      { q: "Does the loss stop growing when out of range?", a: "The divergence from holding the pair stops changing shape — the position is now just one token. Its value keeps changing with that token's price; calling the position “out of range” is not a freeze." },
      { q: "How do I compare a concentrated position with holding?", a: "Value the tokens in the position at current prices (add unclaimed fees) and compare with the dollar value of the tokens you originally deposited, held unchanged. That is the number the IL formula describes." },
      { q: "Why would anyone provide concentrated liquidity?", a: "Because while the price stays in range, the position earns a much larger share of the pool's fees per dollar than a full-range position. The extra fee is the market price for the extra range risk." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How a range concentrates capital and ends one-sided at the edges." },
      { h: "/qa/solana-impermanent-loss-formula-50-50.html", t: "50/50 impermanent loss formula", d: "The full-range reference number to compare concentrated positions against." },
      { h: "/qa/solana-clmm-narrow-range-fee-apr-risk.html", t: "Narrow range: more fees, more risk", d: "How range width trades fee APR against the chance of going out of range." }
    ]
  },
  {
    slug: "solana-lp-fees-beat-impermanent-loss",
    group: "solana",
    date: "2026-12-21",
    tag: "LP · Yield",
    question: "How much fee income does a Solana LP need to beat impermanent loss?",
    shortQ: "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means 5.72% divergence, so a 20% fee APR breaks even in about 104 days and a 100% fee APR in about 21 days, before counting the range",
    title: "How Much Fee Income Beats Impermanent Loss on Solana | AutoCat",
    desc: "Breakeven: fees must exceed impermanent loss. A 2x move is 5.72% divergence, needing about 104 days at 20% fee APR or 21 days at 100%. Worked table and formula.",
    keywords: "lp fees vs impermanent loss, impermanent loss breakeven, how much fees beat il, solana lp breakeven, impermanent loss fee apr, lp yield solana, impermanent loss calculator",
    lede: "Fee APR on a pool dashboard is income before divergence. The divergence only appears when the ratio moves. The question is simple arithmetic: does the fee income the position earned over the period exceed the gap between the position's value and simply holding the same two tokens? If fees are bigger, liquidity provision beat holding; if not, holding won.",
    short: [
      { b: "Breakeven is fees equal to divergence.", t: "Multiply the fee APR by the time held and compare with the impermanent loss for the price ratio at exit." },
      { b: "Big moves need big fees or long time.", t: "A 2× move costs 5.72% against holding. At 20% fee APR that takes about 104 days of fees to cover; at 100% APR, about 21 days." },
      { b: "Out-of-range days earn nothing.", t: "In a concentrated pool the fee clock stops when the price leaves the range, so the real fee APR is lower than the headline." }
    ],
    blocks: [
      {
        h: "Days of fee income needed to cover divergence",
        p: [
          "Days = divergence ÷ (fee APR ÷ 365). The table assumes the fees are earned continuously and the position stays in range."
        ],
        table: {
          head: ["Price ratio", "Divergence", "At 10% fee APR", "At 50% fee APR", "At 200% fee APR"],
          rows: [
            ["1.5×", "2.02%", "74 days", "15 days", "4 days"],
            ["2×", "5.72%", "209 days", "42 days", "10 days"],
            ["4×", "20.0%", "730 days", "146 days", "36 days"],
            ["10×", "42.5%", "1,551 days", "310 days", "78 days"]
          ]
        }
      },
      {
        h: "The breakeven calculation in code",
        code: {
          lines: [
            "// impermanent loss factor for a 50/50 full-range position",
            "const il = r => 1 - (2 * Math.sqrt(r)) / (1 + r);",
            "",
            "// fee income earned over the holding period, as a fraction",
            "// of the position value (simple, no compounding)",
            "const fees = (feeApr, days) => feeApr * days / 365;",
            "",
            "// breakeven days for a given move and fee APR",
            "const daysToBreakEven = (r, feeApr) => il(r) / (feeApr / 365);",
            "",
            "daysToBreakEven(2, 0.20);   // ~104 days",
            "daysToBreakEven(4, 0.20);   // ~365 days",
            "daysToBreakEven(2, 1.00);   // ~21 days"
          ]
        }
      },
      {
        h: "Where the simple maths misleads",
        p: [
          "Fee APR is an estimate from recent volume and, on concentrated pools, from the days the position was in range. If the price left your range during the move, the actual fees are lower than the APR suggests and the breakeven takes longer.",
          "Wash trading and incentive-driven volume can make a pool's fee APR look much higher than organic holders would support. Compare the fees you actually claimed over a past period with the divergence over the same period before trusting the dashboard number."
        ],
        warn: "A position can beat holding in fees and still lose money in dollars if both tokens fall. The breakeven above compares liquidity provision with holding the same two tokens, not with cash."
      }
    ],
    faq: [
      { q: "Do I add fees to the pool value before computing the loss?", a: "Yes. Compute the position's token value, add unclaimed fees, and compare that total with holding the original tokens. The fees reduce the gap; when they exceed it the LP wins." },
      { q: "Does the 50/50 formula apply to concentrated positions?", a: "Not directly. A concentrated position's loss for the same price move can be larger, and it stops earning fees when out of range. Use the 50/50 table only as a lower-bound reference." },
      { q: "Is an LP position with 100% APR always profitable?", a: "No. If the token falls 50% against SOL while the position holds it, the dollar result can be negative despite the fee income. 100% APR does not cover a 50% drop in the asset's price." },
      { q: "What is a reasonable fee APR to expect?", a: "It varies by pool and by range width; a stable or major pair might show a few percent to tens of percent, while a narrow concentrated range on a volatile pair can show three digits for short periods. Judge it against the actual divergence you would take." }
    ],
    links: [
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss glossary", d: "The divergence definition and why fees have to beat it." },
      { h: "/qa/solana-impermanent-loss-formula-50-50.html", t: "50/50 impermanent loss formula", d: "The divergence numbers used in the breakeven table." },
      { h: "/qa/solana-wash-trading-pool-volume-apr.html", t: "Wash trading and fake APR", d: "Why a pool's fee APR can look better than the fees it actually pays." }
    ]
  },
  {
    slug: "solana-pool-deposit-both-tokens-ratio",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
    shortQ: "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing the price as you add liquidity — which is why a full-range 50/50 pool asks for equal value of both tokens and a CLMM range asks for the ratio the current price implies inside your ticks",
    title: "Why a Solana Pool Needs Both Tokens in a Fixed Ratio | AutoCat",
    desc: "A pool deposit must preserve the reserve ratio. Otherwise depositing changes the price. Full-range pools ask for equal value, while CLMM ranges ask for the ratio set by the current price.",
    keywords: "solana add liquidity ratio, why deposit both tokens pool, raydium add liquidity ratio, orca deposit ratio, lp deposit ratio, clmm liquidity ratio, solana liquidity pool ratio",
    lede: "The price in an AMM is just the ratio of its two reserves. If you could add 1,000 TOKEN and no SOL to a pool, the TOKEN side would become more abundant and the price would drop — you would be moving the market with your deposit. To add liquidity without changing the price, the deposit has to arrive in the same proportion as the pool already holds. That is why the form asks for both tokens in a ratio.",
    short: [
      { b: "The ratio is the price.", t: "Reserves determine the price. A deposit that does not match the ratio would shift the price for everyone already in the pool." },
      { b: "Full-range 50/50 takes equal value.", t: "A constant-product pool with a 50/50 weight takes half its value in each token at the current price." },
      { b: "Ranges change the ratio.", t: "In a CLMM or DLMM pool the ratio depends on where the current price sits inside your chosen range — near an edge one token dominates, outside the range only one token is needed." }
    ],
    blocks: [
      {
        h: "The ratio in three pool types",
        table: {
          head: ["Pool type", "Deposit ratio at mid price", "How it is set"],
          rows: [
            ["Constant product (AMM v4, CPMM, DAMM)", "Equal value in both tokens", "Current price and the 50/50 weight"],
            ["Concentrated range (CLMM, Whirlpool)", "Depends on price position in the range", "Current price relative to lower and upper ticks"],
            ["Concentrated range out of range", "100% one token", "Range above price takes token B only; below takes token A only"]
          ]
        }
      },
      {
        h: "How a full-range deposit is computed",
        code: {
          lines: [
            "// pool price P = tokenB per tokenA (human units)",
            "// to deposit value V split 50/50:",
            "valueEach = V / 2;",
            "amountA = valueEach / priceA_usd;",
            "amountB = valueEach / priceB_usd;",
            "// equivalently: amountB = amountA * P",
            "",
            "// addLiquidity mints LP tokens proportional to:",
            "lpMinted = totalLpSupply * (amountA / reserveA)",
            "// the ratio of your deposit must match reserveB / reserveA,",
            "// or the pool rejects it / the UI trims the larger side"
          ]
        }
      },
      {
        h: "What if you only hold one token",
        p: [
          "Swap half of what you plan to deposit into the other token first, then deposit both at the ratio. That swap pays the pool fee and price impact, but it is part of entering a two-sided position.",
          "Alternatively use a one-sided option: in a concentrated pool, set the range entirely on one side of the current price. The pool then accepts only the token that side needs — and the position sits out of range until the price reaches it."
        ],
        note: "The ratio shown in the deposit form changes as the pool price changes. A form left open while the price moves will recalculate the required amounts, so confirm both numbers in the wallet right before signing."
      }
    ],
    faq: [
      { q: "Why does the deposit form trim one of my amounts?", a: "The two amounts must match the pool ratio. When you enter more than the ratio in one token, the form lowers the other one accordingly rather than changing the price." },
      { q: "Can I deposit a single token into a full-range pool?", a: "Not directly. A full-range constant-product pool only accepts the pair in ratio; deposit one token only by setting a one-sided range in a concentrated pool or by swapping to both first." },
      { q: "Does depositing change the pool price?", a: "A ratio-matching deposit leaves the price unchanged because it scales both reserves together. It does change the depth, so the same trade moves the price less than before." },
      { q: "How are LP tokens calculated from a deposit?", a: "In proportion to your share of the reserves: the minted amount is the LP supply times the smaller of your share of each reserve. That is why the ratio must match." }
    ],
    links: [
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "How reserves and the reserve ratio define an AMM pool." },
      { h: "/qa/solana-orca-whirlpool-deposit-token-ratio.html", t: "Orca deposit token ratio", d: "How a range position's ratio shifts with the current price." },
      { h: "/qa/solana-lp-token-vs-position-nft.html", t: "LP token vs position NFT", d: "What you receive for a ratio-matching deposit in each pool type." }
    ]
  },
  {
    slug: "solana-lp-token-vs-position-nft",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LP",
    question: "What is the difference between an LP token and a liquidity position NFT?",
    shortQ: "A full-range pool gives you a fungible LP token that represents a pro-rata share of the whole pool and can be staked or transferred like any token, while a concentrated-liquidity pool gives each position its own NFT tied to a specific tick range, liquidity amount and fee balance",
    title: "LP Token vs Position NFT: Two Kinds of Solana Liquidity Share | AutoCat",
    desc: "Full-range pools issue a fungible LP token for a share of reserves. Concentrated pools issue a position NFT bound to a tick range and fees. Compare ownership, transfer and use.",
    keywords: "lp token vs position nft, solana lp token, raydium lp token, clmm position nft, orca whirlpool nft, concentrated liquidity nft, fungible lp token solana",
    lede: "Both represent liquidity, but they are different objects. In a full-range pool every dollar of liquidity is interchangeable, so the pool mints a <i>fungible LP token</i>: your share is your balance divided by the LP supply. In a concentrated pool two positions can have different ranges and different fee balances, so each one is minted as a separate NFT whose position account records its tick range, liquidity and unclaimed fees.",
    short: [
      { b: "LP token is fungible.", t: "One LP token equals the same fraction of the pool as any other. It can sit in a wallet, be staked in a farm, or be traded on a DEX." },
      { b: "Position NFT is unique.", t: "It carries a tick range and fee balance that another position does not share. Its value depends on where the price sits relative to its range." },
      { b: "Transfer is different.", t: "An LP token moves as a normal token balance. A position NFT moves as an NFT and takes the whole position — liquidity, range and fees — with it." }
    ],
    blocks: [
      {
        h: "How the two work compared",
        table: {
          head: ["Feature", "Fungible LP token", "Position NFT (concentrated)"],
          rows: [
            ["Pool type", "Constant-product, full-range", "CLMM / Whirlpool / DLMM"],
            ["What it holds", "Pro-rata share of both reserves and fees", "One tick range, its liquidity and unclaimed fees"],
            ["Fungibility", "Any LP token equals another", "Unique per position"],
            ["Transfer", "Normal token send", "NFT send; moves the whole position"],
            ["Farm staking", "Stake LP tokens", "Stake the position NFT"],
            ["Value", "Pool TVL × your share", "Token amounts in range + fees owed"]
          ]
        }
      },
      {
        h: "Reading the value of each",
        code: {
          lines: [
            "// fungible LP token: your share of reserves",
            "share = yourLpBalance / totalLpSupply;",
            "yourA = reserveA * share;",
            "yourB = reserveB * share;",
            "",
            "// position NFT: amounts come from the range and liquidity",
            "// found on the position account, plus unclaimed fees:",
            "value = amountA * priceA + amountB * priceB + feeOwedA * priceA + feeOwedB * priceB;",
            "// an out-of-range position has amountA or amountB = 0"
          ]
        }
      },
      {
        h: "Why concentrated pools use an NFT",
        p: [
          "If all liquidity in a concentrated pool were fungible, one token would represent an average across ranges that are priced differently. Withdrawing would not know which range to take tokens from. Making each position an NFT records its exact ticks, liquidity and fee growth checkpoints, so it can be withdrawn and valued on its own.",
          "For the liquidity provider, the practical difference is that you manage positions as individual NFTs: you top up, collect fees and close them one at a time, and a farm stakes the NFT rather than a token amount."
        ],
        note: "Some pools also issue a fungible token on top of positions (for example a vault or farm receipt). That token is not the position itself — read what it is backed by before treating it as an LP token."
      }
    ],
    faq: [
      { q: "Can I sell my LP token on a DEX?", a: "LP tokens are SPL tokens, so in principle any DEX pool could list them. In practice liquidity for LP tokens is thin; most people unstake, withdraw and hold the underlying tokens." },
      { q: "Can a position NFT be fractionalised?", a: "Not natively by the CLMM program. Vaults or projects can wrap position NFTs into a fungible token, but that is a third-party layer with its own risks." },
      { q: "Which gives a more accurate value for my position?", a: "For a full-range pool, pool TVL times your LP share is exact. For a concentrated position, value the two tokens in its range and add the unclaimed fees; the pool TVL alone tells you nothing about your specific range." },
      { q: "Do farms stake the LP token or the NFT?", a: "Farms for full-range pools stake the LP token. Farms for concentrated pools stake the position NFT (for example Raydium CLMM farms). Check the farm page for which asset it asks you to stake." }
    ],
    links: [
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "How shares of a pool are represented and priced." },
      { h: "/qa/solana-raydium-clmm-position-nft-transfer.html", t: "Raydium CLMM position NFT", d: "Transferring a concentrated position and what moves with it." },
      { h: "/qa/solana-raydium-farm-staking-lp-rewards.html", t: "Raydium farm staking", d: "How LP tokens and position NFTs are staked for rewards." }
    ]
  },
  {
    slug: "solana-dex-swap-fee-who-gets-lp-protocol",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Fees",
    question: "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
    shortQ: "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a small slice set at pool creation, for example Raydium's classic 0.25% split historically paid 0.22% to LPs and 0.03% to a RAY buyback",
    title: "Who Gets the Swap Fee on a Solana DEX Pool? | AutoCat",
    desc: "Swap fees go mainly to the pool's liquidity providers, with a protocol cut that varies by DEX and pool. Raydium's classic 0.25% split, Orca fees and Meteora's variable fee compared.",
    keywords: "who gets swap fee solana dex, raydium fee split lps, orca whirlpool fee who gets, meteora fee split, solana lp fee share, dex protocol fee, raydium 0.25 fee 0.22 0.03",
    lede: "When a swap pays a 0.25% fee, that fee does not go to the DEX company. The pool program deducts it from the input token and leaves it in the pool's reserve, where it belongs to the liquidity providers' shares. What the protocol itself takes depends on the pool's configuration: some pools give the entire fee to LPs and take nothing, while others carve out a small protocol cut from the same fee.",
    short: [
      { b: "LPs get the pool fee.", t: "The fee stays inside the pool in the tokens you swapped. Withdrawing your liquidity pays it out in proportion to your share." },
      { b: "Some protocols take a small cut.", t: "Raydium's classic AMM v4 0.25% fee has historically split 0.22% to LPs and 0.03% to a RAY buyback. Other pool types split differently or not at all." },
      { b: "The split is set per pool type.", t: "The fee tier and protocol share are properties of the pool's configuration. Read the pool card or the program's docs for the pool you use." }
    ],
    blocks: [
      {
        h: "Typical fee handling on Solana DEXs",
        table: {
          head: ["DEX / pool", "Swap fee", "LP share", "Protocol share"],
          rows: [
            ["Raydium AMM v4 / CPMM (classic)", "0.25%", "0.22% (historically)", "0.03% RAY buyback (historically)"],
            ["Raydium CLMM", "Set per fee tier (≈0.01–1%)", "Most of the tier", "Small protocol cut set in the pool config"],
            ["Orca Whirlpool", "Set per fee tier", "Goes to LPs in range", "No protocol swap fee on standard pools"],
            ["Meteora DLMM", "Base fee + variable fee", "Base fee to LPs; variable fee split by config", "Part of the variable fee per Meteora docs"],
            ["Meteora DAMM", "Dynamic fee", "Mainly LPs", "Per pool config"]
          ]
        }
      },
      {
        h: "How the fee accrues to the LP",
        code: {
          lines: [
            "// AMM style: fee is left in the input reserve",
            "dxEff = dx * (1 - fee);      // only 99.75% moves the curve",
            "// the remaining 0.25% stays in the pool's reserve",
            "// -> LP token value rises as fees accumulate",
            "",
            "// CLMM style: fee growth per unit of liquidity",
            "// each position tracks feeGrowthInside(range) checkpoints",
            "// fees owed = liquidity * (feeGrowth - checkpoint)",
            "// -> claim when you want them in your wallet"
          ]
        }
      },
      {
        h: "Why the exact split is worth checking before you LP",
        p: [
          "The numbers above are the historically published defaults. Raydium, Orca and Meteora have each changed configurations over time and pools created under different configs keep their original split. A pool card or the protocol docs show the current fee and any protocol cut for that pool type.",
          "The protocol share matters mainly for whether the LP share is worth it. A 0.30% tier that gives 0.28% to LPs is a very different income from a 0.30% tier that splits 50/50. When comparing pools on different DEXs, compare the LP share of the fee, not the headline fee."
        ],
        note: "A fee quoted on the swap screen is always the full fee the trader pays. The split only decides how much of it reaches LPs versus the protocol — it does not add to the trader's cost beyond the quoted amount."
      }
    ],
    faq: [
      { q: "Does Jupiter take a cut of the pool fee?", a: "No. Jupiter routes to the pool and the pool keeps its fee by its own rules. Jupiter's revenue comes from the optional platformFeeBps an integrating app sets, or from its own products, not from a slice of the AMM fee." },
      { q: "Are fees paid in SOL or in the token swapped?", a: "In the input token of the swap. That is why LP fee income on a SOL/token pool arrives in both tokens — whichever token sellers used on each trade." },
      { q: "Why did my LP position show fees in a token I never deposited?", a: "You deposited both tokens of the pair, so the fee token is always one of the two in the pool. It can arrive in either, depending on the direction of trades." },
      { q: "Is the protocol fee the same as the platform fee?", a: "No. The protocol fee is part of the AMM's pool fee and set when the pool is created. A platform fee is added by an app or wallet on top of the route (Jupiter's platformFeeBps)." }
    ],
    links: [
      { h: "/qa/solana-jupiter-swap-fee-breakdown.html", t: "Jupiter swap fee breakdown", d: "How pool fees, network fees and platform fees differ in one swap." },
      { h: "/qa/solana-raydium-amm-v4-constant-product.html", t: "Raydium AMM v4 pricing", d: "How the 0.25% fee is taken from the input before the curve moves." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "How reserves and LP shares collect the fees." }
    ]
  },
  {
    slug: "solana-dex-tvl-calculation-token-price",
    group: "solana",
    date: "2026-12-21",
    tag: "DeFi · TVL",
    question: "How is a Solana DEX's TVL calculated, and why does it drop when prices fall?",
    shortQ: "A DEX's TVL is the sum of every pool's two token reserves multiplied by their current prices, so when SOL or a token falls in price the TVL drops in dollar terms even though nobody withdrew a coin — TVL is liquidity at today's prices, not cash locked in a vault",
    title: "How Solana DEX TVL Is Calculated (and Why It Drops) | AutoCat",
    desc: "TVL is the dollar value of every pool's reserves at current prices. A SOL price drop cuts TVL without any withdrawal. Learn the formula, double-counting and what TVL does not show.",
    keywords: "solana dex tvl, how is tvl calculated, defillama tvl solana, tvl drop when price falls, raydium tvl, liquidity pool tvl formula, total value locked meaning",
    lede: "Total value locked sounds like money in a safe. On a DEX it is an accounting snapshot: for each pool, take the amount of each token held in its vaults and multiply by that token's current price, then sum every pool. When the price of the tokens falls, the dollar value falls with it, even though the number of tokens in the vaults did not change by a single unit.",
    short: [
      { b: "TVL is reserves times prices.", t: "Each pool's value is token A amount × price A plus token B amount × price B at the current market price." },
      { b: "Prices move TVL without withdrawals.", t: "A 30% fall in SOL lowers the dollar value of every SOL-side reserve by 30% on paper, with no liquidity provider doing anything." },
      { b: "TVL is not locked money.", t: "LPs can withdraw unless their share is staked or locked elsewhere. TVL measures current liquidity depth, not commitment." }
    ],
    blocks: [
      {
        h: "The TVL formula",
        code: {
          lines: [
            "// per pool",
            "tvl_pool = amountA * priceA_usd + amountB * priceB_usd;",
            "",
            "// protocol TVL = sum of all its pools (counting each pool once)",
            "tvl_protocol = pools.reduce((s, p) => s + p.tvl, 0);",
            "",
            "// example: pool holds 50,000 SOL and 12,000,000 USDC",
            "// SOL = 150 USD: 50,000 * 150 + 12,000,000 = 19,500,000 USD",
            "// SOL = 100 USD: 50,000 * 100 + 12,000,000 = 17,000,000 USD",
            "// same coins, TVL down 2.5M because SOL price fell"
          ]
        }
      },
      {
        h: "What moves a DEX's TVL",
        table: {
          head: ["Change", "TVL effect", "Why"],
          rows: [
            ["Token price falls", "Down", "Existing reserves are worth less in USD"],
            ["LPs withdraw", "Down", "Tokens leave the vaults"],
            ["LPs deposit", "Up", "Tokens enter the vaults"],
            ["Token price rises", "Up", "Existing reserves are worth more in USD"],
            ["Double counting (LP staked in a farm)", "Should not change", "DeFiLlama counts the pool once; protocols that double count inflate TVL"]
          ]
        }
      },
      {
        h: "Reading TVL usefully",
        p: [
          "Compare TVL with volume rather than reading it alone. A pool with $5M TVL and $100M daily volume is doing real business; a pool with $50M TVL and $10,000 volume is idle capital that may be there only for farming incentives. The volume-to-TVL ratio is the quickest sanity check.",
          "TVL also matters relative to market cap. A token with a $100M market cap and $1M of DEX liquidity has a shallow exit: its TVL is small next to the value it claims to represent. And a protocol's TVL can include tokens that are not worth their quoted price if the quote comes from a thin pool."
        ],
        warn: "“Total value locked” is a metric, not a security guarantee. A fork with high TVL can still be exploited, and a protocol's own token counted in its TVL can vanish when that token falls."
      }
    ],
    faq: [
      { q: "Why did TVL drop when I did not withdraw anything?", a: "The token prices used to value the reserves fell. The number of tokens in the vaults is unchanged; the dollar value is what fell, and it can rise back the same way." },
      { q: "Does DeFiLlama double count staked LP tokens?", a: "For standard pools it counts the underlying tokens once, whether the LP tokens are staked in a farm or not. Some protocols list a farm as a separate product and inflate their own headline; check how the figure is built." },
      { q: "Is TVL the same as liquidity?", a: "Related but not identical. TVL is the dollar value of reserves; liquidity depth is how much the price moves for a given trade size, which depends on where liquidity sits across price ranges." },
      { q: "What is a healthy volume-to-TVL ratio on a DEX pool?", a: "There is no fixed rule, but a pool that turns over a large share of its TVL daily is earning fees for LPs. A ratio near zero means the TVL is parked and the fee APR is not real." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked glossary", d: "How TVL is defined and what it does and does not measure." },
      { h: "/qa/solana-liquidity-depth-vs-market-cap.html", t: "Liquidity depth vs market cap", d: "Why TVL against market cap is the number that decides if a token can be exited." },
      { h: "/qa/solana-dex-pool-arbitrage-price-gap.html", t: "Why pools show different prices", d: "How thin pools can misprice the tokens counted in TVL." }
    ]
  },
  {
    slug: "solana-liquidity-depth-vs-market-cap",
    group: "solana",
    date: "2026-12-21",
    tag: "DeFi · Liquidity",
    question: "How much liquidity depth should a Solana token have relative to its market cap?",
    shortQ: "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own sell moves the price sharply — because depth relative to market cap decides how much of a position can leave without a crash",
    title: "Liquidity Depth vs Market Cap: How Much a Solana Token Needs | AutoCat",
    desc: "Liquidity depth compared with market cap decides whether a token can be exited. Above 5-10% is deep for most tokens, below 2-3% means your own sell moves the price. Formula inside.",
    keywords: "liquidity depth vs market cap, solana token liquidity ratio, how much liquidity should a token have, dex liquidity market cap, token exit liquidity, pool depth ratio, liquidity to mcap",
    lede: "Market cap tells you what the whole supply is valued at; liquidity depth tells you how much of that value can actually leave. If a token has a $20 million market cap and $200,000 of DEX liquidity, selling $50,000 moves the price badly even though the market cap says the token is worth twenty million. The ratio between the two is the fastest way to judge whether a price is real or theoretical.",
    short: [
      { b: "Depth is per pool, not per token.", t: "Use the deepest pool for the pair you would exit through — usually the SOL pool. A second shallow pool on another DEX does not add exit capacity." },
      { b: "The ratio decides your exit cost.", t: "On a constant-product pool, selling a size equal to the reserve moves the price by about 50%. Below 2–3% of market cap, even a modest sell does real damage." },
      { b: "High market cap with low depth is a warning.", t: "A token whose market cap is many multiples of its liquidity cannot be exited at the chart price; the paper value is set by the last trade, not by what the pool can pay." }
    ],
    blocks: [
      {
        h: "Liquidity-to-market-cap examples",
        table: {
          head: ["Market cap", "Deepest pool liquidity", "Ratio", "What a $10,000 sell does"],
          rows: [
            ["$20M", "$2M", "10%", "Under 0.5% price impact"],
            ["$20M", "$600k", "3%", "Around 1.7% impact — noticeable"],
            ["$20M", "$200k", "1%", "Around 5% impact — costly exit"],
            ["$5M", "$50k", "1%", "A few percent impact on a small sell; thin overall"],
            ["$50M", "$1M", "2%", "Large holders cannot exit without moving the price"]
          ]
        }
      },
      {
        h: "Estimating your sell impact from depth",
        code: {
          lines: [
            "// constant-product pool, selling into the quote reserve",
            "// one-sided liquidity S = USD value of the token-side reserve",
            "// impact = sellSize / (S + sellSize)   (for the token you sell)",
            "",
            "// example: token-side pool value $200,000, sell $10,000",
            "impact = 10000 / (200000 + 10000) = 4.76%",
            "",
            "// liquidity-to-market-cap ratio:",
            "ratio = poolLiquidityUsd / circulatingMarketCapUsd;",
            "",
            "// note: pool liquidity counts both sides,",
            "// so the token-side reserve is roughly half the pool TVL"
          ]
        }
      },
      {
        h: "How to check the ratio yourself",
        p: [
          "On DexScreener, the liquidity box shows the dollar value of the main pool and the market cap beside it; divide one by the other. On Raydium or Orca you can do the same from the pool's TVL. Use circulating market cap, not fully diluted value — a token with a tiny float and a huge FDV can look deep against the wrong number.",
          "Check whether the liquidity is locked or burned and for how long. A pool whose LP tokens are in the project's own wallet can be removed at any time; a pool with burned LP tokens cannot be pulled, though the liquidity can still be sold into. Depth is only as good as who controls it."
        ],
        warn: "Liquidity depth is a snapshot. LPs can withdraw at any time and a pool can go from deep to empty between blocks. Check the liquidity again before large trades, not on the basis of a chart screenshot."
      }
    ],
    faq: [
      { q: "Is 5% liquidity to market cap good?", a: "For a large-cap token it is solid. For a small or new token, higher is safer because holders are concentrated. Compare with tokens of similar size rather than a universal rule." },
      { q: "Should I use FDV or circulating market cap?", a: "Circulating market cap, because that is the supply that can actually trade today. FDV includes tokens that will unlock later and makes the ratio look better than the liquidity can support." },
      { q: "Does deep liquidity mean the token is safe?", a: "No. It means the exit is cheaper right now. A token can have deep liquidity and a rug in its mint authority, freeze authority or unlock schedule." },
      { q: "Why does the price impact I see differ from my formula?", a: "Concentrated liquidity, fees, and split routes change the result. The formula is a quick sanity check on a constant-product pool; the exact number comes from the swap quote." }
    ],
    links: [
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth glossary", d: "How depth decides whether a position can actually be exited." },
      { h: "/qa/solana-constant-product-price-impact-formula.html", t: "Price impact formula", d: "The arithmetic behind the sell-impact table." },
      { h: "/qa/solana-pool-supply-percentage-liquidity-locked.html", t: "Supply sitting in the pool", d: "Why the share of token supply in liquidity matters too." }
    ]
  },
  {
    slug: "solana-round-trip-swap-cost-thin-pool",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Swaps",
    question: "Why does a buy-then-sell round trip on a thin Solana pool lose so much?",
    shortQ: "A round trip pays the pool fee twice and pays the price movement that happens while you hold — most of your own price impact reverses when you sell back the same amount, so the loss is fees plus whatever moved in between, and on a thin pool that movement is large and fast",
    title: "Why a Buy-Then-Sell Round Trip on a Thin Solana Pool Loses | AutoCat",
    desc: "A round trip on a thin Solana pool loses fees twice plus the price move while you hold. Your own impact largely reverses. Here is the math and what makes the loss large.",
    keywords: "solana round trip swap loss, buy sell same pool fees, thin pool round trip cost, solana swap fees twice, price impact reverses, memecoin buy sell loss, instant loss crypto swap",
    lede: "People often blame “price impact” for the instant loss when they buy a token and sell it straight back. Part of that is right and part is wrong. Your own trade moving the pool down is paid on the buy, but selling the same tokens back moves the pool up again — the impact mostly reverses. What does not reverse is the pool fee, which you pay in both directions, and any real price change caused by other traders while you held.",
    short: [
      { b: "Fees are paid twice.", t: "Buying costs the pool fee on the input token; selling costs it again. On a 1% fee pool that is about 2% before anything else." },
      { b: "Your own impact mostly reverses.", t: "Sell back the same amount you bought and the reserves return near where they started. The curve movement cancels out; the fee does not." },
      { b: "Thin pools amplify what happens between.", t: "On a thin pool, one other seller or a few seconds of movement can move the price several percent, and that is what your sell lands on." }
    ],
    blocks: [
      {
        h: "A round trip on a constant-product pool",
        p: [
          "Pool 100 SOL / 1,000,000 TOKEN, spot 10,000 TOKEN per SOL, fee 0.25%. Buy with 10 SOL, then sell all the tokens back immediately with nobody else trading."
        ],
        table: {
          head: ["Step", "Amount", "Pool state after"],
          rows: [
            ["Start", "—", "100 SOL / 1,000,000 TOKEN"],
            ["Buy with 10 SOL (0.25% fee)", "Receive 90,702 TOKEN", "110 SOL / 909,298 TOKEN"],
            ["Sell all 90,702 TOKEN back", "Receive ≈ 9.955 SOL", "≈ 100 SOL / ≈ 1,000,000 TOKEN"],
            ["Round trip result", "−0.045 SOL (≈ 0.45%)", "Essentially back at the start"]
          ]
        }
      },
      {
        h: "The round trip math",
        code: {
          lines: [
            "// fee-only round trip on a constant-product pool:",
            "// you lose roughly 2 * fee (one fee on each side)",
            "// 0.25% fee -> ~0.50% round trip",
            "// 1% fee    -> ~2.00% round trip",
            "",
            "// if the token's price falls X% between buy and sell (other traders):",
            "// the sell lands on a lower price and you lose that move on top of fees",
            "",
            "// thin pool: a $5,000 sell into a $30,000 pool side",
            "// moves the price ~14% by itself before fees"
          ]
        }
      },
      {
        h: "What actually makes a round trip expensive",
        p: [
          "The pool fee (twice), a token whose price fell while you held, other traders' sells ahead of yours, and the slippage tolerance letting a worse price fill. On a thin pool all of these are larger than on a deep one: the same sell moves the price more, and the chart price is less reliable because it is built from a small reserve.",
          "The “instant loss” people see when buying a memecoin is usually not the buy's own impact reversing poorly — it is the spread between buy and sell quotes under the pool fee, plus the fact that the displayed price after the buy is the new, higher price caused by their own trade, which drops back as soon as the pool settles."
        ],
        warn: "If a round trip loses far more than twice the pool fee with no time passing and no other trades, check the token for transfer taxes (Token-2022 transfer fee) or a honeypot-style sell tax before buying again."
      }
    ],
    faq: [
      { q: "Why does the chart price drop immediately after I buy?", a: "Your own buy moved the pool price up, and the chart shows that new price. When you sell back, the price moves down again. The chart is the pool ratio, not a stored market price." },
      { q: "Is price impact a loss?", a: "It is a cost when you sell into a pool without reversing. On a round trip of the same amount, the impact is mostly reversed; the fee is the part that is always lost." },
      { q: "How do I avoid round-trip losses on memecoins?", a: "Use one pool and check its fee; wait less time if you can; trade larger pools; and remember that any token can drop between buying and selling regardless of pool depth." },
      { q: "Why did my sell get a much worse price than the buy quote?", a: "The pool changed between the buy and the sell, or another trade landed ahead of you. Re-quote right before selling and check the pool reserves rather than the chart." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "Why the fill can differ from the quote on both legs." },
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "How your own order moves the pool and why round trips pay it twice." },
      { h: "/qa/solana-token-2022-transfer-fee-extension.html", t: "Token-2022 transfer fees", d: "A hidden tax that makes every round trip far more expensive." }
    ]
  },
  {
    slug: "solana-pool-supply-percentage-liquidity-locked",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "Why does the share of a token's supply sitting in the liquidity pool matter?",
    shortQ: "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to absorb sells without huge price moves, while a tiny share means any real sell crushes the price — and the LP can withdraw it unless the LP tokens are burned or locked",
    title: "Why the Share of Token Supply in the Liquidity Pool Matters | AutoCat",
    desc: "The percentage of a token's supply in its liquidity pool sets how deep the market is relative to the token. Small shared pools mean a tiny sell moves price; large shares mean deeper exits.",
    keywords: "token supply in liquidity pool, percentage of supply liquidity, pool supply ratio, locked liquidity percentage, solana pool supply, how much supply in pool, lp supply burn",
    lede: "A token's liquidity pool holds an actual amount of the token. Compare that amount with the circulating supply and you get a ratio that says how much of the token is available to trade. A pool holding 20% of supply can absorb meaningful sells at a stable price; a pool holding 0.5% of supply is a thin veil over a large market cap — any holder trying to exit moves the price hard.",
    short: [
      { b: "More supply in the pool means more depth.", t: "The pool's token reserve is what sells are absorbed by. More tokens there means the same dollar sell moves the price less." },
      { b: "Tiny pools cannot absorb real sells.", t: "If only 0.5% of supply is in the pool, a holder with 1% of supply cannot sell without crashing the price." },
      { b: "Held in a pool does not mean locked.", t: "Unless the LP tokens are burned or locked, whoever added the liquidity can withdraw it and take the depth away." }
    ],
    blocks: [
      {
        h: "Supply in the pool against sell size",
        p: [
          "Assume a token with 1,000,000,000 supply priced at $0.10. The pool holds some percentage of supply on the token side. The last column estimates the impact of selling $10,000 of tokens on a constant-product pool."
        ],
        table: {
          head: ["Supply in pool", "Tokens in pool", "Token-side value", "Impact of a $10,000 sell"],
          rows: [
            ["20%", "200,000,000", "$20,000,000", "0.05%"],
            ["5%", "50,000,000", "$5,000,000", "0.20%"],
            ["1%", "10,000,000", "$1,000,000", "0.99%"],
            ["0.2%", "2,000,000", "$200,000", "4.76%"],
            ["0.05%", "500,000", "$50,000", "16.7%"]
          ]
        }
      },
      {
        h: "Checking the ratio on-chain",
        code: {
          lines: [
            "// token-side pool reserve / circulating supply",
            "poolShare = poolTokenReserve / circulatingSupply;",
            "",
            "// how to get the pieces:",
            "//   poolTokenReserve: the pool vault balance (getTokenAccountBalance)",
            "//   circulatingSupply: total supply minus burned/treasury accounts",
            "//     (getTokenSupply gives total; holders data gives distribution)",
            "",
            "// Rule of thumb: a pool worth less than 1-2% of market cap",
            "// is shallow for any holder larger than a few hundred dollars."
          ]
        }
      },
      {
        h: "Locked or burned does not add liquidity",
        p: [
          "Burning LP tokens proves the liquidity cannot be withdrawn by the project — the depth is permanent. It does not make the pool deeper. A burned LP on a tiny pool is still a tiny pool, and a locked LP can be unlocked or the lock can expire.",
          "For an LP, a high share of supply in the pool can be a mixed signal: it is deep, but it also means a big part of the token's float is sitting where anyone can sell into it or withdraw it. Read the holder distribution alongside the pool share."
        ],
        warn: "Check who holds the LP tokens and whether they are burned. The largest single risk with a pool is not its size but the owner of the LP taking the liquidity out."
      }
    ],
    faq: [
      { q: "What percentage of supply should be in a liquidity pool?", a: "It depends on the token's size but a few percent to tens of percent is common for a small launch. The useful test is whether the pool's value can absorb the sells you expect from holders, not a fixed percentage." },
      { q: "Is a higher share of supply in the pool always better?", a: "It gives more depth, but it also means a lot of the supply is sitting in a market where it can be sold. Distribution and LP ownership matter as much as the headline share." },
      { q: "How do I check if liquidity is burned?", a: "Look at the LP token's holders: if the LP supply is held by a burn address or a dead account and no wallet controls it, the liquidity cannot be pulled. RugCheck and the pool page show the LP burn or lock status." },
      { q: "Does burned liquidity guarantee I can sell?", a: "No. It guarantees the LP cannot be removed, so the pool stays. But if the token itself has a freeze authority or a sell tax, liquidity being burned does not save you." }
    ],
    links: [
      { h: "/glossary/lp-burn.html", t: "LP burn glossary", d: "What burning LP tokens proves and what it does not." },
      { h: "/guides/solana-lp-burn-vs-lock-check.html", t: "LP burn vs lock check", d: "How to verify a pool's liquidity cannot be withdrawn." },
      { h: "/qa/solana-liquidity-depth-vs-market-cap.html", t: "Liquidity depth vs market cap", d: "The other half of the depth question: pool value against valuation." }
    ]
  },
  {
    slug: "solana-stable-swap-pool-curve-saber",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · AMM",
    question: "How does a stable swap pool on Solana keep a dollar pair close to $1?",
    shortQ: "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC and USDT have almost no slippage — and swings toward a constant-product curve only when one side gets badly imbalanced at a depeg",
    title: "How a Stable Swap Pool Keeps a Pegged Pair Near $1 | AutoCat",
    desc: "Stable swap pools on Solana (Saber and similar) use an amplified invariant: near-equal reserves give almost no slippage, while imbalance or a depeg pushes trades onto a tougher curve.",
    keywords: "stable swap pool solana, saber stable swap, stablecoin swap slippage, amplified invariant curve, stable swap explained, usdc usdt pool solana, depeg stable pool",
    lede: "A constant-product pool prices USDC and USDT as if there were no peg: a 1% imbalance already moves the price. A stable swap pool (Saber on Solana is the common one) changes the curve. When the two reserves are close to equal, the pool holds the price near 1:1 so large swaps cost almost nothing in slippage. As one side drains, the curve shifts toward a constant-product shape, which makes the price fall sharply — the signal that the market thinks the peg is gone.",
    short: [
      { b: "Amplified curve near balance.", t: "The pool's invariant is tuned with an amplification factor, so between USDC and USDT the price barely moves for trades while both reserves stay near equal." },
      { b: "Imbalance tightens the curve.", t: "When one stablecoin's reserve drains — holders fleeing one side — each further trade moves the price more, discouraging a run." },
      { b: "The pool cannot fix a real depeg.", t: "If a stablecoin truly loses its peg, the pool follows the market price down; it quotes the exchange rate the reserves imply, not the issuer's promise." }
    ],
    blocks: [
      {
        h: "Stable swap vs constant product",
        table: {
          head: ["Trade on USDC/USDT", "Constant product pool", "Stable swap pool"],
          rows: [
            ["$10,000 swap near balance", "Small but real slippage", "Near zero slippage"],
            ["Reserves 80/20 (one side leaving)", "Slippage rises smoothly", "Slippage rises steeply — the curve tightens"],
            ["One stablecoin depegs to $0.90", "Pool quotes the new ratio at once", "Pool quotes the new ratio and growing imbalance fee"],
            ["LP fee", "Around 0.25%", "Typically very low (≈0.01–0.05%)"]
          ]
        }
      },
      {
        h: "The invariant in plain terms",
        code: {
          lines: [
            "// constant product: x * y = k",
            "//   price moves immediately with any imbalance",
            "",
            "// stable swap (Curve-style): an amplified invariant",
            "//   balances the two reserves near equality using an",
            "//   amplification coefficient A:",
            "//   A * (x + y) + D ... with D = invariant (sum-like)",
            "//   high A -> behaves like x + y = constant (1:1, zero slippage)",
            "//   low A  -> behaves like x * y = constant (high slippage)",
            "",
            "// Saber-style pools on Solana use this curve with a very low fee",
            "// trade fee is tiny, but an imbalance fee grows as one side drains"
          ]
        }
      },
      {
        h: "What a depeg looks like inside the pool",
        p: [
          "If USDC loses its peg to $0.95, traders sell USDC into the pool for USDT. The USDC reserve fills up, the USDT reserve drains, and the curve's price for USDC drops below the peg. The pool does exactly what an AMM should: it reflects supply and demand.",
          "LPs in a stable pool earn a small fee on volume but take on depeg risk. If one of the two assets in the pool is actually worth less than a dollar, the LP ends up holding more of the bad one — a stable swap curve concentrates that risk at the moment it happens."
        ],
        warn: "A stable pool is only as stable as the assets in it. “USDC/USDT near $1” describes the normal state; a depeg can move the pool price several percent in minutes and LPs bear that loss."
      }
    ],
    faq: [
      { q: "Which Solana DEX uses a stable swap curve?", a: "Saber is the best-known stable swap on Solana, built for swaps between stablecoins and pegged assets. Other venues also offer stable pairs, some as concentrated pools around the peg rather than an amplified invariant." },
      { q: "Why is slippage near zero for USDC/USDT on a stable pool?", a: "The amplified curve is nearly flat around a 1:1 balance, so small price differences between the reserves produce very little change in the exchange rate." },
      { q: "Do stable pools pay better fees than regular pools?", a: "The fee is usually much lower per trade (around a few basis points). The higher normal yield comes from large volume, not a high fee rate." },
      { q: "What is an imbalance fee?", a: "An extra fee that grows as one token's share of the pool becomes extreme, designed to compensate LPs for the risk and discourage draining one side. It appears when the pool is far from balanced." }
    ],
    links: [
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "How pool curves and reserves set a swap price." },
      { h: "/qa/solana-constant-product-price-impact-formula.html", t: "Constant-product price impact", d: "The curve a stable swap departs from when the peg is intact." },
      { h: "/qa/solana-order-book-dex-vs-amm.html", t: "Order book vs AMM", d: "How an order book handles a pegged pair differently." }
    ]
  },
  {
    slug: "solana-order-book-dex-vs-amm",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · DEX",
    question: "What is the difference between an order-book DEX and an AMM on Solana?",
    shortQ: "An order-book DEX like Phoenix or OpenBook matches resting buy and sell orders on-chain in a central limit order book, while an AMM like Raydium or Orca prices every trade from a pool formula — the order book needs makers and gives limit prices, the AMM always quotes from reserves",
    title: "Order-Book DEX vs AMM on Solana: What's the Difference? | AutoCat",
    desc: "Order-book DEXs (Phoenix, OpenBook) match resting limit orders on-chain. AMMs (Raydium, Orca) quote trades from pool reserves. Compare price discovery, fees and execution.",
    keywords: "order book dex solana, phoenix dex vs amm, openbook clob, solana clob, amm vs central limit order book, solana dex types, phoenix order book matching, agnostic amm clob",
    lede: "Two models price a trade on Solana. A central limit order book (CLOB) — Phoenix and OpenBook are the on-chain examples — stores bids and asks as resting orders and matches them when a taker arrives. An automated market maker (AMM) — Raydium, Orca, Meteora — has no orders at all: it holds reserves and quotes a price from a curve. Solana's low fees and fast blocks made an on-chain order book practical, so both models coexist.",
    short: [
      { b: "CLOB matches orders.", t: "Makers post limit orders into an on-chain book. A taker crosses the spread and fills against the best resting orders, possibly from several makers." },
      { b: "AMM quotes from reserves.", t: "There are no orders to wait for. Every trade moves along the pool's curve, so it always fills but at a price set by the formula." },
      { b: "Each has a missing piece.", t: "A CLOB needs liquidity providers willing to post orders and can have thin books; an AMM always quotes but has no way to express a limit price except through separate order features." }
    ],
    blocks: [
      {
        h: "How each executes a trade",
        table: {
          head: ["Feature", "Order-book DEX (CLOB)", "AMM"],
          rows: [
            ["Where price comes from", "Bids and asks posted by traders", "Reserve ratio and the pool curve"],
            ["Needs a maker?", "Yes — no resting orders means no fill", "No — the pool is always the counterparty"],
            ["Partial fills", "Common: take what is on the book", "Fill entire amount or revert on slippage"],
            ["Limit prices", "Native: post an order at any price", "Not native: range orders or separate limit-order programs"],
            ["Examples on Solana", "Phoenix, OpenBook", "Raydium, Orca, Meteora, Saber"],
            ["Execution cost", "Taker fee + spread; maker often pays less", "Pool fee + price impact"]
          ]
        }
      },
      {
        h: "Reading a trade on each",
        code: {
          lines: [
            "// CLOB taker: an order crosses the spread",
            "//   walks the ask side from best price upward until filled",
            "//   each maker fill is a separate match inside the transaction",
            "",
            "// AMM swap: a pool instruction",
            "//   input amount moves the curve:",
            "//   out = y * (dx * (1 - fee)) / (x + dx * (1 - fee))",
            "",
            "// a router can compare both:",
            "//   best CLOB ask vs best AMM quote -> pick the cheaper one"
          ]
        }
      },
      {
        h: "Why Solana has both",
        p: [
          "On Ethereum an on-chain order book is expensive: every order placement and cancel is a gas transaction and blocks are slow. Solana's cheap, fast transactions let a maker place and cancel orders without much cost, so a real on-chain CLOB works for liquid pairs. That is why Phoenix and OpenBook exist with actual order books rather than only AMMs.",
          "AMMs remain the default for long-tail tokens because anyone can create a pool and it always quotes without needing makers. For a new token, an order book would sit empty; an AMM gives it a starting market automatically."
        ],
        note: "Many aggregators route through both. A swap route can include a Phoenix or OpenBook leg alongside Raydium or Orca legs, so you may trade against an order book without using its interface."
      }
    ],
    faq: [
      { q: "Is an order-book DEX always cheaper than an AMM?", a: "No. Its taker fee can be similar and the spread depends on how tight makers are. For a large trade it can be much cheaper if the book is deep; for a small trade on a thin book it can be worse." },
      { q: "Can I place a limit order on an AMM?", a: "Not natively, except through concentrated liquidity range orders or a separate limit-order program such as Jupiter's. The AMM itself only knows a curve." },
      { q: "Which Solana DEXs are order books?", a: "Phoenix, OpenBook and Zeta's order book for perps are the common on-chain order books on Solana. The major spot AMMs (Raydium, Orca, Meteora) are curve-based." },
      { q: "Do order-book DEXs need a crank?", a: "OpenBook v1 used a crank to process fill events. Newer order books like Phoenix match and settle within the transaction. The general difference is how settlement is processed, not whether orders can fill." }
    ],
    links: [
      { h: "/glossary/order-book-dex.html", t: "Order-book DEX glossary", d: "How a central limit order book on Solana works." },
      { h: "/qa/solana-phoenix-clob-order-matching.html", t: "Phoenix order matching", d: "How Phoenix matches a limit order on-chain." },
      { h: "/qa/solana-onchain-orderbook-vs-jupiter-limit-order.html", t: "On-chain limit order vs Jupiter limit order", d: "Two ways to get a limit price on Solana." }
    ]
  },
  {
    slug: "solana-clmm-narrow-range-fee-apr-risk",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LP",
    question: "Why does a narrow CLMM range earn more fees but fail more often?",
    shortQ: "Concentrating liquidity into a narrow price range makes your capital a larger share of the active liquidity while the price is inside it, multiplying your fee income per dollar — but the same narrowness means a small price move takes you out of range, where the position holds one token and earns nothing",
    title: "Why a Narrow CLMM Range Earns More Fees and Fails More Often | AutoCat",
    desc: "A narrow CLMM range concentrates capital to multiply fee income while in range, but a small price move takes the position out of range where it earns nothing. The trade-off explained.",
    keywords: "narrow clmm range fees, concentrated liquidity range width, narrow range out of range, clmm fee apr risk, range width tradeoff, orca narrow range apr, raydium clmm range risk",
    lede: "Fee income per dollar is roughly proportional to how much of the active liquidity is yours. Concentrating the same capital into a range ten times narrower makes your share about ten times larger while the price stays inside — that is the whole promise of concentrated liquidity. The catch is symmetry: the same narrow boundaries are crossed by a price move roughly ten times smaller. When the price leaves, fees stop and the position is one token until it comes back or you rebalance.",
    short: [
      { b: "Concentration multiplies your fee share.", t: "A narrow range puts your capital in fewer ticks, so a larger fraction of the pool's active liquidity in those ticks belongs to you." },
      { b: "Narrowness shrinks the distance to the edge.", t: "A ±2% range is out of range after a 2% move. A ±20% range survives much larger moves but earns roughly a tenth as much per dollar." },
      { b: "Out of range is zero, not negative.", t: "An out-of-range position earns no fees, and it also holds only one token — you carry the token's full price risk until the range is re-entered or withdrawn." }
    ],
    blocks: [
      {
        h: "Range width: fee APR against time in range",
        p: [
          "Illustrative numbers for the same $10,000 deposit on a pair with the same volume. The fee share scales with concentration; the time in range falls with width."
        ],
        table: {
          head: ["Range width", "Fee share vs ±20% range", "Out of range after", "Fee APR while in range"],
          rows: [
            ["±1%", "≈ 20×", "A 1% move", "Very high (~20× the wide range's)"],
            ["±2%", "≈ 10×", "A 2% move", "10× the wide range's"],
            ["±5%", "≈ 4×", "A 5% move", "4× the wide range's"],
            ["±10%", "≈ 2×", "A 10% move", "2× the wide range's"],
            ["±20%", "1×", "A 20% move", "Baseline"]
          ]
        }
      },
      {
        h: "Expected return is a mix of the two states",
        code: {
          lines: [
            "// expected fee yield = fee APR while in range * fraction of time in range",
            "// a narrow range with 10x APR but in range 20% of the time:",
            "//   10 * 0.20 = 2x the wide range's continuous APR",
            "",
            "// an out-of-range position also stops being worth its",
            "// in-range token mix and becomes one token:",
            "//   wider range -> the out-of-range move is smaller per dollar",
            "//   narrower range -> 100% conversion happens near the edge"
          ]
        }
      },
      {
        h: "Choosing a width you can manage",
        p: [
          "Estimate how much the pair typically moves in the time you will leave the position unattended — a day, a week. Set the range a little wider than that expected move so the position stays in range most of the time. If you can check the position often, a narrower band can be rebalanced, but each rebalance costs a swap fee and slippage.",
          "On a calm pair like an LST/SOL pool, ±1% can stay in range for a long time. On a memecoin that moves ±10% a day, a ±5% range is likely to be crossed within hours, and the headline APR will rarely be realised."
        ],
        warn: "Chasing the highest APR on the narrowest range is the fastest way to be out of range. Compare APR with how often the pair moves beyond your bounds, not with the pool card average."
      }
    ],
    faq: [
      { q: "Is a wider range safer for an LP?", a: "A wider range stays in range longer and holds a more balanced token mix for longer, but it earns less fee per dollar. It is a lower-variance choice, not a guarantee of profit." },
      { q: "Do I lose money the moment I go out of range?", a: "No new fees accrue, and the position becomes 100% the weaker token. The tokens stay yours and you can withdraw at any time; the loss is the opportunity cost plus the move in that token." },
      { q: "How often should I rebalance a narrow range?", a: "Only when the expected fees from the new range exceed the swap cost and the risk of going out again. Count rebalances per month and compare their cost with the fee income." },
      { q: "Why does the APR shown on the position go to zero out of range?", a: "Because the fee formula divides by active liquidity only. A position whose range does not include the active tick has no share of the fees being paid right now." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How concentration sets fee share and range risk." },
      { h: "/qa/solana-concentrated-liquidity-impermanent-loss.html", t: "Impermanent loss in concentrated liquidity", d: "Why the narrow range also carries a larger divergence." },
      { h: "/qa/solana-orca-whirlpool-fee-apr-calculation.html", t: "How Whirlpool APR is calculated", d: "The fee formula and why it drops when a position leaves its range." }
    ]
  },
  {
    slug: "solana-wash-trading-pool-volume-apr",
    group: "solana",
    date: "2026-12-21",
    tag: "DeFi · DEX",
    question: "How does wash trading inflate a Solana pool's volume and APR?",
    shortQ: "Wash trading is a trader buying and selling the same token back and forth, often from the same wallets or bots, so the pool records volume and pays fees without changing who owns the tokens — that volume makes the fee APR and the trending rank look bigger than the real interest behind the token",
    title: "Wash Trading on Solana DEXs: How Fake Volume Inflates APR | AutoCat",
    desc: "Wash trading creates fake DEX volume with repeated self-trades. It inflates fee APR, trending scores and token rank without real demand. Learn the signs and what it means for LPs.",
    keywords: "wash trading solana, fake dex volume, solana volume inflation, dex apr fake volume, dexscreener trending wash, solana pool volume, wash trading detect",
    lede: "Every swap through a pool pays the pool fee and counts toward volume. If someone controls both sides of a trade — wallet A sells to wallet B, then B sells back to A — the pool sees two swaps and two fees, the token volume doubles, and the ownership did not change. Done by bots across many small wallets, wash trading can make a token look actively traded when almost nobody outside the operator is interested.",
    short: [
      { b: "Wash trades are self-trades.", t: "The same entity buys and sells to itself through the pool. Volume rises, fees are paid to LPs, but there is no real buyer or seller." },
      { b: "It inflates volume and APR.", t: "Fee APR is volume times fee rate. Wash volume raises the pool's fee APR and trending scores far above what organic trading supports." },
      { b: "It cannot fake distribution for long.", t: "The wallets cycling the trade remain the holders. Look at holder distribution and unique wallets, not only volume." }
    ],
    blocks: [
      {
        h: "Signs of wash trading in a pool",
        table: {
          head: ["Signal", "What it looks like", "Where to look"],
          rows: [
            ["Repeated equal-size trades", "Same amounts back and forth within seconds", "Pool trade history on Solscan or DexScreener"],
            ["Same funding source", "Many small wallets funded from one wallet", "Holder list and transfer graph"],
            ["Volume far above TVL", "Pool turns over its whole TVL dozens of times a day with little price change", "Volume/TVL ratio on DexScreener"],
            ["Flat price despite high volume", "Buys and sells exactly cancel", "Price chart vs volume bars"],
            ["Incentive just ended, volume gone", "Volume collapses after a points or reward program ends", "Compare volume before and after campaign"],
            ["Most volume from a handful of tx", "Top trades are huge compared with the order book", "Trade list"]
          ]
        }
      },
      {
        h: "How the numbers are gamed",
        code: {
          lines: [
            "// what the dashboard computes:",
            "feeApr = dailyVolume * feeRate / tvl * 365;",
            "",
            "// a bot cycling $100,000 through a $200,000 pool 10 times a day:",
            "//   volume = $1,000,000/day -> at 0.25% = $2,500/day fees",
            "//   fee APR = 2500 / 200000 * 365 = 456%",
            "",
            "// real users in the same pool might trade $5,000/day:",
            "//   real fees = $12.50/day -> 2.3% APR",
            "",
            "// the bots pay the same fee (minus any rebate), so this is",
            "// expensive for the washers unless they profit elsewhere:",
            "//   points, incentives, listings, or selling the token"
          ]
        }
      },
      {
        h: "What it means for an LP and a buyer",
        p: [
          "For an LP, wash volume actually pays fees like any other volume — provided it persists and the pool fee applies to it. The danger is relying on it: wash volume is usually run by the project or a market maker to attract traders, and it stops as soon as the goal is met. The APR it produced disappears.",
          "For a buyer, high volume with flat price and concentrated wallets is a warning that the market is manufactured. The real exit is the pool's actual depth, which has not changed. Check unique traders and holder concentration — the volume chart can be fake, but the holder list and the liquidity vault are harder to hide."
        ],
        warn: "A DexScreener “trending” or “boosted” flag reflects volume and activity, not quality. A token with strong-ranked fake volume can still have one wallet holding the pool."
      }
    ],
    faq: [
      { q: "Does wash trading hurt LPs?", a: "Not directly — the fee is paid into the pool like any swap. The harm is that it makes the LP's APR look sustainable when the volume behind it is artificial and will stop, and it can keep a token's price from reflecting real demand." },
      { q: "How do I tell real volume from wash volume?", a: "Look at the share of volume from the top few wallets, whether the trade sizes repeat, and how much of the supply sits in the active wallets. Real volume comes from many independent wallets and moves the price." },
      { q: "Is wash trading illegal?", a: "In many jurisdictions, self-trading to create a false impression of activity is market manipulation. On-chain it is visible; whether it is prosecuted depends on the market and the token." },
      { q: "Why does volume drop after a rewards campaign?", a: "Some of the volume was farmers cycling trades to earn points or rewards, not real demand. Once the campaign ends, that flow disappears." }
    ],
    links: [
      { h: "/glossary/wash-trading.html", t: "Wash trading glossary", d: "The definition and why bots do it." },
      { h: "/guides/dexscreener-filters-for-solana.html", t: "DexScreener filters for Solana", d: "How volume, liquidity and age filters screen out thin fake markets." },
      { h: "/qa/solana-lp-fees-beat-impermanent-loss.html", t: "Fees vs impermanent loss", d: "Why a fee APR inflated by fake volume misleads the breakeven decision." }
    ]
  },

  {
    slug: "solana-jito-tip-accounts-gettipaccounts",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Tip",
    question: "How do I get Jito's current tip accounts and add a tip to my transaction?",
    shortQ: "Ask Jito's block engine for its tip accounts with the getTipAccounts JSON-RPC method rather than hardcoding addresses, pick one at random, and add a SOL System transfer to it inside the transaction — typically as the last instruction — paying only in lamports when the bundle lands",
    title: "Jito Tip Accounts: getTipAccounts and How to Add a Tip | AutoCat",
    desc: "Jito rotates its tip accounts. Fetch them with getTipAccounts from the block engine, pick one at random, and add a SOL System transfer as the tip inside the bundled transaction.",
    keywords: "jito tip accounts, jito getTipAccounts, jito tip instruction, how to add jito tip, jito tip account list, jito bundle tip, solana jito tip transfer",
    lede: "A Jito tip is not a fee field — it is an ordinary SOL transfer instruction inside the transaction you send as part of a bundle. The recipient is one of Jito's fixed tip payment accounts. Jito changes that set from time to time, so the safe approach is to fetch the current list from the block engine at runtime, choose one at random, and add a <code>SystemProgram.transfer</code> instruction for the tip amount.",
    short: [
      { b: "The tip is a SOL transfer instruction.", t: "It moves lamports from your wallet to one of Jito's tip accounts. There is no special tip instruction type." },
      { b: "Fetch the list, do not hardcode it.", t: "Jito's getTipAccounts method on the block engine returns the current accounts. A hardcoded address can stop being a valid tip account." },
      { b: "Paid only if the bundle lands.", t: "The transfer is part of the bundle; if the bundle is not included, the transfer does not execute and you pay nothing." }
    ],
    blocks: [
      {
        h: "Fetching the accounts and building the tip",
        code: {
          lines: [
            "// 1. get the current tip accounts from the block engine",
            "const res = await fetch(\"https://mainnet.block-engine.jito.wtf/api/v1/bundles\", {",
            "  method: \"POST\",",
            "  headers: { \"content-type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1, method: \"getTipAccounts\", params: []",
            "  })",
            "}).then(r => r.json());",
            "const tipAccounts = res.result;   // array of base58 public keys",
            "",
            "// 2. pick one at random and build a SOL transfer instruction",
            "const tipAccount = new PublicKey(tipAccounts[Math.floor(Math.random() * tipAccounts.length)]);",
            "const tipInstruction = SystemProgram.transfer({",
            "  fromPubkey: wallet.publicKey,",
            "  toPubkey: tipAccount,",
            "  lamports: 100_000                // 0.0001 SOL tip",
            "});",
            "",
            "// 3. add it inside the transaction that goes into the bundle (usually last)",
            "tx.add(tipInstruction);"
          ]
        }
      },
      {
        h: "Where the tip sits in a bundle",
        table: {
          head: ["Placement", "Common practice", "Notes"],
          rows: [
            ["Last instruction of the last transaction", "Recommended by most tutorials", "Keeps the tip tied to the swap that must succeed"],
            ["Inside the single transaction you bundle", "For a simple swap plus tip", "One transaction, the tip instruction after the swap"],
            ["Separate transactions in the bundle", "Possible", "Still paid only if the whole bundle lands"],
            ["Tip amount below the minimum", "Ignored / loses the auction", "The block engine drops bundles with too little tip"]
          ]
        }
      },
      {
        h: "Tip together with a priority fee",
        p: [
          "A transaction inside a Jito bundle can also carry a normal priority fee through the ComputeBudget program. They are separate market bids: the priority fee competes for block space in the normal scheduler while the tip competes in Jito's bundle auction. For a swap you want front-run protection on, the tip is the Jito bid; a modest priority fee can still sit alongside it.",
          "Because the tip is just a transfer, it is visible in the transaction as a System Program instruction. If a site asks you to sign a transaction that includes a SOL transfer to an address, check whether it is one of Jito's current tip accounts before assuming it is a scam — and check the amount."
        ],
        warn: "Always confirm the destination against the live getTipAccounts response. A transaction asking for a SOL transfer to an address that is not on the current tip list is not a Jito tip, whatever the page says."
      }
    ],
    faq: [
      { q: "How many Jito tip accounts are there?", a: "Jito runs a small fixed set (currently eight) of tip accounts and returns them from getTipAccounts. The set can change, so fetch it rather than copying addresses from a guide." },
      { q: "What is the minimum Jito tip?", a: "The block engine enforces a minimum tip amount and low tips lose the auction anyway. Use the tip floor API and a percentile suited to your urgency rather than a fixed number." },
      { q: "Do I have to send to a random tip account?", a: "Spreading tips across the accounts at random is the usual practice. Any current tip account works; randomising avoids concentrating on one account." },
      { q: "Is the tip paid if the bundle fails?", a: "No. The tip transfer is part of the atomic bundle. If the bundle is dropped or not selected, no instruction in it executes, including the transfer." }
    ],
    links: [
      { h: "/glossary/jito-tip.html", t: "Jito tip glossary", d: "How the tip competes in Jito's auction and differs from a priority fee." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "What a bundle is and why it lands atomically." },
      { h: "/qa/solana-jito-tip-how-much-to-pay.html", t: "How much to tip", d: "Sizing the tip from the tip floor and your urgency." }
    ]
  },
  {
    slug: "solana-jito-tip-floor-api",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Tip",
    question: "What is Jito's tip floor API, and how do I use it to size a tip?",
    shortQ: "Jito publishes a tip floor endpoint that returns recent landed bundle tips at several percentiles (25th to 99th) in SOL, so you can read what bundles have actually paid lately, pick a percentile for your urgency and convert it to lamports for the tip transfer",
    title: "Jito Tip Floor API: How to Read It and Size a Tip | AutoCat",
    desc: "Jito's tip floor API reports recent landed tips across percentiles in SOL. Read it from bundles.jito.wtf to size a bundle tip — a median tip for normal swaps, higher for urgent ones.",
    keywords: "jito tip floor api, jito bundles tip floor, jito tip percentile, jito tip size, bundles.jito.wtf tip_floor, jito bundle tip amount, solana jito tip floor",
    lede: "The tip floor is Jito's public view of what bundles have been paying to land. It is a JSON endpoint on <code>bundles.jito.wtf</code> that returns the distribution of recent landed tips — 25th, 50th, 75th, 95th and 99th percentiles plus a moving average — in SOL. A bot reads it before each submission, picks a percentile that matches how urgent the bundle is, and converts that SOL amount to lamports for the tip transfer.",
    short: [
      { b: "It shows what landed, not what is required.", t: "The numbers describe recent tips on bundles that actually made it. A tip below the median still lands sometimes; it is a guide, not a minimum." },
      { b: "Pick a percentile by urgency.", t: "50th is a normal swap, 75th to 95th for a competitive position or a fast-moving mint. The 99th is for winning a race where losing is expensive." },
      { b: "Convert SOL to lamports.", t: "The endpoint reports SOL. Multiply by 1,000,000,000 and round up for the System transfer amount." }
    ],
    blocks: [
      {
        h: "Reading the tip floor endpoint",
        code: {
          lines: [
            "GET https://bundles.jito.wtf/api/v1/bundles/tip_floor",
            "",
            "// response is an array whose first entry carries fields like:",
            "[{",
            "  \"time\": \"<timestamp>\",",
            "  \"landed_tips_25th_percentile\": 0.0001,",
            "  \"landed_tips_50th_percentile\": 0.0002,",
            "  \"landed_tips_75th_percentile\": 0.0005,",
            "  \"landed_tips_95th_percentile\": 0.002,",
            "  \"landed_tips_99th_percentile\": 0.01,",
            "  \"ema_landed_tips_50th_percentile\": 0.00018",
            "}]",
            "",
            "// values are in SOL; example figures are illustrative"
          ]
        }
      },
      {
        h: "Turning a percentile into a tip amount",
        code: {
          lines: [
            "const floor = (await fetch(",
            "  \"https://bundles.jito.wtf/api/v1/bundles/tip_floor\"",
            ").then(r => r.json()))[0];",
            "",
            "function tipLamports(floor, percentile = 50) {",
            "  const key = `landed_tips_${percentile}th_percentile`;",
            "  const sol = floor[key];",
            "  if (!sol || sol <= 0) return 100_000;        // 0.0001 SOL fallback",
            "  return Math.ceil(sol * 1e9);",
            "}",
            "",
            "tipLamports(floor, 50);   // normal swap",
            "tipLamports(floor, 90);   // urgent or competitive"
          ]
        }
      },
      {
        h: "Using the number wisely",
        table: {
          head: ["Situation", "Percentile", "Why"],
          rows: [
            ["Ordinary swap, no rush", "50th or just below", "Tip is a cost line, not a race"],
            ["Moving price, want next slot", "75th–90th", "Enough to beat most competing bundles"],
            ["NFT mint or launch race", "95th–99th", "Winning matters more than the tip"],
            ["Losing costs nothing", "Low fixed tip", "Retry with a fresh blockhash if it misses"]
          ]
        }
      }
    ],
    faq: [
      { q: "Is the tip floor a minimum tip?", a: "No. It is the distribution of tips on bundles that landed. You can tip less and still land when competition is low, but you lose more often when it is high." },
      { q: "How often should I refresh the tip floor?", a: "Before each bundle submission. During a hot mint or a fast move the percentiles can change by an order of magnitude in minutes." },
      { q: "Does the tip floor include priority fees?", a: "No. It measures the Jito tip only. A transaction in a bundle can also pay a priority fee through ComputeBudget, which is a separate bid." },
      { q: "What if the endpoint is unavailable?", a: "Use a conservative fixed fallback (for example 0.0001–0.0002 SOL for a normal swap), retry with backoff, and do not block the swap on the lookup." }
    ],
    links: [
      { h: "/glossary/jito-tip.html", t: "Jito tip glossary", d: "What the tip pays for and how the auction sets its value." },
      { h: "/qa/solana-jito-tip-how-much-to-pay.html", t: "How much to tip a Jito bundle", d: "A practical decision rule for a normal swap." },
      { h: "/qa/solana-jito-bundle-auction-per-slot.html", t: "How the Jito auction works", d: "Why the tip has to compete per slot." }
    ]
  },
  {
    slug: "solana-jito-bundle-auction-per-slot",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Bundle",
    question: "How does Jito's block engine auction decide which bundles land?",
    shortQ: "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the validator running Jito's client for that slot — losing bundles are dropped and must be resubmitted for the next slot",
    title: "How Jito's Bundle Auction Picks Winners Every Slot | AutoCat",
    desc: "Jito's block engine runs a per-slot auction: bundles are simulated, ranked by tip, and the top ones are handed to the Jito validator for that slot. Losing bundles drop and must be resent.",
    keywords: "jito bundle auction, jito block engine auction, how jito bundles land, jito validator slot leader, jito bundle dropped next slot, jito auction mechanism, solana jito scheduling",
    lede: "Solana schedules one validator as leader per slot, about every 400 milliseconds. When that validator runs Jito's client, it accepts a bundle stream from Jito's block engine. The block engine is continuously receiving bundles from searchers and users, simulating them against current state, and ranking them by what they pay the validator: the tip. The highest-ranked bundles that fit in the block are sent to the leader for that slot; the rest are dropped.",
    short: [
      { b: "The auction repeats every slot.", t: "A bundle is only competing for the slot it was submitted for. If it is not selected, it is dropped and you resubmit with a fresh blockhash." },
      { b: "Ranking is by tip.", t: "The block engine simulates each bundle, drops the ones that would fail, and orders the rest by the tip they pay relative to the space they take." },
      { b: "Only Jito validators run it.", t: "If the slot's leader is not running Jito's validator client, bundles cannot be included for that slot and normal transactions fill the block instead." }
    ],
    blocks: [
      {
        h: "The path of one bundle",
        table: {
          head: ["Stage", "What happens", "If it fails"],
          rows: [
            ["1. Submit", "Bundle sent to a block engine with a tip instruction", "Invalid JSON or signature → rejected at once"],
            ["2. Simulate", "Block engine executes it against current state", "Any transaction fails → bundle dropped"],
            ["3. Auction", "Bundles ranked by tip for this slot's leader", "Lower tip than competitors → dropped"],
            ["4. Execution", "Leader includes the winning bundles atomically", "Leader not Jito → no bundles land this slot"],
            ["5. Result", "Bundle lands whole in one slot", "Resubmit for the next slot with a new blockhash"]
          ]
        }
      },
      {
        h: "Submitting and reading the response",
        code: {
          lines: [
            "POST https://mainnet.block-engine.jito.wtf/api/v1/bundles",
            "{",
            "  \"jsonrpc\": \"2.0\",",
            "  \"id\": 1,",
            "  \"method\": \"sendBundle\",",
            "  \"params\": [[\"<base64 signed transaction>\", \"...\"]]",
            "}",
            "",
            "// response: { \"result\": \"<bundleId>\" }",
            "// the bundleId is what you poll in getBundleStatuses / getInflightBundleStatuses",
            "",
            "// a bundle not selected this slot does not appear on-chain;",
            "// the same signed transaction can be retried until its blockhash expires"
          ]
        }
      },
      {
        h: "What the tip is competing against",
        p: [
          "The auction is within Jito's bundle market, not against every normal transaction. A leader running Jito includes bundles it selects and fills the remaining block space with ordinary transactions ordered by priority fee. That is why a priority fee does not help a bundle win Jito's auction, and a tip does not help an ordinary transaction in the normal scheduler.",
          "During congested periods — a popular mint, a token launch — the number of bundles for a slot grows and the winning tip rises. During quiet periods a small tip lands. Reading the tip floor before submitting tells you which market you are in."
        ],
        warn: "A bundle that does not land is not a failed transaction — nothing executed and the tip was not paid. But resubmitting requires a new blockhash and updated state; an old bundle will keep losing after its blockhash expires."
      }
    ],
    faq: [
      { q: "How many bundles fit in a slot?", a: "As many as fit in the block's compute and byte budget. The block engine fills the leader's block with the highest-paying valid bundles first. A typical bundle is one to a few transactions." },
      { q: "Does a Jito bundle always land first in the block?", a: "The leader places bundles in the block, ahead of the ordinary transaction stream. Bundles themselves are ordered relative to each other by the auction." },
      { q: "What happens if the slot leader does not run Jito?", a: "No bundle lands for that slot because there is no Jito block engine integration at that leader. The bundle keeps competing for the next slot." },
      { q: "Why did my bundle fail simulation?", a: "Most often a stale blockhash or an instruction that reverted because state moved — slippage exceeded is common. Fix the transaction and resubmit; the simulation result is in the block engine's error response." }
    ],
    links: [
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "The atomic bundle and how it lands in one slot." },
      { h: "/qa/solana-jito-mev-bundle-dropped.html", t: "Why a Jito bundle was dropped", d: "The common reasons bundles fail to land and how to resubmit." },
      { h: "/qa/solana-jito-tip-floor-api.html", t: "Jito tip floor API", d: "The recent winning tips per percentile used to size your bid." }
    ]
  },
  {
    slug: "solana-jito-bundle-status-check-rpc",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Bundle",
    question: "How do I check whether my Jito bundle landed?",
    shortQ: "Keep the bundleId returned by sendBundle, poll getInflightBundleStatuses for its current state (Pending, Landed, Failed, Invalid) — and once it says Landed, confirm the transactions themselves with getSignatureStatuses or getBundleStatuses before treating the swap as done",
    title: "How to Check Whether a Jito Bundle Landed (RPC Guide) | AutoCat",
    desc: "sendBundle returns a bundleId. Poll getInflightBundleStatuses to see Pending, Landed, Failed or Invalid, then confirm the transaction signatures with getSignatureStatuses.",
    keywords: "jito bundle status, getBundleStatuses, getInflightBundleStatuses, jito bundle landed check, jito bundleId, jito sendBundle response, check jito bundle landed",
    lede: "When you call <code>sendBundle</code>, the block engine answers with a <code>bundleId</code>, not a transaction signature. That id is how you follow the bundle: <code>getInflightBundleStatuses</code> reports whether it is still pending, has landed in a slot, failed simulation or is invalid. A <code>Landed</code> status is about the bundle, so the final check is the transaction signatures on-chain.",
    short: [
      { b: "Keep the bundleId.", t: "sendBundle returns a bundle id. Save it before polling; without it you can only look up the transaction signatures." },
      { b: "Inflight status tells the story.", t: "Pending means still competing; Landed means included in a slot; Failed means simulation or execution reverted; Invalid means the bundle itself was rejected." },
      { b: "Confirm the signature too.", t: "After Landed, check the transaction signature's confirmation status with the standard Solana RPC to make sure it is confirmed or finalized." }
    ],
    blocks: [
      {
        h: "The bundle status methods",
        table: {
          head: ["Method", "Params", "Returns"],
          rows: [
            ["getInflightBundleStatuses", "[[bundleId, ...]]", "status: Pending / Landed / Failed / Invalid, plus slot when landed"],
            ["getBundleStatuses", "[[bundleId, ...]]", "Landed bundles with slot, confirmation status and transaction signatures"],
            ["getSignatureStatuses (Solana RPC)", "[[signature, ...]]", "Confirmation status of the transactions themselves"]
          ]
        }
      },
      {
        h: "Polling code",
        code: {
          lines: [
            "const JITO = \"https://mainnet.block-engine.jito.wtf/api/v1/bundles\";",
            "",
            "async function bundleStatus(bundleId) {",
            "  const res = await fetch(JITO, {",
            "    method: \"POST\",",
            "    headers: { \"content-type\": \"application/json\" },",
            "    body: JSON.stringify({ jsonrpc: \"2.0\", id: 1,",
            "      method: \"getInflightBundleStatuses\", params: [[bundleId]] })",
            "  }).then(r => r.json());",
            "  const v = res.result.value[0];",
            "  return { status: v.status, slot: v.landed_slot };",
            "}",
            "",
            "// poll every 400ms–1s until Landed / Failed / Invalid",
            "// then: getSignatureStatuses([signature]) on the Solana RPC",
            "// to confirm the swap transaction reached confirmed / finalized"
          ]
        }
      },
      {
        h: "What each status means for your next step",
        p: [
          "<b>Pending</b>: still in the auction or waiting for this bundle's slot. Keep polling briefly, but do not resubmit the same transaction endlessly while it is pending — wait until it resolves or its blockhash nears expiry.",
          "<b>Landed</b>: the bundle is in a block. Confirm the transaction status; if the swap succeeded, stop. <b>Failed</b>: simulation or execution failed — most often slippage or a stale blockhash — so rebuild the transaction with a fresh quote. <b>Invalid</b>: the bundle was malformed (bad signature, missing tip, wrong encoding); check the transaction construction."
        ],
        note: "A bundle that was never landed simply disappears from inflight statuses after a few slots. Treat that as not landed, and resubmit only a transaction whose blockhash is still valid."
      }
    ],
    faq: [
      { q: "Does Landed mean finalized?", a: "No. Landed means the bundle was included in a slot. Finalization is a later level of commitment; the transaction can be checked with getSignatureStatuses for confirmed or finalized." },
      { q: "Can I look up a bundle without the bundleId?", a: "You can look up the individual transaction signatures on Solana RPC and see whether they are on-chain. The bundle id is only needed for the bundle-specific status methods." },
      { q: "Why is getInflightBundleStatuses returning empty?", a: "The bundle is old enough that it is no longer in-flight, or the id is wrong. Use getBundleStatuses for a recent history, or check the transaction signature directly." },
      { q: "What if a landed bundle's transaction failed on-chain?", a: "A Jito bundle normally requires every transaction to succeed to land, but a transaction can still fail at execution if the state changes between simulation and execution. The signature's status will show the error." }
    ],
    links: [
      { h: "/qa/solana-jito-bundle-auction-per-slot.html", t: "How the Jito auction works", d: "Why a bundle is selected per slot and what the bundleId tracks." },
      { h: "/qa/solana-jito-mev-bundle-dropped.html", t: "Why a Jito bundle was dropped", d: "What to check when the status comes back Failed or Invalid." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "What atomic landing means for the transactions inside a bundle." }
    ]
  },
  {
    slug: "solana-jito-tip-how-much-to-pay",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Tip",
    question: "How much should I tip a Jito bundle for a normal swap?",
    shortQ: "There is no fixed number: read Jito's tip floor and tip around the median to 75th percentile of recent landed tips for an ordinary swap — commonly a small fraction of a thousandth to a few thousandths of a SOL — and go higher only when you are racing to be in the next slot",
    title: "How Much to Tip a Jito Bundle for a Normal Swap | AutoCat",
    desc: "Size a Jito tip from the tip floor: median to 75th percentile for a normal swap, 90th+ when racing. A tip is a cost, so only use Jito when protection or speed is worth it.",
    keywords: "how much jito tip, jito tip amount, jito tip normal swap, jito tip size sol, jito bundle tip 0.0001 sol, jito tip percentile, jito tip cost",
    lede: "The tip is the bid in Jito's auction, so its size is set by what other bundles are paying in that slot, not by a protocol constant. Jito's tip floor shows recent landed tips by percentile in SOL. For a normal swap that is not racing anything, the median is usually enough; the 90th percentile is for a swap where being one slot earlier changes the outcome. Tips are paid in SOL whether the swap works out or not — only a bundle that never lands costs nothing.",
    short: [
      { b: "Read the floor, then choose a percentile.", t: "The tip floor API gives recent landed tips at 25th, 50th, 75th, 95th and 99th percentiles. Match the percentile to how urgent the bundle is." },
      { b: "Tip is separate from the priority fee.", t: "The bundle tip competes in Jito's auction; the priority fee competes in the normal block. You do not have to max both." },
      { b: "Most swaps do not need Jito.", t: "An ordinary swap that can wait a slot or two is fine with a normal priority fee. Pay a tip when you need protection or ordering." }
    ],
    blocks: [
      {
        h: "Choosing a percentile for the job",
        table: {
          head: ["Goal", "Percentile", "What it buys"],
          rows: [
            ["Normal swap, no hurry", "50th", "A fair chance to land; cheapest useful bid"],
            ["Swap while price moves", "75th–90th", "Higher chance of landing in the next slot"],
            ["Race (mint, launch, liquidation)", "95th–99th", "Competing with bots that are also paying top percentiles"],
            ["Testing a bundle", "Any small fixed tip", "Checks your construction; expect frequent drops"]
          ]
        }
      },
      {
        h: "Worked example from the floor",
        p: [
          "If the floor reports a median landed tip of 0.0002 SOL and a 90th percentile of 0.001 SOL, a normal swap tips 0.0002–0.0005 SOL and a race tips 0.001 SOL or more. In lamports that is 200,000 to 1,000,000 — on top of the base fee (5,000) and any priority fee you attach."
        ],
        code: {
          lines: [
            "// tip in lamports from the floor percentile",
            "tipLamports = Math.ceil(floor.landed_tips_50th_percentile * 1e9);",
            "",
            "// compare total cost of landing paths for the same swap:",
            "// normal:  base 5,000 + priority fee (CU price x CU limit)",
            "// jito:    base 5,000 + priority fee (optional) + tip",
            "",
            "// only the Jito path protects ordering; the extra cost is the price of that"
          ]
        }
      },
      {
        h: "When a tip is the wrong tool",
        p: [
          "If the transaction is not in a race and does not need ordering protection, a Jito tip is just extra cost. Use a normal priority fee and retry if the blockhash expires. A tip also does not improve your price, and it does not guarantee a fill when slippage would have reverted the swap.",
          "During a very quiet period the floor's percentile tips may be tiny; do not assume that always holds. Read the floor at submission time — it reflects the current auction."
        ],
        warn: "Do not tip more than the value of what you are protecting. If the swap profit is smaller than the 95th percentile tip, the bundle is a losing trade even when it lands."
      }
    ],
    faq: [
      { q: "What is a typical Jito tip in SOL?", a: "It moves with competition. In quiet conditions the median landed tip can be around a few ten-thousandths of a SOL, and during hot mints or launches the top percentiles jump by an order of magnitude. Read the floor rather than trusting a fixed figure." },
      { q: "Do I need a priority fee with a Jito tip?", a: "No. A bundle transaction can land with just the tip. Adding a modest priority fee can help the transaction in the normal path if the bundle is not selected." },
      { q: "Can I tip in USDC or another token?", a: "No. Jito tips are SOL transfers to Jito's tip accounts. The block engine's fee is measured in lamports." },
      { q: "Is the tip refunded if the bundle fails?", a: "A bundle that is not included executes nothing, so nothing is charged. If the bundle lands and the swap instruction fails, the transaction is on-chain and fees apply." }
    ],
    links: [
      { h: "/qa/solana-jito-tip-floor-api.html", t: "Jito tip floor API", d: "How to read the percentile table and convert it to lamports." },
      { h: "/qa/solana-jito-tip-vs-priority-fee.html", t: "Jito tip vs priority fee", d: "Which auction you are bidding in and when to use each." },
      { h: "/glossary/jito-tip.html", t: "Jito tip glossary", d: "What the tip pays for in Jito's bundle auction." }
    ]
  },
  {
    slug: "solana-jito-shredstream-low-latency",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Network",
    question: "What is Jito ShredStream, and why do trading bots use it?",
    shortQ: "Jito ShredStream is a low-latency feed that relays Solana's transaction shreds from validators directly to subscribed services before full blocks are reconstructed and confirmed — bots use it to see transactions and state changes earlier than standard RPC",
    title: "Jito ShredStream Explained: Why Bots Pay for Earlier Data | AutoCat",
    desc: "Jito ShredStream forwards Solana shreds from validators to subscribers at low latency. Trading bots use it to see transactions and pool state before ordinary RPC reports confirmations.",
    keywords: "jito shredstream, what is shredstream, jito low latency solana, solana shreds feed, jito shredstream bots, solana mev infrastructure, jito block engine shredstream",
    lede: "Solana spreads each block through the network as <i>shreds</i> — small fragments validators gossip to each other. A normal RPC node learns about a transaction when its block is built and confirmed. Jito's ShredStream relays those shreds from validators to subscribers as they flow, so a subscriber can reconstruct pending activity milliseconds earlier. That is enough time for a trading bot to act, which is why ShredStream is part of the MEV and arbitrage stack rather than a user-facing tool.",
    short: [
      { b: "Shreds are the earliest block data.", t: "Validators gossip transactions in shreds before the block is complete. A feed that reads them sees activity before RPC confirmation." },
      { b: "Bots use it to act a slot sooner.", t: "Arbitrage and liquidation bots need to know about a large swap or a price move before the next block; ShredStream shortens that wait." },
      { b: "It does not change how your transaction lands.", t: "It is an observation feed. It does not submit transactions or guarantee inclusion — that is sendBundle or normal RPC." }
    ],
    blocks: [
      {
        h: "Where ShredStream sits in the pipeline",
        table: {
          head: ["Stage", "What is visible", "Who sees it"],
          rows: [
            ["Transaction submitted", "Signature and message sent to RPC or block engine", "RPC provider, block engine, the sender"],
            ["Shreds gossiped", "Block fragments relayed between validators", "Validators; ShredStream subscribers"],
            ["Block built / leader", "Ordered transactions for the slot", "Leader, Jito block engine participants"],
            ["Confirmed via RPC", "Processed, confirmed, finalized status", "Everyone through normal RPC"]
          ]
        }
      },
      {
        h: "What a subscriber does with it",
        code: {
          lines: [
            "// conceptually: a ShredStream client connects to a Jito relay",
            "// and receives authenticated grade-shred / entry streams",
            "// for the accounts and programs it cares about",
            "",
            "// a bot pipeline using it:",
            "// 1. detect a large swap on a pool from pending shreds",
            "// 2. compute the price gap between two pools",
            "// 3. build an arbitrage bundle with a tip and send to the block engine",
            "",
            "// latency matters: the window between seeing the trade",
            "// and the next slot (~400 ms) is where the profit is"
          ]
        }
      },
      {
        h: "What it means if you are a normal trader",
        p: [
          "If you are swapping from a wallet, ShredStream is not something you use — but it explains why your transaction can be responded to so quickly. Searchers monitoring shreds can see a pending swap in the same slot and decide whether to backrun or sandwich it. That is the mechanism behind the MEV protection advice: lower slippage, smaller size, and private submission through the Jito block engine so your swap is not sitting in the public flow for a bot to see.",
          "ShredStream does not give subscribers the power to change your transaction; they can only send their own bundles to the same slot. Your defence is how your swap is built and routed, not secrecy of data that is public by design."
        ],
        note: "Jito offers ShredStream as a subscription service with access controls. Public docs describe the endpoints and authentication; check Jito's own docs for the current tiers and limits."
      }
    ],
    faq: [
      { q: "Is ShredStream free?", a: "Jito offers tiers with different access and limits through its docs and portal. It is aimed at bots and professional searchers, not at general users." },
      { q: "Does ShredStream show transactions before they are signed?", a: "No. It relays shreds that validators already have, which come from transactions that were signed and submitted. It cannot see a transaction before it is sent." },
      { q: "Can ShredStream help me get my swap in faster?", a: "No. It is a read feed. To submit faster, use the nearest RPC or the Jito block engine directly." },
      { q: "Why is a bot able to sandwich my swap if it is already sent?", a: "Because the bot sees the pending transaction through shreds or the RPC flow and can build a bundle for the same slot with a higher tip. Lower slippage and private routing reduce the opportunity." }
    ],
    links: [
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "The submission path a bot uses after seeing pending activity." },
      { h: "/qa/solana-backrunning-vs-sandwiching-jito-bundle.html", t: "Backrunning vs sandwiching", d: "What bots do with early sight of a pending swap." },
      { h: "/qa/solana-jito-tip-vs-priority-fee.html", t: "Jito tip vs priority fee", d: "Which auction a searcher bids in when it acts on pending flow." }
    ]
  },
  {
    slug: "solana-backrunning-vs-sandwiching-jito-bundle",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · MEV",
    question: "What is backrunning versus sandwiching, and which one does a Jito bundle stop?",
    shortQ: "A sandwich is a buy before your swap and a sell after it, profiting from the price move your own trade causes, while a backrun is a trade right after yours that takes the price gap you left behind — putting your swap inside a Jito bundle stops transactions being inserted between the bundle's steps, and submitting through Jito's private path keeps it out of the public flow",
    title: "Backrunning vs Sandwiching on Solana and What Jito Stops | AutoCat",
    desc: "A sandwich brackets your swap with a buy and a sell to profit from your price impact; a backrun trades after you to take the gap. How a Jito bundle or private submission protects you.",
    keywords: "sandwich vs backrun, solana sandwich attack, jito bundle sandwich protection, backrunning solana, mev sandwich jito, solana mev protection, frontrun backrun sandwich",
    lede: "Both are MEV: trades placed around yours to profit from the price impact you leave. A <i>sandwich</i> is two trades — buy ahead of you to push the price up, let your swap fill at the worse price, then sell behind you — and the profit comes straight out of your slippage. A <i>backrun</i> is one trade after yours that captures a price gap you opened, for example arbitraging the pool you just moved against another pool; it does not necessarily cost you directly. On Solana these happen through Jito bundles more than in a public mempool.",
    short: [
      { b: "Sandwich costs you; backrun may not.", t: "A sandwich is designed to fill your swap at the worst end of your slippage. A backrun simply takes the arbitrage you created and leaves your swap as executed." },
      { b: "A bundle protects ordering inside itself.", t: "Transactions in a Jito bundle run atomically with nothing inserted between them, so steps of a multi-instruction operation cannot be split apart by another trade." },
      { b: "Private submission is the other half.", t: "Sending your swap directly through Jito's block engine keeps it out of the public transaction flow, so a searcher is less likely to see it in time to build a sandwich around it." }
    ],
    blocks: [
      {
        h: "The two patterns",
        table: {
          head: ["Pattern", "Order of trades", "Profit comes from", "Effect on you"],
          rows: [
            ["Sandwich", "Attacker buy → your swap → attacker sell", "Your slippage and price impact", "You fill near the worst allowed price"],
            ["Backrun", "Your swap → attacker trade after", "Arbitrage between pools or against an oracle", "Usually none directly; price snaps back"],
            ["Jito bundle (yours)", "Your transactions atomically", "—", "Nothing can be inserted between your steps"]
          ]
        }
      },
      {
        h: "What a Jito bundle does and does not stop",
        p: [
          "If your swap is one transaction inside a Jito bundle, other transactions cannot be placed between its instructions or between the transactions of your bundle. A sandwich that needs to put a buy before your swap and a sell after it would have to run entirely outside your bundle: a bundle in the same slot that the auction places ahead of yours, or a normal transaction in the same block before it.",
          "Submitting the bundle to the block engine rather than an RPC keeps the transaction out of the public flow that searchers watch. Combined with tight slippage, that is what “Jito MEV protection” means in wallets and bots — it reduces the chance of being sandwiched, not the price impact of your own trade."
        ],
        code: {
          lines: [
            "// a sandwich bundle the attacker builds:",
            "//   tx1: attacker buys token (pushes price up)",
            "//   tx2: victim's swap (fills at worse price)",
            "//   tx3: attacker sells (captures the spread)",
            "// all three in one Jito bundle; they win only if their tip wins the slot",
            "",
            "// a victim's protective path:",
            "//   1. keep slippage tight (limits what a sandwich can take)",
            "//   2. submit the swap as a bundle via Jito block engine with a tip",
            "//   3. use a wallet or bot option labelled MEV protection / Jito"
          ]
        }
      },
      {
        h: "Why the sandwich is paid by your slippage setting",
        p: [
          "A sandwich bot can only take what your slippage allows. With 1% slippage the most it can push your fill to is 1% below the quote, and it has to pay fees and its own tip to win the slot. With 10% slippage that same bot has a much larger range to profit from, which is why wide slippage on a thin pool is the single condition that makes sandwiches worth doing.",
          "On a deep pair, a sandwich has to move a lot of capital to push the price, and the profit after fees and tip is small. Sandwiches concentrate on thin pools and on swaps with wide tolerance."
        ],
        warn: "A bundle does not protect a transaction submitted earlier in the same slot if the attacker's bundle wins the auction ahead of yours. Protection is about private submission and tight slippage together, not a guarantee."
      }
    ],
    faq: [
      { q: "Does a Jito bundle stop all MEV?", a: "No. It stops insertion inside your bundle and private submission keeps your transaction out of the public flow, but a competing bundle can still be ordered ahead of yours in the same slot. Tight slippage limits what any of them can gain from you." },
      { q: "Is backrunning bad for me?", a: "Usually not directly: the arbitrageur takes the price gap your trade created and pushes the pool back toward the market price. You already got the price your swap executed at." },
      { q: "How do I know if I was sandwiched?", a: "Your fill lands near your worst allowed price (minimum received) while the pool price returns quickly, and the transaction history shows a buy just before and a sell just after yours. Compare the fill with your quote." },
      { q: "Is a Jito bundle the same as “MEV protection” in Phantom?", a: "Wallets and bots use the label for a protected route — often private submission or a Jito bundle with a tip. The exact mechanism depends on the wallet; check its docs before assuming your swap cannot be sandwiched." }
    ],
    links: [
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich glossary", d: "How a sandwich is built and what it takes from a swap." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "What atomic ordering protects and what it does not." },
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Jito MEV protection guide", d: "A practical walkthrough of protected swap submission on Solana." }
    ]
  },
  {
    slug: "solana-jito-block-engine-endpoint-region",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · API",
    question: "Which Jito block engine endpoint should I submit a bundle to?",
    shortQ: "Jito runs block engines in several regions (including New York, Amsterdam, Frankfurt, London, Salt Lake City and Tokyo) plus a general mainnet host — pick the region closest to your server, because every extra millisecond is time the auction can close without your bundle",
    title: "Which Jito Block Engine Endpoint to Use (Region Guide) | AutoCat",
    desc: "Jito block engines are regional: ny, amsterdam, frankfurt, london, slc, tokyo and a general mainnet host. Submit to the region nearest your server to enter the slot auction in time.",
    keywords: "jito block engine endpoint, jito regional endpoint, jito mainnet block engine url, jito ny amsterdam frankfurt, jito bundles endpoint, jito api region, solana jito sendBundle url",
    lede: "Jito's block engine is not one server. It is a set of regional endpoints for the same mainnet: a general host at <code>mainnet.block-engine.jito.wtf</code> and regional hosts like <code>ny</code>, <code>amsterdam</code> and <code>tokyo</code>. All speak the same JSON-RPC methods (<code>sendBundle</code>, <code>getTipAccounts</code>, <code>getInflightBundleStatuses</code>) at <code>/api/v1/bundles</code>. Choose the one with the lowest round-trip time from where your code runs.",
    short: [
      { b: "Same API, different region.", t: "Every endpoint exposes the same methods on /api/v1/bundles. The difference is network distance from your code to the engine." },
      { b: "Choose by latency.", t: "Measure round-trip time to each region and use the lowest. A bundle that arrives after the slot's auction cut is a slot late." },
      { b: "The general host still works.", t: "mainnet.block-engine.jito.wtf routes to an engine. Regional hosts are for tuning latency; both submit to mainnet." }
    ],
    blocks: [
      {
        h: "Regional endpoints",
        table: {
          head: ["Region", "Host", "Good for"],
          rows: [
            ["General", "mainnet.block-engine.jito.wtf", "Default when you cannot test latency"],
            ["New York", "ny.mainnet.block-engine.jito.wtf", "US East servers and most US cloud regions"],
            ["Salt Lake City", "slc.mainnet.block-engine.jito.wtf", "US West / Mountain"],
            ["Amsterdam", "amsterdam.mainnet.block-engine.jito.wtf", "EU North (Netherlands, Germany north)"],
            ["Frankfurt", "frankfurt.mainnet.block-engine.jito.wtf", "EU Central"],
            ["London", "london.mainnet.block-engine.jito.wtf", "UK and Ireland"],
            ["Tokyo", "tokyo.mainnet.block-engine.jito.wtf", "Asia Pacific"]
          ]
        }
      },
      {
        h: "Picking the fastest endpoint from code",
        code: {
          lines: [
            "const regions = [\"mainnet\", \"ny\", \"slc\", \"amsterdam\", \"frankfurt\", \"london\", \"tokyo\"];",
            "const hosts = regions.map(r => r === \"mainnet\"",
            "  ? \"https://mainnet.block-engine.jito.wtf\"",
            "  : `https://${r}.mainnet.block-engine.jito.wtf`);",
            "",
            "async function latency(host) {",
            "  const t0 = performance.now();",
            "  await fetch(host + \"/api/v1/bundles\", {",
            "    method: \"POST\",",
            "    headers: { \"content-type\": \"application/json\" },",
            "    body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getTipAccounts\", params: [] })",
            "  });",
            "  return performance.now() - t0;",
            "}",
            "",
            "// pick the host with the lowest latency and cache the choice"
          ]
        }
      },
      {
        h: "Why latency matters more than it looks",
        p: [
          "Each slot is about 400 ms. The block engine needs the bundle in time to simulate it and put it into the slot's auction. A submission that takes 150 ms to reach the engine instead of 20 ms loses 130 ms of that window — enough to miss the slot and land one slot later.",
          "For a bot this can be the difference between the trade and no trade. For a one-off protected swap it matters less: an extra slot of delay is usually harmless, and the general host is fine."
        ],
        note: "Jito updates its regional hosts and access rules from time to time. Check Jito's documentation for the current endpoint list. If a regional host fails, fall back to the general host rather than blocking the swap."
      }
    ],
    faq: [
      { q: "Do all Jito endpoints share the same bundles?", a: "Yes, they forward to the same block engine network for mainnet. Submitting to one is enough; there is no need to fan out to every region." },
      { q: "Can I submit to several regions for redundancy?", a: "Not usually helpful — bundles compete in the same auction and duplicate submissions can waste effort. Use one primary with a fallback for outages." },
      { q: "Is there a devnet block engine?", a: "Jito runs block engines on devnet for testing as well, separate from mainnet. Check Jito's docs for the devnet host and whether bundles are enabled there." },
      { q: "What does a regional host do differently?", a: "It is a nearer entry point to the same block engine. Latency is the only difference for the caller; the auction, methods and tips are mainnet-wide." }
    ],
    links: [
      { h: "/qa/solana-jito-bundle-auction-per-slot.html", t: "How the Jito auction works", d: "Why submission timing decides whether a bundle makes the slot." },
      { h: "/qa/solana-jito-tip-accounts-gettipaccounts.html", t: "Jito tip accounts", d: "The getTipAccounts method is the same on every regional host." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle glossary", d: "What a bundle is and where it is submitted." }
    ]
  },
  {
    slug: "solana-priority-fee-local-fee-market",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Priority fee",
    question: "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
    shortQ: "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a pool, an NFT mint — forms its own local fee market: transactions fighting for that account need a higher priority fee even when the rest of the network is quiet",
    title: "Solana Local Fee Markets: Why the Accounts You Write Set Your Fee | AutoCat",
    desc: "Solana's scheduler serializes transactions that write the same account, creating local fee markets. A hot mint or pool can demand high priority fees while the rest of network fees stay low.",
    keywords: "solana local fee market, solana priority fee hot account, solana write lock contention, solana fee market accounts, simd 0096 local fee, solana congestion one account, solana priority fee why",
    lede: "Solana's speed comes from running transactions in parallel. The scheduler can only do that when the transactions do not write the same accounts: a write lock on an account forces the transactions that touch it into a single queue. When thousands of transactions write the same account — every mint of one NFT collection, every swap through one pool, every transfer of one token — they queue behind each other. The priority fee needed to get ahead in that queue is set by local demand, not by network-wide congestion.",
    short: [
      { b: "Write locks make local queues.", t: "Transactions writing the same account cannot run in parallel, so they compete for that account one after another." },
      { b: "Hot accounts have their own market.", t: "A crowded mint or pool can push fees high for that account while the rest of Solana stays cheap." },
      { b: "Ask the RPC about your accounts.", t: "getRecentPrioritizationFees accepts the writable accounts your transaction touches, returning fee samples from similar transactions." }
    ],
    blocks: [
      {
        h: "Global congestion against a local market",
        table: {
          head: ["Situation", "What the fee market looks like", "What helps your transaction"],
          rows: [
            ["Quiet network, one hot mint", "Global median fee is near zero; mint account fee soars", "A priority fee sized for that account, or skip the mint"],
            ["Busy network, ordinary swap", "Global fees elevated across accounts", "Standard percentile fee from recent samples"],
            ["Swap through a crowded pool", "Pool account queue is the bottleneck", "Higher fee, or route through a different pool"],
            ["Swap touching only cold accounts", "Fee stays low even in a busy block", "Low fee lands fine"]
          ]
        }
      },
      {
        h: "Asking for fees on the exact accounts",
        code: {
          lines: [
            "// list the writable accounts your transaction locks:",
            "//   e.g. the pool, your accounts, the mints, token accounts",
            "const writable = [poolAddress.toBase58(), mintAddress.toBase58()];",
            "",
            "const fees = await rpc(\"getRecentPrioritizationFees\", [writable]);",
            "// returns [{ slot, prioritizationFee }, ...] in micro-lamports per CU",
            "// prioritizationFee = 0 for slots where no transaction touched those accounts",
            "",
            "// take a percentile of the non-zero samples, not the maximum:",
            "const nz = fees.map(f => f.prioritizationFee).filter(x => x > 0).sort((a,b) => a-b);",
            "const p75 = nz.length ? nz[Math.floor(nz.length * 0.75)] : 0;"
          ]
        }
      },
      {
        h: "Why local markets are stronger after SIMD-0096",
        p: [
          "SIMD-0096 sends 100% of the priority fee to the validator instead of burning half. The validator now keeps the full value of prioritizing a hot account's transactions, so the competition on that account is worth more to them and the fee market reacts more sharply to local queues.",
          "For a trader this means the fee you need is a function of the accounts you write, not of a single “Solana congestion” number. A swap through a quiet pool can land at a modest fee in the middle of a busy NFT mint happening on other accounts."
        ],
        note: "Your wallet's auto priority fee usually estimates for the accounts in the transaction. If you set a manual fee, use the account-specific samples above rather than a global average."
      }
    ],
    faq: [
      { q: "Why is my swap fee suddenly high when the network looks quiet?", a: "The pool or token accounts you touch are in demand right now, usually because of a launch or a large liquidator. That is a local fee market, not global congestion." },
      { q: "Does routing through a different pool lower the fee?", a: "It can. If the busy pool account is the bottleneck, a route through another pool for the same pair touches different accounts and faces a lower local fee — at the cost of the other pool's price." },
      { q: "Are all account writes serialized?", a: "Only transactions that write the same account conflict. Transactions reading an account can run concurrently with each other, and transactions on unrelated accounts run in parallel." },
      { q: "Does a local fee market increase the base fee?", a: "No. The base fee stays 5,000 lamports per signature. The competition runs through the priority fee attached to the transaction." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-to-validator-simd-0096.html", t: "Who gets the priority fee", d: "SIMD-0096 sends the full priority fee to the validator." },
      { h: "/qa/solana-estimate-priority-fee-getrecentprioritizationfees.html", t: "Turn fee samples into a priority fee", d: "How to read the per-account samples and percentiles." },
      { h: "/glossary/priority-fee.html", t: "Priority fee glossary", d: "What the priority fee is bidding for in a block." }
    ]
  },
  {
    slug: "solana-priority-fee-failed-transaction-charged",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Priority fee",
    question: "Do I still pay the priority fee when a Solana transaction fails?",
    shortQ: "Yes — if the transaction is included in a block and fails, the fee payer still pays the base fee and the priority fee on the compute unit limit it declared; only a transaction that never lands (dropped or expired blockhash) costs nothing",
    title: "Do You Pay the Priority Fee on a Failed Solana Transaction? | AutoCat",
    desc: "A Solana transaction that fails on-chain still pays its base fee and priority fee. A transaction that never lands costs nothing. How fees work on failure and how to avoid paying for reverts.",
    keywords: "solana failed transaction fee, do you pay priority fee if transaction fails, solana transaction failed still charged, solana base fee failed, solana compute units failed transaction, solana priority fee failure",
    lede: "A Solana transaction is charged when a validator includes it in a block, whether its instructions succeed or revert. The base fee (5,000 lamports per signature) and the priority fee (compute unit price times compute unit limit) are taken from the fee payer before the instructions run. A swap that fails on slippage, runs out of compute or reverts for any other reason still costs the fee. A transaction that never lands costs nothing.",
    short: [
      { b: "Included means charged.", t: "Fees are paid for the transaction being processed, not for success. A revert still pays base and priority fee." },
      { b: "Priority fee is on the limit.", t: "The charge uses the compute unit limit you declared, not the units actually consumed — a failed swap with a high limit costs as much as a successful one." },
      { b: "Never landed is free.", t: "If the transaction is dropped or its blockhash expires before inclusion, nothing is charged and you still hold your tokens." }
    ],
    blocks: [
      {
        h: "What a failed transaction costs",
        table: {
          head: ["Outcome", "Base fee", "Priority fee", "Token change"],
          rows: [
            ["Success", "Paid", "Paid on CU limit", "Swap executes"],
            ["Included and reverted", "Paid", "Paid on CU limit", "None — tokens returned by the revert"],
            ["Dropped before inclusion", "None", "None", "None"],
            ["Expired blockhash", "None", "None", "None — rebuild and resend"]
          ]
        }
      },
      {
        h: "Example: a swap that reverts on slippage",
        code: {
          lines: [
            "cu_limit = 200,000",
            "cu_price = 100,000 micro-lamports per CU",
            "base_fee = 5,000 lamports",
            "priority_fee = ceil(100000 * 200000 / 1,000,000) = 20,000 lamports",
            "",
            "// swap fails with custom program error 0x1771 (slippage):",
            "total charged = 5,000 + 20,000 = 25,000 lamports (0.000025 SOL)",
            "// no token account rent was paid if the accounts already existed",
            "",
            "// had the transaction never been included, the charge would be 0"
          ]
        }
      },
      {
        h: "Keeping the cost of failed swaps down",
        p: [
          "Set the compute unit limit near what the swap actually uses rather than a large blanket value. Because the priority fee is charged on the limit, a 400,000 CU limit doubles the fee of the same swap compared with 200,000 CU, and a failure doubles the waste too.",
          "If a swap keeps failing on slippage, raising the fee does not help — it just pays more for each revert. Get a fresh quote, check price impact, or widen slippage only as far as the pool justifies; a failing route is a price problem, not a fee problem."
        ],
        warn: "Simulation is free. A transaction that fails simulation should never be sent — and a swap that would revert is usually caught by simulation before it costs you a priority fee."
      }
    ],
    faq: [
      { q: "If a transaction fails, is the priority fee refunded?", a: "No. The validator already processed and included the transaction. The fee is charged in full for the declared compute limit." },
      { q: "What about compute units that were not used?", a: "The priority fee is calculated from the compute unit limit declared in the ComputeBudget instruction, not from the units used. A failed transaction with a high limit pays on the whole limit." },
      { q: "Can I cancel a pending transaction to avoid the fee?", a: "If it has not landed, you can overwrite it with a new transaction using the same blockhash and nonce as long as it has not been included. That is a replacement, not a cancel; it costs its own fee." },
      { q: "Do I pay rent if a failed swap created a token account?", a: "The instructions of a failed transaction are rolled back, including account creation, so no new token account remains and no rent is left locked. The transaction's own fee is still charged." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and the CU limit", d: "Why the fee is charged on the declared compute unit limit." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "The 5,000-lamport base fee", d: "The per-signature charge that every included transaction pays." },
      { h: "/qa/solana-swap-error-0x1771.html", t: "Swap error 0x1771", d: "The slippage revert that is the most common paid failure on a swap." }
    ]
  },
  {
    slug: "solana-priority-fee-next-block-how-much",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Priority fee",
    question: "How much priority fee does a Solana swap need to land in the next block?",
    shortQ: "There is no fixed number — read the recent prioritization fees for the accounts your swap writes, take a percentile of the non-zero values (the 75th for a good chance), and multiply by your compute unit limit divided by a million to get lamports, then re-check before each retry",
    title: "How Much Priority Fee a Solana Swap Needs to Land Next Block | AutoCat",
    desc: "A swap's priority fee is a bid against current demand on its accounts. Read recent fees, take a percentile, multiply by CU limit/1,000,000, and compare with a typical SOL cost.",
    keywords: "solana priority fee how much, priority fee next block, solana swap priority fee amount, how to set priority fee solana, priority fee percentile, micro lamports per cu, solana fee to land",
    lede: "A priority fee is a bid for scheduling in the next block, and its market price changes with demand on the accounts you write. A useful formula gives you a number in lamports for any moment: take the recent prioritization fee samples for those accounts, pick a percentile above zero, and apply it to your compute unit limit. Then watch whether the transaction lands and retry with a higher percentile if it does not.",
    short: [
      { b: "Ask the chain for recent fees.", t: "getRecentPrioritizationFees with your writable accounts returns samples in micro-lamports per CU. Most are zero; the non-zero ones show what recent transactions paid." },
      { b: "Convert to lamports.", t: "Priority fee = ceil(CU price × CU limit ÷ 1,000,000). At 200,000 CU, every 5,000 micro-lamports per CU is 1,000 lamports." },
      { b: "Escalate on retry, not upfront.", t: "Start with a moderate percentile. If the transaction has not landed near expiry, rebuild with a fresh blockhash and a higher percentile rather than paying a huge fee first." }
    ],
    blocks: [
      {
        h: "What different CU prices cost at a 200,000 CU swap",
        table: {
          head: ["CU price (micro-lamports)", "Priority fee (lamports)", "In SOL", "Typical situation"],
          rows: [
            ["0", "0", "0", "Quiet accounts; may still land on base fee"],
            ["1,000", "200", "0.0000002", "Very low demand"],
            ["10,000", "2,000", "0.000002", "Normal quiet network"],
            ["100,000", "20,000", "0.00002", "Moderate competition"],
            ["1,000,000", "200,000", "0.0002", "Busy block or hot accounts"],
            ["10,000,000", "2,000,000", "0.002", "Extreme competition or a race"]
          ]
        }
      },
      {
        h: "The estimate in code",
        code: {
          lines: [
            "async function suggestPriorityFee(rpc, writableAccounts, cuLimit = 200000) {",
            "  const fees = await rpc(\"getRecentPrioritizationFees\", [writableAccounts]);",
            "  const nz = fees.map(f => f.prioritizationFee).filter(x => x > 0).sort((a, b) => a - b);",
            "  if (nz.length === 0) return { cuPrice: 10000, lamports: Math.ceil(10000 * cuLimit / 1e6) };",
            "  const cuPrice = nz[Math.floor(nz.length * 0.75)];   // 75th percentile",
            "  const lamports = Math.ceil(cuPrice * cuLimit / 1e6);",
            "  return { cuPrice, lamports };",
            "}",
            "",
            "// if not landed by ~1 minute before blockhash expiry:",
            "//   re-quote, re-fetch fees, rebuild with a higher percentile (e.g. 90th)"
          ]
        }
      },
      {
        h: "Why “next block” is a probability, not a guarantee",
        p: [
          "The validator schedules transactions in a block by fee among those competing for the same accounts. A fee at the 75th percentile beats three quarters of recent comparable transactions — it will usually land within a slot or two, but a block with a burst of higher bids will push it back.",
          "Every retry must use a fresh blockhash. A transaction near the end of its blockhash window can be dropped even if the fee is fine; the old transaction then cannot land and the fee was never charged."
        ],
        note: "The base fee (5,000 lamports) is paid whatever the priority fee. A swap that would cost 0.000025 SOL with a 20,000-lamport priority fee costs only a few lamports less with no priority fee at all — the priority fee is almost never the expensive part of a swap."
      }
    ],
    faq: [
      { q: "Why did my transaction land with zero priority fee?", a: "Your accounts were quiet and the block had space. Many transactions still land on the base fee when there is no competition for their accounts." },
      { q: "Should I always use the highest suggested fee?", a: "No. A percentile is a bid, not a requirement. Paying the maximum makes every retry expensive and can fund competition that did not exist. Escalate only if the transaction fails to land." },
      { q: "Does a higher fee land the same block?", a: "It raises the chance of being scheduled in the next block. It cannot guarantee a slot or make the swap itself succeed." },
      { q: "What is a normal priority fee for a swap in SOL?", a: "In calm conditions a swap's priority fee is often a few thousand lamports (a few millionths of a SOL). In a hot market or a crowded account it can rise above 0.0001–0.001 SOL. The base fee is 5,000 lamports regardless." }
    ],
    links: [
      { h: "/qa/solana-estimate-priority-fee-getrecentprioritizationfees.html", t: "Read getRecentPrioritizationFees", d: "How to process the samples and why the median can be zero." },
      { h: "/qa/solana-priority-fee-local-fee-market.html", t: "Local fee markets", d: "Why the accounts you write decide the fee you need." },
      { h: "/dev/priority-fee.html", t: "Priority fee calculator", d: "Convert micro-lamports per CU into lamports for any CU limit." }
    ]
  },
  {
    slug: "solana-solscan-swap-fee-breakdown-read",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Fees",
    question: "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
    shortQ: "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and priority fee, and a Jito tip appears separately as a SOL transfer instruction to a Jito tip account — token account rent shows as a balance change, not a fee",
    title: "How to Read a Solana Swap's Fee Breakdown on Solscan | AutoCat",
    desc: "On Solscan a swap's Fee line is base fee plus priority fee. A Jito tip is a separate SOL transfer instruction. Token account rent is a balance change, not a network fee.",
    keywords: "solscan fee breakdown, solana transaction fee solscan, where is jito tip on solscan, solscan priority fee, read solana swap fee, solscan transaction fee vs rent, solana fee breakdown",
    lede: "Solscan shows several numbers on a transaction and they are easy to confuse. The <b>Fee</b> figure is what the transaction paid the network: base fee times signatures plus the priority fee. The fee breakdown panel details the compute unit limit, the compute unit price and the resulting priority fee. A <b>Jito tip</b> is not part of that fee — it is an ordinary SOL transfer instruction to a Jito tip account. And a new token account shows up as a balance change, not as a fee.",
    short: [
      { b: "Fee = base + priority.", t: "5,000 lamports per signature plus the computed priority fee. That is the network cost of the transaction." },
      { b: "Jito tip is a transfer.", t: "Look at the instructions for a System Program transfer to a Jito tip account. It is a separate SOL outflow, not part of the Fee line." },
      { b: "Rent is a deposit, not a fee.", t: "A new token account moves 754,475 lamports into the account. It is shown as a balance change and comes back when the account is closed." }
    ],
    blocks: [
      {
        h: "Where each number lives on the Solscan transaction page",
        table: {
          head: ["What you see", "What it is", "Where to look"],
          rows: [
            ["Fee", "Base fee (5,000 × signatures) + priority fee", "Top summary of the transaction"],
            ["Priority Fee / Compute Units", "CU limit, CU price and priority fee paid", "Fee breakdown / details panel"],
            ["SOL Balance Change", "What left or entered the wallet; includes rent and tips", "Balance Changes tab"],
            ["System Program transfer", "The Jito tip or a SOL swap leg", "Instructions tab"],
            ["Token Account created", "754,475 lamports rent deposit for an ATA", "Instructions / balance changes"],
            ["SPL Token transfer", "The actual tokens swapped, with raw amounts", "Instructions (inner instructions)"]
          ]
        }
      },
      {
        h: "A worked transaction",
        code: {
          lines: [
            "// reading a typical swap transaction:",
            "Fee              0.000025 SOL   (= 5,000 base + 20,000 priority)",
            "  Base Fee       0.000005 SOL   (1 signature)",
            "  Priority Fee   0.00002  SOL   (200,000 CU x 100,000 micro-lamports / 1e6)",
            "",
            "// SOL Balance Change: -0.00103 SOL",
            "//   -0.000025  fee",
            "//   -0.000754  new token account rent (refundable)",
            "//   -0.00025   swap input (or the token you spent)",
            "//   (+ tip if this was a Jito bundle: System transfer to a Jito tip account)",
            "",
            "// the Jito tip is in Instructions, not in Fee"
          ]
        }
      },
      {
        h: "What to check when the SOL cost looks wrong",
        p: [
          "If the Fee line is small and the SOL balance still fell by much more, look at the balance changes: a new token account's rent deposit or a tip instruction is usually the explanation. Neither is a network fee, and the rent is returned when the account is closed.",
          "If the Fee line itself is large, open the fee breakdown and compare the compute unit limit with what the swap consumed. A swap using 150,000 CU with a declared limit of 400,000 CU pays almost three times the priority fee at the same unit price. Lowering the limit or using a simulator-based limit cuts the fee directly."
        ],
        warn: "A transaction that shows a SOL transfer to a wallet you do not recognise, outside the swap program calls, is not a fee — it is a drain. Never assume a large SOL outflow is just “network cost” without reading the instruction."
      }
    ],
    faq: [
      { q: "Is the Jito tip included in Solscan's Fee?", a: "No. The tip is a System Program transfer instruction to a Jito tip account and appears in the instructions and balance changes. The Fee line is only base plus priority." },
      { q: "Why is my SOL balance down more than the fee and swap amount?", a: "Token account creation rent (754,475 lamports per new ATA) is the usual reason. Look at the accounts created in the transaction; the rent returns when they close." },
      { q: "Where do I see the exact priority fee?", a: "Open the transaction's fee breakdown or look for the ComputeBudget setComputeUnitPrice instruction and the compute unit limit. Fee minus base fee is the priority fee." },
      { q: "Why does Solscan show two token transfers for one swap?", a: "A routed or multi-hop swap can include several SPL token transfers inside inner instructions. The final balance change of your wallet is what you received." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the priority fee is calculated", d: "Turn the CU limit and price into the lamports shown in the fee." },
      { h: "/qa/solana-swap-fee-more-than-base-fee.html", t: "Why a swap costs more than the base fee", d: "Every line in the SOL balance change, and which parts are refundable." },
      { h: "/qa/solana-jito-tip-accounts-gettipaccounts.html", t: "Jito tip accounts", d: "How to recognise a real Jito tip transfer in the instructions." }
    ]
  },
  {
    slug: "solana-estimate-priority-fee-getrecentprioritizationfees",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Priority fee",
    question: "How do I turn getRecentPrioritizationFees samples into a priority fee for a swap?",
    shortQ: "Call getRecentPrioritizationFees with the writable accounts the swap touches, drop the zero samples, take a percentile such as the 75th of what remains, multiply it by your compute unit limit and divide by 1,000,000 — that is the lamports to attach through ComputeBudget",
    title: "Turn getRecentPrioritizationFees Samples Into a Swap Priority Fee | AutoCat",
    desc: "getRecentPrioritizationFees returns micro-lamports per CU for recent slots, mostly zeros. Filter to non-zero samples, pick a percentile, apply the CU limit, and set ComputeBudget instructions.",
    keywords: "getRecentPrioritizationFees, solana priority fee estimate, recent prioritization fees percentile, priority fee formula code, setcomputeunitprice, solana fees rpc, micro lamports compute unit price",
    lede: "The RPC method <code>getRecentPrioritizationFees</code> returns up to 150 recent samples of what transactions paid per compute unit, optionally limited to a list of writable accounts. Most samples are zero — slots where nobody paid a priority fee for those accounts. A naive median is zero and a naive maximum is one spike. The useful estimate is a percentile of the non-zero samples, converted into lamports for your transaction's compute unit limit.",
    short: [
      { b: "Pass the accounts you write.", t: "The optional parameter is an array of writable account addresses. Samples for those accounts reflect the local fee market your swap is in." },
      { b: "Ignore zeros and cap spikes.", t: "Take the 75th percentile of the non-zero values. It ignores quiet slots and is not blown up by one outlier like a maximum would be." },
      { b: "Convert with your CU limit.", t: "Priority fee leaves your wallet in lamports: ceil(cuPrice × cuLimit ÷ 1,000,000). Set cuPrice and cuLimit with ComputeBudget instructions." }
    ],
    blocks: [
      {
        h: "What the RPC returns",
        code: {
          lines: [
            "const fees = await fetch(RPC_URL, {",
            "  method: \"POST\",",
            "  headers: { \"content-type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1,",
            "    method: \"getRecentPrioritizationFees\",",
            "    params: [[\"<writable account 1>\", \"<writable account 2>\"]]",
            "  })",
            "}).then(r => r.json()).then(r => r.result);",
            "",
            "// sample response (each entry is one slot)",
            "// [ { slot: 301000001, prioritizationFee: 0 },",
            "//   { slot: 301000002, prioritizationFee: 0 },",
            "//   { slot: 301000003, prioritizationFee: 12000 }, ... ]",
            "// prioritizationFee is micro-lamports per compute unit"
          ]
        }
      },
      {
        h: "Percentile estimate and ComputeBudget instructions",
        code: {
          lines: [
            "function estimate(fees, cuLimit = 200000, pct = 0.75) {",
            "  const nz = fees.map(f => f.prioritizationFee).filter(x => x > 0).sort((a,b) => a - b);",
            "  if (nz.length === 0) return { cuPrice: 10000, lamports: Math.ceil(10000 * cuLimit / 1e6) };",
            "  const cuPrice = nz[Math.floor(nz.length * pct)];",
            "  return { cuPrice, lamports: Math.ceil(cuPrice * cuLimit / 1e6) };",
            "}",
            "",
            "const { cuPrice, lamports } = estimate(fees, 200000, 0.75);",
            "// build the instructions:",
            "tx.add(ComputeBudgetProgram.setComputeUnitLimit({ units: 200000 }));",
            "tx.add(ComputeBudgetProgram.setComputeUnitPrice({ microLamports: cuPrice }));"
          ]
        }
      },
      {
        h: "Why the median is zero and the maximum is a trap",
        table: {
          head: ["Statistic", "On a typical sample", "Problem"],
          rows: [
            ["Median (50th) of all samples", "0", "Most slots had no paid priority fee for those accounts"],
            ["Maximum", "One outlier spike", "A single busy slot or one desperate tx sets the fee 10× too high"],
            ["75th percentile of non-zero", "Realistic recent paid fee", "Good default for a swap that should land soon"],
            ["90th percentile of non-zero", "Higher bid", "Use when the swap is urgent or has failed to land once"]
          ]
        }
      }
    ],
    faq: [
      { q: "Why is the result an empty array or all zeros?", a: "The accounts have had no priority-fee-paying transactions recently, or the RPC node ignores the account filter and returns global samples that are mostly zero. Fall back to a small fixed CU price (for example 10,000 micro-lamports)." },
      { q: "Should I cap the CU price?", a: "Yes, for automated systems. A spike can make a percentile large; a cap such as 1,000,000 micro-lamports per CU keeps a single slot's noise from costing real SOL while still landing in most conditions." },
      { q: "Is micro-lamports per CU the same unit as the ComputeBudget instruction?", a: "Yes. setComputeUnitPrice takes micro-lamports per compute unit, exactly the unit the RPC returns. No conversion is needed before multiplying by the CU limit." },
      { q: "How often should a bot refresh the fee?", a: "Before each new transaction build, and before each retry after a blockhash change. Caching a fee for minutes in a fast market is how a transaction ends up not landing." }
    ],
    links: [
      { h: "/qa/solana-getrecentprioritizationfees-zero-median.html", t: "Why the fee sample is mostly zero", d: "What the zero samples represent and how to read the non-zero ones." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "The priority fee calculation", d: "The formula that turns a CU price and limit into lamports." },
      { h: "/dev/priority-fee.html", t: "Priority fee calculator", d: "Try a CU price and limit to see the lamports charged." }
    ]
  },
  {
    slug: "solana-priority-fee-spike-nft-mint",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Priority fee",
    question: "Why does my swap's priority fee jump when a popular NFT mint is running?",
    shortQ: "An NFT mint writes to the same collection accounts for every mint, so all those transactions queue behind one write lock — a local fee market — and validators give the block space to the highest bids, which spills higher fees into nearby transactions and pushes wallet auto-fees up",
    title: "Why a Hot NFT Mint Pushes Your Swap's Priority Fee Up | AutoCat",
    desc: "A popular Solana NFT mint creates a local fee market on its mint accounts, driving priority fees up. Wallet auto-fee estimates rise too. When it affects your swap and what to do.",
    keywords: "solana priority fee spikes nft mint, solana nft mint congestion, local fee market nft mint, solana swap fee high during mint, solana congestion priority fee nft, simd 0096 hot account",
    lede: "A collection mint on Solana sends thousands of transactions that all write the same mint or collection accounts. Those transactions cannot run in parallel — the scheduler queues them — and the validator orders the queue by priority fee. Bids for that queue climb as the mint sells out. Even a swap that does not touch the mint can see its fee rise when its wallet's auto-fee estimate reads a network-wide average rather than the accounts the swap touches.",
    short: [
      { b: "The mint account is the bottleneck.", t: "Every mint writes the collection/mint accounts, so they run one after another. Bidding for that queue sets a local fee market." },
      { b: "Your swap may not be in that queue.", t: "A SOL/USDC swap touches different accounts and usually still lands at a normal fee through its own local market." },
      { b: "Auto-fee settings raise your cost.", t: "Wallets using a network-wide estimate see the spike and raise your fee even though the accounts you write are quiet." }
    ],
    blocks: [
      {
        h: "Hot mint against a quiet swap",
        table: {
          head: ["Transaction", "Accounts it writes", "Fee needed during the mint"],
          rows: [
            ["NFT mint", "Collection mint / mint accounts, payer", "High — thousands compete in one queue"],
            ["Swap on SOL/USDC", "USDC/SOL pool, your accounts", "Normal — different local market"],
            ["Swap on a token of the mint project", "The project's token pool", "Possibly higher if mint bots also trade it"],
            ["Wallet auto-fee estimate", "Reads a recent fee average", "Raises your fee with the spike"]
          ]
        }
      },
      {
        h: "Checking the local fee before you swap",
        code: {
          lines: [
            "// ask for samples on the accounts YOUR swap writes, not the mint",
            "const fees = await rpc(\"getRecentPrioritizationFees\", [[pool, mint, ata]]);",
            "// if those samples are still low, a modest CU price will land",
            "",
            "// manual setting beats auto during a spike:",
            "ComputeBudgetProgram.setComputeUnitLimit({ units: 200000 });",
            "ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 20000 });",
            "",
            "// also lower the CU limit to what the swap needs —",
            "// the priority fee is charged on the limit you declare"
          ]
        }
      },
      {
        h: "What to do if your swap does not land",
        p: [
          "If the swap is failing to land during a mint, check whether the pool or token accounts are busy too — a mint of a project whose token is being flipped can pull its pool into the same queue. If those accounts are quiet, the problem is probably your wallet's auto fee overpaying for a busy block, not the accounts you touch.",
          "Wait a few minutes if the swap is not urgent. Mint congestion is short-lived — usually minutes, not hours. If you must land, set a manual CU price from your accounts' samples rather than accepting the auto estimate, and keep a max cap on any auto setting."
        ],
        note: "SIMD-0096 sends the full priority fee to the validator, which makes bidding on hot accounts sharper. That is why these spikes are more visible now than in the old half-burned fee market."
      }
    ],
    faq: [
      { q: "Does an NFT mint slow down the whole Solana network?", a: "It saturates a specific queue and adds load to the leader, but unrelated transactions run in parallel on other accounts. The visible effect is a local fee spike, and wallet fee estimates that look network-wide." },
      { q: "Why did my priority fee double with no change to my swap?", a: "Your wallet's automatic priority fee is probably driven by recent network fees, which rose during the mint. A fee set from the samples for your own accounts would not have moved as much." },
      { q: "Can I use a Jito bundle during a mint instead?", a: "A bundle competes in Jito's auction with its own tips; during a hot mint those tips are high too. For an ordinary swap on quiet accounts, a normal priority fee is cheaper." },
      { q: "How long do these fee spikes last?", a: "Usually as long as the mint's queue: minutes. Delaying a non-urgent swap briefly can save most of the spike." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-local-fee-market.html", t: "Local fee markets explained", d: "Why one hot account can set a completely different fee from the rest of the network." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and the CU limit", d: "Why a high auto limit multiplies a fee spike." },
      { h: "/qa/solana-priority-fee-too-low.html", t: "Transaction not landing with a priority fee", d: "What to do when the fee is too low and how to raise it safely." }
    ]
  },
  {
    slug: "solana-fee-payer-priority-fee-sponsored",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Fees",
    question: "Who pays the priority fee when a dApp pays the fee for my transaction?",
    shortQ: "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the 5,000-lamport base fee, the priority fee and any new account rent, and your wallet pays no SOL at all",
    title: "Who Pays the Priority Fee in a Sponsored Solana Transaction? | AutoCat",
    desc: "On Solana the fee payer is the first signer. A dApp that sponsors a transaction signs as fee payer and covers base fee, priority fee and rent. Your wallet spends no SOL but still signs.",
    keywords: "solana fee payer, sponsored transaction solana, fee payer priority fee, dapp pays gas solana, gasless swap solana, solana paymaster, who pays transaction fee solana, solana first signer fee payer",
    lede: "Solana has no separate gas-token abstraction: the account marked as <i>fee payer</i> in the transaction pays. The fee payer is defined as the first signer in the message header. Normally that is the user's wallet. When a dApp, relayer or paymaster sponsors a transaction, it co-signs as the fee payer instead, and the base fee, priority fee and rent for new accounts all come out of its balance.",
    short: [
      { b: "First signer pays.", t: "The fee payer is whoever is the first required signature in the message. Its balance is debited for base fee, priority fee and rent for accounts created." },
      { b: "A sponsor must co-sign.", t: "The dApp cannot pay for you without signing the transaction as fee payer. Both the user and the sponsor sign." },
      { b: "You still sign the instructions.", t: "Paying nothing does not mean approving nothing. The user still authorises the swap or transfer with their own signature." }
    ],
    blocks: [
      {
        h: "Who pays what in each setup",
        table: {
          head: ["Setup", "Fee payer", "User pays", "Sponsor pays"],
          rows: [
            ["Normal wallet swap", "User's wallet", "Base + priority fee (+ rent for new ATAs)", "—"],
            ["Sponsored / gasless swap", "dApp or relayer account", "0 SOL (still signs)", "Base + priority fee + rent"],
            ["Wallet with embedded fee", "User's wallet", "Base + priority fee + wallet platform fee", "—"],
            ["Jito bundle submitted by a bot", "Bot's fee payer (or user if user signs)", "Depends on setup", "Tip if bot pays it"]
          ]
        }
      },
      {
        h: "What makes a transaction sponsored",
        code: {
          lines: [
            "// the fee payer is the first signer in the message header:",
            "// header: { numRequiredSignatures, numReadonlySignedAccounts, ... }",
            "// accountKeys[0] = fee payer (must sign)",
            "",
            "// sponsored transaction:",
            "//   accountKeys[0] = sponsor's account (signs as fee payer)",
            "//   accountKeys[1..] include the user's account (also signs)",
            "//   both signatures are checked; fees debit the sponsor's lamports",
            "",
            "// if a new token account is created during the tx,",
            "// its 754,475-lamport rent comes from the sponsor as well"
          ]
        }
      },
      {
        h: "Why a “gasless” swap is not free",
        p: [
          "A gasless swap means the user's SOL balance is untouched, not that the network charged nothing. Someone — the dApp, a relayer, or a paymaster program funded by fees elsewhere — paid the base fee, priority fee and rent. Projects sponsor swaps to attract users who hold no SOL, or to remove the “need SOL for gas” step for newcomers.",
          "Sponsored transactions also change who carries risk. The sponsor pays for failed transactions too, and if the sponsor's fee payer account runs out of SOL the user's transaction fails before it starts. The user still has to check the instructions they are signing: the same signature authorises the swap whether someone else paid the fee."
        ],
        warn: "Do not treat a gasless prompt as a reason to skip the transaction review. A sponsored transaction can contain any instruction the user's signature permits — the sponsor paying the fee does not make the swap safe."
      }
    ],
    faq: [
      { q: "Can a dApp pay the fee without signing?", a: "No. On Solana the fee payer must be a signer, so the sponsor signs. That is why sponsored transactions show two signatures — the sponsor's and the user's." },
      { q: "Does the fee payer choose the priority fee?", a: "The transaction builder chooses the ComputeBudget instructions, so the sponsor building a sponsored transaction typically sets the priority fee. The fee payer pays whatever is in the transaction." },
      { q: "Is a gasless swap really free for me?", a: "Your SOL balance does not change, but an app may build the fee into its spread or another cost. Check the quote and the token amounts; the network fee is paid by someone." },
      { q: "Who pays rent for my new token account in a sponsored swap?", a: "The fee payer pays for any account created during the transaction, including the 754,475-lamport rent for a new associated token account. The rent stays in the account; the sponsor's balance is the one debited." }
    ],
    links: [
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "Base fee per signature", d: "The 5,000 lamports charged to the fee payer for every signature." },
      { h: "/qa/solana-jupiter-swap-insufficient-sol-rent.html", t: "Swap fails with insufficient SOL", d: "Why a wallet with no spare SOL fails a swap on rent and fees." },
      { h: "/qa/solana-swap-fee-more-than-base-fee.html", t: "Why a swap costs more than the base fee", d: "The full list of what the fee payer covers in a swap." }
    ]
  },

  {
    slug: "solana-lst-stake-pool-deposit-activation-epoch",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "Why does SOL deposited into a liquid staking pool take an epoch to earn?",
    shortQ: "A liquid staking pool turns your SOL into delegated stake, and Solana activates new stake only at the next epoch boundary — about two days and 432,000 slots later — so you receive the LST immediately but its staking rewards begin only once the stake is active",
    title: "Why LST Deposits Take an Epoch Before Earning Rewards | AutoCat",
    desc: "A liquid staking pool delegates your SOL to validators. Solana activates new stake at the next epoch boundary, about two days later, so rewards begin after activation though you get the LST at once.",
    keywords: "solana lst deposit activation epoch, jitosol deposit epoch, why does liquid staking take an epoch, solana epoch 432000, stake pool deposit wait, mSOL deposit rewards start, solana stake activation",
    lede: "When you deposit SOL into a stake pool you receive the liquid staking token straight away, at the pool's exchange rate. Behind the scenes the pool has put your SOL into one of its stake accounts. Solana does not let a new stake account earn from the moment it is delegated: stake activates at the next epoch boundary. Until then the SOL is in the pool but not yet earning, and the exchange rate only starts to reflect rewards after the stake is active.",
    short: [
      { b: "You get the LST immediately.", t: "The deposit transaction mints JitoSOL, mSOL or bSOL at the pool's exchange rate right away, so you can hold, sell or use it in DeFi at once." },
      { b: "The stake behind it activates at the boundary.", t: "Newly delegated stake becomes active at the start of the next epoch, about two days (432,000 slots). Rewards begin from the epoch in which it is active." },
      { b: "The exchange rate rises after rewards.", t: "Staking rewards are added to the pool at epoch boundaries. Until then the rate is driven by existing active stake, including the pool's reserve." }
    ],
    blocks: [
      {
        h: "What happens between deposit and first reward",
        table: {
          head: ["Moment", "What changed", "Are you earning?"],
          rows: [
            ["Deposit tx confirmed", "SOL is in the pool; LST minted at exchange rate", "Not from this SOL yet"],
            ["Next epoch boundary", "Stake delegated from your deposit becomes active", "Yes — this is the activation epoch"],
            ["End of that epoch", "Rewards for the epoch are distributed to the pool", "The exchange rate rises"],
            ["Later epoch boundaries", "Rewards compound into the exchange rate", "Yes — 1 LST is worth more SOL each epoch"]
          ]
        }
      },
      {
        h: "Checking activation and epoch timing",
        code: {
          lines: [
            "// current epoch and how far through it we are",
            "getEpochInfo => { epoch, slotIndex, slotsInEpoch, absoluteSlot }",
            "// mainnet slotsInEpoch = 432,000 (~2 days at 400ms slots)",
            "",
            "// a stake account's activation epoch",
            "getAccountInfo(stakeAccount, { encoding: \"jsonParsed\" })",
            "// -> stake.delegation.activationEpoch",
            "// active when current epoch >= activationEpoch (and not deactivating)",
            "",
            "// for stake pools, the pool's own stake accounts each show",
            "// their activationEpoch and validator; new deposits often land",
            "// in an existing account that is already active,",
            "// while the pool's reserve absorbs the difference"
          ]
        }
      },
      {
        h: "Why deposits still feel instant",
        p: [
          "Pools keep a small SOL reserve and existing active stake accounts. When you deposit, the pool can give you the LST immediately and use the reserve or rearrange existing stake, so the exchange rate stays smooth from block to block. Your deposit's own activation only matters for when new rewards start flowing to the pool.",
          "The same boundary applies to withdrawals: deactivating stake takes effect at the end of an epoch. That is why an epoch is the unit of time for almost everything in Solana staking — deposits, rewards and unstaking all move at 432,000-slot boundaries."
        ],
        note: "An LST's daily exchange-rate chart can look smooth while the underlying activation happens at boundaries. A deposit made just before a boundary waits almost no time; one made just after waits a full epoch."
      }
    ],
    faq: [
      { q: "Do I lose the first epoch of rewards?", a: "For the SOL you just deposited, the epoch in which it activates is the first it can earn. The pool's existing active stake continues earning and keeps the exchange rate moving for all LST holders." },
      { q: "Can I sell the LST while its stake is still activating?", a: "Yes. The token exists in your wallet from the deposit transaction; selling it on a DEX or depositing it as collateral does not depend on the underlying stake's activation state." },
      { q: "How long is an epoch exactly?", a: "432,000 slots. At the typical slot time of about 400 ms that is roughly two days; slot times vary, so the wall-clock length moves a little." },
      { q: "Why does the exchange rate rise at epoch boundaries?", a: "Validator rewards for the epoch are paid into the pool's stake accounts as the epoch ends. The pool's total lamports rise while the LST supply is unchanged, so each LST is worth more SOL." }
    ],
    links: [
      { h: "/qa/solana-staking-activation-epoch-not-showing.html", t: "Why new stake is not earning yet", d: "The activation-at-boundary rule for native stake accounts." },
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Why stake pool withdrawal waits", d: "The same epoch boundary on the way out of a pool." },
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "Why LSTs grow by exchange rate", d: "How rewards show up in each token's SOL value instead of your balance." }
    ]
  },
  {
    slug: "solana-jitosol-stake-pool-management-fee",
    group: "solana",
    date: "2026-12-21",
    tag: "JitoSOL · Fee",
    question: "What fee does the JitoSOL stake pool charge, and how is it taken?",
    shortQ: "JitoSOL's stake pool takes its fee out of staking rewards before they are added to the exchange rate — a management fee set in the stake pool account, plus validator commissions already deducted by each validator — so you never see a separate charge, you just receive slightly less reward",
    title: "JitoSOL Stake Pool Fee: How It Is Taken From Rewards | AutoCat",
    desc: "JitoSOL's stake pool fee is deducted from staking rewards before the exchange rate updates, alongside validator commissions. It is set on-chain in the stake pool account. How to check it.",
    keywords: "jitosol fee, jito stake pool fee, jitosol management fee, jito sol staking fee, where is jitosol fee taken, jito stake pool commission, jitosol reward fee",
    lede: "A liquid staking token does not send you a bill. The stake pool takes its fee from the rewards the pool earns, before the rewards are reflected in the exchange rate. The pool also has to pay the validators a commission on the rewards they produce. What reaches the exchange rate is gross staking rewards minus validator commissions minus the stake pool's own fee. Both fee settings live in the pool's on-chain account.",
    short: [
      { b: "Fees come out of rewards, not your balance.", t: "Your JitoSOL count never falls. The pool keeps a small share of each epoch's rewards and the exchange rate grows by the rest." },
      { b: "Two layers of fees.", t: "The validator's commission is taken first by the validator; the stake pool's management fee comes off what is left for the pool." },
      { b: "Check the on-chain fee, not a blog number.", t: "The management fee and any withdrawal or deposit fee are fields in the stake pool account. Read them with the stake-pool CLI or the stake pool account itself." }
    ],
    blocks: [
      {
        h: "Where the reward goes",
        table: {
          head: ["Step", "What happens", "Who gets it"],
          rows: [
            ["Validator produces rewards", "Inflation + priority + tips as stake rewards", "Gross reward"],
            ["Validator commission", "A percentage the validator keeps", "Validator"],
            ["Stake pool fee", "A small cut of the pool's rewards", "Stake pool manager (Jito)"],
            ["Rest of rewards", "Added to the pool's stake accounts", "All JitoSOL holders via exchange rate"]
          ]
        }
      },
      {
        h: "Reading the fee from the stake pool state",
        code: {
          lines: [
            "# the SPL stake-pool CLI prints the pool's state, including fee fields",
            "spl-stake-pool list -v <JITO_STAKE_POOL_ADDRESS>",
            "",
            "# fields to look for on the stake pool account:",
            "#   epoch_fee           fee for the current epoch",
            "#   next_epoch_fee      fee queued for the next epoch",
            "#   manager_fee_account where the pool fee is paid",
            "#   stake_deposit_fee / stake_withdrawal_fee (for stake-account flows)",
            "",
            "# fee is stored as numerator/denominator (basis points style),",
            "# e.g. 4/100 = 4% of rewards"
          ]
        }
      },
      {
        h: "How the fee affects what you earn",
        p: [
          "If a validator keeps 5% of rewards and the pool takes its own cut on top, the pool's net reward is lower than the headline staking APR. The exchange rate still rises every epoch — it just rises by the net figure. You can estimate the net yield from the change in the stake pool's exchange rate over an epoch or a month.",
          "A fee that sounds small on rewards compounds: over a year the difference between a 2% and a 5% pool fee is about 3% of your staking yield, which matters more on large balances. Compare the net exchange-rate growth of two LSTs over the same period rather than their advertised APRs."
        ],
        warn: "The validator commission and the pool fee are separate, and both change. A pool's advertised fee may not include the commission of the validators it delegates to; check the stake pool's validator list and their commissions too."
      }
    ],
    faq: [
      { q: "Does JitoSOL charge a fee when I deposit or withdraw?", a: "Stake pool state includes deposit and withdrawal fee fields for stake-account flows. For a simple SOL deposit the pool may charge nothing; check the pool's current fee fields before moving a large amount." },
      { q: "Is JitoSOL's fee higher than mSOL's?", a: "Each pool sets its own management fee and chooses validators with different commissions. Compare the net exchange-rate growth over the same period for a fair comparison rather than the headline fee alone." },
      { q: "Where does the pool fee go?", a: "To the pool manager's fee account recorded in the stake pool state. That is the operator's revenue for running the stake pool." },
      { q: "Can I avoid the stake pool fee by staking natively?", a: "Native stake avoids the pool fee but loses liquidity and the token you can use in DeFi, and you have to manage your own validator and unstaking. The pool fee is the cost of the liquid token and its delegation management." }
    ],
    links: [
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Why stake pool withdrawals wait", d: "The stake pool reserve and epoch boundary behind withdrawals." },
      { h: "/qa/solana-lst-validator-commission-yield.html", t: "Validator commission and LST yield", d: "How the commission layer is taken before the stake pool fee." },
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read an LST exchange rate on-chain", d: "Read the stake pool fields that show what the fee leaves for holders." }
    ]
  },
  {
    slug: "solana-jitosol-mev-tip-yield-share",
    group: "solana",
    date: "2026-12-21",
    tag: "JitoSOL · Yield",
    question: "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
    shortQ: "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to the stake pool — the tip share rises when network trading and bundling are busy and shrinks when they are quiet, so it is not a fixed percentage",
    title: "How Much of JitoSOL's Yield Comes From MEV Tips? | AutoCat",
    desc: "JitoSOL earns Solana staking inflation plus a variable share of Jito MEV tips routed to the stake pool. The tip portion rises with network activity and is not a fixed rate.",
    keywords: "jitosol mev yield, jito mev tips jitosol, jitosol apy mev, how does jitosol earn tips, jito tip router stakers, jitosol inflation vs mev, jito sol yield source",
    lede: "JitoSOL is a stake pool token first: most of its yield is the ordinary staking reward every Solana stake earns from inflation. On top of that, Jito operates the block engine and tip system that much of Solana's MEV activity flows through, and tips from bundles are routed so JitoSOL stakers share in them. How large that second part is depends entirely on how much MEV activity the network is doing and how Jito's distribution is configured.",
    short: [
      { b: "Inflation is the base layer.", t: "Every active SOL stake earns the network's staking inflation. That is the larger, steadier part of JitoSOL's yield." },
      { b: "Tips are variable MEV income.", t: "A share of Jito MEV tips is routed to the stake pool. Busy markets add more; quiet periods add less." },
      { b: "Measure it, do not guess it.", t: "Compare JitoSOL's exchange-rate growth over a month with a plain stake or another LST over the same period — the difference is the tip contribution after fees." }
    ],
    blocks: [
      {
        h: "The two yield sources",
        table: {
          head: ["Source", "Driver", "Behaviour"],
          rows: [
            ["Staking inflation", "Network inflation schedule and total active stake", "Steady, slowly declining over years"],
            ["Priority fees on stake", "Ordinary transaction fees in the blocks a validator produces", "Moderate, tracks network activity"],
            ["Jito MEV tips", "Bundle tips routed to the stake pool", "Variable — spikes in busy markets, small in quiet ones"],
            ["After fees", "Minus validator commissions and pool fee", "The net is what lifts the exchange rate"]
          ]
        }
      },
      {
        h: "Measuring the tip contribution",
        code: {
          lines: [
            "// exchange rate at two dates (SOL per LST, before fees they are the pool's total)",
            "rate_t1 = poolTotalLamports_t1 / poolTokenSupply_t1;",
            "rate_t2 = poolTotalLamports_t2 / poolTokenSupply_t2;",
            "yield_period = rate_t2 / rate_t1 - 1;",
            "",
            "// annualise roughly:",
            "apr = yield_period * 365 / days;",
            "",
            "// compare with a plain native stake over the same period",
            "//   (or with another LST): difference ~ MEV tip contribution",
            "//   minus fee differences"
          ]
        }
      },
      {
        h: "Why the share is not fixed",
        p: [
          "A high-MEV month can push the tip contribution up noticeably; a quiet month can shrink it to a small addition. Jito's own validator share, the tip distribution configuration and routing to the stake pool can also change the share over time, so a number you read in an article is a snapshot, not a promise.",
          "For a staker, that is the trade-off of choosing a MEV-boosted LST: the extra yield tracks network activity and comes with governance changes you do not control. A plain stake earns the baseline inflation with no protocol-layer variable."
        ],
        note: "A JitoSOL APY figure that looks much higher than the network staking rate usually includes an estimate of tips at recent activity levels. It can fall without any change in your position."
      }
    ],
    faq: [
      { q: "Does JitoSOL always beat a plain native stake?", a: "It aims to add MEV tips and liquidity on top of inflation, minus fees. Over long periods the tip contribution has been a small positive addition, but it varies and the pool fee and commissions reduce it." },
      { q: "Are Jito tips paid to JitoSOL holders or to Jito the company?", a: "Jito routes tips so the stake pool shares in them; the pool manager also takes its fee. The split is configured by Jito and can change." },
      { q: "Where can I see JitoSOL's current APY?", a: "Jito's app and most staking dashboards show an estimate based on recent exchange-rate growth. Treat it like a rolling average, not a fixed yield." },
      { q: "Does MEV income make JitoSOL riskier?", a: "The staking risk is the same as SOL staking plus operator risk. The extra yield depends on Jito's MEV system and governance, which is an added layer compared with plain staking." }
    ],
    links: [
      { h: "/qa/solana-jitosol-stake-pool-management-fee.html", t: "JitoSOL stake pool fee", d: "How the pool fee is taken out of rewards before the exchange rate moves." },
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read the exchange rate", d: "Measure exchange-rate growth yourself over a period." },
      { h: "/qa/solana-lst-validator-commission-yield.html", t: "Validator commission and yield", d: "The commission layer deducted before the pool's yield reaches holders." }
    ]
  },
  {
    slug: "solana-jitosol-buy-dex-vs-deposit-stake-pool",
    group: "solana",
    date: "2026-12-21",
    tag: "JitoSOL · Buy",
    question: "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
    shortQ: "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a discount below the exchange rate — compare the DEX quote with the stake pool's exchange rate after fee and price impact before choosing",
    title: "Buy JitoSOL on a DEX or Mint via the Stake Pool? | AutoCat",
    desc: "Minting JitoSOL via Jito's stake pool gives the exact exchange rate. A DEX can be cheaper if JitoSOL trades at a discount. Compare the quote, the exchange rate and price impact.",
    keywords: "buy jitosol dex or stake pool, jitosol mint vs buy, jitosol discount premium, jitosol exchange rate buy, where to buy jitosol, jito stake pool deposit, jitosol price impact",
    lede: "There are two ways to get JitoSOL: deposit SOL into Jito's stake pool and receive JitoSOL at the pool's exchange rate, or swap SOL for JitoSOL on a DEX. Minting is always at the exact rate with no price impact. A DEX trade can be better or worse depending on whether JitoSOL is trading at a premium or a discount to that rate, and on the pool's fee and depth.",
    short: [
      { b: "Stake pool gives the exact rate.", t: "Depositing SOL mints JitoSOL at the pool's exchange rate — no spread, no slippage. The stake activation wait does not change how much you receive." },
      { b: "A DEX discount is a cheaper entry.", t: "If JitoSOL trades below its exchange rate on a DEX, buying there gets you more JitoSOL per SOL than minting — the discount is paid to you." },
      { b: "A DEX premium is not worth it.", t: "If JitoSOL trades above its exchange rate, the DEX quote costs more than the stake pool. Mint instead." }
    ],
    blocks: [
      {
        h: "Comparing the two paths",
        table: {
          head: ["Path", "You pay", "You get", "Best when"],
          rows: [
            ["Stake pool deposit", "SOL, at the exchange rate", "SOL ÷ rate JitoSOL", "Always available; no price impact"],
            ["DEX buy (SOL/JitoSOL)", "SOL + pool fee + price impact", "At the market price", "JitoSOL trades at a discount; small size"],
            ["DEX buy on another pair", "SOL → USDC → JitoSOL", "Two legs of fees and impact", "Rarely better than the direct SOL pair"]
          ]
        }
      },
      {
        h: "The comparison in numbers",
        code: {
          lines: [
            "// stake pool exchange rate: 1 JitoSOL = 1.12 SOL",
            "// with 10 SOL:",
            "minted = 10 / 1.12 = 8.9286 JitoSOL",
            "",
            "// DEX quote: 1 JitoSOL = 1.105 SOL (a ~1.3% discount)",
            "bought = 10 / 1.105 = 9.0498 JitoSOL",
            "// -> the DEX gives ~1.3% more JitoSOL: buy on the DEX",
            "",
            "// if DEX quote is 1.13 SOL (premium), you get 8.850 JitoSOL",
            "// -> mint through the stake pool instead"
          ]
        }
      },
      {
        h: "Why a discount or premium exists",
        p: [
          "JitoSOL's exchange rate is fixed by the pool's total stake and supply; its DEX price is set by supply and demand. When many holders sell JitoSOL into the pool for SOL, the DEX price can dip a little below the rate. When buyers want JitoSOL for a lending position or a farm, it can trade slightly above.",
          "The gap is usually small — a fraction of a percent on deep pools — and closes as arbitrageurs mint into the stake pool and sell on the DEX, or buy on the DEX and redeem. For large amounts, price impact on the DEX makes the stake pool the cheaper route even at a small discount."
        ],
        warn: "A discount on a small DEX pool can be a sign that the pool is not the real JitoSOL market or that the token is a copycat. Verify the mint before chasing a suspiciously large discount."
      }
    ],
    faq: [
      { q: "Is it faster to buy JitoSOL on a DEX?", a: "Yes — a swap settles in a slot. A stake pool deposit also gives you JitoSOL in the same transaction, but the underlying stake takes an epoch to start earning; the token itself is in your wallet right away either way." },
      { q: "Is buying JitoSOL on a DEX at a discount free money?", a: "Mostly the discount is a small market gap that closes. For a large trade, price impact and fees can exceed the discount. Treat the difference as normal market pricing, not an arbitrage. " },
      { q: "Does the stake pool deposit have a fee?", a: "Check the stake pool's deposit fee field. For SOL deposits it is often zero, in which case minting costs no spread at all compared with a DEX fee." },
      { q: "Does buying JitoSOL give me the MEV yield immediately?", a: "Yes. JitoSOL's yield is in its exchange rate, which applies to every token regardless of how you got it. Buying at a discount just means you paid less SOL per token." }
    ],
    links: [
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "Why JitoSOL grows by exchange rate", d: "How each token becomes worth more SOL without your balance changing." },
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read the exchange rate on-chain", d: "Compare a DEX price with the pool's real redemption rate." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "Why a DEX quote can differ from the stake pool rate." }
    ]
  },
  {
    slug: "solana-jitosol-collateral-kamino-liquidation",
    group: "solana",
    date: "2026-12-21",
    tag: "JitoSOL · Collateral",
    question: "Can I borrow against JitoSOL on Kamino, and how does liquidation work?",
    shortQ: "Yes — JitoSOL is accepted as collateral on Kamino Lend, where you can borrow up to the reserve's loan-to-value limit and keep the position healthy, and it is liquidated if the health factor drops below 1 from a JitoSOL price drop, a SOL borrow-rate spike or a depeg risk",
    title: "Borrowing Against JitoSOL on Kamino: Collateral and Liquidation | AutoCat",
    desc: "Kamino Lend accepts JitoSOL as collateral. You can borrow up to the reserve's LTV, with liquidation triggered when the health factor falls under 1. Risks and a worked example inside.",
    keywords: "jitoSOL kamino collateral, borrow against jitosol, kamino lend jitosol ltv, jitosol liquidation, kamino health factor, solana lst collateral borrowing, borrow sol against jitosol",
    lede: "Kamino Lend is a lending market on Solana: you supply JitoSOL as collateral and borrow SOL, USDC or another asset against it. You do not sell the JitoSOL, so it keeps earning its staking yield, while you pay the borrow rate on what you took out. The risk is liquidation: if the value of your collateral falls relative to your debt — because JitoSOL's price drops, SOL rises or the borrow rate eats into your equity — Kamino can sell collateral to repay the loan.",
    short: [
      { b: "JitoSOL is accepted collateral.", t: "Kamino lists JitoSOL as a collateral asset in its main market, with its own maximum loan-to-value and liquidation threshold shown on the reserve page." },
      { b: "Health factor below 1 means liquidation.", t: "Health = collateral value × liquidation threshold ÷ debt value. Under 1, anyone can repay part of the debt and take the collateral with a penalty." },
      { b: "Two ways to get liquidated.", t: "A fall in JitoSOL's USD price (or a depeg against SOL) lowers collateral value; a spike in the borrow APY can also erode the position over time if nothing is repaid." }
    ],
    blocks: [
      {
        h: "A worked position",
        p: [
          "Deposit $10,000 of JitoSOL, borrow $6,000 of USDC. The liquidation threshold for the JitoSOL reserve might be around 75–80% — the reserve page shows the exact number. The health factor is collateral × threshold ÷ debt."
        ],
        table: {
          head: ["Event", "Collateral value", "Threshold", "Health factor", "Status"],
          rows: [
            ["Open: $10,000 JitoSOL, $6,000 debt", "$10,000", "75%", "$7,500 / $6,000 = 1.25", "Healthy"],
            ["JitoSOL price drops 10% to $9,000", "$9,000", "75%", "$6,750 / $6,000 = 1.125", "Still healthy, closer"],
            ["JitoSOL drops 20% to $8,000", "$8,000", "75%", "$6,000 / $6,000 = 1.00", "At the edge"],
            ["JitoSOL drops 25% to $7,500", "$7,500", "75%", "$5,625 / $6,000 = 0.94", "Liquidatable"]
          ]
        }
      },
      {
        h: "The health factor formula",
        code: {
          lines: [
            "// Kamino-style health:",
            "health = sum(collateral_i * price_i * liquidationThreshold_i) / totalDebtValue;",
            "",
            "// example above:",
            "collateralUsd = 10000, lt = 0.75, debt = 6000",
            "health = (10000 * 0.75) / 6000 = 1.25",
            "",
            "// safe max debt at the given threshold:",
            "maxDebt = collateralUsd * lt;",
            "// keeping health >= 1.5 as a buffer:",
            "recommendedDebt = collateralUsd * lt / 1.5;"
          ]
        }
      },
      {
        h: "Why borrow against JitoSOL and what can go wrong",
        p: [
          "Borrowing lets you keep JitoSOL's yield and price exposure while getting liquidity for another trade — the basis of LST looping (supply LST, borrow SOL, buy more LST). The cost is the borrow APY, and the risk is that the collateral falls faster than the yield covers.",
          "JitoSOL is usually close to its exchange rate against SOL, but its USD price moves with SOL. A 20–30% drop in SOL is a 20–30% drop in JitoSOL's USD value, which can cut the health factor from 1.25 to below 1 if the debt is close to the limit. A temporary depeg of JitoSOL against SOL on thin DEX pools is a second, smaller risk."
        ],
        warn: "Keep a buffer. A position at health 1.05 has almost no room for a normal SOL move; a position at 1.5 can absorb a large swing. Kamino's liquidation penalty and partial repayment are taken from your collateral when the health falls below 1."
      }
    ],
    faq: [
      { q: "What is the LTV for JitoSOL on Kamino?", a: "It is set per reserve and changes with Kamino's risk parameters. The reserve page shows the maximum loan-to-value and the liquidation threshold — use the live number, not a figure from an article." },
      { q: "Does JitoSOL still earn staking yield while it is collateral?", a: "Yes. The token is in your Kamino obligation, and its exchange rate keeps growing. Your collateral value rises with JitoSOL's SOL value, minus any SOL price move." },
      { q: "What happens when I get liquidated?", a: "A liquidator repays part of your debt and receives collateral at a discount set by the protocol. Your debt goes down, your collateral goes down, and you pay a liquidation penalty. In a fast move you can lose a large share of the collateral." },
      { q: "Can I avoid liquidation by adding more collateral?", a: "Yes. Supplying more JitoSOL or repaying part of the debt raises the health factor. Do it before the health gets near 1 — during a sharp move the transaction may not land in time." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Kamino Lend withdraw error", d: "Why a withdrawal can fail when the market's liquidity is lent out." },
      { h: "/qa/solana-lst-looping-leverage-liquidation.html", t: "Looping an LST for leverage", d: "How the borrow-LST-repeat strategy multiplies both yield and liquidation risk." },
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "How JitoSOL's SOL value grows", d: "Why the collateral's SOL value rises while its USD price follows SOL." }
    ]
  },
  {
    slug: "solana-marinade-instant-unstake-vs-delayed-fee",
    group: "solana",
    date: "2026-12-21",
    tag: "Marinade · Unstake",
    question: "What is the difference between Marinade's instant unstake and delayed unstake?",
    shortQ: "Instant unstake swaps your mSOL for SOL immediately out of Marinade's liquidity reserve and charges a small fee for the speed, while delayed unstake deactivates real stake for no speed fee but the SOL arrives only after the epoch boundary — usually one to two epochs",
    title: "Marinade: Instant Unstake vs Delayed Unstake Fees and Wait | AutoCat",
    desc: "Marinade instant unstake pays SOL right away from the liquidity reserve and charges a fee. Delayed unstake waits one to two epochs for stake deactivation and pays at the exchange rate.",
    keywords: "marinade instant unstake fee, marinade delayed unstake, msol instant vs delayed, marinade unstake time, msol to sol instantly, marinade unstake fee percent, marinade liquidity reserve",
    lede: "Marinade gives mSOL holders two exits. <i>Instant unstake</i> uses the protocol's own SOL liquidity pool: you get SOL in the same transaction, and the pool charges a fee for the convenience that is quoted at the moment you unstake. <i>Delayed unstake</i> takes the long route: a slice of the stake is deactivated and settles at the epoch boundary, and you claim SOL once it is ready — no speed fee, but one to two epochs of waiting.",
    short: [
      { b: "Instant is a swap out of the reserve.", t: "The liquidity pool pays you SOL on the spot. The fee depends on the pool's current balance and is shown next to the quote before you confirm." },
      { b: "Delayed waits for the epoch.", t: "Stake is deactivated and the SOL becomes claimable at the epoch boundary, typically one to two epochs — around two to three days." },
      { b: "The instant fee is the price of time.", t: "If you are not in a hurry, delayed unstake gets the full exchange rate. If you need SOL now, compare the instant fee with selling mSOL on a DEX." }
    ],
    blocks: [
      {
        h: "Instant against delayed",
        table: {
          head: ["Feature", "Instant unstake", "Delayed unstake"],
          rows: [
            ["When you get SOL", "Same transaction", "After epoch boundary, then claim"],
            ["Cost", "Small fee quoted live (depends on reserve balance)", "No speed fee; settles at the exchange rate"],
            ["Limit", "Only up to the SOL available in the liquidity reserve", "Any amount, queue settles at epoch end"],
            ["Best for", "Urgent exits, small amounts", "Planned exits where waiting is fine"]
          ]
        }
      },
      {
        h: "Reading the fee before committing",
        code: {
          lines: [
            "// on Marinade's unstake page, both quotes appear:",
            "//   Instant unstake: <SOL out> for <mSOL in>  (fee shown as %)",
            "//   Delayed unstake: <SOL at exchange rate>, ready ~1-2 epochs",
            "",
            "// compare three exits for the same mSOL:",
            "1. instant unstake: exchange rate minus the instant fee",
            "2. delayed unstake: full exchange rate, wait 1-2 epochs",
            "3. sell on a DEX: market price minus pool fee and price impact",
            "",
            "// pick the highest net SOL among the three"
          ]
        }
      },
      {
        h: "Why the instant fee moves",
        p: [
          "The instant exit is paid from a finite SOL reserve held by the liquidity pool. When the pool is well supplied, the fee is small; when many holders exit at once and the reserve gets thin, the fee rises to protect the pool and the instant option may be capped.",
          "A DEX sale is the other instant route: the mSOL/SOL market price can be slightly below the exchange rate during a rush. Compare the DEX quote with the instant unstake quote — both are “now” prices, and the better one is whichever leaves you more SOL after fees."
        ],
        warn: "The exchange rate of mSOL keeps growing every epoch. A “delayed unstake at the exchange rate” means you are paid the rate when the stake settles, not a fixed number you saw earlier — check the estimate the interface gives."
      }
    ],
    faq: [
      { q: "How long does Marinade delayed unstake take?", a: "Usually one to two epochs — about two to three days on mainnet, depending on the deactivation and epoch boundaries. The ticket becomes claimable after the stake deactivates." },
      { q: "Is instant unstake always more expensive?", a: "It depends on the liquidity reserve. The fee is small when the reserve is full and can rise when it is thin. Compare it with the DEX price of mSOL before using it." },
      { q: "Where is my SOL after the delayed unstake?", a: "It sits as a claimable ticket in Marinade's interface until you press claim. It is not sent automatically; if you do not claim, it waits for you." },
      { q: "Can I sell mSOL on a DEX instead of unstaking?", a: "Yes. Selling on a DEX is immediate, but the market price can be below the exchange rate and the swap pays pool fees. Compare all three routes." }
    ],
    links: [
      { h: "/qa/solana-marinade-msol-delayed-unstake.html", t: "Why mSOL unstake takes days", d: "Where your SOL sits during a delayed unstake and when the ticket is claimable." },
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Stake pool withdrawal delay", d: "Why any stake pool can only pay instantly up to its reserve." },
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "How mSOL's SOL value grows", d: "Why the exchange rate rises while your token balance stays fixed." }
    ]
  },
  {
    slug: "solana-blazestake-bsol-validator-selection",
    group: "solana",
    date: "2026-12-21",
    tag: "bSOL · Staking",
    question: "What is bSOL, and how does BlazeStake choose validators?",
    shortQ: "bSOL is the liquid staking token of BlazeStake (SolBlaze), a stake pool on Solana that delegates SOL across a set of validators picked and managed by the stake pool — the pool splits stake among them and charges its fee from rewards, while bSOL grows in SOL value as rewards accrue",
    title: "What Is bSOL and How Does BlazeStake Pick Validators? | AutoCat",
    desc: "bSOL is SolBlaze's liquid staking token. BlazeStake spreads deposits across a managed validator set and takes fees from rewards. How bSOL grows and where it is used in DeFi.",
    keywords: "what is bsol, blazestake validator selection, solblaze bsol, bsol liquid staking, blaze stake solana, bsol exchange rate, bsol vs jitosol",
    lede: "<b>bSOL</b> is the stake pool token issued by <b>BlazeStake</b> (now branded SolBlaze). When you deposit SOL, the stake pool delegates it to a curated set of Solana validators instead of a single one, and mints bSOL at the pool's exchange rate. The spread across validators is the pool's job: it selects who receives stake, monitors performance and commission, and rebalances over time. bSOL's exchange rate rises as staking rewards accrue, like other exchange-rate LSTs.",
    short: [
      { b: "bSOL is a stake pool share.", t: "It represents SOL delegated through BlazeStake's stake pool. 1 bSOL redeems for more than 1 SOL as rewards accrue." },
      { b: "Stake is spread across validators.", t: "Instead of one validator, the pool delegates across its validator set, reducing the impact of a single validator's poor performance or commission." },
      { b: "The operator manages the set.", t: "BlazeStake/SolBlaze chooses and rebalances the validators and takes a pool fee. Check the pool's current validator list and commission on its site." }
    ],
    blocks: [
      {
        h: "How a deposit becomes bSOL",
        table: {
          head: ["Step", "What happens", "What you see"],
          rows: [
            ["Deposit SOL", "Stake pool takes SOL at the exchange rate", "bSOL minted in your wallet"],
            ["Delegation", "Pool assigns stake to validators in its set", "bSOL exchange rate unchanged at first"],
            ["Rewards", "Validators earn inflation and fees; pool and validator fees deducted", "bSOL exchange rate grows each epoch"],
            ["Exit", "Unstake through the pool or sell bSOL on a DEX", "SOL after instant buffer or epoch wait, or market price"]
          ]
        }
      },
      {
        h: "What to check about the validator set",
        code: {
          lines: [
            "// on the SolBlaze/BlazeStake site, the stake pool page shows:",
            "//   total staked SOL, bSOL supply and exchange rate",
            "//   validator list with stake share and commission",
            "//   pool fee and management details",
            "",
            "// on-chain, the stake pool account points to a validator list account;",
            "// each validator entry has a vote account and a stake share",
            "// -> you can verify who holds the stake with a stake-pool list command",
            "spl-stake-pool list <BLAZESTAKE_POOL_ADDRESS>"
          ]
        }
      },
      {
        h: "Where bSOL is used and the risks",
        p: [
          "bSOL is accepted in several Solana DeFi venues — DEX pools, lending markets and vaults — which is the point of a liquid staking token: you keep the staking exposure while the token sits in another position. Liquidity for bSOL is thinner than for JitoSOL, so a large DEX sale moves its price more.",
          "The risks are the same family as other LSTs: validator underperformance, operator risk in the stake pool program, smart-contract risk in the DeFi venues that accept it, and a market price that can trade at a discount to the exchange rate when holders sell."
        ],
        warn: "Before using bSOL as collateral or in a farm, check the specific venue's oracle and liquidation parameters — an LST's price in a lending market is not always its exchange rate."
      }
    ],
    faq: [
      { q: "Is BlazeStake the same as SolBlaze?", a: "Yes. BlazeStake is the staking product and SolBlaze is the brand and governance token associated with it. bSOL is the stake pool token the pool mints." },
      { q: "How is bSOL different from JitoSOL?", a: "Both are stake pool LSTs whose exchange rate grows with rewards. They differ in operator, validator set, fee structure, MEV tip routing and DeFi liquidity — JitoSOL includes Jito's MEV tips and has deeper markets." },
      { q: "Does bSOL have a governance token?", a: "SolBlaze has the BLZE token associated with its ecosystem. Holding bSOL earns staking rewards; BLZE-related rewards or governance are separate and depend on the project's current program." },
      { q: "What happens if one validator in the set underperforms?", a: "The pool's stake to that validator earns less, slightly reducing the overall yield. Because stake is spread across many validators, one underperformer is a small drag rather than a total loss." }
    ],
    links: [
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read bSOL's exchange rate on-chain", d: "Use the stake pool totals and supply to check bSOL's SOL value." },
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "Why bSOL grows by exchange rate", d: "How staking rewards raise the SOL value of a fixed token balance." },
      { h: "/qa/solana-lst-validator-commission-yield.html", t: "Validator commission and LST yield", d: "How the commissions in the validator set shape bSOL's net yield." }
    ]
  },
  {
    slug: "solana-sanctum-infinity-price-calculation",
    group: "solana",
    date: "2026-12-21",
    tag: "Sanctum · INF",
    question: "How is Sanctum's INF price calculated across the LSTs it holds?",
    shortQ: "INF is priced by the net asset value of Sanctum's Infinity pool: every LST in its reserves is valued at its own SOL exchange rate, the values are summed, and that total is divided by the INF supply — so INF's SOL price rises as the basket accrues staking rewards",
    title: "How Sanctum INF Price Is Calculated (NAV of the LST Basket) | AutoCat",
    desc: "Sanctum Infinity (INF) is priced at the NAV of its reserve basket: each LST valued by its SOL exchange rate, summed and divided by INF supply. Formula, example and how to read it.",
    keywords: "sanctum inf price, sanctum infinity nav, how is inf priced, sanctum lst basket, inf exchange rate, sanctum infinity pool, inf sol price calculation",
    lede: "Sanctum's Infinity pool holds a basket of Solana liquid staking tokens. Its token, <b>INF</b>, represents a share of that basket. Unlike an ordinary LST tied to one validator set, INF's value is the combined value of many LSTs. The price is a net asset value: for each LST in the pool, take the amount held times that LST's SOL exchange rate, sum across the basket, and divide by the INF supply.",
    short: [
      { b: "NAV of the basket.", t: "INF's price in SOL = total value of all LSTs in the reserves at their exchange rates ÷ INF supply." },
      { b: "Each LST is valued at its own rate.", t: "A reserve of JitoSOL is worth its exchange rate in SOL, an mSOL reserve its own rate, and so on — not the DEX price of each token." },
      { b: "Rewards lift the price.", t: "As the basket's LSTs accrue staking rewards, their exchange rates rise and so does INF's SOL value — without changing your INF balance." }
    ],
    blocks: [
      {
        h: "The NAV formula",
        code: {
          lines: [
            "// reserve i holds amount_i of LST i, with SOL exchange rate rate_i",
            "navSol = sum(amount_i * rate_i);",
            "infPriceSol = navSol / infSupply;",
            "",
            "// example (illustrative numbers):",
            "// reserves: 10,000 JitoSOL at 1.12 SOL = 11,200 SOL",
            "//            5,000 mSOL at 1.20 SOL  =  6,000 SOL",
            "//            4,000 other LST at 1.05 =  4,200 SOL",
            "// nav = 21,400 SOL; INF supply 20,000 -> 1 INF = 1.07 SOL"
          ]
        }
      },
      {
        h: "Where INF price comes from and how it differs from an LST",
        table: {
          head: ["Token", "Backed by", "Price driver", "Earns"],
          rows: [
            ["JitoSOL / mSOL / bSOL", "One stake pool's stake", "That pool's exchange rate", "That pool's staking rewards and tips"],
            ["INF", "A basket of many LSTs", "Weighted NAV of the basket", "The rewards of every LST held"],
            ["A DEX pool of LSTs", "A pair of tokens", "Supply and demand in the pool", "Pool swap fees only"]
          ]
        }
      },
      {
        h: "Why INF can trade away from NAV",
        p: [
          "NAV is the redemption value of the basket; the market price can differ slightly. Sanctum's swap routes sell INF into its own pool or DEXs, where fees and the reserve mix move the quoted price a little below or above NAV. The price returns toward NAV as arbitrageurs redeem or mint.",
          "If a particular LST in the basket has a problem — a depeg or an unstake backlog — INF's NAV carries a share of that problem. The basket is diversified across many LSTs, but it is not immune to one asset's trouble."
        ],
        note: "Sanctum also has a reserve/base pool that holds SOL and LSTs for swaps. Check the Sanctum app or its API for the live NAV; the formula is the same, only the reserve amounts and rates change."
      }
    ],
    faq: [
      { q: "Is INF the same as an LST?", a: "It is a liquid staking token in the sense that you can swap it and earn staking rewards, but its backing is a basket of LSTs rather than one validator set. Its price is a NAV across those LSTs." },
      { q: "Does INF's price rise every epoch like JitoSOL?", a: "Yes, on average, because the LSTs in the basket accrue rewards each epoch. The exact move depends on the mix of LSTs and their exchange rates." },
      { q: "Can I redeem INF for its NAV in SOL?", a: "You redeem INF through Sanctum's swap routes, usually into an LST or SOL, at the pool's quoted price. It may be slightly below NAV because of fees and reserve mix." },
      { q: "How do I check the live INF price?", a: "The Sanctum app shows the pool's NAV and INF exchange rate, and an aggregator quote for INF/SOL shows the market price. Compare the two to see whether INF is at a discount." }
    ],
    links: [
      { h: "/qa/solana-sanctum-lst-price-depeg.html", t: "Why a Sanctum LST is worth less than SOL", d: "How market discounts and instant unstake fees move an LST off its NAV." },
      { h: "/qa/solana-sanctum-redeem-inf-to-lst.html", t: "Redeem INF for a specific LST", d: "How swapping out of INF works and when it waits on reserves." },
      { h: "/qa/solana-sanctum-lst-infinity-swap.html", t: "Why an INF swap can be slow", d: "Reserve limits and unstake paths behind an INF withdrawal." }
    ]
  },
  {
    slug: "solana-sanctum-redeem-inf-to-lst",
    group: "solana",
    date: "2026-12-21",
    tag: "Sanctum · INF",
    question: "How do I redeem INF for a specific LST like JitoSOL or mSOL?",
    shortQ: "Swap INF into the LST you want through Sanctum's swap interface — the router draws from the Infinity pool's reserves or another DEX pool — then if you need SOL rather than the LST, unstake that LST through its own issuer and wait for the epoch boundary",
    title: "How to Redeem Sanctum INF for JitoSOL, mSOL or SOL | AutoCat",
    desc: "Sanctum lets you swap INF for a specific LST from the Infinity pool's reserves or via a DEX route. Getting SOL instead means unstaking the LST through its issuer.",
    keywords: "sanctum swap inf to jitosol, redeem inf for lst, inf to msol, sanctum inf to sol, how to withdraw inf, sanctum swap lst, unstake inf",
    lede: "INF is a share of Sanctum's multi-LST basket, so redeeming it means swapping for the asset you actually want. Sanctum's router finds the best path — directly out of the Infinity pool's reserve of that LST, or through a DEX pool that holds it. If your destination is SOL, you then convert the LST through its own issuer: instant from a liquidity buffer or delayed through an epoch.",
    short: [
      { b: "Choose the LST first.", t: "Pick JitoSOL, mSOL, bSOL or another supported LST in Sanctum's swap. INF is swapped for that token at the router's best path." },
      { b: "The pool reserve may limit the direct route.", t: "If Infinity does not hold enough of the LST you want, the router uses a DEX pool and the price includes that pool's fee and price impact." },
      { b: "SOL is two steps.", t: "Swap INF → an LST, then unstake that LST for SOL through its issuer — instant with a fee or delayed until the epoch boundary." }
    ],
    blocks: [
      {
        h: "The paths to SOL or an LST",
        table: {
          head: ["You want", "Route", "Cost", "Wait"],
          rows: [
            ["JitoSOL or mSOL", "INF → LST through Sanctum's router (Infinity reserve or DEX)", "Pool fee, small price impact", "Immediate"],
            ["SOL (fast)", "INF → LST → instant unstake of that LST", "Sanctum fee + the LST's instant fee", "Minutes"],
            ["SOL (cheapest wait)", "INF → LST → delayed unstake", "No instant fee", "1–2 epochs"],
            ["Another LST directly", "INF → LST swap", "Pool fee and impact", "Immediate"]
          ]
        }
      },
      {
        h: "Checking the route and price",
        code: {
          lines: [
            "// in Sanctum's app, INF -> <target LST> quotes:",
            "//   - the pool it draws from (Infinity reserve or DEX)",
            "//   - the amount out and the fee/slippage",
            "",
            "// a large redemption can be split or routed via a DEX if the",
            "// Infinity reserve of that LST is thin; check the quote's",
            "// price impact before confirming",
            "",
            "// to go on to SOL:",
            "//   use the LST issuer's unstake page (Jito, Marinade, SolBlaze)",
            "//   instant if the buffer covers you, otherwise a delayed ticket"
          ]
        }
      },
      {
        h: "Why a redemption can take longer or cost more",
        p: [
          "The Infinity pool holds finite amounts of each LST. A small redemption into a common LST is usually a direct pool swap. A large one or a long-tail LST may route through a DEX pool, paying that pool's fee and moving its price — which is why the quoted amount can be less than NAV.",
          "Going all the way to SOL adds the LST issuer's unstake process. Instant unstake depends on the issuer's liquidity reserve and charges a fee; delayed unstake waits for the epoch boundary. Plan for the extra step if you need SOL rather than the LST."
        ],
        warn: "Verify the LST you are swapping into is the real mint before you confirm. A token with a similar name in a search result can look like JitoSOL or mSOL on Sanctum's UI only if you paste the wrong address."
      }
    ],
    faq: [
      { q: "Can I redeem INF straight to SOL in one transaction?", a: "Sanctum's swap can route INF to SOL through a DEX or its pool in some routes. Otherwise you swap INF to an LST and unstake that LST; the delayed route takes an epoch." },
      { q: "Why is the INF → JitoSOL quote less than the NAV?", a: "Fees, price impact and the reserve mix. The Infinity pool's NAV is the basket's value; the quoted swap price is what the route can pay after costs." },
      { q: "Is there a minimum or maximum to redeem?", a: "There may be minimum amounts or reserve limits for a specific LST. The quote shows the available route; for a large redemption check whether it splits across pools." },
      { q: "Does redeeming INF give me the best LST yield?", a: "No. You get the LST you choose. To keep earning from the basket, keep INF; if you want a specific LST's yield or use, swap into that token." }
    ],
    links: [
      { h: "/qa/solana-sanctum-infinity-price-calculation.html", t: "How INF's price is calculated", d: "The NAV formula behind the quote." },
      { h: "/qa/solana-sanctum-lst-price-depeg.html", t: "Why a Sanctum LST is worth less than SOL", d: "Instant unstake fees and market discounts on LSTs." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Unstake deactivation epoch", d: "Why unstaked SOL arrives only after the epoch boundary." }
    ]
  },
  {
    slug: "solana-lst-mint-address-verify-real",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "How do I verify the real JitoSOL, mSOL or bSOL mint address?",
    shortQ: "Do not trust a token's name or symbol — get the mint address from the stake pool's own on-chain state: the stake pool account's pool_mint field is the real LST mint, so compare that address with the token in your wallet and with the project's official app",
    title: "How to Verify the Real JitoSOL, mSOL or bSOL Mint | AutoCat",
    desc: "Anyone can mint a token called JitoSOL. The real LST mint is the pool_mint recorded in the official stake pool account on-chain. Compare that address with your wallet before buying.",
    keywords: "jitosol mint address, msol mint address, bsol mint address, verify lst token, fake jitosol token, solana lst contract address, stake pool pool mint, real jitosol coin",
    lede: "Solana tokens can be created by anyone with a name and symbol they choose. A copycat can call itself “JitoSOL” and list a pool on a small DEX. The address is what matters, and there is a strong source for it: every SPL stake pool account stores a <code>pool_mint</code> field, the mint of the liquid staking token it issues. If the token in your wallet matches the pool_mint of the official stake pool account, it is the real one.",
    short: [
      { b: "Names and symbols are not identity.", t: "Anyone can create a token called JitoSOL or mSOL. Only the mint address distinguishes the real LST from a copycat." },
      { b: "Read pool_mint from the stake pool.", t: "The official stake pool account holds the mint address of the LST it issues. Reading it from the chain is the strongest verification." },
      { b: "Cross-check the official app.", t: "The project's site and app also show the mint. If the on-chain pool_mint and the app agree, you have the right token." }
    ],
    blocks: [
      {
        h: "The on-chain check",
        code: {
          lines: [
            "// 1. take the official stake pool address from the project's docs/site",
            "//    (for JitoSOL, Marinade mSOL, SolBlaze bSOL)",
            "",
            "// 2. read the stake pool account with the stake-pool CLI:",
            "spl-stake-pool list -v <STAKE_POOL_ADDRESS>",
            "// the output names the pool mint, total staked and exchange rate",
            "",
            "// 3. compare that mint with the token in your wallet:",
            "//    wallet -> token detail -> copy mint address",
            "//    they must be identical, character for character",
            "",
            "// or read the pool_mint field directly from the decoded",
            "// StakePool account state (field: pool_mint, a 32-byte pubkey)"
          ]
        }
      },
      {
        h: "Where a copycat fails",
        table: {
          head: ["Check", "Real LST", "Copycat"],
          rows: [
            ["pool_mint of the official stake pool", "Matches the token's mint", "Does not match"],
            ["Issuer / mint authority", "Stake pool program authority", "Some random wallet or a new program"],
            ["Mint address on the project's site", "Same as the token", "Different or not shown anywhere official"],
            ["Liquidity venue", "Main DEX pools and lending markets", "A single small new pool"],
            ["Supply and holders", "Large supply distributed across many wallets", "Small supply held by a few wallets"]
          ]
        }
      },
      {
        h: "Why this check matters before you swap or lend",
        p: [
          "A copycat token can show the same symbol and a plausible price on a small pool. If you buy it thinking it is JitoSOL, your “staking position” is actually a token the seller created. The same applies when someone sends you a “JitoSOL” token as payment or airdrop.",
          "Copying the address from the official app can still be phished if you reached a fake site. The on-chain pool_mint check is the harder one to fake because the official stake pool account address is widely published and the stake pool program is a known program."
        ],
        warn: "Never copy a mint address from a block explorer's search result or a chat message. Search first by the address you got from the official source, not by name."
      }
    ],
    faq: [
      { q: "What is JitoSOL's mint address?", a: "Read it from the official Jito stake pool account's pool_mint field rather than copying from an article. The project's app and docs also publish it, and the two should match." },
      { q: "How do I know a token in my wallet is the real mSOL?", a: "Compare its mint address with the pool_mint of the official Marinade stake pool account. If you did not receive it from an official unstake or a verified DEX pool, treat it with care." },
      { q: "Can a copycat have the same symbol and decimals?", a: "Yes — name, symbol and decimals are set by whoever creates the mint. None of them prove identity. Only the mint address does." },
      { q: "Is a verified token automatically safe?", a: "No. Verifying the mint proves it is the real LST, not that a lending position or a pool you use is safe. Contracts and liquidity venues carry their own risks." }
    ],
    links: [
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "Why LSTs grow by exchange rate", d: "What the real token actually represents in SOL." },
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read the LST exchange rate on-chain", d: "The same stake pool account fields including pool_mint and supply." },
      { h: "/guides/how-to-spot-fake-solana-contract-address.html", t: "Spot a fake contract address", d: "How copycat token addresses are made to look like the real one." }
    ]
  },
  {
    slug: "solana-lst-looping-leverage-liquidation",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "How does looping an LST on Solana work, and when does it get liquidated?",
    shortQ: "Looping a liquid staking token means supplying it as collateral, borrowing SOL or USDC against it, buying more of the LST and repeating — each loop raises your staking exposure and your borrow cost, and the position is liquidated when the health factor drops below 1 from a SOL price fall, an LST depeg or a borrow-rate spike",
    title: "How LST Looping Works on Solana (and When It Gets Liquidated) | AutoCat",
    desc: "Looping an LST means supply, borrow, buy more LST and repeat. It multiplies staking yield and risk: liquidation comes when the health factor drops below 1 after a price fall or rate spike.",
    keywords: "lst looping solana, jitosol looping, leveraged staking solana, msol leverage, kamino loop lst, lst liquidation, looping staking strategy solana",
    lede: "Looping — sometimes called leveraged staking — takes one liquid staking token position and repeats it. Deposit JitoSOL as collateral in a lending market, borrow SOL (or USDC), swap the borrow into more JitoSOL, deposit that too, and repeat. A first loop lifts exposure to about 1.6×; repeating it pushes past 2× with each additional round. You earn the LST's staking yield on the whole leveraged position and pay the borrow rate on the debt. Liquidation happens when the collateral value falls enough that the health factor hits 1.",
    short: [
      { b: "Each loop adds yield and debt.", t: "After N loops your LST exposure is total collateral divided by your own capital — near 1.6× after one loop and about 2× after two or three — and your debt grows with it." },
      { b: "Net yield = staking yield × leverage − borrow rate.", t: "The strategy only pays when the LST's yield beats the borrow cost. If you borrow SOL and SOL's borrow rate rises above staking yield, the position loses money while open." },
      { b: "Health below 1 triggers liquidation.", t: "A fall in SOL's price hits an LST collateral position if you borrowed USDC; an LST depeg against SOL hits it even for a SOL loan. A liquidation penalty is taken from your collateral." }
    ],
    blocks: [
      {
        h: "A three-loop example",
        p: [
          "Start with $1,000 of SOL. Mint JitoSOL, supply it as collateral, borrow 60% of its value in SOL, mint more JitoSOL and supply that again, and repeat. The table ignores fees and assumes the same 60% LTV and 75% liquidation threshold at each step."
        ],
        table: {
          head: ["Round", "Borrow", "Supply more", "Total collateral", "Total debt", "Exposure", "Health"],
          rows: [
            ["Start (supply $1,000)", "—", "$1,000", "$1,000", "$0", "1.0×", "—"],
            ["1 (borrow 60%)", "$600", "$600", "$1,600", "$600", "1.6×", "2.00"],
            ["2 (borrow 60% of new)", "$360", "$360", "$1,960", "$960", "1.96×", "1.53"],
            ["3 (borrow 60% of new)", "$216", "$216", "$2,176", "$1,176", "2.18×", "1.39"]
          ]
        }
      },
      {
        h: "Health and net yield",
        code: {
          lines: [
            "// net staking yield on the leveraged position:",
            "net_apr = (collateral_value * lst_apr - debt_value * borrow_apr) / own_capital;",
            "",
            "// example after round 2: $1,000 own capital, $1,960 collateral, $960 debt,",
            "// LST yield 7%, borrow rate 5%:",
            "net = (1960*0.07 - 960*0.05) / 1000 = (137.2 - 48) / 1000 = 8.92%",
            "",
            "// health = collateral * liquidation_threshold / debt",
            "// liquidation when health < 1",
            "// at 75% threshold and 60% LTV: health = 1.39 after round 3"
          ]
        }
      },
      {
        h: "What causes liquidation in a loop",
        p: [
          "For a USDC loan, the main trigger is a fall in SOL's price: JitoSOL's USD value drops with SOL, while the USDC debt stays fixed. A 20% fall takes a 1.25 health position to about 1.0. For a SOL loan, a SOL price move affects both collateral and debt together, so the main risks are an LST depeg against SOL and a rising borrow rate that does not affect health directly but erodes net yield, tempting you to borrow more.",
          "The borrow rate itself can spike when the market is busy: if the borrow APY exceeds the LST's staking yield, the net position turns negative while the debt keeps compounding. That does not immediately liquidate you, but a position opened for a thin yield spread can become a loss."
        ],
        warn: "Looping is not a yield trick — it is leverage on SOL. A normal 20–30% SOL drawdown can liquidate a tightly looped position, and the liquidation penalty takes more collateral. Keep the health factor well above 1 and watch borrow rates."
      }
    ],
    faq: [
      { q: "How many times can I loop an LST?", a: "Each loop is limited by the collateral's loan-to-value. At 60% LTV and a 75% liquidation threshold, three rounds reach about 2.18× exposure with health near 1.39; the exact ceiling depends on the venue's parameters and the buffer you keep." },
      { q: "Does looping JitoSOL earn MEV tips twice?", a: "No. The LST earns its usual yield on the full collateral amount; the leverage multiplies the staking yield but you also pay borrow interest on the debt, so the net is only a spread." },
      { q: "Is looping safe if I borrow SOL instead of USDC?", a: "Borrowing SOL reduces the currency mismatch — if SOL falls, collateral and debt fall together in USD terms — but an LST depeg against SOL and the borrow rate still hurt. It is lower currency risk, not no risk." },
      { q: "What happens to my position if the health factor goes below 1?", a: "Liquidators repay part of the debt and take collateral plus a penalty. You keep the remaining position, but the leveraged exposure is cut at the worst time, often locking in the loss." }
    ],
    links: [
      { h: "/qa/solana-jitosol-collateral-kamino-liquidation.html", t: "Borrowing against JitoSOL on Kamino", d: "Collateral value, health factor and the liquidation threshold." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor", d: "How another Solana lending market computes health and borrow limits." },
      { h: "/qa/solana-jitosol-stake-pool-management-fee.html", t: "JitoSOL's fee", d: "The pool fee that comes off the staking yield before the loop math." }
    ]
  },
  {
    slug: "solana-lst-exchange-rate-not-rebasing",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "Why does my JitoSOL balance stay the same while its SOL value grows?",
    shortQ: "JitoSOL, mSOL and bSOL are exchange-rate tokens, not rebasing ones: the staking rewards are added to the pool's SOL without minting more tokens, so your token balance stays fixed while each token's exchange rate in SOL rises every epoch",
    title: "Why Your JitoSOL Balance Stays the Same While Its Value Grows | AutoCat",
    desc: "JitoSOL and other Solana LSTs accrue rewards by raising the exchange rate, not your token balance. Your balance is fixed while 1 JitoSOL redeems for more SOL as epochs pass.",
    keywords: "jitosol balance not increasing, why jitosol rewards not showing, lst exchange rate vs rebasing, msol balance same, jitosol rewards how accrue, rebasing vs exchange rate token, solana lst balance",
    lede: "If you are used to stETH on Ethereum, whose token balance grows automatically, Solana's main liquid staking tokens work differently. When a stake pool earns rewards, the SOL is added to the pool's total stake, but the pool does not mint new JitoSOL or mSOL. The number of tokens stays the same and the exchange rate — how much SOL one token is worth — rises. Your wallet shows the same balance; the value behind each token is larger.",
    short: [
      { b: "The balance is not the reward.", t: "JitoSOL, mSOL and bSOL use an exchange rate: your token count is unchanged and each token redeems for more SOL over time." },
      { b: "Rewards show in the price.", t: "Wallets and portfolios show the LST's value in SOL or USD, which rises as the stake pool's exchange rate rises each epoch." },
      { b: "No claim button and no rebase.", t: "There is nothing to claim and nothing to wrap. The value accrues into the token itself, and selling it or redeeming it realises the growth." }
    ],
    blocks: [
      {
        h: "Exchange rate against rebasing",
        table: {
          head: ["Model", "What changes with rewards", "Example on Solana"],
          rows: [
            ["Exchange rate (non-rebasing)", "Each token is worth more SOL; balance unchanged", "JitoSOL, mSOL, bSOL, INF"],
            ["Rebasing", "Token balance increases for every holder", "Common on Ethereum (stETH), rare on Solana"],
            ["Claim-based", "Rewards accumulate separately until you claim", "Some farms or reward programs"]
          ]
        }
      },
      {
        h: "The math of an exchange rate",
        code: {
          lines: [
            "// stake pool totals",
            "totalLamports = SOL held in the pool's stake + reserve accounts",
            "poolTokenSupply = circulating JitoSOL/mSOL/bSOL supply",
            "",
            "exchangeRate = totalLamports / poolTokenSupply;   // SOL per LST",
            "",
            "// rewards add lamports, supply stays the same -> rate rises",
            "// value of your holding = balance * exchangeRate",
            "// 10 JitoSOL at 1.12 SOL = 11.2 SOL, even though balance is still 10"
          ]
        }
      },
      {
        h: "Where you see the growth",
        p: [
          "Your wallet's token balance will always say 10 JitoSOL. Its fiat or SOL valuation rises as the exchange rate rises, and a portfolio tracker that prices an LST correctly will show that growth. If a tracker shows a flat value, it is probably pricing the LST at 1 SOL instead of its exchange rate.",
          "In DeFi the same rule applies: a lending market values JitoSOL at its exchange rate (or an oracle close to it), and a DEX's market price sits near that rate. Selling the LST at market price realises the accrued value the same way redeeming through the pool does."
        ],
        note: "Because your balance does not change, JitoSOL cannot be “compounded” by frequency: the compounding happens inside the exchange rate automatically as rewards accrue to the same token supply."
      }
    ],
    faq: [
      { q: "Why did my wallet stop showing rewards after I staked?", a: "The balance never changes. The reward is the exchange rate: the same number of tokens is worth more SOL. A wallet that only shows token count will look flat." },
      { q: "Do I need to claim JitoSOL rewards?", a: "No. There is no separate reward balance to claim. Rewards are inside the exchange rate, and you receive them when you sell or redeem the token." },
      { q: "Is an exchange-rate LST taxed differently from a rebasing one?", a: "Tax treatment depends on your jurisdiction. In many places the value accrual is not a taxable event until you sell or redeem, while a rebasing token can be treated differently. Ask a tax professional." },
      { q: "What if I want my token balance to grow instead?", a: "You can wrap or deposit into a vault that compounds the LST into more LST, or use a vault product. The underlying token still works on the exchange-rate model." }
    ],
    links: [
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read the exchange rate on-chain", d: "The stake pool totals and supply that produce the LST's SOL value." },
      { h: "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html", t: "Buy JitoSOL on a DEX or mint it", d: "How the market price compares with the exchange rate when you buy or sell." },
      { h: "/qa/solana-jitosol-stake-pool-management-fee.html", t: "JitoSOL fee", d: "Why the exchange rate grows by net rewards rather than gross." }
    ]
  },
  {
    slug: "solana-lst-onchain-exchange-rate-read",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "How do I read an LST's exchange rate on-chain from its stake pool?",
    shortQ: "The stake pool account holds two numbers that give the rate: the pool's total lamports (stake plus reserve) and its pool token supply — divide total lamports by supply and multiply by 10 to the token decimals difference to get SOL per LST, or just run the stake-pool CLI",
    title: "How to Read an LST's Exchange Rate On-Chain from the Stake Pool | AutoCat",
    desc: "An LST's exchange rate is the stake pool's total lamports divided by its pool token supply. Read it with the SPL stake-pool CLI or decode the stake pool account, with decimals applied.",
    keywords: "lst exchange rate onchain, read stake pool exchange rate, jitosol exchange rate rpc, msol exchange rate, stake pool total lamports, pool token supply, spl stake pool list",
    lede: "An exchange-rate LST's value comes from two numbers stored in its SPL stake pool account: the pool's <code>total_lamports</code> (the SOL in all its stake accounts plus its reserve) and <code>pool_token_supply</code> (the outstanding LST tokens). Their ratio is the SOL value of one LST. The SPL Stake Pool program exposes this and the stake pool CLI prints it without any decoding.",
    short: [
      { b: "Two fields give the rate.", t: "total lamports ÷ pool token supply = SOL per LST (with the mint's decimals applied to the supply)." },
      { b: "The CLI reads it for you.", t: "spl-stake-pool list -v on the official pool address prints total staked, pool tokens and the exchange rate." },
      { b: "Check the pool address, not the token.", t: "The rate comes from the stake pool account. A copycat token with the same name has no official stake pool behind it." }
    ],
    blocks: [
      {
        h: "Reading it with the stake-pool CLI",
        code: {
          lines: [
            "# official stake pool address (from the project's docs / site):",
            "spl-stake-pool list -v <JITO_OR_MARINADE_OR_BLAZESTAKE_POOL>",
            "",
            "# output includes lines like:",
            "#   Total staked:   <lamports> SOL",
            "#   Pool tokens:    <supply>",
            "#   Current exchange rate (approx): <SOL per LST>",
            "",
            "# the same numbers appear in the pool account fields:",
            "#   total_lamports, pool_token_supply, last_update_epoch"
          ]
        }
      },
      {
        h: "The calculation yourself",
        code: {
          lines: [
            "// raw numbers from the stake pool account and the mint",
            "const totalLamports = pool.totalLamports.toNumber();     // u64 lamports",
            "const poolTokenSupply = pool.poolTokenSupply.toNumber(); // u64 raw units",
            "const mintDecimals = 9;   // LST mints use 9 decimals like SOL",
            "",
            "// SOL (lamports) per 1 whole LST token:",
            "const solPerLst = (totalLamports / poolTokenSupply) * 10 ** mintDecimals;",
            "",
            "// example: totalLamports = 1,120,000,000,000 (1,120 SOL),",
            "//          poolTokenSupply = 1,000,000,000,000 (1,000 LST)",
            "//          -> 1.12 SOL per LST"
          ]
        }
      },
      {
        h: "Why an LST's rate is not its DEX price",
        p: [
          "The stake pool exchange rate is the redemption value: what the pool's stake backs each token with. A DEX market price is what buyers and sellers agree on right now and can sit a fraction of a percent above or below the rate. A lending market's oracle usually tracks somewhere close to the rate or a moving market price.",
          "The pool's total lamports are updated at epoch boundaries when stake rewards settle. Between boundaries the CLI may show a rate stamped with the last update epoch. That is expected — the rate moves when rewards move."
        ],
        warn: "If you read a pool account manually, confirm the pool address is the official one and the mint matches the token in your wallet. A stake pool for a copycat token has its own meaningless rate."
      }
    ],
    faq: [
      { q: "Why does the exchange rate only move at epoch boundaries?", a: "Stake rewards are distributed to the pool at the end of each epoch, and the stake pool account is updated then. Between boundaries the numbers stay as of the last update." },
      { q: "Where do I find the official stake pool address?", a: "In the project's documentation or app. For example Jito's docs list the JitoSOL stake pool address, Marinade's docs list the mSOL pool and SolBlaze lists the bSOL pool." },
      { q: "Do all LSTs use the same formula?", a: "Any SPL stake pool token follows total lamports ÷ pool token supply. Some non-stake-pool LSTs may use different on-chain structures, so check that the token is a stake pool token before assuming the formula." },
      { q: "Why is my LST's exchange rate not exactly what the dashboard says?", a: "Dashboards may use a slightly different rounding, include pending rewards or use a market-price estimate. The on-chain pool fields are the redemption value." }
    ],
    links: [
      { h: "/qa/solana-lst-exchange-rate-not-rebasing.html", t: "Why LSTs grow by exchange rate", d: "How rewards raise the SOL value of a fixed token balance." },
      { h: "/qa/solana-jitosol-stake-pool-management-fee.html", t: "JitoSOL balance and fee", d: "What the stake pool fee takes before the rate is updated." },
      { h: "/qa/solana-lst-mint-address-verify-real.html", t: "Verify the real LST mint", d: "Match the pool_mint field with the token in your wallet." }
    ]
  },
  {
    slug: "solana-lst-validator-commission-yield",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "How do validator commissions change an LST's yield and exchange rate?",
    shortQ: "Each validator in the stake pool's set takes a commission percentage from the rewards it produces before the pool receives them, so higher commissions lower the pool's net staking reward — and therefore slow the LST's exchange-rate growth — while lower commissions let more of the same rewards reach holders",
    title: "How Validator Commissions Affect an LST's Yield and Rate | AutoCat",
    desc: "An LST's stake is delegated to validators who keep a commission from rewards before the stake pool sees them. Higher commissions slow exchange-rate growth; the pool's validator list shows the rates.",
    keywords: "lst validator commission, solana validator commission lst, jitosol validators commission, how commission affects staking yield, stake pool validator list, msol validator commission, staking yield net fee",
    lede: "A stake pool delegates its SOL to many validators. When a validator earns rewards for producing blocks and voting, it keeps a commission — typically a single-digit percentage — and passes the rest to the stake it holds. The stake pool only receives that net reward. Since an LST's exchange rate grows by the pool's net rewards, a validator set with high commissions produces a slower-rising LST than one with low commissions, all else equal.",
    short: [
      { b: "Commission is taken before the pool.", t: "The validator's cut comes out of each reward first. The pool's exchange rate only sees what is left." },
      { b: "Lower commission, faster rate growth.", t: "If a validator set charges 5% instead of 10%, the pool keeps that difference and the exchange rate grows faster." },
      { b: "The pool chooses the set.", t: "Stake pool managers pick and rebalance validators and may avoid high-commission ones. The current validator list and commissions are on the pool's page." }
    ],
    blocks: [
      {
        h: "Where a reward goes before it reaches the LST",
        table: {
          head: ["Layer", "Share of gross reward", "Who keeps it"],
          rows: [
            ["Validator commission (e.g. 5–10%)", "5–10%", "The validator"],
            ["Stake pool fee", "A small cut", "The pool manager"],
            ["Net to the pool", "The rest", "LST holders via the exchange rate"],
            ["What holders earn", "Net ÷ their token amount", "Your LST's yield"]
          ]
        }
      },
      {
        h: "Estimating the commission drag",
        code: {
          lines: [
            "// gross staking APR from inflation and fees, say 7.0%",
            "gross = 0.07;",
            "validatorCommission = 0.08;   // 8%",
            "poolFee = 0.04;               // 4% of rewards",
            "",
            "// net yield to the LST holder (approx):",
            "net = gross * (1 - validatorCommission) * (1 - poolFee);",
            "// = 0.07 * 0.92 * 0.96 = 0.0618 -> ~6.18%",
            "",
            "// if the validator set improves to 4% commission:",
            "// net = 0.07 * 0.96 * 0.96 = 0.0645 -> ~6.45%"
          ]
        }
      },
      {
        h: "Watching the validator set change over time",
        p: [
          "Validators can raise their commission. A stake pool manager usually rebalances stake away from high-commission or underperforming validators, but the change is not instant — the stake moves through activation and deactivation at epoch boundaries. A pool that actively manages its set keeps commission drag low; one that does not can see its net yield drift.",
          "An LST's exchange-rate growth therefore reflects both the network's staking rewards and the pool's management of its validators. Comparing two LSTs' net exchange-rate growth over a month captures both commission and pool fee in one number."
        ],
        note: "Validator performance matters alongside commission: a delinquent validator earns no rewards at all, so its commission is irrelevant — its stake earns nothing for the pool until it recovers or is re-delegated."
      }
    ],
    faq: [
      { q: "Do I pay the validator commission or does the pool?", a: "It is deducted from the rewards before they reach the pool, so it reduces what holders receive rather than being a bill. You never see a separate charge." },
      { q: "What commission do JitoSOL or mSOL validators charge?", a: "It varies per validator and changes over time. Each stake pool's page lists its validator set with stake share and commission; the published number is a snapshot." },
      { q: "Can a validator raise its commission on my stake?", a: "Yes. Validators set their commission and can change it. Stake pool managers can re-delegate away from a validator that raises it, with an epoch boundary of delay." },
      { q: "Is a lower-commission validator always better?", a: "Not if it underperforms or is delinquent. Commission is only meaningful on rewards that are actually produced, which is why pools balance commission against uptime and voting performance." }
    ],
    links: [
      { h: "/qa/solana-jitosol-stake-pool-management-fee.html", t: "JitoSOL's pool fee", d: "The stake pool layer on top of validator commissions." },
      { h: "/qa/solana-jitosol-mev-tip-yield-share.html", t: "MEV tips in JitoSOL's yield", d: "The variable part of the yield that sits above staking inflation." },
      { h: "/qa/solana-lst-onchain-exchange-rate-read.html", t: "Read the exchange-rate growth", d: "Measure net yield directly from the pool's totals over time." }
    ]
  },

  {
    slug: "solana-phoenix-clob-order-matching",
    group: "solana",
    date: "2026-12-21",
    tag: "Phoenix · CLOB",
    question: "How does Phoenix's on-chain order book match a limit order?",
    shortQ: "Phoenix keeps a central limit order book on-chain state: makers post limit orders into the book, and when a taker's order arrives the Phoenix program matches it against the best opposite orders in price-time priority, filling makers' resting orders immediately in the same transaction",
    title: "How Phoenix's On-Chain Order Book Matches a Limit Order | AutoCat",
    desc: "Phoenix is a Solana central limit order book. Makers post limit orders on-chain; takers cross the spread and the program matches resting orders in price-time priority, with partial fills allowed.",
    keywords: "phoenix order book solana, phoenix clob matching, phoenix limit order, solana onchain orderbook, phoenix dex how it works, phoenix place order, clob matching engine solana",
    lede: "Phoenix is a central limit order book (CLOB) deployed as a Solana program. Unlike an AMM, it does not price trades from a pool formula. Makers place limit orders that rest in an on-chain order book account; a taker's order crosses the spread and the program matches it against the best resting orders on the other side, one after another, in price-time priority. Everything is visible on-chain.",
    short: [
      { b: "Makers post, takers cross.", t: "A limit order rests in the book until someone takes it. A taker's order matches the best opposite orders immediately in the same transaction." },
      { b: "Price-time priority.", t: "At the same price, the earliest resting order fills first. A large taker order can walk through several price levels and partially fill many orders." },
      { b: "The book is on-chain state.", t: "Orders live in an order book account that any program or client can read, which makes the book auditable and lets aggregators route through it." }
    ],
    blocks: [
      {
        h: "The life of a limit order on Phoenix",
        table: {
          head: ["Step", "Who acts", "What happens"],
          rows: [
            ["1. Place limit order", "Maker", "Order is written into the book at its price level"],
            ["2. Rest in book", "—", "Order waits; the book shows it to everyone"],
            ["3. Taker crosses", "Taker", "Taker's order matches resting orders at the best opposite prices"],
            ["4. Fill and update", "Program", "Filled orders are removed or reduced; balances settle in the same transaction"],
            ["5. Cancel (optional)", "Maker", "Unfilled part is removed from the book"]
          ]
        }
      },
      {
        h: "What a taker order does",
        code: {
          lines: [
            "// taker places a market or marketable limit order:",
            "// 1. program reads the opposite side of the book",
            "// 2. matches against the best price level first",
            "// 3. within a price level, oldest order fills first (price-time)",
            "// 4. continues to the next price level until the taker amount is filled",
            "//    or its limit price is reached",
            "// 5. unfilled remainder: rests if limit order, or is cancelled/rejected if market",
            "",
            "// result: one taker transaction can produce several maker fills,",
            "// each with its own price at or better than the taker's limit"
          ]
        }
      },
      {
        h: "How Phoenix differs from an AMM swap",
        p: [
          "An AMM fills against a pool at a formula price and always fills the whole amount or reverts on slippage. A CLOB fills against other traders' orders: you can get partial fills, the price you get is the book's prices, and if there are no resting orders on the other side, nothing fills.",
          "Because Solana transactions are cheap, posting and cancelling limit orders on Phoenix costs little, which makes a real on-chain book practical. Aggregators like Jupiter can also include Phoenix legs in a routed swap, so a taker may be matching book orders without opening Phoenix's own interface."
        ],
        warn: "A limit order on a CLOB is not a guarantee of execution. It fills only if someone trades against it at your price or better, and there is no keeper that will come to fill it for you."
      }
    ],
    faq: [
      { q: "Can my Phoenix limit order fill partially?", a: "Yes. A taker may take only part of the size resting at your price. The remainder stays in the book until filled or cancelled." },
      { q: "Does Phoenix charge maker and taker fees?", a: "Yes. CLOBs normally charge takers a fee for crossing the spread and may give makers a lower fee or a rebate to post liquidity. Check Phoenix's current fee schedule for the market you trade." },
      { q: "What happens if nobody is on the other side?", a: "Your limit order simply rests in the book. A market order with no liquidity to fill it cannot execute; it is the CLOB equivalent of a thin pool." },
      { q: "How is Phoenix different from OpenBook?", a: "Both are on-chain order books on Solana with similar matching. They differ in program design, account model and how settlement works — Phoenix settles within the matching transaction, while older books used a crank to process fill events." }
    ],
    links: [
      { h: "/glossary/order-book-dex.html", t: "Order-book DEX glossary", d: "How a central limit order book works on Solana." },
      { h: "/qa/solana-order-book-dex-vs-amm.html", t: "Order book vs AMM", d: "How CLOB matching compares with AMM pool pricing." },
      { h: "/qa/solana-onchain-orderbook-vs-jupiter-limit-order.html", t: "CLOB limit order vs Jupiter limit order", d: "Which order type relies on makers and which on a keeper." }
    ]
  },
  {
    slug: "solana-onchain-orderbook-vs-jupiter-limit-order",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Limit order",
    question: "How does an on-chain order book limit order compare with a Jupiter limit order?",
    shortQ: "A Jupiter limit order holds your tokens in an order account and lets keepers fill it through DEX routes once the price crosses, with no partial fills, while a Phoenix or OpenBook order rests directly in an on-chain book and is matched by incoming traders — possibly partially — with no keeper involved",
    title: "Jupiter Limit Order vs On-Chain Order Book Limit Order | AutoCat",
    desc: "Jupiter limit orders are filled by keepers when a DEX price crosses your target and hold your tokens in an order account. On-chain book orders (Phoenix, OpenBook) rest in the book for takers to match.",
    keywords: "jupiter limit order vs orderbook, solana limit order comparison, phoenix limit order vs jupiter, jupiter limit order how filled, openbook limit order, solana limit order best, jupiter limit order keeper",
    lede: "Both let you set a price and wait for the market to come to you, but they work differently. Jupiter's limit order program takes custody of your token in an order account and relies on keepers to execute the swap through DEX routes when the oracle or DEX price crosses your target. Phoenix and OpenBook orders sit in an on-chain order book: they fill when a taker matches them, in price-time order, and no keeper decides whether to fill.",
    short: [
      { b: "Jupiter: keeper-filled swap.", t: "Your token sits in an order account. Keepers watch the price and run a swap into your order when it crosses your limit. The fill is an AMM swap at that moment." },
      { b: "Order book: taker-matched.", t: "Your order rests in the book. An incoming trader on the other side matches it directly, often partially, at your price or better." },
      { b: "Different guarantees.", t: "Jupiter fills in whole and is fast if a keeper routes it, but you rely on keepers and DEX liquidity. A book order depends on makers/takers showing up and can sit unfilled." }
    ],
    blocks: [
      {
        h: "Side by side",
        table: {
          head: ["Feature", "Jupiter limit order", "On-chain CLOB (Phoenix / OpenBook)"],
          rows: [
            ["Where your tokens sit", "Jupiter limit-order account (vault)", "In the book/your order account with the program"],
            ["Who fills it", "Keepers running the Jupiter limit-order program", "Any taker crossing the book"],
            ["Partial fills", "No — fills as a whole order", "Yes — taker can take part"],
            ["Fill venue", "DEX route (AMM pools) at the crossing price", "The order book itself"],
            ["Keeper / oracle dependence", "Yes — needs a keeper and a fresh price", "No keeper; needs a counterparty"],
            ["Cancel", "Cancel on Jupiter anytime before fill", "Cancel transaction removes the resting order"],
            ["Expiry", "Set an expiry on the order", "Order rests until filled or cancelled"]
          ]
        }
      },
      {
        h: "What the two order types feel like in practice",
        code: {
          lines: [
            "// Jupiter limit order:",
            "//   order: sell 1,000 TOKEN at >= 0.002 SOL each",
            "//   when the DEX/oracle price crosses, a keeper swaps your TOKEN",
            "//   through an AMM route and sends you the SOL",
            "//   -> one fill at the market price at crossing time",
            "//   -> if no keeper runs, the order waits even if the price touched",
            "",
            "// Book order (Phoenix / OpenBook):",
            "//   order: sell 1,000 TOKEN at 0.002 SOL each -> rests in the book",
            "//   buyer comes in at 0.002 -> matches part (say 400 TOKEN)",
            "//   remaining 600 TOKEN stays until another taker or cancel"
          ]
        }
      },
      {
        h: "Which one to use",
        p: [
          "For a long-tail token with only AMM pools and no order book, a Jupiter limit order is usually the only limit-order tool available — it routes through the DEX pools at the right moment. It is also simpler: one screen, set price, amount and expiry, no order book management.",
          "For a liquid pair with a real on-chain book, a resting limit order can get a better fill because it does not pay a swap fee plus price impact through an AMM; the taker on the other side pays the crossing. The cost is that you have to wait for a counterparty and manage partial fills yourself."
        ],
        warn: "A limit order is not a guarantee of execution at your price. If the market gaps past your price, a keeper fill or a taker match can still happen at a better price or not at all depending on liquidity — check the order status rather than assuming it filled."
      }
    ],
    faq: [
      { q: "Why hasn't my Jupiter limit order filled when the price crossed?", a: "The price has to cross for a keeper with a live route, and the order must still be valid. Thin pools, an expiry that passed or a keeper not running the order can leave it waiting even when the chart touched your price." },
      { q: "Can I partially fill an on-chain order book order?", a: "Yes. A single taker can take only part of your size; the rest stays in the book. That flexibility is not available on a Jupiter limit order." },
      { q: "Are my tokens safe in a Jupiter limit-order account?", a: "They sit in a program-owned vault while the order is open, and you can cancel to reclaim them if the order has not filled. The order account is part of the Jupiter limit-order program, not a user wallet." },
      { q: "Do on-chain limit orders cost anything while resting?", a: "The order account holds a small rent deposit and posting or cancelling costs a network fee. There is no time-based fee for resting in the book." }
    ],
    links: [
      { h: "/qa/solana-jupiter-limit-order-not-filling.html", t: "Why a Jupiter limit order is not filling", d: "The conditions a Jupiter limit order needs before a keeper executes it." },
      { h: "/qa/solana-jupiter-limit-order-cancel-refund.html", t: "Cancel a Jupiter limit order", d: "How to cancel and get the tokens and rent back." },
      { h: "/qa/solana-phoenix-clob-order-matching.html", t: "How Phoenix matches a limit order", d: "Price-time matching on an on-chain order book." }
    ]
  },
  {
    slug: "solana-lifinity-oracle-amm-explained",
    group: "solana",
    date: "2026-12-21",
    tag: "Lifinity · DEX",
    question: "What is Lifinity, and how does an oracle-based DEX differ from an AMM?",
    shortQ: "Lifinity prices swaps from oracle feeds like Pyth or Switchboard instead of a reserve curve, shifting its liquidity around the oracle price and using its own capital to arbitrage other pools — which gives tight prices on majors while depending on the oracle being fresh and correct",
    title: "What Is Lifinity? Oracle-Based DEX vs AMM Explained | AutoCat",
    desc: "Lifinity is a Solana DEX that prices from oracle feeds rather than a reserve curve, keeping liquidity around the oracle price. It gives tight spreads on majors but relies on fresh oracles.",
    keywords: "lifinity solana, lifinity oracle amm, oracle based dex, lifinity how it works, lifinity vs raydium, proactive market maker, lifinity pyth oracle, solana oracle dex",
    lede: "Most Solana DEXs are AMMs: the price is a function of the reserves in a pool. Lifinity takes a different route. It reads an oracle — Pyth or Switchboard price feeds — and quotes swaps close to that price, concentrating its liquidity in a band around it. The protocol also uses its own liquidity to arbitrage other pools and keep prices consistent. That can mean very tight prices on pairs with reliable oracles, and a different risk profile when the oracle is stale or wrong.",
    short: [
      { b: "Price comes from the oracle.", t: "Lifinity's pool does not set price from reserve ratios; it tracks an external oracle price and places liquidity around it." },
      { b: "Tight on majors, oracle-dependent.", t: "Pairs with deep, reliable oracle feeds (SOL, majors) can trade with low slippage. A stale or manipulated oracle misprices the pool." },
      { b: "A different LP economics.", t: "Liquidity is managed around the oracle price and the protocol's arbitrage activity, so LPs earn fees from trades and arbitrage rather than from a fixed x × y curve." }
    ],
    blocks: [
      {
        h: "Oracle-based DEX against an AMM",
        table: {
          head: ["Feature", "AMM (Raydium, Orca)", "Oracle-based DEX (Lifinity)"],
          rows: [
            ["Price source", "Pool reserves and curve", "External oracle (Pyth / Switchboard)"],
            ["Liquidity placement", "Fixed by the pool curve or ticks", "Shifted around the oracle price"],
            ["Tight spreads on majors", "Limited by pool depth", "Possible with a fresh oracle"],
            ["Long-tail tokens", "Anyone can create a pool", "Needs a reliable oracle feed"],
            ["Main risk", "Impermanent loss on price moves", "Stale or wrong oracle, arbitrage against the pool"]
          ]
        }
      },
      {
        h: "How an oracle price is read",
        code: {
          lines: [
            "// Pyth price account (simplified):",
            "//   price = priceComponent * 10 ** exponent",
            "//   confidence = interval around the price",
            "//   publishTime = when the publisher last updated",
            "",
            "// a program using the oracle checks:",
            "//   - the account is the expected feed for the pair",
            "//   - publishTime is fresh (not older than the staleness threshold)",
            "//   - confidence is narrow enough",
            "//   - then quotes the swap around price +/- a spread",
            "",
            "// if the check fails the transaction usually reverts"
          ]
        }
      },
      {
        h: "What this means for a trader",
        p: [
          "On a pair with a reliable oracle, Lifinity can offer prices close to the market with good depth, because it does not carry the full divergence of a passive pool curve. Routers like Jupiter can include it as a leg.",
          "The trade-off is oracle risk. If the feed lags or is pushed, the pool can trade at a price the real market does not support. A stale price makes the program revert rather than fill, but a deliberately manipulated feed or an oracle outage can leave the pool mispriced. On Solana the Pyth stale-price check is the standard defence."
        ],
        warn: "Do not assume an oracle-based DEX is always the cheapest or always safe. Check that the pair has a live, fresh oracle and that the quote is close to other venues before a large swap."
      }
    ],
    faq: [
      { q: "Does Lifinity use an AMM curve at all?", a: "It manages its liquidity proactively around an oracle price rather than quoting from a passive constant-product curve. The exact mechanism is the protocol's design; the practical difference is where the price comes from." },
      { q: "Which oracle does Lifinity use?", a: "It draws on Solana oracle feeds such as Pyth and Switchboard. The specific feed for a market is part of that pool's configuration." },
      { q: "Can I provide liquidity to Lifinity?", a: "Lifinity has its own liquidity provision model, which is not the same as a standard AMM LP position. Check its docs for how deposits, withdrawals and fees work before using it." },
      { q: "Why did a Lifinity swap fail with a stale price error?", a: "The oracle's publish time was older than the program's staleness threshold or its confidence was too wide. Retry after the feed updates; a repeated failure points to an oracle problem." }
    ],
    links: [
      { h: "/qa/solana-pyth-oracle-price-stale-error.html", t: "Pyth stale price error", d: "How a stale oracle feed is detected and why the swap reverts." },
      { h: "/qa/solana-order-book-dex-vs-amm.html", t: "Order book vs AMM", d: "Another way a Solana DEX prices a trade without a passive curve." },
      { h: "/qa/solana-orca-whirlpool-oracle-price.html", t: "Orca Whirlpool oracle", d: "How a pool's own TWAP differs from an external oracle feed." }
    ]
  },
  {
    slug: "solana-mint-address-vs-pool-address",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Addresses",
    question: "How do I tell a token's mint address apart from its Raydium or Orca pool address?",
    shortQ: "The mint address is the token itself — owned by the Token program and carrying supply and decimals — while the pool address is an AMM account owned by the DEX program that holds two vaults, so you check the account's owner program: Token program means mint, Raydium or Orca program means pool",
    title: "Mint Address vs Pool Address on Solana: How to Tell Them Apart | AutoCat",
    desc: "A token mint is owned by the Token program and holds supply. A Raydium or Orca pool address is owned by a DEX program and holds vaults. Compare owner and accounts to verify which is which.",
    keywords: "solana mint address vs pool address, raydium pool address, orca pool address, token mint vs liquidity pool, solana token contract address, pool address lookup, solana amm pool account owner",
    lede: "Two addresses appear side by side on a chart or a DEX page: the token's <i>mint</i> and the <i>pool</i>. They are different kinds of account. The mint is the token contract: it has an owner program, a supply, decimals and authorities. The pool is a DEX market: an account owned by Raydium, Orca or Meteora that points to two token vaults. Telling them apart matters because sending tokens to a pool address, or buying the wrong mint, is a costly mistake.",
    short: [
      { b: "Check the owner program.", t: "The mint is owned by the Token program (or Token-2022). The pool is owned by the DEX program (Raydium, Orca, Meteora)." },
      { b: "The mint holds supply, the pool holds vaults.", t: "The mint has supply and decimals; the pool has two token vault accounts and a price state." },
      { b: "Never send tokens to a pool address.", t: "A pool address is not a wallet or a deposit address. Tokens sent to it are not credited as liquidity and can be lost." }
    ],
    blocks: [
      {
        h: "What each address is on-chain",
        table: {
          head: ["Address", "Owner program", "What it stores", "Shows on Solscan as"],
          rows: [
            ["Token mint", "Token program or Token-2022", "Supply, decimals, mint/freeze authority", "Token mint, with holders and supply"],
            ["Pool address", "Raydium / Orca / Meteora program", "Vault addresses, price state, LP data", "An account with two token vaults"],
            ["Token vault", "Token program (owned by pool authority)", "One side of the pool's reserves", "A token account"],
            ["Associated token account", "Token program", "Your balance of one token", "Your token account"]
          ]
        }
      },
      {
        h: "Checking an address with RPC",
        code: {
          lines: [
            "const info = await connection.getAccountInfo(new PublicKey(address));",
            "console.log(info.owner.toBase58());",
            "",
            "// Token program:      TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA  -> a mint or token account",
            "// Token-2022:         TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
            "// Raydium AMM v4:     675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8",
            "// Raydium CLMM:       CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK",
            "// Orca Whirlpool:     whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc",
            "// Meteora DLMM:       LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo",
            "",
            "// to distinguish a mint from a token account:",
            "//   mint has data length 82 (SPL) and supply; token account 165",
            "//   getTokenSupply(mint) works on a mint, getTokenAccountBalance on an account"
          ]
        }
      },
      {
        h: "Common mix-ups",
        p: [
          "A chart or explorer search can return both a mint and a pool for the same token name. Copying the pool address into a wallet's “token address” field will send you to an empty or unrelated token. Copying the mint into a DEX's pool search gives no pool — which is normal: you search pools by pair or by mint through the DEX's own page.",
          "A pool is created for a pair of mints. If the “TOKEN” in the pair is a copycat mint, the pool looks real but holds the fake token. Always confirm the mint against the project's official source before trusting any pool."
        ],
        warn: "Sending SPL tokens to a pool address or to the pool's vault does not add liquidity and is generally unrecoverable without the pool program. Use the DEX's Add Liquidity flow."
      }
    ],
    faq: [
      { q: "Is the pool address the same as the LP token mint?", a: "No. A full-range pool has a separate LP token mint. The pool address is the market account; the LP mint is the token that represents your share." },
      { q: "How do I find the pool address for a token?", a: "Open the DEX's swap page for the pair, or query the DEX's API by mint pair. DexScreener also lists pairs with their pool addresses, but verify the mint and the DEX program before using one." },
      { q: "Why does the pool address have so many transactions?", a: "Every swap and liquidity change touches the pool account. A busy pool account can show millions of transactions and a large token balance in its vaults." },
      { q: "Can a pool exist for a mint I created?", a: "Yes. DEX pool creation is permissionless, so anyone can create a pool for your token paired with SOL or any other mint." }
    ],
    links: [
      { h: "/qa/solana-defi-program-ids-jupiter-raydium-orca-meteora.html", t: "Solana DEX program IDs", d: "The owner programs that identify each DEX pool type." },
      { h: "/qa/solana-verify-raydium-pool-official.html", t: "Verify the official Raydium pool", d: "How to check which of several pools for a pair is the real market." },
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "The 82-byte mint account", d: "The fields a mint address actually holds, from supply to decimals." }
    ]
  },
  {
    slug: "solana-verify-raydium-pool-official",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Safety",
    question: "How do I verify that a Raydium pool is the official one and not a copycat?",
    shortQ: "Because anyone can create a Raydium CPMM pool for any pair, confirm the pool through Raydium's own API or swap page by mint pair, check it holds most of the liquidity and volume, and verify both mints are the real ones — the official pool is the deep, busy one the project points to, not an address sent in a chat",
    title: "How to Verify a Raydium Pool Is Official (Not a Copycat) | AutoCat",
    desc: "Raydium pools are permissionless, so a pair can have several pools. Verify through Raydium's API and swap page, compare liquidity and volume, and check both mints are real.",
    keywords: "raydium pool official check, fake raydium pool, rayium copycat pool, rayium pool verification, how to verify raydium liquidity pool, rayium api pools, fake liquidity pool solana",
    lede: "On Raydium anyone can create a pool. That is a feature — a project does not need permission — but it means a token pair can have more than one pool: the real market with liquidity and volume, and a copycat pool someone created with the same pair to mislead or to look like a listing. Verifying a pool means confirming which one Raydium's own routes and the project's own links point to, and that both tokens in it are the real mints.",
    short: [
      { b: "Pool creation is permissionless.", t: "Anyone can create a Raydium CPMM pool for any mint pair. A pool existing proves nothing about the project." },
      { b: "Use Raydium's own lookup.", t: "Search the pair on Raydium's swap page or query its API by the two mints. The pool Raydium routes to, with the deep liquidity, is the market." },
      { b: "Verify the mints too.", t: "A copycat pool can pair the real token with a fake quote token, or a fake token with the real name. Check both mint addresses." }
    ],
    blocks: [
      {
        h: "A verification checklist",
        table: {
          head: ["Check", "How", "Red flag"],
          rows: [
            ["Raydium API lists the pool", "/pools/info/mint with the two mints returns poolId and TVL", "Pool id not in Raydium's API response"],
            ["Both mints are official", "Compare with the project's published contract addresses", "A mint you cannot match to the project"],
            ["Liquidity is the deepest", "Raydium pool page TVL and DexScreener liquidity", "Tiny liquidity with a suspicious price"],
            ["Volume and age", "DexScreener volume and pair age", "Brand-new pool, no volume, one wallet"],
            ["LP status", "LP burned or locked, who holds LP tokens", "LP in one wallet that can pull liquidity"],
            ["Link source", "Pool address from the project's own site", "Address sent in DM, comment or ad"]
          ]
        }
      },
      {
        h: "Looking up pools by mint pair",
        code: {
          lines: [
            "// Raydium API v3: list pools for a mint pair",
            "GET https://api-v3.raydium.io/pools/info/mint",
            "  ?mint1=<MINT_A>&mint2=<MINT_B>",
            "  &poolType=all&poolSortField=default&sortType=desc&pageSize=10&page=1",
            "",
            "// each pool entry has:",
            "//   id, mintA/mintB, tvl, day.volume, price, programId",
            "",
            "// the official market is usually the entry with the highest TVL and volume",
            "// compare its id with the pool id in the URL of Raydium's swap page",
            "// and with the address the project's site links to"
          ]
        }
      },
      {
        h: "Why a copycat pool exists",
        p: [
          "A fake pool can be used to make a token look like it launched on Raydium when it is only a tiny test pool, or to give a fake “pool address” to victims who are then tricked into adding liquidity or sharing a transaction. Some are made for fake “locked liquidity” claims: an address exists and a transaction exists, but the pool holds almost nothing.",
          "A copycat pool cannot steal from Raydium's official pool; it is a separate pool. The danger is social: you send it liquidity, buy from its manipulated price, or trust its existence as proof of a listing. Check depth and volume, not just existence."
        ],
        warn: "Never add liquidity to a pool address someone sends you in a DM or comment, even if the address appears on Solscan and looks like a Raydium pool. Go through Raydium's own site and search the pair yourself."
      }
    ],
    faq: [
      { q: "How can I tell if a Raydium pool is fake?", a: "Look for thin liquidity, no volume, a brand-new creation and an LP held by one wallet. If the pair is real but the pool is tiny next to another pool for the same pair, it is not the market." },
      { q: "Does the Raydium verification badge on Solscan prove a pool is official?", a: "A label can help, but the strongest checks are Raydium's own API and swap page for the pair, plus the project's published mint addresses. Verify on the source, not on a search snippet." },
      { q: "Can a project prevent copycat pools?", a: "No. DEX pool creation is permissionless. A project can only publish its official pool and mints clearly, add deep liquidity and ask users to verify before trading." },
      { q: "What is the official Raydium pool program ID?", a: "It depends on the pool type: AMM v4, CLMM and CPMM each have their own program ID. A pool owned by the Raydium program is a real Raydium pool — but “real Raydium pool” is not the same as “the official pool for this token.”" }
    ],
    links: [
      { h: "/qa/solana-mint-address-vs-pool-address.html", t: "Mint vs pool address", d: "How to tell a token mint from a DEX pool account." },
      { h: "/qa/solana-raydium-pool-reserves-onchain-read.html", t: "Read a Raydium pool's reserves", d: "Check a pool's real vault balances and price instead of trusting a label." },
      { h: "/guides/solana-token-check-before-buying.html", t: "Token check before buying", d: "The checks that catch fake tokens and pools before you trade." }
    ]
  },
  {
    slug: "solana-dex-pool-vault-pda",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "What is a DEX pool vault, and who can move the tokens inside it?",
    shortQ: "A DEX pool vault is an SPL token account whose authority is a program-derived address — a PDA derived from the pool program and the pool — so only the pool program can sign a withdrawal from it, and only through the pool's own instructions such as a swap, remove liquidity or fee claim",
    title: "DEX Pool Vaults and PDAs: Who Can Move Pool Tokens? | AutoCat",
    desc: "A pool's tokens sit in vault token accounts controlled by a program-derived address. Only the DEX program can sign a withdrawal through swap or liquidity instructions. Here is how to verify.",
    keywords: "solana dex pool vault, pool vault pda, who controls liquidity pool, solana pool authority, protocol owned token account, vault pda solana, how dex pool holds tokens",
    lede: "When you add liquidity to Raydium or Orca, your tokens do not sit in a company wallet. They go into a <i>vault</i>: an SPL token account whose owner (authority) is a program-derived address (PDA), an address that has no private key. The DEX program derives it from the pool and a fixed seed. Only a transaction signed by that PDA — which only the program itself can produce during an instruction — can move tokens out.",
    short: [
      { b: "Vaults are token accounts.", t: "Each pool has one vault per token, holding the reserves you see on the pool page." },
      { b: "Their owner is a PDA.", t: "The authority is a program-derived address with no private key. No person or company can sign for it directly." },
      { b: "Only the program moves tokens.", t: "Withdrawals happen through the pool's instructions: swap, remove liquidity, claim fees, or admin functions if any — not by a wallet transfer." }
    ],
    blocks: [
      {
        h: "Who controls what",
        table: {
          head: ["Account", "Owner / authority", "Who can move its tokens"],
          rows: [
            ["Your token account", "Your wallet", "You, with your signature"],
            ["Pool vault", "PDA of the DEX program", "The DEX program via swap/withdraw instructions"],
            ["LP token mint", "Token program; mint authority is the pool", "Mint/burn only through the pool program"],
            ["Program admin (if any)", "Program upgrade authority", "Cannot withdraw vault tokens unless the program exposes such an instruction"]
          ]
        }
      },
      {
        h: "Verifying a vault on-chain",
        code: {
          lines: [
            "// 1. read the pool account to find its vault addresses",
            "//    (Raydium/Orca API or the pool state account)",
            "",
            "// 2. for a vault address, read its token account info (jsonParsed):",
            "getAccountInfo(vault, { encoding: \"jsonParsed\" })",
            "//    info.owner = the account's authority (the PDA)",
            "//    info.mint  = which token it holds",
            "//    info.tokenAmount = the reserve balance",
            "",
            "// 3. confirm the authority is a PDA of the DEX program:",
            "//    the address has no private key; it is derived from the program id",
            "//    and the pool's seeds. A vault owned by a normal wallet would be a red flag."
          ]
        }
      },
      {
        h: "What this means in practice",
        p: [
          "The PDA design is what makes “the liquidity is locked in the pool” meaningful: the tokens cannot be swept by a company key. What can happen is that the program has an instruction that withdraws liquidity — for example a swap against the pool always moves tokens out — and anyone who holds LP shares or a position NFT can call withdraw for their share. The pool's own rules decide that, not the vault's owner.",
          "For a token, the vault's token balance is the real reserve behind the price. If someone claims a pool holds “$5M of liquidity,” the vault balances on-chain are the check — not the project's dashboard. You can read them with getTokenAccountBalance."
        ],
        warn: "Sending tokens straight to a pool vault is not a deposit and does not mint LP shares. The program has no instruction to credit a raw transfer to you. Use the DEX's add-liquidity flow."
      }
    ],
    faq: [
      { q: "Can the DEX team take the liquidity from a vault?", a: "Not with a normal wallet key — the vault authority is a PDA with no private key. They could only through an instruction the program exposes, so what matters is what the pool program allows. Standard AMMs do not let admins withdraw user liquidity." },
      { q: "What is a PDA?", a: "A program-derived address: an address computed from a program ID and seeds, with no corresponding private key. The program signs for it inside its own instructions via a special privilege." },
      { q: "Are pool vaults the same as the pool address?", a: "No. The pool address is the program's state account; the vaults are separate SPL token accounts owned by the pool authority." },
      { q: "How do I check that liquidity is really burned or locked?", a: "Look at who holds the LP token supply. If it is held by a burn address and no wallet controls the LP mint authority, the liquidity cannot be withdrawn except through swaps. The vault balance tells you how much is there." }
    ],
    links: [
      { h: "/qa/solana-raydium-pool-reserves-onchain-read.html", t: "Read pool reserves on-chain", d: "How to check a vault's real token balance with RPC." },
      { h: "/glossary/lp-burn.html", t: "LP burn glossary", d: "What burning LP tokens proves about the pool's liquidity." },
      { h: "/qa/solana-mint-address-vs-pool-address.html", t: "Mint vs pool address", d: "How the pool address, vaults and token mint relate." }
    ]
  },
  {
    slug: "solana-swap-simulation-failed-read-logs",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Debug",
    question: "How do I find out why a Solana swap failed from its simulation logs?",
    shortQ: "Call simulateTransaction with the signed or unsigned transaction and read value.logs and value.err — the logs name the failing program, its custom error code and the compute units consumed — or read meta.logMessages from getTransaction if the transaction landed and failed",
    title: "How to Read Solana Swap Simulation Logs and Find the Error | AutoCat",
    desc: "simulateTransaction returns logs, err and unitsConsumed for a swap. Learn to read the failing program, custom error codes and compute usage, and to get logs from a landed failed transaction.",
    keywords: "solana simulate swap logs, simulateTransaction logs, solana swap failed logs, read solana transaction logs, custom program error logs, solana simulation error, solana swap error logs",
    lede: "A failed swap wallet message like “Transaction failed” hides the reason. The chain does not: the program writes a log line for every instruction it invokes, and the simulator returns those logs with the error code. <code>simulateTransaction</code> gives you <code>logs</code>, <code>err</code> and <code>unitsConsumed</code> before you send anything, and a transaction that landed and failed stores the same lines in <code>meta.logMessages</code>.",
    short: [
      { b: "Simulate, do not guess.", t: "simulateTransaction runs the transaction against current state and returns the log lines, the error object and the compute units consumed." },
      { b: "The log names the program and the code.", t: "Look for the line ending “failed: custom program error: 0x1771” — the program named just before it and that code are the reason." },
      { b: "Check compute first.", t: "“Program failed to complete: exceeded maximum number of instructions allowed” or “out of compute” means raise the compute unit limit before changing anything else." }
    ],
    blocks: [
      {
        h: "A simulation request and its response",
        code: {
          lines: [
            "const res = await fetch(RPC_URL, {",
            "  method: \"POST\", headers: { \"content-type\": \"application/json\" },",
            "  body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"simulateTransaction\", params: [",
            "    base64Tx,",
            "    { encoding: \"base64\", sigVerify: false, replaceRecentBlockhash: true, commitment: \"processed\" }",
            "  ] })",
            "}).then(r => r.json());",
            "",
            "const v = res.result.value;",
            "console.log(v.err);           // null if it would succeed, else the error",
            "console.log(v.logs);          // the full program log lines",
            "console.log(v.unitsConsumed); // compute units actually used"
          ]
        }
      },
      {
        h: "Reading the log lines",
        table: {
          head: ["Log line", "What it tells you"],
          rows: [
            ["Program JUP6... invoke [1]", "Jupiter program starts (depth 1 = top-level instruction)"],
            ["Program log: ...", "A message printed by the program itself"],
            ["Program ... failed: custom program error: 0x1771", "That program returned custom error 6001 — often slippage on a swap"],
            ["Program ... failed: custom program error: 0x1", "Usually System program insufficient funds"],
            ["Program ... consumed 45,300 of 200,000 compute units", "Compute used against the limit; exceeding it fails the swap"],
            ["Program ... failed: AccountNotFound", "A required account (often a token account) does not exist"],
            ["Program ... failed: invalid account data", "Wrong account passed or account not initialized"]
          ]
        }
      },
      {
        h: "Getting logs from a transaction that already failed on-chain",
        p: [
          "If you have the signature of a failed transaction, <code>getTransaction</code> with <code>maxSupportedTransactionVersion: 0</code> returns <code>meta.err</code> and <code>meta.logMessages</code> with the same log lines. That is how you debug a swap that landed and reverted after the fact, including the instruction index from <code>InstructionError: [i, ...]</code>.",
          "Simulation and real execution can disagree: a simulation that passes can fail on-chain if state changes before the transaction lands. When that happens, look at whether the failure is a slippage error (state moved) or something structural."
        ],
        note: "The wallet's own error message is a summary, not the diagnostic. Always copy the transaction or the failing log line before asking for help — it names the program and the code."
      }
    ],
    faq: [
      { q: "What is the difference between simulation and the actual transaction?", a: "Simulation runs against a snapshot of current state with no fees and no state change. The real transaction runs when a validator includes it, after other transactions may have changed the accounts." },
      { q: "Why does the log show a failure in a program I never called?", a: "A router or swap program calls other programs internally (CPI). The log shows the whole call stack from depth 1 downward, and the deepest failure is usually the cause." },
      { q: "Does simulateTransaction cost anything?", a: "No. It is a read-only RPC call; nothing is committed and no fee is charged. It does count against the RPC provider's rate limits." },
      { q: "Where do I find the failing instruction index?", a: "In meta.err as InstructionError: [index, error]. The index refers to the top-level instructions in the transaction message, in order — not the inner instructions." }
    ],
    links: [
      { h: "/qa/solana-simulate-transaction-passes-onchain-fails.html", t: "Simulation passes but on-chain fails", d: "Why the two can disagree and which errors point to a state change." },
      { h: "/qa/solana-instruction-error-index.html", t: "InstructionError index explained", d: "How to map InstructionError: [4, ...] to the instruction that failed." },
      { h: "/qa/solana-swap-error-0x1771.html", t: "Swap error 0x1771", d: "The custom error most often seen in a failed swap log." }
    ]
  },
  {
    slug: "solana-swap-error-0x1771",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Errors",
    question: "What does custom program error 0x1771 mean when a Solana swap fails?",
    shortQ: "0x1771 is 6001 in decimal — an Anchor custom error code, and on Jupiter swaps it is commonly SlippageToleranceExceeded, meaning the price moved past your tolerance between quote and execution; the exact meaning depends on which program printed it, so read the log line for the program ID",
    title: "Solana Swap Error 0x1771 (6001): Slippage Exceeded Explained | AutoCat",
    desc: "Custom program error 0x1771 is 6001 in decimal. On Jupiter swaps it usually means slippage tolerance exceeded. Check the failing program ID, then re-quote or adjust size.",
    keywords: "0x1771 solana, custom program error 0x1771, 6001 slippage exceeded jupiter, solana swap error 0x1771, jupiter 6001 error, slippage tolerance exceeded solana, anchor error 6001",
    lede: "A swap transaction that reverts prints something like <code>Program JUP6Lkb... failed: custom program error: 0x1771</code>. The code is a hex custom error: 0x1771 = 6001 decimal. Anchor programs number their custom errors from 6000 upward, and on the Jupiter aggregator 6001 is SlippageToleranceExceeded. It means the pool price moved beyond the slippage you set before the swap landed, so the program refused the fill.",
    short: [
      { b: "0x1771 is decimal 6001.", t: "It is not a built-in Solana error — it is a custom code returned by the program named earlier in the log." },
      { b: "On Jupiter it means slippage exceeded.", t: "The output would have been below the minimum received (or the input above the maximum) you signed, so the swap reverted." },
      { b: "Fix the price, not the fee.", t: "Re-quote right before signing, reduce size if price impact is high, or raise slippage slightly only if the pool justifies it." }
    ],
    blocks: [
      {
        h: "Reading the error line",
        table: {
          head: ["Log line", "Meaning"],
          rows: [
            ["Program JUP6Lkb... failed: custom program error: 0x1771", "Jupiter returned 6001 — slippage tolerance exceeded on the route"],
            ["Program (AMM program ID) failed: custom program error: 0x1771", "Another program also uses 6001 for its own error — check its IDL/docs"],
            ["InstructionError: [2, { Custom: 6001 }]", "The third top-level instruction (index 2) is the one that returned 6001"],
            ["custom program error: 0x1", "System program insufficient funds — a different problem"]
          ]
        }
      },
      {
        h: "Why it happens between quote and execution",
        p: [
          "Your quote is a snapshot. Between the quote and the block that includes your transaction, other trades move the pool. If the fill would be worse than <code>outAmount × (1 − slippage)</code>, the swap program reverts instead of filling at that price. That is the slippage guard working.",
          "Common triggers: a quote left stale in an open confirmation window, a thin pool or memecoin moving fast, a large order with high price impact, or a sandwich bot pushing the price. When the gap is large and your slippage is wide, the fill gets worse instead of reverting."
        ],
        code: {
          lines: [
            "// what the swap program checks (ExactIn):",
            "//   output >= outAmount * (10000 - slippageBps) / 10000",
            "// if the fill would be below that threshold:",
            "//   revert with custom error 6001 (0x1771 on Jupiter)",
            "",
            "// fixes, in order of preference:",
            "// 1. re-quote right before signing (fresh blockhash, fresh route)",
            "// 2. reduce the order size so price impact is smaller",
            "// 3. split into several swaps",
            "// 4. raise slippage only if pool depth justifies it",
            "//    (also widens room for a sandwich)"
          ]
        }
      },
      {
        h: "Distinguishing it from other swap errors",
        p: [
          "A failed swap with 0x1771 means the swap would have been a bad price — the transaction failed safely and you keep your tokens. It is not a drain and not a bug in your wallet.",
          "If the failure instead is “insufficient funds”, “account not found” or “out of compute”, the price is not the issue. Changing slippage will not fix those; they need more SOL, a created token account or a higher compute unit limit."
        ],
        warn: "Do not cure 0x1771 by setting a huge slippage. The next transaction will fill at that worse price, which is exactly what a sandwich bot is waiting for. Re-quote and size down first."
      }
    ],
    faq: [
      { q: "Is 0x1771 always slippage?", a: "On Jupiter's aggregator program, 6001 is its slippage error. Anchor custom codes are per-program, so another program could use 6001 for something else — always read the program ID on the same log line." },
      { q: "Did I lose SOL on a 0x1771 failure?", a: "If the transaction landed and reverted, you paid its base and priority fee but the swap did not execute and your tokens remain. If simulation caught it, you paid nothing." },
      { q: "Why does it fail now when it worked a minute ago?", a: "The pool price moved or the quote is stale. On fast-moving memecoins the same swap can fail repeatedly within seconds; get a fresh quote immediately before signing." },
      { q: "Should I raise slippage to 5% or 10%?", a: "Only as far as the pool's depth requires. A wide tolerance gets the swap through but allows a much worse fill and a sandwich. Splitting the order is usually better than raising slippage." }
    ],
    links: [
      { h: "/guides/calculate-amm-slippage-before-selling.html", t: "Choose slippage from pool depth", d: "Estimate the target price impact before widening your tolerance." },
      { h: "/qa/solana-swap-simulation-failed-read-logs.html", t: "Read swap simulation logs", d: "How to find the failing program and code in the log lines." },
      { h: "/qa/solana-jupiter-expected-output-vs-minimum-received.html", t: "Minimum received explained", d: "The threshold the program checks before reverting with 6001." }
    ]
  },
  {
    slug: "solana-swap-account-not-found-ata",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Errors",
    question: "What does 'Account not found' mean when a Solana swap fails?",
    shortQ: "Account not found on a swap usually means a token account the instruction expects does not exist yet — most often the associated token account for the token you are buying — because the transaction did not include the create-account instruction, or the input account was closed or the mint address is wrong",
    title: "Solana Swap Account Not Found: Missing Token Account Fix | AutoCat",
    desc: "An Account not found error on a Solana swap means a required token account is missing: usually the ATA for the output token. Create it first or let the swap build include the instruction.",
    keywords: "solana swap account not found, account not found solana swap, associated token account missing swap, create ata swap, jupiter account not found, solana token account not found error, swap account does not exist",
    lede: "A swap touches several accounts: your input token account, a pool vault, the output token account and the mint accounts. If any account the instruction list names does not exist, the transaction fails with AccountNotFound. The most common missing one is your <i>associated token account</i> (ATA) for the token you are buying: a token you have never held has no account in your wallet yet, and it has to be created (paying its rent deposit) in the same transaction or before it.",
    short: [
      { b: "A token you never held has no account.", t: "Your wallet needs a token account for each mint it holds. The first swap into a new token has to create that account." },
      { b: "Standard swap flows include the creation.", t: "Jupiter's swap endpoint and most wallets add a create-account instruction automatically. A hand-built transaction or a bot must include it." },
      { b: "Other missing accounts point elsewhere.", t: "A wrong mint address, a closed input account or a missing wrapped SOL account also produce AccountNotFound. Match the account named in the log line." }
    ],
    blocks: [
      {
        h: "Common missing accounts",
        table: {
          head: ["Missing account", "Why", "Fix"],
          rows: [
            ["Output token ATA", "First time holding that token", "Include createAssociatedTokenAccountIdempotent or let the swap build add it"],
            ["Input token ATA", "Never received that token or closed the account", "Check the wallet really holds the token at that mint"],
            ["wSOL account", "Swapping SOL with wrapping disabled in a custom build", "Set wrapAndUnwrapSol true or create the wSOL account yourself"],
            ["Mint account", "Typo in the mint address; token does not exist", "Re-check the mint from the official source"],
            ["Pool vault", "Wrong pool address or pool closed", "Use the pool/DEX's official route"]
          ]
        }
      },
      {
        h: "Adding the create-account instruction",
        code: {
          lines: [
            "// the associated token account for (owner, mint)",
            "const ata = getAssociatedTokenAddressSync(new PublicKey(mint), owner);",
            "",
            "// add an idempotent create instruction before the swap",
            "tx.add(",
            "  createAssociatedTokenAccountIdempotentInstruction(",
            "    payer, ata, owner, new PublicKey(mint)",
            "  )",
            ");",
            "",
            "// idempotent = succeeds even if the account already exists",
            "// the payer covers the 754,475-lamport rent deposit (post-SIMD-0437)",
            "// for a Token-2022 mint pass its program id: TOKEN_2022_PROGRAM_ID"
          ]
        }
      },
      {
        h: "Why the account has to exist before the swap instruction",
        p: [
          "Solana instructions name every account they will touch up front. An AMM swap program expects the output token account to exist so it can transfer tokens into it in the same instruction; it does not create accounts itself. The create-account instruction runs first, then the swap transfers into it.",
          "In a wallet or on Jupiter's site this is handled for you: the swap transaction includes the creation and the review screen shows the one-time rent. If you are calling the swap API to build a transaction for a custom bot, check that the returned transaction contains a create-account instruction — or build the account before sending."
        ],
        warn: "Do not send a custom-built swap without the ATA creation to “save rent”. The transaction will fail and you will pay the fee for nothing. The rent is a deposit you get back when the account is closed."
      }
    ],
    faq: [
      { q: "What does the error look like in the logs?", a: "A log line such as “failed: not enough account keys given to the instruction” or an AccountNotFound line, often following a failed lookup of the ATA. The log names the missing account's role in the instruction." },
      { q: "Why did the swap work before and fail now with Account not found?", a: "If you closed the token account after selling, the account is gone. The next buy must recreate it. Wallets may close empty accounts automatically to recover rent." },
      { q: "Is the rent for the token account lost?", a: "No. 754,475 lamports per 165-byte account at the current rent rate sits in the account. Closing the empty account returns it to the wallet." },
      { q: "Does a Token-2022 token use the same ATA?", a: "The address is derived with the Token-2022 program id instead of the classic Token program, so its ATA is different. Use the correct program id when creating the account." }
    ],
    links: [
      { h: "/qa/solana-associated-token-account-derivation.html", t: "How an ATA is derived", d: "How the associated token account address is computed from owner and mint." },
      { h: "/qa/solana-ata-already-exists-init-if-needed.html", t: "ATA already exists error", d: "Why create-account fails when the account exists and what init-if-needed does." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Account does not exist on a new wallet", d: "The related error on a wallet that has never held SOL." }
    ]
  },
  {
    slug: "solana-defi-program-ids-jupiter-raydium-orca-meteora",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Programs",
    question: "Which program IDs identify Jupiter, Raydium, Orca and Meteora swaps?",
    shortQ: "The main Solana DeFi programs are Jupiter Aggregator v6 (JUP6Lkb…VTaV4), Raydium AMM v4 (675kPX9…t1Mp8), Raydium CLMM (CAMMCzo5…grWqK), Raydium CPMM (CPMMoo8…qKP1C), Orca Whirlpool (whirLbMi…uctyCc) and Meteora DLMM (LBUZKhR…aPwxo) — plus ComputeBudget, the Token programs and the ATA program around every swap",
    title: "Solana DeFi Program IDs: Jupiter, Raydium, Orca, Meteora | AutoCat",
    desc: "Program IDs for Jupiter Aggregator v6, Raydium AMM v4, CLMM and CPMM, Orca Whirlpool, Meteora DLMM, Phoenix, OpenBook and the system programs every swap touches.",
    keywords: "jupiter program id, raydium program id, orca whirlpool program id, meteora dlmm program id, solana dex program address, jupiter aggregator v6 program, solana swap program ids",
    lede: "Every DEX instruction names a program ID, and the program ID is what the chain runs. Knowing the main ones lets you read a swap transaction in a wallet or explorer and tell a Jupiter route through Raydium and Orca from a transaction calling an unknown program. A normal swap combines the router or AMM program with the ComputeBudget program, the Token program (or Token-2022) and the associated token account program.",
    short: [
      { b: "Router: Jupiter v6.", t: "Jupiter's aggregator program builds and executes split routes across the pools named in the quote." },
      { b: "AMMs: one program per pool type.", t: "Raydium has separate programs for AMM v4, CLMM and CPMM; Orca has Whirlpool; Meteora has DLMM and Dynamic AMM." },
      { b: "System programs surround every swap.", t: "ComputeBudget sets compute and priority fee; Token moves the tokens; ATA creates missing token accounts." }
    ],
    blocks: [
      {
        h: "Router and DEX programs",
        table: {
          head: ["Protocol", "Program ID", "Used for"],
          rows: [
            ["Jupiter Aggregator v6", "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4", "Aggregated and split swaps"],
            ["Raydium AMM v4", "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8", "Classic constant-product pools"],
            ["Raydium CLMM", "CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK", "Concentrated liquidity pools"],
            ["Raydium CPMM", "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C", "Constant-product pools without an OpenBook market"],
            ["Orca Whirlpool", "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc", "Concentrated liquidity Whirlpools"],
            ["Meteora DLMM", "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo", "Bins-based liquidity pools"],
            ["Meteora Dynamic AMM", "Eo7WjKq67rjJQSZxS6z3YkapzY3eMj6Xy8X5EQVn5UaB", "Full-range dynamic AMM pools"],
            ["Phoenix", "PhoeNiXZ8ByJGLkxNfZRnkUfjvmuYqLR89jjFHGqdXY", "On-chain order book"]
          ]
        }
      },
      {
        h: "System programs in every swap",
        table: {
          head: ["Program", "Program ID", "Role in a swap"],
          rows: [
            ["ComputeBudget", "ComputeBudget111111111111111111111111111111", "Compute unit limit and priority fee"],
            ["Token", "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", "SPL token transfers"],
            ["Token-2022", "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb", "Token-2022 mints"],
            ["Associated Token Account", "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL", "Creates missing token accounts"],
            ["System", "11111111111111111111111111111111", "SOL transfers and rent"],
            ["SPL Stake Pool", "SPoo1Ku8WFXoNDMHPsrGSTSG1Y47rzgn41SLUNakuHy", "Stake pool deposits and withdrawals"]
          ]
        }
      },
      {
        h: "Checking a program ID on-chain",
        code: {
          lines: [
            "// a real program account is executable and owned by a BPF loader",
            "const info = await connection.getAccountInfo(new PublicKey(programId));",
            "console.log(info.executable, info.owner.toBase58());",
            "",
            "// executable: true",
            "// owner: BPFLoaderUpgradeab1e11111111111111111111111",
            "//        or BPFLoader2111111177CrQwHKwswRx8ibpGebD2516y",
            "",
            "// on Solscan, verified programs carry a program label",
            "// and a large history of invocations"
          ]
        }
      }
    ],
    faq: [
      { q: "Are these program IDs permanent?", a: "Core DEX programs have stable IDs, but protocols add new programs and versions over time (Jupiter has older aggregator versions, Raydium has new pool types). Always read the program ID from the transaction or the protocol's official documentation." },
      { q: "What are Token-2022 and SPL Token in a swap?", a: "Token-2022 is the newer token program with extensions such as transfer fees. A swap touching a Token-2022 mint calls both programs when one leg uses a classic SPL mint and another uses a 2022 mint." },
      { q: "How do I know if a program ID in my transaction is fake?", a: "Compare it with the official program ID from the protocol's docs and check the account is executable and verified on Solscan. A swap that calls an unknown program is a red flag." },
      { q: "Which program should a Jupiter swap call?", a: "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4 (Aggregator v6) plus whichever AMM programs its routePlan names, ComputeBudget, Token and ATA." }
    ],
    links: [
      { h: "/qa/solana-router-program-id-verify.html", t: "Verify a swap's programs", d: "How to list the program IDs inside a transaction before signing." },
      { h: "/qa/solana-mint-address-vs-pool-address.html", t: "Mint vs pool address", d: "Which account is owned by the Token program and which by a DEX." },
      { h: "/glossary/associated-token-account.html", t: "Associated token account glossary", d: "The token account program that creates your token balances." }
    ]
  },
  {
    slug: "solana-sell-large-position-without-price-impact",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Trading",
    question: "How do I sell a large Solana token position without crashing the price?",
    shortQ: "Split the position into tranches that each stay under the pool's impact limit — one or two percent of the token-side reserve — and sell over time or through limit orders, routed through the deepest pool or an aggregator split, because a position larger than the pool's depth cannot leave at the chart price",
    title: "How to Sell a Large Solana Position Without Crashing the Price | AutoCat",
    desc: "Sell a large Solana position in tranches sized to the pool's depth, use limit orders or TWAP, route through deep pools and avoid thin ones. Formula for a safe tranche size inside.",
    keywords: "sell large solana position, avoid price impact selling, sell big bag solana memecoin, twap sell solana, large token sell slippage, how to exit large position dex, limit order sell",
    lede: "The chart price is the price of a tiny trade. A position worth more than a small fraction of the pool's token-side reserve cannot be sold in one transaction without moving the price a long way down. The way out is not a better wallet or more slippage — it is sizing each sale to the depth and spreading the exit: several smaller swaps, limit orders above the market, or a route that splits across pools.",
    short: [
      { b: "Size the tranche to the depth.", t: "Impact on a constant-product pool is size ÷ (reserve + size). A tranche of 1–2% of the token-side reserve costs about 1–2% impact; 20% costs about 17%." },
      { b: "Spread the exit over time.", t: "Multiple transactions give buyers and arbitrageurs time between them. A single 20% sell lands all at once and pays the full impact." },
      { b: "Use limit orders and deep pools.", t: "Resting sell orders get filled by buyers at your price instead of pushing the pool down. An aggregator split across pools spreads the impact further." }
    ],
    blocks: [
      {
        h: "Tranche size against the token-side reserve",
        table: {
          head: ["Sell as % of token-side reserve", "Price impact", "Sell $50,000 into a $1M side"],
          rows: [
            ["1%", "≈ 0.99%", "1 tranche — fine"],
            ["2%", "≈ 1.96%", "1 tranche — acceptable"],
            ["5%", "≈ 4.76%", "2–3 tranches"],
            ["10%", "≈ 9.09%", "4–5 tranches over time"],
            ["20%", "≈ 16.7%", "Split much further or use limit orders"]
          ]
        }
      },
      {
        h: "Working out a safe tranche size",
        code: {
          lines: [
            "// constant-product pool, target max impact I (e.g. 0.01 for 1%)",
            "// impact = size / (reserve + size)  ->  size = reserve * I / (1 - I)",
            "const reserveTokens = 50_000_000;   // token-side pool reserve",
            "const targetImpact = 0.01;",
            "const maxTranche = reserveTokens * targetImpact / (1 - targetImpact);",
            "// = 505,050 tokens per tranche for <= 1% impact",
            "",
            "// number of tranches = your position / maxTranche",
            "// space them out; re-quote each time because the reserve moves"
          ]
        }
      },
      {
        h: "Methods that keep the price up",
        p: [
          "Limit orders (Jupiter limit order or a CLOB like Phoenix) put your sell into a resting order book, so buyers sell into at your price and you do not move the pool yourself. On a liquid order-book pair this can be the cheapest way to exit a large size.",
          "A split route through an aggregator divides the sell across several pools, cutting the impact on each. For a long-tail token with a single pool, there is no split to find — your only lever is tranche size and time. A large holder selling into a shallow pool is also a known event that arbitrageurs and snipers front-run; private routing or a Jito bundle can reduce that."
        ],
        warn: "If your position is a large fraction of the entire pool, there is no strategy that exits it at the chart price. The pool's depth is the maximum anyone can take out at a reasonable price; plan for the pool to reprice as you sell."
      }
    ],
    faq: [
      { q: "What is a reasonable price impact for a sell?", a: "One to two percent is the usual threshold for a careful exit. Above that the cost of the trade is larger than most fee savings and it is worth splitting further." },
      { q: "Does selling in tranches avoid the price impact?", a: "It reduces the impact per transaction and gives the market time to absorb, but the total impact of selling the whole position still exists — buyers have to absorb the supply." },
      { q: "Can I use a TWAP bot on Solana?", a: "Yes. Some bots and order programs split an order into timed slices. A simple script doing the same with the swap API works on Solana; each slice still pays network fees." },
      { q: "Why did my sell execute far below the quote?", a: "The pool moved between quote and execution, a searcher front-ran you, or your slippage was wide enough to allow the bad fill. Re-quote right before signing and check the price impact before submitting." }
    ],
    links: [
      { h: "/qa/solana-constant-product-price-impact-formula.html", t: "Price impact formula", d: "The arithmetic behind the tranche-size table." },
      { h: "/qa/solana-liquidity-depth-vs-market-cap.html", t: "Depth vs market cap", d: "Whether a token's liquidity can absorb your position at all." },
      { h: "/qa/solana-onchain-orderbook-vs-jupiter-limit-order.html", t: "Limit order options", d: "Two ways to put a sell in waiting instead of pushing the pool down." }
    ]
  },
  {
    slug: "solana-decode-swap-transaction-tokens-amounts",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Transaction",
    question: "How do I decode a Solana swap transaction to see the tokens and amounts?",
    shortQ: "Call getTransaction with jsonParsed and read meta.preTokenBalances and meta.postTokenBalances — each entry gives owner, mint and uiTokenAmount with decimals, so subtracting pre from post for the wallet's owner shows exactly which tokens went out and which came in, down to the raw amount",
    title: "How to Decode a Solana Swap: Tokens and Amounts from RPC | AutoCat",
    desc: "getTransaction with jsonParsed returns preTokenBalances and postTokenBalances per account with mint, owner and decimals. Subtract for your wallet to see the exact swap amounts and realised price.",
    keywords: "decode solana swap transaction, solana transaction token balance change, getTransaction jsonParsed swap, preTokenBalances postTokenBalances, solana swap amounts rpc, parse solana swap, solana tx token transfers",
    lede: "A Solana swap transaction is a list of instructions, and most of them are not readable without knowing each AMM's data layout. You rarely need to decode the instructions themselves: the transaction's meta section records every token account's balance before and after the transaction. Comparing those entries for your wallet gives the exact tokens swapped and the amounts, including decimals.",
    short: [
      { b: "Balances are already parsed.", t: "meta.preTokenBalances and meta.postTokenBalances list account index, mint, owner and uiTokenAmount with the raw amount and decimals." },
      { b: "Subtract for your wallet.", t: "For each balance owned by your wallet, post minus pre tells you what changed; the token that left is the input and the one that arrived is the output." },
      { b: "Use the raw amount for price.", t: "Divide raw amounts with the mint's decimals, then output ÷ input gives the effective price you actually got." }
    ],
    blocks: [
      {
        h: "Requesting the transaction",
        code: {
          lines: [
            "const tx = await rpc(\"getTransaction\", [",
            "  signature,",
            "  { encoding: \"jsonParsed\", maxSupportedTransactionVersion: 0 }",
            "]);",
            "",
            "const pre = tx.meta.preTokenBalances;",
            "const post = tx.meta.postTokenBalances;",
            "// each entry: { accountIndex, mint, owner, uiTokenAmount: {",
            "//   amount: \"raw base units\", decimals: 6, uiAmountString: \"1.234\" } }"
          ]
        }
      },
      {
        h: "Computing the swap for your wallet",
        code: {
          lines: [
            "const OWNER = wallet.publicKey.toBase58();",
            "const byMint = (list) => Object.fromEntries(",
            "  list.filter(b => b.owner === OWNER)",
            "      .map(b => [b.mint, BigInt(b.uiTokenAmount.amount)])",
            ");",
            "const before = byMint(pre), after = byMint(post);",
            "",
            "for (const mint of new Set([...Object.keys(before), ...Object.keys(after)])) {",
            "  const delta = (after[mint] ?? 0n) - (before[mint] ?? 0n);",
            "  console.log(mint, delta.toString());",
            "}",
            "// negative delta = token sold, positive = token received",
            "// SOL changes are in meta.preBalances / postBalances (lamports)"
          ]
        }
      },
      {
        h: "What the numbers include",
        p: [
          "The balance delta is the realised result of the whole transaction — route, split, fees in the pool token and all. It is the right number to compare with your quote: if the output is above the minimum received you signed, the swap behaved as allowed.",
          "If SOL is one side of the swap, its change includes the network fee and any token account rent paid in the same transaction. Read <code>preBalances</code>/<code>postBalances</code> for the wallet account, and separate the fee from the swap amount using <code>meta.fee</code>.",
          "Inner instruction data (the individual token transfers inside a routed swap) is in <code>meta.innerInstructions</code> with parsed <code>transfer</code> or <code>transferChecked</code> instructions. They show each leg separately, but the balance deltas are simpler for the totals."
        ],
        note: "If a token is missing from postTokenBalances, the transaction closed that token account after emptying it. Its pre amount is the full amount that left the account."
      }
    ],
    faq: [
      { q: "Why are the amounts raw integers?", a: "SPL token amounts are stored in the smallest unit. uiTokenAmount gives amount (raw), decimals and uiAmountString (human). Use the raw amount for exact math and the uiAmountString for display." },
      { q: "Can I decode the swap instructions themselves?", a: "You can — the instruction data is base64 or base58 and each AMM has its own layout — but the balance deltas answer “what did the wallet actually swap” without needing every program's decoder." },
      { q: "Where is the priority fee in the transaction?", a: "It is inside meta.fee together with the base fee. To see the split, read the ComputeBudget instructions or Solscan's fee breakdown." },
      { q: "Why does the token delta differ from what my wallet shows?", a: "Wallets may show a cached balance. Compare the pre/post balances in this transaction with your current token account balance to see later trades." }
    ],
    links: [
      { h: "/qa/solana-token-amount-decimals-uiamount.html", t: "Decimals and uiAmount", d: "How raw token amounts map to human decimals." },
      { h: "/qa/solana-solscan-swap-fee-breakdown-read.html", t: "Read fees on Solscan", d: "Where the fee, rent and tip appear in a transaction's display." },
      { h: "/qa/solana-instruction-error-index.html", t: "InstructionError index", d: "Reading the instruction error when a swap fails on-chain." }
    ]
  },
  {
    slug: "solana-dex-pool-arbitrage-price-gap",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · DEX",
    question: "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
    shortQ: "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and arbitrageurs buy in the cheaper pool and sell in the dearer one, usually in one atomic bundle, until the gap shrinks to the trading cost",
    title: "Why Two Solana Pools Show Different Prices (and Who Arbitrages) | AutoCat",
    desc: "Each pool prices a token from its own reserves, so prices differ. Arbitrageurs buy in the cheap pool and sell in the expensive one to close the gap until it equals fees and slippage.",
    keywords: "solana price difference between pools, dex arbitrage solana, why prices differ on raydium orca, solana arbitrage bot, price gap pools jito bundle, dex price discrepancy, atomic arbitrage solana",
    lede: "A token does not have one price on Solana; each pool is its own market maker with its own reserves and fee tier. The same token can quote 0.0010 SOL in a Raydium pool and 0.0012 SOL in an Orca pool at the same second. The gap is not free money for long: arbitrage bots buy where it is cheap and sell where it is dearer until the two prices converge to within the cost of closing the gap.",
    short: [
      { b: "Each pool prices alone.", t: "Price is reserves ratio × curve. Two pools with different reserves or fee tiers can quote different prices for the same token." },
      { b: "Arbitrage is the closing force.", t: "A bot buys in the cheaper pool and sells in the dearer one, moving both prices toward each other until the profit no longer covers fees and slippage." },
      { b: "A persisting gap is a warning.", t: "If two pools keep different prices for a long time, one is probably thin, stale, or not the same token — check the mints and liquidity before calling it an opportunity." }
    ],
    blocks: [
      {
        h: "An arbitrage trade across two pools",
        p: [
          "Pool A prices TOKEN at 0.0010 SOL; pool B prices it at 0.0012 SOL, fee 0.25% each. Buy 1,000 TOKEN in A for 1.0 SOL plus fee and impact, sell them in B for 1.2 SOL minus fee and impact: the difference, after costs, is the arbitrage profit."
        ],
        table: {
          head: ["Step", "Pool", "Result"],
          rows: [
            ["Buy 1,000 TOKEN", "Pool A (cheap)", "Price in A rises from 0.0010"],
            ["Sell 1,000 TOKEN", "Pool B (dear)", "Price in B falls from 0.0012"],
            ["Profit = gap − fees − slippage", "Both", "Gap closes toward the trading cost"],
            ["Repeat until gap ≈ cost", "Both", "No more profitable arbitrage"]
          ]
        }
      },
      {
        h: "Why this happens as a Jito bundle",
        code: {
          lines: [
            "// an atomic arbitrage bundle:",
            "//   tx1: swap SOL -> TOKEN on pool A",
            "//   tx2: swap TOKEN -> SOL on pool B",
            "//   (tip instruction in the bundle)",
            "",
            "// atomicity means the bot never holds TOKEN in between:",
            "//   either both swaps land together and profit, or neither lands.",
            "",
            "// the price gap after arbitrage is roughly:",
            "//   fee_A + fee_B + slippage_A + slippage_B",
            "// so a 0.3% + 0.3% fee pair can keep a ~0.6% gap without anyone bothering"
          ]
        }
      },
      {
        h: "When the gap is not a normal arbitrage",
        p: [
          "A gap larger than fees plus normal slippage should be eaten in seconds by bots. If it is not, check three things first: whether the two pools trade the same mint (a copycat token can look identical by name), whether one pool has almost no liquidity (its price is meaningless for any size), and whether its pool state is stale or frozen.",
          "A pool can also be gated — a transfer fee, a paused program or a freeze — that stops arbitrage from completing. For a trader, the safe rule is to quote through an aggregator that compares pools and picks the real route, rather than trusting a single DEX screen showing a better price."
        ],
        warn: "If a pool advertises a price far away from every other market and keeps it, it is usually a trap: a different mint, a locked pool or a fake pool. Verify the mint address and the pool before you try to buy the “discount.”"
      }
    ],
    faq: [
      { q: "Why did the same token show different prices on Jupiter and Raydium?", a: "Jupiter quotes a route across pools. Raydium's page shows that pool's own spot price. A price impact from a large quote or different reserves explains a small gap; check the mints if it is large." },
      { q: "Can I arbitrage between two Solana pools myself?", a: "Bots with low-latency feeds and Jito bundles do it constantly. A manual wallet swap is too slow for the normal gaps, which are at or below the fees." },
      { q: "Does arbitrage raise the price toward the “true” price?", a: "It moves both pools toward each other. Neither pool has to be “true”; the average of deep pools is what the market agrees on." },
      { q: "Why do two pools keep a gap of around 0.5%?", a: "That is roughly the round-trip fee and slippage to close it. A trade to capture the gap would cost as much as the gap itself." }
    ],
    links: [
      { h: "/qa/solana-verify-raydium-pool-official.html", t: "Verify the official pool", d: "How to check a pool is the real market before trusting its price." },
      { h: "/qa/solana-raydium-pool-reserves-onchain-read.html", t: "Read a pool's reserves on-chain", d: "Check a pool's real vault balances before trusting its price." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "How an aggregator compares pools and picks the best route." }
    ]
  },
  {
    slug: "solana-token-only-sol-pair-liquidity",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "Why does a new Solana token have only a SOL pair and no USDC pool?",
    shortQ: "New Solana tokens launch with a SOL pool because SOL is the native asset every wallet holds for fees and deposits, one pool is enough for aggregators to route SOL or USDC into the token, and a USDC pair costs extra liquidity to set up only after the token has real volume",
    title: "Why New Solana Tokens Launch With a SOL Pair Only | AutoCat",
    desc: "New Solana tokens pair with SOL first: every wallet holds SOL for fees, one pool gives the token a price route, and aggregators hop through SOL from USDC. USDC pools come later with volume.",
    keywords: "new solana token sol pair, why solana tokens paired with sol, token usdc pool solana, sol quote asset, token sol liquidity, why no usdc pool, solana token price in sol",
    lede: "On Solana, SOL is the currency every wallet already has: it pays fees, covers token account rent and is what a new buyer swaps from first. So a new token launches with a token/SOL pool. That one pool is enough to give it a market price, because an aggregator can route USDC → SOL → token through it. A token/USDC pool is a second, later step that needs its own liquidity and is worth it only once there is real volume to justify a separate pool.",
    short: [
      { b: "SOL is the common currency.", t: "Every wallet holds SOL for fees and deposits. A token paired with SOL lets any of them buy with one swap." },
      { b: "One pool gives the price.", t: "Token/SOL reserves set the token's SOL price, and its USD price is that times the SOL/USD rate." },
      { b: "USDC pools come later.", t: "A USDC pool needs its own liquidity deposited and earns fees only if traders prefer a stable pair — usually after the token has volume." }
    ],
    blocks: [
      {
        h: "What the pair choice means",
        table: {
          head: ["Pair type", "Setup", "Who uses it"],
          rows: [
            ["TOKEN / SOL", "One pool at launch, SOL is the quote", "Most buyers, traders starting from SOL"],
            ["TOKEN / USDC", "Second pool with its own liquidity", "Traders holding stablecoins, larger and cautious buyers"],
            ["TOKEN / USDT or another", "Less common", "A stablecoin holder route or a project-specific market"],
            ["No pool (bonding curve)", "Launchpad stage before a pool exists", "Before graduation; no AMM route yet"]
          ]
        }
      },
      {
        h: "Routing from USDC through the SOL pool",
        code: {
          lines: [
            "// you hold USDC and want a token that only has a TOKEN/SOL pool:",
            "// leg 1: USDC -> wSOL (via the SOL/USDC pool or Jupiter)",
            "// leg 2: wSOL -> TOKEN (the TOKEN/SOL pool)",
            "",
            "// Jupiter does this automatically as a multi-hop route:",
            "GET /swap/v1/quote?inputMint=EPjFW...USDC&outputMint=<TOKEN>&amount=...",
            "// routePlan shows the USDC -> SOL and SOL -> TOKEN legs",
            "",
            "// price of the token in USD =",
            "//   token price in SOL * SOL price in USD"
          ]
        }
      },
      {
        h: "Why projects do not open a USDC pool on day one",
        p: [
          "Every pool needs liquidity. Splitting a small launch fund between a SOL pool and a USDC pool makes both thinner and raises price impact on each. One deeper SOL pool is a better market for the same capital, and aggregators route from any starting token through it.",
          "A second pool also creates a second price that has to be kept in line by arbitrage. Once a token has enough volume, a USDC pool can attract stablecoin traders and become a useful second market — until then it mostly splits depth."
        ],
        note: "If a new token's only pair is TOKEN/USDC with no SOL pool, that is unusual — check whether the USDC mint is the real official one and whether the project actually created that pool."
      }
    ],
    faq: [
      { q: "Can I buy a SOL-paired token with USDC?", a: "Yes. The aggregator routes USDC → SOL → token in one transaction. You pay both legs' fees and price impact, and the routePlan shows the hops." },
      { q: "Why does the token's USD price move when SOL moves?", a: "Its pool price is denominated in SOL. If SOL falls 5% in dollars and the token's SOL price is unchanged, its USD price falls 5% too." },
      { q: "When does a token get a USDC pool?", a: "Usually when the project or a market maker deposits stablecoin liquidity to capture stablecoin traders. There is no rule — some tokens never have one and rely on the SOL pool plus aggregation." },
      { q: "What if there is only a TOKEN/USDC pool and no SOL pool?", a: "Buying with SOL routes SOL → USDC → token. That is fine if both mints and the pool are genuine; verify the USDC mint address before trusting the pair." }
    ],
    links: [
      { h: "/qa/solana-jupiter-route-plan-read.html", t: "Read the routePlan", d: "See the USDC → SOL → token hops and where each leg trades." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "How reserves in the SOL pool set the token's SOL price." },
      { h: "/qa/solana-anyone-can-create-pool-my-token.html", t: "Anyone can create a pool for your token", d: "Why a second pool can appear whether the project wants one or not." }
    ]
  },
  {
    slug: "solana-anyone-can-create-pool-my-token",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "Can anyone create a liquidity pool for my token on a Solana DEX?",
    shortQ: "Yes — Raydium, Orca and Meteora pool creation is permissionless, so anyone can open a pool pairing your mint with SOL, USDC or any other token, including with a copycat mint or tiny liquidity; the project cannot block it, only publish its official pool and mints and make the real pool deep and obvious",
    title: "Anyone Can Create a Liquidity Pool for Your Token | AutoCat",
    desc: "Solana DEX pools are permissionless: anyone can pair your token's mint with SOL, USDC or a fake mint. Projects cannot block it, but they can publish official pools and mints and verify liquidity.",
    keywords: "anyone can create pool for my token, permissionless liquidity pool solana, fake pool for my token, copycat token pool, raydium anyone create pool, orca create pool permissionless, protect token from fake pool",
    lede: "On Solana's main DEXs there is no listing committee. Creating a pool is a program call that anyone can make for any two mints. That is good for launching — your project can open a market in minutes — and it means someone else can also open a pool that pairs your token with SOL, with USDC, with a counterfeit mint, or with a few dollars of liquidity just to look listed. Your token cannot stop them; your community can be taught which pool and which mint are real.",
    short: [
      { b: "Pool creation is permissionless.", t: "Any wallet can create a pool for any mint pair on Raydium CPMM, Orca or Meteora. Nothing on-chain asks the project's permission." },
      { b: "Fake pools and copycat mints appear.", t: "Someone can pair your real token with a fake USDC, or a copycat token with SOL, or open a pool with minimal liquidity to claim a listing." },
      { b: "The defence is a clear official market.", t: "Publish your official mint and pool addresses, keep the real pool deep and liquid, and tell users how to verify before trading." }
    ],
    blocks: [
      {
        h: "What anyone can do with your mint",
        table: {
          head: ["Action", "Can anyone do it?", "What it means for you"],
          rows: [
            ["Create a pool of your token with SOL or USDC", "Yes", "A second market with its own price; usually harmless if it is thin"],
            ["Create a pool of a copycat mint with SOL", "Yes", "Buyers who grab the wrong mint buy a fake token"],
            ["Add or remove liquidity in your pool", "Yes", "Anyone can LP; removing liquidity can move the price"],
            ["Use your mint in a fake airdrop or claim page", "Yes", "Off-chain scam; the mint can be real while the site is not"],
            ["Change the token's name or metadata", "Only if they hold the update authority", "If the project renounced the authority, no one can"]
          ]
        }
      },
      {
        h: "How to make the official market easy to verify",
        code: {
          lines: [
            "// publish these on the official site and socials, pinned:",
            "//   token mint address",
            "//   main pool address(es) and the DEX",
            "//   a link to the DEX swap page for the pair",
            "",
            "// and keep the real pool deep:",
            "//   - the official pool holds most of the token's liquidity",
            "//   - LP tokens are locked or burned so the pool cannot be pulled",
            "//   - the project's posts point to the pool id, not just the token name",
            "",
            "// users verify by:",
            "//   comparing the mint with the official one, then the pool id",
            "//   not searching by ticker or trusting a DM address"
          ]
        }
      },
      {
        h: "What a fake pool can and cannot do",
        p: [
          "A fake pool cannot drain your official pool or your treasury; it is a separate pool that someone paid to create. Its danger is social: buyers who trust a ticker or a chat link may buy from the wrong pool or the wrong mint, and a “we are listed on DEX X” claim can be backed by a pool with $50 in it.",
          "Some fake pools exist to make a token appear tradable so scammers can sell a token they cannot sell elsewhere — a copycat mint in a pool with the real name. Others are made to lure liquidity providers. In both cases, the check is the same: the mint first, then the pool, then the depth."
        ],
        warn: "Do not ask the DEX to take a fake pool down — DEXs do not police listings. Warn users with the official mint and pool addresses, and keep the official pool deep enough that the real market is obvious."
      }
    ],
    faq: [
      { q: "Can I prevent anyone from creating a pool for my token?", a: "No. Pool creation is permissionless on the main Solana DEXs. The only way to stop a pool for the mint is not to have a public mint; token authority controls do not cover external pool programs." },
      { q: "What if someone creates a pool with a copycat mint?", a: "It holds the fake token, not yours. Users who check the mint address will not confuse it. Publishing and repeating the official mint is the main defence." },
      { q: "Does a second pool for my token hurt me?", a: "A thin second pool is mostly harmless — aggregators pick the deep pool. It can confuse users if it shows a weird price, so pointing people to the official pool page helps." },
      { q: "Can someone remove liquidity from my official pool?", a: "Only whoever holds the LP tokens or position. If the project's LP tokens are burned or locked, nobody can withdraw them; swaps still move the reserves, but the liquidity stays." }
    ],
    links: [
      { h: "/qa/solana-verify-raydium-pool-official.html", t: "Verify the official Raydium pool", d: "How users check which pool for a pair is the real one." },
      { h: "/qa/solana-lst-mint-address-verify-real.html", t: "Verify a real mint address", d: "Why a token's name and symbol do not prove its identity." },
      { h: "/qa/solana-mint-address-vs-pool-address.html", t: "Mint vs pool address", d: "The two addresses a project should publish and explain." }
    ]
  }

];
