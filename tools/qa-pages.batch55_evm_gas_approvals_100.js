#!/usr/bin/env node
/* =====================================================================
   Batch 55 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-gas-upfront-cost-check-maxfee-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How does the EVM check that a sender can pay for a transaction before it runs?",
    "shortQ": "Before executing, the protocol checks that the sender's balance covers gasLimit times maxFeePerGas plus the value being sent, and it locks that maximum up front. The actual charge is gasUsed times the effective gas price, so the unused portion is refunded right after the transaction finishes.",
    "title": "Ethereum Upfront Gas Cost Check | AutoCat",
    "desc": "Before executing, the protocol checks that the sender's balance covers gasLimit times maxFeePerGas plus the value being sent, and it locks that maximum up front.",
    "keywords": "crypto gas upfront cost check, ethereum · gas & fees, how does the evm check that a sender can pay for a transaction before it runs",
    "lede": "The balance check uses the worst-case fee cap rather than the expected price, which is why a high max fee can block a transaction even with a small balance need.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before executing, the protocol checks that the sender's balance covers gasLimit times maxFeePerGas plus the value being sent, and it locks that maximum up front."
      },
      {
        "b": "Most common cause.",
        "t": "The sender had enough for the expected fee but not for gasLimit times maxFeePerGas."
      },
      {
        "b": "The fix.",
        "t": "Check the sender balance against the upfront cost, not the expected fee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The balance check uses the worst-case fee cap rather than the expected price, which is why a high max fee can block a transaction even with a small balance need."
        ],
        "code": {
          "lines": [
            "upfront = gasLimit x maxFeePerGas + value",
            "require(balance >= upfront)",
            "charged = gasUsed x (baseFee + min(maxPriorityFee, maxFee - baseFee))",
            "refund = upfront - charged"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The sender had enough for the expected fee but not for gasLimit times maxFeePerGas.",
          "A wallet set a very high maxFeePerGas and the balance check failed on a small account.",
          "The value sent was not counted by the user's own estimate and the transaction was rejected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the sender balance against the upfront cost, not the expected fee.",
          "Lower maxFeePerGas or the gas limit to fit the balance.",
          "Remember that value is included in the upfront check in addition to the fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the EVM check that a sender can pay for a transaction before it runs?",
        "a": "Before executing, the protocol checks that the sender's balance covers gasLimit times maxFeePerGas plus the value being sent, and it locks that maximum up front. The actual charge is gasUsed times the effective gas price, so the unused portion is refunded right after the transaction finishes."
      },
      {
        "q": "Is the whole upfront amount charged?",
        "a": "No, only gasUsed times the effective price is charged and the rest is refunded in the same transaction."
      },
      {
        "q": "Does a failed transaction get the refund?",
        "a": "Yes, the sender still pays for the gas used and gets back the unused portion of the upfront payment."
      },
      {
        "q": "Does a pending transaction lock the balance?",
        "a": "The check happens at execution, so several pending transactions can each pass the check but only one may succeed."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html",
        "t": "Why does my wallet say 'invalid address' or 'bad checksum' for an Ethereum address?",
        "d": "Ethereum addresses mix upper and lower case using the EIP-55 checksum, a Keccak-256 hash of the address, so a single letter copied in the…"
      },
      {
        "h": "/qa/crypto-eth-block-gas-limit-target-30m.html",
        "t": "What is the block gas limit and the EIP-1559 target on Ethereum?",
        "d": "Ethereum's block gas limit is set by validators and is currently around 60 million gas, with an EIP-1559 target of half the limit (about 30…"
      }
    ]
  },
  {
    "slug": "crypto-gas-refund-cap-eip-3529",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why is my gas refund capped at 20 percent after London?",
    "shortQ": "EIP-3529 lowered the maximum refund from clearing storage to 20 percent of the gas used and removed the selfdestruct refund, so a transaction that clears many slots gets back at most a fifth of its gas. This was done to prevent gas tokens and refund abuse from holding block space for cheap.",
    "title": "EIP-3529 Gas Refund Cap 20 Percent | AutoCat",
    "desc": "EIP-3529 lowered the maximum refund from clearing storage to 20 percent of the gas used and removed the selfdestruct refund, so a transaction that clears many slots gets back at most a fifth of its…",
    "keywords": "crypto gas refund cap eip, ethereum · gas & fees, why is my gas refund capped at 20 percent after london",
    "lede": "The refund field in the receipt is limited by the 20 percent cap, so effective gas used can never fall below 80 percent of the gas charged before refunds.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "EIP-3529 lowered the maximum refund from clearing storage to 20 percent of the gas used and removed the selfdestruct refund, so a transaction that clears many slots gets back at most a fifth of its gas."
      },
      {
        "b": "Why it happens.",
        "t": "The transaction expected a large refund from clearing storage and the final gas was much higher."
      },
      {
        "b": "What to do.",
        "t": "Assume the refund is capped at 20 percent when estimating complex storage-clearing calls."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The refund field in the receipt is limited by the 20 percent cap, so effective gas used can never fall below 80 percent of the gas charged before refunds."
        ],
        "code": {
          "lines": [
            "gasUsedBeforeRefund = 100,000",
            "maxRefund = 20% = 20,000",
            "finalGasUsed = 80,000",
            "// selfdestruct refund removed by EIP-3529"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction expected a large refund from clearing storage and the final gas was much higher.",
          "Gas token minting and burning was used to save fees and stopped being profitable after London.",
          "The estimate was computed before the cap and undercounted the real charge."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Assume the refund is capped at 20 percent when estimating complex storage-clearing calls.",
          "Do not rely on gas tokens for fee savings after London.",
          "Check the receipt's gasUsed and effectiveGasPrice for the actual cost."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my gas refund capped at 20 percent after London?",
        "a": "EIP-3529 lowered the maximum refund from clearing storage to 20 percent of the gas used and removed the selfdestruct refund, so a transaction that clears many slots gets back at most a fifth of its gas. This was done to prevent gas tokens and refund abuse from holding block space for cheap."
      },
      {
        "q": "Does the refund reduce what I pay?",
        "a": "Yes, the refund is subtracted from the gas charged, but it cannot exceed 20 percent of gas used before the refund."
      },
      {
        "q": "Is the selfdestruct refund still available?",
        "a": "No, EIP-3529 removed the refund for selfdestruct, so destroying a contract no longer gives a gas rebate."
      },
      {
        "q": "Where is the refund shown?",
        "a": "It appears in the transaction receipt as the gasUsed value after the refund has been applied."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      },
      {
        "h": "/qa/crypto-eth-create-vs-create2-contract-address.html",
        "t": "How is an Ethereum contract address calculated with CREATE versus CREATE2?",
        "d": "CREATE derives the address from the sender and its nonce as keccak256(rlp([sender, nonce]))[12:], while CREATE2 derives it from 0xff, the…"
      }
    ]
  },
  {
    "slug": "crypto-gas-sstore-zero-to-nonzero-20000",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "What does writing a new non-zero storage slot cost?",
    "shortQ": "Writing a storage slot from zero to a non-zero value costs 20,000 gas plus the cold slot access of 2,100 gas on the first touch in a transaction, which is the largest single cost in many contract calls. Overwriting an already non-zero value is much cheaper at 2,900 gas plus the cold access if the slot was not touched yet.",
    "title": "Ethereum SSTORE Cost: Zero to Non-Zero | AutoCat",
    "desc": "Writing a storage slot from zero to a non-zero value costs 20,000 gas plus the cold slot access of 2,100 gas on the first touch in a transaction, which is the largest single cost in many contract…",
    "keywords": "crypto gas sstore zero to, ethereum · gas & fees, what does writing a new non-zero storage slot cost",
    "lede": "The EVM prices storage changes by how much new state they create, which is why setting a new slot is far more expensive than updating one.",
    "short": [
      {
        "b": "In short.",
        "t": "Writing a storage slot from zero to a non-zero value costs 20,000 gas plus the cold slot access of 2,100 gas on the first touch in a transaction, which is the largest single cost in many contract calls."
      },
      {
        "b": "Usual trigger.",
        "t": "A function wrote several new slots in one call and the gas estimate was much higher than a simple transfer."
      },
      {
        "b": "How to resolve it.",
        "t": "Pack values into fewer storage slots and write only what changed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The EVM prices storage changes by how much new state they create, which is why setting a new slot is far more expensive than updating one."
        ],
        "code": {
          "lines": [
            "SSTORE 0 -> non-zero: 20,000 gas (+2,100 cold if first touch)",
            "SSTORE non-zero -> non-zero: 2,900 gas (+2,100 cold)",
            "SSTORE non-zero -> 0: 2,900 gas + refund (capped)",
            "// packed structs reduce the number of slots written"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A function wrote several new slots in one call and the gas estimate was much higher than a simple transfer.",
          "A struct was unpacked across many slots and each new field cost 20,000 gas.",
          "A cold slot access was forgotten in the estimate and the call ran slightly out of gas."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pack values into fewer storage slots and write only what changed.",
          "Warm the slot and read it before writing when you compute storage cost.",
          "Use eth_estimateGas on the real call instead of adding up slot costs by hand."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does writing a new non-zero storage slot cost?",
        "a": "Writing a storage slot from zero to a non-zero value costs 20,000 gas plus the cold slot access of 2,100 gas on the first touch in a transaction, which is the largest single cost in many contract calls. Overwriting an already non-zero value is much cheaper at 2,900 gas plus the cold access if the slot was not touched yet."
      },
      {
        "q": "Is clearing a slot free?",
        "a": "No, it costs 2,900 gas plus the access and only gives a capped refund."
      },
      {
        "q": "Does the cost change with EIP-2200?",
        "a": "EIP-2200 and EIP-2929 adjusted the numbers, but setting a new non-zero slot remains 20,000 gas."
      },
      {
        "q": "What is a cold access?",
        "a": "The first access to an address or storage slot in a transaction costs an extra 2,100 gas to warm it."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-eth-send-eth-to-contract-no-receive.html",
        "t": "I sent ETH directly to a smart contract and it is stuck — how do I check whether the contract can receive ETH?",
        "d": "A plain ETH transfer to a contract succeeds only when the contract has a payable receive or fallback function; if it accepted the ETH, the…"
      },
      {
        "h": "/qa/crypto-eip-3529-gas-refund-cap-20-percent.html",
        "t": "How does the EIP-3529 gas refund cap work?",
        "d": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund. Storage…"
      }
    ]
  },
  {
    "slug": "crypto-gas-calldata-zero-byte-discount",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How do zero and non-zero calldata bytes differ in gas cost?",
    "shortQ": "Each non-zero byte of transaction calldata costs 16 gas while a zero byte costs 4 gas, so the data you pack into a call is a major cost on L1. After EIP-7623 a floor applies to calldata-heavy transactions, so a transaction that is mostly data can no longer pay less than the floor even if it uses little computation.",
    "title": "Ethereum Calldata Gas: Zero vs Non-Zero Byte | AutoCat",
    "desc": "Each non-zero byte of transaction calldata costs 16 gas while a zero byte costs 4 gas, so the data you pack into a call is a major cost on L1.",
    "keywords": "crypto gas calldata zero byte, ethereum · gas & fees, how do zero and non-zero calldata bytes differ in gas cost",
    "lede": "Calldata is priced per byte with a discount for zeros, and the post-Pectra floor limits how cheap data-heavy calls can get.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Each non-zero byte of transaction calldata costs 16 gas while a zero byte costs 4 gas, so the data you pack into a call is a major cost on L1."
      },
      {
        "b": "Common trigger.",
        "t": "A large batch call was mostly non-zero bytes and the calldata cost exceeded the execution cost."
      },
      {
        "b": "What fixes it.",
        "t": "Keep calldata small and compress or commit off chain where possible."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Calldata is priced per byte with a discount for zeros, and the post-Pectra floor limits how cheap data-heavy calls can get."
        ],
        "code": {
          "lines": [
            "non-zero byte: 16 gas",
            "zero byte:     4 gas",
            "// EIP-7623 floor",
            "tx cost >= 10 x tokensInCalldata + 21,000  (approximate floor)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A large batch call was mostly non-zero bytes and the calldata cost exceeded the execution cost.",
          "The transaction was posted on L1 with big calldata instead of on an L2 where data is cheaper.",
          "The estimate assumed zeros were free and was slightly too low."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep calldata small and compress or commit off chain where possible.",
          "Use an L2 for data-heavy transactions.",
          "Remember the calldata floor when a transaction is mostly data with little computation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do zero and non-zero calldata bytes differ in gas cost?",
        "a": "Each non-zero byte of transaction calldata costs 16 gas while a zero byte costs 4 gas, so the data you pack into a call is a major cost on L1. After EIP-7623 a floor applies to calldata-heavy transactions, so a transaction that is mostly data can no longer pay less than the floor even if it uses little computation."
      },
      {
        "q": "Why is a zero byte cheaper?",
        "a": "Zero bytes compress well and were discounted since the early Ethereum gas schedule."
      },
      {
        "q": "What is EIP-7623's floor?",
        "a": "It is a minimum gas charge based on calldata tokens that stops data-heavy transactions from being too cheap."
      },
      {
        "q": "Is calldata cheaper in a blob?",
        "a": "Yes, blob data is priced separately and is much cheaper than L1 calldata for rollups."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eth-send-eth-to-contract-no-receive.html",
        "t": "I sent ETH directly to a smart contract and it is stuck — how do I check whether the contract can receive ETH?",
        "d": "A plain ETH transfer to a contract succeeds only when the contract has a payable receive or fallback function; if it accepted the ETH, the…"
      },
      {
        "h": "/qa/crypto-eip-3529-gas-refund-cap-20-percent.html",
        "t": "How does the EIP-3529 gas refund cap work?",
        "d": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund. Storage…"
      }
    ]
  },
  {
    "slug": "crypto-gas-intrinsic-21000-breakdown",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "What makes up the 21,000 intrinsic gas of a simple Ethereum transfer?",
    "shortQ": "Every transaction starts with 21,000 gas: a base cost for the transaction plus the signature verification cost, which is charged before any EVM code runs. A plain ETH transfer uses exactly that, while a contract call or deployment adds the calldata bytes, the access list and the execution cost on top.",
    "title": "21,000 Intrinsic Gas Breakdown | AutoCat",
    "desc": "Every transaction starts with 21,000 gas: a base cost for the transaction plus the signature verification cost, which is charged before any EVM code runs.",
    "keywords": "crypto gas intrinsic 21000 breakdown, ethereum · gas & fees, what makes up the 21,000 intrinsic gas of a simple ethereum transfer",
    "lede": "Intrinsic gas is the fixed startup cost charged for every transaction regardless of what the EVM does after it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Every transaction starts with 21,000 gas: a base cost for the transaction plus the signature verification cost, which is charged before any EVM code runs."
      },
      {
        "b": "Most common cause.",
        "t": "The estimate for a plain transfer was 21,000 and a call with data was assumed to be the same."
      },
      {
        "b": "The fix.",
        "t": "Add calldata, access list and creation costs to the 21,000 base when estimating by hand."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Intrinsic gas is the fixed startup cost charged for every transaction regardless of what the EVM does after it."
        ],
        "code": {
          "lines": [
            "tx base cost: 21,000 gas (includes 3,000 for the signature)",
            "// add",
            "calldata: 4 per zero byte, 16 per non-zero byte",
            "access list: 2,400 per address, 1,900 per slot",
            "contract creation: 32,000 more + initcode word cost"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The estimate for a plain transfer was 21,000 and a call with data was assumed to be the same.",
          "A contract deployment added 32,000 gas and the estimate was far below the actual.",
          "The access list cost was not included in a type 1 transaction estimate."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add calldata, access list and creation costs to the 21,000 base when estimating by hand.",
          "Use eth_estimateGas for anything beyond a plain transfer.",
          "Remember a transfer costs 21,000 gas only to an externally owned account."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes up the 21,000 intrinsic gas of a simple Ethereum transfer?",
        "a": "Every transaction starts with 21,000 gas: a base cost for the transaction plus the signature verification cost, which is charged before any EVM code runs. A plain ETH transfer uses exactly that, while a contract call or deployment adds the calldata bytes, the access list and the execution cost on top."
      },
      {
        "q": "Does the signature cost extra?",
        "a": "No extra charge applies: the 3,000 gas for signature verification is already included in the 21,000 base."
      },
      {
        "q": "Why did my transfer to a contract cost more?",
        "a": "The contract's fallback code ran and added execution gas on top of the base."
      },
      {
        "q": "Does a failed transaction pay the whole limit?",
        "a": "No, a failed transaction pays only for the gas used up to the point where it failed."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-eth-create-vs-create2-contract-address.html",
        "t": "How is an Ethereum contract address calculated with CREATE versus CREATE2?",
        "d": "CREATE derives the address from the sender and its nonce as keccak256(rlp([sender, nonce]))[12:], while CREATE2 derives it from 0xff, the…"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-gas-pay-limit-or-used",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Do I pay for the gas limit I set or the gas actually used?",
    "shortQ": "You pay for the gas used, not for the gas limit, but the balance check is made against the limit times the fee cap, so a very high limit can make a transaction fail the upfront balance check. The limit only has to be high enough for the execution and it caps what a transaction can burn.",
    "title": "Gas Limit vs Gas Used: What You Pay | AutoCat",
    "desc": "You pay for the gas used, not for the gas limit, but the balance check is made against the limit times the fee cap, so a very high limit can make a transaction fail the upfront balance check.",
    "keywords": "crypto gas pay limit or, ethereum · gas & fees, do i pay for the gas limit i set or the gas actually used",
    "lede": "The limit is a ceiling that protects the sender; the charge is the gas consumed below that ceiling.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "You pay for the gas used, not for the gas limit, but the balance check is made against the limit times the fee cap, so a very high limit can make a transaction fail the upfront balance check."
      },
      {
        "b": "Why it happens.",
        "t": "The user set a huge gas limit and the upfront balance check rejected the transaction."
      },
      {
        "b": "What to do.",
        "t": "Set the limit from eth_estimateGas plus a small margin, not a huge round number."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The limit is a ceiling that protects the sender; the charge is the gas consumed below that ceiling."
        ],
        "code": {
          "lines": [
            "charged = gasUsed x effectiveGasPrice",
            "upfront check = gasLimit x maxFeePerGas + value",
            "// after execution: unused gas is refunded",
            "// a low limit causes out-of-gas at the limit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user set a huge gas limit and the upfront balance check rejected the transaction.",
          "The limit was set too low for the call and the transaction reverted out of gas.",
          "The wallet estimated the limit correctly but the user changed it to a lower round number."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the limit from eth_estimateGas plus a small margin, not a huge round number.",
          "Check the balance covers the limit times fee cap plus value.",
          "Leave margin for state changes that use slightly more gas than the estimate."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I pay for the gas limit I set or the gas actually used?",
        "a": "You pay for the gas used, not for the gas limit, but the balance check is made against the limit times the fee cap, so a very high limit can make a transaction fail the upfront balance check. The limit only has to be high enough for the execution and it caps what a transaction can burn."
      },
      {
        "q": "Will I lose the unused gas?",
        "a": "No, the unused part of the limit is not charged and the gas is released."
      },
      {
        "q": "Why does the limit matter for the balance?",
        "a": "The upfront check reserves limit times maxFeePerGas from the balance."
      },
      {
        "q": "Is a higher limit safer?",
        "a": "It is safer against out-of-gas but risks the balance check and allows more fee to be spent."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-eth-calldata-gas-zero-vs-nonzero-byte.html",
        "t": "Why does calldata cost so much gas, and how much is a zero byte versus a non-zero byte since EIP-7623?",
        "d": "Transaction calldata has been priced per byte since EIP-2028 at 4 gas for a zero byte and 16 for a non-zero byte, and since EIP-7623 in…"
      },
      {
        "h": "/qa/crypto-eth-missed-attestation-penalty.html",
        "t": "How much does a validator lose for missing an attestation, and what triggers the inactivity leak?",
        "d": "A missed attestation costs only the reward it would have earned that epoch, a small fraction of a percent of the 32 ETH stake per day, but…"
      }
    ]
  },
  {
    "slug": "crypto-gas-charge-less-than-maxfee-times-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why do I pay less than maxFeePerGas times the gas limit?",
    "shortQ": "The effective gas price is the base fee plus the priority fee, and the priority fee is capped by maxPriorityFeePerGas and by whatever room is left under maxFeePerGas, so the total is usually below the maxFeePerGas cap you set. You are charged gasUsed times that effective price, so both lower usage and a lower base fee reduce the bill.",
    "title": "Effective Gas Price vs Max Fee | AutoCat",
    "desc": "The effective gas price is the base fee plus the priority fee, and the priority fee is capped by maxPriorityFeePerGas and by whatever room is left under maxFeePerGas, so the total is usually below…",
    "keywords": "crypto gas charge less than, ethereum · gas & fees, why do i pay less than maxfeepergas times the gas limit",
    "lede": "maxFeePerGas is a ceiling, not a price; the actual price follows the block's base fee and your tip.",
    "short": [
      {
        "b": "In short.",
        "t": "The effective gas price is the base fee plus the priority fee, and the priority fee is capped by maxPriorityFeePerGas and by whatever room is left under maxFeePerGas, so the total is usually below the maxFeePerGas cap you set."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet showed the max cost and the user thought that was the fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Look at the receipt's effectiveGasPrice and gasUsed to see the real cost."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "maxFeePerGas is a ceiling, not a price; the actual price follows the block's base fee and your tip."
        ],
        "code": {
          "lines": [
            "effectiveGasPrice = baseFee + min(maxPriorityFeePerGas, maxFeePerGas - baseFee)",
            "charged = gasUsed x effectiveGasPrice",
            "// maxFeePerGas only caps the sum"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet showed the max cost and the user thought that was the fee.",
          "The transaction landed in a block with a lower base fee than the estimate and paid less.",
          "The tip was capped by maxFeePerGas - baseFee and the validator got less than the max priority fee."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at the receipt's effectiveGasPrice and gasUsed to see the real cost.",
          "Set maxFeePerGas above base fee plus the tip you want to pay.",
          "Expect the charge to vary with the base fee of the block that includes the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I pay less than maxFeePerGas times the gas limit?",
        "a": "The effective gas price is the base fee plus the priority fee, and the priority fee is capped by maxPriorityFeePerGas and by whatever room is left under maxFeePerGas, so the total is usually below the maxFeePerGas cap you set. You are charged gasUsed times that effective price, so both lower usage and a lower base fee reduce the bill."
      },
      {
        "q": "What is the effective gas price?",
        "a": "It is the base fee plus the tip actually paid, shown in the transaction receipt."
      },
      {
        "q": "Can I pay the full maxFeePerGas?",
        "a": "Only if the block's base fee plus your tip reaches the cap; otherwise the effective price stays below it."
      },
      {
        "q": "Does the unused cap get refunded?",
        "a": "No charge is ever made for the unused part of the cap beyond the effective price."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-finality-epochs-reorg.html",
        "t": "How long does Ethereum take to finalize a transaction, and what is a reorg?",
        "d": "Ethereum runs on 12-second slots grouped into 32-slot epochs; a block becomes justified after one epoch and finalized after two, about 12.8…"
      },
      {
        "h": "/qa/crypto-ethereum-ens-reverse-record-missing.html",
        "t": "Why does my ENS name not display for my address even though forward resolution works?",
        "d": "The name a wallet shows beside an address comes from a reverse record that the address sets in ENS, not from the name's own address record;…"
      }
    ]
  },
  {
    "slug": "crypto-gas-estimategas-buffer-how-much",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How much buffer should I add to eth_estimateGas?",
    "shortQ": "eth_estimateGas simulates the call against the latest state and throws if the call would revert, so the returned number is close to what the transaction will use if state does not change. A buffer of 10 to 20 percent covers small state changes and storage warm-up differences, while far larger buffers only risk the upfront balance check.",
    "title": "eth_estimateGas Buffer: How Much to Add | AutoCat",
    "desc": "eth_estimateGas simulates the call against the latest state and throws if the call would revert, so the returned number is close to what the transaction will use if state does not change.",
    "keywords": "crypto gas estimategas buffer how, ethereum · gas & fees, how much buffer should i add to eth_estimategas",
    "lede": "The estimate is a simulation on one state snapshot, so a margin protects against cheap differences between simulation and execution.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "eth_estimateGas simulates the call against the latest state and throws if the call would revert, so the returned number is close to what the transaction will use if state does not change."
      },
      {
        "b": "Common trigger.",
        "t": "The estimate was used exactly and the call ran out of gas due to a cold slot or a state change."
      },
      {
        "b": "What fixes it.",
        "t": "Add 10 to 20 percent on top of the estimate for most transactions."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The estimate is a simulation on one state snapshot, so a margin protects against cheap differences between simulation and execution."
        ],
        "code": {
          "lines": [
            "const estimate = await provider.estimateGas(tx);",
            "const limit = estimate * 120n / 100n;   // +20%",
            "// revert inside simulation -> estimate throws, decode the reason"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The estimate was used exactly and the call ran out of gas due to a cold slot or a state change.",
          "The estimate threw a revert and the app treated it as a gas problem instead of a call failure.",
          "A huge buffer made the upfront balance check fail on a small wallet."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add 10 to 20 percent on top of the estimate for most transactions.",
          "Handle the estimate revert as a call error and decode the reason.",
          "Do not pad by multiples of the estimate; it only raises the balance check."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much buffer should I add to eth_estimateGas?",
        "a": "eth_estimateGas simulates the call against the latest state and throws if the call would revert, so the returned number is close to what the transaction will use if state does not change. A buffer of 10 to 20 percent covers small state changes and storage warm-up differences, while far larger buffers only risk the upfront balance check."
      },
      {
        "q": "Why did estimateGas revert?",
        "a": "The simulated call would fail, so the estimator throws rather than returning a number."
      },
      {
        "q": "Does the buffer increase my fee?",
        "a": "Not the actual charge; it only raises the limit and the upfront check."
      },
      {
        "q": "Does the estimate include the 21,000 base?",
        "a": "Yes, the estimate includes the 21,000 intrinsic gas plus the execution cost of the call."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-ethereum-nonce-too-high-reset.html",
        "t": "Why does MetaMask or Rabby say 'Nonce too high' and how do I reset the account?",
        "d": "The nonce must be the next number the chain expects for the address; a wallet that cached a higher nonce after switching RPCs, restoring a…"
      },
      {
        "h": "/qa/crypto-eip-2929-cold-warm-access-gas.html",
        "t": "What are cold and warm access costs in EIP-2929?",
        "d": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap). A…"
      }
    ]
  },
  {
    "slug": "crypto-gas-basefee-12-5-rise",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why can the Ethereum base fee rise by at most 12.5 percent per block?",
    "shortQ": "EIP-1559 adjusts the base fee per block by up to 12.5 percent toward the gas target, which is half of the block gas limit, so a completely full block raises it by exactly 12.5 percent and a half-full block leaves it unchanged. That cap prevents fee shocks from one block while still letting the fee climb quickly across several full blocks.",
    "title": "Ethereum Base Fee: 12.5% Maximum Rise | AutoCat",
    "desc": "EIP-1559 adjusts the base fee per block by up to 12.5 percent toward the gas target, which is half of the block gas limit, so a completely full block raises it by exactly 12.5 percent and a half-full…",
    "keywords": "crypto gas basefee 12 5, ethereum · gas & fees, why can the ethereum base fee rise by at most 12.5 percent per block",
    "lede": "The base fee follows a deterministic formula from the previous block's gas usage relative to the target.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-1559 adjusts the base fee per block by up to 12.5 percent toward the gas target, which is half of the block gas limit, so a completely full block raises it by exactly 12.5 percent and a half-full block leaves it unchanged."
      },
      {
        "b": "Most common cause.",
        "t": "A user expected the base fee to double in one block and the transaction landed at a lower price."
      },
      {
        "b": "The fix.",
        "t": "Use the base fee update formula, not a guess, when predicting the next block's base fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The base fee follows a deterministic formula from the previous block's gas usage relative to the target."
        ],
        "code": {
          "lines": [
            "target = blockGasLimit / 2",
            "if gasUsed > target: baseFee *= 1 + 0.125 * (gasUsed - target) / target",
            "if gasUsed < target: baseFee decreases proportionally",
            "// max change per block: +/- 12.5%"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user expected the base fee to double in one block and the transaction landed at a lower price.",
          "The fee estimator used a jump larger than the protocol allows and overpaid.",
          "Blocks were below target for several blocks and the base fee fell steadily."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the base fee update formula, not a guess, when predicting the next block's base fee.",
          "Set maxFeePerGas to cover a few blocks of increases if time matters.",
          "Watch the gas usage relative to target to see whether fees are rising or falling."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can the Ethereum base fee rise by at most 12.5 percent per block?",
        "a": "EIP-1559 adjusts the base fee per block by up to 12.5 percent toward the gas target, which is half of the block gas limit, so a completely full block raises it by exactly 12.5 percent and a half-full block leaves it unchanged. That cap prevents fee shocks from one block while still letting the fee climb quickly across several full blocks."
      },
      {
        "q": "What is the gas target?",
        "a": "It is half the block gas limit, so a half-full block keeps the base fee unchanged."
      },
      {
        "q": "Can the base fee fall fast?",
        "a": "Yes, it falls by up to 12.5 percent per block when blocks are empty."
      },
      {
        "q": "Who receives the base fee?",
        "a": "The base fee is burned and no validator receives any of it, only the tip goes to the proposer."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-eth-validator-consolidation-eip-7251.html",
        "t": "What is EIP-7251 validator consolidation and the 2048 ETH maximum effective balance?",
        "d": "EIP-7251, part of Pectra, raises the maximum effective balance of an Ethereum validator from 32 ETH to 2,048 ETH and lets a validator…"
      }
    ]
  },
  {
    "slug": "crypto-gas-blob-base-fee-update",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How does the blob base fee change from block to block after EIP-4844?",
    "shortQ": "The blob base fee uses its own EIP-1559 style curve with a target of three blobs per block and a maximum of six, moving by up to about 12.5 percent per block toward the target. When rollups post more blobs than the target the fee rises, which is why rollup L1 fees spike when several chains are busy at once.",
    "title": "EIP-4844 Blob Base Fee Update Rule | AutoCat",
    "desc": "The blob base fee uses its own EIP-1559 style curve with a target of three blobs per block and a maximum of six, moving by up to about 12.5 percent per block toward the target.",
    "keywords": "crypto gas blob base fee, ethereum · gas & fees, how does the blob base fee change from block to block after eip-4844",
    "lede": "Blobs have a separate fee market from execution gas, so L1 data costs for L2 users follow the blob curve rather than the base fee.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The blob base fee uses its own EIP-1559 style curve with a target of three blobs per block and a maximum of six, moving by up to about 12.5 percent per block toward the target."
      },
      {
        "b": "Why it happens.",
        "t": "Several rollups posted blobs in the same blocks and the L1 data fee on L2 rose sharply."
      },
      {
        "b": "What to do.",
        "t": "Check the blob base fee, not only the execution base fee, when pricing a blob transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Blobs have a separate fee market from execution gas, so L1 data costs for L2 users follow the blob curve rather than the base fee."
        ],
        "code": {
          "lines": [
            "blob target: 3 blobs per block, max 6",
            "blob_base_fee update: same exponential formula as base fee",
            "blob gas per blob: 131,072",
            "// max change per block ~12.5%"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Several rollups posted blobs in the same blocks and the L1 data fee on L2 rose sharply.",
          "A user compared blob fee with execution base fee and could not reconcile the two.",
          "A blob transaction was priced below the current blob base fee and was not included."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the blob base fee, not only the execution base fee, when pricing a blob transaction.",
          "Expect L2 L1 fees to rise when many rollups post data in the same blocks.",
          "Use the latest block's excess blob gas to calculate the next blob base fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the blob base fee change from block to block after EIP-4844?",
        "a": "The blob base fee uses its own EIP-1559 style curve with a target of three blobs per block and a maximum of six, moving by up to about 12.5 percent per block toward the target. When rollups post more blobs than the target the fee rises, which is why rollup L1 fees spike when several chains are busy at once."
      },
      {
        "q": "Are blobs priced in gwei like gas?",
        "a": "Yes, blob base fee is in wei per blob gas with its own per-block update."
      },
      {
        "q": "How much data is one blob?",
        "a": "One blob carries 131,072 bytes of data, which rollups post to make transaction data cheap."
      },
      {
        "q": "Does a blob transaction pay the normal base fee too?",
        "a": "Yes, it pays for execution gas and the blob base fee separately."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "How long is the Ethereum validator exit queue, and where does my ETH go after exiting?",
        "d": "Ethereum limits how many validators can exit per epoch; after your exit epoch a fixed withdrawability delay passes and a sweep sends the 32…"
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      }
    ]
  },
  {
    "slug": "crypto-gas-priority-fee-goes-to-validator",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Where does the priority fee go after EIP-1559?",
    "shortQ": "After EIP-1559 the base fee is burned and the priority fee, the tip above the base fee, goes to the validator that proposes the block. So the more you set maxPriorityFeePerGas, the more the proposer receives directly, and builders include your transaction based on that tip plus any MEV it brings.",
    "title": "Ethereum Priority Fee: Goes to the Block Proposer | AutoCat",
    "desc": "After EIP-1559 the base fee is burned and the priority fee, the tip above the base fee, goes to the validator that proposes the block.",
    "keywords": "crypto gas priority fee goes, ethereum · gas & fees, where does the priority fee go after eip-1559",
    "lede": "Two fee components, base fee burned and tip paid to the block proposer, replaced the single gas price of the legacy model.",
    "short": [
      {
        "b": "In short.",
        "t": "After EIP-1559 the base fee is burned and the priority fee, the tip above the base fee, goes to the validator that proposes the block."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected the whole fee to go to the validator and wondered why most of it disappeared."
      },
      {
        "b": "How to resolve it.",
        "t": "Remember that only the tip above the base fee reaches the validator."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Two fee components, base fee burned and tip paid to the block proposer, replaced the single gas price of the legacy model."
        ],
        "code": {
          "lines": [
            "base fee -> burned",
            "priority fee (tip) -> block proposer / builder payout",
            "// receipt: effectiveGasPrice = baseFee + tip",
            "total fee = gasUsed x effectiveGasPrice"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected the whole fee to go to the validator and wondered why most of it disappeared.",
          "A tip set too low during congestion got the transaction excluded from blocks.",
          "A validator commission view was read as if it included the tip from every transaction."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Remember that only the tip above the base fee reaches the validator.",
          "Raise maxPriorityFeePerGas to make a transaction more attractive in a busy block.",
          "Read the base fee and tip separately when estimating what a validator earns."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the priority fee go after EIP-1559?",
        "a": "After EIP-1559 the base fee is burned and the priority fee, the tip above the base fee, goes to the validator that proposes the block. So the more you set maxPriorityFeePerGas, the more the proposer receives directly, and builders include your transaction based on that tip plus any MEV it brings."
      },
      {
        "q": "Is any of the fee burned?",
        "a": "Yes, the base fee is burned and removed from ETH supply, while only the tip is paid out."
      },
      {
        "q": "Does a higher tip help land faster?",
        "a": "It makes the transaction more profitable for the proposer, which helps in congestion."
      },
      {
        "q": "Where is the tip visible?",
        "a": "In the transaction receipt as effectiveGasPrice minus the block's base fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eip-1559-optimal-priority-fee-estimation.html",
        "t": "How do I estimate maxPriorityFeePerGas for an Ethereum transaction?",
        "d": "Nodes expose eth_maxPriorityFeePerGas (a suggested tip) and recent blocks show what tips were actually paid. For a normal transaction, take…"
      },
      {
        "h": "/qa/crypto-eth-eth-getlogs-topics-events.html",
        "t": "How do eth_getLogs and topics work, and how do I decode a contract event?",
        "d": "An Ethereum event logs an address, up to four topics and a data blob; topics[0] is the keccak256 hash of the event signature and the…"
      }
    ]
  },
  {
    "slug": "crypto-gas-legacy-type-0-tx-after-1559",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How does a legacy type 0 transaction work after EIP-1559?",
    "shortQ": "A legacy transaction sets a single gasPrice, and after EIP-1559 the protocol treats it as maxFeePerGas equals maxPriorityFeePerGas equals gasPrice, so the sender pays gasPrice as long as it is at least the base fee. If the block base fee rises above the legacy gas price the transaction is not included.",
    "title": "Legacy Type 0 Gas Price After EIP-1559 | AutoCat",
    "desc": "A legacy transaction sets a single gasPrice, and after EIP-1559 the protocol treats it as maxFeePerGas equals maxPriorityFeePerGas equals gasPrice, so the sender pays gasPrice as long as it is at…",
    "keywords": "crypto gas legacy type 0, ethereum · gas & fees, how does a legacy type 0 transaction work after eip-1559",
    "lede": "The protocol maps a legacy gas price into both the fee cap and the tip, which is why legacy transactions behave like a type 2 with equal fields.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A legacy transaction sets a single gasPrice, and after EIP-1559 the protocol treats it as maxFeePerGas equals maxPriorityFeePerGas equals gasPrice, so the sender pays gasPrice as long as it is at least the base fee."
      },
      {
        "b": "Common trigger.",
        "t": "A legacy transaction sat unmined because the base fee rose above its gas price."
      },
      {
        "b": "What fixes it.",
        "t": "Prefer type 2 transactions so the tip and max fee can be set separately."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The protocol maps a legacy gas price into both the fee cap and the tip, which is why legacy transactions behave like a type 2 with equal fields."
        ],
        "code": {
          "lines": [
            "legacy gasPrice -> maxFeePerGas = gasPrice, maxPriorityFeePerGas = gasPrice",
            "if gasPrice < baseFee: not includable",
            "// effective price = gasPrice (tip = gasPrice - baseFee)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A legacy transaction sat unmined because the base fee rose above its gas price.",
          "The user expected a refund like a type 2 max fee and there was none beyond unused gas.",
          "A wallet forced legacy mode and lost the ability to cap the tip separately."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer type 2 transactions so the tip and max fee can be set separately.",
          "Replace a stuck legacy transaction with the same nonce and a higher gas price.",
          "Check the base fee before sending a legacy transaction during congestion."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a legacy type 0 transaction work after EIP-1559?",
        "a": "A legacy transaction sets a single gasPrice, and after EIP-1559 the protocol treats it as maxFeePerGas equals maxPriorityFeePerGas equals gasPrice, so the sender pays gasPrice as long as it is at least the base fee. If the block base fee rises above the legacy gas price the transaction is not included."
      },
      {
        "q": "Can a legacy transaction pay below base fee?",
        "a": "No, if its gas price is below the base fee it cannot be included in the block."
      },
      {
        "q": "Does a legacy transaction get a refund?",
        "a": "Unused gas is not charged, but there is no separate max fee refund because the price is fixed."
      },
      {
        "q": "Are type 2 transactions always cheaper?",
        "a": "They let you price the tip properly, which usually avoids overpaying."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-selfdestruct-eip-6780.html",
        "t": "Why doesn't SELFDESTRUCT delete my contract anymore after EIP-6780?",
        "d": "EIP-6780, activated with Dencun in March 2024, changed SELFDESTRUCT so a contract is only deleted when it was created in the same…"
      },
      {
        "h": "/qa/crypto-ethereum-mev-sandwich-slippage.html",
        "t": "Why did my swap get sandwiched, and how do I stop it?",
        "d": "A sandwich bot sees your pending swap in the public mempool, buys ahead of you to push the price up, lets your swap execute at the worse…"
      }
    ]
  },
  {
    "slug": "crypto-gas-type-2-maxfee-below-basefee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why is my type 2 transaction not mined when maxFeePerGas is below the base fee?",
    "shortQ": "A type 2 transaction is only includable when its maxFeePerGas is at least the block's base fee, because the base fee must be paid in full and the protocol caps the total at maxFeePerGas. Once the base fee drops to your cap the transaction can be included, so a low cap means waiting until the network cools down.",
    "title": "Type 2 Transaction Below Base Fee: Not Mined | AutoCat",
    "desc": "A type 2 transaction is only includable when its maxFeePerGas is at least the block's base fee, because the base fee must be paid in full and the protocol caps the total at maxFeePerGas.",
    "keywords": "crypto gas type 2 maxfee, ethereum · gas & fees, why is my type 2 transaction not mined when maxfeepergas is below the base fee",
    "lede": "The fee cap sets the highest base fee a transaction can pay, and miners cannot include it when the base fee exceeds that cap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A type 2 transaction is only includable when its maxFeePerGas is at least the block's base fee, because the base fee must be paid in full and the protocol caps the total at maxFeePerGas."
      },
      {
        "b": "Most common cause.",
        "t": "The maxFeePerGas was set too close to the current base fee and the next block's base fee rose."
      },
      {
        "b": "The fix.",
        "t": "Set maxFeePerGas to at least two times the current base fee when speed matters."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The fee cap sets the highest base fee a transaction can pay, and miners cannot include it when the base fee exceeds that cap."
        ],
        "code": {
          "lines": [
            "includable if maxFeePerGas >= block.baseFee",
            "tip = min(maxPriorityFeePerGas, maxFeePerGas - baseFee)",
            "// if baseFee > maxFeePerGas -> waiting in mempool"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The maxFeePerGas was set too close to the current base fee and the next block's base fee rose.",
          "The fee estimator returned a low value while the network was spiking.",
          "The wallet's suggested fee did not update before the transaction was sent."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set maxFeePerGas to at least two times the current base fee when speed matters.",
          "Replace the transaction with the same nonce and a higher cap if you cannot wait.",
          "Check the current base fee and recent trend before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my type 2 transaction not mined when maxFeePerGas is below the base fee?",
        "a": "A type 2 transaction is only includable when its maxFeePerGas is at least the block's base fee, because the base fee must be paid in full and the protocol caps the total at maxFeePerGas. Once the base fee drops to your cap the transaction can be included, so a low cap means waiting until the network cools down."
      },
      {
        "q": "Will it ever be mined?",
        "a": "Yes, it becomes includable as soon as the base fee falls to or below its maxFeePerGas cap."
      },
      {
        "q": "Does it cost anything while waiting?",
        "a": "No, a pending transaction is not charged until it is included."
      },
      {
        "q": "What happens if I resend with the same nonce?",
        "a": "The replacement with a higher fee replaces the pending one if the gas price bump meets the node's rule."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-ethereum-ens-reverse-record-missing.html",
        "t": "Why does my ENS name not display for my address even though forward resolution works?",
        "d": "The name a wallet shows beside an address comes from a reverse record that the address sets in ENS, not from the name's own address record;…"
      },
      {
        "h": "/qa/crypto-eth-erc721-vs-erc1155.html",
        "t": "What is the difference between ERC-721 and ERC-1155 NFTs?",
        "d": "ERC-721 gives every token a unique ID with its own owner and one token per contract ID, while ERC-1155 is a multi-token standard where a…"
      }
    ]
  },
  {
    "slug": "crypto-gas-access-list-type-1-savings",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "When does an EIP-2930 access list transaction save money?",
    "shortQ": "A type 1 access list transaction declares addresses and storage slots up front and pays 2,400 gas per address and 1,900 per slot, which warms them for the execution. It saves gas only when the call would otherwise touch those slots cold and the warming discount exceeds the list's own cost, so it is mostly useful for contracts that touch the same slots across many calls.",
    "title": "EIP-2930 Access List Transactions Explained | AutoCat",
    "desc": "A type 1 access list transaction declares addresses and storage slots up front and pays 2,400 gas per address and 1,900 per slot, which warms them for the execution.",
    "keywords": "crypto gas access list type, ethereum · gas & fees, when does an eip-2930 access list transaction save money",
    "lede": "The access list pays a small upfront cost to avoid the 2,100 cold access charge during the call.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A type 1 access list transaction declares addresses and storage slots up front and pays 2,400 gas per address and 1,900 per slot, which warms them for the execution."
      },
      {
        "b": "Why it happens.",
        "t": "An access list was added to a call that never touched those slots and the transaction paid more."
      },
      {
        "b": "What to do.",
        "t": "Add an access list only for slots and addresses the call will use cold."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The access list pays a small upfront cost to avoid the 2,100 cold access charge during the call."
        ],
        "code": {
          "lines": [
            "access list: 2,400 per address, 1,900 per storage slot",
            "cold access during call: 2,100 per address/slot",
            "// saving only if the list warms items that would be cold",
            "// type 2 transactions can also carry an access list"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An access list was added to a call that never touched those slots and the transaction paid more.",
          "The list used an address that was already warm from the previous call and produced no saving.",
          "A type 1 transaction was used where type 2 with an access list would also work."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add an access list only for slots and addresses the call will use cold.",
          "Measure the gas difference with and without the list on a fork before committing.",
          "Prefer type 2 transactions that can include an access list when you need dynamic fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does an EIP-2930 access list transaction save money?",
        "a": "A type 1 access list transaction declares addresses and storage slots up front and pays 2,400 gas per address and 1,900 per slot, which warms them for the execution. It saves gas only when the call would otherwise touch those slots cold and the warming discount exceeds the list's own cost, so it is mostly useful for contracts that touch the same slots across many calls."
      },
      {
        "q": "Can a type 2 transaction have an access list?",
        "a": "Yes, the access list field exists in type 1 and type 2 transactions."
      },
      {
        "q": "Is an access list ever required?",
        "a": "No, an access list is an optional gas optimization and is never required for a transaction."
      },
      {
        "q": "Does an access list guarantee lower gas?",
        "a": "No, it can cost more when the items would have been warm anyway."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      },
      {
        "h": "/qa/crypto-ethereum-withdrawal-credentials-mismatch.html",
        "t": "How do I change Ethereum validator withdrawal credentials from 0x00 to 0x01 or 0x02?",
        "d": "A validator deposited with 0x00 BLS withdrawal credentials cannot withdraw until its credentials are changed to a 0x01 execution address,…"
      }
    ]
  },
  {
    "slug": "crypto-gas-calldata-floor-eip-7623",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "What is EIP-7623's calldata floor and when does it apply?",
    "shortQ": "EIP-7623 sets a floor on transaction gas based on the calldata tokens, so a transaction cannot pay less than roughly ten times its calldata tokens plus the base 21,000 even if it uses very little execution gas. It targets data-heavy transactions such as inscriptions and blob-like posting on L1, which previously paid only the cheap calldata byte cost.",
    "title": "EIP-7623 Calldata Floor Explained | AutoCat",
    "desc": "EIP-7623 sets a floor on transaction gas based on the calldata tokens, so a transaction cannot pay less than roughly ten times its calldata tokens plus the base 21,000 even if it uses very little…",
    "keywords": "crypto gas calldata floor eip, ethereum · gas & fees, what is eip-7623's calldata floor and when does it apply",
    "lede": "The floor makes mostly-data transactions pay more than the per-byte gas while leaving normal contract calls unaffected.",
    "short": [
      {
        "b": "In short.",
        "t": "EIP-7623 sets a floor on transaction gas based on the calldata tokens, so a transaction cannot pay less than roughly ten times its calldata tokens plus the base 21,000 even if it uses very little execution gas."
      },
      {
        "b": "Usual trigger.",
        "t": "A data-posting transaction that used to be cheap became much more expensive after the floor."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare the calldata token floor with the standard gas before choosing L1 calldata for data."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The floor makes mostly-data transactions pay more than the per-byte gas while leaving normal contract calls unaffected."
        ],
        "code": {
          "lines": [
            "tokens = zeroBytes x 1 + nonZeroBytes x 4",
            "floorGas = 21,000 + tokens x 10",
            "gasUsed = max(standardGas, floorGas)",
            "// normal calls: standardGas is above the floor"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A data-posting transaction that used to be cheap became much more expensive after the floor.",
          "An estimate that only counted calldata bytes missed the floor and was too low.",
          "An app that stores data in calldata on L1 had to move to blobs or an L2."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the calldata token floor with the standard gas before choosing L1 calldata for data.",
          "Move data-heavy use cases to blobs or L2 data availability.",
          "Use a node with the post-Pectra rules for accurate gas estimates."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is EIP-7623's calldata floor and when does it apply?",
        "a": "EIP-7623 sets a floor on transaction gas based on the calldata tokens, so a transaction cannot pay less than roughly ten times its calldata tokens plus the base 21,000 even if it uses very little execution gas. It targets data-heavy transactions such as inscriptions and blob-like posting on L1, which previously paid only the cheap calldata byte cost."
      },
      {
        "q": "Does it affect normal swaps?",
        "a": "No, normal swaps use far more execution gas than the calldata floor, so they are unaffected."
      },
      {
        "q": "What counts as a calldata token?",
        "a": "Each zero byte counts as one token and each non-zero byte counts as four tokens for the floor calculation."
      },
      {
        "q": "When did it activate?",
        "a": "The calldata floor was introduced with the Pectra upgrade and applies to new transactions after it."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-eth-eth-getlogs-topics-events.html",
        "t": "How do eth_getLogs and topics work, and how do I decode a contract event?",
        "d": "An Ethereum event logs an address, up to four topics and a data blob; topics[0] is the keccak256 hash of the event signature and the…"
      },
      {
        "h": "/qa/crypto-ethereum-validator-slashing-penalty.html",
        "t": "Can an Ethereum validator be slashed, and what happens to staked ETH?",
        "d": "A validator is slashed for a provable consensus fault such as double-signing or a surround vote; it loses an immediate penalty of about…"
      }
    ]
  },
  {
    "slug": "crypto-gas-exceeds-block-gas-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why is my transaction rejected for exceeding the block gas limit?",
    "shortQ": "A single transaction cannot set a gas limit higher than the block gas limit, which is 36 million gas after Pectra, so a deployment or complex call that estimates above it is rejected before entering the mempool. Splitting the work into several transactions or deploying smaller contracts brings the requirement under the block limit.",
    "title": "Transaction Exceeds Block Gas Limit | AutoCat",
    "desc": "A single transaction cannot set a gas limit higher than the block gas limit, which is 36 million gas after Pectra, so a deployment or complex call that estimates above it is rejected before entering…",
    "keywords": "crypto gas exceeds block gas, ethereum · gas & fees, why is my transaction rejected for exceeding the block gas limit",
    "lede": "The block gas limit is a ceiling for each block and for any one transaction inside it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A single transaction cannot set a gas limit higher than the block gas limit, which is 36 million gas after Pectra, so a deployment or complex call that estimates above it is rejected before entering the mempool."
      },
      {
        "b": "Common trigger.",
        "t": "A contract constructor or initialization call needed more gas than one block allows."
      },
      {
        "b": "What fixes it.",
        "t": "Split the operation into several transactions or smaller contracts."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The block gas limit is a ceiling for each block and for any one transaction inside it."
        ],
        "code": {
          "lines": [
            "block gas limit: 36,000,000 (after Pectra; target 18M)",
            "require(tx.gasLimit <= block.gasLimit)",
            "// deploy too large -> split contracts or reduce initcode",
            "// complex batch -> split into multiple transactions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A contract constructor or initialization call needed more gas than one block allows.",
          "The gas limit was set to an inflated number above the block gas limit.",
          "A batch transaction packed too many operations into one call."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Split the operation into several transactions or smaller contracts.",
          "Reduce the initialization work in the constructor and move it to separate calls.",
          "Check the block gas limit from the latest block before setting a limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my transaction rejected for exceeding the block gas limit?",
        "a": "A single transaction cannot set a gas limit higher than the block gas limit, which is 36 million gas after Pectra, so a deployment or complex call that estimates above it is rejected before entering the mempool. Splitting the work into several transactions or deploying smaller contracts brings the requirement under the block limit."
      },
      {
        "q": "Can the block gas limit change?",
        "a": "Yes, validators adjust it within a small range and upgrades like Pectra raised it."
      },
      {
        "q": "Does it affect a normal transfer?",
        "a": "No, a plain transfer uses 21,000 gas, far below the 36 million block gas limit."
      },
      {
        "q": "Is one transaction limited to half the block?",
        "a": "Only by target economics, not by a hard rule; the hard cap is the block gas limit."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      },
      {
        "h": "/qa/crypto-eip-2929-cold-warm-access-gas.html",
        "t": "What are cold and warm access costs in EIP-2929?",
        "d": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap). A…"
      }
    ]
  },
  {
    "slug": "crypto-gas-contract-deployment-base-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "What is the base gas cost of deploying a contract on Ethereum?",
    "shortQ": "A contract creation transaction pays 21,000 intrinsic gas plus 32,000 for the creation and 6 gas per 32-byte word of initcode, then the constructor execution and 200 gas per deployed byte of code. Large contracts therefore cost millions of gas, and the EIP-170 24 KB code size cap also keeps deployment under the block limit.",
    "title": "Contract Deployment Gas: Base Cost Breakdown | AutoCat",
    "desc": "A contract creation transaction pays 21,000 intrinsic gas plus 32,000 for the creation and 6 gas per 32-byte word of initcode, then the constructor execution and 200 gas per deployed byte of code.",
    "keywords": "crypto gas contract deployment base, ethereum · gas & fees, what is the base gas cost of deploying a contract on ethereum",
    "lede": "Deployment combines transaction intrinsic cost, creation premium, initcode hashing and code deposit, which is why bytecode size dominates the fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A contract creation transaction pays 21,000 intrinsic gas plus 32,000 for the creation and 6 gas per 32-byte word of initcode, then the constructor execution and 200 gas per deployed byte of code."
      },
      {
        "b": "Most common cause.",
        "t": "A contract with large embedded data blew past the estimate because of the 200 gas per byte deposit."
      },
      {
        "b": "The fix.",
        "t": "Keep deployed bytecode small and move large data off chain or into separate libraries."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Deployment combines transaction intrinsic cost, creation premium, initcode hashing and code deposit, which is why bytecode size dominates the fee."
        ],
        "code": {
          "lines": [
            "21,000 base + 32,000 creation + initcode cost",
            "initcode: 2 gas per 32-byte word? plus floor cost",
            "code deposit: 200 gas per deployed byte",
            "max code size: 24,576 bytes (EIP-170)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A contract with large embedded data blew past the estimate because of the 200 gas per byte deposit.",
          "The constructor looped over initialization data and added execution cost on top.",
          "The contract exceeded the 24 KB size cap and deployment failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep deployed bytecode small and move large data off chain or into separate libraries.",
          "Estimate with the real constructor arguments on a fork before deploying.",
          "Check the deployed size against the 24 KB EIP-170 cap."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the base gas cost of deploying a contract on Ethereum?",
        "a": "A contract creation transaction pays 21,000 intrinsic gas plus 32,000 for the creation and 6 gas per 32-byte word of initcode, then the constructor execution and 200 gas per deployed byte of code. Large contracts therefore cost millions of gas, and the EIP-170 24 KB code size cap also keeps deployment under the block limit."
      },
      {
        "q": "Why does code cost 200 gas per byte?",
        "a": "The EVM charges 200 gas per deployed byte because new code becomes part of the stored account state."
      },
      {
        "q": "Do constructor arguments cost gas?",
        "a": "Yes, they are part of the initcode and the transaction calldata."
      },
      {
        "q": "Can I split a large contract?",
        "a": "Yes, with libraries or separate contracts called via delegatecall or interfaces."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-ethereum-ens-reverse-record-missing.html",
        "t": "Why does my ENS name not display for my address even though forward resolution works?",
        "d": "The name a wallet shows beside an address comes from a reverse record that the address sets in ENS, not from the name's own address record;…"
      },
      {
        "h": "/qa/crypto-eip-2929-cold-warm-access-gas.html",
        "t": "What are cold and warm access costs in EIP-2929?",
        "d": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap). A…"
      }
    ]
  },
  {
    "slug": "crypto-gas-transfer-to-new-address-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Does sending ETH to a brand-new address cost more gas?",
    "shortQ": "A plain transfer to an address that has never held ETH still costs 21,000 gas, because creating the recipient account from zero balance is charged as a new account cost of 25,000 gas only when the value is non-zero and the account did not exist. That extra charge is part of the 21,000 total for a simple transfer to a new EOA, and it is not charged when the value is zero or the account already exists.",
    "title": "ETH Transfer to a New Address: Gas Cost | AutoCat",
    "desc": "A plain transfer to an address that has never held ETH still costs 21,000 gas, because creating the recipient account from zero balance is charged as a new account cost of 25,000 gas only when the…",
    "keywords": "crypto gas transfer to new, ethereum · gas & fees, does sending eth to a brand-new address cost more gas",
    "lede": "The new-account surcharge applies when a transfer gives value to an empty account, which changes the gas of the first send to a fresh address.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A plain transfer to an address that has never held ETH still costs 21,000 gas, because creating the recipient account from zero balance is charged as a new account cost of 25,000 gas only when the value is non-zero and the account did not exist."
      },
      {
        "b": "Why it happens.",
        "t": "The first transfer to a fresh address cost more than later transfers to the same address."
      },
      {
        "b": "What to do.",
        "t": "Expect the first value transfer to a new address to cost more gas than later ones."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The new-account surcharge applies when a transfer gives value to an empty account, which changes the gas of the first send to a fresh address."
        ],
        "code": {
          "lines": [
            "transfer to existing EOA: 21,000 gas",
            "transfer to new EOA with value: 21,000 + 25,000 new account cost (part of intrinsic)",
            "zero-value transfer to new address: no new-account cost",
            "// transfer to a new contract: fallback code runs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The first transfer to a fresh address cost more than later transfers to the same address.",
          "A zero-value transfer was compared with a value transfer and the gas difference was unexpected.",
          "A contract sent ETH with a fixed 21,000 gas limit to a new address and the call failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Expect the first value transfer to a new address to cost more gas than later ones.",
          "Let estimateGas compute the cost rather than hardcoding 21,000 for new destinations.",
          "Zero-value transfers to a new address avoid the new account surcharge."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does sending ETH to a brand-new address cost more gas?",
        "a": "A plain transfer to an address that has never held ETH still costs 21,000 gas, because creating the recipient account from zero balance is charged as a new account cost of 25,000 gas only when the value is non-zero and the account did not exist. That extra charge is part of the 21,000 total for a simple transfer to a new EOA, and it is not charged when the value is zero or the account already exists."
      },
      {
        "q": "Is the surcharge still 25,000?",
        "a": "The new account cost is 25,000 gas when a non-zero value is sent to an account that did not exist."
      },
      {
        "q": "Does this apply on L2s?",
        "a": "L2s follow the same EVM gas rule for new accounts, but their gas prices are far lower."
      },
      {
        "q": "Does sending to a contract count as new?",
        "a": "A contract account already exists once deployed, so only the fallback execution applies."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-ethereum-nonce-too-high-reset.html",
        "t": "Why does MetaMask or Rabby say 'Nonce too high' and how do I reset the account?",
        "d": "The nonce must be the next number the chain expects for the address; a wallet that cached a higher nonce after switching RPCs, restoring a…"
      },
      {
        "h": "/qa/crypto-ethereum-ens-reverse-record-missing.html",
        "t": "Why does my ENS name not display for my address even though forward resolution works?",
        "d": "The name a wallet shows beside an address comes from a reverse record that the address sets in ENS, not from the name's own address record;…"
      }
    ]
  },
  {
    "slug": "crypto-gas-eth-maxpriorityfeepergas-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Where does eth_maxPriorityFeePerGas get its value?",
    "shortQ": "eth_maxPriorityFeePerGas is a node-side suggestion based on the tips of recent transactions in recent blocks, and different clients and node versions compute it differently. It is a hint for a typical tip, not a quote for your transaction, so use eth_feeHistory or your own recent-block analysis when inclusion time matters.",
    "title": "eth_maxPriorityFeePerGas Source Explained | AutoCat",
    "desc": "eth_maxPriorityFeePerGas is a node-side suggestion based on the tips of recent transactions in recent blocks, and different clients and node versions compute it differently.",
    "keywords": "crypto gas eth maxpriorityfeepergas source, ethereum · gas & fees, where does eth_maxpriorityfeepergas get its value",
    "lede": "The method returns the node's heuristic tip suggestion rather than a market quote from an order book.",
    "short": [
      {
        "b": "In short.",
        "t": "eth_maxPriorityFeePerGas is a node-side suggestion based on the tips of recent transactions in recent blocks, and different clients and node versions compute it differently."
      },
      {
        "b": "Usual trigger.",
        "t": "The suggestion was low during congestion and the transaction waited several blocks."
      },
      {
        "b": "How to resolve it.",
        "t": "Use eth_feeHistory reward percentiles for a data-driven tip."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The method returns the node's heuristic tip suggestion rather than a market quote from an order book."
        ],
        "code": {
          "lines": [
            "eth_maxPriorityFeePerGas -> suggested tip in wei",
            "eth_feeHistory(blockCount, newestBlock, rewardPercentiles) -> real tips per block",
            "// geth suggestion is a percentile of recent tips"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The suggestion was low during congestion and the transaction waited several blocks.",
          "Two RPC providers returned different suggestions because they ran different clients.",
          "The value was treated as a guaranteed tip for the next block."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use eth_feeHistory reward percentiles for a data-driven tip.",
          "Treat eth_maxPriorityFeePerGas as a floor suggestion and raise it when in a hurry.",
          "Compare suggestions across the providers you use if you route sends to several."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does eth_maxPriorityFeePerGas get its value?",
        "a": "eth_maxPriorityFeePerGas is a node-side suggestion based on the tips of recent transactions in recent blocks, and different clients and node versions compute it differently. It is a hint for a typical tip, not a quote for your transaction, so use eth_feeHistory or your own recent-block analysis when inclusion time matters."
      },
      {
        "q": "Is the suggestion per block?",
        "a": "The suggestion is based on recent blocks' tips and can change from one block to the next."
      },
      {
        "q": "Can the suggested tip be zero?",
        "a": "Yes, on a quiet network many clients return a small or zero suggestion."
      },
      {
        "q": "Is the value in gwei or wei?",
        "a": "The RPC returns the value in wei as a hex string, so convert it before displaying gwei."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
        "d": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own…"
      },
      {
        "h": "/qa/crypto-eth-transaction-types-0x0-to-0x4.html",
        "t": "What are Ethereum transaction types 0x0, 0x1, 0x2, 0x3 and 0x4?",
        "d": "Ethereum encodes a transaction type in its first byte: 0x0 is legacy with a single gas price, 0x1 is EIP-2930 with an access list, 0x2 is…"
      }
    ]
  },
  {
    "slug": "crypto-gas-feehistory-reward-percentiles",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "How do I read eth_feeHistory reward percentiles?",
    "shortQ": "eth_feeHistory returns baseFeePerGas for each block in a range plus, for each block, the priority fees paid at the percentiles you request, with the oldest block's reward array empty by convention. Use rewardPercentiles such as 10, 50 and 90 to see the typical and high tips per block, and the next base fee comes from the last base fee entry.",
    "title": "eth_feeHistory: Base Fee and Reward Percentiles | AutoCat",
    "desc": "eth_feeHistory returns baseFeePerGas for each block in a range plus, for each block, the priority fees paid at the percentiles you request, with the oldest block's reward array empty by convention.",
    "keywords": "crypto gas feehistory reward percentiles, ethereum · gas & fees, how do i read eth_feehistory reward percentiles",
    "lede": "The feeHistory method gives both the base fee trend and a distribution of paid tips, which is what fee estimators build on.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "eth_feeHistory returns baseFeePerGas for each block in a range plus, for each block, the priority fees paid at the percentiles you request, with the oldest block's reward array empty by convention."
      },
      {
        "b": "Common trigger.",
        "t": "The reward array for the first block was empty and the caller indexed it as a value."
      },
      {
        "b": "What fixes it.",
        "t": "Skip reward[0] or offset the index for it, since the oldest block has no reward data."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The feeHistory method gives both the base fee trend and a distribution of paid tips, which is what fee estimators build on."
        ],
        "code": {
          "lines": [
            "eth_feeHistory(4, 'latest', [10, 50, 90])",
            "-> { oldestBlock, baseFeePerGas: [b0,b1,b2,b3,next], gasUsedRatio: [...], reward: [[],[t1],[t2],[t3]] }",
            "// reward[i] entries are hex wei priority fees per percentile"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The reward array for the first block was empty and the caller indexed it as a value.",
          "The percentiles were not sorted ascending and the response looked wrong.",
          "The next base fee was taken from the first entry instead of the last."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Skip reward[0] or offset the index for it, since the oldest block has no reward data.",
          "Pass percentiles in ascending order and align the result array index with yours.",
          "Use the last baseFeePerGas entry as the next block's predicted base fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read eth_feeHistory reward percentiles?",
        "a": "eth_feeHistory returns baseFeePerGas for each block in a range plus, for each block, the priority fees paid at the percentiles you request, with the oldest block's reward array empty by convention. Use rewardPercentiles such as 10, 50 and 90 to see the typical and high tips per block, and the next base fee comes from the last base fee entry."
      },
      {
        "q": "What does gasUsedRatio tell me?",
        "a": "It is the ratio of gas used to the block gas limit, which predicts the base fee direction."
      },
      {
        "q": "Are the returned values hex?",
        "a": "Yes, quantities are hex strings in wei and percentiles are numbers in the request."
      },
      {
        "q": "Does every provider support percentiles?",
        "a": "Most modern clients do, but older nodes may ignore the parameter."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eth-gas-estimate-add-margin.html",
        "t": "Should I add a margin to estimateGas before setting the gas limit?",
        "d": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage…"
      },
      {
        "h": "/qa/crypto-eth-validator-consolidation-eip-7251.html",
        "t": "What is EIP-7251 validator consolidation and the 2048 ETH maximum effective balance?",
        "d": "EIP-7251, part of Pectra, raises the maximum effective balance of an Ethereum validator from 32 ETH to 2,048 ETH and lets a validator…"
      }
    ]
  },
  {
    "slug": "crypto-gas-wallet-gwei-display-l2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why does gas in gwei look different between Ethereum and an L2 in my wallet?",
    "shortQ": "Gwei is just one billion wei, and L2 gas prices are far lower than Ethereum's, so a wallet may show a fraction of a gwei like 0.005 gwei while its fee in dollars is driven by the L1 data fee. Always compare the total fee in ETH for the specific transaction rather than the gwei number, since the two components are priced differently.",
    "title": "Gas Price Display: L1 vs L2 | AutoCat",
    "desc": "Gwei is just one billion wei, and L2 gas prices are far lower than Ethereum's, so a wallet may show a fraction of a gwei like 0.005 gwei while its fee in dollars is driven by the L1 data fee.",
    "keywords": "crypto gas wallet gwei display, ethereum · gas & fees, why does gas in gwei look different between ethereum and an l2 in my wallet",
    "lede": "The gas price unit is the same on both chains, but the L2 execution price and the L1 data cost are separate numbers that a single gwei figure hides.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Gwei is just one billion wei, and L2 gas prices are far lower than Ethereum's, so a wallet may show a fraction of a gwei like 0.005 gwei while its fee in dollars is driven by the L1 data fee."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet showed a tiny gwei price and the user expected a near-zero fee while the L1 fee was larger."
      },
      {
        "b": "The fix.",
        "t": "Compare total fee in ETH from a simulation or the receipt."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The gas price unit is the same on both chains, but the L2 execution price and the L1 data cost are separate numbers that a single gwei figure hides."
        ],
        "code": {
          "lines": [
            "1 gwei = 1e9 wei",
            "L2 fee = L2 gas x L2 gas price + L1 data fee",
            "// a 0.005 gwei L2 price can still have a larger L1 fee",
            "// compare total ETH, not gwei"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet showed a tiny gwei price and the user expected a near-zero fee while the L1 fee was larger.",
          "The L2 gas price was compared with Ethereum's base fee directly.",
          "A fee estimator only used the L2 gas price and missed the L1 data part."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare total fee in ETH from a simulation or the receipt.",
          "Read the L1 data fee separately on OP Stack chains via the gas price oracle predeploy.",
          "Remember gwei is only a unit; the total fee is what is charged."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does gas in gwei look different between Ethereum and an L2 in my wallet?",
        "a": "Gwei is just one billion wei, and L2 gas prices are far lower than Ethereum's, so a wallet may show a fraction of a gwei like 0.005 gwei while its fee in dollars is driven by the L1 data fee. Always compare the total fee in ETH for the specific transaction rather than the gwei number, since the two components are priced differently."
      },
      {
        "q": "Is 1 gwei the same on every chain?",
        "a": "Yes, 1 gwei is 1e9 wei everywhere, but the gas price per unit differs by chain."
      },
      {
        "q": "Why is the L2 gas price so low?",
        "a": "L2 execution is cheap because it does not run on every Ethereum validator."
      },
      {
        "q": "What dominates an L2 fee?",
        "a": "For small transactions the L1 data fee often dominates the L2 execution fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eip-6780-selfdestruct-same-transaction.html",
        "t": "What changed in SELFDESTRUCT with EIP-6780?",
        "d": "After EIP-6780 (Dencun), SELFDESTRUCT only deletes an account and its storage if the contract was created in the same transaction. For…"
      },
      {
        "h": "/qa/crypto-eth-create-vs-create2-contract-address.html",
        "t": "How is an Ethereum contract address calculated with CREATE versus CREATE2?",
        "d": "CREATE derives the address from the sender and its nonce as keccak256(rlp([sender, nonce]))[12:], while CREATE2 derives it from 0xff, the…"
      }
    ]
  },
  {
    "slug": "crypto-gas-transfer-contract-fallback-out-of-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why does an ETH transfer to a contract run out of gas with 21,000?",
    "shortQ": "A 21,000 gas limit only pays for intrinsic cost and leaves nothing for code, so a transfer to a contract that has a receive or fallback function needs the limit from estimateGas, which includes that code. A contract with a complex fallback can require far more than 21,000 gas and will revert out of gas with a hardcoded limit.",
    "title": "ETH Transfer to Contract: Out of Gas on Fallback | AutoCat",
    "desc": "A 21,000 gas limit only pays for intrinsic cost and leaves nothing for code, so a transfer to a contract that has a receive or fallback function needs the limit from estimateGas, which includes that…",
    "keywords": "crypto gas transfer contract fallback, ethereum · gas & fees, why does an eth transfer to a contract run out of gas with 21,000",
    "lede": "Sending ETH to a contract runs its code, and the gas limit must cover that execution in addition to the base cost.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A 21,000 gas limit only pays for intrinsic cost and leaves nothing for code, so a transfer to a contract that has a receive or fallback function needs the limit from estimateGas, which includes that code."
      },
      {
        "b": "Why it happens.",
        "t": "The transfer was built with a hardcoded 21,000 gas limit to a contract address."
      },
      {
        "b": "What to do.",
        "t": "Use estimateGas for any transfer to a contract address."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Sending ETH to a contract runs its code, and the gas limit must cover that execution in addition to the base cost."
        ],
        "code": {
          "lines": [
            "to EOA: 21,000 gas",
            "to contract with receive(): 21,000 + fallback gas",
            "// estimateGas accounts for the fallback",
            "// sending with .transfer(amount) forwards only 2,300 gas (legacy)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transfer was built with a hardcoded 21,000 gas limit to a contract address.",
          "The contract's receive function wrote storage and needed far more gas.",
          "A legacy Solidity transfer() call forwarded a small stipend that was not enough."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use estimateGas for any transfer to a contract address.",
          "Avoid hardcoded gas limits in scripts that may send to contracts.",
          "Use call with an explicit gas limit instead of Solidity's transfer for contract recipients."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an ETH transfer to a contract run out of gas with 21,000?",
        "a": "A 21,000 gas limit only pays for intrinsic cost and leaves nothing for code, so a transfer to a contract that has a receive or fallback function needs the limit from estimateGas, which includes that code. A contract with a complex fallback can require far more than 21,000 gas and will revert out of gas with a hardcoded limit."
      },
      {
        "q": "Is the fee charged when the transfer fails?",
        "a": "Yes, the gas used up to the point of the revert is charged even though the transfer did not happen."
      },
      {
        "q": "How much gas does a simple receive cost?",
        "a": "A receive that only accepts ETH costs a little above 21,000; one that writes storage costs much more."
      },
      {
        "q": "Does this happen for token contracts?",
        "a": "Token contracts usually reject plain ETH transfers, so the call reverts for that reason instead."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps gas trackers and receipts use."
      },
      {
        "h": "/qa/crypto-eth-missed-attestation-penalty.html",
        "t": "How much does a validator lose for missing an attestation, and what triggers the inactivity leak?",
        "d": "A missed attestation costs only the reward it would have earned that epoch, a small fraction of a percent of the 32 ETH stake per day, but…"
      },
      {
        "h": "/qa/crypto-ethereum-mev-sandwich-slippage.html",
        "t": "Why did my swap get sandwiched, and how do I stop it?",
        "d": "A sandwich bot sees your pending swap in the public mempool, buys ahead of you to push the price up, lets your swap execute at the worse…"
      }
    ]
  },
  {
    "slug": "crypto-gas-zero-priority-fee-still-included",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Will a transaction with zero priority fee still be included?",
    "shortQ": "Yes, a type 2 transaction with maxPriorityFeePerGas of zero is valid and pays only the base fee, so it can be included when the base fee is at or below its max fee cap and the block has space. On a quiet network it lands quickly, but during congestion blocks are usually full and the proposer prefers transactions with a positive tip.",
    "title": "Zero Priority Fee Transaction: Will It Mine? | AutoCat",
    "desc": "Yes, a type 2 transaction with maxPriorityFeePerGas of zero is valid and pays only the base fee, so it can be included when the base fee is at or below its max fee cap and the block has space.",
    "keywords": "crypto gas zero priority fee, ethereum · gas & fees, will a transaction with zero priority fee still be included",
    "lede": "A zero tip is valid protocol-wise; inclusion then depends only on the base fee cap and block space competition.",
    "short": [
      {
        "b": "In short.",
        "t": "Yes, a type 2 transaction with maxPriorityFeePerGas of zero is valid and pays only the base fee, so it can be included when the base fee is at or below its max fee cap and the block has space."
      },
      {
        "b": "Usual trigger.",
        "t": "The transaction waited many blocks during congestion because its tip was zero."
      },
      {
        "b": "How to resolve it.",
        "t": "Send a zero tip only when the network is quiet."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "A zero tip is valid protocol-wise; inclusion then depends only on the base fee cap and block space competition."
        ],
        "code": {
          "lines": [
            "maxPriorityFeePerGas = 0, maxFeePerGas = baseFee + margin",
            "includable if maxFeePerGas >= block.baseFee",
            "// during congestion blocks are full -> lower tip waits longer"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction waited many blocks during congestion because its tip was zero.",
          "The base fee rose above the max fee cap and the zero-tip transaction became unincludable.",
          "A wallet treated a zero priority fee as invalid and refused to send."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send a zero tip only when the network is quiet.",
          "Replace the transaction with a positive tip if it has waited more than a couple of blocks.",
          "Keep maxFeePerGas generous enough for the base fee to rise while the transaction waits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will a transaction with zero priority fee still be included?",
        "a": "Yes, a type 2 transaction with maxPriorityFeePerGas of zero is valid and pays only the base fee, so it can be included when the base fee is at or below its max fee cap and the block has space. On a quiet network it lands quickly, but during congestion blocks are usually full and the proposer prefers transactions with a positive tip."
      },
      {
        "q": "Is a zero priority fee allowed in a type 2 transaction?",
        "a": "Yes, the protocol accepts a maxPriorityFeePerGas of zero in a type 2 transaction without complaint."
      },
      {
        "q": "Do validators accept zero-tip transactions?",
        "a": "They do when there is space; competition from higher tips pushes them later."
      },
      {
        "q": "Can a zero-tip transaction be replaced?",
        "a": "Yes, send another transaction with the same nonce and a higher fee so nodes replace the pending one."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-selfdestruct-eip-6780.html",
        "t": "Why doesn't SELFDESTRUCT delete my contract anymore after EIP-6780?",
        "d": "EIP-6780, activated with Dencun in March 2024, changed SELFDESTRUCT so a contract is only deleted when it was created in the same…"
      },
      {
        "h": "/qa/crypto-eth-gas-estimate-add-margin.html",
        "t": "Should I add a margin to estimateGas before setting the gas limit?",
        "d": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage…"
      }
    ]
  },
  {
    "slug": "crypto-gas-basefee-falls-below-target",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "Why does the Ethereum base fee drop when blocks are below target?",
    "shortQ": "When a block uses less than the gas target of half the block limit, EIP-1559 lowers the next block's base fee in proportion to the shortfall, down to a 12.5 percent decrease for a completely empty block. The falling fee pulls transactions back when demand is low, which is why gas gets cheap on weekends and quiet hours.",
    "title": "Base Fee Drops When Blocks Are Not Full | AutoCat",
    "desc": "When a block uses less than the gas target of half the block limit, EIP-1559 lowers the next block's base fee in proportion to the shortfall, down to a 12.5 percent decrease for a completely empty…",
    "keywords": "crypto gas basefee falls below, ethereum · gas & fees, why does the ethereum base fee drop when blocks are below target",
    "lede": "The base fee moves toward the level that fills blocks to half capacity, falling on empty blocks and rising on full ones.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "When a block uses less than the gas target of half the block limit, EIP-1559 lowers the next block's base fee in proportion to the shortfall, down to a 12.5 percent decrease for a completely empty block."
      },
      {
        "b": "Common trigger.",
        "t": "The base fee dropped a lot over a quiet period and a high max fee overpaid the effective price."
      },
      {
        "b": "What fixes it.",
        "t": "Re-estimate fees right before sending so you use the current lower base fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The base fee moves toward the level that fills blocks to half capacity, falling on empty blocks and rising on full ones."
        ],
        "code": {
          "lines": [
            "target = blockGasLimit / 2",
            "gasUsed < target -> baseFee *= 1 - 0.125 * (target - gasUsed) / target",
            "empty block -> -12.5%",
            "half-full block -> unchanged"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The base fee dropped a lot over a quiet period and a high max fee overpaid the effective price.",
          "A stale estimate from a busy hour was used during a quiet hour.",
          "A fee estimator assumed the base fee could not fall faster than 10 percent per block."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Re-estimate fees right before sending so you use the current lower base fee.",
          "Set maxFeePerGas from the current base fee rather than an hour-old value.",
          "Watch gasUsedRatio below 0.5 in eth_feeHistory to see the fee trending down."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the Ethereum base fee drop when blocks are below target?",
        "a": "When a block uses less than the gas target of half the block limit, EIP-1559 lowers the next block's base fee in proportion to the shortfall, down to a 12.5 percent decrease for a completely empty block. The falling fee pulls transactions back when demand is low, which is why gas gets cheap on weekends and quiet hours."
      },
      {
        "q": "How fast can the base fee fall?",
        "a": "It falls by up to 12.5 percent per block when a block uses almost no gas."
      },
      {
        "q": "Does it ever hit zero?",
        "a": "No, the base fee keeps decreasing toward a very small positive number but does not reach zero."
      },
      {
        "q": "Why did my transaction pay more than the current fee?",
        "a": "Your effective price depends on the block it landed in, not the later lower base fee."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-calldata-batch-bloating-gas.html",
        "t": "Why does calldata size affect my Ethereum transaction fee so much?",
        "d": "Before blobs, and still for normal transactions, calldata is charged in execution gas: 4 gas per zero byte and 16 gas per non-zero byte…"
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
        "d": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own…"
      }
    ]
  },
  {
    "slug": "crypto-gas-block-gas-target-vs-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas & Fees",
    "question": "What is the difference between the block gas limit and the gas target?",
    "shortQ": "The block gas limit is the hard cap on gas a block can include, 36 million after Pectra, while the gas target is half of that and is the level at which the base fee stays unchanged. Blocks below the target lower the base fee and blocks above it raise it, so the target is the fee mechanism's balancing point rather than a limit.",
    "title": "Ethereum Block Gas Limit vs Gas Target | AutoCat",
    "desc": "The block gas limit is the hard cap on gas a block can include, 36 million after Pectra, while the gas target is half of that and is the level at which the base fee stays unchanged.",
    "keywords": "crypto gas block gas target, ethereum · gas & fees, what is the difference between the block gas limit and the gas target",
    "lede": "Validators set the hard limit within a small range, and the protocol treats half of it as the target for base fee adjustment.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The block gas limit is the hard cap on gas a block can include, 36 million after Pectra, while the gas target is half of that and is the level at which the base fee stays unchanged."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction was rejected for exceeding the block gas limit while the target was far lower."
      },
      {
        "b": "The fix.",
        "t": "Use the target, half the limit, when predicting the next base fee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Validators set the hard limit within a small range, and the protocol treats half of it as the target for base fee adjustment."
        ],
        "code": {
          "lines": [
            "block gas limit: 36,000,000 (Pectra mainnet)",
            "target = limit / 2 = 18,000,000",
            "base fee unchanged when gasUsed == target",
            "// validator can vote to move the limit by small steps per block"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction was rejected for exceeding the block gas limit while the target was far lower.",
          "A user thought blocks could only use the target amount of gas.",
          "An estimator compared gasUsed to the limit instead of the target and misjudged the fee trend."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the target, half the limit, when predicting the next base fee.",
          "Check the latest blocks for the current block gas limit.",
          "Remember the hard cap is the block gas limit for any single transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between the block gas limit and the gas target?",
        "a": "The block gas limit is the hard cap on gas a block can include, 36 million after Pectra, while the gas target is half of that and is the level at which the base fee stays unchanged. Blocks below the target lower the base fee and blocks above it raise it, so the target is the fee mechanism's balancing point rather than a limit."
      },
      {
        "q": "Can the limit change?",
        "a": "Yes, validators can adjust the block gas limit within a bounded range and upgrades have raised it."
      },
      {
        "q": "Is the target hard-capped?",
        "a": "No, a block can go above the target up to the limit, at the cost of a higher base fee."
      },
      {
        "q": "Who sets the limit?",
        "a": "Validators signal the limit in blocks, and the protocol smooths it over time."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-ethereum-nonce-too-high-reset.html",
        "t": "Why does MetaMask or Rabby say 'Nonce too high' and how do I reset the account?",
        "d": "The nonce must be the next number the chain expects for the address; a wallet that cached a higher nonce after switching RPCs, restoring a…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-pending-vs-latest-gettransactioncount",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What is the difference between the pending and latest block tags in eth_getTransactionCount?",
    "shortQ": "The latest tag returns the nonce after the last mined block, while pending returns the nonce including transactions in the node's mempool that have not been mined yet. Wallets read pending to pick the next nonce when sending, and read latest to see what has actually settled.",
    "title": "Nonce: pending vs latest in eth_getTransactionCount | AutoCat",
    "desc": "The latest tag returns the nonce after the last mined block, while pending returns the nonce including transactions in the node's mempool that have not been mined yet.",
    "keywords": "crypto nonce pending vs latest, ethereum · nonce & stuck tx, what is the difference between the pending and latest block tags in eth_gettransactioncount",
    "lede": "The two tags differ by the pending transactions the node knows about, which changes the next nonce a sender should use.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The latest tag returns the nonce after the last mined block, while pending returns the nonce including transactions in the node's mempool that have not been mined yet."
      },
      {
        "b": "Why it happens.",
        "t": "A bot used latest for the next nonce while its previous transaction was still pending."
      },
      {
        "b": "What to do.",
        "t": "Use the pending nonce for the next transaction when earlier ones may still be in the mempool."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The two tags differ by the pending transactions the node knows about, which changes the next nonce a sender should use."
        ],
        "code": {
          "lines": [
            "eth_getTransactionCount(addr, 'latest')  -> mined nonce",
            "eth_getTransactionCount(addr, 'pending') -> mined + mempool txs",
            "// next tx nonce: use pending when the mempool has your txs",
            "// after a dropped tx: pending may still include it on some nodes"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A bot used latest for the next nonce while its previous transaction was still pending.",
          "A dropped transaction was still counted by one node's pending count and the next send collided.",
          "Two wallets sent from the same address using different nonce sources and one was rejected."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the pending nonce for the next transaction when earlier ones may still be in the mempool.",
          "Re-check with latest once earlier transactions confirm.",
          "Keep a local nonce counter per sender and reconcile it with pending after each send."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between the pending and latest block tags in eth_getTransactionCount?",
        "a": "The latest tag returns the nonce after the last mined block, while pending returns the nonce including transactions in the node's mempool that have not been mined yet. Wallets read pending to pick the next nonce when sending, and read latest to see what has actually settled."
      },
      {
        "q": "Does pending include transactions from all nodes?",
        "a": "No, it only includes what the node you query has in its mempool."
      },
      {
        "q": "Can pending return a nonce that never confirms?",
        "a": "Yes, if the pending transaction is dropped or replaced, the pending count returns."
      },
      {
        "q": "Which tag do wallets use?",
        "a": "Wallets usually read pending when building the next transaction from your account."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      }
    ]
  },
  {
    "slug": "crypto-nonce-gap-blocks-all-transactions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why are all my later Ethereum transactions stuck behind one pending one?",
    "shortQ": "Ethereum executes nonces strictly in order, so a pending transaction with a low nonce blocks every later transaction from the same account even if the later ones pay more. The fix is to resolve the blocking nonce: replace it with a higher fee, cancel it with a zero-value self transfer at the same nonce, or wait for it to be mined or dropped.",
    "title": "Nonce Gap: One Stuck Tx Blocks Later Ones | AutoCat",
    "desc": "Ethereum executes nonces strictly in order, so a pending transaction with a low nonce blocks every later transaction from the same account even if the later ones pay more.",
    "keywords": "crypto nonce gap blocks all, ethereum · nonce & stuck tx, why are all my later ethereum transactions stuck behind one pending one",
    "lede": "The protocol requires each nonce to be executed exactly once and in order, so a gap stalls the whole queue for that sender.",
    "short": [
      {
        "b": "In short.",
        "t": "Ethereum executes nonces strictly in order, so a pending transaction with a low nonce blocks every later transaction from the same account even if the later ones pay more."
      },
      {
        "b": "Usual trigger.",
        "t": "The stuck transaction had a fee cap below the current base fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Find the lowest pending nonce for the account and resolve that transaction first."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The protocol requires each nonce to be executed exactly once and in order, so a gap stalls the whole queue for that sender."
        ],
        "code": {
          "lines": [
            "nonce 10 pending (low fee) -> nonces 11,12 never mined",
            "// resolve 10: replace with same nonce + higher fee, or cancel",
            "// cannot skip a nonce; every 0,1,2... must be mined"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The stuck transaction had a fee cap below the current base fee.",
          "One transaction was sent with a low fee and several later ones were built on top of it.",
          "A wallet reset its local nonce state and reused a nonce that was already pending."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Find the lowest pending nonce for the account and resolve that transaction first.",
          "Replace it with the same nonce and a higher fee or cancel it with a zero-value self transfer.",
          "Use pending nonce plus a queue so later transactions wait for the lowest one."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are all my later Ethereum transactions stuck behind one pending one?",
        "a": "Ethereum executes nonces strictly in order, so a pending transaction with a low nonce blocks every later transaction from the same account even if the later ones pay more. The fix is to resolve the blocking nonce: replace it with a higher fee, cancel it with a zero-value self transfer at the same nonce, or wait for it to be mined or dropped."
      },
      {
        "q": "Can I send nonce 12 before 11 is mined?",
        "a": "It can enter the mempool but it will not be included until nonce 11 is mined."
      },
      {
        "q": "Will a later high-fee transaction push the stuck one?",
        "a": "No, each nonce needs its own inclusion; a later one cannot pay for the earlier."
      },
      {
        "q": "What if the stuck transaction is dropped?",
        "a": "Once dropped, the nonce returns to pending and you can send it again."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-nonce-replace-pending-same-nonce-higher-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do I replace a pending transaction with a higher fee?",
    "shortQ": "To replace a pending transaction, send a new transaction from the same account with the same nonce and a fee at least about 10 percent higher in both maxFeePerGas and maxPriorityFeePerGas. The node's mempool accepts it as a replacement and the higher-priced one wins once the block includes that nonce.",
    "title": "Replace a Pending Transaction: Same Nonce, Higher Fee | AutoCat",
    "desc": "To replace a pending transaction, send a new transaction from the same account with the same nonce and a fee at least about 10 percent higher in both maxFeePerGas and maxPriorityFeePerGas.",
    "keywords": "crypto nonce replace pending same, ethereum · nonce & stuck tx, how do i replace a pending transaction with a higher fee",
    "lede": "Replacement is just another transaction for the same nonce, and nodes require a fee bump before they drop the old one.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "To replace a pending transaction, send a new transaction from the same account with the same nonce and a fee at least about 10 percent higher in both maxFeePerGas and maxPriorityFeePerGas."
      },
      {
        "b": "Common trigger.",
        "t": "Only one of the two fee fields was raised and the node rejected it as underpriced."
      },
      {
        "b": "What fixes it.",
        "t": "Raise both maxFeePerGas and maxPriorityFeePerGas by at least 10 percent."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Replacement is just another transaction for the same nonce, and nodes require a fee bump before they drop the old one."
        ],
        "code": {
          "lines": [
            "// replacement rules (geth default)",
            "newMaxFee >= oldMaxFee * 1.10",
            "newPriority >= oldPriority * 1.10",
            "// same nonce, same sender; sign and send"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only one of the two fee fields was raised and the node rejected it as underpriced.",
          "The replacement was sent from a different account or with a different nonce.",
          "The bump was under 10 percent and the node kept both transactions."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Raise both maxFeePerGas and maxPriorityFeePerGas by at least 10 percent.",
          "Reuse the exact same nonce and sender address.",
          "Send the replacement through the same RPC endpoint that holds the original."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I replace a pending transaction with a higher fee?",
        "a": "To replace a pending transaction, send a new transaction from the same account with the same nonce and a fee at least about 10 percent higher in both maxFeePerGas and maxPriorityFeePerGas. The node's mempool accepts it as a replacement and the higher-priced one wins once the block includes that nonce."
      },
      {
        "q": "What if my wallet has no replace option?",
        "a": "Export or reconnect the key in a wallet with advanced nonce control, or send with a script."
      },
      {
        "q": "How many times can I replace?",
        "a": "Each replacement needs another 10 percent bump; very high fees may exceed the balance check."
      },
      {
        "q": "Does the old transaction still cost anything?",
        "a": "No, only the transaction that is actually mined is charged; the replaced original costs nothing."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      }
    ]
  },
  {
    "slug": "crypto-nonce-replacement-underpriced-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What does 'replacement transaction underpriced' mean?",
    "shortQ": "The error means you sent a transaction with the same nonce as a pending one but the fee increase did not meet the node's minimum bump, typically 10 percent on both maxFeePerGas and maxPriorityFeePerGas. Raise both fee fields above the threshold and resend to the same node that holds the original.",
    "title": "Replacement Transaction Underpriced Error | AutoCat",
    "desc": "The error means you sent a transaction with the same nonce as a pending one but the fee increase did not meet the node's minimum bump, typically 10 percent on both maxFeePerGas and…",
    "keywords": "crypto nonce replacement underpriced error, ethereum · nonce & stuck tx, what does 'replacement transaction underpriced' mean",
    "lede": "Nodes enforce a minimum price bump for a replacement so a sender cannot flood the mempool with same-nonce duplicates.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The error means you sent a transaction with the same nonce as a pending one but the fee increase did not meet the node's minimum bump, typically 10 percent on both maxFeePerGas and maxPriorityFeePerGas."
      },
      {
        "b": "Most common cause.",
        "t": "Only maxFeePerGas was raised and the priority fee stayed the same."
      },
      {
        "b": "The fix.",
        "t": "Increase both fee fields by more than the node's threshold."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Nodes enforce a minimum price bump for a replacement so a sender cannot flood the mempool with same-nonce duplicates."
        ],
        "code": {
          "lines": [
            "// error",
            "replacement transaction underpriced",
            "// fix: bump both fields >= +10%",
            "newMaxFee = oldMaxFee * 125n / 100n; newTip = oldTip * 125n / 100n"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only maxFeePerGas was raised and the priority fee stayed the same.",
          "The transaction was sent to a different RPC that had a higher replacement threshold.",
          "A legacy transaction (one gasPrice field) was replaced by a type 2 transaction with a lower effective price."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Increase both fee fields by more than the node's threshold.",
          "Send the replacement to the same node where the original is pending.",
          "Keep the same transaction type when replacing or price the new type above the old."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'replacement transaction underpriced' mean?",
        "a": "The error means you sent a transaction with the same nonce as a pending one but the fee increase did not meet the node's minimum bump, typically 10 percent on both maxFeePerGas and maxPriorityFeePerGas. Raise both fee fields above the threshold and resend to the same node that holds the original."
      },
      {
        "q": "Is the threshold always 10 percent?",
        "a": "Most clients default to 10 percent, but each node can configure its own price bump."
      },
      {
        "q": "Does this cost me anything?",
        "a": "A rejected replacement costs no gas because it never entered a block."
      },
      {
        "q": "What if the original has already mined?",
        "a": "Then the nonce is used and the replacement is rejected as nonce too low instead."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-cancel-zero-value-self-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do I cancel a pending transaction with a zero-value transfer to myself?",
    "shortQ": "Send a transaction from the same account with the same nonce, to your own address, with zero value and a fee higher than the pending one; when it mines, the original transaction can no longer execute. This costs gas to send, but it clears the nonce so later transactions are unblocked.",
    "title": "Cancel a Pending Tx: Zero-Value Self Transfer | AutoCat",
    "desc": "Send a transaction from the same account with the same nonce, to your own address, with zero value and a fee higher than the pending one; when it mines, the original transaction can no longer execute.",
    "keywords": "crypto nonce cancel zero value, ethereum · nonce & stuck tx, how do i cancel a pending transaction with a zero-value transfer to myself",
    "lede": "A nonce can only be used once, so spending it on a harmless self transfer permanently replaces the pending action.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Send a transaction from the same account with the same nonce, to your own address, with zero value and a fee higher than the pending one; when it mines, the original transaction can no longer execute."
      },
      {
        "b": "Why it happens.",
        "t": "The cancel transaction paid less than the stuck one and lost the nonce race."
      },
      {
        "b": "What to do.",
        "t": "Use the exact stuck nonce and a fee at least 10 percent higher than the original."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A nonce can only be used once, so spending it on a harmless self transfer permanently replaces the pending action."
        ],
        "code": {
          "lines": [
            "to: your address, value: 0, nonce: stuckNonce,",
            "maxFeePerGas / maxPriorityFeePerGas: raise >= 10%",
            "// once mined, the original nonce is consumed and the tx is dead"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The cancel transaction paid less than the stuck one and lost the nonce race.",
          "The cancel used a new nonce instead of the stuck one and did not replace anything.",
          "The account did not have enough balance for the cancel fee and the value check failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the exact stuck nonce and a fee at least 10 percent higher than the original.",
          "Send the cancel to your own address with zero value so nothing is lost.",
          "Check the receipt to confirm the cancel mined, not the original."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel a pending transaction with a zero-value transfer to myself?",
        "a": "Send a transaction from the same account with the same nonce, to your own address, with zero value and a fee higher than the pending one; when it mines, the original transaction can no longer execute. This costs gas to send, but it clears the nonce so later transactions are unblocked."
      },
      {
        "q": "Does canceling cost a fee?",
        "a": "Yes, the cancel transaction is mined and pays gas for its 21,000 gas."
      },
      {
        "q": "What if the original mines first?",
        "a": "Then the nonce is used and the cancel is rejected as nonce too low."
      },
      {
        "q": "Can I cancel several pending transactions?",
        "a": "Yes, send one cancel with the same nonce for each stuck transaction, lowest first."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-metamask-reset-account-activity.html",
        "t": "What does clearing MetaMask's activity tab data do?",
        "d": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account,…"
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      }
    ]
  },
  {
    "slug": "crypto-nonce-set-custom-nonce-metamask",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do I set a custom nonce in MetaMask?",
    "shortQ": "MetaMask exposes a Customize transaction nonce option in the advanced transaction settings, and in newer versions the advanced gas and nonce controls may need to be enabled in Settings, Advanced. You can then enter the stuck transaction's nonce to replace or cancel it, or the next nonce to fill a gap.",
    "title": "MetaMask Custom Nonce: Where the Setting Is | AutoCat",
    "desc": "MetaMask exposes a Customize transaction nonce option in the advanced transaction settings, and in newer versions the advanced gas and nonce controls may need to be enabled in Settings, Advanced.",
    "keywords": "crypto nonce set custom nonce, ethereum · nonce & stuck tx, how do i set a custom nonce in metamask",
    "lede": "The custom nonce field lets you override the nonce MetaMask would pick from its own pending state.",
    "short": [
      {
        "b": "In short.",
        "t": "MetaMask exposes a Customize transaction nonce option in the advanced transaction settings, and in newer versions the advanced gas and nonce controls may need to be enabled in Settings, Advanced."
      },
      {
        "b": "Usual trigger.",
        "t": "The custom nonce setting was disabled and the field was hidden in the send screen."
      },
      {
        "b": "How to resolve it.",
        "t": "Enable the custom nonce setting, then open the advanced section of the send screen."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The custom nonce field lets you override the nonce MetaMask would pick from its own pending state."
        ],
        "code": {
          "lines": [
            "Settings > Advanced > Customize transaction nonce (enable)",
            "// send screen: Advanced > Custom nonce",
            "// enter the pending nonce to replace or new nonce to gap-fill"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The custom nonce setting was disabled and the field was hidden in the send screen.",
          "The nonce used was already mined and MetaMask showed a nonce too low or already used error.",
          "The replacement fee was not bumped and the original stayed ahead."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Enable the custom nonce setting, then open the advanced section of the send screen.",
          "Enter the stuck transaction's nonce and raise the fee above it to replace.",
          "Confirm the nonce against the explorer's pending count before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a custom nonce in MetaMask?",
        "a": "MetaMask exposes a Customize transaction nonce option in the advanced transaction settings, and in newer versions the advanced gas and nonce controls may need to be enabled in Settings, Advanced. You can then enter the stuck transaction's nonce to replace or cancel it, or the next nonce to fill a gap."
      },
      {
        "q": "Where is the setting in newer versions?",
        "a": "It is under Settings, Advanced, and the field appears in the advanced options of the send flow."
      },
      {
        "q": "Can I use a nonce lower than the mined one?",
        "a": "No, a nonce that has already been mined is rejected as nonce too low by the node."
      },
      {
        "q": "Does MetaMask remember the custom nonce?",
        "a": "It applies to that transaction only; the next one returns to the automatic nonce."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-nonce-too-high-reset",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What does a nonce too high error mean and how do I fix it?",
    "shortQ": "Nonce too high means the transaction's nonce is ahead of the account's current pending nonce, which happens after a wallet reset, a restored seed with stale local state, or a custom nonce that skipped a number. Use the current pending nonce from the RPC instead of the wallet's local count, or reset the account's activity in the wallet to resync it.",
    "title": "Nonce Too High Error: Resetting Wallet Nonce | AutoCat",
    "desc": "Nonce too high means the transaction's nonce is ahead of the account's current pending nonce, which happens after a wallet reset, a restored seed with stale local state, or a custom nonce that…",
    "keywords": "crypto nonce too high reset, ethereum · nonce & stuck tx, what does a nonce too high error mean and how do i fix it",
    "lede": "The node knows the account's real pending nonce, so a local counter that is ahead of it produces the error.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Nonce too high means the transaction's nonce is ahead of the account's current pending nonce, which happens after a wallet reset, a restored seed with stale local state, or a custom nonce that skipped a number."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet was restored from a seed and counted nonces from zero while the account was already used."
      },
      {
        "b": "What fixes it.",
        "t": "Read eth_getTransactionCount with pending and use that number as the nonce."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The node knows the account's real pending nonce, so a local counter that is ahead of it produces the error."
        ],
        "code": {
          "lines": [
            "err: nonce too high",
            "eth_getTransactionCount(addr, 'pending') -> correct next nonce",
            "// MetaMask: Settings > Advanced > Clear activity tab data",
            "// or replace the tx with the correct nonce"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet was restored from a seed and counted nonces from zero while the account was already used.",
          "A test network was reset and the wallet kept its old local nonce counter.",
          "A custom nonce was set higher than the pending nonce by mistake."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read eth_getTransactionCount with pending and use that number as the nonce.",
          "Clear the wallet's activity data for that account to resync its nonce.",
          "Do not skip nonces; the gap blocks every transaction above it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a nonce too high error mean and how do I fix it?",
        "a": "Nonce too high means the transaction's nonce is ahead of the account's current pending nonce, which happens after a wallet reset, a restored seed with stale local state, or a custom nonce that skipped a number. Use the current pending nonce from the RPC instead of the wallet's local count, or reset the account's activity in the wallet to resync it."
      },
      {
        "q": "Is the error about my fee?",
        "a": "No, it is about the transaction's sequence number being ahead of the account's current nonce."
      },
      {
        "q": "Can a nonce gap be fixed manually?",
        "a": "Fill the missing nonce with a low-cost self transfer or cancel the higher ones."
      },
      {
        "q": "Will a testnet reset cause this?",
        "a": "Yes, a reset chain restarts nonces and the wallet's local count is then too high."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      }
    ]
  },
  {
    "slug": "crypto-nonce-too-low-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What does a nonce too low error mean?",
    "shortQ": "Nonce too low means a transaction with that nonce has already been mined or is already accepted, so the node rejects the new one as a duplicate or stale. It usually happens when a replacement was sent after the original had already landed, or when two devices sent from the same account without sharing nonce state.",
    "title": "Nonce Too Low Error Causes | AutoCat",
    "desc": "Nonce too low means a transaction with that nonce has already been mined or is already accepted, so the node rejects the new one as a duplicate or stale.",
    "keywords": "crypto nonce too low error, ethereum · nonce & stuck tx, what does a nonce too low error mean",
    "lede": "Each nonce is consumed once, so any transaction using a nonce at or below the mined count is rejected as too low.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Nonce too low means a transaction with that nonce has already been mined or is already accepted, so the node rejects the new one as a duplicate or stale."
      },
      {
        "b": "Most common cause.",
        "t": "The original transaction mined before the replacement was sent."
      },
      {
        "b": "The fix.",
        "t": "Check the original transaction's status before resending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Each nonce is consumed once, so any transaction using a nonce at or below the mined count is rejected as too low."
        ],
        "code": {
          "lines": [
            "err: nonce too low",
            "// check mined count",
            "eth_getTransactionCount(addr, 'latest') -> already >= tx nonce",
            "// check the original tx status before resending"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The original transaction mined before the replacement was sent.",
          "Two devices sent from the same account at the same nonce.",
          "A script resent the same nonce after a timeout while the first was already included."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the original transaction's status before resending.",
          "Read the latest nonce and use the next free one for a new transaction.",
          "Share nonce state between devices or use a pending nonce query before each send."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a nonce too low error mean?",
        "a": "Nonce too low means a transaction with that nonce has already been mined or is already accepted, so the node rejects the new one as a duplicate or stale. It usually happens when a replacement was sent after the original had already landed, or when two devices sent from the same account without sharing nonce state."
      },
      {
        "q": "Did the first transaction succeed?",
        "a": "Check its receipt by hash; nonce too low usually means it was mined."
      },
      {
        "q": "Can I still cancel it?",
        "a": "No, once mined the nonce is consumed and there is nothing to cancel."
      },
      {
        "q": "How do I avoid this on multiple devices?",
        "a": "Query pending nonce right before sending and avoid pre-building the same nonce twice."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-skipped-fill-gap-manually",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "I skipped a nonce by mistake; how do I fill the gap?",
    "shortQ": "Send a zero-value transaction to your own address using the missing nonce with a fee high enough to be mined, then the later transactions with higher nonces can be included. Filling a gap costs one cheap self transfer per missing nonce, and it works because the gossip of the later transactions stays in mempools until the missing nonce arrives.",
    "title": "Fill a Skipped Nonce Gap | AutoCat",
    "desc": "Send a zero-value transaction to your own address using the missing nonce with a fee high enough to be mined, then the later transactions with higher nonces can be included.",
    "keywords": "crypto nonce skipped fill gap, ethereum · nonce & stuck tx, i skipped a nonce by mistake; how do i fill the gap",
    "lede": "Nodes keep transactions with future nonces in a queued pool and only move them to executable when every lower nonce is mined.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Send a zero-value transaction to your own address using the missing nonce with a fee high enough to be mined, then the later transactions with higher nonces can be included."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet let a custom nonce jump ahead and left a gap behind."
      },
      {
        "b": "What to do.",
        "t": "Send a zero-value self transfer with each missing nonce in order."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Nodes keep transactions with future nonces in a queued pool and only move them to executable when every lower nonce is mined."
        ],
        "code": {
          "lines": [
            "// missing nonce N",
            "send { from: self, to: self, value: 0, nonce: N, gasPrice: current }",
            "// then N+1, N+2... become executable"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet let a custom nonce jump ahead and left a gap behind.",
          "A transaction with a lower nonce was dropped from the mempool after being replaced inconsistently.",
          "Two wallets shared an account and both used the same nonce interval."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send a zero-value self transfer with each missing nonce in order.",
          "Use a fee at or above the current market so the fill transaction mines quickly.",
          "Then confirm the later transactions enter blocks in nonce order."
        ]
      }
    ],
    "faq": [
      {
        "q": "I skipped a nonce by mistake; how do I fill the gap?",
        "a": "Send a zero-value transaction to your own address using the missing nonce with a fee high enough to be mined, then the later transactions with higher nonces can be included. Filling a gap costs one cheap self transfer per missing nonce, and it works because the gossip of the later transactions stays in mempools until the missing nonce arrives."
      },
      {
        "q": "Do the later transactions need to be resent?",
        "a": "Usually no, nodes keep queued future-nonce transactions and include them once the gap is filled."
      },
      {
        "q": "What if a node already dropped the later ones?",
        "a": "Resend them after filling the gap with the same nonce and fee."
      },
      {
        "q": "Can I skip more than one nonce?",
        "a": "Fill each missing nonce in order with one transaction per gap, starting from the lowest missing nonce."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-new-account-starts-zero",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why does a new Ethereum account start at nonce zero?",
    "shortQ": "Nonce counts the transactions sent from an account, starting at zero for an address that has never sent one, and the value is stored in state and only increments when a transaction from that account is executed. Receiving ETH does not change the nonce, so an account can hold funds and still be at nonce zero.",
    "title": "New Account Nonce Starts at Zero | AutoCat",
    "desc": "Nonce counts the transactions sent from an account, starting at zero for an address that has never sent one, and the value is stored in state and only increments when a transaction from that account…",
    "keywords": "crypto nonce new account starts, ethereum · nonce & stuck tx, why does a new ethereum account start at nonce zero",
    "lede": "The nonce is a property of the sender account, and it begins at zero when the account is created.",
    "short": [
      {
        "b": "In short.",
        "t": "Nonce counts the transactions sent from an account, starting at zero for an address that has never sent one, and the value is stored in state and only increments when a transaction from that account is executed."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected receiving ETH to change the nonce and used the wrong nonce for the first send."
      },
      {
        "b": "How to resolve it.",
        "t": "Use nonce zero for the very first transaction from a brand new account."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The nonce is a property of the sender account, and it begins at zero when the account is created."
        ],
        "code": {
          "lines": [
            "new account -> nonce 0",
            "each mined tx from the account -> nonce + 1",
            "receiving ETH -> nonce unchanged",
            "// 0x000 account nonce can be verified with eth_getTransactionCount"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected receiving ETH to change the nonce and used the wrong nonce for the first send.",
          "A brand new account's first transaction used nonce 1 and was queued forever.",
          "An account was restored after a mainnet use and its nonce was no longer zero."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use nonce zero for the very first transaction from a brand new account.",
          "Check eth_getTransactionCount instead of assuming the nonce.",
          "Remember that incoming transfers never change the nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a new Ethereum account start at nonce zero?",
        "a": "Nonce counts the transactions sent from an account, starting at zero for an address that has never sent one, and the value is stored in state and only increments when a transaction from that account is executed. Receiving ETH does not change the nonce, so an account can hold funds and still be at nonce zero."
      },
      {
        "q": "Does a contract account have a nonce?",
        "a": "Yes, a contract account has a nonce that counts its contract creations."
      },
      {
        "q": "Does an incoming transaction use the recipient's nonce?",
        "a": "No, only the sender's nonce is consumed; the recipient's nonce does not change on receiving."
      },
      {
        "q": "Can the nonce go backwards?",
        "a": "No, it only increases and the state never resets except on a chain reset."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-custom-nonce-replace-pending.html",
        "t": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
        "d": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-contract-address-deployment",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How does the sender nonce decide a deployed contract's address?",
    "shortQ": "A contract's address is the last 20 bytes of keccak of the sender's address and its nonce at the time of deployment, so the same deployer and nonce always produce the same address. That is why a replaced deployment or a different nonce order changes the deployed address, and why CREATE2 with a salt is used for deterministic addresses independent of nonce.",
    "title": "Contract Address from Sender and Nonce | AutoCat",
    "desc": "A contract's address is the last 20 bytes of keccak of the sender's address and its nonce at the time of deployment, so the same deployer and nonce always produce the same address.",
    "keywords": "crypto nonce contract address deployment, ethereum · nonce & stuck tx, how does the sender nonce decide a deployed contract's address",
    "lede": "Address derivation from sender and nonce is deterministic, which means nonce management directly controls deployment addresses.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A contract's address is the last 20 bytes of keccak of the sender's address and its nonce at the time of deployment, so the same deployer and nonce always produce the same address."
      },
      {
        "b": "Common trigger.",
        "t": "A deployment transaction was replaced and mined with a different nonce so the contract address was not the predicted one."
      },
      {
        "b": "What fixes it.",
        "t": "Predict the address from the deployer and the exact nonce and confirm the nonce before sending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Address derivation from sender and nonce is deterministic, which means nonce management directly controls deployment addresses."
        ],
        "code": {
          "lines": [
            "address = keccak256(rlp([sender, nonce]))[12:]",
            "// CREATE2",
            "address = keccak256(0xff ++ sender ++ salt ++ keccak256(initcode))[12:]",
            "// same nonce + same deployer -> same address"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A deployment transaction was replaced and mined with a different nonce so the contract address was not the predicted one.",
          "An init transaction from the deployer changed the nonce and shifted the predicted addresses for later contracts.",
          "The deployment was sent from a different account and the predicted address did not match."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Predict the address from the deployer and the exact nonce and confirm the nonce before sending.",
          "Use CREATE2 when the address must be independent of nonce.",
          "Avoid sending other transactions from the deployer before a deployment if addresses are hardcoded."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the sender nonce decide a deployed contract's address?",
        "a": "A contract's address is the last 20 bytes of keccak of the sender's address and its nonce at the time of deployment, so the same deployer and nonce always produce the same address. That is why a replaced deployment or a different nonce order changes the deployed address, and why CREATE2 with a salt is used for deterministic addresses independent of nonce."
      },
      {
        "q": "Does the contract's own nonce matter?",
        "a": "The contract's first address comes from the sender nonce; its own nonce counts contracts it creates later."
      },
      {
        "q": "Can I deploy to the same address twice?",
        "a": "Not with CREATE; once the address has code in that state a second deploy at the same nonce cannot happen."
      },
      {
        "q": "Does CREATE2 need a deployer nonce?",
        "a": "No, the address depends on the salt, the deployer and the init code."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-mempool-pending-expiry-hours",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How long does a pending Ethereum transaction stay in the mempool?",
    "shortQ": "Mempool entries are not kept forever: nodes evict transactions after a period, common defaults are several hours to a day, and the transaction is dropped when the pool fills or its fee falls far below the current minimum. Once dropped, the nonce becomes available again and a new transaction must be sent to actually do the work.",
    "title": "Pending Transaction Mempool Expiry | AutoCat",
    "desc": "Mempool entries are not kept forever: nodes evict transactions after a period, common defaults are several hours to a day, and the transaction is dropped when the pool fills or its fee falls far…",
    "keywords": "crypto nonce mempool pending expiry, ethereum · nonce & stuck tx, how long does a pending ethereum transaction stay in the mempool",
    "lede": "Each node keeps its own mempool with time and size limits, so an old pending transaction simply expires and is forgotten.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Mempool entries are not kept forever: nodes evict transactions after a period, common defaults are several hours to a day, and the transaction is dropped when the pool fills or its fee falls far below the current minimum."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction sat for hours below the network minimum fee and was evicted."
      },
      {
        "b": "The fix.",
        "t": "Check whether the transaction is still known to the node with eth_getTransactionByHash."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Each node keeps its own mempool with time and size limits, so an old pending transaction simply expires and is forgotten."
        ],
        "code": {
          "lines": [
            "// geth-like defaults",
            "lifetime ~3 hours (node configurable)",
            "price floor: min gas price per node",
            "// on drop: nonce released, tx no longer in mempool",
            "// check: eth_getTransactionByHash returns null"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction sat for hours below the network minimum fee and was evicted.",
          "The node restarted and its in-memory mempool was cleared.",
          "The transaction was replaced and the old one was removed from the pool."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether the transaction is still known to the node with eth_getTransactionByHash.",
          "If it was dropped, send the transaction again with the same nonce and a competitive fee.",
          "Use a fee high enough for the current market so it lands before expiry."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a pending Ethereum transaction stay in the mempool?",
        "a": "Mempool entries are not kept forever: nodes evict transactions after a period, common defaults are several hours to a day, and the transaction is dropped when the pool fills or its fee falls far below the current minimum. Once dropped, the nonce becomes available again and a new transaction must be sent to actually do the work."
      },
      {
        "q": "If it is dropped, was I charged?",
        "a": "No, a transaction that never enters a block is not charged any gas at all."
      },
      {
        "q": "Can a dropped transaction still land later?",
        "a": "Only if another node still has it and includes it; most nodes will have forgotten it."
      },
      {
        "q": "Does a replacement reset the timer?",
        "a": "The replacement is a new transaction and gets its own timer in the mempool."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-replace-vs-bitcoin-rbf",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How does replacing a pending transaction on Ethereum compare with Bitcoin RBF?",
    "shortQ": "On Ethereum replacement is built into the account model: sending another transaction with the same nonce and a higher fee is enough for nodes to replace the pending one. Bitcoin uses UTXOs and the replace-by-fee signal, so a transaction is only replaceable when it opted into RBF or a child pays for parent is used.",
    "title": "Ethereum Replacement vs Bitcoin RBF | AutoCat",
    "desc": "On Ethereum replacement is built into the account model: sending another transaction with the same nonce and a higher fee is enough for nodes to replace the pending one.",
    "keywords": "crypto nonce replace vs bitcoin, ethereum · nonce & stuck tx, how does replacing a pending transaction on ethereum compare with bitcoin rbf",
    "lede": "Ethereum's nonce makes replacement a normal transaction; Bitcoin needs the original to signal replaceability or a CPFP path.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "On Ethereum replacement is built into the account model: sending another transaction with the same nonce and a higher fee is enough for nodes to replace the pending one."
      },
      {
        "b": "Why it happens.",
        "t": "A Bitcoin transaction without RBF opted in could not be replaced, forcing a CPFP child."
      },
      {
        "b": "What to do.",
        "t": "On Ethereum, resend with the same nonce and higher fees to replace."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Ethereum's nonce makes replacement a normal transaction; Bitcoin needs the original to signal replaceability or a CPFP path."
        ],
        "table": {
          "head": [
            "Item",
            "Ethereum",
            "Bitcoin RBF"
          ],
          "rows": [
            [
              "Mechanism",
              "Same nonce, higher fee",
              "rbf sequence signal + higher fee"
            ],
            [
              "Opt in",
              "Always possible",
              "Original must signal"
            ],
            [
              "Alternative",
              "Cancel self-transfer",
              "CPFP child transaction"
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
          "A Bitcoin transaction without RBF opted in could not be replaced, forcing a CPFP child.",
          "The user looked for an RBF option in an Ethereum wallet and did not see one.",
          "The Ethereum replacement used a different nonce and created a gap instead of replacing."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "On Ethereum, resend with the same nonce and higher fees to replace.",
          "On Bitcoin, check whether the transaction signals RBF before trying to replace it.",
          "For a non-RBF Bitcoin transaction use CPFP to raise its effective fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does replacing a pending transaction on Ethereum compare with Bitcoin RBF?",
        "a": "On Ethereum replacement is built into the account model: sending another transaction with the same nonce and a higher fee is enough for nodes to replace the pending one. Bitcoin uses UTXOs and the replace-by-fee signal, so a transaction is only replaceable when it opted into RBF or a child pays for parent is used."
      },
      {
        "q": "Does Ethereum need an opt-in to replace?",
        "a": "No, any pending transaction can be replaced by one with the same nonce and a higher fee."
      },
      {
        "q": "What is CPFP?",
        "a": "Child pays for parent is a new transaction spending the unconfirmed output with a high fee to pull both in."
      },
      {
        "q": "Is replacement guaranteed?",
        "a": "Nodes accept valid replacements, but the original can still be mined first by another node."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-cancel-costs-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Does canceling a pending transaction cost gas?",
    "shortQ": "Yes. Cancellation on Ethereum is itself a transaction with the same nonce and a higher fee, so it costs the 21,000 gas of a self transfer plus any priority fee you set. If the original transaction mines first the cancel is rejected and costs nothing, but when the cancel wins it is charged.",
    "title": "Cancelling a Pending Transaction: Gas Cost | AutoCat",
    "desc": "Yes. Cancellation on Ethereum is itself a transaction with the same nonce and a higher fee, so it costs the 21,000 gas of a self transfer plus any priority fee you set.",
    "keywords": "crypto nonce cancel costs gas, ethereum · nonce & stuck tx, does canceling a pending transaction cost gas",
    "lede": "A cancel is a real on-chain transaction that spends the nonce, so it pays its own fee just like any transfer.",
    "short": [
      {
        "b": "In short.",
        "t": "Yes. Cancellation on Ethereum is itself a transaction with the same nonce and a higher fee, so it costs the 21,000 gas of a self transfer plus any priority fee you set."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected cancellation to be free and was surprised by the fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Budget the 21,000 gas plus a priority fee for the cancel."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A cancel is a real on-chain transaction that spends the nonce, so it pays its own fee just like any transfer."
        ],
        "code": {
          "lines": [
            "cancel tx: to self, value 0, nonce = stuck nonce",
            "cost = 21,000 gas x effective gas price",
            "// original tx never executes, no fee for it"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected cancellation to be free and was surprised by the fee.",
          "The cancel fee was lower than the stuck transaction's fee and it lost the race.",
          "Both the cancel and the original landed in different blocks and the nonce was used twice in the user's mental model."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Budget the 21,000 gas plus a priority fee for the cancel.",
          "Set the cancel fee above the stuck transaction's fee to win the replacement.",
          "Block both nonces or the earliest one; never send a cancel at a higher nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does canceling a pending transaction cost gas?",
        "a": "Yes. Cancellation on Ethereum is itself a transaction with the same nonce and a higher fee, so it costs the 21,000 gas of a self transfer plus any priority fee you set. If the original transaction mines first the cancel is rejected and costs nothing, but when the cancel wins it is charged."
      },
      {
        "q": "What if the cancel loses?",
        "a": "Then the original mines and the cancel is rejected as nonce too low, costing nothing."
      },
      {
        "q": "Can I cancel for less than the original fee?",
        "a": "No, a replacement must be priced higher than the transaction it replaces."
      },
      {
        "q": "Is cancelling cheaper than waiting?",
        "a": "It costs the 21,000 gas fee of a self transfer, but it unblocks the account immediately."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-custom-nonce-replace-pending.html",
        "t": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
        "d": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-arbitrum-ordering",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do nonces work on Arbitrum?",
    "shortQ": "Arbitrum keeps Ethereum's account nonce model and processes nonces in order, but the sequencer orders transactions first come first served, so a pending transaction is usually sequenced quickly. A stuck transaction on Arbitrum is mostly a fee below the L2 base fee floor rather than a long mempool wait, and the same replace-by-nonce approach works.",
    "title": "Arbitrum Nonce Ordering and Pending Transactions | AutoCat",
    "desc": "Arbitrum keeps Ethereum's account nonce model and processes nonces in order, but the sequencer orders transactions first come first served, so a pending transaction is usually sequenced quickly.",
    "keywords": "crypto nonce arbitrum ordering, ethereum · nonce & stuck tx, how do nonces work on arbitrum",
    "lede": "The nonce semantics carry over from Ethereum, while the sequencer's fast ordering changes what a stuck transaction looks like.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Arbitrum keeps Ethereum's account nonce model and processes nonces in order, but the sequencer orders transactions first come first served, so a pending transaction is usually sequenced quickly."
      },
      {
        "b": "Common trigger.",
        "t": "The transaction fee was below the L2 base fee and it stayed queued."
      },
      {
        "b": "What fixes it.",
        "t": "Raise the fee above the current L2 base fee and resend with the same nonce."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The nonce semantics carry over from Ethereum, while the sequencer's fast ordering changes what a stuck transaction looks like."
        ],
        "code": {
          "lines": [
            "eth_getTransactionCount(addr, 'pending') on Arbitrum RPC",
            "// same nonce replacement works",
            "// stuck likely due to fee below the L2 base fee floor"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction fee was below the L2 base fee and it stayed queued.",
          "A later transaction waited behind the low-fee one as on Ethereum.",
          "The user looked for a long mempool wait and missed a simple fee floor issue."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Raise the fee above the current L2 base fee and resend with the same nonce.",
          "Check the sequencer status page if the queue is long for all transactions.",
          "Read the pending nonce from the Arbitrum RPC before replacing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do nonces work on Arbitrum?",
        "a": "Arbitrum keeps Ethereum's account nonce model and processes nonces in order, but the sequencer orders transactions first come first served, so a pending transaction is usually sequenced quickly. A stuck transaction on Arbitrum is mostly a fee below the L2 base fee floor rather than a long mempool wait, and the same replace-by-nonce approach works."
      },
      {
        "q": "Does Arbitrum have a public mempool?",
        "a": "No, the sequencer orders transactions itself, so there is no public mempool to compete in."
      },
      {
        "q": "Do Arbitrum transactions expire?",
        "a": "A low-fee transaction can stay queued; once replaced by a higher-fee one it is gone."
      },
      {
        "q": "Is the nonce the same field as on Ethereum?",
        "a": "Yes, the account nonce semantics and RPC methods are the same."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-l2-nonce-model",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Do L2 chains use the same nonce model as Ethereum?",
    "shortQ": "Most EVM L2s, including OP Stack chains and Arbitrum, keep the Ethereum account nonce model, so each sender has a nonce that must be used in order and eth_getTransactionCount works the same way. Some zk chains use their own transaction types and nonce fields on top, so check the chain's transaction format before assuming a plain Ethereum nonce.",
    "title": "L2 Nonce Model: Same as Ethereum? | AutoCat",
    "desc": "Most EVM L2s, including OP Stack chains and Arbitrum, keep the Ethereum account nonce model, so each sender has a nonce that must be used in order and eth_getTransactionCount works the same way.",
    "keywords": "crypto nonce l2 nonce model, ethereum · nonce & stuck tx, do l2 chains use the same nonce model as ethereum",
    "lede": "EVM-equivalent chains inherit the account nonce, while zk-specific transaction envelopes can add their own nonce fields.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most EVM L2s, including OP Stack chains and Arbitrum, keep the Ethereum account nonce model, so each sender has a nonce that must be used in order and eth_getTransactionCount works the same way."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction built for an OP Stack L2 used the standard nonce but the zkSync transaction format needed a different field."
      },
      {
        "b": "The fix.",
        "t": "Use eth_getTransactionCount on the target L2 RPC to get that chain's nonce."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "EVM-equivalent chains inherit the account nonce, while zk-specific transaction envelopes can add their own nonce fields."
        ],
        "table": {
          "head": [
            "Chain family",
            "Nonce model"
          ],
          "rows": [
            [
              "OP Stack / Arbitrum",
              "Ethereum account nonce"
            ],
            [
              "zkSync Era",
              "Ethereum nonce + account transaction nonce field"
            ],
            [
              "Starknet",
              "Account-level nonce in the account contract"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction built for an OP Stack L2 used the standard nonce but the zkSync transaction format needed a different field.",
          "A wallet reused the L1 nonce for an L2 send from the same address and the transaction was queued.",
          "The user assumed names like nonce meant the same in a zk transaction type."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use eth_getTransactionCount on the target L2 RPC to get that chain's nonce.",
          "Read the L2's transaction type documentation before building raw transactions.",
          "Remember that L1 and L2 balances and nonces for the same address are independent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do L2 chains use the same nonce model as Ethereum?",
        "a": "Most EVM L2s, including OP Stack chains and Arbitrum, keep the Ethereum account nonce model, so each sender has a nonce that must be used in order and eth_getTransactionCount works the same way. Some zk chains use their own transaction types and nonce fields on top, so check the chain's transaction format before assuming a plain Ethereum nonce."
      },
      {
        "q": "Is my L1 nonce the same as my L2 nonce?",
        "a": "No, each chain tracks its own nonce for the same address independently of Ethereum."
      },
      {
        "q": "Can I use the same raw transaction on both?",
        "a": "No, different chain ids and fees make a transaction valid for only one chain."
      },
      {
        "q": "Do zkSync transactions have an extra nonce?",
        "a": "zkSync Era transaction types include their own nonce field in addition to the Ethereum nonce."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-pending-forever-no-block",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why does my transaction show pending forever?",
    "shortQ": "A transaction shows pending forever when its fee cap is below the current base fee, when an earlier nonce is missing, or when the node that accepted it no longer has it and the explorer keeps showing the last known state. Check the base fee against the fee cap, check the nonce gap, and query whether the node still returns the transaction by hash.",
    "title": "Transaction Pending Forever: Causes and Fixes | AutoCat",
    "desc": "A transaction shows pending forever when its fee cap is below the current base fee, when an earlier nonce is missing, or when the node that accepted it no longer has it and the explorer keeps showing…",
    "keywords": "crypto nonce pending forever no, ethereum · nonce & stuck tx, why does my transaction show pending forever",
    "lede": "Pending is a mempool state rather than a chain state, so a transaction can be waiting for a fee condition or already forgotten by nodes.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A transaction shows pending forever when its fee cap is below the current base fee, when an earlier nonce is missing, or when the node that accepted it no longer has it and the explorer keeps showing the last known state."
      },
      {
        "b": "Why it happens.",
        "t": "The fee cap was below the base fee and the transaction sat until the base fee fell."
      },
      {
        "b": "What to do.",
        "t": "Check the fee cap against the current base fee and raise it if needed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Pending is a mempool state rather than a chain state, so a transaction can be waiting for a fee condition or already forgotten by nodes."
        ],
        "code": {
          "lines": [
            "1. maxFeePerGas >= current base fee?",
            "2. any lower nonce still pending?",
            "3. eth_getTransactionByHash(hash) -> null means dropped",
            "// fix: replace or resend with proper fee"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee cap was below the base fee and the transaction sat until the base fee fell.",
          "A lower nonce was missing or stuck and blocked this one.",
          "The transaction was dropped by nodes after expiry and the explorer did not update."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the fee cap against the current base fee and raise it if needed.",
          "Resolve the lowest pending nonce first.",
          "If the node no longer knows the hash, resend with a fresh nonce and fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my transaction show pending forever?",
        "a": "A transaction shows pending forever when its fee cap is below the current base fee, when an earlier nonce is missing, or when the node that accepted it no longer has it and the explorer keeps showing the last known state. Check the base fee against the fee cap, check the nonce gap, and query whether the node still returns the transaction by hash."
      },
      {
        "q": "Can a pending transaction be pending for days?",
        "a": "It can appear pending on an explorer until nodes expire it, but it is no longer in any mempool."
      },
      {
        "q": "Is pending the same as submitted?",
        "a": "Submitted and pending both mean not mined; the explorer may use the terms differently."
      },
      {
        "q": "What should I do first?",
        "a": "Check the lowest pending nonce and the fee cap against the base fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-metamask-reset-account-activity.html",
        "t": "What does clearing MetaMask's activity tab data do?",
        "d": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account,…"
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-already-known-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What does 'already known' mean when I resend a transaction?",
    "shortQ": "Already known means the node already has a transaction with that exact hash in its mempool, so your resend was a duplicate of bytes it already holds. It does not mean the transaction was mined or rejected; if you want to speed it up, send a replacement with the same nonce and higher fees instead of resending the identical bytes.",
    "title": "Already Known: Resent Transaction Error | AutoCat",
    "desc": "Already known means the node already has a transaction with that exact hash in its mempool, so your resend was a duplicate of bytes it already holds.",
    "keywords": "crypto nonce already known error, ethereum · nonce & stuck tx, what does 'already known' mean when i resend a transaction",
    "lede": "The hash identifies the transaction bytes, so an identical resend is deduplicated by the node as already seen.",
    "short": [
      {
        "b": "In short.",
        "t": "Already known means the node already has a transaction with that exact hash in its mempool, so your resend was a duplicate of bytes it already holds."
      },
      {
        "b": "Usual trigger.",
        "t": "The same signed transaction was rebroadcast to the same node."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat already known as still pending and keep polling the receipt."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The hash identifies the transaction bytes, so an identical resend is deduplicated by the node as already seen."
        ],
        "code": {
          "lines": [
            "err: already known",
            "hash = keccak(serialized signed tx)",
            "// identical bytes -> same hash -> known to node",
            "// to speed up: new tx, same nonce, higher fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The same signed transaction was rebroadcast to the same node.",
          "A retry loop resent identical bytes after a timeout.",
          "The app treated already known as a failure and stopped polling the receipt."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat already known as still pending and keep polling the receipt.",
          "To speed it up, build a new transaction with the same nonce and higher fee.",
          "Avoid resending identical bytes in a tight loop; it adds no new information."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'already known' mean when I resend a transaction?",
        "a": "Already known means the node already has a transaction with that exact hash in its mempool, so your resend was a duplicate of bytes it already holds. It does not mean the transaction was mined or rejected; if you want to speed it up, send a replacement with the same nonce and higher fees instead of resending the identical bytes."
      },
      {
        "q": "Does already known mean it will mine?",
        "a": "No, it only means the node has the transaction; it still needs a block that includes it."
      },
      {
        "q": "Will a different node accept it?",
        "a": "Yes, broadcasting to other nodes can help propagate it further."
      },
      {
        "q": "How do I speed it up then?",
        "a": "Sign a replacement with the same nonce and a higher fee bump."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-metamask-custom-nonce-replace-pending.html",
        "t": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
        "d": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-already-processed-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "What does 'already processed' mean on Ethereum?",
    "shortQ": "Already processed is the node's answer when a transaction it has already executed appears again, usually a resend after the original was mined in a block. It means the work is done and you should fetch the receipt by hash instead of sending it again.",
    "title": "Already Processed: Duplicate Transaction Error | AutoCat",
    "desc": "Already processed is the node's answer when a transaction it has already executed appears again, usually a resend after the original was mined in a block.",
    "keywords": "crypto nonce already processed error, ethereum · nonce & stuck tx, what does 'already processed' mean on ethereum",
    "lede": "Once a transaction is included and executed it becomes part of the chain state, and resending it is rejected as a repeat.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Already processed is the node's answer when a transaction it has already executed appears again, usually a resend after the original was mined in a block."
      },
      {
        "b": "Common trigger.",
        "t": "A retry loop resent a transaction that had already mined."
      },
      {
        "b": "What fixes it.",
        "t": "Fetch the receipt with eth_getTransactionReceipt to learn the outcome."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Once a transaction is included and executed it becomes part of the chain state, and resending it is rejected as a repeat."
        ],
        "code": {
          "lines": [
            "err: already processed",
            "// check receipt",
            "eth_getTransactionReceipt(hash) -> status 1 or 0",
            "// do not resend; the nonce is consumed"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A retry loop resent a transaction that had already mined.",
          "Two goroutines or workers sent the same signed bytes.",
          "The receipt was polled after the node had already processed and evicted the transaction from the pool."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Fetch the receipt with eth_getTransactionReceipt to learn the outcome.",
          "Stop resending once a transaction has been mined.",
          "Deduplicate sends per hash in your code."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'already processed' mean on Ethereum?",
        "a": "Already processed is the node's answer when a transaction it has already executed appears again, usually a resend after the original was mined in a block. It means the work is done and you should fetch the receipt by hash instead of sending it again."
      },
      {
        "q": "Was it successful?",
        "a": "Check the receipt status; already processed only says it ran, not whether it succeeded."
      },
      {
        "q": "Does it cost extra?",
        "a": "No, the duplicate submission itself is free because it is rejected before execution."
      },
      {
        "q": "Is it different from already known?",
        "a": "Already known means pending in the mempool; already processed means already executed in a block."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      }
    ]
  },
  {
    "slug": "crypto-nonce-stuck-hardware-wallet-clear",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do I clear a stuck transaction sent from a hardware wallet?",
    "shortQ": "Because the nonce lives on the chain, a hardware wallet cannot clear it by itself: connect the device to a wallet or script that lets you send a replacement with the same nonce and a higher fee, and sign that replacement on the device. Using a zero-value transfer to your own address at the same nonce cancels the stuck action.",
    "title": "Clear a Stuck Hardware Wallet Transaction | AutoCat",
    "desc": "Because the nonce lives on the chain, a hardware wallet cannot clear it by itself: connect the device to a wallet or script that lets you send a replacement with the same nonce and a higher fee, and…",
    "keywords": "crypto nonce stuck hardware wallet, ethereum · nonce & stuck tx, how do i clear a stuck transaction sent from a hardware wallet",
    "lede": "The hardware wallet only signs; the replacement transaction has to be built with the stuck nonce and confirmed on the device screen.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Because the nonce lives on the chain, a hardware wallet cannot clear it by itself: connect the device to a wallet or script that lets you send a replacement with the same nonce and a higher fee, and sign that replacement on the device."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet app did not offer an advanced nonce field for the hardware account."
      },
      {
        "b": "The fix.",
        "t": "Use a wallet interface that supports a custom nonce with hardware signers."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The hardware wallet only signs; the replacement transaction has to be built with the stuck nonce and confirmed on the device screen."
        ],
        "code": {
          "lines": [
            "1. find stuck nonce N and fee",
            "2. build cancel: to self, value 0, nonce N, fee > old",
            "3. sign on hardware wallet, send",
            "// or use the wallet's speed up / cancel action"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet app did not offer an advanced nonce field for the hardware account.",
          "The replacement fee was not high enough and the original stayed ahead.",
          "The device's derivation path gave a different address than the one with the stuck transaction."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a wallet interface that supports a custom nonce with hardware signers.",
          "Sign a cancel at the same nonce with a fee at least 10 percent higher.",
          "Verify the address and nonce on the device screen before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I clear a stuck transaction sent from a hardware wallet?",
        "a": "Because the nonce lives on the chain, a hardware wallet cannot clear it by itself: connect the device to a wallet or script that lets you send a replacement with the same nonce and a higher fee, and sign that replacement on the device. Using a zero-value transfer to your own address at the same nonce cancels the stuck action."
      },
      {
        "q": "Can the hardware wallet reset the nonce?",
        "a": "No, the nonce is part of the chain state; only a transaction using that nonce can clear it."
      },
      {
        "q": "Is signing a cancel safe?",
        "a": "It is a zero-value transfer to your own address, so it can only spend the gas fee."
      },
      {
        "q": "Why is the address different?",
        "a": "A different derivation path or passphrase on the device produces a different address."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps pending transactions use."
      },
      {
        "h": "/qa/crypto-metamask-custom-nonce-replace-pending.html",
        "t": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
        "d": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific…"
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-bot-concurrent-management",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How should a bot manage nonces for concurrent Ethereum transactions?",
    "shortQ": "A bot should keep one local nonce counter per sender, assign nonces in order under a lock, and update the counter only after a transaction is accepted, resyncing from eth_getTransactionCount pending after any error. Concurrent sends must never race to read the same pending nonce, or two transactions get the same number and one is rejected.",
    "title": "Bot Nonce Management for Concurrent Transactions | AutoCat",
    "desc": "A bot should keep one local nonce counter per sender, assign nonces in order under a lock, and update the counter only after a transaction is accepted, resyncing from eth_getTransactionCount pending…",
    "keywords": "crypto nonce bot concurrent management, ethereum · nonce & stuck tx, how should a bot manage nonces for concurrent ethereum transactions",
    "lede": "Nonces are a sequential resource, so a concurrent sender has to serialize the assignment step and reconcile with chain state.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A bot should keep one local nonce counter per sender, assign nonces in order under a lock, and update the counter only after a transaction is accepted, resyncing from eth_getTransactionCount pending after any error."
      },
      {
        "b": "Why it happens.",
        "t": "Two workers read the same pending nonce and one transaction was rejected as a duplicate."
      },
      {
        "b": "What to do.",
        "t": "Assign nonces in one place under a lock per sender account."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Nonces are a sequential resource, so a concurrent sender has to serialize the assignment step and reconcile with chain state."
        ],
        "code": {
          "lines": [
            "let next = await getTransactionCount(addr, 'pending');",
            "// per sender mutex",
            "const n = next++;",
            "// on replacement: reuse n, higher fee",
            "// on gap/expiry: resync next = max(next, pending)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two workers read the same pending nonce and one transaction was rejected as a duplicate.",
          "The local counter got ahead after a dropped transaction and every later send had a nonce too high.",
          "Retries used a new nonce instead of replacing the stuck one and created a gap."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Assign nonces in one place under a lock per sender account.",
          "Reconcile the local counter with eth_getTransactionCount pending on every failure.",
          "Replace stuck transactions with the same nonce and a higher fee instead of using a new one."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a bot manage nonces for concurrent Ethereum transactions?",
        "a": "A bot should keep one local nonce counter per sender, assign nonces in order under a lock, and update the counter only after a transaction is accepted, resyncing from eth_getTransactionCount pending after any error. Concurrent sends must never race to read the same pending nonce, or two transactions get the same number and one is rejected."
      },
      {
        "q": "Can one account send many transactions in parallel?",
        "a": "Yes, as long as the nonces are assigned in order; they can be mined in the same or later blocks."
      },
      {
        "q": "Should each bot have its own account?",
        "a": "Using separate sender accounts avoids nonce contention entirely at the cost of more funding."
      },
      {
        "q": "What should happen after a timeout?",
        "a": "Check the receipt by hash, then either replace that nonce or resync the counter."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-metamask-legacy-vs-eip1559-gas.html",
        "t": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "d": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-pending-differs-rpc-nodes",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why does the pending nonce differ between RPC nodes?",
    "shortQ": "Each node has its own mempool, so the pending count includes only the transactions that node knows about, and a transaction broadcast to one node may not have reached another. If your app uses several providers, send through one node and read the pending nonce from the same node, or wait for the latest nonce to update after inclusion.",
    "title": "Pending Nonce Differs Across RPC Nodes | AutoCat",
    "desc": "Each node has its own mempool, so the pending count includes only the transactions that node knows about, and a transaction broadcast to one node may not have reached another.",
    "keywords": "crypto nonce pending differs rpc, ethereum · nonce & stuck tx, why does the pending nonce differ between rpc nodes",
    "lede": "Pending nonce is a per-node view of a per-node mempool, unlike the latest nonce which comes from the chain state and matches everywhere.",
    "short": [
      {
        "b": "In short.",
        "t": "Each node has its own mempool, so the pending count includes only the transactions that node knows about, and a transaction broadcast to one node may not have reached another."
      },
      {
        "b": "Usual trigger.",
        "t": "A transaction was sent to provider A and the nonce read from provider B missed it."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the same provider for sending and for reading the pending nonce."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Pending nonce is a per-node view of a per-node mempool, unlike the latest nonce which comes from the chain state and matches everywhere."
        ],
        "code": {
          "lines": [
            "node A: getTransactionCount(addr,'pending') -> 11",
            "node B: getTransactionCount(addr,'pending') -> 10",
            "// latest should match across nodes",
            "// send and read pending from the same node"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction was sent to provider A and the nonce read from provider B missed it.",
          "A load balancer routed the read and the send to different nodes.",
          "A provider's node had a smaller mempool and had already evicted the pending transaction."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the same provider for sending and for reading the pending nonce.",
          "Compare latest nonces across nodes when you need a consistent view.",
          "Track your own nonce counter rather than relying on a third-party pending count."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the pending nonce differ between RPC nodes?",
        "a": "Each node has its own mempool, so the pending count includes only the transactions that node knows about, and a transaction broadcast to one node may not have reached another. If your app uses several providers, send through one node and read the pending nonce from the same node, or wait for the latest nonce to update after inclusion."
      },
      {
        "q": "Does the latest nonce match everywhere?",
        "a": "Yes, latest reads mined state which is the same on every synced node."
      },
      {
        "q": "Why did the transaction disappear on node B?",
        "a": "Node A may not have propagated it to B, or B dropped it for fee reasons."
      },
      {
        "q": "How do I make it consistent?",
        "a": "Keep one sender connection to a single node and use its pending nonce."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-metamask-reset-account-activity.html",
        "t": "What does clearing MetaMask's activity tab data do?",
        "d": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account,…"
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-blob-transaction-replacement",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "How do I replace a pending blob transaction?",
    "shortQ": "A blob transaction (type 3) is replaced like any other by sending another transaction with the same nonce and a higher fee, but the replacement must also satisfy the blob fee cap and use a valid blob sidecar or be a non-blob replacement that consumes the same nonce. The simplest replacement is a normal transaction with the same nonce that cancels the blob transaction.",
    "title": "Replace a Pending Blob Transaction | AutoCat",
    "desc": "A blob transaction (type 3) is replaced like any other by sending another transaction with the same nonce and a higher fee, but the replacement must also satisfy the blob fee cap and use a valid blob…",
    "keywords": "crypto nonce blob transaction replacement, ethereum · nonce & stuck tx, how do i replace a pending blob transaction",
    "lede": "Replacement follows the nonce rule, while the blob fee market adds a second fee cap that must be competitive for a blob replacement.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A blob transaction (type 3) is replaced like any other by sending another transaction with the same nonce and a higher fee, but the replacement must also satisfy the blob fee cap and use a valid blob sidecar or be a non-blob replacement that consumes the same nonce."
      },
      {
        "b": "Common trigger.",
        "t": "The replacement kept the old maxFeePerBlobGas and the blob fee had risen above it."
      },
      {
        "b": "What fixes it.",
        "t": "Cancel a stuck blob transaction with a plain type 2 self transfer at the same nonce."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Replacement follows the nonce rule, while the blob fee market adds a second fee cap that must be competitive for a blob replacement."
        ],
        "code": {
          "lines": [
            "// blob tx fee fields",
            "maxFeePerGas, maxPriorityFeePerGas, maxFeePerBlobGas",
            "// replacement: same nonce, >=10% higher fees (and blob fee if blob)",
            "// or cancel with a plain type 2 self transfer at the same nonce"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The replacement kept the old maxFeePerBlobGas and the blob fee had risen above it.",
          "A plain transaction replacement was sent at a fee lower than the blob transaction's effective price.",
          "The replacement was sent to a node that did not support type 3 transactions."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cancel a stuck blob transaction with a plain type 2 self transfer at the same nonce.",
          "If replacing with another blob transaction, raise maxFeePerBlobGas along with the other fees.",
          "Send through a node that supports blob transactions and the replacement rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I replace a pending blob transaction?",
        "a": "A blob transaction (type 3) is replaced like any other by sending another transaction with the same nonce and a higher fee, but the replacement must also satisfy the blob fee cap and use a valid blob sidecar or be a non-blob replacement that consumes the same nonce. The simplest replacement is a normal transaction with the same nonce that cancels the blob transaction."
      },
      {
        "q": "Can a normal transaction replace a blob transaction?",
        "a": "Yes, a transaction with the same nonce and a higher effective fee replaces it and cancels the blob."
      },
      {
        "q": "Why did my blob fee rise?",
        "a": "Blob base fee moves with blob demand and can spike when rollups post many blobs."
      },
      {
        "q": "Does the blob still cost if replaced?",
        "a": "No, only the replacement transaction is mined and charged; the original blob transaction never executes."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      },
      {
        "h": "/qa/crypto-metamask-reset-account-activity.html",
        "t": "What does clearing MetaMask's activity tab data do?",
        "d": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account,…"
      }
    ]
  },
  {
    "slug": "crypto-nonce-zero-balance-account-first-send",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why can't a new Ethereum account with zero ETH send a transaction?",
    "shortQ": "The sender pays the transaction fee, so an account with zero ETH fails the upfront cost check no matter what nonce it uses. Fund the account with enough ETH to cover the gas limit times max fee plus the value it sends before its first transaction, otherwise the node rejects it for insufficient funds.",
    "title": "Zero-Balance Account Cannot Send Transactions | AutoCat",
    "desc": "The sender pays the transaction fee, so an account with zero ETH fails the upfront cost check no matter what nonce it uses.",
    "keywords": "crypto nonce zero balance account, ethereum · nonce & stuck tx, why can't a new ethereum account with zero eth send a transaction",
    "lede": "The fee payer is the sender, so an account must hold ETH for the gas before it can make any transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The sender pays the transaction fee, so an account with zero ETH fails the upfront cost check no matter what nonce it uses."
      },
      {
        "b": "Most common cause.",
        "t": "The new account had tokens but no ETH for the fee."
      },
      {
        "b": "The fix.",
        "t": "Send a little ETH to the new account before its first transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The fee payer is the sender, so an account must hold ETH for the gas before it can make any transaction."
        ],
        "code": {
          "lines": [
            "require(sender.balance >= gasLimit x maxFeePerGas + value)",
            "new account balance 0 -> rejected",
            "// fund first from an exchange or another wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The new account had tokens but no ETH for the fee.",
          "The account received USDC on a network where the gas token is ETH and could not move it.",
          "The bridge credited the token but not the gas token to the new address."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send a little ETH to the new account before its first transaction.",
          "Use a paymaster or a sponsor account if the user should not need ETH.",
          "Remember that a very small ETH amount may still fail the check for a high gas limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't a new Ethereum account with zero ETH send a transaction?",
        "a": "The sender pays the transaction fee, so an account with zero ETH fails the upfront cost check no matter what nonce it uses. Fund the account with enough ETH to cover the gas limit times max fee plus the value it sends before its first transaction, otherwise the node rejects it for insufficient funds."
      },
      {
        "q": "Can someone else pay the fee for me?",
        "a": "Yes, with a fee payer design or an ERC-4337 paymaster the sender differs from the fee payer."
      },
      {
        "q": "Does receiving tokens give me ETH?",
        "a": "No, ERC-20 or ERC-721 tokens do not pay gas; the native token does."
      },
      {
        "q": "How much ETH do I need?",
        "a": "At least gasLimit times max fee plus value for the first transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-nonce-mempool-disappeared-balance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Nonce & Stuck Tx",
    "question": "Why did my pending transaction disappear from the mempool without being mined?",
    "shortQ": "A pending transaction disappears when a node evicts it for being too old or under the minimum fee, when the mempool is full and it is priced out, or when a replacement with the same nonce removed it. In all these cases the nonce becomes available again and nothing was charged, so you can send the transaction again with a competitive fee.",
    "title": "Pending Transaction Disappeared: Expired or Evicted | AutoCat",
    "desc": "A pending transaction disappears when a node evicts it for being too old or under the minimum fee, when the mempool is full and it is priced out, or when a replacement with the same nonce removed it.",
    "keywords": "crypto nonce mempool disappeared balance, ethereum · nonce & stuck tx, why did my pending transaction disappear from the mempool without being mined",
    "lede": "Mempools are per-node caches with eviction policies, and a transaction can vanish without ever reaching a block.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A pending transaction disappears when a node evicts it for being too old or under the minimum fee, when the mempool is full and it is priced out, or when a replacement with the same nonce removed it."
      },
      {
        "b": "Why it happens.",
        "t": "The transaction's fee fell below the node's minimum price and it was evicted."
      },
      {
        "b": "What to do.",
        "t": "Check the hash on a node you trust; null means it is no longer known."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Mempools are per-node caches with eviction policies, and a transaction can vanish without ever reaching a block."
        ],
        "code": {
          "lines": [
            "eth_getTransactionByHash(hash) -> null",
            "nonce available again: eth_getTransactionCount(addr,'pending') may drop",
            "// resend with same nonce and a higher fee"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction's fee fell below the node's minimum price and it was evicted.",
          "A replacement transaction with the same nonce took its place.",
          "The node restarted and lost its in-memory mempool."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the hash on a node you trust; null means it is no longer known.",
          "Resend with the same nonce and a fee that fits the current market.",
          "If you replaced it, look for the replacement's hash instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my pending transaction disappear from the mempool without being mined?",
        "a": "A pending transaction disappears when a node evicts it for being too old or under the minimum fee, when the mempool is full and it is priced out, or when a replacement with the same nonce removed it. In all these cases the nonce becomes available again and nothing was charged, so you can send the transaction again with a competitive fee."
      },
      {
        "q": "Was I charged for a dropped transaction?",
        "a": "No, no gas is charged for a transaction that never entered a block."
      },
      {
        "q": "Can a dropped transaction come back?",
        "a": "Only if another node still has the bytes and includes them; do not rely on it."
      },
      {
        "q": "How do I stop the next one from dropping?",
        "a": "Price the resend at or above the current fee market so it lands before the node evicts it again."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-eth-transaction-stuck-low-gas-limit.html",
        "t": "Why is my Ethereum transaction stuck even with a high gas price?",
        "d": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when…"
      },
      {
        "h": "/qa/crypto-eth-replacement-fee-bump-10-percent.html",
        "t": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "d": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold…"
      }
    ]
  },
  {
    "slug": "crypto-approve-usdt-allowance-reset-zero",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why must I set USDT allowance to zero before changing it?",
    "shortQ": "The original USDT contract on Ethereum rejects an approve call that changes a non-zero allowance to another non-zero value, so you have to approve zero first and then the new amount. This was a safety feature in early token contracts; use safe approval wrappers or increaseAllowance where supported.",
    "title": "USDT Approve Requires Zero First: Why | AutoCat",
    "desc": "The original USDT contract on Ethereum rejects an approve call that changes a non-zero allowance to another non-zero value, so you have to approve zero first and then the new amount.",
    "keywords": "crypto approve usdt allowance reset, ethereum · approve & permit2, why must i set usdt allowance to zero before changing it",
    "lede": "USDT's contract enforces a rule that prevents overwriting a live allowance directly, which is why wallets do two transactions.",
    "short": [
      {
        "b": "In short.",
        "t": "The original USDT contract on Ethereum rejects an approve call that changes a non-zero allowance to another non-zero value, so you have to approve zero first and then the new amount."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet did a single approve from an existing non-zero allowance and the token reverted."
      },
      {
        "b": "How to resolve it.",
        "t": "Approve zero first, then approve the new amount in a second transaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "USDT's contract enforces a rule that prevents overwriting a live allowance directly, which is why wallets do two transactions."
        ],
        "code": {
          "lines": [
            "// USDT on Ethereum",
            "require(allowance == 0 || value == 0)  // simplified",
            "// flow: approve(spender, 0) -> approve(spender, amount)",
            "// unlimited approval: approve(spender, max) from zero works in one step"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet did a single approve from an existing non-zero allowance and the token reverted.",
          "A DEX router tried to raise the allowance directly and the transaction failed.",
          "The zero approval confirmed but the second approval was dropped and the user never sent it."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve zero first, then approve the new amount in a second transaction.",
          "Or set an unlimited allowance from zero if you are comfortable with that risk.",
          "Use a library helper that handles the USDT zero-first rule automatically."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must I set USDT allowance to zero before changing it?",
        "a": "The original USDT contract on Ethereum rejects an approve call that changes a non-zero allowance to another non-zero value, so you have to approve zero first and then the new amount. This was a safety feature in early token contracts; use safe approval wrappers or increaseAllowance where supported."
      },
      {
        "q": "Does USDC have this rule?",
        "a": "No, most other tokens allow overwriting a non-zero allowance directly."
      },
      {
        "q": "Does USDT on BSC or Tron have the same rule?",
        "a": "The rule is specific to the USDT contracts that implemented this check."
      },
      {
        "q": "Can two approvals be in one transaction?",
        "a": "Some wallets batch them, but each is still an approve call in sequence."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Why does Uniswap say my Permit2 signature expired or is invalid?",
        "d": "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-approve-vs-approveall",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "What is the difference between Permit2 approve and approveAll in Permit2?",
    "shortQ": "Permit2 has two layers of approval: the ERC-20 approve to the Permit2 contract itself, and then a Permit2 approval for a spender, where approve sets an amount for one token and approveAll lets a spender use any token up to the amount across all tokens the user approved to Permit2. approve is narrower, while approveAll is what lets a router move multiple tokens in one signature flow.",
    "title": "Permit2: approve vs approveAll | AutoCat",
    "desc": "Permit2 has two layers of approval: the ERC-20 approve to the Permit2 contract itself, and then a Permit2 approval for a spender, where approve sets an amount for one token and approveAll lets a…",
    "keywords": "crypto approve permit2 approve vs, ethereum · approve & permit2, what is the difference between permit2 approve and approveall in permit2",
    "lede": "Permit2 sits between the token and the spender, so approvals happen first to Permit2 and then inside Permit2's own allowance book.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Permit2 has two layers of approval: the ERC-20 approve to the Permit2 contract itself, and then a Permit2 approval for a spender, where approve sets an amount for one token and approveAll lets a spender use any token up to the amount across all tokens the user approved to Permit2."
      },
      {
        "b": "Common trigger.",
        "t": "A router asked for approveAll and the user granted access to every token approved to Permit2."
      },
      {
        "b": "What fixes it.",
        "t": "Grant a per-token Permit2 approve with an amount and expiration you accept."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Permit2 sits between the token and the spender, so approvals happen first to Permit2 and then inside Permit2's own allowance book."
        ],
        "code": {
          "lines": [
            "// layer 1: token.approve(PERMIT2, amount)",
            "// layer 2",
            "permit2.approve(token, spender, amount, expiration)",
            "permit2.approveAll(spender, amount, expiration)  // any token",
            "permit2.permitTransferFrom(...)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A router asked for approveAll and the user granted access to every token approved to Permit2.",
          "Only the token approve to Permit2 was done and the spender had no Permit2 allowance.",
          "The expiration was set to the past and the Permit2 approval was already expired when used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Grant a per-token Permit2 approve with an amount and expiration you accept.",
          "Use approveAll only with a spender you fully trust and revoke it after use.",
          "Check both layers: token to Permit2, and Permit2 to spender."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Permit2 approve and approveAll in Permit2?",
        "a": "Permit2 has two layers of approval: the ERC-20 approve to the Permit2 contract itself, and then a Permit2 approval for a spender, where approve sets an amount for one token and approveAll lets a spender use any token up to the amount across all tokens the user approved to Permit2. approve is narrower, while approveAll is what lets a router move multiple tokens in one signature flow."
      },
      {
        "q": "Does Permit2 need an ERC-20 approval first?",
        "a": "Yes, Permit2 can only move tokens you approved to the Permit2 contract."
      },
      {
        "q": "Can Permit2 approval be revoked?",
        "a": "Yes, approve with amount zero or revoke through the Permit2 interface."
      },
      {
        "q": "Is approveAll the same as setApprovalForAll?",
        "a": "No, approveAll is Permit2's cross-token allowance for a spender; setApprovalForAll is an NFT standard function."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-expiration",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "How does the expiration timestamp work in Permit2 approvals?",
    "shortQ": "Both Permit2 approve and permit signatures carry an expiration timestamp, and Permit2 rejects the transfer if the block timestamp is past it. A common pattern is a long expiration for routine approvals or a short one per trade, which limits how long a leftover approval can be abused.",
    "title": "Permit2 Expiration: How It Works | AutoCat",
    "desc": "Both Permit2 approve and permit signatures carry an expiration timestamp, and Permit2 rejects the transfer if the block timestamp is past it.",
    "keywords": "crypto approve permit2 expiration, ethereum · approve & permit2, how does the expiration timestamp work in permit2 approvals",
    "lede": "Expiration is stored with the allowance and checked on every permitTransferFrom, so an expired approval stops working without a revoke.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Both Permit2 approve and permit signatures carry an expiration timestamp, and Permit2 rejects the transfer if the block timestamp is past it."
      },
      {
        "b": "Most common cause.",
        "t": "A permit was signed with an expiration in seconds instead of an absolute timestamp and was immediately expired."
      },
      {
        "b": "The fix.",
        "t": "Set expiration as an absolute Unix timestamp in the future."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Expiration is stored with the allowance and checked on every permitTransferFrom, so an expired approval stops working without a revoke."
        ],
        "code": {
          "lines": [
            "permit2.approve(token, spender, amount, expiration)",
            "// move: expiresAt >= block.timestamp required",
            "// per-trade permit: expiration = now + a few minutes",
            "// revoke: approve(token, spender, 0, 0)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A permit was signed with an expiration in seconds instead of an absolute timestamp and was immediately expired.",
          "The system clock of the client was wrong and set an expiration in the past.",
          "An allowance from a long-lived approval was still usable long after the trade was finished."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set expiration as an absolute Unix timestamp in the future.",
          "Use short expirations for one-off permits and long ones only for trusted routers.",
          "revoke with amount zero when you no longer need a Permit2 approval."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the expiration timestamp work in Permit2 approvals?",
        "a": "Both Permit2 approve and permit signatures carry an expiration timestamp, and Permit2 rejects the transfer if the block timestamp is past it. A common pattern is a long expiration for routine approvals or a short one per trade, which limits how long a leftover approval can be abused."
      },
      {
        "q": "Is expiration optional?",
        "a": "No, Permit2 approvals and permits include an expiration field that is checked at transfer time."
      },
      {
        "q": "Does expiration refund the allowance?",
        "a": "No, the allowance simply becomes unusable after the timestamp."
      },
      {
        "q": "What timestamp source is used?",
        "a": "The block timestamp from the executing chain, not the client clock."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-transfer.html",
        "t": "How does Permit2 work for Uniswap approvals?",
        "d": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an…"
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-nonce-bitmap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "How does Permit2's nonce bitmap work for signatures?",
    "shortQ": "Permit2 orders signatures with a word position and a bit position in a nonce bitmap per user, so each signature's nonce is one bit and can be used only once. This lets a user pick any unused bit instead of a strict incrementing counter, which keeps parallel or out-of-order permits usable.",
    "title": "Permit2 Nonce Bitmap Explained | AutoCat",
    "desc": "Permit2 orders signatures with a word position and a bit position in a nonce bitmap per user, so each signature's nonce is one bit and can be used only once.",
    "keywords": "crypto approve permit2 nonce bitmap, ethereum · approve & permit2, how does permit2's nonce bitmap work for signatures",
    "lede": "The nonce field encodes a word and a bit, and Permit2 flips the bit on use so the same signature cannot be replayed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Permit2 orders signatures with a word position and a bit position in a nonce bitmap per user, so each signature's nonce is one bit and can be used only once."
      },
      {
        "b": "Why it happens.",
        "t": "The same nonce was reused for two permits and the second was rejected as an invalid nonce."
      },
      {
        "b": "What to do.",
        "t": "Generate a random unused nonce or read the bitmap and pick a free bit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The nonce field encodes a word and a bit, and Permit2 flips the bit on use so the same signature cannot be replayed."
        ],
        "code": {
          "lines": [
            "nonce = (wordPos << 8) | bitPos",
            "// bitmap[user][wordPos] |= 1 << bitPos",
            "// reuse: rejected as invalid nonce",
            "// check: permit2.nonceBitmap(user, wordPos)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The same nonce was reused for two permits and the second was rejected as an invalid nonce.",
          "The word position and bit were encoded in the wrong order and the nonce was already used.",
          "A nonce was hardcoded in a signing library and the second order from the same user failed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Generate a random unused nonce or read the bitmap and pick a free bit.",
          "Increment the word or bit per new signature and store it to avoid reuse.",
          "Check the bitmap when a permit is rejected for an invalid nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Permit2's nonce bitmap work for signatures?",
        "a": "Permit2 orders signatures with a word position and a bit position in a nonce bitmap per user, so each signature's nonce is one bit and can be used only once. This lets a user pick any unused bit instead of a strict incrementing counter, which keeps parallel or out-of-order permits usable."
      },
      {
        "q": "Is the nonce sequential?",
        "a": "No, it is a bitmap, so any unused word and bit pair works as a fresh nonce."
      },
      {
        "q": "Can two permits use the same nonce at once?",
        "a": "No, the first one that executes consumes the bit and the other fails."
      },
      {
        "q": "Where is the bitmap stored?",
        "a": "In the nonceBitmap mapping on the Permit2 contract keyed by user and word."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-signature-expired",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why does Permit2 say my signature is expired or invalid?",
    "shortQ": "A Permit2 permit includes a deadline and a nonce, and the signature fails if the deadline is in the past or the nonce bit was already used. It also fails if the witness or permitted fields do not match the call or if the signer is not the token owner, so check the deadline, the nonce and the domain before re-signing.",
    "title": "Permit2 Signature Expired or Invalid | AutoCat",
    "desc": "A Permit2 permit includes a deadline and a nonce, and the signature fails if the deadline is in the past or the nonce bit was already used.",
    "keywords": "crypto approve permit2 signature expired, ethereum · approve & permit2, why does permit2 say my signature is expired or invalid",
    "lede": "A Permit2 signature is bound to its fields, nonce and deadline, and any mismatch makes the ecrecover address wrong or the check fail.",
    "short": [
      {
        "b": "In short.",
        "t": "A Permit2 permit includes a deadline and a nonce, and the signature fails if the deadline is in the past or the nonce bit was already used."
      },
      {
        "b": "Usual trigger.",
        "t": "The signature was produced minutes earlier and the deadline passed before execution."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the deadline against the current block timestamp and re-sign with a later one."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "A Permit2 signature is bound to its fields, nonce and deadline, and any mismatch makes the ecrecover address wrong or the check fail."
        ],
        "code": {
          "lines": [
            "PermitTransferFrom { permitted: { token, amount }, nonce, deadline }",
            "permitWitnessTransferFrom(..., witness, witnessTypeString, signature)",
            "// checks: deadline >= now, nonce unused, signer == owner",
            "// domain: name 'Permit2', chainId, verifyingContract"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The signature was produced minutes earlier and the deadline passed before execution.",
          "The witness type string or the domain differed from what the spender expects.",
          "The permit was signed by a different address than the token owner."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the deadline against the current block timestamp and re-sign with a later one.",
          "Verify the domain, nonce and witness fields match the spender's call exactly.",
          "Sign with the account that actually owns the tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Permit2 say my signature is expired or invalid?",
        "a": "A Permit2 permit includes a deadline and a nonce, and the signature fails if the deadline is in the past or the nonce bit was already used. It also fails if the witness or permitted fields do not match the call or if the signer is not the token owner, so check the deadline, the nonce and the domain before re-signing."
      },
      {
        "q": "Does the deadline come from the client or the spender?",
        "a": "The spender's request includes a deadline, and the client signs that value."
      },
      {
        "q": "Can I reuse a signature after it failed for expiry?",
        "a": "No, sign a new permit with a fresh deadline and an unused nonce instead of retrying the old one."
      },
      {
        "q": "What is the Permit2 domain?",
        "a": "Name Permit2 with the chain id and the Permit2 contract address as verifying contract."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-approve-token-no-permit-support",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why can't I use a permit signature with some ERC-20 tokens?",
    "shortQ": "EIP-2612 permit is an optional extension: each token contract has to implement permit, DOMAIN_SEPARATOR and nonces, and many tokens such as USDT and older ERC-20s never added it. For those tokens you need a normal approve transaction or Permit2, which handles the approval itself.",
    "title": "ERC-2612 Permit: Which Tokens Support It | AutoCat",
    "desc": "EIP-2612 permit is an optional extension: each token contract has to implement permit, DOMAIN_SEPARATOR and nonces, and many tokens such as USDT and older ERC-20s never added it.",
    "keywords": "crypto approve token no permit, ethereum · approve & permit2, why can't i use a permit signature with some erc-20 tokens",
    "lede": "Permit is not part of the base ERC-20 standard, so support depends on whether the token contract implemented EIP-2612.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "EIP-2612 permit is an optional extension: each token contract has to implement permit, DOMAIN_SEPARATOR and nonces, and many tokens such as USDT and older ERC-20s never added it."
      },
      {
        "b": "Common trigger.",
        "t": "A dapp assumed every token supports permit and the call reverted on USDT."
      },
      {
        "b": "What fixes it.",
        "t": "Check whether the token implements permit before building a permit flow."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Permit is not part of the base ERC-20 standard, so support depends on whether the token contract implemented EIP-2612."
        ],
        "code": {
          "lines": [
            "// EIP-2612 functions",
            "permit(owner, spender, value, deadline, v, r, s)",
            "nonces(owner), DOMAIN_SEPARATOR()",
            "// not present -> call reverts or returns no data"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A dapp assumed every token supports permit and the call reverted on USDT.",
          "The token implements permit through a different standard like DAI's allowed flag and the signature was rejected.",
          "The permit deadline was expired when the transaction was broadcast."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check whether the token implements permit before building a permit flow.",
          "Fall back to approve for tokens without permit.",
          "Use Permit2 to get a signature-based approval flow for any ERC-20."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I use a permit signature with some ERC-20 tokens?",
        "a": "EIP-2612 permit is an optional extension: each token contract has to implement permit, DOMAIN_SEPARATOR and nonces, and many tokens such as USDT and older ERC-20s never added it. For those tokens you need a normal approve transaction or Permit2, which handles the approval itself."
      },
      {
        "q": "Is permit part of ERC-20?",
        "a": "No, EIP-2612 permit is an optional extension and not every ERC-20 token implements it."
      },
      {
        "q": "Which common tokens lack permit?",
        "a": "USDT and many older token contracts do not implement the EIP-2612 permit extension."
      },
      {
        "q": "Does Permit2 work for tokens without permit?",
        "a": "Yes, after one normal approve to Permit2 it can use its own signatures."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-transfer.html",
        "t": "How does Permit2 work for Uniswap approvals?",
        "d": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an…"
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-lockdown-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "What does Permit2's lockdown function do?",
    "shortQ": "Permit2's lockdown function lets a user revoke every Permit2 approval granted to a particular spender in a single transaction, using one signature instead of one revoke per token. It sets the spender's allowances to zero across the tokens approved to Permit2, which is a fast way to cut off a compromised or untrusted spender.",
    "title": "Permit2 lockdown: Revoke All Approvals at Once | AutoCat",
    "desc": "Permit2's lockdown function lets a user revoke every Permit2 approval granted to a particular spender in a single transaction, using one signature instead of one revoke per token.",
    "keywords": "crypto approve permit2 lockdown approval, ethereum · approve & permit2, what does permit2's lockdown function do",
    "lede": "lockdown is the Permit2-wide revocation for one spender, clearing all token approvals that spender had inside Permit2.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Permit2's lockdown function lets a user revoke every Permit2 approval granted to a particular spender in a single transaction, using one signature instead of one revoke per token."
      },
      {
        "b": "Most common cause.",
        "t": "The user revoked one token but the spender still had Permit2 approvals on other tokens."
      },
      {
        "b": "The fix.",
        "t": "Call lockdown with the exact spender address to clear all its Permit2 approvals at once."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "lockdown is the Permit2-wide revocation for one spender, clearing all token approvals that spender had inside Permit2."
        ],
        "code": {
          "lines": [
            "permit2.lockdown(spender)  // signed by the owner",
            "// clears all Permit2 approvals for that spender",
            "// does not change token approvals to Permit2 itself"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user revoked one token but the spender still had Permit2 approvals on other tokens.",
          "The lockdown was expected to revoke the ERC-20 approval to Permit2 as well.",
          "The transaction was signed for a different spender and the old approval stayed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call lockdown with the exact spender address to clear all its Permit2 approvals at once.",
          "Also set the token's ERC-20 approval to Permit2 to zero if you want to disconnect completely.",
          "Verify with a revoke tool that no Permit2 allowances remain for that spender."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Permit2's lockdown function do?",
        "a": "Permit2's lockdown function lets a user revoke every Permit2 approval granted to a particular spender in a single transaction, using one signature instead of one revoke per token. It sets the spender's allowances to zero across the tokens approved to Permit2, which is a fast way to cut off a compromised or untrusted spender."
      },
      {
        "q": "Does lockdown revoke ERC-20 approvals to Permit2?",
        "a": "No, it clears Permit2's internal allowances for one spender, not the token allowance to the Permit2 contract."
      },
      {
        "q": "Is lockdown per spender?",
        "a": "Yes, it clears all Permit2 token approvals that one spender holds for the owner."
      },
      {
        "q": "Can it be undone?",
        "a": "The spender would need new approvals from you to get access again."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Why does Uniswap say my Permit2 signature expired or is invalid?",
        "d": "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-transfer.html",
        "t": "How does Permit2 work for Uniswap approvals?",
        "d": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an…"
      }
    ]
  },
  {
    "slug": "crypto-approve-increaseallowance-vs-approve",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Should I use increaseAllowance or approve to change a token allowance?",
    "shortQ": "For tokens that implement the USDT-style zero-first rule, increaseAllowance or decreaseAllowance changes the allowance without hitting the non-zero restriction, while plain approve is standard and used by most wallets. Wallets and routers should detect the rule or use a safe wrapper, and setting zero then approving works everywhere.",
    "title": "increaseAllowance vs approve for ERC-20 | AutoCat",
    "desc": "For tokens that implement the USDT-style zero-first rule, increaseAllowance or decreaseAllowance changes the allowance without hitting the non-zero restriction, while plain approve is standard and…",
    "keywords": "crypto approve increaseallowance vs approve, ethereum · approve & permit2, should i use increaseallowance or approve to change a token allowance",
    "lede": "increaseAllowance is a helper that adds to the existing allowance in the token contract, which avoids the zero-first restriction of some tokens.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "For tokens that implement the USDT-style zero-first rule, increaseAllowance or decreaseAllowance changes the allowance without hitting the non-zero restriction, while plain approve is standard and used by most wallets."
      },
      {
        "b": "Why it happens.",
        "t": "increaseAllowance was called on a token that does not implement the helper and the call reverted."
      },
      {
        "b": "What to do.",
        "t": "Use a SafeERC20 wrapper that handles non-standard approve behaviour."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "increaseAllowance is a helper that adds to the existing allowance in the token contract, which avoids the zero-first restriction of some tokens."
        ],
        "code": {
          "lines": [
            "// token-specific helpers",
            "token.increaseAllowance(spender, delta)",
            "// universal two-step",
            "approve(spender, 0); approve(spender, amount);",
            "// SafeERC20 wrapper handles both"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "increaseAllowance was called on a token that does not implement the helper and the call reverted.",
          "The allowance was already large and increasing it further added to an unlimited approval.",
          "The wallet used plain approve on USDT and hit the non-zero rule."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a SafeERC20 wrapper that handles non-standard approve behaviour.",
          "Fall back to approve zero then approve amount for tokens with the rule.",
          "Avoid unlimited allowance when an exact amount will do."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I use increaseAllowance or approve to change a token allowance?",
        "a": "For tokens that implement the USDT-style zero-first rule, increaseAllowance or decreaseAllowance changes the allowance without hitting the non-zero restriction, while plain approve is standard and used by most wallets. Wallets and routers should detect the rule or use a safe wrapper, and setting zero then approving works everywhere."
      },
      {
        "q": "Is increaseAllowance part of ERC-20?",
        "a": "No, it is an optional helper implemented by some tokens such as USDT."
      },
      {
        "q": "Does decreaseAllowance reduce risk?",
        "a": "It can lower an allowance you no longer need, but revoke to zero is simpler."
      },
      {
        "q": "Which tokens need the helper?",
        "a": "Mainly USDT and a few older tokens that enforce the zero-first rule."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      }
    ]
  },
  {
    "slug": "crypto-approve-allowance-race-condition",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Is the ERC-20 approve front-running race still a problem?",
    "shortQ": "The classic race is that changing an allowance from N to M while a spender has a pending transfer can let the spender use N and then M before the change lands. Modern mitigations are to approve zero first or use increaseAllowance, and most wallets and routers now set allowances once so the race rarely matters.",
    "title": "ERC-20 Approve Race Condition: Still Relevant? | AutoCat",
    "desc": "The classic race is that changing an allowance from N to M while a spender has a pending transfer can let the spender use N and then M before the change lands.",
    "keywords": "crypto approve allowance race condition, ethereum · approve & permit2, is the erc-20 approve front-running race still a problem",
    "lede": "The race only exists when an allowance is changed while a spender's transaction is in flight, so one-time or exact approvals avoid it.",
    "short": [
      {
        "b": "In short.",
        "t": "The classic race is that changing an allowance from N to M while a spender has a pending transfer can let the spender use N and then M before the change lands."
      },
      {
        "b": "Usual trigger.",
        "t": "The app changed an allowance while a spender had a pending transfer."
      },
      {
        "b": "How to resolve it.",
        "t": "Approve once with an exact or intentional unlimited amount rather than updating often."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The race only exists when an allowance is changed while a spender's transaction is in flight, so one-time or exact approvals avoid it."
        ],
        "code": {
          "lines": [
            "// race: spender sees allowance N, user sends approve(M)",
            "// spender front-runs with N, then spends M",
            "// mitigation: approve(0) then approve(M), or increaseAllowance"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The app changed an allowance while a spender had a pending transfer.",
          "A contract used approve in a loop to update allowances and created a window.",
          "The user revoked an allowance to zero in a separate transaction and the spender used it in between."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve once with an exact or intentional unlimited amount rather than updating often.",
          "If you must change it, approve zero first and then the new amount.",
          "Revoke unused allowances and use Permit2 for per-trade approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the ERC-20 approve front-running race still a problem?",
        "a": "The classic race is that changing an allowance from N to M while a spender has a pending transfer can let the spender use N and then M before the change lands. Modern mitigations are to approve zero first or use increaseAllowance, and most wallets and routers now set allowances once so the race rarely matters."
      },
      {
        "q": "Does this affect ordinary swaps?",
        "a": "Rarely, because the router's allowance is usually set once to an unlimited amount."
      },
      {
        "q": "Is increaseAllowance safe against the race?",
        "a": "It removes the overwrite issue but the spender can still use the old plus new amounts."
      },
      {
        "q": "Should I set exact allowances per trade?",
        "a": "That removes the race but costs an approval transaction for each trade."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-transfer.html",
        "t": "How does Permit2 work for Uniswap approvals?",
        "d": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an…"
      }
    ]
  },
  {
    "slug": "crypto-approve-swap-deadline-expired",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why do swaps have a deadline and what happens when it expires?",
    "shortQ": "A swap router's deadline is the timestamp after which the transaction reverts instead of executing at a stale price, which protects the user from a pending swap being mined much later. The error EXPIRED means the deadline passed before the transaction was included, so the swap should be re-quoted and submitted with a new deadline.",
    "title": "Uniswap Swap Deadline Expired: What It Means | AutoCat",
    "desc": "A swap router's deadline is the timestamp after which the transaction reverts instead of executing at a stale price, which protects the user from a pending swap being mined much later.",
    "keywords": "crypto approve swap deadline expired, ethereum · approve & permit2, why do swaps have a deadline and what happens when it expires",
    "lede": "The deadline turns a stale quote into a revert, so a transaction that waited too long cannot fill at the old price.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A swap router's deadline is the timestamp after which the transaction reverts instead of executing at a stale price, which protects the user from a pending swap being mined much later."
      },
      {
        "b": "Common trigger.",
        "t": "The transaction waited in the mempool and the deadline passed before it was mined."
      },
      {
        "b": "What fixes it.",
        "t": "Re-quote the swap and resend with a fresh deadline and updated minimum out."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The deadline turns a stale quote into a revert, so a transaction that waited too long cannot fill at the old price."
        ],
        "code": {
          "lines": [
            "swapExactTokensForTokens(amountIn, amountOutMin, path, to, deadline)",
            "require(block.timestamp <= deadline, 'UniswapV2Router: EXPIRED')",
            "// re-quote with new amountOutMin and a fresh deadline"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction waited in the mempool and the deadline passed before it was mined.",
          "The client used a deadline of block.timestamp from a stale read.",
          "The user set the deadline very short and a slow block made it expire."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Re-quote the swap and resend with a fresh deadline and updated minimum out.",
          "Use a deadline of a few minutes for normal trades rather than seconds.",
          "Watch the base fee and tip so the transaction lands within the window."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do swaps have a deadline and what happens when it expires?",
        "a": "A swap router's deadline is the timestamp after which the transaction reverts instead of executing at a stale price, which protects the user from a pending swap being mined much later. The error EXPIRED means the deadline passed before the transaction was included, so the swap should be re-quoted and submitted with a new deadline."
      },
      {
        "q": "Does an expired swap cost anything?",
        "a": "Yes, the gas used by the revert is charged, the swap itself does not execute."
      },
      {
        "q": "What deadline is typical?",
        "a": "A few minutes to half an hour depending on the app and the asset's volatility."
      },
      {
        "q": "Is a long deadline dangerous?",
        "a": "It allows the swap to execute much later at a price you may no longer want."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Why does Uniswap say my Permit2 signature expired or is invalid?",
        "d": "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid"
      }
    ]
  },
  {
    "slug": "crypto-approve-exact-vs-unlimited-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Does approving an exact amount cost more gas than an unlimited approval?",
    "shortQ": "The approve transaction itself costs the same gas whether you set an exact amount or the maximum uint256, so an unlimited approval saves the repeated approval transactions on later trades. Exact approvals cost more over time because each trade needs a new approval, and the tradeoff is the risk that an unlimited allowance stays open.",
    "title": "Exact vs Unlimited Approval Gas Cost | AutoCat",
    "desc": "The approve transaction itself costs the same gas whether you set an exact amount or the maximum uint256, so an unlimited approval saves the repeated approval transactions on later trades.",
    "keywords": "crypto approve exact vs unlimited, ethereum · approve & permit2, does approving an exact amount cost more gas than an unlimited approval",
    "lede": "Approval gas depends on the storage write, not on the number, so the choice between exact and unlimited is about risk and transaction count.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The approve transaction itself costs the same gas whether you set an exact amount or the maximum uint256, so an unlimited approval saves the repeated approval transactions on later trades."
      },
      {
        "b": "Most common cause.",
        "t": "The user set an exact amount and had to approve again before every trade."
      },
      {
        "b": "The fix.",
        "t": "Use exact approvals for new spender contracts and unlimited only for a router you trust."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Approval gas depends on the storage write, not on the number, so the choice between exact and unlimited is about risk and transaction count."
        ],
        "code": {
          "lines": [
            "approve(spender, amount)  // ~46,000 gas first time",
            "approve(spender, maxUint256)  // same cost",
            "// exact: pay an approval tx per trade",
            "// unlimited: one tx, permanent risk"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user set an exact amount and had to approve again before every trade.",
          "An unlimited approval was left open to a router the user no longer trusted.",
          "The wallet re-used an existing allowance instead of a new approval and the amount was not obvious."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use exact approvals for new spender contracts and unlimited only for a router you trust.",
          "Revoke unlimited approvals you no longer need.",
          "Use Permit2 for signature-based approvals without a separate transaction per trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does approving an exact amount cost more gas than an unlimited approval?",
        "a": "The approve transaction itself costs the same gas whether you set an exact amount or the maximum uint256, so an unlimited approval saves the repeated approval transactions on later trades. Exact approvals cost more over time because each trade needs a new approval, and the tradeoff is the risk that an unlimited allowance stays open."
      },
      {
        "q": "Is an unlimited approval cheaper per trade?",
        "a": "Yes, because later trades skip the approve transaction entirely."
      },
      {
        "q": "Does an unlimited approval limit at max uint256?",
        "a": "Yes, it lets the spender use the full token balance, not more."
      },
      {
        "q": "Can a wallet show what was approved?",
        "a": "Yes, ERC-20 allowances are public and explorers list them per owner and spender."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      }
    ]
  },
  {
    "slug": "crypto-approve-which-spenders-revoke",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Which token approvals should I revoke?",
    "shortQ": "Revoke approvals for spenders you no longer use, unlimited allowances to contracts you do not fully trust, and any spender you do not recognise in a revoke tool's list. Keep approvals you actually use with contracts whose audits and address you have verified, and check for approvals on old addresses you no longer use.",
    "title": "Which Token Approvals to Revoke | AutoCat",
    "desc": "Revoke approvals for spenders you no longer use, unlimited allowances to contracts you do not fully trust, and any spender you do not recognise in a revoke tool's list.",
    "keywords": "crypto approve which spenders revoke, ethereum · approve & permit2, which token approvals should i revoke",
    "lede": "An approval is a standing permission that survives until it is revoked or spent, so the exposure is the set of spenders currently allowed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Revoke approvals for spenders you no longer use, unlimited allowances to contracts you do not fully trust, and any spender you do not recognise in a revoke tool's list."
      },
      {
        "b": "Why it happens.",
        "t": "A spender contract was drained in an exploit and the user had unlimited approval to it."
      },
      {
        "b": "What to do.",
        "t": "List approvals with a revoke tool and revoke unknown or unused spenders."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "An approval is a standing permission that survives until it is revoked or spent, so the exposure is the set of spenders currently allowed."
        ],
        "code": {
          "lines": [
            "// revoke flow",
            "approve(spender, 0)   // ERC-20",
            "setApprovalForAll(operator, false)  // NFTs",
            "Permit2: approve(token, spender, 0, 0) or lockdown"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A spender contract was drained in an exploit and the user had unlimited approval to it.",
          "An old dapp the user forgot about still had an unlimited allowance.",
          "The revoke transaction was sent for the wrong spender and the old approval stayed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "List approvals with a revoke tool and revoke unknown or unused spenders.",
          "Set exact approvals for new dapps instead of unlimited.",
          "Check NFT operator approvals as well as ERC-20 allowances."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which token approvals should I revoke?",
        "a": "Revoke approvals for spenders you no longer use, unlimited allowances to contracts you do not fully trust, and any spender you do not recognise in a revoke tool's list. Keep approvals you actually use with contracts whose audits and address you have verified, and check for approvals on old addresses you no longer use."
      },
      {
        "q": "Does revoking cost gas?",
        "a": "Yes, each revoke is its own transaction and pays the ERC-20 approve gas cost."
      },
      {
        "q": "Does revoking affect past transactions?",
        "a": "No, revoking only removes permission for future transfers and does not alter the past."
      },
      {
        "q": "Are unlimited approvals always dangerous?",
        "a": "Not if the spender is trustworthy and audited, but a bug in it exposes your tokens."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      }
    ]
  },
  {
    "slug": "crypto-approve-eth-no-approval-needed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why does ETH not need an approval before a swap or transfer?",
    "shortQ": "Native ETH is not an ERC-20 token, so there is no allowance mapping for it; sending ETH is just a value transfer in the transaction itself. A DEX that expects an ERC-20 handles native ETH by wrapping it into WETH inside the router, which does not require an approval from you either.",
    "title": "Why ETH Needs No Approval | AutoCat",
    "desc": "Native ETH is not an ERC-20 token, so there is no allowance mapping for it; sending ETH is just a value transfer in the transaction itself.",
    "keywords": "crypto approve eth no approval, ethereum · approve & permit2, why does eth not need an approval before a swap or transfer",
    "lede": "Approvals exist because ERC-20 tokens are moved by a contract calling transferFrom on your behalf; native ETH is attached to the call itself.",
    "short": [
      {
        "b": "In short.",
        "t": "Native ETH is not an ERC-20 token, so there is no allowance mapping for it; sending ETH is just a value transfer in the transaction itself."
      },
      {
        "b": "Usual trigger.",
        "t": "The user looked for an approve step for ETH and sent a token approval instead."
      },
      {
        "b": "How to resolve it.",
        "t": "Send native ETH with the swap call when the router supports it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Approvals exist because ERC-20 tokens are moved by a contract calling transferFrom on your behalf; native ETH is attached to the call itself."
        ],
        "code": {
          "lines": [
            "// native ETH transfer",
            "to.call{value: amount}('')",
            "// router wraps it",
            "WETH.deposit{value: amount}()",
            "// then swaps WETH, no approval needed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user looked for an approve step for ETH and sent a token approval instead.",
          "A router expected an approval for WETH when the user sent native ETH.",
          "The user wrapped ETH into WETH manually and then had to approve WETH."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send native ETH with the swap call when the router supports it.",
          "If you hold WETH, approve the router for WETH like any ERC-20.",
          "Let the router wrap and unwrap native ETH rather than doing it separately."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does ETH not need an approval before a swap or transfer?",
        "a": "Native ETH is not an ERC-20 token, so there is no allowance mapping for it; sending ETH is just a value transfer in the transaction itself. A DEX that expects an ERC-20 handles native ETH by wrapping it into WETH inside the router, which does not require an approval from you either."
      },
      {
        "q": "Is WETH the same as ETH?",
        "a": "WETH is an ERC-20 wrapper backed one to one by ETH, so it needs approvals."
      },
      {
        "q": "Can ETH be over-approved?",
        "a": "No, native ETH has no allowance mapping, so it cannot be over-approved at all."
      },
      {
        "q": "Why do some routers need WETH?",
        "a": "Their pool holds WETH tokens, so the router wraps your ETH internally."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      }
    ]
  },
  {
    "slug": "crypto-approve-weth-approval-needed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Do I need to approve WETH before a DEX can spend it?",
    "shortQ": "Yes. Once ETH is wrapped into WETH it is an ERC-20 token, so a router or protocol can move it only with an ERC-20 allowance from you to that spender. If you send native ETH instead and let the router wrap it, the router does not need a WETH approval, which is why many interfaces ask for ETH rather than WETH.",
    "title": "WETH Allowance: Do You Need to Approve It | AutoCat",
    "desc": "Yes. Once ETH is wrapped into WETH it is an ERC-20 token, so a router or protocol can move it only with an ERC-20 allowance from you to that spender.",
    "keywords": "crypto approve weth approval needed, ethereum · approve & permit2, do i need to approve weth before a dex can spend it",
    "lede": "Wrapped ETH follows the ERC-20 allowance rules, so holding WETH means approving each spender before it can move your balance.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yes. Once ETH is wrapped into WETH it is an ERC-20 token, so a router or protocol can move it only with an ERC-20 allowance from you to that spender."
      },
      {
        "b": "Common trigger.",
        "t": "The user held WETH and the swap failed because no allowance was set."
      },
      {
        "b": "What fixes it.",
        "t": "Approve the specific router or Permit2 to spend your WETH before swapping it."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Wrapped ETH follows the ERC-20 allowance rules, so holding WETH means approving each spender before it can move your balance."
        ],
        "code": {
          "lines": [
            "// WETH is an ERC-20",
            "WETH.approve(spender, amount)",
            "// router swap with native ETH: no approval",
            "// router swap with WETH: approve first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user held WETH and the swap failed because no allowance was set.",
          "The interface asked for WETH and the user expected ETH to need no approval.",
          "The approval was set for a different router address than the one used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve the specific router or Permit2 to spend your WETH before swapping it.",
          "Use native ETH in the swap call when the router supports it.",
          "Unwrap WETH back to ETH when you want to send native value without approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to approve WETH before a DEX can spend it?",
        "a": "Yes. Once ETH is wrapped into WETH it is an ERC-20 token, so a router or protocol can move it only with an ERC-20 allowance from you to that spender. If you send native ETH instead and let the router wrap it, the router does not need a WETH approval, which is why many interfaces ask for ETH rather than WETH."
      },
      {
        "q": "Can WETH be unwrapped anytime?",
        "a": "Yes, the WETH contract unwraps WETH back to ETH one to one at any time."
      },
      {
        "q": "Does approving WETH cost gas?",
        "a": "Yes, approving WETH is a normal ERC-20 approve transaction with its own gas cost."
      },
      {
        "q": "Does L2 WETH work the same?",
        "a": "Yes, L2s have their own WETH contracts and use the same approval model."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      }
    ]
  },
  {
    "slug": "crypto-approve-setapprovalforall-nft-operator",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "How does setApprovalForAll work for NFTs?",
    "shortQ": "setApprovalForAll gives an operator permission to transfer any token in your collection from your wallet, and it is per collection rather than per token id. Marketplaces ask for it so they can move a listed NFT when a buyer pays, and revoking it means calling the same function with false.",
    "title": "setApprovalForAll: NFT Operator Approval | AutoCat",
    "desc": "setApprovalForAll gives an operator permission to transfer any token in your collection from your wallet, and it is per collection rather than per token id.",
    "keywords": "crypto approve setapprovalforall nft operator, ethereum · approve & permit2, how does setapprovalforall work for nfts",
    "lede": "The operator approval covers the whole collection, so one signature exposes every token you hold in that contract until revoked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "setApprovalForAll gives an operator permission to transfer any token in your collection from your wallet, and it is per collection rather than per token id."
      },
      {
        "b": "Most common cause.",
        "t": "The user approved a phishing contract as operator and all NFTs in the collection could be transferred."
      },
      {
        "b": "The fix.",
        "t": "Approve only audited marketplace operators and revoke them when not listing."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The operator approval covers the whole collection, so one signature exposes every token you hold in that contract until revoked."
        ],
        "code": {
          "lines": [
            "ERC721.setApprovalForAll(operator, true)",
            "// per-token approval instead",
            "ERC721.approve(to, tokenId)",
            "// revoke",
            "setApprovalForAll(operator, false)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved a phishing contract as operator and all NFTs in the collection could be transferred.",
          "A marketplace listing needed an operator approval for the collection, not a per-token approval.",
          "The approval was revoked for the wrong collection contract."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve only audited marketplace operators and revoke them when not listing.",
          "Use per-token approval for a single NFT when the marketplace supports it.",
          "Check operator approvals in a revoke tool and set them back to false."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does setApprovalForAll work for NFTs?",
        "a": "setApprovalForAll gives an operator permission to transfer any token in your collection from your wallet, and it is per collection rather than per token id. Marketplaces ask for it so they can move a listed NFT when a buyer pays, and revoking it means calling the same function with false."
      },
      {
        "q": "Can an operator transfer my NFTs to itself?",
        "a": "Yes, the operator can transfer any token in that collection that you currently own."
      },
      {
        "q": "Does it cover other collections?",
        "a": "No, setApprovalForAll is per NFT contract, not across collections."
      },
      {
        "q": "Is ERC-1155 approval the same?",
        "a": "ERC-1155 has its own setApprovalForAll with the same idea for all token ids and amounts."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-approve-erc1155-setapprovalforall",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "How do approvals work for ERC-1155 tokens?",
    "shortQ": "ERC-1155 has setApprovalForAll for an operator across all token ids in the contract and a per-id approval function for a single id; an operator can transfer any amount of any id you own. Unlike ERC-721, the 1155 approval can expose many ids and quantities at once, so revoke the operator when a game or marketplace no longer needs it.",
    "title": "ERC-1155 Approvals: Operator and Balance | AutoCat",
    "desc": "ERC-1155 has setApprovalForAll for an operator across all token ids in the contract and a per-id approval function for a single id; an operator can transfer any amount of any id you own.",
    "keywords": "crypto approve erc1155 setapprovalforall, ethereum · approve & permit2, how do approvals work for erc-1155 tokens",
    "lede": "ERC-1155 mixes fungible and non-fungible ids in one contract, and its approval can grant control over all of them at once.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "ERC-1155 has setApprovalForAll for an operator across all token ids in the contract and a per-id approval function for a single id; an operator can transfer any amount of any id you own."
      },
      {
        "b": "Why it happens.",
        "t": "A game contract was approved as operator and could move all of the user's 1155 assets."
      },
      {
        "b": "What to do.",
        "t": "Revoke ERC-1155 operator approvals in a revoke tool when you finish with a game."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ERC-1155 mixes fungible and non-fungible ids in one contract, and its approval can grant control over all of them at once."
        ],
        "code": {
          "lines": [
            "ERC1155.setApprovalForAll(operator, true)",
            "ERC1155.safeTransferFrom(from, to, id, amount, data)",
            "// revoke: setApprovalForAll(operator, false)",
            "// per-id approve (optional implementations)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A game contract was approved as operator and could move all of the user's 1155 assets.",
          "The user revoked ERC-721 approvals but the ERC-1155 operator remained set.",
          "A per-id approval was expected but the contract only supports setApprovalForAll."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Revoke ERC-1155 operator approvals in a revoke tool when you finish with a game.",
          "Approve only contract addresses you have verified.",
          "Remember that ERC-1155 approvals cover every id in that contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do approvals work for ERC-1155 tokens?",
        "a": "ERC-1155 has setApprovalForAll for an operator across all token ids in the contract and a per-id approval function for a single id; an operator can transfer any amount of any id you own. Unlike ERC-721, the 1155 approval can expose many ids and quantities at once, so revoke the operator when a game or marketplace no longer needs it."
      },
      {
        "q": "Is ERC-1155 a single token or many?",
        "a": "One contract holds many token ids that can be fungible or non-fungible."
      },
      {
        "q": "Can an operator transfer balances of several ids?",
        "a": "Yes, an ERC-1155 operator approval covers every token id and balance in that contract."
      },
      {
        "q": "Does revoking affect ownership?",
        "a": "No, it only removes the operator's permission to transfer your tokens."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-approve-seaport-conduit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "What is the Seaport conduit approval for NFT marketplaces?",
    "shortQ": "Seaport is OpenSea's order protocol and it moves NFTs and payments through separate conduit contracts, so a marketplace asks you to approve the conduit as operator rather than the Seaport contract itself. Approving a conduit grants it operator rights over your items in the contract you approved, which is why a revoke should target the conduit address.",
    "title": "Seaport Conduit: Why Marketplaces Use It | AutoCat",
    "desc": "Seaport is OpenSea's order protocol and it moves NFTs and payments through separate conduit contracts, so a marketplace asks you to approve the conduit as operator rather than the Seaport contract…",
    "keywords": "crypto approve seaport conduit, ethereum · approve & permit2, what is the seaport conduit approval for nft marketplaces",
    "lede": "The conduit is the address that actually calls transferFrom on your assets, so the approval and the revoke both belong on that address.",
    "short": [
      {
        "b": "In short.",
        "t": "Seaport is OpenSea's order protocol and it moves NFTs and payments through separate conduit contracts, so a marketplace asks you to approve the conduit as operator rather than the Seaport contract itself."
      },
      {
        "b": "Usual trigger.",
        "t": "The user approved the marketplace contract instead of its conduit and the order still failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the conduit address the marketplace lists and approve only that address."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The conduit is the address that actually calls transferFrom on your assets, so the approval and the revoke both belong on that address."
        ],
        "code": {
          "lines": [
            "// Seaport order flow",
            "user approves conduit as operator for NFT / token",
            "Seaport validates the order and calls conduit.execute(...)",
            "// revoke: setApprovalForAll(conduit, false)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved the marketplace contract instead of its conduit and the order still failed.",
          "A revoke targeted the Seaport address while the conduit kept operator rights.",
          "A fake site asked for approval to a conduit-like address the user did not verify."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the conduit address the marketplace lists and approve only that address.",
          "Revoke by targeting the conduit, not the marketplace contract.",
          "Verify the domain and the contract address before approving an operator."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Seaport conduit approval for NFT marketplaces?",
        "a": "Seaport is OpenSea's order protocol and it moves NFTs and payments through separate conduit contracts, so a marketplace asks you to approve the conduit as operator rather than the Seaport contract itself. Approving a conduit grants it operator rights over your items in the contract you approved, which is why a revoke should target the conduit address."
      },
      {
        "q": "Are there multiple conduits?",
        "a": "Yes, ConduitController manages several conduit contracts, and the order names the one it uses."
      },
      {
        "q": "Can a conduit move any of my NFTs?",
        "a": "A conduit can only move your items on the contracts where you granted it operator approval."
      },
      {
        "q": "Do I need to approve Seaport itself?",
        "a": "No, the conduit is the address that actually calls the transfer function on your assets."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-approve-spender-upgraded-contract",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "If a spender contract is upgraded, is my old approval still valid?",
    "shortQ": "An ERC-20 allowance is to an address, not to a piece of code, so if the spender is an upgradeable proxy your approval still points at the proxy and the new implementation can spend it. That means an unlimited approval given to a trusted implementation carries over to whatever code replaces it, which is a reason to prefer exact amounts.",
    "title": "Approval to an Upgraded Spender Contract | AutoCat",
    "desc": "An ERC-20 allowance is to an address, not to a piece of code, so if the spender is an upgradeable proxy your approval still points at the proxy and the new implementation can spend it.",
    "keywords": "crypto approve spender upgraded contract, ethereum · approve & permit2, if a spender contract is upgraded, is my old approval still valid",
    "lede": "Allowances follow contract addresses, and a proxy keeps its address while its logic changes.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An ERC-20 allowance is to an address, not to a piece of code, so if the spender is an upgradeable proxy your approval still points at the proxy and the new implementation can spend it."
      },
      {
        "b": "Common trigger.",
        "t": "A protocol was upgraded and the old unlimited approval remained valid for the new code."
      },
      {
        "b": "What fixes it.",
        "t": "Use exact allowances for upgradeable spenders and approve per trade."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "Allowances follow contract addresses, and a proxy keeps its address while its logic changes."
        ],
        "code": {
          "lines": [
            "// proxy address unchanged, implementation changes",
            "allowance(owner, proxy) stays the same",
            "// new implementation can call transferFrom on the balance",
            "// mitigation: exact approvals, revoke before upgrades you do not trust"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A protocol was upgraded and the old unlimited approval remained valid for the new code.",
          "The spender was a proxy and the user assumed the approval was tied to the old implementation.",
          "An upgrade introduced a bug that used existing allowances."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use exact allowances for upgradeable spenders and approve per trade.",
          "Revoke approvals when a protocol you used changes ownership or upgrades.",
          "Check whether the spender is a proxy and who can upgrade it."
        ]
      }
    ],
    "faq": [
      {
        "q": "If a spender contract is upgraded, is my old approval still valid?",
        "a": "An ERC-20 allowance is to an address, not to a piece of code, so if the spender is an upgradeable proxy your approval still points at the proxy and the new implementation can spend it. That means an unlimited approval given to a trusted implementation carries over to whatever code replaces it, which is a reason to prefer exact amounts."
      },
      {
        "q": "Does redeploying the contract keep my approval?",
        "a": "A new address has no allowance; an upgrade behind a proxy keeps the old address and approval."
      },
      {
        "q": "Can an upgrade take my tokens?",
        "a": "Yes, if the new implementation moves tokens using your existing allowance."
      },
      {
        "q": "How do I limit the risk?",
        "a": "Approve exact amounts, or use Permit2 allowances with a short expiration instead of unlimited ones."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Why does Uniswap say my Permit2 signature expired or is invalid?",
        "d": "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid"
      }
    ]
  },
  {
    "slug": "crypto-approve-check-allowance-explorer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "How do I check my token allowance to a spender?",
    "shortQ": "Call allowance(owner, spender) on the token contract with the owner and spender addresses, which returns the remaining amount including uint256 max for unlimited approvals. Explorers and revoke tools show the same data in a table, and reading it on chain avoids trusting a third-party interface.",
    "title": "Check ERC-20 Allowance on Chain | AutoCat",
    "desc": "Call allowance(owner, spender) on the token contract with the owner and spender addresses, which returns the remaining amount including uint256 max for unlimited approvals.",
    "keywords": "crypto approve check allowance explorer, ethereum · approve & permit2, how do i check my token allowance to a spender",
    "lede": "The allowance mapping on the token contract is public and is the authoritative record of how much a spender can still move.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Call allowance(owner, spender) on the token contract with the owner and spender addresses, which returns the remaining amount including uint256 max for unlimited approvals."
      },
      {
        "b": "Most common cause.",
        "t": "A revoke tool showed an approval that was already spent and the user thought it was still active."
      },
      {
        "b": "The fix.",
        "t": "Call allowance with the exact owner and spender addresses from the transaction history."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The allowance mapping on the token contract is public and is the authoritative record of how much a spender can still move."
        ],
        "code": {
          "lines": [
            "token.allowance(owner, spender) -> uint256",
            "// max uint256 = unlimited approval",
            "// ethers: await token.allowance(owner, spender)",
            "// revoke.cash or explorer token approvals tab"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A revoke tool showed an approval that was already spent and the user thought it was still active.",
          "The spender address checked was the router instead of the conduit or Permit2.",
          "The token was a Proxy contract and the allowance was read from the wrong address."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call allowance with the exact owner and spender addresses from the transaction history.",
          "Recognise uint256 max as unlimited.",
          "Use an explorer or revoke tool to list approvals and confirm each spender."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check my token allowance to a spender?",
        "a": "Call allowance(owner, spender) on the token contract with the owner and spender addresses, which returns the remaining amount including uint256 max for unlimited approvals. Explorers and revoke tools show the same data in a table, and reading it on chain avoids trusting a third-party interface."
      },
      {
        "q": "Is the allowance public?",
        "a": "Yes, it is stored in the token contract and anyone can call allowance."
      },
      {
        "q": "Does allowance decrease automatically?",
        "a": "Yes, each transferFrom reduces it by the amount spent unless it is unlimited."
      },
      {
        "q": "Where is the Permit2 allowance stored?",
        "a": "In the Permit2 contract's own approval mapping, not the token's allowance."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit-replay-revoked",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Can a permit signature be used again after an approval is revoked?",
    "shortQ": "A signed permit can still be submitted after you revoke an earlier approval because the signature itself is what sets the new allowance when it is presented; the token only checks the signature, nonce and deadline. So revoking does not cancel a permit you already signed, and you should not sign a permit for a spender or amount you do not intend to allow.",
    "title": "Permit Signature Replay After Revocation | AutoCat",
    "desc": "A signed permit can still be submitted after you revoke an earlier approval because the signature itself is what sets the new allowance when it is presented; the token only checks the signature,…",
    "keywords": "crypto approve permit replay revoked, ethereum · approve & permit2, can a permit signature be used again after an approval is revoked",
    "lede": "A permit is an off-chain transaction waiting to be sent; a revoke transaction does not erase it, only spending its nonce does.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A signed permit can still be submitted after you revoke an earlier approval because the signature itself is what sets the new allowance when it is presented; the token only checks the signature, nonce and deadline."
      },
      {
        "b": "Why it happens.",
        "t": "A signed permit was still in a relayer's queue when the user revoked the approval."
      },
      {
        "b": "What to do.",
        "t": "Sign permits only for the exact amount and spender you intend, with a short deadline."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "A permit is an off-chain transaction waiting to be sent; a revoke transaction does not erase it, only spending its nonce does."
        ],
        "code": {
          "lines": [
            "// sequence: sign permit -> revoke approve(0) -> spender submits permit",
            "permit succeeds if nonce unused and deadline valid -> allowance restored",
            "// defense: short deadlines and exact amounts",
            "// or burn the nonce first by using it"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A signed permit was still in a relayer's queue when the user revoked the approval.",
          "The permit deadline was a far future timestamp and it stayed valid for weeks.",
          "A phishing site collected a permit signature and submitted it after the user thought they had revoked."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign permits only for the exact amount and spender you intend, with a short deadline.",
          "Revoking does not cancel a signed permit; avoid signing permits for untrusted sites.",
          "Use a fresh nonce and short deadline so an old permit expires quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a permit signature be used again after an approval is revoked?",
        "a": "A signed permit can still be submitted after you revoke an earlier approval because the signature itself is what sets the new allowance when it is presented; the token only checks the signature, nonce and deadline. So revoking does not cancel a permit you already signed, and you should not sign a permit for a spender or amount you do not intend to allow."
      },
      {
        "q": "Does revoke cancel a signed permit?",
        "a": "No, the signed permit remains valid until its deadline or until its nonce is used."
      },
      {
        "q": "How do I make a permit expire?",
        "a": "Set a short deadline; the signature becomes invalid after that timestamp."
      },
      {
        "q": "Is Permit2 the same?",
        "a": "Permit2 permits also carry a deadline and nonce and behave the same way."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      }
    ]
  },
  {
    "slug": "crypto-approve-dai-permit-allowed-flag",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why does DAI's permit function have an allowed boolean?",
    "shortQ": "DAI implemented permit before EIP-2612 was finalized, with a slightly different signature that includes an allowed boolean: true sets the allowance to the value and false sets it to zero. Newer tokens implement the EIP-2612 interface without that flag, so a generic permit call that works for one may fail on the other.",
    "title": "DAI Permit: The allowed Boolean | AutoCat",
    "desc": "DAI implemented permit before EIP-2612 was finalized, with a slightly different signature that includes an allowed boolean: true sets the allowance to the value and false sets it to zero.",
    "keywords": "crypto approve dai permit allowed, ethereum · approve & permit2, why does dai's permit function have an allowed boolean",
    "lede": "DAI's early permit variant uses an allowed flag to set or clear the allowance, which is not identical to the final EIP-2612 permit function.",
    "short": [
      {
        "b": "In short.",
        "t": "DAI implemented permit before EIP-2612 was finalized, with a slightly different signature that includes an allowed boolean: true sets the allowance to the value and false sets it to zero."
      },
      {
        "b": "Usual trigger.",
        "t": "A dapp called the EIP-2612 permit selector on DAI and the call reverted or did nothing."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the DAI-specific permit interface or a library that detects the variant."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "DAI's early permit variant uses an allowed flag to set or clear the allowance, which is not identical to the final EIP-2612 permit function."
        ],
        "code": {
          "lines": [
            "DAI: permit(holder, spender, nonce, expiry, allowed, v, r, s)",
            "allowed true -> allowance = value (or max if value is max)",
            "allowed false -> allowance = 0",
            "// EIP-2612: permit(owner, spender, value, deadline, v, r, s)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A dapp called the EIP-2612 permit selector on DAI and the call reverted or did nothing.",
          "The allowed flag was set to false and the allowance was cleared instead of set.",
          "The nonce was read from the token's nonces mapping and the permit used a different value."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the DAI-specific permit interface or a library that detects the variant.",
          "Read DAI's nonces before signing and check the expiry value.",
          "For tokens that support EIP-2612, use the standard permit signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does DAI's permit function have an allowed boolean?",
        "a": "DAI implemented permit before EIP-2612 was finalized, with a slightly different signature that includes an allowed boolean: true sets the allowance to the value and false sets it to zero. Newer tokens implement the EIP-2612 interface without that flag, so a generic permit call that works for one may fail on the other."
      },
      {
        "q": "Is DAI's permit an EIP-2612 permit?",
        "a": "It is a compatible but pre-standard variant with an allowed flag and a different signature."
      },
      {
        "q": "Does DAI's permit work through Permit2?",
        "a": "Permit2 uses its own approvals, so DAI works through a normal approval to Permit2."
      },
      {
        "q": "Where is DAI's permit documented?",
        "a": "It is documented in the DAI contract itself and differs from the later EIP-2612 specification."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      }
    ]
  },
  {
    "slug": "crypto-approve-delegate-change-allowance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Can an approved delegate change my ERC-20 allowance?",
    "shortQ": "An ERC-20 delegate granted with approve can only spend up to the allowance via transferFrom; it cannot call approve for the owner or increase its own allowance. Some tokens implement extra roles such as EIP-2612 permit or blacklists, but the base allowance does not let a spender change the owner's approvals.",
    "title": "Can a Delegate Change My Allowance? | AutoCat",
    "desc": "An ERC-20 delegate granted with approve can only spend up to the allowance via transferFrom; it cannot call approve for the owner or increase its own allowance.",
    "keywords": "crypto approve delegate change allowance, ethereum · approve & permit2, can an approved delegate change my erc-20 allowance",
    "lede": "approve requires the owner's or a token-specific operator's authorization, and a delegate is only authorized to spend the delegated amount.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An ERC-20 delegate granted with approve can only spend up to the allowance via transferFrom; it cannot call approve for the owner or increase its own allowance."
      },
      {
        "b": "Common trigger.",
        "t": "A spender tried to raise its own allowance and the token rejected it because it was not the owner."
      },
      {
        "b": "What fixes it.",
        "t": "Assume a delegate can only spend the allowance it was given."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "approve requires the owner's or a token-specific operator's authorization, and a delegate is only authorized to spend the delegated amount."
        ],
        "code": {
          "lines": [
            "// delegate powers",
            "transferFrom(owner, to, amount) up to allowance",
            "// delegate CANNOT call approve(owner, ...) without owner signature",
            "// exception: token-specific operator roles"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A spender tried to raise its own allowance and the token rejected it because it was not the owner.",
          "A token with a special operator role let an approved address change allowances and the user did not check the token.",
          "The delegate used the owner's signature to set a higher allowance through permit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Assume a delegate can only spend the allowance it was given.",
          "Check for token-specific operator or permit extensions before granting roles.",
          "Revoke the allowance when the delegate no longer needs it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an approved delegate change my ERC-20 allowance?",
        "a": "An ERC-20 delegate granted with approve can only spend up to the allowance via transferFrom; it cannot call approve for the owner or increase its own allowance. Some tokens implement extra roles such as EIP-2612 permit or blacklists, but the base allowance does not let a spender change the owner's approvals."
      },
      {
        "q": "Can the delegate spend more than the allowance?",
        "a": "No, transferFrom will revert when the amount exceeds the remaining allowance."
      },
      {
        "q": "What if the token has a permit function?",
        "a": "A permit needs a fresh signature from the owner to change the allowance."
      },
      {
        "q": "Does revoking stop a delegate immediately?",
        "a": "Yes, the next transferFrom fails because the allowance is zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      },
      {
        "h": "/qa/crypto-approval-token-approval-deadline-swap.html",
        "t": "What is the deadline in a token swap and why did my swap expire?",
        "d": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay…"
      }
    ]
  },
  {
    "slug": "crypto-approve-uint256-max-risks",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Is approving the maximum uint256 allowance dangerous?",
    "shortQ": "Approving the maximum uint256 gives the spender access to your whole balance of that token for as long as the approval stands, so a bug, an upgrade or an exploit in the spender can drain it. It saves gas on later trades, so the usual practice is unlimited approvals only for widely used audited routers, with revokes for everything else.",
    "title": "Unlimited ERC-20 Approval Risks | AutoCat",
    "desc": "Approving the maximum uint256 gives the spender access to your whole balance of that token for as long as the approval stands, so a bug, an upgrade or an exploit in the spender can drain it.",
    "keywords": "crypto approve uint256 max risks, ethereum · approve & permit2, is approving the maximum uint256 allowance dangerous",
    "lede": "An unlimited approval removes the per-trade check, which means the spender can take any amount at any time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Approving the maximum uint256 gives the spender access to your whole balance of that token for as long as the approval stands, so a bug, an upgrade or an exploit in the spender can drain it."
      },
      {
        "b": "Most common cause.",
        "t": "A router contract was exploited and wallets with unlimited approvals lost the full balance."
      },
      {
        "b": "The fix.",
        "t": "Give unlimited approval only to well-audited, widely used contracts you still use."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "An unlimited approval removes the per-trade check, which means the spender can take any amount at any time."
        ],
        "code": {
          "lines": [
            "approve(router, 2^256 - 1)  // unlimited",
            "// spender can transferFrom up to your full balance",
            "// risk: exploit / upgrade / compromised router admin",
            "// mitigation: exact approvals, revoke unused, Permit2 with expiration"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A router contract was exploited and wallets with unlimited approvals lost the full balance.",
          "An old unlimited approval to a forgotten dapp stayed live for years.",
          "A proxy upgrade changed the spender's code to something the user had not approved."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Give unlimited approval only to well-audited, widely used contracts you still use.",
          "Revoke approvals to apps you no longer use.",
          "Prefer exact approvals or Permit2 with an expiration for new contracts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is approving the maximum uint256 allowance dangerous?",
        "a": "Approving the maximum uint256 gives the spender access to your whole balance of that token for as long as the approval stands, so a bug, an upgrade or an exploit in the spender can drain it. It saves gas on later trades, so the usual practice is unlimited approvals only for widely used audited routers, with revokes for everything else."
      },
      {
        "q": "Can I be drained without another transaction?",
        "a": "Yes, the spender needs no further permission once an unlimited approval is set."
      },
      {
        "q": "Does the allowance cap at my balance?",
        "a": "Yes, the spender can take at most the token balance you hold."
      },
      {
        "q": "Is revoking enough after an incident?",
        "a": "Revoke early and move the remaining balance to a fresh address if the spender is compromised."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      },
      {
        "h": "/qa/crypto-uniswap-permit2-signature-transfer.html",
        "t": "How does Permit2 work for Uniswap approvals?",
        "d": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an…"
      }
    ]
  },
  {
    "slug": "crypto-approve-gasless-approval-relayer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Can a token approval be done without the user paying gas?",
    "shortQ": "A gasless approval uses a signature instead of a transaction: with EIP-2612 permit or a Permit2 permit, the owner signs a message and a relayer submits the transaction, paying the gas. The token contract checks the signature and sets the allowance, so the user never sends an approve transaction themselves.",
    "title": "Gasless ERC-20 Approval via Relayer | AutoCat",
    "desc": "A gasless approval uses a signature instead of a transaction: with EIP-2612 permit or a Permit2 permit, the owner signs a message and a relayer submits the transaction, paying the gas.",
    "keywords": "crypto approve gasless approval relayer, ethereum · approve & permit2, can a token approval be done without the user paying gas",
    "lede": "The approval is authorized by an off-chain signature and executed by whoever submits it, which decouples permission from the gas payer.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A gasless approval uses a signature instead of a transaction: with EIP-2612 permit or a Permit2 permit, the owner signs a message and a relayer submits the transaction, paying the gas."
      },
      {
        "b": "Why it happens.",
        "t": "The token did not support permit and the relayer could not submit a gasless approval."
      },
      {
        "b": "What to do.",
        "t": "Check the token supports EIP-2612 permit or use Permit2 for a signature-based flow."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The approval is authorized by an off-chain signature and executed by whoever submits it, which decouples permission from the gas payer."
        ],
        "code": {
          "lines": [
            "// user signs permit(spender, value, deadline)",
            "// relayer sends",
            "token.permit(owner, spender, value, deadline, v, r, s)",
            "// or Permit2.permit(...) then permitTransferFrom"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token did not support permit and the relayer could not submit a gasless approval.",
          "The signature's deadline passed before the relayer included the transaction.",
          "The relayer submitted a different amount than the user signed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token supports EIP-2612 permit or use Permit2 for a signature-based flow.",
          "Show the user the exact amount, spender and deadline before they sign.",
          "Use a relayer you trust or have the user submit the transaction themselves."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a token approval be done without the user paying gas?",
        "a": "A gasless approval uses a signature instead of a transaction: with EIP-2612 permit or a Permit2 permit, the owner signs a message and a relayer submits the transaction, paying the gas. The token contract checks the signature and sets the allowance, so the user never sends an approve transaction themselves."
      },
      {
        "q": "Who pays the gas in a gasless approval?",
        "a": "The relayer or paymaster that submits the transaction pays the gas on the user's behalf."
      },
      {
        "q": "Is the user's signature enough to set an allowance?",
        "a": "Yes, permit authorizes the token to set the allowance from the signed message."
      },
      {
        "q": "Can a relayer change the terms?",
        "a": "No, changing any field that was signed invalidates the signature and the permit reverts."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      }
    ]
  },
  {
    "slug": "crypto-approve-permit2-first-time-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Approve & Permit2",
    "question": "Why does Permit2 still need an approval transaction the first time?",
    "shortQ": "Permit2 can only move tokens that the token contract has approved to the Permit2 contract, so the first use needs one standard ERC-20 approve to the Permit2 address. After that, subsequent approvals for spenders are signature-based Permit2 permits with no extra transaction per trade.",
    "title": "Permit2 First-Time Setup: One Approval | AutoCat",
    "desc": "Permit2 can only move tokens that the token contract has approved to the Permit2 contract, so the first use needs one standard ERC-20 approve to the Permit2 address.",
    "keywords": "crypto approve permit2 first time, ethereum · approve & permit2, why does permit2 still need an approval transaction the first time",
    "lede": "Permit2 sits between the token and the spender, so the token owner must first grant the Permit2 contract permission to move the token.",
    "short": [
      {
        "b": "In short.",
        "t": "Permit2 can only move tokens that the token contract has approved to the Permit2 contract, so the first use needs one standard ERC-20 approve to the Permit2 address."
      },
      {
        "b": "Usual trigger.",
        "t": "The user signed a Permit2 permit but had never approved the token to Permit2, so the transfer failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Do the one-time approve to the Permit2 contract address before the first permit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Permit2 sits between the token and the spender, so the token owner must first grant the Permit2 contract permission to move the token."
        ],
        "code": {
          "lines": [
            "// one-time per token",
            "token.approve(PERMIT2, maxUint256)",
            "// then signature based",
            "permit2.permit(...) / permitTransferFrom(...)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user signed a Permit2 permit but had never approved the token to Permit2, so the transfer failed.",
          "The approval was given to the spender router rather than to the Permit2 contract address.",
          "The user approved a small amount to Permit2 and later tried to use more than that."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Do the one-time approve to the Permit2 contract address before the first permit.",
          "Choose an allowance size that covers your intended trading volume.",
          "Verify the Permit2 contract address from the official docs before approving."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Permit2 still need an approval transaction the first time?",
        "a": "Permit2 can only move tokens that the token contract has approved to the Permit2 contract, so the first use needs one standard ERC-20 approve to the Permit2 address. After that, subsequent approvals for spenders are signature-based Permit2 permits with no extra transaction per trade."
      },
      {
        "q": "Is the approval to Permit2 unlimited by default?",
        "a": "Wallets usually suggest an unlimited approval to Permit2, and you can set an exact amount instead."
      },
      {
        "q": "Does Permit2 need approval on each chain?",
        "a": "Yes, both the token approval and the Permit2 contract address are per chain."
      },
      {
        "q": "Can I revoke my approval to Permit2?",
        "a": "Yes, the token's approve to Permit2 can be set to zero at any time."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      }
    ]
  },
  {
    "slug": "crypto-7702-authorization-tuple-signing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do I sign an EIP-7702 authorization tuple?",
    "shortQ": "An EIP-7702 authorization is a signed tuple of the chain id, the delegate contract address and the account nonce, signed with the account's key over a digest with the magic prefix 0x05. It is attached to a type 4 transaction in the authorization list, and the sender of the transaction can be any relayer who submits it on the authority's behalf.",
    "title": "EIP-7702 Authorization Tuple Signing | AutoCat",
    "desc": "An EIP-7702 authorization is a signed tuple of the chain id, the delegate contract address and the account nonce, signed with the account's key over a digest with the magic prefix 0x05.",
    "keywords": "crypto 7702 authorization tuple signing, ethereum · eip-7702 & smart accounts, how do i sign an eip-7702 authorization tuple",
    "lede": "The authority signs a small tuple that delegates its account code, and a type 4 transaction carries that signed authorization on chain.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An EIP-7702 authorization is a signed tuple of the chain id, the delegate contract address and the account nonce, signed with the account's key over a digest with the magic prefix 0x05."
      },
      {
        "b": "Common trigger.",
        "t": "The authority signed a normal transaction hash instead of the 7702 authorization digest with the 0x05 prefix."
      },
      {
        "b": "What fixes it.",
        "t": "Sign the authorization digest keccak(0x05 || rlp([chainId, address, nonce]))."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The authority signs a small tuple that delegates its account code, and a type 4 transaction carries that signed authorization on chain."
        ],
        "code": {
          "lines": [
            "authorization = { chainId, address: delegateImpl, nonce }",
            "digest = keccak(0x05 || rlp([chainId, address, nonce]))",
            "sig = sign(authorityKey, digest)",
            "type 4 tx: { authorizationList: [[chainId, address, nonce, yParity, r, s]], ... }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority signed a normal transaction hash instead of the 7702 authorization digest with the 0x05 prefix.",
          "The nonce used did not match the account's pending nonce and the authorization was rejected.",
          "The chain id in the authorization differed from the chain where the transaction was submitted."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign the authorization digest keccak(0x05 || rlp([chainId, address, nonce])).",
          "Use the account's current nonce and the target chain id.",
          "Submit it in a type 4 transaction through a wallet or relayer that supports 7702."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sign an EIP-7702 authorization tuple?",
        "a": "An EIP-7702 authorization is a signed tuple of the chain id, the delegate contract address and the account nonce, signed with the account's key over a digest with the magic prefix 0x05. It is attached to a type 4 transaction in the authorization list, and the sender of the transaction can be any relayer who submits it on the authority's behalf."
      },
      {
        "q": "Does the authority pay gas?",
        "a": "No, the sender of the type 4 transaction pays gas; the authority only signs the authorization."
      },
      {
        "q": "Can the authorization be used on another chain?",
        "a": "It is bound to the chain id in the tuple, with chain id 0 meaning valid on any chain."
      },
      {
        "q": "Does the nonce advance with the authorization?",
        "a": "The authorization is validated against the authority's nonce at execution, and the transaction's own nonce belongs to the sender."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-nonce-key-2d.html",
        "t": "How does the 2D nonce work in EntryPoint v0.7?",
        "d": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an…"
      },
      {
        "h": "/qa/crypto-erc-4337-account-factory-salt-create2.html",
        "t": "How does an ERC-4337 account factory use a salt to set the account address?",
        "d": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a…"
      }
    ]
  },
  {
    "slug": "crypto-7702-delegation-designator-code-ef0100",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What does the 0xef0100 prefix in an EIP-7702 account's code mean?",
    "shortQ": "After a 7702 delegation the authority's account code is no longer empty but a 23-byte designator: the 0xef0100 marker followed by the 20-byte delegate address. Any call to the account runs the delegate's code in the account's context, and any tool that checks for 'is this an EOA' by code length must handle this designator.",
    "title": "EIP-7702 Delegation Designator 0xef0100 | AutoCat",
    "desc": "After a 7702 delegation the authority's account code is no longer empty but a 23-byte designator: the 0xef0100 marker followed by the 20-byte delegate address.",
    "keywords": "crypto 7702 delegation designator code, ethereum · eip-7702 & smart accounts, what does the 0xef0100 prefix in an eip-7702 account's code mean",
    "lede": "The designator is a pointer to the delegate implementation, so the account behaves like a smart account while keeping its address and keys.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After a 7702 delegation the authority's account code is no longer empty but a 23-byte designator: the 0xef0100 marker followed by the 20-byte delegate address."
      },
      {
        "b": "Most common cause.",
        "t": "A contract checked code.length == 0 to detect an EOA and treated the delegated account as a contract."
      },
      {
        "b": "The fix.",
        "t": "Detect a delegated EOA by checking for the 0xef0100 prefix and a 23-byte length."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The designator is a pointer to the delegate implementation, so the account behaves like a smart account while keeping its address and keys."
        ],
        "code": {
          "lines": [
            "delegated code = 0xef0100 || delegateAddress (20 bytes)",
            "total length 23 bytes",
            "// call to account -> execute delegate code in account context",
            "// eth_getCode returns the designator"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A contract checked code.length == 0 to detect an EOA and treated the delegated account as a contract.",
          "A wallet displayed the account as a contract and hid the ability to sign with its key.",
          "An explorer decoded the designator as opcode and showed an error."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Detect a delegated EOA by checking for the 0xef0100 prefix and a 23-byte length.",
          "Treat the account as able to sign with its key and execute as the delegate.",
          "Use the delegate implementation's interface when calling the account."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the 0xef0100 prefix in an EIP-7702 account's code mean?",
        "a": "After a 7702 delegation the authority's account code is no longer empty but a 23-byte designator: the 0xef0100 marker followed by the 20-byte delegate address. Any call to the account runs the delegate's code in the account's context, and any tool that checks for 'is this an EOA' by code length must handle this designator."
      },
      {
        "q": "Is the delegated account still an EOA?",
        "a": "It keeps its key and address but executes delegate code, so it is a hybrid of EOA and smart account."
      },
      {
        "q": "Can the delegation be changed?",
        "a": "Yes, a new authorization from the same key can point it to another delegate or clear it."
      },
      {
        "q": "Does eth_getCode show the delegate code?",
        "a": "It returns the 23-byte designator, not the implementation's bytecode."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-aa32-paymaster-expired.html",
        "t": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
        "d": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block:…"
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-rpc-endpoints.html",
        "t": "Which RPC methods does an ERC-4337 bundler expose?",
        "d": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas,…"
      }
    ]
  },
  {
    "slug": "crypto-7702-chain-id-zero-authorization",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What does a chainId of 0 mean in an EIP-7702 authorization?",
    "shortQ": "A chainId of 0 in the authorization tuple means the authorization is valid on any chain, which is useful when the same delegate address exists on several chains, for example the same smart account implementation address on multiple chains. Using a specific chain id limits the delegation to that chain, which is safer when the delegate address differs or could be deployed by someone else elsewhere.",
    "title": "EIP-7702 chainId 0: Cross-Chain Authorizations | AutoCat",
    "desc": "A chainId of 0 in the authorization tuple means the authorization is valid on any chain, which is useful when the same delegate address exists on several chains, for example the same smart account…",
    "keywords": "crypto 7702 chain id zero, ethereum · eip-7702 & smart accounts, what does a chainid of 0 mean in an eip-7702 authorization",
    "lede": "The chain id field scopes the authorization; zero opts out of that scoping and lets the same signed tuple apply on every chain.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A chainId of 0 in the authorization tuple means the authorization is valid on any chain, which is useful when the same delegate address exists on several chains, for example the same smart account implementation address on multiple chains."
      },
      {
        "b": "Why it happens.",
        "t": "A chainId 0 authorization was replayed on a chain where the delegate address was a different contract."
      },
      {
        "b": "What to do.",
        "t": "Use the specific chain id unless you are sure the delegate address is safe on every chain."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The chain id field scopes the authorization; zero opts out of that scoping and lets the same signed tuple apply on every chain."
        ],
        "code": {
          "lines": [
            "authorization { chainId: 0, address, nonce }",
            "// valid on any chain; nonce checked per chain",
            "authorization { chainId: 1, address, nonce }",
            "// valid only on mainnet"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A chainId 0 authorization was replayed on a chain where the delegate address was a different contract.",
          "The authorization was signed for 0 and then wanted only on mainnet.",
          "The nonce on another chain had already advanced so the shared authorization failed there."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the specific chain id unless you are sure the delegate address is safe on every chain.",
          "Check the delegate contract at the same address on each chain you enable.",
          "Remember the authority's nonce is tracked per chain, not shared."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a chainId of 0 mean in an EIP-7702 authorization?",
        "a": "A chainId of 0 in the authorization tuple means the authorization is valid on any chain, which is useful when the same delegate address exists on several chains, for example the same smart account implementation address on multiple chains. Using a specific chain id limits the delegation to that chain, which is safer when the delegate address differs or could be deployed by someone else elsewhere."
      },
      {
        "q": "Is chainId 0 common?",
        "a": "It is used by wallets that want a delegation valid on all EVM chains, but it increases the risk if an address is reused."
      },
      {
        "q": "Does the nonce apply across chains?",
        "a": "No, each chain tracks the authority's nonce separately, so the same tuple can only apply where the nonce matches."
      },
      {
        "q": "Can I revoke a chain-0 delegation on one chain?",
        "a": "Yes, a new authorization or a zero-address delegation on that chain clears it."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-erc-4337-paymaster-erc20-fee.html",
        "t": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
        "d": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside…"
      }
    ]
  },
  {
    "slug": "crypto-7702-authorization-nonce-rule",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Which nonce does an EIP-7702 authorization use?",
    "shortQ": "The authorization tuple carries the authority's nonce, and the protocol processes the authorization only if that nonce equals the authority's current nonce at that point in the transaction. This prevents replay: once the authority sends a transaction or another authorization is applied, its nonce advances and the old tuple is no longer valid.",
    "title": "EIP-7702 Authorization Nonce Rules | AutoCat",
    "desc": "The authorization tuple carries the authority's nonce, and the protocol processes the authorization only if that nonce equals the authority's current nonce at that point in the transaction.",
    "keywords": "crypto 7702 authorization nonce rule, ethereum · eip-7702 & smart accounts, which nonce does an eip-7702 authorization use",
    "lede": "The nonce ties the authorization to the authority's account state so an old signed tuple cannot be applied twice.",
    "short": [
      {
        "b": "In short.",
        "t": "The authorization tuple carries the authority's nonce, and the protocol processes the authorization only if that nonce equals the authority's current nonce at that point in the transaction."
      },
      {
        "b": "Usual trigger.",
        "t": "The authorization used the account's nonce from before another transaction mined."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the authority's current nonce and sign the authorization with that value."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The nonce ties the authorization to the authority's account state so an old signed tuple cannot be applied twice."
        ],
        "code": {
          "lines": [
            "authorization.nonce == authority.nonce required",
            "// after processing, authority nonce increments",
            "// a type 4 tx can carry several authorizations (different authorities)",
            "// authority nonce != sender tx nonce"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The authorization used the account's nonce from before another transaction mined.",
          "A nonce from the sender of the transaction was used instead of the authority's nonce.",
          "The same authorization was included twice and the second failed the nonce check."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the authority's current nonce and sign the authorization with that value.",
          "If another transaction from the authority lands first, re-sign with the new nonce.",
          "Keep the authority's nonce separate from the relayer's transaction nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which nonce does an EIP-7702 authorization use?",
        "a": "The authorization tuple carries the authority's nonce, and the protocol processes the authorization only if that nonce equals the authority's current nonce at that point in the transaction. This prevents replay: once the authority sends a transaction or another authorization is applied, its nonce advances and the old tuple is no longer valid."
      },
      {
        "q": "Does the authority's nonce change when the delegation is applied?",
        "a": "Yes, processing the authorization increments the authority's nonce."
      },
      {
        "q": "Can one transaction carry multiple authorizations?",
        "a": "Yes, one transaction can carry authorizations for several different authorities, each with its own nonce."
      },
      {
        "q": "What if the authorization nonce is too low?",
        "a": "The protocol rejects that authorization while the other transaction instructions still execute."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-aa32-paymaster-expired.html",
        "t": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
        "d": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block:…"
      },
      {
        "h": "/qa/crypto-erc-4337-paymaster-erc20-fee.html",
        "t": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
        "d": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside…"
      }
    ]
  },
  {
    "slug": "crypto-7702-revoke-delegation-zero-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do I revoke an EIP-7702 delegation?",
    "shortQ": "To remove a 7702 delegation, the authority signs a new authorization with the same chain id and its current nonce and an address of zero, which resets the account code to empty. The revocation is a type 4 transaction and costs gas, and until it lands the delegate can keep executing for the account.",
    "title": "Revoke EIP-7702 Delegation: Zero Address | AutoCat",
    "desc": "To remove a 7702 delegation, the authority signs a new authorization with the same chain id and its current nonce and an address of zero, which resets the account code to empty.",
    "keywords": "crypto 7702 revoke delegation zero, ethereum · eip-7702 & smart accounts, how do i revoke an eip-7702 delegation",
    "lede": "A zero-address authorization is the protocol's way to clear the delegation designator and return the account to a plain EOA state.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "To remove a 7702 delegation, the authority signs a new authorization with the same chain id and its current nonce and an address of zero, which resets the account code to empty."
      },
      {
        "b": "Common trigger.",
        "t": "The revocation used the wrong nonce and was ignored while the delegation stayed active."
      },
      {
        "b": "What fixes it.",
        "t": "Sign a zero-address authorization with the authority's current nonce and the right chain id."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "A zero-address authorization is the protocol's way to clear the delegation designator and return the account to a plain EOA state."
        ],
        "code": {
          "lines": [
            "authorization { chainId, address: 0x000...0000, nonce: current }",
            "// attach to a type 4 transaction and send",
            "// after: eth_getCode(authority) returns 0x"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The revocation used the wrong nonce and was ignored while the delegation stayed active.",
          "The user sent a normal transaction and expected it to clear the delegation.",
          "The revocation was signed for chain 0 while the delegation existed on one chain only and the other chains were untouched."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign a zero-address authorization with the authority's current nonce and the right chain id.",
          "Submit it in a type 4 transaction and confirm eth_getCode returns empty.",
          "Move assets out first if you suspect the current delegate is compromised."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I revoke an EIP-7702 delegation?",
        "a": "To remove a 7702 delegation, the authority signs a new authorization with the same chain id and its current nonce and an address of zero, which resets the account code to empty. The revocation is a type 4 transaction and costs gas, and until it lands the delegate can keep executing for the account."
      },
      {
        "q": "Does revoking cost gas?",
        "a": "Yes, the type 4 transaction that carries the revocation pays gas."
      },
      {
        "q": "Can I change delegate instead of revoking?",
        "a": "Yes, an authorization to a new delegate address replaces the old one."
      },
      {
        "q": "Is the account an EOA again after revocation?",
        "a": "Yes, its code becomes empty and it behaves like a normal externally owned account."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-metamask-smart-account-eip7702.html",
        "t": "What is a MetaMask Smart Account and how does EIP-7702 upgrade work?",
        "d": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-7702-delegated-account-gas-payment",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Who pays gas when a 7702-delegated EOA sends a transaction?",
    "shortQ": "When the delegated account itself is the sender of the transaction it pays the gas like any EOA, but the delegate code can also use a paymaster-like design or a relayer submitting a type 4 transaction on the account's behalf. In the relayer case the relayer is the transaction sender and pays the gas, while the authority only signed the authorization.",
    "title": "EIP-7702 Delegated Account: Who Pays Gas | AutoCat",
    "desc": "When the delegated account itself is the sender of the transaction it pays the gas like any EOA, but the delegate code can also use a paymaster-like design or a relayer submitting a type 4…",
    "keywords": "crypto 7702 delegated account gas, ethereum · eip-7702 & smart accounts, who pays gas when a 7702-delegated eoa sends a transaction",
    "lede": "Whoever sends the transaction pays its gas; the delegation only changes which code runs for the authority's account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When the delegated account itself is the sender of the transaction it pays the gas like any EOA, but the delegate code can also use a paymaster-like design or a relayer submitting a type 4 transaction on the account's behalf."
      },
      {
        "b": "Most common cause.",
        "t": "A relayer submitted the type 4 transaction and the user thought their account had paid the fee."
      },
      {
        "b": "The fix.",
        "t": "Decide who is the transaction sender: self-sent pays from the account, relayer pays from the relayer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Whoever sends the transaction pays its gas; the delegation only changes which code runs for the authority's account."
        ],
        "code": {
          "lines": [
            "// self-sent: authority is tx sender -> pays gas",
            "// relayer: relayer is tx sender -> pays gas, authority signs auth",
            "// sponsor contract inside delegate: delegate code can refund or pay via balances"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A relayer submitted the type 4 transaction and the user thought their account had paid the fee.",
          "The delegated account had no ETH and the self-sent transaction failed the upfront cost check.",
          "The delegate code tried to pay gas from a balance it did not control."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decide who is the transaction sender: self-sent pays from the account, relayer pays from the relayer.",
          "Fund the account with ETH if it will send its own transactions.",
          "Let the delegate implementation handle sponsorship only if it has a funded paymaster."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays gas when a 7702-delegated EOA sends a transaction?",
        "a": "When the delegated account itself is the sender of the transaction it pays the gas like any EOA, but the delegate code can also use a paymaster-like design or a relayer submitting a type 4 transaction on the account's behalf. In the relayer case the relayer is the transaction sender and pays the gas, while the authority only signed the authorization."
      },
      {
        "q": "Can a delegated account transact without ETH?",
        "a": "Only if a relayer or paymaster pays the gas in a transaction sent by that other account."
      },
      {
        "q": "Does the delegation affect the fee payer field?",
        "a": "No, the fee payer is the first signer of the transaction as usual."
      },
      {
        "q": "Can the delegate code refund gas?",
        "a": "It can send ETH back to the sender within its execution, which is how some smart account designs work."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-erc-4337-nonce-key-2d.html",
        "t": "How does the 2D nonce work in EntryPoint v0.7?",
        "d": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an…"
      },
      {
        "h": "/qa/crypto-metamask-smart-account-eip7702.html",
        "t": "What is a MetaMask Smart Account and how does EIP-7702 upgrade work?",
        "d": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account…"
      }
    ]
  },
  {
    "slug": "crypto-7702-delegate-implementation-security",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do I choose a safe EIP-7702 delegate implementation?",
    "shortQ": "A delegate implementation executes as your account with your funds, so it should be audited, widely used and simple enough to review, with initialized state set safely and no function that lets a third party take over. Check who can initialize or upgrade it, verify the deployed address, and remember the delegate code persists until you revoke it.",
    "title": "Choosing a Safe EIP-7702 Delegate Implementation | AutoCat",
    "desc": "A delegate implementation executes as your account with your funds, so it should be audited, widely used and simple enough to review, with initialized state set safely and no function that lets a…",
    "keywords": "crypto 7702 delegate implementation security, ethereum · eip-7702 & smart accounts, how do i choose a safe eip-7702 delegate implementation",
    "lede": "Delegating means trusting the delegate's code with everything the account holds, so the implementation and its initialization are the whole risk.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A delegate implementation executes as your account with your funds, so it should be audited, widely used and simple enough to review, with initialized state set safely and no function that lets a third party take over."
      },
      {
        "b": "Why it happens.",
        "t": "The delegate had an uninitialized state that a third party initialized and took over the account."
      },
      {
        "b": "What to do.",
        "t": "Delegate only to audited implementations from known wallets and verify the contract source."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Delegating means trusting the delegate's code with everything the account holds, so the implementation and its initialization are the whole risk."
        ],
        "code": {
          "lines": [
            "// checklist",
            "1. audited and widely used implementation",
            "2. initialization restricted to the authority",
            "3. no open upgrade or admin sweep",
            "4. verified source at the delegate address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The delegate had an uninitialized state that a third party initialized and took over the account.",
          "The implementation was an upgradeable proxy controlled by a team that could change its behaviour.",
          "The delegate was a random address from a link and its code could transfer all assets."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Delegate only to audited implementations from known wallets and verify the contract source.",
          "Check what initialization the delegate expects and do it in the same transaction.",
          "Revoke the delegation if you no longer use the delegate."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I choose a safe EIP-7702 delegate implementation?",
        "a": "A delegate implementation executes as your account with your funds, so it should be audited, widely used and simple enough to review, with initialized state set safely and no function that lets a third party take over. Check who can initialize or upgrade it, verify the deployed address, and remember the delegate code persists until you revoke it."
      },
      {
        "q": "Can a delegate drain my account?",
        "a": "Yes, its code runs with your account's authority unless it is written to restrict that."
      },
      {
        "q": "Is a widely used wallet implementation safer?",
        "a": "It is more reviewed, but check its initialization and upgrade model."
      },
      {
        "q": "Does revoking remove the risk?",
        "a": "Revoking removes the delegate's authority over your account once it lands."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-validation-rules-7562.html",
        "t": "What are the ERC-7562 bundler validation rules?",
        "d": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or…"
      },
      {
        "h": "/qa/crypto-erc-4337-nonce-key-2d.html",
        "t": "How does the 2D nonce work in EntryPoint v0.7?",
        "d": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an…"
      }
    ]
  },
  {
    "slug": "crypto-4337-entrypoint-address-versions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Which ERC-4337 EntryPoint addresses exist and how do I pick one?",
    "shortQ": "ERC-4337 EntryPoint versions are deployed at deterministic addresses, with v0.6 and v0.7 widely used and v0.8 newer, and each version has its own address and UserOperation struct. A smart account and a bundler must agree on the EntryPoint version, because an account built for v0.7 cannot send user operations to the v0.6 EntryPoint.",
    "title": "ERC-4337 EntryPoint Address by Version | AutoCat",
    "desc": "ERC-4337 EntryPoint versions are deployed at deterministic addresses, with v0.6 and v0.7 widely used and v0.8 newer, and each version has its own address and UserOperation struct.",
    "keywords": "crypto 4337 entrypoint address versions, ethereum · eip-7702 & smart accounts, which erc-4337 entrypoint addresses exist and how do i pick one",
    "lede": "The EntryPoint is a singleton contract that executes validated user operations, and each version lives at a different address.",
    "short": [
      {
        "b": "In short.",
        "t": "ERC-4337 EntryPoint versions are deployed at deterministic addresses, with v0.6 and v0.7 widely used and v0.8 newer, and each version has its own address and UserOperation struct."
      },
      {
        "b": "Usual trigger.",
        "t": "The account was built against v0.7 and a bundler only supported v0.6."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the EntryPoint version and address from your smart account SDK."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The EntryPoint is a singleton contract that executes validated user operations, and each version lives at a different address."
        ],
        "code": {
          "lines": [
            "v0.6 EntryPoint: 0x5FF137D4b0FDCD49DcA30c7CF57E578a026d2789",
            "v0.7 EntryPoint: 0x0000000071727De22E5E9d8BAf0edAc6f37da032",
            "// v0.8 has its own address in the ERC-4337 docs",
            "// account and bundler must match the version"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was built against v0.7 and a bundler only supported v0.6.",
          "The user operation was encoded with the v0.6 struct but sent to the v0.7 EntryPoint address.",
          "The account factory created an account at a different address for each version."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the EntryPoint version and address from your smart account SDK.",
          "Use a bundler that lists support for that EntryPoint version and chain.",
          "Keep the account factory and account class hashes consistent with the version."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which ERC-4337 EntryPoint addresses exist and how do I pick one?",
        "a": "ERC-4337 EntryPoint versions are deployed at deterministic addresses, with v0.6 and v0.7 widely used and v0.8 newer, and each version has its own address and UserOperation struct. A smart account and a bundler must agree on the EntryPoint version, because an account built for v0.7 cannot send user operations to the v0.6 EntryPoint."
      },
      {
        "q": "Is the EntryPoint upgradeable?",
        "a": "Each version is a new immutable deployment at a new address rather than an upgrade."
      },
      {
        "q": "Can one account use several versions?",
        "a": "Not the same account address for the same factory and salt unless the factory supports it."
      },
      {
        "q": "Where do I find current addresses?",
        "a": "In the ERC-4337 specification and the account SDK documentation."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-useroperation-fields-explained.html",
        "t": "What are the UserOperation fields and what does each control?",
        "d": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-4337-bundler-mempool-useroperation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How does the ERC-4337 bundler mempool work?",
    "shortQ": "A bundler keeps user operations in its own private mempool after validating them with the EntryPoint simulation, and it includes them in a bundle transaction sent by its EOA. Unlike the public Ethereum mempool there is no peer-to-peer gossip, so a user operation reaches blocks only through the bundler it was sent to.",
    "title": "ERC-4337 Bundler Mempool Explained | AutoCat",
    "desc": "A bundler keeps user operations in its own private mempool after validating them with the EntryPoint simulation, and it includes them in a bundle transaction sent by its EOA.",
    "keywords": "crypto 4337 bundler mempool useroperation, ethereum · eip-7702 & smart accounts, how does the erc-4337 bundler mempool work",
    "lede": "User operations travel bundler to bundler privately and are bundled into a normal transaction by the bundler's own account.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A bundler keeps user operations in its own private mempool after validating them with the EntryPoint simulation, and it includes them in a bundle transaction sent by its EOA."
      },
      {
        "b": "Common trigger.",
        "t": "The user operation was sent to a bundler that did not support the chain or EntryPoint version."
      },
      {
        "b": "What fixes it.",
        "t": "Send the user operation to a bundler that supports your chain and EntryPoint version."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "User operations travel bundler to bundler privately and are bundled into a normal transaction by the bundler's own account."
        ],
        "code": {
          "lines": [
            "wallet --eth_sendUserOperation--> bundler",
            "bundler simulates: simulateValidation / simulateHandleOp",
            "bundler EOA -> EntryPoint.handleOps([userOps], beneficiary)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user operation was sent to a bundler that did not support the chain or EntryPoint version.",
          "The bundler dropped the operation because its gas price was below the bundle's minimum.",
          "The user expected the operation to propagate through a public mempool and waited on the wrong node."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send the user operation to a bundler that supports your chain and EntryPoint version.",
          "Check the bundler's minimum gas price settings or use its fee suggestion.",
          "Track the user operation hash through eth_getUserOperationReceipt."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the ERC-4337 bundler mempool work?",
        "a": "A bundler keeps user operations in its own private mempool after validating them with the EntryPoint simulation, and it includes them in a bundle transaction sent by its EOA. Unlike the public Ethereum mempool there is no peer-to-peer gossip, so a user operation reaches blocks only through the bundler it was sent to."
      },
      {
        "q": "Do user operations gossip between bundlers?",
        "a": "Some bundlers share a mempool network but not through the Ethereum peer-to-peer layer."
      },
      {
        "q": "Who pays gas for the bundle?",
        "a": "The bundler's EOA pays the transaction gas and is reimbursed from the user operation or paymaster deposit."
      },
      {
        "q": "What happens if no bundler includes it?",
        "a": "The user operation expires after its validity window and never lands."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-paymaster-erc20-fee.html",
        "t": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
        "d": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside…"
      },
      {
        "h": "/qa/crypto-erc-4337-signature-aggregator.html",
        "t": "What is a signature aggregator in ERC-4337?",
        "d": "In ERC-4337 an account's validateUserOp can return a signature authorizer pointing to an aggregator contract. The bundler then collects…"
      }
    ]
  },
  {
    "slug": "crypto-4337-simple-account-vs-safe",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How does a SimpleAccount compare with a Safe as an ERC-4337 smart account?",
    "shortQ": "SimpleAccount is the reference ERC-4337 account with a single owner key and a small code base, while Safe is a battle-tested multisig that can be used as an ERC-4337 account through its 4337 module. SimpleAccount is simpler and cheaper to deploy, and Safe adds multisig policies, modules and a long audit history at more complexity.",
    "title": "SimpleAccount vs Safe as ERC-4337 Account | AutoCat",
    "desc": "SimpleAccount is the reference ERC-4337 account with a single owner key and a small code base, while Safe is a battle-tested multisig that can be used as an ERC-4337 account through its 4337 module.",
    "keywords": "crypto 4337 simple account vs, ethereum · eip-7702 & smart accounts, how does a simpleaccount compare with a safe as an erc-4337 smart account",
    "lede": "One is the minimal reference account for 4337 and the other is a general multisig made 4337-compatible by a module.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SimpleAccount is the reference ERC-4337 account with a single owner key and a small code base, while Safe is a battle-tested multisig that can be used as an ERC-4337 account through its 4337 module."
      },
      {
        "b": "Most common cause.",
        "t": "A team chose SimpleAccount for a treasury and lost the single owner key."
      },
      {
        "b": "The fix.",
        "t": "Use SimpleAccount for a single-owner smart wallet and Safe for multisig control."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "One is the minimal reference account for 4337 and the other is a general multisig made 4337-compatible by a module."
        ],
        "table": {
          "head": [
            "Item",
            "SimpleAccount",
            "Safe"
          ],
          "rows": [
            [
              "Signers",
              "One owner key",
              "m-of-n owners"
            ],
            [
              "Modules",
              "None",
              "Rich module system"
            ],
            [
              "Cost",
              "Lower deploy cost",
              "Higher, more code"
            ],
            [
              "Use case",
              "Single-owner wallets",
              "Treasury, teams"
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
          "A team chose SimpleAccount for a treasury and lost the single owner key.",
          "Safe was deployed without enabling the 4337 module and user operations were rejected.",
          "The account factory used for SimpleAccount v0.6 was mixed with a v0.7 EntryPoint."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use SimpleAccount for a single-owner smart wallet and Safe for multisig control.",
          "Enable the 4337 module and set the fallback handler when using Safe.",
          "Keep the account factory and EntryPoint versions consistent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a SimpleAccount compare with a Safe as an ERC-4337 smart account?",
        "a": "SimpleAccount is the reference ERC-4337 account with a single owner key and a small code base, while Safe is a battle-tested multisig that can be used as an ERC-4337 account through its 4337 module. SimpleAccount is simpler and cheaper to deploy, and Safe adds multisig policies, modules and a long audit history at more complexity."
      },
      {
        "q": "Can a Safe send user operations?",
        "a": "Yes, through its ERC-4337 module once it is enabled on the Safe."
      },
      {
        "q": "Is SimpleAccount upgradeable?",
        "a": "The reference account is minimal and does not include upgrade logic unless you use a variant."
      },
      {
        "q": "Which is cheaper to deploy?",
        "a": "SimpleAccount has a much smaller bytecode and therefore a lower deployment cost."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      }
    ]
  },
  {
    "slug": "crypto-4337-passkey-signer-webauthn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do passkey signers work in ERC-4337 smart accounts?",
    "shortQ": "A passkey smart account stores a WebAuthn public key in the account contract and the user signs user operations with a passkey on the device instead of a seed phrase; the signature is the WebAuthn assertion including the authenticator data and client data JSON. The account contract verifies it against the stored key, often with the P256 precompile or a Solidity verifier.",
    "title": "Passkey Signers in Smart Accounts: WebAuthn | AutoCat",
    "desc": "A passkey smart account stores a WebAuthn public key in the account contract and the user signs user operations with a passkey on the device instead of a seed phrase; the signature is the WebAuthn…",
    "keywords": "crypto 4337 passkey signer webauthn, ethereum · eip-7702 & smart accounts, how do passkey signers work in erc-4337 smart accounts",
    "lede": "A passkey replaces the private key: the device's secure hardware signs the user operation and the account contract checks the WebAuthn assertion on chain.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A passkey smart account stores a WebAuthn public key in the account contract and the user signs user operations with a passkey on the device instead of a seed phrase; the signature is the WebAuthn assertion including the authenticator data and client data JSON."
      },
      {
        "b": "Why it happens.",
        "t": "The WebAuthn challenge was not the user operation hash, so the signature did not verify."
      },
      {
        "b": "What to do.",
        "t": "Use the user operation hash as the WebAuthn challenge and a consistent relying party id."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "A passkey replaces the private key: the device's secure hardware signs the user operation and the account contract checks the WebAuthn assertion on chain."
        ],
        "code": {
          "lines": [
            "// account stores x,y public key of the passkey",
            "userOp.signature = abi.encode(authenticatorData, clientDataJSON, r, s)",
            "// verification: WebAuthn challenge == userOpHash",
            "// precompile P256VERIFY or a Solidity P256 library"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The WebAuthn challenge was not the user operation hash, so the signature did not verify.",
          "The passkey was created for a different relying party id than the account expects.",
          "The account contract had no P256 verifier deployed on that chain or used a slower library."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the user operation hash as the WebAuthn challenge and a consistent relying party id.",
          "Store the passkey public key in the account at deployment.",
          "Check the chain has the P256 precompile or that the account uses a verifier library."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do passkey signers work in ERC-4337 smart accounts?",
        "a": "A passkey smart account stores a WebAuthn public key in the account contract and the user signs user operations with a passkey on the device instead of a seed phrase; the signature is the WebAuthn assertion including the authenticator data and client data JSON. The account contract verifies it against the stored key, often with the P256 precompile or a Solidity verifier."
      },
      {
        "q": "Can a passkey be synced across devices?",
        "a": "Platform passkeys can sync, which means whoever has the synced passkey can sign."
      },
      {
        "q": "Does the user need a seed phrase?",
        "a": "No, the passkey is the credential, but its backup and syncing policy is the recovery path."
      },
      {
        "q": "What if the passkey is lost?",
        "a": "Recovery depends on the account's recovery or guardian modules, not on the passkey alone."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-rpc-endpoints.html",
        "t": "Which RPC methods does an ERC-4337 bundler expose?",
        "d": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas,…"
      },
      {
        "h": "/qa/crypto-erc-4337-aa32-paymaster-expired.html",
        "t": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
        "d": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block:…"
      }
    ]
  },
  {
    "slug": "crypto-4337-session-keys-permissions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What are session keys in ERC-4337 smart accounts?",
    "shortQ": "A session key is a temporary key granted limited permission to act for a smart account, such as calling one game contract for a day, so the user does not sign every action with the main signer. The account stores a policy or permission contract that validates the session key's calls, and the key expires or is revoked by the account owner.",
    "title": "Session Keys for Smart Accounts Explained | AutoCat",
    "desc": "A session key is a temporary key granted limited permission to act for a smart account, such as calling one game contract for a day, so the user does not sign every action with the main signer.",
    "keywords": "crypto 4337 session keys permissions, ethereum · eip-7702 & smart accounts, what are session keys in erc-4337 smart accounts",
    "lede": "Session keys move day-to-day signing to a scoped key while the account contract enforces what that key may do.",
    "short": [
      {
        "b": "In short.",
        "t": "A session key is a temporary key granted limited permission to act for a smart account, such as calling one game contract for a day, so the user does not sign every action with the main signer."
      },
      {
        "b": "Usual trigger.",
        "t": "The session key was valid for any call and a compromise of the app let it drain the account."
      },
      {
        "b": "How to resolve it.",
        "t": "Scope the session key to specific contracts, functions, amounts and an expiry."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Session keys move day-to-day signing to a scoped key while the account contract enforces what that key may do."
        ],
        "code": {
          "lines": [
            "// account stores sessionKey -> permission contract, validUntil",
            "userOp signed by session key",
            "validation: permissionContract.isValid(selector, target)",
            "// revoke: remove the session key or let it expire"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The session key was valid for any call and a compromise of the app let it drain the account.",
          "The permission checked the selector but not the contract address and the key called another contract.",
          "The key was not revoked after the session and stayed valid until expiry."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Scope the session key to specific contracts, functions, amounts and an expiry.",
          "Revoke session keys when the session ends instead of relying on expiry alone.",
          "Use a well-audited permission library rather than writing the validation yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are session keys in ERC-4337 smart accounts?",
        "a": "A session key is a temporary key granted limited permission to act for a smart account, such as calling one game contract for a day, so the user does not sign every action with the main signer. The account stores a policy or permission contract that validates the session key's calls, and the key expires or is revoked by the account owner."
      },
      {
        "q": "Does the session key hold funds?",
        "a": "No, it can only call through the smart account under its permissions."
      },
      {
        "q": "Can the owner revoke a session key?",
        "a": "Yes, the owner can revoke a session key by updating the account's session configuration."
      },
      {
        "q": "Is it the same as a delegated wallet?",
        "a": "A session key is a permission model for a smart account, while 7702 delegation points an EOA at a smart account implementation."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-prefund-missingaccountfunds.html",
        "t": "What is missingAccountFunds in ERC-4337 validation?",
        "d": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost:…"
      },
      {
        "h": "/qa/crypto-erc-4337-simulate-validation-vs-simulatehandleop.html",
        "t": "How do I simulate a UserOperation validation before sending it?",
        "d": "Bundlers simulate a UserOperation before including it: in v0.6 EntryPoint, simulateValidation(op) reverts with the validation result…"
      }
    ]
  },
  {
    "slug": "crypto-4337-paymaster-postop-step",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What is the paymaster postOp step in ERC-4337?",
    "shortQ": "A paymaster's postOp runs after the user operation has been executed, and it is where a token paymaster settles the ERC-20 charge for gas or refunds an unused deposit. If postOp reverts, the whole user operation reverts, so the logic has to be reliable and usually checks how much gas remains to keep enough for settlement.",
    "title": "ERC-4337 Paymaster postOp Explained | AutoCat",
    "desc": "A paymaster's postOp runs after the user operation has been executed, and it is where a token paymaster settles the ERC-20 charge for gas or refunds an unused deposit.",
    "keywords": "crypto 4337 paymaster postop step, ethereum · eip-7702 & smart accounts, what is the paymaster postop step in erc-4337",
    "lede": "paymasterAndData splits into validation before execution and postOp after it, and the postOp handles the final charge or refund.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A paymaster's postOp runs after the user operation has been executed, and it is where a token paymaster settles the ERC-20 charge for gas or refunds an unused deposit."
      },
      {
        "b": "Common trigger.",
        "t": "The postOp tried to pull the full token charge without leaving gas for the transfer and reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Reserve enough gas in postOp for the settlement transfer or refund."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "paymasterAndData splits into validation before execution and postOp after it, and the postOp handles the final charge or refund."
        ],
        "code": {
          "lines": [
            "// paymaster flow",
            "1. validatePaymasterUserOp -> context",
            "2. account executes callData",
            "3. postOp(mode, context, maxFee) -> charge or refund",
            "// revert in postOp -> userOp reverts"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The postOp tried to pull the full token charge without leaving gas for the transfer and reverted.",
          "The token charge was taken without checking an allowance or the user's balance.",
          "A postOp refund was calculated with the wrong actual gas cost."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Reserve enough gas in postOp for the settlement transfer or refund.",
          "Check balances and handle failures without reverting the whole operation when possible.",
          "Use a provider's audited token paymaster rather than writing settlement logic from scratch."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the paymaster postOp step in ERC-4337?",
        "a": "A paymaster's postOp runs after the user operation has been executed, and it is where a token paymaster settles the ERC-20 charge for gas or refunds an unused deposit. If postOp reverts, the whole user operation reverts, so the logic has to be reliable and usually checks how much gas remains to keep enough for settlement."
      },
      {
        "q": "When does postOp run?",
        "a": "After the user operation's callData has executed, before the bundle completes."
      },
      {
        "q": "What is the mode argument?",
        "a": "It tells the paymaster whether the validation or execution phase failed."
      },
      {
        "q": "Can postOp charge less than the deposit?",
        "a": "Yes, it can refund the unused portion of the deposit after charging the actual cost."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-validation-rules-7562.html",
        "t": "What are the ERC-7562 bundler validation rules?",
        "d": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-4337-batching-multicall-userop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do I batch several calls in one ERC-4337 user operation?",
    "shortQ": "The account's callData can encode a multicall or executeBatch function that runs several calls in one user operation, so an approval and a swap happen atomically for one gas payment and one signature. The account implementation decides the batch format, and some accounts expose executeBatch(calldata[]) while others use a delegatecall multicall.",
    "title": "Batching Calls in a Single UserOperation | AutoCat",
    "desc": "The account's callData can encode a multicall or executeBatch function that runs several calls in one user operation, so an approval and a swap happen atomically for one gas payment and one signature.",
    "keywords": "crypto 4337 batching multicall userop, ethereum · eip-7702 & smart accounts, how do i batch several calls in one erc-4337 user operation",
    "lede": "ERC-4337 gives the account one callData field, so batching means calling the account's own batch function with several inner calls.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The account's callData can encode a multicall or executeBatch function that runs several calls in one user operation, so an approval and a swap happen atomically for one gas payment and one signature."
      },
      {
        "b": "Most common cause.",
        "t": "The calls were sent as separate user operations and one failed leaving the other landed alone."
      },
      {
        "b": "The fix.",
        "t": "Check the account's batch function signature and encode the inner calls accordingly."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "ERC-4337 gives the account one callData field, so batching means calling the account's own batch function with several inner calls."
        ],
        "code": {
          "lines": [
            "// SimpleAccount executeBatch",
            "callData = executeBatch([dest1, dest2], [value1, value2], [data1, data2])",
            "// userOp.callData = abi.encodeWithSelector(...)",
            "// one signature, one gas payment"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The calls were sent as separate user operations and one failed leaving the other landed alone.",
          "The batch function reverted on the second call and rolled back the first too.",
          "The calldata was ABI encoded for a different account's batch function than the deployed one."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the account's batch function signature and encode the inner calls accordingly.",
          "Test the batch on a fork to see the whole sequence revert or succeed atomically.",
          "Combine approval and swap in one batch to avoid a stale allowance window."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I batch several calls in one ERC-4337 user operation?",
        "a": "The account's callData can encode a multicall or executeBatch function that runs several calls in one user operation, so an approval and a swap happen atomically for one gas payment and one signature. The account implementation decides the batch format, and some accounts expose executeBatch(calldata[]) while others use a delegatecall multicall."
      },
      {
        "q": "Is a batch atomic?",
        "a": "Yes, all inner calls run in one user operation, so a failure reverts them together."
      },
      {
        "q": "Does batching save gas?",
        "a": "It saves one validation and one base fee compared with separate user operations."
      },
      {
        "q": "Can batch calls target different contracts?",
        "a": "Yes, each inner call in the batch has its own destination address, value and calldata."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-useroperation-fields-explained.html",
        "t": "What are the UserOperation fields and what does each control?",
        "d": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-4337-signature-encoding-userop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How is the signature field encoded in an ERC-4337 user operation?",
    "shortQ": "The userOp.signature is a bytes field whose format is defined by the account, and the account's validateUserOp decodes it and verifies it against the userOpHash. SimpleAccount uses a plain 65-byte ECDSA signature, while multisig or passkey accounts encode several signatures or a WebAuthn assertion inside that same field.",
    "title": "ERC-4337 userOp Signature Encoding | AutoCat",
    "desc": "The userOp.signature is a bytes field whose format is defined by the account, and the account's validateUserOp decodes it and verifies it against the userOpHash.",
    "keywords": "crypto 4337 signature encoding userop, ethereum · eip-7702 & smart accounts, how is the signature field encoded in an erc-4337 user operation",
    "lede": "The EntryPoint treats the signature as opaque bytes and passes them to the account, so only the account's implementation knows the format.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The userOp.signature is a bytes field whose format is defined by the account, and the account's validateUserOp decodes it and verifies it against the userOpHash."
      },
      {
        "b": "Why it happens.",
        "t": "A signature built for a different account type was sent and validateUserOp reverted."
      },
      {
        "b": "What to do.",
        "t": "Use the account SDK to encode the signature in the format its validateUserOp expects."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The EntryPoint treats the signature as opaque bytes and passes them to the account, so only the account's implementation knows the format."
        ],
        "code": {
          "lines": [
            "userOp.signature: bytes",
            "SimpleAccount -> 65-byte ECDSA signature of userOpHash",
            "Safe -> abi.encode(owner signatures...)",
            "passkey -> abi.encode(authenticatorData, clientDataJSON, r, s)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A signature built for a different account type was sent and validateUserOp reverted.",
          "The userOpHash was computed with the wrong EntryPoint version's domain and the ECDSA signature failed.",
          "A multisig account expected signatures sorted by owner address and they were out of order."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the account SDK to encode the signature in the format its validateUserOp expects.",
          "Compute the userOpHash with the same EntryPoint version as the account.",
          "Follow the account's documented ordering or encoding rules for multiple signers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the signature field encoded in an ERC-4337 user operation?",
        "a": "The userOp.signature is a bytes field whose format is defined by the account, and the account's validateUserOp decodes it and verifies it against the userOpHash. SimpleAccount uses a plain 65-byte ECDSA signature, while multisig or passkey accounts encode several signatures or a WebAuthn assertion inside that same field."
      },
      {
        "q": "Does the EntryPoint check the signature itself?",
        "a": "No, it calls the account's validateUserOp, which decodes and verifies the signature."
      },
      {
        "q": "Where is the userOpHash defined?",
        "a": "It is a hash of the user operation fields plus the EntryPoint address and chain id."
      },
      {
        "q": "Can the signature include extra data?",
        "a": "Yes, the account decides the format and may include a time or a nonce inside."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-rpc-endpoints.html",
        "t": "Which RPC methods does an ERC-4337 bundler expose?",
        "d": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas,…"
      }
    ]
  },
  {
    "slug": "crypto-4337-delegatecall-validation-phase",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Why can't an account delegatecall during the validation phase of a user operation?",
    "shortQ": "ERC-7562 defines the validation rules for ERC-4337: during validateUserOp the account and paymaster may only touch their own storage and the sender's, and delegatecall is forbidden because it would let an account read or write storage it does not own. A bundler that sees a forbidden opcode or a storage access outside the allowed set rejects the user operation.",
    "title": "ERC-4337 Validation Rules: No Delegatecall | AutoCat",
    "desc": "ERC-7562 defines the validation rules for ERC-4337: during validateUserOp the account and paymaster may only touch their own storage and the sender's, and delegatecall is forbidden because it would…",
    "keywords": "crypto 4337 delegatecall validation phase, ethereum · eip-7702 & smart accounts, why can't an account delegatecall during the validation phase of a user operation",
    "lede": "Bundlers simulate validation against ERC-7562 rules so one user operation cannot spoof another account's state.",
    "short": [
      {
        "b": "In short.",
        "t": "ERC-7562 defines the validation rules for ERC-4337: during validateUserOp the account and paymaster may only touch their own storage and the sender's, and delegatecall is forbidden because it would let an account read or write storage it does not own."
      },
      {
        "b": "Usual trigger.",
        "t": "An account used delegatecall in validateUserOp and bundlers rejected its operations."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep validation limited to the account's own storage and allowed calls."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Bundlers simulate validation against ERC-7562 rules so one user operation cannot spoof another account's state."
        ],
        "code": {
          "lines": [
            "// forbidden during validation",
            "delegatecall, calls to external contracts except allowed",
            "storage access: only the account's and the sender's own slots",
            "// error: 'unstaked entity / opcode not allowed'"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An account used delegatecall in validateUserOp and bundlers rejected its operations.",
          "A validation call read storage from an unrelated contract.",
          "The account was not staked and its entity failed the bundler's validation rules."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep validation limited to the account's own storage and allowed calls.",
          "Move complex logic into the execution phase after validation passes.",
          "Stake the account entity if it needs to call the EntryPoint beyond the base rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't an account delegatecall during the validation phase of a user operation?",
        "a": "ERC-7562 defines the validation rules for ERC-4337: during validateUserOp the account and paymaster may only touch their own storage and the sender's, and delegatecall is forbidden because it would let an account read or write storage it does not own. A bundler that sees a forbidden opcode or a storage access outside the allowed set rejects the user operation."
      },
      {
        "q": "Does this rule apply to paymasters too?",
        "a": "Yes, ERC-7562 applies to accounts, factories and paymasters during validation."
      },
      {
        "q": "What if I use an external library?",
        "a": "A library call through delegatecall during validation is the pattern the rule is designed to block."
      },
      {
        "q": "Who enforces the rule?",
        "a": "Bundlers run the validation simulation and refuse user operations that violate it."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-entrypoint-deposit-withdraw.html",
        "t": "How do I deposit to or withdraw from an ERC-4337 EntryPoint?",
        "d": "An account or paymaster can hold a deposit in the EntryPoint to pay for gas: call EntryPoint.depositTo(address account) with ETH to add to…"
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-validation-rules-7562.html",
        "t": "What are the ERC-7562 bundler validation rules?",
        "d": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or…"
      }
    ]
  },
  {
    "slug": "crypto-4337-gas-refund-unused-userop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do gas refunds work for an ERC-4337 user operation?",
    "shortQ": "The account or paymaster deposits the maximum gas cost for a user operation, and after execution the EntryPoint refunds the unused portion back to the depositor and sends the rest to the beneficiary. If the paymaster charges in tokens, the postOp step usually refunds the difference to the user's deposit inside the paymaster.",
    "title": "ERC-4337 UserOperation Gas Refunds | AutoCat",
    "desc": "The account or paymaster deposits the maximum gas cost for a user operation, and after execution the EntryPoint refunds the unused portion back to the depositor and sends the rest to the beneficiary.",
    "keywords": "crypto 4337 gas refund unused, ethereum · eip-7702 & smart accounts, how do gas refunds work for an erc-4337 user operation",
    "lede": "The deposit covers the worst case and the EntryPoint computes the actual gas used to return the difference after the operation.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The account or paymaster deposits the maximum gas cost for a user operation, and after execution the EntryPoint refunds the unused portion back to the depositor and sends the rest to the beneficiary."
      },
      {
        "b": "Common trigger.",
        "t": "The account did not have enough deposit to cover the maximum and the operation reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Keep an EntryPoint deposit or use a paymaster with enough deposit to cover the gas limit."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The deposit covers the worst case and the EntryPoint computes the actual gas used to return the difference after the operation."
        ],
        "code": {
          "lines": [
            "// EntryPoint accounting",
            "deposit covers max gas cost",
            "actual = gasUsed x gasPrice",
            "refund = deposit - actual -> back to deposit of the payer",
            "// beneficiary (bundler) receives the actual fee"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account did not have enough deposit to cover the maximum and the operation reverted.",
          "The user expected the refund to go to their wallet and it went to the EntryPoint deposit.",
          "A token paymaster charged the full deposit without refunding the unused gas."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep an EntryPoint deposit or use a paymaster with enough deposit to cover the gas limit.",
          "Withdraw unused deposits back to the account when they are not needed.",
          "Verify the token paymaster refunds the unused gas in its postOp."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do gas refunds work for an ERC-4337 user operation?",
        "a": "The account or paymaster deposits the maximum gas cost for a user operation, and after execution the EntryPoint refunds the unused portion back to the depositor and sends the rest to the beneficiary. If the paymaster charges in tokens, the postOp step usually refunds the difference to the user's deposit inside the paymaster."
      },
      {
        "q": "Where is the refund credited?",
        "a": "To the EntryPoint deposit balance of the account or paymaster that paid."
      },
      {
        "q": "Can I withdraw the deposit?",
        "a": "Yes, the deposit can be withdrawn by the account with the depositTo and withdrawTo functions."
      },
      {
        "q": "What if the operation reverts?",
        "a": "The EntryPoint still charges the gas used during validation and execution up to the revert."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-erc-4337-prefund-missingaccountfunds.html",
        "t": "What is missingAccountFunds in ERC-4337 validation?",
        "d": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost:…"
      },
      {
        "h": "/qa/crypto-base-coinbase-smart-wallet-passkey-address.html",
        "t": "How does a Coinbase Smart Wallet address relate to my passkey?",
        "d": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory. Its address is derived with CREATE2…"
      }
    ]
  },
  {
    "slug": "crypto-4337-account-address-salt-chains",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Can a smart account have the same address on every chain?",
    "shortQ": "A counterfactual smart account address is derived from the account factory address, the salt, the initial owner and the account class hash, so it is the same on every chain where those inputs are identical. Deploying the factory and using the same salt lets you pre-fund an address and later deploy the account at that address on another chain.",
    "title": "Smart Account Address Across Chains | AutoCat",
    "desc": "A counterfactual smart account address is derived from the account factory address, the salt, the initial owner and the account class hash, so it is the same on every chain where those inputs are…",
    "keywords": "crypto 4337 account address salt, ethereum · eip-7702 & smart accounts, can a smart account have the same address on every chain",
    "lede": "The address is a CREATE2 counterfactual address, deterministic from the factory, salt and initialization data.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A counterfactual smart account address is derived from the account factory address, the salt, the initial owner and the account class hash, so it is the same on every chain where those inputs are identical."
      },
      {
        "b": "Most common cause.",
        "t": "The factory address differed on another chain and the account address was different."
      },
      {
        "b": "The fix.",
        "t": "Deploy the same factory with the same version on each chain and reuse the salt."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The address is a CREATE2 counterfactual address, deterministic from the factory, salt and initialization data."
        ],
        "code": {
          "lines": [
            "address = keccak(0xff || factory || salt || keccak(initCode))[12:]",
            "// same factory, salt, owner, class hash -> same address on every chain",
            "// deploy on any chain when needed; funds sent earlier are safe"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The factory address differed on another chain and the account address was different.",
          "The salt included the chain id and the same owner got a different address per chain.",
          "Funds were sent to a counterfactual address on a chain where that factory is not deployed yet."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Deploy the same factory with the same version on each chain and reuse the salt.",
          "Compute the address with create2 inputs and confirm the factory has the same address.",
          "You can send funds to the address before deployment on a chain where the factory exists."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a smart account have the same address on every chain?",
        "a": "A counterfactual smart account address is derived from the account factory address, the salt, the initial owner and the account class hash, so it is the same on every chain where those inputs are identical. Deploying the factory and using the same salt lets you pre-fund an address and later deploy the account at that address on another chain."
      },
      {
        "q": "Do I need to deploy before receiving funds?",
        "a": "No, the address is deterministic and can receive funds before the account contract is deployed."
      },
      {
        "q": "What if the factory is different on another chain?",
        "a": "Then the derived address differs; use a factory with the same address or recompute."
      },
      {
        "q": "Can the same owner have several accounts?",
        "a": "Yes, different salts produce different counterfactual addresses."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-nonce-key-2d.html",
        "t": "How does the 2D nonce work in EntryPoint v0.7?",
        "d": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-4337-paymaster-validuntil-validafter",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What are validUntil and validAfter in a paymaster context?",
    "shortQ": "A paymaster's validatePaymasterUserOp can return a context that encodes validUntil and validAfter timestamps in its last 12 bytes, telling the bundler the user operation is only valid in that time window. The EntryPoint compares them with the block timestamp so a stale user operation cannot be executed after the sponsorship has expired.",
    "title": "ERC-4337 Paymaster validUntil and validAfter | AutoCat",
    "desc": "A paymaster's validatePaymasterUserOp can return a context that encodes validUntil and validAfter timestamps in its last 12 bytes, telling the bundler the user operation is only valid in that time…",
    "keywords": "crypto 4337 paymaster validuntil validafter, ethereum · eip-7702 & smart accounts, what are validuntil and validafter in a paymaster context",
    "lede": "The paymaster bounds its sponsorship in time through two timestamps returned in the validation context.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A paymaster's validatePaymasterUserOp can return a context that encodes validUntil and validAfter timestamps in its last 12 bytes, telling the bundler the user operation is only valid in that time window."
      },
      {
        "b": "Why it happens.",
        "t": "The paymaster returned a window that already ended and the bundler rejected the operation."
      },
      {
        "b": "What to do.",
        "t": "Return validUntil as a packed 6-byte timestamp and 0 for no bound."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The paymaster bounds its sponsorship in time through two timestamps returned in the validation context."
        ],
        "code": {
          "lines": [
            "// context layout (last 12 bytes)",
            "validAfter  (6 bytes) | validUntil (6 bytes)",
            "// 0 means no bound",
            "EntryPoint checks block.timestamp in [validAfter, validUntil]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The paymaster returned a window that already ended and the bundler rejected the operation.",
          "The validUntil packed value overflowed its six bytes and wrapped to a wrong time.",
          "The sponsorship window was short and the user operation landed after it expired."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Return validUntil as a packed 6-byte timestamp and 0 for no bound.",
          "Give a window long enough for inclusion under normal network conditions.",
          "Re-send a fresh user operation if the sponsorship window expired."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are validUntil and validAfter in a paymaster context?",
        "a": "A paymaster's validatePaymasterUserOp can return a context that encodes validUntil and validAfter timestamps in its last 12 bytes, telling the bundler the user operation is only valid in that time window. The EntryPoint compares them with the block timestamp so a stale user operation cannot be executed after the sponsorship has expired."
      },
      {
        "q": "Who checks the time window?",
        "a": "The EntryPoint checks the timestamps returned by the paymaster during validation."
      },
      {
        "q": "Does 0 mean expired?",
        "a": "No, a zero timestamp means there is no bound on that end of the validity window."
      },
      {
        "q": "Is this for paymasters only?",
        "a": "The same time range fields also exist for account validation in ERC-4337."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-rpc-endpoints.html",
        "t": "Which RPC methods does an ERC-4337 bundler expose?",
        "d": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas,…"
      },
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      }
    ]
  },
  {
    "slug": "crypto-4337-token-paymaster-permit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How can a user operation pay gas with a permit signature?",
    "shortQ": "A token paymaster can charge gas in an ERC-20 by pulling tokens from the account, and when the account has no allowance yet the paymaster flow can include an EIP-2612 permit signed by the user inside the paymaster data. The paymaster validates the permit in its validation step and uses the allowance in postOp to collect the gas charge without a separate approve transaction.",
    "title": "ERC-4337 Gas Payment with Permit | AutoCat",
    "desc": "A token paymaster can charge gas in an ERC-20 by pulling tokens from the account, and when the account has no allowance yet the paymaster flow can include an EIP-2612 permit signed by the user inside…",
    "keywords": "crypto 4337 token paymaster permit, ethereum · eip-7702 & smart accounts, how can a user operation pay gas with a permit signature",
    "lede": "The permit signature authorizes the token pull for gas inside the same user operation so no separate approval transaction is needed.",
    "short": [
      {
        "b": "In short.",
        "t": "A token paymaster can charge gas in an ERC-20 by pulling tokens from the account, and when the account has no allowance yet the paymaster flow can include an EIP-2612 permit signed by the user inside the paymaster data."
      },
      {
        "b": "Usual trigger.",
        "t": "The token did not support permit and the paymaster could not set the allowance inside the operation."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the token supports EIP-2612 and the paymaster accepts permit data for it."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The permit signature authorizes the token pull for gas inside the same user operation so no separate approval transaction is needed."
        ],
        "code": {
          "lines": [
            "// user signs permit for the token paymaster",
            "paymasterAndData = paymaster || gasLimits || token || permitData",
            "validate: check permit signature and allowance",
            "postOp: transferFrom(user, paymaster, gasCharge)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token did not support permit and the paymaster could not set the allowance inside the operation.",
          "The permit deadline was in the past when the operation ran and validation reverted.",
          "The permit value was for a fixed amount and the gas charge exceeded it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the token supports EIP-2612 and the paymaster accepts permit data for it.",
          "Set a permit deadline that covers the expected execution window and enough value for the charge.",
          "Use a token paymaster from a provider whose permit flow is audited."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a user operation pay gas with a permit signature?",
        "a": "A token paymaster can charge gas in an ERC-20 by pulling tokens from the account, and when the account has no allowance yet the paymaster flow can include an EIP-2612 permit signed by the user inside the paymaster data. The paymaster validates the permit in its validation step and uses the allowance in postOp to collect the gas charge without a separate approve transaction."
      },
      {
        "q": "Does this work for USDT?",
        "a": "USDT does not implement EIP-2612 permit, so the token paymaster cannot use this flow for it."
      },
      {
        "q": "What if the gas cost is higher than the permit?",
        "a": "The postOp charge fails if the allowance cannot cover it, so set the permit value with a buffer."
      },
      {
        "q": "Is the permit reusable?",
        "a": "No, the permit carries a nonce and can only be used once before it becomes invalid."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-erc-4337-paymaster-erc20-fee.html",
        "t": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
        "d": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside…"
      },
      {
        "h": "/qa/crypto-erc-4337-aa32-paymaster-expired.html",
        "t": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
        "d": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block:…"
      }
    ]
  },
  {
    "slug": "crypto-4337-account-upgradeable-proxy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Can an ERC-4337 smart account be upgradeable?",
    "shortQ": "Yes, an account can be upgradeable through a proxy or an upgradeTo function, usually gated by the account's own signature and sometimes by a delay. Upgrading changes the validation and execution logic for the same address, so the new implementation must stay compatible with the EntryPoint and the account's nonce and storage layout.",
    "title": "Upgradeable ERC-4337 Smart Accounts | AutoCat",
    "desc": "Yes, an account can be upgradeable through a proxy or an upgradeTo function, usually gated by the account's own signature and sometimes by a delay.",
    "keywords": "crypto 4337 account upgradeable proxy, ethereum · eip-7702 & smart accounts, can an erc-4337 smart account be upgradeable",
    "lede": "An upgradeable account keeps its address and balance while the code behind it changes, so the account owner controls an upgrade that affects all future operations.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yes, an account can be upgradeable through a proxy or an upgradeTo function, usually gated by the account's own signature and sometimes by a delay."
      },
      {
        "b": "Common trigger.",
        "t": "The new implementation changed the storage layout and the account's nonce or owners became unreadable."
      },
      {
        "b": "What fixes it.",
        "t": "Gate upgrades on the account's own validation and test the new implementation on a fork."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "An upgradeable account keeps its address and balance while the code behind it changes, so the account owner controls an upgrade that affects all future operations."
        ],
        "code": {
          "lines": [
            "// account with upgradeTo",
            "userOp calls upgradeTo(newImplementation)",
            "// validation uses the old logic; execution applies the upgrade",
            "// storage layout must remain compatible"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The new implementation changed the storage layout and the account's nonce or owners became unreadable.",
          "The upgrade was allowed without the account's own signature and anyone could change it.",
          "The new logic had a different validateUserOp interface and the EntryPoint rejected user operations."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Gate upgrades on the account's own validation and test the new implementation on a fork.",
          "Keep storage layout compatible or write a migration.",
          "Use an audited upgradeable account implementation rather than a custom one."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an ERC-4337 smart account be upgradeable?",
        "a": "Yes, an account can be upgradeable through a proxy or an upgradeTo function, usually gated by the account's own signature and sometimes by a delay. Upgrading changes the validation and execution logic for the same address, so the new implementation must stay compatible with the EntryPoint and the account's nonce and storage layout."
      },
      {
        "q": "Does upgrading change the account address?",
        "a": "No, the proxy address stays the same while the implementation behind it changes."
      },
      {
        "q": "Can the old implementation still run?",
        "a": "No, after the upgrade every call the proxy receives goes to the new implementation."
      },
      {
        "q": "Are upgrades reversible?",
        "a": "They can be upgraded back if the owner signs another upgrade."
      }
    ],
    "links": [
      {
        "h": "/errors/insufficient-funds-for-fee.html",
        "t": "Insufficient funds for fee",
        "d": "The account cannot pay base fee plus priority tip."
      },
      {
        "h": "/qa/crypto-erc-4337-useroperation-fields-explained.html",
        "t": "What are the UserOperation fields and what does each control?",
        "d": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-4337-bundler-eth-send-userop-errors",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "What do common eth_sendUserOperation errors mean?",
    "shortQ": "A bundler returns JSON-RPC errors such as AA13 initCode failed, AA21 didn't pay prefund, AA24 signature error, or AA33 paymaster reverted from the EntryPoint's validation codes. Each code names the exact step that failed: factory deployment, prefund payment, signature validation or paymaster validation, which tells you which field of the user operation to fix.",
    "title": "eth_sendUserOperation Errors Explained | AutoCat",
    "desc": "A bundler returns JSON-RPC errors such as AA13 initCode failed, AA21 didn't pay prefund, AA24 signature error, or AA33 paymaster reverted from the EntryPoint's validation codes.",
    "keywords": "crypto 4337 bundler eth send, ethereum · eip-7702 & smart accounts, what do common eth_senduseroperation errors mean",
    "lede": "The AA codes come from the EntryPoint's validation phase and map to specific checks on the account, factory or paymaster.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bundler returns JSON-RPC errors such as AA13 initCode failed, AA21 didn't pay prefund, AA24 signature error, or AA33 paymaster reverted from the EntryPoint's validation codes."
      },
      {
        "b": "Most common cause.",
        "t": "The account had no deposit and no paymaster and failed with AA21."
      },
      {
        "b": "The fix.",
        "t": "Read the AA code and check the matching field: factory calldata, prefund, signature or paymaster deposit."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The AA codes come from the EntryPoint's validation phase and map to specific checks on the account, factory or paymaster."
        ],
        "code": {
          "lines": [
            "AA13 initCode failed or OOG",
            "AA21 didn't pay prefund",
            "AA24 signature error",
            "AA33 paymaster reverted / AA31 paymaster deposit too low"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account had no deposit and no paymaster and failed with AA21.",
          "The signature was created for a different userOpHash and the bundler returned AA24.",
          "The paymaster deposit in the EntryPoint was too low and validation reverted with AA31."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the AA code and check the matching field: factory calldata, prefund, signature or paymaster deposit.",
          "Fund the EntryPoint deposit or use a paymaster for gas.",
          "Recompute the userOpHash with the correct EntryPoint version before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do common eth_sendUserOperation errors mean?",
        "a": "A bundler returns JSON-RPC errors such as AA13 initCode failed, AA21 didn't pay prefund, AA24 signature error, or AA33 paymaster reverted from the EntryPoint's validation codes. Each code names the exact step that failed: factory deployment, prefund payment, signature validation or paymaster validation, which tells you which field of the user operation to fix."
      },
      {
        "q": "Where do the AA codes come from?",
        "a": "They are returned by the EntryPoint's validation revert strings during simulation."
      },
      {
        "q": "Does a bundler error cost gas?",
        "a": "No, a rejected user operation was never included in a transaction."
      },
      {
        "q": "What is the prefund?",
        "a": "The maximum gas cost the account or paymaster must deposit before the operation runs."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-useroperation-fields-explained.html",
        "t": "What are the UserOperation fields and what does each control?",
        "d": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what…"
      },
      {
        "h": "/qa/crypto-erc-4337-nonce-key-2d.html",
        "t": "How does the 2D nonce work in EntryPoint v0.7?",
        "d": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an…"
      }
    ]
  },
  {
    "slug": "crypto-4337-account-deposit-entrypoint-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do I manage the EntryPoint deposit for my smart account?",
    "shortQ": "A smart account that pays its own gas keeps a balance in the EntryPoint contract, topped up with depositTo or a direct call to the EntryPoint's deposit function, and the account can withdraw it with withdrawTo. If the deposit is below the prefund for a user operation the EntryPoint rejects it, so monitoring and topping up the deposit is part of account operations.",
    "title": "EntryPoint Deposit: Fund and Withdraw | AutoCat",
    "desc": "A smart account that pays its own gas keeps a balance in the EntryPoint contract, topped up with depositTo or a direct call to the EntryPoint's deposit function, and the account can withdraw it with…",
    "keywords": "crypto 4337 account deposit entrypoint, ethereum · eip-7702 & smart accounts, how do i manage the entrypoint deposit for my smart account",
    "lede": "The EntryPoint holds a per-address deposit that is spent as prefund and refunded after the operation, and it is managed by deposit and withdraw calls.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A smart account that pays its own gas keeps a balance in the EntryPoint contract, topped up with depositTo or a direct call to the EntryPoint's deposit function, and the account can withdraw it with withdrawTo."
      },
      {
        "b": "Why it happens.",
        "t": "The deposit ran low during high gas and a user operation failed the prefund check."
      },
      {
        "b": "What to do.",
        "t": "Top up the EntryPoint deposit for the account before gas spikes."
      }
    ],
    "blocks": [
      {
        "h": "How the EVM handles it",
        "p": [
          "The EntryPoint holds a per-address deposit that is spent as prefund and refunded after the operation, and it is managed by deposit and withdraw calls."
        ],
        "code": {
          "lines": [
            "EntryPoint.depositTo(account)  { value: 0.05 ether }",
            "EntryPoint.getDepositInfo(account) -> { deposit, staked, stake, unstakeDelaySec }",
            "EntryPoint.withdrawTo(payable(to), amount)",
            "// insufficient deposit -> AA21/AA31"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The deposit ran low during high gas and a user operation failed the prefund check.",
          "The withdraw was sent by an address other than the account.",
          "The deposit was sent to the account address instead of the EntryPoint deposit."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Top up the EntryPoint deposit for the account before gas spikes.",
          "Withdraw unused deposit with the account's own call to withdrawTo.",
          "Monitor getDepositInfo and alert when the deposit is below a threshold."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I manage the EntryPoint deposit for my smart account?",
        "a": "A smart account that pays its own gas keeps a balance in the EntryPoint contract, topped up with depositTo or a direct call to the EntryPoint's deposit function, and the account can withdraw it with withdrawTo. If the deposit is below the prefund for a user operation the EntryPoint rejects it, so monitoring and topping up the deposit is part of account operations."
      },
      {
        "q": "Can anyone withdraw my deposit?",
        "a": "No, only the address that owns the deposit can withdraw its balance from the EntryPoint."
      },
      {
        "q": "Is the deposit refunded after each operation?",
        "a": "Yes, the unused part of the prefund goes back to the deposit."
      },
      {
        "q": "What is staked in getDepositInfo?",
        "a": "It is a separate stake that lets the entity call the EntryPoint under the 4337 staking rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-prefund-missingaccountfunds.html",
        "t": "What is missingAccountFunds in ERC-4337 validation?",
        "d": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost:…"
      },
      {
        "h": "/qa/crypto-erc-4337-account-factory-salt-create2.html",
        "t": "How does an ERC-4337 account factory use a salt to set the account address?",
        "d": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a…"
      }
    ]
  },
  {
    "slug": "crypto-7702-and-4337-combination",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "How do EIP-7702 and ERC-4337 work together?",
    "shortQ": "An EOA that delegates under EIP-7702 points its account at a smart account implementation, and when it sends a user operation through the EntryPoint it goes through the same validation and bundling flow as a native ERC-4337 account. The main difference is that the address already exists as an EOA with balances and history, so it can adopt smart account features without migrating funds.",
    "title": "EIP-7702 with ERC-4337: How They Combine | AutoCat",
    "desc": "An EOA that delegates under EIP-7702 points its account at a smart account implementation, and when it sends a user operation through the EntryPoint it goes through the same validation and bundling…",
    "keywords": "crypto 7702 and 4337 combination, ethereum · eip-7702 & smart accounts, how do eip-7702 and erc-4337 work together",
    "lede": "7702 gives an existing EOA the code of a smart account, so the same account can then be used through ERC-4337 bundlers.",
    "short": [
      {
        "b": "In short.",
        "t": "An EOA that delegates under EIP-7702 points its account at a smart account implementation, and when it sends a user operation through the EntryPoint it goes through the same validation and bundling flow as a native ERC-4337 account."
      },
      {
        "b": "Usual trigger.",
        "t": "The delegated EOA was not initialized for the account implementation and validation failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Use an account implementation that supports 7702 delegation and 4337 validation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "7702 gives an existing EOA the code of a smart account, so the same account can then be used through ERC-4337 bundlers."
        ],
        "code": {
          "lines": [
            "1. EOA signs 7702 authorization to delegate to the account implementation",
            "2. the account now validates user operations like a 4337 account",
            "3. send userOp via bundler -> EntryPoint -> account",
            "// address, balance and history stay the same"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The delegated EOA was not initialized for the account implementation and validation failed.",
          "The account implementation did not support 7702's validation entry point and rejected the user operation.",
          "The user expected batching and sponsorship without sending any transaction through the EntryPoint."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an account implementation that supports 7702 delegation and 4337 validation.",
          "Complete any initialization the implementation requires after delegation.",
          "Send user operations through a bundler that supports accounts delegated under 7702."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do EIP-7702 and ERC-4337 work together?",
        "a": "An EOA that delegates under EIP-7702 points its account at a smart account implementation, and when it sends a user operation through the EntryPoint it goes through the same validation and bundling flow as a native ERC-4337 account. The main difference is that the address already exists as an EOA with balances and history, so it can adopt smart account features without migrating funds."
      },
      {
        "q": "Do I need to migrate funds to a new address?",
        "a": "No, the delegation keeps the same address and balances, so no funds have to be moved."
      },
      {
        "q": "Can I use a paymaster with a 7702 account?",
        "a": "Yes, once the account behaves as a 4337 account it can use paymasters."
      },
      {
        "q": "What if the implementation is not 4337 compatible?",
        "a": "Then the delegated EOA can run its code but cannot be used through the EntryPoint."
      }
    ],
    "links": [
      {
        "h": "/errors/call-depth-exceeded.html",
        "t": "Call depth exceeded",
        "d": "The call stack hit the 1024-frame limit."
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-validation-rules-7562.html",
        "t": "What are the ERC-7562 bundler validation rules?",
        "d": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or…"
      },
      {
        "h": "/qa/crypto-base-coinbase-smart-wallet-passkey-address.html",
        "t": "How does a Coinbase Smart Wallet address relate to my passkey?",
        "d": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory. Its address is derived with CREATE2…"
      }
    ]
  },
  {
    "slug": "crypto-7702-eoa-batch-type4-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · EIP-7702 & Smart Accounts",
    "question": "Can a 7702-delegated EOA send a batch of calls in one transaction?",
    "shortQ": "Once an EOA delegates to a smart account implementation with a batch function, it can call that function in a normal transaction and run several calls atomically, such as approve then swap. The delegation is what gives the EOA the batch capability, and the type 4 transaction that sets the delegation can also carry the first batched call.",
    "title": "EIP-7702 EOA Batch Calls in One Transaction | AutoCat",
    "desc": "Once an EOA delegates to a smart account implementation with a batch function, it can call that function in a normal transaction and run several calls atomically, such as approve then swap.",
    "keywords": "crypto 7702 eoa batch type4, ethereum · eip-7702 & smart accounts, can a 7702-delegated eoa send a batch of calls in one transaction",
    "lede": "The batch capability comes from the delegate's code, and the type 4 transaction can combine the authorization with the first call.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Once an EOA delegates to a smart account implementation with a batch function, it can call that function in a normal transaction and run several calls atomically, such as approve then swap."
      },
      {
        "b": "Common trigger.",
        "t": "The batch function was called before the delegation was applied and the call fell back to an empty EOA."
      },
      {
        "b": "What fixes it.",
        "t": "Delegate to an implementation with a batch function and then call it on your own address."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The batch capability comes from the delegate's code, and the type 4 transaction can combine the authorization with the first call."
        ],
        "code": {
          "lines": [
            "type 4 tx: authorizationList: [auth] + to: self + data: executeBatch(...)",
            "// the account delegates and executes in the same transaction",
            "// later calls: normal tx to the delegated account"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The batch function was called before the delegation was applied and the call fell back to an empty EOA.",
          "The delegate implementation had no batch function and the transaction reverted.",
          "The type 4 transaction set the delegation but the data called a non-existent selector."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Delegate to an implementation with a batch function and then call it on your own address.",
          "In the type 4 transaction, include the authorization and the first batched call together.",
          "Check the delegate's function selectors before building the call."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a 7702-delegated EOA send a batch of calls in one transaction?",
        "a": "Once an EOA delegates to a smart account implementation with a batch function, it can call that function in a normal transaction and run several calls atomically, such as approve then swap. The delegation is what gives the EOA the batch capability, and the type 4 transaction that sets the delegation can also carry the first batched call."
      },
      {
        "q": "Does batching require ERC-4337?",
        "a": "No, a delegated EOA can call the batch function in a normal transaction without the EntryPoint."
      },
      {
        "q": "Is the batch atomic?",
        "a": "Yes, all calls in the batch run in one transaction and revert together."
      },
      {
        "q": "Can I batch before the delegation is applied?",
        "a": "Only if the transaction both applies the delegation and calls the batch in the same execution."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-erc-4337-prefund-missingaccountfunds.html",
        "t": "What is missingAccountFunds in ERC-4337 validation?",
        "d": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost:…"
      },
      {
        "h": "/qa/crypto-erc-4337-bundler-validation-rules-7562.html",
        "t": "What are the ERC-7562 bundler validation rules?",
        "d": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or…"
      }
    ]
  }
];
