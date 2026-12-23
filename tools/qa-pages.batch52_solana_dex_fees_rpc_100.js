#!/usr/bin/env node
/* =====================================================================
   Batch 52 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-jupiter-swap-failed-custom-error-6001",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why does a Jupiter swap land as failed with custom error 6001?",
    "shortQ": "Custom error 6001 is SlippageToleranceExceeded from Jupiter's own on chain program: the route executed at a price worse than the quoted minimum amount out, so the instruction aborted. In practice the price moved between the quote and the landing slot, or the slippageBps was too tight for a volatile token.",
    "title": "Jupiter Swap Failed: Custom Error 6001 | AutoCat",
    "desc": "Custom error 6001 is SlippageToleranceExceeded from Jupiter's own on chain program: the route executed at a price worse than the quoted minimum amount out, so the instruction aborted.",
    "keywords": "solana jupiter swap failed custom, solana · jupiter & raydium, why does a jupiter swap land as failed with custom error 6001",
    "lede": "Jupiter builds the route as an on chain program call, so the slippage limit is enforced by the program itself and a breach reverts the whole swap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Custom error 6001 is SlippageToleranceExceeded from Jupiter's own on chain program: the route executed at a price worse than the quoted minimum amount out, so the instruction aborted."
      },
      {
        "b": "Most common cause.",
        "t": "The quote was fetched seconds earlier and the pool price moved before the transaction landed."
      },
      {
        "b": "The fix.",
        "t": "Fetch a fresh quote right before sending and rebuild the transaction from it."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Jupiter builds the route as an on chain program call, so the slippage limit is enforced by the program itself and a breach reverts the whole swap."
        ],
        "code": {
          "lines": [
            "// transaction meta log",
            "\"Program ... returned error: custom program error: 0x1771\"",
            "0x1771 = 6001 = SlippageToleranceExceeded",
            "// fix path",
            "re-quote -> raise slippageBps slightly -> resend with fresh blockhash"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quote was fetched seconds earlier and the pool price moved before the transaction landed.",
          "slippageBps was set too low for a thin or volatile pool.",
          "A transfer fee or priority fee change cut the amount received below the minimum."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch a fresh quote right before sending and rebuild the transaction from it.",
          "Raise slippageBps within a range you accept, or reduce the trade size to lower price impact.",
          "Resend with a new blockhash; do not retry the same expired transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Jupiter swap land as failed with custom error 6001?",
        "a": "Custom error 6001 is SlippageToleranceExceeded from Jupiter's own on chain program: the route executed at a price worse than the quoted minimum amount out, so the instruction aborted. In practice the price moved between the quote and the landing slot, or the slippageBps was too tight for a volatile token."
      },
      {
        "q": "Did the swap cost me anything?",
        "a": "The transaction failed, so only the network fee and any priority fee were charged; no tokens moved."
      },
      {
        "q": "Is 6001 a Jupiter API error?",
        "a": "No, it is the on chain program error number; the API itself returns HTTP errors separately."
      },
      {
        "q": "Should I set slippage to 100 percent?",
        "a": "No, a high slippage accepts a bad price, so prefer a smaller trade or a fresher quote."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-orca-whirlpool-swap-estimate-instruction.html",
        "t": "How do I simulate an Orca Whirlpool swap before sending it?",
        "d": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the…"
      },
      {
        "h": "/qa/solana-impermanent-loss-formula-50-50.html",
        "t": "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
        "d": "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 — a…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-maxhops-param-quote",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What does the maxHops parameter change in a Jupiter quote?",
    "shortQ": "maxHops sets the maximum number of swap legs a route may use, so a value of 1 returns only direct pool routes and a higher value allows multi-hop paths through intermediate mints. A lower value gives fewer, simpler routes that cost less compute but may quote a worse price on a thin market.",
    "title": "Jupiter maxHops: Limit Route Length | AutoCat",
    "desc": "maxHops sets the maximum number of swap legs a route may use, so a value of 1 returns only direct pool routes and a higher value allows multi-hop paths through intermediate mints.",
    "keywords": "solana jupiter maxhops param quote, solana · jupiter & raydium, what does the maxhops parameter change in a jupiter quote",
    "lede": "Every extra hop adds pool instructions and accounts to the transaction, which is why the router lets you cap the route length.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "maxHops sets the maximum number of swap legs a route may use, so a value of 1 returns only direct pool routes and a higher value allows multi-hop paths through intermediate mints."
      },
      {
        "b": "Why it happens.",
        "t": "A long route failed simulation because the transaction exceeded the compute or size limit."
      },
      {
        "b": "What to do.",
        "t": "Use maxHops to shorten the route when transaction size or compute is the problem."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Every extra hop adds pool instructions and accounts to the transaction, which is why the router lets you cap the route length."
        ],
        "code": {
          "lines": [
            "GET /quote?inputMint=SOL&outputMint=<mint>&amount=...&maxHops=1",
            "// maxHops=1 -> direct pool only",
            "// default allows multi-hop routes through intermediate tokens",
            "// fewer hops -> smaller tx, often worse price"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A long route failed simulation because the transaction exceeded the compute or size limit.",
          "The quote used an intermediate token with very little liquidity and the fill was worse.",
          "The caller assumed maxHops limited the number of pools inside a DEX route rather than the total legs."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use maxHops to shorten the route when transaction size or compute is the problem.",
          "Compare the price with and without the cap before setting one in production.",
          "Combine maxHops with restrictIntermediateTokens when the token is a major asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the maxHops parameter change in a Jupiter quote?",
        "a": "maxHops sets the maximum number of swap legs a route may use, so a value of 1 returns only direct pool routes and a higher value allows multi-hop paths through intermediate mints. A lower value gives fewer, simpler routes that cost less compute but may quote a worse price on a thin market."
      },
      {
        "q": "Does maxHops make the swap cheaper?",
        "a": "It can reduce compute and account count, but the pool fee and price impact may rise."
      },
      {
        "q": "Is maxHops allowed on the swap endpoint too?",
        "a": "The route is built by the quote, and the swap endpoint takes the quote response, so set it on the quote."
      },
      {
        "q": "What is the default?",
        "a": "The router's own default when the parameter is omitted, which allows longer routes."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-raydium-farm-staking-lp-rewards.html",
        "t": "How does Raydium farm staking work for LP tokens, and how do I claim rewards?",
        "d": "A Raydium farm lets you stake your LP tokens or your CLMM position NFT to earn reward tokens emitted by the farm, on top of the pool fees —…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-bin-out-of-range.html",
        "t": "Why does my Meteora DLMM position show out of range or fail with InvalidPosition when I add liquidity?",
        "d": "A DLMM position only earns when the pool's active bin sits inside its lower and upper bin range; out of range means the price walked past…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-exclude-dexes-param",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I exclude a specific DEX from a Jupiter route?",
    "shortQ": "The quote endpoint accepts dexes or excludeDexes lists by label, so you can force routing only through chosen venues or skip one you do not trust. Labels come from the Jupiter program list, and a token that only trades on the excluded DEX returns no route instead of falling back to it.",
    "title": "Jupiter excludeDexes: Skip a DEX in Routing | AutoCat",
    "desc": "The quote endpoint accepts dexes or excludeDexes lists by label, so you can force routing only through chosen venues or skip one you do not trust.",
    "keywords": "solana jupiter exclude dexes param, solana · jupiter & raydium, how do i exclude a specific dex from a jupiter route",
    "lede": "The router labels every pool by its venue and filters the graph before searching for a route.",
    "short": [
      {
        "b": "In short.",
        "t": "The quote endpoint accepts dexes or excludeDexes lists by label, so you can force routing only through chosen venues or skip one you do not trust."
      },
      {
        "b": "Usual trigger.",
        "t": "A token's only pool sits on the excluded venue, so the quote returns no route."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the exact labels from Jupiter's program or dex list before filtering."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The router labels every pool by its venue and filters the graph before searching for a route."
        ],
        "code": {
          "lines": [
            "GET /quote?inputMint=...&outputMint=...&amount=...",
            "  &excludeDexes=Raydium CLMM,Pump.fun",
            "// or",
            "  &dexes=Raydium,Meteora DLMM",
            "// labels are case-sensitive strings from the program list"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A token's only pool sits on the excluded venue, so the quote returns no route.",
          "The DEX label was misspelled, so the filter was ignored or matched nothing.",
          "The excluded DEX still appears because the route used a different pool on the same venue label."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the exact labels from Jupiter's program or dex list before filtering.",
          "Fall back to no filter if the filtered quote returns no route.",
          "Verify the chosen route in routePlan to see which pools the swap actually uses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I exclude a specific DEX from a Jupiter route?",
        "a": "The quote endpoint accepts dexes or excludeDexes lists by label, so you can force routing only through chosen venues or skip one you do not trust. Labels come from the Jupiter program list, and a token that only trades on the excluded DEX returns no route instead of falling back to it."
      },
      {
        "q": "Can I combine dexes and excludeDexes?",
        "a": "The API expects one approach; pick an allow list or an exclude list per request."
      },
      {
        "q": "Does exclusion change the fee?",
        "a": "It can, since different venues charge different fees and have different depth."
      },
      {
        "q": "What happens if no route remains?",
        "a": "The quote returns an error such as no route found rather than an empty route."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-jupiter-ultra-gasless-swap-sol.html",
        "t": "What is Jupiter Ultra, and why does it say my swap is gasless?",
        "d": "Jupiter Ultra routes a swap through market makers and bundles the network fee into the quote, so you do not pay SOL gas separately; you…"
      },
      {
        "h": "/qa/solana-clmm-narrow-range-fee-apr-risk.html",
        "t": "Why does a narrow CLMM range earn more fees but fail more often?",
        "d": "Concentrating liquidity into a narrow price range makes your capital a larger share of the active liquidity while the price is inside it,…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-quote-minimum-received-zero",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why is the minimum received amount zero in my Jupiter quote?",
    "shortQ": "minimumReceived is derived from outAmount and slippageBps, so it becomes zero only when slippageBps is extremely high or the quoted outAmount is tiny, or when the response is an exact-out quote with different fields. A zero minimum means the swap would accept any output, which removes the slippage protection the program enforces.",
    "title": "Jupiter minimumReceived Zero: Slippage Bps | AutoCat",
    "desc": "minimumReceived is derived from outAmount and slippageBps, so it becomes zero only when slippageBps is extremely high or the quoted outAmount is tiny, or when the response is an exact-out quote with…",
    "keywords": "solana jupiter quote minimum received, solana · jupiter & raydium, why is the minimum received amount zero in my jupiter quote",
    "lede": "The minimum amount out is the number that turns the slippage setting into an on chain check.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "minimumReceived is derived from outAmount and slippageBps, so it becomes zero only when slippageBps is extremely high or the quoted outAmount is tiny, or when the response is an exact-out quote with different fields."
      },
      {
        "b": "Common trigger.",
        "t": "slippageBps was set to 10,000 or close to it and zeroed the floor."
      },
      {
        "b": "What fixes it.",
        "t": "Set a normal slippageBps, such as 50 to 500 depending on the token."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The minimum amount out is the number that turns the slippage setting into an on chain check."
        ],
        "code": {
          "lines": [
            "minimumReceived = floor(outAmount * (10000 - slippageBps) / 10000)",
            "slippageBps=50   -> 0.5% below outAmount",
            "slippageBps=10000 -> minimumReceived = 0",
            "// tiny outAmount rounding to 0 also gives 0"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "slippageBps was set to 10,000 or close to it and zeroed the floor.",
          "The token has very few decimals or the amount is so small the rounding reaches zero.",
          "The quote was requested in exact-out mode where otherAmountThreshold plays that role."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set a normal slippageBps, such as 50 to 500 depending on the token.",
          "Check otherAmountThreshold in the quote response for the effective limit.",
          "Trade a larger amount if the amount is so small that rounding gives a zero minimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the minimum received amount zero in my Jupiter quote?",
        "a": "minimumReceived is derived from outAmount and slippageBps, so it becomes zero only when slippageBps is extremely high or the quoted outAmount is tiny, or when the response is an exact-out quote with different fields. A zero minimum means the swap would accept any output, which removes the slippage protection the program enforces."
      },
      {
        "q": "Is minimumReceived the same as otherAmountThreshold?",
        "a": "They describe the same threshold from the quote; the swap program uses the minimum amount out field."
      },
      {
        "q": "Can a zero minimum be accepted by the program?",
        "a": "Yes, the program will accept any output, which is exactly why it is dangerous on volatile tokens."
      },
      {
        "q": "Does slippageBps of 50 always mean 0.5 percent?",
        "a": "Yes, basis points are hundredths of a percent, so 50 bps is 0.5 percent and 100 bps is 1 percent."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-slippage-bps-10000-meaning.html",
        "t": "What does slippage in basis points (10,000) mean?",
        "d": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%. A slippageBps of 50 means the minimum received is…"
      },
      {
        "h": "/qa/solana-jupiter-swap-fee-breakdown.html",
        "t": "What fees are included in a Jupiter swap, and who keeps each one?",
        "d": "A Jupiter swap bundles several costs: the AMM pool fee inside the quoted price, Solana's 5,000-lamport base fee per signature, an optional…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-two-transactions-route",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why does Jupiter split my swap into two transactions?",
    "shortQ": "A route that needs more accounts or compute than one Solana transaction can carry is split into setup or cleanup instructions and the swap itself, or into two halves that must both land. Transaction size limits and compute limits decide the split, so a large multi-hop route or a wrapped SOL step is the usual reason.",
    "title": "Jupiter Split Swap Into Two Transactions | AutoCat",
    "desc": "A route that needs more accounts or compute than one Solana transaction can carry is split into setup or cleanup instructions and the swap itself, or into two halves that must both land.",
    "keywords": "solana jupiter swap two transactions, solana · jupiter & raydium, why does jupiter split my swap into two transactions",
    "lede": "Solana caps a transaction at 1,232 bytes and a fixed compute budget, and Jupiter's route builder has to fit its instructions into that.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A route that needs more accounts or compute than one Solana transaction can carry is split into setup or cleanup instructions and the swap itself, or into two halves that must both land."
      },
      {
        "b": "Most common cause.",
        "t": "The route included many pools and could not fit in a single legacy transaction."
      },
      {
        "b": "The fix.",
        "t": "Use the swap-instructions endpoint and send the instructions in the documented order."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Solana caps a transaction at 1,232 bytes and a fixed compute budget, and Jupiter's route builder has to fit its instructions into that."
        ],
        "code": {
          "lines": [
            "// response fields to check",
            "swapTransaction  base64 tx (single)",
            "// or /swap-instructions:",
            "setupInstructions[]  (create ATA, wrap SOL)",
            "swapInstruction",
            "cleanupInstructions[] (unwrap, close)",
            "// all must land in order"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The route included many pools and could not fit in a single legacy transaction.",
          "The input is native SOL and the wrap/unwrap instructions pushed the transaction over the size limit.",
          "A new token account had to be created in a separate instruction before the swap."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the swap-instructions endpoint and send the instructions in the documented order.",
          "Add an address lookup table to move accounts out of the static key list and shrink the message.",
          "If two transactions are required, send them back to back and check both signatures."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Jupiter split my swap into two transactions?",
        "a": "A route that needs more accounts or compute than one Solana transaction can carry is split into setup or cleanup instructions and the swap itself, or into two halves that must both land. Transaction size limits and compute limits decide the split, so a large multi-hop route or a wrapped SOL step is the usual reason."
      },
      {
        "q": "Do both transactions pay fees?",
        "a": "Yes, each transaction pays its own base fee and priority fee."
      },
      {
        "q": "What if the first lands and the second fails?",
        "a": "The chain is left in the intermediate state, such as a wrapped SOL account, which a later cleanup can fix."
      },
      {
        "q": "Is splitting a sign of a bad route?",
        "a": "It is a size constraint, not a quality signal; the price can still be the best route."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-raydium-clmm-position-tick-spacing-multiple.html",
        "t": "Why must Raydium CLMM position ticks be multiples of tick spacing?",
        "d": "A Raydium CLMM pool allows positions only at ticks that are multiples of the pool's tick spacing (for example 1, 10 or 60 depending on the…"
      },
      {
        "h": "/qa/solana-raydium-launchlab-pool-state.html",
        "t": "What does a Raydium LaunchLab pool state store?",
        "d": "A Raydium LaunchLab pool state account stores the token mint, the quote mint (usually SOL or USDC), the curve type and curve parameters,…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-limit-order-close-rent-refund",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I close a finished Jupiter limit order and get its rent back?",
    "shortQ": "Each Jupiter limit order lives in its own order account that holds a rent deposit, and closing the order returns that deposit to the maker. A filled or cancelled order can be closed from the order view or through the program's close instruction, and an open order must be cancelled before it can be closed.",
    "title": "Jupiter Limit Order Close and Rent Refund | AutoCat",
    "desc": "Each Jupiter limit order lives in its own order account that holds a rent deposit, and closing the order returns that deposit to the maker.",
    "keywords": "solana jupiter limit order close, solana · jupiter & raydium, how do i close a finished jupiter limit order and get its rent back",
    "lede": "The limit order program creates an account per order, so the rent stays locked until that account is closed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Each Jupiter limit order lives in its own order account that holds a rent deposit, and closing the order returns that deposit to the maker."
      },
      {
        "b": "Why it happens.",
        "t": "The order was filled but never closed, so the rent deposit stayed locked in the order account."
      },
      {
        "b": "What to do.",
        "t": "Open the limit order page, filter by filled and close every completed order."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The limit order program creates an account per order, so the rent stays locked until that account is closed."
        ],
        "code": {
          "lines": [
            "// order lifecycle",
            "open -> (fill | cancel) -> close",
            "close accounts: [order, maker (signer), destination]",
            "// rent returns to destination",
            "// closing an open order is rejected until cancelled"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The order was filled but never closed, so the rent deposit stayed locked in the order account.",
          "The order is still open and the close instruction was rejected.",
          "The maker signed with a different account than the order owner."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the limit order page, filter by filled and close every completed order.",
          "Cancel any open order you no longer want before closing it.",
          "Check the order account on the explorer to confirm it is closed and the rent returned."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a finished Jupiter limit order and get its rent back?",
        "a": "Each Jupiter limit order lives in its own order account that holds a rent deposit, and closing the order returns that deposit to the maker. A filled or cancelled order can be closed from the order view or through the program's close instruction, and an open order must be cancelled before it can be closed."
      },
      {
        "q": "Does closing an order withdraw tokens?",
        "a": "No, filled tokens are already in your wallet; closing only removes the order account and returns rent."
      },
      {
        "q": "How much rent is in an order account?",
        "a": "It is the rent-exempt deposit for that account size, which you can query with getMinimumBalanceForRentExemption."
      },
      {
        "q": "Can someone else close my order?",
        "a": "No, only the maker's signature can cancel or close the order."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The constant-product pool type and who earns its fees."
      },
      {
        "h": "/qa/solana-jupiter-exact-out-swap.html",
        "t": "What is an exact-out swap on Jupiter, and when should I use it?",
        "d": "An exact-out swap asks Jupiter for a precise output amount — you specify how many tokens you want to receive and the quote sets a maximum…"
      },
      {
        "h": "/qa/solana-raydium-swap-slippage-error-fix.html",
        "t": "Why does my Raydium swap fail with a slippage error, and how do I fix it?",
        "d": "Raydium rejects a swap when the pool price moves beyond your slippage tolerance before the transaction lands (AmountOutLessThanMin or…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-dca-close-rent-refund",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I close a finished Jupiter DCA order to reclaim its rent?",
    "shortQ": "A Jupiter DCA order keeps its own program account with a rent deposit, and once the order is completed or cancelled you can close it to get the lamports back. Unspent input tokens are returned during the cancel step, and the close step removes the account so the deposit returns to the owner.",
    "title": "Jupiter DCA Close: Reclaim Order Rent | AutoCat",
    "desc": "A Jupiter DCA order keeps its own program account with a rent deposit, and once the order is completed or cancelled you can close it to get the lamports back.",
    "keywords": "solana jupiter dca close rent, solana · jupiter & raydium, how do i close a finished jupiter dca order to reclaim its rent",
    "lede": "The DCA program holds each order in an account with a vault, so rent and any leftover tokens are released only by cancelling and closing.",
    "short": [
      {
        "b": "In short.",
        "t": "A Jupiter DCA order keeps its own program account with a rent deposit, and once the order is completed or cancelled you can close it to get the lamports back."
      },
      {
        "b": "Usual trigger.",
        "t": "The order finished its cycles but the account was never closed and the rent stayed locked."
      },
      {
        "b": "How to resolve it.",
        "t": "Open the DCA page, select the completed or cancelled order and choose close."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The DCA program holds each order in an account with a vault, so rent and any leftover tokens are released only by cancelling and closing."
        ],
        "code": {
          "lines": [
            "// DCA order account holds: input vault, rent deposit, schedule",
            "// cancel: returns unspent input to the owner",
            "// close: returns rent lamports to the owner",
            "// both are separate instructions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The order finished its cycles but the account was never closed and the rent stayed locked.",
          "The user cancelled and expected the rent back in the same step, but the account was still open.",
          "The order's input vault still had tokens that needed the cancel instruction to return."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the DCA page, select the completed or cancelled order and choose close.",
          "Cancel an active order first so the unspent balance comes back.",
          "Verify the order account is closed on the explorer after the transaction confirms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a finished Jupiter DCA order to reclaim its rent?",
        "a": "A Jupiter DCA order keeps its own program account with a rent deposit, and once the order is completed or cancelled you can close it to get the lamports back. Unspent input tokens are returned during the cancel step, and the close step removes the account so the deposit returns to the owner."
      },
      {
        "q": "What happens to the remaining input tokens?",
        "a": "They are returned to the owner wallet when the DCA order is cancelled."
      },
      {
        "q": "Can I reuse the order account?",
        "a": "No, a closed order account is gone; a new DCA order creates a new account."
      },
      {
        "q": "Is the fee larger for closing?",
        "a": "No, closing is an ordinary transaction with the normal base fee plus any priority fee you set."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-raydium-clmm-price-out-of-bounds-deposit.html",
        "t": "Why does Raydium CLMM say my deposit price is out of bounds?",
        "d": "The message means your requested price range cannot be used on that pool — usually the boundaries are outside the pool's allowed tick range…"
      },
      {
        "h": "/qa/solana-slippage-bps-10000-meaning.html",
        "t": "What does slippage in basis points (10,000) mean?",
        "d": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%. A slippageBps of 50 means the minimum received is…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-perps-add-collateral-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I add collateral to a Jupiter Perps position?",
    "shortQ": "Adding collateral to a Jupiter Perps position deposits additional tokens into the position's custody and credits the same position, which raises the liquidation price away from the entry. The add-collateral request is built on the API, signed by the owner and executed on chain, and the position key stays the same.",
    "title": "Jupiter Perps Add Collateral Step by Step | AutoCat",
    "desc": "Adding collateral to a Jupiter Perps position deposits additional tokens into the position's custody and credits the same position, which raises the liquidation price away from the entry.",
    "keywords": "solana jupiter perps add collateral, solana · jupiter & raydium, how do i add collateral to a jupiter perps position",
    "lede": "Jupiter Perps keeps positions in a program account keyed by owner and side, so adding collateral is a deposit flow rather than a new order.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Adding collateral to a Jupiter Perps position deposits additional tokens into the position's custody and credits the same position, which raises the liquidation price away from the entry."
      },
      {
        "b": "Common trigger.",
        "t": "The request used the position key of a closed position and the API rejected it."
      },
      {
        "b": "What fixes it.",
        "t": "Read the position's key and collateral mint from the position list first."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Jupiter Perps keeps positions in a program account keyed by owner and side, so adding collateral is a deposit flow rather than a new order."
        ],
        "code": {
          "lines": [
            "// flow",
            "POST /perps/add-collateral  { owner, position, collateralMint, amount }",
            "-> returns transaction(s) to sign",
            "owner signs and sends",
            "position.collateralUsd increases, liquidation price moves away"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The request used the position key of a closed position and the API rejected it.",
          "The token mint is not the custody's accepted collateral mint for that pool.",
          "The owner signed a stale transaction whose blockhash had expired."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the position's key and collateral mint from the position list first.",
          "Sign and send the transaction returned by the API promptly.",
          "Check the new collateral and liquidation price in the position view."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add collateral to a Jupiter Perps position?",
        "a": "Adding collateral to a Jupiter Perps position deposits additional tokens into the position's custody and credits the same position, which raises the liquidation price away from the entry. The add-collateral request is built on the API, signed by the owner and executed on chain, and the position key stays the same."
      },
      {
        "q": "Does adding collateral change the entry price?",
        "a": "No, the entry price stays; the liquidation price moves farther from it."
      },
      {
        "q": "Can I add a different token than the position's collateral?",
        "a": "The collateral mint must match the custody's accepted mint for that position."
      },
      {
        "q": "Is there a fee for adding collateral?",
        "a": "The API quotes the request fees; adding collateral normally costs only the transaction and swap fees."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/solana-jupiter-perps-borrow-fee-funding.html",
        "t": "How does the Jupiter Perps borrow fee (funding) work, and why is my position losing value while the price is flat?",
        "d": "Jupiter Perps charges an hourly borrow fee on the position's notional size, paid to the liquidity pool; even when the price does not move,…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-tick-array-error.html",
        "t": "Why does Orca Whirlpool return “TickArrayNotFound” or a tick-array error?",
        "d": "Whirlpool stores prices in fixed tick arrays of 88 ticks, and the array for each price level a swap crosses has to be initialized and…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-perps-decrease-position-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How does decreasing a Jupiter Perps position work?",
    "shortQ": "A decrease-position request closes part or all of a Jupiter Perps position by returning collateral and realized profit or loss to the owner, and a full decrease closes the position account. The request specifies the size or the USD amount to close, and the slippage setting bounds how far the execution price can move.",
    "title": "Jupiter Perps Decrease Position: Partial Close | AutoCat",
    "desc": "A decrease-position request closes part or all of a Jupiter Perps position by returning collateral and realized profit or loss to the owner, and a full decrease closes the position account.",
    "keywords": "solana jupiter perps decrease position, solana · jupiter & raydium, how does decreasing a jupiter perps position work",
    "lede": "Closing a position is a program instruction built by the API, and the owner signs a transaction that settles against the pool's custody tokens.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A decrease-position request closes part or all of a Jupiter Perps position by returning collateral and realized profit or loss to the owner, and a full decrease closes the position account."
      },
      {
        "b": "Most common cause.",
        "t": "The requested size exceeded the position's current size and the API rejected it."
      },
      {
        "b": "The fix.",
        "t": "Read the current size and collateral from the position before building the request."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Closing a position is a program instruction built by the API, and the owner signs a transaction that settles against the pool's custody tokens."
        ],
        "code": {
          "lines": [
            "POST /perps/decrease-position",
            "{ owner, position, sizeUsdDelta, collateralUsdDelta, slippageBps }",
            "-> transaction(s) to sign",
            "// full close: sizeUsdDelta = entire size",
            "// profitable close pays out collateral + pnl"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The requested size exceeded the position's current size and the API rejected it.",
          "Slippage was too tight in a fast market, so the close failed.",
          "The position was already in the process of liquidation when the decrease was sent."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the current size and collateral from the position before building the request.",
          "Use a moderate slippage for closures during volatility.",
          "Retry with updated values if the first request was built on stale position data."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does decreasing a Jupiter Perps position work?",
        "a": "A decrease-position request closes part or all of a Jupiter Perps position by returning collateral and realized profit or loss to the owner, and a full decrease closes the position account. The request specifies the size or the USD amount to close, and the slippage setting bounds how far the execution price can move."
      },
      {
        "q": "Does a partial close keep the same position?",
        "a": "Yes, the position key stays and its size and collateral are reduced."
      },
      {
        "q": "Can I close with a profit?",
        "a": "Yes, the realized profit is paid with the returned collateral if the position is in profit."
      },
      {
        "q": "What if the position is liquidatable?",
        "a": "A decrease that arrives too late can fail because liquidators or the oracle take priority."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-clmm-fee-growth-inside-outside.html",
        "t": "What are fee growth inside and outside in a CLMM position?",
        "d": "A CLMM pool tracks a global cumulative fee per unit of liquidity (feeGrowthGlobal) for each token. A position accrues fees only while the…"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-perps-jlp-deposit-withdraw",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I deposit into or withdraw from the Jupiter JLP pool?",
    "shortQ": "JLP is the liquidity provider token for Jupiter Perps: depositing one of the pool's accepted tokens mints JLP, and withdrawing burns JLP for the basket of assets, subject to the pool's withdrawal limits. The pool earns trading fees and takes the other side of trader profit and loss, so JLP price rises or falls with pool performance.",
    "title": "Jupiter JLP Deposit and Withdraw | AutoCat",
    "desc": "JLP is the liquidity provider token for Jupiter Perps: depositing one of the pool's accepted tokens mints JLP, and withdrawing burns JLP for the basket of assets, subject to the pool's withdrawal…",
    "keywords": "solana jupiter perps jlp deposit, solana · jupiter & raydium, how do i deposit into or withdraw from the jupiter jlp pool",
    "lede": "JLP is a share of the perps liquidity pool, so its value is the pool's assets divided by the JLP supply.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "JLP is the liquidity provider token for Jupiter Perps: depositing one of the pool's accepted tokens mints JLP, and withdrawing burns JLP for the basket of assets, subject to the pool's withdrawal limits."
      },
      {
        "b": "Why it happens.",
        "t": "The withdrawal was blocked because the pool's utilization was above its limit."
      },
      {
        "b": "What to do.",
        "t": "Check the pool's current withdrawal limit and utilization before planning a large exit."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "JLP is a share of the perps liquidity pool, so its value is the pool's assets divided by the JLP supply."
        ],
        "code": {
          "lines": [
            "// pool tokens",
            "JLP = pool assets (SOL, ETH, WBTC, USDC, USDT) / JLP supply",
            "deposit token -> mint JLP at pool price",
            "withdraw JLP -> burn for the basket or a single token",
            "// withdrawal limit: utilization of the pool"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdrawal was blocked because the pool's utilization was above its limit.",
          "Depositing a token that is not part of the basket required a swap step first.",
          "The user expected JLP to be pegged to one dollar rather than to the pool value."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's current withdrawal limit and utilization before planning a large exit.",
          "Deposit the token that is underweight in the basket for the best mint rate.",
          "Withdraw to a single token or the basket whichever the UI offers at a better rate."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit into or withdraw from the Jupiter JLP pool?",
        "a": "JLP is the liquidity provider token for Jupiter Perps: depositing one of the pool's accepted tokens mints JLP, and withdrawing burns JLP for the basket of assets, subject to the pool's withdrawal limits. The pool earns trading fees and takes the other side of trader profit and loss, so JLP price rises or falls with pool performance."
      },
      {
        "q": "Is JLP stable in price?",
        "a": "No, JLP tracks the pool's value, which moves with trading fees and trader profits."
      },
      {
        "q": "What fees do JLP holders earn?",
        "a": "A share of trading fees and liquidation fees, reflected in the JLP price."
      },
      {
        "q": "Why can withdrawals be limited?",
        "a": "The pool must keep enough liquidity for traders and its utilization cap protects solvency."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      },
      {
        "h": "/qa/solana-pool-invariant-constant-product-lp-mint.html",
        "t": "How many LP tokens are minted when I add liquidity to a constant-product pool?",
        "d": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-price-api-v3-no-price",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why does the Jupiter Price API v3 return no price for a token?",
    "shortQ": "The Price API returns an entry for a mint only when its routable liquidity meets the service's minimum, so a very new or illiquid token comes back with no price or is omitted. Tokens with a price can still show a stale value, so check the timestamp field and the pool the price was derived from.",
    "title": "Jupiter Price API v3 Returns No Price | AutoCat",
    "desc": "The Price API returns an entry for a mint only when its routable liquidity meets the service's minimum, so a very new or illiquid token comes back with no price or is omitted.",
    "keywords": "solana jupiter price api v3, solana · jupiter & raydium, why does the jupiter price api v3 return no price for a token",
    "lede": "The price service samples DEX pools it can route through, and a token without enough pool depth does not get a quote.",
    "short": [
      {
        "b": "In short.",
        "t": "The Price API returns an entry for a mint only when its routable liquidity meets the service's minimum, so a very new or illiquid token comes back with no price or is omitted."
      },
      {
        "b": "Usual trigger.",
        "t": "The token is new and has no pool that meets the service's liquidity threshold."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the mint address on an explorer to confirm it exists and has a pool."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The price service samples DEX pools it can route through, and a token without enough pool depth does not get a quote."
        ],
        "code": {
          "lines": [
            "GET /price/v3?ids=<mint1>,<mint2>",
            "// response: { mint: { usdPrice, blockId, decimals, priceChange24h } }",
            "// missing mint -> no routable liquidity",
            "// blockId -> the slot the price came from"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token is new and has no pool that meets the service's liquidity threshold.",
          "The mint address was pasted with a wrong character and no such mint exists.",
          "The request was rate-limited or the ids list was over the per-request limit."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the mint address on an explorer to confirm it exists and has a pool.",
          "Read the price from a route quote for the token instead of the price endpoint.",
          "Batch ids within the documented limit and respect rate limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the Jupiter Price API v3 return no price for a token?",
        "a": "The Price API returns an entry for a mint only when its routable liquidity meets the service's minimum, so a very new or illiquid token comes back with no price or is omitted. Tokens with a price can still show a stale value, so check the timestamp field and the pool the price was derived from."
      },
      {
        "q": "Is the price the same as a swap quote?",
        "a": "No, the price is an aggregate estimate; the quote includes the impact for your specific amount."
      },
      {
        "q": "How fresh is the price?",
        "a": "It is derived from a recent slot; the blockId field tells you which one."
      },
      {
        "q": "Does v3 replace v2?",
        "a": "Yes, v3 is the current price endpoint and v2 is deprecated, so new code should use v3."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The constant-product pool type and who earns its fees."
      },
      {
        "h": "/qa/solana-jupiter-split-route-multiple-pools.html",
        "t": "Why does Jupiter split my swap across several pools instead of using one?",
        "d": "Jupiter splits a swap across several pools because no single pool can fill a large order at the best price: it compares routes across…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-swap-estimate-instruction.html",
        "t": "How do I simulate an Orca Whirlpool swap before sending it?",
        "d": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-token-api-v2-tags",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What do the tag lists on Jupiter Token API v2 mean?",
    "shortQ": "The Token API v2 returns tags that describe a token's venue and status, such as verified, strict, or the launchpad it came from, alongside its name, symbol and mint. Tags come from indexing and community checks rather than from a guarantee, so a token without the verified tag is not necessarily a scam and a verified tag is not an audit.",
    "title": "Jupiter Token API v2 Tags Explained | AutoCat",
    "desc": "The Token API v2 returns tags that describe a token's venue and status, such as verified, strict, or the launchpad it came from, alongside its name, symbol and mint.",
    "keywords": "solana jupiter token api v2, solana · jupiter & raydium, what do the tag lists on jupiter token api v2 mean",
    "lede": "The token API indexes mints that trade on known venues and attaches labels so interfaces can filter them.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The Token API v2 returns tags that describe a token's venue and status, such as verified, strict, or the launchpad it came from, alongside its name, symbol and mint."
      },
      {
        "b": "Common trigger.",
        "t": "A token appears without a tag because the indexer has not seen enough trading yet."
      },
      {
        "b": "What fixes it.",
        "t": "Trust the mint address and the pool, not the tag list, for token identity."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The token API indexes mints that trade on known venues and attaches labels so interfaces can filter them."
        ],
        "code": {
          "lines": [
            "GET /tokens/v2/search?query=<mint or symbol>",
            "// fields per token",
            "id, name, symbol, icon, decimals, tokenProgram, tags[], daily_volume",
            "// tags: e.g. 'verified', 'strict', launchpad names"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token appears without a tag because the indexer has not seen enough trading yet.",
          "A copied ticker appears with the same symbol but a different mint and different tags.",
          "A tag like verified was read as an endorsement rather than an indexing label."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Trust the mint address and the pool, not the tag list, for token identity.",
          "Read the tokenProgram field to see if the mint is Token-2022 or classic SPL.",
          "Search by mint rather than by symbol to avoid the wrong asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the tag lists on Jupiter Token API v2 mean?",
        "a": "The Token API v2 returns tags that describe a token's venue and status, such as verified, strict, or the launchpad it came from, alongside its name, symbol and mint. Tags come from indexing and community checks rather than from a guarantee, so a token without the verified tag is not necessarily a scam and a verified tag is not an audit."
      },
      {
        "q": "Is the token icon official?",
        "a": "It comes from the metadata URI the token creators published, which anyone can create."
      },
      {
        "q": "Does a missing tag matter?",
        "a": "It means the indexer has little data on the token, so check the pool and holders yourself before trading it."
      },
      {
        "q": "Which program field tells me the token standard?",
        "a": "The tokenProgram field holds the program id that owns the mint, either classic SPL Token or Token-2022."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-swap-account-not-found-ata.html",
        "t": "What does 'Account not found' mean when a Solana swap fails?",
        "d": "Account not found on a swap usually means a token account the instruction expects does not exist yet — most often the associated token…"
      },
      {
        "h": "/qa/solana-raydium-clmm-fee-tier-how-to-pick.html",
        "t": "How do I choose a fee tier for a Raydium CLMM pool?",
        "d": "Pick the fee tier by the pair's volatility and volume: low tiers (around 0.01–0.05%) suit stable or correlated pairs where trades are large…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-feeaccount-param",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What does the feeAccount parameter do on the Jupiter swap request?",
    "shortQ": "feeAccount passes the token account that receives the integrator fee set by platformFeeBps on the quote, so a wallet or service can take its cut from a routed swap. It must be a token account for the output mint of that quote, and the fee is taken from the swap output rather than added on top.",
    "title": "Jupiter feeAccount: Integrator Fees | AutoCat",
    "desc": "feeAccount passes the token account that receives the integrator fee set by platformFeeBps on the quote, so a wallet or service can take its cut from a routed swap.",
    "keywords": "solana jupiter swap feeaccount param, solana · jupiter & raydium, what does the feeaccount parameter do on the jupiter swap request",
    "lede": "The integrator fee is a share of the swap output sent to the fee account you name, and it lowers what the user receives.",
    "short": [
      {
        "b": "The short answer.",
        "t": "feeAccount passes the token account that receives the integrator fee set by platformFeeBps on the quote, so a wallet or service can take its cut from a routed swap."
      },
      {
        "b": "Most common cause.",
        "t": "The fee account was for a different mint than the quote output and the swap failed."
      },
      {
        "b": "The fix.",
        "t": "Create or find the integrator's token account for the output mint before building the swap."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The integrator fee is a share of the swap output sent to the fee account you name, and it lowers what the user receives."
        ],
        "code": {
          "lines": [
            "// 1. quote with platformFeeBps=100 (1%)",
            "GET /quote?...&platformFeeBps=100",
            "// 2. swap",
            "POST /swap { quoteResponse, userPublicKey, feeAccount: '<token account of output mint>' }",
            "// fee is paid in the output mint"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The fee account was for a different mint than the quote output and the swap failed.",
          "platformFeeBps was set but feeAccount was omitted, so the API rejected the request.",
          "The user compared the quote to a swap without the fee and thought the price was worse."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Create or find the integrator's token account for the output mint before building the swap.",
          "Disclose the platform fee rate in your UI when it is non-zero.",
          "Set platformFeeBps on the quote, not only on the swap call."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the feeAccount parameter do on the Jupiter swap request?",
        "a": "feeAccount passes the token account that receives the integrator fee set by platformFeeBps on the quote, so a wallet or service can take its cut from a routed swap. It must be a token account for the output mint of that quote, and the fee is taken from the swap output rather than added on top."
      },
      {
        "q": "Who pays the integrator fee?",
        "a": "It is deducted from the swap output, so the user receives less of the output token."
      },
      {
        "q": "Can the fee account change between quote and swap?",
        "a": "No, it must match the quote's output mint for the fee to be routed there."
      },
      {
        "q": "Is the fee the same as the referral fee?",
        "a": "Both are integrator fees; use the parameter pair that matches the API version you call."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-jupiter-quote-swap-api-integration.html",
        "t": "How do I call the Jupiter quote and swap API to build a swap in my own app?",
        "d": "GET /quote with inputMint, outputMint, amount (base units) and slippageBps, then POST /swap with the quoteResponse and the user's public…"
      },
      {
        "h": "/qa/solana-jupiter-perps-liquidation-price.html",
        "t": "How does Jupiter Perps calculate liquidation price and keep my position safe?",
        "d": "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-api-key-rate-limit-headers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do Jupiter API keys change rate limits and which endpoints need one?",
    "shortQ": "Jupiter's public lite endpoints work without a key under a shared rate limit, while keyed endpoints raise the limit and are required for some services, so a 429 on the free endpoint usually means the shared quota is exhausted. The response headers and the API portal show the current limits and the tier your key has.",
    "title": "Jupiter API Keys and Rate Limits | AutoCat",
    "desc": "Jupiter's public lite endpoints work without a key under a shared rate limit, while keyed endpoints raise the limit and are required for some services, so a 429 on the free endpoint usually means the…",
    "keywords": "solana jupiter api key rate, solana · jupiter & raydium, how do jupiter api keys change rate limits and which endpoints need one",
    "lede": "The public API and the keyed API are separate gateways, and the key also identifies your usage for quotas.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Jupiter's public lite endpoints work without a key under a shared rate limit, while keyed endpoints raise the limit and are required for some services, so a 429 on the free endpoint usually means the shared quota is exhausted."
      },
      {
        "b": "Why it happens.",
        "t": "A bot polls the quote endpoint in a loop and hits the shared limit of the keyless endpoint."
      },
      {
        "b": "What to do.",
        "t": "Cache quotes briefly and back off on 429 using the Retry-After header."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The public API and the keyed API are separate gateways, and the key also identifies your usage for quotas."
        ],
        "code": {
          "lines": [
            "// common responses",
            "429 Too Many Requests  Retry-After: seconds",
            "401 Unauthorized       missing or invalid key",
            "// header to watch",
            "x-ratelimit-remaining / x-ratelimit-reset"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A bot polls the quote endpoint in a loop and hits the shared limit of the keyless endpoint.",
          "The API key was sent as a query parameter instead of the expected header.",
          "The key's tier does not include the service being called, such as the pro swap API."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cache quotes briefly and back off on 429 using the Retry-After header.",
          "Send the key in the header the documentation names and use the matching base URL.",
          "Check your tier and request limits in the Jupiter portal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Jupiter API keys change rate limits and which endpoints need one?",
        "a": "Jupiter's public lite endpoints work without a key under a shared rate limit, while keyed endpoints raise the limit and are required for some services, so a 429 on the free endpoint usually means the shared quota is exhausted. The response headers and the API portal show the current limits and the tier your key has."
      },
      {
        "q": "Does an API key change the swap price?",
        "a": "No, it changes access and rate limits; pricing comes from the route and pools."
      },
      {
        "q": "What should I do on a 429?",
        "a": "Wait for the reset window and retry with jitter rather than hammering the endpoint."
      },
      {
        "q": "Is the key secret?",
        "a": "Yes, keep it on the server and never expose it in client-side code."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-orca-whirlpool-tick-spacing-price-range.html",
        "t": "How does tick spacing affect an Orca Whirlpool price range?",
        "d": "In an Orca Whirlpool, tick spacing sets how many ticks apart initialized ticks can be, and it is tied to the pool's fee tier (for example 1…"
      },
      {
        "h": "/qa/solana-raydium-clmm-position-nft-transfer.html",
        "t": "What is a Raydium CLMM position NFT, and how do I transfer or burn it?",
        "d": "Raydium CLMM gives each liquidity position its own NFT that records the tick range and liquidity, so transferring the NFT transfers the…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-limit-order-cancel-authority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Who can cancel my Jupiter limit order?",
    "shortQ": "Only the maker's key can cancel a Jupiter limit order, and a separate cancel authority can be set when the order is created to let another address cancel on the maker's behalf. The cancel authority cannot change the price or withdraw the funds; it can only close the order and return the tokens and rent to the maker's destination.",
    "title": "Jupiter Limit Order Cancel Authority | AutoCat",
    "desc": "Only the maker's key can cancel a Jupiter limit order, and a separate cancel authority can be set when the order is created to let another address cancel on the maker's behalf.",
    "keywords": "solana jupiter limit order cancel, solana · jupiter & raydium, who can cancel my jupiter limit order",
    "lede": "The order stores a maker and an optional cancel authority, and the cancel instruction accepts either signature.",
    "short": [
      {
        "b": "In short.",
        "t": "Only the maker's key can cancel a Jupiter limit order, and a separate cancel authority can be set when the order is created to let another address cancel on the maker's behalf."
      },
      {
        "b": "Usual trigger.",
        "t": "A service signed as cancel authority but the order was created without that field set."
      },
      {
        "b": "How to resolve it.",
        "t": "Set the cancel authority explicitly at order creation if you want a bot to cancel."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The order stores a maker and an optional cancel authority, and the cancel instruction accepts either signature."
        ],
        "code": {
          "lines": [
            "// order account fields",
            "maker, inputMint, outputMint, makingAmount, takingAmount, cancelAuthority",
            "// cancel signed by maker OR cancelAuthority",
            "// funds go back to maker's token account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A service signed as cancel authority but the order was created without that field set.",
          "The user assumed anyone could cancel a stale order and waited for a third party.",
          "The maker key had been rotated to a new wallet and could not sign for the old order."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set the cancel authority explicitly at order creation if you want a bot to cancel.",
          "Cancel from the maker wallet when no authority was set.",
          "Check the order's cancel authority on the explorer if cancel fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can cancel my Jupiter limit order?",
        "a": "Only the maker's key can cancel a Jupiter limit order, and a separate cancel authority can be set when the order is created to let another address cancel on the maker's behalf. The cancel authority cannot change the price or withdraw the funds; it can only close the order and return the tokens and rent to the maker's destination."
      },
      {
        "q": "Can the cancel authority change the order price?",
        "a": "No, cancel authority only allows cancelling; the order terms are fixed."
      },
      {
        "q": "Can it withdraw to itself?",
        "a": "No, the funds always return to the maker account; the cancel authority only triggers the cancel."
      },
      {
        "q": "Can the cancel authority be removed?",
        "a": "Yes, the maker can update or clear the cancel authority while the order is still open."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-orca-whirlpool-ticks-to-price-calc.html",
        "t": "How do I convert Orca Whirlpool ticks into a lower and upper price?",
        "d": "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus…"
      },
      {
        "h": "/qa/solana-orca-swap-slippage-failed.html",
        "t": "Why does my Orca swap fail with slippage exceeded, and how do I fix it?",
        "d": "Orca swaps revert when the Whirlpool price moves past your slippage tolerance before the transaction lands; refresh the quote, reduce size…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-collect-fees-owner-only",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Who can collect the fees from a Raydium CLMM position?",
    "shortQ": "A Raydium CLMM position is an NFT, and the fees are collected by the wallet that owns that position NFT or by an authority it has approved. If you transfer the position NFT, the new owner collects all unclaimed fees, so the fees stay with the NFT rather than with the wallet that opened the position.",
    "title": "Raydium CLMM Fees: Owner of the Position NFT | AutoCat",
    "desc": "A Raydium CLMM position is an NFT, and the fees are collected by the wallet that owns that position NFT or by an authority it has approved.",
    "keywords": "solana raydium clmm collect fees, solana · jupiter & raydium, who can collect the fees from a raydium clmm position",
    "lede": "The CLMM position account delegates authority to the position NFT's owner, so ownership of the token decides who can withdraw fees and liquidity.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Raydium CLMM position is an NFT, and the fees are collected by the wallet that owns that position NFT or by an authority it has approved."
      },
      {
        "b": "Common trigger.",
        "t": "The position NFT was sold in a marketplace and the buyer collected the accrued fees."
      },
      {
        "b": "What fixes it.",
        "t": "Check who owns the position NFT before collecting fees."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The CLMM position account delegates authority to the position NFT's owner, so ownership of the token decides who can withdraw fees and liquidity."
        ],
        "code": {
          "lines": [
            "position NFT owner -> authority for the position",
            "collect fees: [owner signer, positionNftAccount, poolState, ...]",
            "// transfer NFT -> fee rights move with it",
            "// fees accrue to the position, not the wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position NFT was sold in a marketplace and the buyer collected the accrued fees.",
          "The owner tried to collect from a wallet that no longer owned the NFT.",
          "The position's owner was a program PDA that needed to sign via invoke_signed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check who owns the position NFT before collecting fees.",
          "Collect fees before transferring a position NFT if the fees are meant to stay with the seller.",
          "For a PDA-owned position, sign the collect instruction through the program that owns the PDA."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can collect the fees from a Raydium CLMM position?",
        "a": "A Raydium CLMM position is an NFT, and the fees are collected by the wallet that owns that position NFT or by an authority it has approved. If you transfer the position NFT, the new owner collects all unclaimed fees, so the fees stay with the NFT rather than with the wallet that opened the position."
      },
      {
        "q": "Are fees collected automatically?",
        "a": "No, they accrue to the position and must be collected with an instruction."
      },
      {
        "q": "Do the fees reset on transfer?",
        "a": "No, the unclaimed fees stay in the position and the new owner can collect them."
      },
      {
        "q": "Can an approved operator collect?",
        "a": "Only if the position authority has been delegated to that operator."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-meteora-dlmm-position-width.html",
        "t": "What is the maximum width of a Meteora DLMM position?",
        "d": "A Meteora DLMM position covers a contiguous set of bins from lowerBinId to lowerBinId + width − 1. The width is bounded by the bin array…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-init-tick-array.html",
        "t": "When do I need initTickArray on an Orca Whirlpool?",
        "d": "Orca Whirlpool initializes tick arrays lazily: a position or swap can only use a tick array that exists on-chain. Before opening a position…"
      }
    ]
  },
  {
    "slug": "solana-raydium-launchlab-migration-pool",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What happens when a Raydium LaunchLab token completes its curve?",
    "shortQ": "When a LaunchLab bonding curve reaches its target, the curve closes and the remaining tokens and raised SOL move into a new Raydium liquidity pool, and trading continues on that pool instead of the curve. Holders do not need to claim anything: the token balance stays in the wallet and the price is now set by the pool.",
    "title": "Raydium LaunchLab Migration to a Pool | AutoCat",
    "desc": "When a LaunchLab bonding curve reaches its target, the curve closes and the remaining tokens and raised SOL move into a new Raydium liquidity pool, and trading continues on that pool instead of the…",
    "keywords": "solana raydium launchlab migration pool, solana · jupiter & raydium, what happens when a raydium launchlab token completes its curve",
    "lede": "LaunchLab is a bonding curve launchpad, and its graduation step hands liquidity to a Raydium pool so the token keeps trading.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a LaunchLab bonding curve reaches its target, the curve closes and the remaining tokens and raised SOL move into a new Raydium liquidity pool, and trading continues on that pool instead of the curve."
      },
      {
        "b": "Most common cause.",
        "t": "The user looked for the token on the curve page after migration and thought it was gone."
      },
      {
        "b": "The fix.",
        "t": "Search the mint on a DEX aggregator to find the new pool and its price."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "LaunchLab is a bonding curve launchpad, and its graduation step hands liquidity to a Raydium pool so the token keeps trading."
        ],
        "code": {
          "lines": [
            "curve state -> sold out -> migrate",
            "liquidity (tokens + SOL) -> Raydium pool",
            "token mint unchanged, holder balances unchanged",
            "// trading app now routes through the Raydium pool"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user looked for the token on the curve page after migration and thought it was gone.",
          "The pool opened with a different price than the last curve fill because of the liquidity split.",
          "A wallet cached the curve address and did not re-route to the new pool."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Search the mint on a DEX aggregator to find the new pool and its price.",
          "Check the token's pool address on an explorer before placing an order.",
          "Use the launchpad's migrated badge or the pool creation transaction as confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when a Raydium LaunchLab token completes its curve?",
        "a": "When a LaunchLab bonding curve reaches its target, the curve closes and the remaining tokens and raised SOL move into a new Raydium liquidity pool, and trading continues on that pool instead of the curve. Holders do not need to claim anything: the token balance stays in the wallet and the price is now set by the pool."
      },
      {
        "q": "Do I need to claim anything after migration?",
        "a": "No, the token stays in your wallet and liquidity moves automatically."
      },
      {
        "q": "Does migration change the supply?",
        "a": "No, the mint and total supply are unchanged; only the venue changes."
      },
      {
        "q": "Why is the price different right after migration?",
        "a": "The pool price reflects the liquidity added plus the open market after migration."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-meteora-dlmm-initialize-position-bin-range.html",
        "t": "How do I choose the bin range when opening a Meteora DLMM position?",
        "d": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or…"
      },
      {
        "h": "/qa/solana-jupiter-swap-compute-unit-price-micro-lamports.html",
        "t": "What does computeUnitPriceMicroLamports do in Jupiter swaps?",
        "d": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in…"
      }
    ]
  },
  {
    "slug": "solana-raydium-cpmm-create-pool-permissionless",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why can't I create a Raydium pool for my token?",
    "shortQ": "Raydium pool creation is permissionless but each pool type checks you: the token mints must be valid SPL or Token-2022 mints, the initial liquidity must match the pool type's ratio and account sizes, and Token-2022 tokens with unsupported extensions are rejected. A pool with zero initial liquidity, a mismatched token account program, or a disabled token mint will fail at simulation.",
    "title": "Raydium Pool Creation Fails: Common Reasons | AutoCat",
    "desc": "Raydium pool creation is permissionless but each pool type checks you: the token mints must be valid SPL or Token-2022 mints, the initial liquidity must match the pool type's ratio and account sizes,…",
    "keywords": "solana raydium cpmm create pool, solana · jupiter & raydium, why can't i create a raydium pool for my token",
    "lede": "The pool program creates the vault accounts and initializes the pool, so the mints and the initial amounts must satisfy its checks.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Raydium pool creation is permissionless but each pool type checks you: the token mints must be valid SPL or Token-2022 mints, the initial liquidity must match the pool type's ratio and account sizes, and Token-2022 tokens with unsupported extensions are rejected."
      },
      {
        "b": "Why it happens.",
        "t": "The token is Token-2022 with an extension such as transfer hook that the pool program does not support."
      },
      {
        "b": "What to do.",
        "t": "Verify the mint program and its extensions before choosing a pool type."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool program creates the vault accounts and initializes the pool, so the mints and the initial amounts must satisfy its checks."
        ],
        "code": {
          "lines": [
            "// common failures",
            "TokenMintMismatch      vault token account for another mint",
            "InvalidAccountProgram  token account for the wrong token program",
            "UnsupportedExtension   Token-2022 transfer hook not supported by pool",
            "InsufficientLiquidity  ratio for the pool type not met"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token is Token-2022 with an extension such as transfer hook that the pool program does not support.",
          "The token accounts passed were created for the wrong token program id.",
          "The initial liquidity amounts were too low or not in the ratio the pool type expects."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the mint program and its extensions before choosing a pool type.",
          "Create the initial token accounts for the mint's own token program.",
          "Simulate the create pool instruction and read the error code from the logs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I create a Raydium pool for my token?",
        "a": "Raydium pool creation is permissionless but each pool type checks you: the token mints must be valid SPL or Token-2022 mints, the initial liquidity must match the pool type's ratio and account sizes, and Token-2022 tokens with unsupported extensions are rejected. A pool with zero initial liquidity, a mismatched token account program, or a disabled token mint will fail at simulation."
      },
      {
        "q": "Is creating a Raydium pool free?",
        "a": "It costs transaction fees and a small protocol fee on some pool types, plus the rent for vault accounts."
      },
      {
        "q": "Does Raydium need permission to list a token?",
        "a": "No, pool creation is permissionless but the program's checks still apply."
      },
      {
        "q": "Can anyone add liquidity to my pool?",
        "a": "Yes, anyone can deposit into a public pool and receive LP tokens or a position."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-clmm-position-fee-owed-calculation.html",
        "t": "How do I calculate fees owed to a CLMM position?",
        "d": "Fees owed to a position are its liquidity multiplied by the change in fee growth inside its range since its last checkpoint, divided by…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html",
        "t": "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
        "d": "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-dynamic-compute-unit-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What does dynamicComputeUnitLimit do in a Jupiter swap request?",
    "shortQ": "With dynamicComputeUnitLimit set to true the swap endpoint simulates the route and puts the measured compute units plus a margin into a ComputeBudget instruction, instead of using a fixed limit. A tight limit makes the transaction size and priority fee smaller, because the priority fee is charged on the compute unit limit you set.",
    "title": "Jupiter dynamicComputeUnitLimit Explained | AutoCat",
    "desc": "With dynamicComputeUnitLimit set to true the swap endpoint simulates the route and puts the measured compute units plus a margin into a ComputeBudget instruction, instead of using a fixed limit.",
    "keywords": "solana jupiter dynamic compute unit, solana · jupiter & raydium, what does dynamiccomputeunitlimit do in a jupiter swap request",
    "lede": "The compute unit limit is a ceiling, and the priority fee is priced per unit of that ceiling, so a limit matched to the route saves lamports.",
    "short": [
      {
        "b": "In short.",
        "t": "With dynamicComputeUnitLimit set to true the swap endpoint simulates the route and puts the measured compute units plus a margin into a ComputeBudget instruction, instead of using a fixed limit."
      },
      {
        "b": "Usual trigger.",
        "t": "The client left a hardcoded 1.4 million CU limit and paid priority fee on far more units than the swap used."
      },
      {
        "b": "How to resolve it.",
        "t": "Set dynamicComputeUnitLimit true on the swap request so the API adds the measured limit."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The compute unit limit is a ceiling, and the priority fee is priced per unit of that ceiling, so a limit matched to the route saves lamports."
        ],
        "code": {
          "lines": [
            "POST /swap { quoteResponse, userPublicKey, dynamicComputeUnitLimit: true }",
            "// response includes computeUnitLimit",
            "ComputeBudgetProgram.setComputeUnitLimit({ units })  // added to tx",
            "priorityFee = price x limit  -> lower limit, lower max fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client left a hardcoded 1.4 million CU limit and paid priority fee on far more units than the swap used.",
          "A manual build from swap-instructions did not add any compute budget instruction and failed with compute exceeded.",
          "The dynamic limit was set but the transaction also carried a second ComputeBudget instruction that conflicted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set dynamicComputeUnitLimit true on the swap request so the API adds the measured limit.",
          "When building manually, add setComputeUnitLimit and setComputeUnitPrice in the same transaction.",
          "Do not add a second compute budget instruction; duplicate program ids make the transaction invalid."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does dynamicComputeUnitLimit do in a Jupiter swap request?",
        "a": "With dynamicComputeUnitLimit set to true the swap endpoint simulates the route and puts the measured compute units plus a margin into a ComputeBudget instruction, instead of using a fixed limit. A tight limit makes the transaction size and priority fee smaller, because the priority fee is charged on the compute unit limit you set."
      },
      {
        "q": "Does the limit change the route?",
        "a": "No, it only changes the compute budget instruction wrapped around the swap."
      },
      {
        "q": "Why does the limit matter for fees?",
        "a": "Priority fee is price per compute unit times the limit, so a lower limit caps your fee lower."
      },
      {
        "q": "Is a margin added?",
        "a": "Yes, the simulated usage plus a safety margin becomes the limit."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-orca-whirlpool-ticks-to-price-calc.html",
        "t": "How do I convert Orca Whirlpool ticks into a lower and upper price?",
        "d": "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus…"
      },
      {
        "h": "/qa/solana-raydium-launchlab-bonding-curve.html",
        "t": "What is Raydium LaunchLab, and how does its bonding curve differ from pump.fun's?",
        "d": "Raydium LaunchLab is Raydium's bonding-curve launch program (LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj): multiple launchpads run platform…"
      }
    ]
  },
  {
    "slug": "solana-raydium-amm-v4-deposit-slippage",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I add liquidity to a Raydium AMM v4 pool without a slippage error?",
    "shortQ": "An AMM v4 deposit needs both tokens in the pool's current ratio, and the instruction takes maximum amounts for each side plus a minimum LP amount, so a deposit that drifts past those bounds fails. Quote the pool ratio from its reserves at the moment of the transaction, pass a little headroom on the maximums, and set the minimum LP tokens you are willing to accept.",
    "title": "Raydium AMM v4 Add Liquidity: Slippage | AutoCat",
    "desc": "An AMM v4 deposit needs both tokens in the pool's current ratio, and the instruction takes maximum amounts for each side plus a minimum LP amount, so a deposit that drifts past those bounds fails.",
    "keywords": "solana raydium amm v4 deposit, solana · jupiter & raydium, how do i add liquidity to a raydium amm v4 pool without a slippage error",
    "lede": "The deposit mints LP tokens in proportion to the reserves, and the slippage checks compare the amounts you sent with the ratio the pool has when the instruction runs.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An AMM v4 deposit needs both tokens in the pool's current ratio, and the instruction takes maximum amounts for each side plus a minimum LP amount, so a deposit that drifts past those bounds fails."
      },
      {
        "b": "Common trigger.",
        "t": "The ratio was read from a cached pool state and the reserves moved before the deposit landed."
      },
      {
        "b": "What fixes it.",
        "t": "Read the pool reserves right before building the deposit and compute both amounts."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The deposit mints LP tokens in proportion to the reserves, and the slippage checks compare the amounts you sent with the ratio the pool has when the instruction runs."
        ],
        "code": {
          "lines": [
            "// AMM v4 deposit",
            "Deposit { max_coin_amount, max_pc_amount, base_side }",
            "// minimum LP out is checked by the program against the ratio",
            "ratio = reserveA / reserveB from getPoolInfo",
            "// leave 0.5-1% headroom on the max amounts"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The ratio was read from a cached pool state and the reserves moved before the deposit landed.",
          "The maximum amounts were equal to the exact ratio with no headroom, so tiny rounding failed the check.",
          "The wrong account was passed as the pool's coin vault or the target order was not provided."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the pool reserves right before building the deposit and compute both amounts.",
          "Add headroom to the max amounts and set a minimum LP token amount.",
          "Simulate the deposit to see the exact ratio the program will require."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add liquidity to a Raydium AMM v4 pool without a slippage error?",
        "a": "An AMM v4 deposit needs both tokens in the pool's current ratio, and the instruction takes maximum amounts for each side plus a minimum LP amount, so a deposit that drifts past those bounds fails. Quote the pool ratio from its reserves at the moment of the transaction, pass a little headroom on the maximums, and set the minimum LP tokens you are willing to accept."
      },
      {
        "q": "Do I need both tokens?",
        "a": "Yes, AMM v4 deposits are proportional and need both sides of the pair."
      },
      {
        "q": "Can I deposit a single token?",
        "a": "You would have to swap half first, or use a concentrated liquidity pool that supports single-sided ranges."
      },
      {
        "q": "Why does the LP amount differ from the quote?",
        "a": "Fees accrued since the quote and reserve moves change the ratio slightly."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-pool-lp-token-holders-concentration.html",
        "t": "How concentrated can a pool's LP token holders be?",
        "d": "The LP token holders are the people who can withdraw the pool's liquidity. If one wallet holds most of the LP supply and it is not a burn…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-reward-emissions.html",
        "t": "How are Orca Whirlpool reward emissions tracked per position?",
        "d": "An Orca Whirlpool can have reward tokens with an emissions per second rate and an index. As time passes the pool increments the reward…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-prioritization-fee-lamports-object",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What does prioritizationFeeLamports accept in a Jupiter swap request?",
    "shortQ": "prioritizationFeeLamports can be a number of lamports of maximum fee, or an object such as auto that lets Jupiter query recent fees and pick a price for the route. The object form usually asks for a priority level with a maximum cap, so the fee never exceeds your ceiling while still adapting to congestion.",
    "title": "Jupiter prioritizationFeeLamports Parameter | AutoCat",
    "desc": "prioritizationFeeLamports can be a number of lamports of maximum fee, or an object such as auto that lets Jupiter query recent fees and pick a price for the route.",
    "keywords": "solana jupiter prioritization fee lamports, solana · jupiter & raydium, what does prioritizationfeelamports accept in a jupiter swap request",
    "lede": "Jupiter turns your lamport budget into a micro-lamports per compute unit price and a compute unit limit, and the product cannot exceed the cap you set.",
    "short": [
      {
        "b": "The short answer.",
        "t": "prioritizationFeeLamports can be a number of lamports of maximum fee, or an object such as auto that lets Jupiter query recent fees and pick a price for the route."
      },
      {
        "b": "Most common cause.",
        "t": "A flat very high number was used during a quiet period, so every swap overpaid priority fee."
      },
      {
        "b": "The fix.",
        "t": "Use the object form with maxLamports as a ceiling during volatile periods."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Jupiter turns your lamport budget into a micro-lamports per compute unit price and a compute unit limit, and the product cannot exceed the cap you set."
        ],
        "code": {
          "lines": [
            "POST /swap {",
            "  quoteResponse, userPublicKey,",
            "  prioritizationFeeLamports: { priorityLevelWithMaxLamports: { maxLamports: 1000000, priorityLevel: 'high' } }",
            "}",
            "// or a flat number",
            "prioritizationFeeLamports: 1000000"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A flat very high number was used during a quiet period, so every swap overpaid priority fee.",
          "The cap was set below the local fee market and the transactions sat unlanded.",
          "Both prioritizationFeeLamports and a manual ComputeBudget instruction were supplied, doubling the setting."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the object form with maxLamports as a ceiling during volatile periods.",
          "Check the returned prioritizationFeeLamports and computeUnitLimit to see what was actually charged.",
          "Only set one fee mechanism: let the API add the compute budget or add your own, not both."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does prioritizationFeeLamports accept in a Jupiter swap request?",
        "a": "prioritizationFeeLamports can be a number of lamports of maximum fee, or an object such as auto that lets Jupiter query recent fees and pick a price for the route. The object form usually asks for a priority level with a maximum cap, so the fee never exceeds your ceiling while still adapting to congestion."
      },
      {
        "q": "Is the fee the number I pass?",
        "a": "No, it is a ceiling; the actual fee is the price times the compute unit limit the route uses."
      },
      {
        "q": "Which priority level should I pick?",
        "a": "Medium for normal swaps and high or veryHigh during launches or congestion."
      },
      {
        "q": "Does the fee get refunded if the swap fails?",
        "a": "No, priority fee is charged on the compute units used even when the swap aborts."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-pool-invariant-constant-product-lp-mint.html",
        "t": "How many LP tokens are minted when I add liquidity to a constant-product pool?",
        "d": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever…"
      },
      {
        "h": "/qa/solana-jupiter-ultra-gasless-swap-sol.html",
        "t": "What is Jupiter Ultra, and why does it say my swap is gasless?",
        "d": "Jupiter Ultra routes a swap through market makers and bundles the network fee into the quote, so you do not pay SOL gas separately; you…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swapmode-exactout-fields",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What changes in a Jupiter quote when swapMode is ExactOut?",
    "shortQ": "With swapMode set to ExactOut you specify the output amount you want to receive and Jupiter quotes the input amount it will cost, so the response's inAmount and outAmount swap roles relative to ExactIn. The user pays at most the input amount the quote returns, and the slippage setting now bounds how much extra input is accepted.",
    "title": "Jupiter swapMode ExactOut: Quote Fields | AutoCat",
    "desc": "With swapMode set to ExactOut you specify the output amount you want to receive and Jupiter quotes the input amount it will cost, so the response's inAmount and outAmount swap roles relative to…",
    "keywords": "solana jupiter swapmode exactout fields, solana · jupiter & raydium, what changes in a jupiter quote when swapmode is exactout",
    "lede": "ExactIn fixes what you spend and lets the output vary; ExactOut fixes what you receive and lets the input vary.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "With swapMode set to ExactOut you specify the output amount you want to receive and Jupiter quotes the input amount it will cost, so the response's inAmount and outAmount swap roles relative to ExactIn."
      },
      {
        "b": "Why it happens.",
        "t": "The amount field was entered as the input when it is the output in ExactOut mode."
      },
      {
        "b": "What to do.",
        "t": "Pass the desired output in the amount field and read inAmount as the maximum input."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "ExactIn fixes what you spend and lets the output vary; ExactOut fixes what you receive and lets the input vary."
        ],
        "code": {
          "lines": [
            "GET /quote?inputMint=SOL&outputMint=USDC&amount=1000000&swapMode=ExactOut",
            "// amount = the output amount in base units",
            "// response: inAmount = what you will pay (max), outAmount = amount requested",
            "// slippage applies to how much input may rise"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The amount field was entered as the input when it is the output in ExactOut mode.",
          "The caller read inAmount and outAmount as if they were from an ExactIn quote and showed the wrong numbers.",
          "A low slippage rejected the swap because the required input rose above the quoted amount."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the desired output in the amount field and read inAmount as the maximum input.",
          "Display the input amount to the user as the maximum spend rather than a fixed figure.",
          "Allow a little more slippage in ExactOut mode on volatile pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "What changes in a Jupiter quote when swapMode is ExactOut?",
        "a": "With swapMode set to ExactOut you specify the output amount you want to receive and Jupiter quotes the input amount it will cost, so the response's inAmount and outAmount swap roles relative to ExactIn. The user pays at most the input amount the quote returns, and the slippage setting now bounds how much extra input is accepted."
      },
      {
        "q": "Is ExactOut supported for every route?",
        "a": "Some routes cannot be quoted in ExactOut mode and the API returns an error or suggests a different mode."
      },
      {
        "q": "Which field is the slippage limit in ExactOut?",
        "a": "The input amount is bounded; the swap program caps how much more input can be pulled."
      },
      {
        "q": "Does ExactOut cost more?",
        "a": "It can, because the router may need a larger input amount for the fixed output."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-raydium-farm-staking-lp-rewards.html",
        "t": "How does Raydium farm staking work for LP tokens, and how do I claim rewards?",
        "d": "A Raydium farm lets you stake your LP tokens or your CLMM position NFT to earn reward tokens emitted by the farm, on top of the pool fees —…"
      },
      {
        "h": "/qa/solana-swap-min-out-zero-risk.html",
        "t": "Why is setting the swap minimum output to zero dangerous?",
        "d": "Setting minOut (minimum received / otherAmountThreshold) to zero tells the program any output is acceptable, so a sandwich attacker or a…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-close-position-rent-refund",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How do I close a Raydium CLMM position and reclaim its rent?",
    "shortQ": "Closing a Raydium CLMM position removes its liquidity, collects unclaimed fees and burns the position NFT, which returns the rent deposits of the position account and NFT account to the owner. The position must have no liquidity left and no borrowed rewards, so decrease liquidity to zero first.",
    "title": "Raydium CLMM Close Position: Rent Refund | AutoCat",
    "desc": "Closing a Raydium CLMM position removes its liquidity, collects unclaimed fees and burns the position NFT, which returns the rent deposits of the position account and NFT account to the owner.",
    "keywords": "solana raydium clmm close position, solana · jupiter & raydium, how do i close a raydium clmm position and reclaim its rent",
    "lede": "A CLMM position is an NFT plus an account, and closing both is what releases the rent that was deposited at creation.",
    "short": [
      {
        "b": "In short.",
        "t": "Closing a Raydium CLMM position removes its liquidity, collects unclaimed fees and burns the position NFT, which returns the rent deposits of the position account and NFT account to the owner."
      },
      {
        "b": "Usual trigger.",
        "t": "The position still had liquidity, so the close instruction was rejected."
      },
      {
        "b": "How to resolve it.",
        "t": "Remove all liquidity and collect fees in earlier instructions."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A CLMM position is an NFT plus an account, and closing both is what releases the rent that was deposited at creation."
        ],
        "code": {
          "lines": [
            "// order of operations",
            "decreaseLiquidity(position, liquidity: all)",
            "collect fees and rewards -> 0 owed",
            "closePosition -> burns NFT, returns rent",
            "// owner or approved authority must sign"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The position still had liquidity, so the close instruction was rejected.",
          "Unclaimed rewards were still owed and the program refused to close.",
          "The position NFT was not burned, so the rent of the NFT account stayed locked."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Remove all liquidity and collect fees in earlier instructions.",
          "Claim pending rewards for the pool before calling close.",
          "Check the NFT is burned on the explorer and the rent arrived in the wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a Raydium CLMM position and reclaim its rent?",
        "a": "Closing a Raydium CLMM position removes its liquidity, collects unclaimed fees and burns the position NFT, which returns the rent deposits of the position account and NFT account to the owner. The position must have no liquidity left and no borrowed rewards, so decrease liquidity to zero first."
      },
      {
        "q": "What happens if I transfer the NFT instead?",
        "a": "The new owner becomes the position owner and can collect fees and close it."
      },
      {
        "q": "Does closing cost a fee?",
        "a": "It is a transaction with the normal network fee plus any priority fee."
      },
      {
        "q": "Do I lose unclaimed fees by closing?",
        "a": "You should collect them first; the close flow is designed to collect what is owed, but verify the amounts."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-jupiter-dca-in-amount-per-cycle.html",
        "t": "How is the per-cycle amount set in a Jupiter DCA order?",
        "d": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills).…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-deposit-token-max-slippage.html",
        "t": "How do tokenMaxA and tokenMaxB work in an Orca Whirlpool deposit?",
        "d": "When adding liquidity to an Orca Whirlpool, the deposit instruction takes tokenMaxA and tokenMaxB: the most of each token you will put in…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-rewards-not-claiming",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why can't I claim rewards from my Raydium CLMM position?",
    "shortQ": "Rewards in a CLMM pool accrue only while the pool has active incentives and are recorded in the position per reward token, so a claim fails or shows zero when the pool has no live rewards, the position is out of range, or the reward account is not passed in the transaction. Some pools also need the reward's rewarder account passed, which a hand-built transaction often omits.",
    "title": "Raydium CLMM Rewards Not Claimable | AutoCat",
    "desc": "Rewards in a CLMM pool accrue only while the pool has active incentives and are recorded in the position per reward token, so a claim fails or shows zero when the pool has no live rewards, the…",
    "keywords": "solana raydium clmm rewards not, solana · jupiter & raydium, why can't i claim rewards from my raydium clmm position",
    "lede": "Rewards are tracked per reward token index on the position, and a claim reads the pool's reward growth for each index.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Rewards in a CLMM pool accrue only while the pool has active incentives and are recorded in the position per reward token, so a claim fails or shows zero when the pool has no live rewards, the position is out of range, or the reward account is not passed in the transaction."
      },
      {
        "b": "Common trigger.",
        "t": "The position is out of range, so it earned fees but only earns rewards when the pool is emitting."
      },
      {
        "b": "What fixes it.",
        "t": "Claim from the Raydium UI for that position so the correct accounts are included."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Rewards are tracked per reward token index on the position, and a claim reads the pool's reward growth for each index."
        ],
        "code": {
          "lines": [
            "// position account holds",
            "tokenFeesOwed_0/1, rewardInfos[0..n] { rewardGrowthInside, rewardAmountOwed }",
            "// claim needs",
            "poolId, positionNftAccount, reward token accounts, rewarder account (if any)",
            "// pool reward emissions == 0 -> nothing to claim"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position is out of range, so it earned fees but only earns rewards when the pool is emitting.",
          "The hand-built claim transaction omitted the rewarder account the pool requires.",
          "The pool's reward campaign ended, so the remaining owed amount is very small or zero."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Claim from the Raydium UI for that position so the correct accounts are included.",
          "Check the pool's reward emissions and the position's owed amounts in the account data.",
          "If you build the transaction yourself, pass every rewarder account the pool lists."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I claim rewards from my Raydium CLMM position?",
        "a": "Rewards in a CLMM pool accrue only while the pool has active incentives and are recorded in the position per reward token, so a claim fails or shows zero when the pool has no live rewards, the position is out of range, or the reward account is not passed in the transaction. Some pools also need the reward's rewarder account passed, which a hand-built transaction often omits."
      },
      {
        "q": "Do out-of-range positions earn rewards?",
        "a": "They still hold the NFT and owed rewards already recorded, but new fees stop accruing while out of range."
      },
      {
        "q": "Can rewards be claimed after the campaign ends?",
        "a": "Yes, owed rewards remain claimable even when emissions have dropped to zero."
      },
      {
        "q": "Are rewards paid in the reward token?",
        "a": "Yes, each reward index has its own mint, usually the pool's incentive token."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-orca-swap-slippage-failed.html",
        "t": "Why does my Orca swap fail with slippage exceeded, and how do I fix it?",
        "d": "Orca swaps revert when the Whirlpool price moves past your slippage tolerance before the transaction lands; refresh the quote, reduce size…"
      },
      {
        "h": "/qa/solana-jupiter-dca-order-skipped.html",
        "t": "Why was my Jupiter DCA order skipped or not executed?",
        "d": "A Jupiter DCA cycle is skipped when the wallet lacks the input token at that moment, the order's price range excludes the current price, or…"
      }
    ]
  },
  {
    "slug": "solana-raydium-farm-vs-clmm-reward",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What is the difference between a Raydium farm and CLMM reward?",
    "shortQ": "A Raydium farm is a separate staking program where you lock LP tokens or a position NFT to earn RAY or partner incentives, while a CLMM reward is an incentive attached to the pool that a position accrues while in range without locking. Farm rewards stop when you unstake, and CLMM rewards keep accruing to the position until you collect them.",
    "title": "Raydium Farm vs CLMM Rewards: How They Differ | AutoCat",
    "desc": "A Raydium farm is a separate staking program where you lock LP tokens or a position NFT to earn RAY or partner incentives, while a CLMM reward is an incentive attached to the pool that a position…",
    "keywords": "solana raydium farm vs clmm, solana · jupiter & raydium, what is the difference between a raydium farm and clmm reward",
    "lede": "The farm is an extra staking layer on top of the LP position, whereas CLMM rewards are paid by the pool itself for active liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium farm is a separate staking program where you lock LP tokens or a position NFT to earn RAY or partner incentives, while a CLMM reward is an incentive attached to the pool that a position accrues while in range without locking."
      },
      {
        "b": "Most common cause.",
        "t": "The LP token was unstaked and the user still expected pool fees from the farm."
      },
      {
        "b": "The fix.",
        "t": "Use the farm page for staked LP rewards and the position page for CLMM fees and rewards."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The farm is an extra staking layer on top of the LP position, whereas CLMM rewards are paid by the pool itself for active liquidity."
        ],
        "table": {
          "head": [
            "Reward source",
            "How it accrues",
            "How to claim"
          ],
          "rows": [
            [
              "CLMM pool fees",
              "Every swap through the in-range ticks",
              "Collect fees on the position"
            ],
            [
              "CLMM pool rewards",
              "Per epoch while emissions run",
              "Claim rewards on the position"
            ],
            [
              "Raydium farm",
              "For staked LP or position NFTs",
              "Harvest from the farm"
            ],
            [
              "Partner farm",
              "Separate program id",
              "Harvest from that farm"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The LP token was unstaked and the user still expected pool fees from the farm.",
          "The position NFT was deposited into the farm, so it could not be used for CLMM claims directly.",
          "The user compared an APR on the farm page with the CLMM fee APR and double counted the yield."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the farm page for staked LP rewards and the position page for CLMM fees and rewards.",
          "Remember that a position NFT inside a farm must be unstaked before you can collect position fees.",
          "Compare APRs as partly overlapping, since fees and emissions can both be paid on the same liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a Raydium farm and CLMM reward?",
        "a": "A Raydium farm is a separate staking program where you lock LP tokens or a position NFT to earn RAY or partner incentives, while a CLMM reward is an incentive attached to the pool that a position accrues while in range without locking. Farm rewards stop when you unstake, and CLMM rewards keep accruing to the position until you collect them."
      },
      {
        "q": "Does staking in a farm stop trading fees?",
        "a": "For LP tokens no; for a position NFT in a farm the position is held by the farm, so you claim through the farm."
      },
      {
        "q": "Is farm APR guaranteed?",
        "a": "No, farm APR depends on the reward emissions and on how much liquidity other users have staked there."
      },
      {
        "q": "Can I withdraw from a farm at any time?",
        "a": "Usually yes, but pending rewards are claimed in the same flow."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/solana-jupiter-swap-maxaccounts-param.html",
        "t": "How does the maxAccounts parameter in Jupiter swaps work?",
        "d": "maxAccounts caps the number of accounts a Jupiter route may touch. Fewer accounts make the transaction smaller and cheaper to compute, at…"
      },
      {
        "h": "/qa/solana-jupiter-dca-in-amount-per-cycle.html",
        "t": "How is the per-cycle amount set in a Jupiter DCA order?",
        "d": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills).…"
      }
    ]
  },
  {
    "slug": "solana-raydium-sdk-v1-vs-v2",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What is the difference between Raydium SDK v1 and v2?",
    "shortQ": "Raydium SDK v2, published as @raydium-io/raydium-sdk-v2, is the actively maintained package that covers AMM v4, CPMM, CLMM and LaunchLab with shared helpers for pools and transactions, while the older SDK targets AMM v4 and some farming and lacks the concentrated liquidity types. New integrations should use v2 and the pool API it reads.",
    "title": "Raydium SDK v1 vs v2 (@raydium-io/raydium-sdk-v2) | AutoCat",
    "desc": "Raydium SDK v2, published as @raydium-io/raydium-sdk-v2, is the actively maintained package that covers AMM v4, CPMM, CLMM and LaunchLab with shared helpers for pools and transactions, while the…",
    "keywords": "solana raydium sdk v1 vs, solana · jupiter & raydium, what is the difference between raydium sdk v1 and v2",
    "lede": "The v2 SDK folds several program generations into one package with a common transaction builder and an API-backed pool metadata loader.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Raydium SDK v2, published as @raydium-io/raydium-sdk-v2, is the actively maintained package that covers AMM v4, CPMM, CLMM and LaunchLab with shared helpers for pools and transactions, while the older SDK targets AMM v4 and some farming and lacks the concentrated liquidity types."
      },
      {
        "b": "Why it happens.",
        "t": "A new project copied a v1 example to build a CLMM instruction and found no types for it."
      },
      {
        "b": "What to do.",
        "t": "Install @raydium-io/raydium-sdk-v2 for new code and use its pool type classes."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The v2 SDK folds several program generations into one package with a common transaction builder and an API-backed pool metadata loader."
        ],
        "table": {
          "head": [
            "Feature",
            "SDK v1",
            "SDK v2"
          ],
          "rows": [
            [
              "AMM v4",
              "Yes",
              "Yes"
            ],
            [
              "CPMM and CLMM",
              "No or partial",
              "Yes"
            ],
            [
              "LaunchLab",
              "No",
              "Yes"
            ],
            [
              "Pool data",
              "On-chain fetch",
              "API plus on-chain fetch"
            ],
            [
              "Maintenance",
              "Legacy",
              "Active"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A new project copied a v1 example to build a CLMM instruction and found no types for it.",
          "The v1 SDK relied on RPC fetches that were rate-limited, while v2 loads pool metadata from Raydium's API.",
          "The two SDKs were mixed in one bundle and the account layouts clashed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Install @raydium-io/raydium-sdk-v2 for new code and use its pool type classes.",
          "Use the pool API to load pool keys instead of calling getProgramAccounts for every pool.",
          "Keep one SDK version in a project to avoid duplicated classes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Raydium SDK v1 and v2?",
        "a": "Raydium SDK v2, published as @raydium-io/raydium-sdk-v2, is the actively maintained package that covers AMM v4, CPMM, CLMM and LaunchLab with shared helpers for pools and transactions, while the older SDK targets AMM v4 and some farming and lacks the concentrated liquidity types. New integrations should use v2 and the pool API it reads."
      },
      {
        "q": "Is v1 deprecated?",
        "a": "It is treated as legacy and no longer receives new pool types, so v2 is the one to use."
      },
      {
        "q": "Does v2 support CLMM positions?",
        "a": "Yes, it has CLMM types and a transaction builder for opening and closing positions."
      },
      {
        "q": "How does v2 get pool data?",
        "a": "It combines Raydium's API with on-chain account fetches through the RPC connection."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-meteora-dlmm-dynamic-fee-explained.html",
        "t": "How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?",
        "d": "Meteora DLMM pools charge a base fee plus a variable (dynamic) fee that rises when the pool price is volatile and falls when it is calm —…"
      },
      {
        "h": "/qa/solana-jupiter-perps-jlp-pool-token.html",
        "t": "What is JLP in Jupiter Perps and how does it earn?",
        "d": "JLP is the liquidity provider token for Jupiter Perps: traders' collateral from five assets (SOL, ETH, WBTC, USDC, USDT) sits in the pool,…"
      }
    ]
  },
  {
    "slug": "solana-raydium-amm-v4-swap-fee-split",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "What fees does a Raydium AMM v4 pool charge on each swap?",
    "shortQ": "A Raydium AMM v4 swap charges a flat 0.25 percent fee on the input amount, which the pool splits between liquidity providers and RAY buyback and treasury. The fee is taken inside the swap instruction before the constant-product output is calculated, so the quoted output already reflects it.",
    "title": "Raydium AMM v4 Fee Split Explained | AutoCat",
    "desc": "A Raydium AMM v4 swap charges a flat 0.25 percent fee on the input amount, which the pool splits between liquidity providers and RAY buyback and treasury.",
    "keywords": "solana raydium amm v4 swap, solana · jupiter & raydium, what fees does a raydium amm v4 pool charge on each swap",
    "lede": "The fee is a property of the pool program and pool type, not a setting the pool creator can change on v4.",
    "short": [
      {
        "b": "In short.",
        "t": "A Raydium AMM v4 swap charges a flat 0.25 percent fee on the input amount, which the pool splits between liquidity providers and RAY buyback and treasury."
      },
      {
        "b": "Usual trigger.",
        "t": "The user compared a v4 pool with a concentrated pool and thought the price was wrong."
      },
      {
        "b": "How to resolve it.",
        "t": "Subtract the 0.25 percent fee when computing an expected output by hand."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The fee is a property of the pool program and pool type, not a setting the pool creator can change on v4."
        ],
        "code": {
          "lines": [
            "// AMM v4 swap fee",
            "0.25% total on amount in",
            "  ~0.22% to liquidity providers (added to reserves)",
            "  ~0.03% to RAY buyback / treasury",
            "// CLMM pools: fee set per pool tier (0.25%, 1%, ...)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared a v4 pool with a concentrated pool and thought the price was wrong.",
          "The fee was applied twice in a manual calculation and the expected output was too low.",
          "A Token-2022 transfer fee on top of the pool fee reduced the received amount further."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Subtract the 0.25 percent fee when computing an expected output by hand.",
          "Compare the effective price with the quote from an aggregator that accounts for fees.",
          "Include any Token-2022 transfer fee separately in your expectation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees does a Raydium AMM v4 pool charge on each swap?",
        "a": "A Raydium AMM v4 swap charges a flat 0.25 percent fee on the input amount, which the pool splits between liquidity providers and RAY buyback and treasury. The fee is taken inside the swap instruction before the constant-product output is calculated, so the quoted output already reflects it."
      },
      {
        "q": "Can a pool owner change the fee?",
        "a": "On AMM v4 no; CLMM pools have a fee tier chosen at pool creation."
      },
      {
        "q": "Is the fee deducted from the output?",
        "a": "It is deducted from the input proportion, which lowers the amount used in the swap formula."
      },
      {
        "q": "Do LP tokens earn the fee?",
        "a": "LPs earn the LP share of it, which increases the pool reserves."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-meteora-dlmm-impermanent-loss-bins.html",
        "t": "How does impermanent loss work in Meteora DLMM bins?",
        "d": "Inside a single bin there is no impermanent loss because the price is flat — the loss comes step by step as the active bin crosses your…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-initialize-position-bin-range.html",
        "t": "How do I choose the bin range when opening a Meteora DLMM position?",
        "d": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-position-owner-nft",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Who owns a Meteora DLMM position and how do I transfer it?",
    "shortQ": "A Meteora DLMM position is represented by a position NFT minted to the wallet that creates it, and the owner of that NFT controls removing liquidity and claiming fees. Transferring the NFT transfers the whole position, including its bins, fees and any lock release point that was set on it.",
    "title": "Meteora DLMM Position Ownership and Transfer | AutoCat",
    "desc": "A Meteora DLMM position is represented by a position NFT minted to the wallet that creates it, and the owner of that NFT controls removing liquidity and claiming fees.",
    "keywords": "solana meteora dlmm position owner, solana · jupiter & raydium, who owns a meteora dlmm position and how do i transfer it",
    "lede": "DLMM positions are NFTs, so ownership follows the token, and the program checks the NFT owner when a position instruction runs.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Meteora DLMM position is represented by a position NFT minted to the wallet that creates it, and the owner of that NFT controls removing liquidity and claiming fees."
      },
      {
        "b": "Common trigger.",
        "t": "The NFT was listed on a marketplace and a buyer gained the position and its unclaimed fees."
      },
      {
        "b": "What fixes it.",
        "t": "Claim fees and remove liquidity before transferring the position NFT if you want them."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "DLMM positions are NFTs, so ownership follows the token, and the program checks the NFT owner when a position instruction runs."
        ],
        "code": {
          "lines": [
            "// position NFT",
            "NFT owner -> can claim fees, remove liquidity, close position",
            "transfer NFT -> new owner controls everything",
            "// lock release point stays with the position",
            "// position account stores lbPair, lowerBinId, upperBinId"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The NFT was listed on a marketplace and a buyer gained the position and its unclaimed fees.",
          "The owner tried to withdraw liquidity after sending the NFT to another wallet.",
          "The position had a lock release point and the new owner could not close it before that slot."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Claim fees and remove liquidity before transferring the position NFT if you want them.",
          "Check the NFT owner with the wallet that holds the NFT, not the wallet that created it.",
          "Read the position's lock release point before buying a position NFT from someone else."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who owns a Meteora DLMM position and how do I transfer it?",
        "a": "A Meteora DLMM position is represented by a position NFT minted to the wallet that creates it, and the owner of that NFT controls removing liquidity and claiming fees. Transferring the NFT transfers the whole position, including its bins, fees and any lock release point that was set on it."
      },
      {
        "q": "Does the position NFT carry the fees?",
        "a": "Yes, any unclaimed fees and rewards follow the position NFT to whoever owns that NFT."
      },
      {
        "q": "Can I sell a DLMM position?",
        "a": "Yes, by transferring the position NFT through a marketplace or a direct token transfer."
      },
      {
        "q": "What happens to the rent when the position closes?",
        "a": "The program closes the position account and NFT account and returns the lamports to the owner."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      },
      {
        "h": "/qa/solana-swap-simulation-failed-read-logs.html",
        "t": "How do I find out why a Solana swap failed from its simulation logs?",
        "d": "Call simulateTransaction with the signed or unsigned transaction and read value.logs and value.err — the logs name the failing program, its…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-sol-vs-wsol-route",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Why does a Jupiter swap route through wrapped SOL when I swap native SOL?",
    "shortQ": "Pools hold wrapped SOL (WSOL) token accounts, not native SOL, so a swap from native SOL wraps the lamports into WSOL before the route and unwraps any WSOL back to native SOL for the output. This is why the route includes wrap and unwrap instructions and why the swap needs a temporary WSOL token account.",
    "title": "Jupiter Native SOL vs WSOL Route | AutoCat",
    "desc": "Pools hold wrapped SOL (WSOL) token accounts, not native SOL, so a swap from native SOL wraps the lamports into WSOL before the route and unwraps any WSOL back to native SOL for the output.",
    "keywords": "solana jupiter swap sol vs, solana · jupiter & raydium, why does a jupiter swap route through wrapped sol when i swap native sol",
    "lede": "SOL cannot sit inside a constant-product pool directly; it is held as WSOL in a token account owned by the pool vault.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Pools hold wrapped SOL (WSOL) token accounts, not native SOL, so a swap from native SOL wraps the lamports into WSOL before the route and unwraps any WSOL back to native SOL for the output."
      },
      {
        "b": "Most common cause.",
        "t": "wrapAndUnwrapSol was set to false and the client had no WSOL account, so the swap failed."
      },
      {
        "b": "The fix.",
        "t": "Leave wrapAndUnwrapSol at its default so Jupiter wraps and unwraps for you."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "SOL cannot sit inside a constant-product pool directly; it is held as WSOL in a token account owned by the pool vault."
        ],
        "code": {
          "lines": [
            "// native SOL swap steps",
            "1. create WSOL account (rent) or use an existing one",
            "2. transfer SOL lamports -> WSOL account, SyncNative",
            "3. route through pools in WSOL terms",
            "4. close the WSOL account -> native SOL back (wrapAndUnwrapSol: true)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "wrapAndUnwrapSol was set to false and the client had no WSOL account, so the swap failed.",
          "The output was WSOL left in a token account instead of native SOL.",
          "The route's wrap instructions pushed the transaction past the size limit and split it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Leave wrapAndUnwrapSol at its default so Jupiter wraps and unwraps for you.",
          "Close leftover WSOL accounts to recover their rent and lamports.",
          "Check the route plan to confirm native SOL is the output, not a WSOL token account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Jupiter swap route through wrapped SOL when I swap native SOL?",
        "a": "Pools hold wrapped SOL (WSOL) token accounts, not native SOL, so a swap from native SOL wraps the lamports into WSOL before the route and unwraps any WSOL back to native SOL for the output. This is why the route includes wrap and unwrap instructions and why the swap needs a temporary WSOL token account."
      },
      {
        "q": "Is WSOL worth the same as SOL?",
        "a": "Yes, one WSOL is backed by one SOL held in the token account, so the two are equal in value."
      },
      {
        "q": "Do I need to wrap SOL myself?",
        "a": "Not with Jupiter's default settings; it creates and closes the wrapped account in the same transaction."
      },
      {
        "q": "Why is a rent deposit shown?",
        "a": "The temporary WSOL account holds a rent deposit that returns when it is closed at the end of the swap."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The constant-product pool type and who earns its fees."
      },
      {
        "h": "/qa/solana-jupiter-swap-compute-unit-price-micro-lamports.html",
        "t": "What does computeUnitPriceMicroLamports do in Jupiter swaps?",
        "d": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in…"
      },
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-dca-cycle-number-count",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "How many DCA cycles does one Jupiter DCA order allow?",
    "shortQ": "A Jupiter DCA order is defined by the total amount, the per-cycle amount and the interval, and the number of cycles is derived from those values rather than entered directly; the order ends when the total in amount is spent or the cycles run out. If a cycle cannot execute because of insufficient balance or slippage, that cycle can be skipped rather than retried later.",
    "title": "Jupiter DCA Order Cycle Count and Limits | AutoCat",
    "desc": "A Jupiter DCA order is defined by the total amount, the per-cycle amount and the interval, and the number of cycles is derived from those values rather than entered directly; the order ends when the…",
    "keywords": "solana jupiter dca cycle number, solana · jupiter & raydium, how many dca cycles does one jupiter dca order allow",
    "lede": "The DCA program keeps a per-cycle schedule, and the order's remaining input and cycle countdown determine when it stops.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A Jupiter DCA order is defined by the total amount, the per-cycle amount and the interval, and the number of cycles is derived from those values rather than entered directly; the order ends when the total in amount is spent or the cycles run out."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet did not hold enough of the input token for a cycle, so that cycle was skipped."
      },
      {
        "b": "What to do.",
        "t": "Keep the input tokens in the wallet for the whole schedule or use a longer interval."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The DCA program keeps a per-cycle schedule, and the order's remaining input and cycle countdown determine when it stops."
        ],
        "code": {
          "lines": [
            "// DCA create params",
            "inAmount, inAmountPerCycle, cycleFrequency (seconds), startAt, minOutAmount, maxPrice",
            "// cycles ~= inAmount / inAmountPerCycle (round up)",
            "// skipped cycle: no retry, next cycle keeps schedule"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet did not hold enough of the input token for a cycle, so that cycle was skipped.",
          "The minimum output amount was set too high and cycles failed while the price was low.",
          "The user expected the order to retry skipped cycles automatically."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the input tokens in the wallet for the whole schedule or use a longer interval.",
          "Set a reasonable minimum out or leave it to the default to avoid skipped cycles.",
          "Cancel and recreate the order if you need a different amount per cycle."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many DCA cycles does one Jupiter DCA order allow?",
        "a": "A Jupiter DCA order is defined by the total amount, the per-cycle amount and the interval, and the number of cycles is derived from those values rather than entered directly; the order ends when the total in amount is spent or the cycles run out. If a cycle cannot execute because of insufficient balance or slippage, that cycle can be skipped rather than retried later."
      },
      {
        "q": "Can I change the amount per cycle later?",
        "a": "No, you cancel the order and create a new one with the new cycle amount."
      },
      {
        "q": "What happens to skipped cycles?",
        "a": "They are not made up later; the schedule moves on to the next cycle."
      },
      {
        "q": "Does a DCA order take fees?",
        "a": "Each executed cycle pays the swap fees and a network fee like any swap."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The constant-product pool type and who earns its fees."
      },
      {
        "h": "/qa/solana-price-impact-formula-swap.html",
        "t": "How is price impact calculated for a constant-product swap?",
        "d": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The…"
      },
      {
        "h": "/qa/solana-jupiter-swap-jito-tip-transaction.html",
        "t": "How do I add a Jito tip to a Jupiter swap transaction?",
        "d": "Jupiter's /swap returns a finished transaction, so to send the swap as a Jito bundle you use /swap-instructions, assemble the swap yourself…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-token-decimals-6",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How many decimals does a pump.fun token use and how does that change my price math?",
    "shortQ": "Tokens created by the pump.fun launchpad use 6 decimals, so one whole token is 1,000,000 base units and a curve price quoted in lamports per base unit has to be scaled by 1e6 to get SOL per token. Mixing the 6-decimal token side with the 9-decimal SOL side is the most common cause of an off-by-1000 price or size in a bot.",
    "title": "pump.fun Token Decimals: Price Math in Base Units | AutoCat",
    "desc": "Tokens created by the pump.fun launchpad use 6 decimals, so one whole token is 1,000,000 base units and a curve price quoted in lamports per base unit has to be scaled by 1e6 to get SOL per token.",
    "keywords": "solana pumpfun token decimals 6, solana · pump.fun & launchpads, how many decimals does a pump.fun token use and how does that change my price math",
    "lede": "Solana amounts are integers in base units, and the decimals of the token mint and of SOL differ, so a conversion in one direction only is wrong.",
    "short": [
      {
        "b": "In short.",
        "t": "Tokens created by the pump.fun launchpad use 6 decimals, so one whole token is 1,000,000 base units and a curve price quoted in lamports per base unit has to be scaled by 1e6 to get SOL per token."
      },
      {
        "b": "Usual trigger.",
        "t": "The bot passed a whole-token amount where base units were expected and bought 1e6 times too much."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the decimals field from the mint account before any amount conversion."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Solana amounts are integers in base units, and the decimals of the token mint and of SOL differ, so a conversion in one direction only is wrong."
        ],
        "code": {
          "lines": [
            "token: 6 decimals -> 1 token = 1,000,000 units",
            "SOL:   9 decimals -> 1 SOL = 1,000,000,000 lamports",
            "price SOL per token = (solLamports / 1e9) / (tokenUnits / 1e6)",
            "                   = solLamports * 1e6 / (tokenUnits * 1e9)",
            "// always read decimals from the mint account, do not assume"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot passed a whole-token amount where base units were expected and bought 1e6 times too much.",
          "The price was computed as lamports per unit and reported without scaling for 6 decimals.",
          "The mint's decimals were read from a cached config instead of the mint account."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the decimals field from the mint account before any amount conversion.",
          "Keep token amounts in raw units internally and convert only for display.",
          "Unit-test the SOL-per-token formula against a known quote."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many decimals does a pump.fun token use and how does that change my price math?",
        "a": "Tokens created by the pump.fun launchpad use 6 decimals, so one whole token is 1,000,000 base units and a curve price quoted in lamports per base unit has to be scaled by 1e6 to get SOL per token. Mixing the 6-decimal token side with the 9-decimal SOL side is the most common cause of an off-by-1000 price or size in a bot."
      },
      {
        "q": "Do all launchpad tokens use 6 decimals?",
        "a": "Many pump.fun mints use 6, but always read decimals from the mint rather than assuming a value."
      },
      {
        "q": "Does SOL use 9 decimals?",
        "a": "Yes, 1 SOL is 1e9 lamports, which is why the two sides scale differently."
      },
      {
        "q": "How do I show the price in USD?",
        "a": "Multiply the SOL price by the SOL/USD price from a quote or a price API."
      }
    ],
    "links": [
      {
        "h": "/glossary/pumpfun-king-of-the-hill.html",
        "t": "pump.fun King of the Hill",
        "d": "The threshold that moves a token toward migration."
      },
      {
        "h": "/qa/solana-bubblemaps-cluster-percentage-supply.html",
        "t": "How is the connected cluster percentage on Bubblemaps calculated?",
        "d": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply. A…"
      },
      {
        "h": "/qa/solana-rugcheck-mutable-metadata-flag.html",
        "t": "What does mutable metadata mean on a Solana token?",
        "d": "A token's metadata (name, symbol, image) is stored in a Metaplex metadata account with an update authority. If the metadata is mutable, the…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-buy-with-usdc-not-supported",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Can I buy a pump.fun bonding curve token with USDC?",
    "shortQ": "The pump.fun bonding curve trades against SOL only, so a buy needs native SOL or wrapped SOL and a USDC balance cannot be used directly on the curve. To buy with USDC you swap the USDC for SOL first and then buy on the curve, or trade the token on a pool after migration where a USDC pair may exist.",
    "title": "pump.fun Buy: SOL Only on the Bonding Curve | AutoCat",
    "desc": "The pump.fun bonding curve trades against SOL only, so a buy needs native SOL or wrapped SOL and a USDC balance cannot be used directly on the curve.",
    "keywords": "solana pumpfun buy with usdc, solana · pump.fun & launchpads, can i buy a pump.fun bonding curve token with usdc",
    "lede": "The curve's quote mint is SOL, so the program's accounts and fee amounts are all denominated in lamports.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The pump.fun bonding curve trades against SOL only, so a buy needs native SOL or wrapped SOL and a USDC balance cannot be used directly on the curve."
      },
      {
        "b": "Common trigger.",
        "t": "The user sent USDC to a trading wallet and the buy button stayed disabled with no SOL."
      },
      {
        "b": "What fixes it.",
        "t": "Swap USDC to SOL in a wallet or DEX first, then buy on the curve."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The curve's quote mint is SOL, so the program's accounts and fee amounts are all denominated in lamports."
        ],
        "table": {
          "head": [
            "Stage",
            "Quote asset",
            "How to pay with USDC"
          ],
          "rows": [
            [
              "Bonding curve",
              "SOL only",
              "Swap USDC to SOL first"
            ],
            [
              "After migration pool",
              "Pool quote (often SOL)",
              "Use a route through USDC if the pool allows"
            ],
            [
              "Aggregator route",
              "Varies",
              "Router swaps USDC to SOL then buys"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent USDC to a trading wallet and the buy button stayed disabled with no SOL.",
          "A dapp tried to pass a USDC account as the quote account on the curve and the instruction failed.",
          "The token had already migrated and the user was looking at the curve screen."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Swap USDC to SOL in a wallet or DEX first, then buy on the curve.",
          "Keep a small SOL balance for fees in addition to the SOL you plan to spend.",
          "After migration, check whether a USDC quoted pool exists for the token."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I buy a pump.fun bonding curve token with USDC?",
        "a": "The pump.fun bonding curve trades against SOL only, so a buy needs native SOL or wrapped SOL and a USDC balance cannot be used directly on the curve. To buy with USDC you swap the USDC for SOL first and then buy on the curve, or trade the token on a pool after migration where a USDC pair may exist."
      },
      {
        "q": "Can I sell directly for USDC on the curve?",
        "a": "No, the curve pays SOL only; you receive SOL and can swap it to USDC afterwards."
      },
      {
        "q": "Does the pump.fun app accept card purchases?",
        "a": "Card on-ramps in the wallet buy SOL first, and that SOL is then what the curve trade actually spends."
      },
      {
        "q": "Is there a USDC pair after migration?",
        "a": "Some tokens get one if a pool is created, but it is not guaranteed."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-migration.html",
        "t": "Migration to a DEX pool",
        "d": "What happens to the curve's liquidity at graduation."
      },
      {
        "h": "/qa/solana-top-holder-likely-to-sell.html",
        "t": "How do I judge whether a top holder of a Solana memecoin is likely to sell?",
        "d": "Read the wallet's cost basis and behaviour: a wallet that bought at the bottom of the curve, has already sold part of its bag, shares a…"
      },
      {
        "h": "/qa/solana-bonding-curve-progress-percentage-meaning.html",
        "t": "What does the bonding curve progress percentage on a Solana launchpad actually mean?",
        "d": "It is the share of the curve's sale allocation that has been bought — on a standard pump.fun curve, tokens sold ÷ 793,100,000 — so 100%…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-trade-during-migration-window",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "What happens if my pump.fun trade lands while the token is migrating?",
    "shortQ": "Migration closes the bonding curve and creates the pool, so a buy or sell built for the curve that lands after the curve is complete fails because the curve no longer accepts trades. The transaction reverts and only the network fee is charged; wait for the migration transaction to confirm, then trade on the new pool.",
    "title": "pump.fun Trade During Migration: Failed Tx | AutoCat",
    "desc": "Migration closes the bonding curve and creates the pool, so a buy or sell built for the curve that lands after the curve is complete fails because the curve no longer accepts trades.",
    "keywords": "solana pumpfun trade during migration, solana · pump.fun & launchpads, what happens if my pump.fun trade lands while the token is migrating",
    "lede": "The migration instruction and a curve trade compete for the same account state, and once the curve is completed the trade instruction's checks fail.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Migration closes the bonding curve and creates the pool, so a buy or sell built for the curve that lands after the curve is complete fails because the curve no longer accepts trades."
      },
      {
        "b": "Most common cause.",
        "t": "The trade was built on a quote from before the curve completed and landed in the next slot."
      },
      {
        "b": "The fix.",
        "t": "Stop retrying the curve instruction once the curve's complete flag is set."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The migration instruction and a curve trade compete for the same account state, and once the curve is completed the trade instruction's checks fail."
        ],
        "code": {
          "lines": [
            "// curve state before migration: complete = false",
            "// migration tx sets complete = true and drains curve",
            "// late curve trade -> transaction fails (curve complete)",
            "// retry: quote on the new pool and rebuild the swap"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The trade was built on a quote from before the curve completed and landed in the next slot.",
          "Migration stalled for a few slots and a trade was sent into the gap.",
          "The bot kept broadcasting the same curve transaction after the migration confirmed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Stop retrying the curve instruction once the curve's complete flag is set.",
          "Re-route the trade to the migrated pool and rebuild with a fresh quote.",
          "Watch the token's pool creation transaction before sending the next trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if my pump.fun trade lands while the token is migrating?",
        "a": "Migration closes the bonding curve and creates the pool, so a buy or sell built for the curve that lands after the curve is complete fails because the curve no longer accepts trades. The transaction reverts and only the network fee is charged; wait for the migration transaction to confirm, then trade on the new pool."
      },
      {
        "q": "Was my SOL lost when the trade failed?",
        "a": "No, the trade reverted; only the base fee and any priority fee were charged."
      },
      {
        "q": "Can I cancel a pending curve trade?",
        "a": "You cannot cancel it once sent, but you can stop rebroadcasting and let its blockhash expire."
      },
      {
        "q": "Is trading right after migration safer?",
        "a": "The pool is thin at first, so price impact and volatility are higher than normal."
      }
    ],
    "links": [
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "The liquidity and authority patterns behind a rug."
      },
      {
        "h": "/qa/solana-pumpfun-create-instruction-args-uri.html",
        "t": "What arguments does the pump.fun create instruction take?",
        "d": "The pump.fun create instruction takes three strings: name, symbol and uri (the metadata JSON address). It also needs a fresh mint keypair…"
      },
      {
        "h": "/qa/solana-pumpfun-price-jump-at-migration.html",
        "t": "Why does a pump.fun token's price jump or drop when it migrates into a pool?",
        "d": "The PumpSwap pool opens at the same price the curve ended on — about 85 SOL against about 206.9 million reserved tokens, a ratio of…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-name-symbol-uri-byte-limits",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How long can a pump.fun token's name, symbol and metadata URI be?",
    "shortQ": "The pump.fun create instruction stores the name, symbol and metadata URI in fixed byte fields, so the limits count UTF-8 bytes: the symbol is the tightest, the name has more room and the URI the most, but a long URL with query parameters or an emoji symbol can still exceed its field. An oversized field fails the create call before any token exists.",
    "title": "pump.fun Token Name, Symbol and URI Byte Limits | AutoCat",
    "desc": "The pump.fun create instruction stores the name, symbol and metadata URI in fixed byte fields, so the limits count UTF-8 bytes: the symbol is the tightest, the name has more room and the URI the…",
    "keywords": "solana pumpfun name symbol uri, solana · pump.fun & launchpads, how long can a pump.fun token's name, symbol and metadata uri be",
    "lede": "The metadata strings travel inside the create instruction's data, and the program enforces their sizes as byte arrays.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The pump.fun create instruction stores the name, symbol and metadata URI in fixed byte fields, so the limits count UTF-8 bytes: the symbol is the tightest, the name has more room and the URI the most, but a long URL with query parameters or an emoji symbol can still exceed its field."
      },
      {
        "b": "Why it happens.",
        "t": "An emoji or Korean character pushed the name or symbol over its byte limit."
      },
      {
        "b": "What to do.",
        "t": "Count Buffer.byteLength on each field in UTF-8 before calling create."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The metadata strings travel inside the create instruction's data, and the program enforces their sizes as byte arrays."
        ],
        "table": {
          "head": [
            "Field",
            "Practical limit",
            "Notes"
          ],
          "rows": [
            [
              "name",
              "about 32 bytes",
              "UTF-8 bytes, emoji costs 4"
            ],
            [
              "symbol",
              "about 10 bytes",
              "short ticker only"
            ],
            [
              "uri",
              "about 200 bytes",
              "link to the metadata JSON"
            ],
            [
              "metadata JSON",
              "hosted off chain",
              "image, description, socials"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An emoji or Korean character pushed the name or symbol over its byte limit.",
          "A long metadata URL with parameters exceeded the URI field.",
          "The URI returned HTML or a 404 so the token displayed only its mint address."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Count Buffer.byteLength on each field in UTF-8 before calling create.",
          "Upload the metadata JSON and image to a stable HTTPS URL and test it in a private window.",
          "Keep the URI short by using a compact path rather than a query string."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long can a pump.fun token's name, symbol and metadata URI be?",
        "a": "The pump.fun create instruction stores the name, symbol and metadata URI in fixed byte fields, so the limits count UTF-8 bytes: the symbol is the tightest, the name has more room and the URI the most, but a long URL with query parameters or an emoji symbol can still exceed its field. An oversized field fails the create call before any token exists."
      },
      {
        "q": "Can the name be changed after launch?",
        "a": "Only if the token keeps an update authority that supports metadata changes."
      },
      {
        "q": "Why does the token show no image?",
        "a": "The metadata URI did not return valid JSON with an image field."
      },
      {
        "q": "Does the token name affect the mint address?",
        "a": "No, the mint address comes from the keypair or the program's derivation, not from the name."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot token",
        "d": "Why a token can be bought but not sold."
      },
      {
        "h": "/qa/solana-rugcheck-creator-balance-check.html",
        "t": "Why does the creator's token balance matter in a rug check?",
        "d": "The creator's token balance shows how much of the supply the deployer still holds and could sell. A creator holding a small share is less…"
      },
      {
        "h": "/qa/solana-sniper-wallet-identify-first-buyers.html",
        "t": "How do I identify sniper wallets on a new Solana token?",
        "d": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-price-impact-sell-vs-buy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Why is the price impact larger when selling a pump.fun token than when buying it?",
    "shortQ": "The bonding curve holds less SOL in its virtual reserves than the token is worth at a high price, so selling a large share of supply moves the curve price much further than buying the same SOL amount did. Price impact grows nonlinearly as the trade approaches the curve's total supply, which is why a big sell can return far less than the displayed spot value.",
    "title": "pump.fun Sell Price Impact: Curve Math | AutoCat",
    "desc": "The bonding curve holds less SOL in its virtual reserves than the token is worth at a high price, so selling a large share of supply moves the curve price much further than buying the same SOL amount…",
    "keywords": "solana pumpfun price impact sell, solana · pump.fun & launchpads, why is the price impact larger when selling a pump.fun token than when buying it",
    "lede": "A constant-product curve makes the sell side get worse the further you push it, since the SOL reserve is finite.",
    "short": [
      {
        "b": "In short.",
        "t": "The bonding curve holds less SOL in its virtual reserves than the token is worth at a high price, so selling a large share of supply moves the curve price much further than buying the same SOL amount did."
      },
      {
        "b": "Usual trigger.",
        "t": "The position is a large share of the curve supply, so selling it moves the price down a long way."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the price impact on the sell preview before confirming and sell in smaller pieces."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A constant-product curve makes the sell side get worse the further you push it, since the SOL reserve is finite."
        ],
        "code": {
          "lines": [
            "// constant-product bonding curve",
            "x * y = k  (virtual token reserves x virtual SOL reserves)",
            "buy  -> token reserve down, SOL reserve up, price up",
            "sell -> token reserve up, SOL reserve down, price down faster",
            "// large share of supply -> large impact both ways"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The position is a large share of the curve supply, so selling it moves the price down a long way.",
          "The displayed price is the spot price, not the average fill price for the whole sell.",
          "The user compared the sell's average price with the earlier buy's price and expected the same."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the price impact on the sell preview before confirming and sell in smaller pieces.",
          "Compare the quote's average price, not the spot price, with your entry.",
          "Remember that after migration the pool's liquidity is also thin at first."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the price impact larger when selling a pump.fun token than when buying it?",
        "a": "The bonding curve holds less SOL in its virtual reserves than the token is worth at a high price, so selling a large share of supply moves the curve price much further than buying the same SOL amount did. Price impact grows nonlinearly as the trade approaches the curve's total supply, which is why a big sell can return far less than the displayed spot value."
      },
      {
        "q": "Does price impact mean I was charged a fee?",
        "a": "No, it is the price moving against your order; the protocol fee is separate and small."
      },
      {
        "q": "Can I avoid impact by splitting the sell?",
        "a": "Splitting reduces the average impact, but each trade still moves the curve."
      },
      {
        "q": "Is the curve price the same as a DEX price?",
        "a": "They both follow reserve ratios, but the curve's virtual reserves are much smaller than a deep pool."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-pumpfun-create-token-cost-fees.html",
        "t": "How much does it cost to create a token on pump.fun, and what fees will I pay?",
        "d": "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account…"
      },
      {
        "h": "/qa/solana-pumpfun-bonding-curve-pda-seeds.html",
        "t": "How is the pump.fun bonding curve account address derived?",
        "d": "The pump.fun bonding curve account is a PDA of the pump.fun program derived from the seeds [\"bonding-curve\", mint]. Its address is…"
      }
    ]
  },
  {
    "slug": "solana-pumpswap-coin-creator-vault",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "What is the coin creator vault on PumpSwap?",
    "shortQ": "After a pump.fun token migrates to PumpSwap, the pool can route a share of trading fees to a coin creator vault tied to the token's creator, who then withdraws the accrued SOL. The vault is derived from the creator account, so the fees collect there rather than in the creator's wallet and must be claimed through the program.",
    "title": "PumpSwap Coin Creator Vault Explained | AutoCat",
    "desc": "After a pump.fun token migrates to PumpSwap, the pool can route a share of trading fees to a coin creator vault tied to the token's creator, who then withdraws the accrued SOL.",
    "keywords": "solana pumpswap coin creator vault, solana · pump.fun & launchpads, what is the coin creator vault on pumpswap",
    "lede": "PumpSwap splits its trading fee between protocol, liquidity providers and the coin creator, and the creator share is held in a program vault until claimed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "After a pump.fun token migrates to PumpSwap, the pool can route a share of trading fees to a coin creator vault tied to the token's creator, who then withdraws the accrued SOL."
      },
      {
        "b": "Common trigger.",
        "t": "The creator expected the fee in their wallet and did not know it was accruing in a vault."
      },
      {
        "b": "What fixes it.",
        "t": "Open the creator fee page for the token's pool and withdraw the accrued SOL."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "PumpSwap splits its trading fee between protocol, liquidity providers and the coin creator, and the creator share is held in a program vault until claimed."
        ],
        "code": {
          "lines": [
            "swap fee -> protocol share + LP share + creator share",
            "creator share -> coin creator vault (PDA tied to creator)",
            "creator withdraw -> SOL to creator wallet",
            "// not the same as the creator's token account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The creator expected the fee in their wallet and did not know it was accruing in a vault.",
          "The creator wallet was changed after launch and the vault still belongs to the original creator account.",
          "The token was created with no creator fee share, so the vault stays empty."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the creator fee page for the token's pool and withdraw the accrued SOL.",
          "Check the token's creator fee share before expecting any vault income.",
          "Keep the creator wallet secure, since the vault pays to that identity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the coin creator vault on PumpSwap?",
        "a": "After a pump.fun token migrates to PumpSwap, the pool can route a share of trading fees to a coin creator vault tied to the token's creator, who then withdraws the accrued SOL. The vault is derived from the creator account, so the fees collect there rather than in the creator's wallet and must be claimed through the program."
      },
      {
        "q": "Is the creator fee guaranteed?",
        "a": "No, it depends on the fee share set for the token and on trading volume after migration."
      },
      {
        "q": "Can the vault be transferred?",
        "a": "It is tied to the creator account, so it cannot simply be sent to another wallet."
      },
      {
        "q": "When can the creator withdraw?",
        "a": "Once the vault has a balance and the pool's program accepts the withdraw instruction."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      },
      {
        "h": "/qa/solana-pumpfun-global-account-fee-basis-points.html",
        "t": "What does the pump.fun global account store?",
        "d": "The pump.fun global account is a single program-wide config that stores the authority, the fee recipient, the fee basis points (the trade…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-minimum-buy-amount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Is there a minimum SOL amount to buy a pump.fun token?",
    "shortQ": "The program itself does not set a large minimum, but a trade still has to pay the network fee, the costs of creating the token account if missing, and a small amount of rent, and the curve's math can round a tiny buy to zero tokens. In practice a buy below a few thousandths of a SOL either fails the minTokensOut check or returns a negligible amount.",
    "title": "pump.fun Minimum Buy: What Limits a Tiny Trade | AutoCat",
    "desc": "The program itself does not set a large minimum, but a trade still has to pay the network fee, the costs of creating the token account if missing, and a small amount of rent, and the curve's math can…",
    "keywords": "solana pumpfun minimum buy amount, solana · pump.fun & launchpads, is there a minimum sol amount to buy a pump.fun token",
    "lede": "The floor on a trade size comes from fees, account creation and rounding rather than from a hard protocol minimum.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The program itself does not set a large minimum, but a trade still has to pay the network fee, the costs of creating the token account if missing, and a small amount of rent, and the curve's math can round a tiny buy to zero tokens."
      },
      {
        "b": "Most common cause.",
        "t": "The buy amount was so small that the curve returned zero tokens and the trade was rejected."
      },
      {
        "b": "The fix.",
        "t": "Buy amounts large enough to return more than a dust amount after rounding."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The floor on a trade size comes from fees, account creation and rounding rather than from a hard protocol minimum."
        ],
        "code": {
          "lines": [
            "// tiny buy cost stack",
            "base fee + priority fee       ~0.000005+ SOL",
            "token account (if new)         ~0.00075 SOL rent (Dec 2026)",
            "rounding on the curve          small buys may return 0 tokens",
            "// set minTokensOut so a rounding to 0 reverts"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The buy amount was so small that the curve returned zero tokens and the trade was rejected.",
          "The wallet had no SOL left for the token account rent or the fee after the buy amount.",
          "The minimum tokens out was set to 1 unit and the trade passed with a dust amount."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Buy amounts large enough to return more than a dust amount after rounding.",
          "Keep extra SOL for fees and any new token account rent.",
          "Set a meaningful minimum tokens out so a rounded-to-zero trade reverts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a minimum SOL amount to buy a pump.fun token?",
        "a": "The program itself does not set a large minimum, but a trade still has to pay the network fee, the costs of creating the token account if missing, and a small amount of rent, and the curve's math can round a tiny buy to zero tokens. In practice a buy below a few thousandths of a SOL either fails the minTokensOut check or returns a negligible amount."
      },
      {
        "q": "Can I buy with 0.001 SOL?",
        "a": "It is possible but the fees and rent may exceed the trade; small buys are usually uneconomic."
      },
      {
        "q": "Does the first buy cost more?",
        "a": "Yes, the first buy for a mint may also create your token account and pay its rent."
      },
      {
        "q": "Does a failed tiny buy cost me?",
        "a": "Only the network fee and any priority fee; the SOL amount itself is not spent."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-migration.html",
        "t": "Migration to a DEX pool",
        "d": "What happens to the curve's liquidity at graduation."
      },
      {
        "h": "/qa/solana-pumpfun-market-cap-formula.html",
        "t": "How do I compute a pump.fun token's market cap from its price?",
        "d": "A pump.fun token has a fixed supply of 1,000,000,000 tokens, so its market cap is the current price times 1 billion. With the price from…"
      },
      {
        "h": "/qa/solana-rugcheck-graph-insiders-detected.html",
        "t": "What is graphInsidersDetected in a RugCheck report?",
        "d": "graphInsidersDetected counts the insiders found by RugCheck's wallet graph analysis: addresses connected through funding or transfer paths…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-token-social-links-source",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Where does a pump.fun token's website or X link come from?",
    "shortQ": "The website, X and Telegram links shown on a pump.fun token page are read from the token's metadata JSON that the URI field points to, or from fields stored by the launchpad at creation. They are creator-supplied strings that anyone could type, so a link is not verified ownership and a token can point at another project's account.",
    "title": "pump.fun Token Socials: Metadata Source | AutoCat",
    "desc": "The website, X and Telegram links shown on a pump.fun token page are read from the token's metadata JSON that the URI field points to, or from fields stored by the launchpad at creation.",
    "keywords": "solana pumpfun token social links, solana · pump.fun & launchpads, where does a pump.fun token's website or x link come from",
    "lede": "The socials are metadata fields, so they are as trustworthy as the creator who entered them, not a proof of identity.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The website, X and Telegram links shown on a pump.fun token page are read from the token's metadata JSON that the URI field points to, or from fields stored by the launchpad at creation."
      },
      {
        "b": "Why it happens.",
        "t": "A copy token reused a real project's X link to look legitimate."
      },
      {
        "b": "What to do.",
        "t": "Cross-check the socials from the project's own verified account, not the token page."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The socials are metadata fields, so they are as trustworthy as the creator who entered them, not a proof of identity."
        ],
        "code": {
          "lines": [
            "// metadata JSON fields typically read",
            "{ name, symbol, description, image,",
            "  twitter: 'x.com/...', telegram: 't.me/...', website: '...' }",
            "// or stored by the launchpad's create instruction",
            "// nothing checks that the account belongs to the token team"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A copy token reused a real project's X link to look legitimate.",
          "The metadata URI changed after launch and the old socials disappeared.",
          "The link points to an account that was renamed or resold."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cross-check the socials from the project's own verified account, not the token page.",
          "Compare the mint address posted by the project with the token you are looking at.",
          "Treat a reused link on a new mint as a copycat until proven otherwise."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does a pump.fun token's website or X link come from?",
        "a": "The website, X and Telegram links shown on a pump.fun token page are read from the token's metadata JSON that the URI field points to, or from fields stored by the launchpad at creation. They are creator-supplied strings that anyone could type, so a link is not verified ownership and a token can point at another project's account."
      },
      {
        "q": "Are socials verified by pump.fun?",
        "a": "They are creator-supplied fields, so they are not proof that the account belongs to the team."
      },
      {
        "q": "Can the socials change after launch?",
        "a": "They can change if the metadata URI is updated to point at a different JSON file, which the authority can replace."
      },
      {
        "q": "What if there are no socials?",
        "a": "Some real tokens launch without them; it just means less information to judge."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-rugcheck-good-score-still-rug.html",
        "t": "Why does RugCheck show a good score on a Solana token that later rugs?",
        "d": "A RugCheck score reads contract-level permissions — mint and freeze authority, LP burn or lock, Token-2022 risks — and says little about…"
      },
      {
        "h": "/qa/solana-bubblemaps-cluster-percentage-supply.html",
        "t": "How is the connected cluster percentage on Bubblemaps calculated?",
        "d": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply. A…"
      }
    ]
  },
  {
    "slug": "solana-launchpad-fair-launch-vs-presale",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "What is a fair launch on a Solana launchpad?",
    "shortQ": "A fair launch means everyone buys from the same curve or pool from the first block, with no pre-sale allocation or early discounted round, whereas a presale sells tokens to a small group before the market opens. Fair launches remove the presale allocation but not insider buying: a dev or a bundler can still buy in the creation slot.",
    "title": "Fair Launch vs Presale on Solana Launchpads | AutoCat",
    "desc": "A fair launch means everyone buys from the same curve or pool from the first block, with no pre-sale allocation or early discounted round, whereas a presale sells tokens to a small group before the…",
    "keywords": "solana launchpad fair launch vs, solana · pump.fun & launchpads, what is a fair launch on a solana launchpad",
    "lede": "The label describes how the supply is distributed at the start, not whether insiders hold tokens.",
    "short": [
      {
        "b": "In short.",
        "t": "A fair launch means everyone buys from the same curve or pool from the first block, with no pre-sale allocation or early discounted round, whereas a presale sells tokens to a small group before the market opens."
      },
      {
        "b": "Usual trigger.",
        "t": "The token is labelled fair launch but the creator bundle bought in the first slot."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the creator's first buy and whether a bundle holds the early supply."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The label describes how the supply is distributed at the start, not whether insiders hold tokens."
        ],
        "table": {
          "head": [
            "Model",
            "Who buys first",
            "Main risk"
          ],
          "rows": [
            [
              "Fair launch",
              "Anyone from the first block",
              "Sniper and bundler buys"
            ],
            [
              "Presale",
              "Allow-listed buyers before listing",
              "Discount dump at listing"
            ],
            [
              "Dev allocation",
              "Team wallet at creation",
              "Team sells on holders"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token is labelled fair launch but the creator bundle bought in the first slot.",
          "A presale allocation unlocked at launch and sold into the pooled buys.",
          "The launchpad's own creator fee share was mistaken for a pre-mine."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the creator's first buy and whether a bundle holds the early supply.",
          "Look at the top holders excluding the pool before calling a launch fair.",
          "Read the launchpad's distribution rules and unlock schedule."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a fair launch on a Solana launchpad?",
        "a": "A fair launch means everyone buys from the same curve or pool from the first block, with no pre-sale allocation or early discounted round, whereas a presale sells tokens to a small group before the market opens. Fair launches remove the presale allocation but not insider buying: a dev or a bundler can still buy in the creation slot."
      },
      {
        "q": "Does fair launch guarantee no team tokens?",
        "a": "No, the dev can still buy at launch like anyone else and often does."
      },
      {
        "q": "Are presales always bad?",
        "a": "Not necessarily, but they create a known selling overhang at listing."
      },
      {
        "q": "How do I check the early buyers?",
        "a": "Sort the token's transactions by slot and inspect the first wallets and their balances."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot token",
        "d": "Why a token can be bought but not sold."
      },
      {
        "h": "/qa/solana-bonding-curve-progress-percentage-meaning.html",
        "t": "What does the bonding curve progress percentage on a Solana launchpad actually mean?",
        "d": "It is the share of the curve's sale allocation that has been bought — on a standard pump.fun curve, tokens sold ÷ 793,100,000 — so 100%…"
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-api-platform-fee-bps-zero",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Jupiter & Raydium",
    "question": "Can I send a Jupiter swap with platformFeeBps set to zero?",
    "shortQ": "Setting platformFeeBps to zero on the quote means no integrator fee, and the swap request then needs no feeAccount; the field is optional and omitting it has the same effect. Some integrators omit it on the quote but still send a feeAccount on the swap, which is harmless, while setting a non-zero bps without a fee account makes the swap request fail.",
    "title": "Jupiter platformFeeBps Zero: Valid or Not | AutoCat",
    "desc": "Setting platformFeeBps to zero on the quote means no integrator fee, and the swap request then needs no feeAccount; the field is optional and omitting it has the same effect.",
    "keywords": "solana jupiter swap api platform, solana · jupiter & raydium, can i send a jupiter swap with platformfeebps set to zero",
    "lede": "The quote and the swap must agree on the integrator fee: the quote fixes the bps and the swap supplies the account that receives it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Setting platformFeeBps to zero on the quote means no integrator fee, and the swap request then needs no feeAccount; the field is optional and omitting it has the same effect."
      },
      {
        "b": "Common trigger.",
        "t": "The quote used bps 0 but the swap sent a fee account for a different mint and the request failed."
      },
      {
        "b": "What fixes it.",
        "t": "Keep platformFeeBps on the quote and only add feeAccount when bps is above zero."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The quote and the swap must agree on the integrator fee: the quote fixes the bps and the swap supplies the account that receives it."
        ],
        "code": {
          "lines": [
            "// quote",
            "GET /quote?...&platformFeeBps=0     // or omit",
            "// swap",
            "POST /swap { quoteResponse, userPublicKey }  // no feeAccount needed",
            "// mismatch: bps > 0 on quote, feeAccount missing -> API error"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The quote used bps 0 but the swap sent a fee account for a different mint and the request failed.",
          "The integrator moved the fee setting to the swap call, where it is ignored.",
          "A fee was configured after integration and the UI still showed the old no-fee price."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep platformFeeBps on the quote and only add feeAccount when bps is above zero.",
          "Show the fee rate in the interface when it is non-zero.",
          "Re-quote after changing the fee so the displayed price matches."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send a Jupiter swap with platformFeeBps set to zero?",
        "a": "Setting platformFeeBps to zero on the quote means no integrator fee, and the swap request then needs no feeAccount; the field is optional and omitting it has the same effect. Some integrators omit it on the quote but still send a feeAccount on the swap, which is harmless, while setting a non-zero bps without a fee account makes the swap request fail."
      },
      {
        "q": "Is platformFeeBps required?",
        "a": "No, platformFeeBps is optional; when it is omitted or zero the swap carries no integrator fee."
      },
      {
        "q": "Does bps zero still pay pool fees?",
        "a": "Yes, pool and network fees are separate from the integrator fee."
      },
      {
        "q": "Can the user change the fee?",
        "a": "The integrator sets the fee in its own request; the user only sees the final quote."
      }
    ],
    "links": [
      {
        "h": "/glossary/concentrated-liquidity.html",
        "t": "Concentrated liquidity",
        "d": "How CLMM ranges change fees and impermanent loss."
      },
      {
        "h": "/qa/solana-jupiter-dca-in-amount-per-cycle.html",
        "t": "How is the per-cycle amount set in a Jupiter DCA order?",
        "d": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills).…"
      },
      {
        "h": "/qa/solana-jupiter-price-api-showextrainfo.html",
        "t": "What does showExtraInfo add to the Jupiter Price API v3?",
        "d": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-token-mint-authority-none",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Does a pump.fun token have a mint authority or a freeze authority?",
    "shortQ": "A pump.fun token is created with its full supply minted to the bonding curve and the mint authority set to none, and the freeze authority is none as well. That is why the supply cannot be inflated and no wallet can be frozen, which is also what makes the token safe to trade on the curve without trusting the creator.",
    "title": "pump.fun Token Authorities: Mint and Freeze | AutoCat",
    "desc": "A pump.fun token is created with its full supply minted to the bonding curve and the mint authority set to none, and the freeze authority is none as well.",
    "keywords": "solana pumpfun token mint authority, solana · pump.fun & launchpads, does a pump.fun token have a mint authority or a freeze authority",
    "lede": "The token is minted once at creation and the authorities are renounced in the same flow, so the supply and the accounts cannot be changed later.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pump.fun token is created with its full supply minted to the bonding curve and the mint authority set to none, and the freeze authority is none as well."
      },
      {
        "b": "Most common cause.",
        "t": "The creator wanted to mint more tokens later and found the mint authority already none."
      },
      {
        "b": "The fix.",
        "t": "Check the mint account on an explorer: mintAuthority and freezeAuthority should read none for a pump.fun token."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The token is minted once at creation and the authorities are renounced in the same flow, so the supply and the accounts cannot be changed later."
        ],
        "code": {
          "lines": [
            "// after create",
            "mint.supply         = 1,000,000,000 tokens (raw units)",
            "mint.mintAuthority  = none",
            "mint.freezeAuthority = none",
            "// verify with getMint(mint) on an explorer or RPC"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The creator wanted to mint more tokens later and found the mint authority already none.",
          "A holder worried about a freeze and the explorer shows the freeze authority as none.",
          "A copy token on another venue does keep authorities, so the check matters when the token looks the same."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the mint account on an explorer: mintAuthority and freezeAuthority should read none for a pump.fun token.",
          "If a token has a mint authority, it was not created by pump.fun's standard flow.",
          "Use the mint address, not the ticker, to confirm which token you are checking."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a pump.fun token have a mint authority or a freeze authority?",
        "a": "A pump.fun token is created with its full supply minted to the bonding curve and the mint authority set to none, and the freeze authority is none as well. That is why the supply cannot be inflated and no wallet can be frozen, which is also what makes the token safe to trade on the curve without trusting the creator."
      },
      {
        "q": "Can the creator freeze my pump.fun tokens?",
        "a": "No, the freeze authority is none at creation, so no account can be frozen by the team."
      },
      {
        "q": "Can the supply grow?",
        "a": "No, the mint authority is none, so the 1 billion supply is fixed."
      },
      {
        "q": "Do all launchpads renounce authorities?",
        "a": "Many do at creation, but verify on the mint account rather than assuming for another launchpad."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot token",
        "d": "Why a token can be bought but not sold."
      },
      {
        "h": "/qa/solana-holder-list-whale-or-exchange-vault.html",
        "t": "Is the biggest wallet on a Solana token's holder list a whale or an exchange vault?",
        "d": "Check the owning address: an exchange vault is a token account owned by an exchange's custody wallet or program, labelled on explorers and…"
      },
      {
        "h": "/qa/solana-rugcheck-risks-array-levels.html",
        "t": "What do the risk levels in RugCheck's risks array mean?",
        "d": "RugCheck lists risks with a level: danger (a serious red flag such as an open mint authority or unlocked liquidity), warn (something to…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-creator-field-onchain",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Where is a pump.fun token's creator stored on chain?",
    "shortQ": "The creator address is stored in the pump.fun bonding curve account that the program creates per mint, alongside the virtual reserves, the complete flag and the creator fee fields. The token mint itself does not record a creator, so a tool that only reads the mint cannot tell who launched it and must read the curve account instead.",
    "title": "pump.fun Token Creator: Where It Lives On Chain | AutoCat",
    "desc": "The creator address is stored in the pump.fun bonding curve account that the program creates per mint, alongside the virtual reserves, the complete flag and the creator fee fields.",
    "keywords": "solana pumpfun creator field onchain, solana · pump.fun & launchpads, where is a pump.fun token's creator stored on chain",
    "lede": "Per-token launch state lives in the bonding curve account, which is derived from the mint address and the program id.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The creator address is stored in the pump.fun bonding curve account that the program creates per mint, alongside the virtual reserves, the complete flag and the creator fee fields."
      },
      {
        "b": "Why it happens.",
        "t": "The tool read the mint account looking for a creator field that does not exist there."
      },
      {
        "b": "What to do.",
        "t": "Derive the bonding curve PDA from the mint and read the creator field from it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Per-token launch state lives in the bonding curve account, which is derived from the mint address and the program id."
        ],
        "code": {
          "lines": [
            "// bonding curve PDA seeds: ['bonding-curve', mint]",
            "fields: virtualTokenReserves, virtualSolReserves, realTokenReserves,",
            "  realSolReserves, tokenTotalSupply, complete,",
            "  creator, ...",
            "// read: getAccountInfo(curvePda) with the pump.fun program id"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tool read the mint account looking for a creator field that does not exist there.",
          "The curve PDA was derived with the wrong seeds and returned no account.",
          "After migration the tool read the curve account whose state was no longer updating."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Derive the bonding curve PDA from the mint and read the creator field from it.",
          "Cross-check the creator on the token's launchpad page and its first transaction.",
          "After migration, read the creator from the pool or token metadata records that the launchpad created."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where is a pump.fun token's creator stored on chain?",
        "a": "The creator address is stored in the pump.fun bonding curve account that the program creates per mint, alongside the virtual reserves, the complete flag and the creator fee fields. The token mint itself does not record a creator, so a tool that only reads the mint cannot tell who launched it and must read the curve account instead."
      },
      {
        "q": "Does the mint account store the creator?",
        "a": "No, the mint holds supply, decimals and authorities; the creator is in the launchpad's curve account."
      },
      {
        "q": "Can the creator be changed?",
        "a": "The creator field is set at creation and used for creator fees, not reassigned by holders."
      },
      {
        "q": "Why does the creator matter for fees?",
        "a": "Creator fees are paid to that address, so it decides who receives the token's fee share."
      }
    ],
    "links": [
      {
        "h": "/glossary/pumpfun-king-of-the-hill.html",
        "t": "pump.fun King of the Hill",
        "d": "The threshold that moves a token toward migration."
      },
      {
        "h": "/qa/solana-launchpad-quote-mint-usd1-bonk-sol.html",
        "t": "Why do some new Solana tokens launch against USD1 or BONK instead of SOL?",
        "d": "Launchpads such as Raydium LaunchLab and Meteora DBC let a platform configuration choose the quote mint, so a coin can be priced in USD1,…"
      },
      {
        "h": "/qa/solana-bubblemaps-connected-wallets-detection.html",
        "t": "How does Bubblemaps detect wallets controlled by the same person?",
        "d": "Bubblemaps builds a graph from on-chain transactions: it links wallets that funded each other, received tokens from the same source, or…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-logs-subscribe-new-tokens",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How do I listen for new pump.fun token creations in real time?",
    "shortQ": "Subscribe to the pump.fun program id with logsSubscribe so each transaction that invokes the program arrives as a notification, then filter for the create instruction's discriminator or the emitted create event. A websocket subscription only tells you a transaction touched the program, so you still parse the instruction or the event to get the mint and metadata.",
    "title": "Stream pump.fun New Launches: logsSubscribe | AutoCat",
    "desc": "Subscribe to the pump.fun program id with logsSubscribe so each transaction that invokes the program arrives as a notification, then filter for the create instruction's discriminator or the emitted…",
    "keywords": "solana pumpfun logs subscribe new, solana · pump.fun & launchpads, how do i listen for new pump.fun token creations in real time",
    "lede": "The chain emits logs per transaction; the launchpad's create instruction is how a bot tells a creation apart from a trade.",
    "short": [
      {
        "b": "In short.",
        "t": "Subscribe to the pump.fun program id with logsSubscribe so each transaction that invokes the program arrives as a notification, then filter for the create instruction's discriminator or the emitted create event."
      },
      {
        "b": "Usual trigger.",
        "t": "The subscription was opened on a public RPC whose websocket drops idle connections."
      },
      {
        "b": "How to resolve it.",
        "t": "Subscribe on confirmed commitment and filter logs for the create instruction or event."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The chain emits logs per transaction; the launchpad's create instruction is how a bot tells a creation apart from a trade."
        ],
        "code": {
          "lines": [
            "connection.onLogs(pumpProgramId, (logInfo) => {",
            "  // logInfo.logs includes 'Program log: Instruction: Create' etc.",
            "  // or decode the Program data event for mint, name, symbol, uri",
            "}, 'confirmed')",
            "// or use a provider webhook for server-side delivery"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The subscription was opened on a public RPC whose websocket drops idle connections.",
          "The callback treated every transaction as a new token instead of filtering by instruction.",
          "The bot subscribed on processed commitment and acted on transactions that later dropped."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Subscribe on confirmed commitment and filter logs for the create instruction or event.",
          "Use a provider with stable websocket or webhook delivery for production.",
          "Reconnect and resubscribe on websocket close, and dedupe by signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I listen for new pump.fun token creations in real time?",
        "a": "Subscribe to the pump.fun program id with logsSubscribe so each transaction that invokes the program arrives as a notification, then filter for the create instruction's discriminator or the emitted create event. A websocket subscription only tells you a transaction touched the program, so you still parse the instruction or the event to get the mint and metadata."
      },
      {
        "q": "Does logsSubscribe send transaction content?",
        "a": "It sends the signature, the logs and the error, not the full transaction, so fetch it when needed."
      },
      {
        "q": "Is a webhook better than a websocket?",
        "a": "A webhook survives restarts and scales better server-side; a websocket is simpler for a single process."
      },
      {
        "q": "How do I get the mint from a log?",
        "a": "Decode the create event or the instruction data, or read the transaction and take the mint from its accounts."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot token",
        "d": "Why a token can be bought but not sold."
      },
      {
        "h": "/qa/solana-bonkbot-import-wallet-seed-risk.html",
        "t": "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
        "d": "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you…"
      },
      {
        "h": "/qa/solana-sniper-sold-or-still-holding.html",
        "t": "How do I tell a Solana sniper that already sold from one that is still holding?",
        "d": "Read each first-slot wallet's current token balance for the mint with getTokenAccountsByOwner: a zero balance means it sold, and its sell…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-vs-launchlab-fees",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How do pump.fun and Raydium LaunchLab fees compare?",
    "shortQ": "Both launchpads charge a trading fee on the bonding curve and a fee to create a token, but the rates and the split between protocol, creator and liquidity are set separately by each program and change over time. Read the current fee from each program's config account or its docs page before quoting a rate, because the numbers on both platforms have moved repeatedly.",
    "title": "pump.fun vs Raydium LaunchLab Fees | AutoCat",
    "desc": "Both launchpads charge a trading fee on the bonding curve and a fee to create a token, but the rates and the split between protocol, creator and liquidity are set separately by each program and…",
    "keywords": "solana pumpfun vs launchlab fees, solana · pump.fun & launchpads, how do pump.fun and raydium launchlab fees compare",
    "lede": "The fee is a field in the launchpad's program state, so the authoritative number is on chain, not in an old article.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Both launchpads charge a trading fee on the bonding curve and a fee to create a token, but the rates and the split between protocol, creator and liquidity are set separately by each program and change over time."
      },
      {
        "b": "Common trigger.",
        "t": "A fee rate from an older article was used in a cost calculation and was out of date."
      },
      {
        "b": "What fixes it.",
        "t": "Read the fee fields from each launchpad's config account before building cost estimates."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The fee is a field in the launchpad's program state, so the authoritative number is on chain, not in an old article."
        ],
        "table": {
          "head": [
            "Item",
            "pump.fun",
            "Raydium LaunchLab"
          ],
          "rows": [
            [
              "Trade fee",
              "Set in the program global state",
              "Set in the launch config"
            ],
            [
              "Create fee",
              "Charged in SOL per token",
              "Charged in SOL per token"
            ],
            [
              "Creator share",
              "Creator fee on trades",
              "Creator fee set per token"
            ],
            [
              "Migration venue",
              "PumpSwap pool",
              "Raydium pool"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A fee rate from an older article was used in a cost calculation and was out of date.",
          "The creator fee share was counted twice as both protocol and creator revenue.",
          "The fees were compared without including the post-migration DEX fee."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fee fields from each launchpad's config account before building cost estimates.",
          "Compare total cost: create fee, trade fee, migration liquidity and the pool fee after graduation.",
          "Check the creator fee share for the specific token, since creators can set it within limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do pump.fun and Raydium LaunchLab fees compare?",
        "a": "Both launchpads charge a trading fee on the bonding curve and a fee to create a token, but the rates and the split between protocol, creator and liquidity are set separately by each program and change over time. Read the current fee from each program's config account or its docs page before quoting a rate, because the numbers on both platforms have moved repeatedly."
      },
      {
        "q": "Which launchpad is cheaper?",
        "a": "It depends on the current fee settings and on your expected trade volume, so read both config accounts."
      },
      {
        "q": "Do fees continue after migration?",
        "a": "Yes, but from then on the pool's own swap fee applies instead of the curve fee."
      },
      {
        "q": "Is the create fee refundable?",
        "a": "No, token creation fees are paid to the platform and not refunded."
      }
    ],
    "links": [
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "The liquidity and authority patterns behind a rug."
      },
      {
        "h": "/qa/solana-bubblemaps-solana-token-map.html",
        "t": "How do I read a Solana SPL token's map on Bubblemaps?",
        "d": "Enter the token's mint address in Bubblemaps to draw its Solana map: bubbles for SPL token holders, links from funding and transfer…"
      },
      {
        "h": "/qa/solana-memecoin-slippage-setting-percent.html",
        "t": "What slippage should I set for a Solana memecoin trade?",
        "d": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number. Volatile launches…"
      }
    ]
  },
  {
    "slug": "solana-pumpswap-vs-raydium-migrated-token",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "What is different about trading a pump.fun token on PumpSwap compared with Raydium?",
    "shortQ": "PumpSwap is pump.fun's own AMM for graduated tokens, so its pools are created by the migration flow with the pool type and creator fee settings the launchpad defines, while a Raydium pool is created by whoever adds liquidity and can be any Raydium pool type. For a trader the difference is which pool holds the liquidity, the fee tier and the program's account list, not the token itself.",
    "title": "PumpSwap vs Raydium for Migrated Tokens | AutoCat",
    "desc": "PumpSwap is pump.fun's own AMM for graduated tokens, so its pools are created by the migration flow with the pool type and creator fee settings the launchpad defines, while a Raydium pool is created…",
    "keywords": "solana pumpswap vs raydium migrated, solana · pump.fun & launchpads, what is different about trading a pump.fun token on pumpswap compared with raydium",
    "lede": "Both venues are constant-product style AMMs, but the pool, fee recipient and account layout come from different programs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "PumpSwap is pump.fun's own AMM for graduated tokens, so its pools are created by the migration flow with the pool type and creator fee settings the launchpad defines, while a Raydium pool is created by whoever adds liquidity and can be any Raydium pool type."
      },
      {
        "b": "Most common cause.",
        "t": "The token has pools on both venues and the trader used the one with less liquidity."
      },
      {
        "b": "The fix.",
        "t": "Use an aggregator or check which venue holds the deepest pool for that mint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Both venues are constant-product style AMMs, but the pool, fee recipient and account layout come from different programs."
        ],
        "table": {
          "head": [
            "Item",
            "PumpSwap",
            "Raydium"
          ],
          "rows": [
            [
              "Who creates the pool",
              "Migration flow",
              "Any liquidity provider"
            ],
            [
              "Program id",
              "PumpSwap program",
              "Raydium AMM/CPMM/CLMM"
            ],
            [
              "Account layout",
              "PumpSwap's own",
              "Raydium pool types"
            ],
            [
              "Fee split",
              "Protocol, LP, creator",
              "Pool fee and protocol split"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token has pools on both venues and the trader used the one with less liquidity.",
          "The bot built a Raydium instruction for a token whose liquidity was on PumpSwap.",
          "The trader compared prices without accounting for the different fee splits."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an aggregator or check which venue holds the deepest pool for that mint.",
          "Match the instruction builder and account layout to the venue that holds the liquidity.",
          "Compare quotes including fees rather than spot prices."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is different about trading a pump.fun token on PumpSwap compared with Raydium?",
        "a": "PumpSwap is pump.fun's own AMM for graduated tokens, so its pools are created by the migration flow with the pool type and creator fee settings the launchpad defines, while a Raydium pool is created by whoever adds liquidity and can be any Raydium pool type. For a trader the difference is which pool holds the liquidity, the fee tier and the program's account list, not the token itself."
      },
      {
        "q": "Can a pump.fun token have a Raydium pool too?",
        "a": "Yes, anyone can add liquidity on Raydium, so a second pool can exist."
      },
      {
        "q": "Which venue has more liquidity for graduated tokens?",
        "a": "Usually the migration venue, but check the pool reserves for the specific token."
      },
      {
        "q": "Does the fee differ by venue?",
        "a": "Yes, each program sets its own swap fee and fee split, so the effective cost can differ between venues."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot token",
        "d": "Why a token can be bought but not sold."
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      },
      {
        "h": "/qa/solana-pumpfun-complete-flag-migration-trigger.html",
        "t": "What does the complete flag mean on a pump.fun bonding curve?",
        "d": "The bonding curve account has a complete boolean that turns true when the curve's real token reserves are exhausted, meaning the token has…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-sell-preview-zero-sol-output",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Why does a pump.fun sell preview show zero SOL output?",
    "shortQ": "The bonding curve preview returns zero SOL when the sell amount exceeds what the curve can pay from its SOL reserve, such as selling a very large share of supply or a position built from a tiny SOL base, because the price collapses toward zero. A position that is a large fraction of supply can also return less than the fee, so the net output displays as zero.",
    "title": "pump.fun Sell Shows Zero SOL: Curve Limits | AutoCat",
    "desc": "The bonding curve preview returns zero SOL when the sell amount exceeds what the curve can pay from its SOL reserve, such as selling a very large share of supply or a position built from a tiny SOL…",
    "keywords": "solana pumpfun sell preview zero, solana · pump.fun & launchpads, why does a pump.fun sell preview show zero sol output",
    "lede": "On a constant-product curve the SOL out approaches the reserve asymptotically, and a large enough sell rounds to nothing after fees.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The bonding curve preview returns zero SOL when the sell amount exceeds what the curve can pay from its SOL reserve, such as selling a very large share of supply or a position built from a tiny SOL base, because the price collapses toward zero."
      },
      {
        "b": "Why it happens.",
        "t": "The sell amount is a very large share of the curve supply, so the average price collapses."
      },
      {
        "b": "What to do.",
        "t": "Sell in several smaller transactions instead of one large share of supply."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "On a constant-product curve the SOL out approaches the reserve asymptotically, and a large enough sell rounds to nothing after fees."
        ],
        "code": {
          "lines": [
            "// curve sell math (simplified)",
            "solOut = reserveSol - k / (reserveToken + amountIn)",
            "// as amountIn -> large share of supply: solOut -> reserveSol",
            "// net = solOut - fees (rounding may hit 0)",
            "// sell smaller chunks or check the held amount"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The sell amount is a very large share of the curve supply, so the average price collapses.",
          "The account holds tokens from several buys and the preview used a wrong decimals amount.",
          "The position was so small that after fees the rounded output was zero."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sell in several smaller transactions instead of one large share of supply.",
          "Confirm the token amount in base units against the token account balance.",
          "Check the quote and the price impact before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a pump.fun sell preview show zero SOL output?",
        "a": "The bonding curve preview returns zero SOL when the sell amount exceeds what the curve can pay from its SOL reserve, such as selling a very large share of supply or a position built from a tiny SOL base, because the price collapses toward zero. A position that is a large fraction of supply can also return less than the fee, so the net output displays as zero."
      },
      {
        "q": "Does a zero output mean my tokens are worthless?",
        "a": "No, it means the quote for that size and liquidity returns nothing after fees; a smaller amount may still return SOL."
      },
      {
        "q": "Can I sell all my tokens at once?",
        "a": "Yes, but on a shallow curve the average price will be much lower than the spot price."
      },
      {
        "q": "What if the token already migrated?",
        "a": "Then sell on the migrated pool instead, because the bonding curve math no longer applies to that token."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-launchpad-token-trades-before-pool.html",
        "t": "How can a Solana token be trading before it has its own liquidity pool?",
        "d": "Before graduation, a launchpad token trades against a bonding curve program instead of an AMM pool: the curve holds the SOL in its vault…"
      },
      {
        "h": "/qa/solana-rugcheck-lp-burned-locked-check.html",
        "t": "How does RugCheck decide whether a Solana token's LP is burned or locked?",
        "d": "It reads the pool's LP mint and who holds the LP tokens: supply sitting at the incinerator address is reported as burned, supply held by a…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-metadata-image-storage",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How does pump.fun store a token's image and metadata?",
    "shortQ": "pump.fun uploads the token's image and metadata JSON to a content store, typically IPFS addressed by the URI field in the create instruction, so the image is not on chain. Wallets read the URI, fetch the JSON and then fetch the image URL it names, which means a slow gateway or a removed file makes the token show no image.",
    "title": "pump.fun Metadata and Image Storage | AutoCat",
    "desc": "pump.fun uploads the token's image and metadata JSON to a content store, typically IPFS addressed by the URI field in the create instruction, so the image is not on chain.",
    "keywords": "solana pumpfun metadata image storage, solana · pump.fun & launchpads, how does pump.fun store a token's image and metadata",
    "lede": "Only the short URI string goes into the instruction; the image and JSON live off chain behind that link.",
    "short": [
      {
        "b": "In short.",
        "t": "pump.fun uploads the token's image and metadata JSON to a content store, typically IPFS addressed by the URI field in the create instruction, so the image is not on chain."
      },
      {
        "b": "Usual trigger.",
        "t": "The IPFS gateway in the URI was slow or refused the request and the wallet showed a blank image."
      },
      {
        "b": "How to resolve it.",
        "t": "Open the URI and the image URL to confirm they both resolve."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Only the short URI string goes into the instruction; the image and JSON live off chain behind that link."
        ],
        "code": {
          "lines": [
            "on chain: create args { name, symbol, uri: 'a link to the metadata JSON' }",
            "uri -> metadata JSON { name, symbol, image, description, socials }",
            "image -> URL or ipfs://CID",
            "// gateway timeout -> token shows no image in wallets"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The IPFS gateway in the URI was slow or refused the request and the wallet showed a blank image.",
          "The creator replaced the JSON at the same URL and the old image disappeared.",
          "The metadata URI was a short link that stopped resolving."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the URI and the image URL to confirm they both resolve.",
          "Use a reliable gateway for any URI you control.",
          "Check the token on an explorer that shows the metadata JSON it fetched."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does pump.fun store a token's image and metadata?",
        "a": "pump.fun uploads the token's image and metadata JSON to a content store, typically IPFS addressed by the URI field in the create instruction, so the image is not on chain. Wallets read the URI, fetch the JSON and then fetch the image URL it names, which means a slow gateway or a removed file makes the token show no image."
      },
      {
        "q": "Is the image stored on Solana?",
        "a": "No, only the URI is on chain; the image sits behind that link."
      },
      {
        "q": "Can the image change later?",
        "a": "Yes, if the file at the URI is replaced, wallets show the new image after the cache refreshes."
      },
      {
        "q": "What happens if the URI breaks?",
        "a": "Wallets show the mint address or a blank icon until the metadata URI resolves again."
      }
    ],
    "links": [
      {
        "h": "/glossary/pumpfun-king-of-the-hill.html",
        "t": "pump.fun King of the Hill",
        "d": "The threshold that moves a token toward migration."
      },
      {
        "h": "/qa/solana-memecoin-dca-memecoin.html",
        "t": "Does DCA work for a new memecoin on Solana?",
        "d": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA. On a memecoin it only works while the…"
      },
      {
        "h": "/qa/solana-memecoin-copy-trade-follow-risk.html",
        "t": "What are the risks of copy trading a Solana memecoin wallet?",
        "d": "Copy trading follows another wallet's buys and sells by watching its transactions and mirroring them. Risks include being late (the copied…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-holder-count-source",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Where does the holder count on a pump.fun token page come from?",
    "shortQ": "The holder count on a token page is an indexer figure: it counts token accounts that hold a positive balance of the mint, often after excluding the curve or pool vault and burn addresses. Two sites can show different counts because one counts accounts and the other counts unique wallets or filters dust, so treat the number as an estimate.",
    "title": "pump.fun Holder Count: How It Is Calculated | AutoCat",
    "desc": "The holder count on a token page is an indexer figure: it counts token accounts that hold a positive balance of the mint, often after excluding the curve or pool vault and burn addresses.",
    "keywords": "solana pumpfun holder count source, solana · pump.fun & launchpads, where does the holder count on a pump.fun token page come from",
    "lede": "Holders are not stored in one place on chain; a site computes them by scanning token accounts or reading an indexed database.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The holder count on a token page is an indexer figure: it counts token accounts that hold a positive balance of the mint, often after excluding the curve or pool vault and burn addresses."
      },
      {
        "b": "Common trigger.",
        "t": "The page counts the bonding curve or pool token account as a holder unless it filters it out."
      },
      {
        "b": "What fixes it.",
        "t": "Compare the count with the token account list on an explorer before relying on it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Holders are not stored in one place on chain; a site computes them by scanning token accounts or reading an indexed database."
        ],
        "table": {
          "head": [
            "Method",
            "Counts",
            "Typical difference"
          ],
          "rows": [
            [
              "Token accounts",
              "Every account with a balance",
              "Higher"
            ],
            [
              "Unique owners",
              "One per wallet",
              "Lower"
            ],
            [
              "Filtered (no vaults)",
              "Excludes pool and burn",
              "Middle"
            ],
            [
              "Deduped clusters",
              "Merges linked wallets",
              "Lowest"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The page counts the bonding curve or pool token account as a holder unless it filters it out.",
          "Two sites count accounts versus wallets and show different totals.",
          "A dust airdrop created thousands of tiny accounts and inflated the count."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the count with the token account list on an explorer before relying on it.",
          "Look at holder concentration rather than the raw count for quality.",
          "Query getTokenAccountsByOwner style data or an indexer to reproduce the figure yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the holder count on a pump.fun token page come from?",
        "a": "The holder count on a token page is an indexer figure: it counts token accounts that hold a positive balance of the mint, often after excluding the curve or pool vault and burn addresses. Two sites can show different counts because one counts accounts and the other counts unique wallets or filters dust, so treat the number as an estimate."
      },
      {
        "q": "Is the holder count the same everywhere?",
        "a": "No, each site applies different filters, so small differences are normal and large ones deserve a check."
      },
      {
        "q": "Does the curve count as a holder?",
        "a": "The curve vault holds most of the supply, so good pages exclude it from the count."
      },
      {
        "q": "Can the count drop without sells?",
        "a": "Yes, the count can drop when holders close or consolidate their token accounts without any sell."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-pumpfun-trade-event-decoding.html",
        "t": "How do I decode a pump.fun TradeEvent from transaction logs?",
        "d": "pump.fun emits a TradeEvent through Anchor's event CPI into an inner instruction log (Program data: base64). Decoding that base64 after the…"
      },
      {
        "h": "/qa/solana-top-holder-is-liquidity-pool.html",
        "t": "Why is the largest holder of a Solana token often the liquidity pool?",
        "d": "A holder list counts token accounts, and an AMM pool's vault is a token account that holds the pool's whole token reserve — its share is…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-usdc-pair-after-migration",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "Does a migrated pump.fun token ever trade against USDC?",
    "shortQ": "The migration creates a pool on PumpSwap with the quote asset the launch flow uses, which is SOL, and later anyone can create a separate USDC pool on a DEX if they choose. A USDC pair, when it exists, is another pool on another venue, so check the pool reserves and whether the token's liquidity is split between the two.",
    "title": "pump.fun Token USDC Pool After Migration | AutoCat",
    "desc": "The migration creates a pool on PumpSwap with the quote asset the launch flow uses, which is SOL, and later anyone can create a separate USDC pool on a DEX if they choose.",
    "keywords": "solana pumpfun usdc pair after, solana · pump.fun & launchpads, does a migrated pump.fun token ever trade against usdc",
    "lede": "A pool's quote asset is chosen when the pool is created, and the migration flow uses SOL as its quote.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The migration creates a pool on PumpSwap with the quote asset the launch flow uses, which is SOL, and later anyone can create a separate USDC pool on a DEX if they choose."
      },
      {
        "b": "Most common cause.",
        "t": "The user assumed a USDC pair exists because the token page showed a USD price."
      },
      {
        "b": "The fix.",
        "t": "Check which pools exist for the mint and compare their reserves before choosing one."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "A pool's quote asset is chosen when the pool is created, and the migration flow uses SOL as its quote."
        ],
        "code": {
          "lines": [
            "// migration pool: token / WSOL",
            "// possible later: token / USDC pool on another venue",
            "// compare reserves: getTokenAccountBalance on each pool vault",
            "// a thin USDC pool gives worse price than the SOL pool"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user assumed a USDC pair exists because the token page showed a USD price.",
          "The USDC pool had almost no reserves and the trade moved the price a long way.",
          "The migration pool is SOL quoted and the trader expected to settle in USDC."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check which pools exist for the mint and compare their reserves before choosing one.",
          "Trade through an aggregator so the router picks the deepest pool and handles the swap to USDC.",
          "Treat a newly created USDC pool with low liquidity as high price impact."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a migrated pump.fun token ever trade against USDC?",
        "a": "The migration creates a pool on PumpSwap with the quote asset the launch flow uses, which is SOL, and later anyone can create a separate USDC pool on a DEX if they choose. A USDC pair, when it exists, is another pool on another venue, so check the pool reserves and whether the token's liquidity is split between the two."
      },
      {
        "q": "Is the USD price on a token page a USDC pool?",
        "a": "No, it is computed by the indexer from the SOL pool and the SOL/USD price."
      },
      {
        "q": "Can I create a USDC pool for the token?",
        "a": "Yes, if a DEX allows that pair and you provide initial liquidity for both sides."
      },
      {
        "q": "Does a USDC pool change the token?",
        "a": "No, pools are venues; the token mint and supply stay the same."
      }
    ],
    "links": [
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "The liquidity and authority patterns behind a rug."
      },
      {
        "h": "/qa/solana-holder-count-rising-price-falling.html",
        "t": "Why is a Solana token's holder count growing while its price keeps falling?",
        "d": "A rising holder count with a falling price usually means small new buyers are catching a downtrend, dust airdrops or fresh wallets are…"
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-trading-bot-wallet-isolation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Pump.fun & Launchpads",
    "question": "How should I isolate a wallet used for pump.fun trading bots?",
    "shortQ": "A trading bot wallet should be a separate burner that holds only the SOL you are willing to trade, never your main holdings, because the bot needs the private key loaded in software and approvals are signed automatically. Fund it from an exchange or your main wallet, sweep profits out regularly, and revoke any token approvals it granted so a compromised key cannot reach more.",
    "title": "Isolate a pump.fun Trading Bot Wallet | AutoCat",
    "desc": "A trading bot wallet should be a separate burner that holds only the SOL you are willing to trade, never your main holdings, because the bot needs the private key loaded in software and approvals are…",
    "keywords": "solana pumpfun trading bot wallet, solana · pump.fun & launchpads, how should i isolate a wallet used for pump.fun trading bots",
    "lede": "Any bot that signs transactions automatically holds the key in memory, so the blast radius is whatever balance that key controls.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A trading bot wallet should be a separate burner that holds only the SOL you are willing to trade, never your main holdings, because the bot needs the private key loaded in software and approvals are signed automatically."
      },
      {
        "b": "Why it happens.",
        "t": "The bot's key file was committed to a public repo or pasted into a web panel and taken."
      },
      {
        "b": "What to do.",
        "t": "Create a dedicated burner wallet and use it only for the bot."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Any bot that signs transactions automatically holds the key in memory, so the blast radius is whatever balance that key controls."
        ],
        "code": {
          "lines": [
            "// safe separation",
            "burner key -> only trading SOL (small, refilled per session)",
            "main wallet -> holds savings, never imported into the bot",
            "bot -> signs buy/sell, grants approvals",
            "profit sweep -> send SOL out to main wallet each session"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot's key file was committed to a public repo or pasted into a web panel and taken.",
          "The wallet held long-term funds and an approval granted by a bot was later abused.",
          "A copy-trade bot imported the main seed phrase and the whole wallet was exposed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a dedicated burner wallet and use it only for the bot.",
          "Keep only the SOL you are trading in it and sweep proceeds out regularly.",
          "Revoke token approvals the bot granted when you stop using it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I isolate a wallet used for pump.fun trading bots?",
        "a": "A trading bot wallet should be a separate burner that holds only the SOL you are willing to trade, never your main holdings, because the bot needs the private key loaded in software and approvals are signed automatically. Fund it from an exchange or your main wallet, sweep profits out regularly, and revoke any token approvals it granted so a compromised key cannot reach more."
      },
      {
        "q": "Can a bot use my Ledger?",
        "a": "Not automatically for high-frequency trades; the device needs a manual approval per signature."
      },
      {
        "q": "Does revoking approvals protect the SOL?",
        "a": "It limits token spenders, but the key itself can still move SOL while it controls the wallet."
      },
      {
        "q": "What if the bot key leaks?",
        "a": "Assume everything in that wallet is gone; move the rest out and start a fresh burner."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad price rises along a fixed curve."
      },
      {
        "h": "/qa/solana-bubblemaps-links-funding-transactions.html",
        "t": "What do the links between bubbles on Bubblemaps represent?",
        "d": "Lines between bubbles on Bubblemaps show an on-chain relationship: in Funding mode a link means one wallet funded another with SOL (or the…"
      },
      {
        "h": "/qa/solana-memecoin-wash-volume-detection.html",
        "t": "How do I detect wash trading volume on a Solana memecoin?",
        "d": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group. On Solana it shows as repeated…"
      }
    ]
  },
  {
    "slug": "solana-compute-budget-instructions-must-be-first",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Do compute budget instructions have to be first in a transaction?",
    "shortQ": "The runtime processes compute budget instructions before execution regardless of exact order, but standard practice and every builder place setComputeUnitLimit and setComputeUnitPrice at the start of the instruction list. A durable nonce advance must be instruction zero, so a compute budget instruction in that transaction goes right after the nonce advance rather than before it.",
    "title": "Where ComputeBudget Instructions Go in a Transaction | AutoCat",
    "desc": "The runtime processes compute budget instructions before execution regardless of exact order, but standard practice and every builder place setComputeUnitLimit and setComputeUnitPrice at the start of…",
    "keywords": "solana compute budget instructions must, solana · priority fee & jito, do compute budget instructions have to be first in a transaction",
    "lede": "Compute budget instructions are read from the transaction's instruction list and are ordered relative to the nonce rule rather than to program execution.",
    "short": [
      {
        "b": "In short.",
        "t": "The runtime processes compute budget instructions before execution regardless of exact order, but standard practice and every builder place setComputeUnitLimit and setComputeUnitPrice at the start of the instruction list."
      },
      {
        "b": "Usual trigger.",
        "t": "The compute budget instructions were placed after a durable nonce advance and the transaction failed validation."
      },
      {
        "b": "How to resolve it.",
        "t": "Put the compute budget instructions first in ordinary transactions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Compute budget instructions are read from the transaction's instruction list and are ordered relative to the nonce rule rather than to program execution."
        ],
        "code": {
          "lines": [
            "// ordinary transaction",
            "[ComputeBudget.setComputeUnitLimit, ComputeBudget.setComputeUnitPrice, ...programIxs]",
            "// durable nonce transaction",
            "[System.nonceAdvance, ComputeBudget.setComputeUnitLimit, ComputeBudget.setComputeUnitPrice, ...]",
            "// nonce must be instruction 0"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The compute budget instructions were placed after a durable nonce advance and the transaction failed validation.",
          "A builder appended them at the end and a simulation showed an unexpectedly high limit.",
          "More than one compute budget instruction pair was added by combining two libraries."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Put the compute budget instructions first in ordinary transactions.",
          "For a durable nonce, put the nonce advance first and the compute budget right after it.",
          "Add only one pair of compute budget instructions per transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do compute budget instructions have to be first in a transaction?",
        "a": "The runtime processes compute budget instructions before execution regardless of exact order, but standard practice and every builder place setComputeUnitLimit and setComputeUnitPrice at the start of the instruction list. A durable nonce advance must be instruction zero, so a compute budget instruction in that transaction goes right after the nonce advance rather than before it."
      },
      {
        "q": "Does order change the fee?",
        "a": "No, the price and limit apply to the whole transaction; order only matters for the nonce rule."
      },
      {
        "q": "Can I use only a limit without a price?",
        "a": "Yes, a limit alone works; the priority price defaults to zero."
      },
      {
        "q": "What if I add two limits?",
        "a": "The transaction is invalid because the same program instruction cannot be duplicated that way."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/solana-computebudget-program-id-instruction.html",
        "t": "Which program id do ComputeBudget instructions use?",
        "d": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111. Each instruction is a…"
      },
      {
        "h": "/qa/solana-jito-tip-account-one-of-eight.html",
        "t": "Which account should receive a Jito tip and how do I check the list?",
        "d": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to…"
      }
    ]
  },
  {
    "slug": "solana-compute-budget-duplicate-instruction-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What happens if a transaction has two ComputeBudget instructions of the same type?",
    "shortQ": "The compute budget program allows only one instruction of each type per transaction, so a second setComputeUnitLimit or setComputeUnitPrice makes the transaction invalid before it runs. This usually happens when two libraries, such as a swap SDK and your own code, each add a compute budget instruction, and the fix is to keep one pair and merge their values.",
    "title": "Duplicate ComputeBudget Instruction Error | AutoCat",
    "desc": "The compute budget program allows only one instruction of each type per transaction, so a second setComputeUnitLimit or setComputeUnitPrice makes the transaction invalid before it runs.",
    "keywords": "solana compute budget duplicate instruction, solana · priority fee & jito, what happens if a transaction has two computebudget instructions of the same type",
    "lede": "The runtime caps each compute budget setting at one instruction, and a duplicate is a sanitization or program error, not a higher value.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The compute budget program allows only one instruction of each type per transaction, so a second setComputeUnitLimit or setComputeUnitPrice makes the transaction invalid before it runs."
      },
      {
        "b": "Common trigger.",
        "t": "A swap SDK already added a compute budget and the application added a second one."
      },
      {
        "b": "What fixes it.",
        "t": "Keep a single source of compute budget instructions and pass the values to it."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The runtime caps each compute budget setting at one instruction, and a duplicate is a sanitization or program error, not a higher value."
        ],
        "code": {
          "lines": [
            "// invalid",
            "[setComputeUnitLimit(200000), setComputeUnitLimit(400000), swap]",
            "// error: duplicate instruction or the last one is ignored",
            "// valid",
            "[setComputeUnitLimit(400000), setComputeUnitPrice(50000), swap]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A swap SDK already added a compute budget and the application added a second one.",
          "A retry path appended a new limit to a transaction that already had one.",
          "Two different compute budget helpers were merged during refactoring."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep a single source of compute budget instructions and pass the values to it.",
          "Check the transaction instructions before signing for duplicate program ids.",
          "If a quote response carries a CU limit, do not add your own limit on top."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if a transaction has two ComputeBudget instructions of the same type?",
        "a": "The compute budget program allows only one instruction of each type per transaction, so a second setComputeUnitLimit or setComputeUnitPrice makes the transaction invalid before it runs. This usually happens when two libraries, such as a swap SDK and your own code, each add a compute budget instruction, and the fix is to keep one pair and merge their values."
      },
      {
        "q": "Which value wins if there are two?",
        "a": "The transaction is rejected or only one is applied; do not rely on either, remove the duplicate."
      },
      {
        "q": "Are setComputeUnitLimit and setComputeUnitPrice the same type?",
        "a": "No, they are different instruction types and one of each is valid in the same transaction."
      },
      {
        "q": "How do I inspect a transaction before sending?",
        "a": "Deserialize the message and list the program ids of its instructions."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/crypto-soldefi-jito-restaking-slashing-cooldown.html",
        "t": "How does slashing and the cooldown work in Jito Restaking?",
        "d": "Jito Restaking lets stakers deposit assets such as SOL or LSTs into vaults and delegate them to operators for extra services. Vaults set a…"
      },
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "What do the four ComputeBudget instruction tags mean?",
        "d": "Four ComputeBudget tags, and the bytes behind them"
      }
    ]
  },
  {
    "slug": "solana-compute-unit-price-zero-no-priority-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What does a compute unit price of zero mean for the priority fee?",
    "shortQ": "A compute unit price of zero, or a transaction with no setComputeUnitPrice instruction, means the priority fee is zero and the transaction only pays the base fee of 5,000 lamports per signature. It can still land when the network is quiet, but during congestion it sits behind transactions that bid a priority fee.",
    "title": "Compute Unit Price Zero: No Priority Fee | AutoCat",
    "desc": "A compute unit price of zero, or a transaction with no setComputeUnitPrice instruction, means the priority fee is zero and the transaction only pays the base fee of 5,000 lamports per signature.",
    "keywords": "solana compute unit price zero, solana · priority fee & jito, what does a compute unit price of zero mean for the priority fee",
    "lede": "Priority fee equals the price per compute unit times the limit, so a zero price makes the product zero.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A compute unit price of zero, or a transaction with no setComputeUnitPrice instruction, means the priority fee is zero and the transaction only pays the base fee of 5,000 lamports per signature."
      },
      {
        "b": "Most common cause.",
        "t": "The client set the price with the wrong unit, passing lamports instead of micro-lamports, which rounded to zero."
      },
      {
        "b": "The fix.",
        "t": "Set a non-zero compute unit price during congestion or the transaction may not land."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Priority fee equals the price per compute unit times the limit, so a zero price makes the product zero."
        ],
        "code": {
          "lines": [
            "priority fee = ceil(computeUnitPrice x computeUnitLimit / 1e6) lamports",
            "computeUnitPrice = 0         -> 0 lamports priority fee",
            "base fee = 5,000 lamports per signature",
            "// no price instruction = same as price 0"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client set the price with the wrong unit, passing lamports instead of micro-lamports, which rounded to zero.",
          "The transaction builder omitted the compute budget instructions during a refactor.",
          "The user set the price to zero to save fees when the network was congested."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set a non-zero compute unit price during congestion or the transaction may not land.",
          "Remember the unit is micro-lamports per compute unit, so a value like 1000 is 0.001 lamports per CU.",
          "Simulate and check the fee estimate to confirm the price is being applied."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a compute unit price of zero mean for the priority fee?",
        "a": "A compute unit price of zero, or a transaction with no setComputeUnitPrice instruction, means the priority fee is zero and the transaction only pays the base fee of 5,000 lamports per signature. It can still land when the network is quiet, but during congestion it sits behind transactions that bid a priority fee."
      },
      {
        "q": "Is the base fee still charged with zero price?",
        "a": "Yes, 5,000 lamports per signature is always charged regardless of the priority price."
      },
      {
        "q": "Can a zero-fee transaction land during congestion?",
        "a": "It can if it does not compete for a hot account, but generally it waits longer."
      },
      {
        "q": "Does the price apply per instruction?",
        "a": "No, it is one price for the whole transaction's compute budget."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/solana-priority-fee-api-no-estimate.html",
        "t": "Why does the Solana priority fee API return nothing or an absurdly high number?",
        "d": "A priority fee estimate is built from recent prioritization-fee samples for the writable accounts a transaction touches; an account with no…"
      },
      {
        "h": "/qa/solana-jito-bundle-max-5-transactions.html",
        "t": "How many transactions can a Jito bundle contain?",
        "d": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one…"
      }
    ]
  },
  {
    "slug": "solana-getrecentprioritizationfees-no-samples",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What does getRecentPrioritizationFees return when there are no samples?",
    "shortQ": "getRecentPrioritizationFees returns one entry per requested account (or for recent blocks when the list is omitted) with the median priority fee seen in the last 150 blocks, and with no samples the entries are 0. A zero result therefore means there was no fee activity for those writable accounts, not that the network is free, so estimate a floor yourself.",
    "title": "getRecentPrioritizationFees: Empty or Zero Samples | AutoCat",
    "desc": "getRecentPrioritizationFees returns one entry per requested account (or for recent blocks when the list is omitted) with the median priority fee seen in the last 150 blocks, and with no samples the…",
    "keywords": "solana getrecentprioritizationfees no samples, solana · priority fee & jito, what does getrecentprioritizationfees return when there are no samples",
    "lede": "The RPC method samples fees paid to write the accounts you name, so an inactive account returns zeros.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getRecentPrioritizationFees returns one entry per requested account (or for recent blocks when the list is omitted) with the median priority fee seen in the last 150 blocks, and with no samples the entries are 0."
      },
      {
        "b": "Why it happens.",
        "t": "The requested account is rarely written, so no transactions paid a fee for it in the sample window."
      },
      {
        "b": "What to do.",
        "t": "Treat 0 as no signal and fall back to a small floor when you need landing speed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The RPC method samples fees paid to write the accounts you name, so an inactive account returns zeros."
        ],
        "code": {
          "lines": [
            "getRecentPrioritizationFees({ lockedWritableAccounts: [account] })",
            "-> [ { slot: 312000123, prioritizationFee: 0 }, ... ]",
            "// median of samples from the last ~150 blocks",
            "// empty list -> all recent blocks sampled",
            "// 0 -> no priority fee paid for that account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The requested account is rarely written, so no transactions paid a fee for it in the sample window.",
          "The caller passed an empty account list and got the network-wide samples instead.",
          "The value was read as lamports rather than micro-lamports per compute unit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat 0 as no signal and fall back to a small floor when you need landing speed.",
          "Pass the accounts your transaction will write, not the fee payer alone.",
          "Convert the returned micro-lamports per CU value into lamports with your compute limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getRecentPrioritizationFees return when there are no samples?",
        "a": "getRecentPrioritizationFees returns one entry per requested account (or for recent blocks when the list is omitted) with the median priority fee seen in the last 150 blocks, and with no samples the entries are 0. A zero result therefore means there was no fee activity for those writable accounts, not that the network is free, so estimate a floor yourself."
      },
      {
        "q": "How many slots does the sample cover?",
        "a": "The sample covers roughly the last 150 blocks, which is about the same window as the blockhash expiry."
      },
      {
        "q": "What statistic is returned?",
        "a": "The method returns the median fee of the samples, not the average or the maximum paid."
      },
      {
        "q": "Should I use the max of the samples?",
        "a": "The median is the typical paid value; using a higher percentile can help land faster."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-tip.html",
        "t": "Jito tip",
        "d": "How the tip is paid to validators and why it is separate from the fee."
      },
      {
        "h": "/qa/solana-priority-fee-to-validator-simd-0096.html",
        "t": "Who receives the Solana priority fee, and is any of it burned any more?",
        "d": "Who receives the Solana priority fee"
      },
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      }
    ]
  },
  {
    "slug": "solana-priority-fee-multiple-signatures",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Is the priority fee multiplied by the number of signatures?",
    "shortQ": "No. The priority fee is computed once per transaction as compute unit price times compute unit limit, regardless of how many signers or signatures the transaction has. The base fee, in contrast, is 5,000 lamports per signature, so a multisig transaction pays more base fee but the same priority fee formula.",
    "title": "Priority Fee vs Signatures: Which One Counts | AutoCat",
    "desc": "No. The priority fee is computed once per transaction as compute unit price times compute unit limit, regardless of how many signers or signatures the transaction has.",
    "keywords": "solana priority fee multiple signatures, solana · priority fee & jito, is the priority fee multiplied by the number of signatures",
    "lede": "Two different fee terms apply: the base fee scales with signatures, the priority fee scales with compute units.",
    "short": [
      {
        "b": "In short.",
        "t": "No. The priority fee is computed once per transaction as compute unit price times compute unit limit, regardless of how many signers or signatures the transaction has."
      },
      {
        "b": "Usual trigger.",
        "t": "A multisig transaction was budgeted with three times the priority fee and overpaid."
      },
      {
        "b": "How to resolve it.",
        "t": "Budget for base fee per signature plus one priority fee per transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Two different fee terms apply: the base fee scales with signatures, the priority fee scales with compute units."
        ],
        "code": {
          "lines": [
            "base fee     = 5,000 lamports x number of signatures",
            "priority fee = ceil(computeUnitPrice x computeUnitLimit / 1e6)",
            "total fee    = base + priority",
            "// 3-signer tx: base 15,000; priority same as 1-signer at same CU"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A multisig transaction was budgeted with three times the priority fee and overpaid.",
          "The client compared total fees with a single-signer transaction and blamed the priority fee.",
          "The compute unit limit for a multisig was left at the default and the priority fee was charged on that."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Budget for base fee per signature plus one priority fee per transaction.",
          "Lower the compute unit limit for multisig transactions so the priority fee product is smaller.",
          "Check the fee estimate from a simulation rather than multiplying by signers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the priority fee multiplied by the number of signatures?",
        "a": "No. The priority fee is computed once per transaction as compute unit price times compute unit limit, regardless of how many signers or signatures the transaction has. The base fee, in contrast, is 5,000 lamports per signature, so a multisig transaction pays more base fee but the same priority fee formula."
      },
      {
        "q": "Does a second signature add a priority fee?",
        "a": "No, the priority fee is per transaction; only the base fee adds 5,000 lamports per signature."
      },
      {
        "q": "Why is my multisig transaction more expensive?",
        "a": "Each signature adds base fee, and multisig programs usually use more compute."
      },
      {
        "q": "Is the fee payer always the first signer?",
        "a": "The fee payer is the first signer on the transaction and pays the whole base fee plus the priority fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-tip.html",
        "t": "Jito tip",
        "d": "How the tip is paid to validators and why it is separate from the fee."
      },
      {
        "h": "/qa/solana-jito-bundle-status-check-rpc.html",
        "t": "How do I check whether my Jito bundle landed?",
        "d": "Keep the bundleId returned by sendBundle, poll getInflightBundleStatuses for its current state (Pending, Landed, Failed, Invalid) — and…"
      },
      {
        "h": "/qa/solana-jito-tip-vs-priority-fee.html",
        "t": "Do I need a Jito tip, a priority fee, or both?",
        "d": "Jito tip and priority fee, compared"
      }
    ]
  },
  {
    "slug": "solana-durable-nonce-compute-budget-order",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Can a compute budget instruction come before a durable nonce advance?",
    "shortQ": "No. A durable nonce transaction must have the nonce advance instruction at index zero, so the compute budget instructions go immediately after it and before the rest of the instructions. Placing the compute budget instruction first makes the transaction invalid because the runtime requires the nonce advance in position zero.",
    "title": "Durable Nonce Plus Priority Fee: Instruction Order | AutoCat",
    "desc": "No. A durable nonce transaction must have the nonce advance instruction at index zero, so the compute budget instructions go immediately after it and before the rest of the instructions.",
    "keywords": "solana durable nonce compute budget, solana · priority fee & jito, can a compute budget instruction come before a durable nonce advance",
    "lede": "The durable nonce rule overrides the usual habit of putting compute budget first in the instruction list.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "No. A durable nonce transaction must have the nonce advance instruction at index zero, so the compute budget instructions go immediately after it and before the rest of the instructions."
      },
      {
        "b": "Common trigger.",
        "t": "A shared transaction builder inserted the compute budget instructions at the front and broke the nonce rule."
      },
      {
        "b": "What fixes it.",
        "t": "Keep the nonce advance at index zero and put compute budget instructions right after it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The durable nonce rule overrides the usual habit of putting compute budget first in the instruction list."
        ],
        "code": {
          "lines": [
            "// valid durable nonce transaction",
            "[System.nonceAdvance({ nonceAccount, recentBlockhashesSysvar, authority }),",
            " ComputeBudget.setComputeUnitLimit({ units }),",
            " ComputeBudget.setComputeUnitPrice({ microLamports }),",
            " ...programIxs]",
            "// nonceAdvance must be instruction index 0"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A shared transaction builder inserted the compute budget instructions at the front and broke the nonce rule.",
          "The nonce advance was added as instruction 1 because the fee payer's instruction was prepended.",
          "The setComputeUnitLimit was placed before a durable nonce in a retry helper."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the nonce advance at index zero and put compute budget instructions right after it.",
          "Add compute budget through a helper that knows about the nonce rule.",
          "Simulate the transaction to confirm it passes the durable nonce check."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a compute budget instruction come before a durable nonce advance?",
        "a": "No. A durable nonce transaction must have the nonce advance instruction at index zero, so the compute budget instructions go immediately after it and before the rest of the instructions. Placing the compute budget instruction first makes the transaction invalid because the runtime requires the nonce advance in position zero."
      },
      {
        "q": "Does the nonce advance need a signer?",
        "a": "The nonce authority must sign the advance instruction, and the fee payer covers its fee."
      },
      {
        "q": "Does a durable nonce transaction still need a recent blockhash?",
        "a": "It uses the nonce as its blockhash, so it does not expire with the recent blockhash."
      },
      {
        "q": "Is a priority fee allowed on a durable nonce transaction?",
        "a": "Yes, a priority fee is allowed on a durable nonce transaction when its instructions come after the nonce advance."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-tip.html",
        "t": "Jito tip",
        "d": "How the tip is paid to validators and why it is separate from the fee."
      },
      {
        "h": "/qa/solana-mev-backrun-arbitrage-bundle.html",
        "t": "How does a backrun arbitrage bundle work on Solana?",
        "d": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without…"
      },
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      }
    ]
  },
  {
    "slug": "solana-jito-tip-lamports-units",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Is the Jito tip amount in lamports?",
    "shortQ": "Yes. The Jito tip is a native SOL transfer of lamports to one of the tip accounts, so the amount you put in the bundle tip instruction is in lamports and not in micro-lamports per compute unit like a priority fee. A tip of 10,000,000 is 0.01 SOL and moves from your wallet as a normal SOL transfer when the bundle lands.",
    "title": "Jito Tip Units: Lamports, Not SOL | AutoCat",
    "desc": "Yes. The Jito tip is a native SOL transfer of lamports to one of the tip accounts, so the amount you put in the bundle tip instruction is in lamports and not in micro-lamports per compute unit like a…",
    "keywords": "solana jito tip lamports units, solana · priority fee & jito, is the jito tip amount in lamports",
    "lede": "The tip is a System Program transfer instruction inside the bundle, so its unit is the lamport like any other SOL transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes. The Jito tip is a native SOL transfer of lamports to one of the tip accounts, so the amount you put in the bundle tip instruction is in lamports and not in micro-lamports per compute unit like a…."
      },
      {
        "b": "Most common cause.",
        "t": "The caller passed micro-lamports per compute unit as lamports and overpaid the tip by orders of magnitude."
      },
      {
        "b": "The fix.",
        "t": "Pass the tip as lamports in a System transfer to an account returned by getTipAccounts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The tip is a System Program transfer instruction inside the bundle, so its unit is the lamport like any other SOL transfer."
        ],
        "code": {
          "lines": [
            "// tip instruction",
            "SystemProgram.transfer({ from: payer, to: tipAccount, lamports: 1_000_000 })  // 0.001 SOL",
            "// not the same unit as priority fee",
            "ComputeBudget.setComputeUnitPrice({ microLamports: 50_000 })   // micro-lamports per CU"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The caller passed micro-lamports per compute unit as lamports and overpaid the tip by orders of magnitude.",
          "The tip was sent to an account that is not one of the current tip accounts, so the bundle was rejected.",
          "The tip instruction was put in a transaction outside the bundle, so the tip was paid without a landing guarantee."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the tip as lamports in a System transfer to an account returned by getTipAccounts.",
          "Fetch the tip accounts before building the bundle; the list can rotate.",
          "Keep a note that 1 SOL is 1,000,000,000 lamports when sizing a tip."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the Jito tip amount in lamports?",
        "a": "Yes. The Jito tip is a native SOL transfer of lamports to one of the tip accounts, so the amount you put in the bundle tip instruction is in lamports and not in micro-lamports per compute unit like a priority fee. A tip of 10,000,000 is 0.01 SOL and moves from your wallet as a normal SOL transfer when the bundle lands."
      },
      {
        "q": "Is the tip charged if the bundle fails?",
        "a": "No, if the bundle is not executed the tip transfer does not run; only included transactions pay fees."
      },
      {
        "q": "Can the tip be paid in another token?",
        "a": "No, the Jito tip is a native SOL transfer in lamports to one of the current tip accounts."
      },
      {
        "q": "How do I see the tip in my wallet?",
        "a": "It appears as an outgoing SOL transfer to the tip account in the same slot as the bundle."
      }
    ],
    "links": [
      {
        "h": "/glossary/priority-fee.html",
        "t": "Priority fee",
        "d": "How the fee is priced per compute unit and who receives it."
      },
      {
        "h": "/qa/solana-jito-block-engine-endpoint-region.html",
        "t": "Which Jito block engine endpoint should I submit a bundle to?",
        "d": "Jito runs block engines in several regions (including New York, Amsterdam, Frankfurt, London, Salt Lake City and Tokyo) plus a general…"
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Who pays the priority fee when a dApp pays the fee for my transaction?",
        "d": "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-failure-fee-charged",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "If a Jito bundle fails, are transaction fees charged?",
    "shortQ": "A bundle is all or nothing: if it is not included, no transaction in it executes, so no base fee, priority fee or tip is charged and the blockchain state is unchanged. Fees are only paid when a transaction actually lands in a block, and a bundle whose transactions revert as a group is dropped rather than partially applied.",
    "title": "Jito Bundle Failure: What Fees Are Charged | AutoCat",
    "desc": "A bundle is all or nothing: if it is not included, no transaction in it executes, so no base fee, priority fee or tip is charged and the blockchain state is unchanged.",
    "keywords": "solana jito bundle failure fee, solana · priority fee & jito, if a jito bundle fails, are transaction fees charged",
    "lede": "Bundles are atomic at inclusion: the validator either executes the whole bundle in one slot or does not include any of it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A bundle is all or nothing: if it is not included, no transaction in it executes, so no base fee, priority fee or tip is charged and the blockchain state is unchanged."
      },
      {
        "b": "Why it happens.",
        "t": "The bundle was never included and the user expected the tip to be lost."
      },
      {
        "b": "What to do.",
        "t": "Confirm the bundle status with getInflightBundleStatuses before resending."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Bundles are atomic at inclusion: the validator either executes the whole bundle in one slot or does not include any of it."
        ],
        "code": {
          "lines": [
            "bundle = [tx1, tx2, ...]  (max 5, atomic)",
            "landed in a block -> all executed, fees and tip charged",
            "not landed       -> none executed, no fee, no tip",
            "// a tx that executes but fails its own check still pays fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bundle was never included and the user expected the tip to be lost.",
          "A transaction inside a landed bundle failed its program check, so its fee was charged.",
          "The bundle landed in part because a bundler split it, which is not atomic behavior."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the bundle status with getInflightBundleStatuses before resending.",
          "Simulate each transaction before bundling so a program failure does not waste a landed bundle.",
          "Remember that a landed bundle whose transaction fails still charges that transaction's fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "If a Jito bundle fails, are transaction fees charged?",
        "a": "A bundle is all or nothing: if it is not included, no transaction in it executes, so no base fee, priority fee or tip is charged and the blockchain state is unchanged. Fees are only paid when a transaction actually lands in a block, and a bundle whose transactions revert as a group is dropped rather than partially applied."
      },
      {
        "q": "Do dropped bundles cost anything?",
        "a": "No, a bundle that is never included in a block does not pay any base fee, priority fee or tip."
      },
      {
        "q": "What if one transaction in a landed bundle reverts?",
        "a": "The whole bundle is atomic on inclusion, but a transaction that executes and fails its check still pays its fee."
      },
      {
        "q": "How many transactions can a bundle hold?",
        "a": "A bundle holds up to five transactions, all executed in the same slot and atomically as one unit."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-jito-mev-bundle-dropped.html",
        "t": "Why was my Jito bundle dropped, and how do I get it to land?",
        "d": "A Jito bundle is an atomic group of up to five transactions that only lands if that slot's leader runs Jito, the tip is worth including,…"
      },
      {
        "h": "/qa/solana-jito-restaking-vrt-explained.html",
        "t": "What is Jito Restaking and a VRT token, and how do I get my restaked SOL back?",
        "d": "Jito Restaking lets you deposit staked assets (like JitoSOL or SOL) into vaults operated by Jito and operators, and you receive a Vault…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-invalid-tip-rejected",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Why was my Jito bundle rejected for an invalid tip?",
    "shortQ": "Jito requires the tip transfer to go to one of the current tip accounts and to be inside the bundle, and it checks the first transaction or the last transaction for the tip instruction depending on the bundle layout. A tip sent to an old tip account, a tip instruction missing from the bundle, or a tip below the current floor makes the block engine reject the bundle before it is considered.",
    "title": "Jito Bundle Rejected: Invalid Tip Account | AutoCat",
    "desc": "Jito requires the tip transfer to go to one of the current tip accounts and to be inside the bundle, and it checks the first transaction or the last transaction for the tip instruction depending on…",
    "keywords": "solana jito bundle invalid tip, solana · priority fee & jito, why was my jito bundle rejected for an invalid tip",
    "lede": "The block engine validates the tip before auctioning the bundle, so an invalid tip never reaches a validator.",
    "short": [
      {
        "b": "In short.",
        "t": "Jito requires the tip transfer to go to one of the current tip accounts and to be inside the bundle, and it checks the first transaction or the last transaction for the tip instruction depending on the bundle layout."
      },
      {
        "b": "Usual trigger.",
        "t": "The tip account list was cached from earlier and the account was rotated out."
      },
      {
        "b": "How to resolve it.",
        "t": "Call getTipAccounts before building and choose one of the current addresses."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The block engine validates the tip before auctioning the bundle, so an invalid tip never reaches a validator."
        ],
        "code": {
          "lines": [
            "// tip must be",
            "1. System transfer to a current getTipAccounts() address",
            "2. inside a transaction of the bundle",
            "3. amount >= tip floor the engine quotes",
            "// error: bundle rejected / invalid tip"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tip account list was cached from earlier and the account was rotated out.",
          "The tip instruction was in a separate transaction sent outside the bundle.",
          "The tip amount was below the minimum floor the block engine currently accepts."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call getTipAccounts before building and choose one of the current addresses.",
          "Put the tip transfer in a transaction inside the bundle, usually the last one.",
          "Check the current tip floor and bid above it when the network is busy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why was my Jito bundle rejected for an invalid tip?",
        "a": "Jito requires the tip transfer to go to one of the current tip accounts and to be inside the bundle, and it checks the first transaction or the last transaction for the tip instruction depending on the bundle layout. A tip sent to an old tip account, a tip instruction missing from the bundle, or a tip below the current floor makes the block engine reject the bundle before it is considered."
      },
      {
        "q": "How many tip accounts exist?",
        "a": "Jito publishes several tip accounts and any address from the current list is accepted for a bundle."
      },
      {
        "q": "Is the floor the same as the tip?",
        "a": "The floor is the minimum the engine accepts; your tip is the bid you actually send."
      },
      {
        "q": "Can I send a tip in the first transaction?",
        "a": "The tip can be in any transaction of the bundle as long as it is inside the bundle."
      }
    ],
    "links": [
      {
        "h": "/glossary/priority-fee.html",
        "t": "Priority fee",
        "d": "How the fee is priced per compute unit and who receives it."
      },
      {
        "h": "/qa/solana-priority-fee-spike-nft-mint.html",
        "t": "Why does my swap's priority fee jump when a popular NFT mint is running?",
        "d": "An NFT mint writes to the same collection accounts for every mint, so all those transactions queue behind one write lock — a local fee…"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  },
  {
    "slug": "solana-jito-tip-accounts-rotation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Why do the Jito tip accounts change and how do I pick one?",
    "shortQ": "Jito publishes a set of tip accounts and may add or rotate them, so a bot that hardcodes one can start failing when that address is retired. Call getTipAccounts on the block engine, pick one at random or by a stable hash of the transaction so your bundles spread across accounts, and rebuild the tip instruction with the address you chose.",
    "title": "Jito Tip Accounts: Rotation and Picking One | AutoCat",
    "desc": "Jito publishes a set of tip accounts and may add or rotate them, so a bot that hardcodes one can start failing when that address is retired.",
    "keywords": "solana jito tip accounts rotation, solana · priority fee & jito, why do the jito tip accounts change and how do i pick one",
    "lede": "The tip account is just the destination of the SOL transfer, and the block engine accepts any address from its current published list.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Jito publishes a set of tip accounts and may add or rotate them, so a bot that hardcodes one can start failing when that address is retired."
      },
      {
        "b": "Common trigger.",
        "t": "A hardcoded tip account was retired and the engine started rejecting bundles."
      },
      {
        "b": "What fixes it.",
        "t": "Fetch the tip account list from the block engine and refresh it periodically."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The tip account is just the destination of the SOL transfer, and the block engine accepts any address from its current published list."
        ],
        "code": {
          "lines": [
            "POST getTipAccounts -> { result: [ '96gYZGLn...', 'HFqU5x63...', ... ] }",
            "const acct = tipAccounts[Math.floor(Math.random()*tipAccounts.length)]",
            "// rebuild the tip instruction with acct before each send",
            "// cache for a few minutes, refresh on an error"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A hardcoded tip account was retired and the engine started rejecting bundles.",
          "Every bundle in a bot used the same tip account and the tips concentrated on one address.",
          "The chosen account was fetched from an old blog post rather than the live endpoint."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch the tip account list from the block engine and refresh it periodically.",
          "Choose one account per transaction, not one for all time.",
          "On a rejected tip, refresh the list and rebuild the bundle."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do the Jito tip accounts change and how do I pick one?",
        "a": "Jito publishes a set of tip accounts and may add or rotate them, so a bot that hardcodes one can start failing when that address is retired. Call getTipAccounts on the block engine, pick one at random or by a stable hash of the transaction so your bundles spread across accounts, and rebuild the tip instruction with the address you chose."
      },
      {
        "q": "Do all tip accounts pay the same?",
        "a": "Yes, any current tip account routes the tip to Jito for distribution."
      },
      {
        "q": "Does picking a different account change my odds?",
        "a": "No, the tip amount is the bid; spreading across accounts just avoids a stale hardcoded address."
      },
      {
        "q": "Where do I read the list?",
        "a": "Read the list from the block engine's getTipAccounts JSON-RPC method and refresh it periodically."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-tip.html",
        "t": "Jito tip",
        "d": "How the tip is paid to validators and why it is separate from the fee."
      },
      {
        "h": "/qa/solana-jito-block-engine-rate-limit-429.html",
        "t": "Why is Jito's block engine returning 429 rate limits?",
        "d": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower…"
      },
      {
        "h": "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
        "t": "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
        "d": "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a…"
      }
    ]
  },
  {
    "slug": "solana-jito-getinflightbundlestatuses-not-found",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What does a Jito bundle status of not_found mean?",
    "shortQ": "A not_found status means the block engine has no record of that bundle signature in its in-flight set, which usually happens when the bundle was dropped after failing the auction or the slot window, or when the signature used to query is not the bundle's first transaction. It is not proof of failure on its own: check the signatures on chain before resending.",
    "title": "Jito getInflightBundleStatuses not_found | AutoCat",
    "desc": "A not_found status means the block engine has no record of that bundle signature in its in-flight set, which usually happens when the bundle was dropped after failing the auction or the slot window,…",
    "keywords": "solana jito getinflightbundlestatuses not found, solana · priority fee & jito, what does a jito bundle status of not_found mean",
    "lede": "The in-flight status only covers a short window around the target slots, so a bundle older than that returns nothing.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A not_found status means the block engine has no record of that bundle signature in its in-flight set, which usually happens when the bundle was dropped after failing the auction or the slot window, or when the signature used to query is not the bundle's first transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The query used a signature from the second transaction rather than the bundle id."
      },
      {
        "b": "The fix.",
        "t": "Query the status within a few slots of sending using the first signature as the bundle id."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The in-flight status only covers a short window around the target slots, so a bundle older than that returns nothing."
        ],
        "code": {
          "lines": [
            "getInflightBundleStatuses([[bundleId]])",
            "-> { value: [ { bundle_id, status: 'Invalid' | 'Pending' | 'Failed' | 'Landed', landed_slot } ] }",
            "// query by the bundle id (first signature) soon after sending",
            "// not_found -> dropped or outside the window"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The query used a signature from the second transaction rather than the bundle id.",
          "The bundle failed the auction and was dropped, so it is no longer in-flight.",
          "The status request came many slots later after the in-flight record expired."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query the status within a few slots of sending using the first signature as the bundle id.",
          "Check the transaction signatures with getSignatureStatuses to see if any landed anyway.",
          "If nothing landed, rebuild the bundle with a fresh blockhash and a higher tip."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Jito bundle status of not_found mean?",
        "a": "A not_found status means the block engine has no record of that bundle signature in its in-flight set, which usually happens when the bundle was dropped after failing the auction or the slot window, or when the signature used to query is not the bundle's first transaction. It is not proof of failure on its own: check the signatures on chain before resending."
      },
      {
        "q": "Does not_found mean my transaction failed?",
        "a": "No, it means the engine has no in-flight record; the transaction may have been dropped or never entered."
      },
      {
        "q": "What is Landed status?",
        "a": "It means the bundle was included in a block at the reported slot."
      },
      {
        "q": "Should I resend on not_found?",
        "a": "Yes, after confirming no signature landed on chain with a fresh status query."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-priority-fee-to-validator-simd-0096.html",
        "t": "Who receives the Solana priority fee, and is any of it burned any more?",
        "d": "Who receives the Solana priority fee"
      },
      {
        "h": "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
        "t": "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
        "d": "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a…"
      }
    ]
  },
  {
    "slug": "solana-helius-sender-vs-jito-bundle",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What is Helius Sender and how does it compare with a Jito bundle?",
    "shortQ": "Helius Sender is a transaction sending endpoint that routes to both the Jito block engine and the regular leader path at the same time, so a transaction can land through either route without you writing bundle code. A Jito bundle gives atomic multi-transaction inclusion and a tip auction, so Sender is simpler for a single swap while bundles matter when several transactions must land together.",
    "title": "Helius Sender vs Jito Bundle: Landing Routes | AutoCat",
    "desc": "Helius Sender is a transaction sending endpoint that routes to both the Jito block engine and the regular leader path at the same time, so a transaction can land through either route without you…",
    "keywords": "solana helius sender vs jito, solana · priority fee & jito, what is helius sender and how does it compare with a jito bundle",
    "lede": "Both aim at landing faster by sending to multiple infrastructure paths; the difference is atomicity and who controls the fee.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Helius Sender is a transaction sending endpoint that routes to both the Jito block engine and the regular leader path at the same time, so a transaction can land through either route without you writing bundle code."
      },
      {
        "b": "Why it happens.",
        "t": "A single swap was sent as a bundle when a normal send with a good priority fee would have worked."
      },
      {
        "b": "What to do.",
        "t": "Use Sender or a normal RPC with an adequate priority fee for single transactions."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Both aim at landing faster by sending to multiple infrastructure paths; the difference is atomicity and who controls the fee."
        ],
        "table": {
          "head": [
            "Feature",
            "Helius Sender",
            "Jito bundle"
          ],
          "rows": [
            [
              "Unit",
              "Single transaction",
              "Up to 5 atomic transactions"
            ],
            [
              "Fee",
              "Priority fee and/or tip",
              "Tip to a tip account"
            ],
            [
              "Route",
              "Jito plus standard leaders",
              "Jito block engine auction"
            ],
            [
              "Use case",
              "Simple swap or transfer",
              "Atomic multi-tx, sniping"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A single swap was sent as a bundle when a normal send with a good priority fee would have worked.",
          "Sender was used for a multi-transaction snipe where atomic inclusion mattered.",
          "The fee model was mixed up: the client added both a bundle tip and an endpoint fee unintentionally."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Sender or a normal RPC with an adequate priority fee for single transactions.",
          "Use a Jito bundle when several transactions must land atomically in one slot.",
          "Read the endpoint's fee rules before adding a tip on top of a priority fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Helius Sender and how does it compare with a Jito bundle?",
        "a": "Helius Sender is a transaction sending endpoint that routes to both the Jito block engine and the regular leader path at the same time, so a transaction can land through either route without you writing bundle code. A Jito bundle gives atomic multi-transaction inclusion and a tip auction, so Sender is simpler for a single swap while bundles matter when several transactions must land together."
      },
      {
        "q": "Does Sender guarantee landing?",
        "a": "No, it improves the routes a transaction tries but does not guarantee inclusion."
      },
      {
        "q": "Can Sender carry a tip?",
        "a": "It accepts a tip instruction as part of the route to the block engine, but read the current docs for the fee rules."
      },
      {
        "q": "Is a bundle slower for one transaction?",
        "a": "It can be, because the bundle waits for its auction slot while a standard route tries the leader directly."
      }
    ],
    "links": [
      {
        "h": "/dev/priority-fee.html",
        "t": "Priority fee calculator",
        "d": "Convert micro-lamports per CU into the SOL a transaction pays."
      },
      {
        "h": "/qa/solana-jito-block-engine-rate-limit-429.html",
        "t": "Why is Jito's block engine returning 429 rate limits?",
        "d": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower…"
      },
      {
        "h": "/qa/solana-jito-bundle-status-check-rpc.html",
        "t": "How do I check whether my Jito bundle landed?",
        "d": "Keep the bundleId returned by sendBundle, poll getInflightBundleStatuses for its current state (Pending, Landed, Failed, Invalid) — and…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-timeout-retry",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Should I retry a Jito bundle that timed out?",
    "shortQ": "Retry only after checking whether any transaction in the bundle already landed, because resending the same bundle with the same blockhash either lands again as a no-op (for a nonce transaction) or fails as already processed. If nothing landed, rebuild the bundle with a fresh blockhash, a higher tip and the same or updated transaction contents, then send it once rather than in a tight loop.",
    "title": "Retrying a Jito Bundle: When and How | AutoCat",
    "desc": "Retry only after checking whether any transaction in the bundle already landed, because resending the same bundle with the same blockhash either lands again as a no-op (for a nonce transaction) or…",
    "keywords": "solana jito bundle timeout retry, solana · priority fee & jito, should i retry a jito bundle that timed out",
    "lede": "A bundle that timed out is no longer in the auction window, and a resend with stale blockhash is rejected by the runtime.",
    "short": [
      {
        "b": "In short.",
        "t": "Retry only after checking whether any transaction in the bundle already landed, because resending the same bundle with the same blockhash either lands again as a no-op (for a nonce transaction) or fails as already processed."
      },
      {
        "b": "Usual trigger.",
        "t": "The same bundle was resent repeatedly with an expired blockhash and every attempt was rejected."
      },
      {
        "b": "How to resolve it.",
        "t": "Check signature statuses and the bundle status before any retry."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A bundle that timed out is no longer in the auction window, and a resend with stale blockhash is rejected by the runtime."
        ],
        "code": {
          "lines": [
            "// retry checklist",
            "1. getSignatureStatuses(sigs) -> any confirmed? stop",
            "2. getInflightBundleStatuses -> Failed or not_found",
            "3. rebuild tx with fresh blockhash",
            "4. raise tip and resend a new bundle id"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The same bundle was resent repeatedly with an expired blockhash and every attempt was rejected.",
          "A transaction had already landed but the retry loop replaced it with a second one.",
          "The tip was too low for the current floor and every retry got dropped the same way."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check signature statuses and the bundle status before any retry.",
          "Rebuild with a new blockhash and a higher tip on each retry.",
          "Cap the retries and back off rather than resending every slot."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I retry a Jito bundle that timed out?",
        "a": "Retry only after checking whether any transaction in the bundle already landed, because resending the same bundle with the same blockhash either lands again as a no-op (for a nonce transaction) or fails as already processed. If nothing landed, rebuild the bundle with a fresh blockhash, a higher tip and the same or updated transaction contents, then send it once rather than in a tight loop."
      },
      {
        "q": "Does resending the same bundle cost extra?",
        "a": "A failed bundle charges nothing, but a landed duplicate can fail as already processed while its fee was paid."
      },
      {
        "q": "How fast does a bundle time out?",
        "a": "It is tied to its blockhash window and the slots it targets, which is a short window of seconds."
      },
      {
        "q": "Is a higher tip always better on retry?",
        "a": "Higher tip improves the bid, but an expired blockhash or a conflicting state change still fails."
      }
    ],
    "links": [
      {
        "h": "/dev/priority-fee.html",
        "t": "Priority fee calculator",
        "d": "Convert micro-lamports per CU into the SOL a transaction pays."
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      },
      {
        "h": "/qa/solana-mev-backrun-arbitrage-bundle.html",
        "t": "How does a backrun arbitrage bundle work on Solana?",
        "d": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without…"
      }
    ]
  },
  {
    "slug": "solana-priority-fee-percentile-select",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Which percentile should I use from getRecentPrioritizationFees?",
    "shortQ": "The RPC returns the median fee per slot sample, not a distribution, so you cannot read arbitrary percentiles from one response. To approximate one, collect several samples over slots, sort them and take a high percentile when you need fast inclusion, or call the method repeatedly and use the maximum or the 90th percentile of the values you collected.",
    "title": "Choosing a Percentile from getRecentPrioritizationFees | AutoCat",
    "desc": "The RPC returns the median fee per slot sample, not a distribution, so you cannot read arbitrary percentiles from one response.",
    "keywords": "solana priority fee percentile select, solana · priority fee & jito, which percentile should i use from getrecentprioritizationfees",
    "lede": "The method gives one median per slot, so any percentile you want has to be computed from your own collected samples.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The RPC returns the median fee per slot sample, not a distribution, so you cannot read arbitrary percentiles from one response."
      },
      {
        "b": "Common trigger.",
        "t": "The client picked a percentile index out of a response that is already medians, mixing the statistics."
      },
      {
        "b": "What fixes it.",
        "t": "Collect several responses over a few slots and sort the values before picking a percentile."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The method gives one median per slot, so any percentile you want has to be computed from your own collected samples."
        ],
        "code": {
          "lines": [
            "const samples = await connection.getRecentPrioritizationFees({ lockedWritableAccounts: [acct] });",
            "const fees = samples.map(s => s.prioritizationFee).sort((a,b) => a - b);",
            "const p90 = fees[Math.floor(fees.length * 0.9)] || 0;",
            "// median is samples.map(...) already a median per slot",
            "const price = Math.max(p90, 1000); // floor in micro-lamports per CU"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client picked a percentile index out of a response that is already medians, mixing the statistics.",
          "A single call at a quiet moment gave zeros and the transaction was sent with no fee.",
          "The value was used as lamports instead of micro-lamports per compute unit."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Collect several responses over a few slots and sort the values before picking a percentile.",
          "Use a higher percentile for time-sensitive trades and the median for routine ones.",
          "Apply a minimum floor so a zero sample does not leave the transaction with no fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which percentile should I use from getRecentPrioritizationFees?",
        "a": "The RPC returns the median fee per slot sample, not a distribution, so you cannot read arbitrary percentiles from one response. To approximate one, collect several samples over slots, sort them and take a high percentile when you need fast inclusion, or call the method repeatedly and use the maximum or the 90th percentile of the values you collected."
      },
      {
        "q": "What does the API return exactly?",
        "a": "An array of slots with the median prioritization fee for those writable accounts."
      },
      {
        "q": "Is the median per slot or overall?",
        "a": "Each returned entry is a median for its sample window, not a raw transaction fee."
      },
      {
        "q": "Should I use the max value?",
        "a": "The max can be noisy; a high percentile is usually a better balance between cost and landing speed."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-jito-block-engine-rate-limit-429.html",
        "t": "Why is Jito's block engine returning 429 rate limits?",
        "d": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower…"
      },
      {
        "h": "/qa/solana-priority-fee-unused-compute-units.html",
        "t": "Do I pay a priority fee for compute units my transaction does not use?",
        "d": "Yes: the priority fee is computed from the compute unit limit set in the transaction, not from the units the transaction actually consumed.…"
      }
    ]
  },
  {
    "slug": "solana-max-priority-fee-per-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Is there a maximum priority fee a transaction can pay?",
    "shortQ": "The protocol sets no fixed cap on the compute unit price, so the ceiling is practical: the fee payer's SOL balance and the block's compute budget, which limits the limit times price product a single transaction can occupy. In practice you cap the bid yourself, usually with a max lamports value in the swap request or your own compute unit price ceiling.",
    "title": "Is There a Max Priority Fee on Solana? | AutoCat",
    "desc": "The protocol sets no fixed cap on the compute unit price, so the ceiling is practical: the fee payer's SOL balance and the block's compute budget, which limits the limit times price product a single…",
    "keywords": "solana max priority fee per, solana · priority fee & jito, is there a maximum priority fee a transaction can pay",
    "lede": "Because priority fee is price times compute unit limit, an enormous price simply cannot be paid by a normal wallet or fit in the block's compute.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The protocol sets no fixed cap on the compute unit price, so the ceiling is practical: the fee payer's SOL balance and the block's compute budget, which limits the limit times price product a single transaction can occupy."
      },
      {
        "b": "Most common cause.",
        "t": "A bug set the price in the wrong unit and the fee consumed most of the wallet balance."
      },
      {
        "b": "The fix.",
        "t": "Set an explicit maximum fee in lamports or a ceiling on the compute unit price."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Because priority fee is price times compute unit limit, an enormous price simply cannot be paid by a normal wallet or fit in the block's compute."
        ],
        "code": {
          "lines": [
            "priority fee = price(micro-lamports/CU) x CU limit / 1e6",
            "tx CU limit max: 1,400,000 per transaction",
            "// no protocol price cap; payer balance is the limit",
            "// set your own cap: maxLamports in Jupiter or a price ceiling"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A bug set the price in the wrong unit and the fee consumed most of the wallet balance.",
          "The API's auto mode bid high during a spike and the user had no cap set.",
          "The transaction's limit was left huge, multiplying the price into a large fee."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set an explicit maximum fee in lamports or a ceiling on the compute unit price.",
          "Use the lowest compute unit limit that still fits the transaction.",
          "Monitor the fee actually paid so a spike does not drain the wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a maximum priority fee a transaction can pay?",
        "a": "The protocol sets no fixed cap on the compute unit price, so the ceiling is practical: the fee payer's SOL balance and the block's compute budget, which limits the limit times price product a single transaction can occupy. In practice you cap the bid yourself, usually with a max lamports value in the swap request or your own compute unit price ceiling."
      },
      {
        "q": "Can a transaction pay more than its balance?",
        "a": "No, the fee payer must cover the fee at execution or the transaction fails."
      },
      {
        "q": "What limits one transaction's compute?",
        "a": "The per-transaction cap of 1.4 million compute units and the block's total compute budget."
      },
      {
        "q": "Does the fee get charged if the transaction fails?",
        "a": "Yes, the priority fee for the compute used is charged on a failed transaction as well."
      }
    ],
    "links": [
      {
        "h": "/glossary/priority-fee.html",
        "t": "Priority fee",
        "d": "How the fee is priced per compute unit and who receives it."
      },
      {
        "h": "/qa/solana-fee-payer-priority-fee-sponsored.html",
        "t": "Who pays the priority fee when a dApp pays the fee for my transaction?",
        "d": "The fee payer is always the first signer in the transaction — when a dApp sponsors a transaction it signs as fee payer, pays the…"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-durable-nonce",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Can a Jito bundle contain a durable nonce transaction?",
    "shortQ": "A durable nonce transaction is a normal Solana transaction with the nonce advance as instruction zero, so it can be put in a bundle like any other transaction, and the bundle engine does not need to understand the nonce. The staging service does have its own nonce rules for the transaction it builds, which is separate from the nonce you put in your own bundle transaction.",
    "title": "Jito Bundle with Durable Nonce: Allowed? | AutoCat",
    "desc": "A durable nonce transaction is a normal Solana transaction with the nonce advance as instruction zero, so it can be put in a bundle like any other transaction, and the bundle engine does not need to…",
    "keywords": "solana jito bundle durable nonce, solana · priority fee & jito, can a jito bundle contain a durable nonce transaction",
    "lede": "The bundle engine only requires valid transactions; the durable nonce changes the blockhash rule inside the transaction, not the bundle format.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A durable nonce transaction is a normal Solana transaction with the nonce advance as instruction zero, so it can be put in a bundle like any other transaction, and the bundle engine does not need to understand the nonce."
      },
      {
        "b": "Why it happens.",
        "t": "The nonce advance was placed after a compute budget instruction and the transaction failed sanitization."
      },
      {
        "b": "What to do.",
        "t": "Put the nonce advance first and the compute budget after it inside the bundle transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bundle engine only requires valid transactions; the durable nonce changes the blockhash rule inside the transaction, not the bundle format."
        ],
        "code": {
          "lines": [
            "// durable nonce tx inside a bundle",
            "[System.nonceAdvance(...), ComputeBudget..., yourIx]",
            "signed with the nonce as blockhash",
            "// valid as a bundle member",
            "// note: staging service uses its own nonce for resendable bundles"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The nonce advance was placed after a compute budget instruction and the transaction failed sanitization.",
          "The same nonce was used in two bundles, so the second advance failed as already advanced.",
          "The client confused the bundle staging service's nonce with its own durable nonce account."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Put the nonce advance first and the compute budget after it inside the bundle transaction.",
          "Use a fresh nonce value per bundle; a nonce can only advance once.",
          "For bundles you may resend, let the staging service add its own nonce or manage your own carefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a Jito bundle contain a durable nonce transaction?",
        "a": "A durable nonce transaction is a normal Solana transaction with the nonce advance as instruction zero, so it can be put in a bundle like any other transaction, and the bundle engine does not need to understand the nonce. The staging service does have its own nonce rules for the transaction it builds, which is separate from the nonce you put in your own bundle transaction."
      },
      {
        "q": "Does a durable nonce make the bundle cheaper?",
        "a": "No, the nonce advance adds a small instruction and no discount."
      },
      {
        "q": "Why use a durable nonce in a bundle?",
        "a": "It lets you prepare and sign a transaction ahead of time without it expiring."
      },
      {
        "q": "Can two bundles share a nonce?",
        "a": "No, once the nonce advances the other bundle's advance instruction fails."
      }
    ],
    "links": [
      {
        "h": "/dev/priority-fee.html",
        "t": "Priority fee calculator",
        "d": "Convert micro-lamports per CU into the SOL a transaction pays."
      },
      {
        "h": "/qa/solana-jitosol-mev-tip-yield-share.html",
        "t": "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
        "d": "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to…"
      },
      {
        "h": "/qa/solana-jitosol-stake-pool-management-fee.html",
        "t": "What fee does the JitoSOL stake pool charge, and how is it taken?",
        "d": "JitoSOL's stake pool takes its fee out of staking rewards before they are added to the exchange rate — a management fee set in the stake…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-landing-slots",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "How many slots does a Jito bundle try to land in?",
    "shortQ": "A bundle is auctioned for the next leader slots and the block engine keeps trying while the transaction's blockhash is valid and the bundle is still in the auction, which in practice is a small number of slots around the target. After that the bundle is dropped, so a bundle meant for a specific launch needs to be sent close to the target slot and retried with fresh blockhashes.",
    "title": "Jito Bundle Landing Window and Slots | AutoCat",
    "desc": "A bundle is auctioned for the next leader slots and the block engine keeps trying while the transaction's blockhash is valid and the bundle is still in the auction, which in practice is a small…",
    "keywords": "solana jito bundle landing slots, solana · priority fee & jito, how many slots does a jito bundle try to land in",
    "lede": "The block engine runs per-slot auctions, so a bundle that misses its target slots falls out of the window.",
    "short": [
      {
        "b": "In short.",
        "t": "A bundle is auctioned for the next leader slots and the block engine keeps trying while the transaction's blockhash is valid and the bundle is still in the auction, which in practice is a small number of slots around the target."
      },
      {
        "b": "Usual trigger.",
        "t": "The bundle was sent many slots before the launch and timed out before the target."
      },
      {
        "b": "How to resolve it.",
        "t": "Send the bundle within a slot or two of the target and refresh the blockhash each attempt."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The block engine runs per-slot auctions, so a bundle that misses its target slots falls out of the window."
        ],
        "code": {
          "lines": [
            "// bundle lifetime",
            "sent -> auction for slot N (and following slots while blockhash valid)",
            "landed -> executed in slot N or N+1 ...",
            "dropped -> not_found after the window",
            "// worst case: blockhash expiry ~150 slots if it kept bidding"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bundle was sent many slots before the launch and timed out before the target.",
          "The blockhash was expired when the target slot arrived.",
          "The bundle was sent again with the same blockhash and was rejected."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send the bundle within a slot or two of the target and refresh the blockhash each attempt.",
          "Check the bundle status a few slots after the target instead of assuming success.",
          "Keep the tip competitive for the slots you are targeting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many slots does a Jito bundle try to land in?",
        "a": "A bundle is auctioned for the next leader slots and the block engine keeps trying while the transaction's blockhash is valid and the bundle is still in the auction, which in practice is a small number of slots around the target. After that the bundle is dropped, so a bundle meant for a specific launch needs to be sent close to the target slot and retried with fresh blockhashes."
      },
      {
        "q": "Is a bundle guaranteed to land if the tip is high?",
        "a": "No, the tip raises the chance in the auction but the leader can still include another bundle."
      },
      {
        "q": "What happens to my tip if it misses?",
        "a": "Nothing is paid for a bundle that was not included; the tip only moves when the bundle lands."
      },
      {
        "q": "Can I schedule a bundle for a future slot?",
        "a": "You can aim for a slot by sending close to it; the auction itself happens per slot."
      }
    ],
    "links": [
      {
        "h": "/glossary/priority-fee.html",
        "t": "Priority fee",
        "d": "How the fee is priced per compute unit and who receives it."
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      },
      {
        "h": "/qa/solana-jito-bundle-max-5-transactions.html",
        "t": "How many transactions can a Jito bundle contain?",
        "d": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-plus-priority-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Do I still need a priority fee if I send a Jito bundle?",
    "shortQ": "A Jito bundle is selected by its tip, so a tip is what buys the bundle a place in the auction, while a priority fee inside the transaction also goes to the validator for the compute it uses. Many bots use both: a tip in the bundle and a moderate priority fee, or a tip only when the bundle is atomic and nothing else depends on the transaction landing through a normal route.",
    "title": "Jito Bundle and Priority Fee: Both or One? | AutoCat",
    "desc": "A Jito bundle is selected by its tip, so a tip is what buys the bundle a place in the auction, while a priority fee inside the transaction also goes to the validator for the compute it uses.",
    "keywords": "solana jito bundle plus priority, solana · priority fee & jito, do i still need a priority fee if i send a jito bundle",
    "lede": "The tip is what the block engine auctions, and the priority fee is a separate per-transaction fee that still applies once a transaction is included.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Jito bundle is selected by its tip, so a tip is what buys the bundle a place in the auction, while a priority fee inside the transaction also goes to the validator for the compute it uses."
      },
      {
        "b": "Common trigger.",
        "t": "A bundle with a tip but no priority fee still paid the base fee and landed when the tip was high enough."
      },
      {
        "b": "What fixes it.",
        "t": "Use the tip as the main bid for the bundle and keep the priority fee modest."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The tip is what the block engine auctions, and the priority fee is a separate per-transaction fee that still applies once a transaction is included."
        ],
        "table": {
          "head": [
            "Fee",
            "Goes to",
            "What it buys"
          ],
          "rows": [
            [
              "Jito tip",
              "Jito tip account then validator distribution",
              "A place in the bundle auction"
            ],
            [
              "Priority fee",
              "Leader of the block",
              "Ordering among normal transactions"
            ],
            [
              "Base fee",
              "Burn or validator",
              "Every transaction pays it"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A bundle with a tip but no priority fee still paid the base fee and landed when the tip was high enough.",
          "A bundle with a priority fee but a zero tip lost every auction.",
          "Both a large tip and a large priority fee were set from old code and the cost was double."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the tip as the main bid for the bundle and keep the priority fee modest.",
          "When sending the same transaction outside a bundle, rely on the priority fee instead.",
          "Check the total cost: base fee plus priority fee plus tip per attempt."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I still need a priority fee if I send a Jito bundle?",
        "a": "A Jito bundle is selected by its tip, so a tip is what buys the bundle a place in the auction, while a priority fee inside the transaction also goes to the validator for the compute it uses. Many bots use both: a tip in the bundle and a moderate priority fee, or a tip only when the bundle is atomic and nothing else depends on the transaction landing through a normal route."
      },
      {
        "q": "Does a tip replace the priority fee?",
        "a": "No, they are separate payments; the tip is for bundle selection and the priority fee is for the transaction."
      },
      {
        "q": "Can a bundle land with zero tip?",
        "a": "No, the block engine requires a tip transfer inside the bundle before it will consider it for the auction."
      },
      {
        "q": "Is the tip still paid if the bundle is dropped?",
        "a": "No, only bundles that actually land pay their tip; dropped bundles cost nothing on chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      },
      {
        "h": "/qa/solana-computebudget-program-id-instruction.html",
        "t": "Which program id do ComputeBudget instructions use?",
        "d": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111. Each instruction is a…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-transaction-order",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Does the order of transactions inside a Jito bundle matter?",
    "shortQ": "Yes. The transactions in a bundle execute in the order you list them within the same slot, so a buy must come before a sell that depends on it, and any transaction reading state written by an earlier one needs that earlier transaction first. The tip is usually placed in the last transaction, and the bundle id is the signature of the first transaction.",
    "title": "Jito Bundle Order: Why Transaction Sequence Matters | AutoCat",
    "desc": "Yes. The transactions in a bundle execute in the order you list them within the same slot, so a buy must come before a sell that depends on it, and any transaction reading state written by an earlier…",
    "keywords": "solana jito bundle transaction order, solana · priority fee & jito, does the order of transactions inside a jito bundle matter",
    "lede": "A bundle is an ordered list executed atomically, so dependencies between transactions are satisfied by their position.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes. The transactions in a bundle execute in the order you list them within the same slot, so a buy must come before a sell that depends on it, and any transaction reading state written by an earlier…."
      },
      {
        "b": "Most common cause.",
        "t": "The sell was listed before the buy and failed because the wallet did not hold the tokens yet."
      },
      {
        "b": "The fix.",
        "t": "Order transactions so each dependency is listed earlier than the one that needs it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A bundle is an ordered list executed atomically, so dependencies between transactions are satisfied by their position."
        ],
        "code": {
          "lines": [
            "bundle order: [tx1: create ATA, tx2: buy, tx3: sell, tx4: tip transfer]",
            "// bundle id = first signature (tx1)",
            "// state written by tx2 is visible to tx3 in the same slot"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The sell was listed before the buy and failed because the wallet did not hold the tokens yet.",
          "The tip was put in the first transaction and the bundle id used for status was the second signature.",
          "Two independent swaps on the same pool in the wrong order caused the second to hit a worse price."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Order transactions so each dependency is listed earlier than the one that needs it.",
          "Put the tip in the last transaction unless a specific layout is required.",
          "Use the first transaction's signature as the bundle id when checking status."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the order of transactions inside a Jito bundle matter?",
        "a": "Yes. The transactions in a bundle execute in the order you list them within the same slot, so a buy must come before a sell that depends on it, and any transaction reading state written by an earlier one needs that earlier transaction first. The tip is usually placed in the last transaction, and the bundle id is the signature of the first transaction."
      },
      {
        "q": "Are bundles executed one slot at a time?",
        "a": "Yes, all transactions in the bundle run in the same slot and in listed order."
      },
      {
        "q": "Can I put a tip in any transaction?",
        "a": "The tip can be in any transaction of the bundle, but common practice is the last one."
      },
      {
        "q": "What if a later transaction fails?",
        "a": "A failure in the bundle means the bundle is not executed atomically, so nothing from the bundle lands."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/solana-priority-fee-to-validator-simd-0096.html",
        "t": "Who receives the Solana priority fee, and is any of it burned any more?",
        "d": "Who receives the Solana priority fee"
      },
      {
        "h": "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
        "t": "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
        "d": "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a…"
      }
    ]
  },
  {
    "slug": "solana-compute-budget-request-heap-frame",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What does the requestHeapFrame compute budget instruction do?",
    "shortQ": "requestHeapFrame asks the runtime for a larger heap for the program invocation, up to the 256 KiB limit, which some programs need when they allocate big buffers in memory. It is one of the rarely used compute budget instruction types next to setComputeUnitLimit and setComputeUnitPrice, and requesting more than the cap makes the instruction fail.",
    "title": "ComputeBudget requestHeapFrame Explained | AutoCat",
    "desc": "requestHeapFrame asks the runtime for a larger heap for the program invocation, up to the 256 KiB limit, which some programs need when they allocate big buffers in memory.",
    "keywords": "solana compute budget request heap, solana · priority fee & jito, what does the requestheapframe compute budget instruction do",
    "lede": "Programs allocate from a per-invocation heap, and this instruction raises the default size for that invocation.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "requestHeapFrame asks the runtime for a larger heap for the program invocation, up to the 256 KiB limit, which some programs need when they allocate big buffers in memory."
      },
      {
        "b": "Why it happens.",
        "t": "A program hit a heap allocation error because the default frame was too small."
      },
      {
        "b": "What to do.",
        "t": "Add requestHeapFrame with the bytes your program needs, not exceeding the cap."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Programs allocate from a per-invocation heap, and this instruction raises the default size for that invocation."
        ],
        "code": {
          "lines": [
            "// compute budget instruction data tags",
            "0 = RequestUnitsDeprecated",
            "1 = RequestHeapFrame { bytes }",
            "2 = SetComputeUnitLimit { units }",
            "3 = SetComputeUnitPrice { microLamports }",
            "4 = SetLoadedAccountsDataSizeLimit { bytes }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A program hit a heap allocation error because the default frame was too small.",
          "The request asked for more than 256 KiB and the instruction was rejected.",
          "The instruction tag byte was encoded wrong, so the runtime read a different instruction."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add requestHeapFrame with the bytes your program needs, not exceeding the cap.",
          "Keep only one requestHeapFrame instruction in the transaction.",
          "Prefer restructuring memory use over requesting a huge frame when possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the requestHeapFrame compute budget instruction do?",
        "a": "requestHeapFrame asks the runtime for a larger heap for the program invocation, up to the 256 KiB limit, which some programs need when they allocate big buffers in memory. It is one of the rarely used compute budget instruction types next to setComputeUnitLimit and setComputeUnitPrice, and requesting more than the cap makes the instruction fail."
      },
      {
        "q": "What is the heap limit?",
        "a": "The maximum heap frame a program can request is 256 KiB per invocation of the program."
      },
      {
        "q": "Is heap frame the same as compute units?",
        "a": "No, compute units budget CPU work; heap is memory for the invocation."
      },
      {
        "q": "Do most transactions need this?",
        "a": "No, only programs that parse large data structures in memory use it."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-jito-tip-account-one-of-eight.html",
        "t": "Which account should receive a Jito tip and how do I check the list?",
        "d": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to…"
      },
      {
        "h": "/qa/solana-jito-bundle-status-check-rpc.html",
        "t": "How do I check whether my Jito bundle landed?",
        "d": "Keep the bundleId returned by sendBundle, poll getInflightBundleStatuses for its current state (Pending, Landed, Failed, Invalid) — and…"
      }
    ]
  },
  {
    "slug": "solana-memo-compute-units-cost",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "How many compute units does a memo instruction cost?",
    "shortQ": "A memo instruction costs the base cost per instruction plus a per-byte charge on the memo text, which is around a few hundred compute units for a short memo and grows with its length. It still pays the base fee per signature like any transaction, so a memo in its own transaction is expensive compared with adding it to an existing one.",
    "title": "Memo Instruction Compute Units and Fees | AutoCat",
    "desc": "A memo instruction costs the base cost per instruction plus a per-byte charge on the memo text, which is around a few hundred compute units for a short memo and grows with its length.",
    "keywords": "solana memo compute units cost, solana · priority fee & jito, how many compute units does a memo instruction cost",
    "lede": "The memo program charges compute per instruction and per byte of the memo, so its cost scales with the text length.",
    "short": [
      {
        "b": "In short.",
        "t": "A memo instruction costs the base cost per instruction plus a per-byte charge on the memo text, which is around a few hundred compute units for a short memo and grows with its length."
      },
      {
        "b": "Usual trigger.",
        "t": "A memo was sent as its own transaction for every payment and each one paid a base fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Attach the memo to an existing transaction instead of sending it separately."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The memo program charges compute per instruction and per byte of the memo, so its cost scales with the text length."
        ],
        "code": {
          "lines": [
            "// memo program cost model (approximate)",
            "base per instruction + N compute units per byte",
            "short memo 'order 42' -> a few hundred CU",
            "// memo as its own transaction: base fee 5,000 lamports per signature",
            "// memo inside an existing tx: only CU cost"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A memo was sent as its own transaction for every payment and each one paid a base fee.",
          "A long memo used far more compute than expected and pushed the transaction past its limit.",
          "The memo was placed after the transfer for a Token-2022 required memo mint and the transfer failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Attach the memo to an existing transaction instead of sending it separately.",
          "Keep the memo text short; a long description belongs off chain.",
          "For required memo tokens, place the memo instruction immediately before the transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many compute units does a memo instruction cost?",
        "a": "A memo instruction costs the base cost per instruction plus a per-byte charge on the memo text, which is around a few hundred compute units for a short memo and grows with its length. It still pays the base fee per signature like any transaction, so a memo in its own transaction is expensive compared with adding it to an existing one."
      },
      {
        "q": "Is a memo required for a normal transfer?",
        "a": "No, only some Token-2022 mints with the required memo extension need one."
      },
      {
        "q": "Does a memo have a size limit?",
        "a": "Yes, the memo program has a limit of 566 bytes of data per memo."
      },
      {
        "q": "Does a memo cost a separate fee?",
        "a": "Not if it is inside an existing transaction; alone it pays the base fee for its signature."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/solana-compute-unit-price-formula-priority-fee.html",
        "t": "How do compute unit price and priority fee convert to lamports?",
        "d": "The priority fee in lamports is ceil(compute_unit_price_in_micro_lamports × compute_unit_limit / 1,000,000). setComputeUnitPrice is set in…"
      },
      {
        "h": "/qa/solana-priority-fee-api-no-estimate.html",
        "t": "Why does the Solana priority fee API return nothing or an absurdly high number?",
        "d": "A priority fee estimate is built from recent prioritization-fee samples for the writable accounts a transaction touches; an account with no…"
      }
    ]
  },
  {
    "slug": "solana-jito-tip-instruction-not-writable",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Why does a Jito bundle fail when the tip account is not writable?",
    "shortQ": "The tip is a SOL transfer, so the destination tip account must be included as writable in the transaction's account keys. When the tip account comes from an address lookup table as read-only, or a hand-built message marks it read-only, the transfer fails and the bundle is rejected because the tip instruction cannot execute.",
    "title": "Jito Tip Account Must Be Writable | AutoCat",
    "desc": "The tip is a SOL transfer, so the destination tip account must be included as writable in the transaction's account keys.",
    "keywords": "solana jito tip instruction not, solana · priority fee & jito, why does a jito bundle fail when the tip account is not writable",
    "lede": "A System transfer credits lamports to the destination, which requires the account to be marked writable in the message header.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The tip is a SOL transfer, so the destination tip account must be included as writable in the transaction's account keys."
      },
      {
        "b": "Common trigger.",
        "t": "The tip account was loaded through an address lookup table as a read-only key."
      },
      {
        "b": "What fixes it.",
        "t": "Include the tip account as a writable key in the same transaction as the tip transfer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A System transfer credits lamports to the destination, which requires the account to be marked writable in the message header."
        ],
        "code": {
          "lines": [
            "// tip instruction keys",
            "from: payer (signer, writable)",
            "to: tipAccount (writable)   <-- must be writable",
            "// with a lookup table, a read-only entry makes it fail",
            "// build the tip transfer last so flags are set by the builder"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tip account was loaded through an address lookup table as a read-only key.",
          "A hand-built message marked the tip account as read-only.",
          "The tip was put in a separate transaction from the one whose fee payer paid for it."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include the tip account as a writable key in the same transaction as the tip transfer.",
          "Build the tip transfer with the System program helper so the writable flag is set.",
          "If using a lookup table, keep the tip account as a static writable key rather than a lookup entry."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Jito bundle fail when the tip account is not writable?",
        "a": "The tip is a SOL transfer, so the destination tip account must be included as writable in the transaction's account keys. When the tip account comes from an address lookup table as read-only, or a hand-built message marks it read-only, the transfer fails and the bundle is rejected because the tip instruction cannot execute."
      },
      {
        "q": "Does the tip payer have to sign?",
        "a": "Yes, the payer signs the transfer instruction like any SOL transfer."
      },
      {
        "q": "Can the tip account be the fee payer?",
        "a": "The fee payer can send the tip; the destination is still the tip account."
      },
      {
        "q": "What error shows this?",
        "a": "A read-only account error during execution, and the bundle is then not included."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "Up to five transactions executed atomically in one slot."
      },
      {
        "h": "/qa/solana-jito-block-engine-rate-limit-429.html",
        "t": "Why is Jito's block engine returning 429 rate limits?",
        "d": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower…"
      },
      {
        "h": "/qa/solana-jito-getinflightbundlestatuses.html",
        "t": "How do I check whether a Jito bundle landed?",
        "d": "After sendBundle you get a bundle id; query getInflightBundleStatuses with that id to see its status: Invalid, Pending, Failed or Landed. A…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-same-account-conflict",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Why does a Jito bundle fail when two transactions write the same account?",
    "shortQ": "Transactions inside one bundle execute back to back in the same slot, so when two of them both modify the same account without the later one depending on an earlier state change the runtime reports an account in use conflict. Bundles that swap on the same pool twice or send to the same token account need to be ordered and signed so the second transaction expects the first's state change.",
    "title": "Jito Bundle Account Conflict Error | AutoCat",
    "desc": "Transactions inside one bundle execute back to back in the same slot, so when two of them both modify the same account without the later one depending on an earlier state change the runtime reports…",
    "keywords": "solana jito bundle same account, solana · priority fee & jito, why does a jito bundle fail when two transactions write the same account",
    "lede": "The runtime locks accounts per transaction; two transactions in a bundle that both write an account are fine only when sequenced with correct blockhash and no conflicting lock.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Transactions inside one bundle execute back to back in the same slot, so when two of them both modify the same account without the later one depending on an earlier state change the runtime reports an account in use conflict."
      },
      {
        "b": "Most common cause.",
        "t": "Two transactions in the bundle both wrote the same token account and the second one failed."
      },
      {
        "b": "The fix.",
        "t": "Order the transactions so the later one expects the earlier state change and reads fresh accounts."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The runtime locks accounts per transaction; two transactions in a bundle that both write an account are fine only when sequenced with correct blockhash and no conflicting lock."
        ],
        "code": {
          "lines": [
            "// common conflict cases",
            "two swaps on same pool in one bundle -> order matters",
            "two txs both write same wallet account -> second may fail",
            "// the runtime can return: AccountInUse / WouldExceedAccountLockLimit",
            "// split into separate bundles or one transaction"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two transactions in the bundle both wrote the same token account and the second one failed.",
          "The second transaction was built on state from before the first changed it.",
          "The bundle's transactions exceeded the account lock limit for one slot."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Order the transactions so the later one expects the earlier state change and reads fresh accounts.",
          "Merge multiple actions that touch the same accounts into one transaction when possible.",
          "Split conflicting actions into separate bundles and check status before the next."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Jito bundle fail when two transactions write the same account?",
        "a": "Transactions inside one bundle execute back to back in the same slot, so when two of them both modify the same account without the later one depending on an earlier state change the runtime reports an account in use conflict. Bundles that swap on the same pool twice or send to the same token account need to be ordered and signed so the second transaction expects the first's state change."
      },
      {
        "q": "Is this error from Jito or the runtime?",
        "a": "It comes from the runtime when executing the bundle in the slot, so the whole bundle is rejected."
      },
      {
        "q": "Can two wallets swap the same pool in one bundle?",
        "a": "Both write the pool account, so they conflict; order them or use separate bundles."
      },
      {
        "q": "Does raising the compute limit help?",
        "a": "No, it is an account lock conflict, not a compute limit issue."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-jitosol-mev-tip-yield-share.html",
        "t": "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
        "d": "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to…"
      },
      {
        "h": "/qa/solana-jito-sendbundle-auth-uuid.html",
        "t": "How does Jito Block Engine authentication work for sendBundle?",
        "d": "Jito's block engine authenticates sendBundle with an x-jito-auth header carrying a UUID you generate for your client or request; the tip…"
      }
    ]
  },
  {
    "slug": "solana-priority-fee-explorer-not-shown",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Why doesn't the explorer show the priority fee I paid?",
    "shortQ": "Most explorers show the base fee and the total fee for a transaction but do not break out the priority fee unless you open the compute budget instructions and compute the price times limit yourself. On Solana the fee field in the receipt is the total, so comparing two transactions by that number mixes base fee per signature with priority fee for compute.",
    "title": "Explorer Not Showing Priority Fee: Where to Look | AutoCat",
    "desc": "Most explorers show the base fee and the total fee for a transaction but do not break out the priority fee unless you open the compute budget instructions and compute the price times limit yourself.",
    "keywords": "solana priority fee explorer not, solana · priority fee & jito, why doesn't the explorer show the priority fee i paid",
    "lede": "The priority fee is not a separate field in the transaction metadata; it is derived from the compute budget instruction and the units used.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Most explorers show the base fee and the total fee for a transaction but do not break out the priority fee unless you open the compute budget instructions and compute the price times limit yourself."
      },
      {
        "b": "Why it happens.",
        "t": "The explorer showed only the total fee and the user expected a line for priority fee."
      },
      {
        "b": "What to do.",
        "t": "Open the transaction's compute budget instructions and compute price times limit."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The priority fee is not a separate field in the transaction metadata; it is derived from the compute budget instruction and the units used."
        ],
        "code": {
          "lines": [
            "// transaction meta",
            "meta.fee = base fee + priority fee (total lamports)",
            "// derive priority fee",
            "ComputeBudget instr: setComputeUnitLimit units, setComputeUnitPrice microLamports",
            "priorityFee = ceil(microLamports x unitsUsed / 1e6)",
            "// or read 'Prioritization Fee' panel on a fee-aware explorer"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The explorer showed only the total fee and the user expected a line for priority fee.",
          "The fee shown included 5,000 lamports per signature which was mistaken for the priority fee.",
          "The priority fee was zero because no compute unit price instruction was set."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the transaction's compute budget instructions and compute price times limit.",
          "Compare the total fee with the base fee for the number of signatures to see the priority part.",
          "Use an explorer or a script that decodes the compute budget instructions for the breakdown."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why doesn't the explorer show the priority fee I paid?",
        "a": "Most explorers show the base fee and the total fee for a transaction but do not break out the priority fee unless you open the compute budget instructions and compute the price times limit yourself. On Solana the fee field in the receipt is the total, so comparing two transactions by that number mixes base fee per signature with priority fee for compute."
      },
      {
        "q": "Is the priority fee visible in the transaction meta?",
        "a": "Not as a named field; it is included in meta.fee and derivable from the compute budget instructions."
      },
      {
        "q": "What is the base fee?",
        "a": "5,000 lamports per signature, which is always part of the total fee."
      },
      {
        "q": "Why does my fee say 0?",
        "a": "A failed simulation or a transaction that never landed has no fee; check that the signature is confirmed."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-priority-fee-failed-transaction-charged.html",
        "t": "Do I still pay the priority fee when a Solana transaction fails?",
        "d": "Yes — if the transaction is included in a block and fails, the fee payer still pays the base fee and the priority fee on the compute unit…"
      },
      {
        "h": "/qa/solana-jito-block-engine-endpoint-region.html",
        "t": "Which Jito block engine endpoint should I submit a bundle to?",
        "d": "Jito runs block engines in several regions (including New York, Amsterdam, Frankfurt, London, Salt Lake City and Tokyo) plus a general…"
      }
    ]
  },
  {
    "slug": "solana-compute-unit-limit-max-per-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "What is the maximum compute unit limit for one Solana transaction?",
    "shortQ": "A single transaction can set a compute unit limit up to 1,400,000 CU, which is the per-block compute budget divided across the block, and a block carries 48 million CU in total. Setting the limit close to the maximum makes the priority fee product large because the fee is charged on the limit you set, so a good limit comes from simulation plus a small margin.",
    "title": "Max Compute Unit Limit per Transaction | AutoCat",
    "desc": "A single transaction can set a compute unit limit up to 1,400,000 CU, which is the per-block compute budget divided across the block, and a block carries 48 million CU in total.",
    "keywords": "solana compute unit limit max, solana · priority fee & jito, what is the maximum compute unit limit for one solana transaction",
    "lede": "The limit is a ceiling you choose within the transaction cap, and it decides the worst-case priority fee even when the program uses far less.",
    "short": [
      {
        "b": "In short.",
        "t": "A single transaction can set a compute unit limit up to 1,400,000 CU, which is the per-block compute budget divided across the block, and a block carries 48 million CU in total."
      },
      {
        "b": "Usual trigger.",
        "t": "The limit was left at the default or maximum and the priority fee was charged on that high ceiling."
      },
      {
        "b": "How to resolve it.",
        "t": "Simulate to get units consumed and set the limit to about 110 percent of it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The limit is a ceiling you choose within the transaction cap, and it decides the worst-case priority fee even when the program uses far less."
        ],
        "code": {
          "lines": [
            "// limits",
            "max CU per transaction: 1,400,000",
            "block compute budget: 48,000,000 CU",
            "// simulation report",
            "unitsConsumed: 87,432  ->  set limit ~ 100,000",
            "priorityFee max = price x limit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The limit was left at the default or maximum and the priority fee was charged on that high ceiling.",
          "A complex transaction exceeded the simulation units and failed with compute exhausted.",
          "The transaction was built from a source that set its own limit and a duplicate was added."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate to get units consumed and set the limit to about 110 percent of it.",
          "Watch the fee estimate after setting a limit; it is driven by the limit, not by usage.",
          "Leave headroom for programs that use more compute on a state change than the simulation suggests."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum compute unit limit for one Solana transaction?",
        "a": "A single transaction can set a compute unit limit up to 1,400,000 CU, which is the per-block compute budget divided across the block, and a block carries 48 million CU in total. Setting the limit close to the maximum makes the priority fee product large because the fee is charged on the limit you set, so a good limit comes from simulation plus a small margin."
      },
      {
        "q": "Is the fee charged on the limit or the used units?",
        "a": "The priority fee is priced on the limit you set; the compute used can be less."
      },
      {
        "q": "Can a transaction exceed 1.4 million CU?",
        "a": "No, that is the per-transaction ceiling; split the work across transactions."
      },
      {
        "q": "Does the block budget affect my transaction?",
        "a": "It affects how many transactions fit; your limit still has to be within the per-transaction cap."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-priority-fee-next-block-how-much.html",
        "t": "How much priority fee does a Solana swap need to land in the next block?",
        "d": "There is no fixed number — read the recent prioritization fees for the accounts your swap writes, take a percentile of the non-zero values…"
      },
      {
        "h": "/qa/solana-mev-protection-rpc-endpoint.html",
        "t": "How do MEV-protected RPC endpoints protect a swap on Solana?",
        "d": "An MEV-protected RPC endpoint sends a signed transaction directly to validators or through a private channel instead of the public…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-vs-normal-send",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "Should I use a Jito bundle or a normal sendTransaction for a regular swap?",
    "shortQ": "For a single swap, a normal sendTransaction with a measured compute limit and a priority fee is simpler and can reach the leader directly; a Jito bundle adds a tip auction and atomic multi-transaction support but waits for bundle selection. Use a bundle when you need several transactions to land together or want to avoid being sandwiched, and a normal send when a single transaction is enough.",
    "title": "Jito Bundle vs sendTransaction for a Swap | AutoCat",
    "desc": "For a single swap, a normal sendTransaction with a measured compute limit and a priority fee is simpler and can reach the leader directly; a Jito bundle adds a tip auction and atomic…",
    "keywords": "solana jito bundle vs normal, solana · priority fee & jito, should i use a jito bundle or a normal sendtransaction for a regular swap",
    "lede": "Both routes land through the same validators; they differ in fees, latency and whether atomic sequencing is needed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "For a single swap, a normal sendTransaction with a measured compute limit and a priority fee is simpler and can reach the leader directly; a Jito bundle adds a tip auction and atomic multi-transaction support but waits for bundle selection."
      },
      {
        "b": "Common trigger.",
        "t": "A single swap was wrapped in a bundle and failed the auction while a normal send would have landed."
      },
      {
        "b": "What fixes it.",
        "t": "Default to sendTransaction with simulation-based compute limit for single instructions."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Both routes land through the same validators; they differ in fees, latency and whether atomic sequencing is needed."
        ],
        "table": {
          "head": [
            "Need",
            "Choose",
            "Why"
          ],
          "rows": [
            [
              "One swap",
              "sendTransaction with priority fee",
              "Simplest, reaches leader directly"
            ],
            [
              "Atomic multi-tx",
              "Jito bundle",
              "All or nothing in one slot"
            ],
            [
              "Avoid sandwich on a swap",
              "Bundle or protected route",
              "Bundle ordering is not front-run publicly"
            ],
            [
              "Low fee, quiet network",
              "sendTransaction",
              "No tip auction required"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A single swap was wrapped in a bundle and failed the auction while a normal send would have landed.",
          "Several dependent transactions were sent separately and only half landed.",
          "A bundle was used to avoid MEV, but the transaction also included a tip large enough to offset the savings."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Default to sendTransaction with simulation-based compute limit for single instructions.",
          "Use a bundle when transactions depend on each other or must land in the same slot.",
          "Compare the cost of a tip against the benefit of bundle ordering for MEV protection."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I use a Jito bundle or a normal sendTransaction for a regular swap?",
        "a": "For a single swap, a normal sendTransaction with a measured compute limit and a priority fee is simpler and can reach the leader directly; a Jito bundle adds a tip auction and atomic multi-transaction support but waits for bundle selection. Use a bundle when you need several transactions to land together or want to avoid being sandwiched, and a normal send when a single transaction is enough."
      },
      {
        "q": "Does a bundle avoid sandwich attacks?",
        "a": "Bundle transactions are not visible in the public mempool, which reduces the exposure to sandwiching."
      },
      {
        "q": "Which lands faster?",
        "a": "It depends on congestion; a direct send can reach the next leader faster than an auction for a later slot."
      },
      {
        "q": "Can I mix both?",
        "a": "Some senders route to both at once, which means the transaction may land through either path."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
        "t": "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
        "d": "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a…"
      },
      {
        "h": "/qa/solana-jitosol-stake-pool-management-fee.html",
        "t": "What fee does the JitoSOL stake pool charge, and how is it taken?",
        "d": "JitoSOL's stake pool takes its fee out of staking rewards before they are added to the exchange rate — a management fee set in the stake…"
      }
    ]
  },
  {
    "slug": "solana-compute-unit-cost-simple-transfers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Priority Fee & Jito",
    "question": "How many compute units does a simple SOL or SPL transfer use?",
    "shortQ": "A plain SOL transfer costs the base 150 compute units per signature plus a small per-instruction cost, while an SPL transfer is a few thousand compute units and a transfer to a new destination may add account creation. Even at a high price per unit, the priority fee stays small because the compute limit for these transfers can be set very low.",
    "title": "Compute Units for SOL and SPL Transfers | AutoCat",
    "desc": "A plain SOL transfer costs the base 150 compute units per signature plus a small per-instruction cost, while an SPL transfer is a few thousand compute units and a transfer to a new destination may…",
    "keywords": "solana compute unit cost simple, solana · priority fee & jito, how many compute units does a simple sol or spl transfer use",
    "lede": "Compute units measure the work a transaction uses, and simple transfers use little, which is what makes a tight limit land cheap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A plain SOL transfer costs the base 150 compute units per signature plus a small per-instruction cost, while an SPL transfer is a few thousand compute units and a transfer to a new destination may add account creation."
      },
      {
        "b": "Most common cause.",
        "t": "The compute limit was left at 200,000 CU for a SOL transfer and the priority fee was ten times higher than needed."
      },
      {
        "b": "The fix.",
        "t": "Simulate the transfer once and set the limit slightly above unitsConsumed."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Compute units measure the work a transaction uses, and simple transfers use little, which is what makes a tight limit land cheap."
        ],
        "code": {
          "lines": [
            "// rough reference values",
            "SOL transfer:        150 CU base per signature",
            "SPL TransferChecked: ~4,500-6,000 CU",
            "with ATA create:     add ~15,000-25,000 CU",
            "// set limit ~ 1.1x of simulated units"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The compute limit was left at 200,000 CU for a SOL transfer and the priority fee was ten times higher than needed.",
          "The limit was set too low for an SPL transfer and the instruction failed with compute exhausted.",
          "The transfer with ATA creation exceeded the limit because the create instruction was not counted."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate the transfer once and set the limit slightly above unitsConsumed.",
          "Remember that creating a token account adds substantial compute compared with the transfer alone.",
          "Lower the limit and price for routine transfers to cut priority fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many compute units does a simple SOL or SPL transfer use?",
        "a": "A plain SOL transfer costs the base 150 compute units per signature plus a small per-instruction cost, while an SPL transfer is a few thousand compute units and a transfer to a new destination may add account creation. Even at a high price per unit, the priority fee stays small because the compute limit for these transfers can be set very low."
      },
      {
        "q": "Does a higher limit cost more when unused?",
        "a": "Yes, the priority fee is priced on the limit, so an unused ceiling still raises the fee."
      },
      {
        "q": "Is the base fee different for SPL transfers?",
        "a": "No, the base fee is per signature; the difference is the compute used."
      },
      {
        "q": "How do I see the units used?",
        "a": "The simulation result and the transaction meta carry unitsConsumed."
      }
    ],
    "links": [
      {
        "h": "/glossary/priority-fee.html",
        "t": "Priority fee",
        "d": "How the fee is priced per compute unit and who receives it."
      },
      {
        "h": "/qa/solana-computebudget-program-id-instruction.html",
        "t": "Which program id do ComputeBudget instructions use?",
        "d": "ComputeBudget instructions are sent to the ComputeBudget program at ComputeBudget111111111111111111111111111111. Each instruction is a…"
      },
      {
        "h": "/qa/solana-priority-fee-failed-transaction-charged.html",
        "t": "Do I still pay the priority fee when a Solana transaction fails?",
        "d": "Yes — if the transaction is included in a block and fails, the fee payer still pays the base fee and the priority fee on the compute unit…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getleaderschedule-epoch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I get the validator leader schedule for an epoch?",
    "shortQ": "getLeaderSchedule returns a map of validator identity to the slot offsets within the requested epoch, and without an epoch it lists the current or next epoch depending on what the node holds. Each leader gets four consecutive slots in rotation, so the schedule tells you which validator will produce a block for a given slot.",
    "title": "Solana getLeaderSchedule: Epoch Leader Slots | AutoCat",
    "desc": "getLeaderSchedule returns a map of validator identity to the slot offsets within the requested epoch, and without an epoch it lists the current or next epoch depending on what the node holds.",
    "keywords": "solana rpc getleaderschedule epoch, solana · rpc & nodes, how do i get the validator leader schedule for an epoch",
    "lede": "Slots are assigned to validators in a deterministic rotation published per epoch, which is how bundle and timing tools know who to target.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getLeaderSchedule returns a map of validator identity to the slot offsets within the requested epoch, and without an epoch it lists the current or next epoch depending on what the node holds."
      },
      {
        "b": "Why it happens.",
        "t": "The request used a slot number where the parameter expects an epoch."
      },
      {
        "b": "What to do.",
        "t": "Pass the epoch number, not a slot, and get the epoch's first slot from getEpochInfo."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Slots are assigned to validators in a deterministic rotation published per epoch, which is how bundle and timing tools know who to target."
        ],
        "code": {
          "lines": [
            "getLeaderSchedule({ epoch: 700 })",
            "-> { '<validator pubkey>': [ 0, 1, 2, 3, 144000, ... ] }",
            "// slot offset within the epoch, four consecutive slots per turn",
            "// absolute slot = epoch start slot + offset"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The request used a slot number where the parameter expects an epoch.",
          "The offsets were treated as absolute slots and the schedule looked wrong in time.",
          "The node returned null because the schedule for that epoch is not computed yet."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the epoch number, not a slot, and get the epoch's first slot from getEpochInfo.",
          "Add the epoch's absolute start slot to each offset to get the real slot.",
          "Query the next epoch only when the node has already computed its schedule."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get the validator leader schedule for an epoch?",
        "a": "getLeaderSchedule returns a map of validator identity to the slot offsets within the requested epoch, and without an epoch it lists the current or next epoch depending on what the node holds. Each leader gets four consecutive slots in rotation, so the schedule tells you which validator will produce a block for a given slot."
      },
      {
        "q": "How many slots does a leader get per turn?",
        "a": "Four consecutive slots in the rotation for the current schedule."
      },
      {
        "q": "Does the schedule change during the epoch?",
        "a": "No, it is fixed for the epoch; the next epoch is computed ahead of time."
      },
      {
        "q": "What identity is used as the key?",
        "a": "The key is the validator identity pubkey reported by the node, not its vote account address."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      },
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
        "d": "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getblocks-with-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I list confirmed blocks with getBlocks and a limit?",
    "shortQ": "getBlocks takes a start slot, an optional end slot exclusive of the end, and a commitment, and it returns the confirmed blocks in that range. A range that is too wide returns an error, so page through with a start slot at the last returned block plus one and keep the range under the node's limit.",
    "title": "Solana getBlocks: Range, Limit and Commitment | AutoCat",
    "desc": "getBlocks takes a start slot, an optional end slot exclusive of the end, and a commitment, and it returns the confirmed blocks in that range.",
    "keywords": "solana rpc getblocks with limit, solana · rpc & nodes, how do i list confirmed blocks with getblocks and a limit",
    "lede": "Blocks are only returned for slots that were produced and confirmed, so skipped slots do not appear in the list.",
    "short": [
      {
        "b": "In short.",
        "t": "getBlocks takes a start slot, an optional end slot exclusive of the end, and a commitment, and it returns the confirmed blocks in that range."
      },
      {
        "b": "Usual trigger.",
        "t": "The requested range was too large and the node rejected it."
      },
      {
        "b": "How to resolve it.",
        "t": "Page through slots in small ranges using the last returned block plus one."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Blocks are only returned for slots that were produced and confirmed, so skipped slots do not appear in the list."
        ],
        "code": {
          "lines": [
            "getBlocks({ start: 300000000, end: 300000100, commitment: 'confirmed' })",
            "-> [300000000, 300000001, 300000003, ...]  // skipped slots absent",
            "// next page: start = last + 1",
            "// wide range -> error: range too large"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The requested range was too large and the node rejected it.",
          "The end slot was treated as inclusive when it is exclusive, so one block was missed.",
          "The caller expected every slot number in the range to appear, including skipped ones."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Page through slots in small ranges using the last returned block plus one.",
          "Remember the end parameter is exclusive and skipped slots are not returned.",
          "Use confirmed commitment for blocks that are settled enough to index."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list confirmed blocks with getBlocks and a limit?",
        "a": "getBlocks takes a start slot, an optional end slot exclusive of the end, and a commitment, and it returns the confirmed blocks in that range. A range that is too wide returns an error, so page through with a start slot at the last returned block plus one and keep the range under the node's limit."
      },
      {
        "q": "Why are some slots missing?",
        "a": "A slot can be skipped or produced by a validator that did not land a block."
      },
      {
        "q": "Does getBlocks return block contents?",
        "a": "No, only the slot numbers; use getBlock per slot for contents."
      },
      {
        "q": "What commitment should I use?",
        "a": "Confirmed or finalized, depending on whether you can handle a reorg."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-getprogramaccounts-dataslice-memcmp.html",
        "t": "Why does getProgramAccounts return half a gigabyte?",
        "d": "Why getProgramAccounts is so large, and the fix"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-rpc-sendtransaction-skip-preflight",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What does skipPreflight do in sendTransaction?",
    "shortQ": "skipPreflight true sends the transaction straight to the leader without the node simulating it first, which cuts latency and avoids the node rejecting a transaction that would pass with a newer blockhash. It also hides simulation errors, so most clients simulate separately and only set skipPreflight on a retry with a fresh blockhash.",
    "title": "Solana sendTransaction skipPreflight Explained | AutoCat",
    "desc": "skipPreflight true sends the transaction straight to the leader without the node simulating it first, which cuts latency and avoids the node rejecting a transaction that would pass with a newer…",
    "keywords": "solana rpc sendtransaction skip preflight, solana · rpc & nodes, what does skippreflight do in sendtransaction",
    "lede": "Preflight is a simulation by the RPC node before forwarding; skipping it trades error visibility for speed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "skipPreflight true sends the transaction straight to the leader without the node simulating it first, which cuts latency and avoids the node rejecting a transaction that would pass with a newer blockhash."
      },
      {
        "b": "Common trigger.",
        "t": "Preflight rejected a transaction built on a blockhash the node had not refreshed yet."
      },
      {
        "b": "What fixes it.",
        "t": "Simulate first, then send with skipPreflight true for lower latency."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Preflight is a simulation by the RPC node before forwarding; skipping it trades error visibility for speed."
        ],
        "code": {
          "lines": [
            "sendRawTransaction(tx, { skipPreflight: true, preflightCommitment: 'confirmed', maxRetries: 0 })",
            "// typical flow",
            "1. simulateTransaction -> check err and logs",
            "2. sendRawTransaction with skipPreflight true",
            "3. poll getSignatureStatuses"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Preflight rejected a transaction built on a blockhash the node had not refreshed yet.",
          "skipPreflight hid a program error and the bot retried the failing transaction blindly.",
          "maxRetries was left on while the client also retried, causing duplicate submissions."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Simulate first, then send with skipPreflight true for lower latency.",
          "Use a fresh blockhash before each retry.",
          "Set maxRetries to 0 when your own loop handles resubmission, to avoid duplicates."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does skipPreflight do in sendTransaction?",
        "a": "skipPreflight true sends the transaction straight to the leader without the node simulating it first, which cuts latency and avoids the node rejecting a transaction that would pass with a newer blockhash. It also hides simulation errors, so most clients simulate separately and only set skipPreflight on a retry with a fresh blockhash."
      },
      {
        "q": "Does skipPreflight mean no simulation happens?",
        "a": "The node does not simulate, but the leader still executes the transaction normally."
      },
      {
        "q": "Can it increase the chance of landing?",
        "a": "It removes a preflight rejection on stale state and reduces latency, which helps timing-sensitive sends."
      },
      {
        "q": "Should I always skip preflight?",
        "a": "No, during development keep it off so errors surface from the RPC."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "What is the difference between processed, confirmed and finalized?",
        "d": "Processed, confirmed and finalized, compared"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "solana-rpc-sendtransaction-max-retries",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What does maxRetries control in sendTransaction?",
    "shortQ": "maxRetries tells the RPC node how many times to rebroadcast the transaction to leaders before giving up, and setting it to zero makes the node forward once and lets your client handle retries. It does not change how long the blockhash stays valid; a transaction retried past blockhash expiry will still fail as expired.",
    "title": "Solana sendTransaction maxRetries Value | AutoCat",
    "desc": "maxRetries tells the RPC node how many times to rebroadcast the transaction to leaders before giving up, and setting it to zero makes the node forward once and lets your client handle retries.",
    "keywords": "solana rpc sendtransaction max retries, solana · rpc & nodes, what does maxretries control in sendtransaction",
    "lede": "Retries by the node only rebroadcast the same bytes, so the blockhash window is the real limit on how long these attempts can work.",
    "short": [
      {
        "b": "The short answer.",
        "t": "maxRetries tells the RPC node how many times to rebroadcast the transaction to leaders before giving up, and setting it to zero makes the node forward once and lets your client handle retries."
      },
      {
        "b": "Most common cause.",
        "t": "The client relied on node retries and never refreshed the blockhash, so retries after expiry were wasted."
      },
      {
        "b": "The fix.",
        "t": "Set maxRetries to 0 when your client has its own retry loop with a refreshed blockhash."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Retries by the node only rebroadcast the same bytes, so the blockhash window is the real limit on how long these attempts can work."
        ],
        "code": {
          "lines": [
            "sendRawTransaction(tx, { maxRetries: 3 })   // node repeats up to 3 times",
            "sendRawTransaction(tx, { maxRetries: 0 })   // one forward, client retries",
            "// blockhash valid ~150 blocks (~60-90s)",
            "// after that -> blockhash not found"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client relied on node retries and never refreshed the blockhash, so retries after expiry were wasted.",
          "Both the node and the client retried and the transaction was submitted several times per second.",
          "The caller expected maxRetries to extend the blockhash lifetime."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set maxRetries to 0 when your client has its own retry loop with a refreshed blockhash.",
          "Rebuild and resign the transaction with a new blockhash before each retry round.",
          "Poll getSignatureStatuses to stop retrying as soon as the transaction confirms."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does maxRetries control in sendTransaction?",
        "a": "maxRetries tells the RPC node how many times to rebroadcast the transaction to leaders before giving up, and setting it to zero makes the node forward once and lets your client handle retries. It does not change how long the blockhash stays valid; a transaction retried past blockhash expiry will still fail as expired."
      },
      {
        "q": "Does maxRetries cost extra fees?",
        "a": "No, resubmitting the same bytes costs nothing unless the transaction actually lands."
      },
      {
        "q": "What is the default?",
        "a": "The node uses its own default retry behaviour when the field is omitted."
      },
      {
        "q": "How long is a blockhash valid?",
        "a": "About 150 blocks after the blockhash is observed, roughly a minute to a minute and a half."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      },
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "Why does my Solana RPC return “getProgramAccounts is disabled”?",
        "d": "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getsignaturesforaddress-limit-1000",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What is the request limit on getSignaturesForAddress?",
    "shortQ": "getSignaturesForAddress returns at most 1,000 signatures per call, newest first, and uses the before and until parameters or a cursor signature to page through older history. To page back, pass the last returned signature as before; asking for more than the cap in one call returns an error or is clamped.",
    "title": "getSignaturesForAddress Limit and Pagination | AutoCat",
    "desc": "getSignaturesForAddress returns at most 1,000 signatures per call, newest first, and uses the before and until parameters or a cursor signature to page through older history.",
    "keywords": "solana rpc getsignaturesforaddress limit 1000, solana · rpc & nodes, what is the request limit on getsignaturesforaddress",
    "lede": "The endpoint is bounded per call, so a wallet's full history needs paging rather than a single large limit.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getSignaturesForAddress returns at most 1,000 signatures per call, newest first, and uses the before and until parameters or a cursor signature to page through older history."
      },
      {
        "b": "Why it happens.",
        "t": "The caller asked for limit 5000 and got an error or only 1,000."
      },
      {
        "b": "What to do.",
        "t": "Page with before set to the last signature of the previous page."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The endpoint is bounded per call, so a wallet's full history needs paging rather than a single large limit."
        ],
        "code": {
          "lines": [
            "getSignaturesForAddress(address, { limit: 1000 })",
            "// next page",
            "getSignaturesForAddress(address, { limit: 1000, before: lastSignature })",
            "// optional: until: signature  // stop at an older point"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The caller asked for limit 5000 and got an error or only 1,000.",
          "The paging loop used the first signature instead of the last, returning the same page again.",
          "The oldest signatures were requested without before, so the call always returned the newest 1,000."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Page with before set to the last signature of the previous page.",
          "Stop paging when a page returns fewer results or when you reach your until signature.",
          "Use an indexer for full history of very active addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the request limit on getSignaturesForAddress?",
        "a": "getSignaturesForAddress returns at most 1,000 signatures per call, newest first, and uses the before and until parameters or a cursor signature to page through older history. To page back, pass the last returned signature as before; asking for more than the cap in one call returns an error or is clamped."
      },
      {
        "q": "Are the results ordered?",
        "a": "Yes, the signatures come back newest first in the order that the node returns them."
      },
      {
        "q": "Does the call include failed transactions?",
        "a": "Yes, it includes signatures with their err field where failed."
      },
      {
        "q": "Can I filter by commitment?",
        "a": "Yes, the commitment parameter sets how settled the returned signature list has to be."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "What is the difference between processed, confirmed and finalized?",
        "d": "Processed, confirmed and finalized, compared"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getsignaturestatuses-batch-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How many signatures can I check at once with getSignatureStatuses?",
    "shortQ": "getSignatureStatuses accepts a batch of signatures per call, up to the RPC's limit of a few hundred, and returns null for signatures the node does not know. Set searchTransactionHistory to true when you need a status for a transaction older than the node's recent cache, at the cost of a slower lookup.",
    "title": "getSignatureStatuses: Batch Size and searchTransactionHistory | AutoCat",
    "desc": "getSignatureStatuses accepts a batch of signatures per call, up to the RPC's limit of a few hundred, and returns null for signatures the node does not know.",
    "keywords": "solana rpc getsignaturestatuses batch limit, solana · rpc & nodes, how many signatures can i check at once with getsignaturestatuses",
    "lede": "Status lookups read the node's recent status cache, so old signatures need the history flag and huge batches are rejected.",
    "short": [
      {
        "b": "In short.",
        "t": "getSignatureStatuses accepts a batch of signatures per call, up to the RPC's limit of a few hundred, and returns null for signatures the node does not know."
      },
      {
        "b": "Usual trigger.",
        "t": "The batch size exceeded the RPC limit and the call was rejected."
      },
      {
        "b": "How to resolve it.",
        "t": "Split signatures into batches under the RPC's documented limit and check each result."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Status lookups read the node's recent status cache, so old signatures need the history flag and huge batches are rejected."
        ],
        "code": {
          "lines": [
            "getSignatureStatuses([sig1, sig2, ...], { searchTransactionHistory: true })",
            "-> { value: [ { slot, confirmations, err, confirmationStatus } | null ] }",
            "// null -> unknown to this node (maybe expired from cache)",
            "// keep batches within the RPC's documented max"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The batch size exceeded the RPC limit and the call was rejected.",
          "A null status was read as a failed transaction when the node simply did not have it cached.",
          "Old signatures were queried without searchTransactionHistory, so they came back null."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Split signatures into batches under the RPC's documented limit and check each result.",
          "Enable searchTransactionHistory for older transactions.",
          "Treat null as unknown and check an explorer or resend with a fresh blockhash."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many signatures can I check at once with getSignatureStatuses?",
        "a": "getSignatureStatuses accepts a batch of signatures per call, up to the RPC's limit of a few hundred, and returns null for signatures the node does not know. Set searchTransactionHistory to true when you need a status for a transaction older than the node's recent cache, at the cost of a slower lookup."
      },
      {
        "q": "What does confirmationStatus contain?",
        "a": "processed, confirmed or finalized depending on how far the transaction is."
      },
      {
        "q": "Does a null mean the transaction failed?",
        "a": "No, it means the node has no record in its cache, which can happen before land or after cache expiry."
      },
      {
        "q": "How do I know it finalized?",
        "a": "Check that confirmationStatus is finalized or confirmations is null with a recent slot."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
        "d": "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset…"
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "What is the difference between processed, confirmed and finalized?",
        "d": "Processed, confirmed and finalized, compared"
      }
    ]
  },
  {
    "slug": "solana-rpc-gettokenaccountsbyowner-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Why does getTokenAccountsByOwner return so many accounts or fail on a limit?",
    "shortQ": "getTokenAccountsByOwner returns every token account for an owner, optionally filtered by mint or programId, and a wallet with many spam airdrops can return hundreds of accounts and a large response. Pass the mint filter to get one account, pass programId for all tokens of one program, and use jsonParsed encoding to get human-readable balances.",
    "title": "getTokenAccountsByOwner: Filter, Encoding and Size | AutoCat",
    "desc": "getTokenAccountsByOwner returns every token account for an owner, optionally filtered by mint or programId, and a wallet with many spam airdrops can return hundreds of accounts and a large response.",
    "keywords": "solana rpc gettokenaccountsbyowner limit, solana · rpc & nodes, why does gettokenaccountsbyowner return so many accounts or fail on a limit",
    "lede": "The RPC scans all token accounts of the owner, so an unfiltered query on a dusted wallet is large and slow.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "getTokenAccountsByOwner returns every token account for an owner, optionally filtered by mint or programId, and a wallet with many spam airdrops can return hundreds of accounts and a large response."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet was dusted with hundreds of token accounts and the unfiltered query returned a huge response."
      },
      {
        "b": "What fixes it.",
        "t": "Query by mint when you need one token's account, and loop over both token programs for all."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The RPC scans all token accounts of the owner, so an unfiltered query on a dusted wallet is large and slow."
        ],
        "code": {
          "lines": [
            "getTokenAccountsByOwner(owner, { mint }, { encoding: 'jsonParsed' })",
            "getTokenAccountsByOwner(owner, { programId: TOKEN_2022_PROGRAM_ID }, { encoding: 'jsonParsed' })",
            "// all classic + token-2022: two calls (one per program)",
            "// response includes uiAmountString and mint"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet was dusted with hundreds of token accounts and the unfiltered query returned a huge response.",
          "Token-2022 accounts were missing because only the classic program was queried.",
          "The encoding was base64 and the caller expected parsed uiAmount fields."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Query by mint when you need one token's account, and loop over both token programs for all.",
          "Use jsonParsed encoding to read amount and uiAmountString directly.",
          "Handle the large response size by filtering dust accounts client-side."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does getTokenAccountsByOwner return so many accounts or fail on a limit?",
        "a": "getTokenAccountsByOwner returns every token account for an owner, optionally filtered by mint or programId, and a wallet with many spam airdrops can return hundreds of accounts and a large response. Pass the mint filter to get one account, pass programId for all tokens of one program, and use jsonParsed encoding to get human-readable balances."
      },
      {
        "q": "Does the mint filter include closed accounts?",
        "a": "No, closed accounts are gone from the chain and not returned."
      },
      {
        "q": "Can I get all tokens in one call?",
        "a": "A programId filter covers one token program; call it once per program for both."
      },
      {
        "q": "Is there a maximum number of accounts returned?",
        "a": "The response is limited by the RPC's response size, so very large owners may need paging or an indexer."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-getprogramaccounts-dataslice-memcmp.html",
        "t": "Why does getProgramAccounts return half a gigabyte?",
        "d": "Why getProgramAccounts is so large, and the fix"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "solana-rpc-jsonrpc-batch-request",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Can I send multiple JSON-RPC requests in one HTTP call?",
    "shortQ": "Yes. A JSON-RPC batch is an array of request objects posted in one HTTP call, and the response is an array of results in any order matched by id. Batches cut round trips, but RPC providers often cap the batch size and may count each call against your rate limit, so keep batches small and match results by id.",
    "title": "Solana JSON-RPC Batching: Format and Limits | AutoCat",
    "desc": "Yes. A JSON-RPC batch is an array of request objects posted in one HTTP call, and the response is an array of results in any order matched by id.",
    "keywords": "solana rpc jsonrpc batch request, solana · rpc & nodes, can i send multiple json-rpc requests in one http call",
    "lede": "JSON-RPC over HTTP supports arrays of calls, and the server answers each call separately inside one response array.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes. A JSON-RPC batch is an array of request objects posted in one HTTP call, and the response is an array of results in any order matched by id."
      },
      {
        "b": "Most common cause.",
        "t": "The client assumed the response array matches the request order and mixed up results."
      },
      {
        "b": "The fix.",
        "t": "Match each response item to its request by the id field."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "JSON-RPC over HTTP supports arrays of calls, and the server answers each call separately inside one response array."
        ],
        "code": {
          "lines": [
            "[",
            "  { jsonrpc: '2.0', id: 1, method: 'getBalance', params: ['<pubkey>'] },",
            "  { jsonrpc: '2.0', id: 2, method: 'getSlot', params: [] }",
            "]",
            "// response is an array; match results to requests by id, not by order"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client assumed the response array matches the request order and mixed up results.",
          "The batch exceeded the provider's maximum and the whole request failed.",
          "One call in the batch had bad params and the error arrived as an item while others succeeded."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match each response item to its request by the id field.",
          "Keep batches within the provider's stated size and rate limit.",
          "Handle per-item errors without discarding the successful results."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send multiple JSON-RPC requests in one HTTP call?",
        "a": "Yes. A JSON-RPC batch is an array of request objects posted in one HTTP call, and the response is an array of results in any order matched by id. Batches cut round trips, but RPC providers often cap the batch size and may count each call against your rate limit, so keep batches small and match results by id."
      },
      {
        "q": "Does a batch count as one request against rate limits?",
        "a": "Providers differ; many count each item, so batching does not always increase your quota."
      },
      {
        "q": "Is the response ordered?",
        "a": "No, the response array order is not guaranteed, so match each result with its request id field."
      },
      {
        "q": "Can websocket subscriptions be batched?",
        "a": "Subscriptions are separate from HTTP requests and answered on the socket as notifications."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "How far into an epoch are we, from getEpochInfo?",
        "d": "Reading epoch progress from getEpochInfo"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-rpc-ws-account-subscribe-encoding",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I subscribe to an account over websocket and pick the encoding?",
    "shortQ": "accountSubscribe takes the account address and an options object with encoding and commitment, and each notification returns the account data in that encoding. Use base64 with the account's owner program to decode the bytes yourself, or jsonParsed for token accounts where the RPC can parse the layout, and match notifications by the subscription id returned on subscribe.",
    "title": "Solana accountSubscribe With Base64 or JSON Parsed | AutoCat",
    "desc": "accountSubscribe takes the account address and an options object with encoding and commitment, and each notification returns the account data in that encoding.",
    "keywords": "solana rpc ws account subscribe, solana · rpc & nodes, how do i subscribe to an account over websocket and pick the encoding",
    "lede": "The websocket sends a subscription id once, then notifications carrying the account data in the encoding you chose.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "accountSubscribe takes the account address and an options object with encoding and commitment, and each notification returns the account data in that encoding."
      },
      {
        "b": "Why it happens.",
        "t": "The notification handler did not compare the subscription id and treated every notification as the same account."
      },
      {
        "b": "What to do.",
        "t": "Store the subscription id from the subscribe response and filter notifications by it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The websocket sends a subscription id once, then notifications carrying the account data in the encoding you chose."
        ],
        "code": {
          "lines": [
            "ws.send({ jsonrpc:'2.0', id:1, method:'accountSubscribe',",
            "  params:[pubkey, { encoding:'base64', commitment:'confirmed' }] })",
            "// notification",
            "{ method:'accountNotification', params:{ result:{ context:{slot}, value:{ data:['...','base64'], owner } }, subscription } }"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The notification handler did not compare the subscription id and treated every notification as the same account.",
          "jsonParsed was requested for an account type the RPC cannot parse, so the data came back base64 with a warning.",
          "The subscription was opened on processed commitment and fired on unfinalized state."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store the subscription id from the subscribe response and filter notifications by it.",
          "Use base64 and decode with the account owner's layout for custom accounts.",
          "Pick confirmed or finalized commitment depending on how fresh the data must be."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I subscribe to an account over websocket and pick the encoding?",
        "a": "accountSubscribe takes the account address and an options object with encoding and commitment, and each notification returns the account data in that encoding. Use base64 with the account's owner program to decode the bytes yourself, or jsonParsed for token accounts where the RPC can parse the layout, and match notifications by the subscription id returned on subscribe."
      },
      {
        "q": "Does accountSubscribe send the owner?",
        "a": "Yes, the notification value includes the owner program and lamports."
      },
      {
        "q": "How often do notifications arrive?",
        "a": "A notification arrives whenever the account changes at the commitment level you subscribed with."
      },
      {
        "q": "Can I unsubscribe later?",
        "a": "Yes, send accountUnsubscribe on the same socket with the subscription id you were given."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      }
    ]
  },
  {
    "slug": "solana-rpc-ws-unsubscribe-not-found",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Why does accountUnsubscribe return subscription not found?",
    "shortQ": "accountUnsubscribe needs the exact numeric subscription id the server returned on subscribe, and it fails if the id belongs to another connection or was already closed. Subscriptions are tied to the websocket session, so a reconnect creates new ids and the old one cannot be unsubscribed from the new socket.",
    "title": "Solana accountUnsubscribe: Subscription Not Found | AutoCat",
    "desc": "accountUnsubscribe needs the exact numeric subscription id the server returned on subscribe, and it fails if the id belongs to another connection or was already closed.",
    "keywords": "solana rpc ws unsubscribe not, solana · rpc & nodes, why does accountunsubscribe return subscription not found",
    "lede": "A subscription id is scoped to the websocket connection that created it, so it is not valid after reconnect or on another socket.",
    "short": [
      {
        "b": "In short.",
        "t": "accountUnsubscribe needs the exact numeric subscription id the server returned on subscribe, and it fails if the id belongs to another connection or was already closed."
      },
      {
        "b": "Usual trigger.",
        "t": "The unsubscribe was sent on a new websocket after a reconnect with the old id."
      },
      {
        "b": "How to resolve it.",
        "t": "Track subscription ids per connection and clear them on reconnect."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A subscription id is scoped to the websocket connection that created it, so it is not valid after reconnect or on another socket."
        ],
        "code": {
          "lines": [
            "// subscribe",
            "-> { id: 1, result: 240012 }   // subscription id",
            "// unsubscribe on the same socket",
            "{ jsonrpc:'2.0', id:2, method:'accountUnsubscribe', params:[240012] }",
            "// after reconnect -> new id, old unsubscribe -> subscription not found"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The unsubscribe was sent on a new websocket after a reconnect with the old id.",
          "The id was taken from a notification's subscription field of a different socket.",
          "The subscription was already unsubscribed by the client's cleanup code."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track subscription ids per connection and clear them on reconnect.",
          "Resubscribe after reconnect and store the new ids.",
          "Ignore subscription not found during cleanup since it means the id is already gone."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does accountUnsubscribe return subscription not found?",
        "a": "accountUnsubscribe needs the exact numeric subscription id the server returned on subscribe, and it fails if the id belongs to another connection or was already closed. Subscriptions are tied to the websocket session, so a reconnect creates new ids and the old one cannot be unsubscribed from the new socket."
      },
      {
        "q": "Are subscriptions per connection?",
        "a": "Yes, a new socket has to resubscribe and will receive new subscription ids for each subscription."
      },
      {
        "q": "What happens to subscriptions when the socket closes?",
        "a": "They are dropped together with the connection, so nothing stays subscribed after the socket closes."
      },
      {
        "q": "Should I resubscribe automatically?",
        "a": "Yes, on reconnect re-issue every subscription and refresh stored ids."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "Why does my Solana WebSocket subscription keep dropping or go silent?",
        "d": "Solana RPC WebSocket connections are closed by idle timeouts and provider limits, so subscriptions need a heartbeat, a resubscribe and a…"
      }
    ]
  },
  {
    "slug": "solana-rpc-ws-port-8900-vs-8899",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Which port does a Solana validator use for websocket versus HTTP?",
    "shortQ": "A default Solana validator serves JSON-RPC over HTTP on port 8899 and websocket subscriptions on port 8900, so a websocket URL that points at 8899 fails the upgrade handshake. Hosted RPC providers usually expose both over one HTTPS host with wss on the same domain, so read the provider's dashboard for the exact URLs.",
    "title": "Solana RPC Ports: 8899 HTTP, 8900 Websocket | AutoCat",
    "desc": "A default Solana validator serves JSON-RPC over HTTP on port 8899 and websocket subscriptions on port 8900, so a websocket URL that points at 8899 fails the upgrade handshake.",
    "keywords": "solana rpc ws port 8900, solana · rpc & nodes, which port does a solana validator use for websocket versus http",
    "lede": "HTTP JSON-RPC and websocket subscriptions are separate listeners on a standard validator.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A default Solana validator serves JSON-RPC over HTTP on port 8899 and websocket subscriptions on port 8900, so a websocket URL that points at 8899 fails the upgrade handshake."
      },
      {
        "b": "Common trigger.",
        "t": "The websocket client connected to the HTTP port and the upgrade failed."
      },
      {
        "b": "What fixes it.",
        "t": "Use the websocket URL the provider lists, usually wss on port 443."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "HTTP JSON-RPC and websocket subscriptions are separate listeners on a standard validator."
        ],
        "table": {
          "head": [
            "Endpoint",
            "Port",
            "URL"
          ],
          "rows": [
            [
              "JSON-RPC HTTP",
              "8899",
              "plain HTTP on the node host"
            ],
            [
              "Websocket",
              "8900",
              "plain ws on the node host"
            ],
            [
              "Hosted provider",
              "443",
              "HTTPS and secure websocket on one host"
            ],
            [
              "Validator gossip",
              "8001",
              "not an RPC port"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The websocket client connected to the HTTP port and the upgrade failed.",
          "A hosted provider's URL was split into 8899 and 8900 when the provider serves both on 443.",
          "The firewall blocked port 8900 while 8899 was open."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the websocket URL the provider lists, usually wss on port 443.",
          "For a self-hosted node open both 8899 and 8900 and check the firewall.",
          "Test the websocket upgrade separately from the HTTP health check."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which port does a Solana validator use for websocket versus HTTP?",
        "a": "A default Solana validator serves JSON-RPC over HTTP on port 8899 and websocket subscriptions on port 8900, so a websocket URL that points at 8899 fails the upgrade handshake. Hosted RPC providers usually expose both over one HTTPS host with wss on the same domain, so read the provider's dashboard for the exact URLs."
      },
      {
        "q": "Can websocket and HTTP share a port?",
        "a": "A hosted provider can multiplex them on 443; a default validator uses separate ports."
      },
      {
        "q": "Does the websocket port support all RPC methods?",
        "a": "It supports subscriptions and also accepts JSON-RPC calls, but its main use is subscriptions."
      },
      {
        "q": "Why does a websocket URL need wss?",
        "a": "Browsers block ws on HTTPS pages, so hosted endpoints use wss."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      }
    ]
  },
  {
    "slug": "solana-rpc-gethealth-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What does getHealth returning an error mean?",
    "shortQ": "getHealth returns ok when the node is healthy and an error object, often with a message about being behind, when it has fallen too far behind the cluster, is still catching up, or has no enabled health check. It is a fast way to detect an out-of-sync endpoint before you send transactions through it.",
    "title": "Solana getHealth Error: Node Behind or Unhealthy | AutoCat",
    "desc": "getHealth returns ok when the node is healthy and an error object, often with a message about being behind, when it has fallen too far behind the cluster, is still catching up, or has no enabled…",
    "keywords": "solana rpc gethealth error, solana · rpc & nodes, what does gethealth returning an error mean",
    "lede": "The health check compares the node's slot with the cluster's and fails when the gap exceeds the configured threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getHealth returns ok when the node is healthy and an error object, often with a message about being behind, when it has fallen too far behind the cluster, is still catching up, or has no enabled health check."
      },
      {
        "b": "Most common cause.",
        "t": "A load balancer routed requests to a node that was behind the cluster."
      },
      {
        "b": "The fix.",
        "t": "Check getHealth before sending or reading from an endpoint."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The health check compares the node's slot with the cluster's and fails when the gap exceeds the configured threshold."
        ],
        "code": {
          "lines": [
            "getHealth() -> { result: 'ok' }",
            "getHealth() -> { error: { code: -32005, message: 'Node is behind ...' } }",
            "// providers may disable the health check",
            "// use getHealth + getBlockHeight to confirm an endpoint"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A load balancer routed requests to a node that was behind the cluster.",
          "The node was still catching up after a restart.",
          "The provider disabled the health check method and returned an unsupported error instead of ok."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check getHealth before sending or reading from an endpoint.",
          "Read getBlockHeight and compare it with a healthy reference node.",
          "Configure your client to skip endpoints whose health check fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getHealth returning an error mean?",
        "a": "getHealth returns ok when the node is healthy and an error object, often with a message about being behind, when it has fallen too far behind the cluster, is still catching up, or has no enabled health check. It is a fast way to detect an out-of-sync endpoint before you send transactions through it."
      },
      {
        "q": "Is a healthy node always fast?",
        "a": "No, health only says it is in sync, not that it is not overloaded."
      },
      {
        "q": "What code comes with node is behind?",
        "a": "The JSON-RPC error code -32005 is commonly used for a node that is behind."
      },
      {
        "q": "Should I health check before every request?",
        "a": "No, cache the result for a short time and check when you switch endpoints."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "solana-rpc-getversion-solana-core",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I check which Solana node version an RPC is running?",
    "shortQ": "getVersion returns the solana-core version string of the node and a feature-set number, which tells you which software release and feature activation level the endpoint is running. It is useful when a new RPC method or transaction version fails only on one provider, because an old node may not support it yet.",
    "title": "Solana getVersion: Node Software Version | AutoCat",
    "desc": "getVersion returns the solana-core version string of the node and a feature-set number, which tells you which software release and feature activation level the endpoint is running.",
    "keywords": "solana rpc getversion solana core, solana · rpc & nodes, how do i check which solana node version an rpc is running",
    "lede": "The node reports its software version and feature set, which decide which methods and transaction features it offers.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getVersion returns the solana-core version string of the node and a feature-set number, which tells you which software release and feature activation level the endpoint is running."
      },
      {
        "b": "Why it happens.",
        "t": "A newer method returned method not found because one provider's nodes were older."
      },
      {
        "b": "What to do.",
        "t": "Call getVersion when integrating a method that requires a newer release."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The node reports its software version and feature set, which decide which methods and transaction features it offers."
        ],
        "code": {
          "lines": [
            "getVersion() -> { 'solana-core': '2.x.y', 'feature-set': 123456789 }",
            "// check before using a newer method or transaction version",
            "// providers may run different versions behind one URL"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A newer method returned method not found because one provider's nodes were older.",
          "The node did not support version 0 transactions or a newer feature yet.",
          "The client assumed all endpoints behind a provider run the same software."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call getVersion when integrating a method that requires a newer release.",
          "Test the method on the specific endpoint you will use in production.",
          "Version-gate features or fall back to an older path when the node is behind."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check which Solana node version an RPC is running?",
        "a": "getVersion returns the solana-core version string of the node and a feature-set number, which tells you which software release and feature activation level the endpoint is running. It is useful when a new RPC method or transaction version fails only on one provider, because an old node may not support it yet."
      },
      {
        "q": "Does getVersion include only the core version?",
        "a": "It returns the solana-core string and the feature-set number."
      },
      {
        "q": "Can a provider mix versions behind one URL?",
        "a": "Yes, a load balancer can route to nodes on different releases."
      },
      {
        "q": "Does a newer node change fees?",
        "a": "No, fee rules come from the cluster, not from the node's software version."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "Why does getMultipleAccounts reject 101 addresses?",
        "d": "Why a batch of accounts stops at 100"
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getclusternodes-fields",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What fields does getClusterNodes return for each validator?",
    "shortQ": "getClusterNodes returns one entry per validator with its public key, gossip, tpu and rpc addresses, its shred version and its software version, which lets you discover nodes or build a validator list. The method can be slow or restricted on public endpoints because a full cluster list is large, and the addresses are self-reported by the nodes.",
    "title": "Solana getClusterNodes: Fields and Limits | AutoCat",
    "desc": "getClusterNodes returns one entry per validator with its public key, gossip, tpu and rpc addresses, its shred version and its software version, which lets you discover nodes or build a validator list.",
    "keywords": "solana rpc getclusternodes fields, solana · rpc & nodes, what fields does getclusternodes return for each validator",
    "lede": "The cluster node list is a discovery table of validators and their advertised endpoints, not a quality ranking.",
    "short": [
      {
        "b": "In short.",
        "t": "getClusterNodes returns one entry per validator with its public key, gossip, tpu and rpc addresses, its shred version and its software version, which lets you discover nodes or build a validator list."
      },
      {
        "b": "Usual trigger.",
        "t": "The call timed out on a public RPC because the list is large and rate limited."
      },
      {
        "b": "How to resolve it.",
        "t": "Cache the list and refresh infrequently; do not call it per transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The cluster node list is a discovery table of validators and their advertised endpoints, not a quality ranking."
        ],
        "code": {
          "lines": [
            "getClusterNodes() -> [ { pubkey, gossip, rpc, tpu, tpuQuic, version } ]",
            "// used to find RPC endpoints or validator identities",
            "// may be slow or disabled on public endpoints"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The call timed out on a public RPC because the list is large and rate limited.",
          "The addresses were treated as verified when nodes self-report them.",
          "The caller looked for the vote account key instead of the validator identity."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Cache the list and refresh infrequently; do not call it per transaction.",
          "Match the identity pubkey with getLeaderSchedule entries when correlating leaders.",
          "Verify any RPC endpoint you discover before using it with keys."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fields does getClusterNodes return for each validator?",
        "a": "getClusterNodes returns one entry per validator with its public key, gossip, tpu and rpc addresses, its shred version and its software version, which lets you discover nodes or build a validator list. The method can be slow or restricted on public endpoints because a full cluster list is large, and the addresses are self-reported by the nodes."
      },
      {
        "q": "Are the rpc addresses reliable?",
        "a": "They are self-reported by each node and may not be public, reachable or even correct."
      },
      {
        "q": "Is this the same list as getVoteAccounts?",
        "a": "No, getVoteAccounts lists voting validators with stake; this lists cluster nodes."
      },
      {
        "q": "Why does it return null rpc?",
        "a": "A validator can advertise no RPC endpoint at all, so its rpc field comes back null."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "Why does a transaction fail with BlockhashNotFound after a minute?",
        "d": "Why a blockhash expires after about a minute"
      }
    ]
  },
  {
    "slug": "solana-rpc-getstake-minimum-delegation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I query the stake minimum delegation from an RPC node?",
    "shortQ": "getStakeMinimumDelegation returns the current minimum stake, in lamports, that a stake account must delegate to activate and earn rewards, which was raised to one SOL. It is a cluster parameter, so reading it from the node is more reliable than hardcoding a number that a governance vote can change.",
    "title": "Solana getStakeMinimumDelegation Explained | AutoCat",
    "desc": "getStakeMinimumDelegation returns the current minimum stake, in lamports, that a stake account must delegate to activate and earn rewards, which was raised to one SOL.",
    "keywords": "solana rpc getstake minimum delegation, solana · rpc & nodes, how do i query the stake minimum delegation from an rpc node",
    "lede": "The minimum delegation is a cluster stake parameter that the stake program enforces at delegation time.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "getStakeMinimumDelegation returns the current minimum stake, in lamports, that a stake account must delegate to activate and earn rewards, which was raised to one SOL."
      },
      {
        "b": "Common trigger.",
        "t": "A delegation below the minimum never activated and the user could not see why."
      },
      {
        "b": "What fixes it.",
        "t": "Query getStakeMinimumDelegation and compare in lamports."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The minimum delegation is a cluster stake parameter that the stake program enforces at delegation time."
        ],
        "code": {
          "lines": [
            "getStakeMinimumDelegation({ commitment: 'finalized' })",
            "-> { value: 1000000000 }   // 1 SOL in lamports",
            "// a delegation below this amount stays inactive"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A delegation below the minimum never activated and the user could not see why.",
          "The number was hardcoded from an older period when the minimum was lower.",
          "The value was read in SOL and compared with lamports."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Query getStakeMinimumDelegation and compare in lamports.",
          "Check activation after an epoch when the stake account becomes active.",
          "Tell users with smaller balances to use a liquid staking token instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I query the stake minimum delegation from an RPC node?",
        "a": "getStakeMinimumDelegation returns the current minimum stake, in lamports, that a stake account must delegate to activate and earn rewards, which was raised to one SOL. It is a cluster parameter, so reading it from the node is more reliable than hardcoding a number that a governance vote can change."
      },
      {
        "q": "Can the minimum change?",
        "a": "Yes, it is set by cluster parameters and governance can update it."
      },
      {
        "q": "Does the minimum include rent?",
        "a": "No, the stake account also needs its rent reserve on top of the delegation amount."
      },
      {
        "q": "What happens to a smaller delegation?",
        "a": "It can be delegated but the stake stays inactive and earns no rewards."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      },
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "Why does a transaction fail with BlockhashNotFound after a minute?",
        "d": "Why a blockhash expires after about a minute"
      }
    ]
  },
  {
    "slug": "solana-rpc-getrecentblockhash-confirmations",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How long is a recent blockhash valid and how do I know when it expires?",
    "shortQ": "A recent blockhash stays valid for about 150 blocks after it is observed, roughly 60 to 90 seconds, and the transaction fails with blockhash not found once that window passes. The getLatestBlockhash response includes lastValidBlockHeight, so poll getBlockHeight and treat the blockhash as expired once the chain passes that height.",
    "title": "Solana Recent Blockhash: 150-Block Validity | AutoCat",
    "desc": "A recent blockhash stays valid for about 150 blocks after it is observed, roughly 60 to 90 seconds, and the transaction fails with blockhash not found once that window passes.",
    "keywords": "solana rpc getrecentblockhash confirmations, solana · rpc & nodes, how long is a recent blockhash valid and how do i know when it expires",
    "lede": "The transaction's recent blockhash is a proof of recency measured against a block-height window, not wall-clock time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A recent blockhash stays valid for about 150 blocks after it is observed, roughly 60 to 90 seconds, and the transaction fails with blockhash not found once that window passes."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction was retried with the same blockhash after lastValidBlockHeight and failed."
      },
      {
        "b": "The fix.",
        "t": "Compare getBlockHeight with lastValidBlockHeight to decide expiry."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The transaction's recent blockhash is a proof of recency measured against a block-height window, not wall-clock time."
        ],
        "code": {
          "lines": [
            "const { value: { blockhash, lastValidBlockHeight } } = await connection.getLatestBlockhash('confirmed');",
            "// poll",
            "const h = await connection.getBlockHeight();",
            "if (h > lastValidBlockHeight) { /* expired: rebuild with fresh blockhash */ }"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction was retried with the same blockhash after lastValidBlockHeight and failed.",
          "The wall-clock timeout was used instead of checking block height.",
          "The blockhash was fetched at processed commitment and the window was shorter than expected."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare getBlockHeight with lastValidBlockHeight to decide expiry.",
          "Rebuild and sign with a fresh blockhash when expired rather than resending.",
          "Check the blockhash at confirmed commitment for a slightly longer usable window."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is a recent blockhash valid and how do I know when it expires?",
        "a": "A recent blockhash stays valid for about 150 blocks after it is observed, roughly 60 to 90 seconds, and the transaction fails with blockhash not found once that window passes. The getLatestBlockhash response includes lastValidBlockHeight, so poll getBlockHeight and treat the blockhash as expired once the chain passes that height."
      },
      {
        "q": "Why does a blockhash expire?",
        "a": "It proves the transaction was built recently, which prevents replay after long delays."
      },
      {
        "q": "Is 150 blocks exact?",
        "a": "It is the expiry window in blocks; slots skipped by the cluster can make it vary in seconds."
      },
      {
        "q": "What replaces the blockhash?",
        "a": "A durable nonce for a transaction that must stay valid beyond the window."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
        "d": "base64+zstd against jsonParsed on getAccountInfo"
      },
      {
        "h": "/qa/solana-getprogramaccounts-dataslice-memcmp.html",
        "t": "Why does getProgramAccounts return half a gigabyte?",
        "d": "Why getProgramAccounts is so large, and the fix"
      }
    ]
  },
  {
    "slug": "solana-rpc-getfeeformessage-signature-count",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I estimate a transaction's fee before sending it with getFeeForMessage?",
    "shortQ": "getFeeForMessage takes a serialized message and returns the fee the cluster would charge for it, based on the number of signatures and the compute budget instructions the message contains. It does not include a priority fee unless the message carries a compute unit price, so with a price set the returned fee includes that priority part.",
    "title": "Solana getFeeForMessage: Fee Estimate Without Sending | AutoCat",
    "desc": "getFeeForMessage takes a serialized message and returns the fee the cluster would charge for it, based on the number of signatures and the compute budget instructions the message contains.",
    "keywords": "solana rpc getfeeformessage signature count, solana · rpc & nodes, how do i estimate a transaction's fee before sending it with getfeeformessage",
    "lede": "The fee estimate is computed from the message header and its compute budget instructions, so it needs no signature and no send.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getFeeForMessage takes a serialized message and returns the fee the cluster would charge for it, based on the number of signatures and the compute budget instructions the message contains."
      },
      {
        "b": "Why it happens.",
        "t": "The message was compiled without the compute budget instructions and the estimate showed no priority fee."
      },
      {
        "b": "What to do.",
        "t": "Add the compute budget instructions before compiling the message for an accurate estimate."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "The fee estimate is computed from the message header and its compute budget instructions, so it needs no signature and no send."
        ],
        "code": {
          "lines": [
            "const message = tx.compileMessage();",
            "const fee = await connection.getFeeForMessage(message, 'confirmed');",
            "// fee.value in lamports",
            "// includes 5,000 per signature + priority fee if a price instruction is present"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The message was compiled without the compute budget instructions and the estimate showed no priority fee.",
          "The call used an unsigned transaction serialization instead of its message.",
          "The caller compared the estimate with a fee that included a tip sent outside the transaction."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the compute budget instructions before compiling the message for an accurate estimate.",
          "Pass the message, not the full transaction, to getFeeForMessage.",
          "Add any Jito tip separately since it is a transfer in another instruction or bundle."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate a transaction's fee before sending it with getFeeForMessage?",
        "a": "getFeeForMessage takes a serialized message and returns the fee the cluster would charge for it, based on the number of signatures and the compute budget instructions the message contains. It does not include a priority fee unless the message carries a compute unit price, so with a price set the returned fee includes that priority part."
      },
      {
        "q": "Does getFeeForMessage sign anything?",
        "a": "No, it works from the compiled message alone and does not submit anything or charge a fee."
      },
      {
        "q": "Is the returned fee the actual fee?",
        "a": "It is the current cluster estimate for that message; the actual fee follows the same rules at execution."
      },
      {
        "q": "Why is my estimate low?",
        "a": "A missing compute unit price or a small compute limit makes the priority part tiny."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "Why does getMultipleAccounts reject 101 addresses?",
        "d": "Why a batch of accounts stops at 100"
      }
    ]
  },
  {
    "slug": "solana-rpc-response-context-api-version",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What does the context field in a Solana RPC response mean?",
    "shortQ": "Many account and balance responses include a context object with the slot the data was read at and the API version of the node, which is the snapshot point for that answer. When you read several accounts in separate calls, comparing context slots tells you whether the data can come from different slots and may not be consistent with each other.",
    "title": "Solana RPC context: slot and apiVersion | AutoCat",
    "desc": "Many account and balance responses include a context object with the slot the data was read at and the API version of the node, which is the snapshot point for that answer.",
    "keywords": "solana rpc response context api, solana · rpc & nodes, what does the context field in a solana rpc response mean",
    "lede": "The context is the bank slot of the read, and it is how a client knows which state its answer reflects.",
    "short": [
      {
        "b": "In short.",
        "t": "Many account and balance responses include a context object with the slot the data was read at and the API version of the node, which is the snapshot point for that answer."
      },
      {
        "b": "Usual trigger.",
        "t": "Two separate calls were treated as an atomic snapshot although their context slots differed."
      },
      {
        "b": "How to resolve it.",
        "t": "Use a single call such as getMultipleAccounts when accounts must come from one slot."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The context is the bank slot of the read, and it is how a client knows which state its answer reflects."
        ],
        "code": {
          "lines": [
            "{ jsonrpc:'2.0', result: { context: { apiVersion: '2.x', slot: 300000123 }, value: {...} } }",
            "// multi-account read in one call shares one context",
            "// separate calls may return different slots"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two separate calls were treated as an atomic snapshot although their context slots differed.",
          "The context slot was compared with a block height instead of a slot.",
          "A cached response was used later without checking its context slot was recent."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a single call such as getMultipleAccounts when accounts must come from one slot.",
          "Store the context slot with cached data and treat old slots as stale.",
          "Compare context slot with getSlot to see how fresh a response is."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the context field in a Solana RPC response mean?",
        "a": "Many account and balance responses include a context object with the slot the data was read at and the API version of the node, which is the snapshot point for that answer. When you read several accounts in separate calls, comparing context slots tells you whether the data can come from different slots and may not be consistent with each other."
      },
      {
        "q": "Does every method return a context?",
        "a": "No, only methods whose result depends on account state, such as getAccountInfo or getBalance."
      },
      {
        "q": "What is apiVersion?",
        "a": "The version string of the node software answering the request."
      },
      {
        "q": "Is context.slot the same as block height?",
        "a": "No, context.slot is a slot number, which also counts slots that were skipped without a block."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
        "d": "base64+zstd against jsonParsed on getAccountInfo"
      }
    ]
  },
  {
    "slug": "solana-rpc-yellowstone-geyser-grpc",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What is the Yellowstone Geyser gRPC interface for Solana data?",
    "shortQ": "Yellowstone Geyser is a gRPC streaming interface that many Solana RPC providers expose to push account writes, slots, blocks and transactions as they happen, without websocket subscriptions or polling. It is a push stream with filters so a bot can watch one program or one account at lower latency than logsSubscribe, but it is a provider add-on and its filters and protobuf schema must match.",
    "title": "Solana Yellowstone Geyser gRPC Explained | AutoCat",
    "desc": "Yellowstone Geyser is a gRPC streaming interface that many Solana RPC providers expose to push account writes, slots, blocks and transactions as they happen, without websocket subscriptions or…",
    "keywords": "solana rpc yellowstone geyser grpc, solana · rpc & nodes, what is the yellowstone geyser grpc interface for solana data",
    "lede": "Geyser moves the validator's internal account and block updates out over gRPC, which is how low-latency bots avoid polling.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yellowstone Geyser is a gRPC streaming interface that many Solana RPC providers expose to push account writes, slots, blocks and transactions as they happen, without websocket subscriptions or polling."
      },
      {
        "b": "Common trigger.",
        "t": "The provider did not enable Geyser on the endpoint and the gRPC connection was refused."
      },
      {
        "b": "What fixes it.",
        "t": "Confirm the provider exposes a Geyser gRPC endpoint and use its documented filters."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Geyser moves the validator's internal account and block updates out over gRPC, which is how low-latency bots avoid polling."
        ],
        "code": {
          "lines": [
            "// subscribe request (protobuf)",
            "accounts: { '<pubkey>': { account: ['<pubkey>'], owner: ['<program>'], filters: ['...'] } }",
            "slots: { '<id>': { filterByCommitment: true } }",
            "// server streams SubscribeUpdate messages"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The provider did not enable Geyser on the endpoint and the gRPC connection was refused.",
          "The filter used the wrong field and no account updates arrived.",
          "The client parsed the protobuf with the wrong schema version and decode failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the provider exposes a Geyser gRPC endpoint and use its documented filters.",
          "Use the protobuf schema the provider pins and regenerate the client when it changes.",
          "Combine Geyser for accounts with a normal RPC for transaction lookups."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Yellowstone Geyser gRPC interface for Solana data?",
        "a": "Yellowstone Geyser is a gRPC streaming interface that many Solana RPC providers expose to push account writes, slots, blocks and transactions as they happen, without websocket subscriptions or polling. It is a push stream with filters so a bot can watch one program or one account at lower latency than logsSubscribe, but it is a provider add-on and its filters and protobuf schema must match."
      },
      {
        "q": "Is Geyser available on the public RPC?",
        "a": "No, it is an add-on that paid providers enable on their endpoints."
      },
      {
        "q": "Is it faster than websocket subscriptions?",
        "a": "It streams account writes and slots directly, which usually has lower latency than logsSubscribe."
      },
      {
        "q": "Does Geyser replace JSON-RPC?",
        "a": "No, it is a data stream; reads and sends still go through RPC methods."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "Why does my Solana WebSocket subscription keep dropping or go silent?",
        "d": "Solana RPC WebSocket connections are closed by idle timeouts and provider limits, so subscriptions need a heartbeat, a resubscribe and a…"
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or…"
      }
    ]
  },
  {
    "slug": "solana-rpc-gettransaction-jsonparsed-encoding",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Should I request a transaction with jsonParsed encoding or base64?",
    "shortQ": "jsonParsed makes the RPC decode instructions and token balances where it knows the program, which is convenient for reading a swap or a transfer, while base64 returns the raw message and instruction data for the client to decode itself. For an Anchor program's custom instruction data, jsonParsed cannot name the instructions and returns base58 or partial fields, so base64 with your own decoder is more reliable.",
    "title": "Solana getTransaction: jsonParsed vs base64 | AutoCat",
    "desc": "jsonParsed makes the RPC decode instructions and token balances where it knows the program, which is convenient for reading a swap or a transfer, while base64 returns the raw message and instruction…",
    "keywords": "solana rpc gettransaction jsonparsed encoding, solana · rpc & nodes, should i request a transaction with jsonparsed encoding or base64",
    "lede": "Parsed encoding depends on the node's program registry, and a custom program's instruction data is not in it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "jsonParsed makes the RPC decode instructions and token balances where it knows the program, which is convenient for reading a swap or a transfer, while base64 returns the raw message and instruction data for the client to decode itself."
      },
      {
        "b": "Most common cause.",
        "t": "jsonParsed returned partial instructions for a custom program and the caller expected decoded args."
      },
      {
        "b": "The fix.",
        "t": "Add maxSupportedTransactionVersion: 0 whenever you read transactions that may be v0."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Parsed encoding depends on the node's program registry, and a custom program's instruction data is not in it."
        ],
        "code": {
          "lines": [
            "getTransaction(sig, { maxSupportedTransactionVersion: 0, encoding: 'jsonParsed' })",
            "// parsed: balances, tokenBalances, instructions[].parsed.type",
            "getTransaction(sig, { maxSupportedTransactionVersion: 0, encoding: 'base64' })",
            "// raw message and ixs for your own Borsh decoder"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "jsonParsed returned partial instructions for a custom program and the caller expected decoded args.",
          "The transaction was version 0 and the call omitted maxSupportedTransactionVersion, returning null.",
          "The parsed balances were compared with raw lamport deltas and did not match because of fees."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add maxSupportedTransactionVersion: 0 whenever you read transactions that may be v0.",
          "Use jsonParsed for standard programs and base64 plus your own decoder for custom ones.",
          "Compare parsed token balances with meta pre and post balances for accuracy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I request a transaction with jsonParsed encoding or base64?",
        "a": "jsonParsed makes the RPC decode instructions and token balances where it knows the program, which is convenient for reading a swap or a transfer, while base64 returns the raw message and instruction data for the client to decode itself. For an Anchor program's custom instruction data, jsonParsed cannot name the instructions and returns base58 or partial fields, so base64 with your own decoder is more reliable."
      },
      {
        "q": "Why does getTransaction return null for an old transaction?",
        "a": "The node may have pruned older history, or the commitment or version parameter was wrong."
      },
      {
        "q": "What does maxSupportedTransactionVersion do?",
        "a": "It lets the RPC return version 0 transactions instead of rejecting them."
      },
      {
        "q": "Is jsonParsed slower?",
        "a": "It can be slightly slower because the RPC decodes instructions before responding."
      }
    ],
    "links": [
      {
        "h": "/glossary/compute-units.html",
        "t": "Compute units",
        "d": "The Solana budget a transaction and its CPIs share."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "What is the difference between processed, confirmed and finalized?",
        "d": "Processed, confirmed and finalized, compared"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-rpc-simulate-inner-instructions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "How do I see inner CPI instructions from a simulation?",
    "shortQ": "simulateTransaction with the innerInstructions option returns the inner CPI calls that each instruction made, with their program ids and data, which is how you see a router's pool swaps or a hook program's call. The option needs a recent blockhash or replaceRecentBlockhash true for a simulation without one, and the logs alone do not label each inner call's accounts.",
    "title": "Solana simulateTransaction Inner Instructions | AutoCat",
    "desc": "simulateTransaction with the innerInstructions option returns the inner CPI calls that each instruction made, with their program ids and data, which is how you see a router's pool swaps or a hook…",
    "keywords": "solana rpc simulate inner instructions, solana · rpc & nodes, how do i see inner cpi instructions from a simulation",
    "lede": "A simulated transaction produces the same instruction trace as the real one, so inner CPI calls can be inspected before signing.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "simulateTransaction with the innerInstructions option returns the inner CPI calls that each instruction made, with their program ids and data, which is how you see a router's pool swaps or a hook program's call."
      },
      {
        "b": "Why it happens.",
        "t": "The option was omitted and the response contained no inner instructions."
      },
      {
        "b": "What to do.",
        "t": "Set innerInstructions: true to get the CPI trace for each instruction."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A simulated transaction produces the same instruction trace as the real one, so inner CPI calls can be inspected before signing."
        ],
        "code": {
          "lines": [
            "simulateTransaction(tx, { innerInstructions: true, replaceRecentBlockhash: true })",
            "// result.value.innerInstructions  // CPI trace per instruction index",
            "// result.value.logs, result.value.unitsConsumed, result.value.accounts"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The option was omitted and the response contained no inner instructions.",
          "The simulation had no blockhash and replaceRecentBlockhash was not set, so it failed.",
          "The caller read logs to infer CPI depth, which is not shown structurally."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set innerInstructions: true to get the CPI trace for each instruction.",
          "Pass replaceRecentBlockhash: true when simulating a transaction without a fresh blockhash.",
          "Read the accounts returned for changed state and their post balances."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I see inner CPI instructions from a simulation?",
        "a": "simulateTransaction with the innerInstructions option returns the inner CPI calls that each instruction made, with their program ids and data, which is how you see a router's pool swaps or a hook program's call. The option needs a recent blockhash or replaceRecentBlockhash true for a simulation without one, and the logs alone do not label each inner call's accounts."
      },
      {
        "q": "Is the simulated output identical to the executed one?",
        "a": "The instruction path is the same if state does not change between simulation and landing."
      },
      {
        "q": "Does simulation charge a fee?",
        "a": "No, simulateTransaction only runs the transaction locally and does not submit or charge a fee."
      },
      {
        "q": "Can I simulate with sigVerify off?",
        "a": "Yes, sigVerify false lets you simulate without valid signatures."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "How far into an epoch are we, from getEpochInfo?",
        "d": "Reading epoch progress from getEpochInfo"
      }
    ]
  },
  {
    "slug": "solana-rpc-getprogramaccounts-context-slot",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "Why doesn't getProgramAccounts return the same context slot as other calls?",
    "shortQ": "getProgramAccounts scans a program's accounts at one bank slot and includes its context in the response, but because the scan is large the node may serve it from a slightly different slot than a getAccountInfo call you made before. If you correlate two queries, use the context slot each response reports rather than assuming they read the same state.",
    "title": "getProgramAccounts and Context Slot Consistency | AutoCat",
    "desc": "getProgramAccounts scans a program's accounts at one bank slot and includes its context in the response, but because the scan is large the node may serve it from a slightly different slot than a…",
    "keywords": "solana rpc getprogramaccounts context slot, solana · rpc & nodes, why doesn't getprogramaccounts return the same context slot as other calls",
    "lede": "Each RPC call answers from a bank; separate calls can land on different slots, especially when one is a big scan.",
    "short": [
      {
        "b": "In short.",
        "t": "getProgramAccounts scans a program's accounts at one bank slot and includes its context in the response, but because the scan is large the node may serve it from a slightly different slot than a getAccountInfo call you made before."
      },
      {
        "b": "Usual trigger.",
        "t": "The scan and the follow-up account read came from different slots and the data did not line up."
      },
      {
        "b": "How to resolve it.",
        "t": "Record the context slot with each response and treat older data accordingly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Each RPC call answers from a bank; separate calls can land on different slots, especially when one is a big scan."
        ],
        "code": {
          "lines": [
            "getProgramAccounts(programId, { filters: [...], dataSlice: { offset: 0, length: 8 } })",
            "-> { context: { slot: 300000120 }, value: [ ... ] }",
            "// compare with getAccountInfo(addr).context.slot",
            "// use one call (getMultipleAccounts) when consistency matters"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The scan and the follow-up account read came from different slots and the data did not line up.",
          "The caller did not include dataSlice and the response was very large.",
          "The node's context slot differed from the client's cached last-slot value."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record the context slot with each response and treat older data accordingly.",
          "Use dataSlice or filters to shrink a scan and reduce the chance of large delays.",
          "Use getMultipleAccounts for a consistent snapshot of specific accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why doesn't getProgramAccounts return the same context slot as other calls?",
        "a": "getProgramAccounts scans a program's accounts at one bank slot and includes its context in the response, but because the scan is large the node may serve it from a slightly different slot than a getAccountInfo call you made before. If you correlate two queries, use the context slot each response reports rather than assuming they read the same state."
      },
      {
        "q": "Does getProgramAccounts return a context?",
        "a": "Yes, its result has context and value fields like other account methods."
      },
      {
        "q": "Why is the scan slow?",
        "a": "It reads all accounts owned by the program and serializes them."
      },
      {
        "q": "Can I filter by owner in getProgramAccounts?",
        "a": "The program id is the owner; filters apply to the account data."
      }
    ],
    "links": [
      {
        "h": "/errors/node-is-behind.html",
        "t": "Node is behind",
        "d": "What the -32005 node is behind error says about your endpoint."
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
        "d": "base64+zstd against jsonParsed on getAccountInfo"
      },
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "Why does my Solana RPC return “getProgramAccounts is disabled”?",
        "d": "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of…"
      }
    ]
  },
  {
    "slug": "solana-rpc-getslot-is-not-getblockheight",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RPC & Nodes",
    "question": "What is the difference between getSlot and getBlockHeight?",
    "shortQ": "getSlot returns the current slot number including slots where no block was produced, while getBlockHeight counts only the slots that actually produced a block, which is why block height is lower than slot. Blockhash expiry is defined against block height, not slot, so lastValidBlockHeight comparisons must use getBlockHeight.",
    "title": "Solana getSlot vs getBlockHeight | AutoCat",
    "desc": "getSlot returns the current slot number including slots where no block was produced, while getBlockHeight counts only the slots that actually produced a block, which is why block height is lower than…",
    "keywords": "solana rpc getslot is not, solana · rpc & nodes, what is the difference between getslot and getblockheight",
    "lede": "Slots are time units that can be skipped; block height only advances when a block lands.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "getSlot returns the current slot number including slots where no block was produced, while getBlockHeight counts only the slots that actually produced a block, which is why block height is lower than slot."
      },
      {
        "b": "Common trigger.",
        "t": "The expiry was checked against getSlot, which is larger than the block height and looked expired early."
      },
      {
        "b": "What fixes it.",
        "t": "Use getBlockHeight for blockhash expiry checks."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or route works",
        "p": [
          "Slots are time units that can be skipped; block height only advances when a block lands."
        ],
        "code": {
          "lines": [
            "getSlot()        -> 300000500",
            "getBlockHeight() -> 299412000   (lower: slots were skipped)",
            "// blockhash expiry check uses block height",
            "if (blockHeight > lastValidBlockHeight) -> expired"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The expiry was checked against getSlot, which is larger than the block height and looked expired early.",
          "A skipped slot was treated as a missing block by a history indexer.",
          "The two numbers were compared with each other as if they were the same unit."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use getBlockHeight for blockhash expiry checks.",
          "Use getSlot for subscription and leader timing.",
          "Remember skipped slots explain the gap between slot and block height."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between getSlot and getBlockHeight?",
        "a": "getSlot returns the current slot number including slots where no block was produced, while getBlockHeight counts only the slots that actually produced a block, which is why block height is lower than slot. Blockhash expiry is defined against block height, not slot, so lastValidBlockHeight comparisons must use getBlockHeight."
      },
      {
        "q": "Why can slots be skipped?",
        "a": "A leader can fail to produce a block, so the slot passes without a block."
      },
      {
        "q": "Which one does getLatestBlockhash relate to?",
        "a": "Its lastValidBlockHeight is a block height, to compare with getBlockHeight."
      },
      {
        "q": "Does getBlock accept skipped slots?",
        "a": "No, getBlocks lists only slots with blocks; a skipped slot returns null or an error."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or…"
      }
    ]
  }
];
