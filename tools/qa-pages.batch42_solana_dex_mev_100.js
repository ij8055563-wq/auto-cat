#!/usr/bin/env node
/* =====================================================================
   Batch 42 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-jupiter-swap-api-dynamic-slippage-report",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What is dynamicSlippageReport in the Jupiter quote API?",
    "shortQ": "With dynamicSlippage=true Jupiter computes a slippage tolerance for the quote instead of using your fixed slippageBps, based on the route's liquidity and volatility. The quote's dynamicSlippageReport carries the suggested slippageBps and the ratio it was derived from; pass that number back into /swap so the trade still fills when the price moves slightly.",
    "title": "Jupiter dynamicSlippageReport: Dynamic Slippage Explained | AutoCat",
    "desc": "With dynamicSlippage=true Jupiter computes a slippage tolerance for the quote instead of using your fixed slippageBps, based on the route's liquidity and volatility.",
    "keywords": "solana jupiter swap api dynamic, jupiter · api, what is dynamicslippagereport in the jupiter quote api",
    "lede": "A tight fixed slippage protects against bad fills but fails on volatile memecoins; Jupiter's dynamic value trades a small tolerance for a higher fill rate.",
    "short": [
      {
        "b": "The short answer.",
        "t": "With dynamicSlippage=true Jupiter computes a slippage tolerance for the quote instead of using your fixed slippageBps, based on the route's liquidity and volatility."
      },
      {
        "b": "Most common cause.",
        "t": "A fixed 50 bps slippage on a volatile token makes /swap fail with a slippage error while the pool moved."
      },
      {
        "b": "The fix.",
        "t": "Request the quote with dynamicSlippage=true and send the same quoteResponse to /swap."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "A tight fixed slippage protects against bad fills but fails on volatile memecoins; Jupiter's dynamic value trades a small tolerance for a higher fill rate."
        ],
        "code": {
          "lines": [
            "GET /quote?inputMint=...&outputMint=...&amount=...&dynamicSlippage=true",
            "// response includes",
            "\"dynamicSlippageReport\": { \"slippageBps\": 120, \"otherAmountThreshold\": \"...\" }",
            "",
            "// then",
            "POST /swap { quoteResponse, dynamicSlippage: true }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A fixed 50 bps slippage on a volatile token makes /swap fail with a slippage error while the pool moved.",
          "The dynamic value is larger than the user expects and is not shown in the confirm screen.",
          "The report is read from a cached quote that no longer matches the latest block."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Request the quote with dynamicSlippage=true and send the same quoteResponse to /swap.",
          "Display the suggested slippage to the user so a larger tolerance is visible before signing.",
          "Re-quote right before the swap so the report matches current liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is dynamicSlippageReport in the Jupiter quote API?",
        "a": "With dynamicSlippage=true Jupiter computes a slippage tolerance for the quote instead of using your fixed slippageBps, based on the route's liquidity and volatility. The quote's dynamicSlippageReport carries the suggested slippageBps and the ratio it was derived from; pass that number back into /swap so the trade still fills when the price moves slightly."
      },
      {
        "q": "Does dynamic slippage remove price impact?",
        "a": "No. Price impact is the pool movement your own trade causes; slippage tolerance only allows the final amount to be slightly worse than quoted."
      },
      {
        "q": "Is the report the same with Jupiter Ultra?",
        "a": "Ultra computes its own slippage inside the order flow; the report fields in /quote are specific to the quote-then-swap API."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-ultra-gasless-swap-sol.html",
        "t": "What is Jupiter Ultra, and why does it say my swap is gasless?",
        "d": "Jupiter Ultra routes a swap through market makers and bundles the network fee into the quote, so you do not pay SOL gas separately; you…"
      },
      {
        "h": "/qa/solana-jupiter-expected-output-vs-minimum-received.html",
        "t": "What is the difference between expected output and minimum received on a Jupiter swap?",
        "d": "Expected output is the quote's estimate of what the swap returns at current prices, and minimum received is that number minus your slippage…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-instructions-endpoint-manual-build",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How do I use Jupiter's /swap-instructions endpoint?",
    "shortQ": "POST /swap-instructions returns the swap as separate instructions (setupInstructions, swapInstruction, cleanupInstruction) plus addressLookupTableAddresses instead of a serialized transaction. You assemble them into a VersionedTransaction yourself so you can add your own instructions, such as a Jito tip transfer, a fee transfer or a token account creation, in the same transaction.",
    "title": "Jupiter swap-instructions: Build the Swap Transaction Yourself | AutoCat",
    "desc": "POST /swap-instructions returns the swap as separate instructions (setupInstructions, swapInstruction, cleanupInstruction) plus addressLookupTableAddresses instead of a serialized transaction.",
    "keywords": "solana jupiter swap instructions endpoint, jupiter · api, how do i use jupiter's /swap-instructions endpoint",
    "lede": "The standard /swap returns a ready-made transaction that leaves no room for extra instructions; the instruction endpoint exposes the pieces for custom composition.",
    "short": [
      {
        "b": "The short answer.",
        "t": "POST /swap-instructions returns the swap as separate instructions (setupInstructions, swapInstruction, cleanupInstruction) plus addressLookupTableAddresses instead of a serialized transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The swapInstruction is sent without its setupInstructions, so token accounts or wrapped SOL are missing."
      },
      {
        "b": "The fix.",
        "t": "Include setupInstructions before the swap, cleanupInstruction after it, and your own instructions at the end."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The standard /swap returns a ready-made transaction that leaves no room for extra instructions; the instruction endpoint exposes the pieces for custom composition."
        ],
        "code": {
          "lines": [
            "POST /swap-instructions { quoteResponse, userPublicKey, wrapAndUnwrapSol: true }",
            "// response: setupInstructions[], swapInstruction, cleanupInstruction, addressLookupTableAddresses[]",
            "",
            "const tx = new TransactionMessage({ payerKey, recentBlockhash, instructions: [...setup, swap, cleanup, tip] })",
            "  .compileToV0Message(luts);"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The swapInstruction is sent without its setupInstructions, so token accounts or wrapped SOL are missing.",
          "Lookup table addresses are ignored and the transaction is too large to serialize.",
          "Extra instructions are inserted after cleanup, and they read state the cleanup already changed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include setupInstructions before the swap, cleanupInstruction after it, and your own instructions at the end.",
          "Fetch each lookup table address and pass them to compileToV0Message.",
          "Simulate the assembled transaction before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use Jupiter's /swap-instructions endpoint?",
        "a": "POST /swap-instructions returns the swap as separate instructions (setupInstructions, swapInstruction, cleanupInstruction) plus addressLookupTableAddresses instead of a serialized transaction. You assemble them into a VersionedTransaction yourself so you can add your own instructions, such as a Jito tip transfer, a fee transfer or a token account creation, in the same transaction."
      },
      {
        "q": "When should I use /swap-instructions instead of /swap?",
        "a": "Use it when you need to add instructions to the same transaction, for example a tip transfer or a program call after the swap."
      },
      {
        "q": "What if the transaction is too large?",
        "a": "Use the lookup tables, request a route with fewer hops (restrictIntermediateTokens or onlyDirectRoutes) or lower maxAccounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-split-route-multiple-pools.html",
        "t": "Why does Jupiter split my swap across several pools instead of using one?",
        "d": "Jupiter splits a swap across several pools because no single pool can fill a large order at the best price: it compares routes across…"
      },
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-wrapandunwrapsol-false",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What does wrapAndUnwrapSol: false do in Jupiter swaps?",
    "shortQ": "By default Jupiter's /swap adds instructions to wrap your SOL into wrapped SOL before the swap and unwrap the remainder afterwards (wrapAndUnwrapSol: true). With wrapAndUnwrapSol: false it expects a wrapped SOL token account to already exist and hold the input, and leaves the output as wrapped SOL so your program controls the wrap and unwrap steps itself.",
    "title": "Jupiter wrapAndUnwrapSol false: Managing Wrapped SOL Yourself | AutoCat",
    "desc": "By default Jupiter's /swap adds instructions to wrap your SOL into wrapped SOL before the swap and unwrap the remainder afterwards (wrapAndUnwrapSol: true).",
    "keywords": "solana jupiter swap wrapandunwrapsol false, jupiter · api, what does wrapandunwrapsol: false do in jupiter swaps",
    "lede": "Trades that start from SOL need a wrapped SOL input account; the flag decides whether Jupiter inserts the wrap/unwrap instructions into the transaction it returns.",
    "short": [
      {
        "b": "The short answer.",
        "t": "By default Jupiter's /swap adds instructions to wrap your SOL into wrapped SOL before the swap and unwrap the remainder afterwards (wrapAndUnwrapSol: true)."
      },
      {
        "b": "Most common cause.",
        "t": "wrapAndUnwrapSol: false is sent but the user has no wrapped SOL account with enough balance, so the swap fails with insufficient funds."
      },
      {
        "b": "The fix.",
        "t": "Keep wrapAndUnwrapSol true unless you need to compose instructions yourself."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Trades that start from SOL need a wrapped SOL input account; the flag decides whether Jupiter inserts the wrap/unwrap instructions into the transaction it returns."
        ],
        "code": {
          "lines": [
            "// default: wrapAndUnwrapSol: true",
            "POST /swap { quoteResponse, userPublicKey, wrapAndUnwrapSol: true }",
            "",
            "// false: create wSOL ATA + transfer + syncNative yourself",
            "// and unwrap with closeAccount when you want SOL back"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "wrapAndUnwrapSol: false is sent but the user has no wrapped SOL account with enough balance, so the swap fails with insufficient funds.",
          "The output stays as wrapped SOL and the user thinks the swap did not arrive.",
          "A transaction already wrapping SOL adds a second wrap instruction and pays extra rent."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep wrapAndUnwrapSol true unless you need to compose instructions yourself.",
          "When false, create the wSOL account, transfer lamports and syncNative before the swap, and close the account to unwrap afterwards.",
          "Read the destination token account's mint to confirm whether you received SOL or wrapped SOL."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does wrapAndUnwrapSol: false do in Jupiter swaps?",
        "a": "By default Jupiter's /swap adds instructions to wrap your SOL into wrapped SOL before the swap and unwrap the remainder afterwards (wrapAndUnwrapSol: true). With wrapAndUnwrapSol: false it expects a wrapped SOL token account to already exist and hold the input, and leaves the output as wrapped SOL so your program controls the wrap and unwrap steps itself."
      },
      {
        "q": "Does the wrapped SOL account cost rent?",
        "a": "Yes, the usual token account rent of about 0.00204 SOL, refunded when you close it to unwrap."
      },
      {
        "q": "Why does my output show as wSOL?",
        "a": "With wrapAndUnwrapSol false Jupiter does not add the unwrap instruction, so the output stays wrapped until you close the account."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-expected-output-vs-minimum-received.html",
        "t": "What is the difference between expected output and minimum received on a Jupiter swap?",
        "d": "Expected output is the quote's estimate of what the swap returns at current prices, and minimum received is that number minus your slippage…"
      },
      {
        "h": "/qa/solana-jupiter-api-429-rate-limit.html",
        "t": "Why is the Jupiter API returning 429 Too Many Requests?",
        "d": "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-maxaccounts-param",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How does the maxAccounts parameter in Jupiter swaps work?",
    "shortQ": "maxAccounts caps the number of accounts a Jupiter route may touch. Fewer accounts make the transaction smaller and cheaper to compute, at the cost of a slightly worse price because the router can use fewer pools. It is useful for swaps that must include extra instructions, such as a tip or a program call, and still fit inside the 1,232-byte transaction limit.",
    "title": "Jupiter maxAccounts: Smaller Swap Transactions | AutoCat",
    "desc": "maxAccounts caps the number of accounts a Jupiter route may touch. Fewer accounts make the transaction smaller and cheaper to compute, at the cost of a slightly worse price because the router can use…",
    "keywords": "solana jupiter swap maxaccounts param, jupiter · api, how does the maxaccounts parameter in jupiter swaps work",
    "lede": "Each hop and each pool's accounts add to the message; the router balances route quality against the account count you allow.",
    "short": [
      {
        "b": "The short answer.",
        "t": "maxAccounts caps the number of accounts a Jupiter route may touch."
      },
      {
        "b": "Most common cause.",
        "t": "maxAccounts is set very low and the route loses direct pools, giving a noticeably worse quote."
      },
      {
        "b": "The fix.",
        "t": "Set maxAccounts to fit the extra instructions you plan to add, then check the quote difference."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Each hop and each pool's accounts add to the message; the router balances route quality against the account count you allow."
        ],
        "code": {
          "lines": [
            "POST /quote { inputMint, outputMint, amount, maxAccounts: 32 }",
            "",
            "// default router may use more accounts for a better route",
            "// fewer accounts -> simpler route, smaller tx, less compute"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "maxAccounts is set very low and the route loses direct pools, giving a noticeably worse quote.",
          "The transaction still exceeds the size limit because extra instructions were added after the quote.",
          "A cached quote built with a different maxAccounts is compared unfairly in the UI."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set maxAccounts to fit the extra instructions you plan to add, then check the quote difference.",
          "Compare quotes with and without the limit and show the user the cost of a simpler route.",
          "Use address lookup tables from the swap response to pack more accounts into the same size."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the maxAccounts parameter in Jupiter swaps work?",
        "a": "maxAccounts caps the number of accounts a Jupiter route may touch. Fewer accounts make the transaction smaller and cheaper to compute, at the cost of a slightly worse price because the router can use fewer pools. It is useful for swaps that must include extra instructions, such as a tip or a program call, and still fit inside the 1,232-byte transaction limit."
      },
      {
        "q": "Is maxAccounts the same as the CU limit?",
        "a": "No. It limits how many accounts the route includes; compute units depend on the instructions the route runs."
      },
      {
        "q": "Does a smaller route always mean fewer compute units?",
        "a": "Usually yes because fewer pools are touched, but the exact cost comes from simulateTransaction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-expected-output-vs-minimum-received.html",
        "t": "What is the difference between expected output and minimum received on a Jupiter swap?",
        "d": "Expected output is the quote's estimate of what the swap returns at current prices, and minimum received is that number minus your slippage…"
      },
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-destinationtokenaccount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How do I send Jupiter swap output to a specific token account?",
    "shortQ": "The /swap request accepts destinationTokenAccount to send the output to a token account you name instead of the user's associated token account for that mint. The account must already exist and be owned by the user's wallet (or the fee payer), because the swap does not create it; it is used for treasury accounts, program-owned vaults or splitting outputs in one transaction.",
    "title": "Jupiter destinationTokenAccount: Send Output to Another Account | AutoCat",
    "desc": "The /swap request accepts destinationTokenAccount to send the output to a token account you name instead of the user's associated token account for that mint.",
    "keywords": "solana jupiter swap destinationtokenaccount, jupiter · api, how do i send jupiter swap output to a specific token account",
    "lede": "By default the router derives the destination as the associated token account of userPublicKey; an explicit destination overrides that derivation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The /swap request accepts destinationTokenAccount to send the output to a token account you name instead of the user's associated token account for that mint."
      },
      {
        "b": "Most common cause.",
        "t": "The destination account does not exist yet and the swap fails because the router does not create it."
      },
      {
        "b": "The fix.",
        "t": "Create and initialize the destination token account before the swap."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "By default the router derives the destination as the associated token account of userPublicKey; an explicit destination overrides that derivation."
        ],
        "code": {
          "lines": [
            "POST /swap {",
            "  quoteResponse,",
            "  userPublicKey,",
            "  destinationTokenAccount: \"<existing token account>\",",
            "  wrapAndUnwrapSol: true",
            "}"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The destination account does not exist yet and the swap fails because the router does not create it.",
          "The destination is owned by another wallet than userPublicKey and the swap instruction cannot credit it.",
          "The destination token account's mint does not match the quote's output mint.",
          "The source and destination are the same when swapping a token to itself, confusing balances."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Create and initialize the destination token account before the swap.",
          "Check the account's mint, owner and state with getAccountInfo jsonParsed.",
          "Leave destinationTokenAccount unset for normal wallet swaps so Jupiter uses the user's ATA."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send Jupiter swap output to a specific token account?",
        "a": "The /swap request accepts destinationTokenAccount to send the output to a token account you name instead of the user's associated token account for that mint. The account must already exist and be owned by the user's wallet (or the fee payer), because the swap does not create it; it is used for treasury accounts, program-owned vaults or splitting outputs in one transaction."
      },
      {
        "q": "Must the destination belong to userPublicKey?",
        "a": "The swap signs with userPublicKey, so the destination normally must belong to that owner or be writable by the program path the router accepts."
      },
      {
        "q": "Can I swap directly into a PDA-owned vault?",
        "a": "Not by default; the router cannot credit an account it cannot verify, so programs use swap-instructions and their own transfer instead."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-perps-liquidation-price.html",
        "t": "How does Jupiter Perps calculate liquidation price and keep my position safe?",
        "d": "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which…"
      },
      {
        "h": "/qa/solana-jupiter-perps-collateral-request-pending.html",
        "t": "Why is my Jupiter Perps deposit or withdrawal request still pending or cancelled?",
        "d": "Jupiter Perps does not change a position or move pool liquidity in the same transaction the user signs; it records a request account and a…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-compute-unit-price-micro-lamports",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What does computeUnitPriceMicroLamports do in Jupiter swaps?",
    "shortQ": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in micro-lamports per compute unit. Your total priority fee is ceil(price × compute unit limit / 1,000,000), and the limit is set by Jupiter too (or by computeUnitLimitMicroLamports in the same request), so leaving it on auto lets Jupiter pick from its recent data.",
    "title": "Jupiter computeUnitPriceMicroLamports: Setting Priority Fee | AutoCat",
    "desc": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in micro-lamports per compute unit.",
    "keywords": "solana jupiter swap compute unit, jupiter · api, what does computeunitpricemicrolamports do in jupiter swaps",
    "lede": "The router knows the compute the swap needs and writes both ComputeBudget instructions; the price you pass becomes the priority fee the transaction pays.",
    "short": [
      {
        "b": "The short answer.",
        "t": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in micro-lamports per compute unit."
      },
      {
        "b": "Most common cause.",
        "t": "The value is given in lamports per CU instead of micro-lamports and the fee is a million times too small or too large."
      },
      {
        "b": "The fix.",
        "t": "Read getRecentPrioritizationFees or let Jupiter use auto, then set a price only when congestion demands it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The router knows the compute the swap needs and writes both ComputeBudget instructions; the price you pass becomes the priority fee the transaction pays."
        ],
        "code": {
          "lines": [
            "POST /swap {",
            "  quoteResponse, userPublicKey,",
            "  computeUnitPriceMicroLamports: 100000,",
            "  // priority fee = limit * 100000 / 1_000_000",
            "}"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The value is given in lamports per CU instead of micro-lamports and the fee is a million times too small or too large.",
          "A very high price is sent on every swap during normal traffic and overpays.",
          "The caller adds a second setComputeUnitPrice instruction and one of the values is ignored."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read getRecentPrioritizationFees or let Jupiter use auto, then set a price only when congestion demands it.",
          "Show the resulting fee in lamports before the user signs.",
          "Do not add your own ComputeBudget price when the API response already includes one."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does computeUnitPriceMicroLamports do in Jupiter swaps?",
        "a": "computeUnitPriceMicroLamports tells Jupiter's /swap to add a ComputeBudget setComputeUnitPrice instruction with that price in micro-lamports per compute unit. Your total priority fee is ceil(price × compute unit limit / 1,000,000), and the limit is set by Jupiter too (or by computeUnitLimitMicroLamports in the same request), so leaving it on auto lets Jupiter pick from its recent data."
      },
      {
        "q": "Is microLamports the same as lamports?",
        "a": "No. One lamport is 1,000,000 micro-lamports; the price is per compute unit, so the final fee is scaled by the CU limit."
      },
      {
        "q": "What is 'auto'?",
        "a": "Passing auto lets Jupiter choose the price from recent fee data; the string is allowed where a number is expected."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-perps-liquidation-price.html",
        "t": "How does Jupiter Perps calculate liquidation price and keep my position safe?",
        "d": "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which…"
      },
      {
        "h": "/qa/solana-jupiter-perps-borrow-fee-funding.html",
        "t": "How does the Jupiter Perps borrow fee (funding) work, and why is my position losing value while the price is flat?",
        "d": "Jupiter Perps charges an hourly borrow fee on the position's notional size, paid to the liquidity pool; even when the price does not move,…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-jito-tip-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How do I add a Jito tip to a Jupiter swap transaction?",
    "shortQ": "Jupiter's /swap returns a finished transaction, so to send the swap as a Jito bundle you use /swap-instructions, assemble the swap yourself and append a SystemProgram.transfer of the tip lamports to one of Jito's tip accounts. Send the completed transaction with Jito's sendBundle instead of sendTransaction; the tip must be in the same transaction as the swap or the bundle pays nothing.",
    "title": "Jupiter Swap with Jito Tip: Compose with swap-instructions | AutoCat",
    "desc": "Jupiter's /swap returns a finished transaction, so to send the swap as a Jito bundle you use /swap-instructions, assemble the swap yourself and append a SystemProgram.transfer of the tip lamports to…",
    "keywords": "solana jupiter swap jito tip, jupiter · api, how do i add a jito tip to a jupiter swap transaction",
    "lede": "Jito bundles are a list of transactions for one slot; the tip transfer inside the bundle is how searchers pay the validator, and it is separate from the priority fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter's /swap returns a finished transaction, so to send the swap as a Jito bundle you use /swap-instructions, assemble the swap yourself and append a SystemProgram.transfer of the tip lamports to one of Jito's tip accounts."
      },
      {
        "b": "Most common cause.",
        "t": "The Jito tip is added to a transaction sent with the normal sendTransaction RPC, so it pays the tip account but gets no bundle ordering."
      },
      {
        "b": "The fix.",
        "t": "Use /swap-instructions to get the pieces, add the tip transfer instruction, sign and submit via Jito's block engine."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Jito bundles are a list of transactions for one slot; the tip transfer inside the bundle is how searchers pay the validator, and it is separate from the priority fee."
        ],
        "code": {
          "lines": [
            "const tipIx = SystemProgram.transfer({",
            "  fromPubkey: user,",
            "  toPubkey: new PublicKey(jitoTipAccounts[0]),",
            "  lamports: tipLamports,",
            "});",
            "const tx = assemble([...setup, swap, ...cleanup, tipIx]);",
            "await jito.sendBundle([[signedTx]]);"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The Jito tip is added to a transaction sent with the normal sendTransaction RPC, so it pays the tip account but gets no bundle ordering.",
          "The tip account is not one of Jito's current tip accounts and the validator ignores it.",
          "The tip transfer is left out of the bundle transaction while the bundle still includes other instructions."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use /swap-instructions to get the pieces, add the tip transfer instruction, sign and submit via Jito's block engine.",
          "Fetch the tip account list from Jito's getTipAccounts endpoint before building the transaction.",
          "Check the bundle status with getInflightBundleStatuses after sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add a Jito tip to a Jupiter swap transaction?",
        "a": "Jupiter's /swap returns a finished transaction, so to send the swap as a Jito bundle you use /swap-instructions, assemble the swap yourself and append a SystemProgram.transfer of the tip lamports to one of Jito's tip accounts. Send the completed transaction with Jito's sendBundle instead of sendTransaction; the tip must be in the same transaction as the swap or the bundle pays nothing."
      },
      {
        "q": "Is a Jito tip a replacement for the priority fee?",
        "a": "No. The priority fee is paid to the cluster through the transaction fee; the Jito tip is paid to the block builder for inclusion."
      },
      {
        "q": "Can I send a normal swap and a tip in two transactions?",
        "a": "A bundle can include several transactions, but the tip must be inside the bundle; a separate tip transaction can be bundled with the swap."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-api-429-rate-limit.html",
        "t": "Why is the Jupiter API returning 429 Too Many Requests?",
        "d": "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP…"
      },
      {
        "h": "/qa/solana-jupiter-split-route-multiple-pools.html",
        "t": "Why does Jupiter split my swap across several pools instead of using one?",
        "d": "Jupiter splits a swap across several pools because no single pool can fill a large order at the best price: it compares routes across…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-token-api-v2-search",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How do I search tokens with the Jupiter Token API v2?",
    "shortQ": "Jupiter's Token API v2 exposes a search endpoint that returns token metadata by symbol, name or mint address, with fields such as mint, symbol, decimals, name, logoURI and verification tags. Use the exact mint from the search result rather than picking by symbol, because many tokens share a ticker and the API sorts by its own relevance or verification rules.",
    "title": "Jupiter Token API v2 Search: Find a Mint by Symbol or Name | AutoCat",
    "desc": "Jupiter's Token API v2 exposes a search endpoint that returns token metadata by symbol, name or mint address, with fields such as mint, symbol, decimals, name, logoURI and verification tags.",
    "keywords": "solana jupiter token api v2, jupiter · api, how do i search tokens with the jupiter token api v2",
    "lede": "Token metadata is keyed by mint address; names and symbols are not unique, so the search is a discovery step and the mint is the identity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter's Token API v2 exposes a search endpoint that returns token metadata by symbol, name or mint address, with fields such as mint, symbol, decimals, name, logoURI and verification tags."
      },
      {
        "b": "Most common cause.",
        "t": "The app takes the first search result for a symbol and picks an impostor token with the same ticker."
      },
      {
        "b": "The fix.",
        "t": "Use the mint from the result's id field for quotes and swaps."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Token metadata is keyed by mint address; names and symbols are not unique, so the search is a discovery step and the mint is the identity."
        ],
        "code": {
          "lines": [
            "GET /tokens/v2/search?query=bonk  (lite-api.jup.ag)",
            "// [{ \"id\": \"<mint>\", \"symbol\": \"Bonk\", \"name\": \"Bonk\", \"decimals\": 5, ... }]",
            "",
            "// always use result.id as the mint for quotes"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The app takes the first search result for a symbol and picks an impostor token with the same ticker.",
          "The mint field is read as 'address' instead of 'id' and the quote gets an empty mint.",
          "A token is hidden from search by its verification tags and the app treats it as nonexistent."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the mint from the result's id field for quotes and swaps.",
          "Show the mint address and verification tags in the token picker so users can distinguish lookalikes.",
          "Search by the full mint address when you already know it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I search tokens with the Jupiter Token API v2?",
        "a": "Jupiter's Token API v2 exposes a search endpoint that returns token metadata by symbol, name or mint address, with fields such as mint, symbol, decimals, name, logoURI and verification tags. Use the exact mint from the search result rather than picking by symbol, because many tokens share a ticker and the API sorts by its own relevance or verification rules."
      },
      {
        "q": "Does Jupiter's token list guarantee a token is safe?",
        "a": "No. It is metadata and verification tags, not an audit; check mint and freeze authority and liquidity separately."
      },
      {
        "q": "Is the search endpoint rate-limited?",
        "a": "Yes, the free lite API has rate limits; cache results and add retry with backoff."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-exact-out-swap.html",
        "t": "What is an exact-out swap on Jupiter, and when should I use it?",
        "d": "An exact-out swap asks Jupiter for a precise output amount — you specify how many tokens you want to receive and the quote sets a maximum…"
      },
      {
        "h": "/qa/solana-jupiter-dca-order-skipped.html",
        "t": "Why was my Jupiter DCA order skipped or not executed?",
        "d": "A Jupiter DCA cycle is skipped when the wallet lacks the input token at that moment, the order's price range excludes the current price, or…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-price-api-showextrainfo",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What does showExtraInfo add to the Jupiter Price API v3?",
    "shortQ": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence or liquidity information. The extra fields help a UI judge how fresh and liquid a price is, while the plain call is lighter and enough for simple portfolio displays.",
    "title": "Jupiter Price API v3: showExtraInfo Fields Explained | AutoCat",
    "desc": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence or liquidity information.",
    "keywords": "solana jupiter price api showextrainfo, jupiter · api, what does showextrainfo add to the jupiter price api v3",
    "lede": "The price is derived from Jupiter's routing data across pools; extra info exposes the metadata behind that single number.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence or liquidity information."
      },
      {
        "b": "Most common cause.",
        "t": "A token with no route has no price entry and the code treats the missing key as zero."
      },
      {
        "b": "The fix.",
        "t": "Handle missing mints explicitly instead of defaulting the price to zero."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The price is derived from Jupiter's routing data across pools; extra info exposes the metadata behind that single number."
        ],
        "code": {
          "lines": [
            "GET /price/v3?ids=<mint1>,<mint2>&showExtraInfo=true  (lite-api.jup.ag)",
            "// { \"<mint>\": { \"usdPrice\": 1.02, ...extra fields } }",
            "",
            "// batch many ids in one call, cache for a few seconds"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A token with no route has no price entry and the code treats the missing key as zero.",
          "Prices are cached in the UI for minutes and shown as live in a fast market.",
          "Too many mint ids in one request hit the rate limit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Handle missing mints explicitly instead of defaulting the price to zero.",
          "Cache prices for a few seconds and display the timestamp from the response.",
          "Batch mints into one call and use backoff on 429 responses."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does showExtraInfo add to the Jupiter Price API v3?",
        "a": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence or liquidity information. The extra fields help a UI judge how fresh and liquid a price is, while the plain call is lighter and enough for simple portfolio displays."
      },
      {
        "q": "How is the price derived?",
        "a": "It comes from Jupiter's aggregated routing/pool data, not from a single exchange order book."
      },
      {
        "q": "Can I get historical prices here?",
        "a": "No. The Price API is a current price lookup; historical candles come from other data providers."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-expected-output-vs-minimum-received.html",
        "t": "What is the difference between expected output and minimum received on a Jupiter swap?",
        "d": "Expected output is the quote's estimate of what the swap returns at current prices, and minimum received is that number minus your slippage…"
      },
      {
        "h": "/qa/solana-jupiter-route-plan-read.html",
        "t": "How do I read the routePlan in a Jupiter quote response?",
        "d": "routePlan is an ordered array of legs: each entry has swapInfo with the AMM label, ammKey, input and output mints, raw inAmount and…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swapresponse-base64-versioned-tx",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How do I decode and sign the Jupiter swapTransaction?",
    "shortQ": "The /swap response's swapTransaction field is a base64-encoded serialized VersionedTransaction (message v0 with lookup tables). Decode it with Buffer.from(swapTransaction, \"base64\") and VersionedTransaction.deserialize, then sign with the user's wallet (signTransaction or the Wallet Adapter) and send the raw bytes with sendRawTransaction; do not parse it as a legacy Transaction.",
    "title": "Jupiter swapTransaction: Decode Base64 VersionedTransaction | AutoCat",
    "desc": "The /swap response's swapTransaction field is a base64-encoded serialized VersionedTransaction (message v0 with lookup tables).",
    "keywords": "solana jupiter swapresponse base64 versioned, jupiter · api, how do i decode and sign the jupiter swaptransaction",
    "lede": "The router returns a v0 message with address lookup tables to fit the route in the size limit; only VersionedTransaction can deserialize it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The /swap response's swapTransaction field is a base64-encoded serialized VersionedTransaction (message v0 with lookup tables)."
      },
      {
        "b": "Most common cause.",
        "t": "The code calls Transaction.from on the bytes and throws a version error."
      },
      {
        "b": "The fix.",
        "t": "Deserialize with VersionedTransaction.deserialize and sign with the wallet's signTransaction."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The router returns a v0 message with address lookup tables to fit the route in the size limit; only VersionedTransaction can deserialize it."
        ],
        "code": {
          "lines": [
            "const { swapTransaction } = await (await fetch(url, {method:\"POST\", body})).json();",
            "const tx = VersionedTransaction.deserialize(Buffer.from(swapTransaction, \"base64\"));",
            "const signed = await wallet.signTransaction(tx);",
            "const sig = await connection.sendRawTransaction(signed.serialize());"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The code calls Transaction.from on the bytes and throws a version error.",
          "The transaction is signed before setting blockhash or fee payer; the API already set both, so do not modify the message afterward.",
          "The signed bytes are re-encoded with base64 instead of raw Uint8Array for sendRawTransaction."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Deserialize with VersionedTransaction.deserialize and sign with the wallet's signTransaction.",
          "Do not alter the message after Jupiter builds it; a changed message invalidates the signature.",
          "Send signed.serialize() with sendRawTransaction and then confirm with the signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode and sign the Jupiter swapTransaction?",
        "a": "The /swap response's swapTransaction field is a base64-encoded serialized VersionedTransaction (message v0 with lookup tables). Decode it with Buffer.from(swapTransaction, \"base64\") and VersionedTransaction.deserialize, then sign with the user's wallet (signTransaction or the Wallet Adapter) and send the raw bytes with sendRawTransaction; do not parse it as a legacy Transaction."
      },
      {
        "q": "Why is the transaction not a legacy Transaction?",
        "a": "Jupiter uses versioned transactions to reference lookup tables and keep the route within the 1,232-byte limit."
      },
      {
        "q": "Can I simulate it before signing?",
        "a": "Yes: connection.simulateTransaction accepts a VersionedTransaction; sigVerify false lets you test with an unsigned one."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-priority-fee-auto-setting.html",
        "t": "How does Jupiter choose the priority fee for a swap, and what does the auto setting do?",
        "d": "In auto mode Jupiter simulates the swap to set the compute unit limit, then prices the priority fee from recent network fees or a chosen…"
      },
      {
        "h": "/qa/solana-jupiter-exact-out-swap.html",
        "t": "What is an exact-out swap on Jupiter, and when should I use it?",
        "d": "An exact-out swap asks Jupiter for a precise output amount — you specify how many tokens you want to receive and the quote sets a maximum…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-quote-routeplan-feeamount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What is feeAmount in each Jupiter routePlan leg?",
    "shortQ": "In a Jupiter quote each leg of routePlan has swapInfo with amountIn, amountOut, feeAmount and feeMint. feeAmount is the swap fee charged by that pool (the AMM's LP/protocol fee) taken from the amount moving through the leg; it is not Jupiter's platform fee and not the network priority fee. Summing the leg fees in USD gives the trading cost of the route.",
    "title": "Jupiter routePlan feeAmount: Fee per Hop and Where It Goes | AutoCat",
    "desc": "In a Jupiter quote each leg of routePlan has swapInfo with amountIn, amountOut, feeAmount and feeMint.",
    "keywords": "solana jupiter quote routeplan feeamount, jupiter · api, what is feeamount in each jupiter routeplan leg",
    "lede": "Every pool on the route takes its own fee from the swap; the router records the fee per leg so the total cost is visible before the trade.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a Jupiter quote each leg of routePlan has swapInfo with amountIn, amountOut, feeAmount and feeMint."
      },
      {
        "b": "Most common cause.",
        "t": "feeAmount is treated as Jupiter's fee or as a network fee and the cost breakdown in the UI is wrong."
      },
      {
        "b": "The fix.",
        "t": "Convert each leg's feeAmount using its feeMint price before adding them up."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Every pool on the route takes its own fee from the swap; the router records the fee per leg so the total cost is visible before the trade."
        ],
        "code": {
          "lines": [
            "\"routePlan\": [{",
            "  \"swapInfo\": {",
            "    \"ammKey\": \"...\", \"label\": \"Raydium CLMM\",",
            "    \"amountIn\": \"1000000000\", \"amountOut\": \"...\", \"feeAmount\": \"2500000\", \"feeMint\": \"...\"",
            "  }, \"percent\": 100",
            "}]"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "feeAmount is treated as Jupiter's fee or as a network fee and the cost breakdown in the UI is wrong.",
          "Fees on multi-hop routes are compared in token units of different mints instead of converting each to USD.",
          "The fee is read from a quote for a different amount than the one swapped."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert each leg's feeAmount using its feeMint price before adding them up.",
          "Show trading fee, price impact and network fee separately in the quote screen.",
          "Re-quote right before signing so fee amounts match the current pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is feeAmount in each Jupiter routePlan leg?",
        "a": "In a Jupiter quote each leg of routePlan has swapInfo with amountIn, amountOut, feeAmount and feeMint. feeAmount is the swap fee charged by that pool (the AMM's LP/protocol fee) taken from the amount moving through the leg; it is not Jupiter's platform fee and not the network priority fee. Summing the leg fees in USD gives the trading cost of the route."
      },
      {
        "q": "Is Jupiter's platform fee in feeAmount?",
        "a": "No. A platform fee is set separately with platformFeeBps and appears as a transfer to the fee account, not in the pool feeAmount."
      },
      {
        "q": "Which leg has the biggest fee?",
        "a": "Usually the leg with the largest amountIn; sort routePlan legs by amountIn converted to USD."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-perps-borrow-fee-funding.html",
        "t": "How does the Jupiter Perps borrow fee (funding) work, and why is my position losing value while the price is flat?",
        "d": "Jupiter Perps charges an hourly borrow fee on the position's notional size, paid to the liquidity pool; even when the price does not move,…"
      },
      {
        "h": "/qa/solana-jupiter-perps-liquidation-price.html",
        "t": "How does Jupiter Perps calculate liquidation price and keep my position safe?",
        "d": "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-api-tokenledger-param",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What is the tokenLedger parameter in the Jupiter swap API?",
    "shortQ": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output amounts. Programs integrate with Jupiter by passing the ledger account so they can read how much was actually swapped; it is only needed when composing swaps with your own program, not for normal wallet trades.",
    "title": "Jupiter tokenLedger: Recording Swap Amounts On-Chain | AutoCat",
    "desc": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output amounts.",
    "keywords": "solana jupiter swap api tokenledger, jupiter · api, what is the tokenledger parameter in the jupiter swap api",
    "lede": "The router can append an instruction that writes the swap amounts into the ledger account you pass.",
    "short": [
      {
        "b": "The short answer.",
        "t": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output amounts."
      },
      {
        "b": "Most common cause.",
        "t": "The ledger account is passed but belongs to another program, so the swap fails when writing it."
      },
      {
        "b": "The fix.",
        "t": "Use tokenLedger only when your own program needs the amounts on-chain in the same transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The router can append an instruction that writes the swap amounts into the ledger account you pass."
        ],
        "code": {
          "lines": [
            "POST /swap {",
            "  quoteResponse, userPublicKey,",
            "  tokenLedger: true  // or a TokenLedger account in older flows",
            "}",
            "",
            "// then read the ledger account after confirmation"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The ledger account is passed but belongs to another program, so the swap fails when writing it.",
          "A normal swap sends tokenLedger true without a follow-up that reads it and pays extra compute.",
          "The swap is in a different transaction than the program call, so the latter reads the ledger before it is updated."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use tokenLedger only when your own program needs the amounts on-chain in the same transaction.",
          "Pass the ledger account address the router expects and create it before the swap.",
          "For ordinary UI swaps leave it out to keep the transaction smaller."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the tokenLedger parameter in the Jupiter swap API?",
        "a": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output amounts. Programs integrate with Jupiter by passing the ledger account so they can read how much was actually swapped; it is only needed when composing swaps with your own program, not for normal wallet trades."
      },
      {
        "q": "Does tokenLedger change the swap price?",
        "a": "No. It adds an account and an instruction to record amounts; the route and fee are the same."
      },
      {
        "q": "Is a TokenLedger the same as transaction metadata?",
        "a": "No. It is an on-chain account a program can read, which is why it costs rent and compute."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-price-impact-too-high.html",
        "t": "What does 'price impact too high' mean in Jupiter, and should I still swap?",
        "d": "Price impact is how much your own order moves the pool price: a big number means the pool is too thin for your trade size, so you are…"
      },
      {
        "h": "/qa/solana-jupiter-api-429-rate-limit.html",
        "t": "Why is the Jupiter API returning 429 Too Many Requests?",
        "d": "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-limit-order-expiry-time",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How does expiry work on Jupiter limit orders?",
    "shortQ": "A Jupiter limit order stays open until it is filled, cancelled or expired. When creating the order you can set an expiry time; after that time the order can no longer fill, and the maker cancels it to get back the rent and any unfilled balance. The order's funds are held in a vault owned by the order program, so cancelling returns them to the maker.",
    "title": "Jupiter Limit Order Expiry: expiredAt and Cancellation | AutoCat",
    "desc": "A Jupiter limit order stays open until it is filled, cancelled or expired. When creating the order you can set an expiry time; after that time the order can no longer fill, and the maker cancels it…",
    "keywords": "solana jupiter limit order expiry, jupiter · api, how does expiry work on jupiter limit orders",
    "lede": "The limit order program stores the maker, input/output mints, amounts, trigger price and expiry; a swapping keepers fill it when the market price crosses the trigger before expiry.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Jupiter limit order stays open until it is filled, cancelled or expired."
      },
      {
        "b": "Most common cause.",
        "t": "An expired order is left open and the maker believes the funds are lost; they are returned on cancel."
      },
      {
        "b": "The fix.",
        "t": "Cancel expired orders to recover the vault balance and rent."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The limit order program stores the maker, input/output mints, amounts, trigger price and expiry; a swapping keepers fill it when the market price crosses the trigger before expiry."
        ],
        "code": {
          "lines": [
            "// create order",
            "POST /limit-order/v2/create { inputMint, outputMint, makingAmount, takingAmount, expiredAt }",
            "",
            "// cancel after expiry",
            "POST /limit-order/v2/cancel { orderPubkey }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An expired order is left open and the maker believes the funds are lost; they are returned on cancel.",
          "The order's trigger price is set from the wrong decimal units (UI vs base units), so it never fills.",
          "The maker waits for a partial fill while the order only fills at the full amount."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Cancel expired orders to recover the vault balance and rent.",
          "Compare the order's making/taking amounts with the mints' decimals before creating it.",
          "For partial needs use multiple smaller orders or the partial fill option when offered."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does expiry work on Jupiter limit orders?",
        "a": "A Jupiter limit order stays open until it is filled, cancelled or expired. When creating the order you can set an expiry time; after that time the order can no longer fill, and the maker cancels it to get back the rent and any unfilled balance. The order's funds are held in a vault owned by the order program, so cancelling returns them to the maker."
      },
      {
        "q": "Can I cancel before expiry?",
        "a": "Yes, the maker can cancel an open order at any time; only filled amounts are gone."
      },
      {
        "q": "Does creating a limit order sign per fill?",
        "a": "No. The maker signs once at creation; keepers fill it when the price crosses, paying the network fee for the fill."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-swap-quote-expired-retry.html",
        "t": "Why does Jupiter say my swap quote expired, and what should I do?",
        "d": "A Jupiter quote is a snapshot of routes and prices that goes stale within seconds, and the transaction built from it carries a recent…"
      },
      {
        "h": "/qa/solana-jupiter-priority-fee-auto-setting.html",
        "t": "How does Jupiter choose the priority fee for a swap, and what does the auto setting do?",
        "d": "In auto mode Jupiter simulates the swap to set the compute unit limit, then prices the priority fee from recent network fees or a chosen…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-perps-jlp-pool-token",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "What is JLP in Jupiter Perps and how does it earn?",
    "shortQ": "JLP is the liquidity provider token for Jupiter Perps: traders' collateral from five assets (SOL, ETH, WBTC, USDC, USDT) sits in the pool, and JLP holders own a share of it. JLP's price is the pool's assets divided by JLP supply, so it rises from trading fees and traders' losses and falls from traders' profits; JLP is not a fixed-yield product.",
    "title": "Jupiter Perps JLP: The Liquidity Pool Token Explained | AutoCat",
    "desc": "JLP is the liquidity provider token for Jupiter Perps: traders' collateral from five assets (SOL, ETH, WBTC, USDC, USDT) sits in the pool, and JLP holders own a share of it.",
    "keywords": "solana jupiter perps jlp pool, jupiter · api, what is jlp in jupiter perps and how does it earn",
    "lede": "Perps traders trade against the pool; the pool takes the other side and JLP represents a proportional claim on its net value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "JLP is the liquidity provider token for Jupiter Perps: traders' collateral from five assets (SOL, ETH, WBTC, USDC, USDT) sits in the pool, and JLP holders own a share of it."
      },
      {
        "b": "Most common cause.",
        "t": "JLP is treated as a stable yield coin, but its price moves with the pool's profit and loss."
      },
      {
        "b": "The fix.",
        "t": "Check the pool composition and JLP price history before depositing."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Perps traders trade against the pool; the pool takes the other side and JLP represents a proportional claim on its net value."
        ],
        "code": {
          "lines": [
            "// JLP price = pool AUM / JLP supply",
            "// fees: open/close position, borrow fee, swap fee accrue to the pool",
            "",
            "// JLP acquired with any of: SOL, ETH, WBTC, USDC, USDT"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "JLP is treated as a stable yield coin, but its price moves with the pool's profit and loss.",
          "A large profitable trader reduces JLP's value the same day.",
          "Withdrawing JLP in a different asset than deposited changes exposure to that asset's weight."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool composition and JLP price history before depositing.",
          "Treat JLP as exposure to the pool's traders and assets, not a savings rate.",
          "Use the deposit/withdraw route to choose the asset mix you want out."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is JLP in Jupiter Perps and how does it earn?",
        "a": "JLP is the liquidity provider token for Jupiter Perps: traders' collateral from five assets (SOL, ETH, WBTC, USDC, USDT) sits in the pool, and JLP holders own a share of it. JLP's price is the pool's assets divided by JLP supply, so it rises from trading fees and traders' losses and falls from traders' profits; JLP is not a fixed-yield product."
      },
      {
        "q": "Is JLP redeemable at any time?",
        "a": "Withdrawal is subject to the pool's available liquidity and the cooldown or cap rules in effect."
      },
      {
        "q": "Do JLP holders earn the borrow fee?",
        "a": "Yes, borrow and trading fees accrue to the pool's assets, which raises JLP's underlying value."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-referral-fee-integration.html",
        "t": "How do I add a referral or platform fee to Jupiter swaps as an integrator?",
        "d": "Pass a fee account and a platform fee in basis points to the Jupiter swap API (platformFeeBps and feeAccount, or referralAccount and…"
      },
      {
        "h": "/qa/solana-jupiter-limit-order-place-steps.html",
        "t": "How do I place a Jupiter limit order, and how do I set the price and expiry?",
        "d": "On Jupiter choose Limit Order, connect your wallet, pick whether you are buying or selling, enter the trigger price and amount, optionally…"
      }
    ]
  },
  {
    "slug": "solana-raydium-amm-v4-pool-pda-seeds",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How is a Raydium AMM v4 pool address derived from its seeds?",
    "shortQ": "A Raydium AMM v4 pool is a PDA derived by the AMM program from seeds [amm, program id, coin mint, pc mint] with the canonical bump. From the pool address the program derives related addresses: the open orders account, the target orders account and the coin/pc vaults, so a client can verify the whole set by deriving them the same way or by reading them from the pool's state account.",
    "title": "Raydium AMM v4 Pool PDA: Deriving Pool, Vaults and Authority | AutoCat",
    "desc": "A Raydium AMM v4 pool is a PDA derived by the AMM program from seeds [amm, program id, coin mint, pc mint] with the canonical bump.",
    "keywords": "solana raydium amm v4 pool, raydium · amm, how is a raydium amm v4 pool address derived from its seeds",
    "lede": "The pool state account stores the vault and open order pubkeys; the addresses are deterministic from the two mints, which lets anyone check a pool is the canonical one for a pair.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium AMM v4 pool is a PDA derived by the AMM program from seeds [amm, program id, coin mint, pc mint] with the canonical bump."
      },
      {
        "b": "Most common cause.",
        "t": "The client treats a fake pool's address as canonical because it only compared mints, not the derived PDA."
      },
      {
        "b": "The fix.",
        "t": "Derive the pool address from the two mints and compare with the pool you are about to use."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool state account stores the vault and open order pubkeys; the addresses are deterministic from the two mints, which lets anyone check a pool is the canonical one for a pair."
        ],
        "code": {
          "lines": [
            "const [amm] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from(\"amm\"), AMM_ID.toBuffer(), coinMint.toBuffer(), pcMint.toBuffer()],",
            "  AMM_ID",
            ");",
            "// pool state at amm contains vault accounts and open_orders"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client treats a fake pool's address as canonical because it only compared mints, not the derived PDA.",
          "Coin and pc mint order is swapped, giving the other pool address.",
          "The program id used in derivation is the new AMM id rather than the v4 id."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Derive the pool address from the two mints and compare with the pool you are about to use.",
          "Read the vault and open orders pubkeys from the pool state account instead of trusting a UI list.",
          "Verify the program id of the pool account matches the Raydium AMM v4 program."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Raydium AMM v4 pool address derived from its seeds?",
        "a": "A Raydium AMM v4 pool is a PDA derived by the AMM program from seeds [amm, program id, coin mint, pc mint] with the canonical bump. From the pool address the program derives related addresses: the open orders account, the target orders account and the coin/pc vaults, so a client can verify the whole set by deriving them the same way or by reading them from the pool's state account."
      },
      {
        "q": "Does the address depend on fee tier?",
        "a": "Not for v4: one pool per mint pair with the program id, as the seed list contains no fee tier."
      },
      {
        "q": "What if both coin/pc orderings exist?",
        "a": "v4 derives one canonical pool per ordered pair; the program uses its own ordering and the client must match it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-clmm-fee-tier-how-to-pick.html",
        "t": "How do I choose a fee tier for a Raydium CLMM pool?",
        "d": "Pick the fee tier by the pair's volatility and volume: low tiers (around 0.01–0.05%) suit stable or correlated pairs where trades are large…"
      },
      {
        "h": "/qa/solana-raydium-launchlab-bonding-curve.html",
        "t": "What is Raydium LaunchLab, and how does its bonding curve differ from pump.fun's?",
        "d": "Raydium LaunchLab is Raydium's bonding-curve launch program (LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj): multiple launchpads run platform…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-tick-array-initialization",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How and when are Raydium CLMM tick arrays initialized?",
    "shortQ": "Raydium CLMM stores price ticks in tick arrays, each covering a range of ticks set by tick spacing. A tick array must be initialized before a position or swap can use it: opening a position at a tick whose array does not exist fails until InitTickArray creates that PDA (seeds include the pool state and the array's start tick index). The pool reserves a few arrays around the current price, so a far range needs more arrays initialized.",
    "title": "Raydium CLMM Tick Arrays: initTickArray and Range Bounds | AutoCat",
    "desc": "Raydium CLMM stores price ticks in tick arrays, each covering a range of ticks set by tick spacing.",
    "keywords": "solana raydium clmm tick array, raydium · amm, how and when are raydium clmm tick arrays initialized",
    "lede": "Sparse tick storage: ticks are stored only in arrays that have liquidity or are crossed by the current price, so the program lazily creates arrays as they are needed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Raydium CLMM stores price ticks in tick arrays, each covering a range of ticks set by tick spacing."
      },
      {
        "b": "Most common cause.",
        "t": "A position opens beyond the initialized arrays and the transaction fails because the tick array account does not exist."
      },
      {
        "b": "The fix.",
        "t": "Initialize each tick array the position range touches, in the same transaction, before opening the position."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Sparse tick storage: ticks are stored only in arrays that have liquidity or are crossed by the current price, so the program lazily creates arrays as they are needed."
        ],
        "code": {
          "lines": [
            "// array start tick = tick / (tickSpacing * 60) * (tickSpacing * 60)",
            "// PDA seeds: [\"tick_array\", poolState, startTickIndex]",
            "initTickArray(poolState, startTickIndex)",
            "",
            "// often initialized in the same tx before opening the position"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A position opens beyond the initialized arrays and the transaction fails because the tick array account does not exist.",
          "Tick bounds are not multiples of tick spacing, rejected by the program.",
          "A swap moves the price into an uninitialized array and fails unless the transaction includes the init for it."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Initialize each tick array the position range touches, in the same transaction, before opening the position.",
          "Use the SDK to compute start tick indices from the current price and your range.",
          "Round tickLower and tickUpper to multiples of tick spacing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How and when are Raydium CLMM tick arrays initialized?",
        "a": "Raydium CLMM stores price ticks in tick arrays, each covering a range of ticks set by tick spacing. A tick array must be initialized before a position or swap can use it: opening a position at a tick whose array does not exist fails until InitTickArray creates that PDA (seeds include the pool state and the array's start tick index). The pool reserves a few arrays around the current price, so a far range needs more arrays initialized."
      },
      {
        "q": "Who pays for the tick array?",
        "a": "The caller on InitTickArray pays its rent; the array stays with the pool for everyone to use."
      },
      {
        "q": "Why does my wide range need many accounts?",
        "a": "Each array covers only a fixed number of ticks, so a wider range touches more arrays, which adds accounts to the transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-swap-slippage-error-fix.html",
        "t": "Why does my Raydium swap fail with a slippage error, and how do I fix it?",
        "d": "Raydium rejects a swap when the pool price moves beyond your slippage tolerance before the transaction lands (AmountOutLessThanMin or…"
      },
      {
        "h": "/qa/solana-raydium-clmm-rebalance-position-cost.html",
        "t": "What does rebalancing a Raydium CLMM position cost in fees and slippage?",
        "d": "Rebalancing a Raydium CLMM position means withdrawing the old range, swapping the leftover token into the ratio the new range needs, and…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-swap-v2-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "What is Raydium CLMM swap_v2 and how is it different from swap?",
    "shortQ": "Raydium CLMM's swap_v2 instruction takes the pool, input vault, output vault, the user's accounts and then passes the tick arrays across the price range as remaining accounts instead of requiring them in a fixed account list. The v2 interface also lets the caller set the amount limit and sqrt price limit in the instruction data, making dynamic-array routing from aggregators simpler.",
    "title": "Raydium CLMM swap_v2: Remaining Accounts and Tick Arrays | AutoCat",
    "desc": "Raydium CLMM's swap_v2 instruction takes the pool, input vault, output vault, the user's accounts and then passes the tick arrays across the price range as remaining accounts instead of requiring…",
    "keywords": "solana raydium clmm swap v2, raydium · amm, what is raydium clmm swap_v2 and how is it different from swap",
    "lede": "A CLMM swap crosses tick arrays depending on how far the price moves; v2 accepts them as remaining accounts so the client lists just the arrays the trade crosses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Raydium CLMM's swap_v2 instruction takes the pool, input vault, output vault, the user's accounts and then passes the tick arrays across the price range as remaining accounts instead of requiring them in a fixed account list."
      },
      {
        "b": "Most common cause.",
        "t": "The client passes the v1 account list to the v2 instruction and deserialization fails."
      },
      {
        "b": "The fix.",
        "t": "Build the instruction with the Raydium SDK (swapV2 method) so the account order and tick arrays are generated."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A CLMM swap crosses tick arrays depending on how far the price moves; v2 accepts them as remaining accounts so the client lists just the arrays the trade crosses."
        ],
        "code": {
          "lines": [
            "// accounts: payer, amm_config, pool_state, input_vault, output_vault,",
            "//           input_token_account, output_token_account, tick_arrays...",
            "// data: amount, sqrt_price_limit_x64, amount_limit (or zero)",
            "swapV2(amount, sqrtPriceLimit, amountLimit)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client passes the v1 account list to the v2 instruction and deserialization fails.",
          "Tick arrays are listed in the wrong order or without the one the price crosses, and the swap fails at the boundary.",
          "amount_limit is left at a value that does not account for the pool fee, and the slippage check reverts."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the instruction with the Raydium SDK (swapV2 method) so the account order and tick arrays are generated.",
          "List the tick arrays in the order the price crosses them, including enough for the computed price impact.",
          "Set the amount limit from a fresh quote with slippage margin."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Raydium CLMM swap_v2 and how is it different from swap?",
        "a": "Raydium CLMM's swap_v2 instruction takes the pool, input vault, output vault, the user's accounts and then passes the tick arrays across the price range as remaining accounts instead of requiring them in a fixed account list. The v2 interface also lets the caller set the amount limit and sqrt price limit in the instruction data, making dynamic-array routing from aggregators simpler."
      },
      {
        "q": "Does swap_v2 charge a different fee?",
        "a": "The pool fee tier is set per pool and is the same economics; v2 changes the instruction interface, not the fee tier."
      },
      {
        "q": "When does the price move into another tick array?",
        "a": "When the swap's price impact crosses the array boundary; the runtime then continues in the next array account provided."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-openbook-market-not-found.html",
        "t": "Why does Raydium reject my pool creation with 'Invalid market' or market not found?",
        "d": "Raydium AMM v4 pools still need a live OpenBook market ID whose base and quote mints match the new pool, so a copied or closed market ID, a…"
      },
      {
        "h": "/qa/solana-raydium-clmm-collect-fees-position.html",
        "t": "How do I collect fees from my Raydium CLMM liquidity position?",
        "d": "Each CLMM position is an NFT-like account that accrues fees while the price is in range; open the position in Raydium's portfolio, choose…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-observation-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "What does the observation account hold in Raydium CLMM?",
    "shortQ": "Raydium CLMM keeps an observation account per pool that stores a ring buffer of price observations: cumulative tick, timestamps and the current index. It is the source for time-weighted average price and the pool's recent price history; the account is updated whenever swaps happen, so it must be passed in swap instructions even when the caller does not read it.",
    "title": "Raydium CLMM Observation Account: Tick History and TWAP | AutoCat",
    "desc": "Raydium CLMM keeps an observation account per pool that stores a ring buffer of price observations: cumulative tick, timestamps and the current index.",
    "keywords": "solana raydium clmm observation account, raydium · amm, what does the observation account hold in raydium clmm",
    "lede": "A CLMM pool updates its observation buffer on each swap to support TWAP oracles and price history, like Uniswap v3's observations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Raydium CLMM keeps an observation account per pool that stores a ring buffer of price observations: cumulative tick, timestamps and the current index."
      },
      {
        "b": "Most common cause.",
        "t": "The swap instruction omits the observation account and fails account validation."
      },
      {
        "b": "The fix.",
        "t": "Pass the pool's observation account in every swap or liquidity instruction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A CLMM pool updates its observation buffer on each swap to support TWAP oracles and price history, like Uniswap v3's observations."
        ],
        "code": {
          "lines": [
            "// observation state",
            "observationIndex, observationCardinality, observationCardinalityNext",
            "// each observation: blockTimestamp, tickCumulative",
            "",
            "// observation account passed to swap and increase/decrease liquidity"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The swap instruction omits the observation account and fails account validation.",
          "A pool's observation cardinality is full and the oldest price samples are overwritten quickly.",
          "TWAP is read from the current tick instead of the observation buffer and is easily manipulated."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the pool's observation account in every swap or liquidity instruction.",
          "For oracle use, increase observation cardinality before relying on longer TWAP windows.",
          "Read TWAP from the observation data with the right index and timestamps."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the observation account hold in Raydium CLMM?",
        "a": "Raydium CLMM keeps an observation account per pool that stores a ring buffer of price observations: cumulative tick, timestamps and the current index. It is the source for time-weighted average price and the pool's recent price history; the account is updated whenever swaps happen, so it must be passed in swap instructions even when the caller does not read it."
      },
      {
        "q": "Is the observation account writable on a swap?",
        "a": "Yes, the swap updates it; that is why it appears among the pool accounts and consumes compute."
      },
      {
        "q": "How is the TWAP calculated?",
        "a": "From the cumulative tick values in the observations at the two ends of the window, divided by the elapsed time."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-swap-slippage-error-fix.html",
        "t": "Why does my Raydium swap fail with a slippage error, and how do I fix it?",
        "d": "Raydium rejects a swap when the pool price moves beyond your slippage tolerance before the transaction lands (AmountOutLessThanMin or…"
      },
      {
        "h": "/qa/solana-raydium-clmm-rebalance-position-cost.html",
        "t": "What does rebalancing a Raydium CLMM position cost in fees and slippage?",
        "d": "Rebalancing a Raydium CLMM position means withdrawing the old range, swapping the leftover token into the ratio the new range needs, and…"
      }
    ]
  },
  {
    "slug": "solana-raydium-remove-liquidity-slippage-min-amount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How do I set slippage on Raydium remove liquidity instructions?",
    "shortQ": "Raydium's remove-liquidity instructions take minimum amount parameters (min_amount_a, min_amount_b for AMM v4; min_amount_0, min_amount_1 for CPMM) that revert the transaction if the returned tokens are below them. Set them from a fresh quote or pool ratio with the slippage tolerance applied, because the ratio of the two tokens in the pool can move between the quote and the transaction.",
    "title": "Raydium Remove Liquidity Slippage: min_amount_a and min_amount_b | AutoCat",
    "desc": "Raydium's remove-liquidity instructions take minimum amount parameters (min_amount_a, min_amount_b for AMM v4; min_amount_0, min_amount_1 for CPMM) that revert the transaction if the returned tokens…",
    "keywords": "solana raydium remove liquidity slippage, raydium · amm, how do i set slippage on raydium remove liquidity instructions",
    "lede": "The pool pays out tokens proportional to the LP burned and current reserves; the min amounts are the program's check that the withdrawal meets the caller's terms.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Raydium's remove-liquidity instructions take minimum amount parameters (min_amount_a, min_amount_b for AMM v4; min_amount_0, min_amount_1 for CPMM) that revert the transaction if the returned tokens are below them."
      },
      {
        "b": "Most common cause.",
        "t": "min amounts are left at zero and the user accepts any ratio after the pool is arbitraged."
      },
      {
        "b": "The fix.",
        "t": "Compute each minimum from the expected output with the slippage tolerance and pass them as integers."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The pool pays out tokens proportional to the LP burned and current reserves; the min amounts are the program's check that the withdrawal meets the caller's terms."
        ],
        "code": {
          "lines": [
            "// AMM v4 removeLiquidity",
            "removeLiquidity(amount, minAmountA, minAmountB)",
            "",
            "// CPMM",
            "removeLiquidity(amount, minAmount0, minAmount1)",
            "",
            "// min = quote * (1 - slippageBps / 10_000)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "min amounts are left at zero and the user accepts any ratio after the pool is arbitraged.",
          "The numbers are given in UI units instead of base units.",
          "A single-sided withdrawal (remove liquidity) uses the two-sided minimums of the wrong instruction."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compute each minimum from the expected output with the slippage tolerance and pass them as integers.",
          "Re-quote right before sending when the pool is volatile or thin.",
          "Use the instruction variant that matches the pool type: v4, CPMM or CLMM."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set slippage on Raydium remove liquidity instructions?",
        "a": "Raydium's remove-liquidity instructions take minimum amount parameters (min_amount_a, min_amount_b for AMM v4; min_amount_0, min_amount_1 for CPMM) that revert the transaction if the returned tokens are below them. Set them from a fresh quote or pool ratio with the slippage tolerance applied, because the ratio of the two tokens in the pool can move between the quote and the transaction."
      },
      {
        "q": "What happens if the minimum is higher than the payout?",
        "a": "The transaction reverts with a slippage or insufficient output error and the LP is not burned."
      },
      {
        "q": "Is removing liquidity a taxable sale?",
        "a": "In many jurisdictions it depends on the gain; this page is technical and does not give tax advice."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-pool-apr-fees-calculation.html",
        "t": "How is a Raydium pool's APR calculated, and why is my LP earning much less?",
        "d": "Pool APR is the 24-hour trading fees times the fee rate, annualised and divided by the pool's TVL (plus any reward token emissions) — it…"
      },
      {
        "h": "/qa/solana-raydium-openbook-market-not-found.html",
        "t": "Why does Raydium reject my pool creation with 'Invalid market' or market not found?",
        "d": "Raydium AMM v4 pools still need a live OpenBook market ID whose base and quote mints match the new pool, so a copied or closed market ID, a…"
      }
    ]
  },
  {
    "slug": "solana-raydium-burn-lp-tokens-remove-liquidity",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How do Raydium LP tokens map to removing liquidity?",
    "shortQ": "For Raydium AMM v4 and CPMM, the LP position is an SPL token whose supply represents the pool's reserves: burning an amount of LP returns that fraction of both reserves. You do not burn the LP token separately from removing liquidity; the remove-liquidity instruction burns the LP tokens internally and pays out the tokens in one step.",
    "title": "Raydium LP Tokens: Burn Amount to Remove Liquidity | AutoCat",
    "desc": "For Raydium AMM v4 and CPMM, the LP position is an SPL token whose supply represents the pool's reserves: burning an amount of LP returns that fraction of both reserves.",
    "keywords": "solana raydium burn lp tokens, raydium · amm, how do raydium lp tokens map to removing liquidity",
    "lede": "LP tokens are minted on deposit and burned on withdrawal; the payout is proportional to the burned amount over the current LP supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For Raydium AMM v4 and CPMM, the LP position is an SPL token whose supply represents the pool's reserves: burning an amount of LP returns that fraction of both reserves."
      },
      {
        "b": "Most common cause.",
        "t": "A user burns LP tokens by a plain token burn and then cannot call remove liquidity."
      },
      {
        "b": "The fix.",
        "t": "Call removeLiquidity with the LP token account and the amount; let the program burn it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "LP tokens are minted on deposit and burned on withdrawal; the payout is proportional to the burned amount over the current LP supply."
        ],
        "code": {
          "lines": [
            "payout_a = reserves_a * amount_lp / lp_supply",
            "payout_b = reserves_b * amount_lp / lp_supply",
            "",
            "// removeLiquidity instruction burns amount_lp",
            "// approx 0.01% or fee-tier swap fee is charged on withdrawal for v4"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user burns LP tokens by a plain token burn and then cannot call remove liquidity.",
          "The LP token account used in the instruction is not the pool's LP mint one.",
          "The amount is computed from a stale supply that changed after another deposit."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call removeLiquidity with the LP token account and the amount; let the program burn it.",
          "Read the LP supply and pool reserves in the same slot before computing the payout.",
          "Check the LP mint in the pool state to confirm you hold the right pool's LP token."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Raydium LP tokens map to removing liquidity?",
        "a": "For Raydium AMM v4 and CPMM, the LP position is an SPL token whose supply represents the pool's reserves: burning an amount of LP returns that fraction of both reserves. You do not burn the LP token separately from removing liquidity; the remove-liquidity instruction burns the LP tokens internally and pays out the tokens in one step."
      },
      {
        "q": "Can I remove liquidity partially?",
        "a": "Yes; any amount of LP up to your balance can be burned for the proportional share."
      },
      {
        "q": "Does removal charge the swap fee?",
        "a": "On v4 a small fee applies to the withdrawal; CPMM/CLMM follow their pool fee configuration."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-amm-v4-constant-product.html",
        "t": "How does a Raydium AMM v4 pool price a token with x × y = k?",
        "d": "A Raydium AMM v4 pool is a constant-product market maker: it keeps the product of its two token reserves constant, so buying one token…"
      },
      {
        "h": "/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm.html",
        "t": "Raydium AMM v4, CPMM and CLMM — what is the difference and which pool should I use?",
        "d": "Raydium's AMM v4 pools are the original constant-product pools tied to an OpenBook order book, CPMM pools are simpler constant-product…"
      }
    ]
  },
  {
    "slug": "solana-raydium-cpmm-pool-observation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "What is the observation account in a Raydium CPMM pool?",
    "shortQ": "A Raydium CPMM pool keeps an observation account that records cumulative price samples and timestamps for the pool, used for TWAP and price history. Swaps update it, and the account is part of the accounts required by CPMM swap and liquidity instructions even when your app does not read it; a pool can be created with an observation cardinality that sets how many samples fit.",
    "title": "Raydium CPMM Observation Account: Pool Price History | AutoCat",
    "desc": "A Raydium CPMM pool keeps an observation account that records cumulative price samples and timestamps for the pool, used for TWAP and price history.",
    "keywords": "solana raydium cpmm pool observation, raydium · amm, what is the observation account in a raydium cpmm pool",
    "lede": "CPMM inherits the observation design of concentrated liquidity: a ring buffer of cumulative price values updated on every trade.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium CPMM pool keeps an observation account that records cumulative price samples and timestamps for the pool, used for TWAP and price history."
      },
      {
        "b": "Most common cause.",
        "t": "The observation account is missing from the instruction accounts and account validation fails."
      },
      {
        "b": "The fix.",
        "t": "Include the pool's observation account in every CPMM instruction that lists it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CPMM inherits the observation design of concentrated liquidity: a ring buffer of cumulative price values updated on every trade."
        ],
        "code": {
          "lines": [
            "// CPMM accounts on swap:",
            "// poolState, authority, ammConfig, poolVault0, poolVault1,",
            "// observation, tokenProgram...",
            "",
            "// observationCardinality set at pool creation"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The observation account is missing from the instruction accounts and account validation fails.",
          "A high-frequency pool wraps its ring buffer quickly and the TWAP window is shorter than expected.",
          "The client reads the spot price from the observation instead of the vault reserves."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include the pool's observation account in every CPMM instruction that lists it.",
          "Choose a larger observation cardinality at pool creation if you need longer TWAP windows.",
          "Compute the current price from pool vault reserves for spot reads."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the observation account in a Raydium CPMM pool?",
        "a": "A Raydium CPMM pool keeps an observation account that records cumulative price samples and timestamps for the pool, used for TWAP and price history. Swaps update it, and the account is part of the accounts required by CPMM swap and liquidity instructions even when your app does not read it; a pool can be created with an observation cardinality that sets how many samples fit."
      },
      {
        "q": "Is the observation account writable on swaps?",
        "a": "Yes, swaps update it; that is why it appears in the account list and consumes compute."
      },
      {
        "q": "Can the observation account be closed?",
        "a": "No. It belongs to the pool for its lifetime and grows with the configured cardinality."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-clmm-increase-liquidity-same-position.html",
        "t": "How do I add more liquidity to an existing Raydium CLMM position?",
        "d": "Open the position on Raydium, choose Add Liquidity, and deposit the token amounts the page calculates for the current price inside the same…"
      },
      {
        "h": "/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm.html",
        "t": "Raydium AMM v4, CPMM and CLMM — what is the difference and which pool should I use?",
        "d": "Raydium's AMM v4 pools are the original constant-product pools tied to an OpenBook order book, CPMM pools are simpler constant-product…"
      }
    ]
  },
  {
    "slug": "solana-raydium-farm-reward-emission-rate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How do Raydium farm reward emission rates work?",
    "shortQ": "A Raydium farm stakes LP tokens and distributes reward tokens at an emission rate expressed per slot or per second, set by the farm's rewarder when it is created. The reward you earn is your share of staked LP times the emissions since you last claimed; changing the staked amount requires claiming or updating first so the accounting uses the right share.",
    "title": "Raydium Farm Rewards: Emission Rate per Slot and Rewarder | AutoCat",
    "desc": "A Raydium farm stakes LP tokens and distributes reward tokens at an emission rate expressed per slot or per second, set by the farm's rewarder when it is created.",
    "keywords": "solana raydium farm reward emission, raydium · amm, how do raydium farm reward emission rates work",
    "lede": "Farms track reward growth per LP token as a cumulative number; your pending reward is your LP amount times the growth since your last update.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium farm stakes LP tokens and distributes reward tokens at an emission rate expressed per slot or per second, set by the farm's rewarder when it is created."
      },
      {
        "b": "Most common cause.",
        "t": "The farm's emission schedule ends and the reward rate becomes zero while the UI still shows APY."
      },
      {
        "b": "The fix.",
        "t": "Claim rewards and check the emission schedule end time before staking for APR."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Farms track reward growth per LP token as a cumulative number; your pending reward is your LP amount times the growth since your last update."
        ],
        "code": {
          "lines": [
            "// rewarder: rewardMint, emissionPerSecond (or per slot)",
            "// farm state: rewardGrowthGlobal, tokenAmount (staked LP)",
            "",
            "// pending = your_lp / total_staked * emissions_since_update"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The farm's emission schedule ends and the reward rate becomes zero while the UI still shows APY.",
          "Rewards are not claimed for a long period and the next stake or unstake updates the accounting first.",
          "The farm has multiple rewarder accounts and the client reads the wrong one."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Claim rewards and check the emission schedule end time before staking for APR.",
          "Call the harvest or claim instruction separately from staking to keep the accounting clear.",
          "Confirm the rewarder address from the farm state rather than a hard-coded list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Raydium farm reward emission rates work?",
        "a": "A Raydium farm stakes LP tokens and distributes reward tokens at an emission rate expressed per slot or per second, set by the farm's rewarder when it is created. The reward you earn is your share of staked LP times the emissions since you last claimed; changing the staked amount requires claiming or updating first so the accounting uses the right share."
      },
      {
        "q": "Is farm APR fixed?",
        "a": "No. It changes with the reward token price, the staked LP total and the emission schedule."
      },
      {
        "q": "Do I keep earning if I unstake part of my LP?",
        "a": "Your share falls to the remaining staked amount; claim first to settle rewards at the old share."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-clmm-price-out-of-bounds-deposit.html",
        "t": "Why does Raydium CLMM say my deposit price is out of bounds?",
        "d": "The message means your requested price range cannot be used on that pool — usually the boundaries are outside the pool's allowed tick range…"
      },
      {
        "h": "/qa/solana-raydium-clmm-position-nft-transfer.html",
        "t": "What is a Raydium CLMM position NFT, and how do I transfer or burn it?",
        "d": "Raydium CLMM gives each liquidity position its own NFT that records the tick range and liquidity, so transferring the NFT transfers the…"
      }
    ]
  },
  {
    "slug": "solana-raydium-sdk-load-pool-keys",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "How do I load Raydium pool data with the Raydium SDK?",
    "shortQ": "The Raydium SDK's Raydium.load({ connection }) object exposes per-pool-type modules: raydium.liquidity for AMM v4, raydium.clmm for CLMM, raydium.cpmm for CPMM and raydium.launchpad for LaunchLab. Each module can fetch a pool by id (fetchPoolInfo, getPool, fetchPoolState) and returns the state plus vault addresses and config, which you pass to the generated instruction builders instead of assembling accounts by hand.",
    "title": "Raydium SDK: Loading Pool State, Vaults and Config | AutoCat",
    "desc": "The Raydium SDK's Raydium.load({ connection }) object exposes per-pool-type modules: raydium.liquidity for AMM v4, raydium.clmm for CLMM, raydium.cpmm for CPMM and raydium.launchpad for LaunchLab.",
    "keywords": "solana raydium sdk load pool, raydium · amm, how do i load raydium pool data with the raydium sdk",
    "lede": "The SDK fetches the on-chain pool state account, decodes it with the matching layout and derives or reads the associated vault and tick accounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Raydium SDK's Raydium.load({ connection }) object exposes per-pool-type modules: raydium.liquidity for AMM v4, raydium.clmm for CLMM, raydium.cpmm for CPMM and raydium.launchpad for LaunchLab."
      },
      {
        "b": "Most common cause.",
        "t": "The pool is a CLMM or CPMM pool but it is fetched with the liquidity (v4) module and decoding fails."
      },
      {
        "b": "The fix.",
        "t": "Pick the module that matches the pool program id, then fetch the state by pool address."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The SDK fetches the on-chain pool state account, decodes it with the matching layout and derives or reads the associated vault and tick accounts."
        ],
        "code": {
          "lines": [
            "const raydium = await Raydium.load({ connection, owner });",
            "const pool = await raydium.cpmm.getPoolInfoFromRpc(poolId);",
            "const { poolKeys } = pool; // vaults, config, mint addresses",
            "const { execute } = await raydium.cpmm.swap({ poolInfo: pool.poolInfo, ... });"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The pool is a CLMM or CPMM pool but it is fetched with the liquidity (v4) module and decoding fails.",
          "The SDK version is older than the pool's program changes and account layouts differ.",
          "The owner is not provided and the SDK cannot simulate or build transactions that need it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pick the module that matches the pool program id, then fetch the state by pool address.",
          "Pin the SDK version and update it when the pool program upgrades.",
          "Use the poolKeys returned by the SDK instead of hand-copied accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I load Raydium pool data with the Raydium SDK?",
        "a": "The Raydium SDK's Raydium.load({ connection }) object exposes per-pool-type modules: raydium.liquidity for AMM v4, raydium.clmm for CLMM, raydium.cpmm for CPMM and raydium.launchpad for LaunchLab. Each module can fetch a pool by id (fetchPoolInfo, getPool, fetchPoolState) and returns the state plus vault addresses and config, which you pass to the generated instruction builders instead of assembling accounts by hand."
      },
      {
        "q": "Does the SDK require an RPC?",
        "a": "Yes. It reads pool state from the connection you pass; the owner is needed for instructions that sign."
      },
      {
        "q": "Can I use the SDK on the client?",
        "a": "Yes, it is JavaScript; for a backend bot reuse the same code with a keypair wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-clmm-position-nft-transfer.html",
        "t": "What is a Raydium CLMM position NFT, and how do I transfer or burn it?",
        "d": "Raydium CLMM gives each liquidity position its own NFT that records the tick range and liquidity, so transferring the NFT transfers the…"
      },
      {
        "h": "/qa/solana-raydium-clmm-position-value-different-deposit.html",
        "t": "Why is my Raydium CLMM position worth less than what I deposited?",
        "d": "A CLMM position's value falls below your deposit when the price moves — impermanent loss is real in dollars, the position holds more of the…"
      }
    ]
  },
  {
    "slug": "solana-raydium-clmm-position-tick-spacing-multiple",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Raydium · AMM",
    "question": "Why must Raydium CLMM position ticks be multiples of tick spacing?",
    "shortQ": "A Raydium CLMM pool allows positions only at ticks that are multiples of the pool's tick spacing (for example 1, 10 or 60 depending on the fee tier). Each tick represents a price of 1.0001^tick, and spacing groups ticks into arrays; submitting a tickLower or tickUpper that is not a multiple fails the instruction before the position is created.",
    "title": "Raydium CLMM Ticks: Multiples of Tick Spacing | AutoCat",
    "desc": "A Raydium CLMM pool allows positions only at ticks that are multiples of the pool's tick spacing (for example 1, 10 or 60 depending on the fee tier).",
    "keywords": "solana raydium clmm position tick, raydium · amm, why must raydium clmm position ticks be multiples of tick spacing",
    "lede": "The CLMM stores initialized ticks at spacing intervals to bound the number of tick arrays a swap may cross; ticks between multiples cannot hold liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium CLMM pool allows positions only at ticks that are multiples of the pool's tick spacing (for example 1, 10 or 60 depending on the fee tier)."
      },
      {
        "b": "Most common cause.",
        "t": "The UI computes ticks from a price range without rounding to the tick spacing."
      },
      {
        "b": "The fix.",
        "t": "Round tickLower down and tickUpper up to the nearest spacing multiples."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The CLMM stores initialized ticks at spacing intervals to bound the number of tick arrays a swap may cross; ticks between multiples cannot hold liquidity."
        ],
        "code": {
          "lines": [
            "price(tick) = 1.0001 ^ tick",
            "tickLower = multiple of tickSpacing",
            "// tickSpacing 60: valid ticks ... -120, -60, 0, 60, 120 ...",
            "// 65 -> invalid"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The UI computes ticks from a price range without rounding to the tick spacing.",
          "The pool's fee tier was changed to a pool with a different tick spacing, and the old range is no longer valid.",
          "A negative tick is rounded toward zero instead of down to the spacing multiple."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Round tickLower down and tickUpper up to the nearest spacing multiples.",
          "Read tickSpacing from the pool state before computing the range.",
          "Use the SDK's price-to-tick helper, which applies the spacing rounding."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must Raydium CLMM position ticks be multiples of tick spacing?",
        "a": "A Raydium CLMM pool allows positions only at ticks that are multiples of the pool's tick spacing (for example 1, 10 or 60 depending on the fee tier). Each tick represents a price of 1.0001^tick, and spacing groups ticks into arrays; submitting a tickLower or tickUpper that is not a multiple fails the instruction before the position is created."
      },
      {
        "q": "How do I convert a price to a tick?",
        "a": "tick = log(price) / log(1.0001), then round to the pool's tick spacing multiple; token0 and token1 order affects the price orientation."
      },
      {
        "q": "What happens if the price leaves my range?",
        "a": "The position earns no fees and becomes one-sided; you must rebalance to a new range to earn again."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm.html",
        "t": "Raydium AMM v4, CPMM and CLMM — what is the difference and which pool should I use?",
        "d": "Raydium's AMM v4 pools are the original constant-product pools tied to an OpenBook order book, CPMM pools are simpler constant-product…"
      },
      {
        "h": "/qa/solana-raydium-clmm-price-out-of-bounds-deposit.html",
        "t": "Why does Raydium CLMM say my deposit price is out of bounds?",
        "d": "The message means your requested price range cannot be used on that pool — usually the boundaries are outside the pool's allowed tick range…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-position-bundle",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "What is a Whirlpool position bundle on Orca?",
    "shortQ": "A Whirlpool position bundle is one NFT that holds several positions (up to a fixed number of bundle indexes) for the same pool or across pools as the program supports. It lets a user manage several ranges with one token; the bundle account stores the mint and a vector of position entries, and each position inside is opened at its bundle index.",
    "title": "Orca Whirlpool Position Bundle: Multiple Positions in One NFT | AutoCat",
    "desc": "A Whirlpool position bundle is one NFT that holds several positions (up to a fixed number of bundle indexes) for the same pool or across pools as the program supports.",
    "keywords": "solana orca whirlpool position bundle, orca · whirlpool, what is a whirlpool position bundle on orca",
    "lede": "Normally each concentrated liquidity position is its own NFT; the bundle groups several position accounts under one NFT for easier management.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Whirlpool position bundle is one NFT that holds several positions (up to a fixed number of bundle indexes) for the same pool or across pools as the program supports."
      },
      {
        "b": "Most common cause.",
        "t": "The bundle index is already occupied and opening a position at it fails."
      },
      {
        "b": "The fix.",
        "t": "Check the positionBitmap for a free bundle index before opening."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Normally each concentrated liquidity position is its own NFT; the bundle groups several position accounts under one NFT for easier management."
        ],
        "code": {
          "lines": [
            "// bundle account",
            "positionBundleMint, positionBitmap (which indexes are used)",
            "// open position with bundleIndex 0, 1, 2 ...",
            "openPositionWithTokenExtensions / openPosition(..., bundleIndex)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bundle index is already occupied and opening a position at it fails.",
          "The client treats each bundled position as a separate NFT and cannot find the bundle's token account.",
          "Closing only one bundled position leaves the bundle account open with rent still locked."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the positionBitmap for a free bundle index before opening.",
          "Use the bundle's own instructions to open and close positions inside it.",
          "After closing all positions, close the bundle to recover rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Whirlpool position bundle on Orca?",
        "a": "A Whirlpool position bundle is one NFT that holds several positions (up to a fixed number of bundle indexes) for the same pool or across pools as the program supports. It lets a user manage several ranges with one token; the bundle account stores the mint and a vector of position entries, and each position inside is opened at its bundle index."
      },
      {
        "q": "How many positions fit in a bundle?",
        "a": "The bundle has a fixed number of indexes (32 in Orca's design), each holding one position."
      },
      {
        "q": "Can I transfer one position out of the bundle?",
        "a": "No. The bundle acts as one NFT; to split, close positions and open a standalone one."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-position-nft-transfer.html",
        "t": "How do I transfer or sell an Orca Whirlpool liquidity position?",
        "d": "An Orca Whirlpool position is an NFT: sending that NFT to another wallet moves the liquidity, the tick range and any unclaimed fees with it…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-position-unclaimed-fees.html",
        "t": "Why are my earned fees not included in my Orca position value?",
        "d": "Orca tracks the fees your position has earned as separate fee-owed balances on the position account, not inside its liquidity — so a…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-init-tick-array",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "When do I need initTickArray on an Orca Whirlpool?",
    "shortQ": "Orca Whirlpool initializes tick arrays lazily: a position or swap can only use a tick array that exists on-chain. Before opening a position whose range falls in an uninitialized array, or when a large swap would cross into one, the transaction must include InitTickArray for that array's PDA (seeded by the whirlpool and the start tick index). The pool's initialize instruction creates the first arrays around the current price.",
    "title": "Orca Whirlpool initTickArray: Initializing Tick Arrays | AutoCat",
    "desc": "Orca Whirlpool initializes tick arrays lazily: a position or swap can only use a tick array that exists on-chain.",
    "keywords": "solana orca whirlpool init tick, orca · whirlpool, when do i need inittickarray on an orca whirlpool",
    "lede": "Whirlpool stores ticks in arrays of 88 ticks; arrays outside the initial setup are created by anyone who needs them, paying the rent.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Orca Whirlpool initializes tick arrays lazily: a position or swap can only use a tick array that exists on-chain."
      },
      {
        "b": "Most common cause.",
        "t": "The position range reaches an array that was never initialized and the transaction fails."
      },
      {
        "b": "The fix.",
        "t": "Add InitTickArray instructions for every array your range or swap will touch."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Whirlpool stores ticks in arrays of 88 ticks; arrays outside the initial setup are created by anyone who needs them, paying the rent."
        ],
        "code": {
          "lines": [
            "// tick array PDA seeds",
            "[ \"tick_array\", whirlpool, startTickIndex ]",
            "",
            "initTickArray(whirlpool, startTickIndex)",
            "// startTickIndex = tickSpacing * 88 * arrayIndex"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position range reaches an array that was never initialized and the transaction fails.",
          "The start tick index is computed with the wrong spacing or array size.",
          "A swap crosses into a non-existent array and fails at the boundary unless the array is initialized in the same transaction."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add InitTickArray instructions for every array your range or swap will touch.",
          "Compute startTickIndex from the tick spacing and array size, or let the SDK do it.",
          "For new positions close to the current price, the existing arrays usually suffice."
        ]
      }
    ],
    "faq": [
      {
        "q": "When do I need initTickArray on an Orca Whirlpool?",
        "a": "Orca Whirlpool initializes tick arrays lazily: a position or swap can only use a tick array that exists on-chain. Before opening a position whose range falls in an uninitialized array, or when a large swap would cross into one, the transaction must include InitTickArray for that array's PDA (seeded by the whirlpool and the start tick index). The pool's initialize instruction creates the first arrays around the current price."
      },
      {
        "q": "Who pays for a new tick array?",
        "a": "The caller who sends InitTickArray pays its rent; the array is then shared by everyone using the pool."
      },
      {
        "q": "Can tick arrays be closed?",
        "a": "Yes, an empty tick array can be closed to reclaim rent after liquidity has moved away."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-choose-price-range.html",
        "t": "How do I choose a price range for an Orca Whirlpool liquidity position?",
        "d": "Pick a lower and upper price where you expect the pair to trade: a narrow range earns more fees per dollar but goes idle quickly, a wide…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-ticks-to-price-calc.html",
        "t": "How do I convert Orca Whirlpool ticks into a lower and upper price?",
        "d": "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-other-amount-threshold",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "What is otherAmountThreshold in an Orca Whirlpool swap?",
    "shortQ": "In an Orca Whirlpool swap instruction, otherAmountThreshold is the slippage bound: for an exact-input swap it is the minimum output you will accept, and for an exact-output swap it is the maximum input you will pay. The program reverts if the swap would cross that bound, so you set it from a quote with the allowed slippage applied.",
    "title": "Orca Whirlpool otherAmountThreshold: Slippage Bound | AutoCat",
    "desc": "In an Orca Whirlpool swap instruction, otherAmountThreshold is the slippage bound: for an exact-input swap it is the minimum output you will accept, and for an exact-output swap it is the maximum…",
    "keywords": "solana orca whirlpool other amount, orca · whirlpool, what is otheramountthreshold in an orca whirlpool swap",
    "lede": "The swap has one exact amount (in or out) and the other side is bounded by otherAmountThreshold; the instruction also takes sqrtPriceLimit to cap price movement.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In an Orca Whirlpool swap instruction, otherAmountThreshold is the slippage bound: for an exact-input swap it is the minimum output you will accept, and for an exact-output swap it is the maximum input you will pay."
      },
      {
        "b": "Most common cause.",
        "t": "The threshold is set to the quote exactly, so any price movement causes a revert."
      },
      {
        "b": "The fix.",
        "t": "Compute otherAmountThreshold from a fresh quote with your slippage tolerance and the right direction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The swap has one exact amount (in or out) and the other side is bounded by otherAmountThreshold; the instruction also takes sqrtPriceLimit to cap price movement."
        ],
        "code": {
          "lines": [
            "swap(amount, otherAmountThreshold, sqrtPriceLimit, amountSpecifiedIsInput, aToB)",
            "",
            "// exact input: threshold = quoteOut * (1 - slippage)",
            "// exact output: threshold = quoteIn * (1 + slippage)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The threshold is set to the quote exactly, so any price movement causes a revert.",
          "For an exact-output swap the threshold is given as a minimum instead of a maximum.",
          "The threshold is computed in UI units instead of base units."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compute otherAmountThreshold from a fresh quote with your slippage tolerance and the right direction.",
          "Re-quote right before sending for volatile pools.",
          "Use the SDK's swapQuote helper which fills the threshold for you."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is otherAmountThreshold in an Orca Whirlpool swap?",
        "a": "In an Orca Whirlpool swap instruction, otherAmountThreshold is the slippage bound: for an exact-input swap it is the minimum output you will accept, and for an exact-output swap it is the maximum input you will pay. The program reverts if the swap would cross that bound, so you set it from a quote with the allowed slippage applied."
      },
      {
        "q": "What is sqrtPriceLimit?",
        "a": "A square-root price limit in Q64.64 format that stops the swap early; the default is the minimum or maximum price for the swap direction."
      },
      {
        "q": "Does the threshold include fees?",
        "a": "Set the quote output that already reflects pool fees, then apply slippage to it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-ticks-to-price-calc.html",
        "t": "How do I convert Orca Whirlpool ticks into a lower and upper price?",
        "d": "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-position-nft-transfer.html",
        "t": "How do I transfer or sell an Orca Whirlpool liquidity position?",
        "d": "An Orca Whirlpool position is an NFT: sending that NFT to another wallet moves the liquidity, the tick range and any unclaimed fees with it…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-sqrt-price-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How do I set sqrtPriceLimit in an Orca Whirlpool swap?",
    "shortQ": "sqrtPriceLimit is a price bound encoded as a 128-bit square-root price in Q64.64 format. For an a-to-b swap the limit must be lower than the current price (the swap stops at it); for b-to-a it must be higher. Passing zero or an out-of-range value makes the program use the min or max boundary for the direction, and a limit set too close stops the swap before filling the amount.",
    "title": "Orca Whirlpool sqrtPriceLimit: Capping the Price Move | AutoCat",
    "desc": "sqrtPriceLimit is a price bound encoded as a 128-bit square-root price in Q64.64 format. For an a-to-b swap the limit must be lower than the current price (the swap stops at it); for b-to-a it must…",
    "keywords": "solana orca whirlpool sqrt price, orca · whirlpool, how do i set sqrtpricelimit in an orca whirlpool swap",
    "lede": "The CLMM moves the price along ticks until the input is used or the price reaches the limit, so the limit acts as a hard floor or ceiling.",
    "short": [
      {
        "b": "The short answer.",
        "t": "sqrtPriceLimit is a price bound encoded as a 128-bit square-root price in Q64.64 format."
      },
      {
        "b": "Most common cause.",
        "t": "The limit is on the wrong side of the current price and the program rejects the swap."
      },
      {
        "b": "The fix.",
        "t": "Use the SDK to convert your price bound into the Q64.64 square-root format."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The CLMM moves the price along ticks until the input is used or the price reaches the limit, so the limit acts as a hard floor or ceiling."
        ],
        "code": {
          "lines": [
            "// Q64.64 sqrt price",
            "MIN_SQRT_PRICE = 4295048016",
            "MAX_SQRT_PRICE = 79226673515401279992447579055",
            "// aToB: priceLimit < current",
            "// bToA: priceLimit > current"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The limit is on the wrong side of the current price and the program rejects the swap.",
          "A limit close to the current price stops the swap early with partial fill or an error.",
          "The value is computed as a plain price rather than a Q64.64 square root."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the SDK to convert your price bound into the Q64.64 square-root format.",
          "Leave the limit at the boundary unless you need a partial fill protection.",
          "Check the limit direction against aToB for the pool's token ordering."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set sqrtPriceLimit in an Orca Whirlpool swap?",
        "a": "sqrtPriceLimit is a price bound encoded as a 128-bit square-root price in Q64.64 format. For an a-to-b swap the limit must be lower than the current price (the swap stops at it); for b-to-a it must be higher. Passing zero or an out-of-range value makes the program use the min or max boundary for the direction, and a limit set too close stops the swap before filling the amount."
      },
      {
        "q": "Is sqrtPriceLimit a slippage setting?",
        "a": "No. Slippage bounds the amount; sqrtPriceLimit bounds the price the pool can reach during the swap."
      },
      {
        "q": "What value means no limit?",
        "a": "Zero lets the program choose the min or max sqrt price for the swap direction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-close-position-rent.html",
        "t": "How do I close an Orca Whirlpool position and reclaim its rent?",
        "d": "Withdraw all liquidity from the position first, then press Close position on Orca: it burns the position NFT, closes the position account…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-oracle-price.html",
        "t": "What is the Orca Whirlpool oracle, and why do other Solana protocols read it?",
        "d": "Each Orca Whirlpool keeps its own on-chain TWAP oracle — a ring buffer of tick checkpoints written on every swap — which other Solana…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-deposit-token-max-slippage",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How do tokenMaxA and tokenMaxB work in an Orca Whirlpool deposit?",
    "shortQ": "When adding liquidity to an Orca Whirlpool, the deposit instruction takes tokenMaxA and tokenMaxB: the most of each token you will put in for the requested liquidity delta. The required ratio depends on the current price and your range, so if the price moves or you compute from a stale quote, the deposit can revert when the real amount exceeds either maximum.",
    "title": "Orca Whirlpool Deposit: tokenMaxA and tokenMaxB Slippage | AutoCat",
    "desc": "When adding liquidity to an Orca Whirlpool, the deposit instruction takes tokenMaxA and tokenMaxB: the most of each token you will put in for the requested liquidity delta.",
    "keywords": "solana orca whirlpool deposit token, orca · whirlpool, how do tokenmaxa and tokenmaxb work in an orca whirlpool deposit",
    "lede": "A CLMM position needs a specific ratio of token A and token B at the current price; the maxima bound how much the program may transfer from your accounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When adding liquidity to an Orca Whirlpool, the deposit instruction takes tokenMaxA and tokenMaxB: the most of each token you will put in for the requested liquidity delta."
      },
      {
        "b": "Most common cause.",
        "t": "The maxima are set to the estimated amounts with no tolerance and a small price move reverts the deposit."
      },
      {
        "b": "The fix.",
        "t": "Quote the token amounts for the liquidity delta, then add the slippage tolerance to each maximum."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A CLMM position needs a specific ratio of token A and token B at the current price; the maxima bound how much the program may transfer from your accounts."
        ],
        "code": {
          "lines": [
            "increaseLiquidity(liquidityAmount, tokenMaxA, tokenMaxB)",
            "",
            "// quote: tokenEstA, tokenEstB for the liquidity amount",
            "// tokenMax = estimate * (1 + slippage)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The maxima are set to the estimated amounts with no tolerance and a small price move reverts the deposit.",
          "A single-sided deposit is attempted outside the position's range and fails the ratio check.",
          "The tokenA/tokenB ordering in the instruction does not match the mint order the pool uses."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote the token amounts for the liquidity delta, then add the slippage tolerance to each maximum.",
          "Check the pool's token mint order before placing tokenA and tokenB.",
          "For one-sided deposits set the range so the current price sits at one edge."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenMaxA and tokenMaxB work in an Orca Whirlpool deposit?",
        "a": "When adding liquidity to an Orca Whirlpool, the deposit instruction takes tokenMaxA and tokenMaxB: the most of each token you will put in for the requested liquidity delta. The required ratio depends on the current price and your range, so if the price moves or you compute from a stale quote, the deposit can revert when the real amount exceeds either maximum."
      },
      {
        "q": "What happens to unused tokens?",
        "a": "Only the required amounts are pulled; the maxima are limits, not amounts transferred."
      },
      {
        "q": "Can the deposit take both tokens?",
        "a": "Yes, within the range both token A and token B are needed in a ratio that depends on where the price sits."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html",
        "t": "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
        "d": "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-apr-calculation.html",
        "t": "How is an Orca Whirlpool's APR calculated, and why does it drop out of range?",
        "d": "An Orca Whirlpool APR is the fees your share of the active liquidity would earn over a year at the pool's recent volume and fee tier — it…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-reward-emissions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How are Orca Whirlpool reward emissions tracked per position?",
    "shortQ": "An Orca Whirlpool can have reward tokens with an emissions per second rate and an index. As time passes the pool increments the reward growth global; your position's accrued rewards equal its liquidity share times the growth since its last update. Claiming rewards calls UpdateFeesAndRewards then CollectReward for each reward token, and the reward tokens must be initialized before a position can earn them.",
    "title": "Orca Whirlpool Rewards: Emission Index and Per-Position Growth | AutoCat",
    "desc": "An Orca Whirlpool can have reward tokens with an emissions per second rate and an index. As time passes the pool increments the reward growth global; your position's accrued rewards equal its…",
    "keywords": "solana orca whirlpool reward emissions, orca · whirlpool, how are orca whirlpool reward emissions tracked per position",
    "lede": "Rewards use an index-based accounting like fees: a global growth counter per reward token minus the position's recorded checkpoint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Orca Whirlpool can have reward tokens with an emissions per second rate and an index."
      },
      {
        "b": "Most common cause.",
        "t": "The position's ticks are not passed and the reward settlement uses wrong tick arrays."
      },
      {
        "b": "The fix.",
        "t": "Update the position's ticks before collecting rewards so the growth inside is current."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Rewards use an index-based accounting like fees: a global growth counter per reward token minus the position's recorded checkpoint."
        ],
        "code": {
          "lines": [
            "// pool reward[0]: mint, emissionsPerSecond, growthGlobalX64",
            "// position rewardInfos[i]: growthInside, amountOwed",
            "updateFeesAndRewards(position, tickArrayLower, tickArrayUpper)",
            "collectReward(rewardIndex, receiver)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position's ticks are not passed and the reward settlement uses wrong tick arrays.",
          "A reward token was added to the pool after the position was opened and the position has not been initialized for that index.",
          "Rewards are confused with fees and the collect instruction for fees is called instead."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Update the position's ticks before collecting rewards so the growth inside is current.",
          "Use the SDK's collectFeesAndRewards helper to update and collect in one call.",
          "Check emissionsPerSecond for each reward index before expecting rewards."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are Orca Whirlpool reward emissions tracked per position?",
        "a": "An Orca Whirlpool can have reward tokens with an emissions per second rate and an index. As time passes the pool increments the reward growth global; your position's accrued rewards equal its liquidity share times the growth since its last update. Claiming rewards calls UpdateFeesAndRewards then CollectReward for each reward token, and the reward tokens must be initialized before a position can earn them."
      },
      {
        "q": "Do rewards accrue while the price is outside my range?",
        "a": "Like fees, reward growth accrues only while the position's range contains the current tick."
      },
      {
        "q": "Who funds the emissions?",
        "a": "The pool's reward authority funds the reward vault; emissionsPerSecond is set by the pool admin."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-choose-price-range.html",
        "t": "How do I choose a price range for an Orca Whirlpool liquidity position?",
        "d": "Pick a lower and upper price where you expect the pair to trade: a narrow range earns more fees per dollar but goes idle quickly, a wide…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html",
        "t": "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
        "d": "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-tick-spacing-price-range",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How does tick spacing affect an Orca Whirlpool price range?",
    "shortQ": "In an Orca Whirlpool, tick spacing sets how many ticks apart initialized ticks can be, and it is tied to the pool's fee tier (for example 1 for the 0.01% tier, 64 for 0.30%). A narrower spacing allows finer price ranges and more fee tiers in a tight band, while wider spacing makes far ranges use fewer tick arrays. Your range bounds must be multiples of the spacing.",
    "title": "Orca Whirlpool Tick Spacing: Price Range Granularity | AutoCat",
    "desc": "In an Orca Whirlpool, tick spacing sets how many ticks apart initialized ticks can be, and it is tied to the pool's fee tier (for example 1 for the 0.01% tier, 64 for 0.30%).",
    "keywords": "solana orca whirlpool tick spacing, orca · whirlpool, how does tick spacing affect an orca whirlpool price range",
    "lede": "The CLMM stores liquidity only on ticks that are multiples of the spacing, trading granularity for compute and storage cost.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In an Orca Whirlpool, tick spacing sets how many ticks apart initialized ticks can be, and it is tied to the pool's fee tier (for example 1 for the 0.01% tier, 64 for 0.30%)."
      },
      {
        "b": "Most common cause.",
        "t": "A range bound that is not a multiple of the pool's spacing is rejected."
      },
      {
        "b": "The fix.",
        "t": "Read the pool's tickSpacing and fee tier together before computing ticks."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The CLMM stores liquidity only on ticks that are multiples of the spacing, trading granularity for compute and storage cost."
        ],
        "code": {
          "lines": [
            "fee 0.01% -> tickSpacing 1",
            "fee 0.05% -> tickSpacing 8",
            "fee 0.30% -> tickSpacing 64",
            "fee 1.00% -> tickSpacing 128",
            "",
            "price(tick) = 1.0001 ^ tick"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A range bound that is not a multiple of the pool's spacing is rejected.",
          "A wide range on a spacing-128 pool crosses fewer arrays but gives coarse edges.",
          "The client assumes spacing 64 for every pool and builds invalid ranges for the 0.01% pool."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the pool's tickSpacing and fee tier together before computing ticks.",
          "Round bounds to spacing multiples and check the resulting prices.",
          "Pick the fee tier that matches the pair's volatility and the range granularity you need."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does tick spacing affect an Orca Whirlpool price range?",
        "a": "In an Orca Whirlpool, tick spacing sets how many ticks apart initialized ticks can be, and it is tied to the pool's fee tier (for example 1 for the 0.01% tier, 64 for 0.30%). A narrower spacing allows finer price ranges and more fee tiers in a tight band, while wider spacing makes far ranges use fewer tick arrays. Your range bounds must be multiples of the spacing."
      },
      {
        "q": "Is tick spacing the same as tick array size?",
        "a": "No. Spacing is the gap between initialized ticks; a tick array holds 88 ticks of that spacing."
      },
      {
        "q": "Can one pair have pools with different spacing?",
        "a": "Yes, each fee tier has its own pool and spacing, and liquidity is separate per pool."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-fee-apr-calculation.html",
        "t": "How is an Orca Whirlpool's APR calculated, and why does it drop out of range?",
        "d": "An Orca Whirlpool APR is the fees your share of the active liquidity would earn over a year at the pool's recent volume and fee tier — it…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html",
        "t": "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
        "d": "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-pool-account-layout",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How do I read an Orca Whirlpool account's state layout?",
    "shortQ": "An Orca Whirlpool account stores its configuration (mint A, mint B, tick spacing, fee rate, protocol fee rate), its current state (sqrt price in Q64.64, tick, liquidity), the token vault addresses, and fee, protocol fee and reward growth globals. Clients decode the account with the Whirlpool IDL layout or the SDK's getWhirlpool helper rather than slicing bytes by hand.",
    "title": "Orca Whirlpool Account Layout: Fields for Clients | AutoCat",
    "desc": "An Orca Whirlpool account stores its configuration (mint A, mint B, tick spacing, fee rate, protocol fee rate), its current state (sqrt price in Q64.64, tick, liquidity), the token vault addresses,…",
    "keywords": "solana orca whirlpool pool account, orca · whirlpool, how do i read an orca whirlpool account's state layout",
    "lede": "The pool state account is a fixed 653-byte Anchor account; the current price and liquidity live in the state fields at known offsets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Orca Whirlpool account stores its configuration (mint A, mint B, tick spacing, fee rate, protocol fee rate), its current state (sqrt price in Q64.64, tick, liquidity), the token vault addresses, and fee, protocol fee and reward growth globals."
      },
      {
        "b": "Most common cause.",
        "t": "The account is read with the wrong number of mints or the wrong token order and price is inverted."
      },
      {
        "b": "The fix.",
        "t": "Decode with the SDK or the published Whirlpool account layout for the program version you target."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The pool state account is a fixed 653-byte Anchor account; the current price and liquidity live in the state fields at known offsets."
        ],
        "code": {
          "lines": [
            "// fields (Anchor account)",
            "whirlpoolsConfig, bump, tickSpacing, feeRate, protocolFeeRate",
            "sqrtPrice (u128 Q64.64), tick (i32), liquidity (u128)",
            "tokenMintA, tokenMintB, tokenVaultA, tokenVaultB",
            "feeGrowthGlobalA, feeGrowthGlobalB, rewardLastUpdatedTimestamp"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account is read with the wrong number of mints or the wrong token order and price is inverted.",
          "A byte slice offset changed after a program upgrade and the client breaks.",
          "The pool's tokenMintA/B are not sorted, so the client assumes wrong ordering."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decode with the SDK or the published Whirlpool account layout for the program version you target.",
          "Read mints and vaults from the account instead of deriving them.",
          "Check the program id to confirm you are reading the Orca Whirlpool state and not a fork."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read an Orca Whirlpool account's state layout?",
        "a": "An Orca Whirlpool account stores its configuration (mint A, mint B, tick spacing, fee rate, protocol fee rate), its current state (sqrt price in Q64.64, tick, liquidity), the token vault addresses, and fee, protocol fee and reward growth globals. Clients decode the account with the Whirlpool IDL layout or the SDK's getWhirlpool helper rather than slicing bytes by hand."
      },
      {
        "q": "How do I get the price from sqrtPrice?",
        "a": "price = (sqrtPrice / 2^64)^2, adjusted for the decimals difference between token A and token B."
      },
      {
        "q": "What is feeRate in the pool?",
        "a": "It is the pool fee in hundredths of a basis point; 3000 corresponds to a 0.3% fee tier."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-oracle-price.html",
        "t": "What is the Orca Whirlpool oracle, and why do other Solana protocols read it?",
        "d": "Each Orca Whirlpool keeps its own on-chain TWAP oracle — a ring buffer of tick checkpoints written on every swap — which other Solana…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-tier-tick-spacing.html",
        "t": "Which fee tier and tick spacing should I pick for an Orca Whirlpool?",
        "d": "Pick the Orca Whirlpool fee tier by the pair's volatility: the lowest tiers (around 0.01–0.05%, built on tick spacing of 1–8) suit stable…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-fee-tier-config",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "Where are Orca Whirlpool fee tiers configured?",
    "shortQ": "Orca Whirlpool fee tiers come from a WhirlpoolsConfig account (feeAuthority and default values) plus each pool's own feeRate field set at creation. Fee tiers such as 0.01%, 0.05%, 0.30% and 1.00% correspond to different tick spacings, and the protocol takes a separate protocolFeeRate cut from the pool fee. A pool's fee cannot be changed by users; it is part of the pool's identity.",
    "title": "Orca Whirlpool Fee Tiers: WhirlpoolsConfig and Fee Rate | AutoCat",
    "desc": "Orca Whirlpool fee tiers come from a WhirlpoolsConfig account (feeAuthority and default values) plus each pool's own feeRate field set at creation.",
    "keywords": "solana orca whirlpool fee tier, orca · whirlpool, where are orca whirlpool fee tiers configured",
    "lede": "The pool's feeRate is stored in the pool state; the global config sets limits and the fee authority that can create new fee tiers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Orca Whirlpool fee tiers come from a WhirlpoolsConfig account (feeAuthority and default values) plus each pool's own feeRate field set at creation."
      },
      {
        "b": "Most common cause.",
        "t": "A client assumes feeRate 3000 means 0.30% and 300 means 0.03% without checking the units."
      },
      {
        "b": "The fix.",
        "t": "Read feeRate from the pool and divide by 10,000 (basis) or 1,000,000 depending on the field units in your decoder."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool's feeRate is stored in the pool state; the global config sets limits and the fee authority that can create new fee tiers."
        ],
        "code": {
          "lines": [
            "// pool state",
            "feeRate: 3000  -> 0.30% (units: 1e-6)",
            "protocolFeeRate: fraction of fee taken by protocol",
            "",
            "// fee tier -> tickSpacing mapping set in WhirlpoolsConfig extensions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A client assumes feeRate 3000 means 0.30% and 300 means 0.03% without checking the units.",
          "The protocol fee is not subtracted when computing LP fee APR.",
          "The pool uses a fee tier enabled in an extension config that the client did not load."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read feeRate from the pool and divide by 10,000 (basis) or 1,000,000 depending on the field units in your decoder.",
          "Subtract protocolFeeRate when estimating LP share of fees.",
          "Fetch the WhirlpoolsConfig for the pool to see the current fee tier to spacing mapping."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where are Orca Whirlpool fee tiers configured?",
        "a": "Orca Whirlpool fee tiers come from a WhirlpoolsConfig account (feeAuthority and default values) plus each pool's own feeRate field set at creation. Fee tiers such as 0.01%, 0.05%, 0.30% and 1.00% correspond to different tick spacings, and the protocol takes a separate protocolFeeRate cut from the pool fee. A pool's fee cannot be changed by users; it is part of the pool's identity."
      },
      {
        "q": "Can a pool's fee tier change?",
        "a": "No. The fee rate is fixed when the pool is created; a different tier means a different pool."
      },
      {
        "q": "Who receives the protocol fee?",
        "a": "The protocol fee is collected from swap fees by the position owner's collect and split with the protocol treasury."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-choose-price-range.html",
        "t": "How do I choose a price range for an Orca Whirlpool liquidity position?",
        "d": "Pick a lower and upper price where you expect the pair to trade: a narrow range earns more fees per dollar but goes idle quickly, a wide…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-tick-array-error.html",
        "t": "Why does Orca Whirlpool return “TickArrayNotFound” or a tick-array error?",
        "d": "Whirlpool stores prices in fixed tick arrays of 88 ticks, and the array for each price level a swap crosses has to be initialized and…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-swap-estimate-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Orca · Whirlpool",
    "question": "How do I simulate an Orca Whirlpool swap before sending it?",
    "shortQ": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the price range, and the client can also simulate the built transaction. Use the quote to set otherAmountThreshold, add a slippage margin, then simulate the full transaction with replaceRecentBlockhash so an expired blockhash does not fail the test.",
    "title": "Orca Whirlpool Swap Simulation: Estimate with the SDK | AutoCat",
    "desc": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the price range, and the client can also simulate the built…",
    "keywords": "solana orca whirlpool swap estimate, orca · whirlpool, how do i simulate an orca whirlpool swap before sending it",
    "lede": "A CLMM swap's output depends on liquidity in every tick crossed, so estimation reads the pool plus the tick arrays rather than a simple constant-product formula.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the price range, and the client can also simulate the built transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The quote is computed with the tick arrays from a stale cache and the estimate is off."
      },
      {
        "b": "The fix.",
        "t": "Quote with the SDK and use the returned otherAmountThreshold with your slippage."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "A CLMM swap's output depends on liquidity in every tick crossed, so estimation reads the pool plus the tick arrays rather than a simple constant-product formula."
        ],
        "code": {
          "lines": [
            "const quote = await client.swapQuote({",
            "  whirlpoolAddress, swapAmount, amountSpecifiedIsInput: true, aToB: true,",
            "  slippageTolerance: new Percentage(1),",
            "});",
            "// quote.tokenEstOut, quote.otherAmountThreshold"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The quote is computed with the tick arrays from a stale cache and the estimate is off.",
          "The actual swap crosses more ticks than the quote because the pool moved between quote and send.",
          "The simulation runs without the latest blockhash and fails with BlockhashNotFound."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Quote with the SDK and use the returned otherAmountThreshold with your slippage.",
          "Simulate the final transaction with simulateTransaction before signing.",
          "Re-quote immediately before sending in volatile pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I simulate an Orca Whirlpool swap before sending it?",
        "a": "Orca's SDK exposes a swap quote function that computes the expected output using the pool's current state and the tick arrays across the price range, and the client can also simulate the built transaction. Use the quote to set otherAmountThreshold, add a slippage margin, then simulate the full transaction with replaceRecentBlockhash so an expired blockhash does not fail the test."
      },
      {
        "q": "Is the quote guaranteed?",
        "a": "No. It is an estimate from pool state at a slot; the swap executes at the state of the slot it lands in."
      },
      {
        "q": "Why does a quote fail with no tick array?",
        "a": "The price range the swap would cross includes an uninitialized tick array; the quote needs it to compute the result."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-ticks-to-price-calc.html",
        "t": "How do I convert Orca Whirlpool ticks into a lower and upper price?",
        "d": "On an Orca Whirlpool, human price of token B per token A equals 1.0001 to the tick power multiplied by 10 to the (decimalsA minus…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-position-nft-transfer.html",
        "t": "How do I transfer or sell an Orca Whirlpool liquidity position?",
        "d": "An Orca Whirlpool position is an NFT: sending that NFT to another wallet moves the liquidity, the tick range and any unclaimed fees with it…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-bin-array-bitmap",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "How do DLMM bin arrays and their bitmap work?",
    "shortQ": "Meteora DLMM splits a liquidity pool into bins, each bin a fixed price point spaced by bin step, and groups 70 bins into a bin array account. Each bin array stores a bitmap whose bits mark which bins hold liquidity, letting a swap find the next non-empty bin without reading every bin. The pool state also keeps a bitmap of which bin array indexes exist, so swaps can jump across arrays.",
    "title": "Meteora DLMM Bin Arrays: Bitmap and Bin Step | AutoCat",
    "desc": "Meteora DLMM splits a liquidity pool into bins, each bin a fixed price point spaced by bin step, and groups 70 bins into a bin array account.",
    "keywords": "solana meteora dlmm bin array, meteora · dlmm, how do dlmm bin arrays and their bitmap work",
    "lede": "Bin arrays are the storage unit of DLMM; the bitmap answers 'is there liquidity in this bin' in one bit check.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Meteora DLMM splits a liquidity pool into bins, each bin a fixed price point spaced by bin step, and groups 70 bins into a bin array account."
      },
      {
        "b": "Most common cause.",
        "t": "The swap transaction does not include enough bin arrays for the amount and stops at the array edge."
      },
      {
        "b": "The fix.",
        "t": "Include bin arrays in the order the swap crosses them, starting from the active bin's array."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Bin arrays are the storage unit of DLMM; the bitmap answers 'is there liquidity in this bin' in one bit check."
        ],
        "code": {
          "lines": [
            "// bin price = (1 + binStep / 10_000) ^ binId",
            "// 70 bins per bin array (BinArray::BINS_PER_ARRAY)",
            "// bitmap: active bin index -> next non-empty bin",
            "",
            "swap needs the bin arrays covering the swap direction"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The swap transaction does not include enough bin arrays for the amount and stops at the array edge.",
          "The client lists bin arrays in the wrong order, so the swap reads the wrong array first.",
          "The bin step is used as a percentage (2 = 2%) instead of basis points (2 = 0.02%)."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include bin arrays in the order the swap crosses them, starting from the active bin's array.",
          "Use the SDK's swapQuote to see how many bin arrays the swap needs.",
          "Treat binStep as basis points: 10 means a 0.10% gap between bins."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DLMM bin arrays and their bitmap work?",
        "a": "Meteora DLMM splits a liquidity pool into bins, each bin a fixed price point spaced by bin step, and groups 70 bins into a bin array account. Each bin array stores a bitmap whose bits mark which bins hold liquidity, letting a swap find the next non-empty bin without reading every bin. The pool state also keeps a bitmap of which bin array indexes exist, so swaps can jump across arrays."
      },
      {
        "q": "What is the active bin?",
        "a": "The bin containing the current price; liquidity there is both token X and Y, while other bins are one-sided."
      },
      {
        "q": "Why does a small swap still need 2-3 bin arrays?",
        "a": "The swap walks bins from the active one outward, crossing bin array boundaries as the price moves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dynamic-bonding-curve-dbc.html",
        "t": "What is Meteora's Dynamic Bonding Curve (DBC), and how does a token graduate from it?",
        "d": "Meteora's Dynamic Bonding Curve is a launch program (dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN) that launchpads such as Bags, Believe and…"
      },
      {
        "h": "/qa/solana-meteora-damm-vs-dlmm.html",
        "t": "What is the difference between Meteora's DAMM and DLMM pools?",
        "d": "Meteora's DAMM (Dynamic AMM) is a full-range pool where liquidity covers the whole price curve with a dynamic fee, while DLMM is a…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-swap2-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "What is the swap2 instruction in Meteora DLMM?",
    "shortQ": "Meteora DLMM's swap2 instruction is the current swap interface: it takes the pool, the user's token accounts, the bin arrays as remaining accounts, and a data payload that encodes the amount, the other amount threshold and the swap mode (exact input or exact output). It replaced the older swap instruction to let the caller choose exact-in versus exact-out and to pass bin arrays dynamically.",
    "title": "Meteora DLMM swap2: Exact In or Out with Remaining Accounts | AutoCat",
    "desc": "Meteora DLMM's swap2 instruction is the current swap interface: it takes the pool, the user's token accounts, the bin arrays as remaining accounts, and a data payload that encodes the amount, the…",
    "keywords": "solana meteora dlmm swap2 instruction, meteora · dlmm, what is the swap2 instruction in meteora dlmm",
    "lede": "DLMM swaps cross bins; swap2 takes the bin arrays as remaining accounts so the client lists exactly the ones the trade needs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Meteora DLMM's swap2 instruction is the current swap interface: it takes the pool, the user's token accounts, the bin arrays as remaining accounts, and a data payload that encodes the amount, the other amount threshold and the swap mode (exact input or exact output)."
      },
      {
        "b": "Most common cause.",
        "t": "The instruction data uses the old swap layout on the swap2 discriminator and deserialization fails."
      },
      {
        "b": "The fix.",
        "t": "Use the Meteora DLMM SDK's swap method so swap2 data and bin arrays are built correctly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "DLMM swaps cross bins; swap2 takes the bin arrays as remaining accounts so the client lists exactly the ones the trade needs."
        ],
        "code": {
          "lines": [
            "// accounts: lbPair, binArrayBitmapExtension, reserveX, reserveY,",
            "//   userTokenIn, userTokenOut, tokenXMint, tokenYMint, oracle, hostFeeIn...,",
            "//   binArrays...",
            "// data: amount, otherAmountThreshold, swapForY, SwapMode::ExactIn/ExactOut"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The instruction data uses the old swap layout on the swap2 discriminator and deserialization fails.",
          "The bin arrays are insufficient or out of order for the amount.",
          "The other amount threshold is set in the wrong direction for exact-output mode."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Meteora DLMM SDK's swap method so swap2 data and bin arrays are built correctly.",
          "Quote first with the SDK and pass the suggested bin arrays.",
          "Set the threshold as minimum out for exact-in and maximum in for exact-out."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the swap2 instruction in Meteora DLMM?",
        "a": "Meteora DLMM's swap2 instruction is the current swap interface: it takes the pool, the user's token accounts, the bin arrays as remaining accounts, and a data payload that encodes the amount, the other amount threshold and the swap mode (exact input or exact output). It replaced the older swap instruction to let the caller choose exact-in versus exact-out and to pass bin arrays dynamically."
      },
      {
        "q": "Is swap2 the same as swap with different naming?",
        "a": "The newer interface adds exact-output and dynamic bin arrays; older examples showing swap will not match its data layout."
      },
      {
        "q": "What does swapForY mean?",
        "a": "It selects the direction: true swaps X to Y, false Y to X, based on the pair's token order."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-bin-step-meaning.html",
        "t": "What is bin step in a Meteora DLMM pool, and how does it move the price?",
        "d": "Bin step is the percentage price gap between adjacent Meteora DLMM bins, set as basis points when the pool is created: each bin has one…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-dynamic-fee-explained.html",
        "t": "How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?",
        "d": "Meteora DLMM pools charge a base fee plus a variable (dynamic) fee that rises when the pool price is volatile and falls when it is calm —…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-variable-parameters",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "What are variable parameters in a Meteora DLMM pool?",
    "shortQ": "A Meteora DLMM pool stores variable parameters: the variable fee control (which scales a volatility-driven fee as the bin moves), the max volatility accumulator, the swap fee percentage and the protocol share. These make fees rise when a swap moves the price far from the active bin, protecting LPs from toxic flow; the pool's fee info is derived from them on each swap.",
    "title": "Meteora DLMM Variable Parameters: Dynamic Fee and Swap Caps | AutoCat",
    "desc": "A Meteora DLMM pool stores variable parameters: the variable fee control (which scales a volatility-driven fee as the bin moves), the max volatility accumulator, the swap fee percentage and the…",
    "keywords": "solana meteora dlmm variable parameters, meteora · dlmm, what are variable parameters in a meteora dlmm pool",
    "lede": "DLMM's fee has a base component and a variable component that grows with the price movement of a swap; the variable parameters define the curve.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DLMM pool stores variable parameters: the variable fee control (which scales a volatility-driven fee as the bin moves), the max volatility accumulator, the swap fee percentage and the protocol share."
      },
      {
        "b": "Most common cause.",
        "t": "The client assumes a fixed fee and quotes a wrong output for a large swap."
      },
      {
        "b": "The fix.",
        "t": "Quote with the SDK, which applies the variable fee from the pool's current state."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "DLMM's fee has a base component and a variable component that grows with the price movement of a swap; the variable parameters define the curve."
        ],
        "code": {
          "lines": [
            "// static: baseFeePercentage, binStep",
            "// variable: variableFeeControl, volatilityAccumulator, maxVolatilityAccumulator",
            "// swap fee = base + variable(volatilityAccumulator)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client assumes a fixed fee and quotes a wrong output for a large swap.",
          "The variable fee is ignored in the slippage calculation and the swap returns less than the minimum.",
          "The protocol fee share is included in LP APR instead of being subtracted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote with the SDK, which applies the variable fee from the pool's current state.",
          "For large swaps, add slippage that accounts for the higher variable fee.",
          "Read the pool's Parameters and VariableParameters from state instead of hard-coding fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are variable parameters in a Meteora DLMM pool?",
        "a": "A Meteora DLMM pool stores variable parameters: the variable fee control (which scales a volatility-driven fee as the bin moves), the max volatility accumulator, the swap fee percentage and the protocol share. These make fees rise when a swap moves the price far from the active bin, protecting LPs from toxic flow; the pool's fee info is derived from them on each swap."
      },
      {
        "q": "Why did my swap fee look higher than the pool's base fee?",
        "a": "The variable fee component rises when the swap moves the active bin far; that is by design."
      },
      {
        "q": "Can variable parameters change?",
        "a": "Some can be updated by the pool's fee admin within limits set at creation."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-liquidity-shape-strategy.html",
        "t": "What are Spot, Curve and Bid-Ask shapes in Meteora DLMM?",
        "d": "When you deposit into a Meteora DLMM range you choose how liquidity is spread across its bins — Spot spreads it evenly, Curve concentrates…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-single-token-deposit.html",
        "t": "Can I deposit a single token into a Meteora DLMM position?",
        "d": "Yes — set the bin range entirely above or below the active bin so the position only needs one token, or use Meteora's Zap to swap part of…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-close-position-rent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "How do I close a Meteora DLMM position and reclaim rent?",
    "shortQ": "A Meteora DLMM position is an NFT-like position account holding liquidity in bins. To close it, remove all liquidity with removeLiquidityByRange (or removeAllLiquidity) so the position has zero liquidity, then send closePosition signed by the position owner; the instruction closes the position account and sends its rent lamports to the owner while the position NFT can be burned.",
    "title": "Meteora DLMM closePosition: Withdraw and Reclaim Rent | AutoCat",
    "desc": "A Meteora DLMM position is an NFT-like position account holding liquidity in bins. To close it, remove all liquidity with removeLiquidityByRange (or removeAllLiquidity) so the position has zero…",
    "keywords": "solana meteora dlmm close position, meteora · dlmm, how do i close a meteora dlmm position and reclaim rent",
    "lede": "Position accounts hold rent and bin liquidity; the program only allows closing when the position's liquidity is zero so funds are not lost.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DLMM position is an NFT-like position account holding liquidity in bins."
      },
      {
        "b": "Most common cause.",
        "t": "closePosition is called while bins still hold liquidity and fails."
      },
      {
        "b": "The fix.",
        "t": "Remove all liquidity across the full bin range, then call closePosition."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Position accounts hold rent and bin liquidity; the program only allows closing when the position's liquidity is zero so funds are not lost."
        ],
        "code": {
          "lines": [
            "removeLiquidityByRange(position, fromBinId, toBinId, bpsToRemove: 10_000)",
            "closePosition(position, positionOwner)",
            "",
            "// the rent returns to the position owner"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "closePosition is called while bins still hold liquidity and fails.",
          "removeLiquidityByRange does not cover the full bin range of the position and some bins remain.",
          "The position owner account passed is not the signer that owns the position."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Remove all liquidity across the full bin range, then call closePosition.",
          "Sign with the position owner and pass the position account and NFT accounts as required.",
          "After closing, burn or transfer the empty position NFT as the SDK suggests."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a Meteora DLMM position and reclaim rent?",
        "a": "A Meteora DLMM position is an NFT-like position account holding liquidity in bins. To close it, remove all liquidity with removeLiquidityByRange (or removeAllLiquidity) so the position has zero liquidity, then send closePosition signed by the position owner; the instruction closes the position account and sends its rent lamports to the owner while the position NFT can be burned."
      },
      {
        "q": "Can I keep the position NFT after closing?",
        "a": "Closing the position account removes the position; the NFT is burned or left empty depending on the flow, so transfer it before closing only if you know the outcome."
      },
      {
        "q": "Where do fees go on close?",
        "a": "Claim fees before or during withdrawal; unclaimed fees may be lost if the position account is closed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-dynamic-fee-explained.html",
        "t": "How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?",
        "d": "Meteora DLMM pools charge a base fee plus a variable (dynamic) fee that rises when the pool price is volatile and falls when it is calm —…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-bin-step-meaning.html",
        "t": "What is bin step in a Meteora DLMM pool, and how does it move the price?",
        "d": "Bin step is the percentage price gap between adjacent Meteora DLMM bins, set as basis points when the pool is created: each bin has one…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-initialize-position-bin-range",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "How do I choose the bin range when opening a Meteora DLMM position?",
    "shortQ": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or BidAsk that sets how liquidity is spread across the bins. The range should include the active bin for a balanced position; a narrow width concentrates liquidity (higher fee share, more rebalancing), a wide width spreads it (lower fee share per bin).",
    "title": "Meteora DLMM Position: lowerBinId, width and Strategy | AutoCat",
    "desc": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or BidAsk that sets how liquidity is spread across the bins.",
    "keywords": "solana meteora dlmm initialize position, meteora · dlmm, how do i choose the bin range when opening a meteora dlmm position",
    "lede": "DLMM positions hold liquidity in a contiguous range of bins; the width is limited (for example at most 70 bins) and the strategy shapes the deposit curve.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or BidAsk that sets how liquidity is spread across the bins."
      },
      {
        "b": "Most common cause.",
        "t": "The range does not include the active bin and the deposit becomes one-sided."
      },
      {
        "b": "The fix.",
        "t": "Center the range around the active bin and set width to the number of bins you can manage."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "DLMM positions hold liquidity in a contiguous range of bins; the width is limited (for example at most 70 bins) and the strategy shapes the deposit curve."
        ],
        "code": {
          "lines": [
            "initializePositionAndAddLiquidityByStrategy({",
            "  position,",
            "  lowerBinId, width,",
            "  strategyType: StrategyType.Spot, // Spot | Curve | BidAsk",
            "  userTokenX, userTokenY, amountX, amountY",
            "})"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The range does not include the active bin and the deposit becomes one-sided.",
          "Width exceeds the allowed maximum or lowerBinId + width leaves the bin array range.",
          "Amounts do not match the strategy's ratio and the deposit uses only one token."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Center the range around the active bin and set width to the number of bins you can manage.",
          "Use the SDK's getBinArrayForSwap/quote helpers to see the active bin.",
          "Pick Spot for stable pairs, Curve for concentrated near price, BidAsk for one-sided accumulation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I choose the bin range when opening a Meteora DLMM position?",
        "a": "Opening a Meteora DLMM position takes the lower bin id and the width (number of bins), and an optional strategy type such as Spot, Curve or BidAsk that sets how liquidity is spread across the bins. The range should include the active bin for a balanced position; a narrow width concentrates liquidity (higher fee share, more rebalancing), a wide width spreads it (lower fee share per bin)."
      },
      {
        "q": "What is the maximum position width?",
        "a": "DLMM caps a position's bin width (70 bins per array); positions wider than that need multiple positions."
      },
      {
        "q": "Do fees depend on the strategy?",
        "a": "The strategy changes how liquidity is distributed, so the fraction of swaps hitting your bins changes with it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-single-token-deposit.html",
        "t": "Can I deposit a single token into a Meteora DLMM position?",
        "d": "Yes — set the bin range entirely above or below the active bin so the position only needs one token, or use Meteora's Zap to swap part of…"
      },
      {
        "h": "/qa/solana-meteora-damm-vs-dlmm.html",
        "t": "What is the difference between Meteora's DAMM and DLMM pools?",
        "d": "Meteora's DAMM (Dynamic AMM) is a full-range pool where liquidity covers the whole price curve with a dynamic fee, while DLMM is a…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-claim-position-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "How do I claim fees from a Meteora DLMM position?",
    "shortQ": "Meteora DLMM accrues swap fees to a position as two fee amounts (feeX and feeY) that grow while swaps hit the position's bins. ClaimPositionFee transfers those accrued fees to the owner's token accounts; it does not remove liquidity, so the position keeps earning. Fees are paid in the pool's two tokens, and a position outside the active range accrues none until price returns.",
    "title": "Meteora DLMM claimPositionFee: Collecting Accrued Swap Fees | AutoCat",
    "desc": "Meteora DLMM accrues swap fees to a position as two fee amounts (feeX and feeY) that grow while swaps hit the position's bins.",
    "keywords": "solana meteora dlmm claim position, meteora · dlmm, how do i claim fees from a meteora dlmm position",
    "lede": "DLMM tracks fees per bin and per position; the claim instruction reads the position's fee fields and pays them out.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Meteora DLMM accrues swap fees to a position as two fee amounts (feeX and feeY) that grow while swaps hit the position's bins."
      },
      {
        "b": "Most common cause.",
        "t": "The position's fee fields include amounts already claimed and the UI subtracts nothing, showing a too-high number."
      },
      {
        "b": "The fix.",
        "t": "Call claimPositionFee with the position and the owner's token accounts for the pool's two mints."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "DLMM tracks fees per bin and per position; the claim instruction reads the position's fee fields and pays them out."
        ],
        "code": {
          "lines": [
            "claimPositionFee(position, positionOwner, tokenXAccount, tokenYAccount, ...)",
            "",
            "// position.feeInfos: feeX, feeY (base units)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position's fee fields include amounts already claimed and the UI subtracts nothing, showing a too-high number.",
          "The owner's token accounts are closed or the wrong mint, so the payout fails.",
          "The claim is expected to include liquidity, but ClaimPositionFee only pays fees."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call claimPositionFee with the position and the owner's token accounts for the pool's two mints.",
          "Refresh the position data after claiming; the fee fields are reset.",
          "If the price has been out of range, check that the position sits in active bins before expecting new fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim fees from a Meteora DLMM position?",
        "a": "Meteora DLMM accrues swap fees to a position as two fee amounts (feeX and feeY) that grow while swaps hit the position's bins. ClaimPositionFee transfers those accrued fees to the owner's token accounts; it does not remove liquidity, so the position keeps earning. Fees are paid in the pool's two tokens, and a position outside the active range accrues none until price returns."
      },
      {
        "q": "Does claiming fee reduce my liquidity?",
        "a": "No. The position's bin liquidity stays; only the accrued fee amounts are paid out."
      },
      {
        "q": "Are fees both tokens?",
        "a": "DLMM positions collect fees in token X and Y based on the swaps that crossed their bins."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-damm-vs-dlmm.html",
        "t": "What is the difference between Meteora's DAMM and DLMM pools?",
        "d": "Meteora's DAMM (Dynamic AMM) is a full-range pool where liquidity covers the whole price curve with a dynamic fee, while DLMM is a…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-rebalance-position.html",
        "t": "How do I rebalance a Meteora DLMM position, and what does it cost?",
        "d": "Withdraw the position, swap the token you now hold mostly into the ratio the new range needs, and open a new position around the active bin…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dbc-creator-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "Who earns creator fees on a Meteora Dynamic Bonding Curve token?",
    "shortQ": "On a Meteora Dynamic Bonding Curve (DBC) launch, the pool config sets a trading fee with a creator share: each buy or sell along the curve pays the trading fee, part goes to the protocol and part to the creator's fee account or the DBC virtual pool. The creator fee is claimed by the creator wallet through the DBC program's claim instruction, and after graduation the token's pool fees follow the migrated pool's rules.",
    "title": "Meteora DBC Creator Fee: Bonding Curve Trading Fees | AutoCat",
    "desc": "On a Meteora Dynamic Bonding Curve (DBC) launch, the pool config sets a trading fee with a creator share: each buy or sell along the curve pays the trading fee, part goes to the protocol and part to…",
    "keywords": "solana meteora dbc creator fee, meteora · dlmm, who earns creator fees on a meteora dynamic bonding curve token",
    "lede": "The bonding curve config stores the fee percentage and the creator's share; trades on the curve accrue fees to the creator accumulator.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On a Meteora Dynamic Bonding Curve (DBC) launch, the pool config sets a trading fee with a creator share: each buy or sell along the curve pays the trading fee, part goes to the protocol and part to the creator's fee account or the DBC virtual pool."
      },
      {
        "b": "Most common cause.",
        "t": "The creator expects fees after graduation from the curve; after migration the pool is a DAMM/DLMM and its own LP fee rules apply."
      },
      {
        "b": "The fix.",
        "t": "Read the DBC pool config for tradingFeeBps and creatorFeeShareBps."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The bonding curve config stores the fee percentage and the creator's share; trades on the curve accrue fees to the creator accumulator."
        ],
        "code": {
          "lines": [
            "// DBC pool config",
            "tradingFeeBps, creatorFeeShareBps",
            "// creator fees accrue on buys and sells on the curve",
            "claimCreatorFee(...)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The creator expects fees after graduation from the curve; after migration the pool is a DAMM/DLMM and its own LP fee rules apply.",
          "The creator fee is claimed from the wrong pool or with a wallet that is not the pool's creator.",
          "The creator share is confused with the protocol fee percentage in the config."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the DBC pool config for tradingFeeBps and creatorFeeShareBps.",
          "Claim creator fees with the creator wallet before and after migration as the program allows.",
          "After graduation, check which pool the token moved to and who owns its LP fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who earns creator fees on a Meteora Dynamic Bonding Curve token?",
        "a": "On a Meteora Dynamic Bonding Curve (DBC) launch, the pool config sets a trading fee with a creator share: each buy or sell along the curve pays the trading fee, part goes to the protocol and part to the creator's fee account or the DBC virtual pool. The creator fee is claimed by the creator wallet through the DBC program's claim instruction, and after graduation the token's pool fees follow the migrated pool's rules."
      },
      {
        "q": "Do creator fees continue after graduation?",
        "a": "The curve ends at graduation; fees after that come from the migrated pool's fee structure, which depends on who provided and owns the liquidity."
      },
      {
        "q": "Are creator fees guaranteed income?",
        "a": "No. They depend entirely on trading volume and the pool's fee configuration."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-damm-vs-dlmm.html",
        "t": "What is the difference between Meteora's DAMM and DLMM pools?",
        "d": "Meteora's DAMM (Dynamic AMM) is a full-range pool where liquidity covers the whole price curve with a dynamic fee, while DLMM is a…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-liquidity-shape-strategy.html",
        "t": "What are Spot, Curve and Bid-Ask shapes in Meteora DLMM?",
        "d": "When you deposit into a Meteora DLMM range you choose how liquidity is spread across its bins — Spot spreads it evenly, Curve concentrates…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-swap-allow-partial-fill",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "What does allowPartialFill do in a Meteora DLMM swap?",
    "shortQ": "allowPartialFill lets a DLMM swap fill only as much as the provided bin arrays contain and return the rest instead of failing. With it false, a swap that would cross beyond the bin arrays supplied reverts; with it true, the swap executes up to the available bins and the user receives less than the requested amount, still bounded by the otherAmountThreshold.",
    "title": "Meteora DLMM allowPartialFill: Filling What Liquidity Allows | AutoCat",
    "desc": "allowPartialFill lets a DLMM swap fill only as much as the provided bin arrays contain and return the rest instead of failing.",
    "keywords": "solana meteora dlmm swap allow, meteora · dlmm, what does allowpartialfill do in a meteora dlmm swap",
    "lede": "The swap walks only the bin arrays included in the transaction, so the maximum fill depends on how many arrays the client sent.",
    "short": [
      {
        "b": "The short answer.",
        "t": "allowPartialFill lets a DLMM swap fill only as much as the provided bin arrays contain and return the rest instead of failing."
      },
      {
        "b": "Most common cause.",
        "t": "Partial fill is enabled but the UI assumes the full amount swapped."
      },
      {
        "b": "The fix.",
        "t": "If you enable allowPartialFill, record the actual amounts swapped from the transaction's events."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The swap walks only the bin arrays included in the transaction, so the maximum fill depends on how many arrays the client sent."
        ],
        "code": {
          "lines": [
            "swap2({ amount, otherAmountThreshold, allowPartialFill: true, ... })",
            "",
            "// enough bin arrays -> full fill",
            "// too few, allowPartialFill true -> partial fill",
            "// too few, allowPartialFill false -> revert"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Partial fill is enabled but the UI assumes the full amount swapped.",
          "Partial fill is disabled and the swap fails because the client sent too few bin arrays.",
          "The otherAmountThreshold is set for a full fill and blocks the partial execution."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "If you enable allowPartialFill, record the actual amounts swapped from the transaction's events.",
          "Include all the bin arrays the quote says the swap will cross so the fill is complete.",
          "For exact fills, leave allowPartialFill false and compute the arrays with the SDK."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does allowPartialFill do in a Meteora DLMM swap?",
        "a": "allowPartialFill lets a DLMM swap fill only as much as the provided bin arrays contain and return the rest instead of failing. With it false, a swap that would cross beyond the bin arrays supplied reverts; with it true, the swap executes up to the available bins and the user receives less than the requested amount, still bounded by the otherAmountThreshold."
      },
      {
        "q": "Is a partial fill cheaper?",
        "a": "It uses only the bins provided, so it can use less compute, but the trade is smaller than requested."
      },
      {
        "q": "How do I know the fill amount?",
        "a": "Read the swap event or the token balance changes from the transaction; the instruction's amount is the maximum."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-rebalance-position.html",
        "t": "How do I rebalance a Meteora DLMM position, and what does it cost?",
        "d": "Withdraw the position, swap the token you now hold mostly into the ratio the new range needs, and open a new position around the active bin…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-vs-orca-whirlpool-lp.html",
        "t": "Meteora DLMM or Orca Whirlpool — which is better for a liquidity provider?",
        "d": "They solve the same problem in different shapes: Orca Whirlpool uses a continuous tick range with a fixed fee tier, while Meteora DLMM uses…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-position-width",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "What is the maximum width of a Meteora DLMM position?",
    "shortQ": "A Meteora DLMM position covers a contiguous set of bins from lowerBinId to lowerBinId + width − 1. The width is bounded by the bin array structure (70 bins per array) and the program's limit per position (70 bins), so wider liquidity needs several positions or a different strategy. The wider the range, the smaller the share of each swap that hits your bins.",
    "title": "Meteora DLMM Position Width: Bin Count Limits | AutoCat",
    "desc": "A Meteora DLMM position covers a contiguous set of bins from lowerBinId to lowerBinId + width − 1.",
    "keywords": "solana meteora dlmm position width, meteora · dlmm, what is the maximum width of a meteora dlmm position",
    "lede": "Positions store liquidity per bin inside bin arrays; a width that spans more than one array is not allowed for one position.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DLMM position covers a contiguous set of bins from lowerBinId to lowerBinId + width − 1."
      },
      {
        "b": "Most common cause.",
        "t": "Width greater than 70 is rejected by the program."
      },
      {
        "b": "The fix.",
        "t": "Keep width at or below 70 and center it on the active bin."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Positions store liquidity per bin inside bin arrays; a width that spans more than one array is not allowed for one position."
        ],
        "code": {
          "lines": [
            "lowerBinId = activeBinId - Math.floor(width / 2)",
            "width <= 70  (bins per bin array)",
            "position bins: lowerBinId .. lowerBinId + width - 1"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Width greater than 70 is rejected by the program.",
          "The computed lowerBinId is negative and out of the allowed bin range.",
          "The active bin falls outside the range, making the position one-sided."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep width at or below 70 and center it on the active bin.",
          "Use several positions for a wider effective range.",
          "Check the bin array range covered by the pool before choosing far-away bins."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum width of a Meteora DLMM position?",
        "a": "A Meteora DLMM position covers a contiguous set of bins from lowerBinId to lowerBinId + width − 1. The width is bounded by the bin array structure (70 bins per array) and the program's limit per position (70 bins), so wider liquidity needs several positions or a different strategy. The wider the range, the smaller the share of each swap that hits your bins."
      },
      {
        "q": "Can I add liquidity to an existing position beyond its width?",
        "a": "No. Increasing liquidity in a position keeps its bin range; widen by opening another position."
      },
      {
        "q": "Does a wider position reduce impermanent loss?",
        "a": "It reduces the share of fees per bin but still holds the same price exposure across its range."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-dynamic-fee-explained.html",
        "t": "How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?",
        "d": "Meteora DLMM pools charge a base fee plus a variable (dynamic) fee that rises when the pool price is volatile and falls when it is calm —…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-bin-step-meaning.html",
        "t": "What is bin step in a Meteora DLMM pool, and how does it move the price?",
        "d": "Bin step is the percentage price gap between adjacent Meteora DLMM bins, set as basis points when the pool is created: each bin has one…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dlmm-lock-release-points",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Meteora · DLMM",
    "question": "What are lock release points in a Meteora DLMM position?",
    "shortQ": "Lock release points are a Meteora DLMM farming feature: when a position is locked for a period, it earns extra reward points. The lock has a release point stored on the position; while the lock is active the position cannot be closed or its liquidity removed, and after the release point passes the owner can unlock and use the liquidity again. Locking is optional and only matters for farms that reward locked positions.",
    "title": "Meteora DLMM Lock Release Points: Farming Weight Boost | AutoCat",
    "desc": "Lock release points are a Meteora DLMM farming feature: when a position is locked for a period, it earns extra reward points.",
    "keywords": "solana meteora dlmm lock release, meteora · dlmm, what are lock release points in a meteora dlmm position",
    "lede": "The farm program reads the position's lock release point to give locked liquidity a larger reward share than unlocked liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lock release points are a Meteora DLMM farming feature: when a position is locked for a period, it earns extra reward points."
      },
      {
        "b": "Most common cause.",
        "t": "A locked position cannot be closed, and the user tries to withdraw liquidity before the release point."
      },
      {
        "b": "The fix.",
        "t": "Check the position's lock release points before planning to withdraw."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The farm program reads the position's lock release point to give locked liquidity a larger reward share than unlocked liquidity."
        ],
        "code": {
          "lines": [
            "lockReleasePoints: [{ bps, lockReleasePoint }]",
            "// lock period -> lockReleasePoint (slot/timestamp)",
            "// unlock_position after release point"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A locked position cannot be closed, and the user tries to withdraw liquidity before the release point.",
          "The lock is confused with token vesting; it applies to the LP position, not to the token.",
          "Reward points are expected without staking the position in the farm."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the position's lock release points before planning to withdraw.",
          "Unlock after the release point, then remove liquidity or close.",
          "Only lock if the farm rewards locked positions enough to justify the lockup."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are lock release points in a Meteora DLMM position?",
        "a": "Lock release points are a Meteora DLMM farming feature: when a position is locked for a period, it earns extra reward points. The lock has a release point stored on the position; while the lock is active the position cannot be closed or its liquidity removed, and after the release point passes the owner can unlock and use the liquidity again. Locking is optional and only matters for farms that reward locked positions."
      },
      {
        "q": "Does locking change the fee share?",
        "a": "No. Locking affects farm reward points, not the swap fees of the position."
      },
      {
        "q": "What happens when the lock expires?",
        "a": "The position stays locked until the owner sends the unlock instruction after the release point."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dlmm-single-token-deposit.html",
        "t": "Can I deposit a single token into a Meteora DLMM position?",
        "d": "Yes — set the bin range entirely above or below the active bin so the position only needs one token, or use Meteora's Zap to swap part of…"
      },
      {
        "h": "/qa/solana-meteora-dlmm-swap-slippage-exceeded.html",
        "t": "Why does a Meteora DLMM swap fail with slippage exceeded, and how do I set it?",
        "d": "A Meteora DLMM pool prices a swap across discrete liquidity bins and adds a dynamic fee when volatility rises, so a quote can move between…"
      }
    ]
  },
  {
    "slug": "solana-drift-initialize-user-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "How do I create a Drift user account and deposit?",
    "shortQ": "Before trading on Drift you initialize a user account (a PDA of the authority wallet and a subaccount id) with initializeUser, which allocates the account and its spot position slots, then deposit collateral into the user's spot balance with the deposit instruction. A wallet can have multiple subaccounts identified by a number; collateral is tracked per subaccount and can be moved between them.",
    "title": "Drift initializeUser: Creating the User Account and First Deposit | AutoCat",
    "desc": "Before trading on Drift you initialize a user account (a PDA of the authority wallet and a subaccount id) with initializeUser, which allocates the account and its spot position slots, then deposit…",
    "keywords": "solana drift initialize user account, drift · perps, how do i create a drift user account and deposit",
    "lede": "Drift keeps each trader's margin in a user account PDA that stores balances per spot market and perp positions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before trading on Drift you initialize a user account (a PDA of the authority wallet and a subaccount id) with initializeUser, which allocates the account and its spot position slots, then deposit collateral into the user's spot balance with the deposit instruction."
      },
      {
        "b": "Most common cause.",
        "t": "Deposit is sent before initializeUser, so the user account does not exist."
      },
      {
        "b": "The fix.",
        "t": "Call initializeUser first (the SDK does it automatically if the account is missing), then deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Drift keeps each trader's margin in a user account PDA that stores balances per spot market and perp positions."
        ],
        "code": {
          "lines": [
            "initializeUser(subAccountId, name)",
            "// then deposit",
            "deposit(marketIndex, amount, reduceOnly: false)",
            "",
            "// user PDA: [ \"user\", authority, subAccountId ]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Deposit is sent before initializeUser, so the user account does not exist.",
          "The deposit amount is in token base units but entered as UI units.",
          "The client uses subAccountId 0 for every wallet and overwrites another subaccount's settings."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call initializeUser first (the SDK does it automatically if the account is missing), then deposit.",
          "Convert amounts using the spot market's decimals before building the deposit.",
          "Choose the subAccountId deliberately; list existing subaccounts with the SDK."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a Drift user account and deposit?",
        "a": "Before trading on Drift you initialize a user account (a PDA of the authority wallet and a subaccount id) with initializeUser, which allocates the account and its spot position slots, then deposit collateral into the user's spot balance with the deposit instruction. A wallet can have multiple subaccounts identified by a number; collateral is tracked per subaccount and can be moved between them."
      },
      {
        "q": "Does Drift need a wrapped SOL account for SOL deposits?",
        "a": "Deposits use the spot market's mint; the SDK wraps or swaps as needed for the chosen market."
      },
      {
        "q": "How many subaccounts can I have?",
        "a": "A wallet can create several subaccounts with different ids; each has its own balances and positions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-subaccount-transfer-collateral.html",
        "t": "How do I create a Drift subaccount and move collateral between mine?",
        "d": "Drift keeps each trading account — called a subaccount — separate, holding its own collateral and positions; in the Drift app create a new…"
      },
      {
        "h": "/qa/solana-drift-deposit-not-credited-account.html",
        "t": "Why is my USDC deposit to Drift not showing, and does my Drift account need to be initialised first?",
        "d": "Drift credits deposits to a per-user subaccount that must exist before the deposit instruction runs, so USDC sent without initialising the…"
      }
    ]
  },
  {
    "slug": "solana-drift-deposit-collateral-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "Why is my Drift deposit not credited to my margin?",
    "shortQ": "A Drift deposit credits the chosen spot market's balance for your subaccount; it does not automatically become margin if the asset has a low collateral weight or is in a different market than your position. Deposits also fail or miscredit when the token account passed is not the market's vault or the depositing user account is a different subaccount than the one trading.",
    "title": "Drift Deposit Not Credited: Spot Market and Token Account Checks | AutoCat",
    "desc": "A Drift deposit credits the chosen spot market's balance for your subaccount; it does not automatically become margin if the asset has a low collateral weight or is in a different market than your…",
    "keywords": "solana drift deposit collateral instruction, drift · perps, why is my drift deposit not credited to my margin",
    "lede": "Drift separates spot balances from collateral value: each asset has an asset weight that decides how much borrow and margin it supports.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Drift deposit credits the chosen spot market's balance for your subaccount; it does not automatically become margin if the asset has a low collateral weight or is in a different market than your position."
      },
      {
        "b": "Most common cause.",
        "t": "The deposit went to subaccount 1 while the position trades on subaccount 0."
      },
      {
        "b": "The fix.",
        "t": "Check the user account's spot positions after deposit to see which market was credited."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Drift separates spot balances from collateral value: each asset has an asset weight that decides how much borrow and margin it supports."
        ],
        "code": {
          "lines": [
            "deposit(marketIndex, amount, reduceOnly)",
            "// then check user account:",
            "// spotPositions[i].scaledBalance, assetWeight, liabilityWeight"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The deposit went to subaccount 1 while the position trades on subaccount 0.",
          "The asset is accepted but its collateral weight is low (or zero), so free collateral barely moves.",
          "The deposit token account does not match the spot market's mint and vault."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the user account's spot positions after deposit to see which market was credited.",
          "Use the SDK's getDeposits or account fetch to confirm the subaccount and market.",
          "Keep collateral in assets with a high asset weight for margin."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Drift deposit not credited to my margin?",
        "a": "A Drift deposit credits the chosen spot market's balance for your subaccount; it does not automatically become margin if the asset has a low collateral weight or is in a different market than your position. Deposits also fail or miscredit when the token account passed is not the market's vault or the depositing user account is a different subaccount than the one trading."
      },
      {
        "q": "Is a deposit instantly available?",
        "a": "The balance is credited in the same transaction; the free collateral impact depends on the asset weight and existing positions."
      },
      {
        "q": "Can I withdraw deposited collateral immediately?",
        "a": "Subject to free collateral and the market's withdrawal limits; you cannot withdraw collateral that backs open positions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      },
      {
        "h": "/qa/solana-drift-perp-margin-liquidation.html",
        "t": "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
        "d": "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the…"
      }
    ]
  },
  {
    "slug": "solana-drift-order-types-oracle-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "What order types does Drift support (market, limit, oracle, trigger)?",
    "shortQ": "Drift's order params take an OrderType: market orders fill against the AMM or book at the current price, limit orders rest at a price, oracle orders use the oracle price with an optional offset, and trigger orders (stop loss, take profit, stop limit) activate when a condition price is crossed. Each order also has a position direction, base asset amount, and optional reduce-only or post-only flags.",
    "title": "Drift Order Types: Market, Limit, Oracle and Trigger Orders | AutoCat",
    "desc": "Drift's order params take an OrderType: market orders fill against the AMM or book at the current price, limit orders rest at a price, oracle orders use the oracle price with an optional offset, and…",
    "keywords": "solana drift order types oracle, drift · perps, what order types does drift support (market, limit, oracle, trigger)",
    "lede": "The order type decides when and how an order executes; Drift keepers trigger conditional orders and fill market/limit orders.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Drift's order params take an OrderType: market orders fill against the AMM or book at the current price, limit orders rest at a price, oracle orders use the oracle price with an optional offset, and trigger orders (stop loss, take profit, stop limit) activate when a condition price is crossed."
      },
      {
        "b": "Most common cause.",
        "t": "A trigger order's condition (above/below) is set opposite to the direction, so it never triggers."
      },
      {
        "b": "The fix.",
        "t": "Use the SDK's OrderType helpers so condition and direction encoding is correct."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The order type decides when and how an order executes; Drift keepers trigger conditional orders and fill market/limit orders."
        ],
        "code": {
          "lines": [
            "orderParams: {",
            "  orderType: OrderType.market() | limit(price) | oracle(offset) | triggered(condition, price, triggerPrice),",
            "  direction: PositionDirection.long() | short(),",
            "  baseAssetAmount, reduceOnly, postOnly, immediateOrCancel",
            "}"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A trigger order's condition (above/below) is set opposite to the direction, so it never triggers.",
          "An oracle order executes at the oracle price with DLOB slippage and the user expects a limit price.",
          "A limit order is placed post-only at a price that would cross and is rejected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the SDK's OrderType helpers so condition and direction encoding is correct.",
          "For stop loss on a long, trigger 'below' with a market or limit execution.",
          "Understand that oracle orders fill against the oracle with a slippage bound, not a resting limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What order types does Drift support (market, limit, oracle, trigger)?",
        "a": "Drift's order params take an OrderType: market orders fill against the AMM or book at the current price, limit orders rest at a price, oracle orders use the oracle price with an optional offset, and trigger orders (stop loss, take profit, stop limit) activate when a condition price is crossed. Each order also has a position direction, base asset amount, and optional reduce-only or post-only flags."
      },
      {
        "q": "What is a DLOB?",
        "a": "Drift's decentralized limit orderbook: resting limit and trigger orders kept in an off-chain-synced book and filled by the taker/keeper flow."
      },
      {
        "q": "Do trigger orders cost fees when placed?",
        "a": "Placing is a transaction fee; the fill pays trading fees like a normal trade."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-subaccount-transfer-collateral.html",
        "t": "How do I create a Drift subaccount and move collateral between mine?",
        "d": "Drift keeps each trading account — called a subaccount — separate, holding its own collateral and positions; in the Drift app create a new…"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      }
    ]
  },
  {
    "slug": "solana-drift-reduce-only-order",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "How does a reduce-only order work on Drift?",
    "shortQ": "A reduceOnly order can only shrink the existing perp position and never open a position in the opposite direction. If the order size is larger than the current position, the excess is ignored or rejected depending on the order type; reduceOnly protects against accidentally flipping long to short when a stop closes at a size that no longer matches.",
    "title": "Drift reduceOnly Orders: Closing Without Flipping Position | AutoCat",
    "desc": "A reduceOnly order can only shrink the existing perp position and never open a position in the opposite direction.",
    "keywords": "solana drift reduce only order, drift · perps, how does a reduce-only order work on drift",
    "lede": "The matching engine checks the position direction and size before filling a reduce-only order and caps the fill at the current position.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A reduceOnly order can only shrink the existing perp position and never open a position in the opposite direction."
      },
      {
        "b": "Most common cause.",
        "t": "reduceOnly is used without an open position and the order does nothing."
      },
      {
        "b": "The fix.",
        "t": "Always set reduceOnly on stop loss and take profit orders."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The matching engine checks the position direction and size before filling a reduce-only order and caps the fill at the current position."
        ],
        "code": {
          "lines": [
            "orderParams: { reduceOnly: true, direction: oppositeOfPosition, baseAssetAmount }",
            "",
            "// long 2 SOL, sell 3 SOL reduceOnly -> closes 2 SOL only"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "reduceOnly is used without an open position and the order does nothing.",
          "The direction is set to the same as the position, which conflicts with reducing.",
          "A stop loss is left non-reduce-only and after a manual close it opens a new opposite position."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always set reduceOnly on stop loss and take profit orders.",
          "Match direction to the side that reduces the position.",
          "Check position size right before sending a manual close."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a reduce-only order work on Drift?",
        "a": "A reduceOnly order can only shrink the existing perp position and never open a position in the opposite direction. If the order size is larger than the current position, the excess is ignored or rejected depending on the order type; reduceOnly protects against accidentally flipping long to short when a stop closes at a size that no longer matches."
      },
      {
        "q": "Does reduceOnly lock funds?",
        "a": "No. It only constrains how much the order can fill; the funds stay in your account and are not locked by the order."
      },
      {
        "q": "What happens to the excess amount?",
        "a": "The order fills at most the current position size; any remainder is ignored and does not open a new position in the opposite direction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-drift-vamm-jit-auction.html",
        "t": "How do Drift's vAMM and JIT auction fill a perp order on Solana?",
        "d": "Drift routes market orders and limit orders with auction parameters through a just-in-time Dutch auction: the acceptable price starts…"
      },
      {
        "h": "/qa/solana-drift-perp-margin-liquidation.html",
        "t": "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
        "d": "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the…"
      }
    ]
  },
  {
    "slug": "solana-drift-collateral-asset-weight",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "What is asset weight in Drift collateral calculations?",
    "shortQ": "Drift does not count a deposited asset at 100% as collateral: each spot market has an asset weight (and a liability weight for borrowing) set by the protocol. Your buying power uses deposits × asset weight minus liabilities × liability weight. Stablecoins and SOL have different weights, so a deposit of a lower-weight token raises free collateral less than its dollar value.",
    "title": "Drift Asset Weight: Collateral Value of Each Spot Asset | AutoCat",
    "desc": "Drift does not count a deposited asset at 100% as collateral: each spot market has an asset weight (and a liability weight for borrowing) set by the protocol.",
    "keywords": "solana drift collateral asset weight, drift · perps, what is asset weight in drift collateral calculations",
    "lede": "Margin is computed from weighted spot balances and perp PnL; the weights are a risk parameter updated by Drift's risk council.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Drift does not count a deposited asset at 100% as collateral: each spot market has an asset weight (and a liability weight for borrowing) set by the protocol."
      },
      {
        "b": "Most common cause.",
        "t": "Free collateral is computed using balances without weights and overestimates buying power."
      },
      {
        "b": "The fix.",
        "t": "Read assetWeight from the spot market account and apply it to the USD value."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Margin is computed from weighted spot balances and perp PnL; the weights are a risk parameter updated by Drift's risk council."
        ],
        "code": {
          "lines": [
            "freeCollateral = sum(spot_i * assetWeight_i) + perpPnl - liabilities",
            "// assetWeight 0.9 -> $100 deposit supports $90 of margin",
            "// liabilityWeight 1.1 -> borrowing $100 uses $110 of margin"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Free collateral is computed using balances without weights and overestimates buying power.",
          "A highly volatile token is deposited expecting full collateral value but its weight is much lower.",
          "Weights change after a risk update and an old simulation no longer matches."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read assetWeight from the spot market account and apply it to the USD value.",
          "Use the SDK's account helpers that compute free collateral with current weights.",
          "Keep margin buffers in high-weight assets for large positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is asset weight in Drift collateral calculations?",
        "a": "Drift does not count a deposited asset at 100% as collateral: each spot market has an asset weight (and a liability weight for borrowing) set by the protocol. Your buying power uses deposits × asset weight minus liabilities × liability weight. Stablecoins and SOL have different weights, so a deposit of a lower-weight token raises free collateral less than its dollar value."
      },
      {
        "q": "Who sets asset weights?",
        "a": "Drift's risk parameters are set by the protocol's risk authority and can change over time."
      },
      {
        "q": "Does asset weight affect withdrawals?",
        "a": "Withdrawals are checked against free collateral, so a low-weight asset supports less margin and less can be withdrawn."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-subaccount-transfer-collateral.html",
        "t": "How do I create a Drift subaccount and move collateral between mine?",
        "d": "Drift keeps each trading account — called a subaccount — separate, holding its own collateral and positions; in the Drift app create a new…"
      },
      {
        "h": "/qa/crypto-futures-drift-vamm-jit-auction.html",
        "t": "How do Drift's vAMM and JIT auction fill a perp order on Solana?",
        "d": "Drift routes market orders and limit orders with auction parameters through a just-in-time Dutch auction: the acceptable price starts…"
      }
    ]
  },
  {
    "slug": "solana-drift-maintenance-margin-ratio",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "What is Drift's maintenance margin ratio and when does liquidation start?",
    "shortQ": "Drift's maintenance margin ratio is the minimum margin required to keep a position open. A perp's maintenance requirement is its notional divided by the market's max leverage, and when total weighted collateral falls below the maintenance requirement the position becomes liquidatable. Initial margin, the requirement to open or add, is higher than maintenance; the gap is the buffer before liquidation.",
    "title": "Drift Maintenance Margin: Liquidation Threshold Explained | AutoCat",
    "desc": "Drift's maintenance margin ratio is the minimum margin required to keep a position open. A perp's maintenance requirement is its notional divided by the market's max leverage, and when total weighted…",
    "keywords": "solana drift maintenance margin ratio, drift · perps, what is drift's maintenance margin ratio and when does liquidation start",
    "lede": "Each market has margin ratio parameters (initial and maintenance); liquidation when margin ratio crosses the maintenance threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Drift's maintenance margin ratio is the minimum margin required to keep a position open."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidation is expected exactly at the initial margin level; the threshold is the lower maintenance level."
      },
      {
        "b": "The fix.",
        "t": "Read the market's margin ratio parameters and the user's weighted collateral before trading."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Each market has margin ratio parameters (initial and maintenance); liquidation when margin ratio crosses the maintenance threshold."
        ],
        "code": {
          "lines": [
            "maintenanceRequirement = notional / maxLeverage",
            "marginRatio = maintenanceRequirement / weightedCollateral",
            "// marginRatio >= 100% -> liquidatable",
            "// initial requirement > maintenance requirement"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Liquidation is expected exactly at the initial margin level; the threshold is the lower maintenance level.",
          "Notional is computed with the entry price instead of the mark/oracle price.",
          "Weighted collateral excludes other liabilities and the health looks better than it is."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the market's margin ratio parameters and the user's weighted collateral before trading.",
          "Watch the margin ratio shown by the SDK; add margin before it approaches 100%.",
          "Use reduce-only orders or lower leverage to avoid liquidation in volatile moves."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Drift's maintenance margin ratio and when does liquidation start?",
        "a": "Drift's maintenance margin ratio is the minimum margin required to keep a position open. A perp's maintenance requirement is its notional divided by the market's max leverage, and when total weighted collateral falls below the maintenance requirement the position becomes liquidatable. Initial margin, the requirement to open or add, is higher than maintenance; the gap is the buffer before liquidation."
      },
      {
        "q": "What happens during liquidation?",
        "a": "The liquidator closes the position and Drift charges a liquidation fee from the remaining collateral."
      },
      {
        "q": "Is the liquidation price the same as the margin ratio?",
        "a": "The margin ratio is the condition; the liquidation price is the price at which that condition is met."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-perp-margin-liquidation.html",
        "t": "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
        "d": "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the…"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      }
    ]
  },
  {
    "slug": "solana-drift-funding-rate-hour-update",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "How often does Drift update its funding rate?",
    "shortQ": "Drift updates each perp market's funding rate about once per hour from the difference between the mark price and the index (oracle) price. Funding is paid between longs and shorts on that schedule rather than continuously, and it accrues on your position when the funding update instruction runs; if nobody has updated the market, the payment catches up when it is next updated.",
    "title": "Drift Funding Rate: Hourly Update and Payment Timing | AutoCat",
    "desc": "Drift updates each perp market's funding rate about once per hour from the difference between the mark price and the index (oracle) price.",
    "keywords": "solana drift funding rate hour, drift · perps, how often does drift update its funding rate",
    "lede": "Funding rate = (mark price - index price) / index price scaled by a factor, applied for the elapsed funding period; the market stores lastFundingRateTs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Drift updates each perp market's funding rate about once per hour from the difference between the mark price and the index (oracle) price."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is treated as real-time and the displayed PnL does not match until the update runs."
      },
      {
        "b": "The fix.",
        "t": "Read the market's funding rate and the timestamp of the last update to see what will apply."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Funding rate = (mark price - index price) / index price scaled by a factor, applied for the elapsed funding period; the market stores lastFundingRateTs."
        ],
        "code": {
          "lines": [
            "fundingRate = (markTwap - oracleTwap) / oracleTwap * fundingPeriod",
            "// updateFundingRate is called about every hour",
            "lastFundingRateTs, cumulativeFundingRateLong/Short"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Funding is treated as real-time and the displayed PnL does not match until the update runs.",
          "A long position in a negative-funding market expects to earn but the sign is flipped.",
          "The market's funding period or max rate was changed and old assumptions are stale."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the market's funding rate and the timestamp of the last update to see what will apply.",
          "Check whether the funding is positive (longs pay) or negative (shorts pay) before sizing a position.",
          "Update the funding rate in your transaction for a fresh settlement when closing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How often does Drift update its funding rate?",
        "a": "Drift updates each perp market's funding rate about once per hour from the difference between the mark price and the index (oracle) price. Funding is paid between longs and shorts on that schedule rather than continuously, and it accrues on your position when the funding update instruction runs; if nobody has updated the market, the payment catches up when it is next updated."
      },
      {
        "q": "Is funding paid to Drift itself?",
        "a": "No. It is peer-to-peer between longs and shorts via the market's cumulative funding accounting."
      },
      {
        "q": "Where do I see the current funding rate?",
        "a": "In the perp market account fields and the Drift UI; the amount on your position is the funding rate times position size."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      },
      {
        "h": "/qa/solana-perp-dex-fees-compare-jupiter-drift.html",
        "t": "Jupiter Perps vs Drift vs Zeta: how do their fees and funding compare?",
        "d": "Jupiter Perps is pool-based and charges a trading fee on size plus an hourly borrow fee; Drift's vAMM charges a trading fee plus periodic…"
      }
    ]
  },
  {
    "slug": "solana-drift-spot-swap-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Drift · Perps",
    "question": "How does a spot swap work on Drift?",
    "shortQ": "Drift has its own spot AMM (the vAMM for each spot market) and a spot swap instruction: swap from one spot market's balance to another inside your user account, at the vAMM price with its fee, without withdrawing and re-depositing to a DEX. Spot swap also supports exact-out and reduce-only flags, and the resulting balances show in your spot positions.",
    "title": "Drift Spot Swap: Swapping Spot Balances Inside the Protocol | AutoCat",
    "desc": "Drift has its own spot AMM (the vAMM for each spot market) and a spot swap instruction: swap from one spot market's balance to another inside your user account, at the vAMM price with its fee,…",
    "keywords": "solana drift spot swap instruction, drift · perps, how does a spot swap work on drift",
    "lede": "The spot AMM prices the swap against the market's virtual liquidity, which is updated along with the oracle price and the market's liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Drift has its own spot AMM (the vAMM for each spot market) and a spot swap instruction: swap from one spot market's balance to another inside your user account, at the vAMM price with its fee, without withdrawing and re-depositing to a DEX."
      },
      {
        "b": "Most common cause.",
        "t": "The swap is compared with a DEX quote and looks expensive because the vAMM fee and price impact differ."
      },
      {
        "b": "The fix.",
        "t": "Use the SDK's swap quote to compare Drift's spot price with a DEX before choosing a venue."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The spot AMM prices the swap against the market's virtual liquidity, which is updated along with the oracle price and the market's liquidity."
        ],
        "code": {
          "lines": [
            "swap({ inMarketIndex, outMarketIndex, amount, swapMode, reduceOnly })",
            "",
            "// result: spotPositions[in].scaledBalance decreases",
            "//         spotPositions[out].scaledBalance increases"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The swap is compared with a DEX quote and looks expensive because the vAMM fee and price impact differ.",
          "The input balance is in the wrong market index (e.g., USDC market 0 vs SOL market 1).",
          "Reduce-only is set without an existing position and the swap does not execute."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the SDK's swap quote to compare Drift's spot price with a DEX before choosing a venue.",
          "Confirm the market indexes and amounts from the spot markets list.",
          "Check the balances after the swap in the user account."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a spot swap work on Drift?",
        "a": "Drift has its own spot AMM (the vAMM for each spot market) and a spot swap instruction: swap from one spot market's balance to another inside your user account, at the vAMM price with its fee, without withdrawing and re-depositing to a DEX. Spot swap also supports exact-out and reduce-only flags, and the resulting balances show in your spot positions."
      },
      {
        "q": "Is Drift spot swap the same as Jupiter?",
        "a": "No. It swaps balances inside Drift at its vAMM price; Jupiter routes through external pools."
      },
      {
        "q": "Can I withdraw the swapped token?",
        "a": "Yes, as long as the resulting free collateral covers your positions and the market allows withdrawals."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-perp-margin-liquidation.html",
        "t": "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
        "d": "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the…"
      },
      {
        "h": "/qa/solana-drift-deposit-not-credited-account.html",
        "t": "Why is my USDC deposit to Drift not showing, and does my Drift account need to be initialised first?",
        "d": "Drift credits deposits to a per-user subaccount that must exist before the deposit instruction runs, so USDC sent without initialising the…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-init-obligation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "What is a Kamino Lend obligation account and how do I create one?",
    "shortQ": "In Kamino Lend, an obligation is the per-user account that records your deposits (collateral) and borrows across reserves. You create it with initObligation (an obligation PDA of the owner and a seed) and then deposit into reserves by referencing that obligation; one wallet can have several obligations, each with its own health factor and liquidation threshold.",
    "title": "Kamino Lend Obligation: Creating the Account and Obligation | AutoCat",
    "desc": "In Kamino Lend, an obligation is the per-user account that records your deposits (collateral) and borrows across reserves.",
    "keywords": "solana kamino lend init obligation, kamino · lend, what is a kamino lend obligation account and how do i create one",
    "lede": "Reserves hold liquidity; obligations hold each user's positions and are refreshed against the reserves before every action.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Kamino Lend, an obligation is the per-user account that records your deposits (collateral) and borrows across reserves."
      },
      {
        "b": "Most common cause.",
        "t": "A deposit is made without an obligation, so there is no account to credit the collateral to."
      },
      {
        "b": "The fix.",
        "t": "Create the obligation with the market's program id and use it in every deposit or borrow."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Reserves hold liquidity; obligations hold each user's positions and are refreshed against the reserves before every action."
        ],
        "code": {
          "lines": [
            "initObligation(obligation)",
            "// obligation PDA seeds: [\"obligation\", owner, seed, market]",
            "",
            "depositReserveLiquidityAndObligationCollateral(...)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A deposit is made without an obligation, so there is no account to credit the collateral to.",
          "Two obligations for one wallet and the UI shows only one of them.",
          "The obligation belongs to a different market and the reserve is not in that market."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Create the obligation with the market's program id and use it in every deposit or borrow.",
          "List all obligations for the wallet to find where collateral sits.",
          "Close empty obligations to recover rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Kamino Lend obligation account and how do I create one?",
        "a": "In Kamino Lend, an obligation is the per-user account that records your deposits (collateral) and borrows across reserves. You create it with initObligation (an obligation PDA of the owner and a seed) and then deposit into reserves by referencing that obligation; one wallet can have several obligations, each with its own health factor and liquidation threshold."
      },
      {
        "q": "Can I have multiple obligations?",
        "a": "Yes. Each is independent and has its own deposits, borrows and health."
      },
      {
        "q": "Is the obligation account rent costly?",
        "a": "It is larger than a token account because it stores many reserve entries; closing it returns the deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal larger…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "What fees does Kamino Multiply charge on a leveraged position?",
        "d": "Kamino Multiply builds leverage by looping supply and borrow through flash loans, so costs include the flash loan fee, DEX swap fees and…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-refresh-obligation-reserve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "Why does Kamino Lend ask me to refresh reserves before borrowing?",
    "shortQ": "Kamino Lend stores each reserve's interest and liquidity as a running index that must be updated whenever time passes, and the obligation's borrowed amounts depend on those indexes. Instructions such as borrow, withdraw and liquidate require the reserve and obligation to be refreshed first (refreshReserve and refreshObligation), which updates accrued interest before the health check runs; the SDK usually adds those instructions automatically.",
    "title": "Kamino Lend refreshReserve and refreshObligation Explained | AutoCat",
    "desc": "Kamino Lend stores each reserve's interest and liquidity as a running index that must be updated whenever time passes, and the obligation's borrowed amounts depend on those indexes.",
    "keywords": "solana kamino lend refresh obligation, kamino · lend, why does kamino lend ask me to refresh reserves before borrowing",
    "lede": "Lending indexes accrue interest lazily on refresh; a health check on stale indexes would be wrong, so the program requires fresh state in the same transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kamino Lend stores each reserve's interest and liquidity as a running index that must be updated whenever time passes, and the obligation's borrowed amounts depend on those indexes."
      },
      {
        "b": "Most common cause.",
        "t": "The client hand-builds a borrow without the refresh instructions and fails the freshness check."
      },
      {
        "b": "The fix.",
        "t": "Use the Kamino SDK's instructions, which prepend the refreshes."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Lending indexes accrue interest lazily on refresh; a health check on stale indexes would be wrong, so the program requires fresh state in the same transaction."
        ],
        "code": {
          "lines": [
            "refreshReserve(reserve)",
            "refreshObligation(obligation, [reserves...])",
            "// then borrow / withdraw / liquidate",
            "",
            "// the SDK builds them for you"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client hand-builds a borrow without the refresh instructions and fails the freshness check.",
          "The wrong reserve list is passed to refreshObligation and health is computed from partial data.",
          "The reserve is stale because no one touched it for a long time and interest jumps on refresh."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Kamino SDK's instructions, which prepend the refreshes.",
          "Pass every reserve the obligation touches to refreshObligation.",
          "Expect accrued interest to apply on refresh."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Kamino Lend ask me to refresh reserves before borrowing?",
        "a": "Kamino Lend stores each reserve's interest and liquidity as a running index that must be updated whenever time passes, and the obligation's borrowed amounts depend on those indexes. Instructions such as borrow, withdraw and liquidate require the reserve and obligation to be refreshed first (refreshReserve and refreshObligation), which updates accrued interest before the health check runs; the SDK usually adds those instructions automatically."
      },
      {
        "q": "Does refresh cost fees?",
        "a": "It costs a small compute fee like any instruction; the refresh is part of your transaction."
      },
      {
        "q": "What if a reserve is stale another way?",
        "a": "The program returns a stale reserve error; refresh it and retry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "What fees does Kamino Multiply charge on a leveraged position?",
        "d": "Kamino Multiply builds leverage by looping supply and borrow through flash loans, so costs include the flash loan fee, DEX swap fees and…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-liquidate-obligation-steps",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "How does liquidating an unhealthy Kamino Lend obligation work?",
    "shortQ": "A Kamino Lend obligation becomes liquidatable when its loan-to-value exceeds the liquidation threshold. A liquidator refreshes the reserves and obligation, repays part of the debt (typically up to a close factor percentage) and receives collateral plus a liquidation bonus. The liquidation instructions require fresh state and the relevant collateral and liquidity reserves in the same transaction.",
    "title": "Kamino Lend Liquidation: Obligation Health and Repay | AutoCat",
    "desc": "A Kamino Lend obligation becomes liquidatable when its loan-to-value exceeds the liquidation threshold.",
    "keywords": "solana kamino lend liquidate obligation, kamino · lend, how does liquidating an unhealthy kamino lend obligation work",
    "lede": "Health is computed as collateral value times liquidation threshold against debt value; crossing 100% opens the position to liquidation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Kamino Lend obligation becomes liquidatable when its loan-to-value exceeds the liquidation threshold."
      },
      {
        "b": "Most common cause.",
        "t": "The obligation's health is checked with stale prices or indexes, so the liquidation fails the freshness check."
      },
      {
        "b": "The fix.",
        "t": "Refresh both reserves and the obligation in the liquidation transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Health is computed as collateral value times liquidation threshold against debt value; crossing 100% opens the position to liquidation."
        ],
        "code": {
          "lines": [
            "refreshReserve(collateralReserve), refreshReserve(debtReserve)",
            "refreshObligation(obligation, [collateralReserve, debtReserve])",
            "liquidateObligationAndRedeemReserveCollateral(repayAmount)",
            "",
            "// receive collateral + liquidation bonus"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The obligation's health is checked with stale prices or indexes, so the liquidation fails the freshness check.",
          "The repay amount exceeds the close factor for one liquidation.",
          "The liquidator repays a debt whose reserve is paused or has no liquidity."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Refresh both reserves and the obligation in the liquidation transaction.",
          "Check obligation health with current prices before sizing the repay.",
          "Repay the maximum close factor per transaction and repeat if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does liquidating an unhealthy Kamino Lend obligation work?",
        "a": "A Kamino Lend obligation becomes liquidatable when its loan-to-value exceeds the liquidation threshold. A liquidator refreshes the reserves and obligation, repays part of the debt (typically up to a close factor percentage) and receives collateral plus a liquidation bonus. The liquidation instructions require fresh state and the relevant collateral and liquidity reserves in the same transaction."
      },
      {
        "q": "What is the liquidation bonus?",
        "a": "A percentage of the repaid value paid to the liquidator from the collateral; it is a risk parameter of the market."
      },
      {
        "q": "Can the borrower avoid liquidation?",
        "a": "By adding collateral or repaying debt before the LTV crosses the liquidation threshold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-ktoken-exchange-rate.html",
        "t": "What is a Kamino kToken, and why does its exchange rate rise?",
        "d": "A kToken is the receipt token you receive when you supply an asset to Kamino Lend. Its exchange rate is the total liquidity in the reserve…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-elevation-group-ltv",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "What is an elevation group in Kamino Lend?",
    "shortQ": "Elevation groups let Kamino Lend give a higher loan-to-value and lower liquidation threshold worsen-only to obligations that use a correlated set of collateral and debt (for example LSTs against SOL). The market defines group parameters (max LTV, liquidation threshold, borrowing caps); an obligation enters a group by calling the setUserElevationGroup instruction, and the health calculation then uses the group's parameters instead of the base reserve parameters.",
    "title": "Kamino Lend Elevation Groups: Higher LTV for Correlated Assets | AutoCat",
    "desc": "Elevation groups let Kamino Lend give a higher loan-to-value and lower liquidation threshold worsen-only to obligations that use a correlated set of collateral and debt (for example LSTs against SOL).",
    "keywords": "solana kamino lend elevation group, kamino · lend, what is an elevation group in kamino lend",
    "lede": "Correlated assets carry lower price risk together, so the risk engine allows more leverage when the entire obligation stays inside one group.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Elevation groups let Kamino Lend give a higher loan-to-value and lower liquidation threshold worsen-only to obligations that use a correlated set of collateral and debt (for example LSTs against SOL)."
      },
      {
        "b": "Most common cause.",
        "t": "The obligation holds an asset not in the group and the elevation set fails or the group check is ignored."
      },
      {
        "b": "The fix.",
        "t": "Check the market's elevation groups and which reserves are included."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Correlated assets carry lower price risk together, so the risk engine allows more leverage when the entire obligation stays inside one group."
        ],
        "code": {
          "lines": [
            "// market elevation groups: id, maxLtv, liquidationThreshold, debtCap",
            "setUserElevationGroup(obligation, elevationGroupId)",
            "",
            "// health uses group LTV when all positions belong to the group"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The obligation holds an asset not in the group and the elevation set fails or the group check is ignored.",
          "The user expects the higher LTV without setting the elevation group on the obligation.",
          "The group's debt cap is reached and new borrowing is rejected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the market's elevation groups and which reserves are included.",
          "Set the elevation group on the obligation before borrowing at the higher LTV.",
          "Keep the obligation entirely within group assets, or leave the group first."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an elevation group in Kamino Lend?",
        "a": "Elevation groups let Kamino Lend give a higher loan-to-value and lower liquidation threshold worsen-only to obligations that use a correlated set of collateral and debt (for example LSTs against SOL). The market defines group parameters (max LTV, liquidation threshold, borrowing caps); an obligation enters a group by calling the setUserElevationGroup instruction, and the health calculation then uses the group's parameters instead of the base reserve parameters."
      },
      {
        "q": "Can I leave the elevation group?",
        "a": "Yes, set the elevation group back to none; the health check uses the base parameters again."
      },
      {
        "q": "Is the liquidation threshold the same as the max LTV?",
        "a": "No. Max LTV caps borrowing; the liquidation threshold is the higher level where liquidation starts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-lend-apy-utilization-change.html",
        "t": "Why does my Kamino Lend supply APY change every hour?",
        "d": "Kamino Lend's supply APY is driven by borrowers' interest and the market's utilisation: when more of the liquidity is borrowed, the borrow…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-borrow-rate-curve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "How is the Kamino Lend borrow rate determined?",
    "shortQ": "Kamino Lend sets each reserve's borrow rate from its utilization: the share of supplied liquidity that is borrowed. The rate follows a piecewise curve that rises slowly until an optimal utilization (often around 80-90%) and steeply above it to keep liquidity available. Interest accrues to borrowers via the cumulative borrow rate index refreshed on each action, and suppliers earn that interest minus a protocol fee.",
    "title": "Kamino Lend Borrow Rate: Utilization Curve and Interest Accrual | AutoCat",
    "desc": "Kamino Lend sets each reserve's borrow rate from its utilization: the share of supplied liquidity that is borrowed.",
    "keywords": "solana kamino lend borrow rate, kamino · lend, how is the kamino lend borrow rate determined",
    "lede": "Utilization = total borrowed / total supplied; the curve maps utilization to an annual rate, and the rate index accrues over time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kamino Lend sets each reserve's borrow rate from its utilization: the share of supplied liquidity that is borrowed."
      },
      {
        "b": "Most common cause.",
        "t": "The displayed APY is a point-in-time value; rates change as utilization moves."
      },
      {
        "b": "The fix.",
        "t": "Check current utilization and the curve's optimal point before borrowing or supplying."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Utilization = total borrowed / total supplied; the curve maps utilization to an annual rate, and the rate index accrues over time."
        ],
        "code": {
          "lines": [
            "utilization = borrowed / (available + borrowed)",
            "borrowRate = curve(utilization)   // piecewise linear",
            "// above optimal: rate rises steeply",
            "// index refreshed with refreshReserve"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The displayed APY is a point-in-time value; rates change as utilization moves.",
          "Borrowers compare the rate without accounting for interest compounding in the index.",
          "A large withdrawal changes utilization sharply and the rate jumps."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check current utilization and the curve's optimal point before borrowing or supplying.",
          "For suppliers, high utilization means high APY but lower available withdrawal liquidity.",
          "Account for the rate changing over the life of a loan."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the Kamino Lend borrow rate determined?",
        "a": "Kamino Lend sets each reserve's borrow rate from its utilization: the share of supplied liquidity that is borrowed. The rate follows a piecewise curve that rises slowly until an optimal utilization (often around 80-90%) and steeply above it to keep liquidity available. Interest accrues to borrowers via the cumulative borrow rate index refreshed on each action, and suppliers earn that interest minus a protocol fee."
      },
      {
        "q": "Why can withdrawals fail at high utilization?",
        "a": "Most of the liquidity is borrowed; withdrawals are limited by the reserve's available liquidity and withdrawal caps."
      },
      {
        "q": "Is the borrow APY the same as supplier APY?",
        "a": "No. Suppliers earn the borrow interest weighted by utilization, minus the protocol fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "What fees does Kamino Multiply charge on a leveraged position?",
        "d": "Kamino Multiply builds leverage by looping supply and borrow through flash loans, so costs include the flash loan fee, DEX swap fees and…"
      },
      {
        "h": "/qa/solana-kamino-multiply-leverage-liquidation.html",
        "t": "How does Kamino Multiply work, and how do I avoid liquidation on a leveraged position?",
        "d": "Kamino Multiply loops a supply deposit and a borrow of the same asset on Kamino Lend to create a leveraged position (for example 2x–5x on…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-reserve-liquidity-supply",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "What is liquidity_supply and liquidity_available in a Kamino reserve?",
    "shortQ": "In a Kamino Lend reserve, liquiditySupply is the total of supplied tokens tracked in the reserve's liquidity index (including borrowed amounts), while liquidityAvailable is the tokens actually sitting in the reserve's token account. Borrowers can only draw from liquidityAvailable; suppliers' redeemable value comes from liquiditySupply. A reserve with high utilization has a small available amount and large supplied amount.",
    "title": "Kamino Reserve: liquiditySupply vs liquidityAvailable | AutoCat",
    "desc": "In a Kamino Lend reserve, liquiditySupply is the total of supplied tokens tracked in the reserve's liquidity index (including borrowed amounts), while liquidityAvailable is the tokens actually…",
    "keywords": "solana kamino lend reserve liquidity, kamino · lend, what is liquidity_supply and liquidity_available in a kamino reserve",
    "lede": "The reserve stores a liquidity index to track interest: liquiditySupply = available + borrowed (in scaled units), and each user's claim is computed through that index.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a Kamino Lend reserve, liquiditySupply is the total of supplied tokens tracked in the reserve's liquidity index (including borrowed amounts), while liquidityAvailable is the tokens actually sitting in the reserve's token account."
      },
      {
        "b": "Most common cause.",
        "t": "Available liquidity is read as the reserve's total supply and withdrawals are expected to always succeed."
      },
      {
        "b": "The fix.",
        "t": "Read both liquidityAvailable and liquiditySupply to see utilization and withdrawal capacity."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The reserve stores a liquidity index to track interest: liquiditySupply = available + borrowed (in scaled units), and each user's claim is computed through that index."
        ],
        "code": {
          "lines": [
            "liquiditySupply = liquidityAvailable + amountBorrowed (via index)",
            "// available is the real token balance in the reserve vault",
            "// withdraw is limited by liquidityAvailable"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Available liquidity is read as the reserve's total supply and withdrawals are expected to always succeed.",
          "The reserve's vault token balance differs from liquidityAvailable because of donations or fees not yet processed.",
          "Withdrawal caps are ignored when estimating how much can be withdrawn."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read both liquidityAvailable and liquiditySupply to see utilization and withdrawal capacity.",
          "Use the reserve's withdrawal cap and available amount when planning a large withdrawal.",
          "Check the reserve's token account balance with getTokenAccountBalance as a cross-check."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is liquidity_supply and liquidity_available in a Kamino reserve?",
        "a": "In a Kamino Lend reserve, liquiditySupply is the total of supplied tokens tracked in the reserve's liquidity index (including borrowed amounts), while liquidityAvailable is the tokens actually sitting in the reserve's token account. Borrowers can only draw from liquidityAvailable; suppliers' redeemable value comes from liquiditySupply. A reserve with high utilization has a small available amount and large supplied amount."
      },
      {
        "q": "Why can I not withdraw even though the reserve has lots of supply?",
        "a": "Most of the supply is borrowed; withdrawals depend on liquidityAvailable, not the total supplied."
      },
      {
        "q": "Do donated tokens increase my share?",
        "a": "Donations to the reserve vault not accounted in the index do not automatically belong to suppliers; the program tracks liquidity via its accounting fields."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-vault-withdraw-paused.html",
        "t": "Why is my Kamino vault withdrawal paused or delayed?",
        "d": "A Kamino vault can stop accepting withdrawals when its liquidity is lent out, during a cooldown, or while the vault is paused for an upgrade"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      }
    ]
  },
  {
    "slug": "solana-kamino-vault-withdraw-shares",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "How do Kamino Vault withdrawals convert shares to tokens?",
    "shortQ": "A Kamino Vault (automated liquidity vault) issues shares representing a proportional claim on the vault's assets. Withdrawing burns shares and pays out the current share price: tokens = shares × total assets / total supply (after fees). Some vaults have withdrawal cooldowns or liquidity limits, so a large withdrawal may need to wait or be split; the vault's share price changes with its strategy's performance.",
    "title": "Kamino Vault Withdraw: Shares, Exchange Rate and Cooldown | AutoCat",
    "desc": "A Kamino Vault (automated liquidity vault) issues shares representing a proportional claim on the vault's assets.",
    "keywords": "solana kamino vault withdraw shares, kamino · lend, how do kamino vault withdrawals convert shares to tokens",
    "lede": "Vault shares are an ERC-4626-style accounting: share value equals total vault assets divided by outstanding shares, and profits or losses change the price per share.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Kamino Vault (automated liquidity vault) issues shares representing a proportional claim on the vault's assets."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal amount is computed from the deposit amount, but the share price changed since then."
      },
      {
        "b": "The fix.",
        "t": "Quote the shares' current value from the vault state before withdrawing."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Vault shares are an ERC-4626-style accounting: share value equals total vault assets divided by outstanding shares, and profits or losses change the price per share."
        ],
        "code": {
          "lines": [
            "tokensOut = shares * vaultAssets / totalShares",
            "// fees may be taken on withdrawal",
            "withdraw(shares)",
            "// cooldown or lock if the vault has one"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal amount is computed from the deposit amount, but the share price changed since then.",
          "The vault's strategy has assets in illiquid positions and cannot pay out immediately.",
          "The user expects the original token amount and dislikes the share-price change."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote the shares' current value from the vault state before withdrawing.",
          "Check the vault's cooldown and liquidity rules for large withdrawals.",
          "Understand that the share price rises and falls with the vault's returns."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Kamino Vault withdrawals convert shares to tokens?",
        "a": "A Kamino Vault (automated liquidity vault) issues shares representing a proportional claim on the vault's assets. Withdrawing burns shares and pays out the current share price: tokens = shares × total assets / total supply (after fees). Some vaults have withdrawal cooldowns or liquidity limits, so a large withdrawal may need to wait or be split; the vault's share price changes with its strategy's performance."
      },
      {
        "q": "Is the vault share price fixed?",
        "a": "No. It reflects the vault's assets and fees, so it moves with the strategy's profit and loss."
      },
      {
        "q": "Does withdrawing incur a fee?",
        "a": "Some vaults charge withdrawal or performance fees; read the vault's fee settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "What fees does Kamino Multiply charge on a leveraged position?",
        "d": "Kamino Multiply builds leverage by looping supply and borrow through flash loans, so costs include the flash loan fee, DEX swap fees and…"
      },
      {
        "h": "/qa/solana-kamino-multiply-leverage-liquidation.html",
        "t": "How does Kamino Multiply work, and how do I avoid liquidation on a leveraged position?",
        "d": "Kamino Multiply loops a supply deposit and a borrow of the same asset on Kamino Lend to create a leveraged position (for example 2x–5x on…"
      }
    ]
  },
  {
    "slug": "solana-kamino-multiply-leverage-math",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Kamino · Lend",
    "question": "How does leverage work in Kamino Multiply?",
    "shortQ": "Kamino Multiply loops a collateral asset by depositing it, borrowing against it and swapping the borrow back into the collateral. Leverage is roughly 1 / (1 - LTV): at 75% LTV the max loop leverage is around 4x. Each loop reduces the distance to the liquidation threshold, which is why Multiply positions show a health value and a liquidation price based on collateral and debt prices.",
    "title": "Kamino Multiply: Leverage, LTV and Loop Math | AutoCat",
    "desc": "Kamino Multiply loops a collateral asset by depositing it, borrowing against it and swapping the borrow back into the collateral.",
    "keywords": "solana kamino multiply leverage math, kamino · lend, how does leverage work in kamino multiply",
    "lede": "Multiply is a leveraged position built from a Kamino Lend obligation; the leverage is the ratio of total collateral value to your own equity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kamino Multiply loops a collateral asset by depositing it, borrowing against it and swapping the borrow back into the collateral."
      },
      {
        "b": "Most common cause.",
        "t": "Maximum leverage is computed from the liquidation threshold instead of the max LTV."
      },
      {
        "b": "The fix.",
        "t": "Keep leverage well below the theoretical max and track health daily."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Multiply is a leveraged position built from a Kamino Lend obligation; the leverage is the ratio of total collateral value to your own equity."
        ],
        "code": {
          "lines": [
            "maxLeverage ~ 1 / (1 - LTV)",
            "// LTV 0.75 -> 4x",
            "equity = collateralValue - debtValue",
            "health = collateral * liquidationThreshold / debt"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Maximum leverage is computed from the liquidation threshold instead of the max LTV.",
          "Looping is done in one transaction without slippage limits on the swaps, getting a worse ratio.",
          "Health is expected to stay constant, but fees and interest reduce it over time."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep leverage well below the theoretical max and track health daily.",
          "Set slippage limits on each swap leg of the loop.",
          "Use the Multiply SDK which computes the loop amounts, debts and health."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does leverage work in Kamino Multiply?",
        "a": "Kamino Multiply loops a collateral asset by depositing it, borrowing against it and swapping the borrow back into the collateral. Leverage is roughly 1 / (1 - LTV): at 75% LTV the max loop leverage is around 4x. Each loop reduces the distance to the liquidation threshold, which is why Multiply positions show a health value and a liquidation price based on collateral and debt prices."
      },
      {
        "q": "What happens if health drops below 1?",
        "a": "The position is liquidatable: a liquidator repays the debt and takes collateral plus a bonus."
      },
      {
        "q": "Does Multiply work for any collateral?",
        "a": "Only assets Kamino Lend accepts as collateral and can be borrowed and swapped in the loop."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-multiply-leverage-liquidation.html",
        "t": "How does Kamino Multiply work, and how do I avoid liquidation on a leveraged position?",
        "d": "Kamino Multiply loops a supply deposit and a borrow of the same asset on Kamino Lend to create a leveraged position (for example 2x–5x on…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-max-5-transactions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "How many transactions can a Jito bundle contain?",
    "shortQ": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one contiguous block region). Each transaction in the bundle is executed in order and must not conflict; transactions beyond 5 or too large for the block are rejected by the block engine.",
    "title": "Jito Bundle Size Limit: Up to 5 Transactions per Bundle | AutoCat",
    "desc": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one contiguous block region).",
    "keywords": "solana jito bundle max 5, jito · bundles, how many transactions can a jito bundle contain",
    "lede": "The block engine forwards bundles to the leader for a single slot window; the limit keeps bundles atomic and small enough to schedule.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one contiguous block region)."
      },
      {
        "b": "Most common cause.",
        "t": "A bundle with 6 transactions is rejected by the block engine."
      },
      {
        "b": "The fix.",
        "t": "Group work into at most 5 transactions per bundle."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The block engine forwards bundles to the leader for a single slot window; the limit keeps bundles atomic and small enough to schedule."
        ],
        "code": {
          "lines": [
            "sendBundle({ transactions: [tx1, tx2, ...] })",
            "// max 5 transactions per bundle",
            "// all signed, base64 encoded, in order"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A bundle with 6 transactions is rejected by the block engine.",
          "Transactions in the bundle conflict on accounts or nonces and cannot be scheduled together.",
          "A transaction exceeds the 1,232-byte limit and the bundle fails validation."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Group work into at most 5 transactions per bundle.",
          "Make sure transactions in a bundle do not write the same accounts in conflicting order.",
          "Send a separate bundle for additional transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many transactions can a Jito bundle contain?",
        "a": "A Jito bundle contains at most 5 transactions, and the combined size is limited to what fits the block (the bundle is packed into one contiguous block region). Each transaction in the bundle is executed in order and must not conflict; transactions beyond 5 or too large for the block are rejected by the block engine."
      },
      {
        "q": "Are 5 transactions a hard limit?",
        "a": "Yes, the block engine accepts at most 5 transactions per bundle."
      },
      {
        "q": "Can a bundle span multiple slots?",
        "a": "No. A bundle targets one slot; if not landed it is dropped and you submit a new bundle."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-shredstream-low-latency.html",
        "t": "What is Jito ShredStream, and why do trading bots use it?",
        "d": "Jito ShredStream is a low-latency feed that relays Solana's transaction shreds from validators directly to subscribed services before full…"
      },
      {
        "h": "/qa/solana-jito-tip-accounts-gettipaccounts.html",
        "t": "How do I get Jito's current tip accounts and add a tip to my transaction?",
        "d": "Ask Jito's block engine for its tip accounts with the getTipAccounts JSON-RPC method rather than hardcoding addresses, pick one at random,…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-atomic-all-or-nothing",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "Is a Jito bundle atomic if one transaction fails?",
    "shortQ": "A Jito bundle is atomic: the validator executes all transactions in the bundle in order, and if any transaction in the bundle fails during execution the whole bundle reverts and none of its transactions land. That is useful for multi-step operations like launch-and-buy, but it also means a failing transaction costs you the landing slot even if the others were fine.",
    "title": "Jito Bundle Atomicity: All Transactions Land or None | AutoCat",
    "desc": "A Jito bundle is atomic: the validator executes all transactions in the bundle in order, and if any transaction in the bundle fails during execution the whole bundle reverts and none of its…",
    "keywords": "solana jito bundle atomic all, jito · bundles, is a jito bundle atomic if one transaction fails",
    "lede": "The bundle is scheduled as a contiguous group; the scheduler runs them together and aborts the bundle on failure, so no partial state persists.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Jito bundle is atomic: the validator executes all transactions in the bundle in order, and if any transaction in the bundle fails during execution the whole bundle reverts and none of its transactions land."
      },
      {
        "b": "Most common cause.",
        "t": "One transaction in the bundle fails and the earlier ones do not persist either."
      },
      {
        "b": "The fix.",
        "t": "Simulate each transaction (and the sequence) before sending a bundle."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The bundle is scheduled as a contiguous group; the scheduler runs them together and aborts the bundle on failure, so no partial state persists."
        ],
        "code": {
          "lines": [
            "// bundle: [create_pool, add_liquidity, buy]",
            "// if buy fails (slippage) -> the whole bundle is reverted",
            "// nothing lands on-chain (other than fees? no, reverted txs are not included)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "One transaction in the bundle fails and the earlier ones do not persist either.",
          "The user expects the first transaction to land even if the second fails.",
          "The failed transaction is due to a stale blockhash that invalidated the whole bundle."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Simulate each transaction (and the sequence) before sending a bundle.",
          "Keep each bundle's steps independent of volatile state where possible, with fresh blockhashes.",
          "Retry the bundle rather than expecting partial results."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a Jito bundle atomic if one transaction fails?",
        "a": "A Jito bundle is atomic: the validator executes all transactions in the bundle in order, and if any transaction in the bundle fails during execution the whole bundle reverts and none of its transactions land. That is useful for multi-step operations like launch-and-buy, but it also means a failing transaction costs you the landing slot even if the others were fine."
      },
      {
        "q": "Does a failed bundle pay fees?",
        "a": "Transactions in a reverted bundle are not included on-chain, so they are not charged as normal failed transactions; the bundle gets no landing."
      },
      {
        "q": "Can I send a single transaction as a bundle?",
        "a": "Yes, a bundle can contain one transaction; the tip still goes to the validator."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-mev-bundle-dropped.html",
        "t": "Why was my Jito bundle dropped, and how do I get it to land?",
        "d": "A Jito bundle is an atomic group of up to five transactions that only lands if that slot's leader runs Jito, the tip is worth including,…"
      },
      {
        "h": "/qa/solana-jito-bundle-status-check-rpc.html",
        "t": "How do I check whether my Jito bundle landed?",
        "d": "Keep the bundleId returned by sendBundle, poll getInflightBundleStatuses for its current state (Pending, Landed, Failed, Invalid) — and…"
      }
    ]
  },
  {
    "slug": "solana-jito-sendbundle-auth-uuid",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "How does Jito Block Engine authentication work for sendBundle?",
    "shortQ": "Jito's block engine authenticates sendBundle with an x-jito-auth header carrying a UUID you generate for your client or request; the tip must be paid in the same bundle. The public block engines accept unauthenticated or free-tier traffic with rate limits, while a dedicated split of the network needs an auth UUID or API key. Requests without a tip or with a reused auth can be throttled.",
    "title": "Jito Block Engine Auth: UUID and sendBundle Headers | AutoCat",
    "desc": "Jito's block engine authenticates sendBundle with an x-jito-auth header carrying a UUID you generate for your client or request; the tip must be paid in the same bundle.",
    "keywords": "solana jito sendbundle auth uuid, jito · bundles, how does jito block engine authentication work for sendbundle",
    "lede": "The block engine tracks requests by auth UUID for rate limiting and prioritization; sendBundle is a JSON-RPC call with a params array of base64 transactions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jito's block engine authenticates sendBundle with an x-jito-auth header carrying a UUID you generate for your client or request; the tip must be paid in the same bundle."
      },
      {
        "b": "Most common cause.",
        "t": "The auth header is missing and the block engine returns a 401 or rate limit."
      },
      {
        "b": "The fix.",
        "t": "Generate a UUID per client and send it in the x-jito-auth header."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The block engine tracks requests by auth UUID for rate limiting and prioritization; sendBundle is a JSON-RPC call with a params array of base64 transactions."
        ],
        "code": {
          "lines": [
            "headers: { \"x-jito-auth\": \"<uuid>\" }",
            "POST /api/v1/bundles  { \"jsonrpc\":\"2.0\", \"id\":1, \"method\":\"sendBundle\", \"params\":[[b64tx1, b64tx2]] }",
            "",
            "// responses return the bundle id"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The auth header is missing and the block engine returns a 401 or rate limit.",
          "The same UUID is shared across many clients and the rate limit is exhausted by others.",
          "The block engine URL is the wrong region or the wrong network (testnet vs mainnet)."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a UUID per client and send it in the x-jito-auth header.",
          "Use the block engine endpoint for the region nearest your leader connection.",
          "Handle 429 responses with backoff and rotate to another block engine at the same region."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Jito Block Engine authentication work for sendBundle?",
        "a": "Jito's block engine authenticates sendBundle with an x-jito-auth header carrying a UUID you generate for your client or request; the tip must be paid in the same bundle. The public block engines accept unauthenticated or free-tier traffic with rate limits, while a dedicated split of the network needs an auth UUID or API key. Requests without a tip or with a reused auth can be throttled."
      },
      {
        "q": "Is the Jito auth the same as a wallet key?",
        "a": "No. It is a request identifier for rate limits, not a signing key; transactions are still signed by the wallet."
      },
      {
        "q": "Do I need a tip for sendBundle?",
        "a": "Yes, a bundle without a tip transfer to a tip account is ignored or dropped."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-backrunning-vs-sandwiching-jito-bundle.html",
        "t": "What is backrunning versus sandwiching, and which one does a Jito bundle stop?",
        "d": "A sandwich is a buy before your swap and a sell after it, profiting from the price move your own trade causes, while a backrun is a trade…"
      },
      {
        "h": "/qa/solana-jito-bundle-auction-per-slot.html",
        "t": "How does Jito's block engine auction decide which bundles land?",
        "d": "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the…"
      }
    ]
  },
  {
    "slug": "solana-jito-tip-account-one-of-eight",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "Which account should receive a Jito tip and how do I check the list?",
    "shortQ": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to one of them. Call the getTipAccounts method on the block engine to fetch the current list, pick one at random per bundle to spread load, and send the tip as a SystemProgram transfer inside a transaction in the same bundle.",
    "title": "Jito Tip Accounts: One of the Current Tip Accounts | AutoCat",
    "desc": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to one of them.",
    "keywords": "solana jito tip account one, jito · bundles, which account should receive a jito tip and how do i check the list",
    "lede": "The validator reads the bundle's tip by summing transfers to the configured tip accounts; a transfer to any other account does not count as the tip.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to one of them."
      },
      {
        "b": "Most common cause.",
        "t": "The tip is sent to an old or fake tip account and the bundle is not prioritized."
      },
      {
        "b": "The fix.",
        "t": "Fetch getTipAccounts from the block engine regularly and pick randomly per bundle."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The validator reads the bundle's tip by summing transfers to the configured tip accounts; a transfer to any other account does not count as the tip."
        ],
        "code": {
          "lines": [
            "const accounts = await fetch(\"getTipAccounts\")",
            "// pick one randomly",
            "const tipIx = SystemProgram.transfer({ fromPubkey: payer, toPubkey: tipAccount, lamports: tip })",
            "",
            "// include tipIx in a bundle transaction"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tip is sent to an old or fake tip account and the bundle is not prioritized.",
          "The tip transfer is in a different bundle than the main transactions.",
          "The tip amount changes the transaction too much, and the blockhash or signing is stale."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch getTipAccounts from the block engine regularly and pick randomly per bundle.",
          "Put the tip transfer inside one of the bundle's transactions.",
          "Check the tip floor endpoint for the recent recommended tip."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which account should receive a Jito tip and how do I check the list?",
        "a": "Jito maintains a list of tip accounts (currently eight) and the block engine accepts a bundle's tip only if at least one transfer goes to one of them. Call the getTipAccounts method on the block engine to fetch the current list, pick one at random per bundle to spread load, and send the tip as a SystemProgram transfer inside a transaction in the same bundle."
      },
      {
        "q": "Can the tip be paid in any token?",
        "a": "No, the tip is a plain SOL transfer to one of the Jito tip accounts; no other token counts."
      },
      {
        "q": "What is the tip floor?",
        "a": "An API reporting recent bundle tips in lamports per CU or per bundle, used as a reference for how much to tip."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-bundle-auction-per-slot.html",
        "t": "How does Jito's block engine auction decide which bundles land?",
        "d": "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the…"
      },
      {
        "h": "/qa/solana-jito-tip-accounts-gettipaccounts.html",
        "t": "How do I get Jito's current tip accounts and add a tip to my transaction?",
        "d": "Ask Jito's block engine for its tip accounts with the getTipAccounts JSON-RPC method rather than hardcoding addresses, pick one at random,…"
      }
    ]
  },
  {
    "slug": "solana-jito-getinflightbundlestatuses",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "How do I check whether a Jito bundle landed?",
    "shortQ": "After sendBundle you get a bundle id; query getInflightBundleStatuses with that id to see its status: Invalid, Pending, Failed or Landed. A landed bundle appears in a block within a few slots, and the transaction signatures can then be confirmed through the normal RPC getSignatureStatuses. Bundles are only valid for one slot window, so a bundle still Pending past its window is effectively dropped.",
    "title": "Jito getInflightBundleStatuses: Bundle Status After sendBundle | AutoCat",
    "desc": "After sendBundle you get a bundle id; query getInflightBundleStatuses with that id to see its status: Invalid, Pending, Failed or Landed.",
    "keywords": "solana jito getinflightbundlestatuses, jito · bundles, how do i check whether a jito bundle landed",
    "lede": "The block engine tracks bundle lifecycle per slot: received, forwarded to the leader, landed in a block, or dropped.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After sendBundle you get a bundle id; query getInflightBundleStatuses with that id to see its status: Invalid, Pending, Failed or Landed."
      },
      {
        "b": "Most common cause.",
        "t": "The client assumes the bundle landed because sendBundle returned an id; an id only means it was accepted."
      },
      {
        "b": "The fix.",
        "t": "Poll getInflightBundleStatuses for the bundle id and treat Invalid or Failed after a slot as dropped."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The block engine tracks bundle lifecycle per slot: received, forwarded to the leader, landed in a block, or dropped."
        ],
        "code": {
          "lines": [
            "getInflightBundleStatuses([bundleId])",
            "// { status: \"Landed\", landed_slot: 312345678 }",
            "// or \"Pending\" | \"Failed\" | \"Invalid\"",
            "",
            "// confirm tx signatures with getSignatureStatuses as usual"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client assumes the bundle landed because sendBundle returned an id; an id only means it was accepted.",
          "The status is checked too late after the slot window and returns Invalid.",
          "The signature confirmation is skipped and the app thinks a pending transaction is confirmed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Poll getInflightBundleStatuses for the bundle id and treat Invalid or Failed after a slot as dropped.",
          "Confirm all bundle transaction signatures with getSignatureStatuses.",
          "Resubmit a fresh bundle with a new tip and blockhash when dropped."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether a Jito bundle landed?",
        "a": "After sendBundle you get a bundle id; query getInflightBundleStatuses with that id to see its status: Invalid, Pending, Failed or Landed. A landed bundle appears in a block within a few slots, and the transaction signatures can then be confirmed through the normal RPC getSignatureStatuses. Bundles are only valid for one slot window, so a bundle still Pending past its window is effectively dropped."
      },
      {
        "q": "What does Failed mean vs Invalid?",
        "a": "Failed means the bundle was forwarded but did not land (for example a conflicting transaction filled the block), Invalid means it was rejected before landing."
      },
      {
        "q": "Does Landed mean final?",
        "a": "Landed means it was included in a block at that slot; finality still follows normal cluster confirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-block-engine-endpoint-region.html",
        "t": "Which Jito block engine endpoint should I submit a bundle to?",
        "d": "Jito runs block engines in several regions (including New York, Amsterdam, Frankfurt, London, Salt Lake City and Tokyo) plus a general…"
      },
      {
        "h": "/qa/solana-jito-mev-bundle-dropped.html",
        "t": "Why was my Jito bundle dropped, and how do I get it to land?",
        "d": "A Jito bundle is an atomic group of up to five transactions that only lands if that slot's leader runs Jito, the tip is worth including,…"
      }
    ]
  },
  {
    "slug": "solana-jito-block-engine-rate-limit-429",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "Why is Jito's block engine returning 429 rate limits?",
    "shortQ": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower limits; bursts of sendBundle or status requests trigger throttling. Back off with exponential delay, reduce unnecessary getBundleStatuses polling, and distribute bundles across the regional block engine endpoints.",
    "title": "Jito Block Engine 429: Rate Limits and Backoff | AutoCat",
    "desc": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region.",
    "keywords": "solana jito block engine rate, jito · bundles, why is jito's block engine returning 429 rate limits",
    "lede": "Rate limiting is tracked per auth UUID and IP at the block engine entry point; 429 means the request was rejected before reaching the scheduler.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region."
      },
      {
        "b": "Most common cause.",
        "t": "Each transaction is wrapped in its own bundle and sent in a tight loop."
      },
      {
        "b": "The fix.",
        "t": "Batch status requests and poll less frequently (per slot window)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Rate limiting is tracked per auth UUID and IP at the block engine entry point; 429 means the request was rejected before reaching the scheduler."
        ],
        "code": {
          "lines": [
            "// 429 Too Many Requests",
            "// header may include retry-after",
            "// backoff: 200ms, 400ms, 800ms ...",
            "",
            "// reuse requests: one status query for many bundle ids"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Each transaction is wrapped in its own bundle and sent in a tight loop.",
          "Status polling runs every 50 ms for many bundles at once.",
          "The block engine URL is the global one with shared limits while the regional endpoint is available."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Batch status requests and poll less frequently (per slot window).",
          "Back off on 429 and spread over regional block engines.",
          "Track bundle outcomes so you do not resend bundles that already landed or failed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Jito's block engine returning 429 rate limits?",
        "a": "Jito's block engine returns 429 when your requests exceed the rate allowed for your auth UUID and region. Free/shared tiers have lower limits; bursts of sendBundle or status requests trigger throttling. Back off with exponential delay, reduce unnecessary getBundleStatuses polling, and distribute bundles across the regional block engine endpoints."
      },
      {
        "q": "Does a 429 mean my bundle failed?",
        "a": "No. The request was throttled before forwarding; the bundle was not sent by that call."
      },
      {
        "q": "Does Jito charge for sendBundle?",
        "a": "The tip pays the validator; block engine access is rate limited rather than charged per call."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-bundle-auction-per-slot.html",
        "t": "How does Jito's block engine auction decide which bundles land?",
        "d": "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the…"
      },
      {
        "h": "/qa/solana-jito-shredstream-low-latency.html",
        "t": "What is Jito ShredStream, and why do trading bots use it?",
        "d": "Jito ShredStream is a low-latency feed that relays Solana's transaction shreds from validators directly to subscribed services before full…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-tip-must-be-in-bundle",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jito · Bundles",
    "question": "Why did my Jito bundle get dropped even though I sent a tip?",
    "shortQ": "A Jito bundle is dropped when there is no tip transfer to a tip account inside the bundle's transactions, when the tip is too low for the current auction, or when the bundle's transactions conflict with earlier bundles in the block. The tip must be paid in a transaction included in the same bundle, not as a separate transaction sent elsewhere.",
    "title": "Jito Bundle Dropped: Tip Must Be Inside the Bundle | AutoCat",
    "desc": "A Jito bundle is dropped when there is no tip transfer to a tip account inside the bundle's transactions, when the tip is too low for the current auction, or when the bundle's transactions conflict…",
    "keywords": "solana jito bundle tip must, jito · bundles, why did my jito bundle get dropped even though i sent a tip",
    "lede": "The block engine computes the bundle's tip from the transfers inside it and ranks bundles by tip per compute unit for the leader slot.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Jito bundle is dropped when there is no tip transfer to a tip account inside the bundle's transactions, when the tip is too low for the current auction, or when the bundle's transactions conflict with earlier bundles in the block."
      },
      {
        "b": "Most common cause.",
        "t": "The tip transaction is sent separately with sendTransaction, so the bundle has no tip."
      },
      {
        "b": "The fix.",
        "t": "Include the tip transfer in a transaction of the bundle."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The block engine computes the bundle's tip from the transfers inside it and ranks bundles by tip per compute unit for the leader slot."
        ],
        "code": {
          "lines": [
            "// tip must be a SystemProgram.transfer in one of the bundle's txs",
            "// to a current Jito tip account",
            "// and large enough for the slot's auction"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tip transaction is sent separately with sendTransaction, so the bundle has no tip.",
          "The tip is below the slot's auction floor and a higher bundle wins the slot.",
          "The bundle's transactions conflict with another bundle that landed first."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include the tip transfer in a transaction of the bundle.",
          "Check recent tip levels and raise the tip if bundles are not landing.",
          "Avoid account conflicts with other bundles and retry with fresh blockhashes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my Jito bundle get dropped even though I sent a tip?",
        "a": "A Jito bundle is dropped when there is no tip transfer to a tip account inside the bundle's transactions, when the tip is too low for the current auction, or when the bundle's transactions conflict with earlier bundles in the block. The tip must be paid in a transaction included in the same bundle, not as a separate transaction sent elsewhere."
      },
      {
        "q": "Is a higher priority fee the same as a higher tip?",
        "a": "No. The priority fee goes to the cluster fee market; the Jito tip goes to the validator through the bundle auction."
      },
      {
        "q": "How do I know the tip was counted?",
        "a": "Only by the bundle landing; the block engine does not expose a detailed tip acceptance response."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-tip-not-landed.html",
        "t": "Why didn't my Jito bundle land even though I paid a tip?",
        "d": "A Jito bundle lands whole in one slot or not at all, and the tip is paid only when it lands"
      },
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      }
    ]
  },
  {
    "slug": "solana-sandwich-attack-how-it-works",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How does a sandwich attack work on Solana?",
    "shortQ": "A sandwich attacker sees a pending swap with a slippage tolerance, buys the same token just before it (front-run) pushing the price up, lets the victim's swap execute at the worse price, then sells immediately after (back-run) to capture the difference. On Solana this is usually built as Jito bundles or with high priority fees so all three transactions land in order in the same slot. Large slippage tolerance and thin liquidity make a profitable sandwich possible.",
    "title": "Solana Sandwich Attack: Front-run, Victim, Back-run Explained | AutoCat",
    "desc": "A sandwich attacker sees a pending swap with a slippage tolerance, buys the same token just before it (front-run) pushing the price up, lets the victim's swap execute at the worse price, then sells…",
    "keywords": "solana sandwich attack how it, solana · mev, how does a sandwich attack work on solana",
    "lede": "An AMM moves price with each trade; the victim's own trade pays the price impact between the attacker's buy and sell.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A sandwich attacker sees a pending swap with a slippage tolerance, buys the same token just before it (front-run) pushing the price up, lets the victim's swap execute at the worse price, then sells immediately after (back-run) to capture the difference."
      },
      {
        "b": "Most common cause.",
        "t": "The victim sets 10-50% slippage on a memecoin and the attacker can extract the full tolerance."
      },
      {
        "b": "The fix.",
        "t": "Set slippage to the minimum that reliably fills, not a large round number."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "An AMM moves price with each trade; the victim's own trade pays the price impact between the attacker's buy and sell."
        ],
        "code": {
          "lines": [
            "1. attacker buy -> price up",
            "2. victim swap executes at higher price",
            "3. attacker sell -> capture gain",
            "",
            "// defensible when: slippage small, liquidity deep, private/MEV-protected route"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The victim sets 10-50% slippage on a memecoin and the attacker can extract the full tolerance.",
          "A private transaction is assumed safe but it went through the public mempool.",
          "The swap route touches a thin pool where a small buy moves the price a lot."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set slippage to the minimum that reliably fills, not a large round number.",
          "Use a MEV-protected RPC or a router path that sends the transaction privately.",
          "Split very large trades or use limit/DCA orders instead of market swaps."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a sandwich attack work on Solana?",
        "a": "A sandwich attacker sees a pending swap with a slippage tolerance, buys the same token just before it (front-run) pushing the price up, lets the victim's swap execute at the worse price, then sells immediately after (back-run) to capture the difference. On Solana this is usually built as Jito bundles or with high priority fees so all three transactions land in order in the same slot. Large slippage tolerance and thin liquidity make a profitable sandwich possible."
      },
      {
        "q": "Is a sandwich attack illegal?",
        "a": "It is an on-chain trading strategy against the pool; it is not theft of keys, but it costs the victim the slippage they allowed."
      },
      {
        "q": "Can a wallet stop it?",
        "a": "Wallets reduce it by lowering slippage and routing through MEV-protected endpoints, but no setting removes it entirely."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-tip-vs-priority-fee.html",
        "t": "Do I need a Jito tip, a priority fee, or both?",
        "d": "Jito tip and priority fee, compared"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      }
    ]
  },
  {
    "slug": "solana-sandwich-detection-inner-instructions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How do I detect a sandwich attack in Solana transaction data?",
    "shortQ": "A sandwich shows up as two swaps on the same pool by the same fee payer in the same slot around the victim's swap: a buy before and a sell after, with the victim's transaction in the middle of the block. Look at each transaction's instructions and inner instructions (CPI) for DEX swap program calls on the same pool and mint, then group by slot and compare the fee payer and the ordering in the block.",
    "title": "Detecting Sandwich Attacks: Inner Instructions and Same Slot | AutoCat",
    "desc": "A sandwich shows up as two swaps on the same pool by the same fee payer in the same slot around the victim's swap: a buy before and a sell after, with the victim's transaction in the middle of the…",
    "keywords": "solana sandwich detection inner instructions, solana · mev, how do i detect a sandwich attack in solana transaction data",
    "lede": "Solana block data lists transactions in execution order; inner instructions show the actual DEX swaps a router performed inside the outer transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A sandwich shows up as two swaps on the same pool by the same fee payer in the same slot around the victim's swap: a buy before and a sell after, with the victim's transaction in the middle of the block."
      },
      {
        "b": "Most common cause.",
        "t": "Only outer instructions are scanned and router CPIs that actually swap are missed."
      },
      {
        "b": "The fix.",
        "t": "Parse inner instructions and map DEX program ids to pool and mint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Solana block data lists transactions in execution order; inner instructions show the actual DEX swaps a router performed inside the outer transaction."
        ],
        "code": {
          "lines": [
            "for each block slot:",
            "  group swaps by pool/mint",
            "  if swap A (buy) < victim swap < swap B (sell)",
            "  and A and B share fee payer/authority -> sandwich candidate",
            "",
            "// also compare price impact vs victim slippage"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only outer instructions are scanned and router CPIs that actually swap are missed.",
          "Transactions from the same block but different slots are grouped together.",
          "A market maker's normal two-sided trades are flagged as sandwiches."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Parse inner instructions and map DEX program ids to pool and mint.",
          "Order by transaction index in the block, then compare the pool state movement.",
          "Check whether the profit is consistent (attacker buys before, sells after) and the victim is sandwiched."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I detect a sandwich attack in Solana transaction data?",
        "a": "A sandwich shows up as two swaps on the same pool by the same fee payer in the same slot around the victim's swap: a buy before and a sell after, with the victim's transaction in the middle of the block. Look at each transaction's instructions and inner instructions (CPI) for DEX swap program calls on the same pool and mint, then group by slot and compare the fee payer and the ordering in the block."
      },
      {
        "q": "Where do I get inner instructions?",
        "a": "getTransaction with jsonParsed encoding returns meta.innerInstructions along with the outer message."
      },
      {
        "q": "Can a sandwich happen across slots?",
        "a": "Usually it is within one slot to avoid other traders stepping in; across-slot versions are possible but riskier."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  },
  {
    "slug": "solana-mev-backrun-arbitrage-bundle",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How does a backrun arbitrage bundle work on Solana?",
    "shortQ": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without front-running the victim. On Solana searchers submit a Jito bundle [victimTx, arbTx] so both land consecutively; the victim gets the price they saw, and the arb closes the gap between pools. A backrun is generally seen as less harmful than a sandwich because it does not worsen the victim's price.",
    "title": "Solana Backrun Arbitrage: Jito Bundles and Price Equalization | AutoCat",
    "desc": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without front-running the victim.",
    "keywords": "solana mev backrun arbitrage bundle, solana · mev, how does a backrun arbitrage bundle work on solana",
    "lede": "After a large swap in one pool, the price in that pool differs from other pools; the arbitrage trade buys cheap and sells expensive, restoring parity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without front-running the victim."
      },
      {
        "b": "Most common cause.",
        "t": "The arb transaction is signed to depend on exact post-victim balances and fails if another bundle lands first."
      },
      {
        "b": "The fix.",
        "t": "Simulate the victim transaction plus the arb in order with a local fork or simulateTransaction sequence."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "After a large swap in one pool, the price in that pool differs from other pools; the arbitrage trade buys cheap and sells expensive, restoring parity."
        ],
        "code": {
          "lines": [
            "bundle = [victimTransaction, arbTransaction]",
            "// arb buys on the pool priced low and sells on the pool priced high",
            "// atomic: both land or neither",
            "// Jito tip pays the validator"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The arb transaction is signed to depend on exact post-victim balances and fails if another bundle lands first.",
          "The bundle includes the victim transaction which is already signed and broadcast elsewhere.",
          "The profit is below the tip and transaction fees."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Simulate the victim transaction plus the arb in order with a local fork or simulateTransaction sequence.",
          "Price the Jito tip below expected profit but high enough to win the slot.",
          "Handle conflict by refreshing the arb for the new state."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a backrun arbitrage bundle work on Solana?",
        "a": "A backrun bundle places a trade immediately after a victim swap to capture the price difference the victim created between pools, without front-running the victim. On Solana searchers submit a Jito bundle [victimTx, arbTx] so both land consecutively; the victim gets the price they saw, and the arb closes the gap between pools. A backrun is generally seen as less harmful than a sandwich because it does not worsen the victim's price."
      },
      {
        "q": "How is a backrun different from a sandwich?",
        "a": "A backrun trades after the victim and improves pool prices; a sandwich trades before and after to worsen the victim's price."
      },
      {
        "q": "Can a backrun fail to land?",
        "a": "Yes. If another bundle wins the slot or state changes, the bundle is dropped or reverted atomically."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      },
      {
        "h": "/qa/solana-priority-fee-local-fee-market.html",
        "t": "What is a local fee market on Solana, and why does your fee depend on the accounts you write?",
        "d": "Solana executes transactions in parallel unless they write to the same account, so demand on one hot account — a popular token mint, a…"
      }
    ]
  },
  {
    "slug": "solana-mev-protection-rpc-endpoint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How do MEV-protected RPC endpoints protect a swap on Solana?",
    "shortQ": "An MEV-protected RPC endpoint sends a signed transaction directly to validators or through a private channel instead of the public transaction propagation network, so searchers do not see the pending swap to sandwich it. The transaction still lands on-chain in a slot; the endpoint may also add Jito-like routing or refuse transactions that look risky. It reduces exposure, but it does not change price impact or guarantee order.",
    "title": "Solana MEV-Protected RPC: Private Routes and Sandwich Defense | AutoCat",
    "desc": "An MEV-protected RPC endpoint sends a signed transaction directly to validators or through a private channel instead of the public transaction propagation network, so searchers do not see the pending…",
    "keywords": "solana mev protection rpc endpoint, solana · mev, how do mev-protected rpc endpoints protect a swap on solana",
    "lede": "Public gossip lets anyone see a pending transaction before it lands; private submission hides it until it is inside a block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An MEV-protected RPC endpoint sends a signed transaction directly to validators or through a private channel instead of the public transaction propagation network, so searchers do not see the pending swap to sandwich it."
      },
      {
        "b": "Most common cause.",
        "t": "The protected RPC is used but the transaction was also broadcast through the public endpoint by another tool."
      },
      {
        "b": "The fix.",
        "t": "Route all sends for the swap through the protected endpoint only."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Public gossip lets anyone see a pending transaction before it lands; private submission hides it until it is inside a block."
        ],
        "code": {
          "lines": [
            "// endpoint options in a wallet's custom RPC settings",
            "// sendTransaction to a protected endpoint",
            "// usually paid or limited per request"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The protected RPC is used but the transaction was also broadcast through the public endpoint by another tool.",
          "The protected endpoint only covers some transaction types or has rate limits.",
          "Users expect MEV protection to guarantee a better price than the quote."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Route all sends for the swap through the protected endpoint only.",
          "Keep slippage tight so any unexpected price move still reverts safely.",
          "Compare the landed price with the quote after confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do MEV-protected RPC endpoints protect a swap on Solana?",
        "a": "An MEV-protected RPC endpoint sends a signed transaction directly to validators or through a private channel instead of the public transaction propagation network, so searchers do not see the pending swap to sandwich it. The transaction still lands on-chain in a slot; the endpoint may also add Jito-like routing or refuse transactions that look risky. It reduces exposure, but it does not change price impact or guarantee order."
      },
      {
        "q": "Does a private route hide the trade after landing?",
        "a": "No. Once included in a block the trade is public; protection only covers the pending window."
      },
      {
        "q": "Is a protected RPC a guarantee against sandwiching?",
        "a": "No. It lowers the chance by hiding the transaction, but execution still depends on the block's ordering."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      },
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      }
    ]
  },
  {
    "slug": "solana-leader-slot-jito-auction-window",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How long does the Jito bundle auction last for a slot?",
    "shortQ": "Jito runs an auction for each leader slot: searchers submit bundles during a window of the slot (the final portion before the leader asks the block engine for a bundle) and the highest-tip bundle is chosen. The block engine forwards the winning bundle to the leader for that slot; if it does not arrive in time or fails the leader produces a block without it. Timing your bundle to arrive before the auction closes matters more than resending later.",
    "title": "Jito Bundle Auction Window: Slot Timing Explained | AutoCat",
    "desc": "Jito runs an auction for each leader slot: searchers submit bundles during a window of the slot (the final portion before the leader asks the block engine for a bundle) and the highest-tip bundle is…",
    "keywords": "solana leader slot jito auction, solana · mev, how long does the jito bundle auction last for a slot",
    "lede": "The leader's Jito client asks the block engine for a bundle for the current slot; the auction closes before the leader builds the block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jito runs an auction for each leader slot: searchers submit bundles during a window of the slot (the final portion before the leader asks the block engine for a bundle) and the highest-tip bundle is chosen."
      },
      {
        "b": "Most common cause.",
        "t": "A bundle sent after the auction closed waits for the next slot with a stale blockhash."
      },
      {
        "b": "The fix.",
        "t": "Send the bundle early in the slot with a fresh blockhash and a competitive tip."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The leader's Jito client asks the block engine for a bundle for the current slot; the auction closes before the leader builds the block."
        ],
        "code": {
          "lines": [
            "// timeline of a slot (~400ms)",
            "// 0-...   searcher sends bundles",
            "// auction closes -> leader receives best bundle",
            "// leader builds block with bundle at the end",
            "",
            "// a slot is about 400 ms"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A bundle sent after the auction closed waits for the next slot with a stale blockhash.",
          "Searchers resend the same bundle repeatedly within the slot and exhaust rate limits.",
          "The tip is high but the bundle arrives too late to be considered."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send the bundle early in the slot with a fresh blockhash and a competitive tip.",
          "Measure slot timing and watch the leader schedule for your target slot.",
          "Back off and resend in the next slot instead of hammering within the same window."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does the Jito bundle auction last for a slot?",
        "a": "Jito runs an auction for each leader slot: searchers submit bundles during a window of the slot (the final portion before the leader asks the block engine for a bundle) and the highest-tip bundle is chosen. The block engine forwards the winning bundle to the leader for that slot; if it does not arrive in time or fails the leader produces a block without it. Timing your bundle to arrive before the auction closes matters more than resending later."
      },
      {
        "q": "How do I know which slot a leader will produce?",
        "a": "From the cluster's leader schedule (getSlotLeaders or a leader schedule service) for upcoming slots."
      },
      {
        "q": "Are all Jito validators running the same auction?",
        "a": "Jito-Solana validators run the block engine integration; non-Jito validators ignore bundles, so the bundle targets the next Jito leader slot."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-mev-bundle-dropped.html",
        "t": "Why was my Jito bundle dropped, and how do I get it to land?",
        "d": "A Jito bundle is an atomic group of up to five transactions that only lands if that slot's leader runs Jito, the tip is worth including,…"
      },
      {
        "h": "/qa/solana-jito-bundle-auction-per-slot.html",
        "t": "How does Jito's block engine auction decide which bundles land?",
        "d": "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the…"
      }
    ]
  },
  {
    "slug": "solana-mev-extractors-jito-searchers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "Who are searchers and validators in Jito's MEV model?",
    "shortQ": "In Jito's model, searchers are parties that find profitable MEV opportunities (arbitrage, liquidations, backruns) and submit bundles with tips; the block engine is the auction and routing layer; validators run the Jito client and receive the winning bundles plus tips. Validators distribute part of the tips to stakers through JitoSOL (via the stake pool), which is why JitoSOL's yield includes MEV tip revenue.",
    "title": "Jito MEV Roles: Searchers, Block Engine and Validators | AutoCat",
    "desc": "In Jito's model, searchers are parties that find profitable MEV opportunities (arbitrage, liquidations, backruns) and submit bundles with tips; the block engine is the auction and routing layer;…",
    "keywords": "solana mev extractors jito searchers, solana · mev, who are searchers and validators in jito's mev model",
    "lede": "The block engine connects searchers with the leader validator for each slot; the tip splits between the validator and the Jito ecosystem (and stakers via JitoSOL).",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Jito's model, searchers are parties that find profitable MEV opportunities (arbitrage, liquidations, backruns) and submit bundles with tips; the block engine is the auction and routing layer; validators run the Jito client and receive the winning bundles plus tips."
      },
      {
        "b": "Most common cause.",
        "t": "A user assumes Jito tips only go to validators; a share goes through the stake pool to JitoSOL holders."
      },
      {
        "b": "The fix.",
        "t": "Read the Jito stake pool's fee and tip distribution to understand JitoSOL yield."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The block engine connects searchers with the leader validator for each slot; the tip splits between the validator and the Jito ecosystem (and stakers via JitoSOL)."
        ],
        "code": {
          "lines": [
            "searcher -> submits bundle + tip -> block engine",
            "block engine -> winning bundle -> leader validator",
            "validator -> distributes tip share",
            "stakers -> JitoSOL yield share"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user assumes Jito tips only go to validators; a share goes through the stake pool to JitoSOL holders.",
          "Searchers are confused with sandwich attackers; backruns and arbitrage are also searcher strategies.",
          "The validator is not running Jito-Solana and bundles are not considered for its slots."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the Jito stake pool's fee and tip distribution to understand JitoSOL yield.",
          "If submitting bundles, target Jito-Solana leaders from the schedule.",
          "Distinguish backrun strategies from harmful sandwiches when evaluating MEV."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who are searchers and validators in Jito's MEV model?",
        "a": "In Jito's model, searchers are parties that find profitable MEV opportunities (arbitrage, liquidations, backruns) and submit bundles with tips; the block engine is the auction and routing layer; validators run the Jito client and receive the winning bundles plus tips. Validators distribute part of the tips to stakers through JitoSOL (via the stake pool), which is why JitoSOL's yield includes MEV tip revenue."
      },
      {
        "q": "Do Jito tips go to stakers?",
        "a": "A portion of the tips is paid into the Jito stake pool via JitoSOL, so stakers earn part of the MEV revenue."
      },
      {
        "q": "Is Jito's block engine a validator?",
        "a": "No. It is an auction and routing service; validators opt into the Jito client and receive bundles from it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      },
      {
        "h": "/qa/solana-jito-bundle-auction-per-slot.html",
        "t": "How does Jito's block engine auction decide which bundles land?",
        "d": "Every slot, Jito's block engine collects submitted bundles, simulates them, ranks them by their tip and sends the winning ones to the…"
      }
    ]
  },
  {
    "slug": "solana-sandwich-profit-formula",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · MEV",
    "question": "How is the profit of a sandwich attack calculated?",
    "shortQ": "Sandwich profit equals the attacker's token gain from buying before the victim and selling after, minus swap fees and the Jito tip or priority fee needed to land the bundle. The gain is bounded by the victim's slippage tolerance times their trade size and reduced by price impact; in a constant-product pool the attacker's round trip pays fees twice and moves the price back only partly, so the profit is the victim's loss minus the attacker's costs.",
    "title": "Sandwich Profit Formula: Slippage, Fees and Tip Costs | AutoCat",
    "desc": "Sandwich profit equals the attacker's token gain from buying before the victim and selling after, minus swap fees and the Jito tip or priority fee needed to land the bundle.",
    "keywords": "solana sandwich profit formula, solana · mev, how is the profit of a sandwich attack calculated",
    "lede": "The attacker extracts the difference between the victim's executed price and the fair price; the size is limited by how far the victim allows the price to move.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Sandwich profit equals the attacker's token gain from buying before the victim and selling after, minus swap fees and the Jito tip or priority fee needed to land the bundle."
      },
      {
        "b": "Most common cause.",
        "t": "The calculation ignores the attacker's own price impact, overstating profit."
      },
      {
        "b": "The fix.",
        "t": "Compute profit after both swap fees, the tip and market impact."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The attacker extracts the difference between the victim's executed price and the fair price; the size is limited by how far the victim allows the price to move."
        ],
        "code": {
          "lines": [
            "victim loss ~ victimNotional * (executedPrice - fairPrice)",
            "attacker profit = victim loss - 2 * swapFees - tip - gas",
            "",
            "// larger slippage tolerance and thinner pool -> larger extractable amount"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The calculation ignores the attacker's own price impact, overstating profit.",
          "The Jito tip is left out of the cost and a marginal sandwich looks profitable.",
          "The victim's trade was protected by a private route, so no profit exists."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute profit after both swap fees, the tip and market impact.",
          "Remember the victim's slippage sets the maximum harm; tight slippage removes the opportunity.",
          "Use a simulator to see the exact result before simulating a bundle."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the profit of a sandwich attack calculated?",
        "a": "Sandwich profit equals the attacker's token gain from buying before the victim and selling after, minus swap fees and the Jito tip or priority fee needed to land the bundle. The gain is bounded by the victim's slippage tolerance times their trade size and reduced by price impact; in a constant-product pool the attacker's round trip pays fees twice and moves the price back only partly, so the profit is the victim's loss minus the attacker's costs."
      },
      {
        "q": "Who loses in a sandwich?",
        "a": "The victim receives less output than the fair price; the attacker gains that difference minus costs."
      },
      {
        "q": "Is the pool damaged?",
        "a": "The pool returns near its original price after the backrun; the harm is mostly to the victim's trade."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jitosol-mev-tip-yield-share.html",
        "t": "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
        "d": "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to…"
      },
      {
        "h": "/qa/solana-backrunning-vs-sandwiching-jito-bundle.html",
        "t": "What is backrunning versus sandwiching, and which one does a Jito bundle stop?",
        "d": "A sandwich is a buy before your swap and a sell after it, profiting from the price move your own trade causes, while a backrun is a trade…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-price-api-v3-vs-v2-deprecated",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "Why is the Jupiter Price API v2 no longer working?",
    "shortQ": "Jupiter retired the v2 Price API and moved price lookups to v3, which returns a different response shape (a map keyed by mint with a usdPrice field instead of v2's data object with price). Integrations that still call the v2 URL get errors or empty responses; the fix is to switch the endpoint path and update the parsing code and any cached response schema.",
    "title": "Jupiter Price API v2 Deprecated: Migrate to v3 | AutoCat",
    "desc": "Jupiter retired the v2 Price API and moved price lookups to v3, which returns a different response shape (a map keyed by mint with a usdPrice field instead of v2's data object with price).",
    "keywords": "solana jupiter price api v3, jupiter · api, why is the jupiter price api v2 no longer working",
    "lede": "The API version is part of the URL path; v2 was sunset, so calls fail even when the token mints are valid.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter retired the v2 Price API and moved price lookups to v3, which returns a different response shape (a map keyed by mint with a usdPrice field instead of v2's data object with price)."
      },
      {
        "b": "Most common cause.",
        "t": "The old URL still exists in a cached SDK and returns an error page instead of prices."
      },
      {
        "b": "The fix.",
        "t": "Point calls at the v3 price endpoint and update the response parser to the mint-keyed map."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The API version is part of the URL path; v2 was sunset, so calls fail even when the token mints are valid."
        ],
        "code": {
          "lines": [
            "// v2 (deprecated)",
            "GET /v2/price?ids=<mint>",
            "// v3",
            "GET /price/v3?ids=<mint>",
            "// v3 response: { \"<mint>\": { \"usdPrice\": 0.42 } }"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The old URL still exists in a cached SDK and returns an error page instead of prices.",
          "The parser expects v2's nested data object and reads undefined from v3.",
          "A request with many ids exceeds the v3 batch limit and needs splitting."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Point calls at the v3 price endpoint and update the response parser to the mint-keyed map.",
          "Split large id lists into batches and handle missing entries.",
          "Cache briefly and monitor the API changelog for further version changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the Jupiter Price API v2 no longer working?",
        "a": "Jupiter retired the v2 Price API and moved price lookups to v3, which returns a different response shape (a map keyed by mint with a usdPrice field instead of v2's data object with price). Integrations that still call the v2 URL get errors or empty responses; the fix is to switch the endpoint path and update the parsing code and any cached response schema."
      },
      {
        "q": "Does v3 return prices for every token?",
        "a": "Only tokens Jupiter can price from its routes; mints with no liquidity return no entry."
      },
      {
        "q": "Is the price the same as the swap quote?",
        "a": "No. It is an aggregated USD price; the swap quote includes route, fees and price impact."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-route-not-found.html",
        "t": "Why does Jupiter say it cannot find a route for my token?",
        "d": "Jupiter returns no route when none of its indexed AMM pools can fill the order, or when the token is filtered out of its list — usually a…"
      },
      {
        "h": "/qa/solana-jupiter-dca-setup-frequency.html",
        "t": "How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?",
        "d": "On Jupiter's Recurring (DCA) page choose the input and output tokens, the total amount, the number of cycles and the interval between them…"
      }
    ]
  },
  {
    "slug": "solana-slippage-tolerance-formula-minimum-received",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I calculate minimum received from a slippage tolerance?",
    "shortQ": "The minimum amount received is the quoted output multiplied by (1 − slippageBps / 10,000), rounded down to whole base units. A 0.5% tolerance is 50 bps: a quote of 1,000,000 gives a minimum of 995,000. That number goes into the swap instruction's min-out field or otherAmountThreshold; if the pool can only fill below it the transaction reverts instead of executing at a worse price.",
    "title": "Minimum Received Formula: quote x (1 - slippageBps / 10,000) | AutoCat",
    "desc": "The minimum amount received is the quoted output multiplied by (1 − slippageBps / 10,000), rounded down to whole base units.",
    "keywords": "solana slippage tolerance formula minimum, solana · slippage & lp, how do i calculate minimum received from a slippage tolerance",
    "lede": "Slippage tolerance is the maximum allowed difference between the quoted output and the executed output, not a prediction of the price move.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The minimum amount received is the quoted output multiplied by (1 − slippageBps / 10,000), rounded down to whole base units."
      },
      {
        "b": "Most common cause.",
        "t": "The percentage is applied to the input amount instead of the output and the minimum is wrong."
      },
      {
        "b": "The fix.",
        "t": "Apply slippage to the quoted output amount, in base units, rounded down."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Slippage tolerance is the maximum allowed difference between the quoted output and the executed output, not a prediction of the price move."
        ],
        "code": {
          "lines": [
            "minOut = floor(quoteOut * (10000 - slippageBps) / 10000)",
            "quoteOut = 1_000_000, slippageBps = 50",
            "minOut = 995_000",
            "",
            "// exactOut: maxIn = ceil(quoteIn * (10000 + slippageBps) / 10000)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The percentage is applied to the input amount instead of the output and the minimum is wrong.",
          "Rounding is done with floating point and the last base units are off.",
          "The tolerance is applied twice (the router adds its own slippage on top of the min-out)."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Apply slippage to the quoted output amount, in base units, rounded down.",
          "For exact-output swaps apply it upward to the maximum input.",
          "Use integer math (BigInt) to avoid floating point rounding."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate minimum received from a slippage tolerance?",
        "a": "The minimum amount received is the quoted output multiplied by (1 − slippageBps / 10,000), rounded down to whole base units. A 0.5% tolerance is 50 bps: a quote of 1,000,000 gives a minimum of 995,000. That number goes into the swap instruction's min-out field or otherAmountThreshold; if the pool can only fill below it the transaction reverts instead of executing at a worse price."
      },
      {
        "q": "What does 100 bps mean?",
        "a": "100 basis points is 1%. The formula uses slippageBps / 10,000, so 100 bps gives 99% of the quote."
      },
      {
        "q": "Is a tighter slippage always better?",
        "a": "Tighter tolerance reduces sandwich loss but raises the chance the transaction reverts when the price moves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      }
    ]
  },
  {
    "slug": "solana-price-impact-vs-slippage-difference",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "What is the difference between price impact and slippage?",
    "shortQ": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool state and amount are known and cannot be avoided by settings. Slippage (tolerance) is a limit you set for how much worse than the quote the final fill may be, covering price movement between quote and execution. A large trade in a thin pool has high price impact even with a 0.1% slippage setting.",
    "title": "Price Impact vs Slippage: What Each One Measures | AutoCat",
    "desc": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool state and amount are known and cannot be avoided by settings.",
    "keywords": "solana price impact vs slippage, solana · slippage & lp, what is the difference between price impact and slippage",
    "lede": "Price impact comes from the AMM curve; slippage is the min-out guard in the instruction. They are computed from different things and shown separately in a good quote.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool state and amount are known and cannot be avoided by settings."
      },
      {
        "b": "Most common cause.",
        "t": "A user thinks setting low slippage reduces a 5% price impact; it only causes the swap to revert."
      },
      {
        "b": "The fix.",
        "t": "Show price impact, pool/route fee and slippage tolerance as separate lines."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Price impact comes from the AMM curve; slippage is the min-out guard in the instruction. They are computed from different things and shown separately in a good quote."
        ],
        "code": {
          "lines": [
            "priceImpact = (executedPrice - spotPrice) / spotPrice",
            "slippageTolerance = max allowed (quoteOut - executedOut) / quoteOut",
            "",
            "// impact is your own trade's effect; slippage is your tolerance for change"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user thinks setting low slippage reduces a 5% price impact; it only causes the swap to revert.",
          "The quote's price impact is hidden and only the slippage number is shown.",
          "Slippage is confused with the pool fee, which is a separate component."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Show price impact, pool/route fee and slippage tolerance as separate lines.",
          "For high price impact, split the order, use a deeper route or a limit order.",
          "Set slippage to cover normal movement while keeping it small enough to limit sandwich harm."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between price impact and slippage?",
        "a": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool state and amount are known and cannot be avoided by settings. Slippage (tolerance) is a limit you set for how much worse than the quote the final fill may be, covering price movement between quote and execution. A large trade in a thin pool has high price impact even with a 0.1% slippage setting."
      },
      {
        "q": "Can price impact be zero?",
        "a": "Only for a tiny trade relative to pool depth; any swap moves the price at least slightly."
      },
      {
        "q": "Does price impact go to LPs?",
        "a": "The price movement itself is a pool mechanics effect; LPs earn the swap fee, while arbitrage and IL determine their net result."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-lp-token-vs-position-nft.html",
        "t": "What is the difference between an LP token and a liquidity position NFT?",
        "d": "A full-range pool gives you a fungible LP token that represents a pro-rata share of the whole pool and can be staked or transferred like…"
      }
    ]
  },
  {
    "slug": "solana-price-impact-formula-swap",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How is price impact calculated for a constant-product swap?",
    "shortQ": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The spot price before the trade is y / x, so price impact = (y' / x') / (y / x) − 1, or equivalently Δx / (x + Δx). This is why a trade that is 1% of the pool's input reserve moves the price about 1%.",
    "title": "Price Impact Formula: x*y=k Swap on Solana AMMs | AutoCat",
    "desc": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx).",
    "keywords": "solana price impact formula swap, solana · slippage & lp, how is price impact calculated for a constant-product swap",
    "lede": "The AMM keeps the invariant x·y = k constant; a swap changes both reserves and therefore the marginal price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx)."
      },
      {
        "b": "Most common cause.",
        "t": "Price impact is computed from the trade size divided by the output reserve instead of the input reserve."
      },
      {
        "b": "The fix.",
        "t": "Use the reserves of the exact pool the route uses and the fee-adjusted amount."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The AMM keeps the invariant x·y = k constant; a swap changes both reserves and therefore the marginal price."
        ],
        "code": {
          "lines": [
            "before: price = y / x",
            "after:  price' = (y + Δy) / (x + Δx)",
            "impact = price' / price - 1",
            "",
            "// for a pure input swap with no fee: impact = Δx / (x + Δx)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Price impact is computed from the trade size divided by the output reserve instead of the input reserve.",
          "Pool fees are ignored even though they change Δy.",
          "The pool reserves are read at a different slot than the quote."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the reserves of the exact pool the route uses and the fee-adjusted amount.",
          "For multi-hop routes, compound the impact of each hop.",
          "Show the impact in USD alongside the loss amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is price impact calculated for a constant-product swap?",
        "a": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The spot price before the trade is y / x, so price impact = (y' / x') / (y / x) − 1, or equivalently Δx / (x + Δx). This is why a trade that is 1% of the pool's input reserve moves the price about 1%."
      },
      {
        "q": "Is price impact the same as slippage?",
        "a": "No. Impact is the price change your own trade causes; slippage is the tolerance for how much worse the fill may be than quoted."
      },
      {
        "q": "Does a big pool mean zero impact?",
        "a": "Never zero, but impact scales inversely with reserve depth: twice the depth gives half the impact for the same trade."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/solana-concentrated-liquidity-impermanent-loss.html",
        "t": "How is impermanent loss different in a concentrated liquidity position?",
        "d": "A concentrated liquidity position holds all its capital inside a narrow price range, so it sells the rising token far faster than a…"
      }
    ]
  },
  {
    "slug": "solana-constant-product-fee-invariant-k",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do swap fees change the x*y=k invariant over time?",
    "shortQ": "In a constant-product pool, a swap with a fee charges the input amount after subtracting the fee, so the round trip leaves slightly more reserves than before: k = x × y increases with every trade. That growth is exactly the fee revenue that accrues to the LP token holders; the invariant is constant only without fees. A pool with a 0.25% fee keeps about 0.25% of the input on each trade inside the reserves.",
    "title": "Constant Product AMM Fees: k Grows with Each Swap | AutoCat",
    "desc": "In a constant-product pool, a swap with a fee charges the input amount after subtracting the fee, so the round trip leaves slightly more reserves than before: k = x × y increases with every trade.",
    "keywords": "solana constant product fee invariant, solana · slippage & lp, how do swap fees change the x*y=k invariant over time",
    "lede": "The fee is subtracted from the input before the swap formula runs: x' × y' = k', and k' > k when a fee is charged.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a constant-product pool, a swap with a fee charges the input amount after subtracting the fee, so the round trip leaves slightly more reserves than before: k = x × y increases with every trade."
      },
      {
        "b": "Most common cause.",
        "t": "The invariant is checked as exactly equal and the fee growth is flagged as an error."
      },
      {
        "b": "The fix.",
        "t": "Treat k as monotonically non-decreasing in a fee-charging pool."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The fee is subtracted from the input before the swap formula runs: x' × y' = k', and k' > k when a fee is charged."
        ],
        "code": {
          "lines": [
            "// fee 0.25% = 25 bps",
            "amountInAfterFee = amountIn * (1 - 0.0025)",
            "y' = k / (x + amountInAfterFee)",
            "k' = (x + amountInAfterFee) * (y - y') > k"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The invariant is checked as exactly equal and the fee growth is flagged as an error.",
          "The LP mint is calculated from k instead of the share of LP supply.",
          "Fee-on-transfer tokens change the amount received in ways the formula does not cover."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat k as monotonically non-decreasing in a fee-charging pool.",
          "Use the fee from the pool state, not a hard-coded 0.3%, when computing outputs.",
          "Exclude or separately model fee-on-transfer tokens before comparing pool quotes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do swap fees change the x*y=k invariant over time?",
        "a": "In a constant-product pool, a swap with a fee charges the input amount after subtracting the fee, so the round trip leaves slightly more reserves than before: k = x × y increases with every trade. That growth is exactly the fee revenue that accrues to the LP token holders; the invariant is constant only without fees. A pool with a 0.25% fee keeps about 0.25% of the input on each trade inside the reserves."
      },
      {
        "q": "Does k grow from price changes?",
        "a": "No. Price changes from trades move x and y along the k curve; only fees make k grow."
      },
      {
        "q": "Who gets the growth in k?",
        "a": "The LP token holders, proportionally to their share of the LP supply, when they burn LP tokens or via fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-stable-swap-pool-curve-saber.html",
        "t": "How does a stable swap pool on Solana keep a dollar pair close to $1?",
        "d": "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC and…"
      },
      {
        "h": "/qa/solana-impermanent-loss-formula-50-50.html",
        "t": "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
        "d": "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 — a…"
      }
    ]
  },
  {
    "slug": "solana-clmm-tick-price-1-0001",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I convert between a CLMM tick and a price?",
    "shortQ": "In Uniswap v3-style CLMM pools (Raydium CLMM, Orca Whirlpool), price = 1.0001^tick in raw token1 per token0 units. To get the human price, multiply by 10^(decimals0 − decimals1) because the raw price uses base units. A tick of 0 is price 1.0; tick 23027 is roughly 10.0. The tick must each be a multiple of the pool's tick spacing.",
    "title": "CLMM Tick to Price: 1.0001^tick and Decimals Adjustment | AutoCat",
    "desc": "In Uniswap v3-style CLMM pools (Raydium CLMM, Orca Whirlpool), price = 1.0001^tick in raw token1 per token0 units.",
    "keywords": "solana clmm tick price 1, solana · slippage & lp, how do i convert between a clmm tick and a price",
    "lede": "The tick is a log-scale index chosen so each tick is a 0.01% price step; the human price needs the decimal difference of the two mints.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Uniswap v3-style CLMM pools (Raydium CLMM, Orca Whirlpool), price = 1.0001^tick in raw token1 per token0 units."
      },
      {
        "b": "Most common cause.",
        "t": "The decimals adjustment is left out and the price is off by orders of magnitude."
      },
      {
        "b": "The fix.",
        "t": "Read token0 and token1 decimals from the mints and apply the 10^(decimals0−decimals1) factor."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The tick is a log-scale index chosen so each tick is a 0.01% price step; the human price needs the decimal difference of the two mints."
        ],
        "code": {
          "lines": [
            "price_raw  = 1.0001 ^ tick",
            "price_human = 1.0001 ^ tick * 10^(decimals0 - decimals1)",
            "",
            "tick = ln(price_human / 10^(decimals0-decimals1)) / ln(1.0001)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The decimals adjustment is left out and the price is off by orders of magnitude.",
          "The token order (0 vs 1) is swapped, inverting the price.",
          "The tick is stored as a float and conversion drifts; the program uses integers."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read token0 and token1 decimals from the mints and apply the 10^(decimals0−decimals1) factor.",
          "Use the SDK helpers (priceToTick / tickToPrice) which handle orientation and spacing.",
          "For extreme ticks use high-precision math; float64 loses digits near the CLMM tick limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I convert between a CLMM tick and a price?",
        "a": "In Uniswap v3-style CLMM pools (Raydium CLMM, Orca Whirlpool), price = 1.0001^tick in raw token1 per token0 units. To get the human price, multiply by 10^(decimals0 − decimals1) because the raw price uses base units. A tick of 0 is price 1.0; tick 23027 is roughly 10.0. The tick must each be a multiple of the pool's tick spacing."
      },
      {
        "q": "What is the tick range of a CLMM?",
        "a": "Uniswap v3-style pools bound ticks to about ±887,272, giving prices from roughly 2^-128 to 2^128 in raw units."
      },
      {
        "q": "Why is the tick spacing bigger than one?",
        "a": "Spacing groups ticks into arrays so a swap can only cross a bounded number of initialized ticks."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-impermanent-loss-formula-50-50.html",
        "t": "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
        "d": "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 — a…"
      }
    ]
  },
  {
    "slug": "solana-clmm-sqrtpricex96-decode",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I decode sqrtPriceX96 into a CLMM price?",
    "shortQ": "CLMM pools store the price as a square root scaled by 2^64 (called sqrtPriceX64 on Solana programs and sqrtPriceX96 on EVM). To get the price: take the integer sqrtPrice, convert to a decimal by dividing by 2^64, square it, then adjust for 10^(decimals0 − decimals1). On Solana the field is u128 Q64.64; on EVM it is uint160 Q96, so use 2^96 there.",
    "title": "sqrtPriceX96 Decoding: Q64.64 Price in CLMM Pools | AutoCat",
    "desc": "CLMM pools store the price as a square root scaled by 2^64 (called sqrtPriceX64 on Solana programs and sqrtPriceX96 on EVM).",
    "keywords": "solana clmm sqrtpricex96 decode, solana · slippage & lp, how do i decode sqrtpricex96 into a clmm price",
    "lede": "The pool stores the square root to avoid precision loss in tick math; the price is the square of that value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CLMM pools store the price as a square root scaled by 2^64 (called sqrtPriceX64 on Solana programs and sqrtPriceX96 on EVM)."
      },
      {
        "b": "Most common cause.",
        "t": "The value is divided by 2^96 for a Solana pool; the Solana field is Q64.64."
      },
      {
        "b": "The fix.",
        "t": "Convert u128 to BigInt, then use a decimal library for the division by 2^64 and squaring."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool stores the square root to avoid precision loss in tick math; the price is the square of that value."
        ],
        "code": {
          "lines": [
            "// Solana: u128 Q64.64",
            "sqrt = Number(sqrtPriceX64) / 2 ** 64",
            "price_raw = sqrt * sqrt",
            "price_human = price_raw * 10 ** (decimals0 - decimals1)",
            "",
            "// EVM: divide by 2 ** 96 instead"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The value is divided by 2^96 for a Solana pool; the Solana field is Q64.64.",
          "Number() on a u128 loses precision; convert with BigInt to a high-precision decimal library.",
          "The decimals adjustment is skipped so the price is in base units."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert u128 to BigInt, then use a decimal library for the division by 2^64 and squaring.",
          "Apply the token decimals difference after squaring.",
          "Use SDK helpers (tickToSqrtPrice or getPriceFromSqrtPrice) when available."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode sqrtPriceX96 into a CLMM price?",
        "a": "CLMM pools store the price as a square root scaled by 2^64 (called sqrtPriceX64 on Solana programs and sqrtPriceX96 on EVM). To get the price: take the integer sqrtPrice, convert to a decimal by dividing by 2^64, square it, then adjust for 10^(decimals0 − decimals1). On Solana the field is u128 Q64.64; on EVM it is uint160 Q96, so use 2^96 there."
      },
      {
        "q": "Why store the square root instead of the price?",
        "a": "Tick math works in square-root price steps (sqrt(1.0001)), so keeping the sqrt avoids repeated square roots and precision loss."
      },
      {
        "q": "Is sqrtPriceX64 the same as the tick?",
        "a": "They map to each other: the tick is floor(log(sqrtPrice^2)/log(1.0001)); the pool stores both."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-fees-beat-impermanent-loss.html",
        "t": "How much fee income does a Solana LP need to beat impermanent loss?",
        "d": "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means…"
      },
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for a…"
      }
    ]
  },
  {
    "slug": "solana-clmm-fee-growth-inside-outside",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "What are fee growth inside and outside in a CLMM position?",
    "shortQ": "A CLMM pool tracks a global cumulative fee per unit of liquidity (feeGrowthGlobal) for each token. A position accrues fees only while the current tick is inside its range, so the pool stores feeGrowthOutside at each tick boundary. The position's owed fees are computed as feeGrowthInside = global − below − above, where below and above come from the range's lower and upper ticks; the difference since the position's last checkpoint times its liquidity is the claimable fee.",
    "title": "CLMM Fee Growth Inside: How Positions Owe Fees | AutoCat",
    "desc": "A CLMM pool tracks a global cumulative fee per unit of liquidity (feeGrowthGlobal) for each token.",
    "keywords": "solana clmm fee growth inside, solana · slippage & lp, what are fee growth inside and outside in a clmm position",
    "lede": "Global counters cannot tell which positions were in range, so the program uses per-tick outside checkpoints to compute the inside growth for any range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A CLMM pool tracks a global cumulative fee per unit of liquidity (feeGrowthGlobal) for each token."
      },
      {
        "b": "Most common cause.",
        "t": "Fees are estimated from the current liquidity share without checking whether the range was in range."
      },
      {
        "b": "The fix.",
        "t": "Read feeGrowthGlobal and the tick boundary fields from pool state to compute inside growth."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Global counters cannot tell which positions were in range, so the program uses per-tick outside checkpoints to compute the inside growth for any range."
        ],
        "code": {
          "lines": [
            "feeGrowthInside = feeGrowthGlobal - feeGrowthBelow(lower) - feeGrowthAbove(upper)",
            "feesOwed = liquidity * (feeGrowthInside - feeGrowthInsideLast) / 2^64",
            "// feeGrowth values are Q64.64 fixed point"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Fees are estimated from the current liquidity share without checking whether the range was in range.",
          "The position's fee checkpoint is not updated before liquidity changes, losing or overcounting fees.",
          "Overflow wraparound in the u128 fee growth counters is handled incorrectly."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read feeGrowthGlobal and the tick boundary fields from pool state to compute inside growth.",
          "Update the position before modifying liquidity so the checkpoint is stored correctly.",
          "Let the SDK compute feesOwed to avoid fixed-point mistakes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are fee growth inside and outside in a CLMM position?",
        "a": "A CLMM pool tracks a global cumulative fee per unit of liquidity (feeGrowthGlobal) for each token. A position accrues fees only while the current tick is inside its range, so the pool stores feeGrowthOutside at each tick boundary. The position's owed fees are computed as feeGrowthInside = global − below − above, where below and above come from the range's lower and upper ticks; the difference since the position's last checkpoint times its liquidity is the claimable fee."
      },
      {
        "q": "Do positions outside the range earn fees?",
        "a": "No. Only swaps executing at ticks within the position's range contribute to its fee growth."
      },
      {
        "q": "What happens to fees when liquidity is added?",
        "a": "The position records the current feeGrowthInside at that moment, so new liquidity does not retroactively claim past fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-fees-beat-impermanent-loss.html",
        "t": "How much fee income does a Solana LP need to beat impermanent loss?",
        "d": "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means…"
      },
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      }
    ]
  },
  {
    "slug": "solana-clmm-range-order-liquidity",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How does liquidity in a CLMM range behave like a limit order?",
    "shortQ": "A CLMM position whose range sits entirely above or below the current price holds only one token: a range above the price holds token0 and sells it as the price rises into the range, while a range below holds token1 and buys as the price falls. That makes a CLMM position act like a limit order that also earns fees while it waits, but the position still has impermanent loss and the range may never be reached.",
    "title": "CLMM Range Order: Providing Single-Sided Liquidity | AutoCat",
    "desc": "A CLMM position whose range sits entirely above or below the current price holds only one token: a range above the price holds token0 and sells it as the price rises into the range, while a range…",
    "keywords": "solana clmm range order liquidity, solana · slippage & lp, how does liquidity in a clmm range behave like a limit order",
    "lede": "Concentrated liquidity allocates the position's assets in the range where swaps occur; outside that range the position is 100% one token.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A CLMM position whose range sits entirely above or below the current price holds only one token: a range above the price holds token0 and sells it as the price rises into the range, while a range below holds token1 and buys as the price falls."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects a limit order that leaves assets untouched; the position is converted as price crosses the range."
      },
      {
        "b": "The fix.",
        "t": "To emulate a sell limit, open a narrow range just above the current price and withdraw after the price passes it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Concentrated liquidity allocates the position's assets in the range where swaps occur; outside that range the position is 100% one token."
        ],
        "code": {
          "lines": [
            "current price < range lower: 100% token1 (no token0)",
            "price inside range: mix of token0 and token1",
            "price > range upper: 100% token0",
            "",
            "// a range above the price = a sell limit order"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expects a limit order that leaves assets untouched; the position is converted as price crosses the range.",
          "A range that does not touch the current price earns zero fees until reached.",
          "The position is closed in a hurry and sells the converted token at the new price."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "To emulate a sell limit, open a narrow range just above the current price and withdraw after the price passes it.",
          "Understand that fees only accrue while the range contains the price.",
          "Compare the range-order approach with a real limit order on Jupiter or the CLOB."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does liquidity in a CLMM range behave like a limit order?",
        "a": "A CLMM position whose range sits entirely above or below the current price holds only one token: a range above the price holds token0 and sells it as the price rises into the range, while a range below holds token1 and buys as the price falls. That makes a CLMM position act like a limit order that also earns fees while it waits, but the position still has impermanent loss and the range may never be reached."
      },
      {
        "q": "Can a range order convert at an exact price?",
        "a": "Only in steps between ticks; the conversion happens as swaps cross bins/ticks in the range."
      },
      {
        "q": "Is it riskier than a limit order?",
        "a": "The tokens are locked until the price reaches the range or you withdraw; you cannot cancel while ignoring the fee share."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-token-vs-position-nft.html",
        "t": "What is the difference between an LP token and a liquidity position NFT?",
        "d": "A full-range pool gives you a fungible LP token that represents a pro-rata share of the whole pool and can be staked or transferred like…"
      },
      {
        "h": "/qa/solana-wash-trading-pool-volume-apr.html",
        "t": "How does wash trading inflate a Solana pool's volume and APR?",
        "d": "Wash trading is a trader buying and selling the same token back and forth, often from the same wallets or bots, so the pool records volume…"
      }
    ]
  },
  {
    "slug": "solana-dlmm-bin-price-formula",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How is a Meteora DLMM bin price calculated from the bin id?",
    "shortQ": "A Meteora DLMM bin's price is (1 + binStep / 10,000)^binId in token Y per token X, adjusted for the mints' decimals. binId 0 is the base price, each step up or down changes the price by the bin step in basis points. With binStep 10 (0.10%), moving 1 bin changes the price by about 0.1%; the active bin is the bin that contains the current price.",
    "title": "Meteora DLMM Bin Price: (1 + binStep/10,000)^binId | AutoCat",
    "desc": "A Meteora DLMM bin's price is (1 + binStep / 10,000)^binId in token Y per token X, adjusted for the mints' decimals.",
    "keywords": "solana dlmm bin price formula, solana · slippage & lp, how is a meteora dlmm bin price calculated from the bin id",
    "lede": "DLMM discretizes price into bins spaced geometrically, so price moves happen bin by bin as swaps exhaust a bin's liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DLMM bin's price is (1 + binStep / 10,000)^binId in token Y per token X, adjusted for the mints' decimals."
      },
      {
        "b": "Most common cause.",
        "t": "binStep is read as a percentage (10 = 10%) instead of basis points (0.10%)."
      },
      {
        "b": "The fix.",
        "t": "Use the formula with binStep in basis points and the correct token orientation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "DLMM discretizes price into bins spaced geometrically, so price moves happen bin by bin as swaps exhaust a bin's liquidity."
        ],
        "code": {
          "lines": [
            "price_bin = (1 + binStep / 10_000) ^ binId",
            "// binStep 10 -> 0.10% per bin",
            "// binId -100 -> price down ~9.5% from bin 0",
            "",
            "// adjust for 10^(decimalsY - decimalsX) for human price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "binStep is read as a percentage (10 = 10%) instead of basis points (0.10%).",
          "The exponent is applied to the raw id without checking the active bin's position relative to 0.",
          "Decimals of the two mints are ignored in the human price."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the formula with binStep in basis points and the correct token orientation.",
          "Read the activeBinId from the pool state for the current bin.",
          "Convert via the SDK's bin id to price helpers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Meteora DLMM bin price calculated from the bin id?",
        "a": "A Meteora DLMM bin's price is (1 + binStep / 10,000)^binId in token Y per token X, adjusted for the mints' decimals. binId 0 is the base price, each step up or down changes the price by the bin step in basis points. With binStep 10 (0.10%), moving 1 bin changes the price by about 0.1%; the active bin is the bin that contains the current price."
      },
      {
        "q": "What is the active bin id?",
        "a": "The bin containing the current price; it is stored in the pool state and moves as swaps occur."
      },
      {
        "q": "Can the bin step be changed?",
        "a": "The bin step is set when the pool is created; different bin steps are different pools."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wash-trading-pool-volume-apr.html",
        "t": "How does wash trading inflate a Solana pool's volume and APR?",
        "d": "Wash trading is a trader buying and selling the same token back and forth, often from the same wallets or bots, so the pool records volume…"
      },
      {
        "h": "/qa/solana-lp-fees-beat-impermanent-loss.html",
        "t": "How much fee income does a Solana LP need to beat impermanent loss?",
        "d": "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means…"
      }
    ]
  },
  {
    "slug": "solana-dlmm-bin-step-vs-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How is the bin step different from the DLMM swap fee?",
    "shortQ": "The bin step is the price gap between adjacent bins (for example 10 bps = 0.10%), while the swap fee is the base fee charged on each trade (for example 25 bps) plus a variable fee that grows with price movement. They are independent parameters: a pool with a small bin step has finer price granularity, and a pool with a small base fee trades more cheaply. Both are set at pool creation and stored in the pool parameters.",
    "title": "Meteora DLMM: Bin Step vs Swap Fee vs Variable Fee | AutoCat",
    "desc": "The bin step is the price gap between adjacent bins (for example 10 bps = 0.10%), while the swap fee is the base fee charged on each trade (for example 25 bps) plus a variable fee that grows with…",
    "keywords": "solana dlmm bin step vs, solana · slippage & lp, how is the bin step different from the dlmm swap fee",
    "lede": "Bin step sets the discrete price grid; the fee is a separate percentage taken from each swap and distributed to LPs and the protocol.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The bin step is the price gap between adjacent bins (for example 10 bps = 0.10%), while the swap fee is the base fee charged on each trade (for example 25 bps) plus a variable fee that grows with price movement."
      },
      {
        "b": "Most common cause.",
        "t": "A swap quote uses the bin step as the fee and underestimates the cost."
      },
      {
        "b": "The fix.",
        "t": "Quote with the SDK so the current variable fee is applied."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Bin step sets the discrete price grid; the fee is a separate percentage taken from each swap and distributed to LPs and the protocol."
        ],
        "code": {
          "lines": [
            "// pool parameters",
            "baseFeePercentage = 25  (0.25%)",
            "binStep = 10              (0.10% price gap)",
            "// variableFee grows with volatilityAccumulator",
            "swapFee = base + variable"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A swap quote uses the bin step as the fee and underestimates the cost.",
          "The variable fee on large swaps is ignored and the actual output is lower than quoted.",
          "The protocol fee share is counted as LP fee in APR."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote with the SDK so the current variable fee is applied.",
          "Compare pools for the same pair by base fee + bin step rather than base fee alone.",
          "Show the total fee (base + variable) from the swap event after the trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the bin step different from the DLMM swap fee?",
        "a": "The bin step is the price gap between adjacent bins (for example 10 bps = 0.10%), while the swap fee is the base fee charged on each trade (for example 25 bps) plus a variable fee that grows with price movement. They are independent parameters: a pool with a small bin step has finer price granularity, and a pool with a small base fee trades more cheaply. Both are set at pool creation and stored in the pool parameters."
      },
      {
        "q": "What is a typical bin step?",
        "a": "Pools range from very fine (1 bps) to coarse (100+ bps), depending on the pair's volatility."
      },
      {
        "q": "Does a smaller bin step mean lower fees?",
        "a": "No. Bin step is price granularity; the base fee percentage is a separate parameter."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for a…"
      },
      {
        "h": "/qa/solana-impermanent-loss-formula-50-50.html",
        "t": "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
        "d": "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 — a…"
      }
    ]
  },
  {
    "slug": "solana-lp-round-trip-loss-formula",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I calculate the round-trip loss of a swap through a pool?",
    "shortQ": "Swapping token A to B and immediately back through the same pool loses roughly twice the swap fee plus twice the price impact: the first swap pushes the price, the second starts from the moved price. For a 0.25% fee pool and a trade of 1% of the reserve, the round trip costs about 0.5% in fees plus about 2% in impact (before fees), so small frequent swaps on thin pools bleed value quickly.",
    "title": "Solana Round-Trip Swap Loss: Fees and Price Impact Twice | AutoCat",
    "desc": "Swapping token A to B and immediately back through the same pool loses roughly twice the swap fee plus twice the price impact: the first swap pushes the price, the second starts from the moved price.",
    "keywords": "solana lp round trip loss, solana · slippage & lp, how do i calculate the round-trip loss of a swap through a pool",
    "lede": "Each swap pays the fee and moves the pool price; the return trip crosses the same curve back, paying fees again and moving the price against you on the way back.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Swapping token A to B and immediately back through the same pool loses roughly twice the swap fee plus twice the price impact: the first swap pushes the price, the second starts from the moved price."
      },
      {
        "b": "Most common cause.",
        "t": "The round trip is assumed to cost only the fee, ignoring the price impact paid twice."
      },
      {
        "b": "The fix.",
        "t": "Estimate both legs with the pool reserves: each leg pays the fee and moves the price."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Each swap pays the fee and moves the pool price; the return trip crosses the same curve back, paying fees again and moving the price against you on the way back."
        ],
        "code": {
          "lines": [
            "round_trip_loss ~ 2 * fee + 2 * impact",
            "fee 0.25%, trade = 1% of reserve -> impact ~1%",
            "loss ~ 0.5% + 2% = 2.5%",
            "",
            "// exact value depends on the curve and fee-adjusted amounts"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The round trip is assumed to cost only the fee, ignoring the price impact paid twice.",
          "The pool changes state between the two swaps because others trade, so the measured loss differs.",
          "A multi-hop route adds more fees and impacts."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Estimate both legs with the pool reserves: each leg pays the fee and moves the price.",
          "For size, use a deeper pool, split the trade, or use a route with less total impact.",
          "Measure the actual loss from the token balances after both swaps."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the round-trip loss of a swap through a pool?",
        "a": "Swapping token A to B and immediately back through the same pool loses roughly twice the swap fee plus twice the price impact: the first swap pushes the price, the second starts from the moved price. For a 0.25% fee pool and a trade of 1% of the reserve, the round trip costs about 0.5% in fees plus about 2% in impact (before fees), so small frequent swaps on thin pools bleed value quickly."
      },
      {
        "q": "Does LPs' fee revenue offset the trader's loss?",
        "a": "Yes: the fees paid stay in the pool and accrue to LPs; the price impact is the volatility cost both sides share."
      },
      {
        "q": "Is a stable swap cheaper?",
        "a": "Stable pools use a flatter curve near balance, so price impact for small trades is much lower than a constant-product pool."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-concentrated-liquidity-impermanent-loss.html",
        "t": "How is impermanent loss different in a concentrated liquidity position?",
        "d": "A concentrated liquidity position holds all its capital inside a narrow price range, so it sells the rising token far faster than a…"
      }
    ]
  },
  {
    "slug": "solana-pool-tvl-vs-liquidity-depth",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "Why is TVL not the same as liquidity depth in a pool?",
    "shortQ": "TVL is the total dollar value locked in the pool; liquidity depth is how much a trade must be to move the price by a given percentage. For a constant-product pool, depth near the current price is roughly 2 × the reserve of the input token (in USD), so a $2M pool moves about 1% on a $20K trade. A concentrated liquidity pool can have a large TVL far from the current price and much less depth where trading happens, so TVL alone can mislead.",
    "title": "Pool TVL vs Liquidity Depth: Which One Predicts Slippage | AutoCat",
    "desc": "TVL is the total dollar value locked in the pool; liquidity depth is how much a trade must be to move the price by a given percentage.",
    "keywords": "solana pool tvl vs liquidity, solana · slippage & lp, why is tvl not the same as liquidity depth in a pool",
    "lede": "Slippage depends on the reserves or liquidity at the active price, while TVL sums every position across the whole range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "TVL is the total dollar value locked in the pool; liquidity depth is how much a trade must be to move the price by a given percentage."
      },
      {
        "b": "Most common cause.",
        "t": "A pool with high TVL but most liquidity out of range quotes a large impact."
      },
      {
        "b": "The fix.",
        "t": "Compare quotes for the size you intend to trade, not TVL numbers."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Slippage depends on the reserves or liquidity at the active price, while TVL sums every position across the whole range."
        ],
        "code": {
          "lines": [
            "// constant product: price impact ~ trade / (pool reserve of input)",
            "// 1% impact trade ~ 1% of the input reserve",
            "// CLMM: depth = virtual liquidity concentrated near current price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A pool with high TVL but most liquidity out of range quotes a large impact.",
          "TVL counts both sides of the pool equally even when a memecoin's value is mostly in the volatile side.",
          "The depth is compared across pool types with different curve shapes."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare quotes for the size you intend to trade, not TVL numbers.",
          "For CLMM, look at liquidity in the active range rather than the whole position set.",
          "Use the pool's reserve of the input token as a quick depth proxy for constant-product pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is TVL not the same as liquidity depth in a pool?",
        "a": "TVL is the total dollar value locked in the pool; liquidity depth is how much a trade must be to move the price by a given percentage. For a constant-product pool, depth near the current price is roughly 2 × the reserve of the input token (in USD), so a $2M pool moves about 1% on a $20K trade. A concentrated liquidity pool can have a large TVL far from the current price and much less depth where trading happens, so TVL alone can mislead."
      },
      {
        "q": "How much can I trade for 1% price impact?",
        "a": "About 1% of the input-side reserve in a constant-product pool; concentrated pools depend on the active liquidity."
      },
      {
        "q": "Is higher TVL always safer?",
        "a": "It usually means lower slippage but it also attracts more volume; the pool's age, liquidity locks and holders still matter."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-round-trip-swap-cost-thin-pool.html",
        "t": "Why does a buy-then-sell round trip on a thin Solana pool lose so much?",
        "d": "A round trip pays the pool fee twice and pays the price movement that happens while you hold — most of your own price impact reverses when…"
      },
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      }
    ]
  },
  {
    "slug": "solana-liquidity-utilization-swap",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "What does liquidity utilization mean for a DEX pool?",
    "shortQ": "Liquidity utilization measures how much of a concentrated-liquidity pool's total liquidity is actually positioned around the current price and earning fees. A pool may have high TVL but low utilization if positions sit far from price; then swaps cross little active liquidity and price impact is high. Conversely, high utilization means most capital is in range, which also means active rebalancing and a higher chance of impermanent loss for LPs.",
    "title": "DEX Liquidity Utilization: How Much of the Pool Is Active | AutoCat",
    "desc": "Liquidity utilization measures how much of a concentrated-liquidity pool's total liquidity is actually positioned around the current price and earning fees.",
    "keywords": "solana liquidity utilization swap, solana · slippage & lp, what does liquidity utilization mean for a dex pool",
    "lede": "CLMM pools have virtual liquidity per tick range; utilization compares in-range liquidity with total deposited liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Liquidity utilization measures how much of a concentrated-liquidity pool's total liquidity is actually positioned around the current price and earning fees."
      },
      {
        "b": "Most common cause.",
        "t": "A pool is chosen by TVL and the actual impact is several times larger because liquidity sits out of range."
      },
      {
        "b": "The fix.",
        "t": "Quote the trade to see real impact; check the pool's active liquidity and range distribution."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "CLMM pools have virtual liquidity per tick range; utilization compares in-range liquidity with total deposited liquidity."
        ],
        "code": {
          "lines": [
            "// in-range liquidity = liquidity at ticks containing current price",
            "// utilization = in-range liquidity / total deposited liquidity",
            "// high utilization -> low impact, but more rebalancing"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A pool is chosen by TVL and the actual impact is several times larger because liquidity sits out of range.",
          "High utilization is read as safety, but it means liquidity is concentrated and may move out of range soon.",
          "The metric is compared between v2 (always fully in range) and CLMM pools."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Quote the trade to see real impact; check the pool's active liquidity and range distribution.",
          "For CLMM, assess how much liquidity sits within a few percent of the current price.",
          "Watch how the range distribution shifts after big price moves."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does liquidity utilization mean for a DEX pool?",
        "a": "Liquidity utilization measures how much of a concentrated-liquidity pool's total liquidity is actually positioned around the current price and earning fees. A pool may have high TVL but low utilization if positions sit far from price; then swaps cross little active liquidity and price impact is high. Conversely, high utilization means most capital is in range, which also means active rebalancing and a higher chance of impermanent loss for LPs."
      },
      {
        "q": "How do I see liquidity ranges?",
        "a": "Explorers and SDKs can show positions or tick-level liquidity around the current price for CLMM pools."
      },
      {
        "q": "Does utilization affect fees?",
        "a": "Fees per LP are shared among in-range liquidity, so in-range LPs can earn more when utilization is low and their range is active."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/solana-round-trip-swap-cost-thin-pool.html",
        "t": "Why does a buy-then-sell round trip on a thin Solana pool lose so much?",
        "d": "A round trip pays the pool fee twice and pays the price movement that happens while you hold — most of your own price impact reverses when…"
      }
    ]
  },
  {
    "slug": "solana-oracle-twap-onchain-amm",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How does a CLMM's on-chain oracle compute TWAP?",
    "shortQ": "CLMM pools (Orca Whirlpool, Raydium CLMM) keep cumulative tick values over time in observation accounts: at any time, the integral of log price (in ticks) since a start point. The TWAP over a window is (tickCumulative(t2) − tickCumulative(t1)) / (t2 − t1), then converted to price with 1.0001^avgTick. The cumulative sum is cheap to update on each swap and resistant to single-block manipulation if the window is long and observations are frequent.",
    "title": "CLMM On-Chain TWAP Oracle: Tick Cumulatives Explained | AutoCat",
    "desc": "CLMM pools (Orca Whirlpool, Raydium CLMM) keep cumulative tick values over time in observation accounts: at any time, the integral of log price (in ticks) since a start point.",
    "keywords": "solana oracle twap onchain amm, solana · slippage & lp, how does a clmm's on-chain oracle compute twap",
    "lede": "The oracle integrates the tick over time; the average tick over a window is the difference of cumulative values divided by elapsed seconds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CLMM pools (Orca Whirlpool, Raydium CLMM) keep cumulative tick values over time in observation accounts: at any time, the integral of log price (in ticks) since a start point."
      },
      {
        "b": "Most common cause.",
        "t": "The TWAP is computed over a window shorter than the observation spacing and uses a stale sample."
      },
      {
        "b": "The fix.",
        "t": "Use a window spanning several observations and ensure cardinality covers that window."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The oracle integrates the tick over time; the average tick over a window is the difference of cumulative values divided by elapsed seconds."
        ],
        "code": {
          "lines": [
            "avgTick = (tickCumulative2 - tickCumulative1) / (t2 - t1)",
            "twapPrice = 1.0001 ^ avgTick  (adjusted for decimals)",
            "",
            "// observations: ring buffer with index and cardinality"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The TWAP is computed over a window shorter than the observation spacing and uses a stale sample.",
          "The average is taken from two observations that are both old, so recent price action is missed.",
          "The tick orientation (A/B vs B/A) is inverted."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a window spanning several observations and ensure cardinality covers that window.",
          "Read the observation account's current index and the timestamps to pick the right two observations.",
          "Apply decimals adjustment when converting the average tick to a price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a CLMM's on-chain oracle compute TWAP?",
        "a": "CLMM pools (Orca Whirlpool, Raydium CLMM) keep cumulative tick values over time in observation accounts: at any time, the integral of log price (in ticks) since a start point. The TWAP over a window is (tickCumulative(t2) − tickCumulative(t1)) / (t2 − t1), then converted to price with 1.0001^avgTick. The cumulative sum is cheap to update on each swap and resistant to single-block manipulation if the window is long and observations are frequent."
      },
      {
        "q": "Can a flash loan manipulate a TWAP?",
        "a": "A long enough window with enough observations makes manipulation expensive; a short window or low cardinality can be manipulated."
      },
      {
        "q": "Who pays for updating observations?",
        "a": "Swaps update the observation buffer as part of the swap instruction, so no separate oracle keeper is needed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-swap-effective-price-vs-spot-price.html",
        "t": "What is the effective price of a swap, and why is it worse than the spot price?",
        "d": "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee —…"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      }
    ]
  },
  {
    "slug": "solana-amm-fee-apr-calculation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I calculate LP fee APR for an AMM pool?",
    "shortQ": "LP fee APR = (daily volume × pool fee rate × your share of liquidity × 365) / your liquidity value in USD. For example a pool with $10M daily volume and a 0.25% fee earns $25,000 per day for LPs; if you own 1% of the liquidity you earn $250 a day on your stake. This is the fee APR only: impermanent loss, emissions and protocol fees are separate, and the fee rate is shared between LPs and the protocol as configured.",
    "title": "LP Fee APR: Pool Fees, Your Share and Volume | AutoCat",
    "desc": "LP fee APR = (daily volume × pool fee rate × your share of liquidity × 365) / your liquidity value in USD.",
    "keywords": "solana amm fee apr calculation, solana · slippage & lp, how do i calculate lp fee apr for an amm pool",
    "lede": "Fees accrue pro rata to liquidity share while in range; APR annualizes the current daily fee income.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LP fee APR = (daily volume × pool fee rate × your share of liquidity × 365) / your liquidity value in USD."
      },
      {
        "b": "Most common cause.",
        "t": "APR is computed from total volume against the entire TVL while the position sits in a narrow range (its share is different)."
      },
      {
        "b": "The fix.",
        "t": "Use volume over several days and your liquidity's share in the active range."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Fees accrue pro rata to liquidity share while in range; APR annualizes the current daily fee income."
        ],
        "code": {
          "lines": [
            "dailyFees = volume * feeRate",
            "yourDaily = dailyFees * (yourLiquidity / poolLiquidity)",
            "feeAPR = yourDaily * 365 / yourPositionValue * 100",
            "",
            "// exclude protocol fee share if the feeRate includes it"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "APR is computed from total volume against the entire TVL while the position sits in a narrow range (its share is different).",
          "Emissions are added into fee APR without being labeled.",
          "Volume includes wash trading or the pool's volume is from a single day spike."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use volume over several days and your liquidity's share in the active range.",
          "Separate fee APR, reward APR and net (after impermanent loss) in the UI.",
          "Subtract the protocol's share of fees before multiplying."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate LP fee APR for an AMM pool?",
        "a": "LP fee APR = (daily volume × pool fee rate × your share of liquidity × 365) / your liquidity value in USD. For example a pool with $10M daily volume and a 0.25% fee earns $25,000 per day for LPs; if you own 1% of the liquidity you earn $250 a day on your stake. This is the fee APR only: impermanent loss, emissions and protocol fees are separate, and the fee rate is shared between LPs and the protocol as configured."
      },
      {
        "q": "Why is my actual APR lower than shown?",
        "a": "Volume dropped, the price moved out of your range, or other LPs added liquidity and diluted your share."
      },
      {
        "q": "Is fee APR guaranteed?",
        "a": "No. It depends on future trading volume and competition from other liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      }
    ]
  },
  {
    "slug": "solana-slippage-bps-10000-meaning",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "What does slippage in basis points (10,000) mean?",
    "shortQ": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%. A slippageBps of 50 means the minimum received is 99.5% of the quote and 10000 would accept any output down to zero. Routers reject settings outside their allowed range, and some cap very high values because they make sandwiching trivial.",
    "title": "Basis Points for Slippage: 1 bps = 0.01%, 10,000 = 100% | AutoCat",
    "desc": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%. A slippageBps of 50 means the minimum received is 99.5% of the quote and 10000 would accept any output down…",
    "keywords": "solana slippage bps 10000 meaning, solana · slippage & lp, what does slippage in basis points (10,000) mean",
    "lede": "Slippage is expressed in bps so instructions can use integers: the divisor 10,000 appears in every minimum-out calculation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%."
      },
      {
        "b": "Most common cause.",
        "t": "The setting is entered as a percent (0.5) where bps (50) is expected, giving a 0.005% tolerance."
      },
      {
        "b": "The fix.",
        "t": "Convert percent to bps by multiplying by 100 and pass the integer."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "Slippage is expressed in bps so instructions can use integers: the divisor 10,000 appears in every minimum-out calculation."
        ],
        "code": {
          "lines": [
            "1 bps  = 0.01%",
            "50 bps = 0.5%",
            "100 bps = 1%",
            "10000 bps = 100%",
            "",
            "minOut = quote * (10000 - slippageBps) / 10000"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The setting is entered as a percent (0.5) where bps (50) is expected, giving a 0.005% tolerance.",
          "A very high bps value is allowed in the UI and the trade fills at any price.",
          "The slippage is applied to the input amount instead of the output."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert percent to bps by multiplying by 100 and pass the integer.",
          "Cap the UI at a few percent by default and warn above it.",
          "Apply slippage to the quoted output in base units."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does slippage in basis points (10,000) mean?",
        "a": "Basis points are hundredths of a percent: 1 bps = 0.01%, 100 bps = 1%, 10,000 bps = 100%. A slippageBps of 50 means the minimum received is 99.5% of the quote and 10000 would accept any output down to zero. Routers reject settings outside their allowed range, and some cap very high values because they make sandwiching trivial."
      },
      {
        "q": "What slippage should I use for a stablecoin swap?",
        "a": "A few bps to tens of bps is typical; high slippage on stable pairs is usually a mistake."
      },
      {
        "q": "Does 0 bps work?",
        "a": "It requires the output to equal the quote exactly and usually reverts; a tiny tolerance keeps trades fillable."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for a…"
      }
    ]
  },
  {
    "slug": "solana-swap-min-out-zero-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "Why is setting the swap minimum output to zero dangerous?",
    "shortQ": "Setting minOut (minimum received / otherAmountThreshold) to zero tells the program any output is acceptable, so a sandwich attacker or a bad price can take almost the entire trade value while the transaction still succeeds. Even with a quote showing a good price, the on-chain execution is bounded only by minOut, so it must be computed from the quote with a slippage tolerance rather than left at zero.",
    "title": "Swap minOut Zero: Opening the Door to Sandwich Loss | AutoCat",
    "desc": "Setting minOut (minimum received / otherAmountThreshold) to zero tells the program any output is acceptable, so a sandwich attacker or a bad price can take almost the entire trade value while the…",
    "keywords": "solana swap min out zero, solana · slippage & lp, why is setting the swap minimum output to zero dangerous",
    "lede": "The swap instruction's minimum is the only on-chain bound; the quote is a UI estimate that is not enforced.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Setting minOut (minimum received / otherAmountThreshold) to zero tells the program any output is acceptable, so a sandwich attacker or a bad price can take almost the entire trade value while the transaction still succeeds."
      },
      {
        "b": "Most common cause.",
        "t": "A test script leaves minOut at 0 for convenience and runs against mainnet with real funds."
      },
      {
        "b": "The fix.",
        "t": "Always set minOut from a fresh quote with slippage tolerance; never zero."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The swap instruction's minimum is the only on-chain bound; the quote is a UI estimate that is not enforced."
        ],
        "code": {
          "lines": [
            "// dangerous",
            "minOut = 0",
            "// attacker front-runs, victim accepts ~0, back-run captures value",
            "",
            "// safe",
            "minOut = quoteOut * (10000 - slippageBps) / 10000"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A test script leaves minOut at 0 for convenience and runs against mainnet with real funds.",
          "A custom instruction builder forgets to set minOut while the UI shows a slippage setting.",
          "The minimum is set from a stale quote minutes old."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always set minOut from a fresh quote with slippage tolerance; never zero.",
          "Add a test that fails if a swap instruction is built with minOut 0 or slippage above a cap.",
          "Re-quote right before signing and keep the transaction's valid blockhash window short."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is setting the swap minimum output to zero dangerous?",
        "a": "Setting minOut (minimum received / otherAmountThreshold) to zero tells the program any output is acceptable, so a sandwich attacker or a bad price can take almost the entire trade value while the transaction still succeeds. Even with a quote showing a good price, the on-chain execution is bounded only by minOut, so it must be computed from the quote with a slippage tolerance rather than left at zero."
      },
      {
        "q": "Can an attacker still take value with a nonzero minimum?",
        "a": "Only up to the slippage tolerance you set; any attempt to pay less than the minimum reverts the transaction."
      },
      {
        "q": "Is minOut the same as the quote's price impact?",
        "a": "No. minOut is your bound; price impact is the expected movement that the quote already includes."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-concentrated-liquidity-impermanent-loss.html",
        "t": "How is impermanent loss different in a concentrated liquidity position?",
        "d": "A concentrated liquidity position holds all its capital inside a narrow price range, so it sells the rising token far faster than a…"
      },
      {
        "h": "/qa/solana-swap-effective-price-vs-spot-price.html",
        "t": "What is the effective price of a swap, and why is it worse than the spot price?",
        "d": "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee —…"
      }
    ]
  },
  {
    "slug": "solana-lp-position-fee-apr-compound",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "Should LP fees be compounded by adding to the position or claimed?",
    "shortQ": "LP fees accrue as extra tokens in your position; they compound only when you put them back to work. Claiming fees gives you both tokens, which you can add to the position in the current ratio to buy more liquidity and earn on the fee-generated liquidity. Compounding more often helps in high-fee pools but costs a transaction fee and creates taxable events in some jurisdictions; claiming and holding keeps the choice open.",
    "title": "Compounding LP Fees: Add to Position vs Claim and Swap | AutoCat",
    "desc": "LP fees accrue as extra tokens in your position; they compound only when you put them back to work.",
    "keywords": "solana lp position fee apr, solana · slippage & lp, should lp fees be compounded by adding to the position or claimed",
    "lede": "Fees are a yield on your liquidity; putting them back in grows your liquidity share, while leaving them unclaimed only holds idle tokens.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LP fees accrue as extra tokens in your position; they compound only when you put them back to work."
      },
      {
        "b": "Most common cause.",
        "t": "Fees are claimed and swapped into one token, creating unnecessary swap fees and changing exposure."
      },
      {
        "b": "The fix.",
        "t": "Compound only when the unclaimed fees are big enough to outweigh the transaction fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Fees are a yield on your liquidity; putting them back in grows your liquidity share, while leaving them unclaimed only holds idle tokens."
        ],
        "code": {
          "lines": [
            "claim fees -> { tokenA, tokenB }",
            "deposit (tokenA, tokenB) into the same position range",
            "new liquidity -> earns fees on a larger base",
            "",
            "// frequent compounding: more gas/tx cost, tiny extra yield"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Fees are claimed and swapped into one token, creating unnecessary swap fees and changing exposure.",
          "The position is out of range and fees added there earn nothing until price returns.",
          "Compounding is treated as tax-free; the claim may be a taxable event."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compound only when the unclaimed fees are big enough to outweigh the transaction fee.",
          "Add fees in the pool's current ratio (or rebalance to the target range).",
          "Check the tax treatment of fee claims and compounding in your jurisdiction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should LP fees be compounded by adding to the position or claimed?",
        "a": "LP fees accrue as extra tokens in your position; they compound only when you put them back to work. Claiming fees gives you both tokens, which you can add to the position in the current ratio to buy more liquidity and earn on the fee-generated liquidity. Compounding more often helps in high-fee pools but costs a transaction fee and creates taxable events in some jurisdictions; claiming and holding keeps the choice open."
      },
      {
        "q": "Do fees earn more fees by themselves?",
        "a": "No. Unclaimed fees sit as tokens in the position; they earn more only after you add them as liquidity."
      },
      {
        "q": "How often should I compound?",
        "a": "At a frequency where the added yield exceeds the transaction cost: monthly or when fees reach a few percent of the position."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-fees-beat-impermanent-loss.html",
        "t": "How much fee income does a Solana LP need to beat impermanent loss?",
        "d": "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means…"
      },
      {
        "h": "/qa/solana-lp-token-vs-position-nft.html",
        "t": "What is the difference between an LP token and a liquidity position NFT?",
        "d": "A full-range pool gives you a fungible LP token that represents a pro-rata share of the whole pool and can be staked or transferred like…"
      }
    ]
  },
  {
    "slug": "solana-clmm-liquidity-to-amounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I convert CLMM liquidity to token amounts?",
    "shortQ": "For a CLMM position with liquidity L over a price range [sqrtPa, sqrtPb] at current sqrtP: if the price is below the range the position is all token0 = L × (sqrtPb − sqrtPa) / (sqrtPa × sqrtPb); if inside, token0 = L × (sqrtPb − sqrtP) / (sqrtP × sqrtPb) and token1 = L × (sqrtP − sqrtPa); if above, all token1. The math is in raw units normalized by the tokens' decimals (Q64.64 fixed point).",
    "title": "CLMM Liquidity to Token Amounts: L = amount / (sqrtP bounds) | AutoCat",
    "desc": "For a CLMM position with liquidity L over a price range [sqrtPa, sqrtPb] at current sqrtP: if the price is below the range the position is all token0 = L × (sqrtPb − sqrtPa) / (sqrtPa × sqrtPb); if…",
    "keywords": "solana clmm liquidity to amounts, solana · slippage & lp, how do i convert clmm liquidity to token amounts",
    "lede": "The CLMM invariant is L = amount0 × (sqrtP × sqrtPb) / (sqrtPb − sqrtP) for token0 and L = amount1 / (sqrtP − sqrtPa) for token1, depending on range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For a CLMM position with liquidity L over a price range [sqrtPa, sqrtPb] at current sqrtP: if the price is below the range the position is all token0 = L × (sqrtPb − sqrtPa) / (sqrtPa × sqrtPb); if inside, token0 = L × (sqrtPb − sqrtP) / (sqrtP × sqrtPb) and token1 = L × (sqrtP − sqrtPa); if above, all token1."
      },
      {
        "b": "Most common cause.",
        "t": "Amounts are computed from the price range width only, ignoring where the current price sits."
      },
      {
        "b": "The fix.",
        "t": "Use the SDK's liquidity-to-amounts helper with Q64.64 sqrt prices."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The CLMM invariant is L = amount0 × (sqrtP × sqrtPb) / (sqrtPb − sqrtP) for token0 and L = amount1 / (sqrtP − sqrtPa) for token1, depending on range."
        ],
        "code": {
          "lines": [
            "// inside range",
            "amount0 = L * (sqrtPb - sqrtP) / (sqrtP * sqrtPb)",
            "amount1 = L * (sqrtP - sqrtPa)",
            "// below range: amount0 = L * (sqrtPb - sqrtPa) / (sqrtPa * sqrtPb)",
            "// above range: amount1 = L * (sqrtP - sqrtPa)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Amounts are computed from the price range width only, ignoring where the current price sits.",
          "Q64.64 fixed point values are treated as plain floats and units are off by 2^64.",
          "Token decimals are ignored so amounts are in base units."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the SDK's liquidity-to-amounts helper with Q64.64 sqrt prices.",
          "Check which of the three cases (below, inside, above) matches the current price.",
          "Adjust by the mints' decimals for display."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I convert CLMM liquidity to token amounts?",
        "a": "For a CLMM position with liquidity L over a price range [sqrtPa, sqrtPb] at current sqrtP: if the price is below the range the position is all token0 = L × (sqrtPb − sqrtPa) / (sqrtPa × sqrtPb); if inside, token0 = L × (sqrtPb − sqrtP) / (sqrtP × sqrtPb) and token1 = L × (sqrtP − sqrtPa); if above, all token1. The math is in raw units normalized by the tokens' decimals (Q64.64 fixed point)."
      },
      {
        "q": "What is the unit of L?",
        "a": "It is a virtual liquidity number in raw token units; its size depends on the decimals and the range width."
      },
      {
        "q": "Can the ratio be changed after deposit?",
        "a": "Only by price movement; the position's token mix shifts as the price crosses its range."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-swap-effective-price-vs-spot-price.html",
        "t": "What is the effective price of a swap, and why is it worse than the spot price?",
        "d": "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee —…"
      },
      {
        "h": "/qa/solana-stable-swap-pool-curve-saber.html",
        "t": "How does a stable swap pool on Solana keep a dollar pair close to $1?",
        "d": "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC and…"
      }
    ]
  },
  {
    "slug": "solana-dlmm-fee-calculation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How are fees calculated for a Meteora DLMM swap?",
    "shortQ": "A Meteora DLMM swap fee has a base fee (a percentage stored in the pool's parameters) plus a variable fee derived from the pool's volatility accumulator, which grows when a swap moves the active bin significantly. The fee is taken from the input amount and shared among the LPs whose bins the swap passed through, with a protocol cut. A large swap that moves many bins pays a higher total fee than the base rate implies.",
    "title": "Meteora DLMM Fee Calculation: Base Fee plus Variable Fee | AutoCat",
    "desc": "A Meteora DLMM swap fee has a base fee (a percentage stored in the pool's parameters) plus a variable fee derived from the pool's volatility accumulator, which grows when a swap moves the active bin…",
    "keywords": "solana dlmm fee calculation, solana · slippage & lp, how are fees calculated for a meteora dlmm swap",
    "lede": "Fees are charged per swap in the input token, then distributed across the crossed bins pro rata to the liquidity in each bin.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DLMM swap fee has a base fee (a percentage stored in the pool's parameters) plus a variable fee derived from the pool's volatility accumulator, which grows when a swap moves the active bin significantly."
      },
      {
        "b": "Most common cause.",
        "t": "The quote applies only the base fee and the actual output is lower for a big move."
      },
      {
        "b": "The fix.",
        "t": "Quote with the DLMM SDK, which applies base and variable fees from the state."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Fees are charged per swap in the input token, then distributed across the crossed bins pro rata to the liquidity in each bin."
        ],
        "code": {
          "lines": [
            "swapFee = baseFee + variableFee(volatilityAccumulator)",
            "// each bin crossed receives a share of the fee based on its liquidity",
            "// protocolFeeBps of the fee goes to the protocol"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quote applies only the base fee and the actual output is lower for a big move.",
          "The same fee is assumed for every bin crossed regardless of liquidity.",
          "The protocol share is counted as LP revenue."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote with the DLMM SDK, which applies base and variable fees from the state.",
          "Read the swap event for the actual fee paid after the trade.",
          "Estimate large swaps in steps or with more slippage for the variable component."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are fees calculated for a Meteora DLMM swap?",
        "a": "A Meteora DLMM swap fee has a base fee (a percentage stored in the pool's parameters) plus a variable fee derived from the pool's volatility accumulator, which grows when a swap moves the active bin significantly. The fee is taken from the input amount and shared among the LPs whose bins the swap passed through, with a protocol cut. A large swap that moves many bins pays a higher total fee than the base rate implies."
      },
      {
        "q": "Do all bins charge the same fee?",
        "a": "The base fee is the same but the variable component depends on the volatility accumulator state during the swap."
      },
      {
        "q": "Are fees always paid in the input token?",
        "a": "Yes. DLMM deducts its fee from the input token before swapping, so the output amount already reflects the fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wash-trading-pool-volume-apr.html",
        "t": "How does wash trading inflate a Solana pool's volume and APR?",
        "d": "Wash trading is a trader buying and selling the same token back and forth, often from the same wallets or bots, so the pool records volume…"
      },
      {
        "h": "/qa/solana-swap-effective-price-vs-spot-price.html",
        "t": "What is the effective price of a swap, and why is it worse than the spot price?",
        "d": "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee —…"
      }
    ]
  },
  {
    "slug": "solana-clmm-position-fee-owed-calculation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How do I calculate fees owed to a CLMM position?",
    "shortQ": "Fees owed to a position are its liquidity multiplied by the change in fee growth inside its range since its last checkpoint, divided by 2^64 (the fixed-point scale). The position stores feeGrowthInsideLast for each token; the current fee growth inside is computed from the pool's global growth and the ticks below and above the range. Calling the pool's update or collect instruction materializes the calculation on-chain.",
    "title": "CLMM Fees Owed: feeGrowthDelta x Liquidity / 2^64 | AutoCat",
    "desc": "Fees owed to a position are its liquidity multiplied by the change in fee growth inside its range since its last checkpoint, divided by 2^64 (the fixed-point scale).",
    "keywords": "solana clmm position fee owed, solana · slippage & lp, how do i calculate fees owed to a clmm position",
    "lede": "The pool tracks fees per unit liquidity as a cumulative Q64.64 number; the position's share is the growth it experienced while in range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fees owed to a position are its liquidity multiplied by the change in fee growth inside its range since its last checkpoint, divided by 2^64 (the fixed-point scale)."
      },
      {
        "b": "Most common cause.",
        "t": "The calculation ignores whether the price was in range for part of the interval."
      },
      {
        "b": "The fix.",
        "t": "Use the program's update/collect instruction or the SDK's fee calculation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool tracks fees per unit liquidity as a cumulative Q64.64 number; the position's share is the growth it experienced while in range."
        ],
        "code": {
          "lines": [
            "delta = feeGrowthGlobal - feeGrowthBelow - feeGrowthAbove - position.feeGrowthInsideLast",
            "feesOwed = delta * position.liquidity >> 64",
            "",
            "// position.feeGrowthInsideLast is updated on every checkpoint"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The calculation ignores whether the price was in range for part of the interval.",
          "Integer division truncates and the owed amount is off by a base unit.",
          "The position's liquidity changed since the checkpoint and the old liquidity is used."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the program's update/collect instruction or the SDK's fee calculation.",
          "Refresh the position and tick accounts at the same slot as the pool.",
          "Compare the SDK result with the collect instruction's output for sanity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate fees owed to a CLMM position?",
        "a": "Fees owed to a position are its liquidity multiplied by the change in fee growth inside its range since its last checkpoint, divided by 2^64 (the fixed-point scale). The position stores feeGrowthInsideLast for each token; the current fee growth inside is computed from the pool's global growth and the ticks below and above the range. Calling the pool's update or collect instruction materializes the calculation on-chain."
      },
      {
        "q": "Where is the fee checkpoint stored?",
        "a": "In the position account as feeGrowthInsideLast for each token, updated whenever fees are collected or liquidity changes."
      },
      {
        "q": "Do tick arrays matter for fees?",
        "a": "Yes: the fee growth below and above the range are stored on the lower and upper tick accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      },
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      }
    ]
  },
  {
    "slug": "solana-pool-invariant-constant-product-lp-mint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Slippage & LP",
    "question": "How many LP tokens are minted when I add liquidity to a constant-product pool?",
    "shortQ": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever to prevent rounding attacks. On later deposits the minted LP equals your deposit divided by the current reserves times LP supply (the smaller ratio of the two tokens decides), so you must deposit in the pool's current ratio or the excess token is left over.",
    "title": "LP Token Minting: First Deposit vs Proportional Deposit | AutoCat",
    "desc": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever to prevent rounding attacks.",
    "keywords": "solana pool invariant constant product, solana · slippage & lp, how many lp tokens are minted when i add liquidity to a constant-product pool",
    "lede": "LP tokens represent a proportional share of the reserves; the mint amount is computed from the ratio of deposited amounts to current reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever to prevent rounding attacks."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidity is added with an imbalanced ratio and the UI does not show the leftover tokens."
      },
      {
        "b": "The fix.",
        "t": "Compute the deposit amounts from the pool reserves ratio before adding liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "LP tokens represent a proportional share of the reserves; the mint amount is computed from the ratio of deposited amounts to current reserves."
        ],
        "code": {
          "lines": [
            "first deposit: lp = sqrt(amount0 * amount1) - MINIMUM_LIQUIDITY",
            "later: lp = min(amount0 / reserve0, amount1 / reserve1) * lpSupply",
            "",
            "// deposit ratio must match reserves to avoid leftover tokens"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidity is added with an imbalanced ratio and the UI does not show the leftover tokens.",
          "The first-deposit formula is used on a pool that already has liquidity.",
          "Minimum liquidity lock is ignored and the pool starts with no locked LP."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compute the deposit amounts from the pool reserves ratio before adding liquidity.",
          "Read LP supply and reserves at the same slot to compute the share.",
          "Let the SDK's addLiquidity quote compute amounts and leftovers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many LP tokens are minted when I add liquidity to a constant-product pool?",
        "a": "On the first deposit into a constant-product pool, LP minted is typically sqrt(amount0 × amount1) minus a minimum liquidity locked forever to prevent rounding attacks. On later deposits the minted LP equals your deposit divided by the current reserves times LP supply (the smaller ratio of the two tokens decides), so you must deposit in the pool's current ratio or the excess token is left over."
      },
      {
        "q": "What is minimum liquidity?",
        "a": "A small amount of LP locked on first deposit (often 1,000 base units) so the pool's reserves cannot be rounded to tiny numbers."
      },
      {
        "q": "Can I add single-sided liquidity to a v2 pool?",
        "a": "Not directly; a constant-product pool needs both tokens in ratio, else the excess is not used."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-swap-effective-price-vs-spot-price.html",
        "t": "What is the effective price of a swap, and why is it worse than the spot price?",
        "d": "Effective price is the total amount you put in divided into the total amount you get out — it includes price impact and the pool fee —…"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-dca-in-amount-per-cycle",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "How is the per-cycle amount set in a Jupiter DCA order?",
    "shortQ": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills). Each cycle fills about inAmount / numberOfOrders; the DCA program tries to fill at the cycle time and if the price is unavailable the order may fill later or be skipped. Cancelling returns the unspent balance and the rent.",
    "title": "Jupiter DCA: inAmount, numberOfOrders and Interval Explained | AutoCat",
    "desc": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills).",
    "keywords": "solana jupiter dca in amount, jupiter · api, how is the per-cycle amount set in a jupiter dca order",
    "lede": "The DCA program holds your input in a vault and executes one swap per cycle through Jupiter's routing; the per-cycle amount is the total divided by the number of orders.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills)."
      },
      {
        "b": "Most common cause.",
        "t": "inAmount is entered in UI tokens instead of base units and the order sells the wrong size."
      },
      {
        "b": "The fix.",
        "t": "Convert the total amount to base units with the mint's decimals before creating the order."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The DCA program holds your input in a vault and executes one swap per cycle through Jupiter's routing; the per-cycle amount is the total divided by the number of orders."
        ],
        "code": {
          "lines": [
            "perCycle = inAmount / numberOfOrders",
            "interval: seconds (e.g. 3600 = hourly)",
            "numberOfOrders: total fills (e.g. 24)",
            "",
            "// cancel returns remaining inAmount + rent"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "inAmount is entered in UI tokens instead of base units and the order sells the wrong size.",
          "The number of orders is zero or exceeds the allowed maximum and creation fails.",
          "The user expects a fill at every interval, but skipped cycles depend on routing and price."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Convert the total amount to base units with the mint's decimals before creating the order.",
          "Choose numberOfOrders and interval so the total duration fits your plan.",
          "Track fills through the order account's history and cancel to recover the remainder."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the per-cycle amount set in a Jupiter DCA order?",
        "a": "When creating a Jupiter DCA order you specify inAmount (the total tokens to sell), numberOfOrders and interval (seconds between fills). Each cycle fills about inAmount / numberOfOrders; the DCA program tries to fill at the cycle time and if the price is unavailable the order may fill later or be skipped. Cancelling returns the unspent balance and the rent."
      },
      {
        "q": "What happens if a cycle is skipped?",
        "a": "The order remains open and later cycles continue; the remaining amount stays in the vault until filled or cancelled."
      },
      {
        "q": "Does DCA guarantee a better average price?",
        "a": "No. It averages over time and removes timing decisions, but it does not guarantee a profit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-route-plan-read.html",
        "t": "How do I read the routePlan in a Jupiter quote response?",
        "d": "routePlan is an ordered array of legs: each entry has swapInfo with the AMM label, ammKey, input and output mints, raw inAmount and…"
      },
      {
        "h": "/qa/solana-jupiter-limit-order-place-steps.html",
        "t": "How do I place a Jupiter limit order, and how do I set the price and expiry?",
        "d": "On Jupiter choose Limit Order, connect your wallet, pick whether you are buying or selling, enter the trigger price and amount, optionally…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-limit-order-making-amount-decimals",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "Why is my Jupiter limit order price wrong (makingAmount decimals)?",
    "shortQ": "Jupiter limit order creation takes makingAmount (the input token you give) and takingAmount (the output token you want) as integers in each mint's own base units, not UI amounts. The implied price is takingAmount / makingAmount after adjusting for each token's decimals; entering 1.5 tokens as 1.5 instead of 1,500,000 at six decimals makes the order ask for a tiny amount and fill instantly at a bad ratio.",
    "title": "Jupiter Limit Order: makingAmount and takingAmount in Base Units | AutoCat",
    "desc": "Jupiter limit order creation takes makingAmount (the input token you give) and takingAmount (the output token you want) as integers in each mint's own base units, not UI amounts.",
    "keywords": "solana jupiter limit order making, jupiter · api, why is my jupiter limit order price wrong (makingamount decimals)",
    "lede": "The limit order program compares the amounts in raw units with the pool price scaled by decimals; the client must convert both sides with their own decimals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter limit order creation takes makingAmount (the input token you give) and takingAmount (the output token you want) as integers in each mint's own base units, not UI amounts."
      },
      {
        "b": "Most common cause.",
        "t": "The amounts are passed as UI decimals and the order fills at a wrong ratio."
      },
      {
        "b": "The fix.",
        "t": "Convert makingAmount and takingAmount to base units with each mint's decimals before calling create."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The limit order program compares the amounts in raw units with the pool price scaled by decimals; the client must convert both sides with their own decimals."
        ],
        "code": {
          "lines": [
            "makingAmount = 100_000_000   // 100 USDC at 6 decimals",
            "takingAmount = 500_000_000   // 500 tokens at 6 decimals",
            "implied price = taking/making * 10^(dIn - dOut)",
            "",
            "// wrong: makingAmount = 100"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The amounts are passed as UI decimals and the order fills at a wrong ratio.",
          "The two tokens have different decimals (for example 6 and 9) and the price math ignores the difference.",
          "The order fills instantly because the taking amount is too low relative to the current price."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert makingAmount and takingAmount to base units with each mint's decimals before calling create.",
          "Compute the implied price with the decimals adjustment and check it against the market price.",
          "Use the API's helper to derive takingAmount from the target price."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Jupiter limit order price wrong (makingAmount decimals)?",
        "a": "Jupiter limit order creation takes makingAmount (the input token you give) and takingAmount (the output token you want) as integers in each mint's own base units, not UI amounts. The implied price is takingAmount / makingAmount after adjusting for each token's decimals; entering 1.5 tokens as 1.5 instead of 1,500,000 at six decimals makes the order ask for a tiny amount and fill instantly at a bad ratio."
      },
      {
        "q": "Is the price set by takingAmount only?",
        "a": "Both amounts matter: their ratio defines the price, and the making amount sets the size of the order."
      },
      {
        "q": "What happens if the order is priced far above market?",
        "a": "It stays open until the market reaches the price, expires, or you cancel it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      },
      {
        "h": "/qa/solana-jupiter-dca-setup-frequency.html",
        "t": "How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?",
        "d": "On Jupiter's Recurring (DCA) page choose the input and output tokens, the total amount, the number of cycles and the interval between them…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-swap-api-slippage-vs-priority",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Jupiter · API",
    "question": "Are slippage and priority fee separate settings in the Jupiter swap API?",
    "shortQ": "Yes: slippage (slippageBps) bounds the worst acceptable output amount in the swap instruction; priority fee (computeUnitPriceMicroLamports / prioritizationFeeLamports) is what you pay the network to land the transaction faster; a Jito tip is paid to a validator for bundle inclusion. They affect different things: slippage changes when the swap reverts, while fees change how quickly it lands, not the price it fills at.",
    "title": "Jupiter Swap API: Slippage vs Priority Fee vs Jito Tip | AutoCat",
    "desc": "Yes: slippage (slippageBps) bounds the worst acceptable output amount in the swap instruction; priority fee (computeUnitPriceMicroLamports / prioritizationFeeLamports) is what you pay the network to…",
    "keywords": "solana jupiter swap api slippage, jupiter · api, are slippage and priority fee separate settings in the jupiter swap api",
    "lede": "The quote's slippage builds the minimum output in the swap instruction; the fee settings build ComputeBudget instructions and possibly a transfer to a tip account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: slippage (slippageBps) bounds the worst acceptable output amount in the swap instruction; priority fee (computeUnitPriceMicroLamports / prioritizationFeeLamports) is what you pay the network to land the transaction faster; a Jito tip is paid to a validator for bundle inclusion."
      },
      {
        "b": "Most common cause.",
        "t": "A high priority fee is set expecting a better price; it only helps landing, not the rate."
      },
      {
        "b": "The fix.",
        "t": "Set slippage from the token's volatility and the amount you can accept losing to sandwiching."
      }
    ],
    "blocks": [
      {
        "h": "How the fee or slippage works",
        "p": [
          "The quote's slippage builds the minimum output in the swap instruction; the fee settings build ComputeBudget instructions and possibly a transfer to a tip account."
        ],
        "code": {
          "lines": [
            "// slippage: swap instruction min-out",
            "\"slippageBps\": 50",
            "// priority fee: ComputeBudget setComputeUnitPrice",
            "\"computeUnitPriceMicroLamports\": 100000",
            "// jito tip: separate transfer to a tip account"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A high priority fee is set expecting a better price; it only helps landing, not the rate.",
          "Slippage is raised to make the transaction land during congestion; the real problem was the fee.",
          "Jito tip is expected to replace priority fee, though the auction tip is what matters for bundles."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set slippage from the token's volatility and the amount you can accept losing to sandwiching.",
          "Use the priority fee for landing speed during congestion and simulate to estimate CU.",
          "For Jito bundles add the tip transfer via swap-instructions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are slippage and priority fee separate settings in the Jupiter swap API?",
        "a": "Yes: slippage (slippageBps) bounds the worst acceptable output amount in the swap instruction; priority fee (computeUnitPriceMicroLamports / prioritizationFeeLamports) is what you pay the network to land the transaction faster; a Jito tip is paid to a validator for bundle inclusion. They affect different things: slippage changes when the swap reverts, while fees change how quickly it lands, not the price it fills at."
      },
      {
        "q": "Can a high priority fee stop a sandwich?",
        "a": "No. It may land you sooner but a searcher can pay more; slippage bounds the harm instead."
      },
      {
        "q": "Which setting costs money if the swap fails?",
        "a": "The transaction fee (base plus priority fee for the CU limit) is charged even on failure; slippage only decides whether the swap reverts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-limit-order-place-steps.html",
        "t": "How do I place a Jupiter limit order, and how do I set the price and expiry?",
        "d": "On Jupiter choose Limit Order, connect your wallet, pick whether you are buying or selling, enter the trigger price and amount, optionally…"
      },
      {
        "h": "/qa/solana-jupiter-price-api-v3.html",
        "t": "How do I get the current USD price of a Solana token from Jupiter's Price API?",
        "d": "Call the Price API v3 endpoint with a comma-separated list of mint addresses in ids, and read usdPrice from the object keyed by each mint —…"
      }
    ]
  }
];
