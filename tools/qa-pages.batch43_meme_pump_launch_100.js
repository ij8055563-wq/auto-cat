#!/usr/bin/env node
/* =====================================================================
   Batch 43 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-pumpfun-bonding-curve-initial-virtual-reserves",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What are the initial virtual token and SOL reserves on a pump.fun bonding curve?",
    "shortQ": "When a pump.fun token is created, its bonding curve account is seeded with virtual reserves: about 30 virtual SOL and 1,073,000,000 virtual tokens (with 6 decimals, in base units). Price is virtualSolReserves / virtualTokenReserves, so the starting price is tiny and rises as buys remove tokens from the curve. Read the values from the curve and global accounts rather than hardcoding them, as the parameters can change.",
    "title": "pump.fun Virtual Reserves: Initial 30 SOL and 1.073B Tokens | AutoCat",
    "desc": "When a pump.fun token is created, its bonding curve account is seeded with virtual reserves: about 30 virtual SOL and 1,073,000,000 virtual tokens (with 6 decimals, in base units).",
    "keywords": "solana pumpfun bonding curve initial, solana · pump.fun, what are the initial virtual token and sol reserves on a pump.fun bonding curve",
    "lede": "pump.fun prices trades on a constant-product curve using virtual (not real) reserves; real reserves track only the SOL and tokens actually deposited.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a pump.fun token is created, its bonding curve account is seeded with virtual reserves: about 30 virtual SOL and 1,073,000,000 virtual tokens (with 6 decimals, in base units)."
      },
      {
        "b": "Most common cause.",
        "t": "The reserves are treated as real SOL in the pool and the price is miscalculated."
      },
      {
        "b": "The fix.",
        "t": "Fetch the BondingCurve account and read virtualTokenReserves and virtualSolReserves directly."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "pump.fun prices trades on a constant-product curve using virtual (not real) reserves; real reserves track only the SOL and tokens actually deposited."
        ],
        "code": {
          "lines": [
            "// BondingCurve account fields",
            "virtualTokenReserves, virtualSolReserves",
            "realTokenReserves, realSolReserves",
            "tokenTotalSupply, complete",
            "",
            "// initial (global account) approx:",
            "virtualTokenReserves = 1_073_000_000 * 10^6",
            "virtualSolReserves   = 30 * 10^9 lamports"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The reserves are treated as real SOL in the pool and the price is miscalculated.",
          "Base units vs whole tokens is confused: 1.073B tokens is 1,073,000,000,000,000 base units at 6 decimals.",
          "The curve account is read from a cached state after several trades."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch the BondingCurve account and read virtualTokenReserves and virtualSolReserves directly.",
          "Compute price in lamports per base token unit, then convert with the mint's 6 decimals.",
          "Refresh the curve account right before quoting a trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the initial virtual token and SOL reserves on a pump.fun bonding curve?",
        "a": "When a pump.fun token is created, its bonding curve account is seeded with virtual reserves: about 30 virtual SOL and 1,073,000,000 virtual tokens (with 6 decimals, in base units). Price is virtualSolReserves / virtualTokenReserves, so the starting price is tiny and rises as buys remove tokens from the curve. Read the values from the curve and global accounts rather than hardcoding them, as the parameters can change."
      },
      {
        "q": "Why 1,073,000,000 virtual tokens when supply is 1 billion?",
        "a": "The virtual token reserve starts above the real token reserve so the price curve has a finite starting point and only the real tokens are actually sold."
      },
      {
        "q": "Does the virtual SOL count as liquidity?",
        "a": "No. It is an accounting value for the curve formula; real SOL reserves are the lamports actually deposited by buyers."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-creator-fee-after-migration.html",
        "t": "What happens to pump.fun creator fees after a token migrates to PumpSwap?",
        "d": "They keep accruing on the trades that happen in the migrated PumpSwap pool for that coin, credited to the creator wallet that signed the…"
      },
      {
        "h": "/qa/solana-pumpswap-migration-liquidity-owner.html",
        "t": "When pump.fun migrates a token to PumpSwap, who owns the liquidity?",
        "d": "Nobody: at graduation pump.fun moves the remaining tokens and the raised SOL into a PumpSwap pool and the LP tokens the pool returns are…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-buy-instruction-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What accounts does a pump.fun buy instruction require?",
    "shortQ": "A pump.fun buy instruction passes the program's global config account, the fee recipient, the token mint, the bonding curve PDA, the curve's associated token account, the buyer's associated token account for that mint, the buyer signer, the system program, the token program and rent. Missing or mis-ordered accounts fail account validation; the buyer's ATA can be created in the same transaction if needed.",
    "title": "pump.fun Buy Instruction Accounts: Global, Curve, ATA, User | AutoCat",
    "desc": "A pump.fun buy instruction passes the program's global config account, the fee recipient, the token mint, the bonding curve PDA, the curve's associated token account, the buyer's associated token…",
    "keywords": "solana pumpfun buy instruction accounts, solana · pump.fun, what accounts does a pump.fun buy instruction require",
    "lede": "Every trade references the shared global config and the per-mint curve; the program transfers SOL into the curve and tokens out of the curve's ATA using those accounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pump.fun buy instruction passes the program's global config account, the fee recipient, the token mint, the bonding curve PDA, the curve's associated token account, the buyer's associated token account for that mint, the buyer signer, the system program, the token program and rent."
      },
      {
        "b": "Most common cause.",
        "t": "The buyer's associated token account does not exist yet and the buy fails unless it is created first."
      },
      {
        "b": "The fix.",
        "t": "Let the pump.fun SDK or the official IDL build the account list in order."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Every trade references the shared global config and the per-mint curve; the program transfers SOL into the curve and tokens out of the curve's ATA using those accounts."
        ],
        "code": {
          "lines": [
            "accounts: [",
            "  global, feeRecipient, mint, bondingCurve, associatedBondingCurve,",
            "  associatedUser, user, systemProgram, tokenProgram, rent",
            "]",
            "data: amount (u64), maxSolCost (u64)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The buyer's associated token account does not exist yet and the buy fails unless it is created first.",
          "The fee recipient or global account is taken from an old list and validation fails.",
          "The user account is not marked as signer or writable in the instruction."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Let the pump.fun SDK or the official IDL build the account list in order.",
          "Create the buyer's ATA (associated token account) in the same transaction before the buy.",
          "Fetch the global account and fee recipient from the program state rather than a hard-coded list."
        ]
      }
    ],
    "faq": [
      {
        "q": "What accounts does a pump.fun buy instruction require?",
        "a": "A pump.fun buy instruction passes the program's global config account, the fee recipient, the token mint, the bonding curve PDA, the curve's associated token account, the buyer's associated token account for that mint, the buyer signer, the system program, the token program and rent. Missing or mis-ordered accounts fail account validation; the buyer's ATA can be created in the same transaction if needed."
      },
      {
        "q": "Is the user account the same as the fee payer?",
        "a": "Usually yes, but any signer with SOL can pay while the user receives the tokens; the user account must sign."
      },
      {
        "q": "Can I buy with a token account that already holds tokens?",
        "a": "Yes. The curve's ATA and the user's ATA for that mint are the pair the program transfers between."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      },
      {
        "h": "/qa/solana-pumpfun-buy-sell-fee-percent.html",
        "t": "What fee does pump.fun take on every buy and sell, and who gets it?",
        "d": "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee on…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-sell-instruction-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What accounts does a pump.fun sell instruction require?",
    "shortQ": "A pump.fun sell instruction uses the same account set as a buy: global config, fee recipient, mint, bonding curve PDA, curve token account, the seller's associated token account, the seller signer, system, token and rent programs. Its data is amount (tokens to sell in base units) and minSolOutput (the minimum lamports to receive); if the curve would return less than minSolOutput the transaction reverts.",
    "title": "pump.fun Sell Instruction: Accounts and minSolOutput | AutoCat",
    "desc": "A pump.fun sell instruction uses the same account set as a buy: global config, fee recipient, mint, bonding curve PDA, curve token account, the seller's associated token account, the seller signer,…",
    "keywords": "solana pumpfun sell instruction accounts, solana · pump.fun, what accounts does a pump.fun sell instruction require",
    "lede": "The sell moves tokens from the seller's ATA back into the curve's ATA and SOL from the curve to the seller; minSolOutput is the slippage guard.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pump.fun sell instruction uses the same account set as a buy: global config, fee recipient, mint, bonding curve PDA, curve token account, the seller's associated token account, the seller signer, system, token and rent programs."
      },
      {
        "b": "Most common cause.",
        "t": "The amount is entered as whole tokens (1) instead of base units (1,000,000) and sells almost nothing."
      },
      {
        "b": "The fix.",
        "t": "Convert the token amount with 6 decimals and set minSolOutput from a fresh quote with slippage."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The sell moves tokens from the seller's ATA back into the curve's ATA and SOL from the curve to the seller; minSolOutput is the slippage guard."
        ],
        "code": {
          "lines": [
            "data: amount (u64), minSolOutput (u64)",
            "// amount in base units: 1 token = 1_000_000 at 6 decimals",
            "// minSolOutput = quote * (1 - slippage)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The amount is entered as whole tokens (1) instead of base units (1,000,000) and sells almost nothing.",
          "minSolOutput is set to 0 and the sell accepts any price after a dump.",
          "The seller's ATA is empty because the tokens sit in a different account for the same mint."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert the token amount with 6 decimals and set minSolOutput from a fresh quote with slippage.",
          "Check the seller's ATA balance before selling and consolidate if needed.",
          "If the curve is complete (migrated), sell through PumpSwap instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "What accounts does a pump.fun sell instruction require?",
        "a": "A pump.fun sell instruction uses the same account set as a buy: global config, fee recipient, mint, bonding curve PDA, curve token account, the seller's associated token account, the seller signer, system, token and rent programs. Its data is amount (tokens to sell in base units) and minSolOutput (the minimum lamports to receive); if the curve would return less than minSolOutput the transaction reverts."
      },
      {
        "q": "Why does my sell revert with slippage?",
        "a": "The curve's price moved below your minSolOutput between quote and execution; refresh the quote or widen slippage slightly."
      },
      {
        "q": "Do I get fee back on sell?",
        "a": "The fee is charged on the SOL proceeds, so the amount you receive is net of the program fee."
      }
    ],
    "links": [
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
        "d": "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog"
      },
      {
        "h": "/qa/solana-pumpfun-comment-thread-spam-hidden.html",
        "t": "Why is my comment hidden or marked as spam on a pump.fun thread?",
        "d": "pump.fun's token comments are an off-chain service with automated spam filters and rate limits, so repeated text, links, fresh accounts or…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-buy-amount-maxsolcost",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do amount and maxSolCost work in a pump.fun buy?",
    "shortQ": "In a pump.fun buy, amount is the exact number of tokens you want to buy (in base units), and maxSolCost is the most SOL you will pay for them (in lamports), including fees. The curve computes the SOL cost for that token amount; if the cost exceeds maxSolCost the transaction fails. Setting amount to the quote's token amount and maxSolCost to the quoted SOL plus a slippage margin protects you from paying more.",
    "title": "pump.fun Buy: amount and maxSolCost Slippage Explained | AutoCat",
    "desc": "In a pump.fun buy, amount is the exact number of tokens you want to buy (in base units), and maxSolCost is the most SOL you will pay for them (in lamports), including fees.",
    "keywords": "solana pumpfun buy amount maxsolcost, solana · pump.fun, how do amount and maxsolcost work in a pump.fun buy",
    "lede": "pump.fun buys are exact-token-output: the token amount is fixed and the SOL cost floats within maxSolCost as the curve moves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a pump.fun buy, amount is the exact number of tokens you want to buy (in base units), and maxSolCost is the most SOL you will pay for them (in lamports), including fees."
      },
      {
        "b": "Most common cause.",
        "t": "maxSolCost is set equal to the quote and any curve movement fails the buy."
      },
      {
        "b": "The fix.",
        "t": "Quote with the SDK (which includes fees) and set maxSolCost with your slippage tolerance."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "pump.fun buys are exact-token-output: the token amount is fixed and the SOL cost floats within maxSolCost as the curve moves."
        ],
        "code": {
          "lines": [
            "buy(amount = tokensOut, maxSolCost)",
            "// quote: solCost for amount",
            "maxSolCost = solCost * (10000 + slippageBps) / 10000",
            "",
            "// fees are included in the SOL cost the curve charges"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "maxSolCost is set equal to the quote and any curve movement fails the buy.",
          "amount is a token amount in UI units rather than base units.",
          "The SOL cost is quoted without the program fee, so maxSolCost is slightly too low."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Quote with the SDK (which includes fees) and set maxSolCost with your slippage tolerance.",
          "Keep maxSolCost as a hard upper bound; never leave it as u64 max in production.",
          "Confirm the buy in the wallet shows the same max SOL cost."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do amount and maxSolCost work in a pump.fun buy?",
        "a": "In a pump.fun buy, amount is the exact number of tokens you want to buy (in base units), and maxSolCost is the most SOL you will pay for them (in lamports), including fees. The curve computes the SOL cost for that token amount; if the cost exceeds maxSolCost the transaction fails. Setting amount to the quote's token amount and maxSolCost to the quoted SOL plus a slippage margin protects you from paying more."
      },
      {
        "q": "Is the token amount guaranteed?",
        "a": "Yes as long as the cost stays under maxSolCost; otherwise the transaction reverts and no tokens are bought."
      },
      {
        "q": "Does maxSolCost include the network fee?",
        "a": "It bounds the SOL spent on the curve trade (including program fees); the transaction's network fee is charged separately."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
        "d": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the…"
      },
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-sell-solamount-mintokensout",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do amount and minSolOutput work in a pump.fun sell?",
    "shortQ": "A pump.fun sell has amount (the exact token amount to sell, in base units) and minSolOutput (the least SOL you will accept, in lamports). The curve computes the SOL proceeds for that token amount; if the proceeds would fall below minSolOutput the transaction reverts. minSolOutput is the mirror of a buy's maxSolCost and is the slippage protection on the way out.",
    "title": "pump.fun Sell: amount and minSolOutput Slippage Guard | AutoCat",
    "desc": "A pump.fun sell has amount (the exact token amount to sell, in base units) and minSolOutput (the least SOL you will accept, in lamports).",
    "keywords": "solana pumpfun sell solamount mintokensout, solana · pump.fun, how do amount and minsoloutput work in a pump.fun sell",
    "lede": "Sells are exact-token-input: the tokens sold are fixed and the SOL received floats, bounded below by minSolOutput.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pump.fun sell has amount (the exact token amount to sell, in base units) and minSolOutput (the least SOL you will accept, in lamports)."
      },
      {
        "b": "Most common cause.",
        "t": "minSolOutput is left at 0 and the sell accepts any proceeds after a large dump."
      },
      {
        "b": "The fix.",
        "t": "Quote the sell, apply slippage to the SOL output and pass it as minSolOutput."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Sells are exact-token-input: the tokens sold are fixed and the SOL received floats, bounded below by minSolOutput."
        ],
        "code": {
          "lines": [
            "sell(amount = tokensSold, minSolOutput)",
            "minSolOutput = quoteSol * (10000 - slippageBps) / 10000",
            "",
            "// if curve returns less -> revert"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "minSolOutput is left at 0 and the sell accepts any proceeds after a large dump.",
          "amount includes tokens the wallet does not hold, so the transfer fails.",
          "The quote is taken before other sellers move the curve and minSolOutput is stale."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote the sell, apply slippage to the SOL output and pass it as minSolOutput.",
          "Sell in amounts matching your token balance for the mint.",
          "For large sells, split into chunks or accept more slippage if liquidity is thin."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do amount and minSolOutput work in a pump.fun sell?",
        "a": "A pump.fun sell has amount (the exact token amount to sell, in base units) and minSolOutput (the least SOL you will accept, in lamports). The curve computes the SOL proceeds for that token amount; if the proceeds would fall below minSolOutput the transaction reverts. minSolOutput is the mirror of a buy's maxSolCost and is the slippage protection on the way out."
      },
      {
        "q": "Can a sell be capped by the curve's SOL balance?",
        "a": "The curve pays from its real SOL reserves; if the amount requested exceeds what is available the math would run out of range and revert."
      },
      {
        "q": "Is minSolOutput the same as slippage percent?",
        "a": "It is the lamport result of applying your slippage tolerance to the quote, not a percentage in the instruction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-dev-sold-all-warning.html",
        "t": "What does the “dev sold all” warning on pump.fun mean for a token?",
        "d": "It means the creator's wallet has sold its entire remaining allocation on the bonding curve; the supply on the market is now held only by…"
      },
      {
        "h": "/qa/solana-pumpfun-migration-transaction-slot-find.html",
        "t": "How do I find the exact slot and transaction where a pump.fun token migrated?",
        "d": "Walk the coin's bonding curve or the created PumpSwap pool back to its earliest signatures with getSignaturesForAddress, or read the…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-create-instruction-args-uri",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What arguments does the pump.fun create instruction take?",
    "shortQ": "The pump.fun create instruction takes three strings: name, symbol and uri (the metadata JSON address). It also needs a fresh mint keypair that signs, plus the bonding curve PDA and its token account and the global/fee accounts. The uri should point to a JSON file with name, symbol, description, image and socials; the on-chain metadata is derived from it.",
    "title": "pump.fun Create: name, symbol, uri and the Mint Keypair | AutoCat",
    "desc": "The pump.fun create instruction takes three strings: name, symbol and uri (the metadata JSON address).",
    "keywords": "solana pumpfun create instruction args, solana · pump.fun, what arguments does the pump.fun create instruction take",
    "lede": "Creating a token initializes the mint, the bonding curve account and the curve's token account in one instruction, then any buy can trade against it immediately.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The pump.fun create instruction takes three strings: name, symbol and uri (the metadata JSON address)."
      },
      {
        "b": "Most common cause.",
        "t": "The uri is an IPFS gateway or page URL instead of a raw metadata JSON file."
      },
      {
        "b": "The fix.",
        "t": "Host the metadata JSON and pass its direct address as uri."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Creating a token initializes the mint, the bonding curve account and the curve's token account in one instruction, then any buy can trade against it immediately."
        ],
        "code": {
          "lines": [
            "create(name: String, symbol: String, uri: String)",
            "// signers: mint keypair",
            "accounts: mint, mintAuthority (PDA/curve), bondingCurve,",
            "  associatedBondingCurve, global, metadata, system, token, rent, ...",
            "",
            "// uri -> metadata JSON: { name, symbol, description, image, ... }"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The uri is an IPFS gateway or page URL instead of a raw metadata JSON file.",
          "The mint keypair is not added as a signer or was reused for a second token.",
          "The name or symbol is too long or empty and the program rejects it."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Host the metadata JSON and pass its direct address as uri.",
          "Generate a new mint keypair per token and sign the create transaction with it.",
          "Use the pump.fun IDL or SDK to build the instruction with the right accounts in order."
        ]
      }
    ],
    "faq": [
      {
        "q": "What arguments does the pump.fun create instruction take?",
        "a": "The pump.fun create instruction takes three strings: name, symbol and uri (the metadata JSON address). It also needs a fresh mint keypair that signs, plus the bonding curve PDA and its token account and the global/fee accounts. The uri should point to a JSON file with name, symbol, description, image and socials; the on-chain metadata is derived from it."
      },
      {
        "q": "Is the token supply set at creation?",
        "a": "Yes. Supply is 1 billion tokens with 6 decimals, set by the program; you cannot choose a different amount."
      },
      {
        "q": "Can I change the metadata later?",
        "a": "Metadata mutability depends on the metadata account's update authority; pump.fun tokens typically have an immutable or program-controlled metadata after creation."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      },
      {
        "h": "/qa/solana-pumpfun-migration-transaction-slot-find.html",
        "t": "How do I find the exact slot and transaction where a pump.fun token migrated?",
        "d": "Walk the coin's bonding curve or the created PumpSwap pool back to its earliest signatures with getSignaturesForAddress, or read the…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-bonding-curve-pda-seeds",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How is the pump.fun bonding curve account address derived?",
    "shortQ": "The pump.fun bonding curve account is a PDA of the pump.fun program derived from the seeds [\"bonding-curve\", mint]. Its address is deterministic from the token mint, so anyone can find a token's curve without a list. The same curve PDA is the authority that owns the curve's associated token account and, during the curve phase, signs token operations.",
    "title": "pump.fun Bonding Curve PDA: Seeds and Authority | AutoCat",
    "desc": "The pump.fun bonding curve account is a PDA of the pump.fun program derived from the seeds [\"bonding-curve\", mint].",
    "keywords": "solana pumpfun bonding curve pda, solana · pump.fun, how is the pump.fun bonding curve account address derived",
    "lede": "The program derives the curve address from the mint so that one mint can have exactly one bonding curve and the curve account can act as a signer in CPIs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The pump.fun bonding curve account is a PDA of the pump.fun program derived from the seeds [\"bonding-curve\", mint]."
      },
      {
        "b": "Most common cause.",
        "t": "The curve is looked up by symbol instead of by the mint, finding a copycat token's curve."
      },
      {
        "b": "The fix.",
        "t": "Derive the curve from the mint with the official pump.fun program id."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The program derives the curve address from the mint so that one mint can have exactly one bonding curve and the curve account can act as a signer in CPIs."
        ],
        "code": {
          "lines": [
            "const [bondingCurve] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from(\"bonding-curve\"), mint.toBuffer()],",
            "  PUMP_PROGRAM_ID",
            ");",
            "// curve's token account:",
            "// getAssociatedTokenAddressSync(mint, bondingCurve, true)"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The curve is looked up by symbol instead of by the mint, finding a copycat token's curve.",
          "The curve PDA is derived with the wrong program id (an old or fake launchpad program).",
          "The associated curve token account is queried with allowOwnerOffCurve false and derivation fails."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Derive the curve from the mint with the official pump.fun program id.",
          "Derive the curve's ATA with allowOwnerOffCurve true since the curve is a PDA.",
          "Compare the derived curve address with the one used in the transaction before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the pump.fun bonding curve account address derived?",
        "a": "The pump.fun bonding curve account is a PDA of the pump.fun program derived from the seeds [\"bonding-curve\", mint]. Its address is deterministic from the token mint, so anyone can find a token's curve without a list. The same curve PDA is the authority that owns the curve's associated token account and, during the curve phase, signs token operations."
      },
      {
        "q": "Can one mint have two bonding curves?",
        "a": "No. The PDA is fixed by the mint and the program id, so a mint maps to one curve."
      },
      {
        "q": "Is the curve account the same as a pool?",
        "a": "During the curve phase, yes, the curve acts as the pool; after migration trading moves to PumpSwap."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bonding-curve-progress-percentage-meaning.html",
        "t": "What does the bonding curve progress percentage on a Solana launchpad actually mean?",
        "d": "It is the share of the curve's sale allocation that has been bought — on a standard pump.fun curve, tokens sold ÷ 793,100,000 — so 100%…"
      },
      {
        "h": "/qa/solana-pumpswap-migration-liquidity-owner.html",
        "t": "When pump.fun migrates a token to PumpSwap, who owns the liquidity?",
        "d": "Nobody: at graduation pump.fun moves the remaining tokens and the raised SOL into a PumpSwap pool and the LP tokens the pool returns are…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-associated-bonding-curve-ata",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What is the associated bonding curve token account on pump.fun?",
    "shortQ": "The associated bonding curve account is the associated token account (ATA) of the mint owned by the bonding curve PDA. It holds the tokens that the curve sells; buyers receive tokens from it and sellers return tokens to it. The account is derived with allowOwnerOffCurve true (because the curve is a PDA) using the curve address as the owner and the mint.",
    "title": "pump.fun associatedBondingCurve: The Curve's Token Vault | AutoCat",
    "desc": "The associated bonding curve account is the associated token account (ATA) of the mint owned by the bonding curve PDA.",
    "keywords": "solana pumpfun associated bonding curve, solana · pump.fun, what is the associated bonding curve token account on pump.fun",
    "lede": "pump.fun's curve is an SPL token account authority; trades are token transfers between the buyer's ATA and the curve's ATA plus SOL transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The associated bonding curve account is the associated token account (ATA) of the mint owned by the bonding curve PDA."
      },
      {
        "b": "Most common cause.",
        "t": "The curve's ATA is derived with the wrong owner (the program id or a wallet) so the buy fails."
      },
      {
        "b": "The fix.",
        "t": "Derive the curve ATA with the curve PDA as owner and allowOwnerOffCurve true."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "pump.fun's curve is an SPL token account authority; trades are token transfers between the buyer's ATA and the curve's ATA plus SOL transfers."
        ],
        "code": {
          "lines": [
            "curveAta = getAssociatedTokenAddressSync(mint, bondingCurve, true)",
            "",
            "// seller -> curveAta: tokens",
            "// curveAta -> buyer: tokens",
            "// user -> curve: SOL"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The curve's ATA is derived with the wrong owner (the program id or a wallet) so the buy fails.",
          "The buyer sends tokens to the wrong account on sell and the curve's balance does not change.",
          "The curve ATA is expected to be empty after migration; its remaining tokens move to the new pool."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Derive the curve ATA with the curve PDA as owner and allowOwnerOffCurve true.",
          "Compare the account address in the instruction with the derived one.",
          "Read the curve ATA token balance to see the curve's real token reserve."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the associated bonding curve token account on pump.fun?",
        "a": "The associated bonding curve account is the associated token account (ATA) of the mint owned by the bonding curve PDA. It holds the tokens that the curve sells; buyers receive tokens from it and sellers return tokens to it. The account is derived with allowOwnerOffCurve true (because the curve is a PDA) using the curve address as the owner and the mint."
      },
      {
        "q": "Why does the curve need a token account?",
        "a": "The curve holds tokens in a standard SPL token account like any holder; the program moves them with token transfers."
      },
      {
        "q": "Who can sign for the curve ATA?",
        "a": "Only the bonding curve PDA, which the pump.fun program signs for with invoke_signed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
        "d": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the…"
      },
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-global-account-fee-basis-points",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What does the pump.fun global account store?",
    "shortQ": "The pump.fun global account is a single program-wide config that stores the authority, the fee recipient, the fee basis points (the trade fee, 100 bps = 1% at the time of this check), the initial virtual reserves and token supply used for new curves, and whether the program is initialized. Every buy and sell references it, so its address is fixed for the program.",
    "title": "pump.fun Global Account: Fee Basis Points and Curve Parameters | AutoCat",
    "desc": "The pump.fun global account is a single program-wide config that stores the authority, the fee recipient, the fee basis points (the trade fee, 100 bps = 1% at the time of this check), the initial…",
    "keywords": "solana pumpfun global account fee, solana · pump.fun, what does the pump.fun global account store",
    "lede": "One global config keeps fees and curve defaults uniform across all tokens created by the program.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The pump.fun global account is a single program-wide config that stores the authority, the fee recipient, the fee basis points (the trade fee, 100 bps = 1% at the time of this check), the initial virtual reserves and token supply used for new curves, and whether the program is initialized."
      },
      {
        "b": "Most common cause.",
        "t": "The global account address is taken from a stale list after a program upgrade and is wrong."
      },
      {
        "b": "The fix.",
        "t": "Fetch the global account from the program and read fee_basis_points and fee_recipient."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "One global config keeps fees and curve defaults uniform across all tokens created by the program."
        ],
        "code": {
          "lines": [
            "// Global account fields (Anchor)",
            "initialized, authority, fee_recipient, fee_basis_points,",
            "initial_virtual_token_reserves, initial_virtual_sol_reserves,",
            "initial_real_token_reserves, token_total_supply, bump",
            "",
            "// fee = solAmount * fee_basis_points / 10_000"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The global account address is taken from a stale list after a program upgrade and is wrong.",
          "The fee is hardcoded as 1% and the UI disagrees after a fee change.",
          "The fee recipient account passed in the instruction does not match the global config."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch the global account from the program and read fee_basis_points and fee_recipient.",
          "Compute the fee with the global value and show it in the trade preview.",
          "Pass the fee recipient from the global account, not a hard-coded wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the pump.fun global account store?",
        "a": "The pump.fun global account is a single program-wide config that stores the authority, the fee recipient, the fee basis points (the trade fee, 100 bps = 1% at the time of this check), the initial virtual reserves and token supply used for new curves, and whether the program is initialized. Every buy and sell references it, so its address is fixed for the program."
      },
      {
        "q": "Can the fee change?",
        "a": "The program authority can update the global config, so read it at trade time instead of assuming a constant."
      },
      {
        "q": "Is the fee charged in SOL or tokens?",
        "a": "It is taken from the SOL side of the trade, so both buys and sells pay it in SOL terms."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      },
      {
        "h": "/qa/solana-pumpfun-comment-thread-spam-hidden.html",
        "t": "Why is my comment hidden or marked as spam on a pump.fun thread?",
        "d": "pump.fun's token comments are an off-chain service with automated spam filters and rate limits, so repeated text, links, fresh accounts or…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-fee-recipient-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "Why must a pump.fun trade pass the fee recipient account?",
    "shortQ": "pump.fun charges its trading fee to a fee recipient account named in the global config. Buy and sell instructions must pass that account as a writable account so the program can transfer the fee lamports to it; passing the wrong account fails account validation, and the fee recipient changes only when the program authority updates the global config.",
    "title": "pump.fun feeRecipient: The Program Fee Account | AutoCat",
    "desc": "pump.fun charges its trading fee to a fee recipient account named in the global config. Buy and sell instructions must pass that account as a writable account so the program can transfer the fee…",
    "keywords": "solana pumpfun fee recipient account, solana · pump.fun, why must a pump.fun trade pass the fee recipient account",
    "lede": "The fee is transferred inside the same instruction as the trade, so the instruction's account list includes the destination of the fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "pump.fun charges its trading fee to a fee recipient account named in the global config."
      },
      {
        "b": "Most common cause.",
        "t": "The client passes the creator wallet or another program account as fee recipient and validation fails."
      },
      {
        "b": "The fix.",
        "t": "Read global.fee_recipient from the global account and pass that pubkey."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The fee is transferred inside the same instruction as the trade, so the instruction's account list includes the destination of the fee."
        ],
        "code": {
          "lines": [
            "// accounts",
            "global, feeRecipient (must equal global.fee_recipient), ...",
            "",
            "// fee = solAmount * global.fee_basis_points / 10_000",
            "// transferred to feeRecipient in the same ix"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The client passes the creator wallet or another program account as fee recipient and validation fails.",
          "The fee recipient is passed read-only and the fee transfer cannot write to it.",
          "The fee recipient is omitted when building a custom instruction by hand."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read global.fee_recipient from the global account and pass that pubkey.",
          "Mark the fee recipient writable in the instruction.",
          "Use the official IDL/SDK so the account list matches the program version."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must a pump.fun trade pass the fee recipient account?",
        "a": "pump.fun charges its trading fee to a fee recipient account named in the global config. Buy and sell instructions must pass that account as a writable account so the program can transfer the fee lamports to it; passing the wrong account fails account validation, and the fee recipient changes only when the program authority updates the global config."
      },
      {
        "q": "Who gets the fee?",
        "a": "The fee recipient defined by pump.fun's global config; it is the program fee, separate from any creator fee."
      },
      {
        "q": "Do I need to fund the fee recipient?",
        "a": "No. The fee is paid out of the SOL you spend on the trade, so the fee recipient account receives lamports without being funded first."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-bonding-curve-price-formula.html",
        "t": "How does a pump.fun bonding curve calculate a token's price from its virtual reserves?",
        "d": "A pump.fun bonding curve prices a token with the constant-product rule: price = virtual SOL reserves ÷ virtual token reserves, starting…"
      },
      {
        "h": "/qa/solana-pumpfun-create-token-cost-fees.html",
        "t": "How much does it cost to create a token on pump.fun, and what fees will I pay?",
        "d": "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-complete-flag-migration-trigger",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "What does the complete flag mean on a pump.fun bonding curve?",
    "shortQ": "The bonding curve account has a complete boolean that turns true when the curve's real token reserves are exhausted, meaning the token has graduated. After that, buys and sells on the curve are rejected and the token trades on PumpSwap (or Raydium for older launches). The migration transaction deposits the raised SOL and remaining tokens into the new pool and sets complete.",
    "title": "pump.fun BondingCurve complete: When Migration Starts | AutoCat",
    "desc": "The bonding curve account has a complete boolean that turns true when the curve's real token reserves are exhausted, meaning the token has graduated.",
    "keywords": "solana pumpfun complete flag migration, solana · pump.fun, what does the complete flag mean on a pump.fun bonding curve",
    "lede": "The curve program checks the complete flag at the start of every trade; a completed curve cannot trade and its liquidity moves to the AMM.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The bonding curve account has a complete boolean that turns true when the curve's real token reserves are exhausted, meaning the token has graduated."
      },
      {
        "b": "Most common cause.",
        "t": "A trade is built on the old curve after migration and fails or returns zero."
      },
      {
        "b": "The fix.",
        "t": "Re-read the curve account; if complete is true, route the trade to the PumpSwap pool for that mint."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The curve program checks the complete flag at the start of every trade; a completed curve cannot trade and its liquidity moves to the AMM."
        ],
        "code": {
          "lines": [
            "// BondingCurve",
            "complete: bool",
            "// false -> trades on curve",
            "// true  -> migrated; trade on PumpSwap pool",
            "",
            "// find the new pool by mint in PumpSwap program accounts"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A trade is built on the old curve after migration and fails or returns zero.",
          "The complete flag is assumed to mean liquidity is locked; migration is the start of the new pool, not a guarantee.",
          "The client reads a cached curve account from before the migration transaction."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Re-read the curve account; if complete is true, route the trade to the PumpSwap pool for that mint.",
          "Find the new pool through the PumpSwap program's pool accounts for the mint.",
          "Refresh state after any transaction that could trigger migration."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the complete flag mean on a pump.fun bonding curve?",
        "a": "The bonding curve account has a complete boolean that turns true when the curve's real token reserves are exhausted, meaning the token has graduated. After that, buys and sells on the curve are rejected and the token trades on PumpSwap (or Raydium for older launches). The migration transaction deposits the raised SOL and remaining tokens into the new pool and sets complete."
      },
      {
        "q": "What happens to tokens left on the curve at migration?",
        "a": "They are moved into the new pool as part of migration; the curve's real reserves go to zero."
      },
      {
        "q": "Is migration automatic?",
        "a": "Migration runs when the curve completes, triggered by the trade that exhausts the curve or a follow-up migration instruction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-lp-fee-who-earns.html",
        "t": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
        "d": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol…"
      },
      {
        "h": "/qa/solana-pumpfun-buy-sell-fee-percent.html",
        "t": "What fee does pump.fun take on every buy and sell, and who gets it?",
        "d": "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee on…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-trade-event-decoding",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do I decode a pump.fun TradeEvent from transaction logs?",
    "shortQ": "pump.fun emits a TradeEvent through Anchor's event CPI into an inner instruction log (Program data: base64). Decoding that base64 after the event discriminator gives mint, solAmount, tokenAmount, isBuy, user, timestamp and the slot's virtual and real reserves. Indexers and bots parse these logs to track trades without decoding every instruction.",
    "title": "pump.fun TradeEvent: Decoding Buys and Sells from Logs | AutoCat",
    "desc": "pump.fun emits a TradeEvent through Anchor's event CPI into an inner instruction log (Program data: base64).",
    "keywords": "solana pumpfun trade event decoding, solana · pump.fun, how do i decode a pump.fun tradeevent from transaction logs",
    "lede": "Anchor events are emitted as self-CPI instructions with data prefixed by the event's 8-byte discriminator; the log line 'Program data:' carries base64.",
    "short": [
      {
        "b": "The short answer.",
        "t": "pump.fun emits a TradeEvent through Anchor's event CPI into an inner instruction log (Program data: base64)."
      },
      {
        "b": "Most common cause.",
        "t": "The log base64 is decoded as plain text instead of Borsh after the discriminator."
      },
      {
        "b": "The fix.",
        "t": "Check the program id and the 8-byte discriminator before decoding the rest as TradeEvent."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Anchor events are emitted as self-CPI instructions with data prefixed by the event's 8-byte discriminator; the log line 'Program data:' carries base64."
        ],
        "code": {
          "lines": [
            "// log line:",
            "Program data: <base64>",
            "// decode base64 -> first 8 bytes = TradeEvent discriminator",
            "// remaining bytes -> Borsh TradeEvent { mint, solAmount, tokenAmount, isBuy, user, timestamp, ... }",
            "",
            "// filter by the pump.fun program id in the log"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The log base64 is decoded as plain text instead of Borsh after the discriminator.",
          "All 'Program data:' lines are parsed as TradeEvent without checking the discriminator or program id.",
          "The event from an inner CPI is missed because only outer instruction logs are scanned."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the program id and the 8-byte discriminator before decoding the rest as TradeEvent.",
          "Use the IDL's event coder (program.coder.events.decode) for the exact layout.",
          "Parse inner instructions and logs from getTransaction with jsonParsed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode a pump.fun TradeEvent from transaction logs?",
        "a": "pump.fun emits a TradeEvent through Anchor's event CPI into an inner instruction log (Program data: base64). Decoding that base64 after the event discriminator gives mint, solAmount, tokenAmount, isBuy, user, timestamp and the slot's virtual and real reserves. Indexers and bots parse these logs to track trades without decoding every instruction."
      },
      {
        "q": "Where is the event emitted?",
        "a": "As an Anchor event CPI (inner instruction) from the pump.fun program; the data appears in the transaction's logs and inner instructions."
      },
      {
        "q": "Does every trade emit TradeEvent?",
        "a": "Yes, pump.fun's buy and sell handlers emit a trade event with the amounts and reserves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-migration-liquidity-owner.html",
        "t": "When pump.fun migrates a token to PumpSwap, who owns the liquidity?",
        "d": "Nobody: at graduation pump.fun moves the remaining tokens and the raised SOL into a PumpSwap pool and the LP tokens the pool returns are…"
      },
      {
        "h": "/qa/solana-pumpfun-buy-sell-fee-percent.html",
        "t": "What fee does pump.fun take on every buy and sell, and who gets it?",
        "d": "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee on…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-price-from-virtual-reserves",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do I calculate the pump.fun token price from the virtual reserves?",
    "shortQ": "On the pump.fun bonding curve, price in lamports per token base unit is virtualSolReserves / virtualTokenReserves (after accounting for the trade fee when quoting a buy or sell). To show a human price in SOL per token, multiply by 10^6 (token decimals) and divide by 10^9 (lamports per SOL). The price rises with every buy because virtual SOL increases and virtual tokens decrease.",
    "title": "pump.fun Price Formula: virtualSolReserves / virtualTokenReserves | AutoCat",
    "desc": "On the pump.fun bonding curve, price in lamports per token base unit is virtualSolReserves / virtualTokenReserves (after accounting for the trade fee when quoting a buy or sell).",
    "keywords": "solana pumpfun price from virtual, solana · pump.fun, how do i calculate the pump.fun token price from the virtual reserves",
    "lede": "The curve is a constant product x*y=k on the virtual reserves; the marginal price is the ratio of the two virtual reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On the pump.fun bonding curve, price in lamports per token base unit is virtualSolReserves / virtualTokenReserves (after accounting for the trade fee when quoting a buy or sell)."
      },
      {
        "b": "Most common cause.",
        "t": "The price is computed from real reserves (which start at zero) instead of the virtual reserves."
      },
      {
        "b": "The fix.",
        "t": "Read vsol and vtok from the curve account in base units."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The curve is a constant product x*y=k on the virtual reserves; the marginal price is the ratio of the two virtual reserves."
        ],
        "code": {
          "lines": [
            "price_lamports_per_base_unit = vsol / vtok",
            "price_sol_per_token = vsol / vtok * 10^6 / 10^9",
            "",
            "// example vsol=30e9, vtok=1.073e15",
            "// ~ 0.00002796 SOL per token at launch"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The price is computed from real reserves (which start at zero) instead of the virtual reserves.",
          "Decimals conversion is skipped, showing a price off by 10^6 or 10^9.",
          "The trade fee is not considered when pricing a buy, overstating the tokens received."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read vsol and vtok from the curve account in base units.",
          "Convert with 10^6 for tokens and 10^9 for SOL.",
          "For a trade quote, include the program fee on the SOL input before applying the curve formula."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the pump.fun token price from the virtual reserves?",
        "a": "On the pump.fun bonding curve, price in lamports per token base unit is virtualSolReserves / virtualTokenReserves (after accounting for the trade fee when quoting a buy or sell). To show a human price in SOL per token, multiply by 10^6 (token decimals) and divide by 10^9 (lamports per SOL). The price rises with every buy because virtual SOL increases and virtual tokens decrease."
      },
      {
        "q": "Does price change with the curve's virtual SOL only?",
        "a": "It is the ratio of the two virtual reserves; a buy raises virtual SOL and lowers virtual tokens, both pushing the price up."
      },
      {
        "q": "Is this price the same as a DEX price after migration?",
        "a": "Not necessarily; after migration the PumpSwap pool starts with the deposit and the price follows its reserves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-create-token-cost-fees.html",
        "t": "How much does it cost to create a token on pump.fun, and what fees will I pay?",
        "d": "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account…"
      },
      {
        "h": "/qa/solana-pumpfun-sell-back-bonding-curve.html",
        "t": "Can I always sell a pump.fun token back to the bonding curve, and at what price?",
        "d": "While the curve is not complete you can sell back to it at any time, receiving SOL from the curve's real reserve at the reserve ratio minus…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-market-cap-formula",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do I compute a pump.fun token's market cap from its price?",
    "shortQ": "A pump.fun token has a fixed supply of 1,000,000,000 tokens, so its market cap is the current price times 1 billion. With the price from the curve (virtual SOL / virtual tokens in SOL terms), a token at 0.00003 SOL trades at about 30,000 SOL market cap. Market cap on launchpads is fully diluted (all supply exists from creation), not just the circulating tokens sold so far.",
    "title": "pump.fun Market Cap: Price x 1,000,000,000 Supply | AutoCat",
    "desc": "A pump.fun token has a fixed supply of 1,000,000,000 tokens, so its market cap is the current price times 1 billion.",
    "keywords": "solana pumpfun market cap formula, solana · pump.fun, how do i compute a pump.fun token's market cap from its price",
    "lede": "Supply is fixed at creation, so FDV equals circulating market cap on the curve; the metric changes only with price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pump.fun token has a fixed supply of 1,000,000,000 tokens, so its market cap is the current price times 1 billion."
      },
      {
        "b": "Most common cause.",
        "t": "Only the sold tokens (about 800M) are used in the market cap and the value is understated by 20%."
      },
      {
        "b": "The fix.",
        "t": "Use the fixed 1 billion supply from the curve account's tokenTotalSupply or the mint's supply."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Supply is fixed at creation, so FDV equals circulating market cap on the curve; the metric changes only with price."
        ],
        "code": {
          "lines": [
            "marketCap_sol = price_sol_per_token * 1_000_000_000",
            "marketCap_usd = marketCap_sol * SOL_USD",
            "",
            "// price 0.00003 SOL -> ~30,000 SOL market cap"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the sold tokens (about 800M) are used in the market cap and the value is understated by 20%.",
          "The USD price is computed with a stale SOL price.",
          "The market cap is read from a chart that uses the last trade price from a different pool."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the fixed 1 billion supply from the curve account's tokenTotalSupply or the mint's supply.",
          "Convert to USD with a current SOL price and show the source time.",
          "Compare market cap across launchpads with the same full-supply definition."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I compute a pump.fun token's market cap from its price?",
        "a": "A pump.fun token has a fixed supply of 1,000,000,000 tokens, so its market cap is the current price times 1 billion. With the price from the curve (virtual SOL / virtual tokens in SOL terms), a token at 0.00003 SOL trades at about 30,000 SOL market cap. Market cap on launchpads is fully diluted (all supply exists from creation), not just the circulating tokens sold so far."
      },
      {
        "q": "Is market cap the same as the money raised?",
        "a": "No. Market cap is price times supply; the SOL raised is the real reserves on the curve, far smaller."
      },
      {
        "q": "Does market cap change on migration?",
        "a": "The price may jump or dip when the pool opens; market cap follows the new price with the same supply."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-migration-after-pumpfun.html",
        "t": "What is PumpSwap, and what happens to a pump.fun coin after it graduates?",
        "d": "When a pump.fun bonding curve fills (about 85 SOL of real reserves), the remaining SOL and tokens are moved into a PumpSwap AMM pool…"
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
        "d": "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-dev-buy-same-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How does a pump.fun dev buy in the same transaction work?",
    "shortQ": "A launch often bundles the create instruction with the creator's first buy in one transaction (or Jito bundle) so the creator holds tokens from the first block. The dev buy uses the same buy instruction right after create, paying the curve price at the very start; if the buy fails and the bundle is atomic, the token is not created. Seeing a dev buy is normal, but the size and later sells matter for risk.",
    "title": "pump.fun Dev Buy: Creating and Buying in One Bundle | AutoCat",
    "desc": "A launch often bundles the create instruction with the creator's first buy in one transaction (or Jito bundle) so the creator holds tokens from the first block.",
    "keywords": "solana pumpfun dev buy same, solana · pump.fun, how does a pump.fun dev buy in the same transaction work",
    "lede": "The create instruction initializes the curve and the buy then trades against it in the same slot, before other buyers see the token.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A launch often bundles the create instruction with the creator's first buy in one transaction (or Jito bundle) so the creator holds tokens from the first block."
      },
      {
        "b": "Most common cause.",
        "t": "The dev buy is assumed to be free or at the final price; it pays the starting curve price."
      },
      {
        "b": "The fix.",
        "t": "Look at the creator's token balance and any subsequent sells before buying."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The create instruction initializes the curve and the buy then trades against it in the same slot, before other buyers see the token."
        ],
        "code": {
          "lines": [
            "// transaction or bundle",
            "ix1 = create(name, symbol, uri)",
            "ix2 = buy(amount, maxSolCost)",
            "",
            "// or a Jito bundle [create+buy, ...] for same-slot inclusion"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The dev buy is assumed to be free or at the final price; it pays the starting curve price.",
          "The create and buy are sent in separate transactions and a sniper buys between them.",
          "The dev buy is several percent of supply and later sold into the first rally."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at the creator's token balance and any subsequent sells before buying.",
          "If launching, decide the dev allocation and communicate it; do not hide the buy.",
          "If buying, check the first-slot buyers and the deployer's holdings with a token explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a pump.fun dev buy in the same transaction work?",
        "a": "A launch often bundles the create instruction with the creator's first buy in one transaction (or Jito bundle) so the creator holds tokens from the first block. The dev buy uses the same buy instruction right after create, paying the curve price at the very start; if the buy fails and the bundle is atomic, the token is not created. Seeing a dev buy is normal, but the size and later sells matter for risk."
      },
      {
        "q": "Is a dev buy a sign of a rug?",
        "a": "Not by itself; many legitimate launches include a small initial buy. Large allocations and quick sells are the real warning."
      },
      {
        "q": "Does the dev buy cost a different fee?",
        "a": "It pays the same curve fee and network fee as any buy in that slot."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
        "d": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the…"
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
        "d": "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-mint-authority-bonding-curve-pda",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "Who holds the mint authority on a pump.fun token?",
    "shortQ": "On a pump.fun token the mint authority is the bonding curve PDA, not the creator's wallet, so only the curve program can mint or burn as part of the curve mechanics and migration. The creator cannot mint more tokens. After migration the mint authority is revoked (set to None) as part of moving supply to the pool, so the supply stays fixed at 1 billion.",
    "title": "pump.fun Mint Authority: The Bonding Curve PDA | AutoCat",
    "desc": "On a pump.fun token the mint authority is the bonding curve PDA, not the creator's wallet, so only the curve program can mint or burn as part of the curve mechanics and migration.",
    "keywords": "solana pumpfun mint authority bonding, solana · pump.fun, who holds the mint authority on a pump.fun token",
    "lede": "The curve program signs with its PDA to manage the mint; the creator has no mint authority, which is why pump.fun tokens cannot be inflated by the deployer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On a pump.fun token the mint authority is the bonding curve PDA, not the creator's wallet, so only the curve program can mint or burn as part of the curve mechanics and migration."
      },
      {
        "b": "Most common cause.",
        "t": "The creator expects to be able to mint more and cannot."
      },
      {
        "b": "The fix.",
        "t": "Check mintAuthority on the mint via RPC; if it is a PDA of the pump.fun program, the curve controls it."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The curve program signs with its PDA to manage the mint; the creator has no mint authority, which is why pump.fun tokens cannot be inflated by the deployer."
        ],
        "code": {
          "lines": [
            "// mint account",
            "mintAuthority = bondingCurve PDA",
            "// after migration: mintAuthority = None",
            "",
            "// check: getAccountInfo jsonParsed -> info.mintAuthority"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The creator expects to be able to mint more and cannot.",
          "A token whose mint authority is still a wallet was not created by the standard pump.fun flow.",
          "The bonding curve PDA is mistaken for a wallet that can sign transactions."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check mintAuthority on the mint via RPC; if it is a PDA of the pump.fun program, the curve controls it.",
          "Do not buy tokens whose mint authority is a wallet or a mutable program.",
          "After migration confirm mintAuthority is null."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who holds the mint authority on a pump.fun token?",
        "a": "On a pump.fun token the mint authority is the bonding curve PDA, not the creator's wallet, so only the curve program can mint or burn as part of the curve mechanics and migration. The creator cannot mint more tokens. After migration the mint authority is revoked (set to None) as part of moving supply to the pool, so the supply stays fixed at 1 billion."
      },
      {
        "q": "Can the creator freeze my token account?",
        "a": "Freeze authority on a pump.fun token is revoked (None) in the standard flow, so accounts cannot be frozen; check the freezeAuthority field."
      },
      {
        "q": "Is the mint authority the same as the freeze authority?",
        "a": "No. Mint authority controls supply creation; freeze authority can freeze token accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-comment-thread-spam-hidden.html",
        "t": "Why is my comment hidden or marked as spam on a pump.fun thread?",
        "d": "pump.fun's token comments are an off-chain service with automated spam filters and rate limits, so repeated text, links, fresh accounts or…"
      },
      {
        "h": "/qa/solana-pumpswap-migration-after-pumpfun.html",
        "t": "What is PumpSwap, and what happens to a pump.fun coin after it graduates?",
        "d": "When a pump.fun bonding curve fills (about 85 SOL of real reserves), the remaining SOL and tokens are moved into a PumpSwap AMM pool…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-token-program-spl-not-token-2022",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "Does pump.fun use the classic SPL Token program or Token-2022?",
    "shortQ": "pump.fun tokens are created with the classic SPL Token program, not Token-2022. That means no transfer fees, transfer hooks, permanent delegates or other Token-2022 extensions on the mint; all the token accounts use the classic token program id. Tools that assume Token-2022 extensions do not apply here, and a token claiming Token-2022 features is not a standard pump.fun token.",
    "title": "pump.fun Token Program: Classic SPL Token Standard | AutoCat",
    "desc": "pump.fun tokens are created with the classic SPL Token program, not Token-2022. That means no transfer fees, transfer hooks, permanent delegates or other Token-2022 extensions on the mint; all the…",
    "keywords": "solana pumpfun token program spl, solana · pump.fun, does pump.fun use the classic spl token program or token-2022",
    "lede": "The create and trade instructions hard-code the classic SPL token program for the mint and token accounts, which keeps the program small and predictable.",
    "short": [
      {
        "b": "The short answer.",
        "t": "pump.fun tokens are created with the classic SPL Token program, not Token-2022."
      },
      {
        "b": "Most common cause.",
        "t": "A scanner flags pump.fun tokens for Token-2022 extensions that do not exist."
      },
      {
        "b": "The fix.",
        "t": "Check the mint's owner: Tokenkeg... means classic SPL Token."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The create and trade instructions hard-code the classic SPL token program for the mint and token accounts, which keeps the program small and predictable."
        ],
        "code": {
          "lines": [
            "// mint owner = Tokenkeg... (classic SPL Token)",
            "// not TokenzQd... (Token-2022)",
            "",
            "// getAccountInfo(mint).owner tells which program"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A scanner flags pump.fun tokens for Token-2022 extensions that do not exist.",
          "The client uses the Token-2022 program id in a pump.fun trade and account validation fails.",
          "A lookalike token launched on Token-2022 is mistaken for a pump.fun token."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the mint's owner: Tokenkeg... means classic SPL Token.",
          "Use the classic token program id when building pump.fun instructions.",
          "For tokens with Token-2022 features, inspect extensions directly on the mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does pump.fun use the classic SPL Token program or Token-2022?",
        "a": "pump.fun tokens are created with the classic SPL Token program, not Token-2022. That means no transfer fees, transfer hooks, permanent delegates or other Token-2022 extensions on the mint; all the token accounts use the classic token program id. Tools that assume Token-2022 extensions do not apply here, and a token claiming Token-2022 features is not a standard pump.fun token."
      },
      {
        "q": "Can a pump.fun token have a transfer fee?",
        "a": "No. Classic SPL Token has no transfer fee extension; taxes on trades are done by routers, not the token itself."
      },
      {
        "q": "Do pump.fun tokens have metadata on Metaplex?",
        "a": "Their metadata is managed by the pump.fun program; explorers read it from the metadata account or the URI, not from a Token-2022 extension."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bonding-curve-never-completes-tokens.html",
        "t": "What happens to my tokens if a Solana launchpad bonding curve never reaches 100%?",
        "d": "Nothing expires: the curve stays open and you can sell your tokens back to it at the current curve price, which falls as you sell, paid…"
      },
      {
        "h": "/qa/solana-pumpswap-migration-liquidity-owner.html",
        "t": "When pump.fun migrates a token to PumpSwap, who owns the liquidity?",
        "d": "Nobody: at graduation pump.fun moves the remaining tokens and the raised SOL into a PumpSwap pool and the LP tokens the pool returns are…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-creator-fee-claim-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do I claim pump.fun creator fees?",
    "shortQ": "pump.fun accumulates creator fees in a per-token fee account (or creator vault) tied to the token's creator. The creator claims them with the program's collectCreatorFee instruction signed by the creator wallet, which transfers the accumulated SOL from the fee account to the creator's wallet. Unclaimed fees stay in that account; after migration the creator fee comes from PumpSwap volumes instead.",
    "title": "pump.fun Creator Fee Claim: Fee Vault and Claim Instruction | AutoCat",
    "desc": "pump.fun accumulates creator fees in a per-token fee account (or creator vault) tied to the token's creator.",
    "keywords": "solana pumpfun creator fee claim, solana · pump.fun, how do i claim pump.fun creator fees",
    "lede": "Creator fees are recorded per creator or per mint as SOL lamports; the claim instruction moves them to the creator's wallet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "pump.fun accumulates creator fees in a per-token fee account (or creator vault) tied to the token's creator."
      },
      {
        "b": "Most common cause.",
        "t": "The creator expects fees to auto-arrive in the wallet; they must be claimed."
      },
      {
        "b": "The fix.",
        "t": "Call the program's creator fee claim with the creator wallet as signer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Creator fees are recorded per creator or per mint as SOL lamports; the claim instruction moves them to the creator's wallet."
        ],
        "code": {
          "lines": [
            "// creator fee path",
            "creatorVault / fee account -> creator wallet",
            "collectCreatorFee(...)",
            "",
            "// read the accumulated lamports before claiming"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The creator expects fees to auto-arrive in the wallet; they must be claimed.",
          "The claim is sent from a wallet that is not the token's recorded creator.",
          "The claim is expected to include swap fees on PumpSwap; post-migration fees follow the pool's creator share."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call the program's creator fee claim with the creator wallet as signer.",
          "Check the fee account's lamport balance before and after claiming.",
          "After migration, check PumpSwap's creator fee flow for that coin."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim pump.fun creator fees?",
        "a": "pump.fun accumulates creator fees in a per-token fee account (or creator vault) tied to the token's creator. The creator claims them with the program's collectCreatorFee instruction signed by the creator wallet, which transfers the accumulated SOL from the fee account to the creator's wallet. Unclaimed fees stay in that account; after migration the creator fee comes from PumpSwap volumes instead."
      },
      {
        "q": "Is the creator fee a guaranteed income?",
        "a": "No. It depends on trading volume and the fee share set by the program, which can change."
      },
      {
        "q": "Can someone else claim my creator fee?",
        "a": "No. The claim instruction requires the recorded creator wallet to sign, so only that wallet can move the accumulated creator fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-creator-fee-after-migration.html",
        "t": "What happens to pump.fun creator fees after a token migrates to PumpSwap?",
        "d": "They keep accruing on the trades that happen in the migrated PumpSwap pool for that coin, credited to the creator wallet that signed the…"
      },
      {
        "h": "/qa/solana-pumpfun-creator-fee-not-showing.html",
        "t": "Why is my pump.fun creator fee not showing, or why can't I claim it?",
        "d": "pump.fun creator fees accrue to the wallet recorded as the coin's creator, not to whoever holds the token now; if you launched from a…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-sell-after-migration-pumpswap",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · pump.fun",
    "question": "How do I sell a pump.fun token after it migrates to PumpSwap?",
    "shortQ": "Once the bonding curve completes, the curve no longer trades; liquidity and remaining tokens move to a PumpSwap pool for that mint, and sells must go through PumpSwap's swap instruction (or a router like Jupiter). The old curve's buy/sell instructions fail on a completed curve. Find the PumpSwap pool for the mint, then sell against its reserves with minSolOutput slippage protection.",
    "title": "Selling After pump.fun Migration: Use the PumpSwap Pool | AutoCat",
    "desc": "Once the bonding curve completes, the curve no longer trades; liquidity and remaining tokens move to a PumpSwap pool for that mint, and sells must go through PumpSwap's swap instruction (or a router…",
    "keywords": "solana pumpfun sell after migration, solana · pump.fun, how do i sell a pump.fun token after it migrates to pumpswap",
    "lede": "Migration moves the SOL raised and the leftover tokens from the curve's accounts into a PumpSwap pool; the trading venue changes but the token remains the same.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Once the bonding curve completes, the curve no longer trades; liquidity and remaining tokens move to a PumpSwap pool for that mint, and sells must go through PumpSwap's swap instruction (or a router like Jupiter)."
      },
      {
        "b": "Most common cause.",
        "t": "The old curve sell instruction is used after migration and fails."
      },
      {
        "b": "The fix.",
        "t": "Confirm the curve's complete flag, then quote on PumpSwap (or Jupiter) for the sell."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Migration moves the SOL raised and the leftover tokens from the curve's accounts into a PumpSwap pool; the trading venue changes but the token remains the same."
        ],
        "code": {
          "lines": [
            "// 1. check curve.complete == true",
            "// 2. find PumpSwap pool for mint",
            "// 3. swap via PumpSwap (sell base token -> quote SOL)",
            "// 4. or use Jupiter with the mint as input"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The old curve sell instruction is used after migration and fails.",
          "The PumpSwap pool found is a fake pool for the same mint with a different quote mint.",
          "minSolOutput is set from the pre-migration curve price instead of the pool quote."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Confirm the curve's complete flag, then quote on PumpSwap (or Jupiter) for the sell.",
          "Verify the pool address against the official PumpSwap program id and the mint.",
          "Apply slippage to the fresh pool quote, as post-migration prices can move quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sell a pump.fun token after it migrates to PumpSwap?",
        "a": "Once the bonding curve completes, the curve no longer trades; liquidity and remaining tokens move to a PumpSwap pool for that mint, and sells must go through PumpSwap's swap instruction (or a router like Jupiter). The old curve's buy/sell instructions fail on a completed curve. Find the PumpSwap pool for the mint, then sell against its reserves with minSolOutput slippage protection."
      },
      {
        "q": "Does migration change my token balance?",
        "a": "No. Your tokens stay in your wallet; only the trading venue changes."
      },
      {
        "q": "Does the price change at migration?",
        "a": "The new pool opens at the curve's final price, but the market may move it immediately after liquidity opens."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-create-token-cost-fees.html",
        "t": "How much does it cost to create a token on pump.fun, and what fees will I pay?",
        "d": "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account…"
      },
      {
        "h": "/qa/solana-pumpfun-sell-back-bonding-curve.html",
        "t": "Can I always sell a pump.fun token back to the bonding curve, and at what price?",
        "d": "While the curve is not complete you can sell back to it at any time, receiving SOL from the curve's real reserve at the reserve ratio minus…"
      }
    ]
  },
  {
    "slug": "solana-letsbonk-migrate-meteora-damm-pool",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "Where does a LetsBonk token go after graduation?",
    "shortQ": "LetsBonk.fun launches tokens on Meteora's Dynamic Bonding Curve (DBC) program. When the curve fills, the DBC migration moves the raised SOL and the remaining tokens into a Meteora DAMM pool for that token, and the DBC pool is marked migrated. After that, trades go through the DAMM pool (or a router like Jupiter), not the bonding curve.",
    "title": "LetsBonk Graduation: Meteora DBC to DAMM Pool Migration | AutoCat",
    "desc": "LetsBonk.fun launches tokens on Meteora's Dynamic Bonding Curve (DBC) program. When the curve fills, the DBC migration moves the raised SOL and the remaining tokens into a Meteora DAMM pool for that…",
    "keywords": "solana letsbonk migrate meteora damm, solana · launchpads, where does a letsbonk token go after graduation",
    "lede": "DBC pairs each curve with a partner DAMM configuration; migration creates or seeds the AMM pool and locks the LP according to the partner rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LetsBonk.fun launches tokens on Meteora's Dynamic Bonding Curve (DBC) program."
      },
      {
        "b": "Most common cause.",
        "t": "A trade is still sent to the DBC curve after migration and fails."
      },
      {
        "b": "The fix.",
        "t": "Read the DBC pool's migrated flag and progress before trading."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "DBC pairs each curve with a partner DAMM configuration; migration creates or seeds the AMM pool and locks the LP according to the partner rules."
        ],
        "code": {
          "lines": [
            "// DBC pool state",
            "migrated: bool",
            "migration progress: quoteReserve / migrationQuoteThreshold",
            "",
            "// after migration: find the DAMM pool for the base mint"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A trade is still sent to the DBC curve after migration and fails.",
          "The DAMM pool found by mint belongs to another launchpad's partner, not the LetsBonk pool.",
          "The user expects the price to stay at the curve's last price and panics at pool volatility."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the DBC pool's migrated flag and progress before trading.",
          "After migration, quote on the partner DAMM pool or through Jupiter using the mint.",
          "Verify the pool program id and partner before sending funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does a LetsBonk token go after graduation?",
        "a": "LetsBonk.fun launches tokens on Meteora's Dynamic Bonding Curve (DBC) program. When the curve fills, the DBC migration moves the raised SOL and the remaining tokens into a Meteora DAMM pool for that token, and the DBC pool is marked migrated. After that, trades go through the DAMM pool (or a router like Jupiter), not the bonding curve."
      },
      {
        "q": "Does graduation lock liquidity?",
        "a": "The partner configuration sets how the migrated liquidity is locked; check the DAMM pool's LP ownership and lock terms before assuming."
      },
      {
        "q": "Can I claim the curve's tokens after migration?",
        "a": "Migration moves the remaining tokens into the pool; the curve itself no longer sells."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "How do I check how much of a new Solana token the deployer bought in the launch transaction?",
        "d": "Open the coin's creation transaction and read the token balance change of the deployer's wallet: the launch buy, if any, shows as tokens…"
      },
      {
        "h": "/qa/solana-letsbonk-create-token-fee.html",
        "t": "How much does it cost to create a token on LetsBonk.fun, and what fee does it take on trades?",
        "d": "Launching on LetsBonk.fun has no platform creation fee at the time of writing: you pay about 0.021 SOL of account rent and Metaplex…"
      }
    ]
  },
  {
    "slug": "solana-moonshot-migrate-raydium-pool",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "What happens when a Moonshot token fills its bonding curve?",
    "shortQ": "Moonshot tokens trade on Moonshot's bonding curve until the curve fills (all tokens allocated for sale are bought). At that point Moonshot's migration creates a Raydium pool with the raised SOL and the remaining tokens, and trading moves to Raydium. Sells after migration go through the Raydium pool or a router, because the Moonshot curve no longer trades the token.",
    "title": "Moonshot Migration: Curve Completed to Raydium Pool | AutoCat",
    "desc": "Moonshot tokens trade on Moonshot's bonding curve until the curve fills (all tokens allocated for sale are bought).",
    "keywords": "solana moonshot migrate raydium pool, solana · launchpads, what happens when a moonshot token fills its bonding curve",
    "lede": "The migration instruction seeds a Raydium pool and burns or locks the LP; the token's price then follows the pool's reserves instead of the curve.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Moonshot tokens trade on Moonshot's bonding curve until the curve fills (all tokens allocated for sale are bought)."
      },
      {
        "b": "Most common cause.",
        "t": "The client tries to sell on the Moonshot curve after migration and the instruction fails."
      },
      {
        "b": "The fix.",
        "t": "Check the Moonshot curve's completion before building a trade."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The migration instruction seeds a Raydium pool and burns or locks the LP; the token's price then follows the pool's reserves instead of the curve."
        ],
        "code": {
          "lines": [
            "// Moonshot curve account: completed flag / collateral",
            "// migration -> Raydium pool (mint/SOL)",
            "",
            "// after: trade via Raydium pool or Jupiter"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client tries to sell on the Moonshot curve after migration and the instruction fails.",
          "The Raydium pool looked up is the wrong one for the mint (another pool exists from a copycat launch).",
          "The quote is computed from the old curve formula instead of the pool reserves."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the Moonshot curve's completion before building a trade.",
          "After migration, find the Raydium pool by mint and verify its program id and vaults.",
          "Re-quote the sell on the pool with slippage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when a Moonshot token fills its bonding curve?",
        "a": "Moonshot tokens trade on Moonshot's bonding curve until the curve fills (all tokens allocated for sale are bought). At that point Moonshot's migration creates a Raydium pool with the raised SOL and the remaining tokens, and trading moves to Raydium. Sells after migration go through the Raydium pool or a router, because the Moonshot curve no longer trades the token."
      },
      {
        "q": "Is the migration automatic?",
        "a": "It is triggered when the curve completes, usually as part of the final buy transaction or a follow-up migration instruction."
      },
      {
        "q": "Does the token address change?",
        "a": "No. The mint address stays exactly the same; only the venue where the token trades changes from the curve to the pool."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-launchlab-bonding-curve.html",
        "t": "What is Raydium LaunchLab, and how does its bonding curve differ from pump.fun's?",
        "d": "Raydium LaunchLab is Raydium's bonding-curve launch program (LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj): multiple launchpads run platform…"
      },
      {
        "h": "/qa/solana-moonshot-create-token-cost.html",
        "t": "How much does it cost to launch a token on Moonshot, and what happens after it graduates?",
        "d": "Creating a token on Moonshot has no platform creation fee at the time of writing — you pay Solana network fees and a small account rent —…"
      }
    ]
  },
  {
    "slug": "solana-raydium-launchlab-pool-state",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "What does a Raydium LaunchLab pool state store?",
    "shortQ": "A Raydium LaunchLab pool state account stores the token mint, the quote mint (usually SOL or USDC), the curve type and curve parameters, the virtual and real reserves of both tokens, the total supply, the status (funding, migrated or tradeable) and the quote mint decimals. Clients read it to compute the curve price and to check whether the bond has migrated.",
    "title": "Raydium LaunchLab Pool State: Virtual and Real Reserves | AutoCat",
    "desc": "A Raydium LaunchLab pool state account stores the token mint, the quote mint (usually SOL or USDC), the curve type and curve parameters, the virtual and real reserves of both tokens, the total…",
    "keywords": "solana raydium launchlab pool state, solana · launchpads, what does a raydium launchlab pool state store",
    "lede": "LaunchLab runs a bonding curve until a migration threshold; the state account keeps both the virtual reserves used for pricing and the real reserves actually deposited.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Raydium LaunchLab pool state account stores the token mint, the quote mint (usually SOL or USDC), the curve type and curve parameters, the virtual and real reserves of both tokens, the total supply, the status (funding, migrated or tradeable) and the quote mint decimals."
      },
      {
        "b": "Most common cause.",
        "t": "The pool is quoted with the virtual reserves after migration instead of the AMM pool."
      },
      {
        "b": "The fix.",
        "t": "Decode the LaunchLab pool state with the published IDL layout."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "LaunchLab runs a bonding curve until a migration threshold; the state account keeps both the virtual reserves used for pricing and the real reserves actually deposited."
        ],
        "code": {
          "lines": [
            "// LaunchLab pool state fields (Anchor)",
            "quoteMint, baseMint, curveType,",
            "virtualQuoteReserves, virtualBaseReserves,",
            "realQuoteReserves, realBaseReserves, status",
            "",
            "// status: Funding -> Migrated / Tradeable"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The pool is quoted with the virtual reserves after migration instead of the AMM pool.",
          "The quote mint decimals are assumed to be 9; LaunchLab pools can use USDC or other quote mints.",
          "The curve type is ignored when quoting and the price is wrong for non-constant curves."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decode the LaunchLab pool state with the published IDL layout.",
          "Use the curveType-specific formula for pricing; read status to know where the token trades.",
          "Pass the quote mint and its decimals into the price conversion."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Raydium LaunchLab pool state store?",
        "a": "A Raydium LaunchLab pool state account stores the token mint, the quote mint (usually SOL or USDC), the curve type and curve parameters, the virtual and real reserves of both tokens, the total supply, the status (funding, migrated or tradeable) and the quote mint decimals. Clients read it to compute the curve price and to check whether the bond has migrated."
      },
      {
        "q": "What does status Tradeable mean?",
        "a": "The pool has migrated and trades on the associated Raydium AMM pool instead of the curve."
      },
      {
        "q": "Who owns the LaunchLab pool's token vaults?",
        "a": "The pool PDA and its token vault accounts, created and derived by the LaunchLab program."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-meteora-dynamic-bonding-curve-dbc.html",
        "t": "What is Meteora's Dynamic Bonding Curve (DBC), and how does a token graduate from it?",
        "d": "Meteora's Dynamic Bonding Curve is a launch program (dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN) that launchpads such as Bags, Believe and…"
      },
      {
        "h": "/qa/solana-moonshot-launchpad-how-it-works.html",
        "t": "How does the Moonshot launchpad work, and what happens to a token after it graduates?",
        "d": "Moonshot is a Solana memecoin launchpad where coins trade on a bonding curve until they graduate; the token then keeps the same mint and…"
      }
    ]
  },
  {
    "slug": "solana-raydium-launchlab-curve-types",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "Which bonding curve types does Raydium LaunchLab support?",
    "shortQ": "Raydium LaunchLab lets each pool choose a curve type at creation: Constant (the familiar x*y=k virtual reserve curve), Linear (price rises linearly with tokens sold) and Exponential (price rises faster as supply sells). The curve type is stored on the pool state and changes the price formula, so a quote must use the same curve as the pool instead of assuming constant product.",
    "title": "Raydium LaunchLab Curve Types: Constant, Linear, Exponential | AutoCat",
    "desc": "Raydium LaunchLab lets each pool choose a curve type at creation: Constant (the familiar x*y=k virtual reserve curve), Linear (price rises linearly with tokens sold) and Exponential (price rises…",
    "keywords": "solana raydium launchlab curve types, solana · launchpads, which bonding curve types does raydium launchlab support",
    "lede": "The curve type maps out how the virtual quote reserve is computed as base tokens are sold; partners choose the shape for their launch.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Raydium LaunchLab lets each pool choose a curve type at creation: Constant (the familiar x*y=k virtual reserve curve), Linear (price rises linearly with tokens sold) and Exponential (price rises faster as supply sells)."
      },
      {
        "b": "Most common cause.",
        "t": "A quote uses the constant-product formula on a Linear or Exponential pool and the price is wrong."
      },
      {
        "b": "The fix.",
        "t": "Read curveType from the pool state and apply the matching price formula."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The curve type maps out how the virtual quote reserve is computed as base tokens are sold; partners choose the shape for their launch."
        ],
        "code": {
          "lines": [
            "enum CurveType { Constant, Linear, Exponential }",
            "// stored in the LaunchLab pool state",
            "includedTokens / total supply sets the progress"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A quote uses the constant-product formula on a Linear or Exponential pool and the price is wrong.",
          "The UI shows one curve for all LaunchLab tokens and confuses users comparing launches.",
          "The curve parameters are not read from state and a default is assumed."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read curveType from the pool state and apply the matching price formula.",
          "Use the LaunchLab SDK or program formula for the quote.",
          "Show the curve type on the token page so users understand the price shape."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which bonding curve types does Raydium LaunchLab support?",
        "a": "Raydium LaunchLab lets each pool choose a curve type at creation: Constant (the familiar x*y=k virtual reserve curve), Linear (price rises linearly with tokens sold) and Exponential (price rises faster as supply sells). The curve type is stored on the pool state and changes the price formula, so a quote must use the same curve as the pool instead of assuming constant product."
      },
      {
        "q": "Which curve type pumps faster?",
        "a": "Exponential prices rise faster later in the curve; linear is a steady slope; constant product is the standard x*y=k shape."
      },
      {
        "q": "Can a pool change curve type?",
        "a": "No. The curve type is stored in the pool state at creation and cannot be changed later, so each launch keeps the curve it started with."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-launchpad-graduation-raydium-or-pumpswap.html",
        "t": "How do I tell whether a graduated Solana launchpad token migrated to Raydium or PumpSwap?",
        "d": "Read the pool the token actually trades in: a PumpSwap pool is owned by program pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA, Raydium AMM v4…"
      },
      {
        "h": "/qa/solana-moonshot-launchpad-how-it-works.html",
        "t": "How does the Moonshot launchpad work, and what happens to a token after it graduates?",
        "d": "Moonshot is a Solana memecoin launchpad where coins trade on a bonding curve until they graduate; the token then keeps the same mint and…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dbc-virtual-pool-migration",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "What triggers migration on a Meteora Dynamic Bonding Curve pool?",
    "shortQ": "A Meteora DBC pool has a migration quote threshold: once buyers have put in enough quote tokens (usually SOL) to reach it, the pool is migrated to its partner DAMM pool. The migration instruction deposits the quote reserve and the remaining base tokens into the new AMM pool, and the DBC pool's migrated flag becomes true. Until then, trading follows the DBC curve and its config fees.",
    "title": "Meteora DBC Migration: Quote Threshold and Partner Pool | AutoCat",
    "desc": "A Meteora DBC pool has a migration quote threshold: once buyers have put in enough quote tokens (usually SOL) to reach it, the pool is migrated to its partner DAMM pool.",
    "keywords": "solana meteora dbc virtual pool, solana · launchpads, what triggers migration on a meteora dynamic bonding curve pool",
    "lede": "The DBC config stores the migration threshold; the curve tracks quote reserves and migration progress, and the partner DAMM config decides the pool created.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DBC pool has a migration quote threshold: once buyers have put in enough quote tokens (usually SOL) to reach it, the pool is migrated to its partner DAMM pool."
      },
      {
        "b": "Most common cause.",
        "t": "Progress is computed from tokens sold instead of the quote reserve, showing wrong progress for non-SOL quote pools."
      },
      {
        "b": "The fix.",
        "t": "Read quoteReserve and migrationQuoteThreshold from the DBC pool state for accurate progress."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The DBC config stores the migration threshold; the curve tracks quote reserves and migration progress, and the partner DAMM config decides the pool created."
        ],
        "code": {
          "lines": [
            "// DBC pool state",
            "quoteReserve, migrationQuoteThreshold",
            "migrated: bool",
            "// when quoteReserve >= migrationQuoteThreshold -> migrate"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Progress is computed from tokens sold instead of the quote reserve, showing wrong progress for non-SOL quote pools.",
          "The DBC curve is still used after the migrated flag turns true.",
          "The partner DAMM pool address is guessed instead of derived from the config."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read quoteReserve and migrationQuoteThreshold from the DBC pool state for accurate progress.",
          "Check migrated before routing a trade.",
          "After migration, find the partner DAMM pool via the DBC config and pool accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What triggers migration on a Meteora Dynamic Bonding Curve pool?",
        "a": "A Meteora DBC pool has a migration quote threshold: once buyers have put in enough quote tokens (usually SOL) to reach it, the pool is migrated to its partner DAMM pool. The migration instruction deposits the quote reserve and the remaining base tokens into the new AMM pool, and the DBC pool's migrated flag becomes true. Until then, trading follows the DBC curve and its config fees."
      },
      {
        "q": "What happens to the DBC fees after migration?",
        "a": "The DBC pool stops trading; the DAMM pool's fee settings apply to later swaps."
      },
      {
        "q": "Can migration fail?",
        "a": "If the partner pool creation or funding fails, the migration can revert and the curve remains in funding state."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-moonshot-token-migrated-raydium-sell.html",
        "t": "My Moonshot token migrated — where did it go, and how do I sell it?",
        "d": "When a Moonshot launch graduates, trading moves off the launchpad curve into a Raydium pool and the token stays in your wallet as an…"
      },
      {
        "h": "/qa/solana-moonshot-launchpad-how-it-works.html",
        "t": "How does the Moonshot launchpad work, and what happens to a token after it graduates?",
        "d": "Moonshot is a Solana memecoin launchpad where coins trade on a bonding curve until they graduate; the token then keeps the same mint and…"
      }
    ]
  },
  {
    "slug": "solana-meteora-dbc-partner-config",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Launchpads",
    "question": "What does a Meteora DBC partner config control?",
    "shortQ": "A Meteora DBC partner config is the per-launchpad settings record: the fee recipient, the partner's share of trading fees, the migration target (a DAMM config or pool settings), the creator fee settings and the curve defaults. Each Launchpad that uses DBC has its own partner config, and the DBC pool stores a pointer to it, so fees and migration rules follow the partner rather than the global program.",
    "title": "Meteora DBC Partner Config: Fees, Migration Pool and Creators | AutoCat",
    "desc": "A Meteora DBC partner config is the per-launchpad settings record: the fee recipient, the partner's share of trading fees, the migration target (a DAMM config or pool settings), the creator fee…",
    "keywords": "solana meteora dbc partner config, solana · launchpads, what does a meteora dbc partner config control",
    "lede": "The partner config lets multiple launchpads share one DBC program with their own fee splits and migration pools; the pool reads the config when charging fees and when migrating.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Meteora DBC partner config is the per-launchpad settings record: the fee recipient, the partner's share of trading fees, the migration target (a DAMM config or pool settings), the creator fee settings and the curve defaults."
      },
      {
        "b": "Most common cause.",
        "t": "Fees are assumed to go to the DBC program's own recipient instead of the partner's fee claimer."
      },
      {
        "b": "The fix.",
        "t": "Read the DBC pool's partner config pointer and fields before quoting fees."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The partner config lets multiple launchpads share one DBC program with their own fee splits and migration pools; the pool reads the config when charging fees and when migrating."
        ],
        "code": {
          "lines": [
            "// DBC partner config",
            "feeClaimer, partnerFeeBps, partnerLpBps,",
            "migrationConfig (DAMM config, pool params)",
            "",
            "// pool stores partner_config pointer"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Fees are assumed to go to the DBC program's own recipient instead of the partner's fee claimer.",
          "The migration pool is searched by mint without checking the partner's DAMM config.",
          "The partner config is changed by the launchpad and old assumptions about fee splits are stale."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the DBC pool's partner config pointer and fields before quoting fees.",
          "After migration, find the partner DAMM pool using the config's migration settings.",
          "Check feeClaimer and partnerFeeBps when explaining trading costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Meteora DBC partner config control?",
        "a": "A Meteora DBC partner config is the per-launchpad settings record: the fee recipient, the partner's share of trading fees, the migration target (a DAMM config or pool settings), the creator fee settings and the curve defaults. Each Launchpad that uses DBC has its own partner config, and the DBC pool stores a pointer to it, so fees and migration rules follow the partner rather than the global program."
      },
      {
        "q": "Can a partner change its config?",
        "a": "The config authority (the launchpad) may update it within the program's rules; the pool's fees may change if the config changes."
      },
      {
        "q": "Is the partner config the same as the DBC global config?",
        "a": "No. The global config holds program-wide defaults; partner config is the launchpad-specific fee and migration settings."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-moonshot-create-token-cost.html",
        "t": "How much does it cost to launch a token on Moonshot, and what happens after it graduates?",
        "d": "Creating a token on Moonshot has no platform creation fee at the time of writing — you pay Solana network fees and a small account rent —…"
      },
      {
        "h": "/qa/solana-letsbonk-create-token-fee.html",
        "t": "How much does it cost to create a token on LetsBonk.fun, and what fee does it take on trades?",
        "d": "Launching on LetsBonk.fun has no platform creation fee at the time of writing: you pay about 0.021 SOL of account rent and Metaplex…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-api-report-summary",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "How do I read a RugCheck API summary report for a token?",
    "shortQ": "RugCheck's API returns a report for a mint with a score, a list of risks, top holders, liquidity lock info, mint and freeze authority fields and metadata mutability. The summary is a risk estimate assembled from on-chain checks; a low score is not a guarantee of safety. Use it as one input, then verify the specific authorities and liquidity in the report.",
    "title": "RugCheck API: Report Summary Fields for a Mint | AutoCat",
    "desc": "RugCheck's API returns a report for a mint with a score, a list of risks, top holders, liquidity lock info, mint and freeze authority fields and metadata mutability.",
    "keywords": "solana rugcheck api report summary, solana · rugcheck, how do i read a rugcheck api summary report for a token",
    "lede": "RugCheck reads the mint and token accounts, holders and liquidity pools and applies weighted risk flags to produce a score from 1 to 100 (higher meaning more risk in most displays).",
    "short": [
      {
        "b": "The short answer.",
        "t": "RugCheck's API returns a report for a mint with a score, a list of risks, top holders, liquidity lock info, mint and freeze authority fields and metadata mutability."
      },
      {
        "b": "Most common cause.",
        "t": "The score is treated as a safety verdict and the specific risk items are ignored."
      },
      {
        "b": "The fix.",
        "t": "Read the risks array and token fields, not only the score."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "RugCheck reads the mint and token accounts, holders and liquidity pools and applies weighted risk flags to produce a score from 1 to 100 (higher meaning more risk in most displays)."
        ],
        "code": {
          "lines": [
            "GET /v1/tokens/summary/<mint>",
            "// { score, risks: [{ name, level, value }],",
            "//   topHolders: [...], markets: [...], token: { mintAuthority, freezeAuthority, mutable } }"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The score is treated as a safety verdict and the specific risk items are ignored.",
          "The token is too new for indexing and the report is empty or partial, and it is read as safe.",
          "The API is rate limited and a cached old report is shown."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the risks array and token fields, not only the score.",
          "Check whether the report is for the correct mint and freshly fetched.",
          "Cross-check mint/freeze authority and LP lock directly from chain data."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a RugCheck API summary report for a token?",
        "a": "RugCheck's API returns a report for a mint with a score, a list of risks, top holders, liquidity lock info, mint and freeze authority fields and metadata mutability. The summary is a risk estimate assembled from on-chain checks; a low score is not a guarantee of safety. Use it as one input, then verify the specific authorities and liquidity in the report."
      },
      {
        "q": "What does a good RugCheck score mean?",
        "a": "The listed risks are low at check time; it cannot see off-chain promises, future dev sells or transfer restrictions outside the checks."
      },
      {
        "q": "Is RugCheck open data?",
        "a": "The API is public and rate limited; respect its limits and cache reports briefly."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-top-holder-is-liquidity-pool.html",
        "t": "Why is the largest holder of a Solana token often the liquidity pool?",
        "d": "A holder list counts token accounts, and an AMM pool's vault is a token account that holds the pool's whole token reserve — its share is…"
      },
      {
        "h": "/qa/solana-rugcheck-good-score-still-rug.html",
        "t": "Why does RugCheck show a good score on a Solana token that later rugs?",
        "d": "A RugCheck score reads contract-level permissions — mint and freeze authority, LP burn or lock, Token-2022 risks — and says little about…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-risks-array-levels",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "What do the risk levels in RugCheck's risks array mean?",
    "shortQ": "RugCheck lists risks with a level: danger (a serious red flag such as an open mint authority or unlocked liquidity), warn (something to check, such as a large top-holder share) and info (context only). Each item carries the metric value it read. Read the danger items first; a token can still be risky in ways the list does not capture.",
    "title": "RugCheck Risks Array: Danger, Warn, Info Levels Explained | AutoCat",
    "desc": "RugCheck lists risks with a level: danger (a serious red flag such as an open mint authority or unlocked liquidity), warn (something to check, such as a large top-holder share) and info (context…",
    "keywords": "solana rugcheck risks array levels, solana · rugcheck, what do the risk levels in rugcheck's risks array mean",
    "lede": "Each risk item is a rule with a level and a description; the score is derived from the weighted levels of the matching rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "RugCheck lists risks with a level: danger (a serious red flag such as an open mint authority or unlocked liquidity), warn (something to check, such as a large top-holder share) and info (context only)."
      },
      {
        "b": "Most common cause.",
        "t": "The UI only shows the score and hides danger items."
      },
      {
        "b": "The fix.",
        "t": "Show danger items prominently with the underlying value."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Each risk item is a rule with a level and a description; the score is derived from the weighted levels of the matching rules."
        ],
        "code": {
          "lines": [
            "risks: [",
            "  { name: \"Mint authority not renounced\", level: \"danger\", value: \"...\" },",
            "  { name: \"Top holder owns X%\", level: \"warn\", value: \"...\" }",
            "]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The UI only shows the score and hides danger items.",
          "A warn item such as a large maker share is ignored although it predicts a sell wall.",
          "An info item is treated as a danger and the token is dismissed for no reason."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Show danger items prominently with the underlying value.",
          "Review warn items against your own trade size.",
          "Re-run the check right before buying, not from a day-old screenshot."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the risk levels in RugCheck's risks array mean?",
        "a": "RugCheck lists risks with a level: danger (a serious red flag such as an open mint authority or unlocked liquidity), warn (something to check, such as a large top-holder share) and info (context only). Each item carries the metric value it read. Read the danger items first; a token can still be risky in ways the list does not capture."
      },
      {
        "q": "Can a token with no danger items still rug?",
        "a": "Yes. Dev selling, insider clusters and off-chain scams appear in behavior, not always in static checks."
      },
      {
        "q": "What is the value field?",
        "a": "The measurement that triggered the rule, for example a percentage, an authority address or a liquidity amount."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-locked-who-can-unlock.html",
        "t": "What does 'LP locked' mean on Solana, and how do I check who can unlock it?",
        "d": "LP locked means the pool's LP tokens are held by a program that releases them on a schedule instead of being burned; check what owns the LP…"
      },
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "What does a “Danger” top-holders percentage mean on RugCheck?",
        "d": "RugCheck compares the share held by the largest non-pool accounts with its concentration thresholds; “danger” means a few wallets can sell…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-mint-authority-null-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "How do I check whether a Solana token's mint authority is revoked?",
    "shortQ": "A token's mint authority is null (None) when it has been renounced, meaning no one can mint more supply. While it is a wallet or program address, that key can inflate the supply at will. Check it on the mint account: getAccountInfo with jsonParsed returns info.mintAuthority, or RugCheck lists it; revoking is a SetAuthority instruction with the new authority as None.",
    "title": "Solana Mint Authority Check: Null Means Supply Fixed | AutoCat",
    "desc": "A token's mint authority is null (None) when it has been renounced, meaning no one can mint more supply. While it is a wallet or program address, that key can inflate the supply at will.",
    "keywords": "solana rugcheck mint authority null, solana · rugcheck, how do i check whether a solana token's mint authority is revoked",
    "lede": "The mint account stores an optional mint_authority; Revoke makes it None permanently, and the supply is fixed at that point.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token's mint authority is null (None) when it has been renounced, meaning no one can mint more supply."
      },
      {
        "b": "Most common cause.",
        "t": "A non-null mint authority is treated as automatically malicious; it can be a legitimate multisig or launchpad program."
      },
      {
        "b": "The fix.",
        "t": "Read mintAuthority with jsonParsed so the option is decoded for you."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The mint account stores an optional mint_authority; Revoke makes it None permanently, and the supply is fixed at that point."
        ],
        "code": {
          "lines": [
            "const info = await connection.getParsedAccountInfo(mint);",
            "console.log(info.value.data.parsed.info.mintAuthority);",
            "// null -> revoked; <pubkey> -> still active",
            "",
            "// revoke: spl-token authorize <MINT> mint null"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A non-null mint authority is treated as automatically malicious; it can be a legitimate multisig or launchpad program.",
          "The freeze authority is checked instead of the mint authority.",
          "The mint account is read with raw base64 and the authority offset is misread."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read mintAuthority with jsonParsed so the option is decoded for you.",
          "If it is a wallet or simple key, weigh inflation risk; if it is a program PDA, identify the program.",
          "For your own token, revoke with SetAuthority to None when the supply should be fixed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether a Solana token's mint authority is revoked?",
        "a": "A token's mint authority is null (None) when it has been renounced, meaning no one can mint more supply. While it is a wallet or program address, that key can inflate the supply at will. Check it on the mint account: getAccountInfo with jsonParsed returns info.mintAuthority, or RugCheck lists it; revoking is a SetAuthority instruction with the new authority as None."
      },
      {
        "q": "Can a revoked mint authority be restored?",
        "a": "No. Once the mint authority is set to None, SPL Token has no instruction to set it again."
      },
      {
        "q": "Does a revoked mint authority stop transfers?",
        "a": "No. It only stops new minting; transfers and freezes are controlled separately."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      },
      {
        "h": "/qa/solana-token-migration-liquidity-price-difference.html",
        "t": "Why does a freshly migrated token show a different price on the launchpad and the DEX?",
        "d": "The launchpad page can still be showing the last curve price or be a step behind the indexer, while the DEX price comes from the new pool's…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-freeze-authority-null-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "How do I check the freeze authority on a Solana token?",
    "shortQ": "The freeze authority on a mint can freeze any holder's token account, blocking their transfers and sells. Check info.freezeAuthority on the mint with getAccountInfo jsonParsed: null means nobody can freeze accounts; a wallet or program address means that key can. A token with an active freeze authority is a honeypot risk even if the mint authority is revoked.",
    "title": "Solana Freeze Authority Check: Honeypot and Account Freeze | AutoCat",
    "desc": "The freeze authority on a mint can freeze any holder's token account, blocking their transfers and sells.",
    "keywords": "solana rugcheck freeze authority null, solana · rugcheck, how do i check the freeze authority on a solana token",
    "lede": "The mint account stores an optional freeze_authority; the authority calls FreezeAccount to set a token account's state to Frozen, which blocks all transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The freeze authority on a mint can freeze any holder's token account, blocking their transfers and sells."
      },
      {
        "b": "Most common cause.",
        "t": "Only the mint authority is checked and an active freeze authority is ignored."
      },
      {
        "b": "The fix.",
        "t": "Read freezeAuthority alongside mintAuthority for every token."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The mint account stores an optional freeze_authority; the authority calls FreezeAccount to set a token account's state to Frozen, which blocks all transfers."
        ],
        "code": {
          "lines": [
            "info.freezeAuthority",
            "// null -> cannot freeze",
            "// <pubkey> -> can freeze any token account",
            "",
            "// check: getAccountInfo jsonParsed -> info.freezeAuthority"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the mint authority is checked and an active freeze authority is ignored.",
          "The freeze authority is assumed to be exercised; it may be a renounced multisig or program, but the capability exists.",
          "A Token-2022 mint has a permanent delegate instead of a freeze authority, which is a different risk."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read freezeAuthority alongside mintAuthority for every token.",
          "If a freeze authority exists, understand who holds it and whether they can block your sell.",
          "Test a small sell before a large buy on any token with an active freeze authority."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check the freeze authority on a Solana token?",
        "a": "The freeze authority on a mint can freeze any holder's token account, blocking their transfers and sells. Check info.freezeAuthority on the mint with getAccountInfo jsonParsed: null means nobody can freeze accounts; a wallet or program address means that key can. A token with an active freeze authority is a honeypot risk even if the mint authority is revoked."
      },
      {
        "q": "Can a frozen token account be emptied?",
        "a": "No. Freezing blocks transfers both in and out until the freeze authority thaws the account."
      },
      {
        "q": "Is freeze authority a Token-2022 feature only?",
        "a": "No. Classic SPL Token mints also have a freeze authority; Token-2022 adds extensions such as permanent delegate and pausable on top."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rugcheck-good-score-still-rug.html",
        "t": "Why does RugCheck show a good score on a Solana token that later rugs?",
        "d": "A RugCheck score reads contract-level permissions — mint and freeze authority, LP burn or lock, Token-2022 risks — and says little about…"
      },
      {
        "h": "/qa/solana-top10-holder-share-excluding-pools.html",
        "t": "How do I calculate a Solana token's top-10 holder share excluding pools and exchanges?",
        "d": "Take the largest token accounts with getTokenLargestAccounts, map each to its owner with getMultipleAccounts, drop the pool vaults, the…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-top-holders-insider-field",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "What does the insider flag on RugCheck top holders mean?",
    "shortQ": "RugCheck marks a top holder as insider when its on-chain history links it to the token's creator or to other holders, for example funding from the same wallet or a transfer from the deployer. Insider supply is tokens controlled by one group; it is not proof of a rug, but it shows how much of the supply could be sold together.",
    "title": "RugCheck topHolders Insider: Linked Wallets and Clusters | AutoCat",
    "desc": "RugCheck marks a top holder as insider when its on-chain history links it to the token's creator or to other holders, for example funding from the same wallet or a transfer from the deployer.",
    "keywords": "solana rugcheck top holders insider, solana · rugcheck, what does the insider flag on rugcheck top holders mean",
    "lede": "RugCheck clusters addresses by funding sources and transfer relationships, then flags holders that belong to the same cluster as the creator.",
    "short": [
      {
        "b": "The short answer.",
        "t": "RugCheck marks a top holder as insider when its on-chain history links it to the token's creator or to other holders, for example funding from the same wallet or a transfer from the deployer."
      },
      {
        "b": "Most common cause.",
        "t": "Insider holders are assumed to be all one person's sell pile without checking the links."
      },
      {
        "b": "The fix.",
        "t": "Sum the percentage of insider-flagged holders to see the group's share."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "RugCheck clusters addresses by funding sources and transfer relationships, then flags holders that belong to the same cluster as the creator."
        ],
        "code": {
          "lines": [
            "topHolders: [{ address, pct, insider: true, owner }]",
            "// insider=true -> wallet linked to creator or cluster",
            "",
            "// sum pct of insider holders = group supply"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Insider holders are assumed to be all one person's sell pile without checking the links.",
          "Exchange or pool accounts are counted as insiders because they receive many transfers.",
          "Only the top holder is checked and a cluster spread across 20 wallets is missed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sum the percentage of insider-flagged holders to see the group's share.",
          "Open the cluster graph (Bubblemaps or RugCheck links) to check how wallets connect.",
          "Treat insider supply near the liquidity size as a sell wall risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the insider flag on RugCheck top holders mean?",
        "a": "RugCheck marks a top holder as insider when its on-chain history links it to the token's creator or to other holders, for example funding from the same wallet or a transfer from the deployer. Insider supply is tokens controlled by one group; it is not proof of a rug, but it shows how much of the supply could be sold together."
      },
      {
        "q": "How does RugCheck know wallets are linked?",
        "a": "From funding transactions and transfers between wallets; the flag is a heuristic, not an identity."
      },
      {
        "q": "Does insider supply always dump?",
        "a": "No. Some insiders hold long term, but the risk is that a group can sell at once."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      },
      {
        "h": "/qa/solana-lp-locked-who-can-unlock.html",
        "t": "What does 'LP locked' mean on Solana, and how do I check who can unlock it?",
        "d": "LP locked means the pool's LP tokens are held by a program that releases them on a schedule instead of being burned; check what owns the LP…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-graph-insiders-detected",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "What is graphInsidersDetected in a RugCheck report?",
    "shortQ": "graphInsidersDetected counts the insiders found by RugCheck's wallet graph analysis: addresses connected through funding or transfer paths to the token creator. A value above zero means some supply is held by linked wallets; for most launchpad tokens a small number is normal. Use the value with the insider percentage, not alone.",
    "title": "RugCheck graphInsidersDetected: Connected Wallet Network | AutoCat",
    "desc": "graphInsidersDetected counts the insiders found by RugCheck's wallet graph analysis: addresses connected through funding or transfer paths to the token creator.",
    "keywords": "solana rugcheck graph insiders detected, solana · rugcheck, what is graphinsidersdetected in a rugcheck report",
    "lede": "The graph detection starts from the deployer/creator address and walks transaction links to find wallets that are probably controlled by the same group.",
    "short": [
      {
        "b": "The short answer.",
        "t": "graphInsidersDetected counts the insiders found by RugCheck's wallet graph analysis: addresses connected through funding or transfer paths to the token creator."
      },
      {
        "b": "Most common cause.",
        "t": "A count of zero is read as proof of an organic launch; fresh wallets with no history avoid graph links."
      },
      {
        "b": "The fix.",
        "t": "Combine graphInsidersDetected with the insider share sum and the deployer's history."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The graph detection starts from the deployer/creator address and walks transaction links to find wallets that are probably controlled by the same group."
        ],
        "code": {
          "lines": [
            "\"graphInsidersDetected\": 6",
            "// number of linked insider wallets found",
            "// pair with insider share % from topHolders"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A count of zero is read as proof of an organic launch; fresh wallets with no history avoid graph links.",
          "The count is confused with the number of holders.",
          "Graph data is stale relative to the current holders."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Combine graphInsidersDetected with the insider share sum and the deployer's history.",
          "Look for fresh wallets funded from the same source (not only graph links).",
          "Check the report timestamp and re-run after big transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is graphInsidersDetected in a RugCheck report?",
        "a": "graphInsidersDetected counts the insiders found by RugCheck's wallet graph analysis: addresses connected through funding or transfer paths to the token creator. A value above zero means some supply is held by linked wallets; for most launchpad tokens a small number is normal. Use the value with the insider percentage, not alone."
      },
      {
        "q": "Why zero insiders on a fresh launch?",
        "a": "New wallets funded from exchanges may not link to the creator in the graph, so the metric misses them."
      },
      {
        "q": "Is a non-zero count abnormal?",
        "a": "Many normal launches have a few linked wallets such as team allocations; the material question is their share and behavior."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "What does a “Danger” top-holders percentage mean on RugCheck?",
        "d": "RugCheck compares the share held by the largest non-pool accounts with its concentration thresholds; “danger” means a few wallets can sell…"
      },
      {
        "h": "/qa/solana-token-holder-list-snapshot.html",
        "t": "How do I list the holders of an SPL token to take a snapshot or check distribution?",
        "d": "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-lp-locked-pct-lockers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "What does lpLockedPct mean in a RugCheck report?",
    "shortQ": "lpLockedPct is the share of the pool's LP tokens that RugCheck found locked or burned. 100% means the liquidity cannot be withdrawn by anyone while the lock lasts; a burned LP is permanent, while a locked LP has an unlock date and a locker (for example a vesting or LP-lock program). Below 100% means someone can still withdraw part of the liquidity.",
    "title": "RugCheck lpLockedPct: Locked Liquidity and Lockers | AutoCat",
    "desc": "lpLockedPct is the share of the pool's LP tokens that RugCheck found locked or burned. 100% means the liquidity cannot be withdrawn by anyone while the lock lasts; a burned LP is permanent, while a…",
    "keywords": "solana rugcheck lp locked pct, solana · rugcheck, what does lplockedpct mean in a rugcheck report",
    "lede": "RugCheck matches the LP token holders against known burn addresses and lock programs to compute the locked share per market.",
    "short": [
      {
        "b": "The short answer.",
        "t": "lpLockedPct is the share of the pool's LP tokens that RugCheck found locked or burned."
      },
      {
        "b": "Most common cause.",
        "t": "lpLockedPct 100 is read as permanent when part of it is a time lock that expires."
      },
      {
        "b": "The fix.",
        "t": "Check who holds the locked LP (burn address vs a lock program) and the unlock date."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "RugCheck matches the LP token holders against known burn addresses and lock programs to compute the locked share per market."
        ],
        "code": {
          "lines": [
            "markets: [{",
            "  lp: { lpLockedPct: 100, lpLockedUSD: ... },",
            "  marketType: \"amm\"",
            "}]",
            "",
            "// check the locker and unlock date separately"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "lpLockedPct 100 is read as permanent when part of it is a time lock that expires.",
          "The lock program is a fake contract that holds the LP but lets the owner withdraw.",
          "The percentage is shown for one market while the token has other pools."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check who holds the locked LP (burn address vs a lock program) and the unlock date.",
          "Verify the lock on the lock program's own page or on-chain account.",
          "Check every pool for the mint; an unlocked second pool can still be drained."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does lpLockedPct mean in a RugCheck report?",
        "a": "lpLockedPct is the share of the pool's LP tokens that RugCheck found locked or burned. 100% means the liquidity cannot be withdrawn by anyone while the lock lasts; a burned LP is permanent, while a locked LP has an unlock date and a locker (for example a vesting or LP-lock program). Below 100% means someone can still withdraw part of the liquidity."
      },
      {
        "q": "Is burned LP better than locked LP?",
        "a": "Burned LP can never be withdrawn, which is stronger; locked LP is only as safe as the lock's rules and expiry."
      },
      {
        "q": "Does 100% locked liquidity mean the price cannot fall?",
        "a": "No. Sellers can still push the price down; locked liquidity only means the pool's LP cannot be removed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-top10-holder-share-excluding-pools.html",
        "t": "How do I calculate a Solana token's top-10 holder share excluding pools and exchanges?",
        "d": "Take the largest token accounts with getTokenLargestAccounts, map each to its owner with getMultipleAccounts, drop the pool vaults, the…"
      },
      {
        "h": "/qa/solana-top-holder-likely-to-sell.html",
        "t": "How do I judge whether a top holder of a Solana memecoin is likely to sell?",
        "d": "Read the wallet's cost basis and behaviour: a wallet that bought at the bottom of the curve, has already sold part of its bag, shares a…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-transfer-fee-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "How does RugCheck flag a token transfer fee?",
    "shortQ": "On Token-2022 mints, the TransferFee extension charges a fee on every transfer and RugCheck reports it as a risk when present. A large or unbounded fee can make a token effectively unsellable after you buy. Classic SPL Token mints have no transfer fee; pump.fun tokens are classic SPL and do not carry one.",
    "title": "RugCheck Transfer Fee Check: Token-2022 Tax Risk | AutoCat",
    "desc": "On Token-2022 mints, the TransferFee extension charges a fee on every transfer and RugCheck reports it as a risk when present.",
    "keywords": "solana rugcheck transfer fee check, solana · rugcheck, how does rugcheck flag a token transfer fee",
    "lede": "RugCheck reads the mint's extensions and reports the transfer fee basis points and max fee as a risk item.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Token-2022 mints, the TransferFee extension charges a fee on every transfer and RugCheck reports it as a risk when present."
      },
      {
        "b": "Most common cause.",
        "t": "A fee on buying and selling is ignored and the round trip loses more than expected."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's extensions for TransferFeeConfig and its bps and max fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "RugCheck reads the mint's extensions and reports the transfer fee basis points and max fee as a risk item."
        ],
        "code": {
          "lines": [
            "// Token-2022 TransferFeeConfig",
            "feeBps: 500 -> 5% per transfer",
            "maxFee: cap in base units",
            "",
            "// check: mint extensions via getAccountInfo jsonParsed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A fee on buying and selling is ignored and the round trip loses more than expected.",
          "The fee is confused with a DEX swap fee; a transfer fee applies on every token transfer, including between wallets.",
          "A Token-2022 mint without extensions is flagged as taxed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's extensions for TransferFeeConfig and its bps and max fee.",
          "Compute the round-trip cost including the transfer fee on both legs.",
          "Test a small sell to confirm the effective fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does RugCheck flag a token transfer fee?",
        "a": "On Token-2022 mints, the TransferFee extension charges a fee on every transfer and RugCheck reports it as a risk when present. A large or unbounded fee can make a token effectively unsellable after you buy. Classic SPL Token mints have no transfer fee; pump.fun tokens are classic SPL and do not carry one."
      },
      {
        "q": "Can a transfer fee be changed after launch?",
        "a": "Yes, the fee config has an authority that can update it until the authority is revoked; an active fee authority is itself a risk."
      },
      {
        "q": "Do all Token-2022 tokens have fees?",
        "a": "No. Only mints with the TransferFee extension charge one; a plain Token-2022 mint is free to transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rugcheck-lp-burned-locked-check.html",
        "t": "How does RugCheck decide whether a Solana token's LP is burned or locked?",
        "d": "It reads the pool's LP mint and who holds the LP tokens: supply sitting at the incinerator address is reported as burned, supply held by a…"
      },
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "What does a “Danger” top-holders percentage mean on RugCheck?",
        "d": "RugCheck compares the share held by the largest non-pool accounts with its concentration thresholds; “danger” means a few wallets can sell…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-mutable-metadata-flag",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "What does mutable metadata mean on a Solana token?",
    "shortQ": "A token's metadata (name, symbol, image) is stored in a Metaplex metadata account with an update authority. If the metadata is mutable, the authority can change the name, symbol or image later, which allows a token to be rebranded as another after buyers hold it. RugCheck reports mutable metadata as a risk; locking the update authority to null makes it immutable.",
    "title": "Solana Token Metadata Mutable: Update Authority Risk | AutoCat",
    "desc": "A token's metadata (name, symbol, image) is stored in a Metaplex metadata account with an update authority.",
    "keywords": "solana rugcheck mutable metadata flag, solana · rugcheck, what does mutable metadata mean on a solana token",
    "lede": "The metadata account's isMutable flag and updateAuthority decide whether changes are possible; setting the update authority to null freezes the metadata.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token's metadata (name, symbol, image) is stored in a Metaplex metadata account with an update authority."
      },
      {
        "b": "Most common cause.",
        "t": "Metadata mutability is ignored because the token looks fine today."
      },
      {
        "b": "The fix.",
        "t": "Check the metadata account's isMutable and updateAuthority."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The metadata account's isMutable flag and updateAuthority decide whether changes are possible; setting the update authority to null freezes the metadata."
        ],
        "code": {
          "lines": [
            "// Metaplex Token Metadata account",
            "updateAuthority, isMutable: true/false",
            "// isMutable true -> name/symbol/uri can be changed",
            "",
            "// check via RugCheck or the metadata account"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Metadata mutability is ignored because the token looks fine today.",
          "The metadata is immutable but the image is hosted at a mutable URL that can be swapped.",
          "Token-2022 embedded metadata is confused with Metaplex metadata."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the metadata account's isMutable and updateAuthority.",
          "For your own token, lock the update authority once metadata is final.",
          "Also consider whether the image/JSON is hosted at a URL the creator controls."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does mutable metadata mean on a Solana token?",
        "a": "A token's metadata (name, symbol, image) is stored in a Metaplex metadata account with an update authority. If the metadata is mutable, the authority can change the name, symbol or image later, which allows a token to be rebranded as another after buyers hold it. RugCheck reports mutable metadata as a risk; locking the update authority to null makes it immutable."
      },
      {
        "q": "Can mutable metadata be used to scam?",
        "a": "Yes: changing the symbol and image to another token's identity can confuse buyers."
      },
      {
        "q": "Does immutable metadata guarantee a safe token?",
        "a": "No. It only means the metadata cannot change; authorities, liquidity and holders are separate checks."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-verify-lp-burned-incinerator.html",
        "t": "How do I verify that a Solana pool's LP tokens are burned at the incinerator address?",
        "d": "Find the pool's LP mint, read its total supply with getTokenSupply, then read the incinerator's…"
      },
      {
        "h": "/qa/solana-rugcheck-lp-burned-locked-check.html",
        "t": "How does RugCheck decide whether a Solana token's LP is burned or locked?",
        "d": "It reads the pool's LP mint and who holds the LP tokens: supply sitting at the incinerator address is reported as burned, supply held by a…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-creator-balance-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "Why does the creator's token balance matter in a rug check?",
    "shortQ": "The creator's token balance shows how much of the supply the deployer still holds and could sell. A creator holding a small share is less of a threat; a large share (especially of tokens bought on the curve at the starting price) is a sell wall over the first buyers. Check the creator address from the mint's metadata or the launch transaction, then read its token accounts.",
    "title": "RugCheck Creator Balance: Deployer Holdings and Sell Risk | AutoCat",
    "desc": "The creator's token balance shows how much of the supply the deployer still holds and could sell.",
    "keywords": "solana rugcheck creator balance check, solana · rugcheck, why does the creator's token balance matter in a rug check",
    "lede": "Tokens held by the deployer come from the initial buy or allocations; a check compares the creator's balances with the total supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The creator's token balance shows how much of the supply the deployer still holds and could sell."
      },
      {
        "b": "Most common cause.",
        "t": "Only the top holder overall is checked; the creator may hold through another wallet."
      },
      {
        "b": "The fix.",
        "t": "Identify the creator address from the creation transaction or metadata."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Tokens held by the deployer come from the initial buy or allocations; a check compares the creator's balances with the total supply."
        ],
        "code": {
          "lines": [
            "// find creator: creation tx / metadata creators",
            "const largest = await connection.getTokenLargestAccounts(mint);",
            "// match owner with creator wallet",
            "",
            "// creator share = creator balance / total supply"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the top holder overall is checked; the creator may hold through another wallet.",
          "Creator tokens already sold are not subtracted from a cached balance.",
          "The creator wallet changed tokens to a new address before the check."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Identify the creator address from the creation transaction or metadata.",
          "Sum the creator's token accounts and compute the share of supply.",
          "Look for transfers from the creator to fresh wallets before the launch."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the creator's token balance matter in a rug check?",
        "a": "The creator's token balance shows how much of the supply the deployer still holds and could sell. A creator holding a small share is less of a threat; a large share (especially of tokens bought on the curve at the starting price) is a sell wall over the first buyers. Check the creator address from the mint's metadata or the launch transaction, then read its token accounts."
      },
      {
        "q": "What creator share is safe?",
        "a": "There is no fixed number; small and verifiable allocations with a lock are safer than large unexplained ones."
      },
      {
        "q": "Can the creator sell in the same slot as launch?",
        "a": "Yes, if they bought at launch; monitoring the creator's address after launch shows whether they did."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-locked-burn-check.html",
        "t": "Does locked or burned liquidity prove a Solana token is safe from a rug pull?",
        "d": "Burned or locked LP tokens mean the pool's liquidity cannot be withdrawn by the creator, but they do not stop a dev from selling their own…"
      },
      {
        "h": "/qa/solana-lp-mint-authority-new-liquidity.html",
        "t": "How do I check an LP token's mint authority to see if new liquidity can still be minted?",
        "d": "Read the LP mint account with getAccountInfo jsonParsed and look at mintAuthority: if it is null, no new LP can ever be minted and a burn…"
      }
    ]
  },
  {
    "slug": "solana-rugcheck-score-weights",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · RugCheck",
    "question": "How is the RugCheck score computed?",
    "shortQ": "RugCheck's score aggregates weighted risk rules: authorities (mint, freeze), liquidity locks, holder concentration, metadata mutability, transfer fees and insider links each add or subtract points from a baseline. The score is a summary; it does not include off-chain behavior, future sells or wallet graph blind spots. A score of 1 (best) still requires checking the individual risks.",
    "title": "RugCheck Score: Weighted Risk Rules and What It Misses | AutoCat",
    "desc": "RugCheck's score aggregates weighted risk rules: authorities (mint, freeze), liquidity locks, holder concentration, metadata mutability, transfer fees and insider links each add or subtract points…",
    "keywords": "solana rugcheck score weights, solana · rugcheck, how is the rugcheck score computed",
    "lede": "The score is the sum of matched rule weights; different risks have different severity, so two tokens with the same score can have different problems.",
    "short": [
      {
        "b": "The short answer.",
        "t": "RugCheck's score aggregates weighted risk rules: authorities (mint, freeze), liquidity locks, holder concentration, metadata mutability, transfer fees and insider links each add or subtract points from a baseline."
      },
      {
        "b": "Most common cause.",
        "t": "The score is treated as a probability of a rug."
      },
      {
        "b": "The fix.",
        "t": "Read the fired risks and their values instead of the score alone."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The score is the sum of matched rule weights; different risks have different severity, so two tokens with the same score can have different problems."
        ],
        "code": {
          "lines": [
            "// conceptual",
            "score = baseline + sum(risk.weight for each matched rule)",
            "// lower is usually treated as safer on the display",
            "// risks[] lists the rules that fired"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The score is treated as a probability of a rug.",
          "A token with no history gets a neutral score because the rules have no data.",
          "The score is compared across tokens without looking at which risks fired."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fired risks and their values instead of the score alone.",
          "Treat missing data as unknown, not safe.",
          "Use the score only to filter obvious red flags before deeper checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the RugCheck score computed?",
        "a": "RugCheck's score aggregates weighted risk rules: authorities (mint, freeze), liquidity locks, holder concentration, metadata mutability, transfer fees and insider links each add or subtract points from a baseline. The score is a summary; it does not include off-chain behavior, future sells or wallet graph blind spots. A score of 1 (best) still requires checking the individual risks."
      },
      {
        "q": "Why is a 1/100 score still risky?",
        "a": "The score only reflects the rules RugCheck checks; dev behavior and off-chain promises are outside it."
      },
      {
        "q": "How often does RugCheck update?",
        "a": "Reports are generated on request or refreshed periodically; always fetch fresh data for a new buy."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-top-holder-is-liquidity-pool.html",
        "t": "Why is the largest holder of a Solana token often the liquidity pool?",
        "d": "A holder list counts token accounts, and an AMM pool's vault is a token account that holds the pool's whole token reserve — its share is…"
      },
      {
        "h": "/qa/solana-top-holder-likely-to-sell.html",
        "t": "How do I judge whether a top holder of a Solana memecoin is likely to sell?",
        "d": "Read the wallet's cost basis and behaviour: a wallet that bought at the bottom of the curve, has already sold part of its bag, shares a…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-bubble-size-holder-balance",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "What does bubble size mean on a Bubblemaps token map?",
    "shortQ": "On Bubblemaps each bubble is a wallet or contract and its size is proportional to the share of the token's supply it holds. A huge bubble is a large holder (often a liquidity pool or exchange wallet); a tight cluster of medium bubbles is a group that holds supply together. Bubble size is relative to the total supply, so it changes as balances change.",
    "title": "Bubblemaps Bubble Size: Each Bubble Is a Wallet's Balance | AutoCat",
    "desc": "On Bubblemaps each bubble is a wallet or contract and its size is proportional to the share of the token's supply it holds.",
    "keywords": "solana bubblemaps bubble size holder, solana · bubblemaps, what does bubble size mean on a bubblemaps token map",
    "lede": "The map lays out holders as circles scaled by percentage of supply and draws links for on-chain relationships between them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Bubblemaps each bubble is a wallet or contract and its size is proportional to the share of the token's supply it holds."
      },
      {
        "b": "Most common cause.",
        "t": "A large bubble is assumed to be a whale when it is the pool's LP vault or an exchange wallet."
      },
      {
        "b": "The fix.",
        "t": "Click a bubble to see the address; identify pools and exchanges by their known addresses."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The map lays out holders as circles scaled by percentage of supply and draws links for on-chain relationships between them."
        ],
        "code": {
          "lines": [
            "// bubble area ~ holder balance / total supply",
            "// big solitary bubble -> pool or exchange wallet",
            "// cluster of same-size bubbles -> linked wallets"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large bubble is assumed to be a whale when it is the pool's LP vault or an exchange wallet.",
          "Bubble sizes are compared across tokens with different supply and the share is misread.",
          "The map is read as a snapshot after holders already moved tokens."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Click a bubble to see the address; identify pools and exchanges by their known addresses.",
          "Look at the percentage shown on each bubble, not just its visual size.",
          "Reload the map after large transfers to see the current state."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does bubble size mean on a Bubblemaps token map?",
        "a": "On Bubblemaps each bubble is a wallet or contract and its size is proportional to the share of the token's supply it holds. A huge bubble is a large holder (often a liquidity pool or exchange wallet); a tight cluster of medium bubbles is a group that holds supply together. Bubble size is relative to the total supply, so it changes as balances change."
      },
      {
        "q": "Can the pool wallet appear as the biggest bubble?",
        "a": "Yes. On most tokens the liquidity pool holds a large share and shows as a large bubble; that is normal."
      },
      {
        "q": "Do smaller bubbles mean less risk?",
        "a": "Not necessarily; many small linked wallets can hold more than one big unlinked one."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-gmgn-bundled-insider-tag-meaning.html",
        "t": "What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?",
        "d": "They are GMGN's heuristics, not on-chain labels: 'bundled' flags a share of supply bought together by wallets linked through funding or the…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-links-funding-transactions",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "What do the links between bubbles on Bubblemaps represent?",
    "shortQ": "Lines between bubbles on Bubblemaps show an on-chain relationship: in Funding mode a link means one wallet funded another with SOL (or the source asset) before it bought the token; in Transfer mode it means tokens moved between them. A group of bubbles joined by links is treated as one cluster controlled by the same people.",
    "title": "Bubblemaps Links: Funding and Transfer Relationships | AutoCat",
    "desc": "Lines between bubbles on Bubblemaps show an on-chain relationship: in Funding mode a link means one wallet funded another with SOL (or the source asset) before it bought the token; in Transfer mode…",
    "keywords": "solana bubblemaps links funding transactions, solana · bubblemaps, what do the links between bubbles on bubblemaps represent",
    "lede": "The map draws edges from transaction history; the mode you choose changes which transactions count as links.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lines between bubbles on Bubblemaps show an on-chain relationship: in Funding mode a link means one wallet funded another with SOL (or the source asset) before it bought the token; in Transfer mode it means tokens moved between them."
      },
      {
        "b": "Most common cause.",
        "t": "A link to an exchange wallet is read as a cluster relationship when it is just a withdrawal."
      },
      {
        "b": "The fix.",
        "t": "Switch between Funding and Transfer views to see both relationships."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The map draws edges from transaction history; the mode you choose changes which transactions count as links."
        ],
        "code": {
          "lines": [
            "// Funding mode: SOL transfers that funded wallets",
            "// Transfer mode: token transfers between wallets",
            "// connected bubbles -> cluster"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A link to an exchange wallet is read as a cluster relationship when it is just a withdrawal.",
          "Only Transfer mode is checked and the shared funding source is missed.",
          "Links are assumed to prove one owner when they can also be payments or market maker flows."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Switch between Funding and Transfer views to see both relationships.",
          "Exclude known exchange and bridge addresses before treating a group as one owner.",
          "Check the linked wallet addresses directly on the explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the links between bubbles on Bubblemaps represent?",
        "a": "Lines between bubbles on Bubblemaps show an on-chain relationship: in Funding mode a link means one wallet funded another with SOL (or the source asset) before it bought the token; in Transfer mode it means tokens moved between them. A group of bubbles joined by links is treated as one cluster controlled by the same people."
      },
      {
        "q": "Do all links mean same owner?",
        "a": "No. They show a transaction relationship; clusters are an indication, not proof."
      },
      {
        "q": "Why does a wallet link to a CEX hot wallet?",
        "a": "Withdrawals from exchanges come from the exchange's hot wallet, which links many unrelated users."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      },
      {
        "h": "/qa/solana-deployer-previous-tokens-rugged.html",
        "t": "How do I check whether a Solana deployer has launched and dumped tokens before?",
        "d": "Find the deployer wallet from the creation transaction, then list the other tokens it created and read how each one ended — graduated or…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-transfer-vs-funding-mode",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "What is the difference between Transfer and Funding mode on Bubblemaps?",
    "shortQ": "Transfer mode shows links where the token itself moved between wallets after launch; Funding mode shows who funded the wallets with SOL before they bought. Funding mode catches wallets bought for the launch from one source; Transfer mode catches wallets that received tokens directly from the deployer or a team wallet. Use both: a cluster visible in one mode may be hidden in the other.",
    "title": "Bubblemaps Transfer vs Funding Mode: Which View Shows What | AutoCat",
    "desc": "Transfer mode shows links where the token itself moved between wallets after launch; Funding mode shows who funded the wallets with SOL before they bought.",
    "keywords": "solana bubblemaps transfer vs funding, solana · bubblemaps, what is the difference between transfer and funding mode on bubblemaps",
    "lede": "The two modes build the graph from different transaction types, so the same token can look different in each.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Transfer mode shows links where the token itself moved between wallets after launch; Funding mode shows who funded the wallets with SOL before they bought."
      },
      {
        "b": "Most common cause.",
        "t": "Only one mode is viewed and the other relationship is missed."
      },
      {
        "b": "The fix.",
        "t": "Check both modes and compare the cluster percentages."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The two modes build the graph from different transaction types, so the same token can look different in each."
        ],
        "code": {
          "lines": [
            "// Transfer mode: token transfers between holders",
            "// Funding mode: SOL/quote funding before buys",
            "",
            "// same cluster may appear in only one mode"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only one mode is viewed and the other relationship is missed.",
          "Funding links to exchanges are treated as a cluster.",
          "The map is read before the wallets made their transfers."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check both modes and compare the cluster percentages.",
          "Use the token's transfer history to confirm a suspicious link.",
          "Combine with RugCheck's insider flags for a second opinion."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Transfer and Funding mode on Bubblemaps?",
        "a": "Transfer mode shows links where the token itself moved between wallets after launch; Funding mode shows who funded the wallets with SOL before they bought. Funding mode catches wallets bought for the launch from one source; Transfer mode catches wallets that received tokens directly from the deployer or a team wallet. Use both: a cluster visible in one mode may be hidden in the other."
      },
      {
        "q": "Which mode is better for detecting bundles?",
        "a": "Funding mode often spots wallets funded together before the launch; Transfer mode catches tokens consolidated after launch."
      },
      {
        "q": "Does a missing link mean unrelated?",
        "a": "No. Wallets funded in cash or via other chains leave no on-chain link."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-early-wallets-sell-same-slot-dump.html",
        "t": "Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?",
        "d": "It is several wallets that bought the launch selling inside one slot — up to 400 ms — which only software or a group with a plan can do,…"
      },
      {
        "h": "/qa/solana-bubblemaps-cluster-meaning.html",
        "t": "What does a connected cluster on Bubblemaps mean for a Solana token?",
        "d": "Bubblemaps draws wallets as bubbles and links them when tokens or SOL moved between them, so a connected cluster is a group of holders…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-magic-nodes-explained",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "What are the highlighted (magic) nodes on Bubblemaps?",
    "shortQ": "On Bubblemaps certain nodes are highlighted to flag wallets that link clusters together or are especially important to the token's distribution, such as a deployer wallet that funded many buyers. The highlight is visual guidance to look at those wallets first; it is not a verdict. Clicking the node shows its address, balance and links.",
    "title": "Bubblemaps Magic Nodes: Highlighted Linked Wallets | AutoCat",
    "desc": "On Bubblemaps certain nodes are highlighted to flag wallets that link clusters together or are especially important to the token's distribution, such as a deployer wallet that funded many buyers.",
    "keywords": "solana bubblemaps magic nodes explained, solana · bubblemaps, what are the highlighted (magic) nodes on bubblemaps",
    "lede": "The map highlights nodes based on their connection count and role in clusters, aiming attention at the wallets that explain the distribution.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Bubblemaps certain nodes are highlighted to flag wallets that link clusters together or are especially important to the token's distribution, such as a deployer wallet that funded many buyers."
      },
      {
        "b": "Most common cause.",
        "t": "A highlighted node is read as proof of a scam."
      },
      {
        "b": "The fix.",
        "t": "Click the highlighted wallet and review its balance and links on the explorer."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The map highlights nodes based on their connection count and role in clusters, aiming attention at the wallets that explain the distribution."
        ],
        "code": {
          "lines": [
            "// highlighted node -> inspect address, % and links",
            "// deployer or main funder often highlighted",
            "// cluster totals shown next to cluster"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A highlighted node is read as proof of a scam.",
          "The highlight color is confused with a risk rating.",
          "Only highlighted nodes are checked and other clusters are ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Click the highlighted wallet and review its balance and links on the explorer.",
          "Check all clusters, not only highlighted nodes.",
          "Combine with authority checks and liquidity lock data."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the highlighted (magic) nodes on Bubblemaps?",
        "a": "On Bubblemaps certain nodes are highlighted to flag wallets that link clusters together or are especially important to the token's distribution, such as a deployer wallet that funded many buyers. The highlight is visual guidance to look at those wallets first; it is not a verdict. Clicking the node shows its address, balance and links."
      },
      {
        "q": "Does Bubblemaps highlight only bad wallets?",
        "a": "No. Highlights point to structurally important nodes; whether they are risky depends on what they do."
      },
      {
        "q": "Can a cluster hide its highlight?",
        "a": "Holders can move tokens after the map is drawn; refresh the map and re-check."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-cluster-percentage-supply",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "How is the connected cluster percentage on Bubblemaps calculated?",
    "shortQ": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply. A cluster at 40% means one connected group holds 40% of the supply (excluding addresses treated as pools or exchanges when shown). High cluster percentages mean the group can sell a large part of the supply together.",
    "title": "Bubblemaps Cluster Percentage: Share Held by Linked Wallets | AutoCat",
    "desc": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply.",
    "keywords": "solana bubblemaps cluster percentage supply, solana · bubblemaps, how is the connected cluster percentage on bubblemaps calculated",
    "lede": "Bubblemaps sums the balances of connected nodes in the current graph and shows the percentage; known exchange and pool wallets may be excluded or marked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply."
      },
      {
        "b": "Most common cause.",
        "t": "The percentage is read as the share of one person, when the links only suggest common control."
      },
      {
        "b": "The fix.",
        "t": "Read the percentage with the number of wallets in the cluster."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Bubblemaps sums the balances of connected nodes in the current graph and shows the percentage; known exchange and pool wallets may be excluded or marked."
        ],
        "code": {
          "lines": [
            "clusterPct = sum(balance of connected wallets) / totalSupply * 100",
            "// cluster label shows percentage next to the group"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The percentage is read as the share of one person, when the links only suggest common control.",
          "Pool and exchange wallets are included or excluded inconsistently.",
          "Balances change after the map was generated."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the percentage with the number of wallets in the cluster.",
          "Check whether the cluster includes the deployer or the liquidity pool.",
          "Refresh the map to see the latest cluster."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the connected cluster percentage on Bubblemaps calculated?",
        "a": "The cluster percentage is the sum of the token balances of all wallets connected by links in the graph, divided by the total supply. A cluster at 40% means one connected group holds 40% of the supply (excluding addresses treated as pools or exchanges when shown). High cluster percentages mean the group can sell a large part of the supply together."
      },
      {
        "q": "What cluster percentage is dangerous?",
        "a": "There is no fixed line; a cluster larger than the daily trading volume can sell into every buyer for a long time."
      },
      {
        "q": "Do exchanges create false clusters?",
        "a": "Exchange hot wallets link many users; look at whether the cluster wallets are exchange deposit addresses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-early-wallets-sell-same-slot-dump.html",
        "t": "Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?",
        "d": "It is several wallets that bought the launch selling inside one slot — up to 400 ms — which only software or a group with a plan can do,…"
      },
      {
        "h": "/qa/solana-sybil-cluster-fake-holder-count.html",
        "t": "What is a sybil cluster on Solana, and how can it fake a token's holder count?",
        "d": "A sybil cluster is many wallets controlled by one operator — created free, funded in one batch from one source, and used to buy a token so…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-connected-wallets-detection",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "How does Bubblemaps detect wallets controlled by the same person?",
    "shortQ": "Bubblemaps builds a graph from on-chain transactions: it links wallets that funded each other, received tokens from the same source, or transferred tokens between themselves around the token's launch. Connected wallets are grouped into clusters that may share an owner. The method is heuristic: it cannot see off-chain connections and can link unrelated users through an exchange's hot wallet.",
    "title": "Bubblemaps Wallet Clustering: Funding Traces and Transfers | AutoCat",
    "desc": "Bubblemaps builds a graph from on-chain transactions: it links wallets that funded each other, received tokens from the same source, or transferred tokens between themselves around the token's launch.",
    "keywords": "solana bubblemaps connected wallets detection, solana · bubblemaps, how does bubblemaps detect wallets controlled by the same person",
    "lede": "The clustering is graph analysis on transaction edges; shared funding sources and direct transfers are the strongest signals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bubblemaps builds a graph from on-chain transactions: it links wallets that funded each other, received tokens from the same source, or transferred tokens between themselves around the token's launch."
      },
      {
        "b": "Most common cause.",
        "t": "The cluster is trusted as certain proof of one owner."
      },
      {
        "b": "The fix.",
        "t": "Treat clusters as leads: verify the specific transactions on an explorer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The clustering is graph analysis on transaction edges; shared funding sources and direct transfers are the strongest signals."
        ],
        "code": {
          "lines": [
            "// signals",
            "wallet A funded wallet B with SOL before launch",
            "wallet B received tokens from deployer",
            "// connected path -> cluster"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The cluster is trusted as certain proof of one owner.",
          "Exchange hot-wallet withdrawals link unrelated buyers into one cluster.",
          "Fresh wallets created off-chain or funded via another chain stay unlinked."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat clusters as leads: verify the specific transactions on an explorer.",
          "Exclude exchange-linked addresses from cluster conclusions.",
          "Combine Bubblemaps with same-slot buyer analysis."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Bubblemaps detect wallets controlled by the same person?",
        "a": "Bubblemaps builds a graph from on-chain transactions: it links wallets that funded each other, received tokens from the same source, or transferred tokens between themselves around the token's launch. Connected wallets are grouped into clusters that may share an owner. The method is heuristic: it cannot see off-chain connections and can link unrelated users through an exchange's hot wallet."
      },
      {
        "q": "Can two unrelated users be clustered?",
        "a": "Yes, if both withdraw from the same exchange wallet; the link is a shared funding address, not proof of control."
      },
      {
        "q": "Can a real insider group avoid clustering?",
        "a": "Yes, by funding through exchanges or across chains; absence of links does not prove organic buyers."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-first-slot-token-buyers-find.html",
        "t": "How do I find the wallets that bought in the first slot of a new Solana token?",
        "d": "Take the slot of the pool's or curve's first trade, then read the transactions for that address in that slot with getSignaturesForAddress…"
      },
      {
        "h": "/qa/solana-early-wallets-sell-same-slot-dump.html",
        "t": "Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?",
        "d": "It is several wallets that bought the launch selling inside one slot — up to 400 ms — which only software or a group with a plan can do,…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-exchange-wallet-hidden-links",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "Why do some wallets look unlinked on Bubblemaps when they might be related?",
    "shortQ": "Bubblemaps only sees on-chain links: wallets funded by a withdrawal from a centralized exchange (or bridged from another chain, or funded in cash through P2P) have no direct transaction to the person's main wallet, so they appear as separate bubbles. A group can therefore hold a large share with no visible cluster. Absence of links is not evidence of an organic distribution.",
    "title": "Bubblemaps Blind Spots: Exchange and Cross-Chain Funding | AutoCat",
    "desc": "Bubblemaps only sees on-chain links: wallets funded by a withdrawal from a centralized exchange (or bridged from another chain, or funded in cash through P2P) have no direct transaction to the…",
    "keywords": "solana bubblemaps exchange wallet hidden, solana · bubblemaps, why do some wallets look unlinked on bubblemaps when they might be related",
    "lede": "Graph analysis needs an edge; a CEX withdrawal breaks the chain of custody on-chain, since the exchange's hot wallet is the sender for thousands of users.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bubblemaps only sees on-chain links: wallets funded by a withdrawal from a centralized exchange (or bridged from another chain, or funded in cash through P2P) have no direct transaction to the person's main wallet, so they appear as separate bubbles."
      },
      {
        "b": "Most common cause.",
        "t": "A token with no clusters is treated as safe distribution."
      },
      {
        "b": "The fix.",
        "t": "Check first-slot buyers and their funding times even when clusters are zero."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Graph analysis needs an edge; a CEX withdrawal breaks the chain of custody on-chain, since the exchange's hot wallet is the sender for thousands of users."
        ],
        "code": {
          "lines": [
            "// visible: direct SOL transfer funding",
            "// invisible: CEX withdrawal, bridge, P2P",
            "",
            "// signs of hidden groups: same funding time, same amounts, same fee payer patterns"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A token with no clusters is treated as safe distribution.",
          "Exchange-linked bubbles are mistaken for independent buyers.",
          "Same-slot buys from fresh wallets are ignored because the graph shows no link."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check first-slot buyers and their funding times even when clusters are zero.",
          "Look for identical amounts or identical fee payer patterns as hints of one operator.",
          "Treat a clean graph as only one weak signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do some wallets look unlinked on Bubblemaps when they might be related?",
        "a": "Bubblemaps only sees on-chain links: wallets funded by a withdrawal from a centralized exchange (or bridged from another chain, or funded in cash through P2P) have no direct transaction to the person's main wallet, so they appear as separate bubbles. A group can therefore hold a large share with no visible cluster. Absence of links is not evidence of an organic distribution."
      },
      {
        "q": "Can a wallet withdraw from an exchange without a trace?",
        "a": "The withdrawal is visible from the exchange's hot wallet to the user's address; what is hidden is who owns the user's address."
      },
      {
        "q": "Is the absence of clusters a green flag?",
        "a": "Only that no direct wallet links were found; fresh wallets funded through exchanges bypass the graph."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-solana-token-map",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Bubblemaps",
    "question": "How do I read a Solana SPL token's map on Bubblemaps?",
    "shortQ": "Enter the token's mint address in Bubblemaps to draw its Solana map: bubbles for SPL token holders, links from funding and transfer transactions, and cluster totals. Start from the largest bubbles (check whether they are pools or exchanges), then look at clusters and any highlighted wallets. The map reflects on-chain balances at the moment it loads, so refresh after big moves.",
    "title": "Bubblemaps for Solana: Reading an SPL Token's Holder Map | AutoCat",
    "desc": "Enter the token's mint address in Bubblemaps to draw its Solana map: bubbles for SPL token holders, links from funding and transfer transactions, and cluster totals.",
    "keywords": "solana bubblemaps solana token map, solana · bubblemaps, how do i read a solana spl token's map on bubblemaps",
    "lede": "Bubblemaps indexes Solana accounts and token balances into a graph view per mint; the payer accounts holding tokens are the bubbles.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Enter the token's mint address in Bubblemaps to draw its Solana map: bubbles for SPL token holders, links from funding and transfer transactions, and cluster totals."
      },
      {
        "b": "Most common cause.",
        "t": "The token is searched by symbol and a copycat mint's map is opened."
      },
      {
        "b": "The fix.",
        "t": "Paste the exact mint address from a trusted source."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Bubblemaps indexes Solana accounts and token balances into a graph view per mint; the payer accounts holding tokens are the bubbles."
        ],
        "code": {
          "lines": [
            "// enter mint address (not symbol)",
            "// check biggest bubble = pool or exchange?",
            "// open clusters, sum pct",
            "// toggle Funding / Transfer"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token is searched by symbol and a copycat mint's map is opened.",
          "The snapshot is old and ignores sells that already happened.",
          "Pool vaults are counted as a whale holder."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Paste the exact mint address from a trusted source.",
          "Identify the pool vault (the mint's liquidity pool) and exclude it mentally from holder risk.",
          "Refresh the map right before trading."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a Solana SPL token's map on Bubblemaps?",
        "a": "Enter the token's mint address in Bubblemaps to draw its Solana map: bubbles for SPL token holders, links from funding and transfer transactions, and cluster totals. Start from the largest bubbles (check whether they are pools or exchanges), then look at clusters and any highlighted wallets. The map reflects on-chain balances at the moment it loads, so refresh after big moves."
      },
      {
        "q": "Does Bubblemaps show token authorities?",
        "a": "No. It shows holders and links; use RugCheck or the RPC for mint/freeze authority."
      },
      {
        "q": "Is a Solana map free?",
        "a": "The public Bubblemaps site shows maps for free with limits on some advanced features."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-early-wallets-sell-same-slot-dump.html",
        "t": "Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?",
        "d": "It is several wallets that bought the launch selling inside one slot — up to 400 ms — which only software or a group with a plan can do,…"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      }
    ]
  },
  {
    "slug": "solana-bundled-launch-create-buy-same-slot",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "What is a bundled token launch on Solana?",
    "shortQ": "A bundled launch submits the token creation and several buys as Jito bundle transactions in the same slot, so a group of wallets buys at the lowest curve price before anyone else can react. If one transaction fails the whole bundle reverts. Bundled launches are common and not illegal by themselves, but they concentrate supply in the hands of one group before the public sees the token.",
    "title": "Solana Bundled Launch: Create and Buys in One Bundle | AutoCat",
    "desc": "A bundled launch submits the token creation and several buys as Jito bundle transactions in the same slot, so a group of wallets buys at the lowest curve price before anyone else can react.",
    "keywords": "solana bundled launch create buy, solana · snipers & bundles, what is a bundled token launch on solana",
    "lede": "Jito bundles execute their transactions consecutively in one slot; putting create plus many buys in the bundle secures the first buys for the bundler.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bundled launch submits the token creation and several buys as Jito bundle transactions in the same slot, so a group of wallets buys at the lowest curve price before anyone else can react."
      },
      {
        "b": "Most common cause.",
        "t": "Only the create transaction is checked and the same-slot buyers are ignored."
      },
      {
        "b": "The fix.",
        "t": "Look at all transactions in the creation slot and who bought before/after the create."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Jito bundles execute their transactions consecutively in one slot; putting create plus many buys in the bundle secures the first buys for the bundler."
        ],
        "code": {
          "lines": [
            "bundle = [createTx, buyTx1, buyTx2, ...]",
            "// max 5 transactions per bundle",
            "// all-or-nothing in the same slot"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the create transaction is checked and the same-slot buyers are ignored.",
          "A bundle's buys are assumed to be many different people.",
          "The bundle is not the only way to buy early; snipers with priority fees also land in the first slot."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at all transactions in the creation slot and who bought before/after the create.",
          "Count the first-slot buyers and their share of supply.",
          "Use the launchpad's create transaction to find the bundle's tip and fee payer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a bundled token launch on Solana?",
        "a": "A bundled launch submits the token creation and several buys as Jito bundle transactions in the same slot, so a group of wallets buys at the lowest curve price before anyone else can react. If one transaction fails the whole bundle reverts. Bundled launches are common and not illegal by themselves, but they concentrate supply in the hands of one group before the public sees the token."
      },
      {
        "q": "Is a bundled launch always a rug?",
        "a": "No, but a high share bought at the start price is a large potential sell supply."
      },
      {
        "q": "How many buys can a bundle contain?",
        "a": "At most 5 transactions per bundle; a single transaction can also contain several buys or accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-insider-share-before-migration.html",
        "t": "How do I estimate the insider share of a launchpad token before it migrates?",
        "d": "While the coin is still on the curve, list the wallets that bought in the launch slot or in the first few percent of the curve, add the…"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      }
    ]
  },
  {
    "slug": "solana-detecting-same-block-buyers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I find wallets that bought a token in the same slot as its launch?",
    "shortQ": "Get the token's creation transaction to find its slot, then fetch the block for that slot (getBlock with transactionDetails full) and scan every transaction that touches the token's mint or bonding curve. Wallets buying in the same slot as creation got the earliest price and are likely bundled or sniping; count their combined token balance as a supply risk.",
    "title": "Same-Slot Token Buyers: Reading the Creation Slot | AutoCat",
    "desc": "Get the token's creation transaction to find its slot, then fetch the block for that slot (getBlock with transactionDetails full) and scan every transaction that touches the token's mint or bonding…",
    "keywords": "solana detecting same block buyers, solana · snipers & bundles, how do i find wallets that bought a token in the same slot as its launch",
    "lede": "Solana orders transactions within a slot; all first-slot buys land before any later slot's buyers and share the starting curve price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Get the token's creation transaction to find its slot, then fetch the block for that slot (getBlock with transactionDetails full) and scan every transaction that touches the token's mint or bonding curve."
      },
      {
        "b": "Most common cause.",
        "t": "Only the deployer transaction is examined and other buys in the slot are missed."
      },
      {
        "b": "The fix.",
        "t": "Fetch the full block for the creation slot and filter by mint or curve addresses."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Solana orders transactions within a slot; all first-slot buys land before any later slot's buyers and share the starting curve price."
        ],
        "code": {
          "lines": [
            "const createTx = await connection.getTransaction(createSig, {maxSupportedTransactionVersion:0});",
            "const slot = createTx.slot;",
            "const block = await connection.getBlock(slot, {transactionDetails:\"full\", maxSupportedTransactionVersion:0});",
            "// filter txs touching the mint / curve"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the deployer transaction is examined and other buys in the slot are missed.",
          "Transactions are read without inner instructions and router buys are missed.",
          "The block is fetched with the default transactionDetails and lacks the instructions."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch the full block for the creation slot and filter by mint or curve addresses.",
          "Include inner instructions to catch buys routed through a program.",
          "Sum the token balances of those wallets and track whether they have sold."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find wallets that bought a token in the same slot as its launch?",
        "a": "Get the token's creation transaction to find its slot, then fetch the block for that slot (getBlock with transactionDetails full) and scan every transaction that touches the token's mint or bonding curve. Wallets buying in the same slot as creation got the earliest price and are likely bundled or sniping; count their combined token balance as a supply risk."
      },
      {
        "q": "Can I see who was in a Jito bundle?",
        "a": "Bundle membership is not marked on-chain; transactions in the same slot from related fee payers are the visible clue."
      },
      {
        "q": "Are same-slot buyers always bad?",
        "a": "No. Some bots and legitimate buyers land early; the risk is their combined share and whether they dump."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      },
      {
        "h": "/qa/solana-first-slot-token-buyers-find.html",
        "t": "How do I find the wallets that bought in the first slot of a new Solana token?",
        "d": "Take the slot of the pool's or curve's first trade, then read the transactions for that address in that slot with getSignaturesForAddress…"
      }
    ]
  },
  {
    "slug": "solana-fresh-wallet-funding-source-cluster",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I trace a cluster of fresh wallets to one funding source?",
    "shortQ": "Fresh wallets created for a launch are funded shortly before the buy, often from one wallet or a small set. Fetch the first funding transaction of each suspect wallet (getSignaturesForAddress for the address, look at the earliest incoming SOL transfer) and group wallets whose funder is the same, or whose funding happened within seconds of each other from exchange withdrawal addresses of the same amount. Shared funders and identical funding amounts are the strongest non-graph indicators.",
    "title": "Fresh Wallet Clustering: Same Funder and Funding Time | AutoCat",
    "desc": "Fresh wallets created for a launch are funded shortly before the buy, often from one wallet or a small set.",
    "keywords": "solana fresh wallet funding source, solana · snipers & bundles, how do i trace a cluster of fresh wallets to one funding source",
    "lede": "Every account's first SOL transfer is visible on-chain; grouping by the sender address and timing reveals wallets created together.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fresh wallets created for a launch are funded shortly before the buy, often from one wallet or a small set."
      },
      {
        "b": "Most common cause.",
        "t": "Only direct transfers between wallets are looked for; exchange withdrawals break the visible chain."
      },
      {
        "b": "The fix.",
        "t": "Read the earliest signatures and find the incoming SOL transfer that funded each wallet."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Every account's first SOL transfer is visible on-chain; grouping by the sender address and timing reveals wallets created together."
        ],
        "code": {
          "lines": [
            "// for each buyer wallet:",
            "const sigs = await connection.getSignaturesForAddress(wallet, {limit: 50});",
            "// oldest sig -> first funding tx -> from address",
            "",
            "// group by funder address / funding time / amount"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only direct transfers between wallets are looked for; exchange withdrawals break the visible chain.",
          "Funding time is ignored and unrelated buyers at similar times are grouped.",
          "The wallet's first transaction is a buy from a program, not the funding transfer."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the earliest signatures and find the incoming SOL transfer that funded each wallet.",
          "Group by funder address, funding timestamp and amount.",
          "Cross-check with Bubblemaps' Funding mode for the same wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace a cluster of fresh wallets to one funding source?",
        "a": "Fresh wallets created for a launch are funded shortly before the buy, often from one wallet or a small set. Fetch the first funding transaction of each suspect wallet (getSignaturesForAddress for the address, look at the earliest incoming SOL transfer) and group wallets whose funder is the same, or whose funding happened within seconds of each other from exchange withdrawal addresses of the same amount. Shared funders and identical funding amounts are the strongest non-graph indicators."
      },
      {
        "q": "What if the funder is an exchange?",
        "a": "Group only if amounts and times match closely; an exchange hot wallet funds unrelated users too."
      },
      {
        "q": "Can a wallet be funded without a SOL transfer?",
        "a": "A swap, an airdrop or a token transfer can also give it value; those routes need different tracing."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      },
      {
        "h": "/qa/solana-sniper-sold-or-still-holding.html",
        "t": "How do I tell a Solana sniper that already sold from one that is still holding?",
        "d": "Read each first-slot wallet's current token balance for the mint with getTokenAccountsByOwner: a zero balance means it sold, and its sell…"
      }
    ]
  },
  {
    "slug": "solana-sniper-wallet-identify-first-buyers",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I identify sniper wallets on a new Solana token?",
    "shortQ": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority fees. Identify them from the earliest swaps on the curve or pool (for the token), then check how much they still hold: snipers that already sold are no longer a sell wall, while those holding a large share may dump into later buyers.",
    "title": "Solana Sniper Wallets: First Buyers and Their Current Balances | AutoCat",
    "desc": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority fees.",
    "keywords": "solana sniper wallet identify first, solana · snipers & bundles, how do i identify sniper wallets on a new solana token",
    "lede": "Bots send buys with elevated priority fees in the first slots; their transactions are the earliest swaps after creation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority fees."
      },
      {
        "b": "Most common cause.",
        "t": "Sniper wallets are counted by early buys without checking current balances."
      },
      {
        "b": "The fix.",
        "t": "List the earliest buyers and read their current token accounts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bots send buys with elevated priority fees in the first slots; their transactions are the earliest swaps after creation."
        ],
        "code": {
          "lines": [
            "// 1. creation slot + first slots",
            "// 2. all swaps on the mint",
            "// 3. current token balance per wallet",
            "",
            "// holding sniper = buy early and still holds"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Sniper wallets are counted by early buys without checking current balances.",
          "Bot wallets that use many addresses are counted as one.",
          "A wallet that bought early and sold at a loss is treated as a current seller."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "List the earliest buyers and read their current token accounts.",
          "Track wallets that bought early and still hold a significant share.",
          "Watch whether those wallets transfer tokens to fresh addresses before selling."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I identify sniper wallets on a new Solana token?",
        "a": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority fees. Identify them from the earliest swaps on the curve or pool (for the token), then check how much they still hold: snipers that already sold are no longer a sell wall, while those holding a large share may dump into later buyers."
      },
      {
        "q": "Are snipers always negative for buyers?",
        "a": "Early buyers often sell quickly; whether that harms you depends on how much they hold and how fast they exit."
      },
      {
        "q": "Can a sniper hide its buys?",
        "a": "Yes, by splitting across wallets or buying through a contract; the first-slot batch usually still shows the pattern."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "What is a same-slot buy and sell, and what does it say about a Solana token?",
        "d": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two…"
      }
    ]
  },
  {
    "slug": "solana-insider-share-calculation-first-slots",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I calculate insider share from the first slots of a token launch?",
    "shortQ": "Insider share is the percentage of the token's supply held by wallets linked to the launch: the deployer, the same-slot buyers and wallets funded from the same source. Add the token balances of those wallets and divide by the 1 billion (or total) supply. A high insider share means a small group can sell a large portion early; a low share means distribution is wider.",
    "title": "Insider Share: First-Slot Buyers' Percent of Token Supply | AutoCat",
    "desc": "Insider share is the percentage of the token's supply held by wallets linked to the launch: the deployer, the same-slot buyers and wallets funded from the same source.",
    "keywords": "solana insider share calculation first, solana · snipers & bundles, how do i calculate insider share from the first slots of a token launch",
    "lede": "Insiders buy before the public at the starting price; their share is the ceiling on how much they could dump on later buyers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Insider share is the percentage of the token's supply held by wallets linked to the launch: the deployer, the same-slot buyers and wallets funded from the same source."
      },
      {
        "b": "Most common cause.",
        "t": "Only the deployer's balance is counted and bundled buyers are missed."
      },
      {
        "b": "The fix.",
        "t": "Build the insider list from the creation slot and funding clusters."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Insiders buy before the public at the starting price; their share is the ceiling on how much they could dump on later buyers."
        ],
        "code": {
          "lines": [
            "insiderShare = sum(balance of linked wallets) / totalSupply * 100",
            "// include: deployer, same-slot buyers, same-funder cluster",
            "// exclude: liquidity pool"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the deployer's balance is counted and bundled buyers are missed.",
          "The liquidity pool's token balance is included as insider supply.",
          "Insider tokens already sold are still counted."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the insider list from the creation slot and funding clusters.",
          "Read current balances for each wallet and exclude the pool.",
          "Compare insider share with recent trading volume to judge absorbing capacity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate insider share from the first slots of a token launch?",
        "a": "Insider share is the percentage of the token's supply held by wallets linked to the launch: the deployer, the same-slot buyers and wallets funded from the same source. Add the token balances of those wallets and divide by the 1 billion (or total) supply. A high insider share means a small group can sell a large portion early; a low share means distribution is wider."
      },
      {
        "q": "What insider share is too high?",
        "a": "Any share large relative to volume is a risk; above roughly a third of supply in a few linked wallets is a serious warning."
      },
      {
        "q": "Is insider share fixed at launch?",
        "a": "No. Insiders buy and sell; recompute it from current balances."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      },
      {
        "h": "/qa/solana-insider-share-before-migration.html",
        "t": "How do I estimate the insider share of a launchpad token before it migrates?",
        "d": "While the coin is still on the curve, list the wallets that bought in the launch slot or in the first few percent of the curve, add the…"
      }
    ]
  },
  {
    "slug": "solana-bundle-wallet-balance-sell-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I estimate the sell risk from bundled wallets?",
    "shortQ": "The sell risk from bundled wallets is their combined token balance compared with the pool's buying capacity. If a bundle holds 20% of supply and daily volume is 2% of supply, it would take many days of buying to absorb a full dump. Check the bundled wallets' current balances (after launch), whether they transferred to fresh wallets, and the pool's liquidity in SOL to judge how far a sell would move the price.",
    "title": "Bundled Wallet Sell Risk: Combined Balance vs Daily Volume | AutoCat",
    "desc": "The sell risk from bundled wallets is their combined token balance compared with the pool's buying capacity.",
    "keywords": "solana bundle wallet balance sell, solana · snipers & bundles, how do i estimate the sell risk from bundled wallets",
    "lede": "A wallet's sell pushes the curve or pool price down; the larger the share relative to pool liquidity, the bigger the price impact.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The sell risk from bundled wallets is their combined token balance compared with the pool's buying capacity."
      },
      {
        "b": "Most common cause.",
        "t": "Sell risk is judged from the launch-time balance, ignoring what was already sold."
      },
      {
        "b": "The fix.",
        "t": "Read current balances of the bundle wallets and any wallets they transferred to."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A wallet's sell pushes the curve or pool price down; the larger the share relative to pool liquidity, the bigger the price impact."
        ],
        "code": {
          "lines": [
            "bundleBalance = sum(tokens held by bundle wallets)",
            "sellImpact ~ bundleBalance / poolTokenReserve",
            "",
            "// compare with daily volume in tokens"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Sell risk is judged from the launch-time balance, ignoring what was already sold.",
          "Transfers to fresh wallets hide the bundle's holdings.",
          "The impact is estimated with USD volume rather than pool reserve."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read current balances of the bundle wallets and any wallets they transferred to.",
          "Compare the combined balance with the pool's token and SOL reserves.",
          "Watch for transfers to new addresses as a sign of a staged exit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate the sell risk from bundled wallets?",
        "a": "The sell risk from bundled wallets is their combined token balance compared with the pool's buying capacity. If a bundle holds 20% of supply and daily volume is 2% of supply, it would take many days of buying to absorb a full dump. Check the bundled wallets' current balances (after launch), whether they transferred to fresh wallets, and the pool's liquidity in SOL to judge how far a sell would move the price."
      },
      {
        "q": "Can bundled wallets dump all at once?",
        "a": "A large sell on a thin pool moves the price sharply and may return much less than quoted; they may sell in pieces."
      },
      {
        "q": "Do LPs lose from this?",
        "a": "LPs earn the swap fee but take the price move; the remaining buyers bear the sell impact."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-first-slot-token-buyers-find.html",
        "t": "How do I find the wallets that bought in the first slot of a new Solana token?",
        "d": "Take the slot of the pool's or curve's first trade, then read the transactions for that address in that slot with getSignaturesForAddress…"
      },
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-launch-buy-detection",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "How do I detect a Jito bundle launch on a Solana token?",
    "shortQ": "Jito bundles are not labeled on-chain, but a bundled launch leaves clues: the creation transaction and several buys are in the same slot, consecutive in block order, often sharing a common fee payer or related funders, and one transaction pays a Jito tip to a known tip account. Checking the block's transactions for the mint and a transfer to a Jito tip account shows the bundle.",
    "title": "Detecting Jito Bundle Launches: Same-Slot and Tip Clues | AutoCat",
    "desc": "Jito bundles are not labeled on-chain, but a bundled launch leaves clues: the creation transaction and several buys are in the same slot, consecutive in block order, often sharing a common fee payer…",
    "keywords": "solana jito bundle launch buy, solana · snipers & bundles, how do i detect a jito bundle launch on a solana token",
    "lede": "A bundle's transactions execute contiguously in one block; the tip transfer to one of Jito's tip accounts is visible in the block's transaction list.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jito bundles are not labeled on-chain, but a bundled launch leaves clues: the creation transaction and several buys are in the same slot, consecutive in block order, often sharing a common fee payer or related funders, and one transaction pays a Jito tip to a known tip account."
      },
      {
        "b": "Most common cause.",
        "t": "Only the token's trade instructions are checked and the tip transfer is missed."
      },
      {
        "b": "The fix.",
        "t": "Fetch the current Jito tip account list and scan the creation block for transfers to them."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A bundle's transactions execute contiguously in one block; the tip transfer to one of Jito's tip accounts is visible in the block's transaction list."
        ],
        "code": {
          "lines": [
            "// 1. creation slot block",
            "// 2. transactions touching the mint in order",
            "// 3. look for transfer to a Jito tip account",
            "",
            "// same fee payer / contiguous order -> bundle clue"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the token's trade instructions are checked and the tip transfer is missed.",
          "A high-priority-fee buy is mistaken for a bundle.",
          "The tip account list changed and the check uses an outdated list."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch the current Jito tip account list and scan the creation block for transfers to them.",
          "List the transactions touching the mint in block order and check their fee payers.",
          "Combine with funding cluster analysis."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I detect a Jito bundle launch on a Solana token?",
        "a": "Jito bundles are not labeled on-chain, but a bundled launch leaves clues: the creation transaction and several buys are in the same slot, consecutive in block order, often sharing a common fee payer or related funders, and one transaction pays a Jito tip to a known tip account. Checking the block's transactions for the mint and a transfer to a Jito tip account shows the bundle."
      },
      {
        "q": "Can a bundle be detected by signature order?",
        "a": "Block order shows the sequence; a contiguous run of buys right after creation with a tip is strong evidence."
      },
      {
        "q": "Does the absence of a tip prove no bundle?",
        "a": "No. Searchers can land several transactions with high priority fees without Jito."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-first-slot-token-buyers-find.html",
        "t": "How do I find the wallets that bought in the first slot of a new Solana token?",
        "d": "Take the slot of the pool's or curve's first trade, then read the transactions for that address in that slot with getSignaturesForAddress…"
      },
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "What is a same-slot buy and sell, and what does it say about a Solana token?",
        "d": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two…"
      }
    ]
  },
  {
    "slug": "solana-launch-buyer-count-vs-holders",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Snipers & Bundles",
    "question": "Why can a token show thousands of buyers but few real holders?",
    "shortQ": "Buyer count counts every wallet that ever bought, while holder count counts wallets that still hold tokens. On a memecoin, most early buyers sell quickly, and bots use many wallets, so thousands of buyers can shrink to a few hundred holders, many of them bundled. Look at holders who hold a meaningful amount (> $100 or >0.1% of supply) instead of the total holder number.",
    "title": "Token Buyers vs Holders: Why Buyer Count Is Inflated | AutoCat",
    "desc": "Buyer count counts every wallet that ever bought, while holder count counts wallets that still hold tokens.",
    "keywords": "solana launch buyer count vs, solana · snipers & bundles, why can a token show thousands of buyers but few real holders",
    "lede": "Holder count includes dust accounts and fresh wallets, while buyer count is cumulative history; neither tells you the real distribution.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Buyer count counts every wallet that ever bought, while holder count counts wallets that still hold tokens."
      },
      {
        "b": "Most common cause.",
        "t": "The holder count is read as unique people."
      },
      {
        "b": "The fix.",
        "t": "Count holders above a meaningful balance threshold and exclude the pool."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Holder count includes dust accounts and fresh wallets, while buyer count is cumulative history; neither tells you the real distribution."
        ],
        "code": {
          "lines": [
            "// holders with meaningful balance",
            "filter holders where balance_usd > 100",
            "// top holder share excluding pools",
            "// buyer count from trade events (cumulative)"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The holder count is read as unique people.",
          "Dust wallets created to inflate holder count are counted.",
          "Buyers who sold everything are still counted as buyers."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Count holders above a meaningful balance threshold and exclude the pool.",
          "Check the top 10 wallets' share of supply without pools.",
          "Compare holder count growth with price to detect distribution or decline."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can a token show thousands of buyers but few real holders?",
        "a": "Buyer count counts every wallet that ever bought, while holder count counts wallets that still hold tokens. On a memecoin, most early buyers sell quickly, and bots use many wallets, so thousands of buyers can shrink to a few hundred holders, many of them bundled. Look at holders who hold a meaningful amount (> $100 or >0.1% of supply) instead of the total holder number."
      },
      {
        "q": "Can holders be bought?",
        "a": "Yes. A launch can send tiny amounts to many fresh wallets to raise the holder count; those dust wallets are not buyers."
      },
      {
        "q": "What holder count is healthy?",
        "a": "No fixed number; compare holder count with the size of the top holders and the trading volume."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      }
    ]
  },
  {
    "slug": "solana-verify-lp-burned-largest-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How do I verify that a Solana pool's LP tokens are actually burned?",
    "shortQ": "Find the pool's LP mint from the pool state, then call getTokenLargestAccounts on the LP mint and check where the supply sits. Burned LP is held by a burn address (or the incinerator) and never moves; also compare the sum of holder balances with the LP mint's supply for anything unaccounted. A pool whose LP supply is fully in a burn or locked account cannot be drained of liquidity.",
    "title": "Verify Burned LP on Solana: Largest Accounts and Supply Check | AutoCat",
    "desc": "Find the pool's LP mint from the pool state, then call getTokenLargestAccounts on the LP mint and check where the supply sits.",
    "keywords": "solana verify lp burned largest, solana · lp & liquidity, how do i verify that a solana pool's lp tokens are actually burned",
    "lede": "LP tokens give the right to withdraw pool reserves; burned LP reduces the supply permanently so no one can redeem those reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Find the pool's LP mint from the pool state, then call getTokenLargestAccounts on the LP mint and check where the supply sits."
      },
      {
        "b": "Most common cause.",
        "t": "A burned-liquidity claim is trusted from a screenshot instead of checking the LP mint."
      },
      {
        "b": "The fix.",
        "t": "Read the LP mint address from the pool account, then list its largest token accounts."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "LP tokens give the right to withdraw pool reserves; burned LP reduces the supply permanently so no one can redeem those reserves."
        ],
        "code": {
          "lines": [
            "const largest = await connection.getTokenLargestAccounts(lpMint);",
            "const supply = await connection.getTokenSupply(lpMint);",
            "// burn address / incinerator holds supply? -> burned",
            "// LP locked in a lock program -> check unlock date"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A burned-liquidity claim is trusted from a screenshot instead of checking the LP mint.",
          "The burn address is checked on the wrong pool's LP mint (a second pool exists).",
          "LP is locked, not burned, and the unlock date is ignored."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the LP mint address from the pool account, then list its largest token accounts.",
          "Confirm the share held by the burn address or lock program and the unlock date.",
          "Check all pools for the token; a small unlocked pool can still be pulled."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify that a Solana pool's LP tokens are actually burned?",
        "a": "Find the pool's LP mint from the pool state, then call getTokenLargestAccounts on the LP mint and check where the supply sits. Burned LP is held by a burn address (or the incinerator) and never moves; also compare the sum of holder balances with the LP mint's supply for anything unaccounted. A pool whose LP supply is fully in a burn or locked account cannot be drained of liquidity."
      },
      {
        "q": "What is the incinerator address on Solana?",
        "a": "A community burn address used to destroy SPL tokens and NFTs (1nc1nerator11111111111111111111111111111111); tokens sent there are permanently locked."
      },
      {
        "q": "Can burned LP be recovered?",
        "a": "No. If the LP tokens sit in a burn account with no authority, nobody can sign for them to withdraw liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-find-first-liquidity-pool-creation-tx.html",
        "t": "How do I find the transaction that created a Solana token's first liquidity pool?",
        "d": "Open the pool address and page back through its signatures with getSignaturesForAddress until the oldest one comes back — the pool's first…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-both-sides.html",
        "t": "Does the liquidity number on DexScreener count both sides of a Solana pool?",
        "d": "Yes: the liquidity figure is the pool's total value, both the token side and the SOL or USDC side combined, so the side you actually sell…"
      }
    ]
  },
  {
    "slug": "solana-lp-lock-vs-burn-difference",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "Is locked liquidity as safe as burned liquidity?",
    "shortQ": "Burned LP is gone forever: nobody can ever redeem the liquidity, so the pool cannot be pulled. Locked LP is still owned by someone and held by a lock program until an unlock date; the liquidity is only as safe as the lock's terms and the unlock date. A lock that expires in a week, or a fake lock program that lets the owner withdraw, does not provide burn-level safety.",
    "title": "LP Lock vs LP Burn: Time-Locked Liquidity Risk | AutoCat",
    "desc": "Burned LP is gone forever: nobody can ever redeem the liquidity, so the pool cannot be pulled.",
    "keywords": "solana lp lock vs burn, solana · lp & liquidity, is locked liquidity as safe as burned liquidity",
    "lede": "A lock is a contract or vesting account that restricts withdrawal until a timestamp; the owner still holds the right to withdraw after that date.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Burned LP is gone forever: nobody can ever redeem the liquidity, so the pool cannot be pulled."
      },
      {
        "b": "Most common cause.",
        "t": "Locked liquidity is treated as burned and the unlock date is ignored."
      },
      {
        "b": "The fix.",
        "t": "Prefer burned LP for memecoins; if locked, verify the lock program and the unlock date on-chain."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A lock is a contract or vesting account that restricts withdrawal until a timestamp; the owner still holds the right to withdraw after that date."
        ],
        "code": {
          "lines": [
            "burn  -> LP sent to burn address / incinerator",
            "lock  -> LP held by lock program with unlock timestamp",
            "",
            "// check: who owns the locked LP account, unlock date, program id"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Locked liquidity is treated as burned and the unlock date is ignored.",
          "The lock program is unverified or has an admin override.",
          "LP is locked in a wallet via a custom vesting contract the team controls."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer burned LP for memecoins; if locked, verify the lock program and the unlock date on-chain.",
          "Check whether the lock is revocable or the owner can extend/shorten it.",
          "Look at the LP owner account and its transaction history for unusual withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is locked liquidity as safe as burned liquidity?",
        "a": "Burned LP is gone forever: nobody can ever redeem the liquidity, so the pool cannot be pulled. Locked LP is still owned by someone and held by a lock program until an unlock date; the liquidity is only as safe as the lock's terms and the unlock date. A lock that expires in a week, or a fake lock program that lets the owner withdraw, does not provide burn-level safety."
      },
      {
        "q": "Do launchpads burn LP at migration?",
        "a": "Some launchpads burn the LP at migration; others lock it in a partner program or send it to a team address. Verify the actual destination."
      },
      {
        "q": "Is a long lock good enough?",
        "a": "A lock of a year reduces the immediate rug risk but still leaves a known future unlock that can be sold into."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-only-sol-pair-liquidity.html",
        "t": "Why does a new Solana token have only a SOL pair and no USDC pool?",
        "d": "New Solana tokens launch with a SOL pool because SOL is the native asset every wallet holds for fees and deposits, one pool is enough for…"
      },
      {
        "h": "/qa/solana-liquidity-pull-in-progress-spot.html",
        "t": "How do I recognise a liquidity pull as it happens on Solana?",
        "d": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP…"
      }
    ]
  },
  {
    "slug": "solana-lp-lock-unlock-date-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How do I check when locked liquidity unlocks on Solana?",
    "shortQ": "If the pool's LP sits in a lock or vesting program (Streamflow, a launchpad lock, or a custom vesting account), open the lock account or the lock program's page: it stores the unlock timestamp, the amount locked, the recipient and whether the lock is revocable. Convert the unlock time to your timezone and note how much of the LP supply unlocks at that moment.",
    "title": "LP Lock Unlock Date: Reading the Lock Account On-Chain | AutoCat",
    "desc": "If the pool's LP sits in a lock or vesting program (Streamflow, a launchpad lock, or a custom vesting account), open the lock account or the lock program's page: it stores the unlock timestamp, the…",
    "keywords": "solana lp lock unlock date, solana · lp & liquidity, how do i check when locked liquidity unlocks on solana",
    "lede": "Vesting and lock programs store a release schedule on-chain; the LP token account's authority is the lock program, not the team.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If the pool's LP sits in a lock or vesting program (Streamflow, a launchpad lock, or a custom vesting account), open the lock account or the lock program's page: it stores the unlock timestamp, the amount locked, the recipient and whether the lock is revocable."
      },
      {
        "b": "Most common cause.",
        "t": "The unlock is assumed to release nothing because the LP is 'locked'."
      },
      {
        "b": "The fix.",
        "t": "Read the lock state account or the lock program's UI for the exact unlock timestamp."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Vesting and lock programs store a release schedule on-chain; the LP token account's authority is the lock program, not the team."
        ],
        "code": {
          "lines": [
            "// lock account fields",
            "unlockDate (unix timestamp), amount, recipient, revocable",
            "",
            "// who is the authority of the LP token account?",
            "// if it is a lock program -> read the lock state"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The unlock is assumed to release nothing because the LP is 'locked'.",
          "The lock date is read in the wrong timezone or unit (ms vs s).",
          "The lock is revocable by the team at any time."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the lock state account or the lock program's UI for the exact unlock timestamp.",
          "Check the revocable flag and the authority.",
          "Note the unlock in your calendar as a sell-risk event."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check when locked liquidity unlocks on Solana?",
        "a": "If the pool's LP sits in a lock or vesting program (Streamflow, a launchpad lock, or a custom vesting account), open the lock account or the lock program's page: it stores the unlock timestamp, the amount locked, the recipient and whether the lock is revocable. Convert the unlock time to your timezone and note how much of the LP supply unlocks at that moment."
      },
      {
        "q": "What happens at unlock?",
        "a": "The LP becomes withdrawable by the recipient; if they remove it, liquidity drops and the price can collapse."
      },
      {
        "q": "Can a lock be extended?",
        "a": "Some lock programs allow extending; that is a positive sign but still depends on the recipient."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-anyone-can-create-pool-my-token.html",
        "t": "Can anyone create a liquidity pool for my token on a Solana DEX?",
        "d": "Yes — Raydium, Orca and Meteora pool creation is permissionless, so anyone can open a pool pairing your mint with SOL, USDC or any other…"
      },
      {
        "h": "/qa/solana-liquidity-pull-in-progress-spot.html",
        "t": "How do I recognise a liquidity pull as it happens on Solana?",
        "d": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP…"
      }
    ]
  },
  {
    "slug": "solana-remove-liquidity-pool-drained",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "What happens to a token's price when liquidity is removed from a Solana pool?",
    "shortQ": "When the LP owner withdraws liquidity, the pool's reserves drop toward zero. Selling even a small amount then moves the price dramatically and returns little SOL; buyers who already hold tokens can be left with a token that has no meaningful exit. The token's price chart may show a vertical drop, and any remaining liquidity can be pulled again unless the LP is burned.",
    "title": "Liquidity Removal: Price Collapse and Pool Reserves | AutoCat",
    "desc": "When the LP owner withdraws liquidity, the pool's reserves drop toward zero. Selling even a small amount then moves the price dramatically and returns little SOL; buyers who already hold tokens can…",
    "keywords": "solana remove liquidity pool drained, solana · lp & liquidity, what happens to a token's price when liquidity is removed from a solana pool",
    "lede": "The pool pays out reserves proportional to the LP burned; after a full withdrawal the pool has no reserves to trade against.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When the LP owner withdraws liquidity, the pool's reserves drop toward zero."
      },
      {
        "b": "Most common cause.",
        "t": "A small price dip is assumed to be a buy opportunity when the liquidity is actually being removed."
      },
      {
        "b": "The fix.",
        "t": "Check the pool's reserves directly with getTokenAccountBalance before buying."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The pool pays out reserves proportional to the LP burned; after a full withdrawal the pool has no reserves to trade against."
        ],
        "code": {
          "lines": [
            "// pool reserves after LP removal",
            "reserve_base -> ~0, reserve_quote -> ~0",
            "// sell impact becomes ~99%",
            "",
            "// check reserves: getTokenAccountBalance(reserve accounts)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A small price dip is assumed to be a buy opportunity when the liquidity is actually being removed.",
          "The LP was locked but a term allowed early withdrawal.",
          "Only one pool's liquidity was removed and a second pool still holds reserves."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's reserves directly with getTokenAccountBalance before buying.",
          "If LP is not burned, treat the liquidity as removable at any time.",
          "For holders, exit before the pool is drained rather than trying to sell into an empty pool."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to a token's price when liquidity is removed from a Solana pool?",
        "a": "When the LP owner withdraws liquidity, the pool's reserves drop toward zero. Selling even a small amount then moves the price dramatically and returns little SOL; buyers who already hold tokens can be left with a token that has no meaningful exit. The token's price chart may show a vertical drop, and any remaining liquidity can be pulled again unless the LP is burned."
      },
      {
        "q": "Can I still sell after liquidity is removed?",
        "a": "You can submit a sell, but with near-zero reserves the output is tiny or the transaction fails on slippage."
      },
      {
        "q": "Does a price chart show liquidity removal?",
        "a": "The price falls sharply; the pool's liquidity figure on a DEX explorer goes near zero."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      }
    ]
  },
  {
    "slug": "solana-pool-sol-vault-balance-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How do I read a Solana pool's SOL and token reserves directly?",
    "shortQ": "Every AMM pool has token vault accounts for its two tokens; for a SOL pair, the quote vault is a wrapped SOL account whose lamports equal the SOL side of the pool. Read the pool state to get the vault addresses, then call getTokenAccountBalance (or getAccountInfo) on each vault to see the real reserves the quote is based on. Compare with explorer TVL to confirm you are looking at the right pool.",
    "title": "Solana Pool Reserves: Reading Vault Balances On-Chain | AutoCat",
    "desc": "Every AMM pool has token vault accounts for its two tokens; for a SOL pair, the quote vault is a wrapped SOL account whose lamports equal the SOL side of the pool.",
    "keywords": "solana pool sol vault balance, solana · lp & liquidity, how do i read a solana pool's sol and token reserves directly",
    "lede": "Pool reserves live in the vault token accounts, and the AMM prices swaps from those balances; the pool state keeps the addresses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Every AMM pool has token vault accounts for its two tokens; for a SOL pair, the quote vault is a wrapped SOL account whose lamports equal the SOL side of the pool."
      },
      {
        "b": "Most common cause.",
        "t": "The SOL vault's lamports are read as raw SOL without subtracting rent or accounting for wrapped SOL."
      },
      {
        "b": "The fix.",
        "t": "Get the vault addresses from the pool state account, then read the balances."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Pool reserves live in the vault token accounts, and the AMM prices swaps from those balances; the pool state keeps the addresses."
        ],
        "code": {
          "lines": [
            "// v4/CPMM pool state -> vault addresses",
            "const v = await connection.getTokenAccountBalance(solVault);",
            "console.log(v.value.uiAmountString);  // SOL side",
            "// for wrapped SOL, lamports = uiAmount * 1e9"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The SOL vault's lamports are read as raw SOL without subtracting rent or accounting for wrapped SOL.",
          "The vault addresses are taken from a UI list instead of the pool state.",
          "Token decimals are applied wrongly when showing the reserves."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get the vault addresses from the pool state account, then read the balances.",
          "Convert raw amounts with the mints' decimals.",
          "Cross-check the pool id on a DEX explorer to make sure it is the official pool."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a Solana pool's SOL and token reserves directly?",
        "a": "Every AMM pool has token vault accounts for its two tokens; for a SOL pair, the quote vault is a wrapped SOL account whose lamports equal the SOL side of the pool. Read the pool state to get the vault addresses, then call getTokenAccountBalance (or getAccountInfo) on each vault to see the real reserves the quote is based on. Compare with explorer TVL to confirm you are looking at the right pool."
      },
      {
        "q": "Is the SOL side always wrapped SOL?",
        "a": "On most Solana AMMs yes; the quote mint is wrapped SOL (So111...), so the vault is a wrapped SOL token account."
      },
      {
        "q": "Does reserve include the token on the curve?",
        "a": "For bonding curve launchpads the reserves are virtual and real; read the curve account instead of vaults."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      },
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      }
    ]
  },
  {
    "slug": "solana-lp-mint-supply-zero-meaning",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "What does it mean if a pool's LP mint supply is zero?",
    "shortQ": "If the LP mint's supply is zero (or all LP was burned and withdrawn), the pool holds no redeemable liquidity and cannot trade meaningfully. A pool whose LP supply dropped to zero but still shows token balances is usually at the end of a liquidity pull; any remaining tokens in the vaults may be stuck or accounted in a weird state. Treat the pool as dead and look for another market.",
    "title": "LP Mint Supply Zero: Pool Closed or Liquidity Fully Removed | AutoCat",
    "desc": "If the LP mint's supply is zero (or all LP was burned and withdrawn), the pool holds no redeemable liquidity and cannot trade meaningfully.",
    "keywords": "solana lp mint supply zero, solana · lp & liquidity, what does it mean if a pool's lp mint supply is zero",
    "lede": "LP supply is the number of redeemable shares; withdrawing liquidity burns LP, so a full withdrawal brings supply to zero.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If the LP mint's supply is zero (or all LP was burned and withdrawn), the pool holds no redeemable liquidity and cannot trade meaningfully."
      },
      {
        "b": "Most common cause.",
        "t": "A token with LP supply zero is bought because the chart shows a low price."
      },
      {
        "b": "The fix.",
        "t": "Read getTokenSupply on the LP mint and check vault balances."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "LP supply is the number of redeemable shares; withdrawing liquidity burns LP, so a full withdrawal brings supply to zero."
        ],
        "code": {
          "lines": [
            "const s = await connection.getTokenSupply(lpMint);",
            "console.log(s.value.amount);  // \"0\" -> no liquidity shares left",
            "",
            "// check vault balances too"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token with LP supply zero is bought because the chart shows a low price.",
          "The LP mint is read from a stale pool that was replaced by a migrated one.",
          "Zero supply on one pool is assumed to mean zero on all pools for the mint."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read getTokenSupply on the LP mint and check vault balances.",
          "Look for the token's other pools and their LP supply.",
          "If supply is zero on the only pool, the token has no exit liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it mean if a pool's LP mint supply is zero?",
        "a": "If the LP mint's supply is zero (or all LP was burned and withdrawn), the pool holds no redeemable liquidity and cannot trade meaningfully. A pool whose LP supply dropped to zero but still shows token balances is usually at the end of a liquidity pull; any remaining tokens in the vaults may be stuck or accounted in a weird state. Treat the pool as dead and look for another market."
      },
      {
        "q": "Can a pool regain liquidity after supply hits zero?",
        "a": "Only if someone adds liquidity again, creating new LP tokens; an abandoned pool usually never does."
      },
      {
        "q": "Is zero LP supply the same as burned LP?",
        "a": "Burned LP leaves total supply in the burn account; zero supply means every LP was withdrawn/burned through the program."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/solana-token-only-sol-pair-liquidity.html",
        "t": "Why does a new Solana token have only a SOL pair and no USDC pool?",
        "d": "New Solana tokens launch with a SOL pool because SOL is the native asset every wallet holds for fees and deposits, one pool is enough for…"
      }
    ]
  },
  {
    "slug": "solana-dexscreener-liquidity-vs-fdv",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "What do liquidity and FDV mean on a DexScreener pair?",
    "shortQ": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is price times the token's total supply. A low liquidity-to-FDV ratio (for example under 0.1%) means even small sells move the price a lot. These numbers are computed from the pool at the moment of the API response and update with price.",
    "title": "DexScreener liquidity vs FDV: Reading a Pair's Numbers | AutoCat",
    "desc": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is price times the token's total supply.",
    "keywords": "solana dexscreener liquidity vs fdv, solana · lp & liquidity, what do liquidity and fdv mean on a dexscreener pair",
    "lede": "DexScreener aggregates swap events and reserves per pair; liquidity is reserves in USD and FDV uses supply from the token's on-chain data.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is price times the token's total supply."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidity is read as the amount of SOL you can sell without impact; impact depends on the input-side reserve."
      },
      {
        "b": "The fix.",
        "t": "Read liquidity and fdv together and compute the ratio."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "DexScreener aggregates swap events and reserves per pair; liquidity is reserves in USD and FDV uses supply from the token's on-chain data."
        ],
        "code": {
          "lines": [
            "liquidity.usd  // both sides total USD",
            "fdv           // price * total supply",
            "marketCap     // price * circulating supply (if known)",
            "",
            "// ratio = liquidity.usd / fdv"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidity is read as the amount of SOL you can sell without impact; impact depends on the input-side reserve.",
          "FDV is compared between tokens with different supply structures as if it were money raised.",
          "The pair shown is a small fake pool while the main pool is another pair."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read liquidity and fdv together and compute the ratio.",
          "Compare the pair's quote address and pool address with the token's main pool.",
          "Use the pool reserves to estimate impact for your trade size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do liquidity and FDV mean on a DexScreener pair?",
        "a": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is price times the token's total supply. A low liquidity-to-FDV ratio (for example under 0.1%) means even small sells move the price a lot. These numbers are computed from the pool at the moment of the API response and update with price."
      },
      {
        "q": "Is liquidity the same as market cap?",
        "a": "No. Liquidity is pool reserves; market cap is price times supply and is usually much larger."
      },
      {
        "q": "Why is the liquidity number changing?",
        "a": "Price and reserves move with trades; the number is recalculated on each update."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      }
    ]
  },
  {
    "slug": "solana-dexscreener-pair-created-at-age",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How do I find a new Solana pair's age on DexScreener?",
    "shortQ": "DexScreener's pair API returns pairCreatedAt as a Unix timestamp in milliseconds for when the pair was first seen. Use it to age a token: a pair minutes old with almost no history is much riskier than one that has survived days. The pairs API also lists all pairs for a token, each with its own creation time, liquidity and volume.",
    "title": "DexScreener pairCreatedAt: Token Listing Age and Fresh Pairs | AutoCat",
    "desc": "DexScreener's pair API returns pairCreatedAt as a Unix timestamp in milliseconds for when the pair was first seen.",
    "keywords": "solana dexscreener pair created at, solana · lp & liquidity, how do i find a new solana pair's age on dexscreener",
    "lede": "The pair's age is the time since its pool was created; age together with volume and liquidity history is a common safety filter.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DexScreener's pair API returns pairCreatedAt as a Unix timestamp in milliseconds for when the pair was first seen."
      },
      {
        "b": "Most common cause.",
        "t": "pairCreatedAt is read as seconds and the age is off by a factor of 1000."
      },
      {
        "b": "The fix.",
        "t": "Convert pairCreatedAt from milliseconds and compare with now."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pair's age is the time since its pool was created; age together with volume and liquidity history is a common safety filter."
        ],
        "code": {
          "lines": [
            "GET /latest/dex/tokens/<mint>",
            "// pairs: [{ pairAddress, pairCreatedAt, liquidity, volume, priceUsd }]",
            "",
            "const ageMin = (Date.now() - pair.pairCreatedAt) / 60000;"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "pairCreatedAt is read as seconds and the age is off by a factor of 1000.",
          "Only the first pair is used and a newer copycat pool is missed.",
          "Age is mixed with the mint creation time; the pool may be created later than the token."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Convert pairCreatedAt from milliseconds and compare with now.",
          "List all pairs for the mint and read each one's creation time and liquidity.",
          "Filter trades by a minimum age and minimum liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find a new Solana pair's age on DexScreener?",
        "a": "DexScreener's pair API returns pairCreatedAt as a Unix timestamp in milliseconds for when the pair was first seen. Use it to age a token: a pair minutes old with almost no history is much riskier than one that has survived days. The pairs API also lists all pairs for a token, each with its own creation time, liquidity and volume."
      },
      {
        "q": "Does an old pair mean a safe token?",
        "a": "No; age only removes the freshest scam window. Authorities and liquidity locks still need checking."
      },
      {
        "q": "Can pairCreatedAt be missing?",
        "a": "Yes for pairs DexScreener has not indexed yet; a missing value is not the same as age zero."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      },
      {
        "h": "/qa/solana-liquidity-locked-burn-check.html",
        "t": "Does locked or burned liquidity prove a Solana token is safe from a rug pull?",
        "d": "Burned or locked LP tokens mean the pool's liquidity cannot be withdrawn by the creator, but they do not stop a dev from selling their own…"
      }
    ]
  },
  {
    "slug": "solana-dexscreener-pairs-api",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "What fields does the DexScreener pairs API return for a Solana token?",
    "shortQ": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative, txns (buys/sells in windows), volume, priceChange, liquidity (usd, base, quote), fdv, marketCap, pairCreatedAt and info (websites, socials). It is a public read API with rate limits; filter to the Solana chainId and pools you trust instead of using the first result.",
    "title": "DexScreener API: Reading Solana Pairs and Pool Data | AutoCat",
    "desc": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative, txns (buys/sells in windows), volume, priceChange, liquidity…",
    "keywords": "solana dexscreener pairs api, solana · lp & liquidity, what fields does the dexscreener pairs api return for a solana token",
    "lede": "DexScreener indexes swaps and reserves from DEX programs and aggregates them into pairs; the API exposes the aggregated pair view.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative, txns (buys/sells in windows), volume, priceChange, liquidity (usd, base, quote), fdv, marketCap, pairCreatedAt and info (websites, socials)."
      },
      {
        "b": "Most common cause.",
        "t": "The first pair is used without checking chainId or dexId and a BSC pair is shown."
      },
      {
        "b": "The fix.",
        "t": "Filter pairs by chainId solana and the expected dexId."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "DexScreener indexes swaps and reserves from DEX programs and aggregates them into pairs; the API exposes the aggregated pair view."
        ],
        "code": {
          "lines": [
            "GET /latest/dex/tokens/<mint>",
            "// { pairs: [{ chainId, dexId, pairAddress, baseToken, quoteToken,",
            "//   priceUsd, liquidity: {usd, base, quote}, volume: {h24},",
            "//   txns: {h24: {buys, sells}}, pairCreatedAt, info }] }"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The first pair is used without checking chainId or dexId and a BSC pair is shown.",
          "The API's 60-second cache is ignored and code hammers the endpoint.",
          "volume includes wash trades and is used as the only signal."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Filter pairs by chainId solana and the expected dexId.",
          "Pick the pair with the highest liquidity in the token's quote side.",
          "Respect the rate limit and cache responses for about a minute."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fields does the DexScreener pairs API return for a Solana token?",
        "a": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative, txns (buys/sells in windows), volume, priceChange, liquidity (usd, base, quote), fdv, marketCap, pairCreatedAt and info (websites, socials). It is a public read API with rate limits; filter to the Solana chainId and pools you trust instead of using the first result."
      },
      {
        "q": "Is the DexScreener data live?",
        "a": "It updates with indexing delays and caching, so for a very fast trade use RPC quotes instead."
      },
      {
        "q": "Can a token have many pairs?",
        "a": "Yes; DexScreener lists all, including fake or tiny pools, so choose by liquidity and verified addresses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-locked-liquidity-unlock.html",
        "t": "What happens to a Solana token when its locked liquidity unlocks?",
        "d": "The LP tokens held by the lock program become withdrawable by whoever the lock names — usually the team — so the liquidity can be pulled…"
      },
      {
        "h": "/qa/solana-liquidity-pull-in-progress-spot.html",
        "t": "How do I recognise a liquidity pull as it happens on Solana?",
        "d": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP…"
      }
    ]
  },
  {
    "slug": "solana-dexscreener-token-profile-update",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How do I update a token's profile on DexScreener?",
    "shortQ": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile service; the update is attached to the token address and shows in the pair info. It is a display layer only: paying for a profile does not verify the token's safety or add liquidity, and scammers can pay for profiles too.",
    "title": "DexScreener Token Profile: Updating Logo, Socials and Description | AutoCat",
    "desc": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile service; the update is attached to the token address and shows in…",
    "keywords": "solana dexscreener token profile update, solana · lp & liquidity, how do i update a token's profile on dexscreener",
    "lede": "DexScreener profiles are a marketing listing, not an audit; they are separate from on-chain token metadata.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile service; the update is attached to the token address and shows in the pair info."
      },
      {
        "b": "Most common cause.",
        "t": "A paid profile is treated as a trust badge."
      },
      {
        "b": "The fix.",
        "t": "Treat the profile as presentation and verify authorities and liquidity separately."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "DexScreener profiles are a marketing listing, not an audit; they are separate from on-chain token metadata."
        ],
        "code": {
          "lines": [
            "// token profile fields",
            "logo, description, links (website, twitter, telegram)",
            "// updated via DexScreener's token profile submission",
            "",
            "// display only: does not change on-chain data"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A paid profile is treated as a trust badge.",
          "The profile is updated but the token's metadata on-chain still shows an old symbol or image.",
          "The profile update is done for the wrong token address."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat the profile as presentation and verify authorities and liquidity separately.",
          "Keep on-chain metadata (Metaplex) consistent with the profile.",
          "Check the token address before submitting the profile."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I update a token's profile on DexScreener?",
        "a": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile service; the update is attached to the token address and shows in the pair info. It is a display layer only: paying for a profile does not verify the token's safety or add liquidity, and scammers can pay for profiles too."
      },
      {
        "q": "Is a DexScreener profile free?",
        "a": "Basic info comes from on-chain metadata; enhanced profiles/updates are a paid service."
      },
      {
        "q": "Does a profile change the price or liquidity?",
        "a": "No; the profile only changes how the token is displayed on DexScreener and does not affect price, liquidity or on-chain data."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      }
    ]
  },
  {
    "slug": "solana-new-pool-first-buy-price-impact",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "Why does the first buy in a new Solana pool get a bad price?",
    "shortQ": "A newly created pool may hold very little liquidity, and its initial price is set by the ratio the creator deposited. The first buy can move the price sharply because even a small trade is a large fraction of the reserve, so the quote can be far worse than the token's UI price. Always check the pool's reserves (and quote on-chain) before buying a freshly launched token.",
    "title": "New Pool First Buy: Thin Liquidity and Price Impact | AutoCat",
    "desc": "A newly created pool may hold very little liquidity, and its initial price is set by the ratio the creator deposited.",
    "keywords": "solana new pool first buy, solana · lp & liquidity, why does the first buy in a new solana pool get a bad price",
    "lede": "Price impact is the trade size relative to the pool reserve; a brand-new pool with a tiny reserve makes a normal trade a large percentage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A newly created pool may hold very little liquidity, and its initial price is set by the ratio the creator deposited."
      },
      {
        "b": "Most common cause.",
        "t": "The displayed price is used without checking the impact of the trade size."
      },
      {
        "b": "The fix.",
        "t": "Quote the exact amount you will trade and read the price impact."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Price impact is the trade size relative to the pool reserve; a brand-new pool with a tiny reserve makes a normal trade a large percentage."
        ],
        "code": {
          "lines": [
            "// pool: 2 SOL reserve",
            "buy 0.5 SOL -> 25% of the reserve -> impact ~20%+",
            "",
            "// check reserves before the first buy"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The displayed price is used without checking the impact of the trade size.",
          "The creator set a very skewed initial price and the chart looks cheap until the first buy.",
          "The first buy is quoted from the bonding curve while the pool is empty."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote the exact amount you will trade and read the price impact.",
          "Check the pool's SOL reserve and compare it with your trade size.",
          "For a new pool, start with a small test buy and then decide."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the first buy in a new Solana pool get a bad price?",
        "a": "A newly created pool may hold very little liquidity, and its initial price is set by the ratio the creator deposited. The first buy can move the price sharply because even a small trade is a large fraction of the reserve, so the quote can be far worse than the token's UI price. Always check the pool's reserves (and quote on-chain) before buying a freshly launched token."
      },
      {
        "q": "Is the initial price set by the creator?",
        "a": "Yes on most AMMs: the ratio of tokens and SOL the creator deposits sets the opening price."
      },
      {
        "q": "Can the first buy be front-run?",
        "a": "If the pool is public, bots can buy before your transaction; private routes or bundles reduce that."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/solana-liquidity-pull-in-progress-spot.html",
        "t": "How do I recognise a liquidity pull as it happens on Solana?",
        "d": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP…"
      }
    ]
  },
  {
    "slug": "solana-pool-lp-token-holders-concentration",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · LP & Liquidity",
    "question": "How concentrated can a pool's LP token holders be?",
    "shortQ": "The LP token holders are the people who can withdraw the pool's liquidity. If one wallet holds most of the LP supply and it is not a burn address or a lock program, that wallet can remove the liquidity at any time. Check getTokenLargestAccounts on the LP mint: the top holder's share and whether it is a burn/lock/vault determines the liquidity-pull risk.",
    "title": "LP Token Holder Concentration: Who Can Pull the Liquidity | AutoCat",
    "desc": "The LP token holders are the people who can withdraw the pool's liquidity. If one wallet holds most of the LP supply and it is not a burn address or a lock program, that wallet can remove the…",
    "keywords": "solana pool lp token holders, solana · lp & liquidity, how concentrated can a pool's lp token holders be",
    "lede": "LP tokens are divisible; whoever holds a share can call remove liquidity for that share and take the proportional reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The LP token holders are the people who can withdraw the pool's liquidity."
      },
      {
        "b": "Most common cause.",
        "t": "The token's holders are checked but the LP holders are not."
      },
      {
        "b": "The fix.",
        "t": "List the LP mint's largest accounts and identify burn and lock addresses."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "LP tokens are divisible; whoever holds a share can call remove liquidity for that share and take the proportional reserves."
        ],
        "code": {
          "lines": [
            "getTokenLargestAccounts(lpMint)",
            "// top holder: burn address -> safe",
            "// top holder: team wallet -> can withdraw",
            "// top holder: lock program -> check unlock"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token's holders are checked but the LP holders are not.",
          "Burn addresses are treated as regular holders and the 'top holder' warning misleads.",
          "The LP concentration is ignored because liquidity was 'locked' by a wallet transfer."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "List the LP mint's largest accounts and identify burn and lock addresses.",
          "If a team wallet holds unburned LP, treat the liquidity as removable.",
          "Check the LP holder set on every pool for the mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "How concentrated can a pool's LP token holders be?",
        "a": "The LP token holders are the people who can withdraw the pool's liquidity. If one wallet holds most of the LP supply and it is not a burn address or a lock program, that wallet can remove the liquidity at any time. Check getTokenLargestAccounts on the LP mint: the top holder's share and whether it is a burn/lock/vault determines the liquidity-pull risk."
      },
      {
        "q": "Can LP concentration be hidden?",
        "a": "LP can be transferred to many wallets to look distributed; burning is the only way to make it unrecoverable."
      },
      {
        "q": "Does LP holder concentration affect trading?",
        "a": "It does not affect immediate trades, but it is the main risk of a future liquidity pull."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-locked-liquidity-unlock.html",
        "t": "What happens to a Solana token when its locked liquidity unlocks?",
        "d": "The LP tokens held by the lock program become withdrawable by whoever the lock names — usually the team — so the liquidity can be pulled…"
      },
      {
        "h": "/qa/solana-find-first-liquidity-pool-creation-tx.html",
        "t": "How do I find the transaction that created a Solana token's first liquidity pool?",
        "d": "Open the pool address and page back through its signatures with getSignaturesForAddress until the oldest one comes back — the pool's first…"
      }
    ]
  },
  {
    "slug": "solana-honeypot-test-simulate-sell",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I test whether a Solana token is a honeypot before buying?",
    "shortQ": "A honeypot token lets buyers in but blocks selling, so on Solana you can check it by simulating a sell from a wallet that already holds the token, or by reading the authorities and extensions that allow blocking: an active freeze authority, a Token-2022 permanent delegate, pausable mint or transfer hook. Look at holders who sold successfully earlier and simulate a sell of a small amount after a test buy.",
    "title": "Solana Honeypot Test: Simulate a Sell Before You Buy | AutoCat",
    "desc": "A honeypot token lets buyers in but blocks selling, so on Solana you can check it by simulating a sell from a wallet that already holds the token, or by reading the authorities and extensions that…",
    "keywords": "solana honeypot test simulate sell, solana · token safety, how do i test whether a solana token is a honeypot before buying",
    "lede": "A sell can be blocked by freezing a token account, pausing the mint, a transfer hook or a custom program; simulation with the token held reveals some of these.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A honeypot token lets buyers in but blocks selling, so on Solana you can check it by simulating a sell from a wallet that already holds the token, or by reading the authorities and extensions that allow blocking: an active freeze authority, a Token-2022 permanent delegate, pausable mint or transfer hook."
      },
      {
        "b": "Most common cause.",
        "t": "Only buying is simulated and the sell path is not tested."
      },
      {
        "b": "The fix.",
        "t": "Read mint freezeAuthority; if active, assume freezing is possible."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A sell can be blocked by freezing a token account, pausing the mint, a transfer hook or a custom program; simulation with the token held reveals some of these."
        ],
        "code": {
          "lines": [
            "// after a small buy (or using an existing holder):",
            "const sim = await connection.simulateTransaction(sellTx, { sigVerify:false, replaceRecentBlockhash:true });",
            "console.log(sim.value.err, sim.value.logs);",
            "",
            "// also: mint freezeAuthority, Token-2022 extensions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only buying is simulated and the sell path is not tested.",
          "An active freeze authority exists and the seller's account is frozen before they can sell.",
          "The token has a transfer hook that only blocks on certain conditions (large amounts, specific accounts)."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read mint freezeAuthority; if active, assume freezing is possible.",
          "Test a buy followed by a sell (tiny amounts) or simulate the sell.",
          "Check recent holders' sell transactions to see if selling has worked."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I test whether a Solana token is a honeypot before buying?",
        "a": "A honeypot token lets buyers in but blocks selling, so on Solana you can check it by simulating a sell from a wallet that already holds the token, or by reading the authorities and extensions that allow blocking: an active freeze authority, a Token-2022 permanent delegate, pausable mint or transfer hook. Look at holders who sold successfully earlier and simulate a sell of a small amount after a test buy."
      },
      {
        "q": "Does a successful small sell prove no honeypot?",
        "a": "No. Some honeypots allow small sells and block large ones, or freeze when the amount crosses a threshold."
      },
      {
        "q": "What is a Token-2022 permanent delegate honeypot?",
        "a": "The permanent delegate can move or burn tokens from any account, so holders can lose tokens without approval."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-rug-five-exits-checklist.html",
        "t": "What are the five ways a Solana token can rug, and how do I check each one?",
        "d": "Pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps — read the LP ownership, the mint and freeze…"
      },
      {
        "h": "/qa/solana-token-freeze-authority-warning.html",
        "t": "What does the “freeze authority is active” warning mean when buying a Solana token?",
        "d": "The issuer can freeze your token account and stop you selling, so the token is a honeypot risk"
      }
    ]
  },
  {
    "slug": "solana-token-2022-permanent-delegate-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I check for a Token-2022 permanent delegate on a token?",
    "shortQ": "A Token-2022 mint with the PermanentDelegate extension names an address that can transfer or burn tokens from any token account of that mint, without the owner's approval. Check the mint's extensions with getAccountInfo jsonParsed (or the SDK's getMint): if PermanentDelegate is present, its delegate can take holders' tokens. It cannot be removed after initialization.",
    "title": "Token-2022 Permanent Delegate: Authority Over Every Account | AutoCat",
    "desc": "A Token-2022 mint with the PermanentDelegate extension names an address that can transfer or burn tokens from any token account of that mint, without the owner's approval.",
    "keywords": "solana token 2022 permanent delegate, solana · token safety, how do i check for a token-2022 permanent delegate on a token",
    "lede": "The permanent delegate is stored on the mint, not the accounts, and the token program treats its signature as owner-level for every account of that mint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint with the PermanentDelegate extension names an address that can transfer or burn tokens from any token account of that mint, without the owner's approval."
      },
      {
        "b": "Most common cause.",
        "t": "Only mint and freeze authority are checked and the permanent delegate is ignored."
      },
      {
        "b": "The fix.",
        "t": "Fetch the mint with the Token-2022 program id and list its extensions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The permanent delegate is stored on the mint, not the accounts, and the token program treats its signature as owner-level for every account of that mint."
        ],
        "code": {
          "lines": [
            "// mint extensions: PermanentDelegate { delegate }",
            "getMint(connection, mint, TOKEN_2022_PROGRAM_ID)",
            "// if delegate present -> can move/burn any holder's tokens"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only mint and freeze authority are checked and the permanent delegate is ignored.",
          "The delegate is assumed to be inactive without checking its address or history.",
          "A classic SPL token is checked for Token-2022 extensions that cannot exist."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch the mint with the Token-2022 program id and list its extensions.",
          "Treat a permanent delegate as the ability to confiscate tokens.",
          "For your own token, do not enable it unless the design requires it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check for a Token-2022 permanent delegate on a token?",
        "a": "A Token-2022 mint with the PermanentDelegate extension names an address that can transfer or burn tokens from any token account of that mint, without the owner's approval. Check the mint's extensions with getAccountInfo jsonParsed (or the SDK's getMint): if PermanentDelegate is present, its delegate can take holders' tokens. It cannot be removed after initialization."
      },
      {
        "q": "Can the permanent delegate be revoked?",
        "a": "No. Once enabled at mint initialization it stays for the life of the mint."
      },
      {
        "q": "Is permanent delegate always a scam?",
        "a": "Some regulated tokens use it; for a memecoin it is a serious risk to holders."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-token-freeze-authority-warning.html",
        "t": "What does the “freeze authority is active” warning mean when buying a Solana token?",
        "d": "The issuer can freeze your token account and stop you selling, so the token is a honeypot risk"
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-hook-mint-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What is a Token-2022 transfer hook and why is it risky?",
    "shortQ": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers conditionally. The hook can implement compliance rules, but it can also block sells selectively, making the token a honeypot. Check the mint extensions for TransferHook and inspect the hook program's code or behavior before buying.",
    "title": "Token-2022 Transfer Hook: Program Called on Every Transfer | AutoCat",
    "desc": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers conditionally.",
    "keywords": "solana token 2022 transfer hook, solana · token safety, what is a token-2022 transfer hook and why is it risky",
    "lede": "The token program invokes the hook program with the transfer details on every transfer; an error from the hook reverts the transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers conditionally."
      },
      {
        "b": "Most common cause.",
        "t": "The hook is assumed to be a standard allowlist without checking its logic."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's TransferHook extension to see the program id and authority."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The token program invokes the hook program with the transfer details on every transfer; an error from the hook reverts the transfer."
        ],
        "code": {
          "lines": [
            "// mint extension: TransferHook { authority, programId }",
            "// every transfer -> CPI to programId",
            "// hook returns error -> transfer reverts"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The hook is assumed to be a standard allowlist without checking its logic.",
          "The hook program's authority can be changed to a malicious program.",
          "The hook is ignored because the wallet does not show Token-2022 extensions."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's TransferHook extension to see the program id and authority.",
          "Check whether the hook authority is revoked; an active authority can swap the hook.",
          "Simulate a sell or read the hook program before trading."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Token-2022 transfer hook and why is it risky?",
        "a": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers conditionally. The hook can implement compliance rules, but it can also block sells selectively, making the token a honeypot. Check the mint extensions for TransferHook and inspect the hook program's code or behavior before buying."
      },
      {
        "q": "Can a transfer hook block only sells?",
        "a": "Yes. The hook sees the transfer direction and accounts, so it can allow buys and reject sells."
      },
      {
        "q": "Does the hook add fees?",
        "a": "The hook itself does not charge a fee, but it can transfer tokens or reject the transfer; fees come from TransferFee or the hook's own logic."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-failed-sell-honeypot-or-slippage.html",
        "t": "Is my failed sell a honeypot or just slippage? How do I read the transaction error?",
        "d": "Open the failed transaction and find meta.err: a slippage or liquidity error from the pool or router program is price movement, not a…"
      },
      {
        "h": "/qa/solana-deployer-burn-dev-allocation-check.html",
        "t": "How do I verify that a token deployer actually burned their own allocation?",
        "d": "Read the deployer's token account history for a transfer or burn instruction to the incinerator address…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-pausable-mint-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I check whether a Token-2022 mint can be paused?",
    "shortQ": "A Token-2022 mint with the Pausable extension has a pause authority that can halt all transfers of the token with a single instruction. Check the mint's extensions for Pausable and whether its authority is set (and who holds it). An active pause authority means the issuer can freeze trading globally, even if freeze authority is null.",
    "title": "Token-2022 Pausable Extension: Checking the Pause Authority | AutoCat",
    "desc": "A Token-2022 mint with the Pausable extension has a pause authority that can halt all transfers of the token with a single instruction.",
    "keywords": "solana token 2022 pausable mint, solana · token safety, how do i check whether a token-2022 mint can be paused",
    "lede": "The Pausable extension stores an authority and a paused flag on the mint; the authority can pause or unpause all transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint with the Pausable extension has a pause authority that can halt all transfers of the token with a single instruction."
      },
      {
        "b": "Most common cause.",
        "t": "Freeze authority is checked but the pausable authority is ignored."
      },
      {
        "b": "The fix.",
        "t": "Read the mint extensions via getAccountInfo jsonParsed or getMint with the Token-2022 program id."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The Pausable extension stores an authority and a paused flag on the mint; the authority can pause or unpause all transfers."
        ],
        "code": {
          "lines": [
            "// mint extension: Pausable { authority: Option<Pubkey>, paused: bool }",
            "// authority Some(addr) -> can pause global transfers",
            "// authority None -> cannot pause"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Freeze authority is checked but the pausable authority is ignored.",
          "The paused flag is checked but the authority field is missed.",
          "A classic SPL token is checked for an extension it cannot have."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the mint extensions via getAccountInfo jsonParsed or getMint with the Token-2022 program id.",
          "Treat a present pausable authority as global freeze risk.",
          "Check the paused flag for current trading status."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether a Token-2022 mint can be paused?",
        "a": "A Token-2022 mint with the Pausable extension has a pause authority that can halt all transfers of the token with a single instruction. Check the mint's extensions for Pausable and whether its authority is set (and who holds it). An active pause authority means the issuer can freeze trading globally, even if freeze authority is null."
      },
      {
        "q": "Can pausable be removed?",
        "a": "No. Extensions enabled on a mint at creation stay for its life; the authority can be revoked to null only if the program allows."
      },
      {
        "q": "Is pausable common on exchanges' stablecoins?",
        "a": "Some regulated Token-2022 stablecoins use it; for a memecoin it is a red flag."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?",
        "d": "A transfer hook is a Token-2022 extension that names a program the token program calls on every transfer; that program can reject the…"
      }
    ]
  },
  {
    "slug": "solana-metadata-update-authority-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "Who can change a Solana token's metadata and how do I check?",
    "shortQ": "On a Metaplex Token Metadata account, the update authority is the key allowed to change the name, symbol, uri and creators; isMutable says whether changes are allowed at all. Check the metadata account (or a block explorer's metadata tab) for updateAuthority and isMutable. If the authority is a wallet and isMutable is true, the token can be renamed or re-imaged after you buy.",
    "title": "Token Metadata Update Authority: Reading and Revoking | AutoCat",
    "desc": "On a Metaplex Token Metadata account, the update authority is the key allowed to change the name, symbol, uri and creators; isMutable says whether changes are allowed at all.",
    "keywords": "solana metadata update authority check, solana · token safety, who can change a solana token's metadata and how do i check",
    "lede": "The metadata account stores an optional update authority and a mutable flag; the Metaplex program checks the authority's signature for updates.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On a Metaplex Token Metadata account, the update authority is the key allowed to change the name, symbol, uri and creators; isMutable says whether changes are allowed at all."
      },
      {
        "b": "Most common cause.",
        "t": "The token's mint authority is checked but metadata mutability is ignored."
      },
      {
        "b": "The fix.",
        "t": "Read the metadata account's updateAuthority and isMutable."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The metadata account stores an optional update authority and a mutable flag; the Metaplex program checks the authority's signature for updates."
        ],
        "code": {
          "lines": [
            "// metadata account",
            "updateAuthority: <pubkey> | null",
            "isMutable: true | false",
            "",
            "// get it: Metaplex SDK / explorer metadata tab"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token's mint authority is checked but metadata mutability is ignored.",
          "The update authority is a program PDA and its behavior is assumed benign.",
          "The image URL is mutable even when metadata is immutable."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the metadata account's updateAuthority and isMutable.",
          "If mutable, check who holds the authority and whether they have changed metadata before.",
          "For your own token, set the update authority to null once finalized."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can change a Solana token's metadata and how do I check?",
        "a": "On a Metaplex Token Metadata account, the update authority is the key allowed to change the name, symbol, uri and creators; isMutable says whether changes are allowed at all. Check the metadata account (or a block explorer's metadata tab) for updateAuthority and isMutable. If the authority is a wallet and isMutable is true, the token can be renamed or re-imaged after you buy."
      },
      {
        "q": "Does immutable metadata stop all changes?",
        "a": "It stops changes to name, symbol and uri in the metadata account; the image at the uri is hosted elsewhere and may still change."
      },
      {
        "q": "Is update authority the same as mint authority?",
        "a": "No. Mint authority controls supply; metadata update authority controls the token's displayed identity."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-failed-sell-honeypot-or-slippage.html",
        "t": "Is my failed sell a honeypot or just slippage? How do I read the transaction error?",
        "d": "Open the failed transaction and find meta.err: a slippage or liquidity error from the pool or router program is price movement, not a…"
      },
      {
        "h": "/qa/solana-copy-ticker-fake-mint-address-check.html",
        "t": "A Solana token uses the same name and ticker as a real one — how do I tell which mint is real?",
        "d": "Compare the mint address character by character with the one the project publishes on its own site or channels; the real token usually also…"
      }
    ]
  },
  {
    "slug": "solana-token-account-close-authority-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What is a token account's close authority and why does it matter?",
    "shortQ": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is zero, sending the rent to the destination it chooses. For holders this matters if an issuer sets close authority on token accounts (Token-2022 accounts can be set on creation) — it does not directly take tokens but controls the account's lifecycle and rent. Classic token accounts created by users rarely have one.",
    "title": "SPL Token Close Authority: Who Can Close Your Token Account | AutoCat",
    "desc": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is zero, sending the rent to the destination it chooses.",
    "keywords": "solana token account close authority, solana · token safety, what is a token account's close authority and why does it matter",
    "lede": "The close_authority field in the token account lets a third party close the account (when empty) and collect its lamports.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is zero, sending the rent to the destination it chooses."
      },
      {
        "b": "Most common cause.",
        "t": "Close authority is mistaken for ownership of the tokens."
      },
      {
        "b": "The fix.",
        "t": "Read closeAuthority on token accounts you hold."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The close_authority field in the token account lets a third party close the account (when empty) and collect its lamports."
        ],
        "code": {
          "lines": [
            "// token account field",
            "closeAuthority: <pubkey> | null",
            "// if set -> can close account when amount is 0",
            "",
            "// getAccountInfo jsonParsed -> closeAuthority"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Close authority is mistaken for ownership of the tokens.",
          "The authority closes the account after the balance hits zero and the user loses the rent.",
          "Token-2022 default accounts are created with the issuer's close authority and it is not noticed."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read closeAuthority on token accounts you hold.",
          "Understand it can only close empty accounts, not transfer tokens.",
          "For important positions, check the account authority fields before funding."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a token account's close authority and why does it matter?",
        "a": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is zero, sending the rent to the destination it chooses. For holders this matters if an issuer sets close authority on token accounts (Token-2022 accounts can be set on creation) — it does not directly take tokens but controls the account's lifecycle and rent. Classic token accounts created by users rarely have one."
      },
      {
        "q": "Can close authority move my tokens?",
        "a": "No. It can only close the account when the amount is zero; it cannot transfer tokens out."
      },
      {
        "q": "Who sets close authority?",
        "a": "The account owner can set it with SetAuthority; Token-2022 also lets an issuer set a close authority on accounts via extensions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-freeze-authority-warning.html",
        "t": "What does the “freeze authority is active” warning mean when buying a Solana token?",
        "d": "The issuer can freeze your token account and stop you selling, so the token is a honeypot risk"
      },
      {
        "h": "/qa/solana-revoke-mint-authority-steps.html",
        "t": "How do I revoke the mint authority on my SPL token?",
        "d": "Sign an instruction with the current mint authority that sets it to none — spl-token authorize <MINT> mint --disable — after which no one…"
      }
    ]
  },
  {
    "slug": "solana-token-total-supply-mismatch-rug",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "Why does a mismatch between total supply and circulating supply matter?",
    "shortQ": "A token's total supply comes from the mint account; circulating supply is total minus locked, reserved or unminted allocations. When a big part of the supply is not circulating and has no lock or vesting proof, that supply can be sold into the market later. Charts that show only circulating market cap hide this; compare total supply with what is verifiably locked.",
    "title": "Token Supply vs Circulating Supply: Hidden Inflation Risk | AutoCat",
    "desc": "A token's total supply comes from the mint account; circulating supply is total minus locked, reserved or unminted allocations.",
    "keywords": "solana token total supply mismatch, solana · token safety, why does a mismatch between total supply and circulating supply matter",
    "lede": "The mint's supply is fixed on-chain, but where it sits (wallets, lock contracts, vesting, team addresses) determines whether it can enter the market.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token's total supply comes from the mint account; circulating supply is total minus locked, reserved or unminted allocations."
      },
      {
        "b": "Most common cause.",
        "t": "Market cap from a site using circulating supply is compared with FDV without noticing the gap."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's total supply and mint authority directly."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The mint's supply is fixed on-chain, but where it sits (wallets, lock contracts, vesting, team addresses) determines whether it can enter the market."
        ],
        "code": {
          "lines": [
            "supply = getTokenSupply(mint)  // total from mint",
            "",
            "// find holder breakdown",
            "// unminted? -> mint authority exists",
            "// locked? -> lock account / vesting"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Market cap from a site using circulating supply is compared with FDV without noticing the gap.",
          "Team allocations are assumed locked without checking a lock account.",
          "Mint authority exists and the total supply can grow beyond the displayed number."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's total supply and mint authority directly.",
          "Locate large non-pool holders and check for lock or vesting accounts.",
          "Compare the total supply with the majority of coins held by the team."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a mismatch between total supply and circulating supply matter?",
        "a": "A token's total supply comes from the mint account; circulating supply is total minus locked, reserved or unminted allocations. When a big part of the supply is not circulating and has no lock or vesting proof, that supply can be sold into the market later. Charts that show only circulating market cap hide this; compare total supply with what is verifiably locked."
      },
      {
        "q": "Can supply increase if mint authority is revoked?",
        "a": "No. A revoked mint authority means the total supply cannot grow."
      },
      {
        "q": "What is FDV?",
        "a": "Fully diluted valuation: price times total supply, assuming all tokens circulate."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      }
    ]
  },
  {
    "slug": "solana-token-liquidity-to-market-cap-ratio",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What liquidity-to-market-cap ratio is normal for a Solana token?",
    "shortQ": "Liquidity-to-market-cap is the pool's liquidity divided by market cap (price times supply). Healthy tokens often have a few percent or more; memecoins on launchpads often trade far below 1%, which means the price is supported by very little money and a modest sell can move it a lot. A very low ratio is not automatically a scam but it is an exit-liquidity risk for holders.",
    "title": "Liquidity to Market Cap Ratio: Reading Exit Liquidity | AutoCat",
    "desc": "Liquidity-to-market-cap is the pool's liquidity divided by market cap (price times supply).",
    "keywords": "solana token liquidity to market, solana · token safety, what liquidity-to-market-cap ratio is normal for a solana token",
    "lede": "Market cap is price times supply, while liquidity is the actual money in the pool; the ratio shows how much money stands behind the price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Liquidity-to-market-cap is the pool's liquidity divided by market cap (price times supply)."
      },
      {
        "b": "Most common cause.",
        "t": "A high market cap is read as money in the token; most of it is supply times price."
      },
      {
        "b": "The fix.",
        "t": "Compute the ratio from the token's main pool liquidity and market cap."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Market cap is price times supply, while liquidity is the actual money in the pool; the ratio shows how much money stands behind the price."
        ],
        "code": {
          "lines": [
            "ratio = liquidityUSD / marketCapUSD",
            "// 2% -> $2 of pool per $100 of market cap",
            "// <0.1% -> very thin, small sells move price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A high market cap is read as money in the token; most of it is supply times price.",
          "Liquidity is taken from one small pool while the main pool is elsewhere.",
          "The ratio is computed with FDV for a token with locked supply and misleads."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the ratio from the token's main pool liquidity and market cap.",
          "Compare the ratio with the trade size you plan.",
          "Treat a low ratio as a warning that the price can fall quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "What liquidity-to-market-cap ratio is normal for a Solana token?",
        "a": "Liquidity-to-market-cap is the pool's liquidity divided by market cap (price times supply). Healthy tokens often have a few percent or more; memecoins on launchpads often trade far below 1%, which means the price is supported by very little money and a modest sell can move it a lot. A very low ratio is not automatically a scam but it is an exit-liquidity risk for holders."
      },
      {
        "q": "Is a low ratio always bad?",
        "a": "It means thin exit liquidity; some launches start low and deepen later if volume grows."
      },
      {
        "q": "What ratio do large tokens have?",
        "a": "Liquid large-cap tokens can have a few percent of market cap in liquidity; memecoins usually far less."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-honeypot-token-cannot-sell.html",
        "t": "Why can I buy this token but not sell it — is it a honeypot?",
        "d": "Yes, if the token can be bought but every sell fails or returns almost nothing: a honeypot contract blocks transfers from wallets other…"
      },
      {
        "h": "/qa/solana-honeypot-small-sell-works-large-fails.html",
        "t": "My tiny test sell worked but a larger sell fails — is the token a honeypot?",
        "d": "Not necessarily: on a thin pool a larger sell hits the slippage limit as price impact grows, and a Token-2022 transfer fee or a hook with…"
      }
    ]
  },
  {
    "slug": "solana-freeze-authority-test-buy-sell",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How can I test whether a token can freeze my account after I buy?",
    "shortQ": "Freezing is an issuer power stored on the mint (freeze authority). You cannot force a freeze test, but you can check whether a freeze authority exists and whether it has frozen accounts before; small test buys and sells confirm that transfers currently work. If a mint has an active freeze authority held by a wallet, the issuer can freeze your token account at any time, blocking sells until they thaw it.",
    "title": "Freeze Authority Test: Small Buy and Sell Before a Large Position | AutoCat",
    "desc": "Freezing is an issuer power stored on the mint (freeze authority). You cannot force a freeze test, but you can check whether a freeze authority exists and whether it has frozen accounts before; small…",
    "keywords": "solana freeze authority test buy, solana · token safety, how can i test whether a token can freeze my account after i buy",
    "lede": "The freeze authority calls FreezeAccount to set a token account's state to Frozen; the risk is a capability that exists from the start.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Freezing is an issuer power stored on the mint (freeze authority)."
      },
      {
        "b": "Most common cause.",
        "t": "A successful test sell is taken as proof no freeze can occur."
      },
      {
        "b": "The fix.",
        "t": "Check the mint's freezeAuthority field directly."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The freeze authority calls FreezeAccount to set a token account's state to Frozen; the risk is a capability that exists from the start."
        ],
        "code": {
          "lines": [
            "// mint account",
            "freezeAuthority: <pubkey> | null",
            "",
            "// token account state: initialized | frozen",
            "// test: small buy -> sell succeeds now"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A successful test sell is taken as proof no freeze can occur.",
          "The freeze authority is checked on the token account instead of the mint.",
          "An old freeze authority is null now but was active during the token's history."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the mint's freezeAuthority field directly.",
          "If a freeze authority exists, weigh the risk before a large position.",
          "Watch for attacker-frozen accounts of other holders in recent transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can I test whether a token can freeze my account after I buy?",
        "a": "Freezing is an issuer power stored on the mint (freeze authority). You cannot force a freeze test, but you can check whether a freeze authority exists and whether it has frozen accounts before; small test buys and sells confirm that transfers currently work. If a mint has an active freeze authority held by a wallet, the issuer can freeze your token account at any time, blocking sells until they thaw it."
      },
      {
        "q": "Can freeze authority freeze only some accounts?",
        "a": "Yes. The authority chooses which token accounts to freeze, including yours."
      },
      {
        "q": "If freezeAuthority is null, is the token unfreezable?",
        "a": "Yes. With no freeze authority no account can be set to frozen; Token-2022 pausable or permanent delegate features are separate checks."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-revoke-freeze-authority-steps.html",
        "t": "How do I revoke the freeze authority on my SPL token?",
        "d": "Sign with the current freeze authority: spl-token authorize <MINT> freeze --disable sets the freeze authority to none so nobody can freeze…"
      }
    ]
  },
  {
    "slug": "solana-token-authority-set-null-meaning",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What does it mean when a token authority is set to null?",
    "shortQ": "Setting an authority to null with SetAuthority removes it permanently: null mint authority means no more minting, null freeze authority means no more freezing, and a null metadata update authority makes the metadata immutable. Null is the strongest state for that authority; an authority held by a wallet is a live capability even if the holder is 'the team'.",
    "title": "Token Authority Null: Revoked Mint or Freeze Authority | AutoCat",
    "desc": "Setting an authority to null with SetAuthority removes it permanently: null mint authority means no more minting, null freeze authority means no more freezing, and a null metadata update authority…",
    "keywords": "solana token authority set null, solana · token safety, what does it mean when a token authority is set to null",
    "lede": "Authorities are optional pubkeys in the mint/metadata accounts; SetAuthority with None clears them and the program offers no way to restore.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Setting an authority to null with SetAuthority removes it permanently: null mint authority means no more minting, null freeze authority means no more freezing, and a null metadata update authority makes the metadata immutable."
      },
      {
        "b": "Most common cause.",
        "t": "A null authority is assumed to be restored later by the team; it cannot be."
      },
      {
        "b": "The fix.",
        "t": "Read the authority fields from the mint and metadata accounts via RPC."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Authorities are optional pubkeys in the mint/metadata accounts; SetAuthority with None clears them and the program offers no way to restore."
        ],
        "code": {
          "lines": [
            "// SetAuthority(authorityType, newAuthority: None)",
            "spl-token authorize <MINT> mint <NEW>",
            "// display shows 'Mint authority: none'",
            "",
            "// check via getAccountInfo jsonParsed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A null authority is assumed to be restored later by the team; it cannot be.",
          "The metadata update authority is confused with the mint authority.",
          "The displayed 'none' comes from a wallet cache and is not checked on-chain."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the authority fields from the mint and metadata accounts via RPC.",
          "For your own token, revoke each authority you no longer need and verify null.",
          "Don't treat a null authority as full safety; liquidity and holders matter too."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it mean when a token authority is set to null?",
        "a": "Setting an authority to null with SetAuthority removes it permanently: null mint authority means no more minting, null freeze authority means no more freezing, and a null metadata update authority makes the metadata immutable. Null is the strongest state for that authority; an authority held by a wallet is a live capability even if the holder is 'the team'."
      },
      {
        "q": "Can a null authority be re-enabled?",
        "a": "No. SPL Token and Metaplex provide no instruction to restore a null authority."
      },
      {
        "q": "Which authorities should a memecoin revoke?",
        "a": "Mint and freeze authority are the main ones; liquidity should be burned or locked; metadata should be immutable."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-failed-sell-honeypot-or-slippage.html",
        "t": "Is my failed sell a honeypot or just slippage? How do I read the transaction error?",
        "d": "Open the failed transaction and find meta.err: a slippage or liquidity error from the pool or router program is price movement, not a…"
      }
    ]
  },
  {
    "slug": "solana-delegated-token-approval-risk-scan",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I scan my Solana wallet for risky token approvals?",
    "shortQ": "On Solana an approval (Approve) sets a delegate and a delegated_amount on a token account, letting that delegate transfer up to the amount. Unlike EVM approvals, they live on each token account and expire when used or revoked. Scan your token accounts with getTokenAccountsByOwner jsonParsed and look for a non-null delegate field; revoke with the Revoke instruction or by setting delegated amount to zero.",
    "title": "Solana Token Approvals: Finding Open Delegates and Revoking | AutoCat",
    "desc": "On Solana an approval (Approve) sets a delegate and a delegated_amount on a token account, letting that delegate transfer up to the amount.",
    "keywords": "solana delegated token approval risk, solana · token safety, how do i scan my solana wallet for risky token approvals",
    "lede": "Approvals are per token account fields (delegate and delegated_amount); a delegated spender can move tokens up to that amount.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Solana an approval (Approve) sets a delegate and a delegated_amount on a token account, letting that delegate transfer up to the amount."
      },
      {
        "b": "Most common cause.",
        "t": "Approvals are assumed to be like EVM infinite approvals and the small amounts are ignored."
      },
      {
        "b": "The fix.",
        "t": "List token accounts with getParsedTokenAccountsByOwner and flag any non-null delegate."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Approvals are per token account fields (delegate and delegated_amount); a delegated spender can move tokens up to that amount."
        ],
        "code": {
          "lines": [
            "// jsonParsed token account",
            "info.delegate, info.delegatedAmount",
            "// null / 0 -> no active approval",
            "",
            "// revoke: createRevokeInstruction(tokenAccount, owner)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Approvals are assumed to be like EVM infinite approvals and the small amounts are ignored.",
          "Delegated amounts left open by a swap or a game are not revoked.",
          "The delegate field is read from the mint account instead of the token account."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "List token accounts with getParsedTokenAccountsByOwner and flag any non-null delegate.",
          "Revoke unused approvals with the Revoke instruction signed by the owner.",
          "Use a revoke tool or a small script that checks all token accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I scan my Solana wallet for risky token approvals?",
        "a": "On Solana an approval (Approve) sets a delegate and a delegated_amount on a token account, letting that delegate transfer up to the amount. Unlike EVM approvals, they live on each token account and expire when used or revoked. Scan your token accounts with getTokenAccountsByOwner jsonParsed and look for a non-null delegate field; revoke with the Revoke instruction or by setting delegated amount to zero."
      },
      {
        "q": "Can a delegate exceed the delegated amount?",
        "a": "No. The token program caps delegated transfers at the remaining delegated_amount."
      },
      {
        "q": "Do approvals expire automatically?",
        "a": "No. They persist until used up or revoked; a delegate with zero remaining amount can no longer transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-rug-five-exits-checklist.html",
        "t": "What are the five ways a Solana token can rug, and how do I check each one?",
        "d": "Pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps — read the LP ownership, the mint and freeze…"
      },
      {
        "h": "/qa/solana-revoke-freeze-authority-steps.html",
        "t": "How do I revoke the freeze authority on my SPL token?",
        "d": "Sign with the current freeze authority: spl-token authorize <MINT> freeze --disable sets the freeze authority to none so nobody can freeze…"
      }
    ]
  },
  {
    "slug": "solana-token-account-delegate-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I check who is the delegate on my SPL token account?",
    "shortQ": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using jsonParsed encoding and read info.delegate and info.delegatedAmount; the delegate can transfer up to the remaining amount. A delegate does not change the account owner, and the owner can revoke at any time.",
    "title": "SPL Token Account Delegate: Reading the Field and Amount | AutoCat",
    "desc": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using jsonParsed encoding and read info.delegate and info.delegatedAmount;…",
    "keywords": "solana token account delegate check, solana · token safety, how do i check who is the delegate on my spl token account",
    "lede": "The token account stores delegate (COption<Pubkey>) and delegated_amount (u64) in its 165-byte layout; jsonParsed decodes both.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each SPL token account has an optional delegate pubkey and a delegated_amount number."
      },
      {
        "b": "Most common cause.",
        "t": "The account owner is checked instead of the delegate, missing an active approval."
      },
      {
        "b": "The fix.",
        "t": "Use jsonParsed so delegate and delegatedAmount are decoded."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The token account stores delegate (COption<Pubkey>) and delegated_amount (u64) in its 165-byte layout; jsonParsed decodes both."
        ],
        "code": {
          "lines": [
            "const res = await connection.getParsedAccountInfo(tokenAccount);",
            "const info = res.value.data.parsed.info;",
            "console.log(info.owner, info.delegate, info.delegatedAmount);",
            "// delegate null -> none"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account owner is checked instead of the delegate, missing an active approval.",
          "The delegate is confused with the token program's authority.",
          "delegatedAmount is read as UI tokens instead of base units."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use jsonParsed so delegate and delegatedAmount are decoded.",
          "Compare delegatedAmount to the account amount to see exposure.",
          "Revoke unnecessary delegates with Revoke."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check who is the delegate on my SPL token account?",
        "a": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using jsonParsed encoding and read info.delegate and info.delegatedAmount; the delegate can transfer up to the remaining amount. A delegate does not change the account owner, and the owner can revoke at any time."
      },
      {
        "q": "Can the delegate change the account owner?",
        "a": "No. The delegate can only transfer up to the delegated amount; owner changes need the owner's signature."
      },
      {
        "q": "Does setting a delegate cost anything?",
        "a": "Approve and Revoke are normal token instructions and cost the usual network fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?",
        "d": "A transfer hook is a Token-2022 extension that names a program the token program calls on every transfer; that program can reject the…"
      }
    ]
  },
  {
    "slug": "solana-mint-authority-squads-multisig-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "Is a multisig mint authority safe for a Solana token?",
    "shortQ": "A mint authority held by a multisig (for example a Squads vault PDA) means several keys must approve minting, which is safer than a single wallet for the token's supply. But it is still a live mint authority: if the threshold is 1/3 or the signers are one team's hot wallets, it is close to a single wallet. Check the multisig's threshold, signers and members before treating it as locked.",
    "title": "Multisig Mint Authority: Squads, Threshold and Key Risk | AutoCat",
    "desc": "A mint authority held by a multisig (for example a Squads vault PDA) means several keys must approve minting, which is safer than a single wallet for the token's supply.",
    "keywords": "solana mint authority squads multisig, solana · token safety, is a multisig mint authority safe for a solana token",
    "lede": "A multisig vault is a PDA controlled by the multisig program; minting requires a transaction approved by the threshold of signers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A mint authority held by a multisig (for example a Squads vault PDA) means several keys must approve minting, which is safer than a single wallet for the token's supply."
      },
      {
        "b": "Most common cause.",
        "t": "A multisig authority is treated as renounced when it is still active."
      },
      {
        "b": "The fix.",
        "t": "Identify the authority PDA and the multisig program that owns it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A multisig vault is a PDA controlled by the multisig program; minting requires a transaction approved by the threshold of signers."
        ],
        "code": {
          "lines": [
            "// mint authority = multisig vault PDA",
            "// read multisig account: threshold, keys, members",
            "// e.g. Squads v4 multisig config",
            "",
            "// threshold 1 of 3 -> weak; 3 of 5 with independent keys -> stronger"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A multisig authority is treated as renounced when it is still active.",
          "The multisig threshold is low and one compromised key can mint.",
          "An upgradeable multisig program or an open admin can change the members."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Identify the authority PDA and the multisig program that owns it.",
          "Read the multisig's threshold and signer list.",
          "Treat an active mint authority as inflation risk regardless of the multisig unless it is null."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a multisig mint authority safe for a Solana token?",
        "a": "A mint authority held by a multisig (for example a Squads vault PDA) means several keys must approve minting, which is safer than a single wallet for the token's supply. But it is still a live mint authority: if the threshold is 1/3 or the signers are one team's hot wallets, it is close to a single wallet. Check the multisig's threshold, signers and members before treating it as locked."
      },
      {
        "q": "Can a multisig mint unlimited tokens?",
        "a": "If the signers approve, yes; the token's cap is whatever the mint authority allows."
      },
      {
        "q": "Is a multisig metadata authority safer?",
        "a": "It is safer than one key, but the authority is still active; null is immutable."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-honeypot-small-sell-works-large-fails.html",
        "t": "My tiny test sell worked but a larger sell fails — is the token a honeypot?",
        "d": "Not necessarily: on a thin pool a larger sell hits the slippage limit as price impact grows, and a Token-2022 transfer fee or a hook with…"
      }
    ]
  },
  {
    "slug": "solana-token-holders-concentration-metric",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do I measure token holder concentration on Solana?",
    "shortQ": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets and burn addresses. Call getTokenLargestAccounts on the mint, fetch each owner and classify it (pool vault, exchange, lock, team), then sum the remaining top 10 as a percentage of supply. A high concentration means a few wallets can move the market.",
    "title": "Holder Concentration: Top 10 Excluding Pools and Exchanges | AutoCat",
    "desc": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets and burn addresses.",
    "keywords": "solana token holders concentration metric, solana · token safety, how do i measure token holder concentration on solana",
    "lede": "getTokenLargestAccounts returns the top 20 token accounts; converting to owners requires classifying vaults and programs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets and burn addresses."
      },
      {
        "b": "Most common cause.",
        "t": "The pool's vault is counted as the largest holder and concentration looks terrifying."
      },
      {
        "b": "The fix.",
        "t": "Exclude pool vaults, exchange wallets and burn addresses before summing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "getTokenLargestAccounts returns the top 20 token accounts; converting to owners requires classifying vaults and programs."
        ],
        "code": {
          "lines": [
            "const top = await connection.getTokenLargestAccounts(mint);",
            "// top.value: 20 accounts with address, amount, uiAmount",
            "// fetch account info to get owner; exclude pool vaults/exchanges",
            "top10Pct = sum(top10 amounts) / totalSupply * 100"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The pool's vault is counted as the largest holder and concentration looks terrifying.",
          "Only the top account is examined; a spread of 10 linked wallets is missed.",
          "Dust accounts inflate the holder count and hide the real concentration."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Exclude pool vaults, exchange wallets and burn addresses before summing.",
          "Read each top account's owner and look for linked clusters (Bubblemaps, RugCheck).",
          "Recompute after big transfers and track the trend."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I measure token holder concentration on Solana?",
        "a": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets and burn addresses. Call getTokenLargestAccounts on the mint, fetch each owner and classify it (pool vault, exchange, lock, team), then sum the remaining top 10 as a percentage of supply. A high concentration means a few wallets can move the market."
      },
      {
        "q": "What top-10 share is dangerous?",
        "a": "No absolute number; if the top 10 non-pool wallets hold a large fraction of supply, their combined sell can dominate the price."
      },
      {
        "q": "Why do exchanges appear in the top holders list?",
        "a": "Exchange wallets hold many users' tokens; they are not one seller and should be excluded from concentration."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-revoke-freeze-authority-steps.html",
        "t": "How do I revoke the freeze authority on my SPL token?",
        "d": "Sign with the current freeze authority: spl-token authorize <MINT> freeze --disable sets the freeze authority to none so nobody can freeze…"
      }
    ]
  },
  {
    "slug": "solana-token-simulate-buy-sell-roundtrip",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How can I simulate a buy and sell round trip before trading a Solana token?",
    "shortQ": "Build a small buy transaction and a sell transaction for the same amount, then simulate both with simulateTransaction (sigVerify false, replaceRecentBlockhash true) or on a local fork. Comparing the tokens received on the buy with the SOL returned on the sell shows the round-trip cost (fees, price impact, transfer fee) and reveals a sell path blocked by freeze, hook or pause. Simulation is not a guarantee if the state changes later.",
    "title": "Simulate Buy and Sell Round Trip: Check Fees and Honeypot | AutoCat",
    "desc": "Build a small buy transaction and a sell transaction for the same amount, then simulate both with simulateTransaction (sigVerify false, replaceRecentBlockhash true) or on a local fork.",
    "keywords": "solana token simulate buy sell, solana · token safety, how can i simulate a buy and sell round trip before trading a solana token",
    "lede": "Simulation runs the same program logic against current state, so it surfaces most on-chain restrictions before real funds move.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Build a small buy transaction and a sell transaction for the same amount, then simulate both with simulateTransaction (sigVerify false, replaceRecentBlockhash true) or on a local fork."
      },
      {
        "b": "Most common cause.",
        "t": "Only a buy is simulated; the sell reverts or returns far less."
      },
      {
        "b": "The fix.",
        "t": "Simulate both legs with the same account state and read err and logs."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Simulation runs the same program logic against current state, so it surfaces most on-chain restrictions before real funds move."
        ],
        "code": {
          "lines": [
            "const buySim = await connection.simulateTransaction(buyTx, {sigVerify:false, replaceRecentBlockhash:true});",
            "const sellSim = await connection.simulateTransaction(sellTx, {sigVerify:false, replaceRecentBlockhash:true});",
            "// read logs, unitsConsumed and compute both fees"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only a buy is simulated; the sell reverts or returns far less.",
          "The simulation uses stale state while the pool changed since the quote.",
          "A real small buy/sell is not done when simulation looks fine but a hook depends on the account being a fresh buyer."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate both legs with the same account state and read err and logs.",
          "For extra safety do a tiny real buy and immediately sell it.",
          "Compare the round-trip output with the quoted fees and price impact."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can I simulate a buy and sell round trip before trading a Solana token?",
        "a": "Build a small buy transaction and a sell transaction for the same amount, then simulate both with simulateTransaction (sigVerify false, replaceRecentBlockhash true) or on a local fork. Comparing the tokens received on the buy with the SOL returned on the sell shows the round-trip cost (fees, price impact, transfer fee) and reveals a sell path blocked by freeze, hook or pause. Simulation is not a guarantee if the state changes later."
      },
      {
        "q": "Does simulation cost anything?",
        "a": "No network fee, but it uses RPC compute credits and takes a round trip."
      },
      {
        "q": "Can a simulation succeed and the real transaction fail?",
        "a": "Yes. State can change between simulation and execution, especially on a fresh memecoin."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-simulate-sell-before-buy-token.html",
        "t": "How do I simulate a sell on a Solana token before buying it?",
        "d": "Build a sell transaction for the amount you would hold — through a router quote or the DEX SDK — and run it through simulateTransaction…"
      }
    ]
  },
  {
    "slug": "solana-token-vesting-unlock-dump-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "How do token vesting unlocks create dump risk on Solana?",
    "shortQ": "A vesting or lock account holds team or investor tokens and releases them on a schedule. At each unlock, the recipient can sell; a large unlock relative to daily volume is a dump risk even if the tokens were never in circulation. On Solana vesting often uses Streamflow or a launchpad lock; find those accounts in the holder list and read their release schedule.",
    "title": "Token Vesting Unlock Risk: Streamflow and Team Allocations | AutoCat",
    "desc": "A vesting or lock account holds team or investor tokens and releases them on a schedule. At each unlock, the recipient can sell; a large unlock relative to daily volume is a dump risk even if the…",
    "keywords": "solana token vesting unlock dump, solana · token safety, how do token vesting unlocks create dump risk on solana",
    "lede": "Vesting contracts store a release schedule on-chain; tokens in them are excluded from circulating supply until unlocked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A vesting or lock account holds team or investor tokens and releases them on a schedule."
      },
      {
        "b": "Most common cause.",
        "t": "Circulating supply is used without checking the unlock dates for the team allocation."
      },
      {
        "b": "The fix.",
        "t": "List large holder accounts and identify vesting or lock programs."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Vesting contracts store a release schedule on-chain; tokens in them are excluded from circulating supply until unlocked."
        ],
        "code": {
          "lines": [
            "// lock/vesting account",
            "amount, start, cliff, end, recipient, revocable",
            "",
            "// check: Streamflow / lock program account for the mint"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Circulating supply is used without checking the unlock dates for the team allocation.",
          "Unlocked tokens are assumed to be sold immediately; some teams hold.",
          "The unlock amount is compared with liquidity rather than daily volume."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "List large holder accounts and identify vesting or lock programs.",
          "Read the schedule and mark big unlock dates.",
          "Compare unlock size with daily volume and liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do token vesting unlocks create dump risk on Solana?",
        "a": "A vesting or lock account holds team or investor tokens and releases them on a schedule. At each unlock, the recipient can sell; a large unlock relative to daily volume is a dump risk even if the tokens were never in circulation. On Solana vesting often uses Streamflow or a launchpad lock; find those accounts in the holder list and read their release schedule."
      },
      {
        "q": "Is a locked allocation safe?",
        "a": "Only until it unlocks; the lock schedule and who receives it matter."
      },
      {
        "q": "Can a vesting contract be changed?",
        "a": "Some are revocable or adjustable by the creator; read the account's flags."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-honeypot-small-sell-works-large-fails.html",
        "t": "My tiny test sell worked but a larger sell fails — is the token a honeypot?",
        "d": "Not necessarily: on a thin pool a larger sell hits the slippage limit as price impact grows, and a Token-2022 transfer fee or a hook with…"
      }
    ]
  },
  {
    "slug": "solana-token-rugcheck-vs-simulate-trade",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "Should I trust RugCheck or a live trade simulation more?",
    "shortQ": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check time. A live simulation (or tiny real trade) tests the current program path: whether a sell currently succeeds and what the round trip costs. Use both: RugCheck catches authority flags, the simulation catches sell blocks and fees, and neither can see a future rug.",
    "title": "RugCheck vs Simulation: Static Checks and Live State | AutoCat",
    "desc": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check time.",
    "keywords": "solana token rugcheck vs simulate, solana · token safety, should i trust rugcheck or a live trade simulation more",
    "lede": "Static analysis reads account state; simulation executes the swap path against the same state, so each covers gaps in the other.",
    "short": [
      {
        "b": "The short answer.",
        "t": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check time."
      },
      {
        "b": "Most common cause.",
        "t": "A good RugCheck score is taken as a full safety check and the trade is not simulated."
      },
      {
        "b": "The fix.",
        "t": "Run RugCheck for flags, then simulate the actual trade and check both results."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Static analysis reads account state; simulation executes the swap path against the same state, so each covers gaps in the other."
        ],
        "code": {
          "lines": [
            "1. RugCheck: score, risks, authorities, lpLockedPct, insiders",
            "2. RPC: getAccountInfo mint -> mintAuthority, freezeAuthority, extensions",
            "3. simulateTransaction: buy + sell round trip",
            "4. tiny real buy/sell on mainnet"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A good RugCheck score is taken as a full safety check and the trade is not simulated.",
          "A successful simulation is taken as safety and authorities are ignored.",
          "Both are checked on stale data (older report, old blockhash)."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Run RugCheck for flags, then simulate the actual trade and check both results.",
          "Verify mint and freeze authorities directly from RPC.",
          "Do a small test trade before sizing up."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I trust RugCheck or a live trade simulation more?",
        "a": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check time. A live simulation (or tiny real trade) tests the current program path: whether a sell currently succeeds and what the round trip costs. Use both: RugCheck catches authority flags, the simulation catches sell blocks and fees, and neither can see a future rug."
      },
      {
        "q": "What does simulation miss?",
        "a": "Some restrictions depend on future state (an authority can freeze you later) or on the specific account (a hook can allow small sellers)."
      },
      {
        "q": "Can RugCheck miss a honeypot?",
        "a": "It can if the block depends on dynamic logic in a hook or program rather than a static authority flag."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-simulate-sell-before-buy-token.html",
        "t": "How do I simulate a sell on a Solana token before buying it?",
        "d": "Build a sell transaction for the amount you would hold — through a router quote or the DEX SDK — and run it through simulateTransaction…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      }
    ]
  },
  {
    "slug": "solana-token-immutable-owner-extension-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What is the immutable owner extension on a Token-2022 account?",
    "shortQ": "ImmutableOwner is a Token-2022 account extension that prevents changing the account's owner after creation. It is set automatically on associated token accounts for safety: it stops anyone who gains temporary authority from reassigning the account to another wallet. It is a protective flag, not a risk, and its absence on a non-ATA token account just means the owner can still transfer ownership.",
    "title": "Token-2022 ImmutableOwner: Account Owner Cannot Be Changed | AutoCat",
    "desc": "ImmutableOwner is a Token-2022 account extension that prevents changing the account's owner after creation.",
    "keywords": "solana token immutable owner extension, solana · token safety, what is the immutable owner extension on a token-2022 account",
    "lede": "Token-2022 stores ImmutableOwner as an account extension; the token program rejects SetAuthority(AccountOwner) for accounts that have it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ImmutableOwner is a Token-2022 account extension that prevents changing the account's owner after creation."
      },
      {
        "b": "Most common cause.",
        "t": "ImmutableOwner is flagged as a risk because it is an extension."
      },
      {
        "b": "The fix.",
        "t": "Read account extensions to confirm ImmutableOwner, which is good for ATAs."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Token-2022 stores ImmutableOwner as an account extension; the token program rejects SetAuthority(AccountOwner) for accounts that have it."
        ],
        "code": {
          "lines": [
            "// account extension: ImmutableOwner (no data)",
            "getAccountInfo jsonParsed -> extensions",
            "",
            "// ATA accounts for Token-2022 usually have it by default"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "ImmutableOwner is flagged as a risk because it is an extension.",
          "The extension is looked for on the mint instead of the token account.",
          "The owner is changed via a program path that the extension does not block."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read account extensions to confirm ImmutableOwner, which is good for ATAs.",
          "Check SetAuthority possibilities on non-ATA accounts separately.",
          "Treat other extensions (permanent delegate, transfer fee) as the real risks."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the immutable owner extension on a Token-2022 account?",
        "a": "ImmutableOwner is a Token-2022 account extension that prevents changing the account's owner after creation. It is set automatically on associated token accounts for safety: it stops anyone who gains temporary authority from reassigning the account to another wallet. It is a protective flag, not a risk, and its absence on a non-ATA token account just means the owner can still transfer ownership."
      },
      {
        "q": "Does ImmutableOwner stop transfers?",
        "a": "No. It only prevents changing the account's owner; transfers work as usual."
      },
      {
        "q": "Can ImmutableOwner be added later?",
        "a": "No. Extensions are set at account creation; Token-2022 accounts created as ATAs get it automatically."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-honeypot-small-sell-works-large-fails.html",
        "t": "My tiny test sell worked but a larger sell fails — is the token a honeypot?",
        "d": "Not necessarily: on a thin pool a larger sell hits the slippage limit as price impact grows, and a Token-2022 transfer fee or a hook with…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?",
        "d": "A transfer hook is a Token-2022 extension that names a program the token program calls on every transfer; that program can reject the…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-mint-close-authority-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "What does a Token-2022 mint close authority mean for holders?",
    "shortQ": "The MintCloseAuthority extension on a Token-2022 mint lets its close authority close the mint account when the supply is zero. For holders this matters little while tokens exist, but it means the issuer can reclaim the mint account's rent after burning everything. It is a maintenance feature rather than a direct threat; check it alongside transfer fee, permanent delegate and pausable extensions.",
    "title": "Token-2022 Mint Close Authority: Closing an Empty Mint | AutoCat",
    "desc": "The MintCloseAuthority extension on a Token-2022 mint lets its close authority close the mint account when the supply is zero.",
    "keywords": "solana token 2022 mint close, solana · token safety, what does a token-2022 mint close authority mean for holders",
    "lede": "Token-2022 stores a close authority on the mint; CloseAccount instructions can close the mint only when supply is zero and all token accounts are closed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The MintCloseAuthority extension on a Token-2022 mint lets its close authority close the mint account when the supply is zero."
      },
      {
        "b": "Most common cause.",
        "t": "MintCloseAuthority is treated as the ability to burn holders' tokens."
      },
      {
        "b": "The fix.",
        "t": "Read the mint extensions list for MintCloseAuthority."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Token-2022 stores a close authority on the mint; CloseAccount instructions can close the mint only when supply is zero and all token accounts are closed."
        ],
        "code": {
          "lines": [
            "// mint extension: MintCloseAuthority { closeAuthority }",
            "// can close mint when supply == 0",
            "",
            "// read via getMint / getAccountInfo jsonParsed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "MintCloseAuthority is treated as the ability to burn holders' tokens.",
          "The close authority is confused with the mint authority.",
          "Token-2022 extensions are not checked at all on a Token-2022 mint."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint extensions list for MintCloseAuthority.",
          "Understand it only acts when supply is zero.",
          "Focus risk review on permanent delegate, transfer hook, transfer fee and pausable."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Token-2022 mint close authority mean for holders?",
        "a": "The MintCloseAuthority extension on a Token-2022 mint lets its close authority close the mint account when the supply is zero. For holders this matters little while tokens exist, but it means the issuer can reclaim the mint account's rent after burning everything. It is a maintenance feature rather than a direct threat; check it alongside transfer fee, permanent delegate and pausable extensions."
      },
      {
        "q": "Can the mint close while I hold tokens?",
        "a": "No. The token program requires zero supply and zero token accounts before closing the mint."
      },
      {
        "q": "Who would use MintCloseAuthority?",
        "a": "Issuers that want to clean up an empty mint and reclaim its rent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-copy-ticker-fake-mint-address-check.html",
        "t": "A Solana token uses the same name and ticker as a real one — how do I tell which mint is real?",
        "d": "Compare the mint address character by character with the one the project publishes on its own site or channels; the real token usually also…"
      },
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "What happens when a Solana token keeps its freeze authority enabled?",
        "d": "A live freeze authority, and what it can do"
      }
    ]
  },
  {
    "slug": "solana-token-mint-to-top-holder-inflation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Token Safety",
    "question": "Can a token with an active mint authority inflate into one wallet?",
    "shortQ": "If the mint authority is still active (not null), whoever holds it can mint new tokens to any token account, including their own, and sell into the pool. Even if the top wallet holds only a few percent now, an active mint authority means the supply can grow and dilute holders at any time. Check the mint authority is null (or understand who controls a program/multisig authority).",
    "title": "Active Mint Authority Risk: Minting Straight to a Holder | AutoCat",
    "desc": "If the mint authority is still active (not null), whoever holds it can mint new tokens to any token account, including their own, and sell into the pool.",
    "keywords": "solana token mint to top, solana · token safety, can a token with an active mint authority inflate into one wallet",
    "lede": "MintTo increases the supply and credits the destination token account; there is no cap unless the program enforcing it has one.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If the mint authority is still active (not null), whoever holds it can mint new tokens to any token account, including their own, and sell into the pool."
      },
      {
        "b": "Most common cause.",
        "t": "The current top-holder list is trusted while an active mint authority can rewrite the distribution."
      },
      {
        "b": "The fix.",
        "t": "Check mintAuthority directly on the mint account."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "MintTo increases the supply and credits the destination token account; there is no cap unless the program enforcing it has one."
        ],
        "code": {
          "lines": [
            "// mint",
            "mintAuthority: <pubkey> | null",
            "supply: <u64>",
            "",
            "// if mintAuthority != null -> supply can increase"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The current top-holder list is trusted while an active mint authority can rewrite the distribution.",
          "A program-controlled mint authority is assumed to have a cap without checking the program.",
          "The mint authority was revoked after the check and the old report is used."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check mintAuthority directly on the mint account.",
          "If active, identify the controller (wallet, multisig, program) and any cap.",
          "For your own token, revoke it when supply should be fixed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a token with an active mint authority inflate into one wallet?",
        "a": "If the mint authority is still active (not null), whoever holds it can mint new tokens to any token account, including their own, and sell into the pool. Even if the top wallet holds only a few percent now, an active mint authority means the supply can grow and dilute holders at any time. Check the mint authority is null (or understand who controls a program/multisig authority)."
      },
      {
        "q": "Can minting dilute my share?",
        "a": "Yes. The percentage of supply you hold falls as total supply grows, and the new tokens can be sold on you."
      },
      {
        "q": "Does revoking mint authority stop the token being sold?",
        "a": "No. Revoking it only fixes the total supply; holders, insiders and the team can still sell the tokens they already own."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-freeze-authority-warning.html",
        "t": "What does the “freeze authority is active” warning mean when buying a Solana token?",
        "d": "The issuer can freeze your token account and stop you selling, so the token is a honeypot risk"
      },
      {
        "h": "/qa/crypto-scam-honeypot-token-cannot-sell.html",
        "t": "Why can I buy this token but not sell it — is it a honeypot?",
        "d": "Yes, if the token can be bought but every sell fails or returns almost nothing: a honeypot contract blocks transfers from wallets other…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-slippage-setting-percent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "What slippage should I set for a Solana memecoin trade?",
    "shortQ": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number. Volatile launches often need 1-5% to fill; 20-50% tolerance invites sandwich attacks and accepts terrible fills. Start tight and raise only if the quote is fresh and the pool is deep enough; for thin pools split the trade instead of raising slippage.",
    "title": "Memecoin Slippage: Tight Enough to Block Sandwich Loss | AutoCat",
    "desc": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number.",
    "keywords": "solana memecoin slippage setting percent, solana · meme trading, what slippage should i set for a solana memecoin trade",
    "lede": "Slippage sets the minimum output in the instruction; the pool price can move between quote and execution by fees plus other trades.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number."
      },
      {
        "b": "Most common cause.",
        "t": "A 25% slippage setting is left on and the trade fills at a far lower price."
      },
      {
        "b": "The fix.",
        "t": "Re-quote right before sending and set slippage slightly above the expected impact plus fee."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Slippage sets the minimum output in the instruction; the pool price can move between quote and execution by fees plus other trades."
        ],
        "code": {
          "lines": [
            "// minOut = quote * (10000 - slippageBps) / 10000",
            "// 0.5% = 50 bps, 3% = 300 bps",
            "// quote fresh (seconds) and set just above expected impact + fee"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 25% slippage setting is left on and the trade fills at a far lower price.",
          "Slippage is raised to make a failing transaction pass while the real cause is a stale quote.",
          "The quote is minutes old and the slippage is not compensated by re-quoting."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Re-quote right before sending and set slippage slightly above the expected impact plus fee.",
          "Use smaller trades or split orders in thin pools.",
          "Show the minimum received in the confirmation screen."
        ]
      }
    ],
    "faq": [
      {
        "q": "What slippage should I set for a Solana memecoin trade?",
        "a": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number. Volatile launches often need 1-5% to fill; 20-50% tolerance invites sandwich attacks and accepts terrible fills. Start tight and raise only if the quote is fresh and the pool is deep enough; for thin pools split the trade instead of raising slippage."
      },
      {
        "q": "Why did the transaction fail with a tight slippage?",
        "a": "The price moved beyond the tolerance or another trade landed first; re-quote or wait for calm."
      },
      {
        "q": "Can slippage be set below 0.1%?",
        "a": "Yes, but any pool movement causes a revert, so it usually fails on active memecoins."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-jupiter-price-impact-too-high.html",
        "t": "What does 'price impact too high' mean in Jupiter, and should I still swap?",
        "d": "Price impact is how much your own order moves the pool price: a big number means the pool is too thin for your trade size, so you are…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-priority-fee-setting-trade",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How do I choose a priority fee for a memecoin trade on Solana?",
    "shortQ": "Priority fee on Solana is set with setComputeUnitPrice in micro-lamports per compute unit and multiplies the compute unit limit. For a memecoin trade, use the fee estimate from your wallet or a recent prioritization fee query, set the compute limit from simulation, and raise the price only during congestion or when racing for a slot. A high fee gets the transaction in sooner but does not change the price it fills at.",
    "title": "Memecoin Priority Fee: setComputeUnitPrice and Trade Speed | AutoCat",
    "desc": "Priority fee on Solana is set with setComputeUnitPrice in micro-lamports per compute unit and multiplies the compute unit limit.",
    "keywords": "solana memecoin priority fee setting, solana · meme trading, how do i choose a priority fee for a memecoin trade on solana",
    "lede": "Validators prioritize transactions by fee per compute unit; the priority fee is charged on the limit regardless of the CU used.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Priority fee on Solana is set with setComputeUnitPrice in micro-lamports per compute unit and multiplies the compute unit limit."
      },
      {
        "b": "Most common cause.",
        "t": "The price is raised while the limit stays huge, paying for unused compute."
      },
      {
        "b": "The fix.",
        "t": "Set the limit from a simulation and the price from recent fee data or a wallet's auto setting."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Validators prioritize transactions by fee per compute unit; the priority fee is charged on the limit regardless of the CU used."
        ],
        "code": {
          "lines": [
            "ComputeBudgetProgram.setComputeUnitLimit({ units: unitsConsumed * 1.2 })",
            "ComputeBudgetProgram.setComputeUnitPrice({ microLamports: price })",
            "// fee = ceil(price * limit / 1_000_000) lamports"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The price is raised while the limit stays huge, paying for unused compute.",
          "A huge priority fee is paid on every trade when the network is calm.",
          "The fee is set in lamports instead of micro-lamports."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the limit from a simulation and the price from recent fee data or a wallet's auto setting.",
          "Raise price only for urgent trades; use Jito tips for bundle inclusion.",
          "Cap fees in the UI and show the estimated lamports."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I choose a priority fee for a memecoin trade on Solana?",
        "a": "Priority fee on Solana is set with setComputeUnitPrice in micro-lamports per compute unit and multiplies the compute unit limit. For a memecoin trade, use the fee estimate from your wallet or a recent prioritization fee query, set the compute limit from simulation, and raise the price only during congestion or when racing for a slot. A high fee gets the transaction in sooner but does not change the price it fills at."
      },
      {
        "q": "Does a higher priority fee get a better price?",
        "a": "No. The priority fee only improves the chance the transaction lands sooner; the swap rate comes from the pool and your slippage setting."
      },
      {
        "q": "Is the priority fee charged if the swap fails?",
        "a": "Yes. The fee payer is charged the base fee and the priority fee for the compute unit limit even when the program instruction reverts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "What is a same-slot buy and sell, and what does it say about a Solana token?",
        "d": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two…"
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-jito-tip-snipe",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How does a Jito tip help when sniping a Solana memecoin launch?",
    "shortQ": "A Jito tip is a SOL transfer to one of Jito's tip accounts inside a bundle. For a launch snipe, the searcher creates a bundle containing your buy (and possibly the create or a tip transaction); the highest-tip bundle for the slot wins inclusion. A tip helps landing in a specific slot, but you are still competing with other bundles, and the buy price follows the bonding curve regardless of the tip.",
    "title": "Jito Tip Snipe: Bundle Inclusion for Launch Buys | AutoCat",
    "desc": "A Jito tip is a SOL transfer to one of Jito's tip accounts inside a bundle. For a launch snipe, the searcher creates a bundle containing your buy (and possibly the create or a tip transaction); the…",
    "keywords": "solana memecoin jito tip snipe, solana · meme trading, how does a jito tip help when sniping a solana memecoin launch",
    "lede": "Jito validators run an auction for the slot; searchers/bundlers bid a tip to get their bundle into the leader's block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Jito tip is a SOL transfer to one of Jito's tip accounts inside a bundle."
      },
      {
        "b": "Most common cause.",
        "t": "The tip is sent with a normal sendTransaction and gives no bundle priority."
      },
      {
        "b": "The fix.",
        "t": "Fetch current tip accounts and recent tip levels, then include the tip transfer inside the bundle."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Jito validators run an auction for the slot; searchers/bundlers bid a tip to get their bundle into the leader's block."
        ],
        "code": {
          "lines": [
            "bundle = [buyTx(with tip transfer), ...]",
            "// tip transfer: SystemProgram.transfer to a Jito tip account",
            "// send via block engine sendBundle"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tip is sent with a normal sendTransaction and gives no bundle priority.",
          "The tip is larger than the trade's potential gain.",
          "The bundle contains a stale blockhash and fails validation."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch current tip accounts and recent tip levels, then include the tip transfer inside the bundle.",
          "Simulate the buy and cap the tip relative to the expected edge.",
          "Check bundle status and resubmit in the next slot with a fresh blockhash if dropped."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Jito tip help when sniping a Solana memecoin launch?",
        "a": "A Jito tip is a SOL transfer to one of Jito's tip accounts inside a bundle. For a launch snipe, the searcher creates a bundle containing your buy (and possibly the create or a tip transaction); the highest-tip bundle for the slot wins inclusion. A tip helps landing in a specific slot, but you are still competing with other bundles, and the buy price follows the bonding curve regardless of the tip."
      },
      {
        "q": "Is a Jito tip the same as priority fee?",
        "a": "No. Priority fee is the cluster fee market; the Jito tip pays the block builder for bundle inclusion."
      },
      {
        "q": "Can a Jito bundle fail partially?",
        "a": "No. Jito bundles are atomic: every transaction in the bundle lands together in the same slot, or none of them land at all."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sell-large-position-without-price-impact.html",
        "t": "How do I sell a large Solana token position without crashing the price?",
        "d": "Split the position into tranches that each stay under the pool's impact limit — one or two percent of the token-side reserve — and sell…"
      },
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-fee-route-compare",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How do I compare swap fees across routes for a memecoin?",
    "shortQ": "The cost of a memecoin swap has three parts: pool/route fee (the LP/protocol fee per hop, for example 0.25% or 1% on launchpads), price impact (pool depth), and network fee (base fee plus priority fee). Compare routes by the final output quote (which includes fee and impact) rather than by headline fee alone; a direct launchpad trade at 1% can be cheaper than routing through three pools at 0.25% each with slippage.",
    "title": "Memecoin Route Fees: Pool Fee, Price Impact and Network Cost | AutoCat",
    "desc": "The cost of a memecoin swap has three parts: pool/route fee (the LP/protocol fee per hop, for example 0.25% or 1% on launchpads), price impact (pool depth), and network fee (base fee plus priority…",
    "keywords": "solana memecoin fee route compare, solana · meme trading, how do i compare swap fees across routes for a memecoin",
    "lede": "Routers choose paths by net output; aggregators like Jupiter optimize the quote, while a direct bonding-curve trade may avoid hop fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The cost of a memecoin swap has three parts: pool/route fee (the LP/protocol fee per hop, for example 0.25% or 1% on launchpads), price impact (pool depth), and network fee (base fee plus priority fee)."
      },
      {
        "b": "Most common cause.",
        "t": "The lowest headline fee pool is chosen even though its price impact is higher."
      },
      {
        "b": "The fix.",
        "t": "Compare the actual output amount from simultaneous quotes."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Routers choose paths by net output; aggregators like Jupiter optimize the quote, while a direct bonding-curve trade may avoid hop fees."
        ],
        "code": {
          "lines": [
            "// cost = quote_in - quote_out (in USD) + network fee",
            "// route leg fees: routePlan[].swapInfo.feeAmount",
            "// launchpad fee: bonding curve fee bps"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The lowest headline fee pool is chosen even though its price impact is higher.",
          "The network fee and priority fee are left out of the comparison.",
          "A single-hop quote is compared with a multi-hop quote at different times."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the actual output amount from simultaneous quotes.",
          "Include priority fee and compute cost in the total.",
          "For launchpad tokens, compare the curve trade with the DEX pool trade after migration."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I compare swap fees across routes for a memecoin?",
        "a": "The cost of a memecoin swap has three parts: pool/route fee (the LP/protocol fee per hop, for example 0.25% or 1% on launchpads), price impact (pool depth), and network fee (base fee plus priority fee). Compare routes by the final output quote (which includes fee and impact) rather than by headline fee alone; a direct launchpad trade at 1% can be cheaper than routing through three pools at 0.25% each with slippage."
      },
      {
        "q": "Is a higher fee pool always worse?",
        "a": "No. A higher fee pool can be deeper and give less total loss for a large trade."
      },
      {
        "q": "Do aggregators always find the cheapest route?",
        "a": "They optimize the quote over supported pools, but direct launchpad trades and very new pools may be missing from their route."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sell-large-position-without-price-impact.html",
        "t": "How do I sell a large Solana token position without crashing the price?",
        "d": "Split the position into tranches that each stay under the pool's impact limit — one or two percent of the token-side reserve — and sell…"
      },
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-round-trip-tax-cost",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "What is the real cost of a memecoin round trip (buy then sell)?",
    "shortQ": "A round trip (buy then sell) costs both legs' pool fees, price impact twice, the network fee on both transactions (base plus priority), any transfer fee or tax, and any Jito tip. On a memecoin with a 1% launchpad fee and 1% price impact, a flat round trip already loses roughly 4% plus network costs, before price moves. Compute it with quotes for both legs and token balance changes.",
    "title": "Memecoin Round Trip Cost: Pool Fees, Impact, Priority, Tips | AutoCat",
    "desc": "A round trip (buy then sell) costs both legs' pool fees, price impact twice, the network fee on both transactions (base plus priority), any transfer fee or tax, and any Jito tip.",
    "keywords": "solana memecoin round trip tax, solana · meme trading, what is the real cost of a memecoin round trip (buy then sell)",
    "lede": "Each leg pays its own fee and moves the pool price; the sum is the cost you must overcome before profit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A round trip (buy then sell) costs both legs' pool fees, price impact twice, the network fee on both transactions (base plus priority), any transfer fee or tax, and any Jito tip."
      },
      {
        "b": "Most common cause.",
        "t": "Only the buy fee is considered and the sell leg's cost is forgotten."
      },
      {
        "b": "The fix.",
        "t": "Quote both legs and compare tokens in vs SOL out."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Each leg pays its own fee and moves the pool price; the sum is the cost you must overcome before profit."
        ],
        "code": {
          "lines": [
            "roundTripCost ~ feeBuy + feeSell + impactBuy + impactSell + fees + tip",
            "// fees 1% each leg + 1% impact each leg -> ~4%+",
            "",
            "// check: buy output tokens, then quote selling them back"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the buy fee is considered and the sell leg's cost is forgotten.",
          "Price impact is estimated as zero for small trades and the cost looks tiny.",
          "Transfer fee or tax on the token is not included in the round trip."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote both legs and compare tokens in vs SOL out.",
          "Add network fees and priority/tips from both transactions.",
          "Aim for an edge larger than the total round-trip cost."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the real cost of a memecoin round trip (buy then sell)?",
        "a": "A round trip (buy then sell) costs both legs' pool fees, price impact twice, the network fee on both transactions (base plus priority), any transfer fee or tax, and any Jito tip. On a memecoin with a 1% launchpad fee and 1% price impact, a flat round trip already loses roughly 4% plus network costs, before price moves. Compute it with quotes for both legs and token balance changes."
      },
      {
        "q": "Does the pool fee go to LPs?",
        "a": "Yes for the LP share; the protocol takes its portion. For you it is a cost."
      },
      {
        "q": "Why is the round trip larger than 2x the fee?",
        "a": "Price impact, transfer fees and network fees stack on top of the swap fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      },
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-price-difference-wallets",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Why does the same memecoin show different prices in different wallets?",
    "shortQ": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price impact for your size. A wallet showing the bonding curve price, another a Raydium pool, and a third a cached DexScreener number could all be 'right' for different venues. Compare the actual quote (including output amount) from the place you will send the order.",
    "title": "Memecoin Price Differences Across Wallets and Apps | AutoCat",
    "desc": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price impact for your size.",
    "keywords": "solana memecoin price difference wallets, solana · meme trading, why does the same memecoin show different prices in different wallets",
    "lede": "Price display is a quote, not a single global number; on-chain pools and launchpad curves are separate markets with their own reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price impact for your size."
      },
      {
        "b": "Most common cause.",
        "t": "The cheapest displayed price is taken without checking output for your trade size."
      },
      {
        "b": "The fix.",
        "t": "Compare the quote output amount for the exact size you plan to trade."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Price display is a quote, not a single global number; on-chain pools and launchpad curves are separate markets with their own reserves."
        ],
        "code": {
          "lines": [
            "// each venue: pool reserves -> price for your size",
            "// launchpad curve: virtual reserves",
            "// aggregator: route with fees",
            "",
            "// compare quoteOut, not headline price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The cheapest displayed price is taken without checking output for your trade size.",
          "The quote is from a run at a different timestamp than the wallet's price.",
          "A fake token with the same ticker is shown."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the quote output amount for the exact size you plan to trade.",
          "Check the mint address shown by each app is the same.",
          "Use the venue where you will actually execute as the price source."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the same memecoin show different prices in different wallets?",
        "a": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price impact for your size. A wallet showing the bonding curve price, another a Raydium pool, and a third a cached DexScreener number could all be 'right' for different venues. Compare the actual quote (including output amount) from the place you will send the order."
      },
      {
        "q": "Which price is the real one?",
        "a": "The execution price of your confirmed trade on the pool/curve where it lands."
      },
      {
        "q": "Why is the wallet price different from DexScreener?",
        "a": "DexScreener aggregates pairs and lags; wallets quote directly for a specific route."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-limit-order-no-trigger",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Why didn't my Jupiter limit order on a memecoin trigger?",
    "shortQ": "A limit order triggers only when the market price crosses its target price. For a memecoin, that fails most often because the target price was computed with the wrong decimals (making it unreachable), the order expired before the price moved, the price only touched briefly between keeper checks, or the order was placed on a mint with no route. Check the order's making/taking amounts and the current market price in the same units.",
    "title": "Memecoin Limit Order Not Triggering: Price, Decimals, Expiry | AutoCat",
    "desc": "A limit order triggers only when the market price crosses its target price. For a memecoin, that fails most often because the target price was computed with the wrong decimals (making it…",
    "keywords": "solana memecoin limit order no, solana · meme trading, why didn't my jupiter limit order on a memecoin trigger",
    "lede": "Keepers watch the order book and fill the order when the market price meets the ratio of takingAmount to makingAmount; if the ratio is off by 10^decimals, the trigger never fires.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A limit order triggers only when the market price crosses its target price."
      },
      {
        "b": "Most common cause.",
        "t": "makingAmount and takingAmount are in base units and the UI target price is entered in whole tokens."
      },
      {
        "b": "The fix.",
        "t": "Recalculate the taking amount for the target price with each mint's decimals."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Keepers watch the order book and fill the order when the market price meets the ratio of takingAmount to makingAmount; if the ratio is off by 10^decimals, the trigger never fires."
        ],
        "code": {
          "lines": [
            "// target price = takingAmount / makingAmount (adjusted for decimals)",
            "// check order state: expired, cancelled, filled amount",
            "",
            "// current price from a quote in the same units"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "makingAmount and takingAmount are in base units and the UI target price is entered in whole tokens.",
          "The order expired before the price reached the target.",
          "A thin memecoin price briefly crossed but no fill happened before it moved back."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Recalculate the taking amount for the target price with each mint's decimals.",
          "Extend or recreate the order before expiry, and check its status.",
          "For illiquid tokens use a DCA or manual limit with slippage rather than a resting order."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why didn't my Jupiter limit order on a memecoin trigger?",
        "a": "A limit order triggers only when the market price crosses its target price. For a memecoin, that fails most often because the target price was computed with the wrong decimals (making it unreachable), the order expired before the price moved, the price only touched briefly between keeper checks, or the order was placed on a mint with no route. Check the order's making/taking amounts and the current market price in the same units."
      },
      {
        "q": "Do limit orders pay fees when resting?",
        "a": "Creating and cancelling cost network fees; the fill pays swap and network fees when it executes."
      },
      {
        "q": "Can a keeper fill at a worse price?",
        "a": "The order's taking amount is the limit; a fill should satisfy that ratio."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "What is a same-slot buy and sell, and what does it say about a Solana token?",
        "d": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two…"
      },
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-dca-memecoin",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Does DCA work for a new memecoin on Solana?",
    "shortQ": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA. On a memecoin it only works while the token trades and has a route; a new launch on a bonding curve that is not supported by the router cannot be DCA'd until it migrates to a DEX. DCA smooths entry but does not remove the risk that the token falls between fills or that liquidity disappears.",
    "title": "Memecoin DCA: Averaging Into a Volatile Launch Token | AutoCat",
    "desc": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA.",
    "keywords": "solana memecoin dca memecoin, solana · meme trading, does dca work for a new memecoin on solana",
    "lede": "A DCA order holds your quote tokens in a vault and swaps a fraction per interval through aggregator routes; it needs an AMM pool with liquidity for every fill.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA."
      },
      {
        "b": "Most common cause.",
        "t": "The DCA is expected to fill on the curve before migration; the router has no route there."
      },
      {
        "b": "The fix.",
        "t": "Check the token has a routed pool (or wait for migration) before creating DCA."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A DCA order holds your quote tokens in a vault and swaps a fraction per interval through aggregator routes; it needs an AMM pool with liquidity for every fill."
        ],
        "code": {
          "lines": [
            "// DCA order: inAmount, numberOfOrders, interval",
            "// each fill -> swap through Jupiter routes",
            "",
            "// launchpad curve tokens: wait for migration to a DEX pool"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The DCA is expected to fill on the curve before migration; the router has no route there.",
          "The token migrates mid-DCA and the price jumps, changing the average.",
          "The DCA is left running while the token's liquidity is removed."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token has a routed pool (or wait for migration) before creating DCA.",
          "Set a small number of orders and monitor the mast and the token's liquidity.",
          "Cancel the order if authorities or liquidity change."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does DCA work for a new memecoin on Solana?",
        "a": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA. On a memecoin it only works while the token trades and has a route; a new launch on a bonding curve that is not supported by the router cannot be DCA'd until it migrates to a DEX. DCA smooths entry but does not remove the risk that the token falls between fills or that liquidity disappears."
      },
      {
        "q": "Is DCA a low-risk strategy?",
        "a": "No. It only spreads purchases over time; the token can still lose most of its value."
      },
      {
        "q": "Can I cancel a DCA order?",
        "a": "Yes; cancelling returns the unspent input and the vault rent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for a…"
      },
      {
        "h": "/qa/solana-round-trip-swap-cost-thin-pool.html",
        "t": "Why does a buy-then-sell round trip on a thin Solana pool lose so much?",
        "d": "A round trip pays the pool fee twice and pays the price movement that happens while you hold — most of your own price impact reverses when…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-buy-tax-token",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How do I know if a memecoin has a buy or sell tax?",
    "shortQ": "On Solana, a token-level tax comes from the Token-2022 TransferFee extension (a few native tokens use it); classic SPL tokens like pump.fun tokens have no built-in transfer tax. A 'tax' on a memecoin can also be enforced by a custom program, a transfer hook, or a router fee on a specific app. Check the mint's extensions and test a small buy and sell to see what actually arrives.",
    "title": "Memecoin Buy/Sell Tax: Token-2022 Transfer Fee vs Router Tax | AutoCat",
    "desc": "On Solana, a token-level tax comes from the Token-2022 TransferFee extension (a few native tokens use it); classic SPL tokens like pump.fun tokens have no built-in transfer tax.",
    "keywords": "solana memecoin buy tax token, solana · meme trading, how do i know if a memecoin has a buy or sell tax",
    "lede": "A transfer fee is deducted by the token program on each transfer; a hook program can reject or redirect transfers; app fees are charged by the swap program.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Solana, a token-level tax comes from the Token-2022 TransferFee extension (a few native tokens use it); classic SPL tokens like pump.fun tokens have no built-in transfer tax."
      },
      {
        "b": "Most common cause.",
        "t": "A shown 'tax' is actually the swap fee and price impact from the router."
      },
      {
        "b": "The fix.",
        "t": "Read the mint's extensions and its token program id."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A transfer fee is deducted by the token program on each transfer; a hook program can reject or redirect transfers; app fees are charged by the swap program."
        ],
        "code": {
          "lines": [
            "// mint extensions",
            "Token-2022 TransferFeeConfig: feeBps, maxFee",
            "// classic SPL mint: no transfer fee possible",
            "",
            "// test: buy small -> sell small -> compare"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A shown 'tax' is actually the swap fee and price impact from the router.",
          "The token is classic SPL, so a claimed 5% tax cannot be in the token itself.",
          "The sell is blocked rather than taxed by a transfer hook."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mint's extensions and its token program id.",
          "Compare expected output with the actual tokens received on a small trade.",
          "Inspect the swap route and any transfer hook program."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I know if a memecoin has a buy or sell tax?",
        "a": "On Solana, a token-level tax comes from the Token-2022 TransferFee extension (a few native tokens use it); classic SPL tokens like pump.fun tokens have no built-in transfer tax. A 'tax' on a memecoin can also be enforced by a custom program, a transfer hook, or a router fee on a specific app. Check the mint's extensions and test a small buy and sell to see what actually arrives."
      },
      {
        "q": "Can a classic SPL token charge a transfer fee?",
        "a": "No. Transfer fees exist only in Token-2022's TransferFee extension; classic SPL Token has no such feature."
      },
      {
        "q": "Can a tax change later?",
        "a": "A Token-2022 transfer fee can be updated by its authority until revoked; a hook program's behavior can be changed by its authority."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-cant-sell-token-no-liquidity.html",
        "t": "Why can't I sell a Solana token even though the chart shows a price?",
        "d": "A chart price is the last trade, not a promise of a buyer: a token can be unsellable because the pool has almost no liquidity, the mint has…"
      },
      {
        "h": "/qa/solana-jupiter-slippage-setting-memecoin.html",
        "t": "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
        "d": "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-sell-into-bonding-curve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "What happens when everyone sells into a bonding curve?",
    "shortQ": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price. As holders sell, the virtual SOL and virtual token reserves move back toward the starting point and the price falls; the curve can pay out only the real SOL that buyers put in, minus fees. A rush of sells drives the price sharply down and later sellers get much less, and there is no separate liquidity provider to absorb it.",
    "title": "Selling Into a Bonding Curve: Reserve Limits and Price Floor | AutoCat",
    "desc": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price.",
    "keywords": "solana memecoin sell into bonding, solana · meme trading, what happens when everyone sells into a bonding curve",
    "lede": "The curve holds the SOL paid by buyers in real reserves; sells withdraw from that pool along the same formula used for buys.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price."
      },
      {
        "b": "Most common cause.",
        "t": "The curve is assumed to have locked liquidity like a DEX pool; it is the buyers' SOL minus fees."
      },
      {
        "b": "The fix.",
        "t": "Read the curve's realSolReserves to see how much SOL is available to sellers."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "The curve holds the SOL paid by buyers in real reserves; sells withdraw from that pool along the same formula used for buys."
        ],
        "code": {
          "lines": [
            "// reserves after buys",
            "realSolReserves = SOL paid by buyers (minus fees)",
            "sell -> curve pays realSolReserves at curve price",
            "price falls as virtualTokenReserves rises"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The curve is assumed to have locked liquidity like a DEX pool; it is the buyers' SOL minus fees.",
          "The first sellers get good prices and the last sellers get very little.",
          "Fees are left out when computing how much SOL the curve can pay."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the curve's realSolReserves to see how much SOL is available to sellers.",
          "Track the virtual reserves to estimate the price after a large sell.",
          "Sell before the reserve is drained rather than joining the rush."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when everyone sells into a bonding curve?",
        "a": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price. As holders sell, the virtual SOL and virtual token reserves move back toward the starting point and the price falls; the curve can pay out only the real SOL that buyers put in, minus fees. A rush of sells drives the price sharply down and later sellers get much less, and there is no separate liquidity provider to absorb it."
      },
      {
        "q": "Is the curve price the same as the market price?",
        "a": "Yes on the curve while it trades; after migration the price comes from the DEX pool."
      },
      {
        "q": "Can the curve run out of SOL?",
        "a": "The real SOL reserve is finite; selling near the start removes most of the SOL and the price collapses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-snipe-first-block-slippage",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Why do launch snipes often fail with slippage errors?",
    "shortQ": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction landing. If your maxSolCost or minOut was set from the creation price, the buy reverts with a slippage error (or the launchpad's slippage code 6002/6003) while another bot's buy took the tokens. Snipers either widen slippage slightly, use a bundle with create and buy, or simulate against the latest state.",
    "title": "Launch Snipe Slippage: First-Block Price Moves and Deadline | AutoCat",
    "desc": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction landing.",
    "keywords": "solana memecoin snipe first block, solana · meme trading, why do launch snipes often fail with slippage errors",
    "lede": "The bonding curve or pool price is a function of reserves changed by every buy; in the first slot dozens of buys move the curve before your transaction executes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction landing."
      },
      {
        "b": "Most common cause.",
        "t": "The quote is from the curve's initial state while several buys landed first."
      },
      {
        "b": "The fix.",
        "t": "For a launch, set maxSolCost from a simulation against the freshest state or include the buy in the same bundle as the create."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The bonding curve or pool price is a function of reserves changed by every buy; in the first slot dozens of buys move the curve before your transaction executes."
        ],
        "code": {
          "lines": [
            "// buy with maxSolCost from stale quote -> fails",
            "// error: slippage exceeded (e.g. 6002/6003 on pump.fun)",
            "",
            "// bundle create + buy at the same slot, or refresh state and retry"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quote is from the curve's initial state while several buys landed first.",
          "Slippage is widened enormously and the buy pays a bad price.",
          "The transaction is sent again with the same blockhash after the curve moved."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For a launch, set maxSolCost from a simulation against the freshest state or include the buy in the same bundle as the create.",
          "Use modest slippage and resubmit with a fresh blockhash if it fails.",
          "Cap the total SOL you are willing to spend before trying."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do launch snipes often fail with slippage errors?",
        "a": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction landing. If your maxSolCost or minOut was set from the creation price, the buy reverts with a slippage error (or the launchpad's slippage code 6002/6003) while another bot's buy took the tokens. Snipers either widen slippage slightly, use a bundle with create and buy, or simulate against the latest state."
      },
      {
        "q": "What are pump.fun errors 6002 and 6003?",
        "a": "They are the program's slippage errors for a buy whose SOL cost exceeded maxSolCost or a sell whose output fell below minSolOutput."
      },
      {
        "q": "Do Jito bundles guarantee a snipe?",
        "a": "No. They guarantee atomicity and ordering within your bundle, but other bundles for the same slot compete on tip."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      },
      {
        "h": "/qa/solana-cant-sell-token-no-liquidity.html",
        "t": "Why can't I sell a Solana token even though the chart shows a price?",
        "d": "A chart price is the last trade, not a promise of a buyer: a token can be unsellable because the pool has almost no liquidity, the mint has…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-liquidity-migration-buy",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Should I buy a memecoin before or after its liquidity migrates?",
    "shortQ": "Before migration a launchpad token trades on its bonding curve with deterministic pricing and a known remaining supply; at migration the remaining tokens and the raised SOL move into a DEX pool whose price can jump or fall immediately as traders and bots react. Buying before is buying the curve's price with the risk of a dump at migration; buying after is buying the pool price with liquidity risk and fresh volatility. Check the curve's progress and the post-migration pool's liquidity before choosing.",
    "title": "Buying Before or After Migration: Price Jump and Slippage | AutoCat",
    "desc": "Before migration a launchpad token trades on its bonding curve with deterministic pricing and a known remaining supply; at migration the remaining tokens and the raised SOL move into a DEX pool whose…",
    "keywords": "solana memecoin liquidity migration buy, solana · meme trading, should i buy a memecoin before or after its liquidity migrates",
    "lede": "The curve price is the reserve ratio during funding; the pool price after migration depends on the deposited amounts and the first swaps in the new pool.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before migration a launchpad token trades on its bonding curve with deterministic pricing and a known remaining supply; at migration the remaining tokens and the raised SOL move into a DEX pool whose price can jump or fall immediately as traders and bots react."
      },
      {
        "b": "Most common cause.",
        "t": "The token is bought just before completion at the top of the curve and dumps on the new pool."
      },
      {
        "b": "The fix.",
        "t": "Compare the curve price with the expected pool price and the raise amount."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The curve price is the reserve ratio during funding; the pool price after migration depends on the deposited amounts and the first swaps in the new pool."
        ],
        "code": {
          "lines": [
            "// before: curve price = vsol / vtok",
            "// at migration: tokens + SOL -> pool",
            "// after: pool reserves set price",
            "",
            "// check progress: quoteReserve / threshold"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token is bought just before completion at the top of the curve and dumps on the new pool.",
          "The post-migration pool's liquidity is assumed deep; it may be thin and volatile.",
          "The migration pool address is taken from a fake source."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the curve price with the expected pool price and the raise amount.",
          "After migration, check the pool's liquidity and use the official pool address.",
          "Use small size and slippage limits around migration events."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I buy a memecoin before or after its liquidity migrates?",
        "a": "Before migration a launchpad token trades on its bonding curve with deterministic pricing and a known remaining supply; at migration the remaining tokens and the raised SOL move into a DEX pool whose price can jump or fall immediately as traders and bots react. Buying before is buying the curve's price with the risk of a dump at migration; buying after is buying the pool price with liquidity risk and fresh volatility. Check the curve's progress and the post-migration pool's liquidity before choosing."
      },
      {
        "q": "Does the price always rise at migration?",
        "a": "No. It can rise from a buying crowd or fall when early buyers sell into the new pool."
      },
      {
        "q": "Is the curve's SOL raised enough for a deep pool?",
        "a": "The pool's depth is the raised SOL and remaining tokens; it may be thin relative to the market cap."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-cant-sell-token-no-liquidity.html",
        "t": "Why can't I sell a Solana token even though the chart shows a price?",
        "d": "A chart price is the last trade, not a promise of a buyer: a token can be unsellable because the pool has almost no liquidity, the mint has…"
      },
      {
        "h": "/qa/solana-wash-trading-pool-volume-apr.html",
        "t": "How does wash trading inflate a Solana pool's volume and APR?",
        "d": "Wash trading is a trader buying and selling the same token back and forth, often from the same wallets or bots, so the pool records volume…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-wash-volume-detection",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How do I detect wash trading volume on a Solana memecoin?",
    "shortQ": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group. On Solana it shows as repeated round-trip trades from the same few wallets, suspiciously consistent amounts, and buys and sells seconds apart from wallets funded from one source. A token's reported volume can look high while its holder count and real distribution barely change; compare volume with unique buyers and net flow.",
    "title": "Wash Volume Detection: Repeated Wallets and Round-Trip Trades | AutoCat",
    "desc": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group.",
    "keywords": "solana memecoin wash volume detection, solana · meme trading, how do i detect wash trading volume on a solana memecoin",
    "lede": "Volume sums swap events; wash trades add volume without changing the holders' net position, which is why buyer counts and holder shifts are better signals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group."
      },
      {
        "b": "Most common cause.",
        "t": "High reported volume is read as strong demand."
      },
      {
        "b": "The fix.",
        "t": "Compare volume with unique buyer count and holder growth."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Volume sums swap events; wash trades add volume without changing the holders' net position, which is why buyer counts and holder shifts are better signals."
        ],
        "code": {
          "lines": [
            "// signals",
            "same wallet buys and sells within seconds",
            "identical trade sizes / repeated round amounts",
            "volume high but unique buyers flat, holders flat",
            "",
            "// check swaps from the mint's trade history"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "High reported volume is read as strong demand.",
          "A single market maker's normal two-sided quotes are mistaken for wash trades.",
          "The dex aggregation counts both legs of a wash in volume."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare volume with unique buyer count and holder growth.",
          "Look at the top traders: repeated round trips from linked wallets suggest wash.",
          "Check net token flow of the top wallets over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I detect wash trading volume on a Solana memecoin?",
        "a": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group. On Solana it shows as repeated round-trip trades from the same few wallets, suspiciously consistent amounts, and buys and sells seconds apart from wallets funded from one source. A token's reported volume can look high while its holder count and real distribution barely change; compare volume with unique buyers and net flow."
      },
      {
        "q": "Why do projects wash trade?",
        "a": "To make the token look active so it ranks on aggregators and attracts real buyers."
      },
      {
        "q": "Does wash trading affect price?",
        "a": "It pays fees and spreads can move the price slightly, but the main purpose is ranking and appearance."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sell-large-position-without-price-impact.html",
        "t": "How do I sell a large Solana token position without crashing the price?",
        "d": "Split the position into tranches that each stay under the pool's impact limit — one or two percent of the token-side reserve — and sell…"
      },
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "What is a same-slot buy and sell, and what does it say about a Solana token?",
        "d": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-holder-count-vs-price",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "Why is the holder count rising while the memecoin price is falling?",
    "shortQ": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold the token as it falls. Each buy adds a holder while the price drops from the selling pressure. It is not a bullish sign by itself; look at whose balances are falling (large holders) and whether the new holders are dust accounts or real sizes.",
    "title": "Holder Count Up, Price Down: Distribution Into New Buyers | AutoCat",
    "desc": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold the token as it falls.",
    "keywords": "solana memecoin holder count vs, solana · meme trading, why is the holder count rising while the memecoin price is falling",
    "lede": "Holder count measures the number of token accounts with a balance; price reflects net selling pressure, so distribution raises both holders and sellers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold the token as it falls."
      },
      {
        "b": "Most common cause.",
        "t": "A rising holder count is treated as a buy signal while the big wallets exit."
      },
      {
        "b": "The fix.",
        "t": "Track top holders' balances alongside holder count and price."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Holder count measures the number of token accounts with a balance; price reflects net selling pressure, so distribution raises both holders and sellers."
        ],
        "code": {
          "lines": [
            "// compare over time",
            "top holder balances (down?)",
            "holder count (up?)",
            "price (down?) -> distribution",
            "",
            "// check new holders' average balance vs top holders"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A rising holder count is treated as a buy signal while the big wallets exit.",
          "Dust wallets created by the team inflate the holder count.",
          "The count includes empty or dust accounts from the indexer."
        ]
      },
      {
        "h": "Checks that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track top holders' balances alongside holder count and price.",
          "Look at the average balance of new holders; dust additions are noise.",
          "Check whether the top sellers still hold or have moved tokens to fresh wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the holder count rising while the memecoin price is falling?",
        "a": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold the token as it falls. Each buy adds a holder while the price drops from the selling pressure. It is not a bullish sign by itself; look at whose balances are falling (large holders) and whether the new holders are dust accounts or real sizes."
      },
      {
        "q": "Can holder growth be a real sign of adoption?",
        "a": "Yes, if large holders stay stable or grow and new holders buy meaningful amounts."
      },
      {
        "q": "How do I see who is selling?",
        "a": "Compare top holder balances between two snapshots and look at swap histories of the biggest accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-copy-trade-follow-risk",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "What are the risks of copy trading a Solana memecoin wallet?",
    "shortQ": "Copy trading follows another wallet's buys and sells by watching its transactions and mirroring them. Risks include being late (the copied wallet bought earlier at a better price), higher slippage on tiny pools, the copied wallet being a bot that dumps into followers, and a leader using multiple wallets to look profitable. Copying does not change the token's fundamentals, and the leader's exits can happen while your copied buy is still landing.",
    "title": "Copy Trading Memecoins: Front-Run, Slippage and Exit Risk | AutoCat",
    "desc": "Copy trading follows another wallet's buys and sells by watching its transactions and mirroring them.",
    "keywords": "solana memecoin copy trade follow, solana · meme trading, what are the risks of copy trading a solana memecoin wallet",
    "lede": "On-chain copy bots react to transactions in the same or next slot; the mirror trade executes after the leader's buy has already moved the price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Copy trading follows another wallet's buys and sells by watching its transactions and mirroring them."
      },
      {
        "b": "Most common cause.",
        "t": "The copied wallet's past profits are believed without checking its realized/unrealized balances."
      },
      {
        "b": "The fix.",
        "t": "Verify the leader's actual realized profit and current positions on an explorer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "On-chain copy bots react to transactions in the same or next slot; the mirror trade executes after the leader's buy has already moved the price."
        ],
        "code": {
          "lines": [
            "leader buy -> price up -> copy buy lands higher",
            "leader sell -> price down -> copy sell lands lower",
            "",
            "// lag ~ 1 slot or more; thin pool slippage adds loss"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The copied wallet's past profits are believed without checking its realized/unrealized balances.",
          "The bot's own buy moves the price before the copy lands.",
          "The leader is a team wallet that exits into copy traders."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the leader's actual realized profit and current positions on an explorer.",
          "Use small size and tight slippage, and test the copy lag.",
          "Avoid copy trading tokens whose liquidity is small relative to the leader's trade size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of copy trading a Solana memecoin wallet?",
        "a": "Copy trading follows another wallet's buys and sells by watching its transactions and mirroring them. Risks include being late (the copied wallet bought earlier at a better price), higher slippage on tiny pools, the copied wallet being a bot that dumps into followers, and a leader using multiple wallets to look profitable. Copying does not change the token's fundamentals, and the leader's exits can happen while your copied buy is still landing."
      },
      {
        "q": "Can a leader hide losses?",
        "a": "Yes, by showing only winning trades from multiple wallets; check the full history."
      },
      {
        "q": "Does copy trading pay the same price?",
        "a": "No. Your fill happens later in the same or next slot and is usually worse than the leader's price because their trade already moved the pool."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-price-impact-too-high.html",
        "t": "What does 'price impact too high' mean in Jupiter, and should I still swap?",
        "d": "Price impact is how much your own order moves the pool price: a big number means the pool is too thin for your trade size, so you are…"
      },
      {
        "h": "/qa/solana-round-trip-swap-cost-thin-pool.html",
        "t": "Why does a buy-then-sell round trip on a thin Solana pool lose so much?",
        "d": "A round trip pays the pool fee twice and pays the price movement that happens while you hold — most of your own price impact reverses when…"
      }
    ]
  },
  {
    "slug": "solana-memecoin-token-age-filter",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Meme Trading",
    "question": "How do I filter Solana memecoins by token age?",
    "shortQ": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction. Many rugs happen in the first minutes or hours, so a minimum age filter (for example 24 hours or 3 days) removes the freshest scams; a surviving token has passed some early sell pressure. Age is not safety, but it is a cheap first filter alongside liquidity and authority checks.",
    "title": "Memecoin Age Filter: Pair Creation Time and Survival Window | AutoCat",
    "desc": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction.",
    "keywords": "solana memecoin token age filter, solana · meme trading, how do i filter solana memecoins by token age",
    "lede": "Indexers record pair creation time; the first swap's slot gives an on-chain age independent of any listing site.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction."
      },
      {
        "b": "Most common cause.",
        "t": "pairCreatedAt is used as seconds and the age is 1000x off."
      },
      {
        "b": "The fix.",
        "t": "Compute age from pairCreatedAt (milliseconds) or the first transaction for the mint."
      }
    ],
    "blocks": [
      {
        "h": "How the mechanics work",
        "p": [
          "Indexers record pair creation time; the first swap's slot gives an on-chain age independent of any listing site."
        ],
        "code": {
          "lines": [
            "// DexScreener",
            "age = now - pair.pairCreatedAt",
            "// on-chain: find the earliest swap for the mint",
            "",
            "// filter: age > X hours AND liquidity > Y"
          ]
        }
      },
      {
        "h": "Common red flags",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "pairCreatedAt is used as seconds and the age is 1000x off.",
          "The filter uses the token mint's creation time, which can predate the pool by months.",
          "Age is the only filter and a month-old token with unlocked liquidity still rugs."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute age from pairCreatedAt (milliseconds) or the first transaction for the mint.",
          "Combine age with liquidity, authority and holder checks.",
          "For fresh launches, trade only with small size and explicit rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I filter Solana memecoins by token age?",
        "a": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction. Many rugs happen in the first minutes or hours, so a minimum age filter (for example 24 hours or 3 days) removes the freshest scams; a surviving token has passed some early sell pressure. Age is not safety, but it is a cheap first filter alongside liquidity and authority checks."
      },
      {
        "q": "What minimum age is useful?",
        "a": "Many traders use 24 hours or a few days; any threshold is a trade-off between missing early moves and avoiding fresh scams."
      },
      {
        "q": "Can a token be old and still a rug?",
        "a": "Yes; age only filters the newest launches, not slow rugs or abandoned tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-cant-sell-token-no-liquidity.html",
        "t": "Why can't I sell a Solana token even though the chart shows a price?",
        "d": "A chart price is the last trade, not a promise of a buyer: a token can be unsellable because the pool has almost no liquidity, the mint has…"
      },
      {
        "h": "/qa/solana-pool-deposit-both-tokens-ratio.html",
        "t": "Why do I have to deposit both tokens in a fixed ratio to a Solana pool?",
        "d": "A liquidity pool is priced by the ratio of its reserves, so a deposit must match the pool's current ratio — otherwise you would be changing…"
      }
    ]
  }
];
