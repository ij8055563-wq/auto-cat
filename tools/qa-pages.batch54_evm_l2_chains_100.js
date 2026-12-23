#!/usr/bin/env node
/* =====================================================================
   Batch 54 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-base-eth-is-bridged-asset-not-l1-eth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Is ETH on Base the same ETH as on Ethereum mainnet?",
    "shortQ": "ETH on Base is bridged from Ethereum mainnet, backed one to one by ETH held in the Base bridge contract on L1, so it is the same asset economically but it lives on a different chain. A mainnet ETH balance does not appear on Base until you deposit through the bridge or an exchange, and ETH on Base does not show on mainnet until you withdraw.",
    "title": "Is ETH on Base the Same as Ethereum ETH? | AutoCat",
    "desc": "ETH on Base is bridged from Ethereum mainnet, backed one to one by ETH held in the Base bridge contract on L1, so it is the same asset economically but it lives on a different chain.",
    "keywords": "crypto base eth is bridged, ethereum · base & op stack, is eth on base the same eth as on ethereum mainnet",
    "lede": "L2 ETH is a representation of L1 ETH held in the L1 bridge, so the two balances are separate on chain but redeemable one for one.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ETH on Base is bridged from Ethereum mainnet, backed one to one by ETH held in the Base bridge contract on L1, so it is the same asset economically but it lives on a different chain."
      },
      {
        "b": "Most common cause.",
        "t": "The user sent mainnet ETH to a Base address and it arrived as a deposit only through a bridge, not a plain transfer."
      },
      {
        "b": "The fix.",
        "t": "Use the official Base bridge or an exchange's Base network withdrawal to move ETH between L1 and Base."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "L2 ETH is a representation of L1 ETH held in the L1 bridge, so the two balances are separate on chain but redeemable one for one."
        ],
        "code": {
          "lines": [
            "L1 bridge (Base) contract holds native ETH",
            "Base mints the same amount of ETH to your L2 address",
            "withdraw: burn on L2 -> prove -> finalize on L1",
            "// same key, two balances on two different chains"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent mainnet ETH to a Base address and it arrived as a deposit only through a bridge, not a plain transfer.",
          "An exchange withdrawal to Base used the Base network option while the address was an L1-only contract address.",
          "The bridge was not the canonical one and the ETH was wrapped into a different token."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official Base bridge or an exchange's Base network withdrawal to move ETH between L1 and Base.",
          "Remember that the same address holds different balances on each chain.",
          "Check the ETH you hold on Base is the native gas token, not a wrapped or bridged ERC-20 variant."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is ETH on Base the same ETH as on Ethereum mainnet?",
        "a": "ETH on Base is bridged from Ethereum mainnet, backed one to one by ETH held in the Base bridge contract on L1, so it is the same asset economically but it lives on a different chain. A mainnet ETH balance does not appear on Base until you deposit through the bridge or an exchange, and ETH on Base does not show on mainnet until you withdraw."
      },
      {
        "q": "Is Base ETH worth the same as mainnet ETH?",
        "a": "Yes, it is redeemable one to one through the canonical bridge, though market prices on L2 DEXs are usually at parity."
      },
      {
        "q": "Can I send ETH from mainnet to Base with a normal transfer?",
        "a": "No, a plain transfer stays on the sending chain; the bridge deposit is a contract call."
      },
      {
        "q": "What happens to the L1 ETH when I withdraw?",
        "a": "It is released from the bridge contract after the withdrawal is proven and finalized."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-l2-l2beat-stages-decentralization.html",
        "t": "What do Stage 0, Stage 1 and Stage 2 mean on L2BEAT?",
        "d": "L2BEAT's Stages measure a rollup's decentralization: Stage 0 is full training wheels with a centralized operator, Stage 1 requires an exit…"
      },
      {
        "h": "/qa/crypto-optimism-l1block-number-predeploy.html",
        "t": "How do I read the latest L1 block number inside an Optimism contract?",
        "d": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as…"
      }
    ]
  },
  {
    "slug": "crypto-base-transaction-pending-sequencer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why is my Base transaction pending for a long time?",
    "shortQ": "Base has a single sequencer that orders and executes transactions quickly, so a pending transaction usually means the sequencer rejected or has not picked it up: the fee was too low, the nonce gap is wrong, or the sequencer is briefly unavailable. Replace the transaction with a higher fee or with the same nonce, and check the L2 status page before resending.",
    "title": "Base Transaction Stuck Pending: Sequencer Causes | AutoCat",
    "desc": "Base has a single sequencer that orders and executes transactions quickly, so a pending transaction usually means the sequencer rejected or has not picked it up: the fee was too low, the nonce gap is…",
    "keywords": "crypto base transaction pending sequencer, ethereum · base & op stack, why is my base transaction pending for a long time",
    "lede": "The L2's speed comes from one sequencer, not from many competing validators, so ordering is fast but there is no second party to include it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Base has a single sequencer that orders and executes transactions quickly, so a pending transaction usually means the sequencer rejected or has not picked it up: the fee was too low, the nonce gap is wrong, or the sequencer is briefly unavailable."
      },
      {
        "b": "Why it happens.",
        "t": "The transaction was sent with an L2 gas price below the current base fee, so it waits."
      },
      {
        "b": "What to do.",
        "t": "Check the pending nonce on an explorer and clear the lowest stuck nonce first."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The L2's speed comes from one sequencer, not from many competing validators, so ordering is fast but there is no second party to include it."
        ],
        "code": {
          "lines": [
            "// pending in wallet usually means",
            "1. fee below the L2 base fee floor",
            "2. nonce gap: an earlier nonce is still pending",
            "3. sequencer outage or maintenance",
            "// fix: speed up with same nonce + higher fee, or replace"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction was sent with an L2 gas price below the current base fee, so it waits.",
          "An earlier transaction with a lower nonce is stuck, blocking every later one.",
          "The sequencer endpoint was down and the transaction was never accepted."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pending nonce on an explorer and clear the lowest stuck nonce first.",
          "Replace the pending transaction with the same nonce and a higher fee.",
          "Read the L2 status page and your wallet's RPC before resending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Base transaction pending for a long time?",
        "a": "Base has a single sequencer that orders and executes transactions quickly, so a pending transaction usually means the sequencer rejected or has not picked it up: the fee was too low, the nonce gap is wrong, or the sequencer is briefly unavailable. Replace the transaction with a higher fee or with the same nonce, and check the L2 status page before resending."
      },
      {
        "q": "Does Base have a mempool like Ethereum?",
        "a": "The sequencer orders transactions directly and publishes them to L1, so waiting is short unless the fee or nonce blocks it."
      },
      {
        "q": "Will it eventually land by itself?",
        "a": "Only if the fee becomes sufficient; a low-fee transaction can sit until it is replaced or dropped."
      },
      {
        "q": "Can I cancel it?",
        "a": "Send a zero-value transaction to yourself with the same nonce and a higher fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-coinbase-smart-wallet-passkey-address.html",
        "t": "How does a Coinbase Smart Wallet address relate to my passkey?",
        "d": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory. Its address is derived with CREATE2…"
      },
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Why has my Optimism (OP Stack) deposit not shown up on L2 yet?",
        "d": "An L1-to-L2 deposit on an OP Stack chain is a cross-domain message that must be included in an L2 block after the L1 transaction is final;…"
      }
    ]
  },
  {
    "slug": "crypto-base-flashblocks-preconfirmation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What are Base Flashblocks and 200 ms preconfirmations?",
    "shortQ": "Flashblocks are Base's streaming preconfirmations that arrive about every 200 milliseconds, letting an app show a transaction as likely included well before the block is built every two seconds. They are a soft signal from the sequencer, not a final confirmation, so a wallet should still wait for the block to confirm before treating the state as settled.",
    "title": "Base Flashblocks: 200 ms Preconfirmations | AutoCat",
    "desc": "Flashblocks are Base's streaming preconfirmations that arrive about every 200 milliseconds, letting an app show a transaction as likely included well before the block is built every two seconds.",
    "keywords": "crypto base flashblocks preconfirmation, ethereum · base & op stack, what are base flashblocks and 200 ms preconfirmations",
    "lede": "The sequencer streams partial state before the full block, which improves UX latency but does not change finality.",
    "short": [
      {
        "b": "In short.",
        "t": "Flashblocks are Base's streaming preconfirmations that arrive about every 200 milliseconds, letting an app show a transaction as likely included well before the block is built every two seconds."
      },
      {
        "b": "Usual trigger.",
        "t": "An app treated a flashblock preconfirmation as confirmed and credited a user who then saw a revert."
      },
      {
        "b": "How to resolve it.",
        "t": "Show flashblock preconfirmations as pending and only mark confirmed after the block."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The sequencer streams partial state before the full block, which improves UX latency but does not change finality."
        ],
        "table": {
          "head": [
            "Signal",
            "Latency",
            "What it means"
          ],
          "rows": [
            [
              "Flashblock preconfirmation",
              "~200 ms",
              "Sequencer stream preview"
            ],
            [
              "Block confirmation",
              "~2 s",
              "Block included on Base"
            ],
            [
              "L1 finality",
              "minutes",
              "Posted and attested on Ethereum"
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
          "An app treated a flashblock preconfirmation as confirmed and credited a user who then saw a revert.",
          "The wallet did not read the preconfirmation stream at all and showed the old two-second block cadence.",
          "A reorg at the sequencer level changed the ordering within the same block window."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Show flashblock preconfirmations as pending and only mark confirmed after the block.",
          "Subscribe to the flashblock stream from the provider or node that offers it.",
          "Keep the finality display tied to the L1 attestation for settlement-grade actions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Base Flashblocks and 200 ms preconfirmations?",
        "a": "Flashblocks are Base's streaming preconfirmations that arrive about every 200 milliseconds, letting an app show a transaction as likely included well before the block is built every two seconds. They are a soft signal from the sequencer, not a final confirmation, so a wallet should still wait for the block to confirm before treating the state as settled."
      },
      {
        "q": "Are Flashblocks a separate chain?",
        "a": "No, they are a preview stream of the same Base state before each block."
      },
      {
        "q": "Do they replace block confirmations?",
        "a": "No, they are a faster soft signal and the block still confirms on Base every two seconds."
      },
      {
        "q": "Can a flashblock be reverted?",
        "a": "The stream is pre-confirmation, so its order can change until the block is built."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-base-withdrawal-prove-finalize-fault-proof.html",
        "t": "What are the prove and finalize steps for a Base withdrawal?",
        "d": "Withdrawing from Base to Ethereum through the canonical OP Stack bridge has two L1 steps. First proveWithdrawalTransaction submits the…"
      },
      {
        "h": "/qa/crypto-base-sequencer-fee-vault.html",
        "t": "Where do Base's transaction fees go?",
        "d": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2…"
      }
    ]
  },
  {
    "slug": "crypto-base-l1-fee-ecotone-blob-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How is the L1 data fee calculated on Base after Ecotone?",
    "shortQ": "After the Ecotone upgrade an OP Stack chain posts its batch data as blobs where available, so the L1 fee on a Base transaction is blob gas used times the blob base fee plus a small scalar, rather than L1 calldata gas. The fee scales with the byte length of your transaction, so a large calldata call pays more than a simple transfer even with the same L2 gas.",
    "title": "Base L1 Fee After Ecotone: Blob Gas Formula | AutoCat",
    "desc": "After the Ecotone upgrade an OP Stack chain posts its batch data as blobs where available, so the L1 fee on a Base transaction is blob gas used times the blob base fee plus a small scalar, rather…",
    "keywords": "crypto base l1 fee ecotone, ethereum · base & op stack, how is the l1 data fee calculated on base after ecotone",
    "lede": "The L1 fee recovers what the rollup pays Ethereum to publish the batch, and Ecotone switched that cost from calldata to blob gas.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "After the Ecotone upgrade an OP Stack chain posts its batch data as blobs where available, so the L1 fee on a Base transaction is blob gas used times the blob base fee plus a small scalar, rather than L1 calldata gas."
      },
      {
        "b": "Common trigger.",
        "t": "The L1 fee was estimated from the old calldata formula and was far off in a blob-fee spike."
      },
      {
        "b": "What fixes it.",
        "t": "Call the GasPriceOracle predeploy's l1Fee with the serialized transaction for the current estimate."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The L1 fee recovers what the rollup pays Ethereum to publish the batch, and Ecotone switched that cost from calldata to blob gas."
        ],
        "code": {
          "lines": [
            "// before Ecotone: L1 fee = txDataGas x L1 base fee x scalar",
            "// after Ecotone:  L1 fee = blobGasUsed x blobBaseFee x scalar",
            "// gateway predeploy: GasPriceOracle l1Fee(txData)",
            "0x420000000000000000000000000000000000000F"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The L1 fee was estimated from the old calldata formula and was far off in a blob-fee spike.",
          "The transaction's large calldata made the L1 fee dominate even though the L2 gas was small.",
          "The wallet's fee estimate used a cached blob base fee from before a surge."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call the GasPriceOracle predeploy's l1Fee with the serialized transaction for the current estimate.",
          "Keep calldata small for transfers and routine calls to cut the L1 fee.",
          "Re-estimate right before sending during blob fee volatility."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the L1 data fee calculated on Base after Ecotone?",
        "a": "After the Ecotone upgrade an OP Stack chain posts its batch data as blobs where available, so the L1 fee on a Base transaction is blob gas used times the blob base fee plus a small scalar, rather than L1 calldata gas. The fee scales with the byte length of your transaction, so a large calldata call pays more than a simple transfer even with the same L2 gas."
      },
      {
        "q": "Is the L1 fee paid in ETH on Base?",
        "a": "Yes, it is charged in ETH on Base along with the L2 gas fee in the same transaction."
      },
      {
        "q": "Why does a big calldata call cost more?",
        "a": "The L1 data part is priced per byte of the transaction published to Ethereum."
      },
      {
        "q": "Does it change if the chain posts calldata instead of blobs?",
        "a": "Yes, the fee follows whichever data availability path the batch used."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-bridged-token-withdraw-l1-gateway.html",
        "t": "Why can't I withdraw a token from Base to Ethereum with the standard bridge?",
        "d": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered…"
      },
      {
        "h": "/qa/crypto-base-sequencer-fee-vault.html",
        "t": "Where do Base's transaction fees go?",
        "d": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2…"
      }
    ]
  },
  {
    "slug": "crypto-base-gas-price-low-gwei",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why is the gas price on Base so much lower than on Ethereum?",
    "shortQ": "Base executes transactions on its own L2 and posts only compressed batch data to Ethereum, so the L2 gas fee reflects the cheap L2 base fee while the L1 data fee is shared across the whole batch. That is why a transfer on Base costs a fraction of a cent while a mainnet transfer pays for execution on every validator.",
    "title": "Base Gas Price: Why It Is So Low | AutoCat",
    "desc": "Base executes transactions on its own L2 and posts only compressed batch data to Ethereum, so the L2 gas fee reflects the cheap L2 base fee while the L1 data fee is shared across the whole batch.",
    "keywords": "crypto base gas price low, ethereum · base & op stack, why is the gas price on base so much lower than on ethereum",
    "lede": "The rollup executes once and posts data once per batch, so the per-transaction cost on Ethereum is shared and much smaller.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base executes transactions on its own L2 and posts only compressed batch data to Ethereum, so the L2 gas fee reflects the cheap L2 base fee while the L1 data fee is shared across the whole batch."
      },
      {
        "b": "Most common cause.",
        "t": "A user expected the same cost as mainnet and was surprised when a complicated call cost more than a transfer."
      },
      {
        "b": "The fix.",
        "t": "Budget for both the L2 gas fee and the L1 data fee in your fee estimator."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The rollup executes once and posts data once per batch, so the per-transaction cost on Ethereum is shared and much smaller."
        ],
        "code": {
          "lines": [
            "// Base transaction fee",
            "L2 execution gas x L2 base fee + L1 data fee",
            "L2 base fee: very low gwei",
            "L1 data fee: shared batch cost, charged per tx bytes",
            "// mainnet: execution gas x L1 base fee on every tx"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user expected the same cost as mainnet and was surprised when a complicated call cost more than a transfer.",
          "The wallet displayed only the L2 gas price and the L1 fee was larger than expected during a fee spike.",
          "The transaction failed for insufficient funds because the L1 fee was not included in the estimate."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Budget for both the L2 gas fee and the L1 data fee in your fee estimator.",
          "Check the GasPriceOracle predeploy for the L1 component.",
          "Remember that complex contracts still use real L2 compute, so their fees are not always tiny."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the gas price on Base so much lower than on Ethereum?",
        "a": "Base executes transactions on its own L2 and posts only compressed batch data to Ethereum, so the L2 gas fee reflects the cheap L2 base fee while the L1 data fee is shared across the whole batch. That is why a transfer on Base costs a fraction of a cent while a mainnet transfer pays for execution on every validator."
      },
      {
        "q": "Is the L2 base fee always the same?",
        "a": "No, it follows an EIP-1559 style curve on Base and rises with demand."
      },
      {
        "q": "Why did my fee spike?",
        "a": "A spike in L1 blob fees raises the L1 data fee for all Base transactions."
      },
      {
        "q": "Do base fee proceeds get burned?",
        "a": "On Base the L2 base fee is burned the same way as on Ethereum."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Why does an Optimism withdrawal to Ethereum take 7 days?",
        "d": "OP Stack withdrawals wait through the fault-proof challenge window before they can be finalized"
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-finalize-after-proven.html",
        "t": "How do I finalize an Optimism withdrawal after proving it?",
        "d": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output…"
      }
    ]
  },
  {
    "slug": "crypto-base-deposit-token-l1-contract",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Which L1 contract do I call to deposit a token to Base?",
    "shortQ": "An ERC-20 deposit to Base goes through the L1StandardBridge contract, which takes the token, the recipient and the amount, and the token has to be approved first. Native ETH deposits go through the OptimismPortal's depositTransaction instead, and a token with no bridge registration will not be bridged by the standard bridge at all.",
    "title": "Deposit ERC-20 to Base: L1Bridge Contract | AutoCat",
    "desc": "An ERC-20 deposit to Base goes through the L1StandardBridge contract, which takes the token, the recipient and the amount, and the token has to be approved first.",
    "keywords": "crypto base deposit token l1, ethereum · base & op stack, which l1 contract do i call to deposit a token to base",
    "lede": "The standard bridge is the canonical path: it locks the token on L1 and the L2 bridge mints the same amount of the bridged token.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An ERC-20 deposit to Base goes through the L1StandardBridge contract, which takes the token, the recipient and the amount, and the token has to be approved first."
      },
      {
        "b": "Why it happens.",
        "t": "The token was approved to the portal instead of the standard bridge, so the deposit failed."
      },
      {
        "b": "What to do.",
        "t": "Approve the token to the L1StandardBridge, then call bridgeERC20To with the L2 recipient."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The standard bridge is the canonical path: it locks the token on L1 and the L2 bridge mints the same amount of the bridged token."
        ],
        "code": {
          "lines": [
            "// ERC-20 deposit to Base (L1 -> L2)",
            "1. token.approve(L1StandardBridge, amount)",
            "2. L1StandardBridge.bridgeERC20To(token, toL2, amount, l2Gas, data)",
            "// ETH deposit",
            "OptimismPortal.depositTransaction(to, value, gasLimit, isCreation, data)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token was approved to the portal instead of the standard bridge, so the deposit failed.",
          "The token was not registered as a bridged token, so no canonical route existed.",
          "The recipient address was an L1-only contract address that cannot own the token on L2."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve the token to the L1StandardBridge, then call bridgeERC20To with the L2 recipient.",
          "Confirm the token has a bridged representation on Base before trying to deposit.",
          "Send a small test deposit first when bridging a new token."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which L1 contract do I call to deposit a token to Base?",
        "a": "An ERC-20 deposit to Base goes through the L1StandardBridge contract, which takes the token, the recipient and the amount, and the token has to be approved first. Native ETH deposits go through the OptimismPortal's depositTransaction instead, and a token with no bridge registration will not be bridged by the standard bridge at all."
      },
      {
        "q": "How long does a token deposit take?",
        "a": "It is usually credited on Base within minutes once the L1 deposit transaction is included."
      },
      {
        "q": "Is the bridged token the same contract as the original?",
        "a": "No, it is a separate ERC-20 on Base that represents the locked L1 token."
      },
      {
        "q": "Can I bridge a token that is not registered?",
        "a": "No, the standard bridge only handles tokens that have a paired L2 token."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-base-op-stack-deposit-transaction-type.html",
        "t": "What is the deposit transaction type 0x7e on Base and Optimism?",
        "d": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits. It is created by the OptimismPortal…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-base-superchain-erc20-interop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What is SuperchainERC20 and how does cross-chain transfer between OP Stack chains work?",
    "shortQ": "SuperchainERC20 is a standard for tokens that can move between OP Stack chains through the shared interop messaging rather than a third-party bridge: the token burns on the source chain and mints the same supply on the destination chain. It needs both chains to be in the same interop set and the token to have implemented the standard's methods.",
    "title": "SuperchainERC20 and OP Stack Interop | AutoCat",
    "desc": "SuperchainERC20 is a standard for tokens that can move between OP Stack chains through the shared interop messaging rather than a third-party bridge: the token burns on the source chain and mints the…",
    "keywords": "crypto base superchain erc20 interop, ethereum · base & op stack, what is superchainerc20 and how does cross-chain transfer between op stack chains work",
    "lede": "Shared messaging across OP Stack chains replaces per-token liquidity pools with a burn and mint of the same canonical token.",
    "short": [
      {
        "b": "In short.",
        "t": "SuperchainERC20 is a standard for tokens that can move between OP Stack chains through the shared interop messaging rather than a third-party bridge: the token burns on the source chain and mints the same supply on the destination chain."
      },
      {
        "b": "Usual trigger.",
        "t": "The token was not deployed as a SuperchainERC20 and the send function did not exist."
      },
      {
        "b": "How to resolve it.",
        "t": "Check that the token implements SuperchainERC20 and both chains are interop-enabled."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Shared messaging across OP Stack chains replaces per-token liquidity pools with a burn and mint of the same canonical token."
        ],
        "code": {
          "lines": [
            "// SuperchainERC20 flow",
            "source chain: sendERC20(token, to, amount) -> burns",
            "interop relay: message in the shared messaging layer",
            "destination chain: mint by the token's mint function",
            "// both chains must be interop-enabled"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token was not deployed as a SuperchainERC20 and the send function did not exist.",
          "The destination chain was not part of the interop set yet, so no message relayed.",
          "The user expected a bridge token rather than the same canonical token."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check that the token implements SuperchainERC20 and both chains are interop-enabled.",
          "Use the interop sendERC20 method rather than a third-party bridge for those tokens.",
          "Confirm the destination chain supports interop before quoting a transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is SuperchainERC20 and how does cross-chain transfer between OP Stack chains work?",
        "a": "SuperchainERC20 is a standard for tokens that can move between OP Stack chains through the shared interop messaging rather than a third-party bridge: the token burns on the source chain and mints the same supply on the destination chain. It needs both chains to be in the same interop set and the token to have implemented the standard's methods."
      },
      {
        "q": "Is a SuperchainERC20 transfer instant?",
        "a": "It relies on the interop messaging layer, so it completes when the message is relayed."
      },
      {
        "q": "Do I need liquidity on the destination chain?",
        "a": "No, the token is burned on the source chain and minted on the destination, so no liquidity pool is needed."
      },
      {
        "q": "Can any token become a SuperchainERC20?",
        "a": "Only tokens that implement the standard and are deployed in the interop set."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-native-usdc-vs-bridged-usdc.html",
        "t": "What is the difference between native USDC and bridged USDC on Base?",
        "d": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived…"
      },
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      }
    ]
  },
  {
    "slug": "crypto-base-erc8021-builder-code",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What is an ERC-8021 builder code on Base?",
    "shortQ": "ERC-8021 is a standard for attaching an on-chain attribution code, called a builder code, to a transaction through a suffix in its calldata, so an app can be credited for the activity it brings to a chain without changing the contract. On Base the code is usually appended by the wallet or SDK, and the indexer reads the suffix to attribute on-chain activity to the builder.",
    "title": "ERC-8021 Builder Code on Base Explained | AutoCat",
    "desc": "ERC-8021 is a standard for attaching an on-chain attribution code, called a builder code, to a transaction through a suffix in its calldata, so an app can be credited for the activity it brings to a…",
    "keywords": "crypto base erc8021 builder code, ethereum · base & op stack, what is an erc-8021 builder code on base",
    "lede": "The attribution travels inside the transaction data as a short appended suffix, so no central server has to log who sent the traffic.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "ERC-8021 is a standard for attaching an on-chain attribution code, called a builder code, to a transaction through a suffix in its calldata, so an app can be credited for the activity it brings to a chain without changing the contract."
      },
      {
        "b": "Common trigger.",
        "t": "The suffix was appended after signing and the signature did not cover it, so the transaction was rejected."
      },
      {
        "b": "What fixes it.",
        "t": "Let the wallet or SDK append the suffix before signing so the signature covers the full calldata."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The attribution travels inside the transaction data as a short appended suffix, so no central server has to log who sent the traffic."
        ],
        "code": {
          "lines": [
            "calldata = abi.encodeCall(...) + builderCodeSuffix",
            "// suffix: marker + builder code + schema + length",
            "// wallet or SDK appends it before signing",
            "// indexers parse the suffix and attribute the tx"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The suffix was appended after signing and the signature did not cover it, so the transaction was rejected.",
          "The contract decoded the calldata strictly and rejected the extra trailing bytes.",
          "Attribution was expected without the appending step being enabled in the SDK."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Let the wallet or SDK append the suffix before signing so the signature covers the full calldata.",
          "Check that the target contract tolerates trailing bytes or uses a compatible decoder.",
          "Verify attribution on a builder dashboard after a few transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an ERC-8021 builder code on Base?",
        "a": "ERC-8021 is a standard for attaching an on-chain attribution code, called a builder code, to a transaction through a suffix in its calldata, so an app can be credited for the activity it brings to a chain without changing the contract. On Base the code is usually appended by the wallet or SDK, and the indexer reads the suffix to attribute on-chain activity to the builder."
      },
      {
        "q": "Does a builder code change the transaction?",
        "a": "It adds a few bytes to the calldata, which costs a little more L1 data fee."
      },
      {
        "q": "Does it affect the contract call?",
        "a": "No, the call parameters are unchanged; the suffix is trailing data used for attribution."
      },
      {
        "q": "Can I see who attributed a transaction?",
        "a": "An indexer that understands ERC-8021 can decode the builder code from the transaction data."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      },
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Why is my ETH on Base not showing in MetaMask or my wallet?",
        "d": "ETH on Base is a separate balance on chain ID 8453; the wallet has to be on the Base network to see it"
      }
    ]
  },
  {
    "slug": "crypto-base-transaction-reverted-preconfirmation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why did my Base transaction say success and then revert?",
    "shortQ": "A preconfirmation or a wallet's optimistic status can show success before the block is built, and if the transaction reverts in that block the final receipt shows status 0. Wait for the block receipt and read status and logs rather than a transient pending indicator, because only the block receipt is the final result.",
    "title": "Base Preconfirmation Success, Then Revert | AutoCat",
    "desc": "A preconfirmation or a wallet's optimistic status can show success before the block is built, and if the transaction reverts in that block the final receipt shows status 0.",
    "keywords": "crypto base transaction reverted preconfirmation, ethereum · base & op stack, why did my base transaction say success and then revert",
    "lede": "The sequencer streams tentative state before the block, and a revert inside the block overrides the earlier optimistic view.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A preconfirmation or a wallet's optimistic status can show success before the block is built, and if the transaction reverts in that block the final receipt shows status 0."
      },
      {
        "b": "Most common cause.",
        "t": "The UI showed success on a pending optimistic signal that later reverted in the block."
      },
      {
        "b": "The fix.",
        "t": "Read the block receipt status and logs before treating a transaction as done."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The sequencer streams tentative state before the block, and a revert inside the block overrides the earlier optimistic view."
        ],
        "code": {
          "lines": [
            "// check the receipt",
            "const r = await provider.getTransactionReceipt(txHash);",
            "r.status   // 1 = success, 0 = reverted",
            "// decode logs, or call the tx again with eth_call to see the revert reason"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The UI showed success on a pending optimistic signal that later reverted in the block.",
          "The contract call reverted due to slippage or state changed between estimate and execution.",
          "The receipt was read from a node that had not yet seen the block."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the block receipt status and logs before treating a transaction as done.",
          "Use eth_call or simulate to see the revert reason.",
          "Add slippage or update the state read before resending the call."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my Base transaction say success and then revert?",
        "a": "A preconfirmation or a wallet's optimistic status can show success before the block is built, and if the transaction reverts in that block the final receipt shows status 0. Wait for the block receipt and read status and logs rather than a transient pending indicator, because only the block receipt is the final result."
      },
      {
        "q": "Was I charged if it reverted?",
        "a": "Yes, gas used by the reverted transaction is charged on Base, including the L2 gas."
      },
      {
        "q": "What does status 0 mean?",
        "a": "Status 0 means the transaction was included in a block but the EVM execution reverted."
      },
      {
        "q": "Why did the estimate pass?",
        "a": "The state changed between the estimate and the block, so simulation no longer matched."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-finalize-after-proven.html",
        "t": "How do I finalize an Optimism withdrawal after proving it?",
        "d": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output…"
      },
      {
        "h": "/qa/crypto-base-bridged-token-withdraw-l1-gateway.html",
        "t": "Why can't I withdraw a token from Base to Ethereum with the standard bridge?",
        "d": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered…"
      }
    ]
  },
  {
    "slug": "crypto-base-usdc-native-vs-bridged-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why do I have two different USDC balances on Base?",
    "shortQ": "Base has two USDC tokens: the native Circle-issued USDC and the bridged USDC.e that comes across from Ethereum through the standard bridge, and they are different contracts with different addresses. Most apps on Base use native USDC, so a bridged USDC.e balance may not appear in a swap or a lending market that lists only the native token.",
    "title": "Base USDC: Native vs Bridged USDC | AutoCat",
    "desc": "Base has two USDC tokens: the native Circle-issued USDC and the bridged USDC.e that comes across from Ethereum through the standard bridge, and they are different contracts with different addresses.",
    "keywords": "crypto base usdc native vs, ethereum · base & op stack, why do i have two different usdc balances on base",
    "lede": "Two token contracts with the same symbol and decimals are still two separate assets with separate liquidity.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Base has two USDC tokens: the native Circle-issued USDC and the bridged USDC.e that comes across from Ethereum through the standard bridge, and they are different contracts with different addresses."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet only lists the native USDC contract and hid the bridged USDC.e balance."
      },
      {
        "b": "What to do.",
        "t": "Check the token contract address to see which USDC variant you hold."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Two token contracts with the same symbol and decimals are still two separate assets with separate liquidity."
        ],
        "table": {
          "head": [
            "Token",
            "Contract",
            "Where used"
          ],
          "rows": [
            [
              "Native USDC",
              "Circle-issued on Base",
              "Most Base apps and CCTP"
            ],
            [
              "Bridged USDC.e",
              "Standard bridge from L1",
              "Some older pairs"
            ],
            [
              "Symbol",
              "USDC in both",
              "Check the contract address"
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
          "The wallet only lists the native USDC contract and hid the bridged USDC.e balance.",
          "A DEX pool was quoted for one token while the wallet held the other.",
          "A bridge withdrawal credited USDC.e when native USDC was expected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token contract address to see which USDC variant you hold.",
          "Swap or bridge the variant you hold into the one the app uses before interacting.",
          "Add both contracts to the wallet so balances are visible."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I have two different USDC balances on Base?",
        "a": "Base has two USDC tokens: the native Circle-issued USDC and the bridged USDC.e that comes across from Ethereum through the standard bridge, and they are different contracts with different addresses. Most apps on Base use native USDC, so a bridged USDC.e balance may not appear in a swap or a lending market that lists only the native token."
      },
      {
        "q": "Are the two USDC pegged the same?",
        "a": "Both aim for one dollar, but they are separate contracts issued through different mechanisms."
      },
      {
        "q": "Can I convert USDC.e to native USDC?",
        "a": "Yes, through a swap, a bridge withdrawal back to L1, or Circle's cross-chain services where supported."
      },
      {
        "q": "Which one should I use for payments?",
        "a": "The token the receiving app expects, usually the native Circle USDC on Base."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-optimism-block-explorer-etherscan.html",
        "t": "Which block explorer shows Optimism transactions and their L1 batch?",
        "d": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer. A transaction page shows…"
      },
      {
        "h": "/qa/crypto-base-native-usdc-vs-bridged-usdc.html",
        "t": "What is the difference between native USDC and bridged USDC on Base?",
        "d": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived…"
      }
    ]
  },
  {
    "slug": "crypto-base-paymaster-usdc-spend-permit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I pay Base gas with USDC using a paymaster?",
    "shortQ": "On Base a smart wallet can pay gas in USDC through a paymaster: the wallet signs a user operation that includes a USDC charge to the paymaster, and the paymaster covers the ETH gas and collects USDC from the user. The user needs no ETH, but the wallet must be a smart account that supports the paymaster's token payment, and the app needs a paymaster endpoint.",
    "title": "Pay Gas on Base with USDC: Paymaster Flow | AutoCat",
    "desc": "On Base a smart wallet can pay gas in USDC through a paymaster: the wallet signs a user operation that includes a USDC charge to the paymaster, and the paymaster covers the ETH gas and collects USDC…",
    "keywords": "crypto base paymaster usdc spend, ethereum · base & op stack, how do i pay base gas with usdc using a paymaster",
    "lede": "A paymaster sponsors the ETH gas and is repaid in the token the user holds, so the user does not have to hold the native gas token first.",
    "short": [
      {
        "b": "In short.",
        "t": "On Base a smart wallet can pay gas in USDC through a paymaster: the wallet signs a user operation that includes a USDC charge to the paymaster, and the paymaster covers the ETH gas and collects USDC from the user."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet was an EOA that does not support user operations and could not use the paymaster."
      },
      {
        "b": "How to resolve it.",
        "t": "Use a smart wallet that supports the paymaster's token payment flow."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "A paymaster sponsors the ETH gas and is repaid in the token the user holds, so the user does not have to hold the native gas token first."
        ],
        "code": {
          "lines": [
            "userOp { callData, paymasterAndData }",
            "paymasterAndData = paymaster address + token (USDC) + gas limits + signature",
            "// user pays USDC; paymaster pays the ETH gas to the bundler",
            "// check: wallet supports ERC-4337 or smart-wallet paymaster flow"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet was an EOA that does not support user operations and could not use the paymaster.",
          "The USDC approval to the paymaster was missing, so the gas charge failed.",
          "The paymaster had no deposit in the EntryPoint or a sponsorship policy limit was reached."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a smart wallet that supports the paymaster's token payment flow.",
          "Approve USDC to the paymaster or let the paymaster use Permit2 if it requires that.",
          "Check the paymaster's policy and deposit with the provider before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I pay Base gas with USDC using a paymaster?",
        "a": "On Base a smart wallet can pay gas in USDC through a paymaster: the wallet signs a user operation that includes a USDC charge to the paymaster, and the paymaster covers the ETH gas and collects USDC from the user. The user needs no ETH, but the wallet must be a smart account that supports the paymaster's token payment, and the app needs a paymaster endpoint."
      },
      {
        "q": "Do I still need a little ETH?",
        "a": "Usually no for the sponsored gas, but a wallet may still need ETH for approvals or non-sponsored calls."
      },
      {
        "q": "Is the USDC charge a fee or is it gas?",
        "a": "It is the repayment to the paymaster for the ETH it spends on your transaction."
      },
      {
        "q": "Can any app offer this?",
        "a": "Yes, the app needs a paymaster service configured and funded for its users before it can sponsor gas."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-optimism-block-explorer-etherscan.html",
        "t": "Which block explorer shows Optimism transactions and their L1 batch?",
        "d": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer. A transaction page shows…"
      },
      {
        "h": "/qa/crypto-base-native-usdc-vs-bridged-usdc.html",
        "t": "What is the difference between native USDC and bridged USDC on Base?",
        "d": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-deposit-two-transactions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why does an L1 to Optimism deposit show as two transactions?",
    "shortQ": "An L1 to L2 deposit is an L1 transaction that emits a deposit event, and the OP Stack's depositor account then executes the corresponding L2 transaction. Explorers link the two as a deposit pair, so the L2 transaction is not a separate fee you paid, it is the same deposit being credited on the L2 side.",
    "title": "Optimism Deposit Shows Two Transactions | AutoCat",
    "desc": "An L1 to L2 deposit is an L1 transaction that emits a deposit event, and the OP Stack's depositor account then executes the corresponding L2 transaction.",
    "keywords": "crypto optimism deposit two transactions, ethereum · base & op stack, why does an l1 to optimism deposit show as two transactions",
    "lede": "The deposit is a cross-chain message: the L1 call is the source and the L2 call is the relayer's execution of that message.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An L1 to L2 deposit is an L1 transaction that emits a deposit event, and the OP Stack's depositor account then executes the corresponding L2 transaction."
      },
      {
        "b": "Common trigger.",
        "t": "The user thought the L2 transaction was a double charge or a failed retry."
      },
      {
        "b": "What fixes it.",
        "t": "Match the L2 transaction with the L1 deposit through the explorer's cross-chain lookup."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The deposit is a cross-chain message: the L1 call is the source and the L2 call is the relayer's execution of that message."
        ],
        "code": {
          "lines": [
            "L1 tx: OptimismPortal.depositTransaction(...)   -> emits TransactionDeposited",
            "L2 tx: from L1CrossDomainMessenger / depositor, to = your key or target",
            "// both share the same deposit: L1 hash can be looked up on the L2 explorer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user thought the L2 transaction was a double charge or a failed retry.",
          "The L2 transaction was still pending because the deposit had not been picked up yet.",
          "The deposit recipient was a contract and its L2 execution reverted while the deposit landed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Match the L2 transaction with the L1 deposit through the explorer's cross-chain lookup.",
          "Wait a short time for the depositor to execute the L2 side; it is not instant but is quick.",
          "For a contract recipient, make sure the L2 call's gas limit is enough for its fallback logic."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an L1 to Optimism deposit show as two transactions?",
        "a": "An L1 to L2 deposit is an L1 transaction that emits a deposit event, and the OP Stack's depositor account then executes the corresponding L2 transaction. Explorers link the two as a deposit pair, so the L2 transaction is not a separate fee you paid, it is the same deposit being credited on the L2 side."
      },
      {
        "q": "Do I pay twice?",
        "a": "You pay the L1 call's gas; the L2 side of the deposit is executed by the protocol and does not charge you a separate L2 fee beyond the gas limit set."
      },
      {
        "q": "Is the deposit instant?",
        "a": "It is credited on Optimism within a few minutes after the L1 transaction is included."
      },
      {
        "q": "Why does the L2 recipient differ from the sender?",
        "a": "The depositor account on L2 executes the message on your behalf, the value goes to your address."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-l1-fee-component-gas.html",
        "t": "Why is there an extra L1 fee on Base transactions?",
        "d": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee. The L1 fee…"
      },
      {
        "h": "/qa/crypto-base-deposit-eth-from-l1-portal.html",
        "t": "How do I deposit ETH from Ethereum to Base directly?",
        "d": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-read-l2-output-root",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I read the L2 output root on Optimism to prove a withdrawal?",
    "shortQ": "The L2OutputOracle on L1 stores an output root for each proposer submission, and a withdrawal proof combines the output root with the withdrawal's message hash and a storage proof for the withdrawal's slot. Wallets build this proof for you from the L2 state, so a manual flow needs the withdrawal hash, the L2 block number and the L1 output root entry.",
    "title": "Optimism L2 Output Root and Withdrawal Proof | AutoCat",
    "desc": "The L2OutputOracle on L1 stores an output root for each proposer submission, and a withdrawal proof combines the output root with the withdrawal's message hash and a storage proof for the…",
    "keywords": "crypto optimism read l2 output, ethereum · base & op stack, how do i read the l2 output root on optimism to prove a withdrawal",
    "lede": "Proving a withdrawal means showing on L1 that the L2 state root committed to your withdrawal and that your message is in it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The L2OutputOracle on L1 stores an output root for each proposer submission, and a withdrawal proof combines the output root with the withdrawal's message hash and a storage proof for the withdrawal's slot."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal was proven before the L2 block number was included in an output root."
      },
      {
        "b": "The fix.",
        "t": "Wait for an output root that covers your withdrawal's L2 block before proving."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Proving a withdrawal means showing on L1 that the L2 state root committed to your withdrawal and that your message is in it."
        ],
        "code": {
          "lines": [
            "// OptimismPortal proveWithdrawalTransaction + finalizeWithdrawalTransaction",
            "1. wait for L2 block to be covered by an L1 output root",
            "2. fetch output root from L2OutputOracle",
            "3. generate storage proof for the withdrawal hash in the MessagePasser",
            "4. prove -> wait the challenge period -> finalize"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal was proven before the L2 block number was included in an output root.",
          "The wrong output root index was used and the proof failed verification.",
          "The user tried to finalize during the challenge period before it ended."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for an output root that covers your withdrawal's L2 block before proving.",
          "Use the explorer or wallet that builds the proof from the right output root index.",
          "Wait the full challenge period before finalizing on L1."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the L2 output root on Optimism to prove a withdrawal?",
        "a": "The L2OutputOracle on L1 stores an output root for each proposer submission, and a withdrawal proof combines the output root with the withdrawal's message hash and a storage proof for the withdrawal's slot. Wallets build this proof for you from the L2 state, so a manual flow needs the withdrawal hash, the L2 block number and the L1 output root entry."
      },
      {
        "q": "How long is the challenge period?",
        "a": "Seven days on Optimism for the standard rollup configuration unless changed."
      },
      {
        "q": "Can the proof be generated twice?",
        "a": "The withdrawal can only be finalized once; proving again overwrites nothing."
      },
      {
        "q": "What happens after finalizing?",
        "a": "After finalizing, the L1 bridge contract releases the locked tokens or ETH to the recipient address."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      },
      {
        "h": "/qa/crypto-optimism-sequencer-batch-submission.html",
        "t": "How does the Optimism sequencer submit batches to Ethereum?",
        "d": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-bedrock-canyon-upgrades",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What did the Bedrock and Canyon upgrades change on Optimism?",
    "shortQ": "Bedrock rebuilt the chain on the OP Stack with the rollup posting transaction data to L1 and handling proofs, and Canyon brought EIP-1559 gas and Shanghai style changes such as PUSH0 and beacon block roots to the L2. For a user the practical effect is lower fees, standard Ethereum gas rules and changed L1 fee estimation that the GasPriceOracle predeploy now reports.",
    "title": "Optimism Bedrock and Canyon Upgrade Changes | AutoCat",
    "desc": "Bedrock rebuilt the chain on the OP Stack with the rollup posting transaction data to L1 and handling proofs, and Canyon brought EIP-1559 gas and Shanghai style changes such as PUSH0 and beacon block…",
    "keywords": "crypto optimism bedrock canyon upgrades, ethereum · base & op stack, what did the bedrock and canyon upgrades change on optimism",
    "lede": "Upgrades on an OP Stack chain change the rollup's data posting and EVM rules, which is why fee formulas and opcodes differ by chain.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Bedrock rebuilt the chain on the OP Stack with the rollup posting transaction data to L1 and handling proofs, and Canyon brought EIP-1559 gas and Shanghai style changes such as PUSH0 and beacon block roots to the L2."
      },
      {
        "b": "Why it happens.",
        "t": "A contract compiled for an older EVM used an opcode the L2 did not support before the upgrade."
      },
      {
        "b": "What to do.",
        "t": "Read the chain's upgrade history before using a new opcode or fee formula."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Upgrades on an OP Stack chain change the rollup's data posting and EVM rules, which is why fee formulas and opcodes differ by chain."
        ],
        "table": {
          "head": [
            "Upgrade",
            "Main change",
            "Effect on devs"
          ],
          "rows": [
            [
              "Bedrock",
              "New rollup architecture",
              "New deposit and withdraw contracts"
            ],
            [
              "Canyon",
              "Shanghai EVM changes",
              "PUSH0 and block roots available"
            ],
            [
              "Ecotone",
              "Blob data availability",
              "New L1 fee formula"
            ],
            [
              "Isthmus",
              "Further stack upgrades",
              "Check the chain's op-contracts"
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
          "A contract compiled for an older EVM used an opcode the L2 did not support before the upgrade.",
          "The L1 fee formula in a client predated Ecotone and was wrong.",
          "The deposit contract address changed with the upgrade and the old address no longer worked."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the chain's upgrade history before using a new opcode or fee formula.",
          "Check the current L1 fee through the GasPriceOracle predeploy rather than hardcoding.",
          "Verify contract addresses against the chain's official documentation per upgrade."
        ]
      }
    ],
    "faq": [
      {
        "q": "What did the Bedrock and Canyon upgrades change on Optimism?",
        "a": "Bedrock rebuilt the chain on the OP Stack with the rollup posting transaction data to L1 and handling proofs, and Canyon brought EIP-1559 gas and Shanghai style changes such as PUSH0 and beacon block roots to the L2. For a user the practical effect is lower fees, standard Ethereum gas rules and changed L1 fee estimation that the GasPriceOracle predeploy now reports."
      },
      {
        "q": "Did Bedrock change the withdrawal flow?",
        "a": "Yes, Bedrock introduced the current OptimismPortal and dispute-game based proof system."
      },
      {
        "q": "Does Canyon make Optimism EVM-equivalent?",
        "a": "It adds Shanghai changes, which is a step toward equivalence, not the same as Ethereum's latest fork."
      },
      {
        "q": "Do upgrades change my address?",
        "a": "No, the same address works across upgrades and across every EVM chain, only its balance differs."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-base-bridged-token-withdraw-l1-gateway.html",
        "t": "Why can't I withdraw a token from Base to Ethereum with the standard bridge?",
        "d": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered…"
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "How do I withdraw ETH or USDC from Base to Ethereum, and why does it take 7 days?",
        "d": "Base is an OP Stack rollup: the official bridge sends a withdrawal message to Ethereum, a state root covering it is proposed, and after the…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-verify-contract-op-sepolia",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I verify a contract on Optimism Sepolia or Base Sepolia?",
    "shortQ": "Contract verification on an OP Stack testnet goes through that chain's explorer, or the Blockscout instance for Base, with the compiler version and constructor arguments exactly matching the deployment. The chain id must be the testnet's own value, such as 11155420 for Optimism Sepolia or 84532 for Base Sepolia, because the explorer indexes only its own chain.",
    "title": "Verify a Contract on OP or Base Sepolia | AutoCat",
    "desc": "Contract verification on an OP Stack testnet goes through that chain's explorer, or the Blockscout instance for Base, with the compiler version and constructor arguments exactly matching the…",
    "keywords": "crypto optimism verify contract op, ethereum · base & op stack, how do i verify a contract on optimism sepolia or base sepolia",
    "lede": "The explorer rebuilds the contract from source and compares bytecode, so any difference in settings or constructor arguments makes the verification fail.",
    "short": [
      {
        "b": "In short.",
        "t": "Contract verification on an OP Stack testnet goes through that chain's explorer, or the Blockscout instance for Base, with the compiler version and constructor arguments exactly matching the deployment."
      },
      {
        "b": "Usual trigger.",
        "t": "The deployment used the mainnet chain id in the explorer config, so the verification looked on the wrong chain."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the testnet chain id and the explorer's own API endpoint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The explorer rebuilds the contract from source and compares bytecode, so any difference in settings or constructor arguments makes the verification fail."
        ],
        "code": {
          "lines": [
            "// foundry",
            "forge verify-contract <address> src/My.sol:My \\",
            "  --chain-id 11155420 --etherscan-api-key <key>",
            "// hardhat-verify config",
            "customChains: [{ chainId: 84532, network: 'baseSepolia', urls: ... }]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The deployment used the mainnet chain id in the explorer config, so the verification looked on the wrong chain.",
          "The optimizer or evm version in the build settings differed from the deployed bytecode.",
          "Constructor arguments were missing or not ABI-encoded in the verify call."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the testnet chain id and the explorer's own API endpoint.",
          "Match compiler version, optimizer settings and EVM version to the deployment.",
          "Pass the constructor arguments exactly in the form the verifier expects."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify a contract on Optimism Sepolia or Base Sepolia?",
        "a": "Contract verification on an OP Stack testnet goes through that chain's explorer, or the Blockscout instance for Base, with the compiler version and constructor arguments exactly matching the deployment. The chain id must be the testnet's own value, such as 11155420 for Optimism Sepolia or 84532 for Base Sepolia, because the explorer indexes only its own chain."
      },
      {
        "q": "Why does verification fail with a bytecode mismatch?",
        "a": "The compiler settings or source metadata hash differs from what was deployed."
      },
      {
        "q": "Can I verify with an API key?",
        "a": "The testnets are usually free for verified source; the explorer issue dates make the key optional or rate limited."
      },
      {
        "q": "Does verification cost anything?",
        "a": "No, verification is a read-only operation the explorer performs; it never charges the deployer."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      },
      {
        "h": "/qa/crypto-base-op-stack-deposit-transaction-type.html",
        "t": "What is the deposit transaction type 0x7e on Base and Optimism?",
        "d": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits. It is created by the OptimismPortal…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-system-config-contract",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What is the OP Stack SystemConfig contract?",
    "shortQ": "The SystemConfig contract on L1 holds the rollup's configuration, such as the gas limit, the scalars used in L1 fee calculation and the addresses of the batcher and proposer, and the rollup's derivation reads it to build L2 blocks. Changing a scalar or the gas limit requires a privileged transaction to this contract, which is why fee changes on an OP Stack chain come from an admin call on L1.",
    "title": "OP Stack SystemConfig Contract Role | AutoCat",
    "desc": "The SystemConfig contract on L1 holds the rollup's configuration, such as the gas limit, the scalars used in L1 fee calculation and the addresses of the batcher and proposer, and the rollup's…",
    "keywords": "crypto optimism system config contract, ethereum · base & op stack, what is the op stack systemconfig contract",
    "lede": "It is the L1 configuration store the derivation pipeline reads, so every L2 node agrees on the chain's parameters.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The SystemConfig contract on L1 holds the rollup's configuration, such as the gas limit, the scalars used in L1 fee calculation and the addresses of the batcher and proposer, and the rollup's derivation reads it to build L2 blocks."
      },
      {
        "b": "Common trigger.",
        "t": "A node implementation ignored the SystemConfig and computed an L1 fee with wrong scalars."
      },
      {
        "b": "What fixes it.",
        "t": "Read the gas limit and scalars from SystemConfig on L1 when reproducing L2 fee calculations."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "It is the L1 configuration store the derivation pipeline reads, so every L2 node agrees on the chain's parameters."
        ],
        "code": {
          "lines": [
            "SystemConfig (L1) fields:",
            "  gasLimit, overhead, scalar (or blob base fee scalar),",
            "  batcherAddr, proposer, sequencer",
            "// read: SystemConfig.gasLimit(), SystemConfig.scalar()",
            "// write: only the owner (batch inbox / governance)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A node implementation ignored the SystemConfig and computed an L1 fee with wrong scalars.",
          "The L2 gas limit changes were expected from a hard fork when they were an admin transaction to this contract.",
          "The batcher address in the config was not updated after a rotation and the derivation stalled."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the gas limit and scalars from SystemConfig on L1 when reproducing L2 fee calculations.",
          "Check the SystemConfig batcher and proposer addresses when a chain's batches stop.",
          "Treat changes to this contract as chain upgrades, because derivation depends on them."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the OP Stack SystemConfig contract?",
        "a": "The SystemConfig contract on L1 holds the rollup's configuration, such as the gas limit, the scalars used in L1 fee calculation and the addresses of the batcher and proposer, and the rollup's derivation reads it to build L2 blocks. Changing a scalar or the gas limit requires a privileged transaction to this contract, which is why fee changes on an OP Stack chain come from an admin call on L1."
      },
      {
        "q": "Is SystemConfig the same on Base and Optimism?",
        "a": "It is the same contract type in the OP Stack, with each chain's own address and values."
      },
      {
        "q": "Who can change it?",
        "a": "Only the authority the chain's governance or admin has set for that contract."
      },
      {
        "q": "Does it affect my transactions?",
        "a": "Yes, its gas limit and fee scalars determine the L2 gas and L1 data cost."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-sequencer-downtime-forced-inclusion.html",
        "t": "What happens to my transaction when an L2 sequencer goes down, and can I force it through?",
        "d": "A centralized sequencer orders L2 transactions, so when it halts new L2 transactions wait; you can still deposit directly on Ethereum, some…"
      },
      {
        "h": "/qa/crypto-base-op-stack-deposit-transaction-type.html",
        "t": "What is the deposit transaction type 0x7e on Base and Optimism?",
        "d": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits. It is created by the OptimismPortal…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-sepolia-testnet-faucet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I get test ETH on OP Sepolia or Base Sepolia?",
    "shortQ": "OP Sepolia and Base Sepolia are public testnets with their own faucets: you bridge Sepolia ETH from the L1 Sepolia faucet through the testnet bridge, or use a chain faucet that grants test ETH directly. Testnet ETH has no value, and the faucet limits are per address and per time window, so a new address may have to wait.",
    "title": "OP Sepolia and Base Sepolia Faucets | AutoCat",
    "desc": "OP Sepolia and Base Sepolia are public testnets with their own faucets: you bridge Sepolia ETH from the L1 Sepolia faucet through the testnet bridge, or use a chain faucet that grants test ETH…",
    "keywords": "crypto optimism sepolia testnet faucet, ethereum · base & op stack, how do i get test eth on op sepolia or base sepolia",
    "lede": "Testnet gas tokens are funded by faucets rather than bought, and each OP Stack testnet pairs with Ethereum Sepolia for L1 costs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OP Sepolia and Base Sepolia are public testnets with their own faucets: you bridge Sepolia ETH from the L1 Sepolia faucet through the testnet bridge, or use a chain faucet that grants test ETH directly."
      },
      {
        "b": "Most common cause.",
        "t": "The address asked for mainnet ETH and the faucet refused."
      },
      {
        "b": "The fix.",
        "t": "Use the official Sepolia faucet then bridge to the L2 testnet you need."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Testnet gas tokens are funded by faucets rather than bought, and each OP Stack testnet pairs with Ethereum Sepolia for L1 costs."
        ],
        "code": {
          "lines": [
            "// path",
            "1. Ethereum Sepolia faucet -> Sepolia ETH (L1)",
            "2. testnet bridge Sepolia -> OP Sepolia or Base Sepolia",
            "// or chain faucet / dashboard faucet for a direct grant",
            "// limits per address and per day"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The address asked for mainnet ETH and the faucet refused.",
          "The faucet limit was reached and the user requested again before the window reset.",
          "The bridged test ETH was slow because the L1 Sepolia transaction was still pending."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official Sepolia faucet then bridge to the L2 testnet you need.",
          "Try a different faucet or wait for the rate limit window to reset.",
          "Check the L1 transaction on Sepolia to confirm the bridge deposit was sent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get test ETH on OP Sepolia or Base Sepolia?",
        "a": "OP Sepolia and Base Sepolia are public testnets with their own faucets: you bridge Sepolia ETH from the L1 Sepolia faucet through the testnet bridge, or use a chain faucet that grants test ETH directly. Testnet ETH has no value, and the faucet limits are per address and per time window, so a new address may have to wait."
      },
      {
        "q": "Is test ETH worth anything?",
        "a": "No, testnet tokens have no market value and are not redeemable."
      },
      {
        "q": "Can I bridge mainnet ETH to a testnet?",
        "a": "No, testnets are separate chains that only accept test ETH from faucets and test bridges."
      },
      {
        "q": "Does testnet gas cost real money?",
        "a": "No, the fees are paid in the testnet token you got from the faucet and cost no real money at all."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Why does an Optimism withdrawal to Ethereum take 7 days?",
        "d": "OP Stack withdrawals wait through the fault-proof challenge window before they can be finalized"
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      }
    ]
  },
  {
    "slug": "crypto-base-builder-codes-attribution",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why does my Base transaction include extra bytes at the end of the calldata?",
    "shortQ": "Transactions sent through wallets and SDKs on Base often carry an appended suffix after the call data, which is the ERC-8021 builder code attribution rather than data your contract asked for. Well-written contracts ignore trailing calldata, but a strict decoder that reverts on unexpected length will fail on the suffix, so handle it or strip it before decoding.",
    "title": "Extra Bytes at End of Base Calldata: Attribution | AutoCat",
    "desc": "Transactions sent through wallets and SDKs on Base often carry an appended suffix after the call data, which is the ERC-8021 builder code attribution rather than data your contract asked for.",
    "keywords": "crypto base builder codes attribution, ethereum · base & op stack, why does my base transaction include extra bytes at the end of the calldata",
    "lede": "Attribution standards append a data suffix to the transaction's input, and the EVM calldata is just bytes the contract may or may not validate.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Transactions sent through wallets and SDKs on Base often carry an appended suffix after the call data, which is the ERC-8021 builder code attribution rather than data your contract asked for."
      },
      {
        "b": "Why it happens.",
        "t": "A strict contract checked that msg.data.length matched exactly and reverted on the suffix."
      },
      {
        "b": "What to do.",
        "t": "Allow trailing bytes in your decoder or decode with a length prefix check that accepts extras."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Attribution standards append a data suffix to the transaction's input, and the EVM calldata is just bytes the contract may or may not validate."
        ],
        "code": {
          "lines": [
            "input = 4-byte selector + abi args + attribution suffix",
            "// Solidity: standard abi.decode ignores trailing bytes",
            "// strict decoders: check msg.data.length == expected -> fail",
            "// fix: compare with >= or decode via calldata slices"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A strict contract checked that msg.data.length matched exactly and reverted on the suffix.",
          "The user copied the calldata to a block explorer and the decoder showed a trailing garbage field.",
          "A custom decoder library read the trailing bytes as extra arguments."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Allow trailing bytes in your decoder or decode with a length prefix check that accepts extras.",
          "Ignore the suffix in any calldata analysis; it is not part of the function call.",
          "If you must reject extras, document it so wallet attribution can be disabled for those calls."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Base transaction include extra bytes at the end of the calldata?",
        "a": "Transactions sent through wallets and SDKs on Base often carry an appended suffix after the call data, which is the ERC-8021 builder code attribution rather than data your contract asked for. Well-written contracts ignore trailing calldata, but a strict decoder that reverts on unexpected length will fail on the suffix, so handle it or strip it before decoding."
      },
      {
        "q": "Does the suffix change what the function does?",
        "a": "No, the selector and arguments are at the front; the suffix is trailing data."
      },
      {
        "q": "Can I remove it?",
        "a": "Yes, if you build and sign the transaction yourself without the attribution step."
      },
      {
        "q": "Does it cost more gas?",
        "a": "A few extra bytes of calldata cost a small amount of L1 data fee."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-min-base-fee-idle-network.html",
        "t": "Why can't my L2 transaction cost zero gas even when the network is idle?",
        "d": "Rollups set a protocol minimum L2 base fee and charge the L1 data fee on top, so an idle network still costs something: Arbitrum One has a…"
      },
      {
        "h": "/qa/crypto-optimism-gaspriceoracle-l1-fee-precompile.html",
        "t": "How do I calculate the L1 data fee on Optimism with the GasPriceOracle?",
        "d": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and…"
      }
    ]
  },
  {
    "slug": "crypto-base-out-of-gas-transfer-eth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Why does a simple ETH transfer on Base fail with out of gas?",
    "shortQ": "A plain ETH transfer uses 21,000 gas, but if the recipient is a contract its fallback code can use far more, and a 21,000 gas limit fails with out of gas. Wallets estimate the gas for contract recipients; a hand-built transaction that hardcodes 21,000 for a contract address will revert after the L2 execution.",
    "title": "Simple ETH Transfer Out of Gas on Base | AutoCat",
    "desc": "A plain ETH transfer uses 21,000 gas, but if the recipient is a contract its fallback code can use far more, and a 21,000 gas limit fails with out of gas.",
    "keywords": "crypto base out of gas, ethereum · base & op stack, why does a simple eth transfer on base fail with out of gas",
    "lede": "The 21,000 gas applies only to transfers to an externally owned account; a contract recipient runs code.",
    "short": [
      {
        "b": "In short.",
        "t": "A plain ETH transfer uses 21,000 gas, but if the recipient is a contract its fallback code can use far more, and a 21,000 gas limit fails with out of gas."
      },
      {
        "b": "Usual trigger.",
        "t": "The recipient address was a contract with a receive function that cost more than 21,000 gas."
      },
      {
        "b": "How to resolve it.",
        "t": "Use eth_estimateGas for transfers to addresses that may be contracts."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The 21,000 gas applies only to transfers to an externally owned account; a contract recipient runs code."
        ],
        "code": {
          "lines": [
            "EOA recipient:    21,000 gas",
            "contract recipient: 21,000 + fallback execution",
            "// use estimateGas or add a buffer for contract recipients",
            "// Base L1 fee is charged separately"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The recipient address was a contract with a receive function that cost more than 21,000 gas.",
          "The transaction was built by a script that hardcoded a 21,000 gas limit.",
          "The gas limit was right but the ETH value plus fee exceeded the balance on Base."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use eth_estimateGas for transfers to addresses that may be contracts.",
          "Add a buffer above the estimate, especially for multisig or smart wallets.",
          "Check the recipient on the explorer to see whether it is a contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a simple ETH transfer on Base fail with out of gas?",
        "a": "A plain ETH transfer uses 21,000 gas, but if the recipient is a contract its fallback code can use far more, and a 21,000 gas limit fails with out of gas. Wallets estimate the gas for contract recipients; a hand-built transaction that hardcodes 21,000 for a contract address will revert after the L2 execution."
      },
      {
        "q": "Does the fee get charged on a failed transfer?",
        "a": "Yes, the gas used before the revert is charged and the L1 data fee applies too."
      },
      {
        "q": "How much gas should I use?",
        "a": "The estimate plus a margin, or 21,000 only for a known externally owned account."
      },
      {
        "q": "Does this happen on mainnet too?",
        "a": "Yes, the same gas rule applies on Ethereum and every EVM chain, not only on Base."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Why does an Optimism withdrawal to Ethereum take 7 days?",
        "d": "OP Stack withdrawals wait through the fault-proof challenge window before they can be finalized"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-base-l1block-predeploy-read",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I read the L1 block number from a Base contract?",
    "shortQ": "OP Stack chains expose an L1Block predeploy at the address 0x4200000000000000000000000000000000000015, which stores the latest L1 block number, timestamp, base fee and blob base fee observed by the rollup. A contract can call it to price the L1 fee or to timestamp actions against L1 time, instead of relying on the L2 block number.",
    "title": "Read L1 Block Number on Base: L1Block Predeploy | AutoCat",
    "desc": "OP Stack chains expose an L1Block predeploy at the address 0x4200000000000000000000000000000000000015, which stores the latest L1 block number, timestamp, base fee and blob base fee observed by the…",
    "keywords": "crypto base l1block predeploy read, ethereum · base & op stack, how do i read the l1 block number from a base contract",
    "lede": "The predeploy copies the L1 context the sequencer observed into L2 state, so contracts can read L1 data without a cross-chain call.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "OP Stack chains expose an L1Block predeploy at the address 0x4200000000000000000000000000000000000015, which stores the latest L1 block number, timestamp, base fee and blob base fee observed by the rollup."
      },
      {
        "b": "Common trigger.",
        "t": "The contract read the L2 block.number and treated it as an L1 block number."
      },
      {
        "b": "What fixes it.",
        "t": "Read L1Block.number() and timestamp() from the predeploy address for L1 context."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The predeploy copies the L1 context the sequencer observed into L2 state, so contracts can read L1 data without a cross-chain call."
        ],
        "code": {
          "lines": [
            "address constant L1Block = 0x4200000000000000000000000000000000000015;",
            "IL1Block(L1Block).number()    // latest L1 block number",
            "IL1Block(L1Block).timestamp() // L1 block timestamp",
            "IL1Block(L1Block).basefee()   // L1 base fee",
            "// also: blobBaseFee() for the blob fee"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The contract read the L2 block.number and treated it as an L1 block number.",
          "The predeploy address was copied from an OP Stack docs example for a different chain and was wrong.",
          "The L1 fee was computed with an old L1 base fee because the value was cached in storage."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read L1Block.number() and timestamp() from the predeploy address for L1 context.",
          "Confirm the predeploy address on the specific chain's documentation.",
          "Refresh cached L1 fee values on every transaction rather than storing them."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the L1 block number from a Base contract?",
        "a": "OP Stack chains expose an L1Block predeploy at the address 0x4200000000000000000000000000000000000015, which stores the latest L1 block number, timestamp, base fee and blob base fee observed by the rollup. A contract can call it to price the L1 fee or to timestamp actions against L1 time, instead of relying on the L2 block number."
      },
      {
        "q": "Is the predeploy address the same on Base and Optimism?",
        "a": "Yes, OP Stack chains share the same predeploy address layout at 0x4200...0015."
      },
      {
        "q": "How often is it updated?",
        "a": "Each L2 block includes the latest L1 context the sequencer observed."
      },
      {
        "q": "Can I read the L1 base fee from it?",
        "a": "Yes, the predeploy exposes basefee and blobBaseFee for L1 fee calculations."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-optimism-l1block-number-predeploy.html",
        "t": "How do I read the latest L1 block number inside an Optimism contract?",
        "d": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-base-sequencer-down-deposit-queued",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "What happens to my deposit if the Base sequencer is down?",
    "shortQ": "A deposit is an L1 transaction through the OptimismPortal, and it sits in the L1 event queue until the L2 sequencer resumes and includes it in a block, so it is not lost. Withdrawals from L2 are paused while the sequencer is down because the transaction that starts them cannot be ordered until service returns.",
    "title": "Base Sequencer Downtime: Deposit Is Queued | AutoCat",
    "desc": "A deposit is an L1 transaction through the OptimismPortal, and it sits in the L1 event queue until the L2 sequencer resumes and includes it in a block, so it is not lost.",
    "keywords": "crypto base sequencer down deposit, ethereum · base & op stack, what happens to my deposit if the base sequencer is down",
    "lede": "L1 deposits are recorded on Ethereum itself, so even a quiet sequencer only delays the L2 side of the deposit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A deposit is an L1 transaction through the OptimismPortal, and it sits in the L1 event queue until the L2 sequencer resumes and includes it in a block, so it is not lost."
      },
      {
        "b": "Most common cause.",
        "t": "The user saw the L1 deposit confirmed but no L2 credit and assumed the funds were gone."
      },
      {
        "b": "The fix.",
        "t": "Look up the L1 deposit hash on the L2 explorer's cross-chain lookup to see if it was executed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "L1 deposits are recorded on Ethereum itself, so even a quiet sequencer only delays the L2 side of the deposit."
        ],
        "code": {
          "lines": [
            "L1: OptimismPortal.depositTransaction -> TransactionDeposited event",
            "sequencer back online -> includes deposit in an L2 block",
            "// deposit not lost, just delayed",
            "// forced inclusion via L1 exists for censored transactions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user saw the L1 deposit confirmed but no L2 credit and assumed the funds were gone.",
          "The wallet only showed the L1 hash and did not link the L2 deposit transaction.",
          "A deposit with a low gas limit for its L2 call waited until the sequencer picked it up."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look up the L1 deposit hash on the L2 explorer's cross-chain lookup to see if it was executed.",
          "Wait for the sequencer to come back or check the chain status page.",
          "Do not resend the deposit; a duplicate creates a second deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to my deposit if the Base sequencer is down?",
        "a": "A deposit is an L1 transaction through the OptimismPortal, and it sits in the L1 event queue until the L2 sequencer resumes and includes it in a block, so it is not lost. Withdrawals from L2 are paused while the sequencer is down because the transaction that starts them cannot be ordered until service returns."
      },
      {
        "q": "Is my deposit lost during downtime?",
        "a": "No, deposits are recorded on L1 and executed on L2 once the sequencer produces the next block."
      },
      {
        "q": "Can I force a deposit through during a long outage?",
        "a": "L1 deposits already wait in the queue; forced inclusion is for censoring of L2 transactions."
      },
      {
        "q": "What about a withdrawal started before the outage?",
        "a": "It still needs its L2 transaction executed, so it is delayed until the sequencer resumes."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Why is my ETH on Base not showing in MetaMask or my wallet?",
        "d": "ETH on Base is a separate balance on chain ID 8453; the wallet has to be on the Base network to see it"
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      }
    ]
  },
  {
    "slug": "crypto-base-anvil-fork-mainnet-local",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I fork Base mainnet locally for testing with Anvil?",
    "shortQ": "Anvil can fork Base by pointing its fork-url at a Base RPC endpoint and setting the chain id, which gives you a local EVM with the real Base state at a chosen block. Because Base is an OP Stack chain, some predeploys such as the L1Block contract and the gas oracle live at OP Stack addresses, so a fork keeps their state from the block you forked.",
    "title": "Anvil Fork Base Mainnet: RPC Setup | AutoCat",
    "desc": "Anvil can fork Base by pointing its fork-url at a Base RPC endpoint and setting the chain id, which gives you a local EVM with the real Base state at a chosen block.",
    "keywords": "crypto base anvil fork mainnet, ethereum · base & op stack, how do i fork base mainnet locally for testing with anvil",
    "lede": "A fork copies only the state you touch from the remote chain, so tests run instantly against real balances and contracts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Anvil can fork Base by pointing its fork-url at a Base RPC endpoint and setting the chain id, which gives you a local EVM with the real Base state at a chosen block."
      },
      {
        "b": "Why it happens.",
        "t": "The fork URL pointed at mainnet Ethereum and the Base contracts did not exist on the fork."
      },
      {
        "b": "What to do.",
        "t": "Set fork-url to a Base RPC and chain-id to 8453 so signatures match Base."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "A fork copies only the state you touch from the remote chain, so tests run instantly against real balances and contracts."
        ],
        "code": {
          "lines": [
            "anvil --fork-url <Base RPC endpoint> --chain-id 8453 \\",
            "  --fork-block-number 24000000",
            "// in tests",
            "// chain id 8453, L1Block predeploy state available as of the fork block"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fork URL pointed at mainnet Ethereum and the Base contracts did not exist on the fork.",
          "The chain id was left at 31337 and signatures for chain 8453 did not verify.",
          "An older fork block predated a contract the test relied on."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set fork-url to a Base RPC and chain-id to 8453 so signatures match Base.",
          "Pin the fork block number so tests are reproducible.",
          "Use a paid or dedicated RPC for forks that read a lot of state."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fork Base mainnet locally for testing with Anvil?",
        "a": "Anvil can fork Base by pointing its fork-url at a Base RPC endpoint and setting the chain id, which gives you a local EVM with the real Base state at a chosen block. Because Base is an OP Stack chain, some predeploys such as the L1Block contract and the gas oracle live at OP Stack addresses, so a fork keeps their state from the block you forked."
      },
      {
        "q": "Does a fork cost anything?",
        "a": "No, it is local; only the calls it makes to the remote RPC use that provider's quota."
      },
      {
        "q": "Can I test bridge deposits on a fork?",
        "a": "Not end to end, because the L1 side is not forked unless you fork L1 too and simulate the deposit."
      },
      {
        "q": "Does a fork include OP Stack predeploys?",
        "a": "Yes, their state exists on Base at the OP Stack addresses and is copied on demand."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-base-l1-fee-component-gas.html",
        "t": "Why is there an extra L1 fee on Base transactions?",
        "d": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee. The L1 fee…"
      }
    ]
  },
  {
    "slug": "crypto-base-basename-reverse-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "How do I set my Basename so my Base address shows a name?",
    "shortQ": "A Basename is a name under base.eth on Base, and the name a wallet shows for an address comes from the reverse record that maps the address back to the name. Register the name, then set the reverse record in the Basenames app so wallets and explorers resolve your address to name.base.eth instead of hex.",
    "title": "Base Basenames: Reverse Record Setup | AutoCat",
    "desc": "A Basename is a name under base.eth on Base, and the name a wallet shows for an address comes from the reverse record that maps the address back to the name.",
    "keywords": "crypto base basename reverse record, ethereum · base & op stack, how do i set my basename so my base address shows a name",
    "lede": "Forward resolution maps a name to an address, while reverse resolution maps an address back to a name and is a separate record.",
    "short": [
      {
        "b": "In short.",
        "t": "A Basename is a name under base.eth on Base, and the name a wallet shows for an address comes from the reverse record that maps the address back to the name."
      },
      {
        "b": "Usual trigger.",
        "t": "The name was registered but the reverse record was never set, so wallets still show the hex address."
      },
      {
        "b": "How to resolve it.",
        "t": "Register the name and set it as the primary name for the address in the Basenames app."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Forward resolution maps a name to an address, while reverse resolution maps an address back to a name and is a separate record."
        ],
        "code": {
          "lines": [
            "// forward: alice.base.eth -> resolver -> address",
            "// reverse: address -> reverse node -> name alice.base.eth",
            "// set in the Basenames app: Primary name / reverse record",
            "// contracts: reverseResolve(address)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The name was registered but the reverse record was never set, so wallets still show the hex address.",
          "The reverse record pointed to a name owned by another address and the lookup was rejected.",
          "A user changed address and the old reverse record still shows the previous name."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Register the name and set it as the primary name for the address in the Basenames app.",
          "Re-set the reverse record if you move to a new address.",
          "Check the reverse resolution in a block explorer that supports Basenames."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set my Basename so my Base address shows a name?",
        "a": "A Basename is a name under base.eth on Base, and the name a wallet shows for an address comes from the reverse record that maps the address back to the name. Register the name, then set the reverse record in the Basenames app so wallets and explorers resolve your address to name.base.eth instead of hex."
      },
      {
        "q": "Is a Basename an NFT?",
        "a": "Yes, a Basename is a token you own on Base and can transfer or sell like any other name token."
      },
      {
        "q": "Does a Basename change my address?",
        "a": "No, it is a lookup record; the address and its balance stay the same."
      },
      {
        "q": "Can I use a Basename to receive funds?",
        "a": "Yes, wallets and apps that resolve Basenames can send to the name."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      }
    ]
  },
  {
    "slug": "crypto-base-eip7702-delegation-support",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Does Base support EIP-7702 account delegation?",
    "shortQ": "Base follows Ethereum's Pectra-era changes, so an EOA on Base can sign an EIP-7702 authorization that sets its code to a delegation designator pointing at a smart account implementation. After delegation the address behaves like a smart account on Base, and the delegation can be cleared or changed by another signed authorization from the same key.",
    "title": "Base EIP-7702 Delegation Support | AutoCat",
    "desc": "Base follows Ethereum's Pectra-era changes, so an EOA on Base can sign an EIP-7702 authorization that sets its code to a delegation designator pointing at a smart account implementation.",
    "keywords": "crypto base eip7702 delegation support, ethereum · base & op stack, does base support eip-7702 account delegation",
    "lede": "EIP-7702 lets an existing externally owned account delegate its execution to a smart account contract without moving funds.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Base follows Ethereum's Pectra-era changes, so an EOA on Base can sign an EIP-7702 authorization that sets its code to a delegation designator pointing at a smart account implementation."
      },
      {
        "b": "Common trigger.",
        "t": "The authorization was signed for another chain id and the delegation was not applied on Base."
      },
      {
        "b": "What fixes it.",
        "t": "Sign the 7702 authorization with chain id 8453 for Base."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EIP-7702 lets an existing externally owned account delegate its execution to a smart account contract without moving funds."
        ],
        "code": {
          "lines": [
            "authorization = sign({ chainId: 8453, address: delegateImpl, nonce })",
            "tx type 4 { authorizationList: [authorization] }",
            "// account code becomes 0xef0100 || delegate address",
            "// clear: authorization with address 0"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authorization was signed for another chain id and the delegation was not applied on Base.",
          "The delegated implementation used an opcode or gas assumption that differs on the L2.",
          "The user expected the EOA's private key to stop working after delegation; it still signs."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sign the 7702 authorization with chain id 8453 for Base.",
          "Test the smart account implementation for gas and precompile differences on Base.",
          "Review the implementation contract before delegating, since it executes on your address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Base support EIP-7702 account delegation?",
        "a": "Base follows Ethereum's Pectra-era changes, so an EOA on Base can sign an EIP-7702 authorization that sets its code to a delegation designator pointing at a smart account implementation. After delegation the address behaves like a smart account on Base, and the delegation can be cleared or changed by another signed authorization from the same key."
      },
      {
        "q": "Can I undo a 7702 delegation?",
        "a": "Yes, a new authorization from the same key can point the account to another implementation or to the zero address."
      },
      {
        "q": "Does delegation move my ETH?",
        "a": "No, the funds stay at the same address; only the code that executes for it changes."
      },
      {
        "q": "Does EIP-7702 work on other L2s?",
        "a": "Only on chains whose fork level includes it, so check the chain's update status."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where L2 liquidity sits and who supplies it."
      },
      {
        "h": "/qa/crypto-l2-avalanche-subnet-l1.html",
        "t": "What is an Avalanche L1 (formerly subnet), and how is it different from the C-Chain?",
        "d": "An Avalanche L1 is a custom blockchain launched on the Avalanche network with its own validators, gas token and rules, while the C-Chain is…"
      },
      {
        "h": "/qa/crypto-l2-l2beat-stages-decentralization.html",
        "t": "What do Stage 0, Stage 1 and Stage 2 mean on L2BEAT?",
        "d": "L2BEAT's Stages measure a rollup's decentralization: Stage 0 is full training wheels with a centralized operator, Stage 1 requires an exit…"
      }
    ]
  },
  {
    "slug": "crypto-base-erc4337-bundler-endpoint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base & OP Stack",
    "question": "Which bundler endpoints work with ERC-4337 smart accounts on Base?",
    "shortQ": "A Base smart account sends its user operations to an ERC-4337 bundler that exposes standard methods such as eth_sendUserOperation on a JSON-RPC endpoint, and the bundler includes them on Base through the EntryPoint contract. Providers run bundlers for Base, and each requires its own API key and may limit which EntryPoint version and account factory it supports.",
    "title": "ERC-4337 Bundler Endpoints on Base | AutoCat",
    "desc": "A Base smart account sends its user operations to an ERC-4337 bundler that exposes standard methods such as eth_sendUserOperation on a JSON-RPC endpoint, and the bundler includes them on Base through…",
    "keywords": "crypto base erc4337 bundler endpoint, ethereum · base & op stack, which bundler endpoints work with erc-4337 smart accounts on base",
    "lede": "The bundler is the relayer that bundles user operations and pays the L2 gas, so the account talks to it over RPC rather than sending a raw transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Base smart account sends its user operations to an ERC-4337 bundler that exposes standard methods such as eth_sendUserOperation on a JSON-RPC endpoint, and the bundler includes them on Base through the EntryPoint contract."
      },
      {
        "b": "Most common cause.",
        "t": "The bundler only supported one EntryPoint version and the account used another."
      },
      {
        "b": "The fix.",
        "t": "Use a bundler that lists Base and the EntryPoint version your account uses."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The bundler is the relayer that bundles user operations and pays the L2 gas, so the account talks to it over RPC rather than sending a raw transaction."
        ],
        "code": {
          "lines": [
            "eth_chainId -> 8453",
            "eth_sendUserOperation(userOp, entryPointAddress)",
            "eth_getUserOperationReceipt(userOpHash)",
            "// endpoint: provider-specific URL with API key"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bundler only supported one EntryPoint version and the account used another.",
          "The account factory address was not allowed on the bundler's policy.",
          "The endpoint was called on the wrong chain id or with a key missing permissions."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a bundler that lists Base and the EntryPoint version your account uses.",
          "Check the account factory and policy allowlists in the bundler's dashboard.",
          "Read the user operation receipt to see the actual transaction hash on Base."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which bundler endpoints work with ERC-4337 smart accounts on Base?",
        "a": "A Base smart account sends its user operations to an ERC-4337 bundler that exposes standard methods such as eth_sendUserOperation on a JSON-RPC endpoint, and the bundler includes them on Base through the EntryPoint contract. Providers run bundlers for Base, and each requires its own API key and may limit which EntryPoint version and account factory it supports."
      },
      {
        "q": "Does a bundler charge a fee?",
        "a": "Bundlers charge the gas plus a markup, or the paymaster sponsors it."
      },
      {
        "q": "Can I run my own bundler on Base?",
        "a": "Yes, ERC-4337 bundlers are open source and can run against a Base node."
      },
      {
        "q": "Do I still need ETH on Base for gas?",
        "a": "Only if no paymaster sponsors the operation; otherwise the paymaster covers the gas."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-base-sequencer-fee-vault.html",
        "t": "Where do Base's transaction fees go?",
        "d": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2…"
      },
      {
        "h": "/qa/crypto-base-deposit-eth-from-l1-portal.html",
        "t": "How do I deposit ETH from Ethereum to Base directly?",
        "d": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-transaction-queued-before-sequenced",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why does an Arbitrum transaction show queued before it is sequenced?",
    "shortQ": "An Arbitrum transaction first appears as queued in the sequencer's feed and then as sequenced once the sequencer includes it in a batch, which is usually a matter of seconds. The queued status just means the transaction was received and is waiting for ordering, not that it failed, so wait for the receipt rather than resending.",
    "title": "Arbitrum Transaction Status: Queued Then Sequenced | AutoCat",
    "desc": "An Arbitrum transaction first appears as queued in the sequencer's feed and then as sequenced once the sequencer includes it in a batch, which is usually a matter of seconds.",
    "keywords": "crypto arbitrum transaction queued before, ethereum · arbitrum & optimism, why does an arbitrum transaction show queued before it is sequenced",
    "lede": "The sequencer's feed reports two stages, queued and sequenced, before the transaction is executed and a receipt appears.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An Arbitrum transaction first appears as queued in the sequencer's feed and then as sequenced once the sequencer includes it in a batch, which is usually a matter of seconds."
      },
      {
        "b": "Why it happens.",
        "t": "The user saw the queued status and sent the same transaction again with a higher fee."
      },
      {
        "b": "What to do.",
        "t": "Wait for the sequenced status and the receipt before resending."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The sequencer's feed reports two stages, queued and sequenced, before the transaction is executed and a receipt appears."
        ],
        "code": {
          "lines": [
            "// Arbitrum explorer status",
            "queued    -> received by sequencer, waiting to be ordered",
            "sequenced -> included in a batch, execution follows",
            "// receipt appears after execution"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user saw the queued status and sent the same transaction again with a higher fee.",
          "The sequencer was busy during a launch and the queue stayed longer than usual.",
          "The transaction was dropped because its fee was below the L2 base fee floor."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the sequenced status and the receipt before resending.",
          "Check the fee meets the current L2 base fee if it stays queued for long.",
          "Replace rather than duplicate if you must speed it up, using the same nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an Arbitrum transaction show queued before it is sequenced?",
        "a": "An Arbitrum transaction first appears as queued in the sequencer's feed and then as sequenced once the sequencer includes it in a batch, which is usually a matter of seconds. The queued status just means the transaction was received and is waiting for ordering, not that it failed, so wait for the receipt rather than resending."
      },
      {
        "q": "Does queued cost me anything?",
        "a": "No, nothing is charged until the transaction is executed and a receipt is created."
      },
      {
        "q": "How long is queued normally?",
        "a": "It is usually a second or two, and congestion at the sequencer can extend the queued period."
      },
      {
        "q": "Is queued the same as pending on Ethereum?",
        "a": "No, Arbitrum has no public mempool in the same sense; queued is the feed state before sequencing."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-finalize-l1.html",
        "t": "How do I finalize a zkSync Era withdrawal on Ethereum?",
        "d": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message. After the batch containing it is committed,…"
      },
      {
        "h": "/qa/crypto-optimism-gaspriceoracle-l1-fee-precompile.html",
        "t": "How do I calculate the L1 data fee on Optimism with the GasPriceOracle?",
        "d": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-nova-eth-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Does Arbitrum Nova use ETH for gas the same way as Arbitrum One?",
    "shortQ": "Yes, Arbitrum Nova charges gas in ETH like Arbitrum One, but it uses a data availability committee instead of posting all data to L1, so its fees are usually much lower for transactions that write a lot of data. The trade-off is a permissioned committee holding data, which is why Nova is aimed at gaming and social apps rather than high-value DeFi.",
    "title": "Arbitrum Nova Gas Token and Fees | AutoCat",
    "desc": "Yes, Arbitrum Nova charges gas in ETH like Arbitrum One, but it uses a data availability committee instead of posting all data to L1, so its fees are usually much lower for transactions that write a…",
    "keywords": "crypto arbitrum nova eth gas, ethereum · arbitrum & optimism, does arbitrum nova use eth for gas the same way as arbitrum one",
    "lede": "Both chains are Arbitrum Nitro rollups with ETH gas, and the difference is where transaction data is stored rather than the fee token.",
    "short": [
      {
        "b": "In short.",
        "t": "Yes, Arbitrum Nova charges gas in ETH like Arbitrum One, but it uses a data availability committee instead of posting all data to L1, so its fees are usually much lower for transactions that write a lot of data."
      },
      {
        "b": "Usual trigger.",
        "t": "The team expected Nova to have no L1 fee at all and budgeted wrongly."
      },
      {
        "b": "How to resolve it.",
        "t": "Budget for ETH gas on Nova as on Arbitrum One, with a smaller L1 data component."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Both chains are Arbitrum Nitro rollups with ETH gas, and the difference is where transaction data is stored rather than the fee token."
        ],
        "table": {
          "head": [
            "Chain",
            "Gas token",
            "Data availability"
          ],
          "rows": [
            [
              "Arbitrum One",
              "ETH",
              "L1 Ethereum (rollup)"
            ],
            [
              "Arbitrum Nova",
              "ETH",
              "Data availability committee"
            ],
            [
              "Orbit L3",
              "Configurable",
              "Depends on the parent chain"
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
          "The team expected Nova to have no L1 fee at all and budgeted wrongly.",
          "A contract using Nova needed a security assumption the DAC does not provide.",
          "The user bridged to Nova thinking it was Arbitrum One and could not find the same liquidity."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Budget for ETH gas on Nova as on Arbitrum One, with a smaller L1 data component.",
          "Use Arbitrum One for high-value contracts and Nova for high-volume low-value activity.",
          "Bridge to the right chain; addresses differ by chain even with the same key."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Arbitrum Nova use ETH for gas the same way as Arbitrum One?",
        "a": "Yes, Arbitrum Nova charges gas in ETH like Arbitrum One, but it uses a data availability committee instead of posting all data to L1, so its fees are usually much lower for transactions that write a lot of data. The trade-off is a permissioned committee holding data, which is why Nova is aimed at gaming and social apps rather than high-value DeFi."
      },
      {
        "q": "Is Nova cheaper than Arbitrum One?",
        "a": "Usually yes for data-heavy transactions because it does not post all data to L1."
      },
      {
        "q": "Does Nova use a different gas token?",
        "a": "No, both Arbitrum One and Arbitrum Nova charge their gas fees in ETH on the respective chain."
      },
      {
        "q": "Is Nova as decentralized as Arbitrum One?",
        "a": "No, its data availability depends on a committee, which is a different trust assumption."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-arbitrum-outbox-execute-transaction.html",
        "t": "How do I finalize an Arbitrum withdrawal with the Outbox?",
        "d": "An Arbitrum L2 to L1 withdrawal sends a message from L2; after the ~7-day challenge period, you finalize it on Ethereum by calling…"
      },
      {
        "h": "/qa/crypto-arbitrum-arbos-upgrade-effect.html",
        "t": "How does an ArbOS upgrade change fees or behavior on Arbitrum?",
        "d": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing). Upgrades are scheduled by the…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-stylus-cache-manager",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What is the Arbitrum Stylus cache manager and do I need to register my program?",
    "shortQ": "Stylus programs run as WASM and the cache manager keeps a bounded set of recently used programs in the cache so their init cost is not paid on every call. A program still runs without being cached, but registering it with the cache manager makes its first call cheaper and you may need to bid for a cache slot if the cache is full.",
    "title": "Arbitrum Stylus Cache Manager Explained | AutoCat",
    "desc": "Stylus programs run as WASM and the cache manager keeps a bounded set of recently used programs in the cache so their init cost is not paid on every call.",
    "keywords": "crypto arbitrum stylus cache manager, ethereum · arbitrum & optimism, what is the arbitrum stylus cache manager and do i need to register my program",
    "lede": "The cache makes WASM program activation cheaper, and the manager decides which programs get that discount.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Stylus programs run as WASM and the cache manager keeps a bounded set of recently used programs in the cache so their init cost is not paid on every call."
      },
      {
        "b": "Common trigger.",
        "t": "The program was not in the cache and each call paid the full init gas."
      },
      {
        "b": "What fixes it.",
        "t": "Add the program to the cache manager after deployment to lower activation cost."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The cache makes WASM program activation cheaper, and the manager decides which programs get that discount."
        ],
        "code": {
          "lines": [
            "// Stylus cache manager (Arbitrum)",
            "cacheManager.add(program)  // bids for a cache slot",
            "// check: cacheManager.cacheSize(), program in cache?",
            "// no cache -> higher activate cost per call"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The program was not in the cache and each call paid the full init gas.",
          "The cache was full of other programs and the add call needed a higher bid.",
          "The program was cached for an older version after an upgrade and the new code paid init again."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the program to the cache manager after deployment to lower activation cost.",
          "Check whether the program is currently cached before measuring gas.",
          "Re-register after significant program upgrades if the cache key changed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Arbitrum Stylus cache manager and do I need to register my program?",
        "a": "Stylus programs run as WASM and the cache manager keeps a bounded set of recently used programs in the cache so their init cost is not paid on every call. A program still runs without being cached, but registering it with the cache manager makes its first call cheaper and you may need to bid for a cache slot if the cache is full."
      },
      {
        "q": "Does caching change the program's logic?",
        "a": "No, it only reduces the activation cost paid when the program is invoked."
      },
      {
        "q": "Is the cache permanent?",
        "a": "No, slots are limited and managed by the cache manager's rules."
      },
      {
        "q": "Do I need to cache to use Stylus?",
        "a": "No, a program runs without it but pays more gas on first use."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-scroll-same-address-l1-l2.html",
        "t": "Is my Ethereum address the same on Scroll?",
        "d": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-retryable-auto-redeem",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What does auto-redeem mean for an Arbitrum retryable ticket?",
    "shortQ": "When you deposit from L1 to Arbitrum the ticket includes an auto-redeem flag, and if it is set the retryable is automatically redeemed on L2 as soon as it is created and funded. If auto-redeem is not set or the L2 call fails, the ticket stays open and someone must call redeem after the retry window, otherwise the deposit is refunded to the L1 beneficiary.",
    "title": "Arbitrum Retryable Ticket Auto-Redeem | AutoCat",
    "desc": "When you deposit from L1 to Arbitrum the ticket includes an auto-redeem flag, and if it is set the retryable is automatically redeemed on L2 as soon as it is created and funded.",
    "keywords": "crypto arbitrum retryable auto redeem, ethereum · arbitrum & optimism, what does auto-redeem mean for an arbitrum retryable ticket",
    "lede": "Auto-redeem saves a second transaction by trying to execute the L2 call right after the ticket is created.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you deposit from L1 to Arbitrum the ticket includes an auto-redeem flag, and if it is set the retryable is automatically redeemed on L2 as soon as it is created and funded."
      },
      {
        "b": "Most common cause.",
        "t": "Auto-redeem was on but the L2 call reverted, so the ticket stayed unredeemed."
      },
      {
        "b": "The fix.",
        "t": "Set auto-redeem true when the L2 call should run immediately."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Auto-redeem saves a second transaction by trying to execute the L2 call right after the ticket is created."
        ],
        "code": {
          "lines": [
            "retryableTicket {",
            "  destAddress, callValue, gasLimit, maxFeePerGas, maxSubmissionCost,",
            "  refundTo, beneficiary, autoRedeem: true",
            "}",
            "// autoRedeem false -> must call redeem() on L2 within the window"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Auto-redeem was on but the L2 call reverted, so the ticket stayed unredeemed.",
          "The redeem window expired and the deposit was refunded on L1 instead of credited.",
          "Auto-redeem was off and nobody sent the redeem transaction on L2."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set auto-redeem true when the L2 call should run immediately.",
          "If the ticket stays open, redeem it before the expiry window ends.",
          "Check the retryable status on the Arbitrum bridge or explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does auto-redeem mean for an Arbitrum retryable ticket?",
        "a": "When you deposit from L1 to Arbitrum the ticket includes an auto-redeem flag, and if it is set the retryable is automatically redeemed on L2 as soon as it is created and funded. If auto-redeem is not set or the L2 call fails, the ticket stays open and someone must call redeem after the retry window, otherwise the deposit is refunded to the L1 beneficiary."
      },
      {
        "q": "What happens if the ticket expires?",
        "a": "The refund goes back to the refund address on L1 and the deposit does not happen."
      },
      {
        "q": "Can I redeem a failed auto-redeem ticket?",
        "a": "Yes, by sending the redeem call on L2 with enough gas for the L2 execution."
      },
      {
        "q": "Does auto-redeem cost extra?",
        "a": "No, auto-redeem only adds the L2 gas cost of the redeem call itself to the deposit transaction."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-arbitrum-stylus-wasm-contract-gas.html",
        "t": "How does Arbitrum Stylus change gas costs for contract developers?",
        "d": "Stylus lets developers deploy contracts written in Rust, C++ or other languages compiled to WebAssembly alongside Solidity contracts on…"
      },
      {
        "h": "/qa/crypto-scroll-zk-prover-batch-finality.html",
        "t": "What is a zk proof batch on Scroll and when is it finalized?",
        "d": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum,…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-excess-l1-fee-refund",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Does Arbitrum refund the excess L1 data fee I overpaid?",
    "shortQ": "When you submit a transaction you provide a maximum L1 data fee, and Arbitrum charges only the actual L1 cost of your posted bytes, crediting the difference back to the sender's account on L2. The refund arrives in the same transaction as a balance delta rather than a separate transfer, so it shows in the sender's post-balance.",
    "title": "Arbitrum Excess L1 Fee Refund | AutoCat",
    "desc": "When you submit a transaction you provide a maximum L1 data fee, and Arbitrum charges only the actual L1 cost of your posted bytes, crediting the difference back to the sender's account on L2.",
    "keywords": "crypto arbitrum excess l1 fee, ethereum · arbitrum & optimism, does arbitrum refund the excess l1 data fee i overpaid",
    "lede": "The fee is estimated before the L1 base fee is known, so the protocol charges the real cost and returns the unused deposit.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When you submit a transaction you provide a maximum L1 data fee, and Arbitrum charges only the actual L1 cost of your posted bytes, crediting the difference back to the sender's account on L2."
      },
      {
        "b": "Why it happens.",
        "t": "The refund was looked for as a separate transaction and not found."
      },
      {
        "b": "What to do.",
        "t": "Compare the sender's pre and post balance in the transaction receipt to see the refund."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The fee is estimated before the L1 base fee is known, so the protocol charges the real cost and returns the unused deposit."
        ],
        "code": {
          "lines": [
            "// tx built with maxFeePerGas + maxFeePerBlobGas style limits",
            "charged = compressedBytes x current L1 base fee",
            "refund  = sent max L1 fee - charged  -> credited to sender on L2",
            "// visible in the tx's balance change, not as a separate transfer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The refund was looked for as a separate transaction and not found.",
          "The wallet's fee estimate was far above the actual cost, so the refund looked like new money.",
          "The refund was credited to the sender of the L2 transaction, which was a relayer rather than the user."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the sender's pre and post balance in the transaction receipt to see the refund.",
          "Use a fee estimator that shows the L1 component so the upfront amount is not excessive.",
          "For deposits via retryable tickets, check that the refund address is set to your L1 address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Arbitrum refund the excess L1 data fee I overpaid?",
        "a": "When you submit a transaction you provide a maximum L1 data fee, and Arbitrum charges only the actual L1 cost of your posted bytes, crediting the difference back to the sender's account on L2. The refund arrives in the same transaction as a balance delta rather than a separate transfer, so it shows in the sender's post-balance."
      },
      {
        "q": "Is the refund gas expensive to claim?",
        "a": "No, it is applied automatically in the same transaction as a balance change."
      },
      {
        "q": "Why was my upfront cost higher than the actual fee?",
        "a": "You pay a maximum for the L1 data cost and the actual base fee may be lower."
      },
      {
        "q": "Who gets the refund when a relayer submits?",
        "a": "The refund goes to the sender of the L2 transaction, so use your own address as sender when possible."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-arbitrum-gas-price-floor-arbos.html",
        "t": "What sets the minimum gas price on Arbitrum?",
        "d": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that…"
      },
      {
        "h": "/qa/crypto-arbitrum-sequencer-feed-inbox.html",
        "t": "How does the Arbitrum sequencer order transactions and post them to Ethereum?",
        "d": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-usdc-native-vs-bridged",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Which USDC is the real one on Arbitrum, native or bridged?",
    "shortQ": "Arbitrum has both the bridged USDC.e from the standard bridge and the native Circle-issued USDC, and they are different contracts with different addresses. Most current apps and pools use native USDC, while older liquidity sits in USDC.e, so check the contract address in the pool you are using before swapping or lending.",
    "title": "Arbitrum USDC: Native vs Bridged USDC.e | AutoCat",
    "desc": "Arbitrum has both the bridged USDC.e from the standard bridge and the native Circle-issued USDC, and they are different contracts with different addresses.",
    "keywords": "crypto arbitrum usdc native vs, ethereum · arbitrum & optimism, which usdc is the real one on arbitrum, native or bridged",
    "lede": "Two contracts with the same symbol and peg are still two assets, and each has its own pools and balances.",
    "short": [
      {
        "b": "In short.",
        "t": "Arbitrum has both the bridged USDC.e from the standard bridge and the native Circle-issued USDC, and they are different contracts with different addresses."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet showed one USDC balance and the pool used the other contract."
      },
      {
        "b": "How to resolve it.",
        "t": "Copy the token address from the app or pool you are using rather than searching by symbol."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Two contracts with the same symbol and peg are still two assets, and each has its own pools and balances."
        ],
        "table": {
          "head": [
            "Token",
            "Symbol",
            "Notes"
          ],
          "rows": [
            [
              "Native USDC",
              "USDC",
              "Circle-issued on Arbitrum"
            ],
            [
              "Bridged USDC",
              "USDC.e",
              "Bridged from L1 by the standard bridge"
            ],
            [
              "Check",
              "contract address",
              "Never trust the symbol alone"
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
          "The wallet showed one USDC balance and the pool used the other contract.",
          "A bridge withdrawal from L1 credited USDC.e while the app expected native USDC.",
          "A user sent USDC.e to a contract that only supported native USDC."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Copy the token address from the app or pool you are using rather than searching by symbol.",
          "Convert bridged USDC.e to native USDC in a pool when the app requires it.",
          "Add both tokens to your wallet so you can see which one you hold."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which USDC is the real one on Arbitrum, native or bridged?",
        "a": "Arbitrum has both the bridged USDC.e from the standard bridge and the native Circle-issued USDC, and they are different contracts with different addresses. Most current apps and pools use native USDC, while older liquidity sits in USDC.e, so check the contract address in the pool you are using before swapping or lending."
      },
      {
        "q": "Are both worth one dollar?",
        "a": "Both are designed to trade at one dollar, but they are separate contracts with different issuers and liquidity."
      },
      {
        "q": "Can I swap USDC.e for native USDC?",
        "a": "Yes, through a DEX pool that holds both, or by bridging back to L1 and using Circle's native flow."
      },
      {
        "q": "Which one should a new integration use?",
        "a": "Native Circle-issued USDC, matching what most current Arbitrum apps list."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-optimism-superchain-shared-sequencer.html",
        "t": "What is the Optimism Superchain and how do its chains relate?",
        "d": "The Superchain is Optimism's network of OP Stack chains (OP Mainnet, Base, Unichain, Ink and others) that share the same codebase, the OP…"
      },
      {
        "h": "/qa/crypto-zksync-era-native-account-abstraction.html",
        "t": "How does native account abstraction work on zkSync Era?",
        "d": "On zkSync Era every account is a contract, and there are no EOAs in the protocol sense: a wallet is a contract with a validateTransaction…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-orbit-chain-explained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What is Arbitrum Orbit and how does it relate to Arbitrum One?",
    "shortQ": "Arbitrum Orbit is a framework for launching a chain on top of an Arbitrum chain, so an Orbit chain (often an L3) settles and stores data on Arbitrum One, Nova or another parent chain instead of directly on Ethereum. Orbit chains can customize fees, gas tokens and governance, so a transaction there follows that chain's settings rather than Arbitrum One's.",
    "title": "Arbitrum Orbit: Custom Chains on Arbitrum | AutoCat",
    "desc": "Arbitrum Orbit is a framework for launching a chain on top of an Arbitrum chain, so an Orbit chain (often an L3) settles and stores data on Arbitrum One, Nova or another parent chain instead of…",
    "keywords": "crypto arbitrum orbit chain explained, ethereum · arbitrum & optimism, what is arbitrum orbit and how does it relate to arbitrum one",
    "lede": "Orbit turns the Arbitrum Nitro stack into a configurable chain whose parent is an existing Arbitrum rollup.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Arbitrum Orbit is a framework for launching a chain on top of an Arbitrum chain, so an Orbit chain (often an L3) settles and stores data on Arbitrum One, Nova or another parent chain instead of directly on Ethereum."
      },
      {
        "b": "Common trigger.",
        "t": "A user bridged from Arbitrum One directly to an Orbit chain using the wrong bridge contract."
      },
      {
        "b": "What fixes it.",
        "t": "Use the Orbit chain's own bridge from its parent chain and its own RPC endpoint."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Orbit turns the Arbitrum Nitro stack into a configurable chain whose parent is an existing Arbitrum rollup."
        ],
        "code": {
          "lines": [
            "Orbit chain -> parent chain (Arbitrum One/Nova) -> Ethereum",
            "// configurable: gas token, fee rules, sequencer, governance",
            "// bridges: to the parent chain, then to Ethereum",
            "// chain id and RPC are chain-specific"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user bridged from Arbitrum One directly to an Orbit chain using the wrong bridge contract.",
          "The Orbit chain's gas token was a custom ERC-20 and the wallet tried to pay in ETH.",
          "The chain's fee rules differed from Arbitrum One and a fee estimate was wrong."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Orbit chain's own bridge from its parent chain and its own RPC endpoint.",
          "Check whether the chain uses ETH or a custom gas token.",
          "Read the chain's documentation for its chain id, block time and fee settings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Arbitrum Orbit and how does it relate to Arbitrum One?",
        "a": "Arbitrum Orbit is a framework for launching a chain on top of an Arbitrum chain, so an Orbit chain (often an L3) settles and stores data on Arbitrum One, Nova or another parent chain instead of directly on Ethereum. Orbit chains can customize fees, gas tokens and governance, so a transaction there follows that chain's settings rather than Arbitrum One's."
      },
      {
        "q": "Is an Orbit chain a rollup?",
        "a": "It is built on the Arbitrum stack but settles to its parent Arbitrum chain, which is itself a rollup."
      },
      {
        "q": "Does Orbit use ETH for gas?",
        "a": "It can use ETH, or the chain team can configure a custom ERC-20 token as the gas token at deployment."
      },
      {
        "q": "Who runs an Orbit chain?",
        "a": "The team that launches it runs the sequencer and governance, so trust assumptions differ from Arbitrum One."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-arbitrum-deposit-alias-l1-address.html",
        "t": "Why do Arbitrum deposits from an L1 contract show an aliased L2 sender address?",
        "d": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1…"
      },
      {
        "h": "/qa/crypto-zksync-era-fee-estimation-failed-causes.html",
        "t": "Why does fee estimation fail on zkSync Era?",
        "d": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-orbit-custom-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Can an Arbitrum Orbit chain use a custom gas token?",
    "shortQ": "Yes. An Arbitrum Orbit chain can be configured to charge gas in an ERC-20 token instead of ETH, and the token is set in the chain configuration when the chain is deployed. Wallets and tooling on that chain must know the gas token address to show fees and to fund accounts, and the parent chain's gas is still paid in the parent's token for settlement.",
    "title": "Orbit Chain Custom Gas Token Setup | AutoCat",
    "desc": "Yes. An Arbitrum Orbit chain can be configured to charge gas in an ERC-20 token instead of ETH, and the token is set in the chain configuration when the chain is deployed.",
    "keywords": "crypto arbitrum orbit custom gas, ethereum · arbitrum & optimism, can an arbitrum orbit chain use a custom gas token",
    "lede": "The gas token is a chain configuration choice, so the same Nitro stack can charge in ETH or in a project token.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes. An Arbitrum Orbit chain can be configured to charge gas in an ERC-20 token instead of ETH, and the token is set in the chain configuration when the chain is deployed."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet tried to pay gas in ETH on a chain whose gas token is an ERC-20."
      },
      {
        "b": "The fix.",
        "t": "Add the chain to the wallet with the correct gas token address."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The gas token is a chain configuration choice, so the same Nitro stack can charge in ETH or in a project token."
        ],
        "code": {
          "lines": [
            "// chain config",
            "chain owner, native token (ERC-20 address or ETH)",
            "// wallet: add custom network + custom gas token",
            "// fees shown in that token; parent chain fees in ETH"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet tried to pay gas in ETH on a chain whose gas token is an ERC-20.",
          "The account had the token but the wallet showed no fee because it did not know the gas token address.",
          "A bridge withdrawal paid the parent chain gas in ETH the user did not hold."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add the chain to the wallet with the correct gas token address.",
          "Keep a little of the parent chain's gas token for bridging and withdrawals.",
          "Read the chain configuration to confirm which token is the gas token."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an Arbitrum Orbit chain use a custom gas token?",
        "a": "Yes. An Arbitrum Orbit chain can be configured to charge gas in an ERC-20 token instead of ETH, and the token is set in the chain configuration when the chain is deployed. Wallets and tooling on that chain must know the gas token address to show fees and to fund accounts, and the parent chain's gas is still paid in the parent's token for settlement."
      },
      {
        "q": "Is the gas token the chain's governance token?",
        "a": "Usually, but it does not have to be; it is any ERC-20 set in the config."
      },
      {
        "q": "Does Arbitrum One use a custom gas token?",
        "a": "No, Arbitrum One and Arbitrum Nova both charge gas in ETH, not in a custom token."
      },
      {
        "q": "Can the gas token be changed later?",
        "a": "Changing it is an administrative upgrade and not something a user can do."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-arbitrum-arbos-upgrade-effect.html",
        "t": "How does an ArbOS upgrade change fees or behavior on Arbitrum?",
        "d": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing). Upgrades are scheduled by the…"
      },
      {
        "h": "/qa/crypto-zksync-era-transaction-type-113.html",
        "t": "What is zkSync Era's transaction type 113?",
        "d": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput,…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-retryable-expired-refund",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What happens to a failed Arbitrum retryable ticket's deposit?",
    "shortQ": "If a retryable ticket is not redeemed within its retry window, the deposit is no longer executable on L2 and the escrowed funds become refundable to the refund address on L1 by calling the Outbox or the bridge's redeem after expiry. The refund covers the deposit and the unused gas budget, so nothing is lost except the L1 gas spent to submit the ticket.",
    "title": "Arbitrum Retryable Ticket Expiry and Refund | AutoCat",
    "desc": "If a retryable ticket is not redeemed within its retry window, the deposit is no longer executable on L2 and the escrowed funds become refundable to the refund address on L1 by calling the Outbox or…",
    "keywords": "crypto arbitrum retryable expired refund, ethereum · arbitrum & optimism, what happens to a failed arbitrum retryable ticket's deposit",
    "lede": "The retryable ticket holds the value in escrow while it waits for redemption; once the window passes, the refund path returns it to L1.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "If a retryable ticket is not redeemed within its retry window, the deposit is no longer executable on L2 and the escrowed funds become refundable to the refund address on L1 by calling the Outbox or the bridge's redeem after expiry."
      },
      {
        "b": "Why it happens.",
        "t": "The ticket was left unredeemed until the window expired."
      },
      {
        "b": "What to do.",
        "t": "Redeem the retryable on L2 before it expires if the deposit should still happen."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The retryable ticket holds the value in escrow while it waits for redemption; once the window passes, the refund path returns it to L1."
        ],
        "code": {
          "lines": [
            "retryable created with maxSubmissionCost and gasLimit",
            "not redeemed before expiresAt -> can be refunded",
            "L1: Outbox / bridge redeem -> refund to refundTo address",
            "// lost: L1 transaction fee only"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The ticket was left unredeemed until the window expired.",
          "The L2 call failed for lack of gas and the ticket stayed open until expiry.",
          "The refund address was set to a contract or exchange deposit that cannot claim."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Redeem the retryable on L2 before it expires if the deposit should still happen.",
          "Claim the refund on L1 after expiry using the same address as refundTo.",
          "Set refundTo to an address you control, not an exchange deposit address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to a failed Arbitrum retryable ticket's deposit?",
        "a": "If a retryable ticket is not redeemed within its retry window, the deposit is no longer executable on L2 and the escrowed funds become refundable to the refund address on L1 by calling the Outbox or the bridge's redeem after expiry. The refund covers the deposit and the unused gas budget, so nothing is lost except the L1 gas spent to submit the ticket."
      },
      {
        "q": "Do I lose my deposit when a ticket expires?",
        "a": "No, the deposit and unused gas are refundable to the refund address on L1."
      },
      {
        "q": "How long is the retry window?",
        "a": "The retry window is about seven days by default, and each chain can configure its own value."
      },
      {
        "q": "What is lost if it expires?",
        "a": "Only the L1 gas spent submitting the ticket and any L2 redeem gas already used."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-finalize-l1.html",
        "t": "How do I finalize a zkSync Era withdrawal on Ethereum?",
        "d": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message. After the batch containing it is committed,…"
      },
      {
        "h": "/qa/crypto-zksync-era-approval-based-paymaster.html",
        "t": "What is an approval-based paymaster input on zkSync Era?",
        "d": "An approval-based paymaster lets a user pay gas in an ERC-20 token: the transaction's paymasterInput encodes an ApprovalBased payload…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-block-time-quarter-second",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why is Arbitrum's block time about 0.25 seconds and is that final?",
    "shortQ": "Arbitrum produces blocks roughly every quarter second because the sequencer posts small blocks frequently, which gives fast soft finality to users on L2. That fast confirmation is a sequencer promise, not Ethereum finality: the transaction is only final once its batch is posted and attested on L1, which takes minutes.",
    "title": "Arbitrum Block Time: Soft Finality vs L1 Finality | AutoCat",
    "desc": "Arbitrum produces blocks roughly every quarter second because the sequencer posts small blocks frequently, which gives fast soft finality to users on L2.",
    "keywords": "crypto arbitrum block time quarter, ethereum · arbitrum & optimism, why is arbitrum's block time about 0.25 seconds and is that final",
    "lede": "The quick block time is the sequencer's ordering speed, while settlement grade finality comes from Ethereum.",
    "short": [
      {
        "b": "In short.",
        "t": "Arbitrum produces blocks roughly every quarter second because the sequencer posts small blocks frequently, which gives fast soft finality to users on L2."
      },
      {
        "b": "Usual trigger.",
        "t": "A user treated a soft confirmation as final and released a large withdrawal on it."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat L2 inclusion as fast confirmation and wait for L1 finality for high-value settlement."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The quick block time is the sequencer's ordering speed, while settlement grade finality comes from Ethereum."
        ],
        "table": {
          "head": [
            "Level",
            "Time",
            "Meaning"
          ],
          "rows": [
            [
              "L2 block (soft)",
              "~0.25 s",
              "Sequencer included the tx"
            ],
            [
              "L1 batch posted",
              "minutes",
              "Data committed to Ethereum"
            ],
            [
              "L1 finalized",
              "~13-15 min",
              "Settlement finality"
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
          "A user treated a soft confirmation as final and released a large withdrawal on it.",
          "An app waited for L1 finality for a small game action and felt slow.",
          "A sequencer reorder during the first second changed the transaction order."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat L2 inclusion as fast confirmation and wait for L1 finality for high-value settlement.",
          "Show users both stages if the action involves a significant amount.",
          "Read the receipt's block and the batch and finality status for settlement checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Arbitrum's block time about 0.25 seconds and is that final?",
        "a": "Arbitrum produces blocks roughly every quarter second because the sequencer posts small blocks frequently, which gives fast soft finality to users on L2. That fast confirmation is a sequencer promise, not Ethereum finality: the transaction is only final once its batch is posted and attested on L1, which takes minutes."
      },
      {
        "q": "Can a soft-confirmed transaction be reverted?",
        "a": "The sequencer's ordering is not final until posted to L1; rare reorgs can reorder recent L2 blocks."
      },
      {
        "q": "How long does L1 finality take?",
        "a": "L1 finality takes roughly two Ethereum epochs, which is around 13 to 15 minutes after the transaction lands."
      },
      {
        "q": "Is the block time fixed?",
        "a": "It is a sequencer configuration that has changed with upgrades."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-arbitrum-deposit-alias-l1-address.html",
        "t": "Why do Arbitrum deposits from an L1 contract show an aliased L2 sender address?",
        "d": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1…"
      },
      {
        "h": "/qa/crypto-zksync-era-fee-estimation-failed-causes.html",
        "t": "Why does fee estimation fail on zkSync Era?",
        "d": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-deposit-internal-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why does my Arbitrum deposit show as an internal transaction on L1?",
    "shortQ": "A deposit made through a bridge contract or an exchange's deposit contract emits a TransactionDeposited event from the contract, so on L1 the movement of ETH is an internal transaction inside that contract call rather than a top-level transfer. The explorer shows the top-level call to the bridge and the internal value transfer to the bridge's balance, and the L2 deposit transaction is matched to it.",
    "title": "Arbitrum Deposit: Internal Transaction Explained | AutoCat",
    "desc": "A deposit made through a bridge contract or an exchange's deposit contract emits a TransactionDeposited event from the contract, so on L1 the movement of ETH is an internal transaction inside that…",
    "keywords": "crypto arbitrum deposit internal transaction, ethereum · arbitrum & optimism, why does my arbitrum deposit show as an internal transaction on l1",
    "lede": "The deposit is a contract call that carries value; the ETH transfer happens inside the contract's execution as an internal call.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A deposit made through a bridge contract or an exchange's deposit contract emits a TransactionDeposited event from the contract, so on L1 the movement of ETH is an internal transaction inside that contract call rather than a top-level transfer."
      },
      {
        "b": "Common trigger.",
        "t": "The user filtered for plain ETH transfers and did not see the deposit."
      },
      {
        "b": "What fixes it.",
        "t": "Look at the top-level call's value and the emitted TransactionDeposited event instead of only transfers."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The deposit is a contract call that carries value; the ETH transfer happens inside the contract's execution as an internal call."
        ],
        "code": {
          "lines": [
            "// L1 top-level tx",
            "to = Inbox / Deposit contract, value = deposit amount",
            "// internal transfer",
            "contract -> bridge vault balance (value)",
            "// L2 deposit tx linked by the event"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user filtered for plain ETH transfers and did not see the deposit.",
          "The internal transaction was read as a failed call because it appears nested.",
          "The exchange's deposit contract aggregated multiple deposits in one internal transfer."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look at the top-level call's value and the emitted TransactionDeposited event instead of only transfers.",
          "Use the explorer's deposits view or the L2 deposit lookup to find the matching L2 transaction.",
          "For exchange deposits, check the exchange's credited deposit record if the address is theirs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Arbitrum deposit show as an internal transaction on L1?",
        "a": "A deposit made through a bridge contract or an exchange's deposit contract emits a TransactionDeposited event from the contract, so on L1 the movement of ETH is an internal transaction inside that contract call rather than a top-level transfer. The explorer shows the top-level call to the bridge and the internal value transfer to the bridge's balance, and the L2 deposit transaction is matched to it."
      },
      {
        "q": "Is the deposit delayed because it is internal?",
        "a": "No, internal is just how the transfer is recorded; the credit follows the same deposit path."
      },
      {
        "q": "Why does the wallet not show a simple transfer?",
        "a": "The value moved inside a contract call, so it is recorded as an internal transaction."
      },
      {
        "q": "Can I make it a top-level transfer?",
        "a": "Only by calling the portal yourself with the value attached, which is still a contract call."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-scroll-zk-prover-batch-finality.html",
        "t": "What is a zk proof batch on Scroll and when is it finalized?",
        "d": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum,…"
      },
      {
        "h": "/qa/crypto-optimism-l1block-number-predeploy.html",
        "t": "How do I read the latest L1 block number inside an Optimism contract?",
        "d": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-superchain-registry-chains",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "How do I get the list of OP Stack chains in the Superchain registry?",
    "shortQ": "The Superchain registry is a public repository and package that lists each OP Stack chain with its chain id, rollup config, system config addresses and the L1 contracts it uses. A client or indexer can read the registry configs to discover chains instead of hardcoding chain ids and contract addresses for each one.",
    "title": "Superchain Registry: OP Stack Chain List | AutoCat",
    "desc": "The Superchain registry is a public repository and package that lists each OP Stack chain with its chain id, rollup config, system config addresses and the L1 contracts it uses.",
    "keywords": "crypto optimism superchain registry chains, ethereum · arbitrum & optimism, how do i get the list of op stack chains in the superchain registry",
    "lede": "The registry is a single source of truth for OP Stack chain identities and contract addresses across the superchain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Superchain registry is a public repository and package that lists each OP Stack chain with its chain id, rollup config, system config addresses and the L1 contracts it uses."
      },
      {
        "b": "Most common cause.",
        "t": "The client hardcoded contract addresses that changed after a chain upgrade."
      },
      {
        "b": "The fix.",
        "t": "Read the chain's entry from the registry package and use its contract addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The registry is a single source of truth for OP Stack chain identities and contract addresses across the superchain."
        ],
        "code": {
          "lines": [
            "// registry package",
            "@eth-optimism/superchain-registry",
            "// per chain: chainId, rpcUrls, superchainLevel, contracts:",
            "  OptimismPortal, L1StandardBridge, SystemConfig, L2OutputOracle/DisputeGameFactory",
            "// read chainList.json in the registry"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client hardcoded contract addresses that changed after a chain upgrade.",
          "A new OP Stack chain was not in the list because the client used an older version of the registry.",
          "The wrong chain's portal address was used because several chains share similar contract names."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the chain's entry from the registry package and use its contract addresses.",
          "Pin the registry version and update it when chains upgrade.",
          "Verify chain ids and addresses against the chain's own docs before use."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get the list of OP Stack chains in the Superchain registry?",
        "a": "The Superchain registry is a public repository and package that lists each OP Stack chain with its chain id, rollup config, system config addresses and the L1 contracts it uses. A client or indexer can read the registry configs to discover chains instead of hardcoding chain ids and contract addresses for each one."
      },
      {
        "q": "Does every OP Stack chain belong to the registry?",
        "a": "Only chains that are part of the Superchain governance; other OP Stack chains can exist outside it."
      },
      {
        "q": "Does the registry list live RPC URLs?",
        "a": "It lists the official endpoints and the chain explorer for each chain."
      },
      {
        "q": "Is the registry an on-chain contract?",
        "a": "It is a GitHub-published registry and npm package, not an on-chain oracle."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-optimism-fault-proof-dispute-game.html",
        "t": "What is a fault proof dispute game on Optimism?",
        "d": "Optimism's fault proofs let anyone challenge an L2 output root proposed on Ethereum. The proposer posts a claim; a challenger can dispute…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-cross-domain-messenger-send",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "How do I send a message from Optimism to L1 with the CrossDomainMessenger?",
    "shortQ": "To send a message from Optimism to L1, a contract calls the L2 CrossDomainMessenger's sendMessage with the target L1 address, the calldata and a minimum gas limit, and the message is relayed by the L1 messenger after the withdrawal's challenge period. The relayed call is executed by the messenger contract, so the target must accept that msg.sender or route it through the messenger alias.",
    "title": "Optimism CrossDomainMessenger: L2 to L1 Send | AutoCat",
    "desc": "To send a message from Optimism to L1, a contract calls the L2 CrossDomainMessenger's sendMessage with the target L1 address, the calldata and a minimum gas limit, and the message is relayed by the…",
    "keywords": "crypto optimism cross domain messenger, ethereum · arbitrum & optimism, how do i send a message from optimism to l1 with the crossdomainmessenger",
    "lede": "The cross-domain messenger is the account that executes the relayed call on the other side, which is why access control has to allow it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "To send a message from Optimism to L1, a contract calls the L2 CrossDomainMessenger's sendMessage with the target L1 address, the calldata and a minimum gas limit, and the message is relayed by the L1 messenger after the withdrawal's challenge period."
      },
      {
        "b": "Why it happens.",
        "t": "The target contract only accepted its owner and rejected the message because msg.sender was the messenger."
      },
      {
        "b": "What to do.",
        "t": "Allow the CrossDomainMessenger address as a trusted sender in the target contract."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The cross-domain messenger is the account that executes the relayed call on the other side, which is why access control has to allow it."
        ],
        "code": {
          "lines": [
            "// on L2 (Optimism)",
            "L2CrossDomainMessenger.sendMessage(targetL1, data, minGasLimit)",
            "// on L1 after the relay window",
            "L1CrossDomainMessenger.relayMessage(...) -> executes targetL1.data",
            "// msg.sender at target = L1CrossDomainMessenger"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The target contract only accepted its owner and rejected the message because msg.sender was the messenger.",
          "The minGasLimit was too low for the L1 target call and the relay failed.",
          "The message was relayed before the challenge window ended and it reverted."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Allow the CrossDomainMessenger address as a trusted sender in the target contract.",
          "Set minGasLimit above the target's expected gas and test on a testnet.",
          "Check the message status on the explorer before claiming it failed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send a message from Optimism to L1 with the CrossDomainMessenger?",
        "a": "To send a message from Optimism to L1, a contract calls the L2 CrossDomainMessenger's sendMessage with the target L1 address, the calldata and a minimum gas limit, and the message is relayed by the L1 messenger after the withdrawal's challenge period. The relayed call is executed by the messenger contract, so the target must accept that msg.sender or route it through the messenger alias."
      },
      {
        "q": "How long does the relay take?",
        "a": "L2 to L1 messages wait the withdrawal challenge period, about seven days by default."
      },
      {
        "q": "Can I send any calldata?",
        "a": "Yes, the messenger relays arbitrary call data to the target contract on the other side."
      },
      {
        "q": "Who pays for the relay?",
        "a": "The relayer pays L1 gas, which comes out of the message's gas budget or is subsidized."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-arbitrum-sequencer-feed-inbox.html",
        "t": "How does the Arbitrum sequencer order transactions and post them to Ethereum?",
        "d": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on…"
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-finalize-after-proven.html",
        "t": "How do I finalize an Optimism withdrawal after proving it?",
        "d": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-block-time-2-seconds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why does Optimism confirm blocks every two seconds?",
    "shortQ": "Optimism's OP Stack sequencer builds a block every two seconds, which is its configured block time, so a transaction included in the next block confirms within about two seconds on L2. That is a soft confirmation: the block's data is posted to Ethereum in batches, so settlement finality follows Ethereum's own finality.",
    "title": "Optimism Block Time: 2-Second Blocks and Finality | AutoCat",
    "desc": "Optimism's OP Stack sequencer builds a block every two seconds, which is its configured block time, so a transaction included in the next block confirms within about two seconds on L2.",
    "keywords": "crypto optimism block time 2, ethereum · arbitrum & optimism, why does optimism confirm blocks every two seconds",
    "lede": "Block time is a sequencer setting on the OP Stack; it controls soft confirmation speed, not Ethereum settlement.",
    "short": [
      {
        "b": "In short.",
        "t": "Optimism's OP Stack sequencer builds a block every two seconds, which is its configured block time, so a transaction included in the next block confirms within about two seconds on L2."
      },
      {
        "b": "Usual trigger.",
        "t": "An app treated two-second block inclusion as final settlement."
      },
      {
        "b": "How to resolve it.",
        "t": "Use L2 block inclusion for UX and wait for L1 finality for settlement-grade actions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Block time is a sequencer setting on the OP Stack; it controls soft confirmation speed, not Ethereum settlement."
        ],
        "table": {
          "head": [
            "Level",
            "Time",
            "Meaning"
          ],
          "rows": [
            [
              "L2 block",
              "~2 s",
              "Sequencer included the transaction"
            ],
            [
              "Batch posted to L1",
              "minutes",
              "Data committed to Ethereum"
            ],
            [
              "L1 finality",
              "~13-15 min",
              "Settlement finality"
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
          "An app treated two-second block inclusion as final settlement.",
          "A test expected a block every second and timed out.",
          "The sequencer missed a block and transactions waited for the next one."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use L2 block inclusion for UX and wait for L1 finality for settlement-grade actions.",
          "Wait for the receipt rather than a fixed timeout to handle missed blocks.",
          "Read the L2 block time from the rollup config rather than assuming."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Optimism confirm blocks every two seconds?",
        "a": "Optimism's OP Stack sequencer builds a block every two seconds, which is its configured block time, so a transaction included in the next block confirms within about two seconds on L2. That is a soft confirmation: the block's data is posted to Ethereum in batches, so settlement finality follows Ethereum's own finality."
      },
      {
        "q": "Can the block time change?",
        "a": "Yes, it is part of the chain's rollup configuration and upgrades can change it."
      },
      {
        "q": "Is two seconds the same as finality?",
        "a": "No, it is the soft confirmation interval; L1 finality takes minutes."
      },
      {
        "q": "Why two seconds and not one?",
        "a": "It balances latency against the cost and overhead of posting and proving blocks."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-zksync-fee-estimation-failed.html",
        "t": "Why does zkSync Era say 'Fee estimation failed' or reject a transaction for low gas?",
        "d": "zkSync Era charges two fee components, an L2 execution fee and an L1 security fee for publishing calldata to Ethereum, so the wallet must…"
      },
      {
        "h": "/qa/crypto-scroll-same-address-l1-l2.html",
        "t": "Is my Ethereum address the same on Scroll?",
        "d": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-ecotone-l1-fee-drop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why did the L1 fee drop on Optimism after the Ecotone upgrade?",
    "shortQ": "Ecotone moved OP Stack chains from posting batch data as calldata to posting it as blobs, and blob gas is priced separately and usually much cheaper, which lowered the L1 data fee on every transaction. The fee formula changed to use blob gas used times blob base fee with a scalar, so the old calldata-based estimate is no longer accurate.",
    "title": "Optimism Ecotone L1 Fee Drop Explained | AutoCat",
    "desc": "Ecotone moved OP Stack chains from posting batch data as calldata to posting it as blobs, and blob gas is priced separately and usually much cheaper, which lowered the L1 data fee on every…",
    "keywords": "crypto optimism ecotone l1 fee, ethereum · arbitrum & optimism, why did the l1 fee drop on optimism after the ecotone upgrade",
    "lede": "Data availability moved to a cheaper resource, so the L1 component of the fee dropped and its formula changed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Ecotone moved OP Stack chains from posting batch data as calldata to posting it as blobs, and blob gas is priced separately and usually much cheaper, which lowered the L1 data fee on every transaction."
      },
      {
        "b": "Common trigger.",
        "t": "An old fee estimator still used the calldata formula and overestimated the L1 fee."
      },
      {
        "b": "What fixes it.",
        "t": "Read the L1 fee from the GasPriceOracle predeploy with the actual transaction data."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Data availability moved to a cheaper resource, so the L1 component of the fee dropped and its formula changed."
        ],
        "code": {
          "lines": [
            "before: L1 fee = calldataGas x l1BaseFee x scalar",
            "after Ecotone: L1 fee = blobGasUsed x blobBaseFee x scalar",
            "// read current value: GasPriceOracle.l1Fee(txData) at 0x4200...000F"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An old fee estimator still used the calldata formula and overestimated the L1 fee.",
          "The fee rose again during a blob fee spike and the user thought the upgrade broke.",
          "A wallet hardcoded the old scalar and showed wrong fee numbers."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the L1 fee from the GasPriceOracle predeploy with the actual transaction data.",
          "Update fee formulas in custom clients to the blob-based version.",
          "Expect the fee to move with blob base fee, which has its own spikes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did the L1 fee drop on Optimism after the Ecotone upgrade?",
        "a": "Ecotone moved OP Stack chains from posting batch data as calldata to posting it as blobs, and blob gas is priced separately and usually much cheaper, which lowered the L1 data fee on every transaction. The fee formula changed to use blob gas used times blob base fee with a scalar, so the old calldata-based estimate is no longer accurate."
      },
      {
        "q": "Did Ecotone change the L2 gas fee?",
        "a": "No, it changed the data availability path and the L1 fee formula."
      },
      {
        "q": "Can the L1 fee go back up?",
        "a": "Yes, blob base fee rises when many rollups post data at once."
      },
      {
        "q": "Does every OP Stack chain use blobs?",
        "a": "Chains that adopted the Ecotone upgrade post blobs; the formula follows the path they use."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-optimism-deposit-erc20-standard-bridge.html",
        "t": "How do I deposit an ERC-20 token from Ethereum to Optimism?",
        "d": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To.…"
      },
      {
        "h": "/qa/crypto-arbitrum-block-number-vs-l1-block.html",
        "t": "Why is the block number on Arbitrum different from Ethereum's?",
        "d": "Arbitrum One produces L2 blocks roughly every 0.25 seconds while Ethereum produces one every 12 seconds, so the L2 block number runs much…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-nitro-evm-compatible-how",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What makes Arbitrum Nitro EVM compatible?",
    "shortQ": "Nitro runs a modified Go Ethereum client as the L2 execution engine, so contracts execute with standard EVM bytecode and standard gas metering, while the L1 bridge and the challenge system prove the L2's state transitions. That is why most Solidity contracts work unchanged on Arbitrum, with differences mainly in block time, gas price floor and L1 data fees.",
    "title": "Arbitrum Nitro EVM Compatibility Explained | AutoCat",
    "desc": "Nitro runs a modified Go Ethereum client as the L2 execution engine, so contracts execute with standard EVM bytecode and standard gas metering, while the L1 bridge and the challenge system prove the…",
    "keywords": "crypto arbitrum nitro evm compatible, ethereum · arbitrum & optimism, what makes arbitrum nitro evm compatible",
    "lede": "Nitro reuses geth for execution and replaces only the parts that settle to L1, which is what gives bytecode-level compatibility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Nitro runs a modified Go Ethereum client as the L2 execution engine, so contracts execute with standard EVM bytecode and standard gas metering, while the L1 bridge and the challenge system prove the L2's state transitions."
      },
      {
        "b": "Most common cause.",
        "t": "A contract used block.number for timing and behaved differently on Arbitrum's faster blocks."
      },
      {
        "b": "The fix.",
        "t": "Use block.timestamp for time and avoid block number assumptions on L2."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Nitro reuses geth for execution and replaces only the parts that settle to L1, which is what gives bytecode-level compatibility."
        ],
        "code": {
          "lines": [
            "Nitro: L2 execution = modified geth",
            "L1: rollup contracts + interactive fraud proofs",
            "// Solidity, Hardhat, Foundry work as on Ethereum",
            "// differences: block time, L1 data fee, gas price floor"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A contract used block.number for timing and behaved differently on Arbitrum's faster blocks.",
          "The fee estimate ignored the L1 data component and was far below the real cost.",
          "An opcode that depends on Ethereum's block structure returned different values on L2."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use block.timestamp for time and avoid block number assumptions on L2.",
          "Account for the L1 data fee in estimates and user-facing fee displays.",
          "Test contracts on an Arbitrum testnet before assuming mainnet behaviour."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes Arbitrum Nitro EVM compatible?",
        "a": "Nitro runs a modified Go Ethereum client as the L2 execution engine, so contracts execute with standard EVM bytecode and standard gas metering, while the L1 bridge and the challenge system prove the L2's state transitions. That is why most Solidity contracts work unchanged on Arbitrum, with differences mainly in block time, gas price floor and L1 data fees."
      },
      {
        "q": "Do EVM opcodes behave the same on Arbitrum?",
        "a": "Execution does, but block-related values such as block number and coinbase differ from Ethereum."
      },
      {
        "q": "Do I need a different compiler?",
        "a": "No, standard Solidity and the usual solc versions work on Arbitrum."
      },
      {
        "q": "Why does gas cost differ from mainnet?",
        "a": "The L2 gas price and the L1 data fee follow Arbitrum's own fee rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-optimism-sequencer-batch-submission.html",
        "t": "How does the Optimism sequencer submit batches to Ethereum?",
        "d": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob…"
      },
      {
        "h": "/qa/crypto-scroll-bridge-claim-message-proof.html",
        "t": "How do I claim a Scroll withdrawal on Ethereum?",
        "d": "Withdrawing from Scroll to Ethereum through the canonical bridge requires a claim on L1: after the L2 withdrawal is included in a finalized…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-bridge-usdc-native-to-l2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "How do I bridge USDC from Ethereum to Arbitrum with the native USDC flow?",
    "shortQ": "Native USDC can be sent from Ethereum to Arbitrum with Circle's cross-chain transfer through the bridge, which burns on L1 and mints native USDC on Arbitrum instead of crediting the bridged USDC.e token. The user approves the bridge contract for USDC, calls the deposit function with the Arbitrum recipient, and the transfer completes after the L1 burn is attested.",
    "title": "Bridge USDC to Arbitrum: Native Circle Route | AutoCat",
    "desc": "Native USDC can be sent from Ethereum to Arbitrum with Circle's cross-chain transfer through the bridge, which burns on L1 and mints native USDC on Arbitrum instead of crediting the bridged USDC.e…",
    "keywords": "crypto arbitrum bridge usdc native, ethereum · arbitrum & optimism, how do i bridge usdc from ethereum to arbitrum with the native usdc flow",
    "lede": "Circle's CCTP route burns and mints the native USDC so the receiving chain gets the same token rather than a bridged wrapper.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Native USDC can be sent from Ethereum to Arbitrum with Circle's cross-chain transfer through the bridge, which burns on L1 and mints native USDC on Arbitrum instead of crediting the bridged USDC.e token."
      },
      {
        "b": "Why it happens.",
        "t": "The user used the standard bridge and received bridged USDC.e instead of native USDC."
      },
      {
        "b": "What to do.",
        "t": "Use Circle's bridge with the Arbitrum domain id and your Arbitrum address."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Circle's CCTP route burns and mints the native USDC so the receiving chain gets the same token rather than a bridged wrapper."
        ],
        "code": {
          "lines": [
            "1. USDC.approve(tokenMessengerV2, amount)",
            "2. tokenMessengerV2.depositFor(amount, destinationDomain, recipient, USDC, maxFee, minFinalityThreshold)",
            "// destination domain for Arbitrum",
            "// message attested -> mint on Arbitrum"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user used the standard bridge and received bridged USDC.e instead of native USDC.",
          "The destination domain id was wrong and the transfer was sent to another chain.",
          "The approval was given to the wrong contract address and the deposit reverted."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Circle's bridge with the Arbitrum domain id and your Arbitrum address.",
          "Approve the tokenMessengerV2 contract, not the portal or standard bridge.",
          "Verify the token contract you receive on Arbitrum is the native USDC address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I bridge USDC from Ethereum to Arbitrum with the native USDC flow?",
        "a": "Native USDC can be sent from Ethereum to Arbitrum with Circle's cross-chain transfer through the bridge, which burns on L1 and mints native USDC on Arbitrum instead of crediting the bridged USDC.e token. The user approves the bridge contract for USDC, calls the deposit function with the Arbitrum recipient, and the transfer completes after the L1 burn is attested."
      },
      {
        "q": "How long does the transfer take?",
        "a": "Once the burn is attested by Circle the mint completes, often within minutes."
      },
      {
        "q": "Does it give USDC or USDC.e?",
        "a": "The native USDC flow burns on Ethereum and mints native Circle-issued USDC on Arbitrum, not the bridged USDC.e."
      },
      {
        "q": "Is there a fee?",
        "a": "The bridge charges a Circle protocol fee plus the gas cost of the Ethereum transaction that burns the USDC."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-scroll-message-passing-l2-to-l1-contract.html",
        "t": "How do contracts pass messages from Scroll back to Ethereum?",
        "d": "Scroll's L2 messenger contract lets a contract send an arbitrary message to an L1 target with sendMessage; the message is appended to the…"
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-finalize-l1.html",
        "t": "How do I finalize a zkSync Era withdrawal on Ethereum?",
        "d": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message. After the batch containing it is committed,…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-no-public-mempool-frontrun",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why can't I front-run a transaction on Arbitrum like on Ethereum?",
    "shortQ": "Arbitrum's sequencer receives transactions and orders them first come first served, with no public mempool where a searcher can see a pending swap and outbid it in the same order, so classic front-running is much harder. That is also why gas auctions are less important for ordering on Arbitrum, while Timeboost adds a different mechanism for priority access.",
    "title": "Arbitrum Ordering: No Public Mempool Front-Running | AutoCat",
    "desc": "Arbitrum's sequencer receives transactions and orders them first come first served, with no public mempool where a searcher can see a pending swap and outbid it in the same order, so classic…",
    "keywords": "crypto arbitrum no public mempool, ethereum · arbitrum & optimism, why can't i front-run a transaction on arbitrum like on ethereum",
    "lede": "Ordering is decided by the sequencer's arrival order rather than by a public fee auction over a visible mempool.",
    "short": [
      {
        "b": "In short.",
        "t": "Arbitrum's sequencer receives transactions and orders them first come first served, with no public mempool where a searcher can see a pending swap and outbid it in the same order, so classic front-running is much harder."
      },
      {
        "b": "Usual trigger.",
        "t": "A searcher expected to outbid a pending swap and found the transaction was already sequenced."
      },
      {
        "b": "How to resolve it.",
        "t": "Do not overpay priority fee expecting to jump ahead on Arbitrum."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Ordering is decided by the sequencer's arrival order rather than by a public fee auction over a visible mempool."
        ],
        "code": {
          "lines": [
            "// Ethereum: public mempool -> priority fee auction -> searchers race",
            "// Arbitrum: sequencer receives tx -> FCFS ordering within a block",
            "// Timeboost: optional express lane auction (if enabled)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A searcher expected to outbid a pending swap and found the transaction was already sequenced.",
          "A swap still suffered price impact from its own size and the pool's state, not from a sandwich.",
          "A user assumed a high priority fee would jump the queue and paid more than needed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Do not overpay priority fee expecting to jump ahead on Arbitrum.",
          "Use slippage limits to protect against normal price moves rather than front-running.",
          "Check whether the chain has Timeboost or another ordering mechanism enabled."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I front-run a transaction on Arbitrum like on Ethereum?",
        "a": "Arbitrum's sequencer receives transactions and orders them first come first served, with no public mempool where a searcher can see a pending swap and outbid it in the same order, so classic front-running is much harder. That is also why gas auctions are less important for ordering on Arbitrum, while Timeboost adds a different mechanism for priority access."
      },
      {
        "q": "Does Arbitrum have MEV then?",
        "a": "Searchers can still react to sequenced state and order flow, but not by seeing and outbidding pending transactions in a public mempool."
      },
      {
        "q": "Is FCFS ordering perfect?",
        "a": "Sequencer reruns and Timeboost can change ordering, so timing still matters for some trades."
      },
      {
        "q": "Should I worry about sandwiches?",
        "a": "The public mempool sandwich is largely absent, but price impact and slippage are still real risks."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-arbitrum-retryable-ticket-expired.html",
        "t": "Why did my Arbitrum retryable ticket expire, and how do I redeem it manually?",
        "d": "An L1-to-L2 message on Arbitrum becomes a retryable ticket that is auto-redeemed on the destination chain; if the L2 call reverts or runs…"
      },
      {
        "h": "/qa/crypto-scroll-same-address-l1-l2.html",
        "t": "Is my Ethereum address the same on Scroll?",
        "d": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-op-token-not-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Is the OP token used for gas on Optimism?",
    "shortQ": "No. Gas on Optimism is paid in ETH, and the OP token is used for governance of the Optimism Collective, not for fees. A wallet on Optimism needs ETH for gas, and an OP balance alone cannot pay a transaction fee even though the token is closely associated with the chain.",
    "title": "OP Token vs ETH Gas on Optimism | AutoCat",
    "desc": "No. Gas on Optimism is paid in ETH, and the OP token is used for governance of the Optimism Collective, not for fees.",
    "keywords": "crypto optimism op token not, ethereum · arbitrum & optimism, is the op token used for gas on optimism",
    "lede": "The chain's native gas token and its governance token are different roles, and on Optimism only ETH pays fees.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "No. Gas on Optimism is paid in ETH, and the OP token is used for governance of the Optimism Collective, not for fees."
      },
      {
        "b": "Common trigger.",
        "t": "The user funded the Optimism wallet with OP and could not send a transaction."
      },
      {
        "b": "What fixes it.",
        "t": "Keep ETH on Optimism to pay for gas."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The chain's native gas token and its governance token are different roles, and on Optimism only ETH pays fees."
        ],
        "code": {
          "lines": [
            "Optimism gas token: ETH",
            "OP token: governance (Optimism Collective, RetroPGF)",
            "// check: chain config nativeCurrency = ETH",
            "// a wallet with only OP cannot send transactions"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user funded the Optimism wallet with OP and could not send a transaction.",
          "A bridge sent OP instead of ETH for gas because the user picked the wrong token.",
          "An app displayed the fee in OP based on the token name and confused users."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep ETH on Optimism to pay for gas.",
          "Bridge ETH to Optimism from Ethereum or withdraw ETH from an exchange on the Optimism network.",
          "Check the chain's native currency in the wallet network settings."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the OP token used for gas on Optimism?",
        "a": "No. Gas on Optimism is paid in ETH, and the OP token is used for governance of the Optimism Collective, not for fees. A wallet on Optimism needs ETH for gas, and an OP balance alone cannot pay a transaction fee even though the token is closely associated with the chain."
      },
      {
        "q": "What is the OP token for then?",
        "a": "It is the governance token of the Optimism Collective and funds public goods through its treasury."
      },
      {
        "q": "Does OP pay any fees?",
        "a": "No, every Optimism transaction fee, both the L2 gas and the L1 data fee, is paid in ETH by the sender."
      },
      {
        "q": "Is that the same on Base?",
        "a": "Base does not have its own governance token, and gas on Base is also ETH."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-optimism-l2-base-fee-burn.html",
        "t": "Is the L2 base fee burned on Optimism?",
        "d": "On OP Stack chains the L2 base fee is burned (EIP-1559 style) while the L2 priority fee goes to the sequencer; the L1 data fee covers…"
      },
      {
        "h": "/qa/crypto-scroll-block-time-finality.html",
        "t": "What is Scroll's block time and when is a transaction final?",
        "d": "Scroll produces L2 blocks about every 3 seconds, so transactions confirm at L2 quickly. Finality in the zkEVM sense requires the batch…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-withdraw-erc20-steps",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "How do I withdraw an ERC-20 token from Optimism to Ethereum?",
    "shortQ": "A token withdrawal from Optimism calls the L2StandardBridge's withdrawTo with the token, amount, L1 recipient and gas limit, which burns the bridged token on L2 and creates a withdrawal message. On L1, the withdrawal has to be proven against an output root and then finalized after the seven-day challenge period, and some tokens have an alternative fast bridge.",
    "title": "Withdraw ERC-20 from Optimism to L1 Steps | AutoCat",
    "desc": "A token withdrawal from Optimism calls the L2StandardBridge's withdrawTo with the token, amount, L1 recipient and gas limit, which burns the bridged token on L2 and creates a withdrawal message.",
    "keywords": "crypto optimism withdraw erc20 steps, ethereum · arbitrum & optimism, how do i withdraw an erc-20 token from optimism to ethereum",
    "lede": "The standard bridge burns the L2 token and later releases the locked L1 token after the proof and the challenge window.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token withdrawal from Optimism calls the L2StandardBridge's withdrawTo with the token, amount, L1 recipient and gas limit, which burns the bridged token on L2 and creates a withdrawal message."
      },
      {
        "b": "Most common cause.",
        "t": "The user expected the tokens on L1 after burning them on L2 and did not know about the prove and finalize steps."
      },
      {
        "b": "The fix.",
        "t": "Follow the prove and finalize steps on L1 after the burn transaction on L2."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The standard bridge burns the L2 token and later releases the locked L1 token after the proof and the challenge window."
        ],
        "code": {
          "lines": [
            "// L2",
            "L2StandardBridge.withdrawTo(l2Token, amount, l1Recipient, l1Gas, data)",
            "// L1 after output root covers the withdrawal",
            "OptimismPortal.proveWithdrawalTransaction(...)",
            "// after 7 days: finalizeWithdrawalTransaction(...)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected the tokens on L1 after burning them on L2 and did not know about the prove and finalize steps.",
          "The prove was submitted before an output root covered that L2 block.",
          "The token was a native L2 token with no L1 counterpart and could not be bridged back."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Follow the prove and finalize steps on L1 after the burn transaction on L2.",
          "Wait for an output root that covers the withdrawal's L2 block before proving.",
          "Check whether the token has an L1 contract before trying to withdraw it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I withdraw an ERC-20 token from Optimism to Ethereum?",
        "a": "A token withdrawal from Optimism calls the L2StandardBridge's withdrawTo with the token, amount, L1 recipient and gas limit, which burns the bridged token on L2 and creates a withdrawal message. On L1, the withdrawal has to be proven against an output root and then finalized after the seven-day challenge period, and some tokens have an alternative fast bridge."
      },
      {
        "q": "How long does the withdrawal take?",
        "a": "It takes seven days on the standard bridge, because the withdrawal waits out the challenge period before it can be finalized."
      },
      {
        "q": "Are there faster bridges?",
        "a": "Some third-party bridges offer faster withdrawals with their own fees and trust assumptions."
      },
      {
        "q": "Can any token be withdrawn?",
        "a": "Only tokens that have an L1 escrow or representation in the canonical bridge."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-arbitrum-gas-price-floor-arbos.html",
        "t": "What sets the minimum gas price on Arbitrum?",
        "d": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that…"
      },
      {
        "h": "/qa/crypto-scroll-bytecode-evm-compatibility.html",
        "t": "Does Scroll require special compilation like zkSync Era?",
        "d": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-challenge-withdrawal-dispute-game",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "How does the dispute game work when a withdrawal is challenged on Optimism?",
    "shortQ": "Optimism's fault proofs run as dispute games in the DisputeGameFactory, where a proposer claims an output root and a challenger disputes it with a game that is resolved by bisecting the step in question. A withdrawal is finalized against a game that has passed its challenge window, and a dishonest root can be blocked by a successful challenge.",
    "title": "Optimism Dispute Game: Challenging a Withdrawal | AutoCat",
    "desc": "Optimism's fault proofs run as dispute games in the DisputeGameFactory, where a proposer claims an output root and a challenger disputes it with a game that is resolved by bisecting the step in…",
    "keywords": "crypto optimism challenge withdrawal dispute, ethereum · arbitrum & optimism, how does the dispute game work when a withdrawal is challenged on optimism",
    "lede": "Fault proofs replaced the single oracle with games that any party can challenge, so a bad output root does not get finalized unchallenged.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Optimism's fault proofs run as dispute games in the DisputeGameFactory, where a proposer claims an output root and a challenger disputes it with a game that is resolved by bisecting the step in question."
      },
      {
        "b": "Why it happens.",
        "t": "A withdrawal referenced an output root that was later challenged and invalidated."
      },
      {
        "b": "What to do.",
        "t": "Wait for a game's challenge period to pass before finalizing a withdrawal against it."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Fault proofs replaced the single oracle with games that any party can challenge, so a bad output root does not get finalized unchallenged."
        ],
        "code": {
          "lines": [
            "DisputeGameFactory.create(gameType, outputRoot, l2BlockNumber)",
            "// challenge: game.act / step bisection",
            "// resolved: game status defended or challenged",
            "// withdrawal proof must reference a game that is finalized"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A withdrawal referenced an output root that was later challenged and invalidated.",
          "The challenge transaction used the wrong game index from the factory.",
          "The user confused the dispute game's clock with the withdrawal's challenge period."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for a game's challenge period to pass before finalizing a withdrawal against it.",
          "Use the explorer or bridge that resolves the correct game for your withdrawal.",
          "Watch game status if a withdrawal proof is rejected as invalid."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the dispute game work when a withdrawal is challenged on Optimism?",
        "a": "Optimism's fault proofs run as dispute games in the DisputeGameFactory, where a proposer claims an output root and a challenger disputes it with a game that is resolved by bisecting the step in question. A withdrawal is finalized against a game that has passed its challenge window, and a dishonest root can be blocked by a successful challenge."
      },
      {
        "q": "Can anyone challenge an output root?",
        "a": "Yes, the dispute game is open and a challenger bonds collateral to start it."
      },
      {
        "q": "How long is the game challenge window?",
        "a": "It is a configured clock per game type and must elapse before finalization."
      },
      {
        "q": "Does a challenge block all withdrawals?",
        "a": "No, it only blocks withdrawals proven against that specific disputed root."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      },
      {
        "h": "/qa/crypto-optimism-sequencer-batch-submission.html",
        "t": "How does the Optimism sequencer submit batches to Ethereum?",
        "d": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-l1-fee-exceeds-balance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why does a transaction on Optimism fail with the L1 fee exceeding the balance?",
    "shortQ": "An OP Stack transaction prepays its L1 data fee from the sender, so the sender needs enough ETH on L2 to cover the L2 gas plus the L1 fee at the moment of execution. If the blob base fee rose between estimation and execution the prepayment can exceed the balance, and the transaction fails before the call runs.",
    "title": "Optimism L1 Fee Exceeds Balance Error | AutoCat",
    "desc": "An OP Stack transaction prepays its L1 data fee from the sender, so the sender needs enough ETH on L2 to cover the L2 gas plus the L1 fee at the moment of execution.",
    "keywords": "crypto optimism l1 fee exceeds, ethereum · arbitrum & optimism, why does a transaction on optimism fail with the l1 fee exceeding the balance",
    "lede": "The L1 data fee is charged upfront in ETH on L2, so a balance that only covers the L2 gas part is not enough.",
    "short": [
      {
        "b": "In short.",
        "t": "An OP Stack transaction prepays its L1 data fee from the sender, so the sender needs enough ETH on L2 to cover the L2 gas plus the L1 fee at the moment of execution."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet covered only the L2 gas and had no margin for the L1 fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep a small ETH buffer on Optimism beyond the estimated cost."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The L1 data fee is charged upfront in ETH on L2, so a balance that only covers the L2 gas part is not enough."
        ],
        "code": {
          "lines": [
            "required = L2 gas x L2 fee + L1 fee (blobGas x blobBaseFee x scalar)",
            "// sender balance must cover the sum",
            "// if blob base fee spikes -> L1 fee larger than estimate",
            "// fix: keep a buffer in ETH on Optimism"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet covered only the L2 gas and had no margin for the L1 fee.",
          "A blob fee spike raised the L1 fee after the transaction was estimated.",
          "The account was a smart wallet and the fee was taken from a balance below the prepayment."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep a small ETH buffer on Optimism beyond the estimated cost.",
          "Re-estimate the fee right before sending during volatility.",
          "Read the L1 fee from the GasPriceOracle predeploy to see the current component."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a transaction on Optimism fail with the L1 fee exceeding the balance?",
        "a": "An OP Stack transaction prepays its L1 data fee from the sender, so the sender needs enough ETH on L2 to cover the L2 gas plus the L1 fee at the moment of execution. If the blob base fee rose between estimation and execution the prepayment can exceed the balance, and the transaction fails before the call runs."
      },
      {
        "q": "Is the unused L1 fee refunded?",
        "a": "If the actual L1 fee is lower than the prepayment, the difference is credited back to the sender."
      },
      {
        "q": "Does the L1 fee apply to failed transactions?",
        "a": "Yes, the L1 data fee is still charged because the transaction data is posted."
      },
      {
        "q": "Why does it vary so much?",
        "a": "It follows the L1 blob base fee, which moves with how much data rollups post to Ethereum."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-arbitrum-gas-price-floor-arbos.html",
        "t": "What sets the minimum gas price on Arbitrum?",
        "d": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that…"
      },
      {
        "h": "/qa/crypto-zksync-fee-estimation-failed.html",
        "t": "Why does zkSync Era say 'Fee estimation failed' or reject a transaction for low gas?",
        "d": "zkSync Era charges two fee components, an L2 execution fee and an L1 security fee for publishing calldata to Ethereum, so the wallet must…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-sequencer-fee-vault-revenue",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Where do Optimism's sequencer fees go?",
    "shortQ": "On the OP Stack the L2 transaction fees collect in the SequencerFeeVault predeploy at the same well known address, and the operator of the chain withdraws them to the L1 wallet set for that vault. The L1 data fee portion is used to pay Ethereum for posting data, while the L2 portion is the sequencer's revenue and, for OP Mainnet, part of the Collective's economy.",
    "title": "Optimism Sequencer Revenue and Fee Vault | AutoCat",
    "desc": "On the OP Stack the L2 transaction fees collect in the SequencerFeeVault predeploy at the same well known address, and the operator of the chain withdraws them to the L1 wallet set for that vault.",
    "keywords": "crypto optimism sequencer fee vault, ethereum · arbitrum & optimism, where do optimism's sequencer fees go",
    "lede": "The fee vault collects the fees on L2 and forwards them to the chain operator's L1 address.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "On the OP Stack the L2 transaction fees collect in the SequencerFeeVault predeploy at the same well known address, and the operator of the chain withdraws them to the L1 wallet set for that vault."
      },
      {
        "b": "Common trigger.",
        "t": "A user expected the fee to be burned like Ethereum's base fee and could not find the burn."
      },
      {
        "b": "What fixes it.",
        "t": "Read the SequencerFeeVault balance and its L1 recipient from the predeploy."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The fee vault collects the fees on L2 and forwards them to the chain operator's L1 address."
        ],
        "code": {
          "lines": [
            "SequencerFeeVault predeploy: 0x4200000000000000000000000000000000000011",
            "fees accumulate -> withdraw to L1 recipient",
            "// L1 data fee pays Ethereum posting cost",
            "// remainder is the chain operator's revenue"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user expected the fee to be burned like Ethereum's base fee and could not find the burn.",
          "The vault's L1 recipient was assumed to be the same address as the sequencer.",
          "A test looked at the wrong predeploy address for the fee vault."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the SequencerFeeVault balance and its L1 recipient from the predeploy.",
          "Remember L2 fees on OP Stack go to the fee vault and the operator, not to burn.",
          "Check the chain's documentation for its own fee distribution policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do Optimism's sequencer fees go?",
        "a": "On the OP Stack the L2 transaction fees collect in the SequencerFeeVault predeploy at the same well known address, and the operator of the chain withdraws them to the L1 wallet set for that vault. The L1 data fee portion is used to pay Ethereum for posting data, while the L2 portion is the sequencer's revenue and, for OP Mainnet, part of the Collective's economy."
      },
      {
        "q": "Is any part of Optimism's fee burned?",
        "a": "On OP Stack chains the L2 fee goes to the fee vault; some chains configure a burn share in their rules."
      },
      {
        "q": "Who owns the fee vault?",
        "a": "The chain operator's governance, which can withdraw the accumulated fees to L1."
      },
      {
        "q": "Does the L1 data fee go to the operator too?",
        "a": "It is used to cover the cost of posting data to Ethereum, so it largely flows back to L1 gas."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-zksync-era-transaction-type-113.html",
        "t": "What is zkSync Era's transaction type 113?",
        "d": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput,…"
      },
      {
        "h": "/qa/crypto-zksync-era-pubdata-gas-limit.html",
        "t": "What is gasPerPubdataByteLimit on zkSync Era?",
        "d": "On zkSync Era every state change produces pubdata that the batch posts to Ethereum, and the transaction's gasPerPubdataByteLimit says how…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-estimate-gas-fails-but-tx-succeeds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "Why does eth_estimateGas fail on Arbitrum while the transaction still succeeds?",
    "shortQ": "On Arbitrum eth_estimateGas can revert because the node applies the L1 data fee and the gas price floor differently from a real transaction, or because the estimate is run against a state that has not yet sequenced the sender's previous transaction. A transaction with an explicit gas limit can still succeed, so an estimate failure is not always a real revert.",
    "title": "Arbitrum estimateGas Fail but Transaction Succeeds | AutoCat",
    "desc": "On Arbitrum eth_estimateGas can revert because the node applies the L1 data fee and the gas price floor differently from a real transaction, or because the estimate is run against a state that has…",
    "keywords": "crypto arbitrum estimate gas fails, ethereum · arbitrum & optimism, why does eth_estimategas fail on arbitrum while the transaction still succeeds",
    "lede": "The estimator simulates at the current L2 state and includes fee rules, and a mismatch in either one can make the estimate fail while execution would pass.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Arbitrum eth_estimateGas can revert because the node applies the L1 data fee and the gas price floor differently from a real transaction, or because the estimate is run against a state that has not yet sequenced the sender's previous transaction."
      },
      {
        "b": "Most common cause.",
        "t": "An earlier transaction from the same account was still pending and the estimate saw the old nonce."
      },
      {
        "b": "The fix.",
        "t": "Wait for earlier transactions to be sequenced before estimating."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The estimator simulates at the current L2 state and includes fee rules, and a mismatch in either one can make the estimate fail while execution would pass."
        ],
        "code": {
          "lines": [
            "// estimate fails: reasons",
            "1. pending earlier nonce not yet sequenced",
            "2. L1 fee / gas price floor difference in estimate",
            "3. state changes between estimate and send",
            "// fallback: simulateTransaction or a manual limit with buffer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An earlier transaction from the same account was still pending and the estimate saw the old nonce.",
          "The estimate applied a fee rule that made it fail on a balance check.",
          "The state changed between the estimate and the actual transaction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for earlier transactions to be sequenced before estimating.",
          "Use a simulation call or a manual gas limit with a buffer when estimation is unreliable.",
          "Read the revert reason from the error data before assuming the transaction is broken."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does eth_estimateGas fail on Arbitrum while the transaction still succeeds?",
        "a": "On Arbitrum eth_estimateGas can revert because the node applies the L1 data fee and the gas price floor differently from a real transaction, or because the estimate is run against a state that has not yet sequenced the sender's previous transaction. A transaction with an explicit gas limit can still succeed, so an estimate failure is not always a real revert."
      },
      {
        "q": "Does a failed estimate cost anything?",
        "a": "No, estimation is a read call and does not submit a transaction."
      },
      {
        "q": "How much buffer should I add?",
        "a": "A small margin on the estimated gas, plus enough ETH for the L1 data fee."
      },
      {
        "q": "Should I resend with a higher gas limit?",
        "a": "Yes, if the revert reason is gas related and the balance covers the fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-scroll-bytecode-evm-compatibility.html",
        "t": "Does Scroll require special compilation like zkSync Era?",
        "d": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll…"
      },
      {
        "h": "/qa/crypto-optimism-deposit-erc20-standard-bridge.html",
        "t": "How do I deposit an ERC-20 token from Ethereum to Optimism?",
        "d": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To.…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-pos-pol-gas-token-after-migration",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Does Polygon use MATIC or POL for gas after the token migration?",
    "shortQ": "Polygon migrated MATIC to POL as the chain's native gas token, so POL pays gas on Polygon PoS and the old MATIC ticker is replaced by POL on exchanges and wallets. Contracts and RPCs still refer to the native token at the zero address with 18 decimals, so any code that treats the gas token as MATIC only needs the name updated.",
    "title": "Polygon POL vs MATIC Gas Token After Migration | AutoCat",
    "desc": "Polygon migrated MATIC to POL as the chain's native gas token, so POL pays gas on Polygon PoS and the old MATIC ticker is replaced by POL on exchanges and wallets.",
    "keywords": "crypto polygon pos pol gas, ethereum · polygon & bsc, does polygon use matic or pol for gas after the token migration",
    "lede": "POL replaced MATIC one to one as the native asset, and the address of the native balance did not change.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Polygon migrated MATIC to POL as the chain's native gas token, so POL pays gas on Polygon PoS and the old MATIC ticker is replaced by POL on exchanges and wallets."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet still showed MATIC and the user thought the migration had not happened."
      },
      {
        "b": "What to do.",
        "t": "Treat POL and MATIC as the same native asset at the same address after the migration."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "POL replaced MATIC one to one as the native asset, and the address of the native balance did not change."
        ],
        "code": {
          "lines": [
            "native token address: 0x0000000000000000000000000000000000001010 (precompile balance)",
            "decimals: 18",
            "MATIC -> POL 1:1 migration",
            "// wallets show POL; contract calls to the native balance unchanged"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet still showed MATIC and the user thought the migration had not happened.",
          "An exchange credited POL but a contract checked only the MATIC ticker.",
          "A bridge withdrawal of MATIC arrived as POL and the user followed an old guide."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat POL and MATIC as the same native asset at the same address after the migration.",
          "Update token lists and labels to POL in apps and dashboards.",
          "Check the exchange's support page for POL deposit and withdrawal networks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Polygon use MATIC or POL for gas after the token migration?",
        "a": "Polygon migrated MATIC to POL as the chain's native gas token, so POL pays gas on Polygon PoS and the old MATIC ticker is replaced by POL on exchanges and wallets. Contracts and RPCs still refer to the native token at the zero address with 18 decimals, so any code that treats the gas token as MATIC only needs the name updated."
      },
      {
        "q": "Is MATIC still usable on Polygon PoS?",
        "a": "MATIC was migrated to POL one to one, so POL is the native token going forward."
      },
      {
        "q": "Does the contract address change?",
        "a": "No, the native gas balance is still accessed the same way through the chain's precompile."
      },
      {
        "q": "What about MATIC on Ethereum?",
        "a": "The L1 MATIC token migrated to POL through the official migration contract."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
        "d": "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-pos-withdrawal-duration",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How long does a Polygon PoS withdrawal to Ethereum take?",
    "shortQ": "A Polygon PoS withdrawal burns the token on Polygon and then waits for a checkpoint, which finalizes roughly every 30 minutes to a few hours on Ethereum, after which the withdrawal can be claimed on L1 with a proof. The whole process usually takes a few hours rather than minutes, and it can take longer if checkpoints are delayed.",
    "title": "Polygon PoS Withdrawal Time: Checkpoints | AutoCat",
    "desc": "A Polygon PoS withdrawal burns the token on Polygon and then waits for a checkpoint, which finalizes roughly every 30 minutes to a few hours on Ethereum, after which the withdrawal can be claimed on…",
    "keywords": "crypto polygon pos withdrawal duration, ethereum · polygon & bsc, how long does a polygon pos withdrawal to ethereum take",
    "lede": "Polygon PoS is a sidechain whose state is periodically committed to Ethereum by checkpoints, and a withdrawal needs one of those checkpoints before it can be claimed.",
    "short": [
      {
        "b": "In short.",
        "t": "A Polygon PoS withdrawal burns the token on Polygon and then waits for a checkpoint, which finalizes roughly every 30 minutes to a few hours on Ethereum, after which the withdrawal can be claimed on L1 with a proof."
      },
      {
        "b": "Usual trigger.",
        "t": "The user tried to claim right after the burn and no checkpoint covered it yet."
      },
      {
        "b": "How to resolve it.",
        "t": "Wait for a checkpoint that covers your burn transaction before claiming."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Polygon PoS is a sidechain whose state is periodically committed to Ethereum by checkpoints, and a withdrawal needs one of those checkpoints before it can be claimed."
        ],
        "code": {
          "lines": [
            "1. withdraw on Polygon (burn / lock)",
            "2. wait for checkpoint on Ethereum (~30 min to hours)",
            "3. claim on RootChainManager (proof built from checkpoint)",
            "// check: checkpoint block on L1"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user tried to claim right after the burn and no checkpoint covered it yet.",
          "The proof was built from the wrong checkpoint block and the claim reverted.",
          "The withdrawal was of a bridged token whose L1 contract had a different claim flow."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for a checkpoint that covers your burn transaction before claiming.",
          "Use the official bridge UI to build the proof from the right checkpoint.",
          "Check the checkpoint status on the Polygon bridge page if the claim keeps failing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a Polygon PoS withdrawal to Ethereum take?",
        "a": "A Polygon PoS withdrawal burns the token on Polygon and then waits for a checkpoint, which finalizes roughly every 30 minutes to a few hours on Ethereum, after which the withdrawal can be claimed on L1 with a proof. The whole process usually takes a few hours rather than minutes, and it can take longer if checkpoints are delayed."
      },
      {
        "q": "Is the withdrawal instant?",
        "a": "No, it waits for a checkpoint to be posted to Ethereum and then needs a claim."
      },
      {
        "q": "What is a checkpoint?",
        "a": "A commitment of Polygon's state root to Ethereum, which the bridge uses to prove your withdrawal."
      },
      {
        "q": "Does claiming cost L1 gas?",
        "a": "Yes, the claim is an Ethereum transaction and the claimant pays its gas."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      }
    ]
  },
  {
    "slug": "crypto-polygon-pos-vs-zkevm-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What is the difference between Polygon PoS and Polygon zkEVM?",
    "shortQ": "Polygon PoS is a sidechain secured by its own validator set that posts checkpoints to Ethereum, while Polygon zkEVM is a zero-knowledge rollup that posts proofs of state transitions to Ethereum. That means PoS is faster and cheaper but has its own consensus trust assumption, and zkEVM inherits Ethereum security at a higher cost and complexity.",
    "title": "Polygon PoS vs Polygon zkEVM | AutoCat",
    "desc": "Polygon PoS is a sidechain secured by its own validator set that posts checkpoints to Ethereum, while Polygon zkEVM is a zero-knowledge rollup that posts proofs of state transitions to Ethereum.",
    "keywords": "crypto polygon pos vs zkevm, ethereum · polygon & bsc, what is the difference between polygon pos and polygon zkevm",
    "lede": "PoS is a sidechain with its own PoS validators, and zkEVM is a rollup whose correctness is proven to Ethereum.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Polygon PoS is a sidechain secured by its own validator set that posts checkpoints to Ethereum, while Polygon zkEVM is a zero-knowledge rollup that posts proofs of state transitions to Ethereum."
      },
      {
        "b": "Common trigger.",
        "t": "A user bridged to the wrong Polygon network and could not find the funds."
      },
      {
        "b": "What fixes it.",
        "t": "Pick the network by its chain id and confirm it in the wallet before bridging."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "PoS is a sidechain with its own PoS validators, and zkEVM is a rollup whose correctness is proven to Ethereum."
        ],
        "table": {
          "head": [
            "Item",
            "Polygon PoS",
            "Polygon zkEVM"
          ],
          "rows": [
            [
              "Type",
              "Sidechain",
              "ZK rollup"
            ],
            [
              "Security",
              "Polygon validator set",
              "Ethereum via validity proofs"
            ],
            [
              "Withdrawal",
              "Checkpoint + claim",
              "Prove and finalize after finality"
            ],
            [
              "Gas token",
              "POL",
              "ETH"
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
          "A user bridged to the wrong Polygon network and could not find the funds.",
          "A contract audited for PoS was deployed to zkEVM without testing its zk-specific differences.",
          "The fee estimate used PoS gas token rules on zkEVM where gas is paid in ETH."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pick the network by its chain id and confirm it in the wallet before bridging.",
          "Check the chain's differencessuch as opcode support and gas token before deploying.",
          "Test on the matching testnet for the network you target."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Polygon PoS and Polygon zkEVM?",
        "a": "Polygon PoS is a sidechain secured by its own validator set that posts checkpoints to Ethereum, while Polygon zkEVM is a zero-knowledge rollup that posts proofs of state transitions to Ethereum. That means PoS is faster and cheaper but has its own consensus trust assumption, and zkEVM inherits Ethereum security at a higher cost and complexity."
      },
      {
        "q": "Is Polygon PoS a rollup?",
        "a": "No, it is a sidechain secured by its own validator set with checkpoints to Ethereum."
      },
      {
        "q": "Does zkEVM use MATIC or POL for gas?",
        "a": "Polygon zkEVM charges gas in ETH because ETH is its native token, unlike Polygon PoS which uses POL."
      },
      {
        "q": "Which one is cheaper?",
        "a": "PoS is generally cheaper for small transactions, while zkEVM's cost includes its proof settlement."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-minimum-gas-price-30-gwei",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Why does Polygon PoS have a minimum gas price around 30 gwei?",
    "shortQ": "Polygon PoS enforces a protocol-level minimum gas price, historically around 30 gwei, so a transaction below that floor is rejected and will not be included no matter how the fee market moves. The floor protects validators from spam and is set by governance, so check the current value on the chain's docs rather than assume 30 is still exact.",
    "title": "Polygon PoS Minimum Gas Price Explained | AutoCat",
    "desc": "Polygon PoS enforces a protocol-level minimum gas price, historically around 30 gwei, so a transaction below that floor is rejected and will not be included no matter how the fee market moves.",
    "keywords": "crypto polygon minimum gas price, ethereum · polygon & bsc, why does polygon pos have a minimum gas price around 30 gwei",
    "lede": "The gas price floor is a chain parameter, so a low-fee transaction fails at submission or stays pending forever.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Polygon PoS enforces a protocol-level minimum gas price, historically around 30 gwei, so a transaction below that floor is rejected and will not be included no matter how the fee market moves."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction was sent at the Ethereum-style low fee and was rejected by Polygon nodes."
      },
      {
        "b": "The fix.",
        "t": "Set the gas price at or above the chain's current minimum."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The gas price floor is a chain parameter, so a low-fee transaction fails at submission or stays pending forever."
        ],
        "code": {
          "lines": [
            "// minimum gas price is a validator/chain parameter",
            "tx.gasPrice < minGasPrice -> rejected",
            "// polygon docs: minimum gas price value",
            "// Bor client has a min-gas-price flag per validator"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction was sent at the Ethereum-style low fee and was rejected by Polygon nodes.",
          "The wallet's fee estimate was below the floor because it read a stale setting.",
          "A contract call with a tight gas price failed during a quiet period."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set the gas price at or above the chain's current minimum.",
          "Read the minimum from the chain documentation or a node's response.",
          "Do not lower the gas price to save fees on Polygon PoS; below the floor the transaction never lands."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Polygon PoS have a minimum gas price around 30 gwei?",
        "a": "Polygon PoS enforces a protocol-level minimum gas price, historically around 30 gwei, so a transaction below that floor is rejected and will not be included no matter how the fee market moves. The floor protects validators from spam and is set by governance, so check the current value on the chain's docs rather than assume 30 is still exact."
      },
      {
        "q": "Can the minimum change?",
        "a": "Yes, it is governed and can be changed by validator or governance decisions."
      },
      {
        "q": "Does the minimum apply to Polygon zkEVM?",
        "a": "No, Polygon zkEVM is a separate chain with its own gas token and rules, so the PoS minimum does not apply there."
      },
      {
        "q": "Is a higher price accepted?",
        "a": "Yes, any gas price at or above the chain minimum is accepted by Polygon PoS validators and can be included in a block."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-bsc-validator-count-posa",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Why does BNB Smart Chain have only 21 validators?",
    "shortQ": "BNB Smart Chain uses Proof of Staked Authority, where a limited set of active validators proposed by staking and elected by the chain take turns producing blocks, and the set is currently 21. That small set gives fast blocks and low fees, but it is a more centralized trust model than Ethereum's large validator set, which is a trade-off users should understand.",
    "title": "BSC Validators: 21 Validators and PoSA | AutoCat",
    "desc": "BNB Smart Chain uses Proof of Staked Authority, where a limited set of active validators proposed by staking and elected by the chain take turns producing blocks, and the set is currently 21.",
    "keywords": "crypto bsc validator count posa, ethereum · polygon & bsc, why does bnb smart chain have only 21 validators",
    "lede": "PoSA trades validator count for speed and low cost, and the active set size is a governance parameter.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "BNB Smart Chain uses Proof of Staked Authority, where a limited set of active validators proposed by staking and elected by the chain take turns producing blocks, and the set is currently 21."
      },
      {
        "b": "Why it happens.",
        "t": "A protocol assumed Ethereum-level decentralization without accounting for BSC's validator set."
      },
      {
        "b": "What to do.",
        "t": "Account for the smaller validator set when choosing a chain for high-value contracts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "PoSA trades validator count for speed and low cost, and the active set size is a governance parameter."
        ],
        "code": {
          "lines": [
            "consensus: Proof of Staked Authority (PoSA)",
            "active validators: 21 (current set size)",
            "block time ~3 s, finality via BFT-like voting",
            "// validators stake BNB and are elected"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A protocol assumed Ethereum-level decentralization without accounting for BSC's validator set.",
          "A bridge relied on BSC finality with a different security assumption than L1 Ethereum.",
          "The user expected slashing and validator exit rules like Ethereum's, which differ on BSC."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Account for the smaller validator set when choosing a chain for high-value contracts.",
          "Check the current active validator list and voting rules for BSC.",
          "Use cross-chain bridges with awareness of each chain's own security model."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does BNB Smart Chain have only 21 validators?",
        "a": "BNB Smart Chain uses Proof of Staked Authority, where a limited set of active validators proposed by staking and elected by the chain take turns producing blocks, and the set is currently 21. That small set gives fast blocks and low fees, but it is a more centralized trust model than Ethereum's large validator set, which is a trade-off users should understand."
      },
      {
        "q": "Can the validator count change?",
        "a": "Yes, the active set size is a governance parameter that can be adjusted."
      },
      {
        "q": "How are validators chosen?",
        "a": "BNB holders and validators stake, and the chain elects the active set by stake-based voting."
      },
      {
        "q": "Does BSC use BNB for gas?",
        "a": "Yes, BNB is the native gas token on both BNB Smart Chain and opBNB, so gas fees are paid in BNB."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-polygon-pos-withdrawal-checkpoint-claim.html",
        "t": "Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?",
        "d": "A Polygon PoS withdrawal burns the tokens on Polygon and has to wait for a checkpoint that commits Polygon's state to Ethereum; once the…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-bsc-opbnb-l2-vs-bsc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What is opBNB and how does it differ from BNB Smart Chain?",
    "shortQ": "opBNB is an OP Stack based L2 that settles to BNB Smart Chain, so it uses the OP Stack rollup architecture with BNB as the gas token instead of ETH, while BSC is the L1 that secures it. Deposits and withdrawals between the two use the OP Stack bridge, and opBNB has faster blocks and lower fees but inherits the security assumptions of both the OP Stack and BSC.",
    "title": "opBNB vs BSC: The BNB L2 Explained | AutoCat",
    "desc": "opBNB is an OP Stack based L2 that settles to BNB Smart Chain, so it uses the OP Stack rollup architecture with BNB as the gas token instead of ETH, while BSC is the L1 that secures it.",
    "keywords": "crypto bsc opbnb l2 vs, ethereum · polygon & bsc, what is opbnb and how does it differ from bnb smart chain",
    "lede": "opBNB is a rollup whose parent is BSC rather than Ethereum, which changes the gas token and the bridge contracts.",
    "short": [
      {
        "b": "In short.",
        "t": "opBNB is an OP Stack based L2 that settles to BNB Smart Chain, so it uses the OP Stack rollup architecture with BNB as the gas token instead of ETH, while BSC is the L1 that secures it."
      },
      {
        "b": "Usual trigger.",
        "t": "The user bridged from Ethereum to opBNB directly instead of going through BSC."
      },
      {
        "b": "How to resolve it.",
        "t": "Get BNB for gas on opBNB through the bridge from BSC."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "opBNB is a rollup whose parent is BSC rather than Ethereum, which changes the gas token and the bridge contracts."
        ],
        "table": {
          "head": [
            "Item",
            "BSC (L1)",
            "opBNB (L2)"
          ],
          "rows": [
            [
              "Architecture",
              "PoSA sidechain",
              "OP Stack rollup"
            ],
            [
              "Gas token",
              "BNB",
              "BNB"
            ],
            [
              "Settles to",
              "itself",
              "BSC"
            ],
            [
              "Bridge",
              "BNB bridge to Ethereum",
              "OP Stack style bridge to BSC"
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
          "The user bridged from Ethereum to opBNB directly instead of going through BSC.",
          "The wallet needed BNB for gas on opBNB and the user held nothing there.",
          "The OP Stack bridge addresses on BSC were assumed to be the same as on Ethereum."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get BNB for gas on opBNB through the bridge from BSC.",
          "Use the opBNB bridge from BSC and the chain's own RPC and chain id.",
          "Confirm which bridge contracts opBNB uses before sending funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is opBNB and how does it differ from BNB Smart Chain?",
        "a": "opBNB is an OP Stack based L2 that settles to BNB Smart Chain, so it uses the OP Stack rollup architecture with BNB as the gas token instead of ETH, while BSC is the L1 that secures it. Deposits and withdrawals between the two use the OP Stack bridge, and opBNB has faster blocks and lower fees but inherits the security assumptions of both the OP Stack and BSC."
      },
      {
        "q": "Is opBNB secured by BNB Smart Chain?",
        "a": "Yes, it settles to BSC and depends on BSC's validators as well as its own sequencer."
      },
      {
        "q": "Does opBNB use BNB gas?",
        "a": "Yes, gas on opBNB is paid in BNB even though opBNB is an L2 that settles to BNB Smart Chain."
      },
      {
        "q": "How long do withdrawals from opBNB take?",
        "a": "They follow the OP Stack challenge period configured for opBNB before finalizing on BSC."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-bsc-sandwich-attacks-common",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Why are sandwich attacks so common on BSC?",
    "shortQ": "BNB Smart Chain has low fees and a relatively open mempool with public RPCs, which lets searchers see pending swaps and place a buy before and a sell after them cheaply. The small validator set with block times around three seconds also makes ordering predictable, so setting realistic slippage and using private RPC routes are the usual defences.",
    "title": "BSC Sandwich Attacks: Why They Are Common | AutoCat",
    "desc": "BNB Smart Chain has low fees and a relatively open mempool with public RPCs, which lets searchers see pending swaps and place a buy before and a sell after them cheaply.",
    "keywords": "crypto bsc sandwich attacks common, ethereum · polygon & bsc, why are sandwich attacks so common on bsc",
    "lede": "Cheap transactions and visible pending swaps make the front run plus back run profitable even on small trades.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "BNB Smart Chain has low fees and a relatively open mempool with public RPCs, which lets searchers see pending swaps and place a buy before and a sell after them cheaply."
      },
      {
        "b": "Common trigger.",
        "t": "The swap was sent through a public RPC with a high slippage tolerance."
      },
      {
        "b": "What fixes it.",
        "t": "Keep slippage as tight as the trade allows to make a sandwich unprofitable."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Cheap transactions and visible pending swaps make the front run plus back run profitable even on small trades."
        ],
        "code": {
          "lines": [
            "pending swap (visible) -> searcher buy -> victim swap -> searcher sell",
            "// victim receives less due to price move and slippage",
            "// defences: tight slippage, private/MEV-protected RPC, split trades"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The swap was sent through a public RPC with a high slippage tolerance.",
          "A large trade on a thin PancakeSwap pool moved the price enough to make a sandwich profitable.",
          "The wallet routed through an aggregator without MEV protection on BSC."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep slippage as tight as the trade allows to make a sandwich unprofitable.",
          "Use a private or MEV-protected RPC endpoint for swaps on BSC.",
          "Split large trades or use limit orders instead of market swaps."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are sandwich attacks so common on BSC?",
        "a": "BNB Smart Chain has low fees and a relatively open mempool with public RPCs, which lets searchers see pending swaps and place a buy before and a sell after them cheaply. The small validator set with block times around three seconds also makes ordering predictable, so setting realistic slippage and using private RPC routes are the usual defences."
      },
      {
        "q": "Does it happen on all BSC trades?",
        "a": "No, small trades with tight slippage are rarely worth sandwiching."
      },
      {
        "q": "Does a sandwich steal my tokens?",
        "a": "The searcher profits from the worse price you accepted; the swap still executes."
      },
      {
        "q": "Can a wallet prevent it?",
        "a": "MEV-protected routing and tight slippage reduce the exposure substantially."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      }
    ]
  },
  {
    "slug": "crypto-bsc-pancakeswap-v2-vs-v3",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What is the difference between PancakeSwap v2 and v3 pools?",
    "shortQ": "PancakeSwap v2 pools use the constant-product x times y equals k model with liquidity spread across the whole price curve, while v3 pools are concentrated liquidity positions where a provider chooses a price range and earns fees only inside it. v3 usually gives better prices and higher fee efficiency on liquid pairs, but a v2 pool can be simpler and sometimes deeper for new tokens.",
    "title": "PancakeSwap v2 vs v3 Pools | AutoCat",
    "desc": "PancakeSwap v2 pools use the constant-product x times y equals k model with liquidity spread across the whole price curve, while v3 pools are concentrated liquidity positions where a provider chooses…",
    "keywords": "crypto bsc pancakeswap v2 vs, ethereum · polygon & bsc, what is the difference between pancakeswap v2 and v3 pools",
    "lede": "The v2 and v3 programs are separate pools with different fee tiers and liquidity math, so the same pair can have different prices on each.",
    "short": [
      {
        "b": "The short answer.",
        "t": "PancakeSwap v2 pools use the constant-product x times y equals k model with liquidity spread across the whole price curve, while v3 pools are concentrated liquidity positions where a provider chooses a price range and earns fees only inside it."
      },
      {
        "b": "Most common cause.",
        "t": "The trade was quoted on v2 while most liquidity sat in the v3 tiers."
      },
      {
        "b": "The fix.",
        "t": "Compare quotes from an aggregator that covers both v2 and v3 for the pair."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The v2 and v3 programs are separate pools with different fee tiers and liquidity math, so the same pair can have different prices on each."
        ],
        "table": {
          "head": [
            "Item",
            "v2 (AMM)",
            "v3 (concentrated)"
          ],
          "rows": [
            [
              "Liquidity",
              "Full range, fungible LP",
              "Range positions as NFTs"
            ],
            [
              "Fee tiers",
              "Fixed",
              "Multiple tiers"
            ],
            [
              "Price impact",
              "Higher for large trades",
              "Lower in range"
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
          "The trade was quoted on v2 while most liquidity sat in the v3 tiers.",
          "A liquidity provider earned no fees in v3 because the price moved out of their range.",
          "The router tried to use a fee tier that the pair does not have."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare quotes from an aggregator that covers both v2 and v3 for the pair.",
          "For v3 liquidity, choose a range that covers the expected price path.",
          "Check which factory and fee tier a pool belongs to before building a transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between PancakeSwap v2 and v3 pools?",
        "a": "PancakeSwap v2 pools use the constant-product x times y equals k model with liquidity spread across the whole price curve, while v3 pools are concentrated liquidity positions where a provider chooses a price range and earns fees only inside it. v3 usually gives better prices and higher fee efficiency on liquid pairs, but a v2 pool can be simpler and sometimes deeper for new tokens."
      },
      {
        "q": "Do v2 and v3 share liquidity?",
        "a": "No, they are separate pool contracts and do not share reserves."
      },
      {
        "q": "Which is better for new tokens?",
        "a": "Often a v2 pool is used at launch, while v3 pools appear as liquidity matures."
      },
      {
        "q": "Are v3 LP tokens NFTs?",
        "a": "Yes, a v3 position is a non-fungible token representing your range."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      }
    ]
  },
  {
    "slug": "crypto-tron-energy-rental-market",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How does Tron energy rental work for TRC-20 transfers?",
    "shortQ": "TRC-20 transfers on Tron consume energy, and an account without enough energy burns TRX at a much higher cost, so a market rents delegated energy from stakers for a short period. The renter pays a fee and the staker delegates energy to the renter's address, which makes the USDT transfer cost far less than burning TRX.",
    "title": "Tron Energy Rental for USDT Transfers | AutoCat",
    "desc": "TRC-20 transfers on Tron consume energy, and an account without enough energy burns TRX at a much higher cost, so a market rents delegated energy from stakers for a short period.",
    "keywords": "crypto tron energy rental market, ethereum · polygon & bsc, how does tron energy rental work for trc-20 transfers",
    "lede": "Energy is a staking-derived resource, and renting it is cheaper than paying the burn price for a single transfer.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "TRC-20 transfers on Tron consume energy, and an account without enough energy burns TRX at a much higher cost, so a market rents delegated energy from stakers for a short period."
      },
      {
        "b": "Why it happens.",
        "t": "The user sent USDT without energy and the wallet burned far more TRX than expected."
      },
      {
        "b": "What to do.",
        "t": "Rent energy or freeze TRX before sending large amounts of USDT on Tron."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Energy is a staking-derived resource, and renting it is cheaper than paying the burn price for a single transfer."
        ],
        "code": {
          "lines": [
            "USDT (TRC-20) transfer -> consumes energy ~13,000-65,000",
            "no energy -> burn TRX at ~420 SUN per energy",
            "rent energy: delegator delegates energy to your address",
            "// also: freeze TRX yourself to get energy"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent USDT without energy and the wallet burned far more TRX than expected.",
          "The rental service delegated energy for too short a period and the transfer landed after it expired.",
          "The account's bandwidth was also exhausted and additional TRX was burned."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Rent energy or freeze TRX before sending large amounts of USDT on Tron.",
          "Check that the delegation is active before sending the transfer.",
          "Keep a little TRX for bandwidth and any remaining burn."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Tron energy rental work for TRC-20 transfers?",
        "a": "TRC-20 transfers on Tron consume energy, and an account without enough energy burns TRX at a much higher cost, so a market rents delegated energy from stakers for a short period. The renter pays a fee and the staker delegates energy to the renter's address, which makes the USDT transfer cost far less than burning TRX."
      },
      {
        "q": "What does energy do?",
        "a": "Energy pays the computational cost of contract calls such as TRC-20 transfers."
      },
      {
        "q": "Is renting energy safe?",
        "a": "Choose a known rental service and check the delegation transaction on an explorer."
      },
      {
        "q": "Can I get energy by freezing TRX?",
        "a": "Yes, freezing TRX yields energy in proportion to the amount frozen."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      }
    ]
  },
  {
    "slug": "crypto-gnosis-chain-xdai-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What token pays gas on the Gnosis Chain?",
    "shortQ": "Gas on Gnosis Chain is paid in xDAI, which is the bridged DAI stablecoin used as the native token of the chain, and the governance token GNO is a separate asset. That is why gas prices on Gnosis look like dollar amounts and why a wallet needs xDAI rather than GNO to send transactions.",
    "title": "Gnosis Chain Gas Token: xDAI Explained | AutoCat",
    "desc": "Gas on Gnosis Chain is paid in xDAI, which is the bridged DAI stablecoin used as the native token of the chain, and the governance token GNO is a separate asset.",
    "keywords": "crypto gnosis chain xdai gas, ethereum · polygon & bsc, what token pays gas on the gnosis chain",
    "lede": "Gnosis Chain chose a stablecoin as its native gas token, so transaction fees are denominated in a dollar-pegged asset.",
    "short": [
      {
        "b": "In short.",
        "t": "Gas on Gnosis Chain is paid in xDAI, which is the bridged DAI stablecoin used as the native token of the chain, and the governance token GNO is a separate asset."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet held GNO and could not send a transaction on Gnosis."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep xDAI on Gnosis for gas."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Gnosis Chain chose a stablecoin as its native gas token, so transaction fees are denominated in a dollar-pegged asset."
        ],
        "code": {
          "lines": [
            "native gas token: xDAI (bridged DAI)",
            "GNO: governance and staking token (separate)",
            "// wallet needs xDAI for gas",
            "// bridge DAI from Ethereum -> xDAI on Gnosis"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet held GNO and could not send a transaction on Gnosis.",
          "DAI bridged from Ethereum arrived as the native gas token xDAI and the user looked for a separate ERC-20 balance.",
          "An app displayed fees in GNO based on the token name and confused the user."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep xDAI on Gnosis for gas.",
          "Bridge DAI from Ethereum through the Gnosis bridge to get native xDAI.",
          "Remember GNO is governance and not the gas token."
        ]
      }
    ],
    "faq": [
      {
        "q": "What token pays gas on the Gnosis Chain?",
        "a": "Gas on Gnosis Chain is paid in xDAI, which is the bridged DAI stablecoin used as the native token of the chain, and the governance token GNO is a separate asset. That is why gas prices on Gnosis look like dollar amounts and why a wallet needs xDAI rather than GNO to send transactions."
      },
      {
        "q": "Is xDAI the same as DAI?",
        "a": "xDAI is a bridged representation of DAI that serves as the chain's native token."
      },
      {
        "q": "Can I pay gas in GNO?",
        "a": "No, gas on Gnosis Chain is paid in xDAI, which is the chain's native token, while GNO is only for governance and staking."
      },
      {
        "q": "Does the bridge return DAI if I withdraw?",
        "a": "Yes, the canonical bridge unlocks the DAI that backed xDAI and returns it to the recipient on Ethereum mainnet."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      },
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
        "d": "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses"
      }
    ]
  },
  {
    "slug": "crypto-avalanche-c-chain-gas-token-avax",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What token pays gas on the Avalanche C-Chain?",
    "shortQ": "The Avalanche C-Chain is an EVM chain that pays its gas in AVAX, the same native token used to secure the Avalanche Primary Network. Contracts deploy with standard EVM tooling, and moving assets to the C-Chain from the X-Chain uses the cross-chain transfer with AVAX or the chain's tokens.",
    "title": "Avalanche C-Chain Gas Token: AVAX | AutoCat",
    "desc": "The Avalanche C-Chain is an EVM chain that pays its gas in AVAX, the same native token used to secure the Avalanche Primary Network.",
    "keywords": "crypto avalanche c chain gas, ethereum · polygon & bsc, what token pays gas on the avalanche c-chain",
    "lede": "AVAX is the native gas token of the C-Chain, and the X-Chain and P-Chain share the same asset under their own units.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The Avalanche C-Chain is an EVM chain that pays its gas in AVAX, the same native token used to secure the Avalanche Primary Network."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet moved AVAX to the X-Chain and could not pay for an EVM contract call on the C-Chain."
      },
      {
        "b": "What fixes it.",
        "t": "Keep AVAX on the C-Chain to pay for EVM transactions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "AVAX is the native gas token of the C-Chain, and the X-Chain and P-Chain share the same asset under their own units."
        ],
        "code": {
          "lines": [
            "C-Chain: EVM, chain id 43114, gas token AVAX",
            "X-Chain: UTXO style asset transfers",
            "P-Chain: validators and subnets",
            "// bridge X-Chain to C-Chain with export / import transactions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet moved AVAX to the X-Chain and could not pay for an EVM contract call on the C-Chain.",
          "The user bridged an ERC-20 to the C-Chain and expected AVAX to arrive too.",
          "An app on a subnet L1 assumed AVAX was its gas token when the subnet can have its own."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep AVAX on the C-Chain to pay for EVM transactions.",
          "Cross-chain transfer AVAX from the X-Chain to the C-Chain before using an EVM app.",
          "Check the gas token of a specific Avalanche subnet, since L1 subnets can use a custom token."
        ]
      }
    ],
    "faq": [
      {
        "q": "What token pays gas on the Avalanche C-Chain?",
        "a": "The Avalanche C-Chain is an EVM chain that pays its gas in AVAX, the same native token used to secure the Avalanche Primary Network. Contracts deploy with standard EVM tooling, and moving assets to the C-Chain from the X-Chain uses the cross-chain transfer with AVAX or the chain's tokens."
      },
      {
        "q": "Is the C-Chain the same as the X-Chain?",
        "a": "No, the C-Chain is EVM compatible and the X-Chain is the UTXO based asset chain."
      },
      {
        "q": "Can a subnet have a different gas token?",
        "a": "Yes, Avalanche L1 subnets can configure their own native token for gas."
      },
      {
        "q": "Is AVAX a wrapped token on the C-Chain?",
        "a": "No, AVAX is the native balance of the C-Chain used directly for gas, not a wrapped ERC-20 token."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      }
    ]
  },
  {
    "slug": "crypto-optimism-l2outputoracle-replaced-dispute-game",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum & Optimism",
    "question": "What replaced the L2OutputOracle on Optimism?",
    "shortQ": "The L2OutputOracle was the permissioned contract that stored output roots and was replaced by the DisputeGameFactory and fault proof games, where anyone can propose an output root and dispute it. That means the portal's proof verification now points to a dispute game that has resolved as valid instead of reading a single oracle address.",
    "title": "Optimism L2OutputOracle Replaced by Dispute Game | AutoCat",
    "desc": "The L2OutputOracle was the permissioned contract that stored output roots and was replaced by the DisputeGameFactory and fault proof games, where anyone can propose an output root and dispute it.",
    "keywords": "crypto optimism l2outputoracle replaced dispute, ethereum · arbitrum & optimism, what replaced the l2outputoracle on optimism",
    "lede": "Fault proofs made output roots challengeable, so a factory of games replaced the single trusted oracle contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The L2OutputOracle was the permissioned contract that stored output roots and was replaced by the DisputeGameFactory and fault proof games, where anyone can propose an output root and dispute it."
      },
      {
        "b": "Most common cause.",
        "t": "A script called the removed L2OutputOracle address and got no data or a revert."
      },
      {
        "b": "The fix.",
        "t": "Read the portal's disputeGameFactory and resolve the game that covers your L2 block."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Fault proofs made output roots challengeable, so a factory of games replaced the single trusted oracle contract."
        ],
        "code": {
          "lines": [
            "old: OptimismPortal -> L2OutputOracle.outputRoots(index)",
            "new: OptimismPortal -> DisputeGameFactory(games[gameType])",
            "prove references a gameIndex / rootId that has resolved",
            "// check the portal's disputeGameFactory() getter"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A script called the removed L2OutputOracle address and got no data or a revert.",
          "The withdrawal proof referenced a game that had not finished its challenge window.",
          "The old oracle index was passed where the portal now expects a game reference."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the portal's disputeGameFactory and resolve the game that covers your L2 block.",
          "Wait for the game to resolve as valid before proving.",
          "Update integration code to the current portal interface from the chain's docs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What replaced the L2OutputOracle on Optimism?",
        "a": "The L2OutputOracle was the permissioned contract that stored output roots and was replaced by the DisputeGameFactory and fault proof games, where anyone can propose an output root and dispute it. That means the portal's proof verification now points to a dispute game that has resolved as valid instead of reading a single oracle address."
      },
      {
        "q": "Is the old L2OutputOracle still deployed?",
        "a": "The contract may remain on chain, but the portal no longer uses it for proofs."
      },
      {
        "q": "Can anyone propose an output root now?",
        "a": "Yes, anyone can create a game with a bond, and it must survive challenges to be used."
      },
      {
        "q": "Does this change withdrawal timing?",
        "a": "No, the challenge period still applies to the valid game you reference."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-zksync-era-fee-estimation-failed-causes.html",
        "t": "Why does fee estimation fail on zkSync Era?",
        "d": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input…"
      },
      {
        "h": "/qa/crypto-arbitrum-receipt-l1-block-number.html",
        "t": "Why is my Arbitrum transaction receipt missing or not final?",
        "d": "Arbitrum confirms transactions in L2 within seconds, but a transaction is only L1-final once its L2 block has been posted and confirmed on…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-pos-rpc-block-lag",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Why is my Polygon PoS RPC a few blocks behind other explorers?",
    "shortQ": "Polygon PoS produces blocks every couple of seconds and each public RPC node syncs on its own, so different providers can be a block or two apart at any moment. A read from a lagging node may miss the latest swap or balance; use a provider with a dedicated endpoint or read from the same node for a whole flow.",
    "title": "Polygon PoS RPC Block Lag Explained | AutoCat",
    "desc": "Polygon PoS produces blocks every couple of seconds and each public RPC node syncs on its own, so different providers can be a block or two apart at any moment.",
    "keywords": "crypto polygon pos rpc block, ethereum · polygon & bsc, why is my polygon pos rpc a few blocks behind other explorers",
    "lede": "A blockchain has no single official node, and a lagging replica reflects the state it has already synced.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Polygon PoS produces blocks every couple of seconds and each public RPC node syncs on its own, so different providers can be a block or two apart at any moment."
      },
      {
        "b": "Why it happens.",
        "t": "The read went to a public endpoint that was a few blocks behind the write."
      },
      {
        "b": "What to do.",
        "t": "Read state after a transaction from the same provider or wait a couple of blocks."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "A blockchain has no single official node, and a lagging replica reflects the state it has already synced."
        ],
        "code": {
          "lines": [
            "// compare",
            "getBlockNumber() on provider A -> 70000100",
            "getBlockNumber() on provider B -> 70000102",
            "// use one provider per flow, or a provider SLA for fresh reads"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The read went to a public endpoint that was a few blocks behind the write.",
          "A load balancer routed successive calls to nodes at different heights.",
          "The node was still syncing after a restart."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read state after a transaction from the same provider or wait a couple of blocks.",
          "Use a dedicated RPC endpoint for time-sensitive trading.",
          "Check getBlockNumber or getBlock against the height your transaction was mined at."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Polygon PoS RPC a few blocks behind other explorers?",
        "a": "Polygon PoS produces blocks every couple of seconds and each public RPC node syncs on its own, so different providers can be a block or two apart at any moment. A read from a lagging node may miss the latest swap or balance; use a provider with a dedicated endpoint or read from the same node for a whole flow."
      },
      {
        "q": "Does block lag affect final balances?",
        "a": "No, block lag is only a delay in seeing the latest state; the balance itself is already final on chain."
      },
      {
        "q": "Can I pin the block number?",
        "a": "Yes, pass a block tag to read state at a specific height for consistency."
      },
      {
        "q": "Is the polygon explorer always current?",
        "a": "It may also lag slightly, because it reads from its own nodes."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-bor-heimdall-architecture",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What are Bor and Heimdall in Polygon PoS?",
    "shortQ": "Polygon PoS runs two layers: Bor is the block producing EVM client that executes transactions, and Heimdall is the consensus layer that manages validator sets, checkpoints and staking. A validator runs both clients, and checkpoint transactions from Heimdall to Ethereum are what sync Polygon's blocks to L1.",
    "title": "Polygon PoS: Bor and Heimdall Explained | AutoCat",
    "desc": "Polygon PoS runs two layers: Bor is the block producing EVM client that executes transactions, and Heimdall is the consensus layer that manages validator sets, checkpoints and staking.",
    "keywords": "crypto polygon bor heimdall architecture, ethereum · polygon & bsc, what are bor and heimdall in polygon pos",
    "lede": "Bor executes and Heimdall governs; checkpoints written by Heimdall are what make withdrawals provable on Ethereum.",
    "short": [
      {
        "b": "In short.",
        "t": "Polygon PoS runs two layers: Bor is the block producing EVM client that executes transactions, and Heimdall is the consensus layer that manages validator sets, checkpoints and staking."
      },
      {
        "b": "Usual trigger.",
        "t": "A validator ran only one of the two clients and missed checkpoint duties."
      },
      {
        "b": "How to resolve it.",
        "t": "Run both Bor and Heimdall for a Polygon validator."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bor executes and Heimdall governs; checkpoints written by Heimdall are what make withdrawals provable on Ethereum."
        ],
        "code": {
          "lines": [
            "Bor: EVM block producer (like geth)",
            "Heimdall: validator set, staking, checkpoints to L1",
            "// checkpoint tx to Ethereum every ~30 min / few thousand blocks",
            "// bridges: PoS bridge contracts on L1"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A validator ran only one of the two clients and missed checkpoint duties.",
          "The user looked for a checkpoint on Ethereum and there was none yet for their block.",
          "An RPC endpoint was pointed at a Bor node that had not seen a Heimdall state change."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Run both Bor and Heimdall for a Polygon validator.",
          "Check the last checkpoint on the RootChainManager when a withdrawal is waiting.",
          "Use an RPC provider that exposes the full Polygon stack."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Bor and Heimdall in Polygon PoS?",
        "a": "Polygon PoS runs two layers: Bor is the block producing EVM client that executes transactions, and Heimdall is the consensus layer that manages validator sets, checkpoints and staking. A validator runs both clients, and checkpoint transactions from Heimdall to Ethereum are what sync Polygon's blocks to L1."
      },
      {
        "q": "Is Heimdall a smart contract?",
        "a": "No, it is a Tendermint-based consensus client that posts checkpoints to an Ethereum contract."
      },
      {
        "q": "Does Bor produce blocks like geth?",
        "a": "Yes, Bor is a fork of geth with Polygon-specific block producer logic."
      },
      {
        "q": "What is a checkpoint?",
        "a": "A Merkle root of Polygon's state written to Ethereum by Heimdall for the bridges."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      },
      {
        "h": "/qa/crypto-pancakeswap-insufficient-output-amount.html",
        "t": "Why does PancakeSwap say INSUFFICIENT_OUTPUT_AMOUNT?",
        "d": "The price moved or liquidity is thin; the output fell below your minimum"
      }
    ]
  },
  {
    "slug": "crypto-polygon-usdc-native-vs-bridged",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Is Polygon's USDC the native Circle token or bridged from Ethereum?",
    "shortQ": "Polygon PoS has both: bridged USDC.e from the PoS bridge and the native Circle-issued USDC that Circle launched directly on Polygon. They are separate contracts with different addresses, and most current apps list native USDC, so check the token address in the pool before swapping or bridging.",
    "title": "Polygon USDC: Native vs Bridged USDC.e | AutoCat",
    "desc": "Polygon PoS has both: bridged USDC.e from the PoS bridge and the native Circle-issued USDC that Circle launched directly on Polygon.",
    "keywords": "crypto polygon usdc native vs, ethereum · polygon & bsc, is polygon's usdc the native circle token or bridged from ethereum",
    "lede": "A stablecoin issued directly on the chain and one bridged from Ethereum are different ERC-20 contracts even with the same symbol.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Polygon PoS has both: bridged USDC.e from the PoS bridge and the native Circle-issued USDC that Circle launched directly on Polygon."
      },
      {
        "b": "Common trigger.",
        "t": "A bridge deposit through the PoS bridge credited USDC.e while the app listed native USDC."
      },
      {
        "b": "What fixes it.",
        "t": "Check the token contract address against the app's listed address."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "A stablecoin issued directly on the chain and one bridged from Ethereum are different ERC-20 contracts even with the same symbol."
        ],
        "table": {
          "head": [
            "Token",
            "Symbol",
            "Route"
          ],
          "rows": [
            [
              "Native USDC",
              "USDC",
              "Circle issued on Polygon"
            ],
            [
              "Bridged USDC",
              "USDC.e",
              "PoS bridge from Ethereum"
            ],
            [
              "Bridging L1 USDC",
              "depends",
              "Circle bridge gives native; PoS bridge gives USDC.e"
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
          "A bridge deposit through the PoS bridge credited USDC.e while the app listed native USDC.",
          "A swap quoted one USDC contract while the wallet held the other.",
          "A wallet displayed a single USDC balance and hid the second contract."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token contract address against the app's listed address.",
          "Use Circle's cross-chain bridge when you want native USDC on Polygon.",
          "Add both contracts to the wallet so both balances show."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Polygon's USDC the native Circle token or bridged from Ethereum?",
        "a": "Polygon PoS has both: bridged USDC.e from the PoS bridge and the native Circle-issued USDC that Circle launched directly on Polygon. They are separate contracts with different addresses, and most current apps list native USDC, so check the token address in the pool before swapping or bridging."
      },
      {
        "q": "Are both one dollar?",
        "a": "Both are designed to trade at one dollar, but they are different contracts with different issuers."
      },
      {
        "q": "Can I swap USDC.e to native USDC?",
        "a": "Yes, in a DEX pool that holds both, or by bridging back through the appropriate route."
      },
      {
        "q": "Which one do most Polygon apps use?",
        "a": "Most current apps list native Circle USDC; older pairs may still use USDC.e."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-pos-eip1559-base-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Does Polygon PoS use EIP-1559 base fees?",
    "shortQ": "Polygon PoS adopted EIP-1559 style fee burning, so a transaction pays a base fee that is burned plus a priority fee and must still be at or above the chain minimum gas price. Wallets that only set a legacy gasPrice get the same behaviour, because the node maps the price to base plus tip and rejects values below the floor.",
    "title": "Polygon PoS EIP-1559 Base Fee | AutoCat",
    "desc": "Polygon PoS adopted EIP-1559 style fee burning, so a transaction pays a base fee that is burned plus a priority fee and must still be at or above the chain minimum gas price.",
    "keywords": "crypto polygon pos eip1559 base, ethereum · polygon & bsc, does polygon pos use eip-1559 base fees",
    "lede": "EIP-1559 on Polygon works like on Ethereum but is combined with a minimum gas price floor and a fast block time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Polygon PoS adopted EIP-1559 style fee burning, so a transaction pays a base fee that is burned plus a priority fee and must still be at or above the chain minimum gas price."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction set a priority fee but the total was below the Polygon minimum and was rejected."
      },
      {
        "b": "The fix.",
        "t": "Set maxFeePerGas and priority fee so the effective price is above the chain minimum."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "EIP-1559 on Polygon works like on Ethereum but is combined with a minimum gas price floor and a fast block time."
        ],
        "code": {
          "lines": [
            "effective fee = baseFee (burned) + priority fee",
            "must satisfy effective fee >= minimum gas price",
            "// legacy gasPrice accepted and split by the node",
            "// baseFee changes with block fullness"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction set a priority fee but the total was below the Polygon minimum and was rejected.",
          "The wallet expected base fee only to be burned like on Ethereum and the tip went to validators.",
          "A legacy gas price was accepted as total fee and the tip portion was zero."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set maxFeePerGas and priority fee so the effective price is above the chain minimum.",
          "Let the wallet estimate fees with EIP-1559 fields on Polygon.",
          "Check the current base fee and minimum gas price before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Polygon PoS use EIP-1559 base fees?",
        "a": "Polygon PoS adopted EIP-1559 style fee burning, so a transaction pays a base fee that is burned plus a priority fee and must still be at or above the chain minimum gas price. Wallets that only set a legacy gasPrice get the same behaviour, because the node maps the price to base plus tip and rejects values below the floor."
      },
      {
        "q": "Is the base fee burned on Polygon?",
        "a": "Yes, the base fee portion is burned under the EIP-1559 implementation."
      },
      {
        "q": "What happens below the minimum gas price?",
        "a": "The transaction is rejected or never included, regardless of its base and priority split."
      },
      {
        "q": "Can I use legacy gasPrice?",
        "a": "Yes, the node interprets a legacy price as the total fee for the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-polygon-pos-withdrawal-checkpoint-claim.html",
        "t": "Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?",
        "d": "A Polygon PoS withdrawal burns the tokens on Polygon and has to wait for a checkpoint that commits Polygon's state to Ethereum; once the…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-polygon-deposit-from-ethereum-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How long does a deposit from Ethereum to Polygon PoS take?",
    "shortQ": "A deposit from Ethereum to Polygon PoS goes through the RootChainManager and is usually credited on Polygon after about ten minutes to half an hour, depending on the checkpoint and the bridge being used. The funds are locked on L1 in the bridge contract and minted on Polygon, and the L1 transaction remains the record if the L2 credit is delayed.",
    "title": "Ethereum to Polygon PoS Deposit Time | AutoCat",
    "desc": "A deposit from Ethereum to Polygon PoS goes through the RootChainManager and is usually credited on Polygon after about ten minutes to half an hour, depending on the checkpoint and the bridge being…",
    "keywords": "crypto polygon deposit from ethereum, ethereum · polygon & bsc, how long does a deposit from ethereum to polygon pos take",
    "lede": "The PoS bridge is a lock and mint bridge whose L2 side can take a checkpoint interval to appear.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A deposit from Ethereum to Polygon PoS goes through the RootChainManager and is usually credited on Polygon after about ten minutes to half an hour, depending on the checkpoint and the bridge being used."
      },
      {
        "b": "Why it happens.",
        "t": "The user checked the Polygon balance immediately and saw nothing yet."
      },
      {
        "b": "What to do.",
        "t": "Use the bridge explorer with the L1 transaction hash to track the L2 mint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The PoS bridge is a lock and mint bridge whose L2 side can take a checkpoint interval to appear."
        ],
        "code": {
          "lines": [
            "L1: RootChainManager.depositFor(user, token, bytes)",
            "L2: tokens minted to the user on Polygon",
            "// typical wait: minutes to ~30 min",
            "// check: bridge explorer by L1 tx hash"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user checked the Polygon balance immediately and saw nothing yet.",
          "The deposit was to a contract address that could not receive the token on Polygon.",
          "The L1 transaction succeeded but the L2 mint was delayed by a bridge backlog."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the bridge explorer with the L1 transaction hash to track the L2 mint.",
          "Wait for the bridge confirmation rather than resending the deposit.",
          "Deposit to an address you control and not to an exchange deposit address on L1."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a deposit from Ethereum to Polygon PoS take?",
        "a": "A deposit from Ethereum to Polygon PoS goes through the RootChainManager and is usually credited on Polygon after about ten minutes to half an hour, depending on the checkpoint and the bridge being used. The funds are locked on L1 in the bridge contract and minted on Polygon, and the L1 transaction remains the record if the L2 credit is delayed."
      },
      {
        "q": "Is the deposit instant like on an L2?",
        "a": "No, the PoS bridge deposit typically takes minutes to half an hour."
      },
      {
        "q": "Can it fail after L1 succeeds?",
        "a": "If the L2 recipient is wrong the tokens may be unrecoverable, so always use your own address."
      },
      {
        "q": "Is there a fee?",
        "a": "You pay L1 gas and the bridge may charge a small fee for the deposit."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      }
    ]
  },
  {
    "slug": "crypto-bsc-wbnb-wrapped-bnb",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "What is WBNB and why do BSC DEXs use it?",
    "shortQ": "WBNB is the BEP-20 token contract that wraps native BNB at a one to one rate, and BSC's DEX pools hold WBNB rather than native BNB because an AMM vault is a token account that needs an ERC-20 balance. Wrapping and unwrapping are done by depositing BNB to the WBNB contract or withdrawing from it.",
    "title": "WBNB: Wrapped BNB on BNB Smart Chain | AutoCat",
    "desc": "WBNB is the BEP-20 token contract that wraps native BNB at a one to one rate, and BSC's DEX pools hold WBNB rather than native BNB because an AMM vault is a token account that needs an ERC-20 balance.",
    "keywords": "crypto bsc wbnb wrapped bnb, ethereum · polygon & bsc, what is wbnb and why do bsc dexs use it",
    "lede": "The native coin of a chain is not an ERC-20 token, so pools and routers need a wrapped token to hold it.",
    "short": [
      {
        "b": "In short.",
        "t": "WBNB is the BEP-20 token contract that wraps native BNB at a one to one rate, and BSC's DEX pools hold WBNB rather than native BNB because an AMM vault is a token account that needs an ERC-20 balance."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent native BNB to a token contract expecting WBNB and lost it."
      },
      {
        "b": "How to resolve it.",
        "t": "Use a DEX router or the WBNB contract's deposit function to wrap BNB."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The native coin of a chain is not an ERC-20 token, so pools and routers need a wrapped token to hold it."
        ],
        "code": {
          "lines": [
            "WBNB contract: deposit() payable -> mints WBNB 1:1",
            "withdraw(amount) -> burns WBNB and returns native BNB",
            "// DEX route: native BNB -> wrap -> swap -> unwrap",
            "// keep a little BNB for gas"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent native BNB to a token contract expecting WBNB and lost it.",
          "A router left the output as WBNB instead of unwrapping to native BNB.",
          "The wallet held WBNB and the user thought the BNB balance had disappeared."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a DEX router or the WBNB contract's deposit function to wrap BNB.",
          "Check whether the swap router unwraps the output or leaves you with WBNB.",
          "Never send BNB directly to a token contract address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is WBNB and why do BSC DEXs use it?",
        "a": "WBNB is the BEP-20 token contract that wraps native BNB at a one to one rate, and BSC's DEX pools hold WBNB rather than native BNB because an AMM vault is a token account that needs an ERC-20 balance. Wrapping and unwrapping are done by depositing BNB to the WBNB contract or withdrawing from it."
      },
      {
        "q": "Is WBNB worth the same as BNB?",
        "a": "Yes, each WBNB is backed one to one by BNB held in the contract."
      },
      {
        "q": "Can I pay gas with WBNB?",
        "a": "No, gas must be paid in native BNB, so keep a little BNB aside."
      },
      {
        "q": "How do I unwrap WBNB?",
        "a": "Call withdraw on the WBNB contract or use a router that unwraps for you."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-polygon-pos-withdrawal-checkpoint-claim.html",
        "t": "Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?",
        "d": "A Polygon PoS withdrawal burns the tokens on Polygon and has to wait for a checkpoint that commits Polygon's state to Ethereum; once the…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-bsc-bridge-eth-to-bsc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How do I bridge ETH from Ethereum to BNB Smart Chain?",
    "shortQ": "The BNB Chain bridge takes ETH on Ethereum and mints a wrapped ETH token on BSC, while BNB itself moves as a native transfer through the same bridge. Most users instead swap to BNB on a CEX or use a third-party bridge; whichever route, the destination token is a bridged representation, not mainnet ETH.",
    "title": "Bridge ETH from Ethereum to BSC | AutoCat",
    "desc": "The BNB Chain bridge takes ETH on Ethereum and mints a wrapped ETH token on BSC, while BNB itself moves as a native transfer through the same bridge.",
    "keywords": "crypto bsc bridge eth to, ethereum · polygon & bsc, how do i bridge eth from ethereum to bnb smart chain",
    "lede": "A cross-chain bridge locks the asset on the source chain and mints a representation on the destination chain.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The BNB Chain bridge takes ETH on Ethereum and mints a wrapped ETH token on BSC, while BNB itself moves as a native transfer through the same bridge."
      },
      {
        "b": "Common trigger.",
        "t": "The user expected native ETH on BSC and got a bridged BEP-20 ETH token instead."
      },
      {
        "b": "What fixes it.",
        "t": "Use the official BNB Chain bridge or a reputable third-party bridge and verify the route."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "A cross-chain bridge locks the asset on the source chain and mints a representation on the destination chain."
        ],
        "code": {
          "lines": [
            "// BNB Chain bridge: ETH (L1) -> ETH (BEP-20) on BSC",
            "// or swap on a DEX after moving BNB",
            "// check the token contract you receive on BSC",
            "// gas on BSC is BNB"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected native ETH on BSC and got a bridged BEP-20 ETH token instead.",
          "The bridge route required BNB for gas on the destination and the wallet had none.",
          "The wrong bridge contract was used and the deposit was not credited."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the official BNB Chain bridge or a reputable third-party bridge and verify the route.",
          "Keep BNB in the destination wallet for gas before bridging assets.",
          "Check the bridged token contract address on BSC after the transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I bridge ETH from Ethereum to BNB Smart Chain?",
        "a": "The BNB Chain bridge takes ETH on Ethereum and mints a wrapped ETH token on BSC, while BNB itself moves as a native transfer through the same bridge. Most users instead swap to BNB on a CEX or use a third-party bridge; whichever route, the destination token is a bridged representation, not mainnet ETH."
      },
      {
        "q": "Is bridged ETH on BSC the same as ETH?",
        "a": "It is a BEP-20 token backed by ETH locked in the bridge, with its own liquidity and risks."
      },
      {
        "q": "How long does the bridge take?",
        "a": "It depends on the bridge; the official bridge usually credits within minutes."
      },
      {
        "q": "Can I move BNB from BSC back to Ethereum?",
        "a": "Yes, through the same bridge or an exchange withdrawal to the Ethereum network."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      },
      {
        "h": "/qa/crypto-pancakeswap-insufficient-output-amount.html",
        "t": "Why does PancakeSwap say INSUFFICIENT_OUTPUT_AMOUNT?",
        "d": "The price moved or liquidity is thin; the output fell below your minimum"
      }
    ]
  },
  {
    "slug": "crypto-bsc-validator-slashing-double-sign",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Are BSC validators slashed for double signing or downtime?",
    "shortQ": "BNB Smart Chain's PoSA has slashing for malicious behaviour such as double signing, and validators that miss too many blocks are jailed and removed from the active set temporarily. The rules are enforced by the slash and system contracts on chain, so a validator can be penalized by governance and system transactions rather than only by social consensus.",
    "title": "BSC Slashing: Validator Penalties Explained | AutoCat",
    "desc": "BNB Smart Chain's PoSA has slashing for malicious behaviour such as double signing, and validators that miss too many blocks are jailed and removed from the active set temporarily.",
    "keywords": "crypto bsc validator slashing double, ethereum · polygon & bsc, are bsc validators slashed for double signing or downtime",
    "lede": "PoSA adds explicit on-chain penalties for validators, unlike a pure Proof of Authority chain where reputation is the only cost.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BNB Smart Chain's PoSA has slashing for malicious behaviour such as double signing, and validators that miss too many blocks are jailed and removed from the active set temporarily."
      },
      {
        "b": "Most common cause.",
        "t": "A delegator assumed stake was not at risk when slashing was enabled."
      },
      {
        "b": "The fix.",
        "t": "Check the current slashing rules on the BSC docs before staking to a validator."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "PoSA adds explicit on-chain penalties for validators, unlike a pure Proof of Authority chain where reputation is the only cost."
        ],
        "code": {
          "lines": [
            "// system contracts on BSC",
            "SlashContract, ValidatorSet, SystemReward",
            "double sign -> slash (burn part of stake, jail)",
            "too many missed blocks -> removed from active set"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A delegator assumed stake was not at risk when slashing was enabled.",
          "A validator was jailed for downtime and its rewards stopped until it was re-elected.",
          "A test network without slashing behaved differently from mainnet."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the current slashing rules on the BSC docs before staking to a validator.",
          "Monitor a validator's uptime if you delegate to it.",
          "Remember jailed validators can be re-elected after the penalty."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are BSC validators slashed for double signing or downtime?",
        "a": "BNB Smart Chain's PoSA has slashing for malicious behaviour such as double signing, and validators that miss too many blocks are jailed and removed from the active set temporarily. The rules are enforced by the slash and system contracts on chain, so a validator can be penalized by governance and system transactions rather than only by social consensus."
      },
      {
        "q": "Does downtime get slashed or only double signing?",
        "a": "Double signing is the malicious offence that leads to slashing; downtime gets the validator jailed and removed."
      },
      {
        "q": "Who decides slashing?",
        "a": "The on-chain slash contract and validator set contracts enforce the configured rules."
      },
      {
        "q": "Does slashing affect delegators?",
        "a": "Slashing applies to the validator's own stake and its delegators through the stake accounting."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      }
    ]
  },
  {
    "slug": "crypto-bsc-finality-block-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How long does it take for a BSC transaction to be final?",
    "shortQ": "BNB Smart Chain produces blocks about every three seconds and uses a BFT-like voting step among its 21 validators so a block gets fast finality after additional validators confirm it. Wallets usually show a single confirmation after one block, while a bridge or exchange may wait for more blocks before crediting a deposit.",
    "title": "BSC Finality and Block Time | AutoCat",
    "desc": "BNB Smart Chain produces blocks about every three seconds and uses a BFT-like voting step among its 21 validators so a block gets fast finality after additional validators confirm it.",
    "keywords": "crypto bsc finality block time, ethereum · polygon & bsc, how long does it take for a bsc transaction to be final",
    "lede": "Fast block times and a small validator set let BSC reach deterministic finality quickly, but services still choose their own confirmation counts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "BNB Smart Chain produces blocks about every three seconds and uses a BFT-like voting step among its 21 validators so a block gets fast finality after additional validators confirm it."
      },
      {
        "b": "Why it happens.",
        "t": "An exchange credited the deposit later than the wallet showed it, because it waited for more confirmations."
      },
      {
        "b": "What to do.",
        "t": "Read the service's confirmation requirement before a large transfer."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Fast block times and a small validator set let BSC reach deterministic finality quickly, but services still choose their own confirmation counts."
        ],
        "code": {
          "lines": [
            "block time ~3 s",
            "count of confirmations: service-defined (often 15+)",
            "// check the exchange's deposit confirmation requirement",
            "// bridge contracts may wait for finality proof"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An exchange credited the deposit later than the wallet showed it, because it waited for more confirmations.",
          "The user assumed one block was final for a large transfer.",
          "A bridge required a finality proof that took longer than block confirmation."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the service's confirmation requirement before a large transfer.",
          "Treat one block as a fast inclusion signal, not full settlement.",
          "Use the explorer's finalized view where available for settlement checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does it take for a BSC transaction to be final?",
        "a": "BNB Smart Chain produces blocks about every three seconds and uses a BFT-like voting step among its 21 validators so a block gets fast finality after additional validators confirm it. Wallets usually show a single confirmation after one block, while a bridge or exchange may wait for more blocks before crediting a deposit."
      },
      {
        "q": "Is a BSC transaction reversible after one block?",
        "a": "A recent block can still be reorganized in theory; finality requires the BFT voting step."
      },
      {
        "q": "Why does my exchange wait so long?",
        "a": "Exchanges set their own confirmation thresholds for deposit credit."
      },
      {
        "q": "Is finality faster than Ethereum?",
        "a": "Yes, BSC's small validator set reaches finality in seconds rather than minutes."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      }
    ]
  },
  {
    "slug": "crypto-tron-free-bandwidth-600",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How much free bandwidth does a Tron account get each day?",
    "shortQ": "Every activated Tron account receives a daily allowance of about 600 free bandwidth points, which is enough for a small TRX transfer or a few simple transactions, and the allowance replenishes daily. A TRC-20 transfer uses much more bandwidth and energy than that, so it consumes energy separately or burns TRX for both.",
    "title": "Tron Free Bandwidth: 600 Per Day | AutoCat",
    "desc": "Every activated Tron account receives a daily allowance of about 600 free bandwidth points, which is enough for a small TRX transfer or a few simple transactions, and the allowance replenishes daily.",
    "keywords": "crypto tron free bandwidth 600, ethereum · polygon & bsc, how much free bandwidth does a tron account get each day",
    "lede": "Bandwidth pays for the size of transactions and energy pays for computation, and only the bandwidth allowance is free daily.",
    "short": [
      {
        "b": "In short.",
        "t": "Every activated Tron account receives a daily allowance of about 600 free bandwidth points, which is enough for a small TRX transfer or a few simple transactions, and the allowance replenishes daily."
      },
      {
        "b": "Usual trigger.",
        "t": "The account used its bandwidth on several transfers and the last one burned TRX."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the free bandwidth for simple TRX transfers and reserve it for what you need."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Bandwidth pays for the size of transactions and energy pays for computation, and only the bandwidth allowance is free daily."
        ],
        "code": {
          "lines": [
            "free bandwidth per active account: ~600 per day",
            "TRX transfer: ~270 bandwidth",
            "TRC-20 transfer: ~345 bandwidth + energy",
            "// once exhausted: burn TRX for bandwidth"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account used its bandwidth on several transfers and the last one burned TRX.",
          "A new account was not activated yet and could not use the bandwidth allowance.",
          "A TRC-20 transfer was expected to be covered by the free bandwidth but needed energy too."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the free bandwidth for simple TRX transfers and reserve it for what you need.",
          "Rent or freeze energy for TRC-20 token transfers.",
          "Keep a little TRX for any bandwidth that exceeds the daily allowance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much free bandwidth does a Tron account get each day?",
        "a": "Every activated Tron account receives a daily allowance of about 600 free bandwidth points, which is enough for a small TRX transfer or a few simple transactions, and the allowance replenishes daily. A TRC-20 transfer uses much more bandwidth and energy than that, so it consumes energy separately or burns TRX for both."
      },
      {
        "q": "Does the allowance roll over?",
        "a": "No, unused bandwidth does not accumulate beyond the daily amount."
      },
      {
        "q": "Does a TRC-20 transfer use free bandwidth?",
        "a": "It uses bandwidth for its bytes and energy for execution, so it usually needs more than the free allowance."
      },
      {
        "q": "When does the allowance reset?",
        "a": "It replenishes each day as the account's bandwidth is recomputed."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
        "d": "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses"
      }
    ]
  },
  {
    "slug": "crypto-tron-new-address-activation-trx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Why does a new Tron address need TRX before it can hold USDT?",
    "shortQ": "A Tron account has to be activated on chain with a small deposit of TRX before it exists, and sending TRC-20 tokens to an unactivated address can fail or require the sender to activate it. Once activated, the account can receive TRX and tokens, and the activation deposit is a small amount, usually about one TRX or the sender's estimated activation fee.",
    "title": "Tron Account Activation: Why New Addresses Need TRX | AutoCat",
    "desc": "A Tron account has to be activated on chain with a small deposit of TRX before it exists, and sending TRC-20 tokens to an unactivated address can fail or require the sender to activate it.",
    "keywords": "crypto tron new address activation, ethereum · polygon & bsc, why does a new tron address need trx before it can hold usdt",
    "lede": "Tron accounts are created by a first incoming TRX transfer, so an address that never received TRX is not active yet.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Tron account has to be activated on chain with a small deposit of TRX before it exists, and sending TRC-20 tokens to an unactivated address can fail or require the sender to activate it."
      },
      {
        "b": "Common trigger.",
        "t": "USDT was sent to a brand new Tron address and the exchange required it to be activated first."
      },
      {
        "b": "What fixes it.",
        "t": "Send a small TRX amount to the new address first to activate it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Tron accounts are created by a first incoming TRX transfer, so an address that never received TRX is not active yet."
        ],
        "code": {
          "lines": [
            "// account existence on Tron",
            "unactivated address -> TRX transfer activates it",
            "// sender may pay activation fee ~1 TRX or ~0.1 TRX depending on the client",
            "// alternative: transfer TRX first, then tokens"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDT was sent to a brand new Tron address and the exchange required it to be activated first.",
          "The wallet showed a balance of zero because the address was never activated.",
          "The sender's account had no TRX to pay the activation fee."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send a small TRX amount to the new address first to activate it.",
          "Wait for activation before sending TRC-20 tokens there.",
          "Check the address's status on a Tron explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a new Tron address need TRX before it can hold USDT?",
        "a": "A Tron account has to be activated on chain with a small deposit of TRX before it exists, and sending TRC-20 tokens to an unactivated address can fail or require the sender to activate it. Once activated, the account can receive TRX and tokens, and the activation deposit is a small amount, usually about one TRX or the sender's estimated activation fee."
      },
      {
        "q": "Is the activation deposit lost?",
        "a": "No, it stays as TRX in the account and can be used for fees later."
      },
      {
        "q": "Can a Tron address receive USDT before activation?",
        "a": "An exchange will refuse or the transfer can fail, so activate with TRX first."
      },
      {
        "q": "How much TRX does activation cost?",
        "a": "Around one TRX or the sender's estimated activation fee depending on the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-polygon-matic-pol-migration-stuck.html",
        "t": "Why is my MATIC to POL migration stuck or my POL not showing?",
        "d": "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract"
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      }
    ]
  },
  {
    "slug": "crypto-tron-vote-super-representative",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How does voting for Super Representatives work on Tron?",
    "shortQ": "TRX holders freeze TRX to obtain voting power and then vote for Super Representative candidates, and the top 27 candidates become block producers with the rest as partners. Votes are locked with the frozen TRX for the unfreezing period, and rewards from the SRs are usually shared back with voters by the candidates.",
    "title": "Tron Super Representative Voting Explained | AutoCat",
    "desc": "TRX holders freeze TRX to obtain voting power and then vote for Super Representative candidates, and the top 27 candidates become block producers with the rest as partners.",
    "keywords": "crypto tron vote super representative, ethereum · polygon & bsc, how does voting for super representatives work on tron",
    "lede": "Voting power comes from frozen TRX, and the result decides the 27 block producers who run Tron's consensus.",
    "short": [
      {
        "b": "The short answer.",
        "t": "TRX holders freeze TRX to obtain voting power and then vote for Super Representative candidates, and the top 27 candidates become block producers with the rest as partners."
      },
      {
        "b": "Most common cause.",
        "t": "The user unfroze TRX and the votes were removed with it."
      },
      {
        "b": "The fix.",
        "t": "Freeze TRX for the period you plan to vote and check the unfreeze delay."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Voting power comes from frozen TRX, and the result decides the 27 block producers who run Tron's consensus."
        ],
        "code": {
          "lines": [
            "freeze TRX -> voting power (1 TRX frozen = 1 vote)",
            "vote for SR candidates (up to 30)",
            "27 SRs produce blocks, others are partners",
            "// unfreeze requires a waiting period"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user unfroze TRX and the votes were removed with it.",
          "A candidate promised rewards that were not paid, which is a social risk rather than a chain guarantee.",
          "Votes were spread across too many candidates and did not help any of them enter the top 27."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Freeze TRX for the period you plan to vote and check the unfreeze delay.",
          "Look at a candidate's reward-sharing history and uptime before voting.",
          "Concentrate votes on the candidates you want to support."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does voting for Super Representatives work on Tron?",
        "a": "TRX holders freeze TRX to obtain voting power and then vote for Super Representative candidates, and the top 27 candidates become block producers with the rest as partners. Votes are locked with the frozen TRX for the unfreezing period, and rewards from the SRs are usually shared back with voters by the candidates."
      },
      {
        "q": "Does voting cost TRX?",
        "a": "The voting transaction uses bandwidth or a small TRX fee, and the frozen TRX keeps earning voting power."
      },
      {
        "q": "Can rewards be guaranteed?",
        "a": "No, reward sharing is offered by the candidates and is not enforced by the protocol."
      },
      {
        "q": "How many votes can I cast?",
        "a": "With your voting power you can split votes across up to 30 Super Representative candidates at the same time."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-avalanche-x-chain-to-c-chain-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "How do I move AVAX from the X-Chain to the C-Chain?",
    "shortQ": "Moving AVAX from the X-Chain to the C-Chain is two steps: an export transaction on the X-Chain that names the C-Chain as the destination chain, then an import transaction on the C-Chain that receives the exported funds. Wallets that support Avalanche offer a cross-chain transfer button that builds both transactions for you.",
    "title": "Move AVAX from Avalanche X-Chain to C-Chain | AutoCat",
    "desc": "Moving AVAX from the X-Chain to the C-Chain is two steps: an export transaction on the X-Chain that names the C-Chain as the destination chain, then an import transaction on the C-Chain that receives…",
    "keywords": "crypto avalanche x chain to, ethereum · polygon & bsc, how do i move avax from the x-chain to the c-chain",
    "lede": "The X-Chain and C-Chain are separate chains in the Primary Network, so value moves through the shared memory with export and import.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Moving AVAX from the X-Chain to the C-Chain is two steps: an export transaction on the X-Chain that names the C-Chain as the destination chain, then an import transaction on the C-Chain that receives the exported funds."
      },
      {
        "b": "Why it happens.",
        "t": "The export was done and the import was never sent, so the funds waited in the shared memory."
      },
      {
        "b": "What to do.",
        "t": "Use a wallet's cross-chain transfer to build export and import together."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The X-Chain and C-Chain are separate chains in the Primary Network, so value moves through the shared memory with export and import."
        ],
        "code": {
          "lines": [
            "1. X-Chain export(toChain: C, amount, destination address)",
            "2. C-Chain import(fromChain: X, ...) -> AVAX on C-Chain",
            "// rest of your workflow: use AVAX on C-Chain for gas",
            "// can also transfer C to X for UTXO transfers"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The export was done and the import was never sent, so the funds waited in the shared memory.",
          "The destination address was an X-Chain format address on the C-Chain import.",
          "The wallet tried to send the transfer as a plain EVM transaction and failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a wallet's cross-chain transfer to build export and import together.",
          "Finish the import step if you sent only the export.",
          "Confirm the destination address format matches the chain you are importing to."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I move AVAX from the X-Chain to the C-Chain?",
        "a": "Moving AVAX from the X-Chain to the C-Chain is two steps: an export transaction on the X-Chain that names the C-Chain as the destination chain, then an import transaction on the C-Chain that receives the exported funds. Wallets that support Avalanche offer a cross-chain transfer button that builds both transactions for you."
      },
      {
        "q": "How long does the transfer take?",
        "a": "Usually it completes as soon as the import transaction is included, within seconds."
      },
      {
        "q": "What happens if the import is not done?",
        "a": "The funds remain in the shared memory and can be imported later with the same address."
      },
      {
        "q": "Can I move ERC-20 tokens between chains?",
        "a": "The C-Chain is EVM; bridged ERC-20s use the Avalanche Bridge between C-Chain and Ethereum."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      },
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
        "d": "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses"
      }
    ]
  },
  {
    "slug": "crypto-gnosis-chain-validators-aura",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Polygon & BSC",
    "question": "Who validates the Gnosis Chain blocks?",
    "shortQ": "Gnosis Chain uses a Proof of Authority style consensus named AuRa, where a set of known validators take turns proposing blocks and the validator set is managed through the chain's governance contracts. It is designed to be fast and cheap with a small validator set, which differs from Ethereum's permissionless validator model.",
    "title": "Gnosis Chain Validators and AuRa Consensus | AutoCat",
    "desc": "Gnosis Chain uses a Proof of Authority style consensus named AuRa, where a set of known validators take turns proposing blocks and the validator set is managed through the chain's governance…",
    "keywords": "crypto gnosis chain validators aura, ethereum · polygon & bsc, who validates the gnosis chain blocks",
    "lede": "AuRa is a consensus for a known validator set, so the chain's security depends on those operators and their governance.",
    "short": [
      {
        "b": "In short.",
        "t": "Gnosis Chain uses a Proof of Authority style consensus named AuRa, where a set of known validators take turns proposing blocks and the validator set is managed through the chain's governance contracts."
      },
      {
        "b": "Usual trigger.",
        "t": "A project assumed Gnosis Chain had Ethereum's validator count and trust assumptions."
      },
      {
        "b": "How to resolve it.",
        "t": "Account for the smaller validator set when choosing Gnosis for high-value apps."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "AuRa is a consensus for a known validator set, so the chain's security depends on those operators and their governance."
        ],
        "code": {
          "lines": [
            "consensus: AuRa (Proof of Authority variant)",
            "validators: known set managed by governance contracts",
            "block time: ~5 s",
            "// staking: GNO used for validator deposits"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A project assumed Gnosis Chain had Ethereum's validator count and trust assumptions.",
          "A validator was removed from the set by governance and its blocks stopped.",
          "The gas token xDAI and the governance token GNO were mixed up in fee budgeting."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Account for the smaller validator set when choosing Gnosis for high-value apps.",
          "Check the current validator set and governance rules before running a validator.",
          "Keep xDAI for gas and GNO for staking/governance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who validates the Gnosis Chain blocks?",
        "a": "Gnosis Chain uses a Proof of Authority style consensus named AuRa, where a set of known validators take turns proposing blocks and the validator set is managed through the chain's governance contracts. It is designed to be fast and cheap with a small validator set, which differs from Ethereum's permissionless validator model."
      },
      {
        "q": "Is Gnosis Chain a rollup?",
        "a": "No, it is a sidechain with its own AuRa consensus and a bridge to Ethereum."
      },
      {
        "q": "How do I become a validator?",
        "a": "Through the chain's validator set governance and the required GNO deposit."
      },
      {
        "q": "Does Gnosis use ETH for gas?",
        "a": "No, gas on Gnosis Chain is paid in xDAI, the chain's native stablecoin, not in ETH."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
        "d": "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-unichain-sequencer-uvn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Unichain and who runs its sequencer?",
    "shortQ": "Unichain is an OP Stack L2 built by Uniswap Labs, designed with fast blocks, a verifiable block-building setup and the Superchain ecosystem, and its sequencer is run by Uniswap Labs with the chain's configuration in the superchain registry. It uses ETH for gas and bridges through the OP Stack standard bridge, so wallets treat it like other OP Stack chains.",
    "title": "Unichain: Uniswap's L2 and Sequencer | AutoCat",
    "desc": "Unichain is an OP Stack L2 built by Uniswap Labs, designed with fast blocks, a verifiable block-building setup and the Superchain ecosystem, and its sequencer is run by Uniswap Labs with the chain's…",
    "keywords": "crypto unichain sequencer uvn, ethereum · new l2s & alt-evm, what is unichain and who runs its sequencer",
    "lede": "It is an app-chain style L2 for DeFi whose distinguishing feature is the block-building and interoperability work rather than a new VM.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Unichain is an OP Stack L2 built by Uniswap Labs, designed with fast blocks, a verifiable block-building setup and the Superchain ecosystem, and its sequencer is run by Uniswap Labs with the chain's configuration in the superchain registry."
      },
      {
        "b": "Common trigger.",
        "t": "The user bridged with a generic OP Stack bridge address from another chain and failed."
      },
      {
        "b": "What fixes it.",
        "t": "Use the official Unichain bridge or a compatible OP Stack bridge with the chain's addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "It is an app-chain style L2 for DeFi whose distinguishing feature is the block-building and interoperability work rather than a new VM."
        ],
        "code": {
          "lines": [
            "OP Stack chain, gas token ETH",
            "chain id and RPC from the Unichain docs",
            "// bridge: OP Stack standard bridge",
            "// block time sub-second architecture"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user bridged with a generic OP Stack bridge address from another chain and failed.",
          "The wallet expected a separate gas token instead of ETH.",
          "An integration did not have Unichain in the registry and could not find its contracts."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the official Unichain bridge or a compatible OP Stack bridge with the chain's addresses.",
          "Add the chain from a registry or the docs so the chain id and gas token are correct.",
          "Expect ETH gas and OP Stack style deposits and withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Unichain and who runs its sequencer?",
        "a": "Unichain is an OP Stack L2 built by Uniswap Labs, designed with fast blocks, a verifiable block-building setup and the Superchain ecosystem, and its sequencer is run by Uniswap Labs with the chain's configuration in the superchain registry. It uses ETH for gas and bridges through the OP Stack standard bridge, so wallets treat it like other OP Stack chains."
      },
      {
        "q": "Is Unichain an Ethereum rollup?",
        "a": "Yes, it is an OP Stack L2 that settles to Ethereum with ETH gas."
      },
      {
        "q": "Who can run a validator or sequencer?",
        "a": "Uniswap Labs operates the sequencer; the block-building design is part of the chain's public roadmap."
      },
      {
        "q": "Does Unichain use UNI for gas?",
        "a": "No, gas on Unichain is paid in ETH like other OP Stack chains, not in the UNI token."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-erc721-invalid-token-id.html",
        "t": "What does 'ERC721: invalid token ID' mean?",
        "d": "The ERC-721 contract returned this revert (or the newer ERC721NonexistentToken custom error) because the token ID does not exist: it has…"
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "How do I retry after ethers NONCE_EXPIRED?",
        "d": "NONCE_EXPIRED means the nonce you used is already consumed or is lower than the node's pending nonce for the account. Do not just resend…"
      }
    ]
  },
  {
    "slug": "crypto-ink-chain-kraken-op-stack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Ink and what is it built on?",
    "shortQ": "Ink is an L2 launched by Kraken on the OP Stack, with ETH as its gas token and a bridge to Ethereum through the standard OP Stack contracts. Apps deploy typical EVM contracts on it, and users move in and out through the canonical bridge or from Kraken's exchange withdrawal on the Ink network.",
    "title": "Ink: Kraken's OP Stack L2 | AutoCat",
    "desc": "Ink is an L2 launched by Kraken on the OP Stack, with ETH as its gas token and a bridge to Ethereum through the standard OP Stack contracts.",
    "keywords": "crypto ink chain kraken op, ethereum · new l2s & alt-evm, what is ink and what is it built on",
    "lede": "Ink is a superchain-affiliated rollup, so its bridge, gas token and withdrawal flow follow the OP Stack pattern.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ink is an L2 launched by Kraken on the OP Stack, with ETH as its gas token and a bridge to Ethereum through the standard OP Stack contracts."
      },
      {
        "b": "Most common cause.",
        "t": "The user withdrew from Kraken to an L1 address on the Ethereum network instead of Ink."
      },
      {
        "b": "The fix.",
        "t": "Use Ink's own chain id, RPC and bridge addresses from its docs or registry."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Ink is a superchain-affiliated rollup, so its bridge, gas token and withdrawal flow follow the OP Stack pattern."
        ],
        "code": {
          "lines": [
            "OP Stack, gas ETH",
            "// chain id and bridge contracts from Ink docs / registry",
            "// withdrawal: prove + 7-day challenge + finalize",
            "// exchange: Kraken supports withdrawal on Ink network"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user withdrew from Kraken to an L1 address on the Ethereum network instead of Ink.",
          "The bridge expected the Ink portal address and a generic sample address was used.",
          "A deployment used Ethereum mainnet gas assumptions for a chain with a different fee setup."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Ink's own chain id, RPC and bridge addresses from its docs or registry.",
          "When withdrawing from Kraken, select the Ink network option for the address.",
          "Follow the OP Stack prove and finalize steps for withdrawals to Ethereum."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Ink and what is it built on?",
        "a": "Ink is an L2 launched by Kraken on the OP Stack, with ETH as its gas token and a bridge to Ethereum through the standard OP Stack contracts. Apps deploy typical EVM contracts on it, and users move in and out through the canonical bridge or from Kraken's exchange withdrawal on the Ink network."
      },
      {
        "q": "Does Ink use ETH for gas?",
        "a": "Yes, Ink is built on the OP Stack and pays its gas fees in ETH, the same native token as Ethereum."
      },
      {
        "q": "How do I bridge assets to Ink?",
        "a": "Through the canonical bridge from Ethereum or a supported exchange withdrawal."
      },
      {
        "q": "Is Ink part of the OP Stack ecosystem?",
        "a": "Yes, it is built on the OP Stack and follows the same deposit and withdrawal architecture."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "What does MEV-Boost do for an Ethereum validator?",
        "d": "MEV-Boost is sidecar software that connects a validator to trusted relays. Before proposing a block, the validator asks relays for the…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "What does RPC error -32000 invalid input or gas error mean?",
        "d": "Error -32000 is a generic server error used by Ethereum nodes for invalid input or transaction rejection, including gas limit too low, gas…"
      }
    ]
  },
  {
    "slug": "crypto-soneium-op-stack-sony",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Soneium and which stack does it use?",
    "shortQ": "Soneium is an L2 built by Sony Block Solutions on the OP Stack, with ETH gas, a standard bridge from Ethereum and a focus on consumer and entertainment apps. Its bridge and withdrawals follow the OP Stack pattern, and its testnet Minato is used for developers before mainnet deployment.",
    "title": "Soneium: Sony's OP Stack L2 | AutoCat",
    "desc": "Soneium is an L2 built by Sony Block Solutions on the OP Stack, with ETH gas, a standard bridge from Ethereum and a focus on consumer and entertainment apps.",
    "keywords": "crypto soneium op stack sony, ethereum · new l2s & alt-evm, what is soneium and which stack does it use",
    "lede": "Soneium uses the familiar OP Stack contracts, so the main thing to check is its chain id, portal addresses and any custom gas or fee settings.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Soneium is an L2 built by Sony Block Solutions on the OP Stack, with ETH gas, a standard bridge from Ethereum and a focus on consumer and entertainment apps."
      },
      {
        "b": "Why it happens.",
        "t": "The developer used Ethereum mainnet contract addresses and deployed to the wrong chain."
      },
      {
        "b": "What to do.",
        "t": "Confirm the chain id and contract addresses from the Soneium documentation for the environment."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Soneium uses the familiar OP Stack contracts, so the main thing to check is its chain id, portal addresses and any custom gas or fee settings."
        ],
        "code": {
          "lines": [
            "OP Stack, gas ETH",
            "// mainnet: chain id and bridge addresses in Soneium docs",
            "// testnet: Minato",
            "// withdrawal: prove + challenge + finalize"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The developer used Ethereum mainnet contract addresses and deployed to the wrong chain.",
          "The user bridged to a different OP Stack chain because the bridge UI defaulted to one.",
          "The testnet and mainnet chain ids were mixed in the wallet configuration."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the chain id and contract addresses from the Soneium documentation for the environment.",
          "Use the official Soneium bridge for deposits and withdrawals.",
          "Keep separate wallet networks for mainnet and Minato testnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Soneium and which stack does it use?",
        "a": "Soneium is an L2 built by Sony Block Solutions on the OP Stack, with ETH gas, a standard bridge from Ethereum and a focus on consumer and entertainment apps. Its bridge and withdrawals follow the OP Stack pattern, and its testnet Minato is used for developers before mainnet deployment."
      },
      {
        "q": "Does Soneium pay gas in ETH?",
        "a": "Yes, Soneium is an OP Stack rollup that settles to Ethereum and charges ETH for gas."
      },
      {
        "q": "Is there a Soneium testnet?",
        "a": "Yes, Minato is the Soneium testnet developers use to test contracts before deploying to mainnet."
      },
      {
        "q": "How long do withdrawals take?",
        "a": "Like other OP Stack chains, the standard withdrawal waits the challenge period before finalizing on L1."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-evmdev-transferhelper-transfer-from-failed.html",
        "t": "Why does a token swap fail with TransferHelper: TRANSFER_FROM_FAILED?",
        "d": "Uniswap's TransferHelper calls the token's transferFrom and reverts with TRANSFER_FROM_FAILED when the call fails or returns false. The…"
      }
    ]
  },
  {
    "slug": "crypto-berachain-proof-of-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Berachain's Proof of Liquidity consensus?",
    "shortQ": "Berachain uses Proof of Liquidity, where users who provide liquidity to allowlisted pools receive a governance token called BGT, and validators need BGT to be activated while handing most of their block rewards back to the liquidity providers who delegated to them. It is a Cosmos-style chain with an EVM-compatible execution layer and a native gas token called BERA.",
    "title": "Berachain Proof of Liquidity Explained | AutoCat",
    "desc": "Berachain uses Proof of Liquidity, where users who provide liquidity to allowlisted pools receive a governance token called BGT, and validators need BGT to be activated while handing most of their…",
    "keywords": "crypto berachain proof of liquidity, ethereum · new l2s & alt-evm, what is berachain's proof of liquidity consensus",
    "lede": "PoL ties block production rights and emissions to liquidity provision rather than to staking alone.",
    "short": [
      {
        "b": "In short.",
        "t": "Berachain uses Proof of Liquidity, where users who provide liquidity to allowlisted pools receive a governance token called BGT, and validators need BGT to be activated while handing most of their block rewards back to the liquidity providers who delegated to them."
      },
      {
        "b": "Usual trigger.",
        "t": "The user tried to transfer BGT and found it is non-transferable."
      },
      {
        "b": "How to resolve it.",
        "t": "Provide liquidity through the allowlisted reward vaults to earn BGT."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "PoL ties block production rights and emissions to liquidity provision rather than to staking alone."
        ],
        "code": {
          "lines": [
            "chain: EVM compatible, gas token BERA",
            "BGT: non-transferable governance token earned by liquidity",
            "flow: provide liquidity -> earn BGT -> delegate to a validator",
            "validator: boost allocation of emissions to pools"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user tried to transfer BGT and found it is non-transferable.",
          "Liquidity was provided outside the allowlisted reward vaults and earned no BGT.",
          "The validator's boost allocation sent emissions to pools the user did not expect."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Provide liquidity through the allowlisted reward vaults to earn BGT.",
          "Delegate BGT to a validator whose boosts match the pools you care about.",
          "Remember BERA is the gas token and BGT is a non-transferable governance asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Berachain's Proof of Liquidity consensus?",
        "a": "Berachain uses Proof of Liquidity, where users who provide liquidity to allowlisted pools receive a governance token called BGT, and validators need BGT to be activated while handing most of their block rewards back to the liquidity providers who delegated to them. It is a Cosmos-style chain with an EVM-compatible execution layer and a native gas token called BERA."
      },
      {
        "q": "Can BGT be traded?",
        "a": "No, BGT is non-transferable; it is earned and delegated or redeemed for BERA through the protocol."
      },
      {
        "q": "What is the gas token?",
        "a": "BERA is the native gas token used for transaction fees on Berachain, while BGT is the non-transferable governance token."
      },
      {
        "q": "Why delegate BGT?",
        "a": "Delegating activates a validator and lets you direct emissions and earn a share of block rewards."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-avalanche-subnet-l1.html",
        "t": "What is an Avalanche L1 (formerly subnet), and how is it different from the C-Chain?",
        "d": "An Avalanche L1 is a custom blockchain launched on the Avalanche network with its own validators, gas token and rules, while the C-Chain is…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
        "d": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that…"
      }
    ]
  },
  {
    "slug": "crypto-berachain-honey-stablecoin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is HONEY, the stablecoin on Berachain?",
    "shortQ": "HONEY is Berachain's native over-collateralized stablecoin, minted through the Honey minting contract by depositing approved collateral such as stablecoins or LSDs and borrowing HONEY against it. It is designed to trade near one dollar and is used as the chain's main quote asset, with redemptions and stability mechanisms managed by the protocol.",
    "title": "Berachain HONEY Stablecoin Explained | AutoCat",
    "desc": "HONEY is Berachain's native over-collateralized stablecoin, minted through the Honey minting contract by depositing approved collateral such as stablecoins or LSDs and borrowing HONEY against it.",
    "keywords": "crypto berachain honey stablecoin, ethereum · new l2s & alt-evm, what is honey, the stablecoin on berachain",
    "lede": "HONEY is a CDP stablecoin: users lock collateral to mint it and repay it to unlock the collateral.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "HONEY is Berachain's native over-collateralized stablecoin, minted through the Honey minting contract by depositing approved collateral such as stablecoins or LSDs and borrowing HONEY against it."
      },
      {
        "b": "Common trigger.",
        "t": "The user tried to pay gas with HONEY and the transaction failed because gas is paid in BERA."
      },
      {
        "b": "What fixes it.",
        "t": "Keep BERA for gas and use HONEY as trading liquidity and quote asset."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "HONEY is a CDP stablecoin: users lock collateral to mint it and repay it to unlock the collateral."
        ],
        "code": {
          "lines": [
            "mint HONEY: deposit approved collateral (USDC, etc.) -> borrow HONEY",
            "redeem: repay HONEY -> withdraw collateral",
            "// soft peg ~1 USD; quote asset on BEX and other DEXs",
            "// gas is still paid in BERA"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to pay gas with HONEY and the transaction failed because gas is paid in BERA.",
          "The collateral used was not in the approved list and the mint call reverted.",
          "A HONEY depeg rumor came from a thin pool with little liquidity, not from the redemption price."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep BERA for gas and use HONEY as trading liquidity and quote asset.",
          "Check the approved collateral list and the health ratio before minting HONEY.",
          "Compare DEX prices with the protocol's redemption rate when HONEY trades off peg."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is HONEY, the stablecoin on Berachain?",
        "a": "HONEY is Berachain's native over-collateralized stablecoin, minted through the Honey minting contract by depositing approved collateral such as stablecoins or LSDs and borrowing HONEY against it. It is designed to trade near one dollar and is used as the chain's main quote asset, with redemptions and stability mechanisms managed by the protocol."
      },
      {
        "q": "Is HONEY a fiat-backed stablecoin?",
        "a": "It is over-collateralized by crypto collateral deposited in the minting contract, not by bank reserves."
      },
      {
        "q": "Can HONEY be used for gas?",
        "a": "No, gas on Berachain is paid in BERA, so keep some BERA aside."
      },
      {
        "q": "How does HONEY keep its peg?",
        "a": "Through over-collateralization and mint and redeem arbitrage against approved collateral."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
        "t": "Why does ethers throw BAD_DATA when decoding a contract response?",
        "d": "BAD_DATA means the returned bytes did not match what the ABI expected to decode. Usual causes are calling an address with no contract code,…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "What do Uniswap V3 'AS' and 'LOK' revert codes mean?",
        "d": "In the Uniswap V3 pool, AS means amountSpecified was zero, so the swap has nothing to do. LOK means the reentrancy lock is active: a mint,…"
      }
    ]
  },
  {
    "slug": "crypto-zora-network-op-stack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Zora Network?",
    "shortQ": "Zora Network is an OP Stack L2 that Zora runs for creator coins, NFTs and social tokens, with ETH as its gas token and an OP Stack bridge to Ethereum. Apps on it are mostly creator and collectible focused, and transfers in and out follow the standard OP Stack deposit and withdrawal flow.",
    "title": "Zora Network: Zora's L2 on the OP Stack | AutoCat",
    "desc": "Zora Network is an OP Stack L2 that Zora runs for creator coins, NFTs and social tokens, with ETH as its gas token and an OP Stack bridge to Ethereum.",
    "keywords": "crypto zora network op stack, ethereum · new l2s & alt-evm, what is zora network",
    "lede": "It is a Superchain-style chain optimized for creator assets, so the bridge and gas token are the familiar OP Stack ones.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Zora Network is an OP Stack L2 that Zora runs for creator coins, NFTs and social tokens, with ETH as its gas token and an OP Stack bridge to Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "A user bridged to Zora Network from a different OP Stack chain UI and expected the same chain."
      },
      {
        "b": "The fix.",
        "t": "Use Zora's own docs for the chain id, RPC and bridge addresses."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "It is a Superchain-style chain optimized for creator assets, so the bridge and gas token are the familiar OP Stack ones."
        ],
        "code": {
          "lines": [
            "OP Stack, gas ETH",
            "// bridge: standard OP Stack bridge",
            "// creator coins and NFT minting are the main apps",
            "// withdrawal: prove + challenge period + finalize"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user bridged to Zora Network from a different OP Stack chain UI and expected the same chain.",
          "The app assumed Zora had its own gas token and tried to fund the wrong asset.",
          "The withdrawal was expected to be immediate and the user did not know about the prove step."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Zora's own docs for the chain id, RPC and bridge addresses.",
          "Fund ETH on Zora Network for gas.",
          "Follow the OP Stack prove and finalize flow to withdraw to Ethereum."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Zora Network?",
        "a": "Zora Network is an OP Stack L2 that Zora runs for creator coins, NFTs and social tokens, with ETH as its gas token and an OP Stack bridge to Ethereum. Apps on it are mostly creator and collectible focused, and transfers in and out follow the standard OP Stack deposit and withdrawal flow."
      },
      {
        "q": "Is Zora Network an Ethereum L2?",
        "a": "Yes, it is an OP Stack L2 that settles to Ethereum and uses ETH for gas."
      },
      {
        "q": "What is Zora used for?",
        "a": "Mostly creator coins, NFTs and social tokens built by Zora and apps on the chain."
      },
      {
        "q": "Does Zora have its own token for gas?",
        "a": "No, gas on Zora Network is paid in ETH, the same native gas token as Ethereum and the other OP Stack chains."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "How do I handle chainChanged and accountsChanged events correctly?",
        "d": "Subscribe to the provider's chainChanged and accountsChanged events and update your app state from them rather than polling. On…"
      }
    ]
  },
  {
    "slug": "crypto-world-chain-world-id-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is World Chain and how does World ID affect fees?",
    "shortQ": "World Chain is an OP Stack L2 from the World project where verified World ID humans can get gas allowances and priority inclusion, while unverified addresses still transact on the same chain. Gas is paid in ETH, and the World ID verification is what enables the sponsored gas and priority treatment rather than changing the token.",
    "title": "World Chain and World ID: How Fees Work | AutoCat",
    "desc": "World Chain is an OP Stack L2 from the World project where verified World ID humans can get gas allowances and priority inclusion, while unverified addresses still transact on the same chain.",
    "keywords": "crypto world chain world id, ethereum · new l2s & alt-evm, what is world chain and how does world id affect fees",
    "lede": "World ID proves a unique person and unlocks sponsored gas and faster inclusion, while the chain itself is a normal OP Stack rollup.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "World Chain is an OP Stack L2 from the World project where verified World ID humans can get gas allowances and priority inclusion, while unverified addresses still transact on the same chain."
      },
      {
        "b": "Why it happens.",
        "t": "The user expected free transactions without verifying and was charged normal ETH gas."
      },
      {
        "b": "What to do.",
        "t": "Verify World ID in the World app to receive the gas allowance on World Chain."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "World ID proves a unique person and unlocks sponsored gas and faster inclusion, while the chain itself is a normal OP Stack rollup."
        ],
        "code": {
          "lines": [
            "OP Stack, gas token ETH",
            "World ID verified -> gas allowance / priority",
            "unverified -> normal fee and ordering",
            "// bridge: standard OP Stack bridge"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected free transactions without verifying and was charged normal ETH gas.",
          "A wallet on the chain had no ETH and no World ID allowance and could not transact.",
          "The World ID verification was done for a different app and did not apply on chain."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify World ID in the World app to receive the gas allowance on World Chain.",
          "Keep a little ETH for fees if you are not verified.",
          "Check the World Chain docs for how the allowance is credited to the address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is World Chain and how does World ID affect fees?",
        "a": "World Chain is an OP Stack L2 from the World project where verified World ID humans can get gas allowances and priority inclusion, while unverified addresses still transact on the same chain. Gas is paid in ETH, and the World ID verification is what enables the sponsored gas and priority treatment rather than changing the token."
      },
      {
        "q": "Is World Chain an L2?",
        "a": "Yes, it is an OP Stack L2 that settles to Ethereum and uses ETH for gas."
      },
      {
        "q": "Do I need World ID to use it?",
        "a": "No, unverified addresses can transact normally by paying gas in ETH."
      },
      {
        "q": "Does verifying give unlimited free gas?",
        "a": "No, it gives an allowance and priority inclusion under the chain's rules, not unlimited free gas."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-l2-optimism-superchain-op-stack.html",
        "t": "What is the Superchain, and which chains run on the OP Stack?",
        "d": "The OP Stack is Optimism's open-source rollup software and the Superchain is the group of chains built on it that share L1 security and…"
      },
      {
        "h": "/qa/crypto-l2-l2beat-stages-decentralization.html",
        "t": "What do Stage 0, Stage 1 and Stage 2 mean on L2BEAT?",
        "d": "L2BEAT's Stages measure a rollup's decentralization: Stage 0 is full training wheels with a centralized operator, Stage 1 requires an exit…"
      }
    ]
  },
  {
    "slug": "crypto-abstract-chain-zksync-stack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Abstract chain built on?",
    "shortQ": "Abstract is a consumer-focused L2 built on the ZK Stack, so it uses zkSync's zero-knowledge rollup architecture with a different chain id, gas token ETH and its own bridge to Ethereum. Fees follow the ZK Stack model with an L1 component, and withdrawals are zk-style proofs that finalize after the chain's finality delay.",
    "title": "Abstract Chain: ZK Stack Consumer L2 | AutoCat",
    "desc": "Abstract is a consumer-focused L2 built on the ZK Stack, so it uses zkSync's zero-knowledge rollup architecture with a different chain id, gas token ETH and its own bridge to Ethereum.",
    "keywords": "crypto abstract chain zksync stack, ethereum · new l2s & alt-evm, what is abstract chain built on",
    "lede": "Abstract is not an OP Stack chain; its transactions, fee model and withdrawal proof come from the zkSync ZK Stack.",
    "short": [
      {
        "b": "In short.",
        "t": "Abstract is a consumer-focused L2 built on the ZK Stack, so it uses zkSync's zero-knowledge rollup architecture with a different chain id, gas token ETH and its own bridge to Ethereum."
      },
      {
        "b": "Usual trigger.",
        "t": "A developer deployed with OP Stack tooling assumptions and the bridge addresses did not exist."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the ZK Stack documentation and Abstract's own chain id and bridge addresses."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Abstract is not an OP Stack chain; its transactions, fee model and withdrawal proof come from the zkSync ZK Stack."
        ],
        "code": {
          "lines": [
            "ZK Stack rollup, gas token ETH",
            "// bridge: ZK Stack bridge + finalize on L1",
            "// speed: fast soft confirmations, zk finality later",
            "// check chain id and RPC from Abstract docs"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A developer deployed with OP Stack tooling assumptions and the bridge addresses did not exist.",
          "The user expected the seven-day OP Stack challenge period and misjudged the timing.",
          "The fee estimate omitted the L1 component of the ZK Stack fee."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the ZK Stack documentation and Abstract's own chain id and bridge addresses.",
          "Estimate fees with the chain's fee model that includes the L1 component.",
          "Follow the ZK Stack finalize steps for withdrawals to Ethereum."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Abstract chain built on?",
        "a": "Abstract is a consumer-focused L2 built on the ZK Stack, so it uses zkSync's zero-knowledge rollup architecture with a different chain id, gas token ETH and its own bridge to Ethereum. Fees follow the ZK Stack model with an L1 component, and withdrawals are zk-style proofs that finalize after the chain's finality delay."
      },
      {
        "q": "Does Abstract use ETH for gas?",
        "a": "Yes, Abstract uses ETH as its native gas token on the ZK Stack."
      },
      {
        "q": "Is Abstract an OP Stack chain?",
        "a": "No, Abstract is built on zkSync's ZK Stack rather than the OP Stack, so its bridge and fee model are ZK Stack ones."
      },
      {
        "q": "How do withdrawals from Abstract work?",
        "a": "They are ZK proofs that finalize on Ethereum after the chain's finality delay."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-unpredictable-gas-limit.html",
        "t": "Why does ethers throw UNPREDICTABLE_GAS_LIMIT?",
        "d": "UNPREDICTABLE_GAS_LIMIT means ethers' automatic gas estimation failed, usually because the transaction would revert during simulation, or…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Why does a Uniswap Universal Router swap revert with 'Too little received'?",
        "d": "The Universal Router checks that the amount received at the end meets the minimum output you specified. 'Too little received' means the…"
      }
    ]
  },
  {
    "slug": "crypto-mantle-mnt-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "Does Mantle use MNT as its gas token instead of ETH?",
    "shortQ": "Yes. Mantle uses MNT, its native token, as the gas token for transactions on its L2, which is one of the main differences from OP Stack and ZK Stack chains that charge ETH. Wallets on Mantle need MNT to pay fees, and bridges or exchanges that fund Mantle send MNT for gas alongside the assets you are moving.",
    "title": "Mantle Gas Token: MNT Instead of ETH | AutoCat",
    "desc": "Yes. Mantle uses MNT, its native token, as the gas token for transactions on its L2, which is one of the main differences from OP Stack and ZK Stack chains that charge ETH.",
    "keywords": "crypto mantle mnt gas token, ethereum · new l2s & alt-evm, does mantle use mnt as its gas token instead of eth",
    "lede": "Mantle chose a custom gas token, so a wallet funded only with ETH cannot send a transaction there.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yes. Mantle uses MNT, its native token, as the gas token for transactions on its L2, which is one of the main differences from OP Stack and ZK Stack chains that charge ETH."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet had ETH on Mantle and could not pay a transaction fee."
      },
      {
        "b": "What fixes it.",
        "t": "Keep MNT on Mantle to pay for gas."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Mantle chose a custom gas token, so a wallet funded only with ETH cannot send a transaction there."
        ],
        "code": {
          "lines": [
            "chain: Mantle L2 (modular rollup with EigenDA)",
            "gas token: MNT",
            "// bridge from Ethereum: deposit assets + MNT for gas",
            "// fee estimator must read the MNT gas price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet had ETH on Mantle and could not pay a transaction fee.",
          "A bridge sent tokens to Mantle without MNT and the user could not move them.",
          "A fee display assumed ETH and showed the wrong cost."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep MNT on Mantle to pay for gas.",
          "Bridge or withdraw MNT to the Mantle wallet before you need to transact.",
          "Use tools whose fee estimators know the chain's gas token."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Mantle use MNT as its gas token instead of ETH?",
        "a": "Yes. Mantle uses MNT, its native token, as the gas token for transactions on its L2, which is one of the main differences from OP Stack and ZK Stack chains that charge ETH. Wallets on Mantle need MNT to pay fees, and bridges or exchanges that fund Mantle send MNT for gas alongside the assets you are moving."
      },
      {
        "q": "Is MNT also the governance token?",
        "a": "MNT is the native token of the Mantle ecosystem and is used as the gas token on Mantle."
      },
      {
        "q": "Can I pay gas in ETH on Mantle?",
        "a": "No, Mantle's native gas token is MNT, so a wallet funded only with ETH cannot pay transactions there."
      },
      {
        "q": "What data availability does Mantle use?",
        "a": "Mantle uses a modular design with an external data availability layer for posting transaction data."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "How does MEV Blocker protect against sandwich attacks?",
        "d": "MEV Blocker is a private RPC that sends your transactions to builders through an order flow auction so searchers cannot sandwich them in…"
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
        "t": "Why does ethers throw NUMERIC_FAULT overflow?",
        "d": "NUMERIC_FAULT overflow means a number exceeded the range ethers can represent for that operation, usually from converting a huge BigInt…"
      }
    ]
  },
  {
    "slug": "crypto-mantle-meth-liquid-staking",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is mETH on Mantle?",
    "shortQ": "mETH is Mantle's liquid staking token that represents ETH staked through Mantle's staking protocol on Ethereum, accruing staking rewards through an exchange rate rather than a rebasing balance. It can be bridged to Mantle and used in Mantle DeFi, and its price can deviate from ETH slightly when there is a rush to exit.",
    "title": "Mantle mETH: Liquid Staking Token | AutoCat",
    "desc": "mETH is Mantle's liquid staking token that represents ETH staked through Mantle's staking protocol on Ethereum, accruing staking rewards through an exchange rate rather than a rebasing balance.",
    "keywords": "crypto mantle meth liquid staking, ethereum · new l2s & alt-evm, what is meth on mantle",
    "lede": "mETH is a staking receipt whose value is the staked ETH plus rewards, so its exchange rate grows over time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "mETH is Mantle's liquid staking token that represents ETH staked through Mantle's staking protocol on Ethereum, accruing staking rewards through an exchange rate rather than a rebasing balance."
      },
      {
        "b": "Most common cause.",
        "t": "The user expected mETH to rebase like stETH and its balance never changed."
      },
      {
        "b": "The fix.",
        "t": "Read the mETH exchange rate to see the accrued staking rewards."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "mETH is a staking receipt whose value is the staked ETH plus rewards, so its exchange rate grows over time."
        ],
        "code": {
          "lines": [
            "stake ETH -> receive mETH (exchange rate based)",
            "unstake -> request, then claim after the protocol's delay",
            "// can bridge mETH to Mantle L2 for DeFi",
            "// check the mETH/ETH rate and withdrawal queue"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected mETH to rebase like stETH and its balance never changed.",
          "A large unstake request waited in the withdrawal queue longer than expected.",
          "mETH traded below ETH in a thin pool and the user sold at a discount."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the mETH exchange rate to see the accrued staking rewards.",
          "Check the unstake delay and queue before planning to exit.",
          "Compare DEX prices with the exchange rate if you sell mETH."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is mETH on Mantle?",
        "a": "mETH is Mantle's liquid staking token that represents ETH staked through Mantle's staking protocol on Ethereum, accruing staking rewards through an exchange rate rather than a rebasing balance. It can be bridged to Mantle and used in Mantle DeFi, and its price can deviate from ETH slightly when there is a rush to exit."
      },
      {
        "q": "Does mETH rebase?",
        "a": "No, mETH accrues rewards through an increasing exchange rate rather than by rebasing balances."
      },
      {
        "q": "Can I use mETH on Mantle?",
        "a": "Yes, mETH can be bridged to Mantle and used in its DeFi apps."
      },
      {
        "q": "Is mETH pegged to ETH?",
        "a": "It tracks the staked ETH plus rewards, but its market price can trade slightly above or below ETH."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "How do I read the revert reason from an ethers v6 CALL_EXCEPTION?",
        "d": "Catch the error and read error.reason for the decoded Error string, error.data for the raw hex revert data and error.revert for a decoded…"
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      }
    ]
  },
  {
    "slug": "crypto-mode-network-fee-share",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Mode Network's app fee sharing?",
    "shortQ": "Mode is an OP Stack L2 with an app-focused fee sharing model where apps that bring activity to the chain can register to receive a share of the sequencer revenue their users generate. The share is claimed by the app's registered wallet through the protocol's contracts, so the revenue depends on actual usage rather than on a subsidy.",
    "title": "Mode Network Sequencer Fee Sharing | AutoCat",
    "desc": "Mode is an OP Stack L2 with an app-focused fee sharing model where apps that bring activity to the chain can register to receive a share of the sequencer revenue their users generate.",
    "keywords": "crypto mode network fee share, ethereum · new l2s & alt-evm, what is mode network's app fee sharing",
    "lede": "Fee sharing turns part of the chain's sequencer revenue back to the apps that generate it, tracked on chain by attribution.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Mode is an OP Stack L2 with an app-focused fee sharing model where apps that bring activity to the chain can register to receive a share of the sequencer revenue their users generate."
      },
      {
        "b": "Why it happens.",
        "t": "The app assumed it would earn fees without registering or without on-chain attribution."
      },
      {
        "b": "What to do.",
        "t": "Register the app's address in the fee-sharing contract to be eligible."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Fee sharing turns part of the chain's sequencer revenue back to the apps that generate it, tracked on chain by attribution."
        ],
        "code": {
          "lines": [
            "OP Stack, gas ETH",
            "// app registers an address and a fee share",
            "// claim: withdraw accrued share from the contract",
            "// attribution by the referring contract or the app's transactions"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The app assumed it would earn fees without registering or without on-chain attribution.",
          "The claim was delayed because the contract only lets registered wallets withdraw.",
          "The user compared Mode's fee sharing with airdrop points and expected both."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Register the app's address in the fee-sharing contract to be eligible.",
          "Check the claimable balance on the official dashboard before withdrawing.",
          "Read the current share rules, since the program can be updated."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Mode Network's app fee sharing?",
        "a": "Mode is an OP Stack L2 with an app-focused fee sharing model where apps that bring activity to the chain can register to receive a share of the sequencer revenue their users generate. The share is claimed by the app's registered wallet through the protocol's contracts, so the revenue depends on actual usage rather than on a subsidy."
      },
      {
        "q": "Does Mode use ETH for gas?",
        "a": "Yes, Mode is an OP Stack L2 that settles to Ethereum and charges its gas fees in ETH."
      },
      {
        "q": "Is the fee share a fixed percentage?",
        "a": "The share is set by the protocol's current fee-sharing rules, so check the latest documentation."
      },
      {
        "q": "Who pays the shared fee?",
        "a": "It comes from the sequencer revenue generated by the activity attributed to the app."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      },
      {
        "h": "/qa/crypto-evmdev-data-location-must-be-memory-calldata.html",
        "t": "Why does Solidity say data location must be memory or calldata?",
        "d": "Reference types such as string, bytes, arrays and structs need an explicit data location. External function parameters must use calldata or…"
      }
    ]
  },
  {
    "slug": "crypto-blast-native-yield-eth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "How does Blast's native yield on ETH work?",
    "shortQ": "Blast gives ETH bridged to it a native yield by staking it with Lido and passing the staking rewards to holders of the rebasing ETH on Blast, while stablecoins like USDB earn yield from T-bill style protocols. The yield is built into the chain's native assets rather than paid by an external app, but it depends on the underlying protocols and is not risk free.",
    "title": "Blast Native Yield: ETH Yield Mechanism | AutoCat",
    "desc": "Blast gives ETH bridged to it a native yield by staking it with Lido and passing the staking rewards to holders of the rebasing ETH on Blast, while stablecoins like USDB earn yield from T-bill style…",
    "keywords": "crypto blast native yield eth, ethereum · new l2s & alt-evm, how does blast's native yield on eth work",
    "lede": "Blast routes the chain's idle ETH and stablecoins into yield sources and passes the return to native asset holders.",
    "short": [
      {
        "b": "In short.",
        "t": "Blast gives ETH bridged to it a native yield by staking it with Lido and passing the staking rewards to holders of the rebasing ETH on Blast, while stablecoins like USDB earn yield from T-bill style protocols."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected a fixed APY and was surprised when the yield rate changed."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat the yield as variable and linked to the underlying staking and T-bill rates."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Blast routes the chain's idle ETH and stablecoins into yield sources and passes the return to native asset holders."
        ],
        "code": {
          "lines": [
            "ETH on Blast -> staked via Lido -> rebasing ETH (rewards)",
            "USDB -> T-bill style yield",
            "// yield per block accrues to holders automatically",
            "// risk: underlying staking or protocol risk"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected a fixed APY and was surprised when the yield rate changed.",
          "The withdrawal to Ethereum took longer because the staked ETH had to be unstaked.",
          "A DeFi app on Blast wrapped the rebasing ETH into a static balance token and hid the yield."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat the yield as variable and linked to the underlying staking and T-bill rates.",
          "Check the withdrawal delay if you need ETH back on Ethereum.",
          "Read the app docs to see whether wrapped balances include or exclude the native yield."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Blast's native yield on ETH work?",
        "a": "Blast gives ETH bridged to it a native yield by staking it with Lido and passing the staking rewards to holders of the rebasing ETH on Blast, while stablecoins like USDB earn yield from T-bill style protocols. The yield is built into the chain's native assets rather than paid by an external app, but it depends on the underlying protocols and is not risk free."
      },
      {
        "q": "Is Blast's yield guaranteed?",
        "a": "No, it comes from staking and T-bill protocols and depends on their returns and risks."
      },
      {
        "q": "Does the ETH balance rebase on Blast?",
        "a": "Yes, the native ETH asset on Blast is rebasing and reflects staking rewards."
      },
      {
        "q": "What is USDB?",
        "a": "It is Blast's native stablecoin that accrues yield from a T-bill style source."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
        "d": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers…"
      },
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "What is proposer-builder separation (PBS) on Ethereum?",
        "d": "Proposer-builder separation splits block production into two roles: builders assemble the most profitable block from order flow and MEV,…"
      }
    ]
  },
  {
    "slug": "crypto-blast-usdb-stablecoin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is USDB on Blast and why is it not called USDC?",
    "shortQ": "USDB is Blast's native stablecoin, backed by DAI bridged from Ethereum that the chain puts into a T-bill style yield source, and its balance grows automatically with the yield. It is not USDC because the backing asset and issuer are different, so USDB trades at a dollar peg by market confidence rather than being a Circle-issued token.",
    "title": "Blast USDB: Native Stablecoin Explained | AutoCat",
    "desc": "USDB is Blast's native stablecoin, backed by DAI bridged from Ethereum that the chain puts into a T-bill style yield source, and its balance grows automatically with the yield.",
    "keywords": "crypto blast usdb stablecoin, ethereum · new l2s & alt-evm, what is usdb on blast and why is it not called usdc",
    "lede": "USDB is a yield-bearing native stablecoin whose backing is DAI and whose peg depends on the protocol rather than a fiat issuer.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "USDB is Blast's native stablecoin, backed by DAI bridged from Ethereum that the chain puts into a T-bill style yield source, and its balance grows automatically with the yield."
      },
      {
        "b": "Common trigger.",
        "t": "The user assumed USDB was USDC and sent it to an address that only accepts USDC."
      },
      {
        "b": "What fixes it.",
        "t": "Check which stablecoin the receiving app expects before sending USDB."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "USDB is a yield-bearing native stablecoin whose backing is DAI and whose peg depends on the protocol rather than a fiat issuer."
        ],
        "code": {
          "lines": [
            "USDB backing: bridged DAI used in T-bill style protocol",
            "// rebasing balance accrues yield",
            "swap DAI/USDC <-> USDB on Blast DEXs",
            "// gas on Blast is ETH"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user assumed USDB was USDC and sent it to an address that only accepts USDC.",
          "A wallet showed a growing USDB balance and the user thought it was a reward error.",
          "USDB traded slightly below a dollar in a thin pool."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check which stablecoin the receiving app expects before sending USDB.",
          "Read the protocol's backing and yield source to understand the peg risk.",
          "Use DEX liquidity and the redemption mechanism when you need to exit USDB."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is USDB on Blast and why is it not called USDC?",
        "a": "USDB is Blast's native stablecoin, backed by DAI bridged from Ethereum that the chain puts into a T-bill style yield source, and its balance grows automatically with the yield. It is not USDC because the backing asset and issuer are different, so USDB trades at a dollar peg by market confidence rather than being a Circle-issued token."
      },
      {
        "q": "Is USDB issued by Circle?",
        "a": "No, USDB is native to Blast, backed by bridged DAI and a yield source, not issued by Circle."
      },
      {
        "q": "Does USDB pay yield?",
        "a": "Yes, its balance accrues yield from the T-bill style protocol backing it."
      },
      {
        "q": "Can I swap USDB to USDC?",
        "a": "Yes, through a DEX pool on Blast that holds both, at the market rate."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-wagmi-connector-not-connected-error.html",
        "t": "Why does wagmi throw ConnectorNotConnectedError?",
        "d": "ConnectorNotConnectedError is thrown when a wagmi action like writeContract or sendTransaction runs while no connector is connected, or…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "What does MEV-Boost do for an Ethereum validator?",
        "d": "MEV-Boost is sidecar software that connects a validator to trusted relays. Before proposing a block, the validator asks relays for the…"
      }
    ]
  },
  {
    "slug": "crypto-linea-l1-fee-component",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "Does Linea charge an L1 data fee on top of L2 gas?",
    "shortQ": "Yes. Linea charges an L2 execution fee plus an L1 data cost for posting the transaction to Ethereum, and the total is returned by the node's fee estimate as a single gas price estimate with the L1 component included. The L1 part moves with Ethereum fees and data posting method, so it can dominate the cost of a small transaction.",
    "title": "Linea Fees: L2 Gas and L1 Data Cost | AutoCat",
    "desc": "Yes. Linea charges an L2 execution fee plus an L1 data cost for posting the transaction to Ethereum, and the total is returned by the node's fee estimate as a single gas price estimate with the L1…",
    "keywords": "crypto linea l1 fee component, ethereum · new l2s & alt-evm, does linea charge an l1 data fee on top of l2 gas",
    "lede": "Linea is a zk rollup that posts data to Ethereum, so every transaction carries a share of that posting cost.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes. Linea charges an L2 execution fee plus an L1 data cost for posting the transaction to Ethereum, and the total is returned by the node's fee estimate as a single gas price estimate with the L1…."
      },
      {
        "b": "Most common cause.",
        "t": "The user compared Linea fees with a pure L2 gas price and expected a smaller number."
      },
      {
        "b": "The fix.",
        "t": "Use the node's own fee estimate rather than a hardcoded L2 gas price."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Linea is a zk rollup that posts data to Ethereum, so every transaction carries a share of that posting cost."
        ],
        "code": {
          "lines": [
            "// Linea fee = L2 execution + L1 data cost",
            "eth_estimateGas / fee history returns the effective price",
            "// wallet shows total fee in ETH",
            "// L1 data cost varies with Ethereum fees and blobs"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared Linea fees with a pure L2 gas price and expected a smaller number.",
          "A simple transfer cost more than expected during high Ethereum blob fees.",
          "A custom estimator used only the L2 base fee and undercounted the L1 portion."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the node's own fee estimate rather than a hardcoded L2 gas price.",
          "Expect the L1 part to move with Ethereum fees.",
          "Keep calldata small for cheap transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Linea charge an L1 data fee on top of L2 gas?",
        "a": "Yes. Linea charges an L2 execution fee plus an L1 data cost for posting the transaction to Ethereum, and the total is returned by the node's fee estimate as a single gas price estimate with the L1 component included. The L1 part moves with Ethereum fees and data posting method, so it can dominate the cost of a small transaction."
      },
      {
        "q": "What token is gas on Linea?",
        "a": "Gas on Linea is paid in ETH, the chain's native token, and the fee includes the L1 data posting component."
      },
      {
        "q": "Can the L1 fee be refunded?",
        "a": "No, the L1 data cost is charged for publishing the transaction to Ethereum."
      },
      {
        "q": "Why is a simple transfer not always cheap?",
        "a": "The L1 posting share can dominate small transactions when Ethereum fees are high."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32700-parse-error.html",
        "t": "Why does a JSON-RPC request fail with -32700 parse error?",
        "d": "JSON-RPC error -32700 means the server could not parse the request body as JSON. In dApp code it typically comes from sending a malformed…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-ledger-metamask-open-app-error.html",
        "t": "Why does MetaMask say the Ledger app is closed or the device is locked?",
        "d": "MetaMask is connected to a Ledger hardware wallet, but the Ledger must be unlocked, the Ethereum app must be open on the device and…"
      }
    ]
  },
  {
    "slug": "crypto-linea-withdrawal-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "How long does a Linea withdrawal to Ethereum take?",
    "shortQ": "A Linea withdrawal is a zk rollup withdrawal: the transaction is finalized at batch level on Linea and then proven on Ethereum, and the funds are claimable once the proof for that batch is submitted and finalized. That usually takes from minutes to a few hours depending on proof and L1 finality, and the claim needs an L1 transaction.",
    "title": "Linea Withdrawal Time and Finality | AutoCat",
    "desc": "A Linea withdrawal is a zk rollup withdrawal: the transaction is finalized at batch level on Linea and then proven on Ethereum, and the funds are claimable once the proof for that batch is submitted…",
    "keywords": "crypto linea withdrawal time, ethereum · new l2s & alt-evm, how long does a linea withdrawal to ethereum take",
    "lede": "The withdrawal waits for its batch's validity proof to be accepted on Ethereum and then needs a claim call.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A Linea withdrawal is a zk rollup withdrawal: the transaction is finalized at batch level on Linea and then proven on Ethereum, and the funds are claimable once the proof for that batch is submitted and finalized."
      },
      {
        "b": "Why it happens.",
        "t": "The user tried to claim before the batch was proven and the claim reverted."
      },
      {
        "b": "What to do.",
        "t": "Wait for the batch proof to be finalized on Ethereum before claiming."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The withdrawal waits for its batch's validity proof to be accepted on Ethereum and then needs a claim call."
        ],
        "code": {
          "lines": [
            "1. withdraw on Linea (burn)",
            "2. batch proven on Ethereum",
            "3. claim on L1 bridge contract (message proof)",
            "// claim gas paid in ETH on L1"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to claim before the batch was proven and the claim reverted.",
          "The claim was done by a relayer that the user did not check for status.",
          "The withdrawal amount was under the bridge's minimum and could not be claimed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the batch proof to be finalized on Ethereum before claiming.",
          "Use the Linea bridge to track the proof and claim status for the withdrawal.",
          "Check the minimum withdrawal amount and the claim gas before starting a small withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a Linea withdrawal to Ethereum take?",
        "a": "A Linea withdrawal is a zk rollup withdrawal: the transaction is finalized at batch level on Linea and then proven on Ethereum, and the funds are claimable once the proof for that batch is submitted and finalized. That usually takes from minutes to a few hours depending on proof and L1 finality, and the claim needs an L1 transaction."
      },
      {
        "q": "Is the withdrawal immediate?",
        "a": "No, it waits for the zk proof of the batch to be finalized on Ethereum."
      },
      {
        "q": "Does Linea have a seven-day challenge period?",
        "a": "No, zk rollups rely on validity proofs rather than a long challenge window, though L1 finality still applies."
      },
      {
        "q": "Can I claim on behalf of someone else?",
        "a": "The claim is a function on L1 that anyone can call for a completed message, with the funds sent to the recipient."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-already-processing-request.html",
        "t": "Why does MetaMask say a request is already pending?",
        "d": "MetaMask allows only one open request prompt at a time; the error 'Already processing eth_requestAccounts' or similar appears when a…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "Why does ERC-4337 return AA51 prefund below actual gas cost?",
        "d": "AA51 means that at settlement the UserOperation's actual gas cost was higher than the prefund collected from the sender or paymaster…"
      }
    ]
  },
  {
    "slug": "crypto-taiko-based-rollup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is a based rollup like Taiko?",
    "shortQ": "A based rollup uses Ethereum's own block proposers to order the rollup's transactions, so there is no separate sequencer; Taiko is based in this sense and also uses a contestable proving system where provers post proofs for blocks. That design removes the sequencer as a single point of liveness or censorship, but latency now follows Ethereum block time rather than sub-second sequencing.",
    "title": "Taiko Based Rollup Explained | AutoCat",
    "desc": "A based rollup uses Ethereum's own block proposers to order the rollup's transactions, so there is no separate sequencer; Taiko is based in this sense and also uses a contestable proving system where…",
    "keywords": "crypto taiko based rollup, ethereum · new l2s & alt-evm, what is a based rollup like taiko",
    "lede": "Based rollups inherit ordering and liveness from L1 proposers instead of running their own sequencer.",
    "short": [
      {
        "b": "In short.",
        "t": "A based rollup uses Ethereum's own block proposers to order the rollup's transactions, so there is no separate sequencer; Taiko is based in this sense and also uses a contestable proving system where provers post proofs for blocks."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected sub-second confirmations like a sequenced L2 and saw a longer wait."
      },
      {
        "b": "How to resolve it.",
        "t": "Expect confirmation latency close to L1 block time on a based rollup."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Based rollups inherit ordering and liveness from L1 proposers instead of running their own sequencer."
        ],
        "code": {
          "lines": [
            "based rollup: L1 proposer includes L2 blocks / batches",
            "no separate sequencer -> no sequencer downtime",
            "// latency ~ Ethereum block time",
            "// Taiko: multiple provers compete to prove blocks"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected sub-second confirmations like a sequenced L2 and saw a longer wait.",
          "A batch was delayed because no L1 proposer included it in time.",
          "A proving contest allowed a wrong proof to be challenged and the block had to be re-proven."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Expect confirmation latency close to L1 block time on a based rollup.",
          "Read the chain's proving window and finality rules before a large transaction.",
          "Use the chain's bridge and explorer for accurate status."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a based rollup like Taiko?",
        "a": "A based rollup uses Ethereum's own block proposers to order the rollup's transactions, so there is no separate sequencer; Taiko is based in this sense and also uses a contestable proving system where provers post proofs for blocks. That design removes the sequencer as a single point of liveness or censorship, but latency now follows Ethereum block time rather than sub-second sequencing."
      },
      {
        "q": "Does a based rollup have a sequencer?",
        "a": "No, it relies on Ethereum's block proposers to order and include its transactions."
      },
      {
        "q": "Why is a based rollup slower?",
        "a": "It cannot produce blocks faster than the L1 inclusion path it depends on."
      },
      {
        "q": "How does Taiko prove blocks?",
        "a": "Provers post proofs for proposed blocks and compete for the reward, with a challenge and bond mechanism."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "What do Solidity Panic codes 0x21, 0x22, 0x31, 0x41 and 0x51 mean?",
        "d": "Solidity panics are runtime errors with a code: 0x21 enum conversion out of range, 0x22 incorrectly encoded storage byte array, 0x31 pop on…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32700-parse-error.html",
        "t": "Why does a JSON-RPC request fail with -32700 parse error?",
        "d": "JSON-RPC error -32700 means the server could not parse the request body as JSON. In dApp code it typically comes from sending a malformed…"
      }
    ]
  },
  {
    "slug": "crypto-celo-stablecoin-gas-fees",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "How does Celo let users pay gas fees in stablecoins?",
    "shortQ": "Celo supports paying transaction fees in approved fee currencies such as USDC, USDT or cUSD instead of only the native CELO token, through its fee currency mechanism in the transaction envelope. The user needs a balance of that stablecoin and a little CELO is no longer required when the fee currency is set, which makes gas feel like a dollar cost.",
    "title": "Celo Gas Fees in Stablecoins Explained | AutoCat",
    "desc": "Celo supports paying transaction fees in approved fee currencies such as USDC, USDT or cUSD instead of only the native CELO token, through its fee currency mechanism in the transaction envelope.",
    "keywords": "crypto celo stablecoin gas fees, ethereum · new l2s & alt-evm, how does celo let users pay gas fees in stablecoins",
    "lede": "A fee currency transaction tells the protocol which token pays the gas, and the node estimates the fee in that token.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Celo supports paying transaction fees in approved fee currencies such as USDC, USDT or cUSD instead of only the native CELO token, through its fee currency mechanism in the transaction envelope."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet did not support fee currency transactions and still required CELO."
      },
      {
        "b": "What fixes it.",
        "t": "Use a wallet that supports Celo fee currency transactions and choose the fee token."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "A fee currency transaction tells the protocol which token pays the gas, and the node estimates the fee in that token."
        ],
        "code": {
          "lines": [
            "// tx field: feeCurrency = stablecoin address",
            "fee charged in that token instead of CELO",
            "// sign tx with fee currency set in the envelope",
            "// fee estimate: eth_gasPrice in that currency"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet did not support fee currency transactions and still required CELO.",
          "The token chosen was not in the approved fee currency list and the transaction failed.",
          "The fee estimate was read in CELO and the user sent the wrong amount."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a wallet that supports Celo fee currency transactions and choose the fee token.",
          "Keep a small balance of the chosen stablecoin before sending.",
          "Use the node's fee estimate for the chosen fee currency."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Celo let users pay gas fees in stablecoins?",
        "a": "Celo supports paying transaction fees in approved fee currencies such as USDC, USDT or cUSD instead of only the native CELO token, through its fee currency mechanism in the transaction envelope. The user needs a balance of that stablecoin and a little CELO is no longer required when the fee currency is set, which makes gas feel like a dollar cost."
      },
      {
        "q": "Is CELO still needed?",
        "a": "You can pay in an approved stablecoin, but CELO remains the native token and some actions may still need it."
      },
      {
        "q": "Which tokens are approved?",
        "a": "The set of approved fee currencies is configured on chain and can change, so check the list."
      },
      {
        "q": "Does this work on Celo L2?",
        "a": "Yes, Celo's L2 retains the fee currency model from its L1 design."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-flashbots-protect-rpc-private-tx.html",
        "t": "How does the Flashbots Protect RPC hide a transaction from the mempool?",
        "d": "When you set your wallet's RPC to Flashbots Protect, transactions are sent to Flashbots instead of the public mempool. They are forwarded…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "What is JIT (just-in-time) liquidity on Uniswap V3?",
        "d": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and…"
      }
    ]
  },
  {
    "slug": "crypto-sonic-fee-monetization",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Sonic's fee monetization for apps?",
    "shortQ": "Sonic is an EVM L1 that lets apps register to earn a share of the fees their users generate, similar to a sequencer fee share on an L2: the app's destination wallet receives a percentage of the gas fees from transactions attributed to it. The program is set by Sonic's governance, so the rate and eligibility rules are read from its current documentation rather than assumed.",
    "title": "Sonic Fee Monetization: Apps Earn Fees | AutoCat",
    "desc": "Sonic is an EVM L1 that lets apps register to earn a share of the fees their users generate, similar to a sequencer fee share on an L2: the app's destination wallet receives a percentage of the gas…",
    "keywords": "crypto sonic fee monetization, ethereum · new l2s & alt-evm, what is sonic's fee monetization for apps",
    "lede": "Fee monetization attributes gas fees to the app that routed the transaction and shares part of that revenue with the app.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Sonic is an EVM L1 that lets apps register to earn a share of the fees their users generate, similar to a sequencer fee share on an L2: the app's destination wallet receives a percentage of the gas fees from transactions attributed to it."
      },
      {
        "b": "Most common cause.",
        "t": "The app did not register or route through its contract and earned no share."
      },
      {
        "b": "The fix.",
        "t": "Register the app and route its transactions through the fee monetization contract."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Fee monetization attributes gas fees to the app that routed the transaction and shares part of that revenue with the app."
        ],
        "code": {
          "lines": [
            "// app registers in the fee monetization contract",
            "tx routed via the app -> gas fee share accrues",
            "// claim by the app's wallet",
            "// rate set by governance"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The app did not register or route through its contract and earned no share.",
          "The share was expected from all activity rather than from the attributed transactions.",
          "The claim address was wrong and the balance sat unclaimed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Register the app and route its transactions through the fee monetization contract.",
          "Check the current rate and the claim address with the app's owner wallet.",
          "Read the Sonic documentation for the current program rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Sonic's fee monetization for apps?",
        "a": "Sonic is an EVM L1 that lets apps register to earn a share of the fees their users generate, similar to a sequencer fee share on an L2: the app's destination wallet receives a percentage of the gas fees from transactions attributed to it. The program is set by Sonic's governance, so the rate and eligibility rules are read from its current documentation rather than assumed."
      },
      {
        "q": "Is gas on Sonic paid in S?",
        "a": "Sonic is an EVM-compatible L1 with its own native token S, which is used to pay gas fees on the network."
      },
      {
        "q": "Does every transaction earn fees?",
        "a": "Only transactions attributed to a registered app through the fee monetization path earn a share."
      },
      {
        "q": "Is the fee share fixed forever?",
        "a": "The rate is governed and can be changed, so check the current rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-l2-preconfirmation-soft-confirmation.html",
        "t": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
        "d": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "Why is window.ethereum undefined when my dApp loads?",
        "d": "No injected wallet provider is present in that browser context: the extension is not installed, is disabled, or the page is open in a…"
      }
    ]
  },
  {
    "slug": "crypto-ronin-passkey-gasless-onboarding",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "How does Ronin let new users transact without paying gas first?",
    "shortQ": "Ronin supports wallets with passkeys and sponsored transactions, letting a new user create an account and send an operation without holding the gas token first, because a sponsor contract or paymaster pays the fee. The account is an EVM address controlled by a passkey or key, and the sponsorship policy decides which actions are covered.",
    "title": "Ronin Gasless Onboarding and Passkeys | AutoCat",
    "desc": "Ronin supports wallets with passkeys and sponsored transactions, letting a new user create an account and send an operation without holding the gas token first, because a sponsor contract or…",
    "keywords": "crypto ronin passkey gasless onboarding, ethereum · new l2s & alt-evm, how does ronin let new users transact without paying gas first",
    "lede": "Sponsored transactions move the gas cost to a sponsor contract or paymaster so the new user does not need the native token.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Ronin supports wallets with passkeys and sponsored transactions, letting a new user create an account and send an operation without holding the gas token first, because a sponsor contract or paymaster pays the fee."
      },
      {
        "b": "Why it happens.",
        "t": "The action was not in the sponsor's policy, so the transaction still needed gas."
      },
      {
        "b": "What to do.",
        "t": "Use the Ronin wallet's passkey flow and check which actions are sponsored."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Sponsored transactions move the gas cost to a sponsor contract or paymaster so the new user does not need the native token."
        ],
        "code": {
          "lines": [
            "// Ronin wallet: passkey creates an EVM account",
            "sponsored tx -> sponsor pays gas for the allowed actions",
            "// only actions covered by the sponsor policy",
            "// native token RON for unsponsored transactions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The action was not in the sponsor's policy, so the transaction still needed gas.",
          "The passkey was lost with the device and the account needed a recovery method.",
          "The dapp used a standard transaction instead of the sponsored path."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Ronin wallet's passkey flow and check which actions are sponsored.",
          "Set up a recovery method for the passkey-controlled account.",
          "For unsponsored calls, keep a small RON balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Ronin let new users transact without paying gas first?",
        "a": "Ronin supports wallets with passkeys and sponsored transactions, letting a new user create an account and send an operation without holding the gas token first, because a sponsor contract or paymaster pays the fee. The account is an EVM address controlled by a passkey or key, and the sponsorship policy decides which actions are covered."
      },
      {
        "q": "Is Ronin an EVM chain?",
        "a": "Yes, Ronin is an EVM-compatible chain with its own native token RON for gas."
      },
      {
        "q": "Do passkey wallets need a seed phrase?",
        "a": "They use the passkey for signing, so recovery depends on the passkey and recovery setup you configured."
      },
      {
        "q": "Who pays the sponsored gas?",
        "a": "The sponsor contract or paymaster that funds the sponsorship pool."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
        "t": "What do ERC-4337 errors AA13 and AA14 mean?",
        "d": "AA13 means the EntryPoint called the factory in initCode and the call failed, reverted or ran out of gas, so the sender account was not…"
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      }
    ]
  },
  {
    "slug": "crypto-starknet-v3-transaction-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What changed with Starknet v3 transactions for fees?",
    "shortQ": "Starknet v3 transactions added support for paying fees in STRK in addition to ETH and introduced new resource fields such as L2 gas, L1 gas and L1 data gas in the fee calculation. Wallets must set the resource bounds for each of those fields, and using STRK requires the account to hold enough of it and to have the v3 transaction type.",
    "title": "Starknet v3 Transactions: Fee Changes | AutoCat",
    "desc": "Starknet v3 transactions added support for paying fees in STRK in addition to ETH and introduced new resource fields such as L2 gas, L1 gas and L1 data gas in the fee calculation.",
    "keywords": "crypto starknet v3 transaction gas, ethereum · new l2s & alt-evm, what changed with starknet v3 transactions for fees",
    "lede": "Starknet's fee model split into several resource dimensions, and the transaction version carries a resource bounds struct for each.",
    "short": [
      {
        "b": "In short.",
        "t": "Starknet v3 transactions added support for paying fees in STRK in addition to ETH and introduced new resource fields such as L2 gas, L1 gas and L1 data gas in the fee calculation."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet set zero bounds for one of the resource fields and the transaction lost its fee race."
      },
      {
        "b": "How to resolve it.",
        "t": "Let the wallet estimate the resource bounds for the current network conditions."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Starknet's fee model split into several resource dimensions, and the transaction version carries a resource bounds struct for each."
        ],
        "code": {
          "lines": [
            "// v3 tx fields",
            "resource_bounds: { l1_gas, l1_data_gas, l2_gas }",
            "tip, paymaster_data, account_deployment_data, nonce_data_availability_mode",
            "// fee token: ETH or STRK"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet set zero bounds for one of the resource fields and the transaction lost its fee race.",
          "The account had ETH but the transaction was built to pay fees in STRK.",
          "The v3 transaction was sent to a sequencer version before the fee model changed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let the wallet estimate the resource bounds for the current network conditions.",
          "Make sure the account holds the token the transaction is configured to use for fees.",
          "Update SDK and wallet versions to the current Starknet fee model."
        ]
      }
    ],
    "faq": [
      {
        "q": "What changed with Starknet v3 transactions for fees?",
        "a": "Starknet v3 transactions added support for paying fees in STRK in addition to ETH and introduced new resource fields such as L2 gas, L1 gas and L1 data gas in the fee calculation. Wallets must set the resource bounds for each of those fields, and using STRK requires the account to hold enough of it and to have the v3 transaction type."
      },
      {
        "q": "Can Starknet fees be paid in STRK?",
        "a": "Yes, Starknet v3 transactions can pay fees in STRK as well as in ETH, and wallets let you pick the token."
      },
      {
        "q": "What are resource bounds?",
        "a": "They are the maximum amounts of each resource the transaction is willing to pay for."
      },
      {
        "q": "Why do bounds matter for inclusion?",
        "a": "Sequencers order transactions by the fees the bounds offer, so too low a bound can drop the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-starknet-braavos-argent-deploy.html",
        "t": "Why does my Starknet account show “deploy” or fail in Braavos or Argent?",
        "d": "A Starknet account is a contract that must be deployed on-chain before it can act; an address funded before deployment holds the tokens,…"
      },
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      }
    ]
  },
  {
    "slug": "crypto-starknet-account-contract-required",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "Why does every Starknet address need an account contract?",
    "shortQ": "Starknet has no built-in externally owned accounts: every address is a contract that validates its own signatures, which is why an address must be deployed as an account contract before it can send transactions. That gives account abstraction by default, so a wallet can use multisig, session keys or passkeys as long as its account contract verifies the signature.",
    "title": "Starknet Account Contracts Explained | AutoCat",
    "desc": "Starknet has no built-in externally owned accounts: every address is a contract that validates its own signatures, which is why an address must be deployed as an account contract before it can send…",
    "keywords": "crypto starknet account contract required, ethereum · new l2s & alt-evm, why does every starknet address need an account contract",
    "lede": "Signature validation is part of the account contract on Starknet, so an address that has never been deployed cannot act.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Starknet has no built-in externally owned accounts: every address is a contract that validates its own signatures, which is why an address must be deployed as an account contract before it can send transactions."
      },
      {
        "b": "Common trigger.",
        "t": "Funds were sent to an address whose account contract was never deployed and the user could not move them until deployment."
      },
      {
        "b": "What fixes it.",
        "t": "Deploy the account contract at the address (or send the first transaction with the deployment)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Signature validation is part of the account contract on Starknet, so an address that has never been deployed cannot act."
        ],
        "code": {
          "lines": [
            "// account deployment",
            "deployAccount(accountClassHash, constructorCalldata, salt)",
            "address = hash(prefix, deployer, salt, classHash, calldata)",
            "// tx validated by account.__validate__ or __validate_declare__"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funds were sent to an address whose account contract was never deployed and the user could not move them until deployment.",
          "The wrong account class hash was used and the derived address differed from the funded one.",
          "A standard EOA signature flow was expected on a chain that validates signatures in contracts."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Deploy the account contract at the address (or send the first transaction with the deployment).",
          "Verify the account address derivation matches the funded address before sending.",
          "Use a wallet that deploys the account on the first transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does every Starknet address need an account contract?",
        "a": "Starknet has no built-in externally owned accounts: every address is a contract that validates its own signatures, which is why an address must be deployed as an account contract before it can send transactions. That gives account abstraction by default, so a wallet can use multisig, session keys or passkeys as long as its account contract verifies the signature."
      },
      {
        "q": "Does every Starknet address need deployment?",
        "a": "Yes, an account must be deployed as a contract before it can send transactions from that address."
      },
      {
        "q": "Does that mean account abstraction is built in?",
        "a": "Yes, every account is a contract that validates its own signatures, enabling multisig or passkeys."
      },
      {
        "q": "Can someone else deploy my account?",
        "a": "The deploy address is deterministic, and anyone can deploy it if the constructor arguments match."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "What is proposer-builder separation (PBS) on Ethereum?",
        "d": "Proposer-builder separation splits block production into two roles: builders assemble the most profitable block from order flow and MEV,…"
      },
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "Why does ECDSA.recover revert with 'invalid signature'?",
        "d": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules:…"
      }
    ]
  },
  {
    "slug": "crypto-sei-v2-parallel-evm",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "How does Sei V2 run EVM transactions alongside CosmWasm?",
    "shortQ": "Sei V2 runs an EVM execution layer next to its CosmWasm contracts on the same chain, with parallel block execution for transactions that do not touch the same state and a shared native token SEI for gas. Developers can deploy Solidity contracts with standard tools while Cosmos-style apps remain available on the same ledger.",
    "title": "Sei V2: Parallel EVM and CosmWasm | AutoCat",
    "desc": "Sei V2 runs an EVM execution layer next to its CosmWasm contracts on the same chain, with parallel block execution for transactions that do not touch the same state and a shared native token SEI for…",
    "keywords": "crypto sei v2 parallel evm, ethereum · new l2s & alt-evm, how does sei v2 run evm transactions alongside cosmwasm",
    "lede": "Sei V2 puts the EVM and CosmWasm on one chain with parallel execution, so what is possible depends on each contract's dependencies.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Sei V2 runs an EVM execution layer next to its CosmWasm contracts on the same chain, with parallel block execution for transactions that do not touch the same state and a shared native token SEI for gas."
      },
      {
        "b": "Most common cause.",
        "t": "A Solidity contract assumed single-threaded ordering and did not use the parallelism Sei offers."
      },
      {
        "b": "The fix.",
        "t": "Use the Sei EVM chain id and RPC in standard tooling."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Sei V2 puts the EVM and CosmWasm on one chain with parallel execution, so what is possible depends on each contract's dependencies."
        ],
        "code": {
          "lines": [
            "chain: Sei V2, gas token SEI",
            "EVM contracts + CosmWasm contracts share state",
            "// parallel execution for non-conflicting txs",
            "// standard EVM RPC and chain id 1329"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A Solidity contract assumed single-threaded ordering and did not use the parallelism Sei offers.",
          "A CosmWasm and EVM contract tried to touch the same balance in a way that conflicted.",
          "The developer used gas estimates from a single-threaded chain and was off."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Sei EVM chain id and RPC in standard tooling.",
          "Design contracts so independent transactions touch different accounts to benefit from parallelism.",
          "Estimate gas on Sei itself rather than copying values from another chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Sei V2 run EVM transactions alongside CosmWasm?",
        "a": "Sei V2 runs an EVM execution layer next to its CosmWasm contracts on the same chain, with parallel block execution for transactions that do not touch the same state and a shared native token SEI for gas. Developers can deploy Solidity contracts with standard tools while Cosmos-style apps remain available on the same ledger."
      },
      {
        "q": "Does Sei V2 use ETH for gas?",
        "a": "No, gas on Sei V2 is paid in SEI, the chain's native token, not in ETH even for EVM contracts."
      },
      {
        "q": "Can EVM contracts call CosmWasm contracts?",
        "a": "Both live on the same chain and can interact through the precompile and module interfaces."
      },
      {
        "q": "What is parallel execution?",
        "a": "Transactions that touch disjoint state can be executed at the same time for higher throughput."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "What do Solidity Panic codes 0x21, 0x22, 0x31, 0x41 and 0x51 mean?",
        "d": "Solidity panics are runtime errors with a code: 0x21 enum conversion out of range, 0x22 incorrectly encoded storage byte array, 0x31 pop on…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-share-order-flow-auction.html",
        "t": "What is MEV-Share and an order-flow auction?",
        "d": "MEV-Share is a Flashbots protocol where users submit transactions with privacy hints to an order flow auction. Searchers see only the hints…"
      }
    ]
  },
  {
    "slug": "crypto-cronos-evmos-gas-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Cronos EVM and what is its gas token?",
    "shortQ": "Cronos EVM is a chain that runs the Crypto.com ecosystem's EVM-compatible network with CRO as its gas token, and its transactions use standard EVM tooling with a chain id that is not Ethereum's. Bridging assets between Ethereum and Cronos uses its bridge, and the same address works on both chains but with separate balances.",
    "title": "Cronos EVM Chain and Gas Token | AutoCat",
    "desc": "Cronos EVM is a chain that runs the Crypto.com ecosystem's EVM-compatible network with CRO as its gas token, and its transactions use standard EVM tooling with a chain id that is not Ethereum's.",
    "keywords": "crypto cronos evmos gas token, ethereum · new l2s & alt-evm, what is cronos evm and what is its gas token",
    "lede": "Cronos is an EVM chain with CRO as its native gas token, so a wallet on it needs CRO for fees.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Cronos EVM is a chain that runs the Crypto.com ecosystem's EVM-compatible network with CRO as its gas token, and its transactions use standard EVM tooling with a chain id that is not Ethereum's."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet held ETH on Cronos and could not pay a transaction fee."
      },
      {
        "b": "What to do.",
        "t": "Keep CRO on Cronos EVM for gas."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Cronos is an EVM chain with CRO as its native gas token, so a wallet on it needs CRO for fees."
        ],
        "code": {
          "lines": [
            "chain: Cronos EVM (chain id 25)",
            "gas token: CRO",
            "// bridge: Cronos bridge or exchange withdrawal to Cronos",
            "// standard EVM contracts work"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet held ETH on Cronos and could not pay a transaction fee.",
          "The user bridged to the wrong Cronos chain and could not find the assets.",
          "An app assumed the gas token was ETH in its fee display."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep CRO on Cronos EVM for gas.",
          "Check the chain id and RPC for the Cronos network you intend to use.",
          "Use the official bridge or an exchange's Cronos withdrawal option."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Cronos EVM and what is its gas token?",
        "a": "Cronos EVM is a chain that runs the Crypto.com ecosystem's EVM-compatible network with CRO as its gas token, and its transactions use standard EVM tooling with a chain id that is not Ethereum's. Bridging assets between Ethereum and Cronos uses its bridge, and the same address works on both chains but with separate balances."
      },
      {
        "q": "Is Cronos EVM the same as Crypto.org chain?",
        "a": "They are different chains in the Crypto.com ecosystem; Cronos EVM is the EVM-compatible one."
      },
      {
        "q": "Does Cronos use CRO for gas?",
        "a": "Yes, CRO is the native gas token on Cronos EVM, so wallets need CRO to pay transaction fees there."
      },
      {
        "q": "Can I deploy Solidity contracts there?",
        "a": "Yes, standard EVM tooling deploys Solidity contracts to Cronos EVM."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "How do I decode EvmError: Revert in a Foundry trace?",
        "d": "Run forge test with higher verbosity such as -vvvv or -vvvvv to see the full call trace and the frame that reverted. Look at the revert…"
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-unpredictable-gas-limit.html",
        "t": "Why does ethers throw UNPREDICTABLE_GAS_LIMIT?",
        "d": "UNPREDICTABLE_GAS_LIMIT means ethers' automatic gas estimation failed, usually because the transaction would revert during simulation, or…"
      }
    ]
  },
  {
    "slug": "crypto-zkstack-hyperchain-interop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is a ZK Stack hyperchain and how do its chains connect?",
    "shortQ": "A ZK Stack hyperchain is a set of ZK Stack chains that share the same settlement layer, bridge hub and message system, so assets and messages can move between them without a third-party bridge. Each chain keeps its own chain id and sequencer configuration, but they speak the same shared-root protocol and can interoperate directly.",
    "title": "ZK Stack Hyperchain: Shared Liquidity and Interop | AutoCat",
    "desc": "A ZK Stack hyperchain is a set of ZK Stack chains that share the same settlement layer, bridge hub and message system, so assets and messages can move between them without a third-party bridge.",
    "keywords": "crypto zkstack hyperchain interop, ethereum · new l2s & alt-evm, what is a zk stack hyperchain and how do its chains connect",
    "lede": "The hyperchain links ZK Stack chains through shared L1 settlement and bridge contracts, so interop is built into the stack.",
    "short": [
      {
        "b": "In short.",
        "t": "A ZK Stack hyperchain is a set of ZK Stack chains that share the same settlement layer, bridge hub and message system, so assets and messages can move between them without a third-party bridge."
      },
      {
        "b": "Usual trigger.",
        "t": "A user bridged through an external bridge while the hyperchain's shared bridge was cheaper."
      },
      {
        "b": "How to resolve it.",
        "t": "Check whether both chains belong to the same ZK Stack settlement to use the shared bridge."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The hyperchain links ZK Stack chains through shared L1 settlement and bridge contracts, so interop is built into the stack."
        ],
        "code": {
          "lines": [
            "ZK Stack components:",
            "  settlement layer, bridge hub, shared bridge, message root",
            "chain A <-> chain B: shared message root, no external bridge",
            "// each chain: own chain id, sequencer, gas token config"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user bridged through an external bridge while the hyperchain's shared bridge was cheaper.",
          "The chains were not in the same settlement layer and the shared message path did not exist.",
          "A wallet did not support the shared bridge flow and defaulted to a third-party route."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether both chains belong to the same ZK Stack settlement to use the shared bridge.",
          "Use the chain's official bridge UI for hyperchain transfers.",
          "Confirm the destination chain id before sending, since each chain has its own."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a ZK Stack hyperchain and how do its chains connect?",
        "a": "A ZK Stack hyperchain is a set of ZK Stack chains that share the same settlement layer, bridge hub and message system, so assets and messages can move between them without a third-party bridge. Each chain keeps its own chain id and sequencer configuration, but they speak the same shared-root protocol and can interoperate directly."
      },
      {
        "q": "Is a hyperchain one chain with several names?",
        "a": "No, they are separate chains that share settlement and message root contracts."
      },
      {
        "q": "Do they all use ETH for gas?",
        "a": "ZK Stack chains are configured individually, and many use ETH as their gas token."
      },
      {
        "q": "How does interop work?",
        "a": "Messages and assets move through the shared bridge and message root instead of an external bridge."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps L2 receipts and proofs use."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-nonce-already-used-local.html",
        "t": "Why does Hardhat throw nonce has already been used?",
        "d": "Hardhat's local network rejected a transaction whose nonce was already mined or pending. This usually comes from hard-coding nonces,…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "What does MEV-Boost do for an Ethereum validator?",
        "d": "MEV-Boost is sidecar software that connects a validator to trusted relays. Before proposing a block, the validator asks relays for the…"
      }
    ]
  },
  {
    "slug": "crypto-kaia-chain-evm-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · New L2s & Alt-EVM",
    "question": "What is Kaia and what token pays its gas?",
    "shortQ": "Kaia is an EVM-compatible chain created by the merger of Klaytn and Finschia, and its native gas token is KAIA. Contracts deploy with standard EVM tooling, and users move assets in through the Kaia bridge or an exchange withdrawal on the Kaia network, with the same address format as other EVM chains.",
    "title": "Kaia Chain: EVM Gas Token and Ecosystem | AutoCat",
    "desc": "Kaia is an EVM-compatible chain created by the merger of Klaytn and Finschia, and its native gas token is KAIA.",
    "keywords": "crypto kaia chain evm gas, ethereum · new l2s & alt-evm, what is kaia and what token pays its gas",
    "lede": "Kaia is the merged chain of two Asian messaging-ecosystem blockchains and uses KAIA as its native token for fees.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Kaia is an EVM-compatible chain created by the merger of Klaytn and Finschia, and its native gas token is KAIA."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet still listed Klaytn and the network had to be switched to Kaia."
      },
      {
        "b": "What fixes it.",
        "t": "Add the Kaia network with its own chain id and RPC and keep KAIA for gas."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Kaia is the merged chain of two Asian messaging-ecosystem blockchains and uses KAIA as its native token for fees."
        ],
        "code": {
          "lines": [
            "chain: Kaia (EVM compatible)",
            "gas token: KAIA",
            "// bridge: Kaia bridge or exchange withdrawal to Kaia network",
            "// standard Solidity and EVM RPC"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet still listed Klaytn and the network had to be switched to Kaia.",
          "The user bridged to the old Klaytn chain and could not find the same apps on Kaia.",
          "The fee display assumed ETH and the gas token was KAIA."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the Kaia network with its own chain id and RPC and keep KAIA for gas.",
          "Use the Kaia bridge or an exchange's Kaia network withdrawal to move assets.",
          "Check whether an app you used on Klaytn has migrated to Kaia."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Kaia and what token pays its gas?",
        "a": "Kaia is an EVM-compatible chain created by the merger of Klaytn and Finschia, and its native gas token is KAIA. Contracts deploy with standard EVM tooling, and users move assets in through the Kaia bridge or an exchange withdrawal on the Kaia network, with the same address format as other EVM chains."
      },
      {
        "q": "Is Kaia the same chain as Klaytn?",
        "a": "Kaia is the merged and renamed chain from Klaytn and Finschia, with KAIA as its native token."
      },
      {
        "q": "Does Kaia use ETH for gas?",
        "a": "No, the native gas token on Kaia is KAIA, so gas fees there are paid in KAIA rather than in ETH."
      },
      {
        "q": "Can I use standard EVM tools on Kaia?",
        "a": "Yes, Kaia is EVM compatible and supports standard Solidity deployment and RPC tooling."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between an L2 and Ethereum."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-timeout-vs-network-error.html",
        "t": "What is the difference between ethers TIMEOUT and NETWORK_ERROR?",
        "d": "TIMEOUT means an RPC request did not get a response within the configured timeout; it is usually transient and safe to retry with backoff.…"
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "How do I handle MetaMask error code 4001 (user rejected the request)?",
        "d": "Code 4001 is the EIP-1193 error a wallet returns when the user rejects a request, such as declining a transaction, signature or connection.…"
      }
    ]
  }
];
