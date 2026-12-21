#!/usr/bin/env node
/* =====================================================================
   Batch 31 (2026-12-21): one hundred crypto answers — Solana tokens
   and DeFi: SPL Token and Token-2022 extensions (transfer fee, interest
   bearing, scaled UI, group, pausable, confidential transfer, permanent
   delegate), Metaplex Core, Candy Machine and Bubblegum, and native stake,
   vote and validator account mechanics.
   Wired into qa-pages.data.js (1200 -> 1300).

   Slugs use the single prefix crypto-soldefi-*, disjoint from the main 1100
   live answers and the sibling staged batches. Schema matches
   tools/qa-pages.batch21_crypto_2.js, batch23, batch24 and batch29.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-soldefi-t22-create-transfer-fee-cli",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I create a Token-2022 mint with a transfer fee using spl-token?",
    "shortQ": "Create the mint with the Token-2022 program ID and pass the transfer fee flag: spl-token create-token --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb --transfer-fee &lt;basis points&gt; &lt;maximum fee&gt;. On older CLI versions you create the mint with --program-id and then run spl-token initialize-transfer-fee. The fee applies to every transfer of that mint.",
    "title": "Creating a Token-2022 Transfer Fee Mint (CLI) | AutoCat",
    "desc": "Create a Token-2022 mint with a transfer fee using spl-token create-token --program-id Tokenz... --transfer-fee basis_points max_fee, then verify the extension on the mint.",
    "keywords": "spl-token create-token transfer-fee, token-2022 transfer fee mint cli, tokenzqdb program id, initialize-transfer-fee, solana token transfer fee setup",
    "lede": "Token-2022 adds optional extensions to the familiar token program. A transfer fee is one of them: every transfer of the mint withholds a percentage from the recipient, up to a cap, and a withdraw authority collects the withheld amounts. The <code>spl-token</code> CLI can enable the extension while creating the mint, or right after with an initialize instruction on older versions.",
    "short": [
      {
        "b": "Use the Token-2022 program ID.",
        "t": "Pass --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb to create-token; the default program ID only makes classic SPL mints."
      },
      {
        "b": "Fee is basis points plus a cap.",
        "t": "--transfer-fee 100 1000000 means 1% with a maximum fee; basis points 10,000 equals 100%."
      },
      {
        "b": "Collect withheld fees with the withdraw authority.",
        "t": "Fees accumulate on recipient token accounts and are withdrawn with a separate instruction."
      }
    ],
    "blocks": [
      {
        "h": "Creating the mint from the CLI",
        "p": [
          "The CLI creates the mint, enables the transfer fee config extension and sets your wallet as the config authority and withdraw authority. Use decimals that match your token's economics; the maximum fee is expressed in the token's smallest units, so with six decimals a cap of 1 token is 1,000,000."
        ],
        "code": {
          "lines": [
            "spl-token create-token \\",
            "  --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb \\",
            "  --decimals 6 \\",
            "  --transfer-fee 100 1000000",
            "",
            "spl-token display <MINT_ADDRESS>   # extensions list should include TransferFeeConfig",
            "# older CLI: create-token with --program-id, then",
            "spl-token initialize-transfer-fee <MINT_ADDRESS> 100 1000000"
          ]
        }
      },
      {
        "h": "What the extension stores",
        "p": [
          "The mint carries older and newer transfer fee configurations with an epoch boundary. The config authority can set a new fee that takes effect at the next epoch, which protects holders from surprise changes mid-epoch. The withdraw authority collects withheld fees from token accounts by calling the withdraw instruction."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "Fee basis points",
              "Percentage of each transfer, 100 = 1%"
            ],
            [
              "Maximum fee",
              "Cap in raw token units per transfer"
            ],
            [
              "Config authority",
              "Can change fee settings, effective next epoch"
            ],
            [
              "Withdraw authority",
              "Can collect withheld tokens from accounts"
            ]
          ]
        }
      },
      {
        "h": "Things to check before launch",
        "p": [
          "Wallets and aggregators must support Token-2022 transfer fees; many display them but some older tools send transfers that fail for other Token-2022 reasons. Announce the fee clearly because recipients receive less than the sender sends. Also confirm who holds the config and withdraw authorities; if you set your wallet, store its key safely or transfer authority to a multisig."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which program ID do I use for a transfer fee mint?",
        "a": "The Token-2022 program ID TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb; the classic Token program does not support extensions."
      },
      {
        "q": "What do the --transfer-fee numbers mean?",
        "a": "The first is the fee in basis points (100 = 1%) and the second is the maximum fee cap in the token's smallest units."
      },
      {
        "q": "Can I add a transfer fee to an existing classic mint?",
        "a": "No. Extensions are chosen when the Token-2022 mint is created; classic SPL mints cannot gain them."
      },
      {
        "q": "How do I collect the fees?",
        "a": "The withdraw authority calls the transfer fee withdraw instruction on token accounts to move withheld tokens to the mint or destination."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-transfer-fee-formula-rounding.html",
        "t": "Transfer fee formula and rounding",
        "d": "How much is withheld and how rounding works on each transfer."
      },
      {
        "h": "/errors/token-2022-transfer-fee-withheld.html",
        "t": "Transfer fee withheld balance",
        "d": "Reading withheld amounts on a token account."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Which extensions buyers should inspect before trading."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-transfer-fee-formula-rounding",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How is the Token-2022 transfer fee calculated and rounded?",
    "shortQ": "The fee is the transfer amount multiplied by the fee in basis points, divided by 10,000, rounded up to the next token unit, then capped at the maximum fee. The sender debits amount plus fee in the transfer instruction, the recipient is credited amount and the fee is withheld on the recipient's token account for the withdraw authority.",
    "title": "Token-2022 Transfer Fee Formula and Rounding | AutoCat",
    "desc": "Token-2022 transfer fee is ceil(amount * basis points / 10,000), capped at maximum fee, and charged on top of the transfer amount. Here is the exact math and rounding.",
    "keywords": "token-2022 transfer fee formula, transfer fee rounding up, transfer fee basis points 10000, transfer fee maximum fee cap, withhold transfer fee",
    "lede": "The transfer fee extension moves a small amount from each transfer into a withheld balance. The math is specified by the Token-2022 program: fee equals the transfer amount times the fee in basis points divided by 10,000, with any fraction rounded up, and then capped at the configured maximum. For a transfer instruction you specify the amount the recipient receives; the sender's account is debited that amount plus the fee.",
    "short": [
      {
        "b": "Rounded up, not down.",
        "t": "Any fractional fee rounds up to the next integer unit, so even tiny transfers can pay one unit."
      },
      {
        "b": "Capped at the maximum fee.",
        "t": "If the computed fee exceeds the maximum fee, the maximum is charged instead."
      },
      {
        "b": "Sender pays amount plus fee.",
        "t": "The recipient receives the amount you specify; the sender is debited the amount plus the calculated fee."
      }
    ],
    "blocks": [
      {
        "h": "The formula with examples",
        "p": [
          "With a fee of 100 basis points (1%) and a maximum of 5,000,000 raw units, transferring 1,000,000 raw units calculates 1,000,000 × 100 / 10,000 = 10,000 raw units of fee. Transferring 1,234 raw units gives 12.34, rounded up to 13."
        ],
        "table": {
          "head": [
            "Transfer amount (raw)",
            "Fee bps",
            "Computed fee",
            "Charged fee"
          ],
          "rows": [
            [
              "1,000,000",
              "100",
              "10,000",
              "10,000"
            ],
            [
              "1,234",
              "100",
              "12.34",
              "13"
            ],
            [
              "1,000,000,000",
              "100",
              "10,000,000",
              "5,000,000 (capped)"
            ],
            [
              "50,000,000",
              "250",
              "1,250,000",
              "1,250,000"
            ]
          ]
        },
        "code": {
          "lines": [
            "function transferFee(amount, bps, maxFee) {",
            "  const raw = (amount * bps + 9999n) / 10000n; // ceil",
            "  return raw > maxFee ? maxFee : raw;",
            "}",
            "const fee = transferFee(1_000_000n, 100n, 5_000_000n); // 10,000n"
          ]
        }
      },
      {
        "h": "Where the fee goes",
        "p": [
          "For a transfer of amount A, the sender's token account decreases by A + fee. The recipient's token account increases by A in its spendable amount and records fee in a withheld field. The recipient can spend A normally; the withheld fee sits until the withdraw authority withdraws it from that account. Withheld fees are visible in the token account extension data."
        ]
      },
      {
        "h": "Epoch changes and rounding edge cases",
        "p": [
          "The program uses the older fee for the current epoch and a newer fee only from the epoch it was scheduled for, so a fee change does not apply retroactively. Withheld amounts are tracked per account and per epoch context; the withdraw authority may need to withdraw separately as epochs change. For small transfers a percentage fee can round to a larger share than expected, which matters for zero-decimal tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the transfer fee rounded up or down?",
        "a": "Up. The program rounds any fractional fee amount up to the next whole token unit before applying the maximum fee cap."
      },
      {
        "q": "Does the recipient pay the fee or the sender?",
        "a": "The sender is debited the transfer amount plus the fee; the recipient receives the full amount and the fee is withheld on their account for withdrawal."
      },
      {
        "q": "What if the calculated fee exceeds the maximum?",
        "a": "The fee is capped at the configured maximum fee for the mint."
      },
      {
        "q": "Is the fee charged on the transfer amount or on amount plus fee?",
        "a": "On the transfer amount you pass to the instruction; the fee is then added to what the sender pays, not recalculated on the total."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-create-transfer-fee-cli.html",
        "t": "Creating a transfer fee mint",
        "d": "Setting the basis points and maximum fee when the mint is created."
      },
      {
        "h": "/qa/crypto-soldefi-t22-update-transfer-fee-authority.html",
        "t": "Updating the fee and authority",
        "d": "How fee changes take effect at an epoch boundary."
      },
      {
        "h": "/errors/token-2022-transfer-fee-withheld.html",
        "t": "Transfer fee withheld",
        "d": "Where the withheld fee sits on the token account."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-update-transfer-fee-authority",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I change the transfer fee on an existing Token-2022 mint?",
    "shortQ": "Sign a set-transfer-fee instruction with the mint's transfer fee config authority: spl-token set-transfer-fee &lt;MINT&gt; &lt;BASIS_POINTS&gt; &lt;MAXIMUM_FEE&gt;. The new fee is stored as the newer config and applies from the next epoch, not immediately. Change who can update or withdraw fees with spl-token authorize &lt;MINT&gt; transfer_fee_config or withheld_fee.",
    "title": "Updating a Token-2022 Transfer Fee and Authority | AutoCat",
    "desc": "Change a Token-2022 transfer fee with spl-token set-transfer-fee as the config authority; the new rate applies from the next epoch. Transfer the fee authorities with spl-token authorize.",
    "keywords": "spl-token set-transfer-fee, update token-2022 transfer fee, transfer fee config authority, withheld fee authority, spl-token authorize transfer_fee_config",
    "lede": "A transfer fee on Token-2022 is not fixed forever. The mint stores an older and a newer fee config; the config authority can set a new fee, which takes effect at the next epoch boundary. A separate withdraw authority is allowed to collect withheld fees. Both authorities can be changed to another wallet or to a multisig, and the fees can be set to zero to disable them.",
    "short": [
      {
        "b": "New fees start next epoch.",
        "t": "Updating writes the newer config; the current epoch keeps using the older rate until the boundary."
      },
      {
        "b": "Config and withdraw are separate.",
        "t": "Config authority changes the fee; withdraw authority collects withheld fees."
      },
      {
        "b": "Authorize with spl-token.",
        "t": "Use spl-token authorize to change the transfer_fee_config or withheld_fee authority."
      }
    ],
    "blocks": [
      {
        "h": "Setting a new fee",
        "p": [
          "The config authority signs the update. Passing fee basis points and maximum fee sets the newer config; setting both to zero effectively removes the fee from the next epoch. Verify the change with spl-token display, which shows both older and newer configs and their activation epochs."
        ],
        "code": {
          "lines": [
            "spl-token set-transfer-fee <MINT_ADDRESS> 50 500000   # 0.5% from next epoch",
            "spl-token display <MINT_ADDRESS>                      # shows older/newer config and epochs",
            "",
            "spl-token authorize <MINT_ADDRESS> transfer_fee_config <NEW_AUTHORITY>",
            "spl-token authorize <MINT_ADDRESS> withheld_fee <NEW_AUTHORITY>"
          ]
        }
      },
      {
        "h": "Reading the current fee from a client",
        "p": [
          "When a client computes the expected fee for UI, it should read the mint's transfer fee extension and pick the config whose epoch range covers the current epoch. The parsed JSON for a Token-2022 mint includes transferFeeConfig with olderTransferFee and newerTransferFee objects and their epoch fields."
        ],
        "table": {
          "head": [
            "Authority",
            "Can do",
            "Changed with"
          ],
          "rows": [
            [
              "Transfer fee config authority",
              "Set a new fee and max fee",
              "authorize transfer_fee_config"
            ],
            [
              "Withheld fee withdraw authority",
              "Withdraw withheld fees from token accounts",
              "authorize withheld_fee"
            ],
            [
              "Set both to zero fee",
              "Disable fees from next epoch",
              "set-transfer-fee 0 0"
            ]
          ]
        }
      },
      {
        "h": "Gotchas",
        "p": [
          "A fee update does not change the current epoch's rate, so do not expect an immediate effect on transfers happening right now. If the authority is a multisig, spl-token requires the multisig account and one signer to sign. Once transferred to another wallet, you cannot change the fee back without that wallet's signature, so verify the new authority address before signing the authorize transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a new Token-2022 transfer fee take effect?",
        "a": "From the next epoch boundary. The update stores a newer config while the current epoch continues using the older fee."
      },
      {
        "q": "Can I remove a transfer fee completely?",
        "a": "Yes. The config authority can set the fee basis points and maximum fee to zero; it then applies from the next epoch."
      },
      {
        "q": "Who can change the transfer fee after mint creation?",
        "a": "The transfer fee config authority. The withdraw authority collects withheld fees and is a separate role."
      },
      {
        "q": "How do I change the fee authority?",
        "a": "Use spl-token authorize with the transfer_fee_config authority type, signed by the current authority."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-create-transfer-fee-cli.html",
        "t": "Creating a transfer fee mint",
        "d": "Setting the initial fee at mint creation."
      },
      {
        "h": "/qa/crypto-soldefi-t22-transfer-fee-formula-rounding.html",
        "t": "Transfer fee formula",
        "d": "How the fee is computed for each transfer."
      },
      {
        "h": "/qa/crypto-soldefi-t22-authority-transfer-multisig.html",
        "t": "Transferring Token-2022 authority to a multisig",
        "d": "Making the fee authority a multisig instead of a single wallet."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-interest-rate-cli-basis-points",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I set the interest-bearing rate on a Token-2022 mint?",
    "shortQ": "Create the Token-2022 mint with the interest-rate flag: spl-token create-token --program-id Tokenz... --interest-rate &lt;basis points&gt;. The rate is stored on the mint with the current rate and authorities; the token's UI amount is computed from the raw balance and the elapsed time since initialization. Update the rate as the rate authority.",
    "title": "Token-2022 Interest-Bearing Rate in Basis Points | AutoCat",
    "desc": "Enable Token-2022 interest-bearing tokens with spl-token create-token --program-id Tokenz... --interest-rate basis points. The rate is basis points and the UI amount grows over time.",
    "keywords": "token-2022 interest-bearing, spl-token interest-rate basis points, interestBearingConfig, solana interest bearing token amount, update interest rate authority",
    "lede": "The interest-bearing extension makes a token's displayed balance grow over time without changing the raw amount. The mint stores a rate in basis points and an initialization timestamp, and clients compute the UI amount from the raw balance, the rate and the time elapsed. A rate authority can change the rate later. It is meant for rebasing-style display, not for actually minting new tokens.",
    "short": [
      {
        "b": "Rate is in basis points.",
        "t": "A 5% rate is 500 basis points; values are signed and can be negative in the extension."
      },
      {
        "b": "Raw amount stays fixed.",
        "t": "Only the UI amount increases over time; transfers move the raw token amount."
      },
      {
        "b": "Rate authority can update it.",
        "t": "The authority named at creation can change the rate with an update instruction."
      }
    ],
    "blocks": [
      {
        "h": "Creating an interest-bearing mint",
        "p": [
          "Pass the Token-2022 program ID, decimals and interest rate. The CLI stores the rate in the interestBearingConfig extension and sets your wallet as the rate authority. spl-token display shows the extension with current rate, initialization timestamp and authorities."
        ],
        "code": {
          "lines": [
            "spl-token create-token \\",
            "  --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb \\",
            "  --decimals 6 \\",
            "  --interest-rate 500        # 500 basis points = 5%",
            "",
            "spl-token display <MINT_ADDRESS>"
          ]
        }
      },
      {
        "h": "How the UI amount is computed",
        "p": [
          "The extension records initializationTimestamp, preUpdateAverageRate and lastUpdateTimestamp along with the current rate. The Token-2022 program computes an average rate over time and the UI amount as raw amount multiplied by the growth factor. The RPC's parsed amount for such a mint includes extra fields such as interestBearingAmount or uiAmount scaling depending on client support."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "Current rate",
              "Rate in basis points set by the authority"
            ],
            [
              "Initialization timestamp",
              "When accrual started"
            ],
            [
              "Last update timestamp",
              "When the rate last changed"
            ],
            [
              "Pre-update average rate",
              "Rate used before the last change"
            ],
            [
              "Rate authority",
              "Who can change the rate"
            ]
          ]
        }
      },
      {
        "h": "Practical notes",
        "p": [
          "Because the UI amount is time-dependent, indexers and wallets that do not support the extension will show the raw amount and look wrong. Do not confuse interest-bearing with scaled UI amount: they are different extensions and cannot both be on the same mint. The interest rate does not affect the amount you can transfer; a transfer of 100 raw units moves 100 raw units regardless of accrued display interest."
        ]
      }
    ],
    "faq": [
      {
        "q": "What unit is the Token-2022 interest rate?",
        "a": "It is measured in basis points: 100 basis points equals 1%, so a 5% interest rate is passed as 500 basis points on the mint."
      },
      {
        "q": "Does the interest-bearing extension mint new tokens?",
        "a": "No. It only changes the displayed UI amount over time based on the rate and elapsed time; the raw token balance stays the same."
      },
      {
        "q": "How do I change the interest rate?",
        "a": "The rate authority signs an update instruction to the interest-bearing config; the new rate is stored with a timestamp."
      },
      {
        "q": "Can I combine interest-bearing with scaled UI amount?",
        "a": "No. The Token-2022 program rejects that combination of extensions on one mint."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-scaled-ui-amount-multiplier.html",
        "t": "Scaled UI amount multiplier",
        "d": "The other time-based display extension and how it differs."
      },
      {
        "h": "/qa/crypto-soldefi-t22-scaling-ui-vs-interest.html",
        "t": "Scaled UI vs interest-bearing",
        "d": "Why the two extensions cannot be combined."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading extensions from RPC",
        "d": "How to inspect interestBearingConfig in jsonParsed data."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-scaled-ui-amount-multiplier",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is Token-2022 scaled UI amount, and how do I set the multiplier?",
    "shortQ": "Scaled UI amount is a Token-2022 extension that multiplies a fixed raw token balance by an authority-set multiplier for display purposes. You initialize it on the mint with the scaled UI amount extension and a starting multiplier, then the scaled UI amount authority updates the multiplier with an effective timestamp. Raw balances and transfers do not change.",
    "title": "Token-2022 Scaled UI Amount: Setting the Multiplier | AutoCat",
    "desc": "Token-2022 scaled UI amount shows raw balance times a multiplier set by the scaled UI authority. Initialize the extension on the mint and update the multiplier for future UI amounts.",
    "keywords": "token-2022 scaled UI amount, scaledUiAmountConfig, multiplier token-2022, scaled ui amount authority, solana token multiplier extension",
    "lede": "Scaled UI amount lets an issuer adjust how many tokens a holder appears to have by a multiplier, without minting or burning. The raw balance stays constant in storage; wallets that support the extension display raw amount multiplied by the multiplier. It is useful for stock splits or index-style tokens where each unit should track a changing value, and it is controlled by the mint's scaled UI amount authority (or the permanent delegate at mint creation).",
    "short": [
      {
        "b": "Display-only multiplier.",
        "t": "Raw balances stay fixed; only the UI amount shown by supporting wallets changes."
      },
      {
        "b": "Set at creation or initialized.",
        "t": "Create the Token-2022 mint with the scaled UI extension and an initial multiplier, or initialize it on an existing Token-2022 mint that does not have incompatible extensions."
      },
      {
        "b": "Authority updates the multiplier.",
        "t": "The scaled UI amount authority can update the multiplier; the change applies from a timestamp you specify."
      }
    ],
    "blocks": [
      {
        "h": "Creating a mint with scaled UI amount",
        "p": [
          "The extension is initialized when the mint is created, with the scaledUiAmountConfig extension data carrying the initial multiplier, the scaled UI amount authority and the effective timestamp. The @solana/spl-token library exposes helpers to build the create-mint instruction with this extension; CLI support depends on your spl-token version, so check the create-token flags with spl-token create-token --help."
        ],
        "code": {
          "lines": [
            "import { ExtensionType, createInitializeScaledUiAmountConfigInstruction } from \"@solana/spl-token\";",
            "// on the createMint instruction, enable ExtensionType.ScaledUiAmountConfig",
            "// and pass: multiplier (f64), newMultiplierEffectiveTimestamp, authority",
            "const ix = createInitializeScaledUiAmountConfigInstruction(",
            "  mint, authority, multiplier, effectiveTimestamp",
            ");",
            "// later the authority updates the multiplier with the UpdateMultiplier instruction"
          ]
        }
      },
      {
        "h": "How the displayed amount is calculated",
        "p": [
          "The extension stores the multiplier and an effective timestamp for the next multiplier. Supporting clients multiply the raw token amount by the current multiplier to show the UI amount. The RPC's jsonParsed output for such mints includes the scaled UI amount config fields in the extensions array."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "Multiplier",
              "Current factor applied to the raw amount for display"
            ],
            [
              "New multiplier",
              "Pending factor that starts at its effective timestamp"
            ],
            [
              "Effective timestamp",
              "When the new multiplier starts applying"
            ],
            [
              "Scaled UI amount authority",
              "Who can update the multiplier"
            ]
          ]
        }
      },
      {
        "h": "Limitations and compatibility",
        "p": [
          "Only wallets and explorers that decode the extension show scaled amounts; others show raw amounts and look inconsistent. Transfers still move the raw amount, so a transfer of 100 units is 100 raw units whatever the multiplier. Scaled UI amount conflicts with interest-bearing on the same mint; the program rejects that combination, so choose one display extension per mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does scaled UI amount change my token balance?",
        "a": "No. The raw balance in the token account is unchanged; the multiplier only affects the UI amount shown by clients that support the extension."
      },
      {
        "q": "Who can change the multiplier?",
        "a": "The scaled UI amount authority configured on the mint, or the permanent delegate if set at creation."
      },
      {
        "q": "Can scaled UI amount and interest-bearing be on the same mint?",
        "a": "No. Token-2022 rejects that extension combination with an invalid extension combination error."
      },
      {
        "q": "How do I read the multiplier from RPC?",
        "a": "Request the mint with jsonParsed and look for the scaledUiAmountConfig extension in parsed info, or decode the extension bytes from base64 data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-interest-rate-cli-basis-points.html",
        "t": "Interest-bearing rate",
        "d": "The time-based display extension that conflicts with scaled UI amount."
      },
      {
        "h": "/qa/crypto-soldefi-t22-scaling-ui-vs-interest.html",
        "t": "Scaled UI vs interest-bearing",
        "d": "Why only one of the two can be enabled per mint."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Checking display-affecting extensions before buying."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-scaling-ui-vs-interest",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Can scaled UI amount and interest-bearing be combined on one mint?",
    "shortQ": "No. Token-2022 treats scaled UI amount and interest-bearing config as an invalid extension combination and rejects mint initialization with InvalidExtensionCombination (error 0x33). Use one display extension per mint: scaled UI amount for authority-set multipliers or interest-bearing for time-based accrual.",
    "title": "Token-2022 Scaled UI vs Interest-Bearing Compatibility | AutoCat",
    "desc": "Scaled UI amount and interest-bearing are mutually exclusive Token-2022 extensions: combining them fails initialization with InvalidExtensionCombination. Pick one per mint.",
    "keywords": "token-2022 scaled ui vs interest bearing, invalid extension combination 0x33, token-2022 incompatible extensions, scaledUiAmount interestBearingConfig conflict",
    "lede": "Both scaled UI amount and interest-bearing change how a token's UI amount is displayed without changing raw balances, but they do it differently and the Token-2022 program forbids enabling both on one mint. Attempting to create or initialize such a mint fails with <code>InvalidExtensionCombination</code>, the same error you get from several other conflicting extension pairs.",
    "short": [
      {
        "b": "They conflict by design.",
        "t": "Token-2022 rejects any mint combining scaled UI amount and interest-bearing config."
      },
      {
        "b": "Error is InvalidExtensionCombination.",
        "t": "Token-2022 custom error 0x33 (51) covers conflicting extension pairs."
      },
      {
        "b": "Choose based on mechanics.",
        "t": "Scaled UI is authority-set multipliers; interest-bearing accrues over time at a rate."
      }
    ],
    "blocks": [
      {
        "h": "Comparing the two extensions",
        "p": [
          "Interest-bearing calculates growth from a rate in basis points and elapsed time since initialization or the last rate update. Scaled UI amount applies a multiplier directly chosen by an authority, with a timestamp for pending changes. Because both define how the UI amount is derived, the program cannot apply both formulas at once."
        ],
        "table": {
          "head": [
            "Feature",
            "Scaled UI amount",
            "Interest-bearing"
          ],
          "rows": [
            [
              "Input",
              "Authority-set multiplier",
              "Rate in basis points over time"
            ],
            [
              "When it changes",
              "When the authority updates it",
              "Continuously as time passes"
            ],
            [
              "Authority",
              "Scaled UI amount authority",
              "Rate authority"
            ],
            [
              "Main use",
              "Stock splits, index tracking",
              "Yield-like display accrual"
            ],
            [
              "Combine?",
              "Not with interest-bearing",
              "Not with scaled UI amount"
            ]
          ]
        }
      },
      {
        "h": "Other conflicting pairs to know",
        "p": [
          "The same error covers two other combinations: transfer fee config with confidential transfer mint without confidential transfer fee config, and non-transferable with confidential transfer mint without confidential mint burn. Keep the compatibility rules in mind when planning extensions on a new mint."
        ],
        "table": {
          "head": [
            "Extensions",
            "Condition"
          ],
          "rows": [
            [
              "Scaled UI amount + interest-bearing config",
              "Always invalid"
            ],
            [
              "Transfer fee config + confidential transfer mint",
              "Invalid unless confidential transfer fee config is also enabled"
            ],
            [
              "Non-transferable + confidential transfer mint",
              "Invalid unless confidential mint burn is also enabled"
            ]
          ]
        }
      },
      {
        "h": "What to do instead",
        "p": [
          "Pick the extension that matches your token's economics before creating the mint, because extensions cannot be swapped later without a migration to a new mint. If you want a token whose UI amount follows an index or split, scaled UI is the right tool; if you want a continuously accruing display yield, use interest-bearing. Document the chosen extension so wallets and users know how the displayed amount is derived."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a mint have both scaled UI amount and interest-bearing?",
        "a": "No. Token-2022 rejects that combination with the InvalidExtensionCombination error at initialization."
      },
      {
        "q": "What error code is InvalidExtensionCombination?",
        "a": "Token-2022 rejects it with custom error 0x33, decimal 51, named InvalidExtensionCombination."
      },
      {
        "q": "Are there other invalid Token-2022 extension combinations?",
        "a": "Yes. Transfer fee with confidential transfer mint conflicts unless confidential transfer fee config is also present, and non-transferable with confidential transfer conflicts unless confidential mint burn is enabled."
      },
      {
        "q": "Can I remove one of the extensions later?",
        "a": "Extensions with an immutable authority cannot be removed; typically you must create a new mint and migrate holders if you need different mechanics."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "InvalidExtensionCombination errors",
        "d": "All conflicting extension pairs Token-2022 rejects."
      },
      {
        "h": "/qa/crypto-soldefi-t22-scaled-ui-amount-multiplier.html",
        "t": "Scaled UI amount multiplier",
        "d": "How the authority-set multiplier works."
      },
      {
        "h": "/qa/crypto-soldefi-t22-interest-rate-cli-basis-points.html",
        "t": "Interest-bearing rate",
        "d": "How the time-based rate extension works."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-token-group-create",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I create a Token-2022 token group and add members?",
    "shortQ": "Initialize the group mint with the group pointer and token group extensions (or the member pointer and token group member extensions for members), then call the initialize group instruction with a max group size, and add each member mint with the add member instruction naming its member address. Group mints hold members and their weights; membership is stored on chain.",
    "title": "Token-2022 Token Group and Member Pointer | AutoCat",
    "desc": "Create a Token-2022 token group: set the group pointer and token group extensions on the collection mint, initialize with max size, then add member mints with add-member instructions.",
    "keywords": "token-2022 token group, group pointer extension, tokenGroupMember, add member token group, initialize group token-2022",
    "lede": "Token-2022 can represent collections natively with the token group extensions. A group mint points to the token group data that stores its maximum size, current size and member list. A member mint carries a member pointer and member data that records which group it belongs to and its weight. This lets on-chain programs verify that a token is part of a collection without a separate metadata program.",
    "short": [
      {
        "b": "Group mint uses two extensions.",
        "t": "The group mint enables group pointer and token group extensions, then initializes the group with a max size."
      },
      {
        "b": "Members use member extensions.",
        "t": "Each member mint enables group member pointer and token group member extensions pointing at its group."
      },
      {
        "b": "Add members with an instruction.",
        "t": "The group's update authority adds member mints and assigns their member weights."
      }
    ],
    "blocks": [
      {
        "h": "Setup sequence",
        "p": [
          "The group mint is created with the Token-2022 program and the GroupPointer and TokenGroup extensions, with an update authority. After creation call the initialize group instruction with a max size. Each member mint is created with the GroupMemberPointer and TokenGroupMember extensions pointing to the group, then the group update authority adds it with the add-member instruction, which assigns the member weight. Exact CLI flags vary by spl-token version; the SDK helpers build the same instructions."
        ],
        "code": {
          "lines": [
            "// instruction-level sequence",
            "// 1. create group mint with extensions: GroupPointer, TokenGroup",
            "// 2. initializeGroup(mint, authority, maxSize)",
            "// 3. create member mint with extensions: GroupMemberPointer, TokenGroupMember",
            "// 4. addMember(groupMint, memberMint, memberWeight, updateAuthority)",
            "// group config stores maxSize, currentSize and the on-chain member list"
          ]
        }
      },
      {
        "h": "What is stored on chain",
        "p": [
          "The group mint's token group extension stores the update authority, max size, current size and a list of members. Each member mint's group member extension stores its group address, member number, member address and weight. Supporting wallets can walk these pointers to show the collection."
        ],
        "table": {
          "head": [
            "Account",
            "Extension",
            "Fields"
          ],
          "rows": [
            [
              "Group mint",
              "TokenGroup",
              "Update authority, max size, current size, members"
            ],
            [
              "Group mint",
              "GroupPointer",
              "Authority and the group config address"
            ],
            [
              "Member mint",
              "TokenGroupMember",
              "Group address, member number, weight"
            ],
            [
              "Member mint",
              "GroupMemberPointer",
              "Authority and member config address"
            ],
            [
              "Member token account",
              "MemberNumber (RPC field)",
              "Member number assigned when added"
            ]
          ]
        }
      },
      {
        "h": "Practical limits",
        "p": [
          "Group size is capped by the max size you set at initialization and by account space. Adding members requires the update authority and the member mint's authority signatures. Removing members is supported only in later versions with the remove member instruction; check your spl-token and Token-2022 version. The extensions cannot be enabled on a classic SPL mint, and the group pointer must be set before initialization."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which extensions does a Token-2022 token group use?",
        "a": "The group mint uses group pointer and token group; each member mint uses group member pointer and token group member."
      },
      {
        "q": "Who can add members to a group?",
        "a": "The group's update authority, together with the required member authority signatures."
      },
      {
        "q": "What is the max group size?",
        "a": "A value you pass when initializing the group, stored on the group mint and enforced when adding members."
      },
      {
        "q": "Can a classic SPL token be part of a Token-2022 group?",
        "a": "No. Both the group mint and member mints must be Token-2022 mints with the group extensions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "How group extensions appear in jsonParsed data."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Group membership as one of the things to verify before buying."
      },
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "Extension compatibility rules",
        "d": "Which extensions can be enabled together."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-pausable-extension",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How does the Token-2022 pausable extension work, and who can pause?",
    "shortQ": "The pausable extension adds a pause authority to a mint; that authority can pause and resume all token operations for the mint, blocking transfers and other actions while paused. Only the pause authority can change the state, and the extension must be enabled when the mint is created, pointing to the pause authority.",
    "title": "Token-2022 Pausable Extension: Pausing All Transfers | AutoCat",
    "desc": "Token-2022 pausable extension gives a pause authority the ability to halt transfers and mint operations on a mint, then resume them. Learn who can pause and how pausing behaves.",
    "keywords": "token-2022 pausable extension, pause token transfers solana, pausableConfig authority, token-2022 pause mint, pauseAuthority",
    "lede": "Some tokens need an emergency stop: a stablecoin issuer, a game economy or a regulated asset may need to halt movement during an incident. The Token-2022 pausable extension adds a pause state and a pause authority to the mint. While paused, operations such as transfers fail for everyone until the pause authority resumes. It is a powerful control, so who holds the authority matters as much as the feature itself.",
    "short": [
      {
        "b": "One pause authority per mint.",
        "t": "The pause authority is set when the extension is initialized and can pause or resume the mint."
      },
      {
        "b": "Paused blocks token movement.",
        "t": "Transfers and similar operations fail while paused, including for ordinary holders."
      },
      {
        "b": "Cannot be added to old mints.",
        "t": "The extension must be enabled at mint creation; classic or existing Token-2022 mints without it cannot gain it."
      }
    ],
    "blocks": [
      {
        "h": "Enabling and using pausable",
        "p": [
          "The extension is initialized with the mint: the create-mint account list includes the Token-2022 program and a pausable config PDA derived for the mint, and the initialize instruction stores the pause authority. That authority then calls the pause or resume instruction on the mint. Check your spl-token CLI version for pause support; the SDK exposes initializePausableConfig, pause and resume instructions."
        ],
        "code": {
          "lines": [
            "// SDK instructions on the Token-2022 program",
            "// initializePausableConfig -> stores authority and paused = false",
            "// pause(mint, pauseAuthority) -> paused = true",
            "// resume(mint, pauseAuthority) -> paused = false",
            "// jsonParsed mint extension: pausableConfig { authority, paused }"
          ]
        }
      },
      {
        "h": "What happens while paused",
        "p": [
          "When paused, the Token-2022 program rejects transfer and transfer-checked instructions on the mint with a paused error. Holders still own their balances and can approve or inspect accounts, but value cannot move until the authority resumes. Kinds of operations that are blocked can grow as the extension is updated, so check the current Token-2022 documentation for the exact list."
        ],
        "table": {
          "head": [
            "State",
            "Transfers",
            "Who changes it"
          ],
          "rows": [
            [
              "Unpaused",
              "Normal",
              "Pause authority pauses"
            ],
            [
              "Paused",
              "Rejected for all holders",
              "Pause authority resumes"
            ],
            [
              "Pause authority revoked",
              "State frozen as last set",
              "No one, if authority is removed"
            ]
          ]
        }
      },
      {
        "h": "Trust considerations",
        "p": [
          "A pausable token means an authority can freeze all trading in an instant, which is centralization risk for holders and liquidity pools. Before buying, check the mint's extensions for pausable and who holds the pause authority; if it is a single wallet or an unknown key, treat it as a risk. Issuers should put the pause authority behind a multisig and document the conditions under which they would pause."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can pause a Token-2022 pausable mint?",
        "a": "Only the pause authority configured on the mint's pausable extension."
      },
      {
        "q": "What happens to transfers while the token is paused?",
        "a": "Transfer instructions on that mint fail with a paused error until the pause authority resumes the mint."
      },
      {
        "q": "Can I add pausable to an existing Token-2022 mint?",
        "a": "No. The pausable extension must be enabled when the mint is created with the Token-2022 program."
      },
      {
        "q": "How do I check whether a token is paused?",
        "a": "Request the mint with jsonParsed and read the pausableConfig extension in parsed info, or decode the extension bytes."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Pausable authority as a key risk signal before buying."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Where pausableConfig appears in parsed mint data."
      },
      {
        "h": "/qa/crypto-soldefi-t22-permissioned-burn.html",
        "t": "Permissioned burn extension",
        "d": "Another restrictive Token-2022 extension and who controls it."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-permissioned-burn",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is Token-2022 permissioned burn, and how does burning need approval?",
    "shortQ": "Permissioned burn is a Token-2022 extension that makes burning require authorization from a designated burn authority instead of only the token's owner. A holder or delegate cannot burn the token alone; the burn instruction must be accompanied by the permissioned burn authority's signature, which prevents unauthorized destruction of a restricted asset.",
    "title": "Token-2022 Permissioned Burn: Burning Requires Approval | AutoCat",
    "desc": "Token-2022 permissioned burn restricts burns so a designated authority must co-sign or approve. Learn how the extension works, who can burn, and how it is configured.",
    "keywords": "token-2022 permissioned burn, permissionedBurn extension, burn requires approval solana, token burn authority, token-2022 burn restricted",
    "lede": "Normally the owner of a token account or an approved delegate can burn tokens. Some assets need stricter rules: a regulated security, a receipt token or a game item should not be destroyable by a holder on a whim. The Token-2022 permissioned burn extension makes burns require permission from a burn authority configured on the mint, so destroying tokens needs both the holder's action and the authority's approval.",
    "short": [
      {
        "b": "Burns need the burn authority.",
        "t": "A burn on this mint must be authorized by the permissioned burn authority, not only the token owner."
      },
      {
        "b": "Configured on the mint.",
        "t": "The extension is initialized with the burn authority when the mint is set up."
      },
      {
        "b": "Owners can still hold and transfer.",
        "t": "Only the burn path is restricted; ordinary transfers follow the other extensions on the mint."
      }
    ],
    "blocks": [
      {
        "h": "How the restriction works",
        "p": [
          "With the permissioned burn extension, the burn and burn-checked instructions require that the permissioned burn authority has approved or signed in the same transaction. Apps integrating the token must include the authority as a signer and pass the expected accounts. Without it, the burn fails even when the token account owner signs."
        ],
        "table": {
          "head": [
            "Action",
            "Without extension",
            "With permissioned burn"
          ],
          "rows": [
            [
              "Owner burns own tokens",
              "Allowed",
              "Requires burn authority approval"
            ],
            [
              "Delegate burns",
              "Allowed within allowance",
              "Requires burn authority approval"
            ],
            [
              "Transfer",
              "Normal",
              "Normal, subject to other extensions"
            ],
            [
              "Who configures",
              "N/A",
              "Mint authority or payer at initialization"
            ]
          ]
        }
      },
      {
        "h": "Reading and configuring the extension",
        "p": [
          "On a mint, the parsed extensions list includes the permissioned burn config with its authority. Clients should detect it before offering a burn button, because a burn transaction that omits the authority will fail. Creating such a mint requires the Token-2022 program and the extension instruction at initialization; the extension cannot be enabled on classic SPL mints."
        ],
        "code": {
          "lines": [
            "const acc = await connection.getParsedAccountInfo(mint);",
            "const ext = acc.value.data.parsed.info.extensions || [];",
            "const pb = ext.find(e => e.extension.toLowerCase().includes(\"permissionedburn\"));",
            "console.log(pb ? \"burn requires approval: \" + JSON.stringify(pb.state) : \"no permissioned burn\");"
          ]
        }
      },
      {
        "h": "Why issuers use it",
        "p": [
          "Permissioned burn protects a token's supply from being destroyed without the issuer's knowledge, which matters for redeemable receipts where burning corresponds to redeeming collateral, or for compliance tokens where a burn must be recorded and approved. The trade-off is centralization: if the burn authority key is lost, tokens may become impossible to burn, so issuers should use a multisig or a program-controlled PDA."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does permissioned burn require for a burn to succeed?",
        "a": "Approval from the permissioned burn authority configured on the mint, in addition to whatever owner or delegate authority the burn normally needs."
      },
      {
        "q": "Does permissioned burn stop transfers?",
        "a": "No. It restricts the burn path only; transfers follow the mint's other extensions."
      },
      {
        "q": "Can I add permissioned burn to an existing mint?",
        "a": "No. It must be enabled when the Token-2022 mint is initialized."
      },
      {
        "q": "Who should hold the burn authority?",
        "a": "Preferably a multisig or program PDA, because losing the authority key can make burning impossible if the extension requires it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-pausable-extension.html",
        "t": "Token-2022 pausable extension",
        "d": "The other restrictive extension that halts token operations."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Authority-controlled extensions to review before buying."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Checking for permissioned burn in parsed mint data."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-cpi-guard",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is the Token-2022 CPI Guard extension and why does it block programs?",
    "shortQ": "CPI Guard is a Token-2022 token account extension that blocks certain token operations, such as transferring or closing, when they are invoked through a cross-program invocation rather than directly by the account owner. It protects holders from malicious programs that try to move tokens via CPI. It can be enabled on a token account, and ATA accounts may have it by default.",
    "title": "Token-2022 CPI Guard: Blocking Program Transfers | AutoCat",
    "desc": "Token-2022 CPI Guard blocks transfers, approvals, burns and closes made through CPI, protecting holders from drainer programs. Learn which operations it blocks and how to disable it.",
    "keywords": "token-2022 cpi guard, cpi_guard extension, solana drainer cpi, token account cpi guard disable, ata cpi guard default",
    "lede": "When you sign a transaction that calls a program, that program can make cross-program invocations into the Token-2022 program on your behalf. A drainer relies on this: it gets you to sign and then uses CPI to move your tokens. The CPI Guard extension on a token account blocks a defined set of sensitive token operations whenever they are reached through a nested CPI, forcing such actions to be a direct top-level instruction that you can see.",
    "short": [
      {
        "b": "Blocks sensitive CPI operations.",
        "t": "Transfers, approvals, burns and closes through CPI are rejected when CPI Guard is enabled on the account."
      },
      {
        "b": "Direct owner instructions still work.",
        "t": "The account owner can still transfer or close directly at the top level of a transaction."
      },
      {
        "b": "Enabled per token account.",
        "t": "The extension is set on the token account; newer associated token accounts may enable it by default."
      }
    ],
    "blocks": [
      {
        "h": "What CPI Guard blocks",
        "p": [
          "With the extension enabled, the Token-2022 program checks the invocation depth for sensitive instructions. If the call came through CPI, it rejects the instruction with a CPI Guard error. Direct top-level instructions from the account owner or its delegate are unaffected. The guard is an extra defense layer for holders, not a replacement for checking what you sign."
        ],
        "table": {
          "head": [
            "Operation",
            "Direct instruction",
            "Through CPI with guard"
          ],
          "rows": [
            [
              "Transfer",
              "Allowed",
              "Blocked"
            ],
            [
              "Approve or revoke",
              "Allowed",
              "Blocked"
            ],
            [
              "Burn",
              "Allowed",
              "Blocked"
            ],
            [
              "Close account",
              "Allowed",
              "Blocked"
            ],
            [
              "Withdraw excess lamports",
              "Allowed",
              "Blocked"
            ]
          ]
        }
      },
      {
        "h": "Where it is set and how to turn it off",
        "p": [
          "CPI Guard is an account-level extension, so it follows the token account. It can be enabled or disabled with an instruction signed by the account owner; programs like wallets or DeFi integrations that need to move tokens via CPI must ask the owner to disable it first. The spl-token CLI exposes commands to enable and disable it on a token account."
        ],
        "code": {
          "lines": [
            "// the guard is an account extension on the token account",
            "// owner-signed instructions toggle it on or off",
            "// current spl-token CLI: enable-cpi-guard / disable-cpi-guard <TOKEN_ACCOUNT>",
            "// jsonParsed token account extensions include cpiGuard"
          ]
        }
      },
      {
        "h": "Why DeFi apps hit CPI Guard errors",
        "p": [
          "A user with CPI Guard enabled tries a swap or staking deposit that uses CPI to move their tokens and gets a guard error. The fix is not on the program side: the user disables CPI Guard on that token account or uses a different account. Because CPI Guard blocks any CPI-based transfer, programs cannot work around it, which is the point; it forces token movement to come from an explicit top-level instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does CPI Guard block?",
        "a": "Sensitive token account operations when they are invoked through a cross-program invocation, including transfers, approvals, burns and closing the account."
      },
      {
        "q": "Does CPI Guard stop direct transfers by the owner?",
        "a": "No. The owner can still transfer, burn or close with direct top-level instructions; only nested CPI calls are blocked."
      },
      {
        "q": "How do I disable CPI Guard on a token account?",
        "a": "The account owner signs the disable instruction, for example with spl-token disable-cpi-guard on the token account."
      },
      {
        "q": "Why does my swap fail with a CPI Guard error?",
        "a": "The token account has CPI Guard enabled and the swap program moves tokens via CPI; the owner must disable the guard on that account or use another token account."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Extensions to inspect before trading a Token-2022 asset."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading token account extensions",
        "d": "Checking whether cpiGuard is enabled on an account."
      },
      {
        "h": "/guides/solana-wallet-drainer-signatures.html",
        "t": "Solana wallet drainer signatures",
        "d": "How drainers get owners to sign transactions that use CPI."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-metadata-embedded-mint",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I embed token metadata directly in a Token-2022 mint?",
    "shortQ": "Use the TokenMetadata extension together with a MetadataPointer. Initialize the metadata pointer with the mint itself as the metadata address, then initialize the token metadata instruction with name, symbol, URI and update authority. The metadata lives inside the mint account, so the mint needs enough extra space allocated for it.",
    "title": "Token-2022 Embedded Metadata: Metadata Pointer Init | AutoCat",
    "desc": "Embed metadata in a Token-2022 mint by enabling the MetadataPointer and TokenMetadata extensions: point metadata at the mint, initialize name, symbol, uri and update authority.",
    "keywords": "token-2022 embedded metadata, metadata pointer extension, initializeTokenMetadata, tokenMetadata token-2022, token-2022 metadata uri name symbol",
    "lede": "Classic SPL mints store no metadata; projects attached a Metaplex metadata account to the mint address. Token-2022 lets the mint carry its own metadata using the metadata pointer and token metadata extensions. The pointer names where metadata lives, and it may point at the mint itself, which puts the name, symbol, URI and extra fields inside the mint account's extension bytes.",
    "short": [
      {
        "b": "Enable two extensions.",
        "t": "The mint uses MetadataPointer and TokenMetadata; both are part of the Token-2022 program."
      },
      {
        "b": "Point metadata at the mint.",
        "t": "Set the metadata address to the mint's own address to store metadata inside the mint account."
      },
      {
        "b": "Initialize the metadata.",
        "t": "Call the token metadata init instruction with name, symbol, uri and update authority."
      }
    ],
    "blocks": [
      {
        "h": "Initialization order",
        "p": [
          "Create the mint with the Token-2022 program and space for the extensions (including the metadata strings you will write), or allocate enough base space up front because metadata fields are fixed at initialization. Initialize the metadata pointer with the mint as the metadata address, then initialize the token metadata with the program. The payer funds any extra rent for the larger mint."
        ],
        "code": {
          "lines": [
            "import { ExtensionType, createInitializeMetadataPointerInstruction, createInitializeTokenMetadataInstruction } from \"@solana/spl-token\";",
            "// mint created with ExtensionType.MetadataPointer and ExtensionType.TokenMetadata",
            "const ptrIx = createInitializeMetadataPointerInstruction(mint, updateAuthority, mint, token2022Program);",
            "const metaIx = createInitializeTokenMetadataInstruction({",
            "  programId: token2022Program, metadata: mint, updateAuthority,",
            "  mint, name: \"My Token\", symbol: \"MTK\", uri: \"https://example.com/meta.json\"",
            "});"
          ]
        }
      },
      {
        "h": "What the metadata holds",
        "p": [
          "The token metadata fields include update authority, mint, name, symbol, URI and an optional list of additional key-value entries. The update authority can modify these fields later with the update token metadata instruction. The URI points to off-chain JSON with the image and attributes in the usual token metadata style."
        ],
        "table": {
          "head": [
            "Field",
            "Purpose"
          ],
          "rows": [
            [
              "Name",
              "Token display name"
            ],
            [
              "Symbol",
              "Short ticker"
            ],
            [
              "URI",
              "Link to off-chain metadata JSON and image"
            ],
            [
              "Update authority",
              "Who may change metadata fields"
            ],
            [
              "Additional metadata",
              "Extra key-value entries stored in the mint"
            ]
          ]
        }
      },
      {
        "h": "Metadata pointer can point elsewhere",
        "p": [
          "The metadata pointer's address does not have to be the mint. It can point to a separate account that holds token metadata for the mint, which is how an external metadata account is associated with a Token-2022 mint. The pointer also stores an authority that can change the pointer if allowed. For most issuers, embedding directly in the mint is simplest because there is one account to query."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which extensions do I need for embedded Token-2022 metadata?",
        "a": "MetadataPointer and TokenMetadata, both enabled on the mint created with the Token-2022 program."
      },
      {
        "q": "Where does embedded metadata live?",
        "a": "Inside the mint account's extension bytes, because the metadata pointer names the mint itself as the metadata address."
      },
      {
        "q": "Who can update the metadata?",
        "a": "The update authority passed to the initialize token metadata instruction, unless the authority is set to none making it immutable."
      },
      {
        "q": "Does the mint need extra rent for embedded metadata?",
        "a": "Yes. Adding metadata enlarges the mint account, so more rent-exempt lamports are required."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Seeing the metadata pointer and token metadata in jsonParsed output."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-immutable.html",
        "t": "Immutable token metadata",
        "d": "Making the update authority immutable when the metadata is final."
      },
      {
        "h": "/qa/crypto-soldefi-t22-rent-larger-account.html",
        "t": "Why Token-2022 accounts cost more rent",
        "d": "How extra extension space increases the rent deposit."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-default-account-state-update",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Can I change the default account state of a Token-2022 mint later?",
    "shortQ": "Yes. A Token-2022 mint with the default account state extension has a defaultAccountState authority that can update the state between initialized and frozen. The new default applies only to token accounts created after the update; existing token accounts keep the state they already have.",
    "title": "Token-2022 Default Account State: Updating It Later | AutoCat",
    "desc": "Token-2022 default account state can be updated later by its authority, switching new accounts between initialized and frozen. Existing token accounts keep their current state.",
    "keywords": "token-2022 default account state update, defaultAccountState extension, new token accounts frozen, token-2022 update default state, default account state authority",
    "lede": "The default account state extension decides whether token accounts created for a mint start initialized or frozen. It is common for regulated tokens to start frozen so holders must be approved before they can transfer. The authority can change the default later with the update default account state instruction, which is useful when a project switches from a gated launch to open trading or the reverse.",
    "short": [
      {
        "b": "Authority can change the default.",
        "t": "The defaultAccountState authority updates the mint's default between initialized and frozen."
      },
      {
        "b": "Only new accounts are affected.",
        "t": "Token accounts that already exist keep their current state when the default changes."
      },
      {
        "b": "Freezing is separate.",
        "t": "Existing accounts are frozen or thawed individually by the mint freeze authority."
      }
    ],
    "blocks": [
      {
        "h": "Updating the default",
        "p": [
          "The mint must have the default account state extension enabled at creation, with an authority. That authority signs the update instruction with the new state value (initialized or frozen). Accounts created afterward start in the new default state; accounts already on chain are untouched."
        ],
        "code": {
          "lines": [
            "import { createUpdateDefaultAccountStateInstruction, AccountState } from \"@solana/spl-token\";",
            "const ix = createUpdateDefaultAccountStateInstruction(",
            "  mint, authority, AccountState.Initialized, [], token2022Program",
            ");",
            "// later switch back to frozen for new accounts:",
            "// AccountState.Frozen"
          ]
        }
      },
      {
        "h": "How the default interacts with freeze authority",
        "p": [
          "Two authorities are involved: the default account state authority controls the default for future accounts, while the mint's freeze authority can freeze or thaw any existing token account individually. To unfreeze holders at launch you thaw each account or have them create accounts after you switch the default to initialized, so plan the launch order accordingly."
        ],
        "table": {
          "head": [
            "Action",
            "Who signs",
            "Effect"
          ],
          "rows": [
            [
              "Update default to initialized",
              "Default account state authority",
              "New token accounts start usable"
            ],
            [
              "Update default to frozen",
              "Default account state authority",
              "New token accounts start frozen"
            ],
            [
              "Thaw an existing account",
              "Mint freeze authority",
              "That account can transfer"
            ],
            [
              "Freeze an existing account",
              "Mint freeze authority",
              "That account cannot transfer"
            ]
          ]
        }
      },
      {
        "h": "Removing or keeping the extension",
        "p": [
          "If the authority is set to none, the default can no longer be changed and the last value stays forever. Setting the authority to none while the default is frozen would lock out all future accounts from transacting, so be careful with an immutable default. Check whether wallets and exchanges create accounts on demand before assuming a frozen default will be handled smoothly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the Token-2022 default account state be changed after mint creation?",
        "a": "Yes. The defaultAccountState authority can update it between initialized and frozen at any time."
      },
      {
        "q": "Does changing the default affect existing token accounts?",
        "a": "No. Only token accounts created after the update use the new default; existing accounts keep their current state."
      },
      {
        "q": "How do I unfreeze an account that started frozen?",
        "a": "The mint freeze authority thaws that specific token account with the thaw instruction, or the holder creates a new account after the default is initialized."
      },
      {
        "q": "Can I disable the default account state extension later?",
        "a": "No. The extension stays on the mint; you can only change the default value while the authority still exists."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-account-frozen-by-issuer.html",
        "t": "Why a token account is frozen by the issuer",
        "d": "Freeze authority and default account state in practice."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Seeing defaultAccountState in parsed mint data."
      },
      {
        "h": "/qa/crypto-soldefi-t22-create-transfer-fee-cli.html",
        "t": "Creating a Token-2022 mint",
        "d": "How extensions are chosen when the mint is created."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-transfer-hook-extra-account-meta",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is a transfer hook ExtraAccountMetaList PDA?",
    "shortQ": "It is a program-derived account owned by your transfer hook program that lists the extra accounts the hook needs on every transfer, such as config accounts or PDAs. It is derived from the mint with the seeds extra-account-metas and the mint address. Token-2022 reads it during a transfer to resolve and pass those extra accounts to your hook.",
    "title": "Token-2022 Transfer Hook ExtraAccountMetaList | AutoCat",
    "desc": "The ExtraAccountMetaList PDA tells Token-2022 which extra accounts to pass to your transfer hook on each transfer. It is seeded by the mint and initialized by your hook program.",
    "keywords": "token-2022 transfer hook extra account meta list, extra-account-metas pda, execute instruction transfer hook, transfer hook accounts, initialize extra account meta list",
    "lede": "A transfer hook program runs on every transfer of a Token-2022 mint, but it often needs accounts the transfer instruction did not include, for example an allow-list config, a counter or a PDA. The ExtraAccountMetaList is an account your hook program owns that lists these extra accounts and how to derive them. Before invoking the hook, Token-2022 locates this list using seeds and resolves each entry into a concrete account passed to the hook.",
    "short": [
      {
        "b": "It is owned by the hook program.",
        "t": "Your program initializes and owns the list PDA for each mint that uses your hook."
      },
      {
        "b": "Seeds include the mint.",
        "t": "The address is derived from the program with seeds extra-account-metas and the mint pubkey."
      },
      {
        "b": "It lists extra accounts to resolve.",
        "t": "Each entry describes a fixed address, a public key from the instruction or a PDA with seeds; Token-2022 resolves them and appends them to the hook accounts."
      }
    ],
    "blocks": [
      {
        "h": "How the list is used during a transfer",
        "p": [
          "When a transfer instruction runs on a mint with a transfer hook, Token-2022 finds the hook program from the mint's transfer hook extension, derives the ExtraAccountMetaList PDA and reads it. It resolves each entry and passes the resulting accounts to your hook's Execute instruction after the standard hook accounts (mint, source, destination, owner, amount and so on). If the list account is missing, the transfer fails validation."
        ],
        "table": {
          "head": [
            "Account",
            "Role"
          ],
          "rows": [
            [
              "Mint",
              "Defines the transfer hook program and extension data"
            ],
            [
              "ExtraAccountMetaList PDA",
              "Owned by the hook program; lists accounts to resolve"
            ],
            [
              "Resolved extra accounts",
              "Appended to the accounts passed to Execute"
            ],
            [
              "Transfer hook program",
              "Invoked at the end of the transfer to validate or record"
            ]
          ]
        },
        "code": {
          "lines": [
            "import { PublicKey } from \"@solana/web3.js\";",
            "const [extraMetasPda] = await PublicKey.findProgramAddress(",
            "  [Buffer.from(\"extra-account-metas\"), mint.toBuffer()],",
            "  hookProgramId",
            ");",
            "// read it to see the configured extra accounts for this mint"
          ]
        }
      },
      {
        "h": "Initializing the list in your program",
        "p": [
          "The spl-transfer-hook-interface crate provides an initialize instruction that takes a vector of ExtraAccountMeta entries. Each entry can point to a fixed public key, a public key passed in the outer instruction, or a PDA derived from seeds and the known accounts. Your program stores the list in the PDA and validates it when executing."
        ]
      },
      {
        "h": "Common mistakes",
        "p": [
          "Forgetting to initialize the ExtraAccountMetaList for a new mint causes every transfer to fail. Hard-coding the list's address instead of deriving it with the mint breaks when you launch another mint. Using the wrong seed string or program ID produces a PDA the Token-2022 program never finds, and then the hook receives fewer accounts than it expects."
        ]
      }
    ],
    "faq": [
      {
        "q": "What seeds derive the ExtraAccountMetaList PDA?",
        "a": "The ASCII string extra-account-metas followed by the mint public key, derived under the transfer hook program ID."
      },
      {
        "q": "Who owns the ExtraAccountMetaList account?",
        "a": "The transfer hook program, which also initializes it and validates it during execution."
      },
      {
        "q": "What happens if the ExtraAccountMetaList is missing?",
        "a": "Token-2022 cannot resolve the hook's extra accounts and the transfer fails during hook validation."
      },
      {
        "q": "Can the list include PDAs derived at transfer time?",
        "a": "Yes. Entries can describe PDAs with seeds so Token-2022 derives the required accounts from the accounts already in the transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-transfer-hook-account-validation.html",
        "t": "Transfer hook validation",
        "d": "What your hook must check and why it can be invoked more than once."
      },
      {
        "h": "/errors/token-2022-transfer-hook-failed.html",
        "t": "Transfer hook failed",
        "d": "What a failed transfer hook error looks like."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Transfer hook as a risk factor to inspect before buying."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-transfer-hook-account-validation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Why does my transfer hook get called twice or fail validation?",
    "shortQ": "Token-2022 calls your hook once per transfer instruction through the Execute instruction, so a transaction that performs two transfers triggers it twice. Validation failures come from checking accounts in the wrong order, missing the ExtraAccountMetaList, or not using the transfer hook interface validation helper. Use the spl-transfer-hook-interface onchain execute helper to check discriminator, program ID and account order.",
    "title": "Token-2022 Transfer Hook Validation and Invocation | AutoCat",
    "desc": "Your Token-2022 transfer hook runs on every transfer and can run twice in one transaction with two transfers. Validate accounts in order with the transfer hook interface to avoid failures.",
    "keywords": "token-2022 transfer hook called twice, transfer hook validation, onchain execute helper, transfer hook account order, execute discriminator transfer hook",
    "lede": "A transfer hook is a program Token-2022 calls at the end of each transfer of the mint. It receives a fixed set of standard accounts plus whatever the ExtraAccountMetaList resolves. It runs once per transfer instruction, and a transaction with two transfers calls it twice. Most failures come from the hook's own validation being too strict or too loose about how those accounts arrive.",
    "short": [
      {
        "b": "Once per transfer instruction.",
        "t": "Two transfers in one transaction invoke the hook twice, which is expected behaviour."
      },
      {
        "b": "Validate with the interface helper.",
        "t": "The spl-transfer-hook-interface onchain execute helper checks the Execute discriminator, program ID and account order."
      },
      {
        "b": "Missing extra metas fail first.",
        "t": "If the ExtraAccountMetaList PDA is missing or wrong, the transfer fails before your hook code runs."
      }
    ],
    "blocks": [
      {
        "h": "What the hook receives",
        "p": [
          "The standard accounts come first in a defined order: source token account, mint, destination token account, owner, and for transfer-checked also the mint again plus extra accounts for the transfer. Then come the resolved extra accounts from the ExtraAccountMetaList. Using the interface helper avoids hard-coding this layout and keeps the hook compatible with extension combinations."
        ],
        "code": {
          "lines": [
            "use spl_transfer_hook_interface::onchain::{execute, ExecuteInstruction};",
            "use solana_program::{entrypoint::ProgramResult, program_error::ProgramError, account_info::AccountInfo, pubkey::Pubkey};",
            "",
            "pub fn process_execute(ctx: &ExecuteInstruction, accounts: &[AccountInfo]) -> ProgramResult {",
            "  // ctx.amount, ctx.mint, ctx.source, ctx.destination, ctx.owner, ctx.extra_data",
            "  check_program_account(&ctx.program_id)?;",
            "  // validate extra accounts against your ExtraAccountMetaList",
            "  Ok(())",
            "}"
          ]
        }
      },
      {
        "h": "Why validation fails",
        "p": [
          "Common failures are a wrong ExtraAccountMetaList address, failing to verify that the mint is your mint, assuming a fixed number of accounts when extensions add more, or not checking the program ID that the transfer hook extension points to. Also ensure your hook instruction handler routes the Execute discriminator correctly; Token-2022 calls the hook with a specific 8-byte discriminator, not your program's own instruction."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause"
          ],
          "rows": [
            [
              "Transfer fails before hook logs",
              "ExtraAccountMetaList missing or wrong PDA"
            ],
            [
              "Hook runs and returns error",
              "Validation rejected account or amount"
            ],
            [
              "Hook called twice in one transaction",
              "Two transfer instructions in the transaction"
            ],
            [
              "Hook not called at all",
              "Mint's transfer hook extension points elsewhere or is disabled"
            ]
          ]
        }
      },
      {
        "h": "Design guidance",
        "p": [
          "Keep the hook cheap and idempotent because it runs on every token movement, including transfers through DEX routers that may move the token several times in one transaction. Avoid calling back into the Token-2022 program from the hook without care, since re-entrancy can create confusing call patterns. Test with a transaction that includes two transfers to confirm your accounting handles repeat calls."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it normal for a transfer hook to run twice in one transaction?",
        "a": "Yes, if the transaction contains two transfer instructions for that mint, Token-2022 invokes the hook once for each transfer."
      },
      {
        "q": "How should my program parse the transfer hook accounts?",
        "a": "Use the spl-transfer-hook-interface onchain execute helper, which validates the discriminator, program ID and account ordering for you."
      },
      {
        "q": "Why does the transfer fail before my hook logs anything?",
        "a": "Token-2022 could not find or resolve the ExtraAccountMetaList PDA, so it rejected the transfer during hook validation."
      },
      {
        "q": "What discriminator does Token-2022 use when calling my hook?",
        "a": "It sends the Execute instruction defined by the transfer hook interface, not your program's custom instruction discriminators."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-transfer-hook-extra-account-meta.html",
        "t": "ExtraAccountMetaList PDA",
        "d": "How the extra accounts are configured and resolved."
      },
      {
        "h": "/errors/token-2022-transfer-hook-failed.html",
        "t": "Transfer hook failed",
        "d": "The token program error when a transfer hook reverts."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "How a transfer hook affects buyers and integrators."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-confidential-transfer-enable-steps",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I enable confidential transfers on a Token-2022 account?",
    "shortQ": "The mint must have the confidential transfer mint extension enabled with an authority. Then configure each token account for confidential transfers with an ElGamal decryption key and a zero-knowledge proof, deposit tokens into the confidential balance, apply the pending balance and use confidential transfer instructions with proofs. The SDK @solana/spl-token provides helpers for each step.",
    "title": "Token-2022 Confidential Transfers: Account Setup | AutoCat",
    "desc": "Enable Token-2022 confidential transfers: mint extension with auditor and authority, configure token account with decryption key and proof, deposit, apply pending balance and transfer confidentially.",
    "keywords": "token-2022 confidential transfer setup, configure account proof, confidential transfer mint extension, deposit confidential balance, apply pending balance, spl-token confidential",
    "lede": "Confidential transfers hide token amounts on chain using additively homomorphic encryption and zero-knowledge proofs. Setting them up takes several steps: the mint opts into the confidential transfer extension, each holder configures their token account with an encryption key, and tokens move between public and confidential balances. Only the amounts are hidden; sender and recipient accounts remain visible.",
    "short": [
      {
        "b": "Mint opts in first.",
        "t": "The mint must have the confidential transfer mint extension, which only the mint authority can initialize."
      },
      {
        "b": "Accounts configure a key.",
        "t": "A token account is configured with an ElGamal keypair so balances can be encrypted to the owner."
      },
      {
        "b": "Move funds between balances.",
        "t": "Deposit moves public tokens to confidential balance; apply pending and confidential transfer settle updates."
      }
    ],
    "blocks": [
      {
        "h": "The setup sequence",
        "p": [
          "Mint authority initializes the confidential transfer mint extension (with optional auditor keys and auto-approve setting). A holder then generates an ElGamal keypair, configures the token account with a proof that the key is well-formed, deposits tokens from public balance, and applies the pending balance. After that, confidential transfers use zero-knowledge proofs generated client-side."
        ],
        "table": {
          "head": [
            "Step",
            "Signed by",
            "Effect"
          ],
          "rows": [
            [
              "Initialize mint extension",
              "Mint authority",
              "Enables confidential transfers for the mint"
            ],
            [
              "Configure token account",
              "Account owner",
              "Sets decryption key and opens confidential balance"
            ],
            [
              "Deposit",
              "Account owner",
              "Moves public tokens into confidential pending balance"
            ],
            [
              "Apply pending balance",
              "Account owner",
              "Moves pending credits into available balance"
            ],
            [
              "Confidential transfer",
              "Source owner",
              "Moves encrypted amount with a proof"
            ]
          ]
        }
      },
      {
        "h": "Client responsibilities",
        "p": [
          "The owner must keep the ElGamal secret key safely; losing it means losing the ability to decrypt the account's confidential balance. Proof generation can be costly, so the SDK caches proof context data per mint. The token account setup requires a recent blockhash and the account must have been created with enough space for the confidential transfer account extension."
        ],
        "code": {
          "lines": [
            "import { getOrCreateAssociatedTokenAccount, configureAccount } from \"@solana/spl-token\";",
            "// holder side sketch",
            "const { publicKey, secretKey } = generateElGamalKeypair();",
            "await configureAccount(connection, payer, account, mint, { publicKey, secretKey }).rpc();",
            "// deposit public -> confidential, then applyPendingBalance"
          ]
        }
      },
      {
        "h": "Limitations",
        "p": [
          "Confidential transfers require the owner to be online to decrypt balances and generate proofs, which makes them a poor fit for simple wallets and exchanges that expect a visible balance. The pending balance mechanism also means received amounts need an apply step before they can be spent. Auditor keys let an issuer or regulator decrypt amounts for compliance if the issuer configures them."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who enables confidential transfers on the mint?",
        "a": "The mint authority initializes the confidential transfer mint extension; the authority can later update settings such as the confidential transfer authority."
      },
      {
        "q": "What does configuring a token account for confidential transfers require?",
        "a": "An ElGamal decryption keypair generated by the owner and a zero-knowledge proof proving the key is correctly formed, submitted with the configure instruction."
      },
      {
        "q": "Are sender and recipient hidden in confidential transfers?",
        "a": "No. The accounts and their addresses remain public; the amounts are encrypted and hidden."
      },
      {
        "q": "What happens if I lose the ElGamal secret key?",
        "a": "You can no longer decrypt the confidential balance for that account; keep the key backed up securely."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-confidential-transfer-fee.html",
        "t": "Confidential transfer fee",
        "d": "How fees work when a confidential transfer mint also charges a fee."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-mint-burn.html",
        "t": "Confidential mint and burn",
        "d": "Hiding minted and burned amounts."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Confidential transfer extensions to inspect before buying."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-confidential-transfer-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is Token-2022 confidential transfer fee, and why is it required?",
    "shortQ": "Confidential transfer fee is the Token-2022 extension that lets a confidential transfer mint also charge a transfer fee, collecting withheld fees in a way compatible with hidden amounts. It is required because the program rejects a mint that combines the transfer fee config and confidential transfer mint extensions without also enabling the confidential transfer fee config.",
    "title": "Token-2022 Confidential Transfer Fee Explained | AutoCat",
    "desc": "Confidential transfer fee is Token-2022's extension for charging fees on confidential transfers. It is required whenever a mint has both transfer fee and confidential transfer extensions.",
    "keywords": "token-2022 confidential transfer fee, confidentialTransferFeeConfig, transfer fee confidential mint, token-2022 extension conflict fee, withheld confidential fee",
    "lede": "Transfer fees and confidential transfers can coexist on a Token-2022 mint, but not naively: a plain fee would leak information about the hidden transfer amount. The confidential transfer fee extension handles fees for confidential transfers with ciphertexts and a dedicated authority to harvest withheld fees. For that reason the program requires it whenever both a transfer fee and confidential transfers are configured on the same mint.",
    "short": [
      {
        "b": "It bridges fee and privacy.",
        "t": "The extension lets fees be computed on confidential transfers without revealing the amount publicly."
      },
      {
        "b": "Required with both features.",
        "t": "A mint with transfer fee config and confidential transfer mint must also enable confidential transfer fee config."
      },
      {
        "b": "Fees are harvested by an authority.",
        "t": "The confidential transfer fee authority harvests withheld confidential fees and must convert them before public use."
      }
    ],
    "blocks": [
      {
        "h": "Why it is mandatory",
        "p": [
          "Token-2022 validates extension combinations at mint initialization. Transfer fee config plus confidential transfer mint without confidential transfer fee config returns InvalidExtensionCombination. The reason is behavioural: with confidential amounts, the standard fee logic cannot compute and withhold fees without a separate confidential pathway, so the program refuses the risky combination rather than silently allowing incorrect fees."
        ],
        "table": {
          "head": [
            "Mint extensions",
            "Allowed",
            "Error if missing"
          ],
          "rows": [
            [
              "Transfer fee + confidential transfer mint",
              "Only with confidential transfer fee config",
              "InvalidExtensionCombination 0x33"
            ],
            [
              "Transfer fee only",
              "Yes",
              "None"
            ],
            [
              "Confidential transfer mint only",
              "Yes",
              "None"
            ],
            [
              "Confidential transfer fee without confidential transfer mint",
              "Not useful and rejected",
              "Extension mismatch"
            ]
          ]
        }
      },
      {
        "h": "How fees are represented",
        "p": [
          "Fees withheld from confidential transfers are stored in encrypted form on the recipient token account as part of the confidential transfer account data, tracked separately from the available and pending balances. The withdraw authority harvests withheld tokens from accounts into a destination account, similar to the public transfer fee withdrawal but with proofs where needed."
        ]
      },
      {
        "h": "Operational notes",
        "p": [
          "The confidential transfer fee authority is separate from the transfer fee config authority. Fees harvested from confidential accounts may first land in a pending or public balance that the authority must process before the tokens are spendable. Clients must update to SDK versions that understand the extension, since older tooling may decode the account incorrectly or fail to build the harvest instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Token-2022 require confidential transfer fee config?",
        "a": "When a mint combines transfer fees and confidential transfers, fees must be computed and withheld without revealing amounts, so the program requires the dedicated confidential transfer fee extension."
      },
      {
        "q": "What error appears if the extension is missing?",
        "a": "InvalidExtensionCombination, Token-2022 custom error 0x33 (decimal 51)."
      },
      {
        "q": "Who harvests confidential transfer fees?",
        "a": "The confidential transfer fee authority, using the harvest instruction to move withheld fees from token accounts."
      },
      {
        "q": "Do confidential transfer fees hide the fee amount?",
        "a": "Yes. Fee amounts on confidential transfers are handled in encrypted form rather than as public withheld amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "InvalidExtensionCombination errors",
        "d": "The compatibility rule that makes this extension mandatory."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-transfer-enable-steps.html",
        "t": "Confidential transfer setup steps",
        "d": "Configuring accounts before transferring confidentially."
      },
      {
        "h": "/qa/crypto-soldefi-t22-transfer-fee-formula-rounding.html",
        "t": "Public transfer fee formula",
        "d": "How fees are computed when amounts are visible."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-confidential-mint-burn",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What is Token-2022 confidential mint and burn?",
    "shortQ": "Confidential mint and burn is a Token-2022 extension that lets a mint authority and token holders mint or burn tokens with encrypted amounts, keeping the amount hidden while the total supply changes. It is required when a non-transferable mint also uses confidential transfers, and it pairs with the confidential transfer mint extension.",
    "title": "Token-2022 Confidential Mint and Burn | AutoCat",
    "desc": "Token-2022 confidential mint and burn hides minted and burned amounts using encrypted amounts and proofs. It is required for non-transferable confidential mints and controlled by authorities.",
    "keywords": "token-2022 confidential mint burn, confidentialMintBurn extension, hidden supply change token-2022, non-transferable confidential mint, confidential mint authority",
    "lede": "Confidential transfers hide movement amounts, but the mint and burn paths also affect supply. The confidential mint and burn extension lets the mint authority mint encrypted amounts and lets holders burn encrypted amounts, with zero-knowledge proofs verifying the operations without exposing values. It complements the confidential transfer mint extension and is required in one compatibility case: a non-transferable mint that also enables confidential transfers.",
    "short": [
      {
        "b": "Hides minted and burned amounts.",
        "t": "Supply changes are processed with encrypted amounts and proofs instead of public numbers."
      },
      {
        "b": "Mint and burn authorities apply.",
        "t": "The mint authority mints confidentially; token account owners burn from their confidential balance."
      },
      {
        "b": "Required for one combination.",
        "t": "A non-transferable mint with confidential transfers must also enable confidential mint and burn."
      }
    ],
    "blocks": [
      {
        "h": "How it fits with confidential transfers",
        "p": [
          "Confidential transfers live on token accounts with encrypted available and pending balances. The confidential mint and burn extension adds mint and burn instructions that operate on those encrypted balances with proofs. The mint's confidential transfer configuration decides whether newly minted amounts go to the recipient's pending balance, which then needs an apply step before spending."
        ],
        "table": {
          "head": [
            "Extension combination",
            "Requirement"
          ],
          "rows": [
            [
              "Non-transferable + confidential transfer mint",
              "Confidential mint and burn must also be enabled"
            ],
            [
              "Confidential mint and burn alone",
              "Not useful without confidential transfer mint"
            ],
            [
              "Confidential transfer mint only",
              "Mint and burn stay on the public path"
            ]
          ]
        }
      },
      {
        "h": "What clients need",
        "p": [
          "Operations use the Token-2022 confidential transfer SDK instructions for confidential mint and burn, with proofs generated client-side from the ElGamal key and amount ciphertexts. Because mint amounts are encrypted, explorers will not show a plain supply change; wallets and dashboards should read the confidential extension fields and decrypt where the key is available."
        ]
      },
      {
        "h": "Compliance view",
        "p": [
          "Issuers can configure auditor keys on the confidential transfer mint so a designated auditor can decrypt amounts for regulatory purposes. Without an auditor key, the mint authority cannot see transfer amounts either, only the encrypted balances. This makes confidential mint and burn a deliberate trade-off between privacy and transparency, so document who holds keys and why."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does confidential mint and burn hide?",
        "a": "The amount minted or burned; the transaction and accounts are public, but the quantity is encrypted and verified with proofs."
      },
      {
        "q": "When is confidential mint and burn required?",
        "a": "When a mint is both non-transferable and uses confidential transfers; Token-2022 rejects that combination without confidential mint and burn."
      },
      {
        "q": "Who can mint confidentially?",
        "a": "The mint authority, using the confidential mint instruction and the mint's confidential transfer mint configuration."
      },
      {
        "q": "Can auditors still see amounts?",
        "a": "Yes, if the issuer configured auditor ElGamal public keys on the confidential transfer mint extension, the auditor can decrypt the amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-confidential-transfer-enable-steps.html",
        "t": "Confidential transfer setup",
        "d": "Keys and account configuration needed before confidential operations."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-transfer-fee.html",
        "t": "Confidential transfer fee",
        "d": "How transfer fees work on confidential mints."
      },
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "Extension combinations",
        "d": "The rule that requires this extension with non-transferable confidential mints."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-required-memo-format",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What memo does the Token-2022 required-memo extension accept?",
    "shortQ": "A mint with the memo transfer extension requires a signed SPL Memo instruction in the same transaction before any transfer of its token accounts. The memo content is arbitrary UTF-8 text; the program only requires that a memo signed by the token account owner (or delegate) appears before the transfer. Exchanges use it to attach a deposit identifier.",
    "title": "Token-2022 Memo Transfer: Format and Instruction | AutoCat",
    "desc": "Token-2022 required memo (memoTransfer extension) needs an SPL Memo instruction signed by the token account owner before the transfer. No fixed format is enforced; the memo is free text.",
    "keywords": "token-2022 required memo, memoTransfer extension, spl memo instruction transfer, token-2022 transfer needs memo, memo before transfer solved",
    "lede": "Some issuers want every transfer of their token to carry a note, often a deposit reference that an exchange or payment processor uses to credit the right account. The Token-2022 memo transfer extension enforces this: a transfer from a token account with the extension enabled must be preceded by an SPL Memo instruction signed by that account's owner or delegate. If no valid memo appears before the transfer, the instruction fails.",
    "short": [
      {
        "b": "Memo must precede the transfer.",
        "t": "The Memo instruction has to appear earlier in the same transaction than the transfer it covers."
      },
      {
        "b": "Memo is signed by the owner.",
        "t": "The memo instruction must be signed by the token account owner or its delegate."
      },
      {
        "b": "Format is free text.",
        "t": "The extension does not enforce a memo format; the memo is just UTF-8 data from the SPL Memo program."
      }
    ],
    "blocks": [
      {
        "h": "Building a transfer with a memo",
        "p": [
          "Add an instruction to the SPL Memo program (MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr) with the memo bytes as data and the owner's signature on the transaction, then place the token transfer instruction after it. The extension is enabled per token account with the enable required transfer memos instruction."
        ],
        "code": {
          "lines": [
            "import { createMemoInstruction } from \"@solana/spl-memo\";",
            "import { createTransferCheckedInstruction } from \"@solana/spl-token\";",
            "const memoIx = createMemoInstruction(\"deposit:4821\", [owner.publicKey]);",
            "const transferIx = createTransferCheckedInstruction(source, mint, destination, owner, amount, decimals, [], token2022Program);",
            "// order matters: memo first, transfer second",
            "new Transaction().add(memoIx, transferIx);"
          ]
        }
      },
      {
        "h": "What the program checks",
        "p": [
          "At transfer time the Token-2022 program scans earlier instructions in the transaction for an SPL Memo instruction whose signer includes the token account's owner or delegate. It does not parse the memo text, so any UTF-8 string works and the length is limited only by transaction size. A memo placed after the transfer does not count."
        ],
        "table": {
          "head": [
            "Condition",
            "Result"
          ],
          "rows": [
            [
              "Memo instruction before transfer, signed by owner",
              "Transfer succeeds"
            ],
            [
              "Memo missing or after transfer",
              "Transfer fails"
            ],
            [
              "Memo not signed by owner or delegate",
              "Transfer fails"
            ],
            [
              "Token account has memo transfer extension disabled",
              "No memo required"
            ]
          ]
        }
      },
      {
        "h": "Practical use",
        "p": [
          "Exchanges and custodians can give each user a memo tag and enable the extension on their token accounts, making sure deposits without the tag are rejected. Users sending the token must include the memo in the same transaction; a wallet that does not support memos will produce failing transfers. Keep memos short and ASCII where possible for display and parsing on the recipient side."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Token-2022 enforce a specific memo format?",
        "a": "No. The extension only requires an SPL Memo instruction signed by the account owner or delegate before the transfer; the text is free UTF-8."
      },
      {
        "q": "Where must the memo instruction be placed?",
        "a": "It must come before the transfer instruction in the same transaction, otherwise the memo is not counted and the transfer fails."
      },
      {
        "q": "Which account enables the memo requirement?",
        "a": "The memo transfer extension is enabled on the token account by its owner, not on the mint."
      },
      {
        "q": "Which program ID sends the memo?",
        "a": "The SPL Memo program, MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr, with the memo text as instruction data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-rent-larger-account.html",
        "t": "Why Token-2022 accounts need more rent",
        "d": "Account extensions like memo transfer add bytes and rent."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Checking whether a token account requires memos."
      },
      {
        "h": "/qa/solana-memo-utf8-bytes-1232-limit.html",
        "t": "Memo size and the 1232-byte limit",
        "d": "How memo length interacts with transaction size."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-rent-larger-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Why is a Token-2022 token account's rent higher than a 165-byte SPL account?",
    "shortQ": "A classic SPL token account is a fixed 165 bytes. A Token-2022 token account adds extension data after the base layout, such as cpiGuard, memoTransfer or transferFeeAmount, so its size is 165 plus the extension bytes. Rent-exempt deposit scales with account size, so Token-2022 accounts cost more lamports to keep alive.",
    "title": "Token-2022 Account Rent and Extension Space | AutoCat",
    "desc": "Token-2022 token accounts cost more rent than 165-byte SPL accounts because every enabled extension appends bytes. Calculate the size and fund the rent-exempt minimum for the exact account.",
    "keywords": "token-2022 token account rent, 165 bytes vs token-2022 size, token-2022 extensions account size, rent exempt token-2022 account, getMinimumBalanceForRentExemption token account",
    "lede": "Rent-exempt lamports on Solana are proportional to an account's byte size. The classic SPL token account is exactly 165 bytes. Token-2022 begins with the same base layout but appends an account type byte and extension data for each extension enabled on the account or required by its mint, such as memo transfer, CPI guard, immutable owner or transfer fee withheld amounts. The larger account needs a larger rent deposit.",
    "short": [
      {
        "b": "Rent scales with bytes.",
        "t": "The rent-exempt minimum is proportional to account size, so extra extension bytes raise the deposit."
      },
      {
        "b": "Token-2022 adds extension bytes.",
        "t": "Each extension on the token account appends its own fixed-size data after the base layout."
      },
      {
        "b": "Fund the actual size.",
        "t": "Use getMinimumBalanceForRentExemption on the real account size or let the token program's helper compute it."
      }
    ],
    "blocks": [
      {
        "h": "How size is determined",
        "p": [
          "The base token account is 165 bytes. The Token-2022 program uses an account type byte and extension padding or TLV data: accounts that share extensions with the mint (like transfer fee amounts) allocate space for those extensions at creation. Enabling an extension later on an existing account requires reallocating space first, which is why the extension-enable instructions expect extra lamports for the larger account."
        ],
        "table": {
          "head": [
            "Account",
            "Approximate size",
            "Rent relative to classic"
          ],
          "rows": [
            [
              "Classic SPL token account",
              "165 bytes",
              "Baseline"
            ],
            [
              "Token-2022 base account",
              "170 bytes with account type",
              "Slightly higher"
            ],
            [
              "Plus memoTransfer or cpiGuard",
              "Adds extension bytes",
              "Higher still"
            ],
            [
              "Mint with metadata or transfer fee",
              "Mint base plus extension data",
              "Much higher than 82-byte mint"
            ]
          ]
        }
      },
      {
        "h": "Calculating the deposit",
        "p": [
          "After creating the account, read its actual size or compute it from the extension types and call getMinimumBalanceForRentExemption for that size. The @solana/spl-token helpers compute the required space when creating token accounts and when enabling extensions, so passing the right extension list avoids underfunding."
        ],
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(tokenAccount);",
            "console.log(\"size\", info.data.length, \"lamports\", info.lamports);",
            "const rent = await connection.getMinimumBalanceForRentExemption(info.data.length);",
            "console.log(\"rent-exempt minimum\", rent, \"extra\", info.lamports - rent);"
          ]
        }
      },
      {
        "h": "Recovering and budgeting",
        "p": [
          "The deposit is recoverable when the token account is closed by its owner. For an airdrop or onboarding flow that creates many Token-2022 accounts, budget for the larger rent per account and consider whether extensions like CPI guard need to be enabled on accounts you create for users. Wallets usually fund the correct amount automatically when they create accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much bigger is a Token-2022 token account than an SPL account?",
        "a": "At minimum it adds the account type byte, and each enabled extension appends its own data; the exact size depends on the extensions."
      },
      {
        "q": "How do I calculate the rent for a Token-2022 account?",
        "a": "Read the account size with getAccountInfo and pass it to getMinimumBalanceForRentExemption, or use the spl-token helpers that compute required space."
      },
      {
        "q": "Can I reclaim the extra rent?",
        "a": "Yes. Closing the token account as its owner returns its lamports, including the extra rent for extension bytes."
      },
      {
        "q": "Do Token-2022 mints also cost more rent?",
        "a": "Yes. Extensions such as token metadata or transfer fee config enlarge the mint account and increase its rent-exempt deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "The 165-byte token account layout",
        "d": "The base layout Token-2022 starts with."
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Rent numbers on Solana today",
        "d": "Current rent parameters that determine the lamport deposit."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-account-rent-reclaim.html",
        "t": "Reclaiming token account rent",
        "d": "Closing a token account to recover its deposit."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-invalid-extension-combination",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Why does Token-2022 mint creation fail with InvalidExtensionCombination?",
    "shortQ": "Token-2022 returns InvalidExtensionCombination (custom error 0x33, decimal 51) when the set of extensions on a mint conflicts. Known conflicts include scaled UI amount with interest-bearing config, transfer fee config with confidential transfer mint without confidential transfer fee config, and non-transferable with confidential transfer mint without confidential mint burn. Remove or add the required extension.",
    "title": "Token-2022 InvalidExtensionCombination Errors | AutoCat",
    "desc": "InvalidExtensionCombination is Token-2022 custom error 0x33 (51), raised when a mint enables conflicting extensions. See the known conflicting pairs and how to fix each.",
    "keywords": "token-2022 invalid extension combination, 0x33 error token-2022, conflicting token-2022 extensions, InvalidExtensionCombination fix, spl token error 51",
    "lede": "Token-2022 enforces rules about which extensions may coexist on a mint, because some combinations would make balances or fees ambiguous. When your create-mint or initialize-extensions transaction asks for a conflicting set, the program aborts with <code>InvalidExtensionCombination</code>, Token-2022 custom error 51 or 0x33. The transaction rolls back and no mint is created.",
    "short": [
      {
        "b": "It means conflicting extensions.",
        "t": "The set of extensions passed on the mint violates a compatibility rule."
      },
      {
        "b": "Error is 0x33 / 51.",
        "t": "In logs or meta.err it appears as custom program error 0x33 (decimal 51) from the Token-2022 program."
      },
      {
        "b": "Fix the extension set.",
        "t": "Drop one extension or enable the extension the rule requires alongside the others."
      }
    ],
    "blocks": [
      {
        "h": "The known conflicting pairs",
        "p": [
          "The Token-2022 processor checks combinations explicitly. These are the rules it enforces at mint initialization: scaled UI amount cannot coexist with interest-bearing config; transfer fee config with confidential transfer mint requires confidential transfer fee config; and non-transferable with confidential transfer mint requires confidential mint burn."
        ],
        "table": {
          "head": [
            "Extensions enabled",
            "Verdict",
            "Fix"
          ],
          "rows": [
            [
              "ScaledUiAmount + InterestBearingConfig",
              "Invalid",
              "Keep only one display extension"
            ],
            [
              "TransferFeeConfig + ConfidentialTransferMint",
              "Invalid unless ConfidentialTransferFeeConfig",
              "Add confidential transfer fee config or drop one"
            ],
            [
              "NonTransferable + ConfidentialTransferMint",
              "Invalid unless ConfidentialMintBurn",
              "Add confidential mint burn or drop confidential transfer"
            ]
          ]
        }
      },
      {
        "h": "Finding the error in logs",
        "p": [
          "The failed create-mint transaction shows the Token-2022 program ID failing with custom program error 0x33. In JSON, meta.err is an InstructionError with Custom 51. Because the failure happens at mint initialization, check the extension list your code passes in the account list and instruction data rather than fees or rent."
        ],
        "code": {
          "lines": [
            "// meta.err",
            "// { InstructionError: [ 0, { Custom: 51 } ] }  -> InvalidExtensionCombination (0x33)",
            "// in logs: Program TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb failed: custom program error: 0x33"
          ]
        }
      },
      {
        "h": "Avoiding it",
        "p": [
          "Decide the full extension set before writing code, because extensions cannot be added to a mint after creation. Write a small checklist of the mint's intended features and map each to the extension pair it implies, for example token groups need pointer extensions, confidential transfers need their companion rules. Test on devnet before mainnet so a bad combination fails in a harmless environment."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Token-2022 error InvalidExtensionCombination?",
        "a": "A custom error (0x33, decimal 51) returned when a mint enables extensions that the Token-2022 program does not allow together."
      },
      {
        "q": "Which extension combination does it commonly mean?",
        "a": "Most often scaled UI amount with interest-bearing, or transfer fee or non-transferable combined with confidential transfers without the required companion extension."
      },
      {
        "q": "Can I add the missing companion extension later?",
        "a": "No. Companion extensions must be included when the mint is created, so you need to rebuild the mint with the correct extension set."
      },
      {
        "q": "Where do I see the error code?",
        "a": "In meta.err as InstructionError with Custom 51, or in transaction logs as custom program error 0x33 from the Token-2022 program ID."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-scaling-ui-vs-interest.html",
        "t": "Scaled UI vs interest-bearing",
        "d": "The most common conflicting pair explained."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-transfer-fee.html",
        "t": "Confidential transfer fee",
        "d": "The companion extension required with transfer fees and confidential transfers."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-mint-burn.html",
        "t": "Confidential mint and burn",
        "d": "The companion extension required for non-transferable confidential mints."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-js-spl-token-create-mint",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I create a Token-2022 mint in JavaScript with @solana/spl-token?",
    "shortQ": "Call createMint from @solana/spl-token and pass TOKEN_2022_PROGRAM_ID as the last argument. Pass a new Keypair for the mint, the payer, mint authority, freeze authority (or null) and decimals. Adding extensions requires the createMint instruction variants or extension helpers that include them in the mint account at creation.",
    "title": "Creating a Token-2022 Mint with @solana/spl-token | AutoCat",
    "desc": "Use @solana/spl-token createMint with TOKEN_2022_PROGRAM_ID to make a Token-2022 mint. Add extensions via ExtensionType helpers and the mint keypair, then mint tokens to an account.",
    "keywords": "spl-token createMint token-2022, TOKEN_2022_PROGRAM_ID javascript, create mint token-2022 extensions js, mintTo token-2022, @solana/spl-token token 2022",
    "lede": "The @solana/spl-token library defaults to the classic Token program. To work with Token-2022 you pass the Token-2022 program ID to each function. Creating a mint is the same call as before with an extra argument, and for extensions you choose which ones the mint account should carry before the create instruction runs, because extensions are fixed at initialization.",
    "short": [
      {
        "b": "Pass TOKEN_2022_PROGRAM_ID.",
        "t": "Every spl-token helper that touches the mint or accounts takes the token program ID as an argument."
      },
      {
        "b": "Mint needs a keypair.",
        "t": "createMint generates or accepts a signer for the new mint account."
      },
      {
        "b": "Extensions at creation.",
        "t": "Choose extensions before sending createMint; adding arbitrary extensions later is not possible on mints."
      }
    ],
    "blocks": [
      {
        "h": "A basic Token-2022 mint",
        "p": [
          "Import TOKEN_2022_PROGRAM_ID and pass it where the library accepts a program ID. The mint authority can be a wallet or a PDA; the freeze authority can be null if the token should not freeze accounts. The mint keypair must sign the create transaction."
        ],
        "code": {
          "lines": [
            "import { Connection, Keypair, PublicKey } from \"@solana/web3.js\";",
            "import { createMint, TOKEN_2022_PROGRAM_ID, getOrCreateAssociatedTokenAccount, mintTo } from \"@solana/spl-token\";",
            "const mint = Keypair.generate();",
            "await createMint(connection, payer, mintAuthority, null, 6, mint, undefined, TOKEN_2022_PROGRAM_ID);",
            "const ata = await getOrCreateAssociatedTokenAccount(connection, payer, mint.publicKey, owner, false, undefined, undefined, TOKEN_2022_PROGRAM_ID);",
            "await mintTo(connection, payer, mint.publicKey, ata.address, mintAuthority, 1_000_000, [], undefined, TOKEN_2022_PROGRAM_ID);"
          ]
        }
      },
      {
        "h": "Adding extensions to the mint",
        "p": [
          "With extensions you build the minimal createMint instruction yourself: create the account with space and rent for the extensions, call initializeMint with the required signatures and extension flags, and then run each extension's initialize instruction (for example initialize transfer fee config, metadata pointer or token metadata). The spl-token library exports the individual instruction builders."
        ],
        "table": {
          "head": [
            "Task",
            "Function"
          ],
          "rows": [
            [
              "Create classic or Token-2022 mint",
              "createMint(..., programId)"
            ],
            [
              "Mint tokens to an account",
              "mintTo(..., programId)"
            ],
            [
              "Create or get token account",
              "getOrCreateAssociatedTokenAccount(..., programId)"
            ],
            [
              "Transfer checked",
              "createTransferCheckedInstruction(..., programId)"
            ],
            [
              "Extension init",
              "createInitializeTransferFeeConfigInstruction and siblings"
            ]
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Forgetting TOKEN_2022_PROGRAM_ID on one of the calls creates or queries accounts under the wrong token program, leading to account not found or owner mismatch errors. Assuming createMint can add an extension automatically is another: createMint passes only the basic fields, so extensions need explicit init instructions with adequate account space and rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I make a Token-2022 mint instead of a classic mint?",
        "a": "Pass TOKEN_2022_PROGRAM_ID as the program ID argument to createMint and to every helper that reads or modifies that mint's accounts."
      },
      {
        "q": "Can createMint add transfer fee or metadata extensions?",
        "a": "No. createMint builds an immutable mint with only basic fields; for extensions, construct the create-account and extension init instructions yourself with the right space."
      },
      {
        "q": "Does the mint need to sign its creation?",
        "a": "Yes. Pass a Keypair for the mint so the transaction includes its signature when creating the mint account."
      },
      {
        "q": "What decimals should I pass?",
        "a": "Use the token's smallest unit scaling, for example 6 for a stablecoin or 9 for SOL-like tokens; decimals are fixed for the mint's lifetime."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-create-transfer-fee-cli.html",
        "t": "Creating a mint with a transfer fee from the CLI",
        "d": "The CLI path and extension flags for a fee mint."
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-create-account-owner.html",
        "t": "Creating token accounts and owners",
        "d": "Token account ownership and creation from the CLI."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-get-extension-types-cli",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I list the extensions on a Token-2022 mint with spl-token display?",
    "shortQ": "Run spl-token display with the mint address. For a Token-2022 mint it prints the mint overview plus an extensions section listing each enabled extension and its parameters, such as transfer fee config, interest-bearing config, metadata pointer or permanent delegate. The same command on a token account shows account-level extensions and withheld amounts.",
    "title": "spl-token display: Listing Token-2022 Extensions | AutoCat",
    "desc": "spl-token display shows Token-2022 mint and token account extensions with their fields. Learn what the output sections mean and how to verify an extension set from the CLI.",
    "keywords": "spl-token display extensions, list token-2022 extensions cli, spl-token display output, token-2022 extension list, inspect token-2022 mint cli",
    "lede": "Before buying or integrating a Token-2022 asset you need to know which extensions it carries, because a transfer fee, permanent delegate or paused mint changes what you can do with it. The quickest check from a terminal is <code>spl-token display</code> with the mint or token account address. It prints the standard token fields and then an extensions block with each enabled extension's configuration.",
    "short": [
      {
        "b": "Run spl-token display on the address.",
        "t": "Pass the mint or token account address; the command detects the token program and prints its extensions."
      },
      {
        "b": "Check every extension.",
        "t": "Look for transfer fee, permanent delegate, pausable, non-transferable, transfer hook and metadata."
      },
      {
        "b": "Accounts show account extensions.",
        "t": "On a token account the output includes memo transfer, cpi guard, immutable owner and withheld amounts."
      }
    ],
    "blocks": [
      {
        "h": "What the output shows",
        "p": [
          "For a mint, the display includes supply, decimals, mint authority, freeze authority and an extensions section. Each extension is named and prints its authority fields, numerical settings and pending/epoch data if any. A classic SPL mint prints no extensions section. For a token account, the display shows owner, mint, amount, state and the account's own extensions."
        ],
        "code": {
          "lines": [
            "spl-token display <MINT_ADDRESS>",
            "# Extensions:",
            "#   TransferFeeConfig { ... }",
            "#   MetadataPointer { ... }",
            "#",
            "spl-token display <TOKEN_ACCOUNT_ADDRESS>",
            "# shows account extensions such as MemoTransfer, CpiGuard, ImmutableOwner"
          ]
        }
      },
      {
        "h": "What to look for as a user",
        "p": [
          "High-impact extensions on a mint are transfer fee (you receive less than you send), permanent delegate (someone can move or burn your tokens), non-transferable (you cannot sell it), pausable (someone can halt transfers), transfer hook (a program runs on every transfer and can reject it) and confidential transfers. Authorities that are wallets rather than multisigs or burned addresses are a centralization risk."
        ],
        "table": {
          "head": [
            "Extension seen",
            "Question to ask"
          ],
          "rows": [
            [
              "TransferFeeConfig",
              "What is the fee and who can change or withdraw it?"
            ],
            [
              "PermanentDelegate",
              "Who holds it, and can they move my tokens?"
            ],
            [
              "Pausable",
              "Who can pause transfers?"
            ],
            [
              "NonTransferable",
              "Is it meant to be soulbound only?"
            ],
            [
              "TransferHook",
              "What does the hook program check or require?"
            ],
            [
              "DefaultAccountState frozen",
              "Do new holders need approval to transact?"
            ]
          ]
        }
      },
      {
        "h": "Programmatic equivalent",
        "p": [
          "The CLI is a wrapper over RPC data. In code, request the mint or account with jsonParsed and read the extensions array, or decode the raw extension bytes from base64 if the node's parser is older. Use the CLI for quick checks and the RPC for automated checks in trading bots or listing tools."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list Token-2022 extensions from the command line?",
        "a": "Run spl-token display with the mint address (or token account address); the output includes an extensions section listing every enabled extension and its fields."
      },
      {
        "q": "Does spl-token display work for classic SPL tokens?",
        "a": "Yes, but it shows no extensions because classic mints have none."
      },
      {
        "q": "What extensions should I check for before buying?",
        "a": "At least transfer fee, permanent delegate, pausable, non-transferable, transfer hook, default account state and confidential transfers, along with who holds each authority."
      },
      {
        "q": "Can I get the same information from the RPC?",
        "a": "Yes. Request the account with jsonParsed and read the extensions array, or decode the extension TLV bytes from base64 data."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "A full list of extensions and risks to verify before trading."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading extensions from RPC",
        "d": "How extensions appear in parsed mint and account data."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-reallocate-account-extension",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I add an account extension with the Reallocate instruction?",
    "shortQ": "Send a Token-2022 Reallocate instruction for the token account, signed by its owner, to grow its data so it can hold the extra extension bytes; the owner or payer funds the additional rent. Then send the instruction that enables the specific account extension. Not every extension can be added after creation, and mints cannot be reallocated this way.",
    "title": "Token-2022 Reallocate: Adding Account Extensions | AutoCat",
    "desc": "Add Token-2022 extensions to an existing token account with the Reallocate instruction: grow the account size for the new extension bytes, fund extra rent, then enable the extension.",
    "keywords": "token-2022 reallocate instruction, add extension to token account, token-2022 realloc account size, enable required memo transfers reallocate, token-2022 account extension after creation",
    "lede": "Token-2022 token accounts can gain some extensions after creation, unlike mints where extensions are fixed at initialization. Extensions change the account's byte size, so the program provides a Reallocate instruction to resize the token account for them. The account owner signs the reallocate, extra rent is transferred to the account, and then the enable instruction turns the extension on.",
    "short": [
      {
        "b": "Reallocate grows the account.",
        "t": "The Reallocate instruction resizes the token account to fit the new extension's bytes."
      },
      {
        "b": "Owner signs and funds rent.",
        "t": "The account owner authorizes the change and the extra rent-exempt lamports come from a payer."
      },
      {
        "b": "Then enable the extension.",
        "t": "After reallocating, call the extension's enable instruction, for example enable required memo transfers."
      }
    ],
    "blocks": [
      {
        "h": "Two-step flow on an existing account",
        "p": [
          "The @solana/spl-token helpers for extensions such as memo transfer, crypto guard or immutable owner can build the right sequence. The Reallocate instruction must come before the enable instruction in the same transaction or in an earlier transaction. Reallocate can also shrink an account when an extension can be disabled, refunding rent."
        ],
        "code": {
          "lines": [
            "import { createReallocateInstruction, createEnableRequiredMemoTransfersInstruction, ExtensionType } from \"@solana/spl-token\";",
            "const reallocIx = createReallocateInstruction(",
            "  tokenAccount, payer.publicKey, owner.publicKey,",
            "  [ExtensionType.MemoTransfer], token2022Program",
            ");",
            "const enableIx = createEnableRequiredMemoTransfersInstruction(tokenAccount, owner, [], token2022Program);",
            "new Transaction().add(reallocIx, enableIx);"
          ]
        }
      },
      {
        "h": "What can and cannot be added later",
        "p": [
          "Account-level extensions that only affect how a specific token account behaves, such as memo transfer, CPI guard and immutable owner, can be enabled after creation when the mint does not forbid them. Extensions that affect the mint itself or the token's global mechanics must be present from mint creation. Extensions required by the mint (for example transfer fee amounts for a fee mint) are allocated when the account is created."
        ],
        "table": {
          "head": [
            "Target",
            "Add extension later?"
          ],
          "rows": [
            [
              "Token account: memo transfer, cpi guard",
              "Yes, via Reallocate then enable"
            ],
            [
              "Token account: immutable owner",
              "Can be set with the right instruction for supported accounts"
            ],
            [
              "Mint: transfer fee, metadata, pausable",
              "No, must be in the mint at creation"
            ],
            [
              "Token account for a mint extension",
              "Allocated automatically at account creation"
            ]
          ]
        }
      },
      {
        "h": "Errors to expect",
        "p": [
          "Forgetting to reallocate before enabling gives an account size or invalid instruction error. Not funding the extra rent fails the reallocate transaction. Reallocating an account whose owner is not the signer fails with owner mismatch. If the account is frozen or the mint forbids the extension, the enable instruction is rejected regardless of size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the Token-2022 Reallocate instruction do?",
        "a": "It resizes a token account's data to make room for the bytes of new extensions, or to shrink it; the account owner signs and a payer supplies any additional rent."
      },
      {
        "q": "Can every Token-2022 extension be added after mint creation?",
        "a": "No. Mint-level extensions are fixed at creation; only some account-level extensions can be enabled later through Reallocate and the enable instruction."
      },
      {
        "q": "Why does enabling an extension fail after reallocating?",
        "a": "Check the instruction order, the owner signature, the extension list and whether the mint allows that account extension; the account may also need to be unfrozen."
      },
      {
        "q": "Does reallocating an account cost extra SOL?",
        "a": "Yes. The larger account requires more rent-exempt lamports, which the payer sends as part of the reallocate transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-rent-larger-account.html",
        "t": "Token-2022 account rent and size",
        "d": "How extension bytes increase the rent-exempt deposit."
      },
      {
        "h": "/qa/crypto-soldefi-t22-cpi-guard.html",
        "t": "CPI Guard extension",
        "d": "An account extension you might enable on an existing token account."
      },
      {
        "h": "/qa/crypto-soldefi-t22-required-memo-format.html",
        "t": "Required memo extension",
        "d": "The memo transfer extension that also uses reallocate then enable."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-mint-with-close-authority-close",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I close a Token-2022 mint and reclaim its rent?",
    "shortQ": "The mint must have the MintCloseAuthority extension and its supply must be zero. The close authority signs the close instruction, which closes the mint account and sends its remaining lamports to a destination. Classic SPL mints cannot be closed; only Token-2022 mints created with the close authority extension can.",
    "title": "Closing a Token-2022 Mint with MintCloseAuthority | AutoCat",
    "desc": "Close a Token-2022 mint only if it has the MintCloseAuthority extension and supply is zero. The close authority signs, lamports return to the destination, and the mint cannot be reused.",
    "keywords": "token-2022 close mint, mintCloseAuthority extension, close token mint reclaim rent, spl-token close mint, token-2022 mint rent refund",
    "lede": "A mint account holds a rent deposit just like any account. Classic SPL mints can never be closed, so their rent stays locked. Token-2022 adds the MintCloseAuthority extension: when the mint's supply has reached zero, the designated authority can close the mint, recover the rent and free the mint address.",
    "short": [
      {
        "b": "Needs MintCloseAuthority.",
        "t": "The extension is set at mint creation with an authority; classic mints and mints without it cannot close."
      },
      {
        "b": "Supply must be zero.",
        "t": "All tokens of the mint must be burned before the close instruction succeeds."
      },
      {
        "b": "Authority signs the close.",
        "t": "The close authority names a destination for the remaining lamports."
      }
    ],
    "blocks": [
      {
        "h": "Closing the mint",
        "p": [
          "Ensure the total supply is zero by burning all outstanding tokens. Then the close authority signs the close instruction on the mint, naming a destination account for the lamports. After the transaction the mint account no longer exists and its rent is in the destination. Closing cannot be undone; the mint address has no data and cannot be re-initialized as the same mint."
        ],
        "code": {
          "lines": [
            "spl-token supply <MINT_ADDRESS>              # must be 0",
            "spl-token close <MINT_ADDRESS> --recipient <WALLET>",
            "spl-token display <MINT_ADDRESS>             # account not found after close"
          ]
        }
      },
      {
        "h": "What happens to holder accounts",
        "p": [
          "Token accounts for the closed mint remain on chain with zero balance if holders burned, and their owners can close them separately to recover their own rent. The close authority does not get holders' rent. If any token account still has a balance, supply is not zero and the mint close fails until those tokens are burned."
        ],
        "table": {
          "head": [
            "Requirement",
            "Check or action"
          ],
          "rows": [
            [
              "Mint has MintCloseAuthority extension",
              "spl-token display &lt;MINT&gt;"
            ],
            [
              "Total supply is zero",
              "spl-token supply &lt;MINT&gt;"
            ],
            [
              "Close authority signs",
              "Use the authority keypair or multisig"
            ],
            [
              "Destination for lamports",
              "Pass a wallet address to --recipient"
            ]
          ]
        }
      },
      {
        "h": "Changing or removing the close authority",
        "p": [
          "The close authority can be updated while the mint is open; removing it makes the mint permanently unclosable. If the authority is a multisig, the close transaction needs the multisig account and one signer. Be careful when creating a mint for a long-lived token: enabling the extension gives the authority the power to close the mint once supply hits zero, so place the authority with a multisig or burn it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can any Token-2022 mint be closed?",
        "a": "Only mints created with the MintCloseAuthority extension. Classic SPL mints and Token-2022 mints without that extension cannot be closed."
      },
      {
        "q": "What is required before closing a mint?",
        "a": "The mint's total supply must be zero, meaning every token has been burned, and the close authority must sign the close instruction."
      },
      {
        "q": "Where do the lamports go when the mint is closed?",
        "a": "To the destination account you choose in the close instruction; the transaction fee is paid by the fee payer."
      },
      {
        "q": "Can I re-create a mint at the same address after closing?",
        "a": "Once closed the account is gone, and the same address cannot be initialized as a new mint with the normal create flow (it requires the mint keypair signer at creation)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-close-mint.html",
        "t": "Can you close an SPL mint?",
        "d": "Why classic SPL mints have no close path."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-account-rent-reclaim.html",
        "t": "Reclaiming token account rent",
        "d": "Closing holder token accounts after the mint is closed."
      },
      {
        "h": "/qa/crypto-soldefi-t22-rent-larger-account.html",
        "t": "Token-2022 account rent",
        "d": "Why closing a Token-2022 mint returns more rent."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-authority-transfer-multisig",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I move a Token-2022 mint authority to a multisig?",
    "shortQ": "Create an SPL Token multisig account with spl-token create-multisig with M signers out of N members, then run spl-token authorize on the mint with the authority type (mint, transfer_fee_config, withheld_fee and so on) and the multisig address, signed by the current authority. Future actions must pass the multisig account plus enough member signers.",
    "title": "Moving Token-2022 Authorities to a Multisig | AutoCat",
    "desc": "Create an SPL multisig with spl-token create-multisig and move a Token-2022 mint or extension authority to it with spl-token authorize. Then pass the multisig and member signers for future changes.",
    "keywords": "spl-token create-multisig, token-2022 authority multisig, spl-token authorize mint multisig, token-2022 transfer_fee_config authority multisig, token multisig signer",
    "lede": "A single wallet holding a token's mint or extension authorities is a single point of failure and compromise. The SPL Token and Token-2022 programs support a native multisig account: a small account that names N member public keys and a threshold M. Once the mint authority or an extension authority points to that multisig address, any action it authorizes needs M of the N members to sign.",
    "short": [
      {
        "b": "Create the multisig account.",
        "t": "spl-token create-multisig M A B C creates an account with threshold M and members A, B, C."
      },
      {
        "b": "Authorize the mint to the multisig.",
        "t": "spl-token authorize changes the authority to the multisig address, signed by the current authority."
      },
      {
        "b": "Sign actions with members.",
        "t": "Pass the multisig account plus at least M member signers in every later authority action."
      }
    ],
    "blocks": [
      {
        "h": "Creating and assigning the multisig",
        "p": [
          "The multisig is itself an account (address) on chain owned by the token program. Create it with the threshold and member list, then authorize each mint authority you want to protect: mint, freeze, transfer fee config, withheld fee and others. Each authorize instruction is signed by the old authority."
        ],
        "code": {
          "lines": [
            "spl-token create-multisig 2 <MEMBER_A> <MEMBER_B> <MEMBER_C>",
            "# prints the multisig address",
            "spl-token authorize <MINT> mint <MULTISIG_ADDRESS>",
            "spl-token authorize <MINT> transfer_fee_config <MULTISIG_ADDRESS>",
            "",
            "# using the multisig later: pass the multisig account and member signers",
            "spl-token mint <MINT> 1000 <TOKEN_ACCOUNT> --multisig-signer <MEMBER_A> --multisig-signer <MEMBER_B>"
          ]
        }
      },
      {
        "h": "How multisig signing works in transactions",
        "p": [
          "In a transaction, a multisig authority is passed as the authority account itself, and the member signers are passed as additional signer accounts after the accounts of the instruction. The token program counts how many of the listed signers are members of the multisig and succeeds if the count meets the threshold. No on-chain proposal state exists; members collect partial signatures off chain and submit one transaction."
        ],
        "table": {
          "head": [
            "Authority type",
            "Authorize name",
            "Use case"
          ],
          "rows": [
            [
              "Mint authority",
              "mint",
              "Minting new supply"
            ],
            [
              "Freeze authority",
              "freeze",
              "Freezing accounts"
            ],
            [
              "Transfer fee config",
              "transfer_fee_config",
              "Changing Token-2022 transfer fees"
            ],
            [
              "Withheld fee",
              "withheld_fee",
              "Collecting withheld fees"
            ]
          ]
        }
      },
      {
        "h": "Limitations and alternatives",
        "p": [
          "The native SPL multisig has no time delay and no proposal queue; transactions are valid as soon as enough signers sign, so a compromised quorum can act immediately. For treasury-scale control many projects use a dedicated multisig program instead, though the mint authority then needs to be a PDA of that program rather than the native multisig account. Whichever you choose, test a small authority change on devnet before applying it to mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create an SPL Token multisig?",
        "a": "Run spl-token create-multisig with the threshold and the member public keys; it creates a multisig account whose address becomes the authority."
      },
      {
        "q": "Which authority types can point to a multisig?",
        "a": "The token program supports multisig authorities for mint, freeze, account owner, transfer fee config, withheld fee and other Token-2022 authority types."
      },
      {
        "q": "How do members sign a transaction for the multisig?",
        "a": "Pass the multisig account as the authority and include at least threshold member signers as extra signer accounts after the instruction's accounts."
      },
      {
        "q": "Is the native SPL multisig safe for a large treasury?",
        "a": "It enforces a threshold but has no delay or proposal workflow; many projects prefer a multisig program with more controls for large authority."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-cli-create-multisig.html",
        "t": "Creating an SPL multisig from the CLI",
        "d": "Step-by-step create-multisig command and options."
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-multisig-authority.html",
        "t": "Using a multisig authority",
        "d": "How multisig signers are passed in transactions."
      },
      {
        "h": "/qa/crypto-soldefi-t22-update-transfer-fee-authority.html",
        "t": "Changing the transfer fee authority",
        "d": "The Token-2022 authority type used for fee settings."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-non-transferable-create-cli",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "How do I create a non-transferable Token-2022 token (soulbound)?",
    "shortQ": "Create the mint with the Token-2022 program and the NonTransferable extension enabled; with recent spl-token CLI versions that is the --non-transferable flag on create-token, and in the SDK it is ExtensionType.NonTransferable. Tokens can be minted and burned but never transferred between accounts, which makes them soulbound.",
    "title": "Creating a Non-Transferable Token-2022 Token | AutoCat",
    "desc": "Create a soulbound Token-2022 token with the NonTransferable extension. Tokens can be minted and burned, but token accounts cannot send them to another owner.",
    "keywords": "token-2022 non-transferable, soulbound token solana, spl-token create-token non-transferable, NonTransferable extension, token-2022 soulbound mint",
    "lede": "A soulbound token should be permanently bound to its holder. Token-2022's NonTransferable extension enforces this at the token program level: once a token is in an account, no transfer instruction can move it out. Minting and burning remain possible so issuers can issue and revoke credentials, and recipients can only hold or burn what they were given.",
    "short": [
      {
        "b": "Enable NonTransferable on the mint.",
        "t": "It is chosen when the mint is created, like other Token-2022 extensions."
      },
      {
        "b": "No transfers, ever.",
        "t": "Transfer and transfer-checked instructions always fail for this mint."
      },
      {
        "b": "Mint and burn still work.",
        "t": "Issuers mint to holders and can burn to revoke; holders can burn their own tokens."
      }
    ],
    "blocks": [
      {
        "h": "Creating the mint",
        "p": [
          "Use the Token-2022 program ID with the non-transferable extension. In recent spl-token CLI versions create-token accepts a non-transferable flag; with the JavaScript SDK, include ExtensionType.NonTransferable and its initialize instruction when creating the mint account, sizing the mint account for the extension."
        ],
        "code": {
          "lines": [
            "spl-token create-token \\",
            "  --program-id TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb \\",
            "  --decimals 0 \\",
            "  --non-transferable",
            "",
            "spl-token display <MINT_ADDRESS>   # extensions include NonTransferable"
          ]
        }
      },
      {
        "h": "How soulbound tokens behave",
        "p": [
          "The mint creates token accounts as usual, but the token program rejects transfers with the non-transferable error. That means a holder cannot sell or send the token; if they want to get rid of it, they can burn it. Issuers can still mint more to an account and burn tokens from any account with the mint authority where allowed by the program."
        ],
        "table": {
          "head": [
            "Operation",
            "Allowed"
          ],
          "rows": [
            [
              "Mint to a holder",
              "Yes, by mint authority"
            ],
            [
              "Holder burns their token",
              "Yes"
            ],
            [
              "Issuer burns (with authority)",
              "Yes"
            ],
            [
              "Transfer to another account",
              "No"
            ],
            [
              "Delegate transfer",
              "No"
            ]
          ]
        }
      },
      {
        "h": "Use cases and caveats",
        "p": [
          "Non-transferable tokens fit credentials, memberships, proof of attendance and compliance badges. Since the value cannot move, the mint does not trade on DEXes and wallets may show a warning or hide it. Wrapping soulbound tokens into another transferable token does not work at the token program level because the transfer itself is blocked; any value transfer must come from the application's own logic."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a non-transferable token on Solana?",
        "a": "Create a Token-2022 mint with the NonTransferable extension enabled at creation, for example with the spl-token create-token non-transferable flag."
      },
      {
        "q": "Can a non-transferable token be burned?",
        "a": "Yes. Burning is allowed, as is minting by the mint authority, so credentials can be issued and revoked."
      },
      {
        "q": "Can the NonTransferable extension be added to an existing mint?",
        "a": "It must be enabled when the Token-2022 mint is created; it cannot be added to an existing mint afterwards."
      },
      {
        "q": "Do wallets display non-transferable tokens?",
        "a": "Many wallets display the balance with a warning or treat it as non-tradable; it cannot be swapped on DEXes because transfers are rejected."
      }
    ],
    "links": [
      {
        "h": "/errors/token-2022-non-transferable.html",
        "t": "Token-2022 non-transferable error",
        "d": "The error returned when a transfer is attempted on this mint."
      },
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Why buyers should check for non-transferable before trading."
      },
      {
        "h": "/qa/crypto-soldefi-t22-confidential-mint-burn.html",
        "t": "Confidential mint and burn",
        "d": "The companion extension required for non-transferable confidential mints."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-permanent-delegate-remove",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Can a permanent delegate be removed from a Token-2022 mint?",
    "shortQ": "Yes, but only by the permanent delegate authority itself signing an update instruction that sets the delegate to none (or replacing it with another address). Holders, freeze authorities and other Token-2022 authorities cannot remove it. If the delegate is a wallet you do not control, the extension stays until that wallet acts.",
    "title": "Token-2022 Permanent Delegate: Can It Be Removed? | AutoCat",
    "desc": "A Token-2022 permanent delegate can be changed or removed only by the delegate authority itself via the update instruction. Holders cannot remove it, so check who holds it before buying.",
    "keywords": "token-2022 permanent delegate remove, permanentDelegate extension, change permanent delegate token-2022, permanent delegate authority, revoke permanent delegate solana",
    "lede": "The permanent delegate extension gives a designated address ongoing authority over every token account of a mint, including the power to transfer or burn tokens without the holder's consent. Because it is so strong, holders often ask whether it can be turned off. The answer is that only the current delegate authority can update the permanent delegate, including setting it to none, by signing the appropriate update instruction.",
    "short": [
      {
        "b": "Removal is by the delegate itself.",
        "t": "The permanent delegate authority signs an update instruction that sets the delegate to none or a new address."
      },
      {
        "b": "Holders cannot revoke it.",
        "t": "No holder action or other mint authority can remove the permanent delegate."
      },
      {
        "b": "Check the authority before buying.",
        "t": "If the delegate is an unknown wallet or active program, treat the token as one where your funds can be moved."
      }
    ],
    "blocks": [
      {
        "h": "What the permanent delegate can do",
        "p": [
          "On a mint with the permanent delegate extension, the delegate address can transfer or burn tokens from any token account of that mint without the owner's signature, and can approve delegates. It is intended for regulated assets where an issuer must be able to freeze, claw back or burn tokens; for ordinary tokens it is a major trust risk."
        ],
        "table": {
          "head": [
            "Actor",
            "Can change the permanent delegate?"
          ],
          "rows": [
            [
              "Permanent delegate authority",
              "Yes, via update instruction to none or a new address"
            ],
            [
              "Mint authority",
              "No (only at init when creating the mint)"
            ],
            [
              "Freeze authority",
              "No"
            ],
            [
              "Token account owner",
              "No"
            ]
          ]
        }
      },
      {
        "h": "How to update or remove it",
        "p": [
          "The current permanent delegate signs an update permanent delegate instruction on the mint, passing the new delegate option: a public key to replace it, or none to remove the extension's power. The spl-token SDK exports the instruction builder; CLI support depends on version. After removal, the mint still has the extension entry but its delegate is unset and the authority no longer has power over accounts."
        ],
        "code": {
          "lines": [
            "import { createUpdatePermanentDelegateInstruction } from \"@solana/spl-token\";",
            "// remove: pass null as the new delegate",
            "const ix = createUpdatePermanentDelegateInstruction(mint, currentDelegate, null, [], token2022Program);",
            "// or replace with a new address"
          ]
        }
      },
      {
        "h": "Where it is set",
        "p": [
          "The permanent delegate is chosen when the Token-2022 mint is created with the PermanentDelegate extension. It cannot be added to an existing mint without it. When you see the extension on a token with an active address, understand that anyone holding that address's keys can transfer or burn any holder's tokens, which is a risk comparable to a live mint authority."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the permanent delegate be removed?",
        "a": "Yes, the current permanent delegate authority can sign an update instruction that sets the delegate to none, but no other party can remove it."
      },
      {
        "q": "Can holders revoke a permanent delegate?",
        "a": "No. Token account owners have no power to remove the permanent delegate; only the delegate authority's own signature can change it."
      },
      {
        "q": "What can a permanent delegate do?",
        "a": "Transfer or burn tokens from any token account of the mint without the owner's signature, and approve delegates on those accounts."
      },
      {
        "q": "Is permanent delegate the same as freeze authority?",
        "a": "No. Freeze authority only prevents an account from transferring; a permanent delegate can move or destroy the tokens themselves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Permanent delegate as a risk flag to look for before buying."
      },
      {
        "h": "/qa/crypto-soldefi-spl-account-frozen-by-issuer.html",
        "t": "Frozen token accounts",
        "d": "How freeze authority differs from a permanent delegate."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading Token-2022 extensions",
        "d": "Checking permanentDelegate in parsed mint data."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-immutable-owner-set",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "What sets immutable owner on a Token-2022 token account, and why?",
    "shortQ": "The immutable owner extension prevents anyone from changing a token account's owner after creation. Associated Token Accounts for Token-2022 have it set automatically, which protects holders from programs that try to reassign their token account to another authority. The extension also blocks the owner change instruction itself.",
    "title": "Token-2022 Immutable Owner: How ATA Sets It | AutoCat",
    "desc": "Token-2022's ImmutableOwner extension locks a token account's owner after creation. Associated Token Accounts enable it automatically to prevent owner reassignment exploits.",
    "keywords": "token-2022 immutable owner, ImmutableOwner extension, associated token account immutable owner, token-2022 set authority owner blocked, token account owner cannot change",
    "lede": "A token account's inner owner field names the wallet that controls the tokens. Normally an owner can sign to set a new authority, and a program acting with a signature could try to reassign an account. The Token-2022 immutable owner extension makes that impossible for the account: the owner field is fixed for its lifetime. Associated Token Accounts created for Token-2022 mints enable the extension by default.",
    "short": [
      {
        "b": "Owner is fixed forever.",
        "t": "SetAuthority on the owner field of an account with immutable owner fails."
      },
      {
        "b": "ATAs set it automatically.",
        "t": "Associated Token Accounts for Token-2022 accounts include the ImmutableOwner extension."
      },
      {
        "b": "Prevents reassignment tricks.",
        "t": "Programs and drainers cannot change the authority of the account to someone else."
      }
    ],
    "blocks": [
      {
        "h": "Why it exists",
        "p": [
          "Without the extension, a signed owner change could point a token account at an attacker's wallet, or a malicious program could trick an owner into delegating authority and then keep it. With immutable owner, the token program checks for the extension and rejects owner changes. The extension is on the token account, so it is attached to the account's data and travels with the account."
        ],
        "table": {
          "head": [
            "Account type",
            "Immutable owner"
          ],
          "rows": [
            [
              "Classic SPL token account",
              "Not available"
            ],
            [
              "Token-2022 associated token account",
              "Enabled automatically"
            ],
            [
              "Token-2022 non-associated token account",
              "Optional; set by immutable owner instruction"
            ],
            [
              "Token-2022 mint",
              "Not applicable (mint has authorities, not an owner field)"
            ]
          ]
        },
        "code": {
          "lines": [
            "const info = await connection.getParsedAccountInfo(tokenAccount);",
            "const exts = info.value.data.parsed.info.extensions || [];",
            "console.log(exts.some(e => e.extension === \"immutableOwner\")); // true for Token-2022 ATA"
          ]
        }
      },
      {
        "h": "What still works with immutable owner",
        "p": [
          "The owner can still transfer, approve a delegate and close the account. What is blocked is changing the owner field to another address. Delegates are temporary approvals and are not affected by immutable owner, so users should still revoke unwanted delegates regularly."
        ]
      },
      {
        "h": "Where it comes up",
        "p": [
          "Apps that create Token-2022 token accounts see the extension in parsed data and may need to skip the SetAuthority owner step; trying it returns an error from the token program. On a plain non-ATA token account you can enable immutable owner if the account has the space or via reallocate, after which the owner can never be changed again."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does immutable owner do on a Token-2022 account?",
        "a": "It prevents the account's owner (authority) field from being changed after creation; SetAuthority on the owner role fails."
      },
      {
        "q": "Do Token-2022 associated token accounts have immutable owner?",
        "a": "Yes. Associated Token Accounts for Token-2022 mints enable the ImmutableOwner extension automatically."
      },
      {
        "q": "Can the owner still transfer or close an immutable-owner account?",
        "a": "Yes. Transfer, approve and close still work; only changing the owner to another address is blocked."
      },
      {
        "q": "How do I check whether an account has immutable owner?",
        "a": "Request it with jsonParsed and look for an immutableOwner entry in the account's extensions array."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "The token account layout",
        "d": "Where the owner field lives in the base account data."
      },
      {
        "h": "/qa/crypto-soldefi-t22-reallocate-account-extension.html",
        "t": "Reallocating for account extensions",
        "d": "Adding an account extension like immutable owner after creation."
      },
      {
        "h": "/guides/solana-wallet-drainer-signatures.html",
        "t": "Wallet drainer signatures",
        "d": "How owner and delegate changes are used in drains."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-one-extensions-compatibility",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Which Token-2022 extensions can be combined on one mint?",
    "shortQ": "Most Token-2022 extensions can coexist on one mint, but a few pairs conflict: scaled UI amount with interest-bearing config, transfer fee config with confidential transfer mint unless confidential transfer fee config is also enabled, and non-transferable with confidential transfer mint unless confidential mint burn is enabled. Metadata and group pointer extensions must point at their companion accounts.",
    "title": "Token-2022 Extension Compatibility Rules | AutoCat",
    "desc": "Token-2022 extension compatibility at a glance: which pairs conflict, which companion extensions are required, and how pointer extensions must match their companion data accounts.",
    "keywords": "token-2022 extension compatibility, which token-2022 extensions can be combined, invalid extension combination pairs, token-2022 metadata pointer group pointer, token-2022 extensions list",
    "lede": "Token-2022 has grown into a large set of extensions, and not every combination makes sense. The program enforces a handful of hard conflicts at mint initialization and relies on pointer extensions to connect metadata, token groups and transfer hooks to the right accounts. Planning the extension set up front avoids the InvalidExtensionCombination error and keeps wallets able to decode your token.",
    "short": [
      {
        "b": "Three hard conflicts exist.",
        "t": "Scaled UI amount vs interest-bearing, and two confidential-transfer combinations missing their companion extension."
      },
      {
        "b": "Pointers must match companions.",
        "t": "MetadataPointer points at TokenMetadata, GroupPointer at TokenGroup, and transfer hooks need the hook program ID."
      },
      {
        "b": "Mints cannot add extensions later.",
        "t": "Decide the mint's full extension set before creating it; accounts can gain a few account-only extensions with Reallocate."
      }
    ],
    "blocks": [
      {
        "h": "The conflicting pairs",
        "p": [
          "These are the combinations the Token-2022 program explicitly rejects with InvalidExtensionCombination. Everything else that does not contradict another extension's logic is generally accepted, though some combinations are discouraged because wallets do not support them well."
        ],
        "table": {
          "head": [
            "Extension A",
            "Extension B",
            "Status"
          ],
          "rows": [
            [
              "ScaledUiAmount",
              "InterestBearingConfig",
              "Invalid together"
            ],
            [
              "TransferFeeConfig",
              "ConfidentialTransferMint",
              "Requires ConfidentialTransferFeeConfig"
            ],
            [
              "NonTransferable",
              "ConfidentialTransferMint",
              "Requires ConfidentialMintBurn"
            ],
            [
              "TransferHook",
              "Mint with hook program",
              "Needs ExtraAccountMetaList PDA"
            ],
            [
              "MetadataPointer",
              "TokenMetadata",
              "Pointer address must match the metadata account"
            ],
            [
              "GroupPointer / GroupMemberPointer",
              "TokenGroup / TokenGroupMember",
              "Pointer authority must match update authority rules"
            ]
          ]
        }
      },
      {
        "h": "Account-level extensions",
        "p": [
          "Token account extensions are generally compatible with any mint, but some are allocated automatically because the mint requires them (for example transfer fee amount for a fee mint or immutable owner for ATAs). Account-only extensions like memo transfer or CPI guard can be added later with Reallocate and the enable instruction, subject to the mint not forbidding them."
        ]
      },
      {
        "h": "Planning a mint",
        "p": [
          "Start from what the token must do: collect fees, show metadata on chain, group into collections, hide amounts, restrict transfers, pause trading. Map each requirement to an extension and check the companion rules. Then test on devnet with a wallet and an explorer that support Token-2022, because some extensions render poorly in older tools even when the mint is valid."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can most Token-2022 extensions be combined?",
        "a": "Yes. Only a few pairs are explicitly rejected: scaled UI amount with interest-bearing, and confidential transfer combinations missing their required companion extension."
      },
      {
        "q": "What happens if I combine conflicting extensions?",
        "a": "Mint initialization fails with InvalidExtensionCombination, Token-2022 custom error 0x33 (decimal 51)."
      },
      {
        "q": "Can account extensions be added later?",
        "a": "Some can, through the Reallocate instruction followed by the enable instruction, as long as the mint allows them."
      },
      {
        "q": "Do metadata and group pointers need companion extensions?",
        "a": "Yes. The pointer extension names the authority and the account holding metadata or group data, and both must be initialized consistently."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-invalid-extension-combination.html",
        "t": "InvalidExtensionCombination errors",
        "d": "The error and the conflicting pairs in detail."
      },
      {
        "h": "/qa/crypto-soldefi-t22-scaling-ui-vs-interest.html",
        "t": "Scaled UI vs interest-bearing",
        "d": "Why the two display extensions cannot coexist."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Reading extensions from RPC",
        "d": "Verifying which extensions a deployed mint carries."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-t22-wallet-unsupported-extension",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token-2022",
    "question": "Why does my wallet or DEX refuse a Token-2022 token with extensions?",
    "shortQ": "Wallets and DEXes must explicitly support the Token-2022 program and understand each extension. Older tools only query the classic Token program, fail to parse newer extensions, or refuse risky ones like permanent delegate, transfer hook, paused mints or transfer fees. Update the wallet, use a supported DEX route, or check the token's extension list.",
    "title": "Why Some Wallets Reject Token-2022 Extensions | AutoCat",
    "desc": "Wallets and DEXes reject Token-2022 tokens when they do not support the Token-2022 program, do not parse a newer extension, or block risky ones like transfer hooks and permanent delegates.",
    "keywords": "wallet not showing token-2022, dex cannot swap token-2022, token-2022 unsupported extension wallet, token-2022 transfer fee dex, phantom token-2022 token missing",
    "lede": "Token-2022 is a different token program from the classic SPL Token program, and each extension adds behaviour and data that software must handle. A wallet that works fine with ordinary SPL tokens may hide a Token-2022 balance because it only queries the old program, fail to decode a newer extension, or deliberately block tokens with features like permanent delegate or transfer hooks for user safety.",
    "short": [
      {
        "b": "Program ID mismatch.",
        "t": "Some tools query only the classic Token program and never look at TOKEN_2022_PROGRAM_ID accounts."
      },
      {
        "b": "Extension parsing gaps.",
        "t": "Newer extensions may not be decoded, so the wallet cannot display the balance or its parameters."
      },
      {
        "b": "Risk-based blocking.",
        "t": "DEXes and wallets may refuse permanent delegate, transfer hook, paused or confidential tokens."
      }
    ],
    "blocks": [
      {
        "h": "Common failure symptoms",
        "p": [
          "The token does not appear in the wallet at all, shows zero balance, fails to send with an invalid account or owner error, or a swap route returns no route found. Each points to a different gap: program ID, account parsing, or router support for the extension set."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "Workaround"
          ],
          "rows": [
            [
              "Token missing in wallet",
              "Wallet queries only classic Token program",
              "Update wallet or add the token account manually under Token-2022"
            ],
            [
              "Balance wrong or zero",
              "Extension parsing missing (interest, scaled UI)",
              "Use a wallet or explorer supporting the extension"
            ],
            [
              "Send fails",
              "Fee withheld or memo required",
              "Use a wallet that handles the fee or memo, include memo if required"
            ],
            [
              "DEX finds no route",
              "Router does not support Token-2022 or the mint is paused/non-transferable",
              "Try another DEX or check token state"
            ]
          ]
        }
      },
      {
        "h": "Extensions that trigger extra caution",
        "p": [
          "Transfer hooks mean a program runs on every transfer and can reject it, so DEXes may not support routing. Permanent delegate lets an authority move or burn any holder's tokens. Pausable mints can halt transfers at any time. Transfer fees mean the received amount differs from the sent amount. Confidential transfers regular wallets cannot display. Non-transferable tokens cannot be swapped at all."
        ]
      },
      {
        "h": "For developers",
        "p": [
          "If your app handles tokens, query both token programs or use getTokenAccountsByOwner with the program ID filter per program, and decode extensions from jsonParsed or @solana/spl-token. When building instructions always pass the Token-2022 program ID, and simulate the transfer first to catch fee or hook requirements. Displaying the extension list next to the balance helps users understand what the token can do."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why doesn't my wallet show a Token-2022 token?",
        "a": "The wallet may only query the classic SPL Token program or fail to parse the token's extensions; updating the wallet or using a supported explorer usually helps."
      },
      {
        "q": "Why can't a DEX swap my Token-2022 token?",
        "a": "The router may not support Token-2022 accounts or the token may carry extensions like transfer hook, permanent delegate, paused or non-transferable that block routing."
      },
      {
        "q": "How do I see which extensions block a wallet?",
        "a": "Run spl-token display on the mint and compare the list with the wallet or DEX's supported extensions documentation."
      },
      {
        "q": "Can I still move a token with transfer fees?",
        "a": "Yes, with a wallet or program that supports Token-2022 transfer fees; remember the sender pays the amount plus fee and the recipient receives the transfer amount."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-buyer-checklist.html",
        "t": "Token-2022 buyer checklist",
        "d": "Extensions that block or restrict trading and transfers."
      },
      {
        "h": "/qa/crypto-soldefi-t22-get-extension-types-cli.html",
        "t": "Listing extensions with spl-token display",
        "d": "Quickly checking a mint's extensions from the CLI."
      },
      {
        "h": "/qa/crypto-soldefi-t22-cpi-guard.html",
        "t": "CPI Guard blocks program transfers",
        "d": "An account extension that makes DEX swaps via CPI fail."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-cli-create-account-owner",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I create an SPL token account for a different owner with spl-token?",
    "shortQ": "Run spl-token create-account &lt;MINT&gt; --owner &lt;OWNER_PUBKEY&gt;. The command derives the associated token account for that owner, the current wallet pays the rent, and the new token account's authority is the owner you passed. That owner can then transfer or close the account.",
    "title": "spl-token create-account --owner Explained | AutoCat",
    "desc": "spl-token create-account with --owner creates an associated token account whose authority is another wallet while the payer funds the rent. Verify the owner afterward.",
    "keywords": "spl-token create-account --owner, create associated token account for another wallet, spl-token create account payer owner, token account authority different wallet",
    "lede": "By default <code>spl-token create-account</code> creates an associated token account owned by your current wallet. The <code>--owner</code> flag lets you create the account for someone else: your wallet pays the rent and transaction fee, but the token account's authority is the owner address you name. This is how a market maker, treasury, or app can fund token accounts for its users without holding their keys.",
    "short": [
      {
        "b": "Pass the owner address.",
        "t": "spl-token create-account &lt;MINT&gt; --owner &lt;PUBKEY&gt; sets that wallet as the token account authority."
      },
      {
        "b": "The payer only funds.",
        "t": "Your wallet pays rent and fees but cannot move the tokens unless you are also the owner or delegate."
      },
      {
        "b": "It creates the ATA.",
        "t": "The command derives the standard associated token account for the mint and owner pair."
      }
    ],
    "blocks": [
      {
        "h": "The command and what it outputs",
        "p": [
          "Run the command with the mint address and the owner flag. It prints the derived associated token account address. Idempotency matters: creating the same associated account twice fails because the account already exists, so check or use the SDK's getOrCreateAssociatedTokenAccount helper in applications."
        ],
        "code": {
          "lines": [
            "spl-token create-account <MINT_ADDRESS> --owner <OWNER_PUBKEY>",
            "# prints: Creating account <ATA_ADDRESS>",
            "",
            "spl-token account-info --address <ATA_ADDRESS>",
            "# shows Owner: <OWNER_PUBKEY>, not the payer wallet"
          ]
        }
      },
      {
        "h": "Owner versus payer",
        "p": [
          "The payer is only the fee and rent source for this transaction. The token account's owner field is the authority that signs transfers, approvals, burns and account closure. If you pay for an account owned by someone else, you cannot reclaim its rent later unless the owner closes it and sends you the lamports."
        ],
        "table": {
          "head": [
            "Role",
            "Who",
            "Can do"
          ],
          "rows": [
            [
              "Payer",
              "The wallet running the CLI",
              "Paid rent and fee, nothing afterward"
            ],
            [
              "Owner / authority",
              "--owner address",
              "Transfer, approve, burn, close"
            ],
            [
              "Mint",
              "Token program",
              "Defines decimals, supply and freeze authority"
            ]
          ]
        }
      },
      {
        "h": "Doing it in code",
        "p": [
          "The SDK equivalent takes the owner as an argument: getOrCreateAssociatedTokenAccount(connection, payer, mint, owner). If you need a token account that is not an associated account (for a custom address or a PDA), use createAccount with a new Keypair and pass the owner to createInitializeAccountInstruction. Always verify the resulting account's parsed owner before sending tokens to it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a token account owned by someone else?",
        "a": "Run spl-token create-account with the mint address and --owner pointing to that wallet's public key."
      },
      {
        "q": "Does the payer become the owner of the token account?",
        "a": "No. The --owner wallet is the authority; the payer only pays rent and transaction fees."
      },
      {
        "q": "Can I create the same token account twice?",
        "a": "No. The associated token account address is deterministic, so a second creation fails because the account already exists."
      },
      {
        "q": "How do I get the account address without creating it?",
        "a": "Derive the associated token account address with getAssociatedTokenAddress or the spl-token address command for the mint and owner."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Listing token accounts across both programs",
        "d": "Why an owner's Token-2022 accounts need a separate query."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-account-rent-reclaim.html",
        "t": "Reclaiming token account rent",
        "d": "The owner closes the account to recover the payer's deposit."
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Associated token account already exists",
        "d": "Handling repeated create-account calls safely."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-cli-multisig-authority",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I use the SPL Token off-chain multisig as a mint authority?",
    "shortQ": "Create a multisig account with spl-token create-multisig M and the member keys, then set the mint's mint authority to that multisig address with spl-token authorize. For any mint, burn or authority action, pass the multisig account as the authority and include at least M member signers in the same transaction. Signatures are collected off chain, not in an on-chain proposal.",
    "title": "SPL Token Off-Chain Multisig Authorities | AutoCat",
    "desc": "Use the native SPL Token multisig as a mint authority: create it with create-multisig, authorize the mint to it, then submit transactions with the multisig account plus M member signers.",
    "keywords": "spl-token multisig mint authority, spl token multisig signer, create-multisig mint authority, token multisig off chain, spl-token authorize multisig",
    "lede": "The SPL Token program has a built-in multisig: a single account that stores M of N member public keys. When a mint's mint authority or an account's owner is set to that multisig address, the token program accepts instructions authorized by a transaction that includes the multisig account and at least M signatures from its members. There is no proposal account; signers coordinate signatures off chain and broadcast one transaction.",
    "short": [
      {
        "b": "Authority is the multisig address.",
        "t": "spl-token authorize sets the mint authority to the multisig account address."
      },
      {
        "b": "Pass multisig plus M signers.",
        "t": "In the transaction the multisig account is the authority and M member keys are added as extra signer accounts."
      },
      {
        "b": "Off-chain coordination.",
        "t": "Members collect partial signatures themselves; the chain only sees the final fully signed transaction."
      }
    ],
    "blocks": [
      {
        "h": "Assigning and using the multisig",
        "p": [
          "The mint authority change requires the current authority's signature. After that, mint, burn and authority changes need the multisig. In @solana/spl-token you pass the multisig address as the authority and supply the member signers in the instruction's signers list so they are included as signers after the multisig account."
        ],
        "code": {
          "lines": [
            "spl-token authorize <MINT> mint <MULTISIG_ADDRESS>",
            "spl-token mint <MINT> 1000 <TOKEN_ACCOUNT> \\",
            "  --multisig-signer <MEMBER_A> --multisig-signer <MEMBER_B>",
            "",
            "// JS: signers includes the multisig members, authority is the multisig address",
            "await mintTo(connection, payer, mint, tokenAccount, multisigAddress, amount, [memberA, memberB], undefined, TOKEN_PROGRAM_ID);"
          ]
        }
      },
      {
        "h": "How the program validates signatures",
        "p": [
          "The token program reads the multisig account to get its threshold and member list, then counts how many of the transaction's signer accounts following the instruction accounts are listed as members. If the count is at least the threshold, the authority is satisfied. Extra signers do not hurt; fewer than the threshold fails with a missing signature error."
        ],
        "table": {
          "head": [
            "Parameter",
            "Meaning"
          ],
          "rows": [
            [
              "M",
              "Threshold of required member signatures"
            ],
            [
              "N",
              "Numbers of member public keys in the multisig account"
            ],
            [
              "Multisig address",
              "Account owned by the token program; used as the authority"
            ],
            [
              "Signers",
              "Member keypairs that sign the transaction; at least M"
            ]
          ]
        }
      },
      {
        "h": "Limits to plan for",
        "p": [
          "The multisig has no expiry, no per-proposal approval tracking and no way to prevent members from combining signatures off chain for anything the authority allows. If one member is compromised, the threshold still holds, but if M members are compromised the whole authority falls. For applications needing delays, cancellation or role-based controls, use a dedicated multisig program and make the mint authority a PDA of that program instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a mint's mint authority to a multisig?",
        "a": "Create the multisig with spl-token create-multisig, then run spl-token authorize &lt;MINT&gt; mint &lt;MULTISIG_ADDRESS&gt; signed by the current mint authority."
      },
      {
        "q": "How are transactions approved by the multisig?",
        "a": "The instruction's authority account is the multisig address and at least M member signers sign the same transaction; coordination happens off chain."
      },
      {
        "q": "Does the SPL multisig have proposals on chain?",
        "a": "No. It only counts member signatures in the transaction; there is no proposal account, delay or cancellation mechanism."
      },
      {
        "q": "What if fewer than M members sign?",
        "a": "The token program rejects the instruction with a missing signature or multisig error because the threshold is not met."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-cli-create-multisig.html",
        "t": "Creating an SPL multisig",
        "d": "The create-multisig command and its parameters."
      },
      {
        "h": "/qa/crypto-soldefi-t22-authority-transfer-multisig.html",
        "t": "Moving Token-2022 authorities to a multisig",
        "d": "Applying the same pattern to Token-2022 extensions."
      },
      {
        "h": "/qa/crypto-soldefi-spl-fixed-supply-no-mint-authority.html",
        "t": "Revoking the mint authority",
        "d": "Disabling minting permanently instead of using a multisig."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-cli-create-multisig",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I create a spl-token multisig with spl-token create-multisig?",
    "shortQ": "Run spl-token create-multisig followed by the threshold M and the N member public keys, for example spl-token create-multisig 2 &lt;A&gt; &lt;B&gt; &lt;C&gt;. The CLI creates a multisig account owned by the token program and prints its address; the current wallet pays its rent. Use that address as the authority you want to protect.",
    "title": "spl-token create-multisig: M-of-N Token Authority | AutoCat",
    "desc": "spl-token create-multisig creates a native SPL Token multisig account with a threshold M and member public keys. The printed account address becomes the mint or account authority.",
    "keywords": "spl-token create-multisig, create spl multisig account, spl token multisig address, m of n token authority, spl-token multisig rent",
    "lede": "The native SPL Token multisig is just an account owned by the token program with a small data layout: M, N and the N member public keys. The <code>spl-token create-multisig</code> command creates that account, pays its rent from your wallet and prints the address. You then set that address as a mint authority, freeze authority or token account owner.",
    "short": [
      {
        "b": "Syntax: threshold then members.",
        "t": "spl-token create-multisig M PUBKEY1 PUBKEY2 ... takes the required signature count first."
      },
      {
        "b": "The CLI creates the account.",
        "t": "Your wallet pays a small rent deposit for the multisig account and receives its address."
      },
      {
        "b": "Use the address as authority.",
        "t": "Authorize a mint, freeze or token account to the multisig with spl-token authorize."
      }
    ],
    "blocks": [
      {
        "h": "Creating the multisig account",
        "p": [
          "Choose the threshold carefully: it must be at least 1 and no more than the number of members. Member keys cannot be changed after creation, so double-check each address before running the command. The multisig account itself has no authority; anyone can read it, and spending requires member signatures."
        ],
        "code": {
          "lines": [
            "spl-token create-multisig 2 <MEMBER_1> <MEMBER_2> <MEMBER_3>",
            "# prints the multisig address and signature",
            "spl-token display <MULTISIG_ADDRESS>",
            "# shows the member list and threshold"
          ]
        }
      },
      {
        "h": "What is stored in the multisig account",
        "p": [
          "The account data holds the threshold M, the count N and the public keys of the members. It is owned by the SPL Token program and has no close instruction, so its small rent stays locked. Each time it authorizes an instruction, the token program reads that member list to verify signatures."
        ],
        "table": {
          "head": [
            "Item",
            "Value"
          ],
          "rows": [
            [
              "Threshold M",
              "Number of member signatures required (at least 1)"
            ],
            [
              "N",
              "Number of member keys (up to the program maximum)"
            ],
            [
              "Members",
              "Public keys of the signers"
            ],
            [
              "Owner program",
              "SPL Token program"
            ]
          ]
        }
      },
      {
        "h": "Before you rely on it",
        "p": [
          "Test the flow on devnet with a throwaway mint: create the multisig, authorize the mint, then mint with member signatures. Keep member keys in separate hands and wallets, and remember that losing more than N minus M member keys can lock the authority forever. Since members are fixed at creation, changing a member requires creating a new multisig and moving the authority to it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the syntax for spl-token create-multisig?",
        "a": "spl-token create-multisig &lt;threshold&gt; &lt;member1&gt; &lt;member2&gt; ... where the threshold is the number of signatures required."
      },
      {
        "q": "Can I change the members of an SPL multisig later?",
        "a": "No. The member list and threshold are fixed at creation; to change members create a new multisig and transfer the authority to it."
      },
      {
        "q": "Who pays for the multisig account?",
        "a": "The wallet that runs the command pays a small rent deposit for the multisig account."
      },
      {
        "q": "Can a multisig be closed?",
        "a": "The native SPL multisig account has no close instruction, so its rent deposit remains locked."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-cli-multisig-authority.html",
        "t": "Using a multisig as an authority",
        "d": "How to pass the multisig and member signers in transactions."
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-create-account-owner.html",
        "t": "Creating token accounts for other owners",
        "d": "Token account ownership and authority basics."
      },
      {
        "h": "/qa/crypto-soldefi-t22-authority-transfer-multisig.html",
        "t": "Token-2022 authorities on a multisig",
        "d": "Moving extension authorities to the same multisig."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-fixed-supply-no-mint-authority",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I create a fixed-supply SPL token with no mint authority?",
    "shortQ": "Create the mint with your wallet as mint authority, mint the entire supply to your token account, then revoke the mint authority with spl-token authorize &lt;MINT&gt; mint --disable. With the mint authority disabled, no one can mint more tokens and the supply is permanently fixed. You can similarly disable the freeze authority.",
    "title": "Fixed-Supply SPL Token: Mint Once Then Revoke | AutoCat",
    "desc": "Create a fixed-supply SPL token by minting the full amount once and revoking the mint authority with spl-token authorize &lt;MINT&gt; mint --disable. Supply can never increase afterward.",
    "keywords": "fixed supply spl token, revoke mint authority spl-token, spl-token authorize mint --disable, no mint authority token, disable freeze authority solana",
    "lede": "The classic SPL Token program has no \"pre-mint\" option at creation: a mint needs a mint authority when it is created. To get a fixed supply, you mint the full amount to your token account right away and then disable the mint authority. Once disabled, the authority field is empty and no instruction can ever mint from that mint again, which is what holders look for when checking whether a token can be inflated.",
    "short": [
      {
        "b": "Mint the full supply first.",
        "t": "Mint the total amount to a token account before revoking, because no more can be created afterward."
      },
      {
        "b": "Revoke with --disable.",
        "t": "spl-token authorize &lt;MINT&gt; mint --disable clears the mint authority permanently."
      },
      {
        "b": "Check on an explorer.",
        "t": "A fixed-supply token shows Mint Authority: none and the total supply never changes."
      }
    ],
    "blocks": [
      {
        "h": "Step by step",
        "p": [
          "Create the mint with your wallet as mint authority, create a token account, mint the full supply and then revoke. Decide about the freeze authority too: leaving it active lets the authority freeze accounts, while disabling it makes the token fully immutably controlled by holders."
        ],
        "code": {
          "lines": [
            "spl-token create-token --decimals 6",
            "spl-token create-account <MINT>",
            "spl-token mint <MINT> 1000000000",
            "spl-token authorize <MINT> mint --disable",
            "spl-token authorize <MINT> freeze --disable   # optional",
            "spl-token display <MINT>   # Mint authority: none, freeze authority: none"
          ]
        }
      },
      {
        "h": "What disabling means",
        "p": [
          "Disabling the mint authority cannot be undone by anyone. The mint account stays open for transfers and burns, so supply can decrease if holders burn tokens, but it can never increase. If you plan a mint with tokens allocated to vesting or treasury, mint all of it before revoking because there is no way to mint later."
        ],
        "table": {
          "head": [
            "Authority",
            "After disable",
            "Can be re-enabled?"
          ],
          "rows": [
            [
              "Mint authority",
              "None; no new tokens can be minted",
              "No"
            ],
            [
              "Freeze authority",
              "None; no accounts can be frozen or thawed",
              "No"
            ],
            [
              "Mint account",
              "Still open for transfers and burns",
              "Not applicable"
            ]
          ]
        }
      },
      {
        "h": "Comparing with Token-2022",
        "p": [
          "Token-2022 mints can also revoke the mint authority, and they add more details: a mint with a permanent delegate or pausable authority still has controls even after the mint authority is disabled. For either token program, check all authorities rather than only the mint authority when judging how fixed the supply really is."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I make an SPL token with a fixed supply?",
        "a": "Mint the total supply to a token account, then run spl-token authorize &lt;MINT&gt; mint --disable to revoke the mint authority permanently."
      },
      {
        "q": "Can a revoked mint authority be restored?",
        "a": "No. Disabling the mint authority leaves it empty forever, so no one can mint new tokens from that mint again."
      },
      {
        "q": "Will the supply stay exactly the same forever?",
        "a": "It can never increase, but holders can burn tokens, which reduces the circulating and total supply recorded by the mint."
      },
      {
        "q": "Should I disable the freeze authority too?",
        "a": "If you want no one to be able to freeze accounts, disable it with spl-token authorize &lt;MINT&gt; freeze --disable; this also cannot be reversed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-delegate-allowance-decrease.html",
        "t": "Delegate allowances after revoke",
        "d": "Another authority control holders should understand."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-total-supply-get.html",
        "t": "Checking total supply after revoking",
        "d": "Read the mint supply to verify the fixed total."
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-multisig-authority.html",
        "t": "Keeping a multisig mint authority",
        "d": "The alternative when supply should remain inflatable under governance."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-account-rent-reclaim",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Why does my SPL token account hold rent, and when can I close it?",
    "shortQ": "Every SPL token account holds a rent-exempt lamport deposit because it occupies 165 bytes on chain. The account owner can close it only when its token balance is zero, using spl-token close, and the remaining lamports including the rent go to the owner or a destination they choose. Frozen accounts cannot be closed.",
    "title": "SPL Token Account Rent and Closing Rules | AutoCat",
    "desc": "An SPL token account holds rent-exempt SOL for its 165-byte size. Close it with spl-token close when the balance is zero; the lamports return to the owner, and the account is purged.",
    "keywords": "spl token account rent, close token account reclaim sol, spl-token close account, token account lamports minimum, why token account holds sol",
    "lede": "A token account is a normal Solana account with a small lamport balance that keeps it rent-exempt. That deposit is not a fee; it stays in the account and returns to the owner when the account is closed. Closing requires the token balance to be zero and the owner's signature, and it can be blocked if the account is frozen.",
    "short": [
      {
        "b": "The deposit keeps it alive.",
        "t": "A 165-byte token account needs the rent-exempt minimum in lamports to exist on chain."
      },
      {
        "b": "Close only at zero balance.",
        "t": "Burn or transfer out all tokens first; then the owner closes it and gets the lamports."
      },
      {
        "b": "Frozen accounts cannot close.",
        "t": "The mint freeze authority must thaw the account before it can be closed."
      }
    ],
    "blocks": [
      {
        "h": "Closing a token account",
        "p": [
          "From the CLI, run spl-token close with the token account address as the owner. In the SDK, use createCloseAccountInstruction with the account, destination and owner. The runtime purges the account once its lamports reach zero, and a later transfer to the same address would need a new account."
        ],
        "code": {
          "lines": [
            "spl-token balance <TOKEN_ACCOUNT>     # must be 0",
            "spl-token close <TOKEN_ACCOUNT>",
            "# or send rent to another wallet:",
            "spl-token close <TOKEN_ACCOUNT> --recipient <WALLET>"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "The most common error is non-zero amount: the token account still has tokens. Next is missing owner signature, when someone tries to close an account they are only the delegate of. Frozen accounts also fail; the mint freeze authority must thaw them first. If the account holds a Token-2022 extension requiring a memo, closing is not blocked by the memo requirement."
        ],
        "table": {
          "head": [
            "Error or condition",
            "Cause"
          ],
          "rows": [
            [
              "Non-zero token balance",
              "Burn or transfer all tokens first"
            ],
            [
              "Owner mismatch",
              "Only the token account owner can close it"
            ],
            [
              "Account frozen",
              "Mint freeze authority must thaw it"
            ],
            [
              "Account not found",
              "Already closed or wrong address"
            ]
          ]
        }
      },
      {
        "h": "What happens to the lamports",
        "p": [
          "Closing transfers the account's lamports to the destination (by default the owner) and removes the account. The transaction fee is paid by the fee payer. If a service created the account for a user, the rent goes to the user as owner; if you need it back, agree with the owner or keep the payer and owner the same wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my token account hold SOL?",
        "a": "Every SPL token account keeps a rent-exempt lamport deposit for its 165 bytes of data; it is refundable when the account is closed."
      },
      {
        "q": "When can I close an SPL token account?",
        "a": "When its token balance is zero, the account is not frozen, and the owner signs the close instruction."
      },
      {
        "q": "Who receives the lamports when a token account closes?",
        "a": "The destination set in the close instruction, which defaults to the token account owner."
      },
      {
        "q": "Do I lose the rent if I never close the account?",
        "a": "The lamports stay locked in the account; you recover them only by closing it, or if the account is closed by the owner later."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "Burning tokens and closing the account",
        "d": "The full flow from a non-zero balance to a closed account."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "The 165-byte token account layout",
        "d": "What the 165 bytes of account data contain."
      },
      {
        "h": "/qa/crypto-soldefi-spl-account-frozen-by-issuer.html",
        "t": "Frozen token accounts",
        "d": "Why a frozen account cannot be closed until thawed."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-mint-account-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Who pays rent for an SPL mint, and can it be recovered?",
    "shortQ": "The wallet that creates the mint pays its rent-exempt deposit, a small fixed amount for the 82-byte mint account. A classic SPL mint can never be closed, so that rent is permanently locked. Only Token-2022 mints created with the MintCloseAuthority extension can be closed and the rent recovered once supply is zero.",
    "title": "SPL Mint Account Rent and Recovery | AutoCat",
    "desc": "The creator of an SPL mint pays its rent-exempt deposit. Classic mints cannot be closed, so the rent is locked forever; Token-2022 mints with MintCloseAuthority can return it at zero supply.",
    "keywords": "spl mint account rent, who pays mint rent solana, can you close spl mint, mint account 82 bytes rent, recover mint rent token-2022",
    "lede": "Creating a token starts with a mint account that stores supply, decimals and authorities in 82 bytes. The wallet that sends the create-mint transaction funds its rent-exempt lamports, just like any other account. How recoverable that deposit is depends on the token program: classic SPL mints have no close instruction, while Token-2022 offers a close authority extension.",
    "short": [
      {
        "b": "The creator pays the mint rent.",
        "t": "Whoever sends the create-mint transaction supplies the lamports for the mint account."
      },
      {
        "b": "Classic mint rent is locked.",
        "t": "The SPL Token program has no close instruction for mints, so the deposit is gone forever."
      },
      {
        "b": "Token-2022 can recover it.",
        "t": "A mint with MintCloseAuthority can be closed once supply reaches zero."
      }
    ],
    "blocks": [
      {
        "h": "Mint rent versus token account rent",
        "p": [
          "A mint is smaller than a token account (82 bytes versus 165), so its rent deposit is smaller, but it is a separate account paid at creation. Token accounts each carry their own rent deposit and can be closed by their owners. The mint's rent belongs to whoever created it and is not recoverable through the owner's token accounts."
        ],
        "table": {
          "head": [
            "Account",
            "Size",
            "Who pays",
            "Recoverable?"
          ],
          "rows": [
            [
              "Classic SPL mint",
              "82 bytes",
              "Mint creator",
              "No, no close instruction"
            ],
            [
              "Token-2022 mint without close authority",
              "82 bytes plus extensions",
              "Mint creator",
              "No"
            ],
            [
              "Token-2022 mint with MintCloseAuthority",
              "82 bytes plus extensions",
              "Mint creator",
              "Yes, when supply is zero"
            ],
            [
              "Token account",
              "165 bytes plus extensions",
              "Account creator",
              "Yes, owner closes it"
            ]
          ]
        }
      },
      {
        "h": "Estimating the cost",
        "p": [
          "The deposit equals the rent-exempt minimum for the account size, which changes with rent parameters. Use getMinimumBalanceForRentExemption(82) for a classic mint and include extension bytes for Token-2022 mints. The CLI shows the lamports paid when creating the mint."
        ],
        "code": {
          "lines": [
            "// classic mint: 82 bytes",
            "const mintRent = await connection.getMinimumBalanceForRentExemption(82);",
            "// token-2022 mint: 82 + padding + extension bytes",
            "const info = await connection.getAccountInfo(mint);",
            "console.log(info.data.length, info.lamports);"
          ]
        }
      },
      {
        "h": "Planning for recovery",
        "p": [
          "If you expect to retire a token, create it under Token-2022 with MintCloseAuthority so the rent can be reclaimed. For classic tokens, treat the mint rent as a permanent setup cost. Burning all tokens of a classic mint does not close it; the account remains with zero supply forever."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays rent for an SPL mint?",
        "a": "The wallet that creates the mint pays its rent-exempt lamports; they stay in the mint account."
      },
      {
        "q": "Can I close a classic SPL mint to get the rent back?",
        "a": "No. The classic SPL Token program has no close instruction for mints, so the rent stays locked permanently."
      },
      {
        "q": "How can I recover mint rent?",
        "a": "Create the mint with Token-2022 and the MintCloseAuthority extension, then close it after burning the total supply to zero."
      },
      {
        "q": "Does the mint rent depend on decimals or supply?",
        "a": "No. It depends on the mint account's byte size, which is fixed at 82 bytes for classic mints and larger with Token-2022 extensions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-mint-with-close-authority-close.html",
        "t": "Closing a Token-2022 mint",
        "d": "The close authority path that recovers mint rent."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-account-rent-reclaim.html",
        "t": "Token account rent and closing",
        "d": "Recovering the separate rent deposit on token accounts."
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Rent parameters on Solana",
        "d": "How the rent-exempt minimum is calculated today."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-total-supply-get",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I read an SPL token's total supply and decimals with getTokenSupply?",
    "shortQ": "Call getTokenSupply with the mint address. It returns the total supply as a raw integer string amount, the mint's decimals, and the UI amount as a number and a string. It works the same for mints owned by the classic Token program or Token-2022.",
    "title": "SPL Token Supply: getTokenSupply and Decimals | AutoCat",
    "desc": "getTokenSupply returns a mint's amount, decimals, uiAmount and uiAmountString in one RPC call. Use the raw amount string with decimals for exact supply calculations.",
    "keywords": "getTokenSupply solana, spl token total supply rpc, mint supply decimals uiAmountString, get supply of token mint, token supply bigint",
    "lede": "The mint account stores the total supply and the decimals for the token. The RPC method <code>getTokenSupply</code> reads those fields for you and returns the traditional amount, a floating-point display value and a precise decimal string. It is the quickest way to check a token's supply, for example to confirm a fixed supply or verify what percentage of a token you hold.",
    "short": [
      {
        "b": "Pass the mint address.",
        "t": "getTokenSupply takes the mint public key, not a wallet or token account."
      },
      {
        "b": "Read amount with decimals.",
        "t": "UI supply equals amount divided by ten to the decimals; use string or bigint math for large numbers."
      },
      {
        "b": "Same call for Token-2022.",
        "t": "The RPC returns supply for either token program from the mint account."
      }
    ],
    "blocks": [
      {
        "h": "Request and fields",
        "p": [
          "The response contains a context slot and a value object with <code>amount</code> (raw units as a string), <code>decimals</code>, <code>uiAmount</code> and <code>uiAmountString</code>. Use the context slot to know at which slot the supply was read, and use commitment if you need a specific finality level."
        ],
        "code": {
          "lines": [
            "const supply = await connection.getTokenSupply(mint, { commitment: \"confirmed\" });",
            "console.log(supply.value.amount);         // raw integer string",
            "console.log(supply.value.decimals);       // token decimals",
            "console.log(supply.value.uiAmountString); // formatted supply",
            "const pct = Number(holderAmount) / Number(supply.value.amount) * 100;"
          ]
        }
      },
      {
        "h": "Using supply in calculations",
        "p": [
          "For large supplies amount exceeds JavaScript's safe integer range, so parse it as BigInt rather than Number. Compute holder percentages with BigInt or decimal string math to avoid rounding errors. The decimals value is fixed at mint creation and must be read alongside supply to convert raw units."
        ],
        "table": {
          "head": [
            "Field",
            "Type",
            "Use"
          ],
          "rows": [
            [
              "amount",
              "string (integer)",
              "Exact raw supply; parse with BigInt"
            ],
            [
              "decimals",
              "number",
              "Divisor 10^decimals for UI amount"
            ],
            [
              "uiAmount",
              "number or null",
              "Display only; may lose precision"
            ],
            [
              "uiAmountString",
              "string",
              "Exact display value"
            ],
            [
              "context.slot",
              "number",
              "Slot the read reflects"
            ]
          ]
        }
      },
      {
        "h": "Why supply might not match expectations",
        "p": [
          "If a token is not fixed supply, the mint authority can have minted more since you last checked. For a Token-2022 mint with interest-bearing or scaled UI extensions, the raw amount is still the supply, while the UI amount may be scaled for display. If getTokenSupply fails with an invalid account owner error, the address is not a mint or belongs to another program."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does getTokenSupply return?",
        "a": "The mint's total supply as a raw amount string, its decimals, a uiAmount number and a uiAmountString, wrapped with the context slot."
      },
      {
        "q": "Which address do I pass?",
        "a": "The mint address, not a token account or a wallet address; the supply and decimals live on the mint account."
      },
      {
        "q": "Does it work for Token-2022 mints?",
        "a": "Yes. The RPC reads the supply and decimals from the mint account for either token program."
      },
      {
        "q": "How do I compute a holder's percentage of supply?",
        "a": "Parse both the holder's raw amount and the supply amount as BigInt, divide, and multiply by 100; avoid floating point for large values."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Raw token amounts and decimals",
        "d": "Why supply comes back as a large integer string."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-decimals-0-pricing.html",
        "t": "Zero-decimal tokens and pricing",
        "d": "How decimals change the value of one raw unit."
      },
      {
        "h": "/qa/crypto-soldefi-spl-mint-account-rent.html",
        "t": "The mint account and its rent",
        "d": "What the mint account stores and the rent it holds."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-approve-revoke-delegate-cli",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I approve and revoke an SPL token delegate from the CLI?",
    "shortQ": "Use spl-token approve &lt;TOKEN_ACCOUNT&gt; &lt;DELEGATE_PUBKEY&gt; &lt;AMOUNT&gt; signed by the token account owner to give a delegate an allowance, and spl-token revoke &lt;TOKEN_ACCOUNT&gt; to remove the delegate entirely. Only the account owner can approve or revoke, and each token account has at most one delegate at a time.",
    "title": "spl-token approve and revoke Commands | AutoCat",
    "desc": "spl-token approve sets a delegate and allowance on an SPL token account; spl-token revoke clears it. Only the owner can do either, and one delegate per token account can exist.",
    "keywords": "spl-token approve delegate, spl-token revoke delegate, spl token delegate allowance cli, approve token account amount, revoke token delegate solana",
    "lede": "A delegate is a wallet or program allowed to spend tokens from an account up to an allowance set by the owner. This is how DEXes and escrow programs pull tokens after you approve a trade. The CLI exposes two commands: <code>approve</code> to set the delegate and allowance, and <code>revoke</code> to remove it. Both must be signed by the token account's owner.",
    "short": [
      {
        "b": "approve sets delegate and amount.",
        "t": "spl-token approve &lt;ACCOUNT&gt; &lt;DELEGATE&gt; &lt;AMOUNT&gt; authorizes that delegate to move up to AMOUNT."
      },
      {
        "b": "revoke clears the delegate.",
        "t": "spl-token revoke &lt;ACCOUNT&gt; sets the delegate back to none so it can no longer spend."
      },
      {
        "b": "Owner signs both.",
        "t": "The token account owner must sign; a delegate cannot change its own allowance."
      }
    ],
    "blocks": [
      {
        "h": "CLI commands",
        "p": [
          "Pass the token account, the delegate's public key and the allowance in raw or UI units as your CLI version expects (recent spl-token accepts a decimal amount with --decimals or the mint's decimals). After approving, the parsed token account shows the delegate and delegatedAmount. Revoke takes only the token account and owner signature."
        ],
        "code": {
          "lines": [
            "spl-token approve <TOKEN_ACCOUNT> <DELEGATE_PUBKEY> 1000",
            "spl-token account-info --address <TOKEN_ACCOUNT>   # shows delegate and delegated amount",
            "spl-token revoke <TOKEN_ACCOUNT>",
            "spl-token account-info --address <TOKEN_ACCOUNT>   # delegate is now none"
          ]
        }
      },
      {
        "h": "What a delegate can and cannot do",
        "p": [
          "A delegate can transfer up to its remaining allowance or burn from the account, and each transfer decreases the allowance. It cannot close the account or change the owner. Approving a new delegate replaces the previous one, and the allowance is reset to the new amount. The owner can always override with revoke."
        ],
        "table": {
          "head": [
            "Action",
            "Owner",
            "Delegate"
          ],
          "rows": [
            [
              "Transfer",
              "Full balance",
              "Up to remaining allowance"
            ],
            [
              "Burn",
              "Full balance",
              "Up to remaining allowance"
            ],
            [
              "Approve or revoke",
              "Yes",
              "No"
            ],
            [
              "Close account",
              "Yes",
              "No"
            ]
          ]
        }
      },
      {
        "h": "Safety habits",
        "p": [
          "Approve only the exact amount and short-lived programs you intend; a common phishing pattern asks for an unlimited delegation to a drainer. Review and revoke stale approvals at intervals with a tool or by checking account-info output. Note that a Token-2022 permanent delegate can still move funds regardless of your approvals, so check the mint's extensions too."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I approve a token delegate from the CLI?",
        "a": "Run spl-token approve &lt;TOKEN_ACCOUNT&gt; &lt;DELEGATE_PUBKEY&gt; &lt;AMOUNT&gt; signed by the owner; the delegate can then transfer or burn up to that allowance."
      },
      {
        "q": "How do I remove a token delegate?",
        "a": "Run spl-token revoke &lt;TOKEN_ACCOUNT&gt; as the account owner; the delegate is cleared and can no longer spend from the account."
      },
      {
        "q": "Can I have more than one delegate per token account?",
        "a": "No. A token account has a single delegate field; approving a new delegate replaces the old one."
      },
      {
        "q": "Can a delegate revoke itself?",
        "a": "No. Only the token account owner can revoke or change the delegate; the delegate can only transfer or burn within its allowance."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "Token approve delegate and revoke",
        "d": "The approve and revoke instructions explained."
      },
      {
        "h": "/guides/how-to-revoke-solana-token-approvals.html",
        "t": "How to revoke Solana token approvals",
        "d": "Checking and revoking stale delegations across wallet accounts."
      },
      {
        "h": "/qa/crypto-soldefi-spl-delegate-allowance-decrease.html",
        "t": "Why a revoke did not stop transfers",
        "d": "Reasons funds can still move after you revoke."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-delegate-allowance-decrease",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Why is my token delegate still able to move tokens after a revoke?",
    "shortQ": "Check that the revoke transaction actually landed on the right token account. Tokens can still move if the delegate had another account approved, if the revoke was signed on a different mint's account, if a pending transaction from before the revoke was sent, or if the mint is Token-2022 with a permanent delegate that does not depend on approvals at all.",
    "title": "SPL Delegates: Why Revoke Did Not Stop Transfers | AutoCat",
    "desc": "After revoking an SPL token delegate, tokens can still move if the revoke missed the right account, a pre-signed transaction was pending, or a Token-2022 permanent delegate bypasses approvals.",
    "keywords": "revoke token delegate still transferring, spl token delegate still can spend, token approval revoke failed, permanent delegate token-2022, pending transaction before revoke",
    "lede": "Revoking a delegate is straightforward at the token program level: the delegate field becomes empty and no transfer authorized by that delegate can succeed anymore. If tokens still move after you revoke, the cause is almost always one of a few things outside the revoke instruction itself: the wrong account was revoked, the transaction did not confirm, a pre-signed transfer was already in flight, or the token has another authority that does not need approval.",
    "short": [
      {
        "b": "Confirm the revoke landed.",
        "t": "Fetch the transaction status and re-read the token account's parsed delegate field."
      },
      {
        "b": "Check other accounts and mints.",
        "t": "A wallet can hold several token accounts for the same or different mints, and each has its own delegate."
      },
      {
        "b": "Token-2022 permanent delegate bypasses approvals.",
        "t": "A mint with a permanent delegate can move or burn tokens regardless of your revoke."
      }
    ],
    "blocks": [
      {
        "h": "Verify the account state on chain",
        "p": [
          "Read the token account with jsonParsed and check the delegate field. If delegate is not null, the revoke did not reach this account. If it is null and tokens still moved, look at the transaction that moved them: who signed it and which authority path the token program accepted."
        ],
        "table": {
          "head": [
            "What you find",
            "Explanation"
          ],
          "rows": [
            [
              "delegate is still set on the account",
              "Revoke failed, hit the wrong account, or a later approve re-set it"
            ],
            [
              "delegate null but transfer succeeded",
              "Transfer was signed by the owner key, a permanent delegate, or happened before the revoke landed"
            ],
            [
              "Account was a different token account",
              "Each token account has its own delegate; revoke each one"
            ],
            [
              "Mint resolution shows PermanentDelegate",
              "Token-2022 permanent delegate can move tokens without approval"
            ]
          ]
        }
      },
      {
        "h": "In-flight transactions and owner signatures",
        "p": [
          "A transaction signed before the revoke can still land after it if it is valid and arrives in time. An owner signature is also still valid authority: if a program or site has a signed transaction from the owner or an owner-signed delegation of another kind, revoking the SPL delegate does not cancel it. Review recent transactions to see what authority the draining transfer used."
        ]
      },
      {
        "h": "Token-2022 authorities",
        "p": [
          "On Token-2022, the mint may have a permanent delegate who can transfer or burn any holder's tokens without any approval from the account owner. Revoking a delegate on your token account has no effect on that authority. Check the mint's extensions with spl-token display to see whether permanent delegate is present and who holds it."
        ],
        "code": {
          "lines": [
            "const info = await connection.getParsedAccountInfo(tokenAccount);",
            "console.log(info.value.data.parsed.info.delegate);              // null after a successful revoke",
            "console.log(info.value.data.parsed.info.delegatedAmount);        // \"0\"",
            "const mint = await connection.getParsedAccountInfo(mintAddr);",
            "console.log((mint.value.data.parsed.info.extensions || []).map(e => e.extension));"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "After revoking a delegate, can it still transfer tokens?",
        "a": "No, once the revoke has landed on that token account the delegate field is empty and the delegate cannot authorize transfers; if transfers continue, check other accounts, in-flight transactions or a Token-2022 permanent delegate."
      },
      {
        "q": "Does revoking affect other token accounts?",
        "a": "No. Revoke applies only to the specific token account you pass; each token account has its own delegate and allowance."
      },
      {
        "q": "Can a pre-signed transaction land after I revoke?",
        "a": "Yes. A valid transaction signed before the revoke can still be included later if its blockhash has not expired, unless it depended on the delegate allowance that the revoke removed."
      },
      {
        "q": "What is a permanent delegate?",
        "a": "A Token-2022 mint extension granting an address the power to transfer or burn any holder's tokens without approval; it cannot be revoked by the holder."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-approve-revoke-delegate-cli.html",
        "t": "Approve and revoke delegates from the CLI",
        "d": "The commands for setting and clearing a delegate."
      },
      {
        "h": "/qa/crypto-soldefi-t22-permanent-delegate-remove.html",
        "t": "Token-2022 permanent delegate",
        "d": "An authority that bypasses approvals and who can remove it."
      },
      {
        "h": "/guides/how-to-revoke-solana-token-approvals.html",
        "t": "Revoking Solana token approvals",
        "d": "Finding every token account with a live delegate."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-account-frozen-by-issuer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "My SPL token account is frozen — who froze it and what can I do?",
    "shortQ": "Only the mint's freeze authority can freeze or thaw a token account. Check the mint's freeze authority and the account's state field; if the account is frozen, you cannot transfer, burn or close it until that authority thaws it. Contact the issuer or project, and if the freeze authority is disabled on the mint, the account should not be frozen.",
    "title": "SPL Token Account Frozen by Issuer | AutoCat",
    "desc": "A frozen SPL token account can only be thawed by the mint's freeze authority. See how to confirm who froze it, what is blocked, and what the holder can do.",
    "keywords": "spl token account frozen, freeze authority solana, thaw token account, token account state frozen, why is my token frozen",
    "lede": "Freezing is a mint-level control in both the classic SPL Token and Token-2022 programs. The mint names a freeze authority, and that address can freeze any token account for the mint, which blocks transfers, burns and closures on it. Only the same authority can thaw the account. A holder cannot unfreeze an account on their own, so the path forward is usually contacting the issuer.",
    "short": [
      {
        "b": "Only the freeze authority can freeze or thaw.",
        "t": "Control is listed on the mint account; the holder has no way to unfreeze their own account."
      },
      {
        "b": "Frozen blocks transfers and burns.",
        "t": "The tokens stay in the account but cannot move or be burned or closed."
      },
      {
        "b": "Check the mint and the state.",
        "t": "Parsed account info shows state frozen and the mint shows the freeze authority address."
      }
    ],
    "blocks": [
      {
        "h": "Confirming the freeze",
        "p": [
          "Request the token account with jsonParsed and look at the state field: initialized or frozen. Then check the mint's freezeAuthority. If freezeAuthority is null, there is no authority that can thaw or freeze, though an already frozen account could have become frozen before the authority was disabled."
        ],
        "code": {
          "lines": [
            "const acc = await connection.getParsedAccountInfo(tokenAccount);",
            "console.log(acc.value.data.parsed.info.state);       // \"frozen\" or \"initialized\"",
            "const mint = await connection.getParsedAccountInfo(mintAddr);",
            "console.log(mint.value.data.parsed.info.freezeAuthority); // who can thaw",
            "// spl-token account-info --address <TOKEN_ACCOUNT>"
          ]
        }
      },
      {
        "h": "Why accounts get frozen",
        "p": [
          "Issuers freeze accounts for compliance holds, suspected fraud or hacked wallets, regulatory actions, or wallet migration during an exploit. Some tokens freeze new accounts by default using Token-2022's default account state extension until the holder completes verification. Whatever the reason, the freeze authority decides when to thaw."
        ],
        "table": {
          "head": [
            "Operation on a frozen account",
            "Allowed?"
          ],
          "rows": [
            [
              "Transfer out",
              "No"
            ],
            [
              "Burn",
              "No"
            ],
            [
              "Close account",
              "No"
            ],
            [
              "Receive tokens",
              "Account can still be credited in some cases but cannot send"
            ],
            [
              "Thaw",
              "Only by mint freeze authority"
            ]
          ]
        }
      },
      {
        "h": "What a holder can do",
        "p": [
          "Identify the issuer from the token's website or explorer and contact support with the wallet and token account address. If the freeze authority's key is lost, a permanently frozen account cannot be recovered on chain. If the tokens are not valuable or the issuer is unresponsive, the account and its rent remain locked with the tokens inside."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can freeze an SPL token account?",
        "a": "Only the mint's freeze authority can freeze or thaw token accounts for that mint."
      },
      {
        "q": "Can I unfreeze my own token account?",
        "a": "No. The account owner cannot change the frozen state; only the mint freeze authority can thaw it."
      },
      {
        "q": "Can I close a frozen account?",
        "a": "No. A frozen token account must be thawed by the freeze authority before it can be closed or burned from."
      },
      {
        "q": "How do I know who froze my account?",
        "a": "Read the mint account's freezeAuthority field; that address is the only one that could have frozen or can thaw the account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-default-account-state-update.html",
        "t": "Token-2022 default account state",
        "d": "How new Token-2022 accounts can start frozen at mint creation."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-account-rent-reclaim.html",
        "t": "Why a frozen account cannot be closed",
        "d": "Closing rules and the frozen state restriction."
      },
      {
        "h": "/qa/crypto-soldefi-spl-fixed-supply-no-mint-authority.html",
        "t": "Disabling the freeze authority",
        "d": "How a project removes the freeze control permanently."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-max-supply-u64",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "What is the maximum supply an SPL token mint can hold?",
    "shortQ": "The supply field in an SPL mint is a u64, so the maximum raw supply is 2^64 minus 1, about 18.4 quintillion raw units. In UI terms that is 18,446,744,073,709.55 tokens at 6 decimals or about 18.4 billion at 9 decimals. Minting past the limit overflows and fails.",
    "title": "SPL Token Maximum Supply (u64) Explained | AutoCat",
    "desc": "An SPL token mint stores supply as a u64, capped at 2^64 - 1 raw units. At 9 decimals that is about 18.4 billion tokens; minting more fails with an overflow error.",
    "keywords": "spl token max supply u64, solana token maximum supply, supply overflow spl token, decimals maximum token amount, 2^64 token supply",
    "lede": "Token amounts on Solana are stored in raw integer units with a decimals setting that scales how many raw units equal one displayed token. The mint's total supply is stored in an unsigned 64-bit integer. That gives every token an absolute cap of 18,446,744,073,709,551,615 raw units, and how many displayed tokens that is depends entirely on the decimals chosen at mint creation.",
    "short": [
      {
        "b": "Cap is 2^64 - 1 raw units.",
        "t": "The supply field is a u64, so no mint can exceed about 18.4 quintillion smallest units."
      },
      {
        "b": "Decimals set the display cap.",
        "t": "Divide the raw cap by ten to the decimals to see the maximum number of tokens."
      },
      {
        "b": "Overflow fails the mint.",
        "t": "A mint instruction that would exceed the u64 supply returns a token overflow error."
      }
    ],
    "blocks": [
      {
        "h": "Maximum token count by decimals",
        "p": [
          "Choosing 9 decimals gives a maximum of roughly 18.4 billion tokens, which is why many Solana tokens use 9 or 6 decimals. A zero-decimal token can have up to 18.4 quintillion whole tokens but only in whole units. Very large supplies paired with many decimals are where overflow happens."
        ],
        "table": {
          "head": [
            "Decimals",
            "Max displayed supply",
            "Notes"
          ],
          "rows": [
            [
              "0",
              "18,446,744,073,709,551,615",
              "Whole tokens only"
            ],
            [
              "6",
              "18,446,744,073,709.55",
              "Common for stablecoins"
            ],
            [
              "9",
              "18,446,744,073.71",
              "Common for SOL-like tokens"
            ],
            [
              "18",
              "18.4467",
              "DeFi-style 18 decimals leave little room"
            ]
          ]
        },
        "code": {
          "lines": [
            "const MAX_U64 = (1n << 64n) - 1n;",
            "const decimals = 9n;",
            "const maxUi = Number(MAX_U64 / (10n ** decimals));",
            "console.log(maxUi); // ~18.4 billion tokens"
          ]
        }
      },
      {
        "h": "Where the limit shows up",
        "p": [
          "Mint instructions compute new supply = current supply + amount. If that sum exceeds the u64 maximum, the Token program returns an overflow error and the mint fails. Decimals cannot be changed after the mint is created, so a project that needs a huge token count must pick decimals accordingly before launch."
        ]
      },
      {
        "h": "Practical planning",
        "p": [
          "Most projects will never approach the cap, but memecoins sometimes pick 9 decimals and a supply of one billion or more, which leaves plenty of headroom. If your tokenomics calls for 100 billion or 100 trillion tokens, use 6 decimals or fewer, or consider the cap when setting supply. Remember the cap applies to each mint individually, not to a wallet's balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum supply of an SPL token?",
        "a": "2^64 minus 1 raw units, about 18.4 quintillion smallest units; the displayed token maximum is that number divided by 10^decimals."
      },
      {
        "q": "How many tokens is that with 9 decimals?",
        "a": "Roughly 18.44 billion tokens with 9 decimals, because each token is 1,000,000,000 raw units."
      },
      {
        "q": "What happens if I try to mint past the limit?",
        "a": "The Token program returns an overflow error and the mint instruction fails, leaving the supply unchanged."
      },
      {
        "q": "Can I change decimals if my supply cap is too small?",
        "a": "No. Decimals are fixed when the mint is created; you would need to create a new mint and migrate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-decimals-0-pricing.html",
        "t": "Pricing 0-decimal and 9-decimal tokens",
        "d": "How decimals convert raw units into token amounts."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-total-supply-get.html",
        "t": "Reading total supply with getTokenSupply",
        "d": "Checking the current raw supply against the u64 limit."
      },
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Raw amounts and decimals",
        "d": "Why token balances are stored as large integers."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-decimals-0-pricing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I price a 0-decimal or 9-decimal SPL token?",
    "shortQ": "One displayed token equals 10^decimals raw units, so a 0-decimal token has 1 raw unit per token while a 9-decimal token has 1,000,000,000 raw units per token. To price a raw balance, multiply the raw amount by the price per display token and divide by 10^decimals. Read decimals from the mint, never assume six.",
    "title": "SPL Token Decimals and UI Amount Math | AutoCat",
    "desc": "Price SPL tokens by reading the mint's decimals: display amount equals raw amount divided by 10^decimals. A 0-decimal token trades in whole units; a 9-decimal token uses 1e9 raw units per token.",
    "keywords": "spl token decimals pricing, 0 decimal token price, 9 decimals ui amount, raw amount divide 10 decimals, token decimals math javascript",
    "lede": "Solana tokens store whole integers and a decimals field on the mint. Everything shown to users, quoted in USD or sent to another wallet is derived from that pair. Getting decimals wrong by a factor of ten is one of the most common mistakes when building a pricing or portfolio tool, especially across tokens with 0, 6, 8 and 9 decimals.",
    "short": [
      {
        "b": "Display amount = raw / 10^decimals.",
        "t": "A balance of 1,500,000,000 raw units is 1.5 tokens at 9 decimals or 1,500 tokens at 6."
      },
      {
        "b": "0 decimals means whole tokens only.",
        "t": "One raw unit is one full token, so on-chain amounts cannot be fractional."
      },
      {
        "b": "Read decimals from the mint.",
        "t": "Never hard-code six; fetch decimals with getTokenSupply or the parsed mint."
      }
    ],
    "blocks": [
      {
        "h": "Converting between raw and display",
        "p": [
          "To display, divide the raw integer amount by 10^decimals. To send a user-entered amount, multiply by 10^decimals and truncate to an integer. Use BigInt or decimal libraries because raw amounts exceed floating-point precision at large values. The RPC's uiAmountString already gives the display value for a single account."
        ],
        "table": {
          "head": [
            "Decimals",
            "1 token in raw units",
            "Raw 1,000,000,000 shows as"
          ],
          "rows": [
            [
              "0",
              "1",
              "1,000,000,000 tokens"
            ],
            [
              "6",
              "1,000,000",
              "1,000 tokens"
            ],
            [
              "8",
              "100,000,000",
              "10 tokens"
            ],
            [
              "9",
              "1,000,000,000",
              "1 token"
            ]
          ]
        },
        "code": {
          "lines": [
            "function toUi(raw, decimals) {",
            "  const s = raw.toString().padStart(decimals + 1, \"0\");",
            "  const i = s.length - decimals;",
            "  return s.slice(0, i) + (decimals ? \".\" + s.slice(i) : \"\");",
            "}",
            "toUi(1500000000n, 9); // \"1.5\""
          ]
        }
      },
      {
        "h": "Pricing with decimals",
        "p": [
          "If the price is USD per display token, the value of a raw balance is raw × price / 10^decimals. For a pool quote where price is given per raw unit (as some DEX APIs do), multiply differently and confirm the denominator by checking a known pool balance. For zero-decimal tokens the smallest trade size is one whole token, so prices per raw unit equal prices per token."
        ]
      },
      {
        "h": "Common errors",
        "p": [
          "Hard-coding 6 decimals for every token causes a 1,000x error on 9-decimal tokens. Treating a raw amount as a UI amount in a transaction sends far more tokens than intended; simulate and display the UI amount before signing. Mixing decimals between two tokens in a swap quote is another source of wrong price output."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I convert a raw SPL token amount to a display amount?",
        "a": "Divide the raw integer amount by ten to the power of the mint's decimals, using BigInt or a decimal library for precision."
      },
      {
        "q": "What does 0 decimals mean for a token?",
        "a": "Each raw unit is a whole token; balances and transfers cannot have fractional parts below one token."
      },
      {
        "q": "Why is my token value off by a factor of 1000?",
        "a": "You likely used the wrong decimals; read decimals from the mint's getTokenSupply or parsed info instead of assuming six."
      },
      {
        "q": "How do I price a 9-decimal token from a raw balance?",
        "a": "UI amount equals raw divided by 1,000,000,000; multiply that UI amount by the USD price per token for the value."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Raw amounts, decimals and uiAmount",
        "d": "How the RPC formats token amounts."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-total-supply-get.html",
        "t": "Reading supply and decimals",
        "d": "Get the decimals field along with the total supply in one call."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-max-supply-u64.html",
        "t": "Maximum supply and decimals",
        "d": "How the decimals choice limits the maximum supply."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-metadata-immutable",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I make my SPL token metadata immutable?",
    "shortQ": "With Metaplex Token Metadata, update the metadata account setting isMutable to false, signed by the update authority; after that name, symbol and URI can no longer be changed. On Token-2022 embedded metadata, set the metadata update authority to none. Verify the mutable flag is false before announcing the token.",
    "title": "Locking SPL Token Metadata Update Authority | AutoCat",
    "desc": "Make SPL token metadata immutable by setting isMutable to false on the Metaplex metadata account (or clearing the Token-2022 metadata update authority). Then name, symbol and URI are frozen.",
    "keywords": "make spl token metadata immutable, metaplex isMutable false, lock token metadata update authority, revoke metadata update authority, token-2022 metadata update authority none",
    "lede": "Token metadata is what wallets and DEXes display: name, symbol, logo URI and attributes. As long as an update authority exists and a mutable flag is set, that data can change, which holders may see as a risk. Locking the metadata makes those fields permanent, and applications can check that lock before listing or trading the token.",
    "short": [
      {
        "b": "Metaplex: set isMutable false.",
        "t": "An update instruction signed by the update authority flips the metadata to immutable."
      },
      {
        "b": "Token-2022: clear update authority.",
        "t": "Set the embedded token metadata update authority to none so no further updates can be signed."
      },
      {
        "b": "It is irreversible.",
        "t": "Once immutable, neither you nor anyone else can change the name, symbol or URI."
      }
    ],
    "blocks": [
      {
        "h": "Locking Metaplex Token Metadata",
        "p": [
          "The Token Metadata metadata account stores an update authority and an isMutable boolean. The update authority sends an update instruction with the same fields but isMutable false; after that any update instruction fails with an immutable error. The collection and verification fields are also bound by the lock, so set the collection relation first if you need one."
        ],
        "code": {
          "lines": [
            "// Umi + mpl-token-metadata sketch",
            "await updateV1(umi, {",
            "  mint, authority: umi.identity, data: { ...existingData }, isMutable: false",
            "}).sendAndConfirm(umi);",
            "// or CLI: metaboss update --mutable false (tool version varies)"
          ]
        }
      },
      {
        "h": "Token-2022 embedded metadata",
        "p": [
          "For a Token-2022 mint with the TokenMetadata extension, the metadata update authority can be updated or cleared. Setting it to none means no one can sign a metadata update anymore. The metadata pointer itself also has an authority that controls pointing to another metadata account; for full immutability both authorities should be none or burned."
        ],
        "table": {
          "head": [
            "Token standard",
            "Field to lock",
            "How"
          ],
          "rows": [
            [
              "Metaplex Token Metadata",
              "isMutable = false",
              "Update instruction signed by update authority"
            ],
            [
              "Token-2022 embedded metadata",
              "Update authority = none",
              "Clear update authority in token metadata"
            ],
            [
              "Token-2022 metadata pointer",
              "Pointer authority = none",
              "Prevents repointing metadata"
            ],
            [
              "ON-chain metadata account",
              "Update authority removed",
              "Depends on the metadata program used"
            ]
          ]
        }
      },
      {
        "h": "Before you lock",
        "p": [
          "Double-check the metadata JSON URL, the image link and the spelling of the name and symbol. After locking you cannot fix a broken URI or a typo. Some projects lock isMutable but keep a verified update authority for other reasons; those two are different in Token Metadata, so understand which control you are revoking. Check the locked state on an explorer before telling holders the metadata is final."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I make Metaplex token metadata immutable?",
        "a": "Send an update metadata instruction with isMutable set to false, signed by the current update authority."
      },
      {
        "q": "Can immutable metadata ever be changed again?",
        "a": "No. Once isMutable is false or the update authority is cleared, no instruction can modify the name, symbol or URI."
      },
      {
        "q": "How do I make Token-2022 metadata immutable?",
        "a": "Set the token metadata update authority to none and consider clearing the metadata pointer authority as well."
      },
      {
        "q": "Does locking metadata affect the mint authority?",
        "a": "No. Metadata immutability and mint or freeze authorities are separate settings; you must revoke each one individually."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-metadata-embedded-mint.html",
        "t": "Token-2022 embedded metadata",
        "d": "How metadata is stored in the mint and who its update authority is."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Changing the token name after listing",
        "d": "Why mutable metadata is risky once a token trades."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-program-account-rent.html",
        "t": "Metadata account rent",
        "d": "Who pays for the metadata account that holds these fields."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-metadata-program-account-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Who pays for a token's Metaplex metadata account?",
    "shortQ": "The payer named when the metadata account is created pays its rent-exempt deposit, usually the token creator or the mint authority wallet. The metadata PDA and its master edition or collection accounts each need rent. The metadata account stays on chain and is not closed in normal use, so treat that rent as a permanent launch cost.",
    "title": "Metaplex Metadata Account Rent for SPL Tokens | AutoCat",
    "desc": "The creator or payer who signs createMetadataAccountV3 funds the Metaplex metadata account's rent-exempt deposit. It stays locked with the account, alongside any master edition or collection accounts.",
    "keywords": "metaplex metadata account rent, who pays metadata account sol, createMetadataAccountV3 payer, spl token metadata rent cost, metadata PDA lamports",
    "lede": "A classic SPL mint has no room for a name or logo, so projects create a Metaplex Token Metadata account derived as a PDA from the mint. Like any Solana account it needs rent-exempt lamports. The transaction that creates it names a payer, and that wallet supplies the lamports; the account then belongs to the Metaplex program and holds the metadata for as long as the token exists.",
    "short": [
      {
        "b": "The payer funds the metadata account.",
        "t": "createMetadataAccountV3 takes a payer signer who pays the rent-exempt deposit for the metadata PDA."
      },
      {
        "b": "Extra accounts add rent.",
        "t": "A master edition account, collection accounts or token records each need their own deposit."
      },
      {
        "b": "It is a launch cost.",
        "t": "Metadata accounts are not closed in normal operation, so the deposit stays in them."
      }
    ],
    "blocks": [
      {
        "h": "What gets created and paid for",
        "p": [
          "Creating metadata for an SPL token writes a metadata account at a PDA derived from the mint and the Token Metadata program ID. For NFTs, the mint plus metadata are typically followed by a master edition account that marks supply and edition numbers. Every one of those accounts has a rent-exempt balance paid by the payer wallet in the creation instructions."
        ],
        "table": {
          "head": [
            "Account",
            "When created",
            "Pays rent"
          ],
          "rows": [
            [
              "Metadata PDA",
              "createMetadataAccountV3",
              "Payer in the instruction (usually creator)"
            ],
            [
              "Master edition",
              "For NFTs or editions",
              "Same payer"
            ],
            [
              "Collection parent",
              "For collection NFTs",
              "Creator of the collection"
            ],
            [
              "Token-2022 embedded metadata",
              "Mint creation",
              "Mint creator, via larger mint account"
            ]
          ]
        }
      },
      {
        "h": "Estimating the cost",
        "p": [
          "The metadata account is a few hundred bytes depending on the strings and creator list, so the deposit is small but not zero. Before launching a large collection, compute the per-item metadata rent plus mint and token account rent to budget accurately. Embedded Token-2022 metadata avoids a separate account but still enlarges the mint and therefore its rent."
        ]
      },
      {
        "h": "Can the rent be recovered?",
        "p": [
          "Token Metadata accounts are not meant to be closed while the token exists, and there is no ordinary close instruction for them. Burning an NFT can close related token accounts but the metadata account typically remains. Budget the rent as a one-time cost that stays with the token, and do not promise holders that metadata rent will be refunded."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays the rent for an SPL token's metadata account?",
        "a": "The payer signer in the create-metadata instruction, usually the token creator or mint authority wallet."
      },
      {
        "q": "How much rent does a Metaplex metadata account need?",
        "a": "The rent-exempt minimum for its byte size, which depends on the length of the name, symbol, URI and creators list; use getMinimumBalanceForRentExemption on the account size."
      },
      {
        "q": "Can I recover the metadata account rent later?",
        "a": "In normal Token Metadata usage the metadata account stays open with the token, so the deposit is not returned; treat it as a launch cost."
      },
      {
        "q": "Does Token-2022 embedded metadata avoid this rent?",
        "a": "It avoids a separate metadata account, but the metadata bytes enlarge the mint account and raise its rent deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-immutable.html",
        "t": "Making token metadata immutable",
        "d": "Locking the metadata fields of the account you paid rent for."
      },
      {
        "h": "/qa/crypto-soldefi-t22-metadata-embedded-mint.html",
        "t": "Token-2022 embedded metadata",
        "d": "Storing metadata in the mint instead of a separate account."
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Rent-exempt minimums",
        "d": "How rent costs are calculated from account size."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-legacy-verified-creator",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "What do creator and collection verification mean in Token Metadata?",
    "shortQ": "In Metaplex Token Metadata each creator entry has a verified flag that only becomes true after that creator's wallet signs a verification instruction. A collection field has its own verified flag set when the collection's authority verifies the item. Marketplaces use these flags to confirm a creator or collection is genuine and not spoofed.",
    "title": "Metaplex Creator and Collection Verification | AutoCat",
    "desc": "Token Metadata creator and collection verification: how verified flags are set by signatures, why they matter for marketplace listings and royalties, and how spoofing is prevented.",
    "keywords": "metaplex verified creator, token metadata collection verified, verify collection instruction, signMetadata, creator verification solana nft",
    "lede": "An NFT's metadata can include a list of creators and a collection reference. Both are only claims until the named party confirms them. Token Metadata uses verified booleans: a creator must sign a verify instruction (signMetadata) to set verified true on their entry, and the collection's update authority must sign a verify-collection instruction to mark an item as a verified member of the collection.",
    "short": [
      {
        "b": "Creators verify by signing.",
        "t": "Each creator wallet signs a verification transaction that flips its verified flag to true."
      },
      {
        "b": "Collection authority verifies items.",
        "t": "The collection NFT's update authority signs the verify-collection instruction on each member."
      },
      {
        "b": "Marketplaces check these flags.",
        "t": "Unverified creators or collections can be spoofed, so listings and filters rely on verified status."
      }
    ],
    "blocks": [
      {
        "h": "How creator verification works",
        "p": [
          "The creators array lists addresses, shares and a verified boolean. The mint authority can mark the first creator verified during initial minting; other creators must sign signMetadata for the metadata account themselves. A creator entry with verified false may be a legitimate unverified claim or a spoof, so marketplaces treat verified entries differently."
        ],
        "table": {
          "head": [
            "Field",
            "Set verified by",
            "Purpose"
          ],
          "rows": [
            [
              "creators[].verified",
              "That creator signing signMetadata (or first creator at mint)",
              "Proves the creator approved the listing"
            ],
            [
              "collection.verified",
              "Collection update authority signing verify collection",
              "Proves item belongs to the collection"
            ],
            [
              "updateAuthority",
              "Mint or authority at creation",
              "Can change metadata while mutable"
            ],
            [
              "collectionDetails",
              "Optional size info on collection NFT",
              "Standard collection size fields"
            ]
          ]
        }
      },
      {
        "h": "Why marketplaces care",
        "p": [
          "Anyone can create an NFT with metadata claiming to be from a famous creator or collection. If a marketplace did not check verified flags, scammers could copy a collection's name and image. Verified creators and verified collections are how marketplaces filter, show badges and enforce royalties through the correct authority."
        ]
      },
      {
        "h": "Common issues",
        "p": [
          "A collection verification transaction fails when signed by a wallet that is not the collection NFT's update authority, or when the item's collection field was set to the wrong address. An unverified creator cannot be made verified by the minter unless the minter is that creator. Once the metadata is immutable, the creator and collection fields cannot be changed, so verify everything before locking."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does verified mean for a creator in Token Metadata?",
        "a": "That creator's wallet signed a verification transaction approving its inclusion in the metadata; unverified entries are just claims."
      },
      {
        "q": "Who can verify a collection?",
        "a": "The update authority of the collection NFT signs the verify-collection instruction on the item, which sets collection.verified to true."
      },
      {
        "q": "Why did my collection verification fail?",
        "a": "Usually the signer is not the collection NFT's update authority, or the item's collection address does not match the collection being verified."
      },
      {
        "q": "Can creator and collection status be changed after metadata is immutable?",
        "a": "No. Locking metadata with isMutable false also prevents changing creator and collection fields."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-immutable.html",
        "t": "Immutable token metadata",
        "d": "Why verification should be done before locking the metadata."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-token-metadata-collection-size.html",
        "t": "Collection size in Token Metadata",
        "d": "How collection NFTs track how many verified members they have."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-program-account-rent.html",
        "t": "Metadata account rent",
        "d": "Who pays for the account that stores creators and collection fields."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-update-name-after-listing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Can I change my SPL token name after it is listed on exchanges?",
    "shortQ": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI. But exchanges, aggregators and wallets cache token names and logos from their own lists, so a change on chain does not update them automatically and can trigger delisting reviews or break user recognition.",
    "title": "Changing an SPL Token Name After Listing | AutoCat",
    "desc": "An SPL token's name can be changed only while its metadata is mutable and you hold the update authority. Listed exchanges and aggregators do not update automatically, so treat renames as a risk.",
    "keywords": "change spl token name after listing, update token metadata name, rename solana token, metaplex update metadata name symbol, mutable token metadata exchange listing",
    "lede": "If your token uses Metaplex Token Metadata or Token-2022 embedded metadata and the metadata is still mutable, the update authority can send an update instruction with a new name, symbol or URI. The chain will show the new values immediately. Off-chain systems are a different matter: exchanges, DEX aggregators and wallets often take names from their own verification lists and caches, which do not change just because the metadata did.",
    "short": [
      {
        "b": "On chain it is an update instruction.",
        "t": "The update authority can change name, symbol and URI while isMutable is true."
      },
      {
        "b": "Off chain caches do not follow.",
        "t": "Exchanges and wallets display their own listed names until their teams update them."
      },
      {
        "b": "Renames attract scrutiny.",
        "t": "Changing a listed token's name can look like impersonation or a rug tactic and prompt delisting or freezes."
      }
    ],
    "blocks": [
      {
        "h": "What can be changed on chain",
        "p": [
          "With Metaplex Token Metadata, the update authority can change name, symbol, URI, seller fee basis points and creators while the metadata is mutable. With Token-2022 embedded metadata, the metadata update authority uses the update token metadata instruction. If metadata is immutable or the update authority is cleared, no change is possible."
        ],
        "table": {
          "head": [
            "System",
            "Who can change",
            "Limit"
          ],
          "rows": [
            [
              "Metaplex Token Metadata",
              "Update authority while isMutable true",
              "Cannot change after immutable"
            ],
            [
              "Token-2022 embedded metadata",
              "Metadata update authority",
              "Cannot change after authority set to none"
            ],
            [
              "Exchange listing name",
              "Exchange listing team",
              "Independent of on-chain metadata"
            ],
            [
              "Logo and market data",
              "Aggregators and data providers",
              "Usually cached, not automatic"
            ]
          ]
        }
      },
      {
        "h": "Why listing teams treat renames as risky",
        "p": [
          "A sudden name or symbol change on a listed token resembles the setup for a scam that swaps identity with another asset, so exchanges and DEX listing teams often flag or re-review it. Some projects change their ticker after a rebrand and coordinate off-chain updates first. Without coordination, users may see one name on an explorer and another on an exchange."
        ]
      },
      {
        "h": "Doing it safely",
        "p": [
          "If you must rename, announce it in advance to holders and listing partners, update the metadata JSON URI if the image or description changes, and submit new listing information to exchanges and aggregators yourself. Check the transaction on an explorer to confirm the new metadata is live and the update authority remains what you expect."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an SPL token's name be changed after launch?",
        "a": "Only if its metadata is still mutable and the update authority signs an update; immutable metadata or a cleared update authority cannot be changed."
      },
      {
        "q": "Will exchanges show the new name automatically?",
        "a": "No. Exchanges and aggregators usually use their own verified listings and caches, so you must request updates from them."
      },
      {
        "q": "Is renaming a listed token safe?",
        "a": "It can trigger re-review or delisting and confuse holders; coordinate with listing partners and announce the change before doing it."
      },
      {
        "q": "How do I lock the name once it is final?",
        "a": "Set isMutable to false on the Metaplex metadata or clear the Token-2022 metadata update authority so the name can never change."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-immutable.html",
        "t": "Locking token metadata",
        "d": "Making the name and symbol permanent."
      },
      {
        "h": "/qa/crypto-soldefi-t22-metadata-embedded-mint.html",
        "t": "Token-2022 embedded metadata",
        "d": "Updating name and symbol stored inside the mint."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-legacy-verified-creator.html",
        "t": "Creator and collection verification",
        "d": "How marketplaces distinguish genuine metadata from spoofed copies."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-burn-from-delegate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "Can a delegate burn tokens, and how?",
    "shortQ": "Yes. An approved delegate can burn tokens from a token account up to its remaining allowance using the Burn instruction, signed by the delegate instead of the owner. The burn reduces both the account balance and the delegated amount. A delegate with zero allowance cannot burn.",
    "title": "SPL Token Delegates and Burn Authority | AutoCat",
    "desc": "An SPL token delegate can burn from an account up to its delegated allowance. The burn instruction is signed by the delegate and decreases both the token balance and the allowance.",
    "keywords": "spl token delegate burn, can delegate burn tokens, burn from delegate allowance, spl-token burn delegate signer, token burn authority",
    "lede": "A delegate allowance in SPL Token covers both transfers and burns. When an owner approves a delegate for an amount, that delegate can sign burn instructions on the token account for up to the remaining allowance, in the same way it can transfer. Many users think a delegate can only move tokens; knowing it can also burn is important when reviewing approvals.",
    "short": [
      {
        "b": "Delegates can burn within allowance.",
        "t": "The Burn instruction accepts the account owner or its delegate as the authority."
      },
      {
        "b": "Burning reduces the allowance.",
        "t": "Each burn decreases both the account balance and the delegated amount by the burned amount."
      },
      {
        "b": "Zero allowance means no burn.",
        "t": "Once the allowance is used up or revoked, the delegate cannot burn or transfer."
      }
    ],
    "blocks": [
      {
        "h": "Using a delegate to burn",
        "p": [
          "The burn instruction takes the token account, mint, the authority (owner or delegate) and the amount. When the delegate signs, the Token program checks that the delegated amount is at least the burn amount and reduces both balances. The owner can always burn their own tokens regardless of any delegate."
        ],
        "code": {
          "lines": [
            "import { createBurnInstruction, TOKEN_PROGRAM_ID } from \"@solana/spl-token\";",
            "// delegate signs the transaction as the authority",
            "const ix = createBurnInstruction(tokenAccount, mint, delegate.publicKey, amount, [], TOKEN_PROGRAM_ID);",
            "// transaction signed by delegate keypair"
          ]
        }
      },
      {
        "h": "Limits of delegate burn power",
        "p": [
          "A delegate cannot burn more than its allowance, cannot burn from other token accounts, and cannot close the account. The owner can revoke the delegate at any time, which stops future burns. Token-2022 adds a permissioned burn extension where even a delegate needs the burn authority's approval, but on standard SPL Token the delegate allowance is the only limit."
        ],
        "table": {
          "head": [
            "Authority",
            "Can burn",
            "Limit"
          ],
          "rows": [
            [
              "Token account owner",
              "Yes",
              "Up to full balance"
            ],
            [
              "Approved delegate",
              "Yes",
              "Up to remaining delegated amount"
            ],
            [
              "Mint authority",
              "No",
              "Mint authority only mints; burning uses token account authority"
            ],
            [
              "Token-2022 permissioned burn authority",
              "Required co-signer",
              "Burns need its approval on that mint"
            ]
          ]
        }
      },
      {
        "h": "Safety note",
        "p": [
          "When you approve a delegate for a DEX or program, that program can burn your tokens within the allowance as well as transfer them. Approve only the amount needed and revoke when finished. If you see tokens burned without your action, check the transaction's authority to identify the delegate that signed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an SPL token delegate burn tokens?",
        "a": "Yes. The Burn instruction accepts the account's delegate as authority up to the remaining delegated amount."
      },
      {
        "q": "Does burning reduce the delegate allowance?",
        "a": "Yes. Each delegate burn decreases both the token account balance and the delegated amount by the burned quantity."
      },
      {
        "q": "Can the mint authority burn tokens from holder accounts?",
        "a": "No. In classic SPL Token only the token account owner or its delegate can burn; the mint authority cannot burn from others' accounts."
      },
      {
        "q": "How does Token-2022 permissioned burn change this?",
        "a": "On a mint with the permissioned burn extension, burns require the burn authority's approval in addition to the owner or delegate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-approve-revoke-delegate-cli.html",
        "t": "Approve and revoke a delegate",
        "d": "Set or clear the allowance that lets a delegate burn."
      },
      {
        "h": "/qa/crypto-soldefi-t22-permissioned-burn.html",
        "t": "Token-2022 permissioned burn",
        "d": "Burns that require a burn authority's approval."
      },
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "Token approve delegate and revoke",
        "d": "How delegate allowances are checked by the token program."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-close-mint",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I close a mint with zero supply?",
    "shortQ": "A classic SPL Token mint cannot be closed at all, even when its supply is zero. Only a Token-2022 mint created with the MintCloseAuthority extension can be closed, and the close instruction requires total supply to be zero and a signature from the close authority. Otherwise, burning all tokens leaves the mint account open with its rent locked.",
    "title": "Closing an SPL Token Mint With Zero Supply | AutoCat",
    "desc": "Classic SPL Token mints have no close instruction even at zero supply. Only Token-2022 mints with MintCloseAuthority can be closed by their authority once supply reaches zero.",
    "keywords": "close spl token mint zero supply, cannot close spl mint, token-2022 mint close authority, close mint reclaim rent solana, burn all tokens mint still exists",
    "lede": "Projects often burn every token and expect to close the mint afterward to recover rent. On classic SPL Token that is not possible: the program simply has no close-mint instruction. The mint account persists with supply zero. Token-2022 added a MintCloseAuthority extension that allows the designated authority to close the mint when supply is zero.",
    "short": [
      {
        "b": "Classic mints cannot close.",
        "t": "The SPL Token program has no instruction to close an 82-byte mint, zero supply or not."
      },
      {
        "b": "Token-2022 needs MintCloseAuthority.",
        "t": "The extension must be set at mint creation; the close authority signs the close."
      },
      {
        "b": "Supply must be zero.",
        "t": "Burn every outstanding token before the close instruction will succeed."
      }
    ],
    "blocks": [
      {
        "h": "What happens when you burn all tokens",
        "p": [
          "Burning all supply sets the mint's supply to zero and leaves holder token accounts with zero balances (their owners can close those separately). The mint account stays owned by the token program with zero supply; minting can still resume if a mint authority exists. Burn everything does not revoke the mint authority, so revoke that separately if the token should be permanently finished."
        ],
        "table": {
          "head": [
            "Token program",
            "Supply zero",
            "Mint close"
          ],
          "rows": [
            [
              "Classic SPL Token",
              "Mint remains open",
              "Not supported"
            ],
            [
              "Token-2022 without MintCloseAuthority",
              "Mint remains open",
              "Not supported"
            ],
            [
              "Token-2022 with MintCloseAuthority",
              "Eligible to close",
              "Close signed by close authority returns rent"
            ]
          ]
        }
      },
      {
        "h": "If you have a Token-2022 mint with close authority",
        "p": [
          "Confirm supply is zero, then have the close authority sign the close instruction with a destination for the lamports. Holder token accounts are unaffected and can be closed by their owners. After closing, the mint account is purged and its rent is recovered by the destination."
        ],
        "code": {
          "lines": [
            "spl-token supply <MINT_ADDRESS>",
            "spl-token close <MINT_ADDRESS> --recipient <WALLET>",
            "spl-token display <MINT_ADDRESS>  # account no longer exists"
          ]
        }
      },
      {
        "h": "Planning mint lifecycle up front",
        "p": [
          "If you expect to retire the token someday, create the mint under Token-2022 with MintCloseAuthority. For existing classic mints, accept that the mint rent is permanent and simply document that supply is zero and no mint authority remains. Never promise holders that a classic mint will be closed to recover funds, because the program cannot do it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I close an SPL Token mint after burning all tokens?",
        "a": "No. The classic SPL Token program has no close instruction for mints, so the mint account remains even with zero supply."
      },
      {
        "q": "Which mints can be closed?",
        "a": "Only Token-2022 mints created with the MintCloseAuthority extension, closed by their close authority when supply is zero."
      },
      {
        "q": "Does burning all tokens revoke the mint authority?",
        "a": "No. Burning only reduces supply; if you want to prevent future minting, revoke the mint authority with spl-token authorize --disable."
      },
      {
        "q": "What happens to holder token accounts when the mint closes?",
        "a": "They are separate accounts; their owners can close them individually to recover their own rent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-mint-with-close-authority-close.html",
        "t": "Closing a Token-2022 mint",
        "d": "The close authority extension and the close process in detail."
      },
      {
        "h": "/qa/crypto-soldefi-spl-mint-account-rent.html",
        "t": "Mint account rent",
        "d": "Why the mint's rent is locked in a classic SPL mint."
      },
      {
        "h": "/qa/crypto-soldefi-spl-fixed-supply-no-mint-authority.html",
        "t": "Revoking the mint authority",
        "d": "Permanently disabling minting once the supply is final."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-authority-type-set",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "What authority types can spl-token authorize change?",
    "shortQ": "For classic SPL Token, spl-token authorize can change mint, freeze and account owner authorities. For Token-2022 it also covers mint close authority and extension authorities such as transfer_fee_config, withheld_fee, interest_rate, permanent_delegate, confidential_transfer, metadata_pointer, group_pointer and group_member_pointer. Passing --disable clears the authority permanently.",
    "title": "SPL Token Authority Types: Mint, Freeze, Owner, Close | AutoCat",
    "desc": "spl-token authorize changes mint, freeze, account owner and Token-2022 extension authorities such as transfer_fee_config, withheld_fee and permanent_delegate. --disable clears them.",
    "keywords": "spl-token authorize authority types, spl token set authority, token-2022 authorize transfer_fee_config, spl-token authorize --disable, token authority list",
    "lede": "The <code>spl-token authorize</code> command lets the current authority hand a role to another address or remove it. Which authority names are accepted depends on the token program and, for Token-2022, on the extensions enabled on the mint or account. Knowing the list helps you audit who controls a token and revoke roles you do not need.",
    "short": [
      {
        "b": "Classic roles: mint, freeze, owner.",
        "t": "Mint authority controls supply; freeze authority controls account freezing; account owner controls token accounts."
      },
      {
        "b": "Token-2022 adds close and extension roles.",
        "t": "Close authority for the mint, plus roles for fees, interest, metadata pointer, group pointers and confidential transfer."
      },
      {
        "b": "--disable removes a role.",
        "t": "Disabling an authority sets it to none; for mint and freeze this is permanent."
      }
    ],
    "blocks": [
      {
        "h": "The core authority types",
        "p": [
          "Each mint carries a mint authority and an optional freeze authority. Each token account carries an owner. Changing the mint or freeze authority is signed by the current authority; changing a token account's owner is signed by the account owner. Using --disable instead of a public key clears the authority."
        ],
        "table": {
          "head": [
            "Authority name",
            "Applies to",
            "Controls"
          ],
          "rows": [
            [
              "mint",
              "Mint",
              "Minting new tokens"
            ],
            [
              "freeze",
              "Mint",
              "Freezing and thawing token accounts"
            ],
            [
              "owner",
              "Token account",
              "Transfers, approvals, burn, close"
            ],
            [
              "close",
              "Token-2022 mint",
              "Closing the mint when supply is zero"
            ],
            [
              "transfer_fee_config",
              "Token-2022 mint",
              "Setting transfer fees"
            ],
            [
              "withheld_fee",
              "Token-2022 mint",
              "Withdrawing withheld fees"
            ],
            [
              "interest_rate",
              "Token-2022 mint",
              "Changing the interest-bearing rate"
            ],
            [
              "permanent_delegate",
              "Token-2022 mint",
              "Permanent authority to move or burn any holder's tokens"
            ],
            [
              "metadata_pointer / group_pointer / group_member_pointer",
              "Token-2022 mint",
              "Pointing metadata and group extensions"
            ],
            [
              "confidential_transfer / confidential_transfer_fee",
              "Token-2022 mint",
              "Confidential transfer settings and fee harvest"
            ]
          ]
        }
      },
      {
        "h": "Examples",
        "p": [
          "Use the exact authority type names your spl-token version supports; run spl-token authorize --help to list them. The command takes the target account (mint or token account), the authority type and the new authority address or --disable."
        ],
        "code": {
          "lines": [
            "spl-token authorize <MINT> mint <NEW_AUTHORITY>",
            "spl-token authorize <MINT> freeze --disable",
            "spl-token authorize <TOKEN_ACCOUNT> owner <NEW_OWNER>",
            "spl-token authorize <MINT> transfer_fee_config <NEW_AUTHORITY>",
            "spl-token authorize --help    # lists authority types for your version"
          ]
        }
      },
      {
        "h": "Auditing authorities",
        "p": [
          "Before trusting a token, check every authority: mint and freeze on the mint, then the extensions listed by spl-token display. A burned or disabled authority is generally safer for holders; a live wallet authority is a risk; a multisig is better than a single key. Remember that immutability of metadata and renouncing of mint authority are separate settings and must each be checked."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I change a mint's authority with spl-token?",
        "a": "Run spl-token authorize &lt;MINT&gt; mint &lt;NEW_AUTHORITY&gt; signed by the current mint authority, or use --disable to clear it."
      },
      {
        "q": "What authority types does Token-2022 add?",
        "a": "Mint close authority plus extension authorities such as transfer_fee_config, withheld_fee, interest_rate, permanent_delegate, metadata_pointer, group pointers and confidential transfer roles."
      },
      {
        "q": "Does --disable really remove the authority?",
        "a": "Yes. It sets the authority to none; for mint and freeze authorities this cannot be reversed."
      },
      {
        "q": "How do I see all authorities on a token?",
        "a": "Run spl-token display on the mint and the token account to see the core authorities and every enabled extension's authority."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-update-transfer-fee-authority.html",
        "t": "Changing the transfer fee authority",
        "d": "Token-2022 authority names for fee settings and withdrawal."
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-multisig-authority.html",
        "t": "Setting a multisig as authority",
        "d": "Moving any of these roles to an SPL multisig."
      },
      {
        "h": "/qa/crypto-soldefi-t22-get-extension-types-cli.html",
        "t": "Listing extensions and their authorities",
        "d": "Using spl-token display to audit a mint."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-spl-token-create-token-with-metadata-umi",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · SPL Token",
    "question": "How do I create an SPL token with metadata using Metaplex Umi?",
    "shortQ": "In Umi, create the SPL mint and its associated token account with @solana/spl-token helpers or mpl-toolbox, then call createMetadataAccountV3 from @metaplex-foundation/mpl-token-metadata with the mint, mint authority, payer, update authority and data containing name, symbol, URI, seller fee and creators. Attach mplTokenMetadata() to your Umi instance first.",
    "title": "Create an SPL Token with Metadata via Umi | AutoCat",
    "desc": "Create a classic SPL token with Metaplex metadata using Umi: make the mint, then call createMetadataAccountV3 from mpl-token-metadata with name, symbol, uri and authorities.",
    "keywords": "umi create spl token metadata, createMetadataAccountV3 umi, metaplex mpl-token-metadata create token, spl token with metadata javascript, umi mplTokenMetadata",
    "lede": "Umi is Metaplex's modular JavaScript client. To launch a classic SPL token with metadata you combine pieces: create the mint and a token account, optionally mint supply, then create the Metaplex metadata account that gives the token a name, symbol and logo URI. The <code>@metaplex-foundation/mpl-token-metadata</code> package provides the <code>createMetadataAccountV3</code> instruction.",
    "short": [
      {
        "b": "Configure Umi with the metadata plugin.",
        "t": "createUmi(rpc).use(mplTokenMetadata()) and a signer identity."
      },
      {
        "b": "Create the mint first.",
        "t": "The metadata account is a PDA of the mint, so the mint must exist before creating metadata."
      },
      {
        "b": "Call createMetadataAccountV3.",
        "t": "Pass mint, mint authority, payer, update authority and data with name, symbol, uri and creators."
      }
    ],
    "blocks": [
      {
        "h": "Creating metadata with Umi",
        "p": [
          "The instruction requires the mint authority to sign so the program knows the creator controls the mint. The metadata account is derived automatically from the mint and the Token Metadata program. The payer pays its rent; the update authority controls future metadata changes."
        ],
        "code": {
          "lines": [
            "import { createUmi } from \"@metaplex-foundation/umi-bundle-defaults\";",
            "import { mplTokenMetadata, createMetadataAccountV3 } from \"@metaplex-foundation/mpl-token-metadata\";",
            "import { keypairIdentity, publicKey } from \"@metaplex-foundation/umi\";",
            "const umi = createUmi(RPC_URL).use(mplTokenMetadata()).use(keypairIdentity(authority));",
            "await createMetadataAccountV3(umi, {",
            "  mint: mintAddress, mintAuthority: umi.identity, payer: umi.identity,",
            "  updateAuthority: umi.identity,",
            "  data: { name: \"My Token\", symbol: \"MTK\", uri: \"https://example.com/token.json\", sellerFeeBasisPoints: 0, creators: null },",
            "  isMutable: true, collectionDetails: null,",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "What the metadata data object needs",
        "p": [
          "Name and symbol are short strings; uri points to an off-chain JSON file holding the image and description. Seller fee basis points is meaningful mainly for NFTs. Creators is an optional list where the first entry can be marked verified by the mint authority. isMutable controls whether the update authority can change these fields later."
        ],
        "table": {
          "head": [
            "Field",
            "Requirement"
          ],
          "rows": [
            [
              "name",
              "Token display name"
            ],
            [
              "symbol",
              "Ticker, typically short"
            ],
            [
              "uri",
              "HTTPS URL to metadata JSON with image"
            ],
            [
              "sellerFeeBasisPoints",
              "0 for ordinary fungible tokens"
            ],
            [
              "creators",
              "Optional list; verified flags need signatures"
            ],
            [
              "isMutable",
              "True if you may update metadata later"
            ]
          ]
        }
      },
      {
        "h": "Mint, supply and verification",
        "p": [
          "Mint the token supply to a token account with spl-token or mpl-toolbox helpers under the same keypair. After the token is live, verify the metadata on an explorer and if the token is final, lock it by updating isMutable to false. For new projects, consider Metaplex Core or Token-2022 embedded metadata instead of the classic metadata account; Umi supports both with different plugins."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which package provides createMetadataAccountV3?",
        "a": "It comes from @metaplex-foundation/mpl-token-metadata and requires the mplTokenMetadata plugin registered on a Umi instance."
      },
      {
        "q": "Who signs createMetadataAccountV3?",
        "a": "The payer and the mint authority must sign; the payer funds the metadata account rent and the mint authority proves control of the mint."
      },
      {
        "q": "Where does the image URL go?",
        "a": "In the JSON file at the metadata uri field; wallets fetch that JSON to show the image and description."
      },
      {
        "q": "Should I use classic Token Metadata or a newer standard?",
        "a": "Classic SPL plus Token Metadata is widely supported; Metaplex Core and Token-2022 embedded metadata are newer alternatives with different trade-offs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core.html",
        "t": "Token Metadata vs Metaplex Core",
        "d": "Choosing the metadata standard for a new token."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-metadata-program-account-rent.html",
        "t": "Metadata account rent",
        "d": "The payer-funded deposit for the metadata PDA."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-umi-rpc-config.html",
        "t": "Configuring RPC in Umi",
        "d": "Setting up Umi with your RPC endpoint and plugins."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-coremachine-what",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Candy Machine",
    "question": "What is the Core Candy Machine, and how does it differ from Candy Machine v3?",
    "shortQ": "Core Candy Machine is the fair-launch minting program for Metaplex Core assets, the successor to Token Metadata NFTs. Candy Machine v3 mints Token Metadata NFTs with a separate mint and metadata account; Core Candy Machine mints single-account Core assets with plugins. Both use the same idea of configuration, items and guards, but the programs, SDKs and asset standards differ.",
    "title": "Metaplex Core Candy Machine vs Candy Machine v3 | AutoCat",
    "desc": "Core Candy Machine mints Metaplex Core assets instead of Token Metadata NFTs. Compare it with Candy Machine v3: asset standard, accounts, SDKs and which to pick for a new launch.",
    "keywords": "core candy machine vs candy machine v3, metaplex core candy machine, core candy machine guards, mpl-core-candy-machine, candy machine v3 deprecated",
    "lede": "Candy Machine is Metaplex's launchpad program that sells NFTs at a fixed price with rules. The original Candy Machine v3 and its mpl-candy-machine SDK mint classic Token Metadata NFTs. Core Candy Machine is the newer program and SDK (mpl-core-candy-machine) that mints Metaplex Core assets. They share the concepts of a collection, config lines, guards and a mint authority, but they are separate programs with different asset standards.",
    "short": [
      {
        "b": "Different asset standards.",
        "t": "Candy Machine v3 mints Token Metadata NFTs; Core Candy Machine mints single-account Metaplex Core assets."
      },
      {
        "b": "Same launch concepts.",
        "t": "Both use config lines, sold-out and go-live states, guards for allow lists and payments, and a collection."
      },
      {
        "b": "Pick Core for new projects.",
        "t": "Core assets are cheaper to create and support plugins like royalties and attributes natively."
      }
    ],
    "blocks": [
      {
        "h": "What changes with Core Candy Machine",
        "p": [
          "Core assets need no separate metadata account or master edition, so each mint touches fewer accounts and costs less rent. Core Candy Machine builds the collection and assets with Core plugins such as royalties, attributes or freeze delegates. If your character is a Token Metadata collection, use Candy Machine v3 and Sugar; for a new Core collection use the Core Candy Machine SDK."
        ],
        "table": {
          "head": [
            "Aspect",
            "Candy Machine v3",
            "Core Candy Machine"
          ],
          "rows": [
            [
              "Asset standard",
              "Token Metadata NFT (mint + metadata + edition)",
              "Metaplex Core asset (one account)"
            ],
            [
              "SDK",
              "mpl-candy-machine / Sugar CLI",
              "mpl-core-candy-machine / Core SDK"
            ],
            [
              "Collection",
              "Token Metadata collection NFT",
              "Metaplex Core collection asset"
            ],
            [
              "Plugins",
              "Not native",
              "Core plugins at asset creation"
            ],
            [
              "Best for",
              "Existing Token Metadata collections",
              "New launches on Core"
            ]
          ]
        }
      },
      {
        "h": "What stays the same",
        "p": [
          "Core Candy Machine keeps the guards model: start and end dates, SOL or token payment, allow lists with merkle roots, per-wallet mint limits and bot taxes. Configuration lines hold item names and URIs off chain, and the machine moves through states from initialized to minted out. The mint transaction selects the next available item index and creates the asset."
        ]
      },
      {
        "h": "Choosing between them",
        "p": [
          "For a brand new collection with no legacy requirements, Core Candy Machine is the recommended path because Core assets cost less and marketplaces support Core plugins. Choose Candy Machine v3 if your marketplace or tooling only recognizes Token Metadata, or if you are relaunching an existing v3 collection. Always test the full launch flow on devnet with your real guard configuration."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Core Candy Machine?",
        "a": "It is the Metaplex minting program for fair launches of Metaplex Core assets, offering config lines, guards and collection minting like Candy Machine v3."
      },
      {
        "q": "Is Candy Machine v3 deprecated?",
        "a": "It remains available for Token Metadata collections, but new projects are steered toward Core Candy Machine and the Core asset standard."
      },
      {
        "q": "Can Core Candy Machine mint Token Metadata NFTs?",
        "a": "No. Core Candy Machine mints Metaplex Core assets; use Candy Machine v3 for Token Metadata NFTs."
      },
      {
        "q": "Are guards the same in both?",
        "a": "The guard concepts such as allow list, mint limit, payment and start date carry over, but the program and SDK calls differ."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core.html",
        "t": "Token Metadata vs Metaplex Core",
        "d": "The asset standard difference behind the two Candy Machine programs."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-candy-machine-guards.html",
        "t": "Candy Machine guards",
        "d": "Allow list, mint limit and payment rules for a launch."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-sugar-cli-deploy.html",
        "t": "Deploying with Sugar CLI",
        "d": "The CLI workflow for Candy Machine v3 collections."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-candy-machine-guards",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Candy Machine",
    "question": "What are Candy Machine guards, and how do allow lists and mint limits work?",
    "shortQ": "Guards are conditions attached to a Candy Machine or a guard group that are checked when someone mints: start and end dates, SOL or token payment, an allow list merkle root, per-wallet mint limits, token or NFT gates and bot taxes. The mint instruction includes only the guards it satisfies, and the program verifies each proof or counter before creating the asset.",
    "title": "Candy Machine Guards: Allow List, Mint Limit, Payment | AutoCat",
    "desc": "Candy Machine guards restrict and price mints: allow lists use merkle proofs per wallet, mint limits track per-wallet counters, and payment, date and bot-tax guards run at mint time.",
    "keywords": "candy machine guards, allow list guard merkle proof, mint limit guard candy machine, candy machine bot tax, guard groups metaplex",
    "lede": "Guards are how a Candy Machine enforces launch rules without custom code. Each guard is a small condition that adds accounts or data to the mint transaction. A wallet proves it is on the allow list with a merkle proof, the machine tracks how many it has minted with a per-wallet counter, and payment and date guards check price and timing. Multiple guards can be combined, and guard groups apply different sets at different stages.",
    "short": [
      {
        "b": "Guards are checked per mint.",
        "t": "The mint transaction includes the guard accounts and data the minter must satisfy."
      },
      {
        "b": "Allow lists use merkle proofs.",
        "t": "The machine stores one merkle root and each allowed wallet supplies its proof."
      },
      {
        "b": "Mint limits use wallet counters.",
        "t": "A per-wallet counter account enforces how many mints each address can make."
      }
    ],
    "blocks": [
      {
        "h": "Common guards and what they do",
        "p": [
          "Guards can be set on the whole machine or inside named guard groups such as public, allowlist or team. At mint time the minter selects a group if groups are used; every guard in that group must be satisfied. Bot tax is special: a failing mint with bot tax enabled still succeeds as a transaction but charges the tax to the wallet, which discourages bots that spam failing mints."
        ],
        "table": {
          "head": [
            "Guard",
            "Effect"
          ],
          "rows": [
            [
              "startDate / endDate",
              "Mint allowed only inside the time window"
            ],
            [
              "solPayment / tokenPayment",
              "Mint price in SOL or SPL tokens to a treasury"
            ],
            [
              "allowList",
              "Wallet must present a merkle proof against the stored root"
            ],
            [
              "mintLimit",
              "Per-wallet mint counter up to a maximum"
            ],
            [
              "tokenGate / nftGate",
              "Wallet must hold a token or NFT"
            ],
            [
              "botTax",
              "Failed mints still charge a small fee instead of erroring"
            ],
            [
              "thirdPartySigner",
              "An additional signer must sign the mint"
            ]
          ]
        }
      },
      {
        "h": "How allow list and mint limit work on chain",
        "p": [
          "The allow list root is a merkle tree over allowed wallet addresses; the minter passes the proof in the instruction and the program hashes it with the wallet to verify against the root. The mint limit guard keeps a counter PDA per candy machine and wallet; each mint increments it and the instruction fails if the counter would exceed the limit. Neither requires storing the full list on chain."
        ],
        "code": {
          "lines": [
            "// set guards with the SDK (Candy Machine v3)",
            "await setMintAuthority / addConfigLines ...",
            "// allow list root generated from wallets",
            "const { root, proofs } = getMerkleRoot(allowedWallets);",
            "// mint with allowed guards",
            "await mintV1(umi, { candyMachine, collection, mint, guard: \"allowlist\", group: \"allowlist\", routeArgs: ... })"
          ]
        }
      },
      {
        "h": "Launch tips",
        "p": [
          "Test every guard group on devnet, especially date boundaries and mint limit counters across multiple wallets. Keep bot tax low but nonzero if you expect bots. Remember that adding or changing guards after launch requires the candy machine update authority and can affect minters mid-flow. Guard groups that share a name must be mutually exclusive in a wallet's path through the sale."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Candy Machine guard?",
        "a": "A condition checked during minting, such as a start date, payment, allow list proof, mint limit or token gate."
      },
      {
        "q": "How does the allow list guard work?",
        "a": "Allowed wallet addresses are hashed into a merkle root stored on the machine; each minter supplies a merkle proof that the program verifies."
      },
      {
        "q": "How does the mint limit guard know how many I minted?",
        "a": "It uses a counter PDA derived per candy machine and wallet that increments on every mint."
      },
      {
        "q": "What does bot tax do?",
        "a": "When a mint violates a guard, the transaction still succeeds but charges the bot tax to the wallet so bots lose SOL while the asset is not minted."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-coremachine-what.html",
        "t": "Core Candy Machine vs Candy Machine v3",
        "d": "Which program the guards belong to."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-sugar-cli-deploy.html",
        "t": "Deploying with Sugar CLI",
        "d": "Setting guards during the Sugar deploy flow."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-candy-machine-withdraw-rent.html",
        "t": "Withdrawing rent after the mint",
        "d": "Cleaning up the machine once the sale ends."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-sugar-cli-deploy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Candy Machine",
    "question": "How do I upload assets and deploy a Candy Machine with Sugar?",
    "shortQ": "Install Sugar, put images and metadata JSON files in an assets folder with one pair per file, run sugar upload to upload them to decentralized storage, sugar create-config to write the machine settings, sugar deploy to create the candy machine and insert items, then sugar mint to test and sugar show to verify. Sugar is the CLI for Candy Machine v3 collections.",
    "title": "Sugar CLI: Upload Assets and Deploy a Candy Machine | AutoCat",
    "desc": "Use Sugar to upload NFT assets, create a Candy Machine config, deploy the machine and insert items, then verify and mint. Step-by-step commands and common pitfalls.",
    "keywords": "sugar cli candy machine, sugar upload, sugar deploy, sugar create-config, metaplex sugar commands, candy machine deploy cli",
    "lede": "Sugar is the Metaplex command line tool that packages the Candy Machine v3 workflow into a few commands. You prepare numbered image and metadata files, Sugar uploads them to Arweave or another configured storage through its upload methods, creates the cache that tracks the uploads, and deploys a Candy Machine with your collection, price, supply and guards. The cache file is essential so that deploy can insert the same items that were uploaded.",
    "short": [
      {
        "b": "Prepare assets in pairs.",
        "t": "Each item has an image file and a JSON metadata file sharing a number, for example 0.png and 0.json."
      },
      {
        "b": "Upload then configure then deploy.",
        "t": "sugar upload, sugar create-config, sugar deploy in that order."
      },
      {
        "b": "Keep the cache file.",
        "t": "Sugar stores upload results in a cache; losing it complicates deployments and updates."
      }
    ],
    "blocks": [
      {
        "h": "The Sugar workflow",
        "p": [
          "Run sugar upload to push images and metadata JSON to storage and fill the URIs in the metadata. Then sugar create-config reads a config or prompts for price, number of items, symbol, collection and guard settings. sugar deploy creates the Candy Machine and inserts the config lines. mint one item to verify and use show to inspect the machine."
        ],
        "code": {
          "lines": [
            "sugar upload",
            "sugar create-config",
            "sugar deploy",
            "sugar show",
            "sugar mint",
            "sugar collections create   # optional collection mint helpers"
          ]
        }
      },
      {
        "h": "Config and guards",
        "p": [
          "Guards can be set in the config file using JSON guard definitions with names like startDate, solPayment, allowList and mintLimit. Sugar validates the config before deploying and helps update guards later with sugar update. Verify the deployed guards and treasury address on an explorer before announcing a sale."
        ],
        "table": {
          "head": [
            "Command",
            "Purpose"
          ],
          "rows": [
            [
              "sugar upload",
              "Upload assets to decentralized storage and update metadata URIs"
            ],
            [
              "sugar create-config",
              "Create the candy machine configuration file"
            ],
            [
              "sugar deploy",
              "Create the on-chain candy machine and insert items"
            ],
            [
              "sugar update",
              "Update machine settings or guards while authority allows"
            ],
            [
              "sugar withdraw",
              "Withdraw items and rent after the mint ends"
            ],
            [
              "sugar show",
              "Print machine status, supply and config"
            ]
          ]
        }
      },
      {
        "h": "Common problems",
        "p": [
          "Upload failures usually come from storage configuration or missing funds for Arweave fees; check the upload method and balance. Metadata validation errors mean an image is missing, a JSON file references a different number, or a field is too long. Deploy failures often trace to an expired blockhash, insufficient SOL for rent and fees, or a deleted cache file. For Core collections, check whether your Sugar version supports Core Candy Machine; otherwise use the Core SDK."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does sugar upload do?",
        "a": "It uploads NFT images and metadata JSON to decentralized storage and records the resulting URIs in the metadata and cache."
      },
      {
        "q": "What is the order of Sugar commands for a launch?",
        "a": "sugar upload, then sugar create-config, then sugar deploy, followed by sugar show and a test mint."
      },
      {
        "q": "Is the Sugar cache file important?",
        "a": "Yes. It maps your local items to uploaded URIs and deployment state; keep it safe because later updates and withdraws rely on it."
      },
      {
        "q": "Does Sugar support Core Candy Machine?",
        "a": "Sugar is primarily built for Candy Machine v3; for Metaplex Core launches check your Sugar version or use the Core Candy Machine SDK."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-candy-machine-guards.html",
        "t": "Candy Machine guards",
        "d": "Configuring allow lists, payments and limits in the Sugar config."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-candy-machine-withdraw-rent.html",
        "t": "Withdrawing rent with Sugar",
        "d": "The final cleanup command after the mint sells out."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-coremachine-what.html",
        "t": "Core Candy Machine vs Candy Machine v3",
        "d": "Which asset standard Sugar deploys for."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-candy-machine-withdraw-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Candy Machine",
    "question": "How do I withdraw rent after a Candy Machine mint ends?",
    "shortQ": "Once the sale is finished, use the withdraw instruction (or sugar withdraw) to delete any remaining items from the candy machine and return the rent held in its accounts to the authority, then close the machine account. Remember to withdraw the treasury or authority balances of any payment guard as well if the guard uses a separate account.",
    "title": "Withdrawing Rent From a Finished Candy Machine | AutoCat",
    "desc": "After a Candy Machine mint ends, withdraw remaining items and recover rent with the withdraw instruction or sugar withdraw, then close the machine account.",
    "keywords": "candy machine withdraw rent, sugar withdraw, close candy machine account, reclaim rent candy machine, candy machine unsold items withdraw",
    "lede": "A Candy Machine holds rent for its own account, its config lines and related PDAs. Once all items are minted or the sale is over, those accounts are no longer needed. The withdraw instruction removes remaining config lines and transfers the lamports in the machine's accounts back to the authority. The Sugar CLI wraps this as <code>sugar withdraw</code>. Afterward the machine can be closed.",
    "short": [
      {
        "b": "Withdraw clears remaining items.",
        "t": "The withdraw instruction deletes unsold config lines and returns rent to the authority."
      },
      {
        "b": "Then close the machine.",
        "t": "After withdrawing, close the candy machine account to recover its own rent deposit."
      },
      {
        "b": "Check payment guard treasuries.",
        "t": "Mint proceeds sit in the treasury account you configured, separate from the machine's rent."
      }
    ],
    "blocks": [
      {
        "h": "Withdrawing with Sugar and the SDK",
        "p": [
          "Run sugar withdraw with your cache present and the candy machine authority keypair loaded. The command asks for confirmation and lists items being deleted. In the SDK, call the withdraw instruction from mpl-candy-machine with the candy machine, authority and destination accounts. Only the update authority can withdraw."
        ],
        "code": {
          "lines": [
            "sugar withdraw",
            "# or SDK: withdraw(candyMachine, authority, destination)",
            "sugar show   # confirm items remaining and state after withdraw"
          ]
        }
      },
      {
        "h": "What you can recover",
        "p": [
          "Rent lives in the candy machine account, its config lines account and sometimes a mint authority or collection delegate record. Withdraw returns the recoverable lamports to the destination you specify. Proceeds from solPayment or tokenPayment go to the treasury set in the guard and are not part of the machine rent; move them yourself if needed."
        ],
        "table": {
          "head": [
            "Account",
            "Rent recoverable by withdraw"
          ],
          "rows": [
            [
              "Candy Machine account",
              "Yes, plus close after withdraw"
            ],
            [
              "Config lines account",
              "Yes, deleted by withdraw"
            ],
            [
              "Mint authority PDA",
              "Small rent, handled by close flows"
            ],
            [
              "Treasury from payment guard",
              "No, contains sale proceeds separately"
            ]
          ]
        }
      },
      {
        "h": "If withdraw fails",
        "p": [
          "The usual causes are signing with a wallet that is not the candy machine update authority, a missing or mismatched Sugar cache pointing at the wrong machine, or trying to withdraw while the mint is still active. Withdraw is final for remaining items: any item not minted is deleted, so do not run it until you are sure the sale is over."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I recover rent from a finished Candy Machine?",
        "a": "Run sugar withdraw or call the withdraw instruction with the candy machine and authority accounts, then close the machine account."
      },
      {
        "q": "Can I withdraw while items are still available?",
        "a": "You can, but withdraw deletes remaining items permanently, so only do it after the sale is truly finished."
      },
      {
        "q": "Does withdraw also transfer my mint proceeds?",
        "a": "No. Sale proceeds held by payment guard treasuries are separate; move them from the treasury wallet yourself."
      },
      {
        "q": "Who is allowed to withdraw?",
        "a": "The candy machine update authority must sign the withdraw instruction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-sugar-cli-deploy.html",
        "t": "Deploying with Sugar",
        "d": "The cache and authority Sugar uses during withdraw."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-candy-machine-guards.html",
        "t": "Candy Machine guards",
        "d": "Where solPayment and treasury settings come from."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-coremachine-what.html",
        "t": "Core Candy Machine",
        "d": "The Core variant and its own withdrawal flow."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-plugins-list",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "How do Metaplex Core plugins work for royalties, attributes and delegates?",
    "shortQ": "Plugins are optional feature modules attached to a Metaplex Core asset or collection, either at creation or added later by the appropriate authority. They cover royalties, on-chain attributes, creators, edition numbers, collection membership and delegate roles like freeze, transfer and burn. Plugins can be owner-managed (the asset owner can change them) or authority-managed (the update authority controls them).",
    "title": "Metaplex Core Plugins: Royalties, Attributes, Delegates | AutoCat",
    "desc": "Metaplex Core plugins add royalties, on-chain attributes, editions, collection and delegate permissions to an asset or collection. Learn the common plugins and who controls each.",
    "keywords": "metaplex core plugins, core royalties plugin, core attributes plugin, core delegates freeze transfer burn, mpl-core plugin list",
    "lede": "In Metaplex Core, an asset is a single account that can carry plugins. Each plugin adds a capability and has a management model: owner-managed plugins can be changed while the asset is held, authority-managed plugins are controlled by the update authority. Plugins can be set during creation or added later with an add-plugin instruction, which keeps a simple NFT small and only pays rent for features it uses.",
    "short": [
      {
        "b": "Plugins add features to one account.",
        "t": "Royalties, attributes, editions and delegates live inside the Core asset account."
      },
      {
        "b": "Two management models.",
        "t": "Owner-managed plugins follow the asset owner; authority-managed plugins follow the update authority."
      },
      {
        "b": "Add at create or later.",
        "t": "Pass plugins in the create instruction or use addPlugin with the right authority."
      }
    ],
    "blocks": [
      {
        "h": "Common Core plugins",
        "p": [
          "Royalties stores basis points and creator splits. Attributes stores key-value pairs on chain. VerifiedCreators lists creators with verification flags. Edition and MasterEdition provide print or edition numbering. Collection membership is represented by a collection field and collection plugin. Delegates are separate plugins for specific powers."
        ],
        "table": {
          "head": [
            "Plugin",
            "Purpose",
            "Managed by"
          ],
          "rows": [
            [
              "Royalties",
              "Creator royalty basis points and splits",
              "Update authority"
            ],
            [
              "Attributes",
              "On-chain key/value traits",
              "Owner or authority depending on setup"
            ],
            [
              "VerifiedCreators",
              "Creator list with verification",
              "Update authority"
            ],
            [
              "FreezeDelegate",
              "Delegate can freeze and thaw the asset",
              "Owner-managed"
            ],
            [
              "PermanentFreezeDelegate",
              "Freeze that cannot be thawed",
              "Authority-managed"
            ],
            [
              "TransferDelegate / BurnDelegate",
              "Delegated transfer or burn",
              "Owner-managed"
            ],
            [
              "PermanentTransferDelegate / PermanentBurnDelegate",
              "Permanent delegated transfer or burn",
              "Authority-managed"
            ],
            [
              "Edition / MasterEdition",
              "Edition numbering",
              "Update authority"
            ],
            [
              "AddBlocker / ImmutableMetadata",
              "Restrictions on adding plugins or changing data",
              "Authority-managed"
            ]
          ]
        }
      },
      {
        "h": "Adding a plugin",
        "p": [
          "Plugins can be passed in the plugins array of the create instruction, or added later with addPlugin and removed with removePlugin when the plugin allows it. Updating settings uses updatePlugin. The authority that can add a plugin depends on its management model and on the asset's update authority."
        ],
        "code": {
          "lines": [
            "import { addPlugin, updatePlugin } from \"@metaplex-foundation/mpl-core\";",
            "await addPlugin(umi, { asset: assetAddress,",
            "  plugin: { type: \"FreezeDelegate\", data: { frozen: false } } }).sendAndConfirm(umi);",
            "await updatePlugin(umi, { asset: assetAddress, pluginName: \"FreezeDelegate\",",
            "  plugin: { type: \"FreezeDelegate\", data: { frozen: true } } }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "Trust questions to ask",
        "p": [
          "Before buying a Core asset, check which plugins it carries and who controls them. A PermanentFreezeDelegate frozen true means the asset can never be transferred. A permanent delegate or AddBlocker limits what an owner can do. Royalties may not be enforced by marketplaces, but on-chain royalties plugins signal the creator's intended fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Metaplex Core plugins?",
        "a": "Optional modules attached to a Core asset or collection for royalties, attributes, editions, collections and delegates, stored in the same account."
      },
      {
        "q": "What is the difference between owner-managed and authority-managed plugins?",
        "a": "Owner-managed plugins can be changed by the current asset owner; authority-managed plugins are controlled by the collection or asset update authority."
      },
      {
        "q": "Can plugins be added after minting?",
        "a": "Yes, via the addPlugin instruction as long as the asset's update authority and management rules allow it."
      },
      {
        "q": "How do I see a Core asset's plugins?",
        "a": "Fetch the asset with fetchAsset in the mpl-core SDK; the plugins field lists every attached plugin and its data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-freeze-vs-permanent-freeze.html",
        "t": "Freeze vs permanent freeze delegate",
        "d": "The difference between the two freeze plugins."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-attributes-plugin.html",
        "t": "Core attributes plugin",
        "d": "Storing traits on chain in a Core asset."
      },
      {
        "h": "/qa/solana-metaplex-core-nft-freeze.html",
        "t": "Why a Core NFT is frozen",
        "d": "Reading a frozen asset and who froze it."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-freeze-vs-permanent-freeze",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "What is the difference between a Core freeze delegate and permanent freeze delegate?",
    "shortQ": "A FreezeDelegate is owner-managed: it lets a delegate freeze the asset to block transfers and thaw it again later. A PermanentFreezeDelegate is authority-managed: once the update authority freezes the asset with it, the asset is permanently frozen and nobody can thaw it. Use the normal delegate for escrow or staking and the permanent one only for deliberately soulbound assets.",
    "title": "Core Freeze Delegate vs Permanent Freeze Delegate | AutoCat",
    "desc": "FreezeDelegate can freeze and thaw a Metaplex Core asset and is owner-managed; PermanentFreezeDelegate freezes an asset forever and is controlled by the update authority. Compare them.",
    "keywords": "metaplex core freeze delegate vs permanent freeze, core permanentFreezeDelegate, thaw core asset, core asset permanently frozen, freeze plugin mpl-core",
    "lede": "Metaplex Core has two freeze plugins that sound similar but have very different outcomes. The FreezeDelegate lets a delegate temporarily freeze the asset so it cannot be transferred, and thaw it later. The PermanentFreezeDelegate is an authority-controlled switch that makes the frozen state irreversible. Because one is reversible and the other is not, they serve opposite purposes.",
    "short": [
      {
        "b": "FreezeDelegate is reversible.",
        "t": "Its delegate can freeze and thaw the asset; the owner can manage the plugin."
      },
      {
        "b": "PermanentFreezeDelegate is forever.",
        "t": "Once the update authority freezes the asset with it, no one can thaw it."
      },
      {
        "b": "Check the plugin before buying.",
        "t": "A permanently frozen asset cannot be transferred or sold, even by its owner."
      }
    ],
    "blocks": [
      {
        "h": "Comparing the two plugins",
        "p": [
          "FreezeDelegate data is a frozen boolean controlled through the owner-managed plugin. It is commonly used by escrow, staking or marketplace programs that take custody and need to prevent movement until settlement. PermanentFreezeDelegate is authority-managed: the update authority adds it or sets frozen true, and after that the asset is locked permanently with no thaw path."
        ],
        "table": {
          "head": [
            "Feature",
            "FreezeDelegate",
            "PermanentFreezeDelegate"
          ],
          "rows": [
            [
              "Who manages",
              "Asset owner",
              "Update authority"
            ],
            [
              "Can thaw",
              "Yes, delegate can set frozen false",
              "No, permanent"
            ],
            [
              "Typical use",
              "Escrow, staking, listings",
              "Soulbound or burned-in-place assets"
            ],
            [
              "Transfer blocked",
              "While frozen",
              "Forever"
            ],
            [
              "Owner can remove plugin",
              "Yes, if owner-managed",
              "No, authority-managed"
            ]
          ]
        },
        "code": {
          "lines": [
            "// reversible delegate",
            "await addPlugin(umi, { asset, plugin: { type: \"FreezeDelegate\", data: { frozen: true } } });",
            "// permanent freeze, usually set by the collection/asset authority",
            "await addPlugin(umi, { asset, plugin: { type: \"PermanentFreezeDelegate\", data: { frozen: true } } });"
          ]
        }
      },
      {
        "h": "Why permanent freeze exists",
        "p": [
          "Projects sometimes want an NFT that can never be transferred, for example a proof-of-attendance or a burned commemorative asset kept at the original address. PermanentFreezeDelegate makes that guarantee on chain. The risk is that a collection authority can freeze a buyer's asset forever, so buyers should check collection authority trust and whether permanent freeze is present before purchasing."
        ]
      },
      {
        "h": "Escrow and marketplaces",
        "p": [
          "Marketplaces and escrow programs use the reversible FreezeDelegate so that while an asset is listed or in a trade, it cannot be moved out from under the listing; when the trade settles or is cancelled, the delegate thaws it. Because owner-managed plugins can be changed by the owner, read the asset plugins to know which delegate currently holds freeze power."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a FreezeDelegate do in Metaplex Core?",
        "a": "It lets a delegate freeze the asset to block transfers and thaw it again; the plugin is owner-managed."
      },
      {
        "q": "Can a PermanentFreezeDelegate asset be thawed?",
        "a": "No. Once frozen with the permanent plugin, the asset stays frozen forever with no thaw instruction."
      },
      {
        "q": "Who can set PermanentFreezeDelegate?",
        "a": "The update authority (of the asset or its collection) manages the authority-managed plugin and can freeze the asset."
      },
      {
        "q": "How do I check whether an asset is permanently frozen?",
        "a": "Fetch the asset and inspect its plugins for PermanentFreezeDelegate with frozen set to true."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Metaplex Core plugins list",
        "d": "How plugins are managed and added to assets."
      },
      {
        "h": "/qa/solana-metaplex-core-nft-freeze.html",
        "t": "Why a Core NFT is frozen",
        "d": "Diagnosing a frozen Core asset and its delegate."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-verify.html",
        "t": "Core collection membership",
        "d": "How collection-level authority relates to asset plugins."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-attributes-plugin",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "How do I attach an attributes plugin to a Metaplex Core asset?",
    "shortQ": "Call addPlugin on the asset with plugin type Attributes and an attributeList of key and value pairs, signed by the authority allowed to manage it. You can also include Attributes in the plugins array when creating the asset. The pairs are stored on chain in the asset account; read them from the fetched asset's plugins field and update with updatePlugin.",
    "title": "Metaplex Core Attributes Plugin On-Chain Data | AutoCat",
    "desc": "Add on-chain traits to a Metaplex Core asset with the Attributes plugin: pass attributeList of key/value pairs at create or with addPlugin, then read and update them via the SDK.",
    "keywords": "metaplex core attributes plugin, addPlugin attributes, core attributeList key value, updatePlugin attributes mpl-core, solana nft on-chain attributes",
    "lede": "Off-chain metadata JSON can hold traits, but programs cannot read it cheaply. Metaplex Core's Attributes plugin stores key-value pairs directly in the asset account so on-chain logic, games and marketplaces can read attributes without fetching an external file. Each pair is a string key and string value, and the list is updated through plugin instructions.",
    "short": [
      {
        "b": "Use addPlugin with Attributes.",
        "t": "Pass the plugin type Attributes and an attributeList of key/value objects."
      },
      {
        "b": "Or set at creation.",
        "t": "Include the Attributes plugin in the create instruction's plugins array."
      },
      {
        "b": "Read from the asset.",
        "t": "fetchAsset returns the attributes in asset.plugins.attributes.attributeList."
      }
    ],
    "blocks": [
      {
        "h": "Adding and reading attributes",
        "p": [
          "The update authority or the allowed authority signs the addPlugin instruction. Attribute lists are stored as a vector of key and value string pairs; keep them compact because they live in the asset account and increase its rent. Updating replaces the list through updatePlugin with the Attributes plugin data."
        ],
        "code": {
          "lines": [
            "import { addPlugin, fetchAsset, updatePlugin } from \"@metaplex-foundation/mpl-core\";",
            "await addPlugin(umi, { asset: assetAddress,",
            "  plugin: { type: \"Attributes\", attributeList: [{ key: \"strength\", value: \"42\" }, { key: \"class\", value: \"warrior\" }] }",
            "}).sendAndConfirm(umi);",
            "const asset = await fetchAsset(umi, assetAddress);",
            "console.log(asset.plugins);",
            "await updatePlugin(umi, { asset: assetAddress, pluginName: \"Attributes\",",
            "  plugin: { type: \"Attributes\", attributeList: [{ key: \"strength\", value: \"43\" }] } }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "Who can change attributes",
        "p": [
          "Attributes is owner-managed by default, which lets the current holder update traits while the asset is in their wallet. A collection authority can also manage collection-level plugins. If you need traits that holders cannot change, consider making them authority-managed or use a program-owned asset where the owner is your program PDA."
        ],
        "table": {
          "head": [
            "Operation",
            "Instruction"
          ],
          "rows": [
            [
              "Add attributes",
              "addPlugin with Attributes"
            ],
            [
              "Change attributes",
              "updatePlugin with Attributes"
            ],
            [
              "Remove attributes",
              "removePlugin for Attributes"
            ],
            [
              "Read attributes",
              "fetchAsset plugins field"
            ]
          ]
        }
      },
      {
        "h": "Cost and limits",
        "p": [
          "Each key and value string consumes account space and therefore rent. Very long attribute lists may make the asset expensive or hit account size limits; for large traits keep the main data off chain in the JSON and reserve the on-chain list for fields that programs need. The Attributes plugin is different from VerifiedCreators and from off-chain JSON attributes, which wallets still display."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add attributes to a Metaplex Core asset?",
        "a": "Use addPlugin with plugin type Attributes and a list of key/value pairs, or include the plugin in the create instruction."
      },
      {
        "q": "Where are Core attributes stored?",
        "a": "Inside the asset account as part of the Attributes plugin data, readable with fetchAsset."
      },
      {
        "q": "Can the owner change attributes after mint?",
        "a": "If the Attributes plugin is owner-managed, the current asset owner can update it with updatePlugin."
      },
      {
        "q": "Do attributes cost rent?",
        "a": "Yes. Attribute strings enlarge the asset account, so the asset needs more rent-exempt lamports."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Core plugins overview",
        "d": "Management models and the other plugins available."
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "Fetching Core asset data with Umi",
        "d": "Reading plugins from a fetched asset."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-verify.html",
        "t": "Core collection membership",
        "d": "Collection-level plugin management."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-collection-verify",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "How do I verify an NFT as a member of a Metaplex Core collection?",
    "shortQ": "Core assets record their collection directly in the asset's collection field. Setting or changing it requires the collection's update authority or its delegate to approve, typically by signing the create or update instruction, so membership is verified by the collection authority's signature rather than a separate verify step. After that, marketplaces and DAS index the asset as part of the collection.",
    "title": "Metaplex Core Collection Membership Verification | AutoCat",
    "desc": "In Metaplex Core, collection membership lives in the asset's collection field and is approved by the collection authority's signature at create or update. No separate verify instruction is needed.",
    "keywords": "metaplex core collection verification, core asset collection field, verify collection core, mpl-core collection update authority, core collection membership",
    "lede": "Token Metadata uses a collection address plus a verified boolean that the collection authority sets with a separate instruction. Metaplex Core simplifies this: the asset account stores the collection address in its collection field, and setting or updating that field requires authorization from the collection's update authority (or a delegate granted that power). The presence of the collection address with proper authority approval is the verification.",
    "short": [
      {
        "b": "Collection is a field on the asset.",
        "t": "Each Core asset has a collection field pointing to its collection asset address."
      },
      {
        "b": "Collection authority approves.",
        "t": "Creating or updating an asset into a collection requires the collection update authority's signature or delegate."
      },
      {
        "b": "DAS and marketplaces read it.",
        "t": "Indexers group assets by the collection field, so verified membership shows up automatically."
      }
    ],
    "blocks": [
      {
        "h": "Creating a member of a collection",
        "p": [
          "When creating the asset, pass the collection address in the create instruction and have the collection authority approve. In practice the collection authority can sign the create transaction or pre-authorize the mint via a collection delegate or signer. Once set, fetchAsset shows asset.collection as the collection address and collection-level plugins apply to the asset."
        ],
        "code": {
          "lines": [
            "import { create, fetchAsset } from \"@metaplex-foundation/mpl-core\";",
            "await create(umi, {",
            "  asset: assetSigner, collection: collectionAddress,",
            "  name: \"Asset #1\", uri: \"https://example.com/1.json\",",
            "  plugins: []",
            "}).sendAndConfirm(umi);",
            "const asset = await fetchAsset(umi, assetAddress);",
            "console.log(asset.collection); // collection address or null"
          ]
        }
      },
      {
        "h": "Changing or moving collections later",
        "p": [
          "To move an asset to another collection or remove it, update the asset's collection field with the appropriate authority signatures. Because the collection authority must approve, no one can force an asset into a collection they do not control, which is what prevents spoofed collection membership. Collection-level plugins such as royalties then automatically apply to the member asset."
        ],
        "table": {
          "head": [
            "Action",
            "Who must approve"
          ],
          "rows": [
            [
              "Create asset in collection",
              "Collection update authority or authorized delegate"
            ],
            [
              "Update collection field",
              "Collection authority for the new collection"
            ],
            [
              "Remove from collection",
              "Collection authority of the current collection"
            ],
            [
              "Read membership",
              "Anyone, from asset.collection field"
            ]
          ]
        }
      },
      {
        "h": "Troubleshooting",
        "p": [
          "If creating an asset with a collection fails with an authority error, the transaction lacks the collection authority's signature; have the collection authority sign or create the asset from its wallet. If DAS does not show the asset in the collection, confirm the collection address matches and wait for the index to update, or query the asset directly with getAsset."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Metaplex Core use a verify collection instruction?",
        "a": "No separate verify instruction is required; the collection field is set at create or update with the collection authority's approval, which serves as verification."
      },
      {
        "q": "How do I know which collection a Core asset belongs to?",
        "a": "Fetch the asset and read its collection field; it holds the collection asset address or null."
      },
      {
        "q": "Can anyone add my asset to a collection?",
        "a": "No. Setting the collection field requires the collection's update authority or an authorized delegate to sign."
      },
      {
        "q": "Why does creating an asset with a collection fail?",
        "a": "The transaction is missing the collection update authority's signature or the collection address is wrong."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-plugin.html",
        "t": "Core collection plugin",
        "d": "Collection-level plugins that apply to member assets."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Core plugins list",
        "d": "Plugins shared across a collection."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-legacy-verified-creator.html",
        "t": "Token Metadata collection verification",
        "d": "How the older standard recorded verified membership."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-bubblegum-tree-depth-cost",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "How much SOL does a Bubblegum tree cost at each depth and canopy?",
    "shortQ": "A Bubblegum Merkle tree's rent depends mostly on max depth, which sets capacity at two to the power of depth. Approximate mainnet costs are about 0.34 SOL for depth 14 (16,384 leaves), 0.71 for depth 16 (65,536), 2.10 for depth 18 (262,144), 8.50 for depth 20 (1,048,576), 26 for depth 24 and about 70 for depth 30. Canopy depth changes transaction proof size, not the tree's capacity.",
    "title": "Bubblegum cNFT Tree Cost by Depth and Canopy | AutoCat",
    "desc": "Bubblegum compressed NFT tree costs by max depth: 0.34 SOL for 16,384 leaves up to about 70 SOL for billions. Canopy depth affects proof size per mint transaction.",
    "keywords": "bubblegum tree cost sol, compressed nft merkle tree depth canopy, metaplex bubblegum cost per tree, maxDepth maxBufferSize canopyDepth, cnft tree rent",
    "lede": "Compressed NFTs in Bubblegum live inside a single Solana account, a Merkle tree that holds leaves for every asset. Because the tree account is larger at higher depth, its rent-exempt deposit dominates the cost of a drop, while each individual mint costs a small transaction fee. Choosing the right max depth and canopy depth balances upfront rent against per-mint transaction size.",
    "short": [
      {
        "b": "Depth sets capacity.",
        "t": "A tree with max depth D can hold 2^D compressed NFTs: depth 14 is 16,384, depth 20 is 1,048,576."
      },
      {
        "b": "Rent grows fast with depth.",
        "t": "Tree account size roughly doubles with each depth step, from about 0.34 SOL at depth 14 to about 70 SOL at depth 30."
      },
      {
        "b": "Canopy trades proof size.",
        "t": "A larger canopy makes each mint transaction smaller but adds to the tree account; canopy 0 is cheapest upfront."
      }
    ],
    "blocks": [
      {
        "h": "Approximate costs by tree size",
        "p": [
          "The numbers below are approximate mainnet costs based on typical rent parameters and the tree account layout; actual figures move with rent changes and SOL price, and maxBufferSize adds to the account size. They are useful for budgeting your drop, not for exact accounting."
        ],
        "table": {
          "head": [
            "Max depth",
            "Canopy",
            "Capacity",
            "Approx. cost (SOL)"
          ],
          "rows": [
            [
              "14",
              "8",
              "16,384",
              "~0.34"
            ],
            [
              "16",
              "10",
              "65,536",
              "~0.71"
            ],
            [
              "18",
              "12",
              "262,144",
              "~2.10"
            ],
            [
              "20",
              "13",
              "1,048,576",
              "~8.50"
            ],
            [
              "24",
              "15",
              "16,777,216",
              "~26.12"
            ],
            [
              "26",
              "17",
              "67,108,864",
              "~70.82"
            ],
            [
              "30",
              "17",
              "1,073,741,824",
              "~72.65"
            ]
          ]
        },
        "code": {
          "lines": [
            "// depth -> capacity",
            "const capacity = 2 ** maxDepth;",
            "console.log(capacity); // e.g. maxDepth 14 -> 16384",
            "// canopy must be <= maxDepth and also bounded by the program's max buffer size for that depth"
          ]
        }
      },
      {
        "h": "Choosing depth and canopy",
        "p": [
          "Do not over-buy depth: if you plan 20,000 mints, depth 15 (32,768 leaves) is enough and far cheaper than depth 20. Canopy depth stores part of the tree nodes inside the account so that users do not need to supply them in the mint transaction; bigger canopy means smaller transaction proofs and more reliable mints, at the cost of more rent. Pick the smallest canopy that keeps mint transactions within size limits for your use case."
        ]
      },
      {
        "h": "Other cost factors",
        "p": [
          "Every mint also pays a transaction fee and optionally a Bubblegum fee; collection verification and delegate records may add small accounts. The tree is a one-time rent deposit for the whole drop and is not refundable while it holds assets. For very large drops, consider multiple smaller trees so one failed tree does not block the whole collection."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much SOL does a Bubblegum tree cost?",
        "a": "It depends on max depth and canopy: roughly 0.34 SOL for 16,384 capacity up to about 70 SOL for the largest trees, with exact rent varying with account size."
      },
      {
        "q": "How many NFTs can a depth 14 tree hold?",
        "a": "16,384, because capacity is two to the power of the max depth."
      },
      {
        "q": "What does canopy depth change?",
        "a": "Canopy depth stores extra proof nodes in the tree account, making each mint transaction smaller; it does not change how many assets the tree can hold."
      },
      {
        "q": "Is the tree rent recoverable?",
        "a": "The tree account's rent is locked while it holds compressed assets; it is not a per-mint fee that returns."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-create-tree.html",
        "t": "Creating a Bubblegum V2 tree",
        "d": "The createTree call with maxDepth, maxBufferSize and canopyDepth."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-full.html",
        "t": "Why a tree is full before its capacity",
        "d": "Buffer and concurrency limits that can fill a tree early."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-cnft-index-unsigned.html",
        "t": "Why a cNFT has no index yet",
        "d": "How leaf indices appear after minting."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-bubblegum-create-tree",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "How do I create a Bubblegum V2 compressed NFT tree?",
    "shortQ": "With the mpl-bubblegum SDK v2 and Umi configured, generate a new Keypair as the Merkle tree signer and call createTree with the payer, merkleTree, maxDepth, maxBufferSize and canopyDepth. The transaction creates the tree account and pays its rent; once created, mint compressed NFTs to it with the V2 mint instructions, optionally tied to a Metaplex Core collection.",
    "title": "Creating a Bubblegum V2 Merkle Tree | AutoCat",
    "desc": "Create a Bubblegum V2 compressed NFT tree with Umi: generate the tree keypair, call createTree with maxDepth, maxBufferSize and canopyDepth, then mint cNFTs to it.",
    "keywords": "bubblegum v2 createTree, mpl-bubblegum create tree, compressed nft merkle tree create, bubblegum v2 collection, umi bubblegum plugin",
    "lede": "Bubblegum V2 is Metaplex's current compressed NFT program. A compressed collection lives in a Merkle tree account that you create explicitly. The createTree instruction takes the maximum depth and buffer size for capacity and concurrency, plus a canopy depth for proof size, and requires a fresh keypair to sign as the tree account. After the tree exists, every cNFT mint adds a leaf to it.",
    "short": [
      {
        "b": "Generate a tree keypair.",
        "t": "The Merkle tree address must sign creation, so use a new Keypair and keep it safe."
      },
      {
        "b": "Call createTree with three sizes.",
        "t": "maxDepth sets capacity, maxBufferSize sets how many changes can sit in the buffer, canopyDepth sets stored proof nodes."
      },
      {
        "b": "Mint V2 leaves into it.",
        "t": "Use the Bubblegum V2 mint instructions, optionally with a Core collection for verified grouping."
      }
    ],
    "blocks": [
      {
        "h": "Creating and minting",
        "p": [
          "Attach the mplBubblegum plugin to Umi and pass the tree signer. The payer pays the tree rent, which grows quickly with maxDepth. Keep the tree keypair and metadata off chain; you need the tree address and the Merkle proof later to transfer or burn leaves."
        ],
        "code": {
          "lines": [
            "import { createUmi } from \"@metaplex-foundation/umi-bundle-defaults\";",
            "import { mplBubblegum, createTree, mintToCollectionV1 } from \"@metaplex-foundation/mpl-bubblegum\";",
            "import { generateSigner, keypairIdentity } from \"@metaplex-foundation/umi\";",
            "const umi = createUmi(RPC_URL).use(mplBubblegum()).use(keypairIdentity(authority));",
            "const merkleTree = generateSigner(umi);",
            "await createTree(umi, { merkleTree, maxDepth: 14, maxBufferSize: 64, canopyDepth: 8 }).sendAndConfirm(umi);",
            "await mintToCollectionV1(umi, { leafOwner, merkleTree: merkleTree.publicKey, collection, metadata: { name, uri, ... } }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "Sizing parameters",
        "p": [
          "maxDepth sets capacity at two to the power of depth. maxBufferSize sets how many concurrent updates the tree buffer can hold before needing a finalized batch; a small buffer is fine for sequential mints but may limit parallel minters. canopyDepth must stay within the program's bounds for the chosen depth and trades rent for smaller proofs."
        ],
        "table": {
          "head": [
            "Parameter",
            "Meaning",
            "Practical guidance"
          ],
          "rows": [
            [
              "maxDepth",
              "Tree capacity 2^depth",
              "Size to your drop plus 20 to 50 percent headroom"
            ],
            [
              "maxBufferSize",
              "Max concurrent unmerged leaves",
              "64 to 256 for typical drops"
            ],
            [
              "canopyDepth",
              "Proof nodes stored in account",
              "Larger reduces mint transaction size"
            ],
            [
              "merkleTree",
              "New signer keypair",
              "Save its address; used for all mints and proofs"
            ]
          ]
        }
      },
      {
        "h": "After the tree is created",
        "p": [
          "Verify the tree account on an explorer and with a fetch call, then mint a single test cNFT to confirm the collection and metadata flow. Record the tree address in your launch docs: users, marketplaces and DAS indexers identify the drop by the tree address and collection. For transfers, clients fetch a Merkle proof from the tree's current state; indexers provide proofs or you can reconstruct them from the tree account."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does createTree need?",
        "a": "A payer, a new Merkle tree signer keypair, and the maxDepth, maxBufferSize and canopyDepth parameters, with the mplBubblegum plugin registered in Umi."
      },
      {
        "q": "Does Bubblegum V2 support Metaplex Core collections?",
        "a": "Yes. Bubblegum V2 can tie compressed assets to Core collections for verified grouping."
      },
      {
        "q": "Can I change maxDepth after creating the tree?",
        "a": "No. The tree size is fixed at creation; choose depth carefully or create another tree with the depth you need."
      },
      {
        "q": "What is maxBufferSize for?",
        "a": "It limits how many unmerged changes can be buffered at once, affecting how many mints can happen before the tree needs a merged update."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-depth-cost.html",
        "t": "Bubblegum tree cost by depth",
        "d": "How maxDepth and canopy affect the upfront rent."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-mint-cnft.html",
        "t": "Minting a cNFT",
        "d": "Creating leaves in the tree after it exists."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "Retrieving a cNFT Merkle proof",
        "d": "Getting the proof needed for transfer or burn."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-bubblegum-mint-cnft",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "How do I mint a compressed NFT with Bubblegum V2?",
    "shortQ": "Call mintV2 from @metaplex-foundation/mpl-bubblegum with the leaf owner, the Merkle tree address and the metadata object containing name, uri, seller fee, creators and optional plugins. For a Core collection use mintToCollectionV1 with the collection address. The transaction adds a leaf to the tree and the asset is readable through DAS.",
    "title": "Minting a Bubblegum V2 Compressed NFT | AutoCat",
    "desc": "Mint a compressed NFT with Bubblegum V2 using Umi: call mintV2 or mintToCollectionV1 with leafOwner, merkleTree and metadata. Each mint adds a leaf to the existing tree.",
    "keywords": "bubblegum v2 mintV2, mintToCollectionV1, mint compressed nft solana, mpl-bubblegum mint cnft, core collection compressed nft",
    "lede": "Bubblegum V2 mints compressed NFTs by adding a leaf to an existing Merkle tree. You do not create a mint account or token account; the transaction stores the leaf in the tree account and emits an event that indexers pick up. The metadata lives off chain at the URI you supply, and the leaf hash commits to it. Bubblegum V2 can also attach a Core collection and plugins to the compressed asset.",
    "short": [
      {
        "b": "Mint into an existing tree.",
        "t": "Pass the tree address; the leaf is appended to the tree, no new mint account is created."
      },
      {
        "b": "Supply metadata fields.",
        "t": "mintV2 takes name, uri, seller fee and optional creators, collection and plugins."
      },
      {
        "b": "Collection mint uses a dedicated call.",
        "t": "mintToCollectionV1 ties the compressed asset to a Metaplex Core collection."
      }
    ],
    "blocks": [
      {
        "h": "Minting with Umi",
        "p": [
          "Attach the mplBubblegum plugin to Umi with a signer identity. For a standalone cNFT use mintV2; for a collection member use mintToCollectionV1 and pass the Core collection address. The leaf owner is the wallet that will own the compressed asset. The payer pays transaction fees; no rent account is created per mint."
        ],
        "code": {
          "lines": [
            "import { mintV2, mintToCollectionV1 } from \"@metaplex-foundation/mpl-bubblegum\";",
            "await mintV2(umi, {",
            "  leafOwner: owner.publicKey,",
            "  merkleTree: treeAddress,",
            "  metadata: { name: \"cNFT #1\", uri: \"https://example.com/1.json\", sellerFeeBasisPoints: 500, collection: none(), creators: [] }",
            "}).sendAndConfirm(umi);",
            "",
            "await mintToCollectionV1(umi, { leafOwner: owner.publicKey, merkleTree: treeAddress, collection: collectionAddress,",
            "  metadata: { name: \"cNFT #1\", uri: \"https://example.com/1.json\", sellerFeeBasisPoints: 500, collection: none(), creators: [] }",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "What the mint transaction contains",
        "p": [
          "The mint instruction passes the tree, the leaf owner, the metadata hash and any additional accounts for collections or plugins. The Bubblegum program writes the new leaf into the tree's buffer and updates the tree's sequence number. Clients do not need to provide a Merkle proof for a mint because the program builds the leaf from the supplied data and the current tree state."
        ],
        "table": {
          "head": [
            "Mint step",
            "Account or data"
          ],
          "rows": [
            [
              "Tree account",
              "Existing Merkle tree address"
            ],
            [
              "Leaf owner",
              "Wallet that receives the cNFT"
            ],
            [
              "Metadata",
              "Name, URI, seller fee, creators, collection"
            ],
            [
              "Collection",
              "Core collection address when using mintToCollectionV1"
            ],
            [
              "Plugins",
              "Optional V2 plugins attached to the compressed asset"
            ]
          ]
        }
      },
      {
        "h": "After minting",
        "p": [
          "The asset appears in DAS queries such as getAssetsByOwner and getAsset; explorers that index Bubblegum show it after a short delay. The tree's capacity is finite, so minting fails once all leaves at the tree's max depth are used. Test on devnet with a small tree to verify metadata rendering and collection grouping before a large drop."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I mint a compressed NFT with Bubblegum V2?",
        "a": "Call mintV2 (or mintToCollectionV1 for a Core collection) with the leaf owner, merkle tree and metadata, using the mplBubblegum plugin in Umi."
      },
      {
        "q": "Does minting a cNFT create a new account?",
        "a": "No. The leaf is stored inside the Merkle tree account, so no per-asset mint or token account is created."
      },
      {
        "q": "How do I put a compressed NFT into a Core collection?",
        "a": "Use mintToCollectionV1 and pass the Core collection address; the compressed asset is tied to that collection."
      },
      {
        "q": "What happens when the tree is full?",
        "a": "Minting fails because all leaves at the tree's max depth are used; create a new tree and continue minting there."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-create-tree.html",
        "t": "Creating a Bubblegum V2 tree",
        "d": "Setting up the tree before minting compressed assets into it."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "Retrieving a cNFT proof",
        "d": "Getting the proof needed to transfer or burn a compressed asset."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-full.html",
        "t": "Why a tree is full",
        "d": "Capacity and buffer limits that stop mints."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-bubblegum-proof-retrieve",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "How do I get a cNFT proof from DAS and transfer it?",
    "shortQ": "Call the DAS RPC method getAssetProof with the compressed asset ID. It returns the Merkle proof, root, leaf, nodeIndex and treeId. Pass that proof with the tree, leaf owner, new leaf owner and bubblegum program into the mpl-bubblegum transfer instruction, which verifies the proof against the tree's current root.",
    "title": "cNFT Proofs: DAS getAssetProof and Transfers | AutoCat",
    "desc": "Retrieve a compressed NFT's Merkle proof with DAS getAssetProof, then call the Bubblegum transfer instruction with the proof, root, tree and owners to move the asset to a new wallet.",
    "keywords": "cnft proof getAssetProof, das getAssetProof, transfer compressed nft bubblegum, bubblegum transfer proof, merkle proof cnft",
    "lede": "Unlike a regular NFT that lives in its own account, a compressed NFT is a leaf inside a shared Merkle tree. To transfer or burn it, the program must verify that the leaf is in the current tree root, which requires a Merkle proof of the leaf's sibling hashes. DAS providers such as Helius expose that proof with getAssetProof. Fetch it right before building the transfer, because tree updates change the root.",
    "short": [
      {
        "b": "Ask DAS for the proof.",
        "t": "getAssetProof with the asset ID returns proof, root, leaf, nodeIndex and treeId."
      },
      {
        "b": "Use the proof in the transfer.",
        "t": "The Bubblegum transfer instruction takes the proof and tree so it can verify the leaf."
      },
      {
        "b": "Fetch fresh proofs.",
        "t": "Other mints or transfers change the tree root, so an old proof can become invalid."
      }
    ],
    "blocks": [
      {
        "h": "Fetching the proof and transferring",
        "p": [
          "Send a JSON-RPC getAssetProof request with the asset ID to a DAS-enabled endpoint. The result contains arrays of hashes that form the proof path, the current root, the leaf, the node index and the tree address. Pass them to the transfer instruction from mpl-bubblegum along with the asset owner and the new owner."
        ],
        "code": {
          "lines": [
            "const proofRes = await fetch(DAS_URL, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getAssetProof\", params: { id: assetId } }) });",
            "const { result: proof } = await proofRes.json();",
            "// proof.proof, proof.root, proof.leaf, proof.nodeIndex, proof.treeId",
            "await transfer(umi, {",
            "  leafOwner: currentOwner,",
            "  newLeafOwner: newOwner.publicKey,",
            "  merkleTree: proof.treeId,",
            "  proof: proof.proof.map(h => publicKey(h)),",
            "  root: publicKey(proof.root),",
            "  leaf: publicKey(proof.leaf),",
            "  index: proof.nodeIndex",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "What the fields mean",
        "p": [
          "The leaf is the hash of this asset's data and its tree position. The proof is the list of sibling hashes needed to recompute the root from the leaf. The root is the current Merkle root stored in the tree account. The node index is the leaf's position in the tree, which also appears as the asset's index in DAS metadata."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "treeId",
              "The Merkle tree account address"
            ],
            [
              "leaf",
              "Hash representing this compressed asset"
            ],
            [
              "proof",
              "Sibling hashes from leaf to root"
            ],
            [
              "root",
              "Current root stored in the tree account"
            ],
            [
              "nodeIndex",
              "Position of the leaf in the tree"
            ]
          ]
        }
      },
      {
        "h": "Why transfers fail",
        "p": [
          "The most common failure is a stale proof: something else changed the tree after you fetched the proof, so the root no longer matches. Fetch the proof immediately before the transfer transaction and retry if it fails with a proof or root error. Other failures are a wrong leaf owner signer, transferring from a collection without the needed collection accounts, or the asset having been burned already."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get a compressed NFT's Merkle proof?",
        "a": "Call the DAS method getAssetProof with the asset ID on a DAS-enabled RPC; it returns proof, root, leaf, nodeIndex and treeId."
      },
      {
        "q": "Why is my cNFT transfer failing with a proof error?",
        "a": "The proof or root is stale because the tree changed after it was fetched; fetch a fresh proof right before sending the transfer."
      },
      {
        "q": "Does DAS give me the current root too?",
        "a": "Yes. getAssetProof returns the root alongside the proof and leaf, which is what the Bubblegum program checks against."
      },
      {
        "q": "Where do I get DAS support?",
        "a": "Providers such as Helius expose DAS methods on their RPC endpoint; the standard public RPC does not serve getAssetProof."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-mint-cnft.html",
        "t": "Minting a Bubblegum V2 cNFT",
        "d": "Creating the compressed asset whose leaf you later prove."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-cnft-index-unsigned.html",
        "t": "cNFT index from the asset proof",
        "d": "How nodeIndex relates to the asset's index in DAS."
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "DAS asset not found",
        "d": "Why an asset can be missing from DAS before indexing completes."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-bubblegum-tree-full",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "What happens when a compressed NFT tree is full?",
    "shortQ": "A Bubblegum tree holds at most two to the power of maxDepth leaves; once every leaf is used, minting into it fails permanently. The buffer can also fill before the tree hits capacity, blocking new mints until a merged update is applied. You cannot grow an existing tree, so create a new tree and point minting there, optionally using the same collection.",
    "title": "Bubblegum Tree Full: Why You Need a New Tree | AutoCat",
    "desc": "A Bubblegum compressed NFT tree cannot grow past 2^maxDepth leaves. When it is full, create a new tree and continue minting; buffer limits can also block mints until merged.",
    "keywords": "bubblegum tree full, cnft tree capacity exhausted, maxBufferSize full, bubblegum new tree, cnft tree cannot be extended",
    "lede": "The Merkle tree account in Bubblegum has a fixed capacity chosen at creation: maxDepth determines how many leaves fit, and maxBufferSize determines how many unmerged changes can sit in the buffer at once. When the buffer fills, mints fail until a merged update frees space; when the last leaf is minted, the tree is permanently full and no new compressed NFT can be added to it.",
    "short": [
      {
        "b": "Capacity is fixed at creation.",
        "t": "A tree with max depth D holds exactly 2^D leaves and cannot be resized."
      },
      {
        "b": "Buffer can block mints earlier.",
        "t": "If maxBufferSize concurrent changes are pending, new mints wait for a merged update."
      },
      {
        "b": "Create a new tree to continue.",
        "t": "Deploy another tree and mint remaining items into it under the same collection."
      }
    ],
    "blocks": [
      {
        "h": "Distinguishing buffer full from tree full",
        "p": [
          "When a mint fails because the tree cannot accept more, check the tree's sequence number and capacity. A full buffer usually clears after the current batch is merged or when a client triggers the merge; a tree at capacity will keep failing for every mint. The error messages may name tree full or a buffer error, so inspect the tree account state before assuming you are out of space."
        ],
        "table": {
          "head": [
            "Condition",
            "Cause",
            "What to do"
          ],
          "rows": [
            [
              "Buffer full",
              "maxBufferSize concurrent unmerged changes",
              "Wait for or trigger a merge, then retry"
            ],
            [
              "Tree full",
              "All 2^maxDepth leaves used",
              "Create a new tree and mint there"
            ],
            [
              "Tree account missing",
              "Wrong tree address or never created",
              "Verify tree address and creation status"
            ]
          ]
        }
      },
      {
        "h": "Continuing with a new tree",
        "p": [
          "Create a new Merkle tree with a fresh keypair and a depth sized for the remaining items. If your cNFTs belong to a Core collection, the same collection can include assets from multiple trees, so users still see one collection. Update your mint script and documentation to the new tree address; the old tree stays on chain with its rent locked."
        ]
      },
      {
        "h": "Sizing to avoid running out",
        "p": [
          "Budget capacity with headroom: depth 14 holds 16,384 assets, depth 16 holds 65,536 and depth 20 holds 1,048,576. The rent cost rises steeply with depth, so pick the smallest tree that covers your drop with some spare. For very large projects, several medium trees are cheaper to operate than one huge tree and let you replace a single tree if something goes wrong."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a full Bubblegum tree be expanded?",
        "a": "No. Capacity is fixed at creation by maxDepth; once all leaves are used, you must create a new tree."
      },
      {
        "q": "Why did minting fail when the tree is not at capacity?",
        "a": "The buffer may be full at maxBufferSize; wait for the pending batch to merge or trigger the merge, then retry."
      },
      {
        "q": "Can one collection span multiple trees?",
        "a": "Yes. A Core collection can contain compressed assets minted from different trees, so users still see a single collection."
      },
      {
        "q": "What happens to rent in a full tree?",
        "a": "The tree account keeps its rent deposit because it still stores the assets; it is not released while the tree exists."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-depth-cost.html",
        "t": "Tree cost by depth and canopy",
        "d": "How capacity and rent scale with maxDepth."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-create-tree.html",
        "t": "Creating a new tree",
        "d": "The createTree call when you need more capacity."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-mint-cnft.html",
        "t": "Minting cNFTs",
        "d": "How mints consume leaves and buffer slots."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · NFT",
    "question": "Should a new Solana NFT collection use Token Metadata or Metaplex Core?",
    "shortQ": "For a new collection, Metaplex Core is usually the better choice: an asset is a single account, so minting and rent cost less, and plugins cover royalties, attributes, collections and delegates natively. Choose Token Metadata when your marketplace, game or tooling only supports the older standard or you need its mature ecosystem and pNFT features.",
    "title": "Token Metadata vs Metaplex Core for New Collections | AutoCat",
    "desc": "Metaplex Core is cheaper and plugin-based for new NFT collections; Token Metadata has broader legacy support and pNFTs. Compare cost, accounts, tooling and ecosystem before choosing.",
    "keywords": "token metadata vs metaplex core, should I use metaplex core, core vs token metadata nft, solana nft standard 2026, metaplex core cheaper",
    "lede": "Solana has two main NFT standards from Metaplex. Token Metadata, the original, pairs a mint with a metadata account and often a master edition. Metaplex Core, introduced later, stores an asset in one account with optional plugins. Both work with marketplaces and DAS indexers, but they differ in cost, features and ecosystem maturity, so the right choice depends on your project's compatibility needs.",
    "short": [
      {
        "b": "Core is cheaper and simpler.",
        "t": "One account per asset means lower rent and fewer accounts to touch on each mint or transfer."
      },
      {
        "b": "Core has plugins built in.",
        "t": "Royalties, attributes, freeze and transfer delegates are native features of the asset account."
      },
      {
        "b": "Token Metadata has wider legacy support.",
        "t": "Older tools, some games and specific marketplace features may only handle Token Metadata."
      }
    ],
    "blocks": [
      {
        "h": "Side-by-side comparison",
        "p": [
          "Core assets are a single account: no separate mint, metadata PDA or edition account, which reduces transaction size and rent. Token Metadata NFTs carry separate accounts and have years of tooling built around them, including programmable NFTs (pNFTs) that enforce royalties at the transfer level."
        ],
        "table": {
          "head": [
            "Aspect",
            "Token Metadata",
            "Metaplex Core"
          ],
          "rows": [
            [
              "Accounts per asset",
              "Mint + metadata + optional edition",
              "One asset account"
            ],
            [
              "Rent cost",
              "Higher",
              "Lower"
            ],
            [
              "Plugins",
              "Not built in",
              "Royalties, attributes, delegates, editions and more"
            ],
            [
              "Royalty enforcement",
              "pNFT rules",
              "Plugins and marketplace support"
            ],
            [
              "Tooling",
              "Very broad, legacy standard",
              "Growing; supported by major marketplaces"
            ],
            [
              "Minting launchpad",
              "Candy Machine v3 / Sugar",
              "Core Candy Machine"
            ]
          ]
        }
      },
      {
        "h": "When to pick each",
        "p": [
          "Pick Core for a fresh collection, especially on-chain games, memberships and large drops where per-asset cost and plugins matter. Pick Token Metadata if a partner marketplace or game only indexes Token Metadata, if you need pNFT rules compatibility, or if you are continuing an existing legacy collection. Several projects mint with Core and bridge or wrap only when a partner requires the old standard."
        ]
      },
      {
        "h": "Migrating thinking",
        "p": [
          "If you decide to change standards later, assets cannot simply switch type; holders would burn or trade the old asset for a new one. Decide before launching the collection. Also check DAS indexers and launchpads you plan to use: Helius DAS supports both, and Core Candy Machine is the natural launcher for Core collections."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should new Solana NFT collections use Metaplex Core?",
        "a": "Usually yes: Core is cheaper per asset and includes plugins, unless your ecosystem requires Token Metadata compatibility."
      },
      {
        "q": "Is Token Metadata deprecated?",
        "a": "No. It remains supported for existing collections and projects that need its features, but new launches are generally recommended on Core."
      },
      {
        "q": "Can I convert a Token Metadata NFT to Core later?",
        "a": "Not directly; you would mint a Core asset and have holders burn or swap the old one, so choose the standard before launching."
      },
      {
        "q": "Which one do marketplaces support?",
        "a": "Major Solana marketplaces and DAS indexers support both standards, though individual tools may lag on Core or require Token Metadata."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-coremachine-what.html",
        "t": "Core Candy Machine vs Candy Machine v3",
        "d": "The launch program paired with each standard."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Core plugins list",
        "d": "The features Core offers natively on the asset account."
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-create-token-with-metadata-umi.html",
        "t": "Creating Token Metadata with Umi",
        "d": "The classic metadata account path on the older standard."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-collection-plugin",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "How do I add a collection-level royalty plugin in Metaplex Core?",
    "shortQ": "Call addPlugin on the collection asset with plugin type Royalties, passing basis points and a creators array with addresses and percentage shares. Collection-level plugins apply to every asset in the collection unless an asset defines its own value. The collection update authority signs the instruction, and the same pattern works for collection-level attributes and other authority-managed plugins.",
    "title": "Metaplex Core Collection Royalty Plugin | AutoCat",
    "desc": "Add a collection-level Royalties plugin to a Metaplex Core collection with addPlugin: pass basisPoints and creators with percentage shares so all member assets inherit the royalty.",
    "keywords": "metaplex core collection royalties plugin, addPlugin royalties collection, core collection plugin, mpl-core royalties basis points creators, collection level plugin inheritance",
    "lede": "Core plugins can be attached at the individual asset level or at the collection level. A collection-level plugin is set on the collection asset itself and acts as the default for every asset in that collection. Royalties are a common case: one transaction on the collection sets the basis points and creator split for thousands of assets, instead of adding the plugin to each mint.",
    "short": [
      {
        "b": "Add the plugin to the collection asset.",
        "t": "Call addPlugin with the collection address and plugin type Royalties."
      },
      {
        "b": "Pass basis points and creators.",
        "t": "Creators list addresses and percentage shares; basis points set the total royalty."
      },
      {
        "b": "Members inherit it.",
        "t": "An asset without its own Royalties plugin uses the collection's values."
      }
    ],
    "blocks": [
      {
        "h": "Setting collection royalties",
        "p": [
          "The collection's update authority signs addPlugin on the collection address. The Royalties plugin data contains a basis points value and a creators array. Sum of creator percentages should total 100. Assets in the collection inherit the collection plugin unless they carry their own plugin of the same type."
        ],
        "code": {
          "lines": [
            "import { addPlugin, updatePlugin } from \"@metaplex-foundation/mpl-core\";",
            "await addPlugin(umi, {",
            "  collection: collectionAddress,",
            "  plugin: { type: \"Royalties\", basisPoints: 500, creators: [{ address: creator1, percentage: 80 }, { address: creator2, percentage: 20 }] }",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        "h": "How inheritance works",
        "p": [
          "Collection-level plugins are read by marketplaces when an asset has no overriding plugin. For example, a collection can set 5% royalties while one special asset sets 0%. When you update the collection plugin later, all inheriting assets reflect the new value. Some plugins are only meaningful at the collection level, such as collection-level attributes or a collection freezedelegate."
        ],
        "table": {
          "head": [
            "Level",
            "Plugin location",
            "Applies to"
          ],
          "rows": [
            [
              "Collection",
              "Collection asset plugins",
              "All members that do not override"
            ],
            [
              "Asset",
              "Individual asset plugins",
              "That asset"
            ],
            [
              "Authority",
              "Collection update authority",
              "Signs collection plugin changes"
            ]
          ]
        }
      },
      {
        "h": "Caveats",
        "p": [
          "Marketplace enforcement of royalties varies, so a plugin signals the intended fee but is not guaranteed everywhere. Because the collection update authority can change or remove collection-level plugins, buyers should check who holds it. Never set the collection plugin and then burn the authority unless you are certain the royalty settings are final."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set royalties for a Metaplex Core collection?",
        "a": "Use addPlugin on the collection asset with plugin type Royalties, passing basis points and the creators with address and percentage."
      },
      {
        "q": "Do member assets need their own royalty plugin?",
        "a": "No. Assets inherit the collection-level Royalties plugin unless they define their own."
      },
      {
        "q": "Who can change collection-level plugins?",
        "a": "The collection update authority, by signing addPlugin, updatePlugin or removePlugin instructions on the collection."
      },
      {
        "q": "Are Core royalties enforced everywhere?",
        "a": "Marketplace enforcement varies; the plugin defines the intended royalty but each marketplace decides whether to honor it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Core plugins list",
        "d": "Which plugins can be set at the collection level and who manages them."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-verify.html",
        "t": "Core collection membership",
        "d": "How assets become members that inherit collection plugins."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-attributes-plugin.html",
        "t": "Core attributes plugin",
        "d": "Another plugin that can be attached per asset or collection."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-umi-rpc-config",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Umi",
    "question": "Why does Metaplex Umi fail with a missing RPC or signer?",
    "shortQ": "Umi does not choose an endpoint or identity for you. You must call createUmi with an RPC URL, usually through createUmi from @metaplex-foundation/umi-bundle-defaults, and register a signer with keypairIdentity for Node scripts or walletAdapterIdentity for browsers. Registering the needed plugins such as mplTokenMetadata or mplCore is also required for their instructions.",
    "title": "Metaplex Umi: RPC and Signer Configuration Errors | AutoCat",
    "desc": "Metaplex Umi errors about missing RPC endpoints, missing signers or unknown plugins come from skipping createUmi configuration. Set the endpoint, identity signer and plugin in order.",
    "keywords": "metaplex umi missing rpc, umi signer missing, createUmi endpoint setup, umi keypairIdentity walletAdapterIdentity, umi plugin not registered",
    "lede": "Umi is a modular client: it has interfaces for RPC, identity, upload, and program plugins, and each must be plugged in. A fresh Umi without an endpoint or identity throws errors as soon as an instruction needs to read the chain or sign. Most configuration failures are fixed by using the defaults bundle with an RPC URL, setting an identity from a keypair or wallet adapter, and registering the Metaplex plugin for the standard you are using.",
    "short": [
      {
        "b": "Pass the RPC URL to createUmi.",
        "t": "Import createUmi from the umi-bundle-defaults package; the bare core library has no endpoint configured."
      },
      {
        "b": "Register an identity signer.",
        "t": "Use keypairIdentity in Node or walletAdapterIdentity in the browser."
      },
      {
        "b": "Register the program plugin.",
        "t": "Call use(mplTokenMetadata()), use(mplCore()) or use(mplBubblegum()) before building instructions."
      }
    ],
    "blocks": [
      {
        "h": "A correct setup in Node and the browser",
        "p": [
          "The defaults bundle includes an RPC client and serializer plugins. After creating Umi, attach an identity, then attach program plugins. In a browser, get the wallet from the wallet adapter and use walletAdapterIdentity; in a local script, load your keypair with the web3.js helpers and wrap it in keypairIdentity."
        ],
        "code": {
          "lines": [
            "// Node script",
            "import { createUmi } from \"@metaplex-foundation/umi-bundle-defaults\";",
            "import { keypairIdentity } from \"@metaplex-foundation/umi\";",
            "import { mplCore } from \"@metaplex-foundation/mpl-core\";",
            "const umi = createUmi(process.env.RPC_URL).use(keypairIdentity(keypair)).use(mplCore());",
            "",
            "// Browser",
            "// const umi = createUmi(RPC_URL).use(walletAdapterIdentity(wallet)).use(mplCore());"
          ]
        }
      },
      {
        "h": "Common error messages",
        "p": [
          "Errors mentioning an undefined endpoint or failed RPC mean the URL was not passed or is invalid. Errors about identity or missing signer mean no identity plugin is registered or the signer does not match the authority the instruction requires. Errors that a builder or plugin is missing mean you did not call use with the program plugin, for example using mplCore instructions on a Umi configured only with token metadata."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely fix"
          ],
          "rows": [
            [
              "RPC endpoint undefined",
              "Pass your RPC URL to createUmi"
            ],
            [
              "No identity or signer",
              "Register keypairIdentity or walletAdapterIdentity"
            ],
            [
              "Unknown instruction builder",
              "Register the program plugin with .use(...)"
            ],
            [
              "Unexpected authority error",
              "Sign with the key that matches update authority or owner"
            ]
          ]
        }
      },
      {
        "h": "Environment hygiene",
        "p": [
          "Keep the RPC URL in an environment variable so devnet and mainnet builds do not get mixed. For Node scripts, make sure the keypair file exists and is parsed into a web3.js Keypair before converting to a Umi signer. Avoid creating a new Umi instance inside loops; create it once and reuse it across instructions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Umi say the RPC endpoint is missing?",
        "a": "Umi was created without an endpoint; use createUmi from umi-bundle-defaults with your RPC URL."
      },
      {
        "q": "How do I add a signer to Umi?",
        "a": "Use keypairIdentity with a converted web3.js keypair in Node, or walletAdapterIdentity with the connected wallet in a browser app."
      },
      {
        "q": "Why is an instruction builder not found in Umi?",
        "a": "The program plugin is not registered; call .use(mplCore()) or .use(mplTokenMetadata()) depending on the standard."
      },
      {
        "q": "Can I use one Umi instance for multiple Metaplex programs?",
        "a": "Yes. Chain multiple .use(...) calls to register several program plugins on the same instance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-create-token-with-metadata-umi.html",
        "t": "Creating SPL token metadata with Umi",
        "d": "Using mplTokenMetadata on a configured Umi instance."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-create-tree.html",
        "t": "Creating a Bubblegum tree with Umi",
        "d": "Registering a program plugin to access its instructions."
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "Fetching a Core asset with Umi",
        "d": "A read call that also needs the Core plugin configured."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-burn-asset-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "How do I burn a Metaplex Core NFT and reclaim its rent?",
    "shortQ": "Call burn from @metaplex-foundation/mpl-core with the asset address and the appropriate authority; for a collection member also pass the collection and its needed accounts. Burning closes the asset account, releasing its rent deposit. If the asset carries BurnDelegate or PermanentBurnDelegate plugins, the delegate or update authority must sign appropriately.",
    "title": "Burning a Metaplex Core Asset and Reclaiming Rent | AutoCat",
    "desc": "Burn a Metaplex Core NFT with the burn instruction to close the single asset account and release its rent deposit. Collection membership and burn delegate plugins affect who must sign.",
    "keywords": "metaplex core burn asset, burn core nft reclaim rent, mpl-core burn instruction, core burn delegate, burn asset collection core",
    "lede": "Because a Metaplex Core asset is a single account, burning it closes that account and releases its rent deposit, unlike Token Metadata where mint, metadata and edition accounts are involved separately. The burn instruction requires the asset owner or an authorized burn delegate, and for collection members it also needs the collection account to update collection state.",
    "short": [
      {
        "b": "Burn closes the asset account.",
        "t": "The asset account is closed and the rent deposit is released back to the payer."
      },
      {
        "b": "Owner or burn delegate signs.",
        "t": "Without a delegate plugin, the asset owner signs; otherwise the burn delegate or update authority path applies."
      },
      {
        "b": "Collection assets pass the collection.",
        "t": "Include the collection address so the collection's asset count or state stays consistent."
      }
    ],
    "blocks": [
      {
        "h": "Burning a Core asset",
        "p": [
          "Use the burn instruction with the asset address and the signer. For a collection member, pass the collection so the program can validate membership and update collection data. BurnDelegate allows a delegate to burn; PermanentBurnDelegate lets the update authority enable burns. After burning, the asset address no longer holds an account."
        ],
        "code": {
          "lines": [
            "import { burn } from \"@metaplex-foundation/mpl-core\";",
            "await burn(umi, { asset: assetAddress, collection: collectionAddress }).sendAndConfirm(umi);",
            "// for an asset with a BurnDelegate plugin, pass the delegate signer as authority"
          ]
        }
      },
      {
        "h": "Where the rent goes and what cannot burn",
        "p": [
          "Burning releases the asset account's lamports as part of closing the account. The exact destination is handled by the Core program and the transaction; check the transaction's balance changes on an explorer to see where the lamports went. Assets frozen permanently with PermanentFreezeDelegate or otherwise blocked by plugins cannot be burned until the plugin rules allow it."
        ],
        "table": {
          "head": [
            "Condition",
            "Can burn?"
          ],
          "rows": [
            [
              "Asset owner signs",
              "Yes"
            ],
            [
              "BurnDelegate present",
              "Delegate can burn per plugin data"
            ],
            [
              "PermanentFreezeDelegate frozen true",
              "Blocked while frozen"
            ],
            [
              "Collection member",
              "Pass collection; owner or delegate signs"
            ]
          ]
        }
      },
      {
        "h": "Bulk burns and scripts",
        "p": [
          "Burning many assets one transaction at a time is straightforward but pays fees per transaction. Batch several burn instructions in one transaction if account and size limits allow. After burning, remove the addresses from any off-chain database or listing; DAS and explorers will stop returning the asset once indexed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I burn a Metaplex Core NFT?",
        "a": "Call the burn instruction from mpl-core with the asset address and the owner or authorized burn delegate signer, plus the collection if the asset is a member."
      },
      {
        "q": "Does burning a Core asset recover rent?",
        "a": "Yes. The single asset account is closed, releasing its rent-exempt lamports."
      },
      {
        "q": "Who can burn a Core asset?",
        "a": "The asset owner, or a burn delegate or permanent burn delegate configured on the asset; plugin restrictions can block burning."
      },
      {
        "q": "Do I need the collection account to burn a member?",
        "a": "Yes. Pass the collection address so the program can validate membership and update collection state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-core-plugins-list.html",
        "t": "Core plugins and burn delegates",
        "d": "How BurnDelegate and PermanentBurnDelegate grant burn authority."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-freeze-vs-permanent-freeze.html",
        "t": "Freeze vs permanent freeze",
        "d": "Why a permanently frozen asset cannot be burned."
      },
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "Fetching a Core asset",
        "d": "Reading the asset before burning to check plugins and ownership."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-token-metadata-collection-size",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · NFT",
    "question": "How do I size a Token Metadata collection and what are verified items?",
    "shortQ": "A Token Metadata collection NFT can store collectionDetails v1 with a size, declaring a fixed number of members. Items become verified members when the collection authority signs verifyCollection on each item, and marketplaces show the verified count. The size is a declaration used by tools; the program does not enforce it by itself.",
    "title": "Metaplex Collection Details and Verified Items | AutoCat",
    "desc": "Token Metadata collections can declare collectionDetails size; items become verified when the collection authority signs verifyCollection. See what size and verified count mean.",
    "keywords": "metaplex collection details size, token metadata verified collection, verifyCollection token metadata, collection size nft, metaplex collection details v1",
    "lede": "In Token Metadata, a collection is an NFT whose metadata acts as the parent. Member NFTs store the collection address and a verified flag. The parent can also store collectionDetails with a size, telling marketplaces how many verified items the collection is expected to have. Verification is a per-item signature from the collection's update authority, so the collection's verified items count is what matters to buyers.",
    "short": [
      {
        "b": "Collection details declare a size.",
        "t": "collectionDetails v1 holds a size number set on the collection NFT, used by marketplaces to display the collection's intended supply."
      },
      {
        "b": "Verified items need authority signatures.",
        "t": "Each member is verified via verifyCollection signed by the collection update authority."
      },
      {
        "b": "Size is informational.",
        "t": "The token metadata program records the size but does not prevent verifying more or fewer items."
      }
    ],
    "blocks": [
      {
        "h": "Setting collection details and verifying items",
        "p": [
          "The collection NFT is created with collectionDetails { v1: { size } } in its metadata data when using a sized collection. Then for each member, the collection authority signs verifyCollection (or setAndVerifyCollection when setting the collection field in the same instruction). Marketplaces read the verified flag and the collection's size to display collection completeness."
        ],
        "table": {
          "head": [
            "Field",
            "Where",
            "Meaning"
          ],
          "rows": [
            [
              "collection.key",
              "Member metadata",
              "Address of the collection NFT"
            ],
            [
              "collection.verified",
              "Member metadata",
              "True after the collection authority verifies"
            ],
            [
              "collectionDetails.v1.size",
              "Collection NFT metadata",
              "Declared number of items"
            ],
            [
              "updateAuthority",
              "Collection NFT metadata",
              "Must sign verifyCollection"
            ]
          ]
        }
      },
      {
        "h": "Why verified count differs from size",
        "p": [
          "If you set size 1,000 but only verify 400 items, marketplaces display 400 verified of 1,000. Some launch tools use collectionDetails to decide whether a collection is complete. Changing the size later depends on whether the collection metadata is still mutable; once immutable, the declared size cannot be adjusted."
        ]
      },
      {
        "h": "Core versus Token Metadata",
        "p": [
          "In Metaplex Core there is no separate verify instruction or collection size field; membership is set when the asset's collection field is approved by the collection authority. If you are starting a new collection and want simple verified grouping without a size declaration, Core is the more direct model."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is collectionDetails in Token Metadata?",
        "a": "An optional field on the collection NFT storing a size value that tools use to know the intended number of collection members."
      },
      {
        "q": "How do items become verified collection members?",
        "a": "The collection update authority signs the verifyCollection instruction for each item, setting its verified flag to true."
      },
      {
        "q": "Does the size enforce the collection limit?",
        "a": "No. The size is a declaration; the program does not block verifying more or fewer items than the declared number."
      },
      {
        "q": "Can I change the collection size later?",
        "a": "Only while the collection metadata is mutable and the update authority signs an update; immutable metadata locks the declared size."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-legacy-verified-creator.html",
        "t": "Creator and collection verification",
        "d": "How verified flags work for creators and collections."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core.html",
        "t": "Token Metadata vs Metaplex Core",
        "d": "Comparing the collection model across the two standards."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-verify.html",
        "t": "Core collection membership",
        "d": "How Core handles collection membership without a verify instruction."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-core-das-index",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Core",
    "question": "Why doesn't my Metaplex Core NFT show on an explorer or DAS API?",
    "shortQ": "Indexers must ingest Metaplex Core accounts and the DAS node must support Core. An asset may be missing because indexing lags after mint, the RPC you query lacks DAS or Core decoding, the mint transaction failed, or the asset was not created with the expected plugin or collection. Query getAsset on a DAS-enabled RPC with the asset address to check directly.",
    "title": "Metaplex Core Indexing: DAS and Explorer Delays | AutoCat",
    "desc": "Metaplex Core assets missing from explorers or DAS usually mean an unsupported RPC, indexing delay or a failed mint. Verify with getAsset on a DAS endpoint and check the transaction.",
    "keywords": "metaplex core nft not showing das, core asset not indexed, getAsset metaplex core, core nft missing explorer, das core support",
    "lede": "A Metaplex Core asset exists on chain as soon as its create transaction confirms, but explorer pages and DAS queries rely on indexers that read the chain and build searchable data. Those indexers need to support Core specifically, and they update shortly after the mint. When an asset is not visible, narrow it down between the RPC not supporting Core, a lagging index, or a transaction that never actually created the asset.",
    "short": [
      {
        "b": "Use a DAS-enabled RPC.",
        "t": "The standard public RPC does not serve getAsset; use a DAS provider such as Helius."
      },
      {
        "b": "Allow for indexing delay.",
        "t": "DAS and explorer pages can take a few moments to minutes to show a brand-new asset."
      },
      {
        "b": "Confirm the mint succeeded.",
        "t": "Check the create transaction status and the asset address; a failed create leaves nothing to index."
      }
    ],
    "blocks": [
      {
        "h": "Checking the asset directly",
        "p": [
          "Call DAS getAsset with the asset address on a provider that supports Core. If it returns the asset with content and ownership, the chain state is fine and the issue is the explorer or a different indexer. If getAsset returns asset not found, either the address is wrong or the asset is not indexed yet; fetch the account with getAccountInfo base64 to confirm the account exists on chain."
        ],
        "code": {
          "lines": [
            "// direct DAS query",
            "const res = await fetch(DAS_URL, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getAsset\", params: { id: assetAddress } }) });",
            "console.log(await res.json());",
            "// on-chain check",
            "const info = await connection.getAccountInfo(assetAddress);"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Explorer lag is the most common and resolves itself. Older RPC nodes or non-DAS endpoints cannot decode Core accounts into asset objects. A transaction that failed at create, for example due to missing authority or rent, leaves no account. If you used the wrong network, such as devnet assets queried on mainnet, the asset exists only on the other cluster."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause",
            "Check"
          ],
          "rows": [
            [
              "Account exists, DAS says not found",
              "Indexer lag or no DAS support",
              "Retry on a DAS endpoint, wait and query again"
            ],
            [
              "Account does not exist",
              "Create failed or wrong address",
              "Inspect the create transaction and cluster"
            ],
            [
              "Shows on DAS not explorer",
              "Explorer cache or tool support",
              "Use a Core-aware explorer or DAS data"
            ],
            [
              "Missing collection grouping",
              "Collection field not set or not approved",
              "Fetch asset collection field and creation authority"
            ]
          ]
        }
      },
      {
        "h": "Building with indexing in mind",
        "p": [
          "After a mint, your app should read the asset from the chain or DAS rather than relying solely on an explorer page. Handle the not-found case gracefully with a short retry loop. When testing, mint a single asset first and confirm DAS returns it with the collection and plugins you set before running a large drop."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Core NFT missing from DAS?",
        "a": "The RPC may not support DAS or Core, the index may be lagging right after mint, or the create transaction may not have succeeded."
      },
      {
        "q": "How do I verify a Core asset exists on chain?",
        "a": "Fetch its account with getAccountInfo; if the account exists with the Core owner, the asset is on chain regardless of indexing."
      },
      {
        "q": "Does the public Solana RPC support getAsset?",
        "a": "No. DAS methods such as getAsset require a DAS-enabled provider such as Helius."
      },
      {
        "q": "How long does Core DAS indexing take?",
        "a": "Usually seconds to a couple of minutes after confirmation; if it takes much longer, check the RPC and the transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-metaplex-core-asset-fetch-api.html",
        "t": "Fetching Core asset data with Umi",
        "d": "Reading an asset directly from the chain."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-core-collection-verify.html",
        "t": "Core collection membership",
        "d": "Ensuring the asset's collection field is set so indexers group it."
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "DAS asset not found",
        "d": "What the DAS API returns when an asset is not indexed."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-metaplex-cnft-index-unsigned",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Metaplex · Bubblegum",
    "question": "What is the cNFT index and how is it computed from the asset proof?",
    "shortQ": "The cNFT index is the leaf's position in its Merkle tree, assigned sequentially by Bubblegum at mint time. DAS returns it as compression.index on the asset and as nodeIndex in getAssetProof. It is not derived from hashing the proof; it is the tree position needed together with the tree address to look up proofs and verify leaves.",
    "title": "Bubblegum cNFT Index From Asset Proof | AutoCat",
    "desc": "A compressed NFT's index is its leaf position in the Merkle tree. DAS returns it as compression.index and as nodeIndex in getAssetProof; use it with the tree address for proofs.",
    "keywords": "cnft index, bubblegum leaf index, getAssetProof nodeIndex, compression.index das, compressed nft tree position",
    "lede": "Every compressed NFT in a Bubblegum tree occupies one leaf slot. Bubblegum tracks a sequence number for the tree and assigns each new leaf the next index, starting from zero. That index is stored in the mint event and exposed by DAS as the asset's compression.index and as nodeIndex in the proof response. The index tells you and the program where in the tree the leaf sits.",
    "short": [
      {
        "b": "Index is the leaf position.",
        "t": "It is the 0-based slot of the leaf in the Merkle tree, assigned in mint order."
      },
      {
        "b": "DAS returns it in two places.",
        "t": "compression.index on getAsset, and nodeIndex on getAssetProof."
      },
      {
        "b": "Use it with the tree address.",
        "t": "Tree ID plus leaf index identifies the asset and the proof needed to transfer or burn it."
      }
    ],
    "blocks": [
      {
        "h": "Where the index shows up",
        "p": [
          "When you query DAS getAsset for a compressed asset, the compression object contains the tree address, leaf ID and index. DAS getAssetProof for the same asset returns the Merkle proof with nodeIndex matching that index. Explorers that show compressed NFTs display the index alongside the tree address."
        ],
        "table": {
          "head": [
            "Source",
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "DAS getAsset",
              "compression.index",
              "Leaf position in the tree"
            ],
            [
              "DAS getAssetProof",
              "nodeIndex",
              "Same leaf position used with the proof"
            ],
            [
              "DAS getAsset",
              "compression.treeId",
              "Tree account address"
            ],
            [
              "Mint transaction",
              "Leaf index in event",
              "Assigned when the leaf was appended"
            ]
          ]
        },
        "code": {
          "lines": [
            "const asset = await rpc({ method: \"getAsset\", params: { id: assetId } });",
            "console.log(asset.compression.index, asset.compression.treeId);",
            "const proof = await rpc({ method: \"getAssetProof\", params: { id: assetId } });",
            "console.log(proof.nodeIndex === asset.compression.index); // true"
          ]
        }
      },
      {
        "h": "How it is assigned",
        "p": [
          "Bubblegum reads the tree's current sequence number and writes the new leaf at that index, then increments the sequence number. The index is therefore not computable from the leaf hash or proof alone without knowing tree history; it comes from the mint record or an indexer. DAS indexers read Bubblegum events to map asset IDs to tree and index."
        ]
      },
      {
        "h": "Using the index correctly",
        "p": [
          "Transfers and burns use the proof and root; the index is used to build and verify the leaf's path in the tree and to identify the asset in the tree state. If your client shows an unsigned or missing index, it likely read the asset before the mint was indexed; refetch from DAS after a moment. Two different trees can each have an asset with index 0, so always pair the index with the tree address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a compressed NFT's index?",
        "a": "Its leaf position in the Merkle tree, assigned sequentially by Bubblegum when it was minted."
      },
      {
        "q": "How do I get the index from DAS?",
        "a": "It appears as compression.index in getAsset and as nodeIndex in getAssetProof."
      },
      {
        "q": "Can I compute the index from the proof hash?",
        "a": "No. The index is assigned at mint time from the tree's sequence number and recorded in events; it is not derived from hashing the proof."
      },
      {
        "q": "Is index 0 unique across all cNFTs?",
        "a": "No. Each tree starts its own indexing, so index 0 exists in many trees; always combine index with the tree address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "Retrieving a cNFT proof from DAS",
        "d": "Fetching proof, root and nodeIndex before a transfer."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-mint-cnft.html",
        "t": "Minting a Bubblegum V2 cNFT",
        "d": "How minting appends a leaf and assigns the next index."
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-full.html",
        "t": "Tree capacity and full trees",
        "d": "How the maximum index is bounded by maxDepth."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-merge-two",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I merge two Solana stake accounts?",
    "shortQ": "Use solana merge-stake with the destination stake account and the source account. Both accounts must be in the same state (both active or both inactive), share the same staker and withdrawer authorities and lockup, and if active must be delegated to the same validator. Merge moves the source's effective stake into the destination and deletes the source account, returning its rent to the withdrawer.",
    "title": "Merging Two Solana Stake Accounts: Rules | AutoCat",
    "desc": "Merge two Solana stake accounts with solana merge-stake when both are active for the same validator or both inactive, and share authorities and lockup. Source rent returns to withdrawer.",
    "keywords": "solana merge-stake, merge stake accounts solana, combine stake accounts, stake merge same validator, solana stake account merge rules",
    "lede": "Managing many small stake accounts from many delegations gets messy. The stake program has a merge instruction that combines one stake account into another. Because merging affects activation state, the program only allows accounts that are in the same state and delegated to the same validator, with matching authorities and lockup. After the merge, the destination holds the combined stake and the source is closed.",
    "short": [
      {
        "b": "Both active or both inactive.",
        "t": "You cannot merge an activating account into an active one; states must match."
      },
      {
        "b": "Same validator when active.",
        "t": "Active accounts must be delegated to the same vote account."
      },
      {
        "b": "Same authorities and lockup.",
        "t": "Staker, withdrawer and lockup must match on both accounts."
      }
    ],
    "blocks": [
      {
        "h": "Running the merge",
        "p": [
          "The CLI command takes the destination account first and the source second. The staker authority signs, since merge affects delegation. After the transaction, the destination's delegated stake is the sum (minus source rent that is returned), and the source account is closed."
        ],
        "code": {
          "lines": [
            "solana stake-account <DEST_STAKE>    # check state, validator and authorities",
            "solana stake-account <SOURCE_STAKE>",
            "solana merge-stake <DEST_STAKE> <SOURCE_STAKE>",
            "solana stake-account <DEST_STAKE>    # combined stake"
          ]
        }
      },
      {
        "h": "Merge rules in detail",
        "p": [
          "The stake program checks that both accounts have the same state: both active, both inactive, or both activating with compatible states. For active accounts the voter pubkey must match. Authorities must match exactly, and lockup values must also match. If any check fails, the merge instruction returns an error and both accounts stay unchanged."
        ],
        "table": {
          "head": [
            "Condition",
            "Requirement"
          ],
          "rows": [
            [
              "Stake state",
              "Same state: both active or both inactive"
            ],
            [
              "Delegated validator",
              "Same vote account if active"
            ],
            [
              "Staker / withdrawer",
              "Identical authorities on both"
            ],
            [
              "Lockup",
              "Same lockup epoch, timestamp and custodian"
            ],
            [
              "Rent",
              "Source closed and its remaining lamports returned"
            ]
          ]
        }
      },
      {
        "h": "When merge is not possible",
        "p": [
          "If you delegated to two different validators, you cannot merge without first deactivating and re-delegating both to the same validator (or waiting out a full cooldown and withdrawing). If authorities or lockup differ, change them first with stake-authorize or stake-set-lockup. Merging active accounts from different validators is a frequent failure because both are active but voter pubkeys differ."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I merge two Solana stake accounts?",
        "a": "Run solana merge-stake with the destination and source accounts after confirming they share state, validator, authorities and lockup."
      },
      {
        "q": "Can I merge stake accounts delegated to different validators?",
        "a": "No. Active accounts must be delegated to the same vote account; deactivate and re-delegate to the same validator first."
      },
      {
        "q": "What happens to the source account's rent?",
        "a": "The source stake account is closed by the merge and its remaining lamports return to the withdrawer."
      },
      {
        "q": "Who signs a stake merge?",
        "a": "The staker authority of the accounts signs the merge instruction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-split.html",
        "t": "Splitting a stake account",
        "d": "The opposite operation: moving part of a stake into a new account."
      },
      {
        "h": "/qa/crypto-soldefi-stake-authorize-staker-withdrawer.html",
        "t": "Changing stake authorities",
        "d": "Fixing authority mismatches before merging."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator to delegate to",
        "d": "How delegated vote accounts and commissions are evaluated."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-split",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I split a Solana stake account?",
    "shortQ": "Run solana split-stake with the source stake account, a new stake account keypair and the lamports to move. The stake program creates the new account with the same authorities and lockup, splits the requested amount into it and keeps the remainder in the source. Afterward each account can be delegated to its own validator.",
    "title": "Splitting a Solana Stake Account: How It Works | AutoCat",
    "desc": "Split a Solana stake account with solana split-stake: provide the source account, a new stake keypair and lamports to move. The new account inherits authorities and can be delegated separately.",
    "keywords": "solana split-stake, split stake account solana, stake split new keypair, move stake to another validator, split active stake",
    "lede": "Splitting lets you divide one stake account into two without deactivating or withdrawing. You specify the amount in lamports to move into a brand-new stake account, which inherits the same staker, withdrawer and lockup. The source keeps the rest. This is the usual way to spread stake across validators or separate a portion to sell or withdraw.",
    "short": [
      {
        "b": "New account needs a keypair.",
        "t": "The split creates a fresh stake account at a new address you generate."
      },
      {
        "b": "Amount is in lamports.",
        "t": "Specify the lamports to move; leave enough in the source to stay rent-exempt."
      },
      {
        "b": "Same authorities and lockup.",
        "t": "The new account inherits the source's staker, withdrawer and lockup."
      }
    ],
    "blocks": [
      {
        "h": "The split command",
        "p": [
          "Generate a new keypair for the destination stake account, then run split-stake with the source, the keypair file and the lamports amount. The staker authority signs. If the source is active, both the source remainder and the new account stay active under the same validator until you deactivate and re-delegate the new account."
        ],
        "code": {
          "lines": [
            "solana-keygen new -o split-stake.json",
            "solana split-stake <SOURCE_STAKE> split-stake.json 2000000000",
            "solana stake-account <NEW_STAKE>",
            "# redelegate the new account to another validator:",
            "solana deactivate-stake <NEW_STAKE>   # if active",
            "solana delegate-stake <NEW_STAKE> <VOTE_ACCOUNT>"
          ]
        }
      },
      {
        "h": "Limits and rent",
        "p": [
          "A stake account must keep a rent-exempt reserve, so the source cannot be drained below that reserve. If the new account is intended to be delegated, it must end up holding at least the minimum delegation of 1 SOL. Splitting does not change the state immediately; the new account inherits the source's state and activation schedule."
        ],
        "table": {
          "head": [
            "Point",
            "Detail"
          ],
          "rows": [
            [
              "Minimum delegation",
              "New stake must hold at least 1 SOL to delegate"
            ],
            [
              "Rent reserve",
              "Source must keep its rent-exempt lamports"
            ],
            [
              "Authorities",
              "Copied from source to the new account"
            ],
            [
              "Activation state",
              "Inherited; both accounts remain on the same validator until re-delegated"
            ]
          ]
        }
      },
      {
        "h": "Common errors",
        "p": [
          "Insufficient funds usually means the requested lamports plus the source rent reserve exceed the source balance. A wrong signer means you are not using the staker authority. If the new account already exists, generate another keypair. Once split, the two accounts are independent; changing the staker or withdrawer on one does not affect the other."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I split a Solana stake account?",
        "a": "Run solana split-stake with the source stake account, a new stake account keypair and the lamports to move; the staker signs."
      },
      {
        "q": "Can I split an active stake account?",
        "a": "Yes. The split works on active stake; both resulting accounts remain active on the same validator until you deactivate and re-delegate one."
      },
      {
        "q": "What is the minimum amount to split for delegation?",
        "a": "The new account needs at least 1 SOL of stake to be delegated under the stake program minimum."
      },
      {
        "q": "Do the new account's authorities match the source?",
        "a": "Yes. Staker, withdrawer and lockup are copied from the source account to the new stake account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-merge-two.html",
        "t": "Merging stake accounts",
        "d": "Combining two accounts back into one."
      },
      {
        "h": "/qa/crypto-soldefi-stake-minimum-1-sol.html",
        "t": "Minimum stake delegation",
        "d": "The 1 SOL floor that limits small splits."
      },
      {
        "h": "/qa/crypto-soldefi-stake-which-validator-delegated.html",
        "t": "Which validator a stake uses",
        "d": "Checking the vote account after a split and re-delegation."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-reactivate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I reactivate a deactivated Solana stake account?",
    "shortQ": "After a deactivation has fully cooled down so the stake account is inactive, delegate it again with solana delegate-stake and a vote account. Reactivation starts the normal warmup: the stake becomes effective gradually over about an epoch. If the account is still deactivating, wait until the cooldown completes before delegating.",
    "title": "Reactivating a Deactivated Solana Stake Account | AutoCat",
    "desc": "Reactivate an inactive Solana stake account by delegating it to a vote account again with solana delegate-stake. The stake warms up over about one epoch before earning full rewards.",
    "keywords": "reactivate solana stake account, delegate-stake inactive, restake solana after deactivation, stake warmup again, solana stake deactivated reactivate",
    "lede": "Deactivating a stake account removes its delegation and starts a cooldown that lasts about an epoch. Once the account is fully inactive, it still exists and holds your SOL, so you can delegate it again instead of withdrawing and creating a new account. Re-delegation starts the normal activation warmup, so rewards ramp up rather than starting at full on the first slot.",
    "short": [
      {
        "b": "Wait for full deactivation.",
        "t": "The account must be inactive, not still deactivating, before it can be delegated again."
      },
      {
        "b": "Delegate with a vote account.",
        "t": "solana delegate-stake points the stake account at the validator's vote account."
      },
      {
        "b": "Warmup applies again.",
        "t": "Effective stake and rewards ramp up over about one epoch after re-delegation."
      }
    ],
    "blocks": [
      {
        "h": "Checking state and re-delegating",
        "p": [
          "Use stake-account to see whether the account is activating, active, deactivating or inactive. Once inactive, run delegate-stake with the account and the target validator's vote account; the staker authority signs. The account keeps its authorities and lockup, and any accumulated rewards stay part of its balance."
        ],
        "code": {
          "lines": [
            "solana stake-account <STAKE_ACCOUNT>",
            "# wait until state shows inactive after deactivation",
            "solana delegate-stake <STAKE_ACCOUNT> <VOTE_ACCOUNT>",
            "solana stake-account <STAKE_ACCOUNT>   # shows activating"
          ]
        }
      },
      {
        "h": "What you can and cannot do",
        "p": [
          "You cannot change the validator of an active account directly; you deactivate, wait for the cooldown, then delegate to the new validator. If the account has not finished deactivating, delegation fails with a state error. If the account was already withdrawn, it no longer exists and you need a new stake account."
        ],
        "table": {
          "head": [
            "State",
            "Can delegate?",
            "Next step"
          ],
          "rows": [
            [
              "Inactive",
              "Yes",
              "delegate-stake to a vote account"
            ],
            [
              "Activating",
              "No need, already activating",
              "Wait for warmup to finish"
            ],
            [
              "Active",
              "No, deactivate first",
              "deactivate-stake and wait an epoch"
            ],
            [
              "Deactivating",
              "No, wait for cooldown",
              "Recheck after the next epoch"
            ]
          ]
        }
      },
      {
        "h": "Choosing when to reactivate",
        "p": [
          "Rewards only accrue once stake is active, so deactivating and re-delegating costs roughly an epoch of missed rewards. If you are switching validators for performance or commission, check the new validator's recent credits and commission before moving. For partial moves, split the stake account first and move only the portion you want to switch."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I reactivate a deactivated Solana stake account?",
        "a": "Once its state is inactive, run solana delegate-stake with the stake account and the new validator's vote account."
      },
      {
        "q": "Can I delegate a stake account that is still deactivating?",
        "a": "No. You must wait for the deactivation cooldown to finish, which takes about one epoch, before delegating again."
      },
      {
        "q": "Does reactivation take effect immediately?",
        "a": "No. Re-delegated stake goes through warmup over about one epoch, with effective stake and rewards ramping up."
      },
      {
        "q": "Does re-delegating lose accumulated rewards?",
        "a": "No. Rewards already credited to the stake account remain in its lamport balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-warmup-activation-rate.html",
        "t": "Stake warmup and activation",
        "d": "How quickly re-delegated stake becomes effective."
      },
      {
        "h": "/qa/crypto-soldefi-stake-authorize-staker-withdrawer.html",
        "t": "Stake authorities",
        "d": "Who must sign the delegate instruction."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "Comparing validators before re-delegating."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-minimum-1-sol",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "What is the minimum delegation to stake SOL?",
    "shortQ": "The Solana stake program requires a minimum delegation of 1 SOL for a stake account to be active. A stake account can be created with less and remain inactive, but delegate-stake fails below the minimum. This floor exists to keep tiny accounts from burdening the validator set; liquid staking tokens avoid it by pooling deposits.",
    "title": "Solana Minimum Stake: The 1 SOL Delegation Floor | AutoCat",
    "desc": "Solana native staking requires at least 1 SOL of delegated stake per stake account. Smaller amounts can be held in a stake account but cannot earn rewards until topped up to 1 SOL.",
    "keywords": "solana minimum stake 1 sol, minimum delegation stake account, stake too small solana, min stake delegation lamports, stake account below 1 sol",
    "lede": "Native staking has a simple floor: a stake account must delegate at least 1 SOL to be active. The minimum comes from the stake program's delegation logic, which ignores delegations below one SOL. If you have less than 1 SOL, the usual paths are a liquid staking token that pools deposits or simply holding SOL in your wallet.",
    "short": [
      {
        "b": "1 SOL minimum per stake account.",
        "t": "Delegate instructions below 1 SOL fail to activate; the stake stays inactive."
      },
      {
        "b": "Rent is extra.",
        "t": "The stake account also needs its rent-exempt reserve on top of the 1 SOL stake."
      },
      {
        "b": "Liquid staking pools smaller amounts.",
        "t": "Mint or swap SOL into a liquid staking token to earn yield with less than 1 SOL."
      }
    ],
    "blocks": [
      {
        "h": "How the minimum works in practice",
        "p": [
          "When you create and delegate a stake account, the delegated amount must be at least 1 SOL (1,000,000,000 lamports) for the stake to activate. Splitting a stake must leave both resulting accounts with at least 1 SOL if both are meant to stay delegated. Rewards already earned and merged into the balance can count toward the delegated amount."
        ],
        "table": {
          "head": [
            "Amount in stake account",
            "Can delegate?",
            "Result"
          ],
          "rows": [
            [
              "0.5 SOL",
              "No",
              "Fails minimum delegation check"
            ],
            [
              "1 SOL plus rent",
              "Yes",
              "Activates and earns rewards"
            ],
            [
              "20 SOL",
              "Yes",
              "Activates; can split only if both parts stay at least 1 SOL"
            ],
            [
              "0.5 SOL in liquid staking token",
              "Pooled by the protocol",
              "Gets proportional staking yield"
            ]
          ]
        }
      },
      {
        "h": "Why the floor exists",
        "p": [
          "Each delegated stake account adds an entry to validator stake maps and affects reward distribution. Without a minimum, thousands of dust accounts could earn rewards and bloat state. The minimum keeps native staking efficient for the network while letting larger holders self-custody their staked SOL."
        ]
      },
      {
        "h": "Small balances and rewards",
        "p": [
          "If you receive staking rewards that push the balance above 1 SOL, the account stays active and the rewards compound into effective stake. If you withdraw part of the stake leaving less than 1 SOL delegated, the remaining stake may be deactivated or the withdrawal rejected depending on state. Always check the stake account state after large withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the minimum amount to stake SOL natively?",
        "a": "At least 1 SOL of delegated stake per stake account, not counting the rent-exempt reserve needed for the account itself."
      },
      {
        "q": "What happens if I delegate less than 1 SOL?",
        "a": "The stake account stays inactive and does not earn rewards; you need to add SOL until the delegation reaches the minimum."
      },
      {
        "q": "Can I stake small amounts with liquid staking?",
        "a": "Yes. Liquid staking protocols pool SOL and issue a token, so deposits below 1 SOL can still earn staking yield."
      },
      {
        "q": "Does the rent reserve count toward the 1 SOL minimum?",
        "a": "No. The minimum applies to the delegated stake amount; the account also needs its rent-exempt lamports."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-split.html",
        "t": "Splitting a stake account",
        "d": "Why each split result must keep at least 1 SOL to remain delegated."
      },
      {
        "h": "/qa/crypto-soldefi-stake-warmup-activation-rate.html",
        "t": "Stake warmup",
        "d": "What happens after the 1 SOL minimum is met and delegated."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "Where to delegate once your stake meets the minimum."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-warmup-activation-rate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How does a stake account warm up over an epoch?",
    "shortQ": "Newly delegated or activating stake warms up over about one epoch. During that epoch the effective stake is counted gradually, so rewards ramp up to the full amount by the next epoch boundary. Deactivation cools down at a similar rate, which is why unstaking takes about an epoch before funds can be withdrawn.",
    "title": "Solana Stake Warmup: Activation Rate per Epoch | AutoCat",
    "desc": "Solana stake warms up over about one epoch: new delegations ramp to full effective stake by the epoch boundary, and deactivation cools down at a similar rate before withdrawal.",
    "keywords": "solana stake warmup, stake activation epoch, stake deactivation cooldown, effective stake ramp, how long stake takes to activate",
    "lede": "Stake is not instantly active on Solana. When you delegate, the stake program marks the account as activating and increases its effective stake over the epoch, reaching the full amount at the boundary. The same gradual schedule applies in reverse when you deactivate. This smooths changes in total stake across the network so voting power and reward calculations do not jump abruptly.",
    "short": [
      {
        "b": "Warmup spans about one epoch.",
        "t": "Effective stake rises from zero to full over the epoch after delegation."
      },
      {
        "b": "Rewards follow effective stake.",
        "t": "You earn on the active portion during warmup and on the full amount after it."
      },
      {
        "b": "Deactivation mirrors it.",
        "t": "Cooling down takes an epoch, and funds become withdrawable only once inactive."
      }
    ],
    "blocks": [
      {
        "h": "What warmup looks like",
        "p": [
          "Right after delegation the account shows activating; stake-account displays the activating amount and the deactivating state. Effective stake increases across slots of the epoch. If you delegate in the middle of an epoch, the ramp continues until the next epoch boundary, after which the account is active at full amount. The activated stake earns rewards proportionally from the time it is effective."
        ],
        "table": {
          "head": [
            "State",
            "Meaning",
            "Rewards"
          ],
          "rows": [
            [
              "Inactive",
              "Not delegated",
              "None"
            ],
            [
              "Activating",
              "Warming up over the current epoch",
              "On the effective portion"
            ],
            [
              "Active",
              "Fully effective",
              "Full delegated stake"
            ],
            [
              "Deactivating",
              "Cooling down over an epoch",
              "Less over time until inactive"
            ]
          ]
        }
      },
      {
        "h": "Practical timing",
        "p": [
          "If you delegate right after an epoch boundary, you wait almost a full epoch for full activation; delegating near the end of an epoch means a shorter wait until the boundary. Unstaking similarly requires waiting until the account is inactive before the withdraw instruction succeeds. Plan validator switches with this one-epoch cost in mind."
        ]
      },
      {
        "h": "Checking activation status",
        "p": [
          "Use solana stake-account to see the state and amounts, or the RPC method getStakeActivation with the stake account address to fetch activating, deactivating and active stake values for the current epoch. These figures are useful for dashboards that show when a delegation will be fully live."
        ],
        "code": {
          "lines": [
            "solana stake-account <STAKE_ADDRESS>",
            "// RPC:",
            "await connection.getStakeActivation(stakePubkey);",
            "// { state: \"activating\"/\"active\"/\"deactivating\", active, inactive }"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "How long does Solana stake take to activate?",
        "a": "About one epoch, with effective stake ramping up during that epoch and reaching full at the next epoch boundary."
      },
      {
        "q": "Why can't I withdraw right after deactivating?",
        "a": "Deactivation cools down over about one epoch; the withdraw instruction only succeeds when the stake account is inactive."
      },
      {
        "q": "Do I earn rewards during warmup?",
        "a": "Yes, on the effective stake that has been activated so far during the epoch, then on the full delegated amount."
      },
      {
        "q": "How do I check whether my stake is active yet?",
        "a": "Run solana stake-account on the stake address or call getStakeActivation over RPC to see the current state and amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-reactivate.html",
        "t": "Reactivating a deactivated stake account",
        "d": "Re-delegation starts the warmup again."
      },
      {
        "h": "/qa/solana-epochinfo-slotindex-432000.html",
        "t": "Epoch length and slots",
        "d": "How long an epoch lasts and when boundaries occur."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "Staking APY and reward payouts",
        "d": "How rewards are calculated on effective stake."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-authorize-staker-withdrawer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I change the staker or withdrawer authority of a stake account?",
    "shortQ": "Use solana stake-authorize with the stake account, the authority type (staker or withdrawer) and the new authority address, signed by the current authority. The staker manages delegation and deactivation; the withdrawer can withdraw SOL and change authorities. Changing an authority is immediate and does not require waiting an epoch.",
    "title": "Changing a Solana Stake Account's Authorities | AutoCat",
    "desc": "Change a Solana stake account's staker or withdrawer with solana stake-authorize, signed by the current authority. Staker controls delegation; withdrawer controls withdrawals.",
    "keywords": "solana stake-authorize, change stake account authority, stake staker withdrawer, change stake withdrawer solana, stake account authorities",
    "lede": "A stake account has two authorities. The staker can delegate, deactivate and merge, managing the stake side. The withdrawer can withdraw SOL and change the authorities, controlling the funds side. The CLI command <code>stake-authorize</code> hands either role to a new address by signing with the current authority. It is common to keep the withdrawer on cold storage while the staker is a hot wallet for restaking operations.",
    "short": [
      {
        "b": "Staker manages delegation.",
        "t": "The staker signs delegate, deactivate and merge instructions."
      },
      {
        "b": "Withdrawer controls funds.",
        "t": "The withdrawer signs withdrawals and authority changes."
      },
      {
        "b": "Change is immediate.",
        "t": "stake-authorize takes effect as soon as the transaction confirms, with no epoch wait."
      }
    ],
    "blocks": [
      {
        "h": "Changing authorities from the CLI",
        "p": [
          "Pass the stake account, the current authority keypair and the new authority. The CLI names the roles --stake-authority and --withdraw-authority. Remember that the withdrawer can also change authorities and withdraw, so moving it to a compromised key risks the whole stake."
        ],
        "code": {
          "lines": [
            "solana stake-authorize <STAKE_ACCOUNT> \\",
            "  --stake-authority <CURRENT_STAKER.json> --new-stake-authority <NEW_STAKER_PUBKEY>",
            "solana stake-authorize <STAKE_ACCOUNT> \\",
            "  --withdraw-authority <CURRENT_WITHDRAWER.json> --new-withdraw-authority <NEW_WITHDRAWER_PUBKEY>",
            "solana stake-account <STAKE_ACCOUNT>   # verify new authorities"
          ]
        }
      },
      {
        "h": "Which authority can do what",
        "p": [
          "The staker can delegate, deactivate and split or merge stake; it cannot withdraw or change the authorities. The withdrawer can withdraw, change authorities and set the lockup custodian. For operations like switching validators, only the staker is needed; for moving funds out, the withdrawer is required."
        ],
        "table": {
          "head": [
            "Action",
            "Authority needed"
          ],
          "rows": [
            [
              "Delegate / deactivate",
              "Staker"
            ],
            [
              "Split / merge stake",
              "Staker"
            ],
            [
              "Withdraw",
              "Withdrawer"
            ],
            [
              "Change authorities",
              "Withdrawer (or the authority being changed where allowed by the instruction)"
            ],
            [
              "Set lockup",
              "Withdrawer or custodian"
            ]
          ]
        }
      },
      {
        "h": "Security pattern",
        "p": [
          "Many stakers keep the withdrawer key offline in cold storage and use a hot wallet as the staker for restaking and monitoring. If a hot wallet is compromised, the attacker could deactivate or redelegate stake but not withdraw it; you can then use the withdrawer to change the staker to a fresh key and move the stake back. Always verify the new authority address on an explorer after the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I change the withdraw authority of a stake account?",
        "a": "Run solana stake-authorize with --withdraw-authority signed by the current withdrawer and --new-withdraw-authority pointing to the new wallet."
      },
      {
        "q": "What is the difference between staker and withdrawer?",
        "a": "The staker controls delegation and deactivation; the withdrawer controls withdrawals and authority changes."
      },
      {
        "q": "Does changing the staker require an epoch wait?",
        "a": "No. Authority changes take effect immediately when the transaction confirms."
      },
      {
        "q": "Can the staker withdraw my SOL?",
        "a": "No. Withdrawal requires the withdrawer authority; the staker can only manage delegation and deactivation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-lockup-set-change.html",
        "t": "Stake lockup and custodian",
        "d": "How lockup restricts withdrawals alongside authorities."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Native staking and validators",
        "d": "Using the staker role to delegate and switch validators."
      },
      {
        "h": "/qa/crypto-soldefi-stake-account-reactivate.html",
        "t": "Re-delegating after an authority change",
        "d": "Using the new staker authority to delegate an inactive account."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-lockup-set-change",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I set or change a stake account lockup and custodian?",
    "shortQ": "Use solana stake-set-lockup with the stake account, a lockup epoch, a unix timestamp and a custodian, signed by the withdrawer or the current custodian. While the lockup is active, withdrawal is blocked unless the custodian co-signs. Setting the custodian lets that address change or remove the lockup.",
    "title": "Solana Stake Lockup and Custodian Setup | AutoCat",
    "desc": "Set a Solana stake account lockup with solana stake-set-lockup: pick a lockup epoch and timestamp and a custodian who can later change the lockup. Locked stake cannot be withdrawn early.",
    "keywords": "solana stake-set-lockup, stake lockup custodian, lockup epoch unix timestamp, stake locked cannot withdraw, stake account custodian",
    "lede": "A lockup adds a time restriction to a stake account on top of its authorities. Withdrawal is blocked until both the lockup epoch and the lockup timestamp have passed, unless the lockup custodian signs to override. This is useful for long-term commitments, vesting-like staking or team allocations. The custodian is a separate role whose main power is changing the lockup.",
    "short": [
      {
        "b": "Lockup has epoch and timestamp.",
        "t": "Both conditions must pass before withdrawal without the custodian's signature."
      },
      {
        "b": "Custodian can override.",
        "t": "The custodian can change or remove the lockup by signing."
      },
      {
        "b": "Staking still works.",
        "t": "Staker can delegate and deactivate while locked; only withdrawal is restricted."
      }
    ],
    "blocks": [
      {
        "h": "Setting the lockup",
        "p": [
          "The current withdrawer or custodian signs the instruction. Pass the epoch number and a unix timestamp in the future; zero values mean no constraint on that side. The custodian address is stored on the stake account and can act later to modify the lockup even without the withdrawer."
        ],
        "code": {
          "lines": [
            "solana stake-set-lockup <STAKE_ACCOUNT> \\",
            "  --lockup-epoch 900 --lockup-unix-timestamp 1893456000 \\",
            "  --new-custodian <CUSTODIAN_PUBKEY>",
            "solana stake-account <STAKE_ACCOUNT>   # shows lockup epoch, timestamp, custodian"
          ]
        }
      },
      {
        "h": "How the lockup is enforced",
        "p": [
          "When the withdrawer signs a withdraw instruction, the stake program checks whether the current epoch is past the lockup epoch and the current unix time is past the lockup timestamp. If not, the custodian must also sign. Deactivation is not blocked by lockup, so the stake can be cooled down while locked, but the SOL cannot leave the account until the lockup expires or the custodian approves."
        ],
        "table": {
          "head": [
            "Field",
            "Effect"
          ],
          "rows": [
            [
              "Lockup epoch",
              "Withdrawal blocked until this epoch is reached"
            ],
            [
              "Lockup timestamp",
              "Withdrawal blocked until this Unix time passes"
            ],
            [
              "Custodian",
              "Can change or remove the lockup by signing"
            ],
            [
              "Withdrawer",
              "Can also set the lockup while custodian rules allow"
            ]
          ]
        }
      },
      {
        "h": "Common uses and pitfalls",
        "p": [
          "Projects use lockups for team or treasury allocations and for a stake commitment. Setting a lockup to a far-future epoch or timestamp can lock funds forever if the custodian key is lost. Keep the custodian key separate from the withdrawer and store it safely; if you intend the lockup to be permanent, record that clearly so holders or your future self do not expect an unlock."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a lockup on a Solana stake account?",
        "a": "Run solana stake-set-lockup with the epoch, unix timestamp and custodian, signed by the withdrawer or current custodian."
      },
      {
        "q": "What does the custodian do?",
        "a": "The custodian can change or remove the lockup by signing, and must co-sign withdrawals while the lockup is active."
      },
      {
        "q": "Does a lockup prevent deactivation?",
        "a": "No. The staker can deactivate the stake; the lockup only blocks withdrawing the SOL until it expires or the custodian approves."
      },
      {
        "q": "Can a lockup be removed?",
        "a": "Yes, if the custodian signs an instruction to set the lockup to zero values, or the lockup passes naturally."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-authorize-staker-withdrawer.html",
        "t": "Stake authorities",
        "d": "How lockup interacts with staker and withdrawer roles."
      },
      {
        "h": "/qa/crypto-soldefi-stake-program-lockup-custodian-role.html",
        "t": "The lockup custodian role",
        "d": "More detail on what the custodian can and cannot do."
      },
      {
        "h": "/qa/crypto-soldefi-stake-account-epoch-rewards-claim.html",
        "t": "Claiming stake rewards",
        "d": "How epoch rewards are added to the stake account balance."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-which-validator-delegated",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I check which validator my stake account is delegated to?",
    "shortQ": "Run solana stake-account with the stake account address; it shows the delegated vote account and the validator identity when delegated. Programmatically, fetch the account with jsonParsed encoding or call getStakeActivation, where the stake delegation names the voter pubkey. To see the validator's name and details, match that vote account in getVoteAccounts.",
    "title": "Checking a Stake Account's Delegated Validator | AutoCat",
    "desc": "Use solana stake-account or getAccountInfo jsonParsed to see which vote account a stake account is delegated to, then match it in getVoteAccounts to identify the validator.",
    "keywords": "solana stake-account delegated validator, which validator is my stake delegated to, stake account voter pubkey, getStakeActivation, getVoteAccounts",
    "lede": "A stake account delegated to a validator stores the validator's vote account address, not its display name. The CLI's <code>stake-account</code> command prints the delegation, including the vote account pubkey and stake amount, and an explorer can resolve that to a validator name. In code, parsed stake account data or getStakeActivation gives the voter pubkey you can look up in the vote accounts list.",
    "short": [
      {
        "b": "stake-account shows the delegation.",
        "t": "It prints the delegated vote account and state for the stake account."
      },
      {
        "b": "Parsed RPC data has the voter pubkey.",
        "t": "getAccountInfo jsonParsed or getStakeActivation returns the vote account the stake is assigned to."
      },
      {
        "b": "Match against getVoteAccounts.",
        "t": "getVoteAccounts lists vote accounts with validator identity, commission and credits for identification."
      }
    ],
    "blocks": [
      {
        "h": "From the CLI and RPC",
        "p": [
          "The CLI shows whether the account is active and the vote account it is delegated to. In JavaScript, getStakeActivation returns state and active amounts, while getParsedAccountInfo of the stake account includes the parsed stake delegation with the voter pubkey. getVoteAccounts lists each vote account with its node identity pubkey and commission so you can show a name or metrics."
        ],
        "code": {
          "lines": [
            "solana stake-account <STAKE_ADDRESS>",
            "// JS",
            "const info = await connection.getParsedAccountInfo(stakePubkey);",
            "console.log(info.value.data.parsed.info.stake.delegation.voter);",
            "const act = await connection.getStakeActivation(stakePubkey);",
            "const votes = await connection.getVoteAccounts();",
            "console.log(votes.current.find(v => v.votePubkey === voter));"
          ]
        }
      },
      {
        "h": "Fields to read",
        "p": [
          "The stake delegation holds the voter pubkey, the stake lamports, activation and deactivation epochs. If the account is not delegated yet, the delegation field is null. A stake account can only be delegated to one validator at a time, so checking this field answers the question unambiguously."
        ],
        "table": {
          "head": [
            "Source",
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "CLI stake-account",
              "Delegated Vote Account",
              "Vote account the stake points to"
            ],
            [
              "Parsed stake account",
              "stake.delegation.voter",
              "Vote account pubkey"
            ],
            [
              "Parsed stake account",
              "stake.delegation.stake",
              "Delegated lamports"
            ],
            [
              "getStakeActivation",
              "state, active, inactive",
              "Current activation status"
            ],
            [
              "getVoteAccounts",
              "votePubkey, nodePubkey, commission",
              "Validator details"
            ]
          ]
        }
      },
      {
        "h": "If the validator shows as delinquent or unknown",
        "p": [
          "An explorer may fail to show a name if the vote account is not indexed. If the validator is delinquent (not voting), the stake account still points to it but earns no rewards; you can deactivate and re-delegate after the cooldown. Verify the vote account actually exists on chain; a typo in the vote address can delegate to a nonexistent validator."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I see which validator my stake is delegated to?",
        "a": "Run solana stake-account on the stake address; it prints the delegated vote account, or read stake.delegation.voter from parsed account data."
      },
      {
        "q": "Can a stake account be delegated to more than one validator?",
        "a": "No. Each stake account has a single delegation to one vote account."
      },
      {
        "q": "How do I get the validator's name from the vote account?",
        "a": "Look up the vote account in getVoteAccounts to see its node identity, commission and credits, or check an explorer that indexes validator names."
      },
      {
        "q": "What if the delegation field is null?",
        "a": "The stake account is not currently delegated, for example after deactivation completed or before the first delegation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-reactivate.html",
        "t": "Re-delegating a stake account",
        "d": "Switching the vote account of an inactive stake."
      },
      {
        "h": "/qa/crypto-soldefi-validator-delinquent-stake.html",
        "t": "Delinquent validators",
        "d": "Why a validator can stop earning rewards while your stake points to it."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "Comparing vote accounts before delegating."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-vote-account-rent-cost",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "What is a Solana vote account, and who pays to run one?",
    "shortQ": "A vote account is the on-chain account where a validator records its votes and earns stake rewards, identified by a vote pubkey. The validator operator creates it, sets a commission and pays its rent-exempt deposit (a few SOL depending on account size) plus ongoing vote transaction fees, while delegators' stake earns rewards credited to it.",
    "title": "Solana Vote Account Rent and Validator Costs | AutoCat",
    "desc": "A Solana vote account stores validator votes, commission and epoch credits. The validator pays its rent-exempt deposit and vote transaction fees; delegators' stake earns rewards through it.",
    "keywords": "solana vote account rent, validator cost rent vote account, vote account deposit sol, who pays validator costs, solana vote account commission",
    "lede": "Validators on Solana are identified on chain by a vote account. Delegators point stake accounts at this vote account, and the validator sends vote transactions each slot to record its progress and earn credits. The vote account is an ordinary account with data, so it carries a rent-exempt deposit that the validator pays when creating it, and the operator pays vote transaction fees continuously.",
    "short": [
      {
        "b": "Vote account records votes.",
        "t": "It stores the validator identity, commission, votes and epoch credits, and is the address delegators stake to."
      },
      {
        "b": "Operator pays its rent.",
        "t": "The validator funds the vote account's rent-exempt deposit, which is several SOL and can grow with account size."
      },
      {
        "b": "Vote fees are ongoing.",
        "t": "The validator pays transaction fees for vote transactions every slot, often using a dedicated fee payer."
      }
    ],
    "blocks": [
      {
        "h": "What the vote account contains",
        "p": [
          "The vote account stores the node identity pubkey that signs votes, an authorized voter and withdraw authority, the commission, a history of votes and the epoch credits that determine rewards. Creating it requires the validator identity and a rent-exempt lamport deposit. Its data size can grow with vote history, and the runtime may reallocate it, requiring extra rent over time."
        ],
        "table": {
          "head": [
            "Field",
            "Purpose"
          ],
          "rows": [
            [
              "Node identity",
              "The validator's identity key that signs votes"
            ],
            [
              "Authorized voter / withdrawer",
              "Keys that vote and withdraw from the vote account"
            ],
            [
              "Commission",
              "Percentage of rewards kept by the validator (next epoch)"
            ],
            [
              "Epoch credits",
              "Accumulated credit that determines delegator rewards"
            ],
            [
              "Rent deposit",
              "Several SOL locked in the vote account, paid by operator"
            ]
          ]
        }
      },
      {
        "h": "Ongoing costs of running a validator",
        "p": [
          "Beyond rent, the operator pays vote transaction fees every slot, which can be significant over a year, plus server costs for a performant machine and possibly stake to get into the active set. Rewards drawn by the vote account are distributed to delegators minus commission; the validator's share is the commission portion plus its own stake."
        ]
      },
      {
        "h": "For delegators",
        "p": [
          "Delegators do not pay the vote account rent; the validator does. When choosing a validator, consider commission, uptime and vote credits, and whether the validator has enough stake to be in the active set. A validator with very low commission but frequent delinquency earns less than one with slightly higher commission and stable performance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays for a Solana vote account?",
        "a": "The validator operator pays the vote account's rent-exempt deposit and the ongoing vote transaction fees."
      },
      {
        "q": "How much rent does a vote account need?",
        "a": "Several SOL as a rent-exempt deposit for the vote account's data size; the exact amount depends on current rent parameters and account size."
      },
      {
        "q": "Do delegators pay any validator costs?",
        "a": "No. Delegators only pay their stake account rent and a share of rewards via the validator's commission."
      },
      {
        "q": "What is vote account commission?",
        "a": "The percentage of staking rewards the validator keeps before the rest is credited to delegators; changes take effect next epoch."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-vote-commission-change-epoch.html",
        "t": "Changing validator commission",
        "d": "When a commission change takes effect."
      },
      {
        "h": "/qa/crypto-soldefi-validator-zero-commission-trust.html",
        "t": "Zero commission validators",
        "d": "Why temporary zero commission is not always a bargain."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits per epoch",
        "d": "How vote credits drive staking rewards."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-vote-commission-change-epoch",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "When does a changed validator commission take effect?",
    "shortQ": "A validator commission change takes effect at the next epoch boundary, not immediately. The vote account stores a pending commission alongside the current one; the update instruction uses the vote account's commission authority and requires the new value to be between 0 and 100 percent.",
    "title": "Solana Validator Commission Changes Take Effect Next Epoch | AutoCat",
    "desc": "Validator commission changes on Solana apply from the next epoch boundary. The vote account keeps current and pending commission, and the commission authority signs the update instruction.",
    "keywords": "solana validator commission change epoch, vote-update-commission, commission takes effect, vote account commission authority, solana commission 0-100",
    "lede": "Commission is how much of staking rewards a validator keeps. The vote account stores the commission with an epoch number so that every validator and delegator calculates rewards for an epoch using the same value. When a validator updates its commission, the new value is stored as pending and becomes the active commission at the start of the next epoch, preventing mid-epoch surprises.",
    "short": [
      {
        "b": "Next epoch boundary.",
        "t": "A commission update applies from the start of the following epoch."
      },
      {
        "b": "Range is 0 to 100 percent.",
        "t": "The vote program rejects values outside this range."
      },
      {
        "b": "Commission authority signs.",
        "t": "The vote account's commission authority key must sign the update."
      }
    ],
    "blocks": [
      {
        "h": "Updating commission",
        "p": [
          "The CLI command vote-update-commission takes the vote account, the new percentage and the authority keypair. After the transaction, the vote account shows the current commission and the pending commission with its epoch. Rewards for the current epoch are computed with the current value; the new value applies when the epoch advances."
        ],
        "code": {
          "lines": [
            "solana vote-update-commission <VOTE_ACCOUNT> 5 <COMMISSION_AUTHORITY.json>",
            "solana vote-account <VOTE_ACCOUNT>   # shows commission and pending epoch",
            "// RPC: getVoteAccounts exposes commission per vote account"
          ]
        }
      },
      {
        "h": "Why the delay exists",
        "p": [
          "If commission could change mid-epoch, delegators could not predict their reward share and validators could race to raise fees after seeing performance. The epoch boundary gives delegators a predictable window to evaluate and move stake if a commission change is unacceptable. It also matches how stake activation and deactivation take effect at epoch boundaries."
        ],
        "table": {
          "head": [
            "Action",
            "Effect timing"
          ],
          "rows": [
            [
              "Set commission",
              "Pending until next epoch"
            ],
            [
              "Commission shown in getVoteAccounts",
              "Current commission for the running epoch"
            ],
            [
              "Delegator rewards for current epoch",
              "Use current commission"
            ],
            [
              "Delegator rewards for next epoch",
              "Use new commission"
            ]
          ]
        }
      },
      {
        "h": "What delegators should watch",
        "p": [
          "Check a validator's commission history before delegating; some validators offer zero or low commission temporarily to attract stake and raise it later. Because changes take effect at the next epoch, a delegator who notices a rise can deactivate during the current epoch, though the cooldown also lasts about an epoch. Rewards from the transition epoch follow the old commission."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a validator commission change take effect?",
        "a": "At the next epoch boundary. The new value is stored as pending in the vote account until then."
      },
      {
        "q": "Who can change the commission?",
        "a": "The vote account's commission authority, signs the vote-update-commission instruction."
      },
      {
        "q": "What commission values are valid?",
        "a": "Any integer from 0 to 100 percent; values outside that range are rejected by the vote program."
      },
      {
        "q": "Can a validator raise commission mid-epoch?",
        "a": "They can submit the update, but it only applies from the next epoch, so rewards for the current epoch use the old commission."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-validator-zero-commission-trust.html",
        "t": "Zero commission validators",
        "d": "Why low commission can be temporary bait."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits and rewards",
        "d": "How commission is applied to epoch rewards."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "Evaluating commission alongside uptime and credits."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-vote-credits-epoch-explained",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "What are vote credits and epoch credits on a Solana vote account?",
    "shortQ": "A vote credit is earned when a validator's vote transaction lands in a slot it is assigned to lead; up to one credit per slot, with timely vote credits reducing credit when a vote lands late. Epoch credits are the total credits accumulated in an epoch and are stored in the vote account. Staking rewards are distributed in proportion to stake times credits.",
    "title": "Solana Vote Credits and Epoch Credits Explained | AutoCat",
    "desc": "Vote credits measure how reliably a validator votes in its leader slots; epoch credits total them per epoch and drive staking reward distribution. Late votes earn fewer credits.",
    "keywords": "solana vote credits, epoch credits vote account, timely vote credits, validator credits rewards, solana vote account credits",
    "lede": "Solana rewards validators for participating in consensus, and participation is measured with vote credits. When a validator is the leader for a slot, it casts a vote in a vote transaction. If the vote lands in time, the validator earns a credit. The vote account records credits per epoch, and the reward calculation weights each validator's stake by its credits so a validator that misses votes earns less for itself and its delegators.",
    "short": [
      {
        "b": "One credit per timely vote.",
        "t": "A validator can earn at most one credit per assigned slot, and late votes earn reduced credits under timely vote credits."
      },
      {
        "b": "Epoch credits are stored on chain.",
        "t": "The vote account keeps a per-epoch credit total used at the epoch boundary for rewards."
      },
      {
        "b": "Credits drive rewards.",
        "t": "Rewards are distributed based on stake and credits, so reliable voting directly raises yield."
      }
    ],
    "blocks": [
      {
        "h": "How credits are earned",
        "p": [
          "Each slot has a leader. The leader's vote transaction for the slot earns one credit if it is processed within the allowed vote latency; with timely vote credits, each slot of delay reduces the credit earned, reaching zero for very late votes. Over a full epoch of 432,000 slots, a perfect validator leading every slot would earn 432,000 credits, but each validator leads only a share of slots."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Vote credit",
              "Credit for a timely vote in a leader slot, max 1 per slot"
            ],
            [
              "Vote latency",
              "Slots between the voted slot and when the vote lands; higher reduces credit"
            ],
            [
              "Epoch credits",
              "Sum of credits in an epoch, stored in the vote account"
            ],
            [
              "Missed slot",
              "No vote, no credit, lost rewards for that slot"
            ]
          ]
        }
      },
      {
        "h": "Reading credits for a validator",
        "p": [
          "getVoteAccounts returns epochCredits for each vote account as a list of triples: epoch, credits earned up to that epoch, and previous credits. Compute the credits in the latest epoch by subtracting previous from credits. Explorers show the same figures as vote credits and recent credits per epoch."
        ],
        "code": {
          "lines": [
            "const { current } = await connection.getVoteAccounts();",
            "const v = current.find(x => x.votePubkey === voteAccount);",
            "const [epoch, credits, prev] = v.epochCredits[v.epochCredits.length - 1];",
            "console.log(\"epoch\", epoch, \"credits this epoch\", credits - prev);"
          ]
        }
      },
      {
        "h": "What it means for delegators",
        "p": [
          "Compare validators by credits earned relative to slots they were assigned, not raw totals, because larger validators lead more slots and earn more credits. A validator with many missed or late votes earns less than a stable one. Credits are recalculated each epoch, so track a validator's history rather than a single epoch snapshot."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a vote credit on Solana?",
        "a": "A credit a validator earns for a timely vote in a slot it is assigned to lead, at most one per slot."
      },
      {
        "q": "What are epoch credits?",
        "a": "The accumulated vote credits for a validator in one epoch, recorded in the vote account and used to calculate staking rewards."
      },
      {
        "q": "What are timely vote credits?",
        "a": "A rule that reduces the credit earned when a vote lands later than its slot, rewarding validators that vote promptly."
      },
      {
        "q": "Do vote credits equal rewards?",
        "a": "No. Credits are a factor combined with stake to determine reward share; a high-credit validator with small stake earns less in total than a lower-credit one with huge stake."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-vote-account-rent-cost.html",
        "t": "Vote accounts and validator costs",
        "d": "What a vote account stores and who pays for it."
      },
      {
        "h": "/qa/crypto-soldefi-validator-delinquent-stake.html",
        "t": "Delinquent validators",
        "d": "What happens to rewards when a validator misses too many votes."
      },
      {
        "h": "/qa/crypto-soldefi-validator-zero-commission-trust.html",
        "t": "Zero commission validators",
        "d": "Weighing commission against credits and uptime."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-validator-delinquent-stake",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "What happens to my stake when a validator becomes delinquent?",
    "shortQ": "Your stake stays in your stake account and remains delegated to that validator, but the validator stops earning vote credits so no rewards accrue while it is delinquent. Solana does not currently slash delegated stake for downtime; you can deactivate, wait about one epoch, and re-delegate to a healthy validator.",
    "title": "Delinquent Validators: What Happens to Delegated Stake | AutoCat",
    "desc": "If a Solana validator becomes delinquent, delegated stake is not slashed but earns no rewards while the validator misses votes. Deactivate, wait an epoch and re-delegate to recover yield.",
    "keywords": "solana delinquent validator stake, validator delinquent rewards, what happens if validator stops voting, solana stake slashing, switch validator delinquent",
    "lede": "A validator becomes delinquent when it fails to vote for enough consecutive slots, usually because it crashed, lost network connectivity or fell behind the cluster. Delegators' stake is not lost and is not slashed; Solana has no stake slashing for missed votes. What delegators lose is rewards until the validator recovers, plus the roughly one-epoch cooldown if they decide to switch validators.",
    "short": [
      {
        "b": "No slashing; stake is safe.",
        "t": "Your SOL stays in your stake account and remains under your authority."
      },
      {
        "b": "No rewards while delinquent.",
        "t": "Missed votes earn no credits, so the epoch reward share drops to zero."
      },
      {
        "b": "Switching takes about an epoch.",
        "t": "Deactivate, wait for cooldown, then delegate to a new vote account."
      }
    ],
    "blocks": [
      {
        "h": "Confirming delinquency",
        "p": [
          "getVoteAccounts returns a delinquent array separate from current. Compare the validator's identity and vote pubkey, and check lastVote and credits. If your validator appears in delinquent, it is not in the active set and your stake is not earning rewards during that period."
        ],
        "code": {
          "lines": [
            "const votes = await connection.getVoteAccounts();",
            "const d = votes.delinquent.find(v => v.votePubkey === voteAccount);",
            "console.log(d ? \"delinquent\" : \"current\", d && d.lastVote);",
            "// check your stake account activation state too",
            "console.log(await connection.getStakeActivation(stakePubkey));"
          ]
        }
      },
      {
        "h": "Your options",
        "p": [
          "If the validator is likely to recover, you can wait; once it votes again and rejoins the active set, rewards resume on the same stake. If you want to move, the staker authority deactivates the stake account; after the cooldown completes (about one epoch) the account is inactive and can be delegated to a different vote account. You can also split the stake to move only part of it."
        ],
        "table": {
          "head": [
            "Action",
            "Effect on stake",
            "Time"
          ],
          "rows": [
            [
              "Wait for recovery",
              "Stays delegated, earns nothing until recovery",
              "Until validator votes again"
            ],
            [
              "Deactivate",
              "Begins cooldown, effective stake declines",
              "About one epoch"
            ],
            [
              "Re-delegate after inactive",
              "Starts warmup on new validator",
              "About one epoch, then full rewards"
            ],
            [
              "Split and move part",
              "Only moved portion goes through cooldown",
              "About one epoch for moved part"
            ]
          ]
        }
      },
      {
        "h": "Delinquency versus commission changes",
        "p": [
          "A validator may be online but change commission; that is a separate issue and takes effect next epoch. Delinquency is about missed votes and leads to zero rewards for affected epochs. For delegators who want steady yield, track both credits and downtime history before choosing where to delegate next."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is my SOL slashed if a Solana validator becomes delinquent?",
        "a": "No. Solana does not currently slash delegated stake for missed votes; your stake stays in your stake account under your authority."
      },
      {
        "q": "Do I earn rewards while my validator is delinquent?",
        "a": "No. A delinquent validator earns no vote credits, so its delegators receive no staking rewards for those epochs."
      },
      {
        "q": "How do I move my stake to another validator?",
        "a": "Deactivate the stake account as staker, wait until it is inactive after about one epoch, then delegate to another vote account."
      },
      {
        "q": "Will rewards resume automatically if the validator recovers?",
        "a": "Yes. Your stake stays delegated; once the validator votes again and rejoins the active set, rewards resume for future epochs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-reactivate.html",
        "t": "Re-delegating a stake account",
        "d": "Moving stake after the cooldown completes."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits explained",
        "d": "Why missed votes mean no rewards."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "Evaluating reliability before re-delegating."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-validator-zero-commission-trust",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "Should I choose a 0% commission validator?",
    "shortQ": "Not for commission alone. A 0% commission boosts your immediate yield, but commission changes take effect next epoch and some validators use 0% temporarily to attract stake before raising it. Prefer validators with a long record of high vote credits, stable uptime and a commission history you understand, especially if they hold enough stake to stay in the active set.",
    "title": "Solana Validator Commission: Why 0% Can Hurt Yield | AutoCat",
    "desc": "A 0% commission validator can raise rates next epoch, and low commission often comes with a small or unreliable validator. Compare commission history, vote credits and uptime before delegating.",
    "keywords": "solana 0 commission validator, validator commission risk, low commission validator solana, commission bait and switch, best validator to stake sol",
    "lede": "Commission is the share of staking rewards a validator keeps, so a 0% validator passes all rewards to delegators and looks like free money. In practice, commission is one variable among several. New or struggling validators often set 0% to attract stake and can change it at the next epoch boundary, while a validator that misses votes can earn zero rewards for everyone regardless of its commission.",
    "short": [
      {
        "b": "Commission can rise next epoch.",
        "t": "A validator can update its commission at any epoch boundary, so 0% now is not a commitment."
      },
      {
        "b": "Credits and uptime matter more.",
        "t": "Missing votes loses far more yield than a few percent commission."
      },
      {
        "b": "Small validators may be inactive.",
        "t": "A validator below the active stake threshold earns no rewards at all."
      }
    ],
    "blocks": [
      {
        "h": "How to compare validators",
        "p": [
          "Check commission history over several epochs, not just today's value. Look at vote credits per epoch, delinquency history, how much stake is delegated and whether the validator is currently in the active set. A validator with 5% commission and near-perfect credits usually beats a 0% validator with intermittent downtime."
        ],
        "table": {
          "head": [
            "Factor",
            "Why it matters"
          ],
          "rows": [
            [
              "Commission",
              "Direct percentage cut of rewards, but small compared with downtime losses"
            ],
            [
              "Vote credits",
              "Measure of reliability in leader slots"
            ],
            [
              "Delinquency history",
              "Past periods of zero rewards"
            ],
            [
              "Active stake size",
              "Below the active threshold means no rewards"
            ],
            [
              "Commission history",
              "Shows whether low commission is temporary"
            ]
          ]
        }
      },
      {
        "h": "Spotting commission changes",
        "p": [
          "The vote account exposes current and pending commission. A pending higher commission is a signal that the validator plans to raise rates at the next epoch. Delegators who want to react can deactivate during the current epoch, though the cooldown means they still miss some rewards; that is why checking history before delegating saves trouble."
        ],
        "code": {
          "lines": [
            "solana vote-account <VOTE_ACCOUNT>   # shows current commission and pending change",
            "const votes = await connection.getVoteAccounts();",
            "console.log(votes.current.find(v => v.votePubkey === voteAccount)?.commission);"
          ]
        }
      },
      {
        "h": "Reasonable strategy",
        "p": [
          "Many delegators spread stake across two or three reliable validators with sustainable commissions rather than chasing 0%. Consider a validator's stake size: very large validators can have more voting weight than is ideal for the network, while very small ones may hover at the active-set boundary. Balance yield, reliability and network health."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a 0% commission validator better for yield?",
        "a": "Only while the commission stays at 0% and the validator performs reliably; commission can rise next epoch and missed votes can wipe out the benefit."
      },
      {
        "q": "Can a validator raise its commission anytime?",
        "a": "It can submit a change anytime, but it only takes effect at the next epoch boundary."
      },
      {
        "q": "How do I see a validator's pending commission change?",
        "a": "Run solana vote-account on the vote account to see current and pending commission, or query vote account data via RPC."
      },
      {
        "q": "What matters more than commission?",
        "a": "Vote credits and uptime, because a delinquent or underperforming validator earns no credits and pays delegators nothing for those epochs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-vote-commission-change-epoch.html",
        "t": "Commission change timing",
        "d": "Why a commission rise applies only from the next epoch."
      },
      {
        "h": "/qa/crypto-soldefi-validator-delinquent-stake.html",
        "t": "Delinquent validators",
        "d": "How missed votes cost delegators more than commission."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Choosing a validator",
        "d": "A checklist for evaluating validators beyond commission."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-address-find",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "How do I find my stake accounts for a wallet?",
    "shortQ": "Run solana stakes with your wallet address to list stake accounts where it is the staker or withdrawer. Programmatically, call getProgramAccounts on the Stake program with a dataSize filter for initialized stake accounts and memcmp filters on the staker or withdrawer fields. Stake accounts are not associated token accounts, so they need this explicit lookup.",
    "title": "Finding All Stake Accounts for a Solana Wallet | AutoCat",
    "desc": "List a wallet's Solana stake accounts with solana stakes or getProgramAccounts filters on the Stake program's staker and withdrawer fields using the 200-byte stake layout.",
    "keywords": "solana find stake accounts, solana stakes wallet, getProgramAccounts stake program, list stake accounts solana, stake account memcmp filter",
    "lede": "Unlike token accounts, stake accounts are independent accounts with their own addresses and no deterministic derivation from your wallet. To see all stake accounts a wallet controls, you query the Stake program for accounts whose staker or withdrawer authority matches the wallet. The CLI command <code>solana stakes</code> does this for you; apps can do the same with getProgramAccounts and filters.",
    "short": [
      {
        "b": "Use solana stakes &lt;WALLET&gt;.",
        "t": "The CLI lists stake accounts where the wallet is staker or withdrawer with balances and states."
      },
      {
        "b": "Filter the Stake program accounts.",
        "t": "getProgramAccounts on the stake program with dataSize 200 and memcmp on the authority fields."
      },
      {
        "b": "Check both staker and withdrawer.",
        "t": "A wallet can control stake as staker only, withdrawer only or both, so run two queries."
      }
    ],
    "blocks": [
      {
        "h": "CLI listing and RPC filters",
        "p": [
          "The initialized stake account layout starts with the stake state, then meta: rent-exempt reserve, authorized staker at offset 12, withdrawer at offset 44 and lockup at offset 76. Filtering by dataSize 200 (initialized account) and memcmp at those offsets returns the accounts for a wallet. Run the query for staker and for withdrawer to catch all."
        ],
        "code": {
          "lines": [
            "solana stakes <WALLET_PUBKEY>",
            "// RPC query for accounts where wallet is staker (offset 12)",
            "const accounts = await connection.getProgramAccounts(STAKE_PROGRAM_ID, {",
            "  filters: [",
            "    { dataSize: 200 },",
            "    { memcmp: { offset: 12, bytes: wallet.toBase58() } }",
            "  ]",
            "});",
            "// repeat with offset 44 for withdrawer"
          ]
        }
      },
      {
        "h": "Reading what each account is",
        "p": [
          "For each returned account, request parsed data or decode the state: the stake account address, staker, withdrawer, lockup, delegation (voter, stake lamports, activation and deactivation epochs) and lamport balance. Some stake accounts may be uninitialized if only funded; those don't appear with the 200-byte filter, so check balances if you suspect a funded but uninitialized account."
        ],
        "table": {
          "head": [
            "Field",
            "Offset or method"
          ],
          "rows": [
            [
              "Staker",
              "memcmp offset 12"
            ],
            [
              "Withdrawer",
              "memcmp offset 44"
            ],
            [
              "Lockup",
              "Meta lockup at offset 76"
            ],
            [
              "Delegation voter and stake",
              "Parsed account data"
            ],
            [
              "Balance and state",
              "getAccountInfo and stake-account"
            ]
          ]
        }
      },
      {
        "h": "Wallets and stake accounts created for others",
        "p": [
          "If you created a stake account but set another wallet as withdrawer, it will not show in your staker query unless you are also the staker. Keep a record of stake accounts you create, because there is no on-chain registry tying stake accounts to a single owner. When rotating authorities, re-check both the staker and withdrawer queries to make sure no account is left with an old key."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list my Solana stake accounts?",
        "a": "Run solana stakes with your wallet address, or use getProgramAccounts on the Stake program with memcmp filters on the staker and withdrawer fields."
      },
      {
        "q": "Why doesn't my wallet show a stake account?",
        "a": "Your wallet may only be the staker or only the withdrawer; query both fields, and check whether the account is initialized."
      },
      {
        "q": "Are stake accounts derived from my wallet address?",
        "a": "No. Each stake account has its own keypair address; you find them by authority, not by derivation."
      },
      {
        "q": "Is there an RPC method just for stake accounts by owner?",
        "a": "Not a dedicated one; use getProgramAccounts with filters, or helpers and explorers that wrap this query."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-which-validator-delegated.html",
        "t": "Checking the delegated validator",
        "d": "Reading the vote account from a stake account you found."
      },
      {
        "h": "/qa/crypto-soldefi-stake-authorize-staker-withdrawer.html",
        "t": "Changing stake authorities",
        "d": "Why a stake account can disappear from your staker query after an authority change."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Native staking basics",
        "d": "Creating and delegating stake accounts."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-delegation-vs-delegated",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "Why does my stake account show activating vs active?",
    "shortQ": "Activating means the stake account has been delegated and its effective stake is ramping up during the warmup epoch; active means it is fully effective and earning full rewards. Deactivating shows while cooling down after a deactivation request, and inactive means it is no longer delegated and can be withdrawn or re-delegated.",
    "title": "Solana Stake Account States: Activating, Active, Deactivating | AutoCat",
    "desc": "Solana stake accounts move through inactive, activating, active and deactivating states. Activating is warmup during the current epoch; active is fully effective and earning rewards.",
    "keywords": "solana stake activating vs active, stake account state deactivating, stake warmup state, stake-account state inactive, solana stake states explained",
    "lede": "The stake program tracks each stake account's state as it moves between delegation and withdrawal. Right after you delegate, the account is activating while the warmup ramps up its effective stake. Once warmup finishes at the epoch boundary it is active. When you deactivate, it enters deactivating during the cooldown, then becomes inactive once fully removed from the validator's stake.",
    "short": [
      {
        "b": "Activating = warming up.",
        "t": "The stake is delegated but only its effective portion earns rewards during the current epoch."
      },
      {
        "b": "Active = fully effective.",
        "t": "Warmup finished; the whole delegated stake earns rewards."
      },
      {
        "b": "Inactive = ready to withdraw.",
        "t": "After cooldown, the stake is no longer delegated and can be withdrawn or re-delegated."
      }
    ],
    "blocks": [
      {
        "h": "The four states and how to read them",
        "p": [
          "solana stake-account and parsed RPC data show the state with activation and deactivation epochs. getStakeActivation returns a state string and active or inactive lamport amounts. A stake account can be activating and active at the same time in a sense: during warmup, part of its stake is effective, and once the epoch boundary passes it is fully active."
        ],
        "table": {
          "head": [
            "State",
            "Meaning",
            "Rewards"
          ],
          "rows": [
            [
              "Inactive",
              "Not delegated",
              "None"
            ],
            [
              "Activating",
              "Delegated, warming up this epoch",
              "On effective stake only"
            ],
            [
              "Active",
              "Fully effective",
              "On full delegated stake"
            ],
            [
              "Deactivating",
              "Cooling down after deactivation",
              "Declining until inactive"
            ]
          ]
        },
        "code": {
          "lines": [
            "const act = await connection.getStakeActivation(stakePubkey);",
            "console.log(act.state, act.active, act.inactive);",
            "// activating: active < delegated total; next epoch becomes active"
          ]
        }
      },
      {
        "h": "Why activating takes time",
        "p": [
          "Stake changes are applied gradually over an epoch so the validator set and voting power do not jump at once. This is the same warmup described for new delegations; activation rate is proportional to the amount of stake activating or deactivating in the epoch. Waiting for the epoch boundary is normal and not a sign of a failed delegation."
        ]
      },
      {
        "h": "When to act",
        "p": [
          "While activating you cannot withdraw; wait until the account is active if you want full rewards, or continue waiting if you later deactivate. If an account stays activating for more than one epoch, check its delegation and validator; a validator that is not in the active set or a stake below the minimum can leave the account without effective activation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does activating mean on a Solana stake account?",
        "a": "The account is delegated and going through warmup; during the current epoch only its effective stake earns rewards, becoming fully active at the next epoch boundary."
      },
      {
        "q": "What is the difference between activating and active?",
        "a": "Activating is the warmup period with partial effective stake; active means warmup is complete and the full delegated amount earns rewards."
      },
      {
        "q": "How do I check my stake account state?",
        "a": "Run solana stake-account on the address or call getStakeActivation over RPC."
      },
      {
        "q": "Why can't I withdraw while deactivating?",
        "a": "Withdrawal requires the stake account to be inactive, which happens after the roughly one-epoch cooldown completes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-warmup-activation-rate.html",
        "t": "Stake warmup and activation rate",
        "d": "How the effective stake ramps over the epoch."
      },
      {
        "h": "/qa/crypto-soldefi-stake-account-reactivate.html",
        "t": "Reactivating a deactivated account",
        "d": "Moving from inactive back to activating."
      },
      {
        "h": "/qa/crypto-soldefi-validator-delinquent-stake.html",
        "t": "Delinquent validators",
        "d": "Why an active account can still earn nothing when the validator stops voting."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-epoch-rewards-claim",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "Do I need to claim staking rewards on Solana?",
    "shortQ": "No. Epoch staking rewards are credited automatically to the stake account's lamport balance at the epoch boundary; there is no claim instruction. Active stake accounts compound rewards into the delegated stake, so rewards start earning rewards too. To spend them, deactivate the stake and withdraw after the cooldown.",
    "title": "Solana Staking Rewards: No Claim Needed | AutoCat",
    "desc": "Solana native staking rewards are added automatically to your stake account each epoch; no claim transaction is needed. They compound while active and become withdrawable after deactivation.",
    "keywords": "solana staking rewards claim, do I need to claim stake rewards solana, epoch rewards automatic, stake account rewards withdraw, solana staking compound",
    "lede": "On Solana, staking rewards are not paid into a separate rewards balance that you have to collect. At each epoch boundary the runtime calculates rewards for every stake account and adds the lamports directly to that account. If the account is active and delegated, the new lamports increase its delegated stake, which compounds rewards automatically. There is no claim button or claim instruction.",
    "short": [
      {
        "b": "Rewards are automatic.",
        "t": "Epoch rewards are added to your stake account lamports at the epoch boundary without any transaction from you."
      },
      {
        "b": "Active stake compounds.",
        "t": "Rewards on active stake increase the delegated amount, so you earn on them next epoch."
      },
      {
        "b": "Spending needs deactivation.",
        "t": "To move the SOL out, deactivate and withdraw after the cooldown; rewards are part of the account balance."
      }
    ],
    "blocks": [
      {
        "h": "Where to see rewards",
        "p": [
          "Compare your stake account balance across epochs with solana stake-account or an explorer; the balance grows by the rewards. getStakeActivation shows active stake lamports. The epoch rewards calculation uses the account's effective stake times credits. If rewards appear as zero for an epoch, check for delinquency, activating state or an inactive account."
        ],
        "code": {
          "lines": [
            "solana stake-account <STAKE_ADDRESS>   # balance and delegated stake grow each epoch",
            "// RPC",
            "const bal = await connection.getBalance(stakePubkey);",
            "const act = await connection.getStakeActivation(stakePubkey);"
          ]
        }
      },
      {
        "h": "Withdrawing rewards or all stake",
        "p": [
          "To take SOL out, the withdrawer deactivates if the account is still active, waits until it is inactive after the cooldown, and then withdraws to a wallet. Withdrawal instructions cannot take the delegated stake while the account is active; the account must be inactive or you must leave the delegated portion intact and withdraw only available lamports as the program allows."
        ],
        "table": {
          "head": [
            "Goal",
            "Action"
          ],
          "rows": [
            [
              "Keep compounding",
              "Do nothing; active stake compounds automatically"
            ],
            [
              "Move to another validator",
              "Deactivate, wait an epoch, delegate to new validator"
            ],
            [
              "Cash out SOL",
              "Deactivate, wait an epoch, withdraw as withdrawer"
            ],
            [
              "See rewards",
              "Check balance growth per epoch on the stake account"
            ]
          ]
        }
      },
      {
        "h": "Liquid staking difference",
        "p": [
          "Native stake rewards compound inside the stake account. Liquid staking tokens embed rewards in the token's exchange rate instead; there is nothing to claim there either. Some centralized staking services show a pending rewards figure that they claim on your behalf, but native Solana staking does not work that way."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to claim staking rewards on Solana?",
        "a": "No. Epoch rewards are added automatically to the stake account's lamport balance; no claim transaction exists for native staking."
      },
      {
        "q": "Do staking rewards compound on Solana?",
        "a": "Yes, while the stake account is active and delegated, added reward lamports increase the delegated stake and earn rewards in later epochs."
      },
      {
        "q": "How do I withdraw my rewards?",
        "a": "Deactivate the stake account as staker, wait for the cooldown to make it inactive, then withdraw the full balance as withdrawer."
      },
      {
        "q": "Why did I not receive rewards for an epoch?",
        "a": "The stake may have been activating, the validator delinquent or the account inactive; check getStakeActivation and your validator's status."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-delegation-vs-delegated.html",
        "t": "Stake account states",
        "d": "Why activating or delinquent stake can show zero rewards."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "Staking rewards payout",
        "d": "How the epoch reward calculation and payout work."
      },
      {
        "h": "/qa/crypto-soldefi-validator-delinquent-stake.html",
        "t": "Delinquent validators",
        "d": "A common reason rewards stop on an active account."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-vote-account-withdraw-authority",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "Who controls a validator's vote account and rewards?",
    "shortQ": "A vote account has several authorities: the node identity signs votes, the authorized voter can cast votes and update vote state including commission, and the withdraw authority withdraws lamports and rewards from the vote account. Validators should keep these keys separate and put the withdraw authority in cold storage or a multisig.",
    "title": "Vote Account Authorities and Validator Rewards | AutoCat",
    "desc": "A Solana vote account is controlled by the node identity, authorized voter and withdraw authority. Rewards accumulate in the vote account and the withdraw authority can withdraw them.",
    "keywords": "solana vote account withdraw authority, vote account authorities, validator reward withdrawal, vote account commission authority, vote account authorized voter",
    "lede": "A validator's vote account holds its vote history, commission and accumulated rewards. Control is split among keys: the identity key signs vote transactions, the authorized voter manages voting state and commission, and the withdraw authority moves lamports out of the vote account. Understanding who holds each key is essential for validators and for delegators assessing a validator's security.",
    "short": [
      {
        "b": "Identity signs votes.",
        "t": "The node identity key signs vote transactions from the validator."
      },
      {
        "b": "Authorized voter manages vote state.",
        "t": "It votes and can update commission and vote account settings."
      },
      {
        "b": "Withdraw authority takes rewards out.",
        "t": "Lamports in the vote account can be withdrawn only by the withdraw authority."
      }
    ],
    "blocks": [
      {
        "h": "The three roles",
        "p": [
          "Vote transactions are signed by the node identity that the vote account points to. The authorized voter is a separate key allowed to vote and update commission and other vote state; it can be rotated. The authorized withdrawer is the key that can withdraw lamports from the vote account and change authorities."
        ],
        "table": {
          "head": [
            "Authority",
            "Can do",
            "Operational value"
          ],
          "rows": [
            [
              "Node identity",
              "Sign votes for the validator",
              "Online hot key on the validator server"
            ],
            [
              "Authorized voter",
              "Vote, update commission and vote state",
              "Can be kept offline or rotated"
            ],
            [
              "Withdraw authority",
              "Withdraw rewards and lamports, change authorities",
              "Cold storage or multisig"
            ]
          ]
        }
      },
      {
        "h": "Where rewards go",
        "p": [
          "Staking rewards from the stake delegated to the validator accrue in the vote account, with the decimal part required to be withdrawn. The withdraw authority moves them to a wallet periodically. If the withdraw authority key is lost, accumulated rewards and the rent deposit can be stuck, so back it up securely."
        ]
      },
      {
        "h": "Security practices",
        "p": [
          "Keep the withdraw authority offline; the validator server only needs the identity and voter keys. Rotate the authorized voter if you suspect exposure, and use a multisig or program-controlled authority for the withdrawer on large validators. When delegating, look at who runs a validator and whether its commission authority could suddenly raise fees; the commission change delay gives you an epoch to react."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can withdraw rewards from a Solana vote account?",
        "a": "Only the authorized withdrawer of the vote account can withdraw lamports and accumulated rewards."
      },
      {
        "q": "Can the node identity key withdraw vote account funds?",
        "a": "No. The identity signs votes; withdrawals require the withdraw authority."
      },
      {
        "q": "Who can change validator commission?",
        "a": "The vote account's authorized voter (or commission authority) signs the update, effective at the next epoch."
      },
      {
        "q": "Should the withdraw authority be stored on the validator server?",
        "a": "No. Keep it offline or in a multisig; the server only needs the identity and voter keys to run."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-vote-commission-change-epoch.html",
        "t": "Commission change timing",
        "d": "Which authority updates commission and when it applies."
      },
      {
        "h": "/qa/crypto-soldefi-vote-account-rent-cost.html",
        "t": "Vote account rent and costs",
        "d": "What the vote account holds and who pays for it."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits",
        "d": "How vote activity translates into staking rewards."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-program-lockup-custodian-role",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "What can a lockup custodian do on a Solana stake account?",
    "shortQ": "The lockup custodian can change or remove the lockup and can co-sign a withdrawal while the lockup is active. It cannot delegate, deactivate, split or unilaterally withdraw; withdrawals also need the withdrawer. If the custodian key is lost, a locked stake account cannot be withdrawn early unless the lockup expires.",
    "title": "Stake Lockup Custodian: Powers and Limits | AutoCat",
    "desc": "A Solana stake account lockup custodian can modify the lockup and must co-sign withdrawals while locked. It cannot withdraw alone or manage delegation; those need the withdrawer and staker.",
    "keywords": "solana stake lockup custodian powers, lockup custodian can withdraw, stake lockup custodian role, custodian lockup change, stake account custodian key",
    "lede": "The lockup custodian is a special role on a Solana stake account that manages the time lock. A lockup consists of an epoch, a unix timestamp and a custodian address. While the lockup is active, withdrawals need the withdrawer and the custodian, and the custodian can modify the lockup settings. The role is designed for escrow or vesting arrangements, not as a second owner of the funds.",
    "short": [
      {
        "b": "Custodian manages the lockup.",
        "t": "It can change the lockup epoch, timestamp and custodian address."
      },
      {
        "b": "Co-signs early withdrawals.",
        "t": "While locked, a withdrawal needs both the withdrawer and the custodian."
      },
      {
        "b": "Cannot act alone.",
        "t": "It cannot delegate, deactivate or withdraw funds by itself."
      }
    ],
    "blocks": [
      {
        "h": "What the custodian can and cannot do",
        "p": [
          "Custodian instructions are set-lockup variants signed by the custodian. Delegation and deactivation remain with the staker; withdrawals remain with the withdrawer with the custodian as a co-signer during the lockup. After the lockup epoch and timestamp have passed, the custodian is no longer needed for withdrawal and the withdrawer can withdraw alone."
        ],
        "table": {
          "head": [
            "Action",
            "Required signer"
          ],
          "rows": [
            [
              "Change lockup while locked",
              "Custodian"
            ],
            [
              "Withdraw while locked",
              "Withdrawer and custodian"
            ],
            [
              "Withdraw after lockup expires",
              "Withdrawer only"
            ],
            [
              "Delegate or deactivate",
              "Staker"
            ],
            [
              "Change withdrawer",
              "Withdrawer"
            ]
          ]
        }
      },
      {
        "h": "Why the role exists",
        "p": [
          "Lockups are used for vesting, team commitments and escrow. The custodian ensures that neither party can move the funds early without agreement: the withdrawer controls the funds, but while the lockup is active the custodian must also agree. When the lockup expires, the time constraint disappears and the custodian's blocking power fades."
        ]
      },
      {
        "h": "Managing custodian keys",
        "p": [
          "If the custodian key is lost before the lockup expires, the stake stays locked until the lockup time passes, even if the withdrawer is available. Projects should store the custodian key with the same care as a multisig signer and consider using a key they can recover. Setting the custodian to the withdrawer effectively removes the separation and should be done only intentionally."
        ]
      }
    ],
    "faq": [
      {
        "q": "What can a Solana stake lockup custodian do?",
        "a": "It can change or remove the lockup and must co-sign withdrawals while the lockup is active."
      },
      {
        "q": "Can the custodian withdraw the stake alone?",
        "a": "No. Withdrawals always require the withdrawer, and while locked the custodian must also sign."
      },
      {
        "q": "Can the custodian delegate or deactivate stake?",
        "a": "No. Delegation and deactivation are controlled by the staker authority."
      },
      {
        "q": "What happens if the custodian key is lost?",
        "a": "The stake cannot be withdrawn early; it stays locked until the lockup epoch and timestamp have both passed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-lockup-set-change.html",
        "t": "Setting and changing a lockup",
        "d": "The lockup epoch, timestamp and custodian fields."
      },
      {
        "h": "/qa/crypto-soldefi-stake-authorize-staker-withdrawer.html",
        "t": "Staker and withdrawer authorities",
        "d": "How the custodian fits alongside the other two roles."
      },
      {
        "h": "/qa/solana-native-staking-choose-validator.html",
        "t": "Native staking overview",
        "d": "The broader staking flow and reward mechanics."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-stake-account-split-while-active",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Native Staking",
    "question": "Why does splitting an active stake account fail?",
    "shortQ": "Common reasons are leaving either account below the 1 SOL minimum delegation or below its rent-exempt reserve, signing with an authority that is not the staker, passing an already existing destination account, or trying to split a stake account whose state does not support it at that moment (for example mid-activation). Check amounts, signer and destination keypair first.",
    "title": "Splitting an Active Stake Account: Why It Fails | AutoCat",
    "desc": "Splitting an active Solana stake account fails when a resulting account falls below the 1 SOL delegation minimum or rent reserve, the signer is not the staker, or the destination keypair is invalid.",
    "keywords": "solana split active stake fails, split-stake error, stake split minimum 1 sol, split stake insufficient funds, cannot split stake account",
    "lede": "Splitting an active stake account is allowed and is how you move part of a delegation to another validator, but several checks can cause the instruction to fail. The most frequent are numerical: both resulting accounts must keep at least the 1 SOL minimum delegation and the source must retain its rent-exempt reserve. Others are authority and account mistakes that are easy to fix once you know where to look.",
    "short": [
      {
        "b": "Respect the 1 SOL minimum.",
        "t": "If either the remainder or the new account would fall below 1 SOL of stake, the split is rejected."
      },
      {
        "b": "Leave the rent reserve.",
        "t": "The source account must keep its rent-exempt lamports in addition to any delegated amount."
      },
      {
        "b": "Staker signs; destination is new.",
        "t": "Only the staker authority can split, and the destination must be a new keypair account."
      }
    ],
    "blocks": [
      {
        "h": "Checking the numbers",
        "p": [
          "Take the source stake account balance, subtract the rent-exempt reserve and subtract the lamports you want to move. The remaining delegated amount must be at least 1 SOL, and the new account's amount must also be at least 1 SOL if it will be delegated. Remember rewards and rent make the balance slightly different from the delegated stake shown."
        ],
        "table": {
          "head": [
            "Failure",
            "Fix"
          ],
          "rows": [
            [
              "Remainder or new stake below 1 SOL",
              "Split a smaller amount or add SOL first"
            ],
            [
              "Insufficient lamports for rent",
              "Keep the rent-exempt reserve in the source"
            ],
            [
              "Wrong signer",
              "Sign with the stake account's staker authority"
            ],
            [
              "Destination already exists",
              "Generate a fresh keypair for the new stake account"
            ],
            [
              "State error while activating or deactivating",
              "Wait until the account reaches a stable state, then split"
            ]
          ]
        }
      },
      {
        "h": "State-related failures",
        "p": [
          "The stake program has specific state transitions for split. Accounts in the middle of activation or deactivation can hit state errors depending on the exact state and the split amounts. If a split fails with a state error, check stake-account for the current state; waiting until the account is fully active or inactive usually resolves it. A lockup does not block splitting, but it carries over to the new account."
        ],
        "code": {
          "lines": [
            "solana stake-account <SOURCE_STAKE>    # note state, rent reserve, delegated stake",
            "solana-keygen new -o new-stake.json",
            "solana split-stake <SOURCE_STAKE> new-stake.json 1500000000"
          ]
        }
      },
      {
        "h": "Splitting the right way for switching validators",
        "p": [
          "If only part of your stake should move, split first while the source is active so both accounts stay delegated to the current validator, then deactivate the new account and re-delegate it after the cooldown. Deactivating the whole account and splitting after is also possible but delays the whole amount. Either way, verify both accounts with stake-account after each step."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I split an active Solana stake account?",
        "a": "Yes, if both resulting accounts keep at least 1 SOL of stake and the source retains its rent-exempt reserve, and the staker authority signs."
      },
      {
        "q": "Why does my split-stake fail with insufficient funds?",
        "a": "The requested lamports plus the required rent reserve exceed the source balance, or would leave one account below the 1 SOL minimum."
      },
      {
        "q": "Does a lockup prevent splitting?",
        "a": "No. The lockup is copied to the new stake account rather than blocking the split."
      },
      {
        "q": "Why does the split fail with a state error?",
        "a": "The account may be mid-activation or mid-deactivation; wait until it settles to active or inactive and try again."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-account-split.html",
        "t": "How splitting a stake account works",
        "d": "The normal split flow and the new keypair requirement."
      },
      {
        "h": "/qa/crypto-soldefi-stake-minimum-1-sol.html",
        "t": "The 1 SOL delegation minimum",
        "d": "Why a split cannot leave dust in either account."
      },
      {
        "h": "/qa/crypto-soldefi-stake-delegation-vs-delegated.html",
        "t": "Stake account states",
        "d": "Which states allow a split without state errors."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-validator-warmup-epoch-schedule",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Validators",
    "question": "Why does the first epoch of a new validator earn less?",
    "shortQ": "New stake delegated to a new validator goes through warmup, so its effective stake is below the delegated amount during the first epoch. A new validator also needs enough stake to enter the active validator set; until it is in the active set with enough warm stake, its credits and rewards are low or zero. Full earnings begin after warmup and once the validator is active.",
    "title": "New Solana Validators and Epoch Warmup | AutoCat",
    "desc": "A new Solana validator earns less in its first epochs because delegated stake warms up over an epoch and the validator must cross the active stake threshold before earning full credits.",
    "keywords": "new solana validator first epoch rewards, validator warmup, active stake threshold solana, new validator low credits, stake activating new validator",
    "lede": "Starting a validator means asking delegators to stake to a new vote account. Two effects reduce early earnings. Delegated stake warms up over about one epoch, so effective stake is only part of the delegated amount at first. And the validator must hold enough stake to be in the active set; below the threshold it does not produce blocks or earn full credits, so rewards stay small even after stake is delegated.",
    "short": [
      {
        "b": "Stake warms up over an epoch.",
        "t": "Effective stake ramps up during the first epoch after delegations arrive."
      },
      {
        "b": "Active set threshold applies.",
        "t": "A validator needs enough stake to be selected for leader slots and earn credits."
      },
      {
        "b": "Full rewards come after both.",
        "t": "After warmup and active status, credits and rewards reach normal levels."
      }
    ],
    "blocks": [
      {
        "h": "How a new validator starts earning",
        "p": [
          "The validator creates its identity, vote account and a stake account, then delegates. Early on, its activating stake may not yet reach the active validator set, so the leader schedule may not give it slots. As delegations accumulate and the next epoch begins, stake becomes active and the validator joins current vote accounts and starts earning credits."
        ],
        "table": {
          "head": [
            "Phase",
            "What happens",
            "Rewards"
          ],
          "rows": [
            [
              "Setup epoch",
              "Stake activating, validator may not be active yet",
              "Low or zero"
            ],
            [
              "Next epoch",
              "Stake active, validator enters active set",
              "Rewards ramp up"
            ],
            [
              "Steady state",
              "Full stake active and voting",
              "Full credits and rewards"
            ]
          ]
        }
      },
      {
        "h": "What delegators should expect",
        "p": [
          "Delegating to a brand-new validator has early opportunity cost from warmup and the risk that it stays below the active threshold. Some validators bootstrap with their own stake to cross the threshold. Check getVoteAccounts to see whether the vote account is in current or delinquent and how many credits it earned, and compare its stake to the active set."
        ],
        "code": {
          "lines": [
            "solana vote-account <VOTE_ACCOUNT>",
            "const votes = await connection.getVoteAccounts();",
            "console.log(votes.current.some(v => v.votePubkey === voteAccount) ? \"active\" : \"not in active set\");"
          ]
        }
      },
      {
        "h": "Improving early performance",
        "p": [
          "Validators typically bring enough of their own stake to exceed the threshold, tune their hardware and vote timing for timely vote credits, and ask friendly delegators to seed stake before launch. Setting a low launch commission is common, but delegates should remember commission can change at the next epoch. Monitor credits each epoch and adjust operations if the validator is missing leader slots."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a new Solana validator earn little at first?",
        "a": "Delegated stake warms up over about one epoch, and the validator must have enough stake to be in the active set before it earns full vote credits."
      },
      {
        "q": "How long until a new validator is fully active?",
        "a": "Usually after the first full epoch once its stake passes warmup and enters the active stake threshold."
      },
      {
        "q": "What happens if the validator stays below the active threshold?",
        "a": "It does not get leader slots or earn credits, so delegators receive little or no rewards until enough stake is delegated."
      },
      {
        "q": "How can delegators check a new validator's progress?",
        "a": "Look at getVoteAccounts: whether the vote account is in current, its stake and its epoch credits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-stake-warmup-activation-rate.html",
        "t": "Stake warmup",
        "d": "How delegated stake becomes effective over the epoch."
      },
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "Vote credits",
        "d": "How leader participation becomes credits and rewards."
      },
      {
        "h": "/qa/crypto-soldefi-vote-commission-change-epoch.html",
        "t": "Commission changes",
        "d": "How a new validator's launch commission can change next epoch."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-kamino-lend-health-liquidation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Kamino",
    "question": "How does Kamino Lend calculate liquidation threshold and health?",
    "shortQ": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of collateral value times each asset's liquidation threshold, and the position is unhealthy when borrowed value exceeds it. Health is usually shown as liquidation threshold value divided by borrowed value; below 1 a liquidator can repay debt and seize collateral with a bonus.",
    "title": "Kamino Lend: Liquidation Threshold and Health | AutoCat",
    "desc": "Kamino Lend computes health from collateral value times liquidation thresholds versus borrowed value. Positions below health 1 can be liquidated, with a close factor and liquidation bonus.",
    "keywords": "kamino lend liquidation threshold, kamino health factor, kamino liquidation bonus, kamino ltv health, kamino lending liquidated",
    "lede": "Lending protocols on Solana lend against collateral with more collateral value than debt. Kamino Lend lets each collateral asset carry its own loan-to-value for borrowing and a higher liquidation threshold for safety. Your position's health compares the liquidation value of your collateral with what you borrowed. When oracle prices move and borrowed value rises above the liquidation threshold, the position becomes liquidatable.",
    "short": [
      {
        "b": "Threshold is weighted per asset.",
        "t": "Each collateral has a liquidation threshold; the position's threshold value sums collateral value times that percentage."
      },
      {
        "b": "Health below 1 is liquidatable.",
        "t": "When debt exceeds the liquidation threshold value, liquidators can repay debt and take collateral with a bonus."
      },
      {
        "b": "Oracle prices drive it.",
        "t": "Price drops in collateral or rises in borrow asset reduce health quickly; keep a buffer above 1."
      }
    ],
    "blocks": [
      {
        "h": "The health calculation",
        "p": [
          "For each collateral asset, take the deposited amount times its oracle price times its liquidation threshold. Sum those across assets to get the liquidation value. Divide that by the value of outstanding borrows (amount times price) to get the health factor. A health above 1 is safe; at or below 1 the position can be liquidated. Borrow limits use a lower loan-to-value, so you can borrow only up to the LTV value, leaving a buffer before liquidation."
        ],
        "table": {
          "head": [
            "Term",
            "Formula or meaning"
          ],
          "rows": [
            [
              "Collateral value",
              "Amount × oracle price"
            ],
            [
              "Liquidation value",
              "Σ collateral value × liquidation threshold"
            ],
            [
              "Borrow value",
              "Σ borrowed amount × price"
            ],
            [
              "Health factor",
              "Liquidation value / borrow value"
            ],
            [
              "Loan-to-value (LTV)",
              "Maximum borrow fraction when opening the position, below the liquidation threshold"
            ]
          ]
        }
      },
      {
        "h": "What liquidation does",
        "p": [
          "A liquidator repays part of the unhealthy debt and receives collateral plus a liquidation bonus taken from the position. The close factor limits how much can be repaid in one liquidation, so large positions may need several rounds. Kamino keeps a portion of the liquidation bonus as a protocol fee depending on the reserve settings. You keep any remaining collateral and debt after liquidation."
        ]
      },
      {
        "h": "Staying safe",
        "p": [
          "Keep health well above 1, especially with volatile collateral or high utilization borrow assets. Watch oracle price exposure: thin liquidity or a depeg in collateral can drop health fast. Adding collateral or repaying debt raises health. Leveraged looping strategies have health close to 1 by design and need active monitoring or automation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is health calculated on Kamino Lend?",
        "a": "Health is the sum of collateral value multiplied by each asset's liquidation threshold divided by the value of outstanding borrows; below 1 the position is liquidatable."
      },
      {
        "q": "What is the liquidation threshold on Kamino?",
        "a": "The percentage of each collateral's value that can be liquidated; it varies by asset and is higher than the asset's borrow LTV."
      },
      {
        "q": "What happens when my Kamino position is liquidated?",
        "a": "A liquidator repays part of your debt and takes collateral plus a bonus, limited by the close factor; any remaining collateral and debt stay in your account."
      },
      {
        "q": "How do I raise my health factor?",
        "a": "Add more collateral, choose less volatile collateral, or repay borrowed assets to reduce the debt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-ktoken-exchange-rate.html",
        "t": "Kamino kToken exchange rate",
        "d": "How supplied collateral is valued through the kToken exchange rate."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "Kamino Multiply fees",
        "d": "Costs of leveraged positions that run close to the liquidation threshold."
      },
      {
        "h": "/qa/solana-kamino-multiply-leverage-liquidation.html",
        "t": "Leverage and liquidation on Kamino",
        "d": "Why leveraged Kamino Multiply positions sit close to liquidation."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-kamino-ktoken-exchange-rate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Kamino",
    "question": "What is a Kamino kToken, and why does its exchange rate rise?",
    "shortQ": "A kToken is the receipt token you receive when you supply an asset to Kamino Lend. Its exchange rate is the total liquidity in the reserve divided by the kToken supply; as borrowers pay interest and fees, the reserve grows while kToken supply stays steady, so each kToken is worth more of the underlying asset over time.",
    "title": "Kamino kToken Exchange Rate Explained | AutoCat",
    "desc": "Kamino kTokens represent supplied liquidity; their exchange rate rises as borrower interest and fees increase the reserve. Token value equals kToken balance times exchange rate times asset price.",
    "keywords": "kamino ktoken exchange rate, kamino ktoken value, kamino lend receipt token, kamino supply interest accrual, kamino ktoken redeem",
    "lede": "When you deposit into Kamino Lend, you do not keep a per-account balance that grows by itself. Instead you receive kTokens, a receipt token whose amount stays fixed unless you mint or redeem. The value of one kToken rises over time because the exchange rate equals total reserve liquidity divided by the kToken supply. Interest and fees paid by borrowers increase that liquidity, so each kToken redeems for more of the underlying asset.",
    "short": [
      {
        "b": "kToken is a supply receipt.",
        "t": "Depositing mints kTokens; redeeming burns them back for the underlying plus accrued interest."
      },
      {
        "b": "Exchange rate rises with interest.",
        "t": "Borrower interest and fees grow the reserve, increasing the underlying value of each kToken."
      },
      {
        "b": "Value uses the exchange rate.",
        "t": "Your position value is your kToken amount times the exchange rate times the asset price."
      }
    ],
    "blocks": [
      {
        "h": "How the exchange rate works",
        "p": [
          "At the start of a reserve, one kToken equals one unit of the underlying. As time passes and interest accrues, the reserve's total liquidity increases without new kTokens being minted for that interest, so the exchange rate drifts upward. A display showing your supplied balance should multiply your kToken balance by the exchange rate rather than show the raw kToken amount."
        ],
        "table": {
          "head": [
            "Quantity",
            "Meaning"
          ],
          "rows": [
            [
              "kToken balance",
              "Fixed number of receipt tokens in your wallet"
            ],
            [
              "Total liquidity",
              "Underlying assets held in the reserve including borrowed amounts"
            ],
            [
              "kToken supply",
              "Total kTokens minted for the reserve"
            ],
            [
              "Exchange rate",
              "Total liquidity divided by kToken supply"
            ],
            [
              "Supplied value",
              "kToken balance × exchange rate × asset price"
            ]
          ]
        },
        "code": {
          "lines": [
            "// position value in underlying units",
            "const minted = Number(kTokenBalance) / 10 ** kTokenDecimals;",
            "const supplied = minted * exchangeRate;",
            "const valueUsd = supplied * assetPriceUsd;"
          ]
        }
      },
      {
        "h": "Redeeming and collateral use",
        "p": [
          "Redeeming kTokens returns the underlying plus accrued interest, minus any withdrawal fee or liquidity constraints if the reserve is highly utilized. kTokens can also serve as collateral in Kamino Multiply or be held directly. Because their exchange rate only rises with interest and fees, kTokens are not pegged one to one forever; wallets that treat them as a 1:1 stable value misprice them."
        ]
      },
      {
        "h": "Why the exchange rate can stay flat or drop",
        "p": [
          "If a reserve has bad debt from a liquidation shortfall or if parameters allow a loss to be socialized, the exchange rate can decrease. Withdrawals also reduce total liquidity, though they burn proportional kTokens and leave the ratio unchanged. High utilization with little liquidity can make redemption temporarily difficult even if the paper exchange rate is unchanged."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Kamino kToken?",
        "a": "A receipt token minted when you supply liquidity to a Kamino Lend reserve; it represents your share of the reserve and accrues interest through its exchange rate."
      },
      {
        "q": "Why does the kToken exchange rate increase?",
        "a": "Borrowers pay interest and fees into the reserve while the kToken supply stays the same, so total liquidity per kToken rises."
      },
      {
        "q": "Does one kToken always equal one token?",
        "a": "No. It starts near one to one but rises as interest accrues; value it using the current exchange rate rather than assuming 1:1."
      },
      {
        "q": "Can the kToken exchange rate decrease?",
        "a": "It can if a reserve experiences a loss such as bad debt; normal withdrawals burn proportional kTokens and do not change the rate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "Kamino health and liquidation",
        "d": "How kToken collateral is valued in the health calculation."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "Kamino Multiply fees",
        "d": "Using kTokens as collateral in leveraged positions."
      },
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Token decimals and UI amounts",
        "d": "Converting raw kToken balances to UI amounts."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-kamino-multiply-fees",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Kamino",
    "question": "What fees does Kamino Multiply charge on a leveraged position?",
    "shortQ": "Kamino Multiply builds leverage by looping supply and borrow through flash loans, so costs include the flash loan fee, DEX swap fees and slippage on each loop where one asset is swapped for another, and the borrow interest rate on the leveraged debt. The borrow rate is the ongoing cost and scales with leverage; flash loan and swap fees are paid up front.",
    "title": "Kamino Multiply Fees: Swap, Flashloan and Interest | AutoCat",
    "desc": "Kamino Multiply costs include a flash loan fee per loop, DEX swap fees and slippage when looping across assets, and ongoing borrow interest that grows with leverage. Compare leverage cost to APY.",
    "keywords": "kamino multiply fees, kamino leveraged staking cost, multiply borrow interest, kamino flashloan fee, kamino looping apy fees",
    "lede": "Kamino Multiply creates a leveraged position, typically a liquid staking token looped against SOL borrowing. Each loop borrows, swaps if needed and supplies again, using a flash loan so the user only needs initial capital. That design adds explicit fees on entry and an ongoing interest cost on the debt. Whether the strategy is profitable depends on the supply yield times leverage versus the borrow rate and the one-time fees.",
    "short": [
      {
        "b": "Flash loan fee on each loop.",
        "t": "Each leverage loop uses a flash loan or atomic sequence that charges a small fee."
      },
      {
        "b": "Swap fees and slippage.",
        "t": "Looping between two assets pays DEX fees and price impact on every swap."
      },
      {
        "b": "Borrow interest is ongoing.",
        "t": "You pay borrow APY on the debt, which grows with leverage and can flip the position negative."
      }
    ],
    "blocks": [
      {
        "h": "Breaking down the costs",
        "p": [
          "Entry costs are paid once when you open or adjust leverage: the flash loan fee, the swap spread on the DEX route, and slippage if the route is thin. Ongoing cost is the borrow interest accrued on the debt, which is subtracted from the supply yield of the collateral. Multiply interfaces usually show a net APY that already estimates these ongoing costs."
        ],
        "table": {
          "head": [
            "Cost",
            "When",
            "Scales with leverage?"
          ],
          "rows": [
            [
              "Flash loan fee",
              "Opening or adding leverage",
              "Yes, per loop"
            ],
            [
              "Swap fee and slippage",
              "Per swap between assets",
              "Yes, each loop swaps more"
            ],
            [
              "Borrow interest",
              "Ongoing every slot",
              "Yes, debt grows with leverage"
            ],
            [
              "Liquidation penalty",
              "If health falls below 1",
              "Yes, larger positions lose more"
            ]
          ]
        }
      },
      {
        "h": "When Multiply is worth it",
        "p": [
          "If the collateral's supply APY is 8% and the borrow APY is 3%, the spread is positive and leverage multiplies it; entry fees take a bite that must be recovered over time. If the borrow rate spikes during high utilization or the collateral yield falls, the spread can turn negative and the position loses value each epoch while liquidation risk rises. Check both rates and the liquidation threshold before choosing a leverage level."
        ]
      },
      {
        "h": "Practical advice",
        "p": [
          "Start with low leverage so health has a wide buffer. Use the multiply interface's simulation or preview to see the entry fees and expected net APY before signing. Monitor borrow utilization on the pool; utilization spikes often happen in volatile markets when people rush to exit. Unwinding also pays swap fees and slippage, so include exit costs in your planning."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees does Kamino Multiply charge?",
        "a": "A flash loan fee, DEX swap fees and slippage on each loop, and ongoing borrow interest on the leveraged debt."
      },
      {
        "q": "How does leverage affect fees?",
        "a": "Higher leverage means more loops and a larger debt, so both entry swap and flash loan costs and ongoing borrow interest increase."
      },
      {
        "q": "When does the strategy lose money?",
        "a": "When the borrow APY exceeds the supply yield earned on collateral, or when entry and exit fees are not recovered in time, or upon liquidation."
      },
      {
        "q": "Does Kamino Multiply show net APY?",
        "a": "Yes, the interface typically estimates supply APY times leverage minus borrow interest and shows an expected net APY after ongoing costs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "Kamino liquidation threshold and health",
        "d": "Why leveraged positions sit close to the liquidation boundary."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "Solana flash loan fees",
        "d": "The fee that atomic leverage loops pay."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-ktoken-exchange-rate.html",
        "t": "kToken exchange rate",
        "d": "How the supplied collateral accrues the yield being leveraged."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-kamino-flash-loan-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · DeFi",
    "question": "How do Solana flash loans work and what fee do they charge?",
    "shortQ": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if repayment fails, the whole transaction reverts. Lending protocols such as Kamino, MarginFi and others expose a flash loan instruction with a small fee in basis points set by the protocol, and the borrower can use the funds for arbitrary instructions in between.",
    "title": "Solana Flash Loans: Fee and Repayment in One Tx | AutoCat",
    "desc": "Solana flash loans borrow and repay within one transaction with a protocol fee in basis points. The transaction reverts atomically if repayment of principal plus fee fails.",
    "keywords": "solana flash loan, kamino flash loan fee, flash loan solana how it works, marginfi flash loan, atomic flash loan repayment",
    "lede": "Flash loans let you borrow a large amount with no collateral because the loan must be repaid in the same transaction. On Solana this is a program instruction: the lending program transfers tokens to your program or account, calls back into your instruction with a borrower account, and at the end checks that it received back the principal plus a fee. If the check fails, the entire transaction is rolled back, so the lender is never exposed.",
    "short": [
      {
        "b": "Same-transaction repayment.",
        "t": "Borrowed tokens must be returned plus fee before the transaction ends."
      },
      {
        "b": "Atomic revert.",
        "t": "If repayment is short, the whole transaction fails and no state change persists."
      },
      {
        "b": "Small protocol fee.",
        "t": "Lenders charge a fee in basis points set per reserve or protocol; the fee goes to the liquidity pool."
      }
    ],
    "blocks": [
      {
        "h": "The instruction pattern",
        "p": [
          "A flash loan instruction names the reserve, the destination account, the amount and a borrower account that the lending program will invoke via a callback instruction. In that callback your program uses the funds and then repays the reserve with the fee. The lending program verifies its balance after the callback before completing. Flash loans are used for arbitrage, collateral swaps and leverage loops."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "1. Borrow",
              "Lending program sends tokens from the reserve to the borrower"
            ],
            [
              "2. Use",
              "Callback instruction executes swaps, repayments or other actions"
            ],
            [
              "3. Repay",
              "Borrower transfers principal plus fee back to the reserve"
            ],
            [
              "4. Check",
              "Program verifies repayment; failure reverts the whole transaction"
            ]
          ]
        },
        "code": {
          "lines": [
            "// ixn pattern (pseudo)",
            "// flashLoan({ amount, reserve, destination, borrower, callbackProgram }) ",
            "// inside callback program:",
            "//   use funds -> swap / repay / supply",
            "//   transfer back amount + fee to reserve",
            "// tx fails atomically if reserve balance check fails"
          ]
        }
      },
      {
        "h": "Fees and limits",
        "p": [
          "The fee is a small percentage of the amount set by the lending protocol's reserve parameters, typically a few basis points to a fraction of a percent. It accrues to the reserve's liquidity suppliers, which is why the fee is part of the reserve's growth. The maximum amount is limited by the reserve's available liquidity; if most of the reserve is borrowed, the flash loan amount is small."
        ]
      },
      {
        "h": "Risks for the borrower",
        "p": [
          "The main risk is failing to repay due to slippage, an unexpected fee or a price change between your planned swap and execution; the transaction reverts and you lose only the transaction fee. Flash loans themselves do not create bad debt for the lender because of the atomic check. Protocols also need reentrancy awareness when they expose flash loan callbacks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a flash loan work on Solana?",
        "a": "A lending program transfers tokens to the borrower and invokes a callback instruction; the borrower must repay principal plus fee within the same transaction or everything reverts."
      },
      {
        "q": "What fee do Solana flash loans charge?",
        "a": "A small protocol fee in basis points configured on the reserve or protocol; the exact rate depends on the lender and reserve."
      },
      {
        "q": "What happens if I cannot repay a flash loan?",
        "a": "The lending program's repayment check fails and the entire transaction reverts, so no funds are borrowed and only the transaction fee is spent."
      },
      {
        "q": "Where is the flash loan fee paid to?",
        "a": "It accrues back to the lending pool, increasing the value of the reserve for liquidity suppliers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-multiply-fees.html",
        "t": "Kamino Multiply fees",
        "d": "Leverage loops that use flash loans and pay the fee."
      },
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "MarginFi liquidation mechanics",
        "d": "Another lending protocol on Solana that supports flash loans."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-ktoken-exchange-rate.html",
        "t": "Where flash loan fees go",
        "d": "How fees paid by borrowers grow the reserve's kToken rate."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-marginfi-liquidation-mechanics",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · MarginFi",
    "question": "How does MarginFi liquidation work, and what triggers it?",
    "shortQ": "MarginFi groups a user's deposits and borrows in a marginfi account and computes health from the weighted value of assets against liabilities. When health falls below 1, typically after an oracle price move, liquidators can repay part of the liabilities and receive collateral plus a liquidation bonus, limited by the configurable close factor.",
    "title": "MarginFi Liquidation: Health and Thresholds | AutoCat",
    "desc": "MarginFi liquidates accounts when weighted asset value falls below weighted liability value (health below 1). Liquidators repay debt and take collateral with a bonus.",
    "keywords": "marginfi liquidation, marginfi health factor, marginfi liquidation threshold, marginfi liquidator, marginfi account liquidated",
    "lede": "MarginFi is a lending protocol where each user opens a marginfi account holding multiple asset and liability balances. Risk is measured with asset and liability weights: each asset counts toward borrowing power with an asset weight, and each liability increases risk with a liability weight. Health drops below 1 when the weighted liabilities exceed the weighted assets, and at that point liquidators can step in to repay debt and seize collateral with a bonus.",
    "short": [
      {
        "b": "Health uses weighted balances.",
        "t": "Asset values times asset weights compared to liability values times liability weights."
      },
      {
        "b": "Below 1 is liquidatable.",
        "t": "A price move or interest accrual that pushes health under 1 opens the account to liquidation."
      },
      {
        "b": "Liquidators get a bonus.",
        "t": "They repay debt and receive collateral with a liquidation bonus, limited by close factor."
      }
    ],
    "blocks": [
      {
        "h": "The health formula",
        "p": [
          "For each asset balance, take its market value times the asset's weight to get weighted assets. For each liability, take its market value times the liability weight to get weighted liabilities. Health is weighted assets divided by weighted liabilities. An account with health above 1 is safe; when prices move so that weighted liabilities rise relative to assets, health drops toward and below 1. Weights are set per bank in the protocol's risk parameters."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Asset weight",
              "Fraction of an asset's value counted toward borrowing power"
            ],
            [
              "Liability weight",
              "Multiplier on liability value used in risk calculation"
            ],
            [
              "Health",
              "Weighted assets divided by weighted liabilities"
            ],
            [
              "Close factor",
              "Maximum portion of a liability a single liquidation can repay"
            ],
            [
              "Liquidation bonus",
              "Extra collateral a liquidator receives for repaying debt"
            ]
          ]
        }
      },
      {
        "h": "How liquidation proceeds",
        "p": [
          "A liquidator with its own marginfi account repays part of the unhealthy account's liability and takes collateral of equivalent value plus the bonus. The protocol checks health after liquidation and may allow repeated liquidations while health stays below 1. The account owner keeps any remaining collateral and debt; liquidation does not erase the account."
        ]
      },
      {
        "h": "Managing risk",
        "p": [
          "Health near 1 leaves no buffer against price swings or interest accrual. Avoid maximum borrowing, diversify collateral weights, and check the weight of each asset because some assets count for less borrowing power. Interest accrual alone can push a position below 1 if close to the limit, even without a price move, so monitor health regularly or use alerts."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is a MarginFi account liquidated?",
        "a": "When its health, weighted assets divided by weighted liabilities, falls below 1, usually because of an oracle price move or accruing interest."
      },
      {
        "q": "What do liquidators get on MarginFi?",
        "a": "They repay part of the account's liabilities and receive collateral plus a liquidation bonus, limited by the close factor."
      },
      {
        "q": "Does liquidation close my MarginFi account?",
        "a": "No. It reduces the position; any remaining collateral and liabilities stay in the account and may be liquidated again if health remains under 1."
      },
      {
        "q": "How can I avoid liquidation on MarginFi?",
        "a": "Borrow less than the maximum, keep health well above 1, prefer assets with good weights and monitor prices and interest accrual."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-marginfi-account-rent-create.html",
        "t": "MarginFi account creation and rent",
        "d": "Opening the account that holds MarginFi positions."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "Kamino Lend health and liquidation",
        "d": "How the same liquidation concept works on Kamino."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "Flash loans on Solana",
        "d": "A tool liquidators and borrowers use within one transaction."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-marginfi-account-rent-create",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · MarginFi",
    "question": "Why does MarginFi ask me to create an account, and how much SOL does it cost?",
    "shortQ": "MarginFi stores all of a user's deposits and borrows in a marginfi account that is separate from your wallet, one per authority and account index. Creating it opens a PDAs-based account with a rent-exempt deposit paid in SOL, typically a small fraction of a SOL depending on account size, plus the transaction fee. Closing the account refunds the rent if no positions remain.",
    "title": "MarginFi Account Creation and Rent Cost | AutoCat",
    "desc": "MarginFi requires a dedicated marginfi account to hold deposits and borrows. Creating it costs its rent-exempt deposit in SOL, refundable on close when empty, plus the transaction fee.",
    "keywords": "marginfi account creation cost, marginfi account rent sol, why create marginfi account, marginfi account close refund, marginfi marginfi account pda",
    "lede": "Unlike a wallet attachment, MarginFi keeps your positions inside a program-owned account called a marginfi account. It holds your asset balances, liabilities and health data, and is addressed by the authority wallet and an account index so one wallet can have several accounts for different strategies. Opening one requires paying its rent-exempt lamport deposit from a payer wallet, which is a small SOL cost.",
    "short": [
      {
        "b": "Your positions live in a marginfi account.",
        "t": "Deposits and borrows are stored per marginfi account, not directly in your wallet."
      },
      {
        "b": "Creation costs a rent deposit.",
        "t": "The account is funded with the lamports required to be rent-exempt, a fraction of a SOL."
      },
      {
        "b": "Rent is refundable on close.",
        "t": "When all positions are repaid and withdrawn, closing the account returns its lamports."
      }
    ],
    "blocks": [
      {
        "h": "Why a separate account",
        "p": [
          "A Solana account has fixed data size and a single owner program. MarginFi needs to store multiple asset balances, health state and configuration for each user, so it creates a large account owned by its program. The account is derived from the authority wallet plus a chosen account index, so it can be recovered from the wallet without saving a new keypair."
        ],
        "table": {
          "head": [
            "Item",
            "Detail"
          ],
          "rows": [
            [
              "Account type",
              "MarginFi account PDA owned by the MarginFi program"
            ],
            [
              "Created with",
              "Create account instruction signed by the authority and fee payer"
            ],
            [
              "Cost",
              "Rent-exempt lamports for the account size, a fraction of a SOL"
            ],
            [
              "Multiple accounts",
              "One wallet can own several accounts using different indices"
            ],
            [
              "Closing",
              "Possible once deposits are withdrawn and borrows repaid; rent refunded"
            ]
          ]
        }
      },
      {
        "h": "How the rent is calculated",
        "p": [
          "The deposit equals the rent-exempt minimum for the marginfi account's byte size. Interfaces show it before you sign, or estimate it from getMinimumBalanceForRentExemption with the account size. The rent stays in the account while it holds positions and is returned when you close the account empty. Transaction fees are separate and small."
        ],
        "code": {
          "lines": [
            "// estimate the deposit for the marginfi account size",
            "const rent = await connection.getMinimumBalanceForRentExemption(accountSize);",
            "console.log(rent); // lamports locked in the marginfi account"
          ]
        }
      },
      {
        "h": "Multiple accounts and closing",
        "p": [
          "Using separate marginfi accounts lets you isolate strategies or authorities within one wallet. To close an account, repay all liabilities and withdraw all deposits, then send the close instruction; the remaining lamports go to a destination you specify, usually the authority. Keeping an empty account open keeps its rent locked, so close unused accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I need a MarginFi account?",
        "a": "MarginFi stores deposits, borrows and health per marginfi account rather than on your wallet; the account is required to use the protocol."
      },
      {
        "q": "How much SOL does creating a MarginFi account cost?",
        "a": "Its rent-exempt deposit for the account's data size, typically a fraction of a SOL, plus the transaction fee; interfaces show the estimate before signing."
      },
      {
        "q": "Can I get the rent back?",
        "a": "Yes. After repaying all liabilities and withdrawing deposits, closing the marginfi account refunds its lamports to the destination you choose."
      },
      {
        "q": "Can one wallet have multiple MarginFi accounts?",
        "a": "Yes. Accounts are derived from your authority and an account index, so you can open several for different strategies."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "MarginFi liquidation mechanics",
        "d": "How positions inside the account are liquidated when health drops."
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Rent-exempt minimums",
        "d": "How the rent deposit for a program account is calculated."
      },
      {
        "h": "/qa/crypto-soldev-findprogramaddress-canonical-bump.html",
        "t": "PDA derivation and the bump seed",
        "d": "How program-derived addresses like marginfi accounts are derived."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-pyth-pull-oracle-update",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Oracle",
    "question": "How do Pyth pull oracles post price updates on Solana?",
    "shortQ": "Pyth publishes price updates as signed VAAs that anyone can fetch from Hermes and post to the Pyth receiver program on Solana. The post-update instruction writes the latest price into a price update account, paying a small update fee, and your program then reads the price update account and checks its timestamp for staleness before using the price.",
    "title": "Pyth Pull Oracles on Solana: Post an Update | AutoCat",
    "desc": "Pyth pull oracles on Solana work by fetching a signed price update from Hermes and posting it with the Pyth receiver program. Consumers verify the update and check its timestamp.",
    "keywords": "pyth pull oracle solana, pyth receiver post update, hermes vaa price update, pyth price update account, pyth staleness check",
    "lede": "Pyth moved from continuously pushed price accounts to a pull model. Price publishers sign updates off chain and aggregate them in a Merkle tree; users or apps fetch a signed price update from Hermes and post it on chain with the Pyth receiver program. The posted data lands in a price update account that programs read to get the price, exponent and publish time. Because updates arrive only when someone posts them, consumers must check that the price is fresh.",
    "short": [
      {
        "b": "Fetch the update from Hermes.",
        "t": "Request the latest price update for the feed ID from the Hermes API."
      },
      {
        "b": "Post it with the receiver program.",
        "t": "A transaction carries the signed update and writes it to a price update account, paying a small fee."
      },
      {
        "b": "Read and check staleness.",
        "t": "Consumers read the price update account and reject prices older than their allowed age."
      }
    ],
    "blocks": [
      {
        "h": "Posting and consuming an update",
        "p": [
          "The Hermes request for a price feed ID returns signed update data. On chain, the Pyth receiver program's post-update instruction verifies the signatures and writes the price into a price update account. A program consuming the price checks the account's magic, verification level and publish time, or uses the Pyth SDK helper that does this and enforces a maximum age."
        ],
        "code": {
          "lines": [
            "// off chain: fetch update from Hermes (pseudo)",
            "// const hermes = await fetch(`https://hermes.pyth.network/v2/updates/price/latest?ids[]=${feedId}`);",
            "// on chain (Rust sketch):",
            "// let price = PriceUpdateV2::try_from_slice(&price_update.data.borrow())?;",
            "// let price = price.get_price_no_older_than(&clock, 60)?;",
            "// uses price.price, price.exponent and price.publish_time"
          ]
        }
      },
      {
        "h": "Why the pull model needs freshness checks",
        "p": [
          "In a push model, a price account is updated by Pyth regardless of who reads it. In a pull model, the price update account only changes when someone posts an update, so an attacker or careless caller could present an old, favorable price. Consumers must verify the posted update and enforce a maximum age with clock time; the published price includes a confidence interval that programs can also check against their tolerance."
        ],
        "table": {
          "head": [
            "Field",
            "Use"
          ],
          "rows": [
            [
              "price",
              "Aggregated price and confidence interval"
            ],
            [
              "exponent",
              "Scale factor to convert to a decimal price"
            ],
            [
              "publish_time",
              "When the price was published; compare with current time"
            ],
            [
              "feed ID",
              "Identifies the asset pair"
            ],
            [
              "verification level",
              "Signature verification status set by the receiver"
            ]
          ]
        }
      },
      {
        "h": "Costs and update frequency",
        "p": [
          "Posting an update costs a small fee in lamports plus the transaction fee, which is why apps post only before an action that needs a price. Updating more often costs more. Both Pyth and Switchboard on Solana follow pull patterns now, so a DeFi protocol that uses oracle prices typically asks users to post an update or provides a post-and-action transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Pyth pull oracles work on Solana?",
        "a": "Apps fetch a signed price update from Hermes and post it with the Pyth receiver program to a price update account, which programs then read with freshness checks."
      },
      {
        "q": "Why do I see a 'price update is stale' error?",
        "a": "The posted price update is older than the maximum age the consuming program allows; post a fresh update from Hermes in the same transaction."
      },
      {
        "q": "Does posting a Pyth update cost SOL?",
        "a": "Yes. The receiver program charges a small update fee in lamports plus the transaction fee."
      },
      {
        "q": "Can a program trust a price update account without checking?",
        "a": "No. With pull oracles, always verify the update account and enforce a maximum publish age, and optionally check confidence intervals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-switchboard-on-demand-explained.html",
        "t": "Switchboard On-Demand vs Pyth",
        "d": "The other on-demand oracle network on Solana."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "Lending liquidations and oracle prices",
        "d": "How stale or manipulated oracle prices affect lending health."
      },
      {
        "h": "/qa/solana-pyth-oracle-price-stale-error.html",
        "t": "Pyth oracle price stale error",
        "d": "What the stale price error means and how to refresh the update."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-switchboard-on-demand-explained",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Oracle",
    "question": "What is Switchboard On-Demand, and how does it differ from Pyth?",
    "shortQ": "Switchboard On-Demand is an oracle network where data is fetched on demand: a quote is produced off chain by oracle machines running in secure enclaves and verified on chain when submitted, so you pay only when you use the data. Pyth focuses on aggregated market price feeds via publishers posting to Hermes; Switchboard offers custom data feeds and lower-latency on-demand quotes across many types of data.",
    "title": "Switchboard On-Demand vs Pyth Feeds | AutoCat",
    "desc": "Switchboard On-Demand pulls oracle quotes when needed and verifies them on chain with enclave signatures, while Pyth publishes aggregated market prices posted from Hermes. Compare use cases and costs.",
    "keywords": "switchboard on demand solana, switchboard vs pyth, switchboard oracle quote verify, tee oracle solana, on demand oracle explained",
    "lede": "Both Pyth and Switchboard now give Solana developers on-demand oracle data, but their designs and strengths differ. Pyth's core product is aggregated price feeds for market assets, published by many data providers and distributed as signed updates through Hermes. Switchboard On-Demand produces custom feeds through oracle machines running in trusted execution environments: each quote is fetched when a transaction needs it and verified on chain against the oracle's enclave key.",
    "short": [
      {
        "b": "Switchboard quotes on demand.",
        "t": "Quotes are requested at transaction time and verified on chain, so you pay per use."
      },
      {
        "b": "Custom feeds supported.",
        "t": "Switchboard can serve prices, sports results, randomness and other data types from configurable feeds."
      },
      {
        "b": "Pyth leads on market prices.",
        "t": "Pyth's aggregated feeds cover liquid market assets with many publishers and broad integration."
      }
    ],
    "blocks": [
      {
        "h": "How Switchboard On-Demand works",
        "p": [
          "A feed is created by the feed authority with the data sources and oracle queues. When a transaction needs a value, the client requests a signed quote from oracles and includes the quote in the transaction; an on-chain program (the quote verifier or its CPI) checks the enclave signature and timestamp and returns the value. Because the quote travels with the transaction, there is no separate staleness problem as long as the verifier enforces the quote's timestamp."
        ],
        "table": {
          "head": [
            "Aspect",
            "Pyth",
            "Switchboard On-Demand"
          ],
          "rows": [
            [
              "Data model",
              "Aggregated market price feeds",
              "Custom feeds and quotes"
            ],
            [
              "Delivery",
              "Signed updates posted from Hermes",
              "Quote requested at transaction time"
            ],
            [
              "Verification",
              "Receiver program checks publisher signatures",
              "Enclave signature verified on chain"
            ],
            [
              "Typical data",
              "Crypto and market prices",
              "Prices, events, randomness, custom data"
            ],
            [
              "Best for",
              "Standard asset prices",
              "Custom data and low-latency feeds"
            ]
          ]
        }
      },
      {
        "h": "Choosing between them",
        "p": [
          "For a standard SOL or USDC price in a lending or trading app, Pyth feeds are widely integrated and well understood. For custom feeds, niche data or an on-demand quote that must be tied to a specific transaction, Switchboard On-Demand offers more flexibility. Some protocols support both and let users choose the oracle source per operation."
        ]
      },
      {
        "h": "Integration notes",
        "p": [
          "Always verify the oracle account in the transaction: check the program ID, the feed hash, the quote timestamp and the signature authority. Never accept a quote passed by the user without running the official verification instruction or CPI. Both oracles require the transaction to include the quote data or update account, so transaction size and fees grow slightly with oracle use."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Switchboard On-Demand?",
        "a": "An oracle model where quotes are produced on demand by oracles running in secure enclaves and verified on chain when included in a transaction."
      },
      {
        "q": "How is Switchboard different from Pyth?",
        "a": "Pyth offers aggregated market price feeds distributed via Hermes, while Switchboard supports configurable feeds and per-transaction quotes across more data types."
      },
      {
        "q": "How do I verify a Switchboard quote?",
        "a": "Use the official quote verification instruction or CPI, which checks the enclave signature, feed hash and timestamp on chain."
      },
      {
        "q": "Can I use both Pyth and Switchboard?",
        "a": "Yes. Many Solana programs integrate both and allow choosing the oracle per feed or per operation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-pyth-pull-oracle-update.html",
        "t": "Pyth pull oracle updates on Solana",
        "d": "How Pyth delivers signed updates from Hermes to the receiver program."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "Lending health and oracle risk",
        "d": "Why oracle choice and freshness matter for liquidations."
      },
      {
        "h": "/qa/solana-pyth-oracle-price-stale-error.html",
        "t": "Pyth oracle price stale error",
        "d": "What the stale price error means and how to refresh the update."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-sanctum-create-lst",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Sanctum",
    "question": "How do I create a new liquid staking token with Sanctum?",
    "shortQ": "Sanctum lets a team launch a new liquid staking token (LST) backed by native stake accounts and list it in its liquidity network. You create an SPL mint for the LST, set up the stake pool and validator delegation, and use Sanctum's LST infrastructure and router for minting, redeeming and swaps. It involves program setup, validator selection and liquidity planning, not just a single transaction.",
    "title": "Sanctum LST Creation: How a New LST Launches | AutoCat",
    "desc": "Sanctum lets projects launch new Solana liquid staking tokens backed by stake accounts, with mint and redeem flows and router liquidity. Learn the moving parts before creating one.",
    "keywords": "sanctum create lst, launch liquid staking token solana, sanctum infinity pool lst, how to create lst solana, sanctum router lst",
    "lede": "An LST is a token that represents staked SOL plus accrued staking rewards while remaining liquid. Sanctum provides shared infrastructure for LSTs on Solana: a staking pool style model, a router to connect many LSTs with SOL pools, and an infinity pool for deep liquidity. Creating a new LST means defining the stake pool, minting its token, choosing validators and getting it added to the liquidity network so holders can mint, redeem and trade.",
    "short": [
      {
        "b": "An LST is a token backed by stake.",
        "t": "Each LST token represents a share of staked SOL whose exchange rate grows with staking rewards."
      },
      {
        "b": "Sanctum provides the infrastructure.",
        "t": "Its programs and router handle mint, redeem and swaps across many LSTs and the infinity pool."
      },
      {
        "b": "Setup and liquidity are the hard parts.",
        "t": "Define the stake pool and validators, mint the LST, then arrange liquidity and listings."
      }
    ],
    "blocks": [
      {
        "h": "What creating an LST involves",
        "p": [
          "A launch needs a new SPL token mint for the LST, a stake pool configuration that delegates SOL to a defined validator set, mint and redeem instructions connecting SOL deposits to the LST, and management of fees and authorities. Sanctum's LST programs and tooling handle much of the shared logic and allow the LST to be routed through its swap network so users can move between SOL, the LST and other LSTs."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "LST mint",
              "SPL token representing staked SOL"
            ],
            [
              "Stake pool and validator list",
              "Where the SOL is staked and how validators are chosen"
            ],
            [
              "Mint and redeem flow",
              "Convert SOL to LST and back at the pool exchange rate"
            ],
            [
              "Sanctum router and infinity pool",
              "Liquidity and swaps between LSTs"
            ],
            [
              "Authorities and fees",
              "Who manages the pool validation and fee parameters"
            ]
          ]
        }
      },
      {
        "h": "Economics and responsibilities",
        "p": [
          "The LST exchange rate rises as staking rewards accrue, minus a fee kept by the pool. The pool operator chooses validators and is responsible for their performance; delegating to noisy or delinquent validators hurts holders. Liquidity matters as much as the staking setup: an LST with no trading venue trades at a discount even if its underlying stake is sound."
        ]
      },
      {
        "h": "Practical launch steps",
        "p": [
          "Start on devnet: create the mint, deploy or configure the pool, run mint and redeem tests, and verify the exchange rate behaves with reward epoch changes. Then plan the validator set for decentralization and performance, set fees transparently, provide initial liquidity, and publish the mint address and program authorities. Work with Sanctum's documentation and tooling for the current program addresses and instruction set."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Sanctum LST?",
        "a": "A liquid staking token that represents staked SOL, redeemable through Sanctum infrastructure at an exchange rate that grows with staking rewards."
      },
      {
        "q": "Can anyone create an LST with Sanctum?",
        "a": "Sanctum provides shared LST and routing infrastructure, but launching one still requires creating a mint, stake pool configuration, validator selection and liquidity."
      },
      {
        "q": "How does an LST exchange rate grow?",
        "a": "Staked SOL earns epoch rewards that increase the pool's liquidity per token, so one LST redeems for more SOL over time minus fees."
      },
      {
        "q": "Why is liquidity important for a new LST?",
        "a": "Without a market or router liquidity, holders cannot easily exit and the token can trade at a discount to its staked value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-ktoken-exchange-rate.html",
        "t": "Exchange rate mechanics",
        "d": "A comparable receipt token model that grows with interest."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "Staking rewards and APY",
        "d": "The staking yield that drives an LST's exchange rate."
      },
      {
        "h": "/qa/crypto-soldefi-jito-restaking-slashing-cooldown.html",
        "t": "Jito Restaking and slashing",
        "d": "Restaking products built on top of staking and LSTs."
      }
    ]
  },
  {
    "slug": "crypto-soldefi-jito-restaking-slashing-cooldown",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Jito",
    "question": "How does slashing and the cooldown work in Jito Restaking?",
    "shortQ": "Jito Restaking lets stakers deposit assets such as SOL or LSTs into vaults and delegate them to operators for extra services. Vaults set a withdrawal cooldown of several epochs so assets remain slashable for a window after a withdrawal is requested; slashing is applied by authorized slashers through the restaking programs when an operator violates service rules.",
    "title": "Jito Restaking: Slashing and Cooldown Rules | AutoCat",
    "desc": "Jito Restaking vaults delegate stake to operators and enforce a withdrawal cooldown so assets stay slashable. Slashers can penalize operators through the restaking programs.",
    "keywords": "jito restaking slashing, jito restaking cooldown, vault withdrawal cooldown epochs, jito restaking operator slashed, restaking slasher solana",
    "lede": "Restaking reuses staked assets to secure additional services beyond Solana consensus. Jito Restaking organizes this with vaults that hold assets, operators that run services, and delegations that assign vault stake to operators. Because operators can misbehave, restaked assets carry slashing risk, and withdrawals go through a cooldown period so that recently withdrawn funds are still available to be slashed for breaches that happened while they were active.",
    "short": [
      {
        "b": "Vaults delegate to operators.",
        "t": "Users deposit SOL or LSTs into a vault, which allocates stake to chosen operators."
      },
      {
        "b": "Slashing penalizes faults.",
        "t": "Authorized slashers can slash a portion of delegated assets when an operator violates service rules."
      },
      {
        "b": "Withdrawals have a cooldown.",
        "t": "A withdrawal request waits several epochs before funds are free, keeping them slashable."
      }
    ],
    "blocks": [
      {
        "h": "The pieces of Jito Restaking",
        "p": [
          "Vaults hold restaked assets and issue a vault receipt token or track shares. Operators register services and receive delegations from vaults. A restaking program manages delegations and slashing; slashers with permission can slash an operator's delegated stake when a fault is proven under the service's rules. The vault's cooldown period is configured by its administrator within protocol limits."
        ],
        "table": {
          "head": [
            "Component",
            "Function"
          ],
          "rows": [
            [
              "Vault",
              "Holds deposits and shares; chooses operators and delegation"
            ],
            [
              "Operator",
              "Runs the additional service and receives delegated stake"
            ],
            [
              "Restaking program",
              "Tracks delegations and applies slashing"
            ],
            [
              "Slasher",
              "Authorized actor that can slash for proven faults"
            ],
            [
              "Cooldown",
              "Epoch window before a withdrawal completes, keeping funds slashable"
            ]
          ]
        }
      },
      {
        "h": "How cooldown and slashing interact",
        "p": [
          "When a depositor requests a withdrawal, the vault marks the shares as cooling down. During the cooldown epochs, those assets can still be slashed if the operator commits a fault tied to the period when the stake was active. After the cooldown completes, the withdrawal can be finalized and the assets leave the vault no longer exposed to slashing. This is why exiting during a period of suspected operator trouble can still cost funds."
        ]
      },
      {
        "h": "Risk for restakers",
        "p": [
          "Restaking earns extra rewards in addition to staking yield but adds slashing risk, smart contract risk of the vault and services, and liquidity lockup during the cooldown. Check the vault's operator list, the slashing conditions of each service, and the cooldown length before depositing. Do not restake funds you may need within the cooldown window."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Jito Restaking cooldown?",
        "a": "A configured number of epochs that a withdrawal must wait before completing, keeping withdrawn assets slashable during that window."
      },
      {
        "q": "Who can slash in Jito Restaking?",
        "a": "Authorized slashers defined by the restaking service can slash delegated stake through the restaking programs when an operator fault is proven."
      },
      {
        "q": "What assets can be restaked in Jito Restaking?",
        "a": "Vaults accept supported assets such as SOL and liquid staking tokens, which are delegated to operators for additional services."
      },
      {
        "q": "Is restaking risk the same as normal staking?",
        "a": "No. Restaking adds slashing risk from operator faults, smart contract risk and a withdrawal cooldown on top of normal staking risks."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-sanctum-create-lst.html",
        "t": "Creating an LST with Sanctum",
        "d": "Liquid staking tokens often used as restaking vault assets."
      },
      {
        "h": "/qa/crypto-soldefi-stake-warmup-activation-rate.html",
        "t": "Stake warmup and cooldown",
        "d": "How epoch timing applies to stake activation and deactivation."
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "Staking rewards and yields",
        "d": "The base staking yield that restaking rewards build upon."
      }
    ]
  }
];
