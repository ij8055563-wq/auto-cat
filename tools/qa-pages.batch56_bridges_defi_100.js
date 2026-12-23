#!/usr/bin/env node
/* =====================================================================
   Batch 56 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-bridge-message-replay-protection",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do bridges prevent the same deposit message from being redeemed twice?",
    "shortQ": "Bridges record each processed message in a mapping keyed by a unique message id or hash, so a second redemption of the same deposit fails with an already processed error. The id is usually formed from the source chain, the emitter and a nonce or the VAA hash, which binds the message to its origin.",
    "title": "Bridge Replay Protection: How It Works | AutoCat",
    "desc": "Bridges record each processed message in a mapping keyed by a unique message id or hash, so a second redemption of the same deposit fails with an already processed error.",
    "keywords": "crypto bridge message replay protection, bridge · cross-chain transfers, how do bridges prevent the same deposit message from being redeemed twice",
    "lede": "A per-message id in the destination contract marks a deposit as consumed so the same proof cannot be replayed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bridges record each processed message in a mapping keyed by a unique message id or hash, so a second redemption of the same deposit fails with an already processed error."
      },
      {
        "b": "Most common cause.",
        "t": "A relayer submitted the same VAA twice and the second attempt reverted."
      },
      {
        "b": "The fix.",
        "t": "Redeem each message once and check its status in the bridge explorer."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "A per-message id in the destination contract marks a deposit as consumed so the same proof cannot be replayed."
        ],
        "code": {
          "lines": [
            "require(!processed[messageHash])",
            "processed[messageHash] = true",
            "// messageHash = keccak(sourceChain, emitter, nonce, payload)",
            "// replay -> 'already processed' revert"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A relayer submitted the same VAA twice and the second attempt reverted.",
          "A user tried to redeem on the wrong chain where the message was not destined and it failed the emitter check.",
          "The bridge had a vulnerability where the id omitted the chain, letting a message be replayed elsewhere."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Redeem each message once and check its status in the bridge explorer.",
          "If a redemption fails, read the error; already processed means the funds are already delivered.",
          "Do not trust a second proof for a message that has already been executed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do bridges prevent the same deposit message from being redeemed twice?",
        "a": "Bridges record each processed message in a mapping keyed by a unique message id or hash, so a second redemption of the same deposit fails with an already processed error. The id is usually formed from the source chain, the emitter and a nonce or the VAA hash, which binds the message to its origin."
      },
      {
        "q": "Does a failed redemption mark the message processed?",
        "a": "No, only a successful execution sets the processed flag; a reverted attempt leaves the message redeemable."
      },
      {
        "q": "Can the same deposit be redeemed on two chains?",
        "a": "No, the message is bound to a single destination chain id, so it can only be redeemed there."
      },
      {
        "q": "What if the relayer double-submits?",
        "a": "The second transaction reverts and costs only the relayer its gas."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-wormhole-vaa-redeem-not-found.html",
        "t": "Why does Wormhole say the VAA is not found or already redeemed?",
        "d": "A Wormhole transfer is redeemed with a VAA signed by the guardians; the VAA exists only after they observe the source chain, and each VAA…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-optimism-withdraw-prove-finalize",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What are prove and finalize in an Optimism style withdrawal?",
    "shortQ": "An OP Stack withdrawal is a three-step process: you initiate the withdrawal on L2, then call proveWithdrawalTransaction on the OptimismPortal after the output root for your block is proposed, then finalizeWithdrawalTransaction after the 7-day challenge period. Each step is a separate L1 transaction and the prove step binds the withdrawal to the output root.",
    "title": "OP Stack Withdrawal: Prove and Finalize Steps | AutoCat",
    "desc": "An OP Stack withdrawal is a three-step process: you initiate the withdrawal on L2, then call proveWithdrawalTransaction on the OptimismPortal after the output root for your block is proposed, then…",
    "keywords": "crypto bridge optimism withdraw prove, bridge · cross-chain transfers, what are prove and finalize in an optimism style withdrawal",
    "lede": "The portal needs a proof that the L2 state included the withdrawal, then a challenge window to pass before funds are released.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An OP Stack withdrawal is a three-step process: you initiate the withdrawal on L2, then call proveWithdrawalTransaction on the OptimismPortal after the output root for your block is proposed, then finalizeWithdrawalTransaction after the 7-day challenge period."
      },
      {
        "b": "Why it happens.",
        "t": "The finalize was called before the 7-day challenge period ended and reverted."
      },
      {
        "b": "What to do.",
        "t": "Keep the L2 withdrawal transaction hash to build the proof later."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The portal needs a proof that the L2 state included the withdrawal, then a challenge window to pass before funds are released."
        ],
        "code": {
          "lines": [
            "1. sendMessage/withdraw on L2 (burn)",
            "2. L1: proveWithdrawalTransaction(tx, disputeGameIndex, proof)",
            "3. wait 7 days",
            "4. L1: finalizeWithdrawalTransaction(tx)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The finalize was called before the 7-day challenge period ended and reverted.",
          "The prove transaction used an output root that was not yet proposed.",
          "The withdrawal tx was initiated on an L2 not covered by the portal contract used."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the L2 withdrawal transaction hash to build the proof later.",
          "Prove after the output root for its block is available.",
          "Use the official bridge UI or SDK to generate proofs and wait out the challenge window."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are prove and finalize in an Optimism style withdrawal?",
        "a": "An OP Stack withdrawal is a three-step process: you initiate the withdrawal on L2, then call proveWithdrawalTransaction on the OptimismPortal after the output root for your block is proposed, then finalizeWithdrawalTransaction after the 7-day challenge period. Each step is a separate L1 transaction and the prove step binds the withdrawal to the output root."
      },
      {
        "q": "Do I need to do anything on L2 after initiating?",
        "a": "No, the L2 burn is complete; the remaining prove and finalize steps happen on Ethereum."
      },
      {
        "q": "Is the prove step mandatory?",
        "a": "Yes, finalize requires a proved withdrawal bound to a valid output root."
      },
      {
        "q": "Can anyone finalize for me?",
        "a": "Yes, finalize can be called by anyone with the valid withdrawal parameters, sending funds to the recipient."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      },
      {
        "h": "/qa/crypto-bridge-stargate-compose-message-fail.html",
        "t": "Why did my Stargate compose message fail on the destination?",
        "d": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-op-stack-7-day-challenge-window",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why does an OP Stack withdrawal take 7 days?",
    "shortQ": "The 7-day delay is the fault proof challenge window: a withdrawal can be finalized only after the challenge period for the output root passes, which gives time to dispute an invalid L2 state root. Fast alternative routes use third-party liquidity providers who pay you early for a small fee and wait out the 7 days themselves.",
    "title": "Why OP Stack Withdrawals Take 7 Days | AutoCat",
    "desc": "The 7-day delay is the fault proof challenge window: a withdrawal can be finalized only after the challenge period for the output root passes, which gives time to dispute an invalid L2 state root.",
    "keywords": "crypto bridge op stack 7, bridge · cross-chain transfers, why does an op stack withdrawal take 7 days",
    "lede": "The challenge window protects the bridge from invalid state proofs, so native withdrawals must wait for it to expire.",
    "short": [
      {
        "b": "In short.",
        "t": "The 7-day delay is the fault proof challenge window: a withdrawal can be finalized only after the challenge period for the output root passes, which gives time to dispute an invalid L2 state root."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected their native withdrawal to arrive in minutes."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the native bridge if you can wait 7 days and want no extra fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The challenge window protects the bridge from invalid state proofs, so native withdrawals must wait for it to expire."
        ],
        "code": {
          "lines": [
            "challenge period = 7 days (604,800 seconds, configurable per chain)",
            "finalize require(block.timestamp >= provedAt + challengePeriod)",
            "// fast bridges: instant payout for a fee, they wait"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected their native withdrawal to arrive in minutes.",
          "The prove transaction was late so the 7-day timer started later than expected.",
          "A fast bridge payout was compared with the native amount and the fee was not accounted for."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the native bridge if you can wait 7 days and want no extra fee.",
          "Use a fast bridge if you need funds quickly and accept its fee.",
          "Prove as soon as the output root is available to start the timer early."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an OP Stack withdrawal take 7 days?",
        "a": "The 7-day delay is the fault proof challenge window: a withdrawal can be finalized only after the challenge period for the output root passes, which gives time to dispute an invalid L2 state root. Fast alternative routes use third-party liquidity providers who pay you early for a small fee and wait out the 7 days themselves."
      },
      {
        "q": "Can the challenge period be shortened?",
        "a": "The window is a governance parameter set per chain and can change."
      },
      {
        "q": "Does the 7-day timer start at withdrawal time?",
        "a": "No, it starts after the prove transaction that binds the withdrawal to the output root."
      },
      {
        "q": "Is the delay the same on all OP Stack chains?",
        "a": "Most OP Stack chains use 7 days, but each chain can configure the challenge period differently."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-liquidity-intent-order-filler.html",
        "t": "What is an intent-based bridge order and who is the filler?",
        "d": "With an intent bridge, you sign an order saying what you want on the destination chain and a minimum output; a solver or filler with its…"
      },
      {
        "h": "/qa/crypto-bridge-debridge-dln-secret-reveal.html",
        "t": "How does deBridge DLN's secret and order cancellation work?",
        "d": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-arbitrum-claim-withdrawal-outbox",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I claim an Arbitrum withdrawal on Ethereum?",
    "shortQ": "An Arbitrum withdrawal is initiated on the L2, then after the rollup confirms the batch on L1 and the 7-day delay passes, you claim it by calling executeTransaction on the Outbox contract with a Merkle proof generated from the L2 block. The Arbitrum bridge UI builds the proof and submits the claim for you.",
    "title": "Arbitrum Withdrawal: Claim via Outbox | AutoCat",
    "desc": "An Arbitrum withdrawal is initiated on the L2, then after the rollup confirms the batch on L1 and the 7-day delay passes, you claim it by calling executeTransaction on the Outbox contract with a…",
    "keywords": "crypto bridge arbitrum claim withdrawal, bridge · cross-chain transfers, how do i claim an arbitrum withdrawal on ethereum",
    "lede": "The outbox executes the withdrawal message once the batch is confirmed and its proof is verified.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An Arbitrum withdrawal is initiated on the L2, then after the rollup confirms the batch on L1 and the 7-day delay passes, you claim it by calling executeTransaction on the Outbox contract with a Merkle proof generated from the L2 block."
      },
      {
        "b": "Common trigger.",
        "t": "The claim was attempted before the batch was confirmed and the outbox reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Use the Arbitrum bridge UI with the L2 transaction hash to generate the proof."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The outbox executes the withdrawal message once the batch is confirmed and its proof is verified."
        ],
        "code": {
          "lines": [
            "1. L2: ArbSys.withdrawEth / withdrawEthTo (or token bridge withdraw)",
            "2. wait ~7 days for the batch to be confirmed on L1",
            "3. L1: Outbox.executeTransaction(batchNum, proof, index, recipient, value, data)",
            "// getL2ToL1MessageStatus / claim via the bridge UI"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The claim was attempted before the batch was confirmed and the outbox reverted.",
          "The proof was generated against the wrong batch number.",
          "The withdrawal was a token withdrawal and needed the token bridge claim path instead."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Arbitrum bridge UI with the L2 transaction hash to generate the proof.",
          "Wait until the batch is confirmed and the 7-day delay has passed.",
          "For token withdrawals use the token bridge outbox path, not the Eth outbox."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim an Arbitrum withdrawal on Ethereum?",
        "a": "An Arbitrum withdrawal is initiated on the L2, then after the rollup confirms the batch on L1 and the 7-day delay passes, you claim it by calling executeTransaction on the Outbox contract with a Merkle proof generated from the L2 block. The Arbitrum bridge UI builds the proof and submits the claim for you."
      },
      {
        "q": "How long does it take?",
        "a": "Usually about 7 days until the batch is confirmed and claimable."
      },
      {
        "q": "Can someone else claim it for me?",
        "a": "Anyone can submit the claim, and the funds go to the recipient you specified."
      },
      {
        "q": "Where do I find the batch and proof?",
        "a": "The bridge UI or the Arbitrum SDK computes them from the L2 transaction."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-wormhole-vaa-signed-unlock.html",
        "t": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "d": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA…"
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-arbitrum-retryable-ticket-expiry",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What happens when an Arbitrum retryable ticket expires?",
    "shortQ": "A retryable ticket has an expiry time, and if it is not redeemed before that the funds can be refunded to the sender on L1 by anyone calling the retryable ticket's refund path after expiry. This protects users whose L1 to L2 message was never auto-redeemed because of low gas or a failed call.",
    "title": "Arbitrum Retryable Ticket Expiry | AutoCat",
    "desc": "A retryable ticket has an expiry time, and if it is not redeemed before that the funds can be refunded to the sender on L1 by anyone calling the retryable ticket's refund path after expiry.",
    "keywords": "crypto bridge arbitrum retryable ticket, bridge · cross-chain transfers, what happens when an arbitrum retryable ticket expires",
    "lede": "The retryable ticket holds the L1 deposit until a redemption succeeds, and after expiry the deposit can be returned to the sender.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A retryable ticket has an expiry time, and if it is not redeemed before that the funds can be refunded to the sender on L1 by anyone calling the retryable ticket's refund path after expiry."
      },
      {
        "b": "Most common cause.",
        "t": "The ticket expired because the L2 gas limit was too low to redeem and nobody retried it."
      },
      {
        "b": "The fix.",
        "t": "Set a realistic L2 gas limit and expiry when creating the retryable ticket."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The retryable ticket holds the L1 deposit until a redemption succeeds, and after expiry the deposit can be returned to the sender."
        ],
        "code": {
          "lines": [
            "// retryable ticket fields",
            "sender, depositValue, callValue, gasLimit, maxFeePerGas, expiresAt",
            "// after expiresAt: redeem on L2 fails, refund on L1 possible",
            "// check: l2TxHash + status in the bridge UI"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The ticket expired because the L2 gas limit was too low to redeem and nobody retried it.",
          "A refund was attempted before expiry and the contract rejected it.",
          "The user did not record the ticket id and could not find the deposit."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set a realistic L2 gas limit and expiry when creating the retryable ticket.",
          "Redeem or retry the ticket on L2 before the expiry time.",
          "After expiry, call the refund path on L1 to recover the deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when an Arbitrum retryable ticket expires?",
        "a": "A retryable ticket has an expiry time, and if it is not redeemed before that the funds can be refunded to the sender on L1 by anyone calling the retryable ticket's refund path after expiry. This protects users whose L1 to L2 message was never auto-redeemed because of low gas or a failed call."
      },
      {
        "q": "Can I retry before expiry?",
        "a": "Yes, anyone can redeem the retryable ticket on L2 before its expiry time."
      },
      {
        "q": "Does the refund include the L2 gas?",
        "a": "The refund returns the unused deposit to the sender on L1 after expiry."
      },
      {
        "q": "Is auto-redeem guaranteed?",
        "a": "No, auto-redeem attempts can fail when the gas limit is too low or L2 is congested."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-stargate-compose-message-fail.html",
        "t": "Why did my Stargate compose message fail on the destination?",
        "d": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination…"
      },
      {
        "h": "/qa/crypto-bridge-message-status-cross-chain-explorer.html",
        "t": "How do I check the status of a cross-chain bridge transfer when it seems stuck?",
        "d": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-retryable-ticket-auto-redeem",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How does an Arbitrum retryable ticket auto redeem on L2?",
    "shortQ": "When a retryable ticket is submitted on L1, the Arbitrum sequencer automatically tries to execute it on L2 using the gas limit and fee fields you set. If that auto-redeem fails, the ticket stays open until anyone calls redeem on L2 or the expiry passes and the sender refunds on L1.",
    "title": "Arbitrum Retryable Ticket Auto Redeem | AutoCat",
    "desc": "When a retryable ticket is submitted on L1, the Arbitrum sequencer automatically tries to execute it on L2 using the gas limit and fee fields you set.",
    "keywords": "crypto bridge retryable ticket auto, bridge · cross-chain transfers, how does an arbitrum retryable ticket auto redeem on l2",
    "lede": "Auto-redeem is a convenience: the L1 deposit message contains a retryable ticket whose redemption the sequencer performs for you.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When a retryable ticket is submitted on L1, the Arbitrum sequencer automatically tries to execute it on L2 using the gas limit and fee fields you set."
      },
      {
        "b": "Why it happens.",
        "t": "The gas limit was set too low and the L2 call ran out of gas on auto-redeem."
      },
      {
        "b": "What to do.",
        "t": "Estimate the L2 call's gas and add a margin to the gas limit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Auto-redeem is a convenience: the L1 deposit message contains a retryable ticket whose redemption the sequencer performs for you."
        ],
        "code": {
          "lines": [
            "// L1 Inbox.createRetryableTicket(...)",
            "gasLimit: enough for the L2 call",
            "maxFeePerGas: bid for L2 inclusion",
            "// failed auto-redeem -> manual redeem on L2 or refund on L1 after expiry"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The gas limit was set too low and the L2 call ran out of gas on auto-redeem.",
          "The maxFeePerGas was below the L2 base fee and the ticket waited.",
          "The target contract reverted and the ticket's call failed even though redemption happened."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Estimate the L2 call's gas and add a margin to the gas limit.",
          "Set maxFeePerGas from the L2 fee levels, not much lower.",
          "Check the ticket status in the bridge UI and redeem manually if it failed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an Arbitrum retryable ticket auto redeem on L2?",
        "a": "When a retryable ticket is submitted on L1, the Arbitrum sequencer automatically tries to execute it on L2 using the gas limit and fee fields you set. If that auto-redeem fails, the ticket stays open until anyone calls redeem on L2 or the expiry passes and the sender refunds on L1."
      },
      {
        "q": "Does a failed auto-redeem cost extra?",
        "a": "The gas used in the failed attempt is consumed from the ticket deposit."
      },
      {
        "q": "Who can call redeem?",
        "a": "Anyone can call redeem on L2 for an open ticket before expiry."
      },
      {
        "q": "What if the L2 call reverted?",
        "a": "The ticket may still be redeemable or need a retry depending on the failure reason."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-verification.html",
        "t": "What is a LayerZero OFT, and how do DVNs verify a cross-chain message?",
        "d": "An Omnichain Fungible Token is a LayerZero standard where each chain runs a token contract and the LayerZero Endpoint carries a…"
      },
      {
        "h": "/qa/crypto-bridge-wrapped-btc-wbtc-custodian.html",
        "t": "What is wrapped Bitcoin (WBTC), and who holds the BTC behind it?",
        "d": "WBTC is an ERC-20 token on Ethereum and other EVM chains that represents one Bitcoin held in custody by a third-party custodian and a…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-zksync-withdrawal-delay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How long does a zkSync withdrawal to Ethereum take?",
    "shortQ": "A zkSync Era withdrawal is finalized on L1 through the shared bridge after the zero-knowledge proof for the batch is submitted and executed, which usually takes some hours to about a day, plus a delay period the chain may configure. Once the batch is finalized on L1 you claim the funds through the finalize step, often automatically via the bridge API.",
    "title": "zkSync Withdrawal Delay and Finalize | AutoCat",
    "desc": "A zkSync Era withdrawal is finalized on L1 through the shared bridge after the zero-knowledge proof for the batch is submitted and executed, which usually takes some hours to about a day, plus a…",
    "keywords": "crypto bridge zksync withdrawal delay, bridge · cross-chain transfers, how long does a zksync withdrawal to ethereum take",
    "lede": "The withdrawal waits for the zk proof of its batch to be verified on L1 before the claim is allowed.",
    "short": [
      {
        "b": "In short.",
        "t": "A zkSync Era withdrawal is finalized on L1 through the shared bridge after the zero-knowledge proof for the batch is submitted and executed, which usually takes some hours to about a day, plus a delay period the chain may configure."
      },
      {
        "b": "Usual trigger.",
        "t": "The claim was attempted before the batch proof was verified and it failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Track the withdrawal status in the zkSync bridge UI until it is claimable."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The withdrawal waits for the zk proof of its batch to be verified on L1 before the claim is allowed."
        ],
        "code": {
          "lines": [
            "1. L2: withdraw (burn)",
            "2. wait for batch proof to be verified on L1",
            "3. L1: finalizeWithdrawal (often relayed for you)",
            "// typical wait: hours to ~1 day"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The claim was attempted before the batch proof was verified and it failed.",
          "The withdrawal was made from a chain connected to Era and the claim path differed.",
          "The user compared the delay with an OP Stack 7-day window and was surprised it was shorter."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track the withdrawal status in the zkSync bridge UI until it is claimable.",
          "Wait for the batch proof verification before finalizing on L1.",
          "Use the bridge's automatic finalize service or call the finalize function yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a zkSync withdrawal to Ethereum take?",
        "a": "A zkSync Era withdrawal is finalized on L1 through the shared bridge after the zero-knowledge proof for the batch is submitted and executed, which usually takes some hours to about a day, plus a delay period the chain may configure. Once the batch is finalized on L1 you claim the funds through the finalize step, often automatically via the bridge API."
      },
      {
        "q": "Does zkSync have a 7-day delay?",
        "a": "No, finality comes when the zk proof is verified, which is usually much shorter, plus any configured delay."
      },
      {
        "q": "Can I claim on L1 myself?",
        "a": "Yes, once the batch is finalized anyone with the withdrawal proof can call the finalize function."
      },
      {
        "q": "Is the delay the same for tokens?",
        "a": "Token withdrawals go through the shared bridge and use the same finalize after the batch is verified."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      },
      {
        "h": "/qa/crypto-bridge-destination-message-out-of-gas.html",
        "t": "Why did my cross-chain message run out of gas on the destination chain?",
        "d": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-base-to-ethereum-native-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I move ETH from Base to Ethereum using the native bridge?",
    "shortQ": "Base is an OP Stack chain, so you initiate the withdrawal on Base with the StandardBridge's sendMessage or the bridge UI, then prove and finalize the withdrawal on L1 through the OptimismPortal after the 7-day challenge period. The native route charges no extra bridge fee beyond L1 gas for prove and finalize, but it is slow.",
    "title": "Base to Ethereum: Native Withdrawal Steps | AutoCat",
    "desc": "Base is an OP Stack chain, so you initiate the withdrawal on Base with the StandardBridge's sendMessage or the bridge UI, then prove and finalize the withdrawal on L1 through the OptimismPortal after…",
    "keywords": "crypto bridge base to ethereum, bridge · cross-chain transfers, how do i move eth from base to ethereum using the native bridge",
    "lede": "Base uses the OP Stack canonical bridge, so the withdrawal goes through the OptimismPortal prove and finalize flow on Ethereum.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Base is an OP Stack chain, so you initiate the withdrawal on Base with the StandardBridge's sendMessage or the bridge UI, then prove and finalize the withdrawal on L1 through the OptimismPortal after the 7-day challenge period."
      },
      {
        "b": "Common trigger.",
        "t": "The withdraw was sent through a third-party bridge but the user expected native finalize steps."
      },
      {
        "b": "What fixes it.",
        "t": "Use the Base bridge UI or the OP Stack SDK to initiate, prove and finalize."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Base uses the OP Stack canonical bridge, so the withdrawal goes through the OptimismPortal prove and finalize flow on Ethereum."
        ],
        "code": {
          "lines": [
            "1. Base: L2StandardBridge.withdraw(to, amount, token, minGasLimit, extraData)",
            "2. Ethereum: OptimismPortal.proveWithdrawalTransaction(...)",
            "3. wait 7 days",
            "4. Ethereum: OptimismPortal.finalizeWithdrawalTransaction(tx)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdraw was sent through a third-party bridge but the user expected native finalize steps.",
          "The prove step used a withdrawal from a different block whose output root was not proposed.",
          "The finalize was attempted early and reverted on the challenge window."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Base bridge UI or the OP Stack SDK to initiate, prove and finalize.",
          "Keep the Base withdrawal transaction hash for the prove step.",
          "Wait for the challenge period before finalizing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I move ETH from Base to Ethereum using the native bridge?",
        "a": "Base is an OP Stack chain, so you initiate the withdrawal on Base with the StandardBridge's sendMessage or the bridge UI, then prove and finalize the withdrawal on L1 through the OptimismPortal after the 7-day challenge period. The native route charges no extra bridge fee beyond L1 gas for prove and finalize, but it is slow."
      },
      {
        "q": "Is there a fee besides gas?",
        "a": "The native bridge has no extra fee; you pay L1 gas for the prove and finalize transactions."
      },
      {
        "q": "How long does it take?",
        "a": "It takes about 7 days after the prove transaction for the challenge period to pass."
      },
      {
        "q": "Can it be faster?",
        "a": "Third-party fast bridges pay out early for a fee and wait out the challenge period for you."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-nonce.html",
        "t": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
        "d": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source…"
      },
      {
        "h": "/qa/crypto-bridge-wormhole-guardian-vaa-quorum.html",
        "t": "How do Wormhole's Guardians sign a VAA, and how many signatures does a transfer need?",
        "d": "Wormhole has a set of 19 Guardian nodes that observe the source chain and each sign a Verified Action Approval; when 13 of the 19…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-l2-to-l1-withdrawal-fees",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What fees do L2 to L1 withdrawals cost?",
    "shortQ": "A native L2 to L1 withdrawal costs the L2 transaction fee, the L1 gas for prove and finalize (and the claim transaction on Arbitrum), and possibly a small L1 message fee the L2 charges to send data to L1. Fast bridges add their own fee and sometimes a slippage spread, so comparing routes means adding all of these costs.",
    "title": "L2 to L1 Withdrawal Fees Explained | AutoCat",
    "desc": "A native L2 to L1 withdrawal costs the L2 transaction fee, the L1 gas for prove and finalize (and the claim transaction on Arbitrum), and possibly a small L1 message fee the L2 charges to send data…",
    "keywords": "crypto bridge l2 to l1, bridge · cross-chain transfers, what fees do l2 to l1 withdrawals cost",
    "lede": "Withdrawals pay for the L2 transaction and the L1 transactions that verify and release the funds, which can dominate the cost for small amounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A native L2 to L1 withdrawal costs the L2 transaction fee, the L1 gas for prove and finalize (and the claim transaction on Arbitrum), and possibly a small L1 message fee the L2 charges to send data to L1."
      },
      {
        "b": "Most common cause.",
        "t": "A small withdrawal paid more in L1 gas than the bridge fee would have been."
      },
      {
        "b": "The fix.",
        "t": "Compare the native route's L1 gas with fast bridge fees for the amount you move."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Withdrawals pay for the L2 transaction and the L1 transactions that verify and release the funds, which can dominate the cost for small amounts."
        ],
        "code": {
          "lines": [
            "// total native withdrawal cost",
            "L2 tx fee + L1 prove gas + L1 finalize gas",
            "// fast bridge: amount x bridge fee + spread",
            "// small withdrawals: L1 gas may exceed the bridge fee"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A small withdrawal paid more in L1 gas than the bridge fee would have been.",
          "The user compared only the L2 transaction fee and missed the L1 prove and finalize costs.",
          "A fast bridge quoted a percentage fee but also applied a price spread."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the native route's L1 gas with fast bridge fees for the amount you move.",
          "Batch larger withdrawals to cover the fixed L1 costs.",
          "Check the bridge fee and spread separately before choosing a route."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees do L2 to L1 withdrawals cost?",
        "a": "A native L2 to L1 withdrawal costs the L2 transaction fee, the L1 gas for prove and finalize (and the claim transaction on Arbitrum), and possibly a small L1 message fee the L2 charges to send data to L1. Fast bridges add their own fee and sometimes a slippage spread, so comparing routes means adding all of these costs."
      },
      {
        "q": "Is the L1 finalize fee paid by me?",
        "a": "Yes for a native withdrawal you pay the L1 gas for prove and finalize transactions."
      },
      {
        "q": "Does the fee depend on the amount?",
        "a": "L1 gas does not depend on the amount, but percentage-based fast bridge fees do."
      },
      {
        "q": "Are L1 fees cheaper during quiet hours?",
        "a": "L1 gas is usually lower when the network is quiet, which reduces the prove and finalize cost."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-l1-to-l2-deposit-arrival-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How long does an L1 to L2 deposit take to arrive?",
    "shortQ": "Deposits go through the L1 inbox and are included by the L2 in the next block or two once the L1 transaction is final enough: OP Stack and Base usually take one to three minutes, Arbitrum's retryable tickets are auto-redeemed in minutes, and zkSync follows its L1 batch inclusion. The wait is mostly the L1 confirmation for the deposit transaction plus the L2's inclusion.",
    "title": "L1 to L2 Deposit Time by Chain | AutoCat",
    "desc": "Deposits go through the L1 inbox and are included by the L2 in the next block or two once the L1 transaction is final enough: OP Stack and Base usually take one to three minutes, Arbitrum's retryable…",
    "keywords": "crypto bridge l1 to l2, bridge · cross-chain transfers, how long does an l1 to l2 deposit take to arrive",
    "lede": "A deposit is a message from the L1 bridge contract that the L2 sequencer executes, so the latency follows the chain's message inclusion rules.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Deposits go through the L1 inbox and are included by the L2 in the next block or two once the L1 transaction is final enough: OP Stack and Base usually take one to three minutes, Arbitrum's retryable tickets are auto-redeemed in minutes, and zkSync follows its L1 batch inclusion."
      },
      {
        "b": "Why it happens.",
        "t": "The user waited an hour on an OP Stack deposit because the L1 transaction took long to mine."
      },
      {
        "b": "What to do.",
        "t": "Watch the deposit's L1 transaction and then the L2 message status in a bridge explorer."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "A deposit is a message from the L1 bridge contract that the L2 sequencer executes, so the latency follows the chain's message inclusion rules."
        ],
        "table": {
          "head": [
            "Route",
            "Typical arrival"
          ],
          "rows": [
            [
              "Ethereum to Base / OP",
              "~1 to 3 minutes"
            ],
            [
              "Ethereum to Arbitrum",
              "~a few minutes (retryable auto-redeem)"
            ],
            [
              "Ethereum to zkSync",
              "~minutes to hours depending on batch"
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
          "The user waited an hour on an OP Stack deposit because the L1 transaction took long to mine.",
          "An Arbitrum deposit's auto-redeem failed and the ticket needed a manual redeem.",
          "The deposit used a deep L1 confirmation requirement from a centralized exchange withdrawal, adding delay."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Watch the deposit's L1 transaction and then the L2 message status in a bridge explorer.",
          "Raise the L2 gas limit on Arbitrum deposits so the ticket auto-redeems.",
          "Do not use an exchange withdrawal timed to a bridge ETA when time matters."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does an L1 to L2 deposit take to arrive?",
        "a": "Deposits go through the L1 inbox and are included by the L2 in the next block or two once the L1 transaction is final enough: OP Stack and Base usually take one to three minutes, Arbitrum's retryable tickets are auto-redeemed in minutes, and zkSync follows its L1 batch inclusion. The wait is mostly the L1 confirmation for the deposit transaction plus the L2's inclusion."
      },
      {
        "q": "Why does my deposit show as arriving but no funds?",
        "a": "The message may have arrived but the L2 call failed; check the L2 transaction status."
      },
      {
        "q": "Is the deposit reversible?",
        "a": "No, once the L1 deposit transaction is included the message will be executed on L2 or refunded via the retryable path."
      },
      {
        "q": "Does L1 finality matter?",
        "a": "The deposit is safe after L1 inclusion; the L2 includes it shortly after."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-ibc-channel-transfer-route.html",
        "t": "How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?",
        "d": "An IBC transfer sends tokens over a channel between two chains: you specify the destination chain and the source channel, or the wallet…"
      },
      {
        "h": "/qa/crypto-bridge-debridge-dln-secret-reveal.html",
        "t": "How does deBridge DLN's secret and order cancellation work?",
        "d": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-layerzero-oft-send-options",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What are LayerZero send options and how are they encoded?",
    "shortQ": "LayerZero send options tell the destination endpoint how much gas to forward to the receiver and optionally the native value to drop, encoded as a bytes value in the OFT send call. In older versions they were packed constants and in newer versions they are generated with Options.newOptions().addExecutorLzReceiveOption(gas, value).",
    "title": "LayerZero Send Options Encoding | AutoCat",
    "desc": "LayerZero send options tell the destination endpoint how much gas to forward to the receiver and optionally the native value to drop, encoded as a bytes value in the OFT send call.",
    "keywords": "crypto bridge layerzero oft send, bridge · cross-chain transfers, what are layerzero send options and how are they encoded",
    "lede": "The options field carries the destination execution budget for the message's lzReceive call, which the sender pays for in the LayerZero fee.",
    "short": [
      {
        "b": "In short.",
        "t": "LayerZero send options tell the destination endpoint how much gas to forward to the receiver and optionally the native value to drop, encoded as a bytes value in the OFT send call."
      },
      {
        "b": "Usual trigger.",
        "t": "The send options gas was too low and the destination message failed with out of gas."
      },
      {
        "b": "How to resolve it.",
        "t": "Add executor lzReceive gas with enough budget for the receiver contract's logic."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The options field carries the destination execution budget for the message's lzReceive call, which the sender pays for in the LayerZero fee."
        ],
        "code": {
          "lines": [
            "// v2 options",
            "Options.newOptions().addExecutorLzReceiveOption(200000, 0)",
            "// encoded as bytes in the OFT send call",
            "// too low -> destination lzReceive out of gas"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The send options gas was too low and the destination message failed with out of gas.",
          "The old options format was used with a newer endpoint and the message was rejected.",
          "The destination value in the options was set without funding it in the fee."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add executor lzReceive gas with enough budget for the receiver contract's logic.",
          "Quote the LayerZero fee with the same options you send.",
          "Use the current Options builder for the endpoint version you target."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are LayerZero send options and how are they encoded?",
        "a": "LayerZero send options tell the destination endpoint how much gas to forward to the receiver and optionally the native value to drop, encoded as a bytes value in the OFT send call. In older versions they were packed constants and in newer versions they are generated with Options.newOptions().addExecutorLzReceiveOption(gas, value)."
      },
      {
        "q": "Who pays for the destination gas?",
        "a": "The sender pays for the destination gas inside the LayerZero fee quoted at send time."
      },
      {
        "q": "What if the destination runs out of gas?",
        "a": "The message can be retried after paying extra gas from the stored payload."
      },
      {
        "q": "Do options change per chain?",
        "a": "Different destination libraries accept different option types for gas and value."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-destination-message-out-of-gas.html",
        "t": "Why did my cross-chain message run out of gas on the destination chain?",
        "d": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas…"
      },
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
        "d": "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-layerzero-oft-quote-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I quote a LayerZero OFT bridge fee?",
    "shortQ": "Call quoteSend on the OFT contract with the SendParam struct, which includes the destination endpoint id, amount, minimum amount, receiver, and options, and it returns the native fee and the optional ZRO token fee. Pass that exact fee as msg.value in the send call or the send reverts with insufficient fee.",
    "title": "Quote LayerZero OFT Fees | AutoCat",
    "desc": "Call quoteSend on the OFT contract with the SendParam struct, which includes the destination endpoint id, amount, minimum amount, receiver, and options, and it returns the native fee and the optional…",
    "keywords": "crypto bridge layerzero oft quote, bridge · cross-chain transfers, how do i quote a layerzero oft bridge fee",
    "lede": "quoteSend simulates the fee calculation for the specific message and returns what the send will cost in native value.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Call quoteSend on the OFT contract with the SendParam struct, which includes the destination endpoint id, amount, minimum amount, receiver, and options, and it returns the native fee and the optional ZRO token fee."
      },
      {
        "b": "Common trigger.",
        "t": "The fee was quoted with different options than sent and the send reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Quote with the exact SendParam you will send and pass that fee as value."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "quoteSend simulates the fee calculation for the specific message and returns what the send will cost in native value."
        ],
        "code": {
          "lines": [
            "const sendParam = { dstEid, to: addressToBytes32(recipient), amountLD, minAmountLD, extraOptions, composeMsg: '0x', oftCmd: '0x' };",
            "const [nativeFee] = await oft.quoteSend(sendParam, false);",
            "await oft.send(sendParam, { nativeFee, lzTokenFee: 0n }, signer, { value: nativeFee });"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee was quoted with different options than sent and the send reverted.",
          "The fee was sent in the ERC-20 token instead of the native token or vice versa.",
          "The quote was stale after a LayerZero fee change and the send failed with insufficient fee."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Quote with the exact SendParam you will send and pass that fee as value.",
          "Add a small buffer to the fee if the network is volatile.",
          "Use the returned values for native fee and lzTokenFee consistently."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I quote a LayerZero OFT bridge fee?",
        "a": "Call quoteSend on the OFT contract with the SendParam struct, which includes the destination endpoint id, amount, minimum amount, receiver, and options, and it returns the native fee and the optional ZRO token fee. Pass that exact fee as msg.value in the send call or the send reverts with insufficient fee."
      },
      {
        "q": "Is the fee paid in ETH or the native token of the source chain?",
        "a": "In the source chain's native gas token, or in ZRO if the OFT allows token fee payment."
      },
      {
        "q": "Why does the quote change?",
        "a": "LayerZero destination gas prices and message costs update over time."
      },
      {
        "q": "Is the fee refunded if unused?",
        "a": "Any excess value above the required fee is usually refunded by the endpoint."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-stargate-compose-message-fail.html",
        "t": "Why did my Stargate compose message fail on the destination?",
        "d": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination…"
      },
      {
        "h": "/qa/crypto-bridge-arbitrary-message-passing-contract.html",
        "t": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
        "d": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-vaa-redeem-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I redeem a Wormhole token bridge VAA on the destination chain?",
    "shortQ": "After the source transfer is signed by the guardians you fetch the signed VAA from Wormhole's API and call completeTransfer on the destination token bridge with the VAA and a payment for the redeem fee. The destination bridge verifies the guardian signatures and the emitter, then mints or releases the tokens and optionally forwards a contract call.",
    "title": "Wormhole Token Bridge: Redeem a VAA | AutoCat",
    "desc": "After the source transfer is signed by the guardians you fetch the signed VAA from Wormhole's API and call completeTransfer on the destination token bridge with the VAA and a payment for the redeem…",
    "keywords": "crypto bridge wormhole vaa redeem, bridge · cross-chain transfers, how do i redeem a wormhole token bridge vaa on the destination chain",
    "lede": "completeTransfer verifies the signed VAA and either mints wrapped tokens or releases escrowed ones on the destination.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After the source transfer is signed by the guardians you fetch the signed VAA from Wormhole's API and call completeTransfer on the destination token bridge with the VAA and a payment for the redeem fee."
      },
      {
        "b": "Most common cause.",
        "t": "The VAA was not yet signed by a guardian quorum and the API returned an error."
      },
      {
        "b": "The fix.",
        "t": "Wait for the VAA to be signed, then fetch it and call completeTransfer on the destination bridge."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "completeTransfer verifies the signed VAA and either mints wrapped tokens or releases escrowed ones on the destination."
        ],
        "code": {
          "lines": [
            "const vaas = await fetch(`/v1/signed_vaa/${chainId}/${emitter}/${sequence}`);",
            "tokenBridge.completeTransfer(vaaBytes, { value: redeemFee })",
            "// or completeTransferAndUnwrapETH for native ETH"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The VAA was not yet signed by a guardian quorum and the API returned an error.",
          "The redeem fee was not included in value and the call reverted.",
          "The VAA was for a different emitter than the token bridge address on the destination."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for the VAA to be signed, then fetch it and call completeTransfer on the destination bridge.",
          "Include the destination bridge's redeem fee in the transaction value.",
          "Check the emitter and destination chain match the bridge's documentation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I redeem a Wormhole token bridge VAA on the destination chain?",
        "a": "After the source transfer is signed by the guardians you fetch the signed VAA from Wormhole's API and call completeTransfer on the destination token bridge with the VAA and a payment for the redeem fee. The destination bridge verifies the guardian signatures and the emitter, then mints or releases the tokens and optionally forwards a contract call."
      },
      {
        "q": "Is the redeem automatic?",
        "a": "Some routes have relayers that redeem for you; otherwise anyone can call completeTransfer."
      },
      {
        "q": "Can I redeem after a long time?",
        "a": "Yes, VAAs do not expire unless the destination bridge enforces a limit."
      },
      {
        "q": "What if the destination call fails?",
        "a": "The transfer and its payload can be retried with more gas on some routes."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-slippage-tolerance-cross-chain-swap.html",
        "t": "How should I set slippage tolerance on a cross-chain bridge swap?",
        "d": "A bridge swap executes at the destination in a DEX pool or liquidity pool, so the quote includes a slippage tolerance; set it tight for…"
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-vaa-emitter-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What does the VAA emitter address check mean in Wormhole?",
    "shortQ": "A Wormhole VAA records which chain and which contract address emitted the message, as a 32-byte left-padded address, and the destination receiver checks that emitter against the expected one to prevent forged messages. If the emitter does not match, the redemption reverts with an invalid emitter or the message is ignored by the target contract.",
    "title": "Wormhole VAA Emitter Address Check | AutoCat",
    "desc": "A Wormhole VAA records which chain and which contract address emitted the message, as a 32-byte left-padded address, and the destination receiver checks that emitter against the expected one to…",
    "keywords": "crypto bridge wormhole vaa emitter, bridge · cross-chain transfers, what does the vaa emitter address check mean in wormhole",
    "lede": "Trust in a Wormhole message comes from both the guardian quorum and the emitter check, so a valid signature from the wrong contract is rejected.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A Wormhole VAA records which chain and which contract address emitted the message, as a 32-byte left-padded address, and the destination receiver checks that emitter against the expected one to prevent forged messages."
      },
      {
        "b": "Why it happens.",
        "t": "A custom receiver did not check the emitter and a forged message from another contract was processed."
      },
      {
        "b": "What to do.",
        "t": "Left-pad the expected emitter address to 32 bytes and compare it in the receiver."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Trust in a Wormhole message comes from both the guardian quorum and the emitter check, so a valid signature from the wrong contract is rejected."
        ],
        "code": {
          "lines": [
            "VAA: version | guardianSetIndex | signatures | body",
            "body: timestamp | nonce | emitterChain | emitterAddress(32) | sequence | payload",
            "// destination: require(emitterAddress == expectedBridge32)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A custom receiver did not check the emitter and a forged message from another contract was processed.",
          "The emitter in the check was a 20-byte address instead of the left-padded 32-byte form.",
          "The wrong token bridge address was used for the destination chain in the check."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Left-pad the expected emitter address to 32 bytes and compare it in the receiver.",
          "Verify the emitter is the token bridge or the custom contract you expect on the source chain.",
          "Check the chain id and sequence along with the emitter."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the VAA emitter address check mean in Wormhole?",
        "a": "A Wormhole VAA records which chain and which contract address emitted the message, as a 32-byte left-padded address, and the destination receiver checks that emitter against the expected one to prevent forged messages. If the emitter does not match, the redemption reverts with an invalid emitter or the message is ignored by the target contract."
      },
      {
        "q": "Why is the emitter 32 bytes?",
        "a": "Wormhole supports non-EVM chains, so addresses are normalized to 32 bytes with left padding."
      },
      {
        "q": "Is the guardian quorum enough?",
        "a": "No, a quorum signature is not permission to trust any emitter; the emitter check scopes it."
      },
      {
        "q": "Where can I find the emitter for a bridge?",
        "a": "In Wormhole's documented contract addresses for each chain and bridge type."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-nonce.html",
        "t": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
        "d": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source…"
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-across-relayer-repayment",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How does Across repay its relayer?",
    "shortQ": "A user deposits on the source chain with a destination chain id and recipient, a relayer fronting liquidity pays the recipient on the destination after a few seconds, and the relayer is later repaid on the source chain from the deposit minus its fee when the deposit is filled and verified. Spoke pool pools hold the liquidity on the destination, and the repayment comes from the source deposit.",
    "title": "Across Bridge: Relayer Repayment Flow | AutoCat",
    "desc": "A user deposits on the source chain with a destination chain id and recipient, a relayer fronting liquidity pays the recipient on the destination after a few seconds, and the relayer is later repaid…",
    "keywords": "crypto bridge across relayer repayment, bridge · cross-chain transfers, how does across repay its relayer",
    "lede": "Relayers advance the funds on the destination and get reimbursed from the source chain deposit once the fill is verified.",
    "short": [
      {
        "b": "In short.",
        "t": "A user deposits on the source chain with a destination chain id and recipient, a relayer fronting liquidity pays the recipient on the destination after a few seconds, and the relayer is later repaid on the source chain from the deposit minus its fee when the deposit is filled and verified."
      },
      {
        "b": "Usual trigger.",
        "t": "The relayer's fill was slow and the user thought the bridge was stuck."
      },
      {
        "b": "How to resolve it.",
        "t": "Track the fill status on the Across explorer by deposit id."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Relayers advance the funds on the destination and get reimbursed from the source chain deposit once the fill is verified."
        ],
        "code": {
          "lines": [
            "source: depositV3(params) -> depositId",
            "destination: relayer -> fillV3Relay(params) -> recipient paid",
            "source: relayer -> repay out of the deposit",
            "// fee = inputAmount - outputAmount paid by user"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The relayer's fill was slow and the user thought the bridge was stuck.",
          "The destination spoke pool did not have enough liquidity and a relayer skipped the route.",
          "The repayment was delayed until the source chain's finality."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track the fill status on the Across explorer by deposit id.",
          "Understand that the fee comes out of the amount you send.",
          "If no relayer fills quickly, wait for the refund window or use another route."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Across repay its relayer?",
        "a": "A user deposits on the source chain with a destination chain id and recipient, a relayer fronting liquidity pays the recipient on the destination after a few seconds, and the relayer is later repaid on the source chain from the deposit minus its fee when the deposit is filled and verified. Spoke pool pools hold the liquidity on the destination, and the repayment comes from the source deposit."
      },
      {
        "q": "Who pays the relayer?",
        "a": "The user does, through the difference between the input and output amounts."
      },
      {
        "q": "What happens if no relayer fills?",
        "a": "The deposit can be refunded on the source after the fill deadline."
      },
      {
        "q": "Is the destination payout final?",
        "a": "Yes once filled, and the relayer later recovers its funds on the source chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-across-insufficient-liquidity-route",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why does an Across route say there is insufficient liquidity?",
    "shortQ": "Across can only route an amount that destination spoke pool liquidity can pay out, so when the amount exceeds the pool's available balance the quote fails or caps the amount. Splitting into smaller transfers across several fills or using another bridge for that amount solves it.",
    "title": "Across: Insufficient Liquidity On Route | AutoCat",
    "desc": "Across can only route an amount that destination spoke pool liquidity can pay out, so when the amount exceeds the pool's available balance the quote fails or caps the amount.",
    "keywords": "crypto bridge across insufficient liquidity, bridge · cross-chain transfers, why does an across route say there is insufficient liquidity",
    "lede": "The destination payout comes from the spoke pool's balance, so a large amount is limited by what is currently available there.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Across can only route an amount that destination spoke pool liquidity can pay out, so when the amount exceeds the pool's available balance the quote fails or caps the amount."
      },
      {
        "b": "Common trigger.",
        "t": "A very large transfer exhausted the destination pool's available balance."
      },
      {
        "b": "What fixes it.",
        "t": "Try a smaller amount or split the transfer across several fills."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The destination payout comes from the spoke pool's balance, so a large amount is limited by what is currently available there."
        ],
        "code": {
          "lines": [
            "// quote fails when",
            "amount > spokePool.liquidity(destination)",
            "// fixes: split the amount, wait for rebalancing, other bridge"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A very large transfer exhausted the destination pool's available balance.",
          "The quote used a token with thin liquidity on the destination chain.",
          "The pool was rebalancing and liquidity returned a few minutes later."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Try a smaller amount or split the transfer across several fills.",
          "Use a bridge with deeper liquidity on the route for large amounts.",
          "Check the pool's liquidity before a large transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an Across route say there is insufficient liquidity?",
        "a": "Across can only route an amount that destination spoke pool liquidity can pay out, so when the amount exceeds the pool's available balance the quote fails or caps the amount. Splitting into smaller transfers across several fills or using another bridge for that amount solves it."
      },
      {
        "q": "Is the liquidity permanent?",
        "a": "No, pools rebalance as relayers and users move funds between chains."
      },
      {
        "q": "Does this affect small transfers?",
        "a": "Rarely; the route limit is usually far above typical transfer sizes."
      },
      {
        "q": "Who refills the pool?",
        "a": "Relayers and liquidity providers rebalance pools and are paid fees for it."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Why is my Across bridge transfer taking longer than the usual few seconds?",
        "d": "Across relayers front the destination funds and are repaid later; a transfer waits when no relayer has inventory for the route, the amount…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-stargate-taxi-vs-bus",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What is the difference between Stargate's taxi and bus modes?",
    "shortQ": "In Stargate v1 taxi mode a message is delivered immediately by a dedicated relayer for a higher fee, while bus mode batches messages into one payload to lower fees but waits until the bus is full to deliver. v2 simplified this into its own messaging with a fee quote, but the taxi versus bus tradeoff between speed and cost is the same idea.",
    "title": "Stargate: Taxi vs Bus Mode | AutoCat",
    "desc": "In Stargate v1 taxi mode a message is delivered immediately by a dedicated relayer for a higher fee, while bus mode batches messages into one payload to lower fees but waits until the bus is full to…",
    "keywords": "crypto bridge stargate taxi vs, bridge · cross-chain transfers, what is the difference between stargate's taxi and bus modes",
    "lede": "Taxi mode pays for immediate delivery, and bus mode amortizes the cost across a batch of messages at the price of a wait.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Stargate v1 taxi mode a message is delivered immediately by a dedicated relayer for a higher fee, while bus mode batches messages into one payload to lower fees but waits until the bus is full to deliver."
      },
      {
        "b": "Most common cause.",
        "t": "The user picked bus mode expecting a fast bridge and waited for the batch to fill."
      },
      {
        "b": "The fix.",
        "t": "Use taxi or Stargate v2 when the transfer must arrive promptly."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Taxi mode pays for immediate delivery, and bus mode amortizes the cost across a batch of messages at the price of a wait."
        ],
        "table": {
          "head": [
            "Mode",
            "Speed",
            "Cost"
          ],
          "rows": [
            [
              "Taxi",
              "Immediate",
              "Higher fee"
            ],
            [
              "Bus",
              "Waits for batch",
              "Lower fee"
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
          "The user picked bus mode expecting a fast bridge and waited for the batch to fill.",
          "The taxi fee was higher than a quoted alternative and the user did not compare.",
          "A Stargate v2 tutorial described taxi mode for a version that no longer has it."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use taxi or Stargate v2 when the transfer must arrive promptly.",
          "Use the cheaper batched route when timing does not matter.",
          "Compare the fee and ETA on an aggregator before picking a mode."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Stargate's taxi and bus modes?",
        "a": "In Stargate v1 taxi mode a message is delivered immediately by a dedicated relayer for a higher fee, while bus mode batches messages into one payload to lower fees but waits until the bus is full to deliver. v2 simplified this into its own messaging with a fee quote, but the taxi versus bus tradeoff between speed and cost is the same idea."
      },
      {
        "q": "Does v2 still have taxi and bus?",
        "a": "No, Stargate v2 replaced the bus model with its own messaging fees."
      },
      {
        "q": "Can a bus message be stuck?",
        "a": "Yes, it waits until enough messages are queued to fill a bus."
      },
      {
        "q": "Is taxi always faster?",
        "a": "It is faster than waiting for a bus, but still bounded by destination chain finality."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-hop-bonder-role",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What does a bonder do in Hop Protocol?",
    "shortQ": "Hop's bonders are liquidity providers who front the destination funds immediately and are later repaid from the source bond treasury, which is how Hop transfers arrive fast across L2s. The bonder locks a bond in the Hop bonder contract and earns fees from the transfers it fills.",
    "title": "Hop Protocol: What Is a Bonder | AutoCat",
    "desc": "Hop's bonders are liquidity providers who front the destination funds immediately and are later repaid from the source bond treasury, which is how Hop transfers arrive fast across L2s.",
    "keywords": "crypto bridge hop bonder role, bridge · cross-chain transfers, what does a bonder do in hop protocol",
    "lede": "A bonder advances funds on the destination so users do not wait for the canonical bridge confirmation, and gets repaid once the source message lands.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Hop's bonders are liquidity providers who front the destination funds immediately and are later repaid from the source bond treasury, which is how Hop transfers arrive fast across L2s."
      },
      {
        "b": "Why it happens.",
        "t": "No bonder had enough liquidity for the route and the transfer waited."
      },
      {
        "b": "What to do.",
        "t": "Check that bonders have liquidity on the route before sending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A bonder advances funds on the destination so users do not wait for the canonical bridge confirmation, and gets repaid once the source message lands."
        ],
        "code": {
          "lines": [
            "transfer -> bonder fills on destination (fast)",
            "bond -> repays bonder from the source chain",
            "// fee: destination gas + bonder fee + hToken slippage"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "No bonder had enough liquidity for the route and the transfer waited.",
          "The destination amount was lower than quoted because of the bonder fee and slippage.",
          "The bonder was awaiting funds and the message stayed pending."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check that bonders have liquidity on the route before sending.",
          "Review the quoted fee and amount out before confirming the transfer.",
          "If bonders are awaiting funds, wait or use another bridge."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a bonder do in Hop Protocol?",
        "a": "Hop's bonders are liquidity providers who front the destination funds immediately and are later repaid from the source bond treasury, which is how Hop transfers arrive fast across L2s. The bonder locks a bond in the Hop bonder contract and earns fees from the transfers it fills."
      },
      {
        "q": "Do I need to run a bonder?",
        "a": "No, most users never run one; bonders are liquidity providers."
      },
      {
        "q": "Is the bonder fee part of the quote?",
        "a": "Yes, the bridge quote includes the bonder fee and destination gas."
      },
      {
        "q": "What is awaiting bonder funds?",
        "a": "It means no bonder has enough liquidity to fill the transfer right now."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      },
      {
        "h": "/qa/crypto-bridge-wrapped-vs-native-asset.html",
        "t": "What is the difference between a bridged wrapped token and a native token on the destination chain?",
        "d": "A native token is issued on that chain by the project itself, like USDC from Circle or ETH on Ethereum, while a bridged wrapped token is a…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-cctp-message-hash-attestation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I get the CCTP attestation for my burn transaction?",
    "shortQ": "After a CCTP burn on the source chain, Circle's attestation API takes the message hash that the MessageSent event emitted, and returns the attestation signature once the off-chain attestation service has signed it. You then pass the message bytes and attestation to receiveMessage on the destination MessageTransmitter.",
    "title": "Circle CCTP Attestation: Message and Hash | AutoCat",
    "desc": "After a CCTP burn on the source chain, Circle's attestation API takes the message hash that the MessageSent event emitted, and returns the attestation signature once the off-chain attestation service…",
    "keywords": "crypto bridge cctp message hash, bridge · cross-chain transfers, how do i get the cctp attestation for my burn transaction",
    "lede": "The burn emits a message and its hash; the attestation service signs that message, and the destination contract verifies the signature before minting native USDC.",
    "short": [
      {
        "b": "In short.",
        "t": "After a CCTP burn on the source chain, Circle's attestation API takes the message hash that the MessageSent event emitted, and returns the attestation signature once the off-chain attestation service has signed it."
      },
      {
        "b": "Usual trigger.",
        "t": "The attestation API was queried with the transaction hash on the v1 endpoint instead of the message hash."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the MessageSent event from the burn transaction to get the message bytes and hash."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The burn emits a message and its hash; the attestation service signs that message, and the destination contract verifies the signature before minting native USDC."
        ],
        "code": {
          "lines": [
            "// v1 API",
            "GET /v1/attestations/{messageHash}",
            "// v2 API",
            "GET /v2/messages/{sourceDomain}?transactionHash={txHash}",
            "receiveMessage(message, attestation)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The attestation API was queried with the transaction hash on the v1 endpoint instead of the message hash.",
          "The attestation returned status pending and the user tried to mint before it was complete.",
          "The message bytes did not match the hash because the wrong log index was used."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the MessageSent event from the burn transaction to get the message bytes and hash.",
          "Use the attestation API appropriate for the CCTP version and poll until complete.",
          "Call receiveMessage on the destination MessageTransmitter with the message and attestation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get the CCTP attestation for my burn transaction?",
        "a": "After a CCTP burn on the source chain, Circle's attestation API takes the message hash that the MessageSent event emitted, and returns the attestation signature once the off-chain attestation service has signed it. You then pass the message bytes and attestation to receiveMessage on the destination MessageTransmitter."
      },
      {
        "q": "How long does the attestation take?",
        "a": "Typically a few minutes, depending on the source chain's finality."
      },
      {
        "q": "Can I mint with the attestation on any chain?",
        "a": "Only on the destination chain named in the message's destination domain."
      },
      {
        "q": "Is fast CCTP different?",
        "a": "Fast transfers use a special fee and attestation flow with a lower finality threshold."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-destination-message-out-of-gas.html",
        "t": "Why did my cross-chain message run out of gas on the destination chain?",
        "d": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas…"
      },
      {
        "h": "/qa/crypto-bridge-official-bridged-token-contract.html",
        "t": "How do I find the official bridged token contract for a chain and avoid a fake one?",
        "d": "Look up the contract address on the chain's official bridge page or the token issuer's documentation, compare it with the explorer's…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-cctp-transfer-limit-per-message",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Is there a maximum amount per CCTP transfer?",
    "shortQ": "CCTP's standard burn has a per-message limit set by Circle's risk controls for a given destination chain, often reflected in the API and contract parameters, and fast burn transfers have their own limits tied to the available liquidity. For amounts above the limit, split the transfer into several burns or use the standard flow.",
    "title": "Circle CCTP Transfer Limits | AutoCat",
    "desc": "CCTP's standard burn has a per-message limit set by Circle's risk controls for a given destination chain, often reflected in the API and contract parameters, and fast burn transfers have their own…",
    "keywords": "crypto bridge cctp transfer limit, bridge · cross-chain transfers, is there a maximum amount per cctp transfer",
    "lede": "The CCTP contract and the attestation service enforce per-message caps, which is why large stablecoin moves are sometimes split.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "CCTP's standard burn has a per-message limit set by Circle's risk controls for a given destination chain, often reflected in the API and contract parameters, and fast burn transfers have their own limits tied to the available liquidity."
      },
      {
        "b": "Common trigger.",
        "t": "A very large burn exceeded the per-message limit and reverted or was flagged."
      },
      {
        "b": "What fixes it.",
        "t": "Split a large transfer into several burns below the per-message cap."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The CCTP contract and the attestation service enforce per-message caps, which is why large stablecoin moves are sometimes split."
        ],
        "code": {
          "lines": [
            "burn(amount, destinationDomain, mintRecipient, burnToken) -> messageSent",
            "// per-message max configured in the TokenMessenger",
            "// fast burn has separate liquidity limits"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A very large burn exceeded the per-message limit and reverted or was flagged.",
          "The fast transfer limit was lower than the standard limit and the fast request failed.",
          "The user assumed the limit was the same for every destination chain."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Split a large transfer into several burns below the per-message cap.",
          "Use the standard flow if fast transfer liquidity is limited.",
          "Check the limits in Circle's documentation or the API error response."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a maximum amount per CCTP transfer?",
        "a": "CCTP's standard burn has a per-message limit set by Circle's risk controls for a given destination chain, often reflected in the API and contract parameters, and fast burn transfers have their own limits tied to the available liquidity. For amounts above the limit, split the transfer into several burns or use the standard flow."
      },
      {
        "q": "Is the limit the same on every chain?",
        "a": "Limits can be configured per destination domain and per transfer type."
      },
      {
        "q": "Does a limit apply to fast transfers?",
        "a": "Yes, fast transfers are constrained by liquidity and have their own caps."
      },
      {
        "q": "What if I hit the limit?",
        "a": "Send several messages and receive them separately on the destination."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
        "d": "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an…"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      }
    ]
  },
  {
    "slug": "crypto-bridge-cctp-mint-to-contract-receiver",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Can CCTP mint USDC directly to a contract on the destination?",
    "shortQ": "CCTP mints to a mintRecipient address, which can be a contract, but a standard receiveMessage only transfers the USDC to that address without calling it. To both mint and call the receiver, the receiver must implement the hook interface or you mint then call in a separate instruction or contract function.",
    "title": "CCTP: Mint to Contract and Call | AutoCat",
    "desc": "CCTP mints to a mintRecipient address, which can be a contract, but a standard receiveMessage only transfers the USDC to that address without calling it.",
    "keywords": "crypto bridge cctp mint to, bridge · cross-chain transfers, can cctp mint usdc directly to a contract on the destination",
    "lede": "The mint recipient can be any address, but execution of the receiver needs an explicit follow-up call.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CCTP mints to a mintRecipient address, which can be a contract, but a standard receiveMessage only transfers the USDC to that address without calling it."
      },
      {
        "b": "Most common cause.",
        "t": "The user expected the contract's receive hook to run and it never did."
      },
      {
        "b": "The fix.",
        "t": "Confirm the receiver contract has a function to handle minted USDC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The mint recipient can be any address, but execution of the receiver needs an explicit follow-up call."
        ],
        "code": {
          "lines": [
            "// mintRecipient = address of the receiver contract",
            "receiveMessage(message, attestation) -> mints to mintRecipient",
            "// then",
            "receiver.onUsdcReceived(...)  // separate call or hook",
            "// or use a bridge contract that mints and calls in one tx"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected the contract's receive hook to run and it never did.",
          "The mintRecipient was a contract without a way to move the USDC out and the funds were stuck.",
          "The receiver expected ETH for the call and the destination account had none."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Confirm the receiver contract has a function to handle minted USDC.",
          "If you need a callback, use a bridge contract that mints and calls in the same transaction.",
          "Check the destination transaction has enough native gas for any follow-up call."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can CCTP mint USDC directly to a contract on the destination?",
        "a": "CCTP mints to a mintRecipient address, which can be a contract, but a standard receiveMessage only transfers the USDC to that address without calling it. To both mint and call the receiver, the receiver must implement the hook interface or you mint then call in a separate instruction or contract function."
      },
      {
        "q": "Does CCTP call the receiver automatically?",
        "a": "The standard receiveMessage mints to the address without a callback."
      },
      {
        "q": "Can a contract be a mintRecipient?",
        "a": "Yes, mintRecipient is an address and the mint sends USDC to it."
      },
      {
        "q": "What if the contract cannot move the USDC?",
        "a": "The funds stay at the contract and only its logic can release them."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      },
      {
        "h": "/qa/crypto-bridge-wrapped-vs-native-asset.html",
        "t": "What is the difference between a bridged wrapped token and a native token on the destination chain?",
        "d": "A native token is issued on that chain by the project itself, like USDC from Circle or ETH on Ethereum, while a bridged wrapped token is a…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-debridge-dln-preparation-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do debridge DLN orders get prepared and executed?",
    "shortQ": "deBridge's DLN uses an intent model: the taker chain contracts settle a prepared order, which is a signed structure describing the maker's sell and buy chain amounts, and a fulfiller front-funds the destination side. The order is created on the source and a solver fills on the destination; the user just sends one transaction on the source.",
    "title": "deBridge DLN: Order Preparation and Execution | AutoCat",
    "desc": "deBridge's DLN uses an intent model: the taker chain contracts settle a prepared order, which is a signed structure describing the maker's sell and buy chain amounts, and a fulfiller front-funds the…",
    "keywords": "crypto bridge debridge dln preparation, bridge · cross-chain transfers, how do debridge dln orders get prepared and executed",
    "lede": "An order is a signed intent and a solver advances funds on the destination, similar to other intent bridges.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "deBridge's DLN uses an intent model: the taker chain contracts settle a prepared order, which is a signed structure describing the maker's sell and buy chain amounts, and a fulfiller front-funds the destination side."
      },
      {
        "b": "Why it happens.",
        "t": "The source order was submitted with a stale fee and the solver did not fill it."
      },
      {
        "b": "What to do.",
        "t": "Use the debridge SDK or UI to build a consistent order and quote the fee."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "An order is a signed intent and a solver advances funds on the destination, similar to other intent bridges."
        ],
        "code": {
          "lines": [
            "order { makerOrderNonce, makerSrc, giveToken, giveAmount, takeToken, takeAmount, ... }",
            "src: dln.sendOrder{value: fee}(order)",
            "dst: fulfiller fills, order fulfilled",
            "// check status in debridge explorer by orderId"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The source order was submitted with a stale fee and the solver did not fill it.",
          "The order's give and take amounts were reversed and the fee was wrong.",
          "The order was cancelled after the deadline and the user did not get a refund."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the debridge SDK or UI to build a consistent order and quote the fee.",
          "Track the order id on the debridge explorer.",
          "If no solver fills by the deadline, claim the refund on the source chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do debridge DLN orders get prepared and executed?",
        "a": "deBridge's DLN uses an intent model: the taker chain contracts settle a prepared order, which is a signed structure describing the maker's sell and buy chain amounts, and a fulfiller front-funds the destination side. The order is created on the source and a solver fills on the destination; the user just sends one transaction on the source."
      },
      {
        "q": "Who fills the order on the destination?",
        "a": "A solver or fulfiller advances the destination funds and claims the source funds later."
      },
      {
        "q": "Does the order need an approval?",
        "a": "Yes, a token order needs an ERC-20 approval to the DLN contract before sending."
      },
      {
        "q": "Is there a deadline?",
        "a": "Orders can carry a deadline after which the taker can cancel for a refund."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      },
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Why is my Across bridge transfer taking longer than the usual few seconds?",
        "d": "Across relayers front the destination funds and are repaid later; a transfer waits when no relayer has inventory for the route, the amount…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-intent-vs-lock-mint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What is the difference between intent bridges and lock-and-mint bridges?",
    "shortQ": "A lock-and-mint bridge locks your tokens on the source and mints a wrapped representation on the destination, so the asset is a bridge receipt and liquidity only moves after the message is verified. An intent bridge has a solver pay you from its own liquidity on the destination right away, and the solver is later reimbursed on the source from your deposit, which is faster but relies on solvers.",
    "title": "Intent Bridges vs Lock-and-Mint | AutoCat",
    "desc": "A lock-and-mint bridge locks your tokens on the source and mints a wrapped representation on the destination, so the asset is a bridge receipt and liquidity only moves after the message is verified.",
    "keywords": "crypto bridge intent vs lock, bridge · cross-chain transfers, what is the difference between intent bridges and lock-and-mint bridges",
    "lede": "Lock-and-mint moves the canonical message and waits for verification; intent bridges settle from available solver liquidity and reconcile later.",
    "short": [
      {
        "b": "In short.",
        "t": "A lock-and-mint bridge locks your tokens on the source and mints a wrapped representation on the destination, so the asset is a bridge receipt and liquidity only moves after the message is verified."
      },
      {
        "b": "Usual trigger.",
        "t": "The user compared a slow canonical withdrawal with an intent bridge payout and expected the same fees."
      },
      {
        "b": "How to resolve it.",
        "t": "Use an intent bridge when speed matters and the route has solver liquidity."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Lock-and-mint moves the canonical message and waits for verification; intent bridges settle from available solver liquidity and reconcile later."
        ],
        "table": {
          "head": [
            "Item",
            "Lock-and-mint",
            "Intent bridge"
          ],
          "rows": [
            [
              "Speed",
              "Wait for message finality",
              "Seconds to minutes"
            ],
            [
              "Asset",
              "Wrapped or canonical",
              "Native asset via solver"
            ],
            [
              "Trust",
              "Bridge contract + validators",
              "Solver liquidity + settlement"
            ],
            [
              "Cost",
              "Usually cheaper",
              "Fee plus spread"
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
          "The user compared a slow canonical withdrawal with an intent bridge payout and expected the same fees.",
          "An intent bridge solver had no liquidity for a rare token and the order timed out.",
          "The wrapped asset received from a lock-and-mint bridge did not have deep liquidity in DeFi."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an intent bridge when speed matters and the route has solver liquidity.",
          "Use a canonical bridge when you want the chain's native asset and can wait.",
          "Check whether the bridged asset is wrapped or native before using it in DeFi."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between intent bridges and lock-and-mint bridges?",
        "a": "A lock-and-mint bridge locks your tokens on the source and mints a wrapped representation on the destination, so the asset is a bridge receipt and liquidity only moves after the message is verified. An intent bridge has a solver pay you from its own liquidity on the destination right away, and the solver is later reimbursed on the source from your deposit, which is faster but relies on solvers."
      },
      {
        "q": "Can an intent bridge fail to fill?",
        "a": "Yes, if no solver has liquidity the order may time out or be refunded."
      },
      {
        "q": "Is an intent bridge custodial?",
        "a": "No, the funds move through on-chain contracts and solver bonds."
      },
      {
        "q": "Which gives the native asset?",
        "a": "The canonical lock-and-mint bridge mints the chain's official bridged token."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-official-bridged-token-contract.html",
        "t": "How do I find the official bridged token contract for a chain and avoid a fake one?",
        "d": "Look up the contract address on the chain's official bridge page or the token issuer's documentation, compare it with the explorer's…"
      },
      {
        "h": "/qa/crypto-bridge-wrapped-vs-native-asset.html",
        "t": "What is the difference between a bridged wrapped token and a native token on the destination chain?",
        "d": "A native token is issued on that chain by the project itself, like USDC from Circle or ETH on Ethereum, while a bridged wrapped token is a…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-ccip-extra-args-v2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What are CCIP extraArgs and how are they built?",
    "shortQ": "CCIP extraArgs is an encoded bytes field that tells the destination OffRamp how much gas to give the receiver and whether to allow out-of-order execution, built from the Client library with EVMExtraArgsV2ExtraArgs and its tag. In CCIP v2 the tag is 0x181dcf10 and newer receivers decode only the v2 args, while older receivers used the v1 tag, so the tag must match the receiver's expected encoding.",
    "title": "Chainlink CCIP extraArgs in v2 | AutoCat",
    "desc": "CCIP extraArgs is an encoded bytes field that tells the destination OffRamp how much gas to give the receiver and whether to allow out-of-order execution, built from the Client library with…",
    "keywords": "crypto bridge ccip extra args, bridge · cross-chain transfers, what are ccip extraargs and how are they built",
    "lede": "extraArgs controls destination execution for a CCIP message, and the version tag in it tells the OffRamp how to decode the gas limit.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "CCIP extraArgs is an encoded bytes field that tells the destination OffRamp how much gas to give the receiver and whether to allow out-of-order execution, built from the Client library with EVMExtraArgsV2ExtraArgs and its tag."
      },
      {
        "b": "Common trigger.",
        "t": "The extraArgs used the v1 tag with a v2 receiver and the destination execution failed to decode."
      },
      {
        "b": "What fixes it.",
        "t": "Build extraArgs with the CCIP Client library for the version your receiver expects."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "extraArgs controls destination execution for a CCIP message, and the version tag in it tells the OffRamp how to decode the gas limit."
        ],
        "code": {
          "lines": [
            "const extraArgs = encodeAbiParameters([{type:'bytes'}], ['0x181dcf10...'])",
            "// use Client._argsToBytes(Client.EVMExtraArgsV2({ gasLimit: 200_000, allowOutOfOrderExecution: true }))",
            "// wrong tag -> destination decode fails"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The extraArgs used the v1 tag with a v2 receiver and the destination execution failed to decode.",
          "The gas limit was too low and the receiver reverted out of gas on the destination.",
          "The extraArgs bytes were passed raw with an incorrect ABI encoding."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Build extraArgs with the CCIP Client library for the version your receiver expects.",
          "Set the destination gas limit from a simulation of the receiver call.",
          "Test the message on testnet to confirm the destination execution succeeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are CCIP extraArgs and how are they built?",
        "a": "CCIP extraArgs is an encoded bytes field that tells the destination OffRamp how much gas to give the receiver and whether to allow out-of-order execution, built from the Client library with EVMExtraArgsV2ExtraArgs and its tag. In CCIP v2 the tag is 0x181dcf10 and newer receivers decode only the v2 args, while older receivers used the v1 tag, so the tag must match the receiver's expected encoding."
      },
      {
        "q": "Is extraArgs required?",
        "a": "Yes for most token and data transfers, because the destination needs a gas limit."
      },
      {
        "q": "What does allowOutOfOrderExecution do?",
        "a": "It lets the message execute before earlier messages from the same sender, which changes ordering guarantees."
      },
      {
        "q": "Does gas limit affect the fee?",
        "a": "Yes, a higher destination gas limit raises the CCIP fee because more destination work is paid for."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-sandwich-mev-bridge-deposit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Can a bridge deposit transaction be sandwiched by MEV bots?",
    "shortQ": "A bridge deposit that swaps tokens inside the same transaction can be sandwiched like any other swap, because the price impact is visible in the mempool before execution. Use a private transaction channel, set minimum amount out with tight slippage, or choose the native lock-and-mint bridge where you deposit the exact token without a swap.",
    "title": "Bridge MEV: Sandwich Risk on Deposits | AutoCat",
    "desc": "A bridge deposit that swaps tokens inside the same transaction can be sandwiched like any other swap, because the price impact is visible in the mempool before execution.",
    "keywords": "crypto bridge sandwich mev bridge, bridge · cross-chain transfers, can a bridge deposit transaction be sandwiched by mev bots",
    "lede": "MEV exposure comes from the swap part of a bridge, not the bridging itself, so some routes let a searcher front-run the price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bridge deposit that swaps tokens inside the same transaction can be sandwiched like any other swap, because the price impact is visible in the mempool before execution."
      },
      {
        "b": "Most common cause.",
        "t": "A bridge-and-swap route had wide slippage and a searcher took the difference."
      },
      {
        "b": "The fix.",
        "t": "Use a bridge route that does not include a swap when you already hold the token."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "MEV exposure comes from the swap part of a bridge, not the bridging itself, so some routes let a searcher front-run the price."
        ],
        "code": {
          "lines": [
            "// bridge+swap in one tx",
            "receive -> swap on source -> bridge",
            "// mitigation",
            "slippage limit, private RPC / MEV-protected send, split routes"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A bridge-and-swap route had wide slippage and a searcher took the difference.",
          "The transaction was sent to the public mempool during a busy block.",
          "The user set the minimum amount to zero and the swap filled far below the quote."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a bridge route that does not include a swap when you already hold the token.",
          "Set a reasonable minimum amount out and slippage on bridge-and-swap routes.",
          "Send through an MEV-protected or private transaction channel."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a bridge deposit transaction be sandwiched by MEV bots?",
        "a": "A bridge deposit that swaps tokens inside the same transaction can be sandwiched like any other swap, because the price impact is visible in the mempool before execution. Use a private transaction channel, set minimum amount out with tight slippage, or choose the native lock-and-mint bridge where you deposit the exact token without a swap."
      },
      {
        "q": "Is the native bridge MEV-prone?",
        "a": "A deposit without a swap is not a sandwich target; the bridge fee does not change with price moves."
      },
      {
        "q": "Does a private RPC stop sandwiching?",
        "a": "It hides the transaction from searchers until inclusion, which greatly reduces the risk."
      },
      {
        "q": "What slippage is reasonable?",
        "a": "Usually a small tolerance like 0.1 to 1 percent for stable pairs, depending on liquidity."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-message-status-cross-chain-explorer.html",
        "t": "How do I check the status of a cross-chain bridge transfer when it seems stuck?",
        "d": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for…"
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-ntt-native-token-transfers",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What is Wormhole NTT and how is it different from the token bridge?",
    "shortQ": "Wormhole NTT lets a token project run its own cross-chain deployment with the token as the canonical asset on every chain, using mint and burn rather than a wrapped token locked in a shared bridge. The project configures its own NTT manager contracts and peers, so the token's liquidity and risk model stays under the project's control instead of the generic token bridge's.",
    "title": "Wormhole NTT: Native Token Transfers | AutoCat",
    "desc": "Wormhole NTT lets a token project run its own cross-chain deployment with the token as the canonical asset on every chain, using mint and burn rather than a wrapped token locked in a shared bridge.",
    "keywords": "crypto bridge wormhole ntt native, bridge · cross-chain transfers, what is wormhole ntt and how is it different from the token bridge",
    "lede": "NTT moves a project's token between chains by burning on the source and minting on the destination through the project's own manager contracts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Wormhole NTT lets a token project run its own cross-chain deployment with the token as the canonical asset on every chain, using mint and burn rather than a wrapped token locked in a shared bridge."
      },
      {
        "b": "Why it happens.",
        "t": "The NTT peer was not registered for the destination chain and the message was rejected."
      },
      {
        "b": "What to do.",
        "t": "Check that both managers are peers and that the peer addresses match on source and destination."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "NTT moves a project's token between chains by burning on the source and minting on the destination through the project's own manager contracts."
        ],
        "code": {
          "lines": [
            "NTT manager on chain A <-> peer manager on chain B",
            "transfer -> burn on source -> Wormhole message -> mint on destination",
            "// no wrapped representation; total supply stays consistent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The NTT peer was not registered for the destination chain and the message was rejected.",
          "The project compared NTT TVL with a lock-and-mint wrapper and expected a wrapped token balance.",
          "The NTT manager had a mint authority mismatch and the destination mint failed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check that both managers are peers and that the peer addresses match on source and destination.",
          "Know whether the token uses burn-mint mode or hub-and-spoke mode.",
          "Use the project's own bridge UI for NTT transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Wormhole NTT and how is it different from the token bridge?",
        "a": "Wormhole NTT lets a token project run its own cross-chain deployment with the token as the canonical asset on every chain, using mint and burn rather than a wrapped token locked in a shared bridge. The project configures its own NTT manager contracts and peers, so the token's liquidity and risk model stays under the project's control instead of the generic token bridge's."
      },
      {
        "q": "Does NTT create a wrapped token?",
        "a": "No, the token is minted natively on each chain and burned on the source."
      },
      {
        "q": "Who controls NTT configuration?",
        "a": "The token project controls its NTT manager and peer settings."
      },
      {
        "q": "Is NTT a Wormhole guardian bridge?",
        "a": "It uses Wormhole messages for transport and verification, like other Wormhole-based transfers."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-legacy-spl-conversion",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I convert a legacy Wormhole-wrapped SPL token to its native version?",
    "shortQ": "A legacy Wormhole wrapped token on Solana can be converted to its native version through the Wormhole token bridge's attestation or swap path when the wrapped asset is backed by a native token on its origin chain; the bridge burns the wrapped token and mints or releases the native one. Many projects now use native Solana mints, so check whether your token has a migration path before swapping.",
    "title": "Convert Wormhole Wrapped SPL to Native | AutoCat",
    "desc": "A legacy Wormhole wrapped token on Solana can be converted to its native version through the Wormhole token bridge's attestation or swap path when the wrapped asset is backed by a native token on its…",
    "keywords": "crypto bridge wormhole legacy spl, bridge · cross-chain transfers, how do i convert a legacy wormhole-wrapped spl token to its native version",
    "lede": "Conversion uses the token bridge itself: the wrapped token is burned and the native asset is released or minted on Solana.",
    "short": [
      {
        "b": "In short.",
        "t": "A legacy Wormhole wrapped token on Solana can be converted to its native version through the Wormhole token bridge's attestation or swap path when the wrapped asset is backed by a native token on its origin chain; the bridge burns the wrapped token and mints or releases the native one."
      },
      {
        "b": "Usual trigger.",
        "t": "The token had no native version and the conversion was not possible."
      },
      {
        "b": "How to resolve it.",
        "t": "Get the wrapped mint address from the project's official documentation and compare with your token."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Conversion uses the token bridge itself: the wrapped token is burned and the native asset is released or minted on Solana."
        ],
        "code": {
          "lines": [
            "// legacy wrapped SPL mint (Wormhole)",
            "wormholeTokenBridge.createWrappedAccount / redeem",
            "// migration: burn wrapped -> claim native or use project migration tool"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token had no native version and the conversion was not possible.",
          "The user swapped in a DEX without checking the wrapped token's mint address.",
          "The wrapped balance was in an ATA on the wrong token program and the bridge could not see it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get the wrapped mint address from the project's official documentation and compare with your token.",
          "Use the project's migration or the Wormhole token bridge redeem path.",
          "Check the mint address on an explorer before buying a bridged token on a DEX."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I convert a legacy Wormhole-wrapped SPL token to its native version?",
        "a": "A legacy Wormhole wrapped token on Solana can be converted to its native version through the Wormhole token bridge's attestation or swap path when the wrapped asset is backed by a native token on its origin chain; the bridge burns the wrapped token and mints or releases the native one. Many projects now use native Solana mints, so check whether your token has a migration path before swapping."
      },
      {
        "q": "Is a Wormhole-wrapped token unsafe?",
        "a": "It is a normal SPL token backed by the Wormhole token bridge; its trust model is the guardians."
      },
      {
        "q": "Who can migrate it?",
        "a": "Usually anyone holding the wrapped token can burn it through the bridge migration."
      },
      {
        "q": "Why do projects stop using wrapped tokens?",
        "a": "Native mints remove the bridge wrapper and improve liquidity and clarity."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      },
      {
        "h": "/qa/crypto-bridge-liquidity-intent-order-filler.html",
        "t": "What is an intent-based bridge order and who is the filler?",
        "d": "With an intent bridge, you sign an order saying what you want on the destination chain and a minimum output; a solver or filler with its…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-solana-debridge-send",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I bridge SOL or an SPL token from Solana to another chain?",
    "shortQ": "Bridging from Solana means using a bridge that supports Solana, such as deBridge's DLN or Wormhole's token bridge, where you approve or delegate the SPL token to the bridge program on Solana and specify the destination chain, token and recipient. The source transaction locks, burns or settles the token, and a verifier or solver pays the destination side.",
    "title": "Bridge SOL from Solana to Another Chain | AutoCat",
    "desc": "Bridging from Solana means using a bridge that supports Solana, such as deBridge's DLN or Wormhole's token bridge, where you approve or delegate the SPL token to the bridge program on Solana and…",
    "keywords": "crypto bridge solana debridge send, bridge · cross-chain transfers, how do i bridge sol or an spl token from solana to another chain",
    "lede": "A Solana source transfer calls the bridge program with the token account, the destination chain and the recipient, and the destination side is settled by a verifier or solver.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Bridging from Solana means using a bridge that supports Solana, such as deBridge's DLN or Wormhole's token bridge, where you approve or delegate the SPL token to the bridge program on Solana and specify the destination chain, token and recipient."
      },
      {
        "b": "Common trigger.",
        "t": "The token was wrapped or unsupported by the bridge and had no route."
      },
      {
        "b": "What fixes it.",
        "t": "Confirm the token is supported on the chosen route and read the recipient address format for the destination."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "A Solana source transfer calls the bridge program with the token account, the destination chain and the recipient, and the destination side is settled by a verifier or solver."
        ],
        "code": {
          "lines": [
            "// deBridge on Solana",
            "approve SPL delegate -> dln.sendOrder(...)",
            "// Wormhole",
            "tokenBridge.transfer(...)  -> VAA -> redeem on destination"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token was wrapped or unsupported by the bridge and had no route.",
          "The destination recipient address was for the wrong chain format and the bridge rejected it.",
          "The source token account had a delegate already set and the approval failed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the token is supported on the chosen route and read the recipient address format for the destination.",
          "Approve the bridge program as SPL delegate only for the amount needed.",
          "Track the order or VAA on the bridge explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I bridge SOL or an SPL token from Solana to another chain?",
        "a": "Bridging from Solana means using a bridge that supports Solana, such as deBridge's DLN or Wormhole's token bridge, where you approve or delegate the SPL token to the bridge program on Solana and specify the destination chain, token and recipient. The source transaction locks, burns or settles the token, and a verifier or solver pays the destination side."
      },
      {
        "q": "Can I bridge native SOL?",
        "a": "Yes, most Solana bridges wrap it or handle it as a native asset option in their route."
      },
      {
        "q": "How long does it take?",
        "a": "Intent bridges can settle in seconds; lock-and-mint routes wait for the message."
      },
      {
        "q": "Do I need a destination gas token?",
        "a": "Intent bridges often cover it; some routes ask you to pay destination gas."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      },
      {
        "h": "/qa/crypto-bridge-wormhole-vaa-signed-unlock.html",
        "t": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "d": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-solana-allbridge-core-stablecoins",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What is Allbridge Core and how does it move stablecoins to Solana?",
    "shortQ": "Allbridge Core is a stablecoin bridge that lets you send USDC, USDT and similar assets between chains including Solana, using liquidity pools on each side rather than minting a wrapped token. It quotes a swap rate and a fee, and the destination receives the native stablecoin from the destination pool.",
    "title": "Allbridge Core: Stablecoin Bridge to Solana | AutoCat",
    "desc": "Allbridge Core is a stablecoin bridge that lets you send USDC, USDT and similar assets between chains including Solana, using liquidity pools on each side rather than minting a wrapped token.",
    "keywords": "crypto bridge solana allbridge core, bridge · cross-chain transfers, what is allbridge core and how does it move stablecoins to solana",
    "lede": "Allbridge Core routes stablecoins through pools so the token that arrives is the native asset of the destination chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Allbridge Core is a stablecoin bridge that lets you send USDC, USDT and similar assets between chains including Solana, using liquidity pools on each side rather than minting a wrapped token."
      },
      {
        "b": "Most common cause.",
        "t": "The destination pool did not have enough liquidity and the bridge paused that route."
      },
      {
        "b": "The fix.",
        "t": "Compare the quoted amount out with other bridge aggregators for the same route."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Allbridge Core routes stablecoins through pools so the token that arrives is the native asset of the destination chain."
        ],
        "code": {
          "lines": [
            "// bridge flow",
            "source token -> Allbridge pool -> destination native stablecoin",
            "// quote shows fee and amount out",
            "// check tx on the Allbridge explorer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The destination pool did not have enough liquidity and the bridge paused that route.",
          "The fee and swap spread made the amount out lower than the quote on an aggregator.",
          "The user expected a wrapped token and got the native stablecoin instead."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the quoted amount out with other bridge aggregators for the same route.",
          "Check route availability if the amount is large compared with pool liquidity.",
          "Confirm the destination token is the native stablecoin of that chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Allbridge Core and how does it move stablecoins to Solana?",
        "a": "Allbridge Core is a stablecoin bridge that lets you send USDC, USDT and similar assets between chains including Solana, using liquidity pools on each side rather than minting a wrapped token. It quotes a swap rate and a fee, and the destination receives the native stablecoin from the destination pool."
      },
      {
        "q": "Does it mint a wrapped token?",
        "a": "It pays out the native stablecoin from its destination pool instead of a wrapped token."
      },
      {
        "q": "Who provides the liquidity?",
        "a": "The protocol's liquidity pools on each chain and their providers."
      },
      {
        "q": "Is the fee a percentage?",
        "a": "The quote includes a pool fee and sometimes a spread, shown before you send."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-destination-message-out-of-gas.html",
        "t": "Why did my cross-chain message run out of gas on the destination chain?",
        "d": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas…"
      },
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
        "d": "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-jupiter-solana-cross-chain-route",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Which bridge does Jupiter use to route cross-chain swaps to Solana?",
    "shortQ": "Jupiter's cross-chain swaps route through its bridge partners, which have included deBridge and Wormhole, so the source chain swap, the bridge and the Solana swap happen in one flow from the user's view. The route chosen depends on token support and liquidity, and the quote shows the expected amount out after bridge fees and slippage.",
    "title": "Jupiter Cross-Chain Bridge Routes | AutoCat",
    "desc": "Jupiter's cross-chain swaps route through its bridge partners, which have included deBridge and Wormhole, so the source chain swap, the bridge and the Solana swap happen in one flow from the user's…",
    "keywords": "crypto bridge jupiter solana cross, bridge · cross-chain transfers, which bridge does jupiter use to route cross-chain swaps to solana",
    "lede": "Jupiter aggregates bridges as part of its swap routing, so a cross-chain trade is a source swap, a bridge transfer and a destination swap combined.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Jupiter's cross-chain swaps route through its bridge partners, which have included deBridge and Wormhole, so the source chain swap, the bridge and the Solana swap happen in one flow from the user's view."
      },
      {
        "b": "Why it happens.",
        "t": "The bridge partner did not support the destination token and the route was unavailable."
      },
      {
        "b": "What to do.",
        "t": "Review the route details and which bridge partner is used before confirming."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Jupiter aggregates bridges as part of its swap routing, so a cross-chain trade is a source swap, a bridge transfer and a destination swap combined."
        ],
        "code": {
          "lines": [
            "source swap -> bridge partner -> Solana swap",
            "// quote includes bridge fee, gas, slippage",
            "// recipient: your Solana wallet"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bridge partner did not support the destination token and the route was unavailable.",
          "The cross-chain swap failed midway at the bridge step and the source funds were refunded or stuck.",
          "The slippage on the Solana leg was too tight and the destination swap reverted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review the route details and which bridge partner is used before confirming.",
          "Allow reasonable slippage for the Solana leg on volatile pairs.",
          "Track the bridge step on the partner's explorer if the swap is slow."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which bridge does Jupiter use to route cross-chain swaps to Solana?",
        "a": "Jupiter's cross-chain swaps route through its bridge partners, which have included deBridge and Wormhole, so the source chain swap, the bridge and the Solana swap happen in one flow from the user's view. The route chosen depends on token support and liquidity, and the quote shows the expected amount out after bridge fees and slippage."
      },
      {
        "q": "Is a Jupiter cross-chain swap one transaction?",
        "a": "No, it involves a source transaction and bridge settlement before the destination swap."
      },
      {
        "q": "What if the destination swap fails?",
        "a": "The bridge leg may still land funds in your wallet depending on the route's fallback."
      },
      {
        "q": "Are bridge partners fixed?",
        "a": "The set of partners can change, and quotes show which one a route uses."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Why does a Stargate bridge transaction fail with “dst gas too low” or deploy/get stuck on the destination?",
        "d": "Stargate pays for the destination lzReceive call out of the destination gas option you set; too little gas makes the destination…"
      },
      {
        "h": "/qa/crypto-bridge-source-chain-confirmations.html",
        "t": "How many confirmations does a bridge wait for on the source chain before it releases funds?",
        "d": "Each bridge sets its own source-chain confirmation or finality rule: Wormhole Guardians wait for a consistency level that is usually…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-canonical-bridge-escrow-hold",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Where do my funds wait while an L2 deposit is being processed?",
    "shortQ": "For a canonical L2 deposit, the source bridge contract locks the funds in its escrow on L1 immediately and sends a message to the L2; the L2 then mints or releases the corresponding balance to your address. The funds are held by the bridge contract, not by a person, and the deposit is final once the L1 transaction is included.",
    "title": "L2 Deposit: Where Funds Wait | AutoCat",
    "desc": "For a canonical L2 deposit, the source bridge contract locks the funds in its escrow on L1 immediately and sends a message to the L2; the L2 then mints or releases the corresponding balance to your…",
    "keywords": "crypto bridge canonical bridge escrow, bridge · cross-chain transfers, where do my funds wait while an l2 deposit is being processed",
    "lede": "The canonical bridge is the custodian during the transfer: it holds the deposit in its L1 contract until the L2 executes the message.",
    "short": [
      {
        "b": "In short.",
        "t": "For a canonical L2 deposit, the source bridge contract locks the funds in its escrow on L1 immediately and sends a message to the L2; the L2 then mints or releases the corresponding balance to your address."
      },
      {
        "b": "Usual trigger.",
        "t": "The user looked for the funds in a personal escrow and could not find a record."
      },
      {
        "b": "How to resolve it.",
        "t": "Wait for the L1 deposit transaction to be included to be sure the funds are in escrow."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The canonical bridge is the custodian during the transfer: it holds the deposit in its L1 contract until the L2 executes the message."
        ],
        "code": {
          "lines": [
            "L1: bridge.depositTransaction(...) / depositERC20(...)",
            "funds -> bridge escrow on L1",
            "message -> L2 -> mint to recipient",
            "// deposit is final on L1 inclusion"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user looked for the funds in a personal escrow and could not find a record.",
          "The L1 transaction was pending and the user assumed the bridge held the funds already.",
          "The deposit went to the wrong L2 bridge contract and was not recoverable by the standard path."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for the L1 deposit transaction to be included to be sure the funds are in escrow.",
          "Track the deposit message on the L2 side to see when the recipient balance updates.",
          "Verify the bridge contract address of the L2 chain before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do my funds wait while an L2 deposit is being processed?",
        "a": "For a canonical L2 deposit, the source bridge contract locks the funds in its escrow on L1 immediately and sends a message to the L2; the L2 then mints or releases the corresponding balance to your address. The funds are held by the bridge contract, not by a person, and the deposit is final once the L1 transaction is included."
      },
      {
        "q": "Can the bridge contract take the funds?",
        "a": "The canonical bridge code only releases funds per the message rules; it is a programmable escrow."
      },
      {
        "q": "Is a deposit reversible?",
        "a": "No, the message will be executed on the L2 or fail and be refundable in some designs."
      },
      {
        "q": "Who controls the bridge contract?",
        "a": "The L2's canonical bridge is governed by the chain's protocol, not a company."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-wormhole-vaa-redeem-not-found.html",
        "t": "Why does Wormhole say the VAA is not found or already redeemed?",
        "d": "A Wormhole transfer is redeemed with a VAA signed by the guardians; the VAA exists only after they observe the source chain, and each VAA…"
      },
      {
        "h": "/qa/crypto-bridge-chainlink-ccip-lane-token-pool.html",
        "t": "What is a Chainlink CCIP lane and token pool, and how does a cross-chain token transfer work?",
        "d": "In CCIP a lane is a pair of supported chains with a configured message path, and a token pool is the contract on each chain that locks or…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-l2-faucet-testnet-usdc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I get testnet USDC on an L2 for testing?",
    "shortQ": "Testnet USDC on an L2 usually comes from the chain's official faucet or Circle's testnet USDC faucet, and you can bridge testnet USDC from Sepolia through the L2's testnet bridge. Keep the faucet's contract address and confirm the token is the testnet mint, because public testnet tokens have no value and are separate from mainnet USDC.",
    "title": "Get Testnet USDC on an L2 | AutoCat",
    "desc": "Testnet USDC on an L2 usually comes from the chain's official faucet or Circle's testnet USDC faucet, and you can bridge testnet USDC from Sepolia through the L2's testnet bridge.",
    "keywords": "crypto bridge l2 faucet testnet, bridge · cross-chain transfers, how do i get testnet usdc on an l2 for testing",
    "lede": "Testnet tokens are minted by a faucet and are specific to the test network and its bridge, not the same contract as mainnet USDC.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Testnet USDC on an L2 usually comes from the chain's official faucet or Circle's testnet USDC faucet, and you can bridge testnet USDC from Sepolia through the L2's testnet bridge."
      },
      {
        "b": "Common trigger.",
        "t": "The user added mainnet USDC to a testnet wallet and saw no balance."
      },
      {
        "b": "What fixes it.",
        "t": "Import the token by its testnet contract address on the L2 explorer."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Testnet tokens are minted by a faucet and are specific to the test network and its bridge, not the same contract as mainnet USDC."
        ],
        "code": {
          "lines": [
            "// Circle testnet faucet: testnet USDC to an EOA on the test chain",
            "// L2 testnet bridge: Sepolia USDC -> L2 testnet USDC",
            "// verify token address is the testnet mint"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user added mainnet USDC to a testnet wallet and saw no balance.",
          "The faucet required a mainnet balance check and limited the daily amount.",
          "The testnet bridge had a faucet cap per address and the amount was reduced."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Import the token by its testnet contract address on the L2 explorer.",
          "Use the official faucet and bridge for that testnet.",
          "Keep a note of faucet cooldowns per address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get testnet USDC on an L2 for testing?",
        "a": "Testnet USDC on an L2 usually comes from the chain's official faucet or Circle's testnet USDC faucet, and you can bridge testnet USDC from Sepolia through the L2's testnet bridge. Keep the faucet's contract address and confirm the token is the testnet mint, because public testnet tokens have no value and are separate from mainnet USDC."
      },
      {
        "q": "Is testnet USDC worth anything?",
        "a": "No, testnet USDC exists only for testing and has no value at all."
      },
      {
        "q": "Can I get it by bridging from Sepolia?",
        "a": "Yes, if the L2 testnet has a USDC bridge from its L1 testnet."
      },
      {
        "q": "Why does my balance show zero?",
        "a": "The token contract address for testnet differs from mainnet; add the right token."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-chainlink-ccip-lane-token-pool.html",
        "t": "What is a Chainlink CCIP lane and token pool, and how does a cross-chain token transfer work?",
        "d": "In CCIP a lane is a pair of supported chains with a configured message path, and a token pool is the contract on each chain that locks or…"
      },
      {
        "h": "/qa/crypto-bridge-debridge-dln-secret-reveal.html",
        "t": "How does deBridge DLN's secret and order cancellation work?",
        "d": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-stablecoin-slippage-amount-out",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why did I receive less stablecoin after bridging than I sent?",
    "shortQ": "The difference is the bridge fee, destination gas and any swap spread on the route, all taken from the amount you send, and the quote before you confirm shows the expected amount out. Stablecoin-to-stablecoin routes with a pool may also apply a small price difference if the pool is imbalanced.",
    "title": "Bridging Stablecoins: Why the Amount Is Less | AutoCat",
    "desc": "The difference is the bridge fee, destination gas and any swap spread on the route, all taken from the amount you send, and the quote before you confirm shows the expected amount out.",
    "keywords": "crypto bridge stablecoin slippage amount, bridge · cross-chain transfers, why did i receive less stablecoin after bridging than i sent",
    "lede": "Bridging is not free: fees and spread are deducted from the amount in, and the quoted amount out is what you should receive.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The difference is the bridge fee, destination gas and any swap spread on the route, all taken from the amount you send, and the quote before you confirm shows the expected amount out."
      },
      {
        "b": "Most common cause.",
        "t": "The user compared the sent amount with the received amount and did not subtract the fee."
      },
      {
        "b": "The fix.",
        "t": "Read the quoted amount out and fee before confirming the transfer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bridging is not free: fees and spread are deducted from the amount in, and the quoted amount out is what you should receive."
        ],
        "code": {
          "lines": [
            "amountOut = amountIn - bridgeFee - destinationGas - swapSpread",
            "// check quote breakdown before confirming",
            "// compare routes on an aggregator"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared the sent amount with the received amount and did not subtract the fee.",
          "The route used a pool with a price imbalance and the spread was larger than expected.",
          "The quote was accepted with a wide slippage setting and the fill was worse than the expected amount."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the quoted amount out and fee before confirming the transfer.",
          "For large amounts compare several routes or split the transfer.",
          "Use routes that pay out the native stablecoin to avoid a wrapped-token step."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did I receive less stablecoin after bridging than I sent?",
        "a": "The difference is the bridge fee, destination gas and any swap spread on the route, all taken from the amount you send, and the quote before you confirm shows the expected amount out. Stablecoin-to-stablecoin routes with a pool may also apply a small price difference if the pool is imbalanced."
      },
      {
        "q": "Is the fee always the same?",
        "a": "No, the fee varies by route, chain and the liquidity of the pool used."
      },
      {
        "q": "Does the destination gas come out of my amount?",
        "a": "On routes that deduct the fee from the transfer, yes, it comes out of the amount you send."
      },
      {
        "q": "Can I get the fee back?",
        "a": "The bridge fee is paid for the service and is not refunded once the transfer settles."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-check-bridge-liquidity-tvl",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I check a bridge's liquidity or TVL before using it?",
    "shortQ": "Look at the bridge's TVL on a tracker like DefiLlama, the liquidity on the destination pool in the bridge's own explorer, and how long it has been live and audited. A high TVL does not prove safety, but a bridge that shows no liquidity for your route may simply be unable to pay out, and a thin pool usually means a higher spread.",
    "title": "Check a Bridge's Liquidity and TVL | AutoCat",
    "desc": "Look at the bridge's TVL on a tracker like DefiLlama, the liquidity on the destination pool in the bridge's own explorer, and how long it has been live and audited.",
    "keywords": "crypto bridge check bridge liquidity, bridge · cross-chain transfers, how do i check a bridge's liquidity or tvl before using it",
    "lede": "TVL and destination pool balances show whether a bridge can fill your transfer and how established it is.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Look at the bridge's TVL on a tracker like DefiLlama, the liquidity on the destination pool in the bridge's own explorer, and how long it has been live and audited."
      },
      {
        "b": "Why it happens.",
        "t": "The user chose a bridge by a banner ad and the destination pool was nearly empty."
      },
      {
        "b": "What to do.",
        "t": "Check TVL and the destination route liquidity, not only the total."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "TVL and destination pool balances show whether a bridge can fill your transfer and how established it is."
        ],
        "code": {
          "lines": [
            "// checks",
            "1. DefiLlama bridge TVL and history",
            "2. bridge explorer destination pool liquidity",
            "3. audits and incident history"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user chose a bridge by a banner ad and the destination pool was nearly empty.",
          "A bridge with high TVL still failed the route because liquidity was on other chains.",
          "The bridge had been exploited months earlier and the user did not check its history."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check TVL and the destination route liquidity, not only the total.",
          "Look at the bridge's history for past incidents or pauses.",
          "Prefer established bridges for large amounts and test with a small transfer first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check a bridge's liquidity or TVL before using it?",
        "a": "Look at the bridge's TVL on a tracker like DefiLlama, the liquidity on the destination pool in the bridge's own explorer, and how long it has been live and audited. A high TVL does not prove safety, but a bridge that shows no liquidity for your route may simply be unable to pay out, and a thin pool usually means a higher spread."
      },
      {
        "q": "Is TVL a safety guarantee?",
        "a": "No, it shows size and liquidity, not the security of the contracts."
      },
      {
        "q": "Does TVL include wrapped assets?",
        "a": "It can, and some trackers distinguish bridged TVL from native deposits."
      },
      {
        "q": "Where do I see route liquidity?",
        "a": "In the bridge's own explorer or quote API for the specific token and chain."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-canonical-vs-third-party-token.html",
        "t": "Is a canonically bridged token the same as a third-party bridged token?",
        "d": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain;…"
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-aggregator-fee-comparison",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do bridge aggregators compare fees across routes?",
    "shortQ": "Aggregators such as Jumper or Bungee quote several bridges for the same transfer and show the amount you would receive after each route's fees, gas and slippage, then let you pick one. The comparison is only as good as the quotes' freshness, so estimates can change between the quote and the transaction, especially on volatile destination gas.",
    "title": "Bridge Aggregators: Fee Comparison | AutoCat",
    "desc": "Aggregators such as Jumper or Bungee quote several bridges for the same transfer and show the amount you would receive after each route's fees, gas and slippage, then let you pick one.",
    "keywords": "crypto bridge aggregator fee comparison, bridge · cross-chain transfers, how do bridge aggregators compare fees across routes",
    "lede": "An aggregator queries many bridges and ranks the routes by amount out, speed and steps for the same source and destination.",
    "short": [
      {
        "b": "In short.",
        "t": "Aggregators such as Jumper or Bungee quote several bridges for the same transfer and show the amount you would receive after each route's fees, gas and slippage, then let you pick one."
      },
      {
        "b": "Usual trigger.",
        "t": "The quote showed one amount and by the time the user signed it had changed."
      },
      {
        "b": "How to resolve it.",
        "t": "Refresh the quote right before signing and re-check the amount out."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "An aggregator queries many bridges and ranks the routes by amount out, speed and steps for the same source and destination."
        ],
        "code": {
          "lines": [
            "source + token + amount -> aggregator -> list of routes",
            "route: { bridge, amountOut, eta, steps, fee }",
            "// refresh quote before sending; estimates go stale"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quote showed one amount and by the time the user signed it had changed.",
          "The cheapest route had three steps and one of them failed midway.",
          "The aggregator did not support a less common token and only showed a wrapped route."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Refresh the quote right before signing and re-check the amount out.",
          "Weigh the number of steps against the fee: fewer steps mean fewer failure points.",
          "Compare the selected route's actual settlement on the bridge explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do bridge aggregators compare fees across routes?",
        "a": "Aggregators such as Jumper or Bungee quote several bridges for the same transfer and show the amount you would receive after each route's fees, gas and slippage, then let you pick one. The comparison is only as good as the quotes' freshness, so estimates can change between the quote and the transaction, especially on volatile destination gas."
      },
      {
        "q": "Is the cheapest route always best?",
        "a": "A route with more steps or less liquidity can fail or take much longer."
      },
      {
        "q": "Do aggregators add a fee?",
        "a": "Some take a small fee on top of the bridge's own fee, shown in the route."
      },
      {
        "q": "Why does the route change?",
        "a": "Liquidity, gas prices and bridge availability change between quotes."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        "t": "Why is my LayerZero transfer stuck as Inflight on LayerZero Scan?",
        "d": "LayerZero delivers a message only after DVNs verify the source transaction and an executor runs lzReceive on the destination; Inflight…"
      },
      {
        "h": "/qa/crypto-bridge-slippage-tolerance-cross-chain-swap.html",
        "t": "How should I set slippage tolerance on a cross-chain bridge swap?",
        "d": "A bridge swap executes at the destination in a DEX pool or liquidity pool, so the quote includes a slippage tolerance; set it tight for…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-axelar-execute-failed-message",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I execute a failed Axelar cross-chain message?",
    "shortQ": "An Axelar message that was approved but whose destination call failed remains in the Axelar Gas Service or the destination gateway as an executable payload; you or anyone can call execute with the command id and payload, paying extra gas if the original gas was not enough. The Axelarscan message page shows the approved status and lets you add gas and execute.",
    "title": "Axelar: Execute a Failed Cross-Chain Message | AutoCat",
    "desc": "An Axelar message that was approved but whose destination call failed remains in the Axelar Gas Service or the destination gateway as an executable payload; you or anyone can call execute with the…",
    "keywords": "crypto bridge axelar execute failed, bridge · cross-chain transfers, how do i execute a failed axelar cross-chain message",
    "lede": "Axelar messages move through the gateway with a command id, and a failed destination call can be retried by executing the stored command with more gas.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An Axelar message that was approved but whose destination call failed remains in the Axelar Gas Service or the destination gateway as an executable payload; you or anyone can call execute with the command id and payload, paying extra gas if the original gas was not enough."
      },
      {
        "b": "Common trigger.",
        "t": "The destination call failed out of gas and the message stayed approved but not executed."
      },
      {
        "b": "What fixes it.",
        "t": "Find the message on Axelarscan and check whether it is approved or executed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Axelar messages move through the gateway with a command id, and a failed destination call can be retried by executing the stored command with more gas."
        ],
        "code": {
          "lines": [
            "// Axelar gateway",
            "execute(commandId, payload)",
            "// add gas first via the Gas Service if needed",
            "// status: axelarscan message page -> approved / executed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The destination call failed out of gas and the message stayed approved but not executed.",
          "The execute was called with a different command id than the approved one.",
          "The gas service contract on the destination had no funds to pay the relayer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Find the message on Axelarscan and check whether it is approved or executed.",
          "Add gas to the message through the Gas Service or call execute directly with enough gas.",
          "Verify the command id and payload match what the gateway approved."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I execute a failed Axelar cross-chain message?",
        "a": "An Axelar message that was approved but whose destination call failed remains in the Axelar Gas Service or the destination gateway as an executable payload; you or anyone can call execute with the command id and payload, paying extra gas if the original gas was not enough. The Axelarscan message page shows the approved status and lets you add gas and execute."
      },
      {
        "q": "Can I add gas after sending?",
        "a": "Yes, the Gas Service allows adding gas to a message on the destination chain."
      },
      {
        "q": "Who can execute it?",
        "a": "Anyone can execute the approved command on the destination gateway."
      },
      {
        "q": "Is the original message lost if it fails?",
        "a": "No, the approved command stays until it is executed or expires per the gateway rules."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-chainlink-ccip-lane-token-pool.html",
        "t": "What is a Chainlink CCIP lane and token pool, and how does a cross-chain token transfer work?",
        "d": "In CCIP a lane is a pair of supported chains with a configured message path, and a token pool is the contract on each chain that locks or…"
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-ccip-destination-gas-estimate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I estimate destination gas for a CCIP message?",
    "shortQ": "CCIP fees include the destination gas limit in extraArgs, so estimate the gas your receiver will use on the destination with a simulation or testnet run and add a margin. The OffRamp forwards exactly the gas limit you set, and if the receiver needs more it reverts out of gas, so a slightly generous limit is safer than a tight one.",
    "title": "CCIP Destination Gas Estimation | AutoCat",
    "desc": "CCIP fees include the destination gas limit in extraArgs, so estimate the gas your receiver will use on the destination with a simulation or testnet run and add a margin.",
    "keywords": "crypto bridge ccip destination gas, bridge · cross-chain transfers, how do i estimate destination gas for a ccip message",
    "lede": "The gas limit in extraArgs caps the destination call, and the CCIP fee grows with it, so estimation balances cost against failure risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CCIP fees include the destination gas limit in extraArgs, so estimate the gas your receiver will use on the destination with a simulation or testnet run and add a margin."
      },
      {
        "b": "Most common cause.",
        "t": "The receiver contract wrote storage on the destination and the tight gas limit was not enough."
      },
      {
        "b": "The fix.",
        "t": "Simulate the receiver call on a fork to estimate the destination gas."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The gas limit in extraArgs caps the destination call, and the CCIP fee grows with it, so estimation balances cost against failure risk."
        ],
        "code": {
          "lines": [
            "// receiver on destination needs N gas",
            "gasLimit = estimate + margin (e.g. +30%)",
            "// URI fee = f(destination chain, gasLimit, data length)",
            "// too low -> destination execution reverts OOG"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The receiver contract wrote storage on the destination and the tight gas limit was not enough.",
          "The gas limit was copied from a v1 example and the v2 receiver used more.",
          "The fee was quoted before changing the gas limit and did not match the sent message."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Simulate the receiver call on a fork to estimate the destination gas.",
          "Add a margin to the estimated gas limit before quoting the fee.",
          "Re-quote the CCIP fee after changing extraArgs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate destination gas for a CCIP message?",
        "a": "CCIP fees include the destination gas limit in extraArgs, so estimate the gas your receiver will use on the destination with a simulation or testnet run and add a margin. The OffRamp forwards exactly the gas limit you set, and if the receiver needs more it reverts out of gas, so a slightly generous limit is safer than a tight one."
      },
      {
        "q": "Does a higher gas limit cost more?",
        "a": "Yes, CCIP charges for destination gas based on the limit you set."
      },
      {
        "q": "Is unused destination gas refunded?",
        "a": "CCIP does not refund unused destination gas, so keep the limit reasonable."
      },
      {
        "q": "What happens if the limit is too low?",
        "a": "The destination execution reverts and the message can often be manually executed with more gas."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-nonce.html",
        "t": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
        "d": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source…"
      },
      {
        "h": "/qa/crypto-bridge-wormhole-vaa-signed-unlock.html",
        "t": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "d": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-destination-gas-paid-by-relayer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do bridges pay destination gas when the user has no native token there?",
    "shortQ": "Some bridges bundle destination gas into the transfer fee so a relayer on the destination submits the claim and pays the gas, and the user receives the token without holding the destination's native coin. This is common on intent bridges and on routes with sponsored claims, while canonical bridges typically expect you to have destination gas for the claim.",
    "title": "Destination Gas Without Native Token | AutoCat",
    "desc": "Some bridges bundle destination gas into the transfer fee so a relayer on the destination submits the claim and pays the gas, and the user receives the token without holding the destination's native…",
    "keywords": "crypto bridge destination gas paid, bridge · cross-chain transfers, how do bridges pay destination gas when the user has no native token there",
    "lede": "A relayer can submit the destination transaction on your behalf if the route includes a destination gas fee in the quote.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Some bridges bundle destination gas into the transfer fee so a relayer on the destination submits the claim and pays the gas, and the user receives the token without holding the destination's native coin."
      },
      {
        "b": "Why it happens.",
        "t": "The canonical withdrawal claim failed because the destination address had no ETH for gas."
      },
      {
        "b": "What to do.",
        "t": "Choose a route that includes destination gas if you have no native token on the destination."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "A relayer can submit the destination transaction on your behalf if the route includes a destination gas fee in the quote."
        ],
        "code": {
          "lines": [
            "// quote fields",
            "amountIn, bridgeFee, destinationGasFee, amountOut",
            "// relayer submits claim -> you receive token, no destination ETH needed",
            "// canonical: you need destination ETH to claim"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The canonical withdrawal claim failed because the destination address had no ETH for gas.",
          "The bridge included destination gas in the fee and the user compared it with a route without it.",
          "The relayer skipped the claim and the user had to claim manually without destination gas."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose a route that includes destination gas if you have no native token on the destination.",
          "For canonical claims, send a little destination gas to the receiving address first.",
          "Read the quote breakdown to see what destination gas is included."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do bridges pay destination gas when the user has no native token there?",
        "a": "Some bridges bundle destination gas into the transfer fee so a relayer on the destination submits the claim and pays the gas, and the user receives the token without holding the destination's native coin. This is common on intent bridges and on routes with sponsored claims, while canonical bridges typically expect you to have destination gas for the claim."
      },
      {
        "q": "Does the relayer need a fee?",
        "a": "Yes, the destination gas and relayer fee are included in what you pay."
      },
      {
        "q": "Can I claim a canonical withdrawal without ETH?",
        "a": "No, the claim transaction on L1 or the destination chain needs gas."
      },
      {
        "q": "Is destination gas cheaper if I claim myself?",
        "a": "It can be cheaper, because claiming yourself avoids paying the relayer's fee."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-approval-revoke-after-bridge.html",
        "t": "Do I need to revoke token approvals after using a bridge?",
        "d": "Bridging an ERC-20 usually requires approving the bridge's router contract to spend your tokens. That approval stays after the transfer…"
      },
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Why does a Stargate bridge transaction fail with “dst gas too low” or deploy/get stuck on the destination?",
        "d": "Stargate pays for the destination lzReceive call out of the destination gas option you set; too little gas makes the destination…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-unused-destination-gas-refund",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What happens to unused destination gas on a bridge transfer?",
    "shortQ": "Whether unused destination gas is refunded depends on the bridge: CCIP and some messaging protocols do not refund destination gas not used, while gas-drop models refund the remaining native value to the recipient when the call finishes with leftover gas. Check the protocol's docs before setting a large destination gas limit, since an unused limit is a sunk cost on some routes.",
    "title": "Unused Destination Gas on Bridges | AutoCat",
    "desc": "Whether unused destination gas is refunded depends on the bridge: CCIP and some messaging protocols do not refund destination gas not used, while gas-drop models refund the remaining native value to…",
    "keywords": "crypto bridge unused destination gas, bridge · cross-chain transfers, what happens to unused destination gas on a bridge transfer",
    "lede": "Destination gas is prepaid at quote time, and each protocol has its own rule for returning what the destination call did not consume.",
    "short": [
      {
        "b": "In short.",
        "t": "Whether unused destination gas is refunded depends on the bridge: CCIP and some messaging protocols do not refund destination gas not used, while gas-drop models refund the remaining native value to the recipient when the call finishes with leftover gas."
      },
      {
        "b": "Usual trigger.",
        "t": "The user set a huge destination gas limit and the fee was much higher than needed with no refund."
      },
      {
        "b": "How to resolve it.",
        "t": "Set the destination gas limit from a real estimate with a small margin."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Destination gas is prepaid at quote time, and each protocol has its own rule for returning what the destination call did not consume."
        ],
        "code": {
          "lines": [
            "// prepaid destination gasLimit in fee",
            "// protocol A: no refund of unused gas",
            "// protocol B: leftover native value refunded to receiver",
            "// set the limit from estimate + small margin"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user set a huge destination gas limit and the fee was much higher than needed with no refund.",
          "A gas-drop route refunded the remaining value to a receiver contract that could not accept it.",
          "The gas limit was set from a testnet estimate that does not match mainnet costs."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set the destination gas limit from a real estimate with a small margin.",
          "Check whether the protocol refunds unused destination gas before setting a large limit.",
          "For gas-drop routes make sure the receiver can accept the refunded native value."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to unused destination gas on a bridge transfer?",
        "a": "Whether unused destination gas is refunded depends on the bridge: CCIP and some messaging protocols do not refund destination gas not used, while gas-drop models refund the remaining native value to the recipient when the call finishes with leftover gas. Check the protocol's docs before setting a large destination gas limit, since an unused limit is a sunk cost on some routes."
      },
      {
        "q": "Does CCIP refund unused gas?",
        "a": "No, CCIP does not refund destination gas that the receiver call did not use."
      },
      {
        "q": "Can a receiver refuse a gas refund?",
        "a": "If the receiver contract rejects native value, the leftover value may be lost or stay in the bridge."
      },
      {
        "q": "Is destination gas refundable if the message fails?",
        "a": "Retry rules differ by protocol; some let you execute again with stored gas."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-ccip-execute-revert-recovery.html",
        "t": "What happens when a Chainlink CCIP message reverts on the destination chain?",
        "d": "A CCIP message is committed and executed by the destination's router; the execution runs the receiver's ccipReceive with the token…"
      },
      {
        "h": "/qa/crypto-bridge-wormhole-guardian-vaa-quorum.html",
        "t": "How do Wormhole's Guardians sign a VAA, and how many signatures does a transfer need?",
        "d": "Wormhole has a set of 19 Guardian nodes that observe the source chain and each sign a Verified Action Approval; when 13 of the 19…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-approve-plus-bridge-two-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why does bridging need an approval transaction and then the bridge transaction?",
    "shortQ": "An ERC-20 token can only be moved by its own contract, so the bridge contract needs an allowance from you before it can pull the tokens, which is the approve transaction. The bridge transaction then calls transferFrom and locks or burns the tokens, and the two are separate because the bridge cannot set your allowance for you.",
    "title": "Why Bridging Needs approve Plus Bridge | AutoCat",
    "desc": "An ERC-20 token can only be moved by its own contract, so the bridge contract needs an allowance from you before it can pull the tokens, which is the approve transaction.",
    "keywords": "crypto bridge approve plus bridge, bridge · cross-chain transfers, why does bridging need an approval transaction and then the bridge transaction",
    "lede": "The bridge contract is a spender like any DEX router, so the ERC-20 allowance is a prerequisite to pulling the tokens.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An ERC-20 token can only be moved by its own contract, so the bridge contract needs an allowance from you before it can pull the tokens, which is the approve transaction."
      },
      {
        "b": "Common trigger.",
        "t": "The bridge transaction was sent without an allowance and reverted on transferFrom."
      },
      {
        "b": "What fixes it.",
        "t": "Approve the bridge contract for the exact amount before calling the bridge."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The bridge contract is a spender like any DEX router, so the ERC-20 allowance is a prerequisite to pulling the tokens."
        ],
        "code": {
          "lines": [
            "1. token.approve(bridge, amount)",
            "2. bridge.deposit(token, amount, destination, recipient)",
            "// some bridges combine via permit signature where supported"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bridge transaction was sent without an allowance and reverted on transferFrom.",
          "The approval was given to the wrong bridge contract address.",
          "The approval amount was smaller than the bridge amount and the call failed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve the bridge contract for the exact amount before calling the bridge.",
          "Verify the bridge contract address from the official app.",
          "Use permit-based routes where the bridge supports a signature instead of a separate approval."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does bridging need an approval transaction and then the bridge transaction?",
        "a": "An ERC-20 token can only be moved by its own contract, so the bridge contract needs an allowance from you before it can pull the tokens, which is the approve transaction. The bridge transaction then calls transferFrom and locks or burns the tokens, and the two are separate because the bridge cannot set your allowance for you."
      },
      {
        "q": "Can the approval and bridge be one transaction?",
        "a": "Only if the bridge supports permit or the wallet batches them; otherwise they are two."
      },
      {
        "q": "Does the approval cost gas?",
        "a": "Yes, it is an ERC-20 approve transaction with its own gas cost."
      },
      {
        "q": "Should I approve unlimited?",
        "a": "Exact amounts are safer; unlimited is common but stays as a risk if the bridge is compromised."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Why is my Across bridge transfer taking longer than the usual few seconds?",
        "d": "Across relayers front the destination funds and are repaid later; a transfer waits when no relayer has inventory for the route, the amount…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-explorer-pending-after-burn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why does the bridge explorer show pending after my funds already left?",
    "shortQ": "After the source transaction is confirmed the funds have left your wallet, but the bridge explorer stays pending until the message is verified on the destination and the destination transaction is confirmed. The pending status covers the verification or solver fill window, so a pending status after the burn does not mean the funds are stuck; check for the destination transaction or the relayer fill.",
    "title": "Bridge Explorer Pending: Why After Burn | AutoCat",
    "desc": "After the source transaction is confirmed the funds have left your wallet, but the bridge explorer stays pending until the message is verified on the destination and the destination transaction is…",
    "keywords": "crypto bridge explorer pending after, bridge · cross-chain transfers, why does the bridge explorer show pending after my funds already left",
    "lede": "The burn on the source is only the first leg; the explorer tracks the whole route until the destination payout is confirmed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After the source transaction is confirmed the funds have left your wallet, but the bridge explorer stays pending until the message is verified on the destination and the destination transaction is confirmed."
      },
      {
        "b": "Most common cause.",
        "t": "The user saw the source transaction confirmed and stopped checking the destination."
      },
      {
        "b": "The fix.",
        "t": "Look for the destination transaction hash or the solver fill, not only the source burn."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The burn on the source is only the first leg; the explorer tracks the whole route until the destination payout is confirmed."
        ],
        "code": {
          "lines": [
            "statuses: pending -> in flight -> filled / executed",
            "// source tx confirmed != destination paid",
            "// check: source tx, VAA or message id, destination tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user saw the source transaction confirmed and stopped checking the destination.",
          "The message was verified but the destination transaction was still waiting in the mempool.",
          "The explorer was lagging and the destination payout was already done on chain."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look for the destination transaction hash or the solver fill, not only the source burn.",
          "Check the destination wallet or contract balance directly on an explorer.",
          "Wait for the route's typical finality window before assuming a problem."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the bridge explorer show pending after my funds already left?",
        "a": "After the source transaction is confirmed the funds have left your wallet, but the bridge explorer stays pending until the message is verified on the destination and the destination transaction is confirmed. The pending status covers the verification or solver fill window, so a pending status after the burn does not mean the funds are stuck; check for the destination transaction or the relayer fill."
      },
      {
        "q": "Are my funds lost while it is pending?",
        "a": "No, they are locked or burned on the source and the message is in verification or waiting for a fill."
      },
      {
        "q": "How long can pending last?",
        "a": "From seconds on intent bridges to several minutes or hours on canonical routes during congestion."
      },
      {
        "q": "What if it stays pending for a day?",
        "a": "Contact the bridge support with the source tx and message id."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-eta-changes-congestion",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why is a bridge's ETA often inaccurate during congestion?",
    "shortQ": "Bridge ETAs are based on typical finality and relayer times, but destination gas spikes, source chain congestion or a queue of messages can make the actual wait much longer. The estimate also often ignores the time for a large withdrawal's proof to be posted, so treat the ETA as a best case rather than a promise.",
    "title": "Bridge ETA Inaccuracy During Congestion | AutoCat",
    "desc": "Bridge ETAs are based on typical finality and relayer times, but destination gas spikes, source chain congestion or a queue of messages can make the actual wait much longer.",
    "keywords": "crypto bridge eta changes congestion, bridge · cross-chain transfers, why is a bridge's eta often inaccurate during congestion",
    "lede": "An ETA is a normal-case estimate of finality and relayer speed, and both depend on network conditions that change after you send.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Bridge ETAs are based on typical finality and relayer times, but destination gas spikes, source chain congestion or a queue of messages can make the actual wait much longer."
      },
      {
        "b": "Why it happens.",
        "t": "The bridge quoted five minutes and a congested destination block delayed it by an hour."
      },
      {
        "b": "What to do.",
        "t": "Treat the ETA as a best case and check the explorer for real status."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "An ETA is a normal-case estimate of finality and relayer speed, and both depend on network conditions that change after you send."
        ],
        "code": {
          "lines": [
            "// ETA factors",
            "source finality + message verification + destination inclusion",
            "// congestion raises destination gas and queue depth",
            "// large canonical withdrawals wait for proof posting"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bridge quoted five minutes and a congested destination block delayed it by an hour.",
          "The relayer network was busy with many transfers and fills queued.",
          "The message verification waited for a validator set update or a proof posting."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat the ETA as a best case and check the explorer for real status.",
          "Use routes with fast finality or intent-based solvers when time matters.",
          "Avoid bridging large amounts during known network congestion."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is a bridge's ETA often inaccurate during congestion?",
        "a": "Bridge ETAs are based on typical finality and relayer times, but destination gas spikes, source chain congestion or a queue of messages can make the actual wait much longer. The estimate also often ignores the time for a large withdrawal's proof to be posted, so treat the ETA as a best case rather than a promise."
      },
      {
        "q": "Does a higher fee make it faster?",
        "a": "Sometimes on routes with priority lanes, but finality and destination congestion still apply."
      },
      {
        "q": "Is there a guaranteed time?",
        "a": "No bridge can guarantee a time while the destination chain's blocks and gas are outside its control."
      },
      {
        "q": "Why does my route show a long ETA?",
        "a": "It may be a canonical withdrawal that waits for proof or a challenge period."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-route-paused-direction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why has a bridge paused transfers in one direction?",
    "shortQ": "A bridge may pause a route when destination liquidity is depleted, when a security incident is being investigated, or when the chain it connects to has halted or is upgrading. Pauses can be one-directional because the constraint, such as liquidity or a verifier issue, only affects that direction.",
    "title": "Bridge Route Paused in One Direction | AutoCat",
    "desc": "A bridge may pause a route when destination liquidity is depleted, when a security incident is being investigated, or when the chain it connects to has halted or is upgrading.",
    "keywords": "crypto bridge route paused direction, bridge · cross-chain transfers, why has a bridge paused transfers in one direction",
    "lede": "Bridge routes are paused by liquidity limits, security controls or chain halts, and a pause can apply to a single direction.",
    "short": [
      {
        "b": "In short.",
        "t": "A bridge may pause a route when destination liquidity is depleted, when a security incident is being investigated, or when the chain it connects to has halted or is upgrading."
      },
      {
        "b": "Usual trigger.",
        "t": "The destination pool was empty and the bridge paused inflows of that token."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the bridge's status page and the destination chain's status before retrying."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Bridge routes are paused by liquidity limits, security controls or chain halts, and a pause can apply to a single direction."
        ],
        "code": {
          "lines": [
            "// pause reasons",
            "1. destination pool empty / rebalancing",
            "2. security pause on one bridge contract",
            "3. chain halt or upgrade",
            "// check bridge status page and chain status"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The destination pool was empty and the bridge paused inflows of that token.",
          "A security incident on another chain paused a shared bridge contract.",
          "The source chain was upgrading and its bridge was paused temporarily."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the bridge's status page and the destination chain's status before retrying.",
          "Use an alternative route if the paused direction is the only one you need.",
          "Do not send funds to a paused route on purpose; create a plan to recover them if you do."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why has a bridge paused transfers in one direction?",
        "a": "A bridge may pause a route when destination liquidity is depleted, when a security incident is being investigated, or when the chain it connects to has halted or is upgrading. Pauses can be one-directional because the constraint, such as liquidity or a verifier issue, only affects that direction."
      },
      {
        "q": "Will the route reopen?",
        "a": "Most pauses are temporary, but a security pause can last longer."
      },
      {
        "q": "Can funds be stuck in a paused bridge?",
        "a": "New transfers are rejected; earlier in-flight messages may wait until the pause ends."
      },
      {
        "q": "Where do I check chain status?",
        "a": "On the chain's official status page or its governance announcements."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-wormhole-vaa-signed-unlock.html",
        "t": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "d": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA…"
      },
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Why does a Stargate bridge transaction fail with “dst gas too low” or deploy/get stuck on the destination?",
        "d": "Stargate pays for the destination lzReceive call out of the destination gas option you set; too little gas makes the destination…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-coinbase-wrapped-asset-canonical",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Is a bridged asset from Coinbase always the canonical token on that chain?",
    "shortQ": "Coinbase supports the chains' official bridged and native tokens where it can, but on some networks the token it lists is the chain's canonical bridge asset and on others it is a wrapped token from a third party. Check the token contract address in the Coinbase withdrawal page against the chain's official documentation before treating it as canonical.",
    "title": "Coinbase Bridged Asset vs Canonical Token | AutoCat",
    "desc": "Coinbase supports the chains' official bridged and native tokens where it can, but on some networks the token it lists is the chain's canonical bridge asset and on others it is a wrapped token from a…",
    "keywords": "crypto bridge coinbase wrapped asset, bridge · cross-chain transfers, is a bridged asset from coinbase always the canonical token on that chain",
    "lede": "The withdraw network you pick decides which token contract you receive, so the contract address is the source of truth rather than the name.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Coinbase supports the chains' official bridged and native tokens where it can, but on some networks the token it lists is the chain's canonical bridge asset and on others it is a wrapped token from a third party."
      },
      {
        "b": "Common trigger.",
        "t": "The user withdrew to a network that uses a third-party wrapped token and later had to convert it."
      },
      {
        "b": "What fixes it.",
        "t": "Look at the exact token contract address on the explorer after withdrawal."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The withdraw network you pick decides which token contract you receive, so the contract address is the source of truth rather than the name."
        ],
        "code": {
          "lines": [
            "// verify on explorer",
            "withdraw network -> token contract address",
            "// compare with the chain's official bridge docs",
            "// wrapped: holder bears bridge risk, canonical: chain's official bridge"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user withdrew to a network that uses a third-party wrapped token and later had to convert it.",
          "The token name matched but the contract address was a different wrapped version.",
          "The bridge used for the asset was exploited and the wrapped balance lost value."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look at the exact token contract address on the explorer after withdrawal.",
          "Prefer the chain's official native or canonical bridge token when it exists.",
          "Match the token against the chain's official documentation, not just its name."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a bridged asset from Coinbase always the canonical token on that chain?",
        "a": "Coinbase supports the chains' official bridged and native tokens where it can, but on some networks the token it lists is the chain's canonical bridge asset and on others it is a wrapped token from a third party. Check the token contract address in the Coinbase withdrawal page against the chain's official documentation before treating it as canonical."
      },
      {
        "q": "Does the symbol tell me if it is canonical?",
        "a": "No, several wrapped tokens share a symbol, so use the contract address."
      },
      {
        "q": "What is the risk of a wrapped token?",
        "a": "Its value depends on the third-party bridge that issued and backs the wrapped token."
      },
      {
        "q": "Can Coinbase tell me which bridge it uses?",
        "a": "Its withdrawal page lists the network; the official docs identify the token contract."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      },
      {
        "h": "/qa/crypto-bridge-canonical-vs-third-party-token.html",
        "t": "Is a canonically bridged token the same as a third-party bridged token?",
        "d": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain;…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-native-vs-bridged-usdc-l2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why is USDC on an L2 sometimes native USDC and sometimes bridged USDC?",
    "shortQ": "Circle can issue native USDC directly on an L2 under its own mint authority, and older L2s also carry bridged USDC that was moved through the L1 bridge; the two are different contracts and are not automatically interchangeable. DEXs usually have pools for both, and the bridged version trades at a small discount when its bridge is less trusted.",
    "title": "Native vs Bridged USDC on L2s | AutoCat",
    "desc": "Circle can issue native USDC directly on an L2 under its own mint authority, and older L2s also carry bridged USDC that was moved through the L1 bridge; the two are different contracts and are not…",
    "keywords": "crypto bridge native vs bridged, bridge · cross-chain transfers, why is usdc on an l2 sometimes native usdc and sometimes bridged usdc",
    "lede": "Native USDC is minted by Circle on that chain, and bridged USDC is a representation moved through a bridge, so they are distinct tokens.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Circle can issue native USDC directly on an L2 under its own mint authority, and older L2s also carry bridged USDC that was moved through the L1 bridge; the two are different contracts and are not automatically interchangeable."
      },
      {
        "b": "Most common cause.",
        "t": "The user received bridged USDC and expected to deposit it at a protocol that only accepts native USDC."
      },
      {
        "b": "The fix.",
        "t": "Check the token contract address to tell native from bridged USDC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Native USDC is minted by Circle on that chain, and bridged USDC is a representation moved through a bridge, so they are distinct tokens."
        ],
        "code": {
          "lines": [
            "native USDC (Circle) contract != bridged USDC (bridge) contract",
            "// same symbol, different addresses",
            "// conversion: swap pool or CCTP flow"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received bridged USDC and expected to deposit it at a protocol that only accepts native USDC.",
          "The bridged USDC traded at a small discount to native and the user did not notice.",
          "A bridge routed USDC through the wrapped contract when a native route existed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the token contract address to tell native from bridged USDC.",
          "Use CCTP or a DEX pool to convert between the two when needed.",
          "Prefer the native USDC contract where Circle issues it directly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is USDC on an L2 sometimes native USDC and sometimes bridged USDC?",
        "a": "Circle can issue native USDC directly on an L2 under its own mint authority, and older L2s also carry bridged USDC that was moved through the L1 bridge; the two are different contracts and are not automatically interchangeable. DEXs usually have pools for both, and the bridged version trades at a small discount when its bridge is less trusted."
      },
      {
        "q": "Are they the same value?",
        "a": "They aim for the same value but market prices can differ slightly by bridge risk."
      },
      {
        "q": "Can I swap bridged to native?",
        "a": "Yes, through a DEX pool or a conversion bridge that supports the route."
      },
      {
        "q": "Does Circle redeem bridged USDC?",
        "a": "Circle redeems its native USDC; bridged versions are redeemed through their bridge."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-across-fill-deadline-expired.html",
        "t": "What does the fill deadline mean in an Across bridge deposit?",
        "d": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race…"
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-usdt-bridged-l2-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why is USDT on some L2s a bridged token with low liquidity?",
    "shortQ": "On L2s where Tether does not issue natively, USDT exists only as a bridged token from an L1 bridge, which has a limited supply and sometimes a thin DEX market compared with native USDC. Check the contract address and the pool depth before using bridged USDT for large trades, and expect slippage when converting it to native USDC.",
    "title": "USDT on L2s: Bridged and Thin Liquidity | AutoCat",
    "desc": "On L2s where Tether does not issue natively, USDT exists only as a bridged token from an L1 bridge, which has a limited supply and sometimes a thin DEX market compared with native USDC.",
    "keywords": "crypto bridge usdt bridged l2, bridge · cross-chain transfers, why is usdt on some l2s a bridged token with low liquidity",
    "lede": "Bridged USDT exists only because someone moved it through a bridge, so its supply and market depth are thinner than a native issuance.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "On L2s where Tether does not issue natively, USDT exists only as a bridged token from an L1 bridge, which has a limited supply and sometimes a thin DEX market compared with native USDC."
      },
      {
        "b": "Why it happens.",
        "t": "A large trade in bridged USDT on a thin L2 pool had high slippage."
      },
      {
        "b": "What to do.",
        "t": "Check the token contract address on the L2 explorer before trading."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Bridged USDT exists only because someone moved it through a bridge, so its supply and market depth are thinner than a native issuance."
        ],
        "code": {
          "lines": [
            "// USDT on an L2 without native issuance",
            "contract = bridged USDT",
            "// check pool depth and price vs native USDC"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A large trade in bridged USDT on a thin L2 pool had high slippage.",
          "The user assumed USDT was native on the L2 because the symbol matched.",
          "The bridged USDT contract was paused by the bridge during an incident."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token contract address on the L2 explorer before trading.",
          "Look at the liquidity depth of the pool if you plan a large trade.",
          "Use native USDC or a stablecoin native to that chain when pool depth is thin."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is USDT on some L2s a bridged token with low liquidity?",
        "a": "On L2s where Tether does not issue natively, USDT exists only as a bridged token from an L1 bridge, which has a limited supply and sometimes a thin DEX market compared with native USDC. Check the contract address and the pool depth before using bridged USDT for large trades, and expect slippage when converting it to native USDC."
      },
      {
        "q": "Is bridged USDT less safe?",
        "a": "Its value depends on the issuing bridge as well as on Tether's redemption terms."
      },
      {
        "q": "Can I convert bridged USDT to USDC?",
        "a": "Yes, on a DEX pool where liquidity exists, with possible slippage."
      },
      {
        "q": "Why is liquidity thin?",
        "a": "Supply depends on what users bridged in, not on native issuance."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Why is my Across bridge transfer taking longer than the usual few seconds?",
        "d": "Across relayers front the destination funds and are repaid later; a transfer waits when no relayer has inventory for the route, the amount…"
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wrapped-btc-trust-tbtc-cbbtc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "What is the trust model behind wrapped BTC tokens on Solana?",
    "shortQ": "Wrapped BTC tokens on Solana differ by issuer: tBTC uses a decentralized threshold network with bonded signers, cbBTC is custodied by Coinbase, and Wormhole-wrapped BTC relies on the Wormhole guardians and its bridge liquidity. Holding a wrapped BTC token means accepting the issuer's custody or bridge risk in addition to Bitcoin's own economics.",
    "title": "Wrapped BTC on Solana: Trust Models | AutoCat",
    "desc": "Wrapped BTC tokens on Solana differ by issuer: tBTC uses a decentralized threshold network with bonded signers, cbBTC is custodied by Coinbase, and Wormhole-wrapped BTC relies on the Wormhole…",
    "keywords": "crypto bridge wrapped btc trust, bridge · cross-chain transfers, what is the trust model behind wrapped btc tokens on solana",
    "lede": "Each wrapped BTC is a promise from a specific issuer or bridge, and the holder takes that party's failure or censorship risk.",
    "short": [
      {
        "b": "In short.",
        "t": "Wrapped BTC tokens on Solana differ by issuer: tBTC uses a decentralized threshold network with bonded signers, cbBTC is custodied by Coinbase, and Wormhole-wrapped BTC relies on the Wormhole guardians and its bridge liquidity."
      },
      {
        "b": "Usual trigger.",
        "t": "A user treated cbBTC as the same risk as self-custodied BTC and did not consider the custodian."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the wrapped token's issuer, redemption rights and mint address before buying."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Each wrapped BTC is a promise from a specific issuer or bridge, and the holder takes that party's failure or censorship risk."
        ],
        "table": {
          "head": [
            "Token",
            "Custody / bridge model"
          ],
          "rows": [
            [
              "tBTC",
              "Threshold network with bonded signers"
            ],
            [
              "cbBTC",
              "Coinbase custody"
            ],
            [
              "Wormhole-wrapped BTC",
              "Bridge guardians and liquidity"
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
          "A user treated cbBTC as the same risk as self-custodied BTC and did not consider the custodian.",
          "The wrapping issuer paused redemptions during a market event.",
          "The wrapped token traded at a discount when its issuer's risk was questioned."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the wrapped token's issuer, redemption rights and mint address before buying.",
          "Size positions by the issuer's custody or bridge risk, not only BTC's price.",
          "Use the issuer's official redemption path when you need your BTC out."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the trust model behind wrapped BTC tokens on Solana?",
        "a": "Wrapped BTC tokens on Solana differ by issuer: tBTC uses a decentralized threshold network with bonded signers, cbBTC is custodied by Coinbase, and Wormhole-wrapped BTC relies on the Wormhole guardians and its bridge liquidity. Holding a wrapped BTC token means accepting the issuer's custody or bridge risk in addition to Bitcoin's own economics."
      },
      {
        "q": "Can wrapped BTC be redeemed for BTC?",
        "a": "Yes, through the issuer's redemption process, subject to its limits and fees."
      },
      {
        "q": "Are all wrapped BTC the same risk?",
        "a": "No, a decentralized threshold network, a custodian and a bridge each carry different risks."
      },
      {
        "q": "Why do wrapped BTC tokens trade at different prices?",
        "a": "Market confidence in each issuer's redemption and bridge model differs."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-ibc-channel-transfer-route.html",
        "t": "How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?",
        "d": "An IBC transfer sends tokens over a channel between two chains: you specify the destination chain and the source channel, or the wallet…"
      },
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-message-size-too-large",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "Why is my cross-chain message too large or too expensive?",
    "shortQ": "Cross-chain message fees scale with the payload length and the destination gas, so a message carrying a lot of calldata or multiple token transfers costs much more, and some bridges cap the payload size per message. Split large calls into several messages, or hash the data and pass the preimage out of band, to stay under the limits and the fee budget.",
    "title": "Cross-Chain Message Too Large or Costly | AutoCat",
    "desc": "Cross-chain message fees scale with the payload length and the destination gas, so a message carrying a lot of calldata or multiple token transfers costs much more, and some bridges cap the payload…",
    "keywords": "crypto bridge message size too, bridge · cross-chain transfers, why is my cross-chain message too large or too expensive",
    "lede": "Messaging protocols charge per payload byte and per destination gas, so big payloads are both expensive and sometimes rejected.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Cross-chain message fees scale with the payload length and the destination gas, so a message carrying a lot of calldata or multiple token transfers costs much more, and some bridges cap the payload size per message."
      },
      {
        "b": "Common trigger.",
        "t": "The receiver call had large calldata with an array and the message fee quadrupled."
      },
      {
        "b": "What fixes it.",
        "t": "Keep the cross-chain payload small and move data off chain if you can."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Messaging protocols charge per payload byte and per destination gas, so big payloads are both expensive and sometimes rejected."
        ],
        "code": {
          "lines": [
            "// cost ~ payload length + destination gas",
            "// limits: max payload bytes per message (per bridge)",
            "// fixes: split message, send a hash and the preimage off chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The receiver call had large calldata with an array and the message fee quadrupled.",
          "The payload exceeded the bridge's per-message size limit and the send reverted.",
          "The destination gas limit was raised to cover a bigger call and the fee grew with it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the cross-chain payload small and move data off chain if you can.",
          "Split large operations into several cross-chain messages.",
          "Compare the payload fee with the destination gas cost before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my cross-chain message too large or too expensive?",
        "a": "Cross-chain message fees scale with the payload length and the destination gas, so a message carrying a lot of calldata or multiple token transfers costs much more, and some bridges cap the payload size per message. Split large calls into several messages, or hash the data and pass the preimage out of band, to stay under the limits and the fee budget."
      },
      {
        "q": "Is there a hard payload limit?",
        "a": "Each messaging protocol sets its own maximum payload size per cross-chain message."
      },
      {
        "q": "Can I send a token and a call together?",
        "a": "Yes, most token-messaging bridges support a token plus payload in one message."
      },
      {
        "q": "Does a bigger payload need more destination gas?",
        "a": "Yes, decoding and storing the payload on the destination costs gas."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-bridge-official-bridged-token-contract.html",
        "t": "How do I find the official bridged token contract for a chain and avoid a fake one?",
        "d": "Look up the contract address on the chain's official bridge page or the token issuer's documentation, compare it with the explorer's…"
      },
      {
        "h": "/qa/crypto-bridge-stargate-compose-message-fail.html",
        "t": "Why did my Stargate compose message fail on the destination?",
        "d": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-retry-message-stored-payload",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I retry a failed cross-chain message with a stored payload?",
    "shortQ": "Messaging bridges store a failed message on the destination as a hashed payload plus its hash in the receiver's or endpoint's storage, so anyone can later call a retry function with the original payload to execute it again with more gas. The retry needs the exact payload and the message id or nonce so the stored hash matches, and the retry transaction pays destination gas again.",
    "title": "Retry a Failed Cross-Chain Message | AutoCat",
    "desc": "Messaging bridges store a failed message on the destination as a hashed payload plus its hash in the receiver's or endpoint's storage, so anyone can later call a retry function with the original…",
    "keywords": "crypto bridge retry message stored, bridge · cross-chain transfers, how do i retry a failed cross-chain message with a stored payload",
    "lede": "The failed message's payload is kept as a hash on the destination; retrying means supplying the matching payload in a new transaction with enough gas.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Messaging bridges store a failed message on the destination as a hashed payload plus its hash in the receiver's or endpoint's storage, so anyone can later call a retry function with the original payload to execute it again with more gas."
      },
      {
        "b": "Most common cause.",
        "t": "The retry payload differed from the original and the stored hash check failed."
      },
      {
        "b": "The fix.",
        "t": "Save the original payload and message id from the source transaction before retrying."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The failed message's payload is kept as a hash on the destination; retrying means supplying the matching payload in a new transaction with enough gas."
        ],
        "code": {
          "lines": [
            "// endpoint stores failed message hash",
            "endpoint.retry(payload, messageId) { value: gasFee }",
            "keccak(payload) == storedHash",
            "// add gas on the messaging fee contract if needed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The retry payload differed from the original and the stored hash check failed.",
          "The retry was sent without enough gas and failed the same way.",
          "The message had been executed already and the retry was rejected as processed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Save the original payload and message id from the source transaction before retrying.",
          "Add extra gas for the retry and confirm the stored hash matches.",
          "Check the message status first so you do not retry an executed message."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I retry a failed cross-chain message with a stored payload?",
        "a": "Messaging bridges store a failed message on the destination as a hashed payload plus its hash in the receiver's or endpoint's storage, so anyone can later call a retry function with the original payload to execute it again with more gas. The retry needs the exact payload and the message id or nonce so the stored hash matches, and the retry transaction pays destination gas again."
      },
      {
        "q": "Who can retry the message?",
        "a": "Usually anyone with the original payload and message id can call the retry function."
      },
      {
        "q": "Does the retry cost the sender or the original user?",
        "a": "The account that submits the retry transaction pays that retry transaction's gas."
      },
      {
        "q": "Is there a time limit for retrying?",
        "a": "Protocols have their own retry window and may keep the payload until it expires."
      }
    ],
    "links": [
      {
        "h": "/dev/timestamp-converter.html",
        "t": "Timestamp converter",
        "d": "Convert the Unix timestamps bridge proofs and claims use."
      },
      {
        "h": "/qa/crypto-bridge-canonical-vs-third-party-token.html",
        "t": "Is a canonically bridged token the same as a third-party bridged token?",
        "d": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain;…"
      },
      {
        "h": "/qa/crypto-bridge-wormhole-vaa-signed-unlock.html",
        "t": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "d": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-ccip-manual-execution-failure",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bridge · Cross-chain Transfers",
    "question": "How do I manually execute a failed CCIP message?",
    "shortQ": "A CCIP message flagged as failed on the destination can be executed again with the ccipReceive function on the OffRamp, which takes the message and the encoded offchain token data, and you supply your own gas if the original gas limit was too low. The CCIP explorer shows the message state and offers manual execution for failed messages, so you can retry with a larger gas limit.",
    "title": "CCIP Manual Execution of a Failed Message | AutoCat",
    "desc": "A CCIP message flagged as failed on the destination can be executed again with the ccipReceive function on the OffRamp, which takes the message and the encoded offchain token data, and you supply…",
    "keywords": "crypto bridge ccip manual execution, bridge · cross-chain transfers, how do i manually execute a failed ccip message",
    "lede": "The destination OffRamp exposes a manual execution path that takes the already verified message and runs it again with the gas you provide.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A CCIP message flagged as failed on the destination can be executed again with the ccipReceive function on the OffRamp, which takes the message and the encoded offchain token data, and you supply your own gas if the original gas limit was too low."
      },
      {
        "b": "Why it happens.",
        "t": "The message failed due to destination slippage and manual execution reverted again."
      },
      {
        "b": "What to do.",
        "t": "Use CCIP Explorer's manual execution with a higher gas limit for failed messages."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The destination OffRamp exposes a manual execution path that takes the already verified message and runs it again with the gas you provide."
        ],
        "code": {
          "lines": [
            "// CCIP explorer: message -> manual execution",
            "offRamp.ccipReceive(message, offchainTokenData) { gas: you pay }",
            "// use when status is Failed and gas limit was too low"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The message failed due to destination slippage and manual execution reverted again.",
          "The manual execution used too little gas and failed the same way.",
          "The message had already succeeded and a second manual execution was rejected."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use CCIP Explorer's manual execution with a higher gas limit for failed messages.",
          "For slippage failures, increase the receiver's allowed amount or fix the pool state first.",
          "Confirm the message status before retrying to avoid duplicate execution."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I manually execute a failed CCIP message?",
        "a": "A CCIP message flagged as failed on the destination can be executed again with the ccipReceive function on the OffRamp, which takes the message and the encoded offchain token data, and you supply your own gas if the original gas limit was too low. The CCIP explorer shows the message state and offers manual execution for failed messages, so you can retry with a larger gas limit."
      },
      {
        "q": "Can I raise the gas limit for the retry?",
        "a": "Yes, manual execution pays the destination gas from the retry transaction."
      },
      {
        "q": "Why did the message fail?",
        "a": "Common causes are low destination gas, receiver revert or slippage limits."
      },
      {
        "q": "Is manual execution free?",
        "a": "No, it costs the destination chain gas paid by whoever executes it."
      }
    ],
    "links": [
      {
        "h": "/glossary/slippage.html",
        "t": "Slippage",
        "d": "Why a cross-chain swap can fill below the quoted amount."
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-nonce.html",
        "t": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
        "d": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source…"
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      }
    ]
  },
  {
    "slug": "crypto-lending-borrow-limit-below-collateral-ltv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why is my borrow limit lower than my collateral times the LTV?",
    "shortQ": "Borrow limit is the sum of each collateral's value times its liquidation threshold or LTV depending on the protocol, capped by the asset's supply or borrow caps, isolation debt ceilings and the reserve's available liquidity. If the reserve is nearly fully borrowed or a cap applies, the limit is lower than the raw LTV math suggests.",
    "title": "Borrow Limit Lower Than Collateral x LTV | AutoCat",
    "desc": "Borrow limit is the sum of each collateral's value times its liquidation threshold or LTV depending on the protocol, capped by the asset's supply or borrow caps, isolation debt ceilings and the…",
    "keywords": "crypto lending borrow limit below, defi · lending & vaults, why is my borrow limit lower than my collateral times the ltv",
    "lede": "The borrow limit is a series of caps and risk parameters stacked on the collateral value, so one binding cap can pull it below the simple LTV number.",
    "short": [
      {
        "b": "In short.",
        "t": "Borrow limit is the sum of each collateral's value times its liquidation threshold or LTV depending on the protocol, capped by the asset's supply or borrow caps, isolation debt ceilings and the reserve's available liquidity."
      },
      {
        "b": "Usual trigger.",
        "t": "The reserve had a supply cap and almost no available liquidity to borrow."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the reserve parameters and caps, not only the LTV of the collateral."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The borrow limit is a series of caps and risk parameters stacked on the collateral value, so one binding cap can pull it below the simple LTV number."
        ],
        "code": {
          "lines": [
            "borrowLimit = sum(collateralValue x ltv_or_lt)",
            "limits = min(borrowLimit, caps, isolation ceiling, availableLiquidity)",
            "// check per-reserve caps and available liquidity"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The reserve had a supply cap and almost no available liquidity to borrow.",
          "The collateral was in isolation mode with a debt ceiling below the LTV calculation.",
          "The protocol used liquidation threshold for borrowing power instead of the base LTV."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the reserve parameters and caps, not only the LTV of the collateral.",
          "Check the available liquidity of the asset you want to borrow.",
          "Spread collateral across assets if a cap is limiting the borrow."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my borrow limit lower than my collateral times the LTV?",
        "a": "Borrow limit is the sum of each collateral's value times its liquidation threshold or LTV depending on the protocol, capped by the asset's supply or borrow caps, isolation debt ceilings and the reserve's available liquidity. If the reserve is nearly fully borrowed or a cap applies, the limit is lower than the raw LTV math suggests."
      },
      {
        "q": "Does liquidation threshold apply to borrowing?",
        "a": "In Aave, the borrow limit uses the LTV, and the liquidation threshold is used for the health factor."
      },
      {
        "q": "Can a cap change my limit?",
        "a": "Yes, governance updates supply caps, borrow caps and debt ceilings over time, so a limit can move."
      },
      {
        "q": "What if liquidity is unavailable?",
        "a": "Borrowing reverts even with a healthy borrow limit until liquidity returns."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-isolation-mode-debt-ceiling.html",
        "t": "What is isolation mode and the debt ceiling on Aave v3?",
        "d": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in…"
      },
      {
        "h": "/qa/crypto-aave-v3-flashloan-premium-fee.html",
        "t": "What is the flash loan fee on Aave v3?",
        "d": "Aave v3 charges a flash loan premium (set by governance, about 0.05% / 5 bps of the borrowed amount on main markets) plus the gas cost. The…"
      }
    ]
  },
  {
    "slug": "crypto-lending-collateral-not-enabled-borrow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why can't I borrow against an asset I supplied?",
    "shortQ": "Supplying an asset does not always make it collateral: some reserves are not enabled as collateral, or the position has collateral disabled or is in isolation mode with a limit. Check the reserve's collateral flag and your position's use-as-collateral setting before assuming the deposit supports a borrow.",
    "title": "Supplied Asset Not Usable as Collateral | AutoCat",
    "desc": "Supplying an asset does not always make it collateral: some reserves are not enabled as collateral, or the position has collateral disabled or is in isolation mode with a limit.",
    "keywords": "crypto lending collateral not enabled, defi · lending & vaults, why can't i borrow against an asset i supplied",
    "lede": "Collateral is an explicit per-reserve and per-position flag, so a supplied asset may contribute nothing to the borrow limit.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Supplying an asset does not always make it collateral: some reserves are not enabled as collateral, or the position has collateral disabled or is in isolation mode with a limit."
      },
      {
        "b": "Common trigger.",
        "t": "The reserve was configured without usage as collateral and never counted toward the limit."
      },
      {
        "b": "What fixes it.",
        "t": "Enable use as collateral for the reserve in the protocol UI or contract call."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Collateral is an explicit per-reserve and per-position flag, so a supplied asset may contribute nothing to the borrow limit."
        ],
        "code": {
          "lines": [
            "reserve.usageAsCollateralEnabled -> true/false",
            "// per position: setUserUseReserveAsCollateral(asset, true/false)",
            "// isolation mode: only certain assets, debt ceiling"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The reserve was configured without usage as collateral and never counted toward the limit.",
          "The user had disabled collateral on the asset after a borrow and the limit dropped.",
          "The asset was only allowed as collateral in isolation mode with a low ceiling."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Enable use as collateral for the reserve in the protocol UI or contract call.",
          "Check the reserve's collateral flag in the protocol data provider.",
          "Do not use an asset that is not enabled as collateral for borrowing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I borrow against an asset I supplied?",
        "a": "Supplying an asset does not always make it collateral: some reserves are not enabled as collateral, or the position has collateral disabled or is in isolation mode with a limit. Check the reserve's collateral flag and your position's use-as-collateral setting before assuming the deposit supports a borrow."
      },
      {
        "q": "Can collateral be turned off while borrowing?",
        "a": "Only if the position stays healthy after the change; otherwise the call reverts."
      },
      {
        "q": "Does turning off collateral stop interest?",
        "a": "No, it only removes the asset's contribution to the borrow limit."
      },
      {
        "q": "Why is a reserve not collateral enabled?",
        "a": "Governance decides the collateral flag per asset based on its liquidity and risk profile."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-aave-v3-liquidation-call-threshold.html",
        "t": "What is the close factor threshold (HF 0.95) in Aave v3 liquidation?",
        "d": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt. When the health factor falls below the close-factor…"
      },
      {
        "h": "/qa/crypto-compound-v3-bulker-multicall.html",
        "t": "How does Compound v3 Bulker batch transactions?",
        "d": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer…"
      }
    ]
  },
  {
    "slug": "crypto-lending-oracle-stale-price-revert",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why does my lending borrow revert with a stale price error?",
    "shortQ": "Lending protocols read collateral prices from an oracle and revert when the price feed has not updated within its heartbeat or is flagged invalid, because a stale price could allow an unsafe borrow or hide a liquidation. The borrow succeeds again after the oracle updates, and in the meantime health factor checks use the last valid price.",
    "title": "Lending Borrow Reverts: Stale Oracle Price | AutoCat",
    "desc": "Lending protocols read collateral prices from an oracle and revert when the price feed has not updated within its heartbeat or is flagged invalid, because a stale price could allow an unsafe borrow…",
    "keywords": "crypto lending oracle stale price, defi · lending & vaults, why does my lending borrow revert with a stale price error",
    "lede": "The oracle's freshness check protects the protocol: a price older than the allowed heartbeat is refused rather than used.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lending protocols read collateral prices from an oracle and revert when the price feed has not updated within its heartbeat or is flagged invalid, because a stale price could allow an unsafe borrow or hide a liquidation."
      },
      {
        "b": "Most common cause.",
        "t": "The Chainlink feed had not updated inside the heartbeat window."
      },
      {
        "b": "The fix.",
        "t": "Wait for the next oracle update and retry the transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The oracle's freshness check protects the protocol: a price older than the allowed heartbeat is refused rather than used."
        ],
        "code": {
          "lines": [
            "oracle feeds: latestRoundData() -> updatedAt, answeredInRound",
            "require(block.timestamp - updatedAt <= heartbeat)",
            "require(answer > 0 && answeredInRound >= roundId)",
            "// stale -> revert on borrow/liquidate"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The Chainlink feed had not updated inside the heartbeat window.",
          "The feed returned a zero or negative answer and the oracle flagged it invalid.",
          "The protocol's sequencer uptime feed on an L2 reported the sequencer was down."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for the next oracle update and retry the transaction.",
          "Check the feed's updatedAt and heartbeat on an oracle explorer before sending.",
          "On L2s check the sequencer uptime feed when the price check fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my lending borrow revert with a stale price error?",
        "a": "Lending protocols read collateral prices from an oracle and revert when the price feed has not updated within its heartbeat or is flagged invalid, because a stale price could allow an unsafe borrow or hide a liquidation. The borrow succeeds again after the oracle updates, and in the meantime health factor checks use the last valid price."
      },
      {
        "q": "Can I bypass a stale price?",
        "a": "No, the protocol enforces the freshness check itself, so there is no way to bypass it."
      },
      {
        "q": "How long is the heartbeat?",
        "a": "Each feed sets its own heartbeat, often an hour for many assets and shorter for majors."
      },
      {
        "q": "Does a stale price affect liquidations?",
        "a": "Yes, liquidation calls also revert until the oracle price is fresh again."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-flashloan-arbitrage-repay-same-tx.html",
        "t": "How does a flash loan arbitrage work and repay the same transaction?",
        "d": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction…"
      },
      {
        "h": "/qa/crypto-aave-v3-isolation-mode-debt-ceiling.html",
        "t": "What is isolation mode and the debt ceiling on Aave v3?",
        "d": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in…"
      }
    ]
  },
  {
    "slug": "crypto-lending-oracle-heartbeat-explained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What is an oracle heartbeat in a lending protocol?",
    "shortQ": "A heartbeat is the maximum time a price feed may go without an update before the protocol treats it as stale, and it is set per feed based on how often the asset normally trades. If no update happens within the heartbeat the protocol refuses to use the price, which is why low-volatility assets may have a long heartbeat while volatile ones update more often.",
    "title": "Oracle Heartbeat in Lending Explained | AutoCat",
    "desc": "A heartbeat is the maximum time a price feed may go without an update before the protocol treats it as stale, and it is set per feed based on how often the asset normally trades.",
    "keywords": "crypto lending oracle heartbeat explained, defi · lending & vaults, what is an oracle heartbeat in a lending protocol",
    "lede": "The heartbeat bounds how old a price can be and still be trusted by the lending contract's freshness check.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A heartbeat is the maximum time a price feed may go without an update before the protocol treats it as stale, and it is set per feed based on how often the asset normally trades."
      },
      {
        "b": "Why it happens.",
        "t": "The feed was configured with a long heartbeat and the protocol rejected prices older than its own limit."
      },
      {
        "b": "What to do.",
        "t": "Check the feed's heartbeat and deviation threshold in the oracle documentation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The heartbeat bounds how old a price can be and still be trusted by the lending contract's freshness check."
        ],
        "code": {
          "lines": [
            "heartbeat: e.g. 3600s for ETH/USD, longer for stable pairs",
            "// oracle checks block.timestamp - updatedAt <= heartbeat",
            "// deviation threshold: update also on price move"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The feed was configured with a long heartbeat and the protocol rejected prices older than its own limit.",
          "A low-volume asset's feed had not updated and borrowing was blocked for hours.",
          "The protocol's own heartbeat was shorter than the feed's update interval."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the feed's heartbeat and deviation threshold in the oracle documentation.",
          "If a feed stops updating during quiet periods, borrowing on that collateral may pause.",
          "Use feeds whose update pattern matches the protocol's freshness requirement."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an oracle heartbeat in a lending protocol?",
        "a": "A heartbeat is the maximum time a price feed may go without an update before the protocol treats it as stale, and it is set per feed based on how often the asset normally trades. If no update happens within the heartbeat the protocol refuses to use the price, which is why low-volatility assets may have a long heartbeat while volatile ones update more often."
      },
      {
        "q": "Is the heartbeat the same as the deviation threshold?",
        "a": "No, the heartbeat is a time limit and the deviation threshold also triggers an update when price moves."
      },
      {
        "q": "Who sets the heartbeat?",
        "a": "The oracle provider sets it per feed and the protocol chooses which feeds to accept."
      },
      {
        "q": "Can a heartbeat be changed?",
        "a": "The provider can update feed configurations; the protocol may also enforce its own limit."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-morpho-blue-health-factor-liquidation.html",
        "t": "How is health factor and liquidation checked in Morpho Blue?",
        "d": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price…"
      },
      {
        "h": "/qa/crypto-compound-v3-supply-rate-utilization.html",
        "t": "How does utilization set the borrow and supply rate in Compound v3?",
        "d": "Comet computes the base borrow rate from utilization = totalBorrow / (totalSupply - reserves) using a rate curve (base rate plus slope up…"
      }
    ]
  },
  {
    "slug": "crypto-lending-isolation-mode-debt-ceiling",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What is isolation mode and its debt ceiling in lending?",
    "shortQ": "In isolation mode a new or risky asset can only be used as collateral for stablecoins, up to a debt ceiling set for that asset, which limits the protocol's exposure while still letting users borrow against it. Entering isolation mode restricts you to that asset's ceiling and may prevent using other collateral until you repay the isolated debt.",
    "title": "Isolation Mode and Debt Ceiling Explained | AutoCat",
    "desc": "In isolation mode a new or risky asset can only be used as collateral for stablecoins, up to a debt ceiling set for that asset, which limits the protocol's exposure while still letting users borrow…",
    "keywords": "crypto lending isolation mode debt, defi · lending & vaults, what is isolation mode and its debt ceiling in lending",
    "lede": "Isolation mode caps how much debt can be backed by one isolated collateral asset so a single risky asset cannot threaten the protocol.",
    "short": [
      {
        "b": "In short.",
        "t": "In isolation mode a new or risky asset can only be used as collateral for stablecoins, up to a debt ceiling set for that asset, which limits the protocol's exposure while still letting users borrow against it."
      },
      {
        "b": "Usual trigger.",
        "t": "The isolated asset's debt ceiling was reached and new borrows reverted."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the asset's isolation flag and debt ceiling before choosing it as collateral."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Isolation mode caps how much debt can be backed by one isolated collateral asset so a single risky asset cannot threaten the protocol."
        ],
        "code": {
          "lines": [
            "isolated collateral -> borrow stablecoins only, up to debtCeiling",
            "debtCeiling >= totalDebt of the isolated asset",
            "// leaving isolation: repay isolated debt and disable collateral"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The isolated asset's debt ceiling was reached and new borrows reverted.",
          "The user supplied a second collateral while in isolation and the protocol did not count it.",
          "The user could not exit isolation without repaying the isolated debt first."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the asset's isolation flag and debt ceiling before choosing it as collateral.",
          "Repay the isolated debt and disable that collateral if you need to exit isolation mode.",
          "Use stablecoins as the borrow asset in isolation mode as the rules require."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is isolation mode and its debt ceiling in lending?",
        "a": "In isolation mode a new or risky asset can only be used as collateral for stablecoins, up to a debt ceiling set for that asset, which limits the protocol's exposure while still letting users borrow against it. Entering isolation mode restricts you to that asset's ceiling and may prevent using other collateral until you repay the isolated debt."
      },
      {
        "q": "Can I borrow any asset in isolation mode?",
        "a": "No, only stablecoins, as defined by the protocol, are borrowable."
      },
      {
        "q": "Does isolation mode change the liquidation threshold?",
        "a": "The isolated asset has its own risk parameters and the health factor uses them."
      },
      {
        "q": "Who sets the debt ceiling?",
        "a": "Governance sets the debt ceiling per isolated asset in the risk parameters."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-collateral-swap-repay-flow.html",
        "t": "Can I swap my Aave collateral to repay debt in one transaction?",
        "d": "Aave v3 has a collateral swap feature (using the collateral swap adapter / paraswap-style adapters): you can swap one collateral asset to…"
      },
      {
        "h": "/qa/crypto-aave-v3-credit-delegation-allowance.html",
        "t": "How does credit delegation work on Aave v3?",
        "d": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral. The…"
      }
    ]
  },
  {
    "slug": "crypto-lending-siloed-borrowing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What is siloed borrowing in a lending protocol?",
    "shortQ": "Siloed borrowing means that when you borrow a siloed asset, you cannot borrow any other asset in the same position until that debt is fully repaid, which isolates the risk of assets that could otherwise be combined. The restriction applies per asset flagged as siloed and the position returns to normal borrowing after the siloed debt is cleared.",
    "title": "Siloed Borrowing Explained | AutoCat",
    "desc": "Siloed borrowing means that when you borrow a siloed asset, you cannot borrow any other asset in the same position until that debt is fully repaid, which isolates the risk of assets that could…",
    "keywords": "crypto lending siloed borrowing, defi · lending & vaults, what is siloed borrowing in a lending protocol",
    "lede": "A siloed asset limits the position to one borrow asset, preventing multi-asset debt positions for risk control.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Siloed borrowing means that when you borrow a siloed asset, you cannot borrow any other asset in the same position until that debt is fully repaid, which isolates the risk of assets that could otherwise be combined."
      },
      {
        "b": "Common trigger.",
        "t": "The position had another debt and borrowing the siloed asset reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Repay the siloed debt fully before opening other borrows."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "A siloed asset limits the position to one borrow asset, preventing multi-asset debt positions for risk control."
        ],
        "code": {
          "lines": [
            "siloed asset -> borrow only that asset",
            "// other borrows revert until siloed debt = 0",
            "// check reserve configuration flag SILOED_BORROWING"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position had another debt and borrowing the siloed asset reverted.",
          "The user borrowed the siloed asset then tried to borrow a stablecoin and failed.",
          "The siloed debt was repaid but another borrow was sent before the index refreshed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Repay the siloed debt fully before opening other borrows.",
          "Plan liquidity around the restriction before borrowing a siloed asset.",
          "Check the siloed flag in the protocol's reserve data."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is siloed borrowing in a lending protocol?",
        "a": "Siloed borrowing means that when you borrow a siloed asset, you cannot borrow any other asset in the same position until that debt is fully repaid, which isolates the risk of assets that could otherwise be combined. The restriction applies per asset flagged as siloed and the position returns to normal borrowing after the siloed debt is cleared."
      },
      {
        "q": "Can I supply other collateral with siloed borrowing?",
        "a": "Yes, the restriction is on the borrow side assets in the position."
      },
      {
        "q": "Is siloed borrowing common?",
        "a": "It is used for smaller or newly listed assets to limit the risk of multi-asset positions."
      },
      {
        "q": "Who sets the siloed flag?",
        "a": "The protocol's risk managers and governance set it per reserve."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-euler-v2-liquidation-health.html",
        "t": "How does liquidation work in Euler v2 vaults?",
        "d": "In Euler v2, each vault defines its own risk parameters (LLTV, oracle, interest rates) for the collateral it accepts; a borrower's account…"
      },
      {
        "h": "/qa/crypto-aave-v3-isolation-mode-debt-ceiling.html",
        "t": "What is isolation mode and the debt ceiling on Aave v3?",
        "d": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in…"
      }
    ]
  },
  {
    "slug": "crypto-lending-e-mode-asset-not-eligible",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why is my asset not eligible for e-mode?",
    "shortQ": "E-mode has categories with a list of correlated assets, and only assets in the chosen category get the higher LTV and liquidation threshold; an asset not in that category does not count toward the e-mode borrow limit and may block entering the category. Check which category lists your collateral and pick the one that matches it, or use normal mode.",
    "title": "E-Mode Asset Not Eligible: Why | AutoCat",
    "desc": "E-mode has categories with a list of correlated assets, and only assets in the chosen category get the higher LTV and liquidation threshold; an asset not in that category does not count toward the…",
    "keywords": "crypto lending e mode asset, defi · lending & vaults, why is my asset not eligible for e-mode",
    "lede": "E-mode categories are fixed lists of correlated assets, so eligibility depends on whether your asset and borrow asset are both in the selected category.",
    "short": [
      {
        "b": "The short answer.",
        "t": "E-mode has categories with a list of correlated assets, and only assets in the chosen category get the higher LTV and liquidation threshold; an asset not in that category does not count toward the e-mode borrow limit and may block entering the category."
      },
      {
        "b": "Most common cause.",
        "t": "The collateral was not listed in the selected e-mode category and earned no boosted LTV."
      },
      {
        "b": "The fix.",
        "t": "Check the category's asset list and pick one that contains your collateral and borrow asset."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "E-mode categories are fixed lists of correlated assets, so eligibility depends on whether your asset and borrow asset are both in the selected category."
        ],
        "code": {
          "lines": [
            "// e-mode category: assets[] with ltv, lt, bonus",
            "setUserEMode(categoryId)",
            "require(asset in category.assets)",
            "// not eligible -> asset ignored for e-mode borrowing"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The collateral was not listed in the selected e-mode category and earned no boosted LTV.",
          "The borrow asset was outside the category and the borrow was blocked or kept the base limit.",
          "The user entered e-mode while holding another asset that was not in the category and could not borrow."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the category's asset list and pick one that contains your collateral and borrow asset.",
          "Exit e-mode before using assets from different categories.",
          "Remember e-mode raises both LTV and liquidation risk in the same direction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my asset not eligible for e-mode?",
        "a": "E-mode has categories with a list of correlated assets, and only assets in the chosen category get the higher LTV and liquidation threshold; an asset not in that category does not count toward the e-mode borrow limit and may block entering the category. Check which category lists your collateral and pick the one that matches it, or use normal mode."
      },
      {
        "q": "Can an asset be in several e-mode categories?",
        "a": "A protocol can list the same asset in multiple categories with different parameters."
      },
      {
        "q": "Does e-mode apply to all positions?",
        "a": "Yes, it applies to the whole position once you enter a category."
      },
      {
        "q": "Who sets e-mode categories?",
        "a": "The protocol's risk managers and governance configure the categories and their assets."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-morpho-blue-health-factor-liquidation.html",
        "t": "How is health factor and liquidation checked in Morpho Blue?",
        "d": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price…"
      },
      {
        "h": "/qa/crypto-flashloan-attack-oracle-manipulation.html",
        "t": "How can flash loans be used to manipulate a price oracle?",
        "d": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash…"
      }
    ]
  },
  {
    "slug": "crypto-lending-withdraw-blocked-by-debt",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why can't I withdraw my collateral while I have debt?",
    "shortQ": "Withdrawing collateral reduces the weighted collateral backing your borrow, so the transaction reverts if the health factor would fall below one or if the withdrawn asset still backs debt and would make the position unhealthy. Repay some debt, supply more collateral, or withdraw only the amount that keeps the position healthy.",
    "title": "Withdraw Collateral Blocked by Debt: Health Factor | AutoCat",
    "desc": "Withdrawing collateral reduces the weighted collateral backing your borrow, so the transaction reverts if the health factor would fall below one or if the withdrawn asset still backs debt and would…",
    "keywords": "crypto lending withdraw blocked by, defi · lending & vaults, why can't i withdraw my collateral while i have debt",
    "lede": "The withdraw must leave the account at or above a health factor of one, so the available amount is limited by the current debt.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Withdrawing collateral reduces the weighted collateral backing your borrow, so the transaction reverts if the health factor would fall below one or if the withdrawn asset still backs debt and would make the position unhealthy."
      },
      {
        "b": "Why it happens.",
        "t": "The user tried to withdraw all collateral while borrowing against it."
      },
      {
        "b": "What to do.",
        "t": "Check the withdrawable amount from the protocol's helper before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The withdraw must leave the account at or above a health factor of one, so the available amount is limited by the current debt."
        ],
        "code": {
          "lines": [
            "require(healthFactorAfterWithdraw >= 1)",
            "convertToCollateral(asset) -> withdrawable amount",
            "// fix: repay debt, add collateral, or withdraw less"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to withdraw all collateral while borrowing against it.",
          "A price drop lowered the health factor and the earlier withdraw amount was no longer allowed.",
          "The asset was used as collateral in isolation mode with a ceiling and the withdraw was blocked."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the withdrawable amount from the protocol's helper before sending.",
          "Repay debt or add collateral to free up the position.",
          "Leave a health factor buffer for price movements."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I withdraw my collateral while I have debt?",
        "a": "Withdrawing collateral reduces the weighted collateral backing your borrow, so the transaction reverts if the health factor would fall below one or if the withdrawn asset still backs debt and would make the position unhealthy. Repay some debt, supply more collateral, or withdraw only the amount that keeps the position healthy."
      },
      {
        "q": "Can I withdraw a portion?",
        "a": "Yes, as long as the remaining position stays above a health factor of one."
      },
      {
        "q": "Does withdrawing stop interest on that amount?",
        "a": "Withdrawing collateral does not repay debt; interest continues on the debt."
      },
      {
        "q": "What if the health factor is exactly one?",
        "a": "Any price move or interest accrual could push it below one and allow liquidation."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-compound-v3-liquidation-absorb-account.html",
        "t": "What does absorb (liquidation) do in Compound v3?",
        "d": "When an account's collateral value falls below its borrow value divided by the liquidation factor (a shortfall), anyone can call…"
      },
      {
        "h": "/qa/crypto-morpho-blue-permissionless-market-creation.html",
        "t": "Can anyone create a Morpho Blue market?",
        "d": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM.…"
      }
    ]
  },
  {
    "slug": "crypto-lending-oracle-price-drop-health-factor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Can oracle price moves push my health factor below one?",
    "shortQ": "Yes. Health factor is recalculated from the oracle prices on every interaction or liquidation check, so a sharp drop in collateral price or a rise in borrow asset price can push it below one even without you sending a transaction. That is why borrowing near the maximum LTV is risky and a buffer above one is recommended.",
    "title": "Oracle Price Moves and Health Factor | AutoCat",
    "desc": "Yes. Health factor is recalculated from the oracle prices on every interaction or liquidation check, so a sharp drop in collateral price or a rise in borrow asset price can push it below one even…",
    "keywords": "crypto lending oracle price drop, defi · lending & vaults, can oracle price moves push my health factor below one",
    "lede": "Health factor is a live function of oracle prices, so it can change while you do nothing.",
    "short": [
      {
        "b": "In short.",
        "t": "Yes. Health factor is recalculated from the oracle prices on every interaction or liquidation check, so a sharp drop in collateral price or a rise in borrow asset price can push it below one even…."
      },
      {
        "b": "Usual trigger.",
        "t": "The collateral price dropped during the night and the position became liquidatable."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep a health factor well above one, especially with volatile collateral."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Health factor is a live function of oracle prices, so it can change while you do nothing."
        ],
        "code": {
          "lines": [
            "healthFactor = (collateral x liquidationThreshold x price) / (debt x price)",
            "// price moves on oracle update -> HF changes",
            "// HF < 1 -> liquidatable"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The collateral price dropped during the night and the position became liquidatable.",
          "A stablecoin borrow depegged upward and the debt value rose above the threshold.",
          "The user borrowed at the maximum LTV and a small move crossed the threshold."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep a health factor well above one, especially with volatile collateral.",
          "Set alerts on your health factor and collateral prices.",
          "Repay or add collateral early when the position gets close to the threshold."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can oracle price moves push my health factor below one?",
        "a": "Yes. Health factor is recalculated from the oracle prices on every interaction or liquidation check, so a sharp drop in collateral price or a rise in borrow asset price can push it below one even without you sending a transaction. That is why borrowing near the maximum LTV is risky and a buffer above one is recommended."
      },
      {
        "q": "Which price is used?",
        "a": "The protocol's oracle price, not a DEX spot price, which is why oracle updates matter."
      },
      {
        "q": "Can the health factor be negative?",
        "a": "It is a ratio capped for display, but the position is liquidatable once it is below one."
      },
      {
        "q": "Does interest raise the health factor risk?",
        "a": "Yes, accruing interest grows the debt and lowers the health factor over time."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-compound-v3-bulker-multicall.html",
        "t": "How does Compound v3 Bulker batch transactions?",
        "d": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer…"
      },
      {
        "h": "/qa/crypto-flashloan-attack-oracle-manipulation.html",
        "t": "How can flash loans be used to manipulate a price oracle?",
        "d": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash…"
      }
    ]
  },
  {
    "slug": "crypto-lending-liquidation-bonus-paid-by-borrower",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Who pays the liquidation bonus?",
    "shortQ": "The borrower pays the liquidation bonus: the liquidator repays part of the debt and receives collateral worth the repaid amount plus the bonus, so the borrower's collateral is reduced more than the debt that was cleared. Protocols keep a share of the bonus for the reserve in some designs.",
    "title": "Liquidation Bonus: Who Pays It | AutoCat",
    "desc": "The borrower pays the liquidation bonus: the liquidator repays part of the debt and receives collateral worth the repaid amount plus the bonus, so the borrower's collateral is reduced more than the…",
    "keywords": "crypto lending liquidation bonus paid, defi · lending & vaults, who pays the liquidation bonus",
    "lede": "The bonus is the liquidator's incentive and comes out of the borrower's collateral at a discount to oracle value.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The borrower pays the liquidation bonus: the liquidator repays part of the debt and receives collateral worth the repaid amount plus the bonus, so the borrower's collateral is reduced more than the debt that was cleared."
      },
      {
        "b": "Common trigger.",
        "t": "The borrower saw collateral fall by more than the debt that was repaid."
      },
      {
        "b": "What fixes it.",
        "t": "Keep a health factor buffer so a liquidation does not happen in the first place."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bonus is the liquidator's incentive and comes out of the borrower's collateral at a discount to oracle value."
        ],
        "code": {
          "lines": [
            "collateralSeized = debtRepaid x (1 + liquidationBonus)",
            "// borrower loses more collateral than debt repaid",
            "// protocol may take a share of the bonus"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The borrower saw collateral fall by more than the debt that was repaid.",
          "The liquidation bonus was very high on a volatile asset and the loss was large.",
          "The protocol kept a share of the bonus and the liquidator received less than the full bonus."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep a health factor buffer so a liquidation does not happen in the first place.",
          "Prefer assets with lower liquidation bonuses for large positions.",
          "After a liquidation, check the remaining health factor and repay more if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays the liquidation bonus?",
        "a": "The borrower pays the liquidation bonus: the liquidator repays part of the debt and receives collateral worth the repaid amount plus the bonus, so the borrower's collateral is reduced more than the debt that was cleared. Protocols keep a share of the bonus for the reserve in some designs."
      },
      {
        "q": "Is the bonus fixed?",
        "a": "It is set per reserve and can differ between assets and protocols."
      },
      {
        "q": "Can the borrower repay after liquidation?",
        "a": "Yes, the remaining debt can be repaid or the position closed."
      },
      {
        "q": "Does the borrower get anything?",
        "a": "No, the bonus goes to the liquidator and the protocol's share."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-credit-delegation-allowance.html",
        "t": "How does credit delegation work on Aave v3?",
        "d": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral. The…"
      },
      {
        "h": "/qa/crypto-morpho-blue-health-factor-liquidation.html",
        "t": "How is health factor and liquidation checked in Morpho Blue?",
        "d": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price…"
      }
    ]
  },
  {
    "slug": "crypto-lending-partial-liquidation-close-factor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why was only part of my debt liquidated?",
    "shortQ": "Lending protocols limit each liquidation to a close factor, often 50 percent of the debt when the health factor is only slightly below one and 100 percent when it is very low, to avoid unnecessary full liquidations. That is why a liquidation can clear only part of the debt and leave the rest for a later liquidation if the position is still unhealthy.",
    "title": "Partial Liquidation: Close Factor Explained | AutoCat",
    "desc": "Lending protocols limit each liquidation to a close factor, often 50 percent of the debt when the health factor is only slightly below one and 100 percent when it is very low, to avoid unnecessary…",
    "keywords": "crypto lending partial liquidation close, defi · lending & vaults, why was only part of my debt liquidated",
    "lede": "The close factor caps how much debt a single liquidation can repay, so a position is usually liquidated in steps.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lending protocols limit each liquidation to a close factor, often 50 percent of the debt when the health factor is only slightly below one and 100 percent when it is very low, to avoid unnecessary full liquidations."
      },
      {
        "b": "Most common cause.",
        "t": "The liquidator tried to repay all debt and the protocol capped the amount at the close factor."
      },
      {
        "b": "The fix.",
        "t": "Know the close factor so you can size a liquidation call correctly."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The close factor caps how much debt a single liquidation can repay, so a position is usually liquidated in steps."
        ],
        "code": {
          "lines": [
            "closeFactor: 50% normally, 100% if HF < 0.95 (varies)",
            "maxRepay = debt x closeFactor",
            "// leftover debt stays if position still unhealthy"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The liquidator tried to repay all debt and the protocol capped the amount at the close factor.",
          "The position remained below the threshold after the partial liquidation and was liquidated again.",
          "The close factor depended on the health factor branch and the liquidator used the wrong branch."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Know the close factor so you can size a liquidation call correctly.",
          "Borrowers should repay early rather than rely on a partial liquidation fixing the position.",
          "Check the protocol's current close factor rules, which can change with governance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why was only part of my debt liquidated?",
        "a": "Lending protocols limit each liquidation to a close factor, often 50 percent of the debt when the health factor is only slightly below one and 100 percent when it is very low, to avoid unnecessary full liquidations. That is why a liquidation can clear only part of the debt and leave the rest for a later liquidation if the position is still unhealthy."
      },
      {
        "q": "Can a position be fully liquidated in one call?",
        "a": "Only when the health factor is low enough for the protocol's full-liquidation branch."
      },
      {
        "q": "Is the close factor the same everywhere?",
        "a": "No, it is a per-protocol parameter and can differ between assets."
      },
      {
        "q": "Who sets the close factor?",
        "a": "Protocol governance sets the close factor in the risk parameters for each market."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-aave-v3-cross-chain-debt-repay.html",
        "t": "How do I repay an Aave v3 loan on the correct chain?",
        "d": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call…"
      }
    ]
  },
  {
    "slug": "crypto-lending-flashloan-liquidation-how",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "How do liquidators use flash loans to liquidate a position?",
    "shortQ": "A liquidator can borrow the repay asset with a flash loan, repay part of the unhealthy debt and receive the collateral at a discount, then swap enough collateral to repay the flash loan plus its fee and keep the rest as profit. The whole sequence happens in one transaction, so the liquidator needs no upfront capital beyond gas.",
    "title": "Flash Loan Liquidations Explained | AutoCat",
    "desc": "A liquidator can borrow the repay asset with a flash loan, repay part of the unhealthy debt and receive the collateral at a discount, then swap enough collateral to repay the flash loan plus its fee…",
    "keywords": "crypto lending flashloan liquidation how, defi · lending & vaults, how do liquidators use flash loans to liquidate a position",
    "lede": "The flash loan supplies the repayment asset inside one transaction, and the collateral seized pays it back before the transaction ends.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A liquidator can borrow the repay asset with a flash loan, repay part of the unhealthy debt and receive the collateral at a discount, then swap enough collateral to repay the flash loan plus its fee and keep the rest as profit."
      },
      {
        "b": "Why it happens.",
        "t": "The seized collateral could not be swapped for enough to repay the flash loan and the transaction reverted."
      },
      {
        "b": "What to do.",
        "t": "Check that the bonus covers the flash loan fee and swap slippage before liquidating."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The flash loan supplies the repayment asset inside one transaction, and the collateral seized pays it back before the transaction ends."
        ],
        "code": {
          "lines": [
            "1. flashLoan(repayAsset, amount)",
            "2. liquidationCall(collateral, repayAsset, user, amount)",
            "3. swap part of seized collateral -> repay loan + fee",
            "4. keep profit; all in one tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seized collateral could not be swapped for enough to repay the flash loan and the transaction reverted.",
          "The liquidation bonus was smaller than the flash loan fee plus swap slippage and the liquidator lost money.",
          "The liquidation failed because the user's health factor recovered during the same block's oracle update."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check that the bonus covers the flash loan fee and swap slippage before liquidating.",
          "Use a swap route with enough depth for the seized collateral.",
          "Simulate the full sequence on a fork first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do liquidators use flash loans to liquidate a position?",
        "a": "A liquidator can borrow the repay asset with a flash loan, repay part of the unhealthy debt and receive the collateral at a discount, then swap enough collateral to repay the flash loan plus its fee and keep the rest as profit. The whole sequence happens in one transaction, so the liquidator needs no upfront capital beyond gas."
      },
      {
        "q": "Can the flash loan be unpaid?",
        "a": "No, if the repayment fails the whole transaction reverts, so the loan is always repaid."
      },
      {
        "q": "Do liquidators need capital?",
        "a": "Only for gas and any swap buffer; the flash loan provides the repayment asset."
      },
      {
        "q": "Is this fair to the borrower?",
        "a": "It is the protocol's designed liquidation mechanism, and borrowers are encouraged to keep healthy positions."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-liquidation-bonus-close-factor.html",
        "t": "How does Aave v3 liquidation bonus and close factor work?",
        "d": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a…"
      },
      {
        "h": "/qa/crypto-aave-v3-ltv-vs-liquidation-threshold.html",
        "t": "What is the difference between LTV and liquidation threshold on Aave?",
        "d": "LTV (loan-to-value) is the maximum fraction of collateral value you can borrow; the liquidation threshold is the fraction at which your…"
      }
    ]
  },
  {
    "slug": "crypto-lending-debt-token-balance-growth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why does my variable debt balance keep growing on its own?",
    "shortQ": "A variable rate debt token's balance is computed from your scaled balance times a borrow index that grows with accrued interest, so the displayed debt rises every block without transactions. Repaying the full amount requires reading the current debt balance including the latest accrued interest, not the number from when you borrowed.",
    "title": "Why Variable Debt Keeps Growing | AutoCat",
    "desc": "A variable rate debt token's balance is computed from your scaled balance times a borrow index that grows with accrued interest, so the displayed debt rises every block without transactions.",
    "keywords": "crypto lending debt token balance, defi · lending & vaults, why does my variable debt balance keep growing on its own",
    "lede": "Debt grows through a borrow index applied to your scaled balance, so the number shown is a function of time and utilization.",
    "short": [
      {
        "b": "In short.",
        "t": "A variable rate debt token's balance is computed from your scaled balance times a borrow index that grows with accrued interest, so the displayed debt rises every block without transactions."
      },
      {
        "b": "Usual trigger.",
        "t": "The user repaid the old debt number and a small debt remained from accrued interest."
      },
      {
        "b": "How to resolve it.",
        "t": "Repay using the protocol's max amount option to clear all debt including accrued interest."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Debt grows through a borrow index applied to your scaled balance, so the number shown is a function of time and utilization."
        ],
        "code": {
          "lines": [
            "scaledBalance = balance / index at borrow time",
            "currentDebt = scaledBalance x currentIndex",
            "// repay all: use the current debt value or type(uint256).max on Aave"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user repaid the old debt number and a small debt remained from accrued interest.",
          "The repay transaction used the wrong amount type and left dust debt.",
          "The balance was compared to the scaled balance and the growth looked like an error."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Repay using the protocol's max amount option to clear all debt including accrued interest.",
          "Read the live debt balance right before the transaction.",
          "Leave a small buffer when repaying manually to avoid leftover dust."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my variable debt balance keep growing on its own?",
        "a": "A variable rate debt token's balance is computed from your scaled balance times a borrow index that grows with accrued interest, so the displayed debt rises every block without transactions. Repaying the full amount requires reading the current debt balance including the latest accrued interest, not the number from when you borrowed."
      },
      {
        "q": "Does the debt balance change every block?",
        "a": "It accrues continuously with the borrow index that updates over time."
      },
      {
        "q": "Can I see the scaled balance?",
        "a": "Yes, the debt token's balanceOf returns the live balance while scaledBalanceOf returns the index-adjusted value."
      },
      {
        "q": "Why did a dust debt remain?",
        "a": "Interest accrued between the quote and the repay transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-morpho-blue-permissionless-market-creation.html",
        "t": "Can anyone create a Morpho Blue market?",
        "d": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM.…"
      },
      {
        "h": "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html",
        "t": "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
        "d": "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to…"
      }
    ]
  },
  {
    "slug": "crypto-lending-interest-accrual-index",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "How do lending protocols accrue interest with an index?",
    "shortQ": "Rather than updating every user's balance, the protocol stores a liquidity index and a borrow index that grow each time state is touched, based on the borrow rate and the elapsed time, and user balances are scaled values multiplied by the current index. This keeps accrual cheap and consistent across users and lets anyone refresh the index with an accrual function.",
    "title": "Lending Interest Accrual via Index | AutoCat",
    "desc": "Rather than updating every user's balance, the protocol stores a liquidity index and a borrow index that grow each time state is touched, based on the borrow rate and the elapsed time, and user…",
    "keywords": "crypto lending interest accrual index, defi · lending & vaults, how do lending protocols accrue interest with an index",
    "lede": "The index turns interest accrual into one shared multiplier, so only the index needs to be updated instead of every account.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Rather than updating every user's balance, the protocol stores a liquidity index and a borrow index that grow each time state is touched, based on the borrow rate and the elapsed time, and user balances are scaled values multiplied by the current index."
      },
      {
        "b": "Common trigger.",
        "t": "A protocol interaction read a stale index and the interest appeared a block late."
      },
      {
        "b": "What fixes it.",
        "t": "Refresh the index by calling the protocol's accrue or reserve update function before reading balances."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The index turns interest accrual into one shared multiplier, so only the index needs to be updated instead of every account."
        ],
        "code": {
          "lines": [
            "index(t) = index(t0) x (1 + rate x dt / secondsPerYear)",
            "userSupply = scaledSupply x liquidityIndex",
            "userDebt = scaledDebt x borrowIndex",
            "// accrue: refresh indexes on each interaction"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A protocol interaction read a stale index and the interest appeared a block late.",
          "The rate changed with utilization and the index used the old rate for the elapsed period.",
          "A custom integration computed interest without refreshing the index first."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Refresh the index by calling the protocol's accrue or reserve update function before reading balances.",
          "Use the protocol's view helpers, which usually account for pending accrual.",
          "Do not compute interest manually without the protocol's exact index formula."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do lending protocols accrue interest with an index?",
        "a": "Rather than updating every user's balance, the protocol stores a liquidity index and a borrow index that grow each time state is touched, based on the borrow rate and the elapsed time, and user balances are scaled values multiplied by the current index. This keeps accrual cheap and consistent across users and lets anyone refresh the index with an accrual function."
      },
      {
        "q": "Is interest compounded per block?",
        "a": "The index uses simple interest per elapsed time between accruals, so compounding happens through repeated accrual updates."
      },
      {
        "q": "Why does utilization affect the rate?",
        "a": "The rate curve rises with utilization, so the index grows faster when liquidity is scarce."
      },
      {
        "q": "Who pays the supply interest?",
        "a": "Borrowers do; the interest they pay accrues to suppliers through the liquidity index."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-morpho-blue-accrue-interest-timestamp.html",
        "t": "How does interest accrue in Morpho Blue?",
        "d": "Morpho Blue accrues interest whenever a market is touched: accrueInterest computes the elapsed time since the last update, the borrow rate…"
      },
      {
        "h": "/qa/crypto-aave-v3-liquidation-call-threshold.html",
        "t": "What is the close factor threshold (HF 0.95) in Aave v3 liquidation?",
        "d": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt. When the health factor falls below the close-factor…"
      }
    ]
  },
  {
    "slug": "crypto-lending-withdraw-fails-100-utilization",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why can't I withdraw my supplied asset when utilization is 100 percent?",
    "shortQ": "Supplied assets are lent to borrowers, so if the reserve's utilization is at 100 percent there are no idle tokens left for you to withdraw until a borrower repays or someone supplies more. The protocol's withdrawal is limited by available liquidity, not by your balance, which is why a withdrawal can revert during high utilization.",
    "title": "Withdraw Blocked at 100% Utilization | AutoCat",
    "desc": "Supplied assets are lent to borrowers, so if the reserve's utilization is at 100 percent there are no idle tokens left for you to withdraw until a borrower repays or someone supplies more.",
    "keywords": "crypto lending withdraw fails 100, defi · lending & vaults, why can't i withdraw my supplied asset when utilization is 100 percent",
    "lede": "Withdrawals come from idle liquidity in the reserve, so when everything is borrowed there is nothing to pay out until repayment.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Supplied assets are lent to borrowers, so if the reserve's utilization is at 100 percent there are no idle tokens left for you to withdraw until a borrower repays or someone supplies more."
      },
      {
        "b": "Most common cause.",
        "t": "A large borrower took almost all the liquidity and suppliers could not withdraw."
      },
      {
        "b": "The fix.",
        "t": "Try a smaller withdrawal that fits the available liquidity."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Withdrawals come from idle liquidity in the reserve, so when everything is borrowed there is nothing to pay out until repayment."
        ],
        "code": {
          "lines": [
            "availableLiquidity = totalSupply - totalDebt",
            "require(amount <= availableLiquidity)",
            "// 100% utilization -> withdraw reverts"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large borrower took almost all the liquidity and suppliers could not withdraw.",
          "The withdraw transaction was sent while available liquidity was below the amount.",
          "An aToken transfer to another wallet failed for the same liquidity reason in some designs."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Try a smaller withdrawal that fits the available liquidity.",
          "Wait for borrowers to repay or for new supply to arrive.",
          "Spread supply across reserves to reduce the chance of being locked out during a utilization spike."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I withdraw my supplied asset when utilization is 100 percent?",
        "a": "Supplied assets are lent to borrowers, so if the reserve's utilization is at 100 percent there are no idle tokens left for you to withdraw until a borrower repays or someone supplies more. The protocol's withdrawal is limited by available liquidity, not by your balance, which is why a withdrawal can revert during high utilization."
      },
      {
        "q": "Is my balance lost?",
        "a": "No, it still accrues interest and can be withdrawn when liquidity returns."
      },
      {
        "q": "Why does the rate spike at high utilization?",
        "a": "The interest rate curve rises steeply near 100 percent to encourage repayment."
      },
      {
        "q": "Can governance unlock liquidity?",
        "a": "Some protocols can adjust parameters, but the underlying liquidity must come from repayments or supply."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-flashloan-arbitrage-repay-same-tx.html",
        "t": "How does a flash loan arbitrage work and repay the same transaction?",
        "d": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction…"
      },
      {
        "h": "/qa/crypto-morpho-blue-utilization-idle-supply.html",
        "t": "Why is my Morpho Blue supply not earning yield?",
        "d": "In Morpho Blue, supplied loan tokens only earn when they are borrowed. The utilization = totalBorrow / totalSupply; if nobody borrows, your…"
      }
    ]
  },
  {
    "slug": "crypto-lending-flashloan-not-repaid-result",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What happens if a flash loan is not repaid in the same transaction?",
    "shortQ": "If a flash loan is not repaid with the required fee by the end of the transaction, the protocol reverts the whole transaction, so no funds move and only the gas is lost. That atomic check is what lets lenders hand out large amounts without collateral, because the loan and its repayment are in one atomic unit.",
    "title": "Flash Loan Not Repaid: Transaction Reverts | AutoCat",
    "desc": "If a flash loan is not repaid with the required fee by the end of the transaction, the protocol reverts the whole transaction, so no funds move and only the gas is lost.",
    "keywords": "crypto lending flashloan not repaid, defi · lending & vaults, what happens if a flash loan is not repaid in the same transaction",
    "lede": "The flash loan's repayment check is a revert condition in the same transaction, so an unpaid loan simply undoes itself.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "If a flash loan is not repaid with the required fee by the end of the transaction, the protocol reverts the whole transaction, so no funds move and only the gas is lost."
      },
      {
        "b": "Why it happens.",
        "t": "The callback ran out of gas before repaying and the whole transaction reverted."
      },
      {
        "b": "What to do.",
        "t": "Make sure the repayment amount includes the flash loan fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The flash loan's repayment check is a revert condition in the same transaction, so an unpaid loan simply undoes itself."
        ],
        "code": {
          "lines": [
            "flashLoan -> callback executeOperation",
            "require(repaid >= amount + fee)",
            "// fail -> revert all state changes",
            "// cost: gas only"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The callback ran out of gas before repaying and the whole transaction reverted.",
          "The swap output was less than the loan plus fee and the repayment check failed.",
          "The flash loan receiver tried to repay in the wrong asset and the check reverted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Make sure the repayment amount includes the flash loan fee.",
          "Leave enough gas in the callback for the repayment transfer.",
          "Simulate the flash loan sequence on a fork before sending it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if a flash loan is not repaid in the same transaction?",
        "a": "If a flash loan is not repaid with the required fee by the end of the transaction, the protocol reverts the whole transaction, so no funds move and only the gas is lost. That atomic check is what lets lenders hand out large amounts without collateral, because the loan and its repayment are in one atomic unit."
      },
      {
        "q": "Does the lender lose money if the borrower fails?",
        "a": "No, the transaction reverts and the lender's funds never leave."
      },
      {
        "q": "What does it cost to fail?",
        "a": "Only the gas used up to the revert, and no loan funds ever leave the lender."
      },
      {
        "q": "Can a flash loan be repaid in another asset?",
        "a": "Some protocols require the same asset, others support a supported collateral or debt asset."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-morpho-blue-health-factor-liquidation.html",
        "t": "How is health factor and liquidation checked in Morpho Blue?",
        "d": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price…"
      },
      {
        "h": "/qa/crypto-morpho-blue-lltv-liquidation-loan-to-value.html",
        "t": "What is LLTV in a Morpho Blue market?",
        "d": "Each Morpho Blue market is defined by its loan token, collateral token, oracle, LLTV and interest rate model. The LLTV (liquidation…"
      }
    ]
  },
  {
    "slug": "crypto-vault-virtual-shares-inflation-defense",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "How do virtual shares prevent an ERC-4626 vault inflation attack?",
    "shortQ": "An attacker can donate assets to a vault with very few shares to inflate the share price and make a later depositor lose funds to rounding; virtual shares and a decimals offset make the vault imagine extra shares and assets so the attacker needs a much larger donation. OpenZeppelin's ERC-4626 implementation adds these offsets by default for new vaults.",
    "title": "ERC-4626 Virtual Shares Inflation Defense | AutoCat",
    "desc": "An attacker can donate assets to a vault with very few shares to inflate the share price and make a later depositor lose funds to rounding; virtual shares and a decimals offset make the vault imagine…",
    "keywords": "crypto vault virtual shares inflation, defi · lending & vaults, how do virtual shares prevent an erc-4626 vault inflation attack",
    "lede": "Virtual shares dilute the attacker's price impact by adding a constant to the share and asset math, so a donation cannot push a victim's shares to round away.",
    "short": [
      {
        "b": "In short.",
        "t": "An attacker can donate assets to a vault with very few shares to inflate the share price and make a later depositor lose funds to rounding; virtual shares and a decimals offset make the vault imagine extra shares and assets so the attacker needs a much larger donation."
      },
      {
        "b": "Usual trigger.",
        "t": "A vault without virtual shares was drained by a donation attack on the first deposit."
      },
      {
        "b": "How to resolve it.",
        "t": "Use an audited ERC-4626 implementation with virtual shares and an appropriate decimals offset."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Virtual shares dilute the attacker's price impact by adding a constant to the share and asset math, so a donation cannot push a victim's shares to round away."
        ],
        "code": {
          "lines": [
            "// OpenZeppelin ERC4626 options",
            "_decimalsOffset() -> 0 by default; set e.g. 3 to add virtual shares",
            "shares = assets x (totalSupply + 10**offset) / (totalAssets + 1)",
            "// donation must exceed 1 ether-equivalent x 10**offset to matter"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A vault without virtual shares was drained by a donation attack on the first deposit.",
          "The decimals offset was set to zero and the vault stayed exposed to the inflation attack.",
          "The attacker's donation was large enough to overcome the offset and the vault needed a higher offset."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an audited ERC-4626 implementation with virtual shares and an appropriate decimals offset.",
          "Seed the vault with a minimum initial deposit when deploying.",
          "Check the offset against the decimals of the underlying asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do virtual shares prevent an ERC-4626 vault inflation attack?",
        "a": "An attacker can donate assets to a vault with very few shares to inflate the share price and make a later depositor lose funds to rounding; virtual shares and a decimals offset make the vault imagine extra shares and assets so the attacker needs a much larger donation. OpenZeppelin's ERC-4626 implementation adds these offsets by default for new vaults."
      },
      {
        "q": "Is the offset a full fix?",
        "a": "It makes the attack economically impractical rather than mathematically impossible."
      },
      {
        "q": "What does the decimals offset change?",
        "a": "It scales the share decimals relative to the asset, adding virtual shares and assets to the math."
      },
      {
        "q": "Does it affect users?",
        "a": "Share amounts may show more decimals and the exchange rate math changes slightly."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-liquidation-bonus-close-factor.html",
        "t": "How does Aave v3 liquidation bonus and close factor work?",
        "d": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a…"
      },
      {
        "h": "/qa/crypto-aave-v3-health-factor-calculation.html",
        "t": "How is the health factor calculated on Aave v3?",
        "d": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency. HF above 1 means the…"
      }
    ]
  },
  {
    "slug": "crypto-vault-dead-shares-first-deposit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What are dead shares in a vault's first deposit?",
    "shortQ": "Dead shares are a small number of shares minted to a burn address or locked on the vault's first deposit so that total supply never starts at zero and an attacker cannot own the whole supply with a tiny deposit. They act as a permanent seed that makes share price manipulation harder, and the vault's redeem math still works because those shares are never redeemed.",
    "title": "Vault Dead Shares: First Deposit Protection | AutoCat",
    "desc": "Dead shares are a small number of shares minted to a burn address or locked on the vault's first deposit so that total supply never starts at zero and an attacker cannot own the whole supply with a…",
    "keywords": "crypto vault dead shares first, defi · lending & vaults, what are dead shares in a vault's first deposit",
    "lede": "Locking a minimal first share amount removes the zero-supply edge case that inflation attacks exploit.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Dead shares are a small number of shares minted to a burn address or locked on the vault's first deposit so that total supply never starts at zero and an attacker cannot own the whole supply with a tiny deposit."
      },
      {
        "b": "Common trigger.",
        "t": "The vault was deployed without a seed and the first depositor was targeted for the inflation attack."
      },
      {
        "b": "What fixes it.",
        "t": "Seed a new vault with a small locked deposit or use virtual shares."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Locking a minimal first share amount removes the zero-supply edge case that inflation attacks exploit."
        ],
        "code": {
          "lines": [
            "first deposit: deposit(minAmount), mint shares to 0x...dead",
            "// or OpenZeppelin's virtual shares equivalent",
            "totalSupply stays > 0 from the start"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The vault was deployed without a seed and the first depositor was targeted for the inflation attack.",
          "The dead shares were minted to an address the team controlled and later redeemed.",
          "The seed deposit was too small compared with the asset decimals and the offset was needed too."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Seed a new vault with a small locked deposit or use virtual shares.",
          "Burn the seed shares or send them to an unrecoverable address.",
          "Combine seeding with a decimals offset for stronger protection."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are dead shares in a vault's first deposit?",
        "a": "Dead shares are a small number of shares minted to a burn address or locked on the vault's first deposit so that total supply never starts at zero and an attacker cannot own the whole supply with a tiny deposit. They act as a permanent seed that makes share price manipulation harder, and the vault's redeem math still works because those shares are never redeemed."
      },
      {
        "q": "Do dead shares have value?",
        "a": "They represent a tiny part of the vault that is never redeemed, so the value stays in the vault for other holders."
      },
      {
        "q": "Can dead shares be recovered?",
        "a": "Not if they were burned or sent to a provably unrecoverable address."
      },
      {
        "q": "Is this enough without an offset?",
        "a": "It helps, but virtual shares are the more robust modern defense."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-aave-v3-umbrella-safety-module.html",
        "t": "How does the Aave safety module / Umbrella cover bad debt?",
        "d": "Aave stakers can lock AAVE (or GHO/USDC in the newer Umbrella design) in a safety module; if the protocol has a shortfall (bad debt), the…"
      },
      {
        "h": "/qa/crypto-aave-v3-credit-delegation-allowance.html",
        "t": "How does credit delegation work on Aave v3?",
        "d": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral. The…"
      }
    ]
  },
  {
    "slug": "crypto-vault-converttoshares-rounds-down",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why do ERC-4626 previewDeposit and convertToShares round down?",
    "shortQ": "The ERC-4626 standard requires functions that work against the user's interest to round in the vault's favor and functions that favor the user to round down, so deposit and mint computations round down shares and withdraw and redeem functions round up the assets required. This rounding rule protects the vault from being drained one wei at a time and is part of the standard's security requirements.",
    "title": "ERC-4626 Rounding Direction Rules | AutoCat",
    "desc": "The ERC-4626 standard requires functions that work against the user's interest to round in the vault's favor and functions that favor the user to round down, so deposit and mint computations round…",
    "keywords": "crypto vault converttoshares rounds down, defi · lending & vaults, why do erc-4626 previewdeposit and converttoshares round down",
    "lede": "The spec fixes rounding directions so every wei of rounding error falls on the user, preventing repeated rounding exploits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The ERC-4626 standard requires functions that work against the user's interest to round in the vault's favor and functions that favor the user to round down, so deposit and mint computations round down shares and withdraw and redeem functions round up the assets required."
      },
      {
        "b": "Most common cause.",
        "t": "A custom vault rounded shares up on deposit and a repeated deposit/withdraw loop drained a small amount."
      },
      {
        "b": "The fix.",
        "t": "Follow the ERC-4626 rounding directions exactly in custom implementations."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The spec fixes rounding directions so every wei of rounding error falls on the user, preventing repeated rounding exploits."
        ],
        "code": {
          "lines": [
            "previewDeposit -> shares round DOWN",
            "previewMint -> assets round UP",
            "previewWithdraw -> shares round UP",
            "previewRedeem -> assets round DOWN"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A custom vault rounded shares up on deposit and a repeated deposit/withdraw loop drained a small amount.",
          "An integration compared convertToShares with previewDeposit and found the off-by-one difference.",
          "The vault's math used integer division without the standard's rounding direction."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Follow the ERC-4626 rounding directions exactly in custom implementations.",
          "Use preview functions for exact amounts a call will use.",
          "Audit any custom vault math for rounding in the user's favor."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do ERC-4626 previewDeposit and convertToShares round down?",
        "a": "The ERC-4626 standard requires functions that work against the user's interest to round in the vault's favor and functions that favor the user to round down, so deposit and mint computations round down shares and withdraw and redeem functions round up the assets required. This rounding rule protects the vault from being drained one wei at a time and is part of the standard's security requirements."
      },
      {
        "q": "Do convertToShares and previewDeposit differ?",
        "a": "They are close but previewDeposit is the amount a deposit call would mint with current exchange rate."
      },
      {
        "q": "Can rounding be off by more than one wei?",
        "a": "The standard allows only the rounding that follows from integer division of the exchange rate."
      },
      {
        "q": "Is this a common exploit?",
        "a": "Rounding exploits are a known class, which is why the standard fixes direction."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      },
      {
        "h": "/qa/crypto-euler-v2-evc-account-vault.html",
        "t": "What is Euler v2's EVC (Ethereum Vault Connector)?",
        "d": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault…"
      }
    ]
  },
  {
    "slug": "crypto-vault-withdraw-vs-redeem-erc4626",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What is the difference between withdraw and redeem in ERC-4626?",
    "shortQ": "withdraw takes an amount of assets and burns the shares needed to release them, while redeem takes an exact amount of shares and returns the assets those shares are worth. Use withdraw when you want a specific amount of the underlying and redeem when you want to close your entire share position.",
    "title": "ERC-4626: withdraw vs redeem | AutoCat",
    "desc": "withdraw takes an amount of assets and burns the shares needed to release them, while redeem takes an exact amount of shares and returns the assets those shares are worth.",
    "keywords": "crypto vault withdraw vs redeem, defi · lending & vaults, what is the difference between withdraw and redeem in erc-4626",
    "lede": "One function is denominated in assets and the other in shares, and each computes the other side from the vault's exchange rate.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "withdraw takes an amount of assets and burns the shares needed to release them, while redeem takes an exact amount of shares and returns the assets those shares are worth."
      },
      {
        "b": "Why it happens.",
        "t": "The user called withdraw with a share amount and received a much smaller asset amount."
      },
      {
        "b": "What to do.",
        "t": "Use withdraw for an exact asset amount and redeem for an exact share amount."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "One function is denominated in assets and the other in shares, and each computes the other side from the vault's exchange rate."
        ],
        "code": {
          "lines": [
            "withdraw(assets, receiver, owner) -> burns shares",
            "redeem(shares, receiver, owner) -> returns assets",
            "// close position: redeem(balanceOf(owner))"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user called withdraw with a share amount and received a much smaller asset amount.",
          "redeem was given the asset amount and a tiny number of shares were burned.",
          "The full exit used withdraw with a rounded asset amount and left a few shares behind."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use withdraw for an exact asset amount and redeem for an exact share amount.",
          "To close a position call redeem with your full share balance.",
          "Check the preview functions for the amounts each call would use."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between withdraw and redeem in ERC-4626?",
        "a": "withdraw takes an amount of assets and burns the shares needed to release them, while redeem takes an exact amount of shares and returns the assets those shares are worth. Use withdraw when you want a specific amount of the underlying and redeem when you want to close your entire share position."
      },
      {
        "q": "Which is better for a full exit?",
        "a": "redeem with all your shares, because it burns the exact balance and returns the assets."
      },
      {
        "q": "Does withdraw require an approval?",
        "a": "It requires the caller to be the owner or an approved spender for the shares."
      },
      {
        "q": "Do both have the same fee?",
        "a": "Any vault fee is applied in the vault's internal accounting for both paths."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      },
      {
        "h": "/qa/crypto-euler-v2-evc-account-vault.html",
        "t": "What is Euler v2's EVC (Ethereum Vault Connector)?",
        "d": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault…"
      }
    ]
  },
  {
    "slug": "crypto-vault-withdraw-slippage-limit-revert",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why does my vault withdrawal revert with a slippage limit error?",
    "shortQ": "A vault withdrawal can include a minimum assets out or maximum shares in parameter, and it reverts when the exchange rate has moved against that limit since the quote, for example after fees or a loss was realized. Retry with a fresh quote or a looser limit if you accept the new exchange rate.",
    "title": "Vault Withdraw Reverts: Slippage Limit | AutoCat",
    "desc": "A vault withdrawal can include a minimum assets out or maximum shares in parameter, and it reverts when the exchange rate has moved against that limit since the quote, for example after fees or a…",
    "keywords": "crypto vault withdraw slippage limit, defi · lending & vaults, why does my vault withdrawal revert with a slippage limit error",
    "lede": "Vaults with slippage guards compare the actual assets out with the limit you passed, so a changed share price makes the call revert.",
    "short": [
      {
        "b": "In short.",
        "t": "A vault withdrawal can include a minimum assets out or maximum shares in parameter, and it reverts when the exchange rate has moved against that limit since the quote, for example after fees or a loss was realized."
      },
      {
        "b": "Usual trigger.",
        "t": "The vault's share price moved between the quote and the transaction."
      },
      {
        "b": "How to resolve it.",
        "t": "Refresh the quote right before sending and set a realistic minimum out."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Vaults with slippage guards compare the actual assets out with the limit you passed, so a changed share price makes the call revert."
        ],
        "code": {
          "lines": [
            "vault.redeem(shares, receiver, owner, { minAssetsOut })",
            "require(assetsOut >= minAssetsOut)",
            "// refresh quote and set a realistic limit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The vault's share price moved between the quote and the transaction.",
          "A fee was charged in the same block and the output fell below the minimum.",
          "The slippage limit was copied from another vault with a different exchange rate."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Refresh the quote right before sending and set a realistic minimum out.",
          "Read the vault's current share price via convertToAssets before setting the limit.",
          "Check whether a fee or profit unlock changed the price in the same block."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my vault withdrawal revert with a slippage limit error?",
        "a": "A vault withdrawal can include a minimum assets out or maximum shares in parameter, and it reverts when the exchange rate has moved against that limit since the quote, for example after fees or a loss was realized. Retry with a fresh quote or a looser limit if you accept the new exchange rate."
      },
      {
        "q": "Is a vault withdrawal always at the current share price?",
        "a": "Yes, the call converts at the exchange rate at the moment of execution."
      },
      {
        "q": "Can a vault lose value?",
        "a": "Yes, if the strategy has a loss the share price falls and assets out are lower."
      },
      {
        "q": "Should I set the minimum to zero?",
        "a": "That removes protection against a changed share price, which is risky in busy blocks."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-morpho-blue-permissionless-market-creation.html",
        "t": "Can anyone create a Morpho Blue market?",
        "d": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM.…"
      },
      {
        "h": "/qa/crypto-morpho-blue-supply-collateral-withdraw.html",
        "t": "How do supply, collateral and withdraw work in Morpho Blue?",
        "d": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against…"
      }
    ]
  },
  {
    "slug": "crypto-vault-locked-profit-earned-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What does locked profit mean in a vault?",
    "shortQ": "In Yearn-style vaults the strategy's reported profit is locked and released linearly over a period, so the share price rises smoothly instead of jumping at a harvest. Locked profit prevents an attacker from depositing just before a harvest to capture profit they did not earn and from front-running the share price change.",
    "title": "Locked Profit in DeFi Vaults Explained | AutoCat",
    "desc": "In Yearn-style vaults the strategy's reported profit is locked and released linearly over a period, so the share price rises smoothly instead of jumping at a harvest.",
    "keywords": "crypto vault locked profit earned, defi · lending & vaults, what does locked profit mean in a vault",
    "lede": "Locked profit is a smoothing mechanism: gains are vested over time before they count fully in the share price.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "In Yearn-style vaults the strategy's reported profit is locked and released linearly over a period, so the share price rises smoothly instead of jumping at a harvest."
      },
      {
        "b": "Common trigger.",
        "t": "A depositor sold right after a harvest and did not see the full profit because it was still locked."
      },
      {
        "b": "What fixes it.",
        "t": "Understand that profits show up gradually during the unlock period."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Locked profit is a smoothing mechanism: gains are vested over time before they count fully in the share price."
        ],
        "code": {
          "lines": [
            "lockedProfitDegradation = fraction per second",
            "profit unlocks linearly over the configured period",
            "sharePrice uses freeFunds = totalAssets - lockedProfit"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A depositor sold right after a harvest and did not see the full profit because it was still locked.",
          "The vault's share price stayed flat for a while as locked profit was gradually released.",
          "The user compared a vault's APY with the locked share price and thought it was underperforming."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Understand that profits show up gradually during the unlock period.",
          "Check the vault's locked profit settings and unlock period.",
          "Do not expect an instant share price jump at harvest."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does locked profit mean in a vault?",
        "a": "In Yearn-style vaults the strategy's reported profit is locked and released linearly over a period, so the share price rises smoothly instead of jumping at a harvest. Locked profit prevents an attacker from depositing just before a harvest to capture profit they did not earn and from front-running the share price change."
      },
      {
        "q": "Is locked profit lost?",
        "a": "No, it is released over time and increases the share price during the unlock period."
      },
      {
        "q": "What is lockedProfitDegradation?",
        "a": "It is the per-second rate at which locked profit is released back into the share price."
      },
      {
        "q": "Does the unlock period vary?",
        "a": "Yes, each vault sets its own period, commonly around a few hours."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-aave-v3-isolation-mode-debt-ceiling.html",
        "t": "What is isolation mode and the debt ceiling on Aave v3?",
        "d": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in…"
      },
      {
        "h": "/qa/crypto-aave-v3-health-factor-calculation.html",
        "t": "How is the health factor calculated on Aave v3?",
        "d": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency. HF above 1 means the…"
      }
    ]
  },
  {
    "slug": "crypto-vault-deposit-cap-reached",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why does my deposit revert because the vault cap is reached?",
    "shortQ": "Many vaults have a deposit limit set by the strategy or the protocol to keep total assets within what the strategy can manage and what the risk model allows. When total assets plus your deposit would exceed the cap, the deposit reverts or is limited to the remaining space; wait for the cap to be raised or for other depositors to withdraw.",
    "title": "Vault Deposit Cap Reached: Why | AutoCat",
    "desc": "Many vaults have a deposit limit set by the strategy or the protocol to keep total assets within what the strategy can manage and what the risk model allows.",
    "keywords": "crypto vault deposit cap reached, defi · lending & vaults, why does my deposit revert because the vault cap is reached",
    "lede": "A deposit limit is a governance or configuration parameter that caps total assets, and deposits beyond the remaining room revert.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Many vaults have a deposit limit set by the strategy or the protocol to keep total assets within what the strategy can manage and what the risk model allows."
      },
      {
        "b": "Most common cause.",
        "t": "The vault was at its cap after a large deposit earlier that day."
      },
      {
        "b": "The fix.",
        "t": "Check the remaining cap before depositing and try a smaller amount."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "A deposit limit is a governance or configuration parameter that caps total assets, and deposits beyond the remaining room revert."
        ],
        "code": {
          "lines": [
            "require(totalAssets + newDeposit <= depositLimit)",
            "remaining = depositLimit - totalAssets",
            "// try a smaller amount or wait for cap raise/withdrawals"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The vault was at its cap after a large deposit earlier that day.",
          "The vault's cap was lowered by governance and deposits stopped.",
          "The deposit was sized exactly at the cap but the vault's totalAssets included accrued profit."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the remaining cap before depositing and try a smaller amount.",
          "Use another vault or wait for a cap increase.",
          "Remember accrued profit can consume the remaining cap space."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my deposit revert because the vault cap is reached?",
        "a": "Many vaults have a deposit limit set by the strategy or the protocol to keep total assets within what the strategy can manage and what the risk model allows. When total assets plus your deposit would exceed the cap, the deposit reverts or is limited to the remaining space; wait for the cap to be raised or for other depositors to withdraw."
      },
      {
        "q": "Who sets the cap?",
        "a": "The vault's governance or manager sets the deposit limit in the vault configuration."
      },
      {
        "q": "Does the cap affect withdrawals?",
        "a": "No, withdrawals stay available even when the vault is at its deposit cap."
      },
      {
        "q": "Will the cap be raised?",
        "a": "Often when the strategy can absorb more assets, but not guaranteed."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-morpho-blue-supply-collateral-withdraw.html",
        "t": "How do supply, collateral and withdraw work in Morpho Blue?",
        "d": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against…"
      },
      {
        "h": "/qa/crypto-compound-v3-repay-full-account.html",
        "t": "How do I fully repay a Compound v3 borrow including accrued interest?",
        "d": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a…"
      }
    ]
  },
  {
    "slug": "crypto-vault-management-performance-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "What are management and performance fees in a DeFi vault?",
    "shortQ": "A management fee is charged on total assets under management, usually per year and taken gradually, while a performance fee is charged on the profit a strategy earns, taken when profit is reported. Both reduce the share price return, so a vault's advertised APY should be compared after fees and with the fee parameters read from the contract.",
    "title": "Vault Fees: Management vs Performance | AutoCat",
    "desc": "A management fee is charged on total assets under management, usually per year and taken gradually, while a performance fee is charged on the profit a strategy earns, taken when profit is reported.",
    "keywords": "crypto vault management performance fee, defi · lending & vaults, what are management and performance fees in a defi vault",
    "lede": "Management fees scale with assets over time and performance fees scale with gains, and both come out of what the depositor earns.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A management fee is charged on total assets under management, usually per year and taken gradually, while a performance fee is charged on the profit a strategy earns, taken when profit is reported."
      },
      {
        "b": "Why it happens.",
        "t": "The user compared two vaults by gross strategy return and ignored the fee difference."
      },
      {
        "b": "What to do.",
        "t": "Read the management and performance fee parameters from the vault contract or docs."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Management fees scale with assets over time and performance fees scale with gains, and both come out of what the depositor earns."
        ],
        "code": {
          "lines": [
            "managementFee: annual % of totalAssets (accrued per second)",
            "performanceFee: % of profit at harvest/report",
            "net return = gross return - mgmt fee - perf fee on gains"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user compared two vaults by gross strategy return and ignored the fee difference.",
          "A performance fee was charged at harvest and the share price jump was smaller than expected.",
          "The vault's fee parameters were updated by governance and the disclosed fee changed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the management and performance fee parameters from the vault contract or docs.",
          "Compare vaults on net returns after fees.",
          "Check whether fees can be changed by governance before depositing a large amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are management and performance fees in a DeFi vault?",
        "a": "A management fee is charged on total assets under management, usually per year and taken gradually, while a performance fee is charged on the profit a strategy earns, taken when profit is reported. Both reduce the share price return, so a vault's advertised APY should be compared after fees and with the fee parameters read from the contract."
      },
      {
        "q": "When is the management fee charged?",
        "a": "It accrues continuously against the vault's total assets rather than in one lump withdrawal."
      },
      {
        "q": "Does a performance fee apply to losses?",
        "a": "No, it applies to positive profit reported by the strategy, not to losses."
      },
      {
        "q": "Are fees shown in the share price?",
        "a": "Yes, fees reduce the vault's assets and therefore the share price per share."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-aave-v3-supply-apy-formula.html",
        "t": "How is the supply APY calculated on Aave v3?",
        "d": "Aave's supply APY comes from the liquidity rate, which is derived from the borrow rate, the utilization of the reserve and the reserve…"
      },
      {
        "h": "/qa/crypto-aave-v3-cross-chain-debt-repay.html",
        "t": "How do I repay an Aave v3 loan on the correct chain?",
        "d": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call…"
      }
    ]
  },
  {
    "slug": "crypto-vault-withdraw-queue-timelock",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Lending & Vaults",
    "question": "Why does a vault have a withdrawal queue or timelock?",
    "shortQ": "A withdrawal queue is used when the vault's assets are deployed in illiquid strategies, so withdrawal requests are processed over one or more epochs as the strategy frees liquidity; a timelock delays execution of withdrawals or governance actions to prevent front-running or abuse. Both mean the exit is not instant and the request must be managed and claimed.",
    "title": "Vault Withdrawal Queue and Timelock | AutoCat",
    "desc": "A withdrawal queue is used when the vault's assets are deployed in illiquid strategies, so withdrawal requests are processed over one or more epochs as the strategy frees liquidity; a timelock delays…",
    "keywords": "crypto vault withdraw queue timelock, defi · lending & vaults, why does a vault have a withdrawal queue or timelock",
    "lede": "Queues and timelocks trade instant liquidity for protection against bank runs and governance attacks.",
    "short": [
      {
        "b": "In short.",
        "t": "A withdrawal queue is used when the vault's assets are deployed in illiquid strategies, so withdrawal requests are processed over one or more epochs as the strategy frees liquidity; a timelock delays execution of withdrawals or governance actions to prevent front-running or abuse."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expected an instant exit and did not see the request needing a claim later."
      },
      {
        "b": "How to resolve it.",
        "t": "Request the withdrawal and note the epoch or timelock and the claim step."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Queues and timelocks trade instant liquidity for protection against bank runs and governance attacks."
        ],
        "code": {
          "lines": [
            "requestWithdrawal(shares) -> requestId",
            "// epoch or timelock period passes",
            "claimWithdrawal(requestId) -> assets",
            "// some vaults allow cancel before processing"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected an instant exit and did not see the request needing a claim later.",
          "The withdrawal request was processed in the next epoch and the assets were at a different price.",
          "A timelock protected governance actions but delayed the user's own exit."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Request the withdrawal and note the epoch or timelock and the claim step.",
          "Claim the assets after the period and check whether the request can be cancelled.",
          "Plan liquidity needs around the queue period rather than assuming instant exit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a vault have a withdrawal queue or timelock?",
        "a": "A withdrawal queue is used when the vault's assets are deployed in illiquid strategies, so withdrawal requests are processed over one or more epochs as the strategy frees liquidity; a timelock delays execution of withdrawals or governance actions to prevent front-running or abuse. Both mean the exit is not instant and the request must be managed and claimed."
      },
      {
        "q": "Is the withdrawal guaranteed?",
        "a": "The request is processed when liquidity is available, usually at the next epoch."
      },
      {
        "q": "Can I cancel a request?",
        "a": "Many implementations allow cancelling before the request is processed."
      },
      {
        "q": "Why not just keep assets liquid?",
        "a": "Illiquid strategies can yield more but need a queue to avoid forced selling."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-compound-v3-repay-full-account.html",
        "t": "How do I fully repay a Compound v3 borrow including accrued interest?",
        "d": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a…"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-dex-router-exactinput-vs-exactoutput",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What is the difference between exactInput and exactOutput swap functions?",
    "shortQ": "exactInput specifies the exact amount you are selling and accepts at least a minimum amount out, while exactOutput specifies the exact amount you want to receive and sets a maximum amount in. Exact output is harder to protect against price moves because the input can grow toward the maximum, so most users and aggregators use exact input single or multi-hop swaps.",
    "title": "DEX Swap: exactInput vs exactOutput | AutoCat",
    "desc": "exactInput specifies the exact amount you are selling and accepts at least a minimum amount out, while exactOutput specifies the exact amount you want to receive and sets a maximum amount in.",
    "keywords": "crypto dex router exactinput vs, defi · dex & liquidity, what is the difference between exactinput and exactoutput swap functions",
    "lede": "The two swap families fix one side of the trade and bound the other, which changes how slippage shows up in the parameters.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "exactInput specifies the exact amount you are selling and accepts at least a minimum amount out, while exactOutput specifies the exact amount you want to receive and sets a maximum amount in."
      },
      {
        "b": "Common trigger.",
        "t": "The exact output swap used a max input that was too low and reverted when the price moved."
      },
      {
        "b": "What fixes it.",
        "t": "Use an exact input swap with a realistic minimum amount out for normal trades."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The two swap families fix one side of the trade and bound the other, which changes how slippage shows up in the parameters."
        ],
        "code": {
          "lines": [
            "exactInputSingle({ amountIn, amountOutMinimum, fee, tokenIn, tokenOut, sqrtPriceLimitX96 })",
            "exactOutputSingle({ amountOut, amountInMaximum, ... })",
            "// user usually wants exact amount in with a min out"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exact output swap used a max input that was too low and reverted when the price moved.",
          "The exact input swap was given an amount in and the user expected exact output.",
          "The router's exact output params were ordered differently in the multi-hop path and the call reverted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use an exact input swap with a realistic minimum amount out for normal trades.",
          "Set amountInMaximum generously when using exact output.",
          "Read the router's parameter order from the ABI before building a manual call."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between exactInput and exactOutput swap functions?",
        "a": "exactInput specifies the exact amount you are selling and accepts at least a minimum amount out, while exactOutput specifies the exact amount you want to receive and sets a maximum amount in. Exact output is harder to protect against price moves because the input can grow toward the maximum, so most users and aggregators use exact input single or multi-hop swaps."
      },
      {
        "q": "Which is better for buying a specific token amount?",
        "a": "Exact output guarantees the amount received but caps the amount you spend."
      },
      {
        "q": "Does the router take the other side from my balance?",
        "a": "Yes, the router pulls the input tokens from you with a transferFrom on the allowance."
      },
      {
        "q": "Is sqrtPriceLimitX96 needed?",
        "a": "It is optional and limits how far the pool price can move in one swap."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        "t": "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
        "d": "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app…"
      },
      {
        "h": "/qa/crypto-il-vs-lp-fees-breakeven.html",
        "t": "How do I know if LP fees beat impermanent loss?",
        "d": "Compare the fees you expect to earn over your holding period (fee APR × time, based on pool volume, fee tier and your share of liquidity)…"
      }
    ]
  },
  {
    "slug": "crypto-dex-swap-minimum-amount-out-slippage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How do I set amountOutMinimum to protect a swap without failing often?",
    "shortQ": "amountOutMinimum is the floor below which the swap reverts, usually set from a quote times one minus your slippage tolerance, so a stable pair might use 0.1 percent and a volatile low-liquidity pair a few percent. Too tight and the swap reverts on normal block moves, too loose and it can be sandwiched, so set it from the quote and current price impact.",
    "title": "Setting amountOutMinimum for Safe Slippage | AutoCat",
    "desc": "amountOutMinimum is the floor below which the swap reverts, usually set from a quote times one minus your slippage tolerance, so a stable pair might use 0.1 percent and a volatile low-liquidity pair…",
    "keywords": "crypto dex swap minimum amount, defi · dex & liquidity, how do i set amountoutminimum to protect a swap without failing often",
    "lede": "The minimum amount out is the swap's slippage protection and is derived from a fresh quote and your tolerance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "amountOutMinimum is the floor below which the swap reverts, usually set from a quote times one minus your slippage tolerance, so a stable pair might use 0.1 percent and a volatile low-liquidity pair a few percent."
      },
      {
        "b": "Most common cause.",
        "t": "The minimum was set to zero and the swap was sandwiched for most of its value."
      },
      {
        "b": "The fix.",
        "t": "Quote right before the swap and derive amountOutMinimum from that quote and your tolerance."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The minimum amount out is the swap's slippage protection and is derived from a fresh quote and your tolerance."
        ],
        "code": {
          "lines": [
            "quoteOut = quoter.quoteExactInput(...)",
            "minOut = quoteOut * (10000 - slippageBps) / 10000",
            "// stable pair: 10 bps; volatile thin pool: 100-300 bps"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The minimum was set to zero and the swap was sandwiched for most of its value.",
          "The tolerance was too tight and the swap reverted as the pool price moved one block.",
          "The quote was a minute old when the minimum was computed and the price had already moved."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Quote right before the swap and derive amountOutMinimum from that quote and your tolerance.",
          "Use tighter tolerance for stable pairs and wider for thin volatile pools.",
          "Prefer an MEV-protected route for large swaps to reduce sandwich risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set amountOutMinimum to protect a swap without failing often?",
        "a": "amountOutMinimum is the floor below which the swap reverts, usually set from a quote times one minus your slippage tolerance, so a stable pair might use 0.1 percent and a volatile low-liquidity pair a few percent. Too tight and the swap reverts on normal block moves, too loose and it can be sandwiched, so set it from the quote and current price impact."
      },
      {
        "q": "What is a normal slippage tolerance?",
        "a": "Around 0.1 to 0.5 percent for liquid pairs and higher for volatile or thin pools."
      },
      {
        "q": "Does a higher minimum cause failures?",
        "a": "A minimum closer to the quote fails more often when the price moves."
      },
      {
        "q": "Is price impact the same as slippage?",
        "a": "Price impact is your own trade moving the pool price; slippage is the difference between quote and execution."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-1inch-fusion-order-expired.html",
        "t": "Why did my 1inch Fusion order expire or not get filled?",
        "d": "A 1inch Fusion order is a gasless intent a market maker fills within an auction window; if no resolver can fill it at a profit inside your…"
      },
      {
        "h": "/qa/crypto-cowswap-mev-protection-pending.html",
        "t": "Why is my CoW Swap order pending so long, and is it stuck?",
        "d": "A CoW Swap order rests off-chain and is settled in a batch auction when a solver matches it; pending means no solver has settled it yet at…"
      }
    ]
  },
  {
    "slug": "crypto-dex-price-impact-vs-slippage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What is the difference between price impact and slippage on a DEX?",
    "shortQ": "Price impact is how much your own trade moves the pool price because of its size relative to liquidity, and slippage is the difference between the quoted price and the price you actually get due to other trades and block changes. Price impact can be estimated from pool depth before you trade, while slippage comes from the market moving between quote and execution.",
    "title": "Price Impact vs Slippage: The Difference | AutoCat",
    "desc": "Price impact is how much your own trade moves the pool price because of its size relative to liquidity, and slippage is the difference between the quoted price and the price you actually get due to…",
    "keywords": "crypto dex price impact vs, defi · dex & liquidity, what is the difference between price impact and slippage on a dex",
    "lede": "Impact is deterministic from your trade size against the pool curve, while slippage is the uncertainty from other activity.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Price impact is how much your own trade moves the pool price because of its size relative to liquidity, and slippage is the difference between the quoted price and the price you actually get due to other trades and block changes."
      },
      {
        "b": "Why it happens.",
        "t": "A large trade in a thin pool moved the price and the user thought it was slippage."
      },
      {
        "b": "What to do.",
        "t": "Check price impact before a large trade and split or route through deeper pools if it is high."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Impact is deterministic from your trade size against the pool curve, while slippage is the uncertainty from other activity."
        ],
        "code": {
          "lines": [
            "priceImpact ~ amountIn / (reserveIn + amountIn)  (x*y=k pools)",
            "slippage = executedPrice - quotedPrice",
            "// split large trades to reduce impact"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A large trade in a thin pool moved the price and the user thought it was slippage.",
          "The quote showed low impact but the executed price was worse because of a sandwich.",
          "The trade split into smaller amounts used the same route and the impact was similar."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check price impact before a large trade and split or route through deeper pools if it is high.",
          "Set amountOutMinimum to protect against slippage between quote and execution.",
          "Use aggregators to split orders across pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between price impact and slippage on a DEX?",
        "a": "Price impact is how much your own trade moves the pool price because of its size relative to liquidity, and slippage is the difference between the quoted price and the price you actually get due to other trades and block changes. Price impact can be estimated from pool depth before you trade, while slippage comes from the market moving between quote and execution."
      },
      {
        "q": "Can price impact be avoided?",
        "a": "Only by trading a smaller size or through deeper liquidity; it is the cost of moving the pool."
      },
      {
        "q": "Is slippage a fee?",
        "a": "No, it is a difference in execution price, not a fee paid to anyone."
      },
      {
        "q": "What impact is high?",
        "a": "Often above a few percent, depending on the pair's depth and the trader's tolerance."
      }
    ],
    "links": [
      {
        "h": "/glossary/impermanent-loss.html",
        "t": "Impermanent loss",
        "d": "What a liquidity position loses when the price ratio moves."
      },
      {
        "h": "/qa/crypto-curve-tricrypto-ng-pool.html",
        "t": "What is a Curve tricrypto-ng pool and how is it priced?",
        "d": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price…"
      },
      {
        "h": "/qa/crypto-pendle-market-expiry-settlement.html",
        "t": "What happens when a Pendle market expires?",
        "d": "At a Pendle market's expiry (maturity timestamp), trading stops and the market settles: PT can be redeemed 1:1 for SY (the underlying yield…"
      }
    ]
  },
  {
    "slug": "crypto-dex-lp-fees-accrual-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How do liquidity providers earn fees and how is it calculated?",
    "shortQ": "Each swap pays a fee that is added to the pool's reserves, so every LP's share of the pool grows proportionally without a separate claim transaction in constant-product AMMs. Your earnings are your share of pool fees over time, proportional to your liquidity share, and in Uniswap v3 they accrue per position and are collected from the position NFT.",
    "title": "How LP Fees Accrue on a DEX | AutoCat",
    "desc": "Each swap pays a fee that is added to the pool's reserves, so every LP's share of the pool grows proportionally without a separate claim transaction in constant-product AMMs.",
    "keywords": "crypto dex lp fees accrual, defi · dex & liquidity, how do liquidity providers earn fees and how is it calculated",
    "lede": "Fees stay in the pool and are distributed to LPs by their share of liquidity, with v3 collecting per position.",
    "short": [
      {
        "b": "In short.",
        "t": "Each swap pays a fee that is added to the pool's reserves, so every LP's share of the pool grows proportionally without a separate claim transaction in constant-product AMMs."
      },
      {
        "b": "Usual trigger.",
        "t": "The LP expected a separate fee payout and did not see one because fees stay in the pool reserves."
      },
      {
        "b": "How to resolve it.",
        "t": "In v2, see earnings through the growing value of your LP tokens."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Fees stay in the pool and are distributed to LPs by their share of liquidity, with v3 collecting per position."
        ],
        "code": {
          "lines": [
            "v2: fees accrue in reserves -> LP token value grows",
            "v3: feesOwed per position -> collect() from the NFT",
            "lpFeeApr = volume x feeTier x yourShare / yourTVL"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The LP expected a separate fee payout and did not see one because fees stay in the pool reserves.",
          "In v3 the fees were uncollected because the position had not called collect.",
          "The LP used the pool's total volume and forgot their share was only part of the liquidity."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "In v2, see earnings through the growing value of your LP tokens.",
          "In v3, call collect on the position NFT to withdraw accrued fees.",
          "Estimate APR from volume, fee tier and your share of liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do liquidity providers earn fees and how is it calculated?",
        "a": "Each swap pays a fee that is added to the pool's reserves, so every LP's share of the pool grows proportionally without a separate claim transaction in constant-product AMMs. Your earnings are your share of pool fees over time, proportional to your liquidity share, and in Uniswap v3 they accrue per position and are collected from the position NFT."
      },
      {
        "q": "Are fees paid in both pool tokens?",
        "a": "Yes, they accrue in the pool's token composition and you receive them in that mix."
      },
      {
        "q": "Do I need to claim in v2?",
        "a": "No, removing liquidity returns the accumulated fees with your share of the pool."
      },
      {
        "q": "Are v3 fees always claimable?",
        "a": "Yes, but if the position is out of range it earns no new fees while out of range."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        "t": "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
        "d": "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app…"
      },
      {
        "h": "/qa/crypto-uniswap-v4-dynamic-fee-pool.html",
        "t": "How does a dynamic fee pool work in Uniswap v4?",
        "d": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by…"
      }
    ]
  },
  {
    "slug": "crypto-dex-add-liquidity-ratio-tokens",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why does adding liquidity need two tokens in a specific ratio?",
    "shortQ": "A constant-product pool holds two tokens at a value ratio set by the pool price, so adding liquidity proportionally requires amounts of both tokens in that same ratio or the router will swap the excess. If you send amounts in a different ratio, one token is left over or swapped, which costs fees and changes your position value.",
    "title": "Adding Liquidity: The Token Ratio Rule | AutoCat",
    "desc": "A constant-product pool holds two tokens at a value ratio set by the pool price, so adding liquidity proportionally requires amounts of both tokens in that same ratio or the router will swap the…",
    "keywords": "crypto dex add liquidity ratio, defi · dex & liquidity, why does adding liquidity need two tokens in a specific ratio",
    "lede": "Liquidity is priced by the pool's current ratio, so the second token amount is computed from the first at that price.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A constant-product pool holds two tokens at a value ratio set by the pool price, so adding liquidity proportionally requires amounts of both tokens in that same ratio or the router will swap the excess."
      },
      {
        "b": "Common trigger.",
        "t": "The user sent too much of one token and the router used only the ratio amount."
      },
      {
        "b": "What fixes it.",
        "t": "Compute the second token amount from the pool ratio and set a small amountDesired buffer."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Liquidity is priced by the pool's current ratio, so the second token amount is computed from the first at that price."
        ],
        "code": {
          "lines": [
            "amountB = amountA x reserveB / reserveA",
            "addLiquidity(tokenA, tokenB, amountADesired, amountBDesired, amountAMin, amountBMin)",
            "// excess is swapped by addLiquidityETH on some routers"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent too much of one token and the router used only the ratio amount.",
          "The min amounts were set at zero and the router rebalanced at a worse price.",
          "The ratio changed between the quote and the transaction and the amounts were off."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the second token amount from the pool ratio and set a small amountDesired buffer.",
          "Set amountAMin and amountBMin to avoid unfavorable rebalancing.",
          "Check the pool's reserves right before adding liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does adding liquidity need two tokens in a specific ratio?",
        "a": "A constant-product pool holds two tokens at a value ratio set by the pool price, so adding liquidity proportionally requires amounts of both tokens in that same ratio or the router will swap the excess. If you send amounts in a different ratio, one token is left over or swapped, which costs fees and changes your position value."
      },
      {
        "q": "Can I add single-sided liquidity?",
        "a": "Not directly in v2; you swap to the ratio first or use a single-sided vault."
      },
      {
        "q": "In v3 can I add within a range?",
        "a": "Yes, v3 positions take any ratio within the chosen price range."
      },
      {
        "q": "What happens to leftover tokens?",
        "a": "Depending on the router, they are kept or swapped, and some routers require the exact ratio."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-uniswap-v4-hooks-before-swap-after-swap.html",
        "t": "What can Uniswap v4 hooks do in a swap?",
        "d": "Hooks are contracts attached to a v4 pool via the hooks address in its PoolKey. They can implement callbacks before and after key actions…"
      },
      {
        "h": "/qa/crypto-pendle-yt-leverage-maturity-zero.html",
        "t": "Why does YT on Pendle decay to zero at maturity?",
        "d": "A YT token claims only the yield generated from its SY from purchase until the market's maturity. As time passes, the remaining yield…"
      }
    ]
  },
  {
    "slug": "crypto-dex-remove-liquidity-impermanent-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why do I get fewer tokens than I deposited when removing liquidity?",
    "shortQ": "A pool's token ratio changes as traders swap, so when you remove liquidity you receive the current ratio of both tokens, which can be worth less than your original deposit in USD if the price diverged. This is impermanent loss realized at withdrawal; if the price returns to the original ratio the loss reverses, but if you exit during divergence you take the difference.",
    "title": "Removing Liquidity: Why the Mix Changed | AutoCat",
    "desc": "A pool's token ratio changes as traders swap, so when you remove liquidity you receive the current ratio of both tokens, which can be worth less than your original deposit in USD if the price…",
    "keywords": "crypto dex remove liquidity impermanent, defi · dex & liquidity, why do i get fewer tokens than i deposited when removing liquidity",
    "lede": "LP positions hold a changing mix, and removal returns the current pool composition rather than what you put in.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pool's token ratio changes as traders swap, so when you remove liquidity you receive the current ratio of both tokens, which can be worth less than your original deposit in USD if the price diverged."
      },
      {
        "b": "Most common cause.",
        "t": "The price of one asset moved a lot and the LP received mostly the other asset."
      },
      {
        "b": "The fix.",
        "t": "Understand impermanent loss before choosing a pair for liquidity."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "LP positions hold a changing mix, and removal returns the current pool composition rather than what you put in."
        ],
        "code": {
          "lines": [
            "removeLiquidity(lpAmount, amountAMin, amountBMin, to, deadline)",
            "// returns the pool's current ratio, not your original ratio",
            "IL = value at withdrawal - value if held"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The price of one asset moved a lot and the LP received mostly the other asset.",
          "The user compared token counts and did not account for the price change.",
          "The LP exited during a big divergence and realized the loss."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Understand impermanent loss before choosing a pair for liquidity.",
          "Set amountAMin and amountBMin to protect the withdrawal from price moves.",
          "Compare LP fees earned against the divergence loss before exiting."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get fewer tokens than I deposited when removing liquidity?",
        "a": "A pool's token ratio changes as traders swap, so when you remove liquidity you receive the current ratio of both tokens, which can be worth less than your original deposit in USD if the price diverged. This is impermanent loss realized at withdrawal; if the price returns to the original ratio the loss reverses, but if you exit during divergence you take the difference."
      },
      {
        "q": "Is the loss ever recovered?",
        "a": "If the price ratio returns to the entry ratio, the loss relative to holding disappears."
      },
      {
        "q": "Do fees offset the loss?",
        "a": "Fees can offset small divergence, which is why pool choice and volume matter."
      },
      {
        "q": "Can I exit without realizing the loss?",
        "a": "The loss exists in the position's value; holding it delays but does not remove the risk."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/crypto-uniswap-v4-pool-not-found-hooks.html",
        "t": "Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?",
        "d": "Uniswap v4 keeps every pool inside one PoolManager contract and identifies a pool by its PoolKey (two currencies, fee, tick spacing and…"
      },
      {
        "h": "/qa/crypto-lp-fee-apr-tvl-calculation.html",
        "t": "How is LP fee APR calculated from volume and TVL?",
        "d": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns…"
      }
    ]
  },
  {
    "slug": "crypto-dex-v3-fee-tiers-choose",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How do I choose the fee tier for a Uniswap v3 pool?",
    "shortQ": "Uniswap v3 pools exist at several fee tiers such as 0.01, 0.05, 0.30 and 1 percent with matching tick spacing, and each pair often has liquidity concentrated in one or two tiers. As a trader pick the tier with the best depth for your size, and as an LP pick the tier where volume and fee income balance the range and impermanent loss risk.",
    "title": "Choosing a Uniswap v3 Fee Tier | AutoCat",
    "desc": "Uniswap v3 pools exist at several fee tiers such as 0.01, 0.05, 0.30 and 1 percent with matching tick spacing, and each pair often has liquidity concentrated in one or two tiers.",
    "keywords": "crypto dex v3 fee tiers, defi · dex & liquidity, how do i choose the fee tier for a uniswap v3 pool",
    "lede": "The fee tier sets the pool's fee and its tick spacing, which changes where liquidity can be placed and how much volume the pool attracts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Uniswap v3 pools exist at several fee tiers such as 0.01, 0.05, 0.30 and 1 percent with matching tick spacing, and each pair often has liquidity concentrated in one or two tiers."
      },
      {
        "b": "Why it happens.",
        "t": "The user traded in a thin high-fee tier while a deeper tier existed."
      },
      {
        "b": "What to do.",
        "t": "Check liquidity depth in each tier for the pair before trading."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The fee tier sets the pool's fee and its tick spacing, which changes where liquidity can be placed and how much volume the pool attracts."
        ],
        "table": {
          "head": [
            "Tier",
            "Typical use"
          ],
          "rows": [
            [
              "0.01%",
              "Stable pairs"
            ],
            [
              "0.05%",
              "Correlated pairs"
            ],
            [
              "0.30%",
              "Volatile pairs"
            ],
            [
              "1.00%",
              "Exotic pairs"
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
          "The user traded in a thin high-fee tier while a deeper tier existed.",
          "The LP chose a fee tier where the pool had almost no volume.",
          "The tick spacing limited how narrow the LP could set the range."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check liquidity depth in each tier for the pair before trading.",
          "As an LP compare volume and fee income across tiers.",
          "Remember the tier's tick spacing limits position granularity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I choose the fee tier for a Uniswap v3 pool?",
        "a": "Uniswap v3 pools exist at several fee tiers such as 0.01, 0.05, 0.30 and 1 percent with matching tick spacing, and each pair often has liquidity concentrated in one or two tiers. As a trader pick the tier with the best depth for your size, and as an LP pick the tier where volume and fee income balance the range and impermanent loss risk."
      },
      {
        "q": "Can the same pair have pools at several fees?",
        "a": "Yes, Uniswap v3 allows a pool per fee tier for the same pair."
      },
      {
        "q": "Which tier is cheapest for traders?",
        "a": "The lowest fee tier usually, but depth matters more for large trades."
      },
      {
        "q": "Who sets the fee tiers?",
        "a": "They are fixed by the protocol and new tiers require governance."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-uniswap-v3-fee-tiers-tick-spacing.html",
        "t": "Which fee tiers and tick spacing does Uniswap v3 use?",
        "d": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200…"
      },
      {
        "h": "/qa/crypto-lp-fee-apr-tvl-calculation.html",
        "t": "How is LP fee APR calculated from volume and TVL?",
        "d": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns…"
      }
    ]
  },
  {
    "slug": "crypto-dex-v3-tick-spacing-range",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why must a Uniswap v3 range align to the tick spacing?",
    "shortQ": "Uniswap v3 positions are defined by ticks and a pool only allows ticks that are multiples of its tick spacing, which is tied to the fee tier, so the lower and upper tick must be valid multiples. A range that does not align reverts or is adjusted by the position manager, and a narrower range earns more fees when in range but goes out of range sooner.",
    "title": "Uniswap v3 Tick Spacing and Range | AutoCat",
    "desc": "Uniswap v3 positions are defined by ticks and a pool only allows ticks that are multiples of its tick spacing, which is tied to the fee tier, so the lower and upper tick must be valid multiples.",
    "keywords": "crypto dex v3 tick spacing, defi · dex & liquidity, why must a uniswap v3 range align to the tick spacing",
    "lede": "Ticks index price in discrete steps and the pool's tick spacing constrains where liquidity can start and end.",
    "short": [
      {
        "b": "In short.",
        "t": "Uniswap v3 positions are defined by ticks and a pool only allows ticks that are multiples of its tick spacing, which is tied to the fee tier, so the lower and upper tick must be valid multiples."
      },
      {
        "b": "Usual trigger.",
        "t": "The range ticks were not multiples of the fee tier's tick spacing and the mint reverted."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the position manager or SDK to snap ticks to the pool's spacing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Ticks index price in discrete steps and the pool's tick spacing constrains where liquidity can start and end."
        ],
        "code": {
          "lines": [
            "tick = log(price) / log(1.0001)",
            "valid ticks: multiples of tickSpacing",
            "v3 position: [tickLower, tickUpper], current tick inside -> earns fees"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The range ticks were not multiples of the fee tier's tick spacing and the mint reverted.",
          "The position went out of range after a small price move and earned no fees.",
          "The range was wider than needed and the capital efficiency was lower than intended."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the position manager or SDK to snap ticks to the pool's spacing.",
          "Pick a range width that fits your view on volatility and rebalancing cost.",
          "Monitor the position and rebalance when the price leaves the range."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must a Uniswap v3 range align to the tick spacing?",
        "a": "Uniswap v3 positions are defined by ticks and a pool only allows ticks that are multiples of its tick spacing, which is tied to the fee tier, so the lower and upper tick must be valid multiples. A range that does not align reverts or is adjusted by the position manager, and a narrower range earns more fees when in range but goes out of range sooner."
      },
      {
        "q": "Does a wider range earn less?",
        "a": "It earns less per unit of liquidity while it stays in range but stays in range longer."
      },
      {
        "q": "What happens out of range?",
        "a": "The position holds one asset and earns no swap fees until the price returns."
      },
      {
        "q": "Can I change the range later?",
        "a": "Yes, by decreasing liquidity and minting a new position or moving the range."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      }
    ]
  },
  {
    "slug": "crypto-dex-concentrated-liquidity-out-of-range",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What does my Uniswap v3 position holding only one token mean?",
    "shortQ": "When the pool price moves above or below your range the position is out of range and all its liquidity is converted into the token on the other side of the range, which is normal behavior rather than an error. The position earns no fees until the price comes back into the range, and that single-token composition is the realized part of your impermanent loss.",
    "title": "Uniswap v3 Position Out of Range: One Token | AutoCat",
    "desc": "When the pool price moves above or below your range the position is out of range and all its liquidity is converted into the token on the other side of the range, which is normal behavior rather than…",
    "keywords": "crypto dex concentrated liquidity out, defi · dex & liquidity, what does my uniswap v3 position holding only one token mean",
    "lede": "A concentrated position sells one asset for the other as the price crosses its range until it is entirely in the other token.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "When the pool price moves above or below your range the position is out of range and all its liquidity is converted into the token on the other side of the range, which is normal behavior rather than an error."
      },
      {
        "b": "Common trigger.",
        "t": "The user thought the position was liquidated and found one token missing."
      },
      {
        "b": "What fixes it.",
        "t": "Check the pool's current price against the range to see whether the position is in range."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A concentrated position sells one asset for the other as the price crosses its range until it is entirely in the other token."
        ],
        "code": {
          "lines": [
            "price < tickLower -> all token0? depending on ordering (one side)",
            "price > tickUpper -> all in the other token",
            "out of range: fees = 0"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user thought the position was liquidated and found one token missing.",
          "The range was narrow and the price crossed it in a day.",
          "The position had uncollected fees in the other token that were not included in the display."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's current price against the range to see whether the position is in range.",
          "Collect fees separately from the position balance.",
          "Rebalance or widen the range if you want to keep earning."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does my Uniswap v3 position holding only one token mean?",
        "a": "When the pool price moves above or below your range the position is out of range and all its liquidity is converted into the token on the other side of the range, which is normal behavior rather than an error. The position earns no fees until the price comes back into the range, and that single-token composition is the realized part of your impermanent loss."
      },
      {
        "q": "Is the other token lost?",
        "a": "No, it was swapped into the token on the other side of the range as the price crossed."
      },
      {
        "q": "Do fees accrue out of range?",
        "a": "No, the position earns no swap fees at all while its range is out of the current price."
      },
      {
        "q": "Should I rebalance immediately?",
        "a": "That depends on your view and the cost of rebalancing; many LPs wait or widen the range."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-uniswap-v3-concentrated-impermanent-loss.html",
        "t": "Is impermanent loss higher for concentrated liquidity on Uniswap v3?",
        "d": "Yes, generally: concentrating liquidity in a narrow range multiplies fee earnings while in range, but it also increases the effective…"
      },
      {
        "h": "/qa/crypto-pancakeswap-insufficient-output-amount.html",
        "t": "Why does PancakeSwap say INSUFFICIENT_OUTPUT_AMOUNT?",
        "d": "The price moved or liquidity is thin; the output fell below your minimum"
      }
    ]
  },
  {
    "slug": "crypto-dex-v3-collect-fees-not-in-balance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why don't my Uniswap v3 fees show in my wallet balance?",
    "shortQ": "In v3 fees accrue inside the position NFT as tokens owed and are not sent to your wallet until you call collect on the position manager for that token id. The position's fee growth is tracked internally by the pool, and the interface shows the unclaimed amounts so you can collect them at any time while the position exists.",
    "title": "Uniswap v3 Fees: Collect from Position | AutoCat",
    "desc": "In v3 fees accrue inside the position NFT as tokens owed and are not sent to your wallet until you call collect on the position manager for that token id.",
    "keywords": "crypto dex v3 collect fees, defi · dex & liquidity, why don't my uniswap v3 fees show in my wallet balance",
    "lede": "Fees owed belong to the position and to the owner of its NFT until a collect call transfers them out.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In v3 fees accrue inside the position NFT as tokens owed and are not sent to your wallet until you call collect on the position manager for that token id."
      },
      {
        "b": "Most common cause.",
        "t": "The user sold the NFT or transferred it and the fees went to the new owner who collects them."
      },
      {
        "b": "The fix.",
        "t": "Call collect on the position manager with the token id to move fees to your wallet."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Fees owed belong to the position and to the owner of its NFT until a collect call transfers them out."
        ],
        "code": {
          "lines": [
            "positionManager.collect(CollectParams { tokenId, recipient, amount0Max, amount1Max })",
            "// feesOwed inside the position; not in wallet until collect",
            "// burn or decreaseLiquidity does not auto collect in all paths"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sold the NFT or transferred it and the fees went to the new owner who collects them.",
          "The position had fees owed but the wallet balance did not include them until collect.",
          "The collect was called with zero max amounts and nothing was collected."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call collect on the position manager with the token id to move fees to your wallet.",
          "Collect before transferring or burning a position NFT.",
          "Use amount0Max and amount1Max as the maximum to collect all accrued fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why don't my Uniswap v3 fees show in my wallet balance?",
        "a": "In v3 fees accrue inside the position NFT as tokens owed and are not sent to your wallet until you call collect on the position manager for that token id. The position's fee growth is tracked internally by the pool, and the interface shows the unclaimed amounts so you can collect them at any time while the position exists."
      },
      {
        "q": "Are fees lost if I transfer the NFT?",
        "a": "No, unclaimed fees accrue to the NFT, so whoever holds it next collects them."
      },
      {
        "q": "Does decreasing liquidity collect fees?",
        "a": "In v3 the decrease and collect are usually separate calls, so collect explicitly."
      },
      {
        "q": "How often should I collect?",
        "a": "Fees stay owed either way, but collecting reduces exposure to forgetting or transferring the position."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-curve-gauge-crv-emissions-boost.html",
        "t": "How does the Curve gauge boost (veCRV) work for LPs?",
        "d": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked…"
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      }
    ]
  },
  {
    "slug": "crypto-dex-stableswap-curve-low-slippage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why do stablecoin AMMs use a different curve than x times y equals k?",
    "shortQ": "A constant-product curve gives large price impact even for small trades between assets that should trade near one to one, so stablecoin AMMs use a hybrid curve that behaves like a constant sum near the peg and like constant product away from it. That keeps slippage low for balanced pools while still pricing imbalanced pools toward the peg.",
    "title": "StableSwap Curve: Why Not x*y=k | AutoCat",
    "desc": "A constant-product curve gives large price impact even for small trades between assets that should trade near one to one, so stablecoin AMMs use a hybrid curve that behaves like a constant sum near…",
    "keywords": "crypto dex stableswap curve low, defi · dex & liquidity, why do stablecoin amms use a different curve than x times y equals k",
    "lede": "StableSwap combines flat and curved regions so pegged assets trade cheaply near balance and defensively when imbalanced.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A constant-product curve gives large price impact even for small trades between assets that should trade near one to one, so stablecoin AMMs use a hybrid curve that behaves like a constant sum near the peg and like constant product away from it."
      },
      {
        "b": "Why it happens.",
        "t": "A trade in an imbalanced stable pool had much more slippage than expected near the peg."
      },
      {
        "b": "What to do.",
        "t": "Check the pool's amplification and balance before a large stablecoin trade."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "StableSwap combines flat and curved regions so pegged assets trade cheaply near balance and defensively when imbalanced."
        ],
        "code": {
          "lines": [
            "Curve StableSwap: combined constant-sum + constant-product invariant",
            "amplification A controls flatness near the peg",
            "// near peg: low slippage; far: behaves like x*y=k"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A trade in an imbalanced stable pool had much more slippage than expected near the peg.",
          "The pool's amplification parameter was low and the curve was less flat.",
          "A depeg made the pool's balances imbalanced and slippage grew."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's amplification and balance before a large stablecoin trade.",
          "Expect worse rates when the pool is imbalanced or an asset is depegged.",
          "Compare slippage across pools instead of assuming a stable pool is always cheap."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do stablecoin AMMs use a different curve than x times y equals k?",
        "a": "A constant-product curve gives large price impact even for small trades between assets that should trade near one to one, so stablecoin AMMs use a hybrid curve that behaves like a constant sum near the peg and like constant product away from it. That keeps slippage low for balanced pools while still pricing imbalanced pools toward the peg."
      },
      {
        "q": "Is the price always exactly one?",
        "a": "No, the curve allows small price differences based on pool imbalance."
      },
      {
        "q": "What does amplification do?",
        "a": "Higher amplification makes the curve flatter near the peg, reducing slippage in balanced states."
      },
      {
        "q": "Who sets the curve parameters?",
        "a": "The protocol and pool deployers set them and some pools allow governance updates."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-curve-gauge-crv-emissions-boost.html",
        "t": "How does the Curve gauge boost (veCRV) work for LPs?",
        "d": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked…"
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      }
    ]
  },
  {
    "slug": "crypto-dex-sandwich-attack-how-it-works",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does a sandwich attack work on a DEX trade?",
    "shortQ": "A searcher sees your pending swap, buys the token ahead of you to push the price up, lets your swap execute at the worse price, then sells right after to capture the difference. Tight amountOutMinimum, lower slippage and an MEV-protected RPC or private transaction channel reduce the profit the searcher can take.",
    "title": "Sandwich Attack: How It Works | AutoCat",
    "desc": "A searcher sees your pending swap, buys the token ahead of you to push the price up, lets your swap execute at the worse price, then sells right after to capture the difference.",
    "keywords": "crypto dex sandwich attack how, defi · dex & liquidity, how does a sandwich attack work on a dex trade",
    "lede": "The attacker profits from the price impact of your own trade by placing a buy before and a sell after it in the same block.",
    "short": [
      {
        "b": "In short.",
        "t": "A searcher sees your pending swap, buys the token ahead of you to push the price up, lets your swap execute at the worse price, then sells right after to capture the difference."
      },
      {
        "b": "Usual trigger.",
        "t": "The trade had 5 percent slippage and a searcher took most of it."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep slippage tight and derive the minimum out from a fresh quote."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The attacker profits from the price impact of your own trade by placing a buy before and a sell after it in the same block."
        ],
        "code": {
          "lines": [
            "1. front-run buy -> price up",
            "2. victim swap executes with slippage",
            "3. back-run sell -> profit",
            "// defense: low slippage, private mempool, split trades"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The trade had 5 percent slippage and a searcher took most of it.",
          "The transaction waited in the public mempool during a busy block.",
          "The user set the minimum out from an old quote and the sandwich cost the difference."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep slippage tight and derive the minimum out from a fresh quote.",
          "Send through an MEV-protected endpoint or a private transaction channel.",
          "Split large trades or use an aggregator with protected routing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a sandwich attack work on a DEX trade?",
        "a": "A searcher sees your pending swap, buys the token ahead of you to push the price up, lets your swap execute at the worse price, then sells right after to capture the difference. Tight amountOutMinimum, lower slippage and an MEV-protected RPC or private transaction channel reduce the profit the searcher can take."
      },
      {
        "q": "Does a failed swap cost me a sandwich loss?",
        "a": "A reverted swap costs gas but the attacker does not get your funds."
      },
      {
        "q": "Does low slippage stop all sandwiches?",
        "a": "It limits the attacker's profit, which makes the attack less profitable rather than impossible."
      },
      {
        "q": "Are L2 trades also sandwiched?",
        "a": "Sequencers can reorder transactions, so sandwiching is possible on L2s too, but it is less common."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-uniswap-universal-router-v4-actions.html",
        "t": "How does the Universal Router encode v4 swaps?",
        "d": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input. For v4, the V4_SWAP command…"
      },
      {
        "h": "/qa/crypto-uniswap-v3-stf-transfer-from-failed.html",
        "t": "Why does a Uniswap V3 swap revert with 'TransferHelper: TRANSFER_FROM_FAILED' or 'STF'?",
        "d": "STF means the router's safe transfer from failed, so the router could not pull the input token from your wallet: the allowance is too small…"
      }
    ]
  },
  {
    "slug": "crypto-dex-jupiter-route-slippage-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does Jupiter's swap route and slippage setting affect my trade?",
    "shortQ": "Jupiter finds a route across Solana AMMs and sets a minimum amount out using the slippage parameter, so a tight slippage can fail the transaction when pools move, while a loose one lets the route execute at a worse price. For large trades the route may split across several pools and use versioned transactions, where priority fees also decide whether it lands in time.",
    "title": "Jupiter Swap Route and Slippage | AutoCat",
    "desc": "Jupiter finds a route across Solana AMMs and sets a minimum amount out using the slippage parameter, so a tight slippage can fail the transaction when pools move, while a loose one lets the route…",
    "keywords": "crypto dex jupiter route slippage, defi · dex & liquidity, how does jupiter's swap route and slippage setting affect my trade",
    "lede": "The aggregator splits your order across pools and the slippage setting sets the floor for the whole route's output.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Jupiter finds a route across Solana AMMs and sets a minimum amount out using the slippage parameter, so a tight slippage can fail the transaction when pools move, while a loose one lets the route execute at a worse price."
      },
      {
        "b": "Common trigger.",
        "t": "The slippage was too tight for a volatile pair and Jupiter swaps kept failing."
      },
      {
        "b": "What fixes it.",
        "t": "Use dynamic slippage or a slightly wider tolerance for volatile pairs."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The aggregator splits your order across pools and the slippage setting sets the floor for the whole route's output."
        ],
        "code": {
          "lines": [
            "quote = jupiter.quote({ inputMint, outputMint, amount, slippageBps })",
            "swap = jupiter.swap({ quoteResponse, userPublicKey, priorityFee })",
            "// route may include several AMM hops and split legs"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The slippage was too tight for a volatile pair and Jupiter swaps kept failing.",
          "The user ignored the priority fee setting and the transaction was slow to land.",
          "The route changed between quote and swap after a pool's liquidity changed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use dynamic slippage or a slightly wider tolerance for volatile pairs.",
          "Set a priority fee that fits current network conditions.",
          "Re-quote right before signing a large swap."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Jupiter's swap route and slippage setting affect my trade?",
        "a": "Jupiter finds a route across Solana AMMs and sets a minimum amount out using the slippage parameter, so a tight slippage can fail the transaction when pools move, while a loose one lets the route execute at a worse price. For large trades the route may split across several pools and use versioned transactions, where priority fees also decide whether it lands in time."
      },
      {
        "q": "Does Jupiter charge a platform fee?",
        "a": "Some routes include a platform fee set by the integrator, shown in the quote."
      },
      {
        "q": "Can I limit the number of hops?",
        "a": "The API allows restricting routes and DEXes in the quote request."
      },
      {
        "q": "Why did my swap fail with slippage?",
        "a": "The price moved beyond your slippage tolerance before the transaction landed."
      }
    ],
    "links": [
      {
        "h": "/glossary/impermanent-loss.html",
        "t": "Impermanent loss",
        "d": "What a liquidity position loses when the price ratio moves."
      },
      {
        "h": "/qa/crypto-pendle-yt-leverage-maturity-zero.html",
        "t": "Why does YT on Pendle decay to zero at maturity?",
        "d": "A YT token claims only the yield generated from its SY from purchase until the market's maturity. As time passes, the remaining yield…"
      },
      {
        "h": "/qa/crypto-convex-vlcvx-voting-lock.html",
        "t": "What is Convex's vlCVX and how does voting and bribes work?",
        "d": "Convex lets users deposit Curve LP tokens to earn boosted CRV without locking CRV themselves. CVX holders can lock CVX into vlCVX for 16…"
      }
    ]
  },
  {
    "slug": "crypto-dex-lp-position-nft-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What happens to my liquidity when I transfer a Uniswap v3 position NFT?",
    "shortQ": "A v3 position is owned by whoever holds its NFT, so transferring the NFT transfers the liquidity, the accumulated fees owed and the right to withdraw. Any fees not yet collected move with the NFT, so collect them before transferring if you want to keep them yourself.",
    "title": "Transferring a Uniswap v3 Position NFT | AutoCat",
    "desc": "A v3 position is owned by whoever holds its NFT, so transferring the NFT transfers the liquidity, the accumulated fees owed and the right to withdraw.",
    "keywords": "crypto dex lp position nft, defi · dex & liquidity, what happens to my liquidity when i transfer a uniswap v3 position nft",
    "lede": "The position NFT is the ownership record for concentrated liquidity, so transferring it moves the whole position including unclaimed fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A v3 position is owned by whoever holds its NFT, so transferring the NFT transfers the liquidity, the accumulated fees owed and the right to withdraw."
      },
      {
        "b": "Most common cause.",
        "t": "The user transferred a position NFT without collecting fees and the new owner got the fees."
      },
      {
        "b": "The fix.",
        "t": "Collect fees before transferring a position NFT."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The position NFT is the ownership record for concentrated liquidity, so transferring it moves the whole position including unclaimed fees."
        ],
        "code": {
          "lines": [
            "positionManager.transferFrom(owner, newOwner, tokenId)",
            "// moves liquidity + tokensOwed fees",
            "// collect() first to keep accrued fees"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user transferred a position NFT without collecting fees and the new owner got the fees.",
          "A lending protocol accepted the NFT as collateral and the user kept managing it.",
          "The position was burned after decreasing liquidity and a new owner could not collect."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Collect fees before transferring a position NFT.",
          "Use the position's tokenId to identify it across tools and explorers.",
          "Know that a transfer gives the new owner full rights to the position's assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to my liquidity when I transfer a Uniswap v3 position NFT?",
        "a": "A v3 position is owned by whoever holds its NFT, so transferring the NFT transfers the liquidity, the accumulated fees owed and the right to withdraw. Any fees not yet collected move with the NFT, so collect them before transferring if you want to keep them yourself."
      },
      {
        "q": "Do unclaimed fees go with the NFT?",
        "a": "Yes, the fees owed belong to the position and follow the NFT to its new owner."
      },
      {
        "q": "Can a position NFT be used as collateral?",
        "a": "Some lending protocols accept v3 position NFTs as collateral for a loan."
      },
      {
        "q": "Does the position remain in the same range after transfer?",
        "a": "Yes, the ticks and liquidity are unchanged by ownership transfer."
      }
    ],
    "links": [
      {
        "h": "/glossary/impermanent-loss.html",
        "t": "Impermanent loss",
        "d": "What a liquidity position loses when the price ratio moves."
      },
      {
        "h": "/qa/crypto-pendle-yt-leverage-maturity-zero.html",
        "t": "Why does YT on Pendle decay to zero at maturity?",
        "d": "A YT token claims only the yield generated from its SY from purchase until the market's maturity. As time passes, the remaining yield…"
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      }
    ]
  },
  {
    "slug": "crypto-dex-uniswap-v4-hook-fee-taken",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How can a Uniswap v4 hook take a fee on swaps?",
    "shortQ": "In Uniswap v4 a hook contract attached to the pool can run logic before and after swaps and can take part of the input or output fee through the PoolManager's take or settle flows as long as it respects the hook permissions flags set at pool creation. Hook fees are additional to the pool's LP fee, so a swap on a v4 pool can cost more than the base fee tier.",
    "title": "Uniswap v4 Hooks: Fees on Swaps | AutoCat",
    "desc": "In Uniswap v4 a hook contract attached to the pool can run logic before and after swaps and can take part of the input or output fee through the PoolManager's take or settle flows as long as it…",
    "keywords": "crypto dex uniswap v4 hook, defi · dex & liquidity, how can a uniswap v4 hook take a fee on swaps",
    "lede": "The hook is the v4 extensibility point, and a pool can be configured to let the hook charge its own fee on swaps.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In Uniswap v4 a hook contract attached to the pool can run logic before and after swaps and can take part of the input or output fee through the PoolManager's take or settle flows as long as it respects the hook permissions flags set at pool creation."
      },
      {
        "b": "Why it happens.",
        "t": "The user swapped on a v4 pool with a hook fee and compared the cost with the v3 fee tier."
      },
      {
        "b": "What to do.",
        "t": "Check the pool's hook address and the hook's fee behavior before a large swap."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The hook is the v4 extensibility point, and a pool can be configured to let the hook charge its own fee on swaps."
        ],
        "code": {
          "lines": [
            "poolKey = { currency0, currency1, fee, tickSpacing, hooks }",
            "beforeSwap / afterSwap hooks run with the swap delta",
            "// hook can take via PoolManager.take(), if permission flags allow"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user swapped on a v4 pool with a hook fee and compared the cost with the v3 fee tier.",
          "A pool with a hook that charges on swaps was not compatible with the integrator's router assumptions.",
          "The hook's permissions flags did not allow the fee it tried to take and the swap reverted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's hook address and the hook's fee behavior before a large swap.",
          "Compare the v4 pool's total cost with v3 pools of the same pair.",
          "Integrators should read the pool key and hooks before routing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a Uniswap v4 hook take a fee on swaps?",
        "a": "In Uniswap v4 a hook contract attached to the pool can run logic before and after swaps and can take part of the input or output fee through the PoolManager's take or settle flows as long as it respects the hook permissions flags set at pool creation. Hook fees are additional to the pool's LP fee, so a swap on a v4 pool can cost more than the base fee tier."
      },
      {
        "q": "Is a hook fee the same as the LP fee?",
        "a": "No, the pool's LP fee tier is separate and the hook adds its own charge on top."
      },
      {
        "q": "Do all v4 pools have hooks?",
        "a": "The hooks field can be the zero address, meaning no hook logic runs."
      },
      {
        "q": "Can a hook change after pool creation?",
        "a": "The hook address is fixed in the pool key; its behavior depends on its own code."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-curve-gauge-crv-emissions-boost.html",
        "t": "How does the Curve gauge boost (veCRV) work for LPs?",
        "d": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked…"
      },
      {
        "h": "/qa/crypto-uniswap-universal-router-v4-actions.html",
        "t": "How does the Universal Router encode v4 swaps?",
        "d": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input. For v4, the V4_SWAP command…"
      }
    ]
  },
  {
    "slug": "crypto-dex-orderbook-vs-amm",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "When should I use an order book DEX instead of an AMM?",
    "shortQ": "An order book DEX lets you place limit and market orders against resting liquidity, which suits large orders and price-sensitive traders, while an AMM always fills immediately along its curve with price impact proportional to size. On Solana, order book venues like Phoenix compete with AMMs for large trades, and aggregators route across both.",
    "title": "Order Book DEX vs AMM: Which to Use | AutoCat",
    "desc": "An order book DEX lets you place limit and market orders against resting liquidity, which suits large orders and price-sensitive traders, while an AMM always fills immediately along its curve with…",
    "keywords": "crypto dex orderbook vs amm, defi · dex & liquidity, when should i use an order book dex instead of an amm",
    "lede": "Order books match buyers and sellers at prices and an AMM quotes a curve, so the right choice depends on size, price control and fees.",
    "short": [
      {
        "b": "In short.",
        "t": "An order book DEX lets you place limit and market orders against resting liquidity, which suits large orders and price-sensitive traders, while an AMM always fills immediately along its curve with price impact proportional to size."
      },
      {
        "b": "Usual trigger.",
        "t": "A large trade went through a thin AMM pool with high impact while an order book had depth."
      },
      {
        "b": "How to resolve it.",
        "t": "Use an order book for large trades where you can wait for a price."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Order books match buyers and sellers at prices and an AMM quotes a curve, so the right choice depends on size, price control and fees."
        ],
        "table": {
          "head": [
            "Item",
            "Order book",
            "AMM"
          ],
          "rows": [
            [
              "Price control",
              "Limit orders",
              "Market fills only"
            ],
            [
              "Liquidity",
              "Depends on makers",
              "Pool reserves"
            ],
            [
              "Best for",
              "Large or patient orders",
              "Instant small trades"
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
          "A large trade went through a thin AMM pool with high impact while an order book had depth.",
          "The user expected a limit order on an AMM and got an immediate fill.",
          "The aggregator's route used an order book venue with different fee assumptions."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an order book for large trades where you can wait for a price.",
          "Use aggregators to compare AMM and order book routes for the same trade.",
          "Check the venue's fees and settlement rules before placing a limit order."
        ]
      }
    ],
    "faq": [
      {
        "q": "When should I use an order book DEX instead of an AMM?",
        "a": "An order book DEX lets you place limit and market orders against resting liquidity, which suits large orders and price-sensitive traders, while an AMM always fills immediately along its curve with price impact proportional to size. On Solana, order book venues like Phoenix compete with AMMs for large trades, and aggregators route across both."
      },
      {
        "q": "Do order books need market makers?",
        "a": "Yes, resting orders come from makers who quote prices and get filled."
      },
      {
        "q": "Is an AMM trade final immediately?",
        "a": "Yes, it fills in the transaction at the curve price with your slippage limit."
      },
      {
        "q": "Can I use both in one route?",
        "a": "Aggregators can split a trade across AMMs and order book venues."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      },
      {
        "h": "/qa/crypto-uniswap-v3-position-manager-tokenid.html",
        "t": "What is the tokenId of a Uniswap v3 LP position and how do I find it?",
        "d": "Every v3 liquidity position is an NFT minted by the NonfungiblePositionManager; the tokenId identifies the position (for example 123456)…"
      }
    ]
  },
  {
    "slug": "crypto-dex-limit-order-defi-protocol",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How do limit orders work on a DeFi limit order protocol?",
    "shortQ": "A limit order protocol lets you sign an order stating the token, amount and price, and a filler or resolver executes it when the market reaches that price, often with a validity period and a nonce. Your funds stay in your wallet until the order is filled, you pay gas when it is filled or when you cancel, and some protocols charge a small fee.",
    "title": "DeFi Limit Orders: How They Work | AutoCat",
    "desc": "A limit order protocol lets you sign an order stating the token, amount and price, and a filler or resolver executes it when the market reaches that price, often with a validity period and a nonce.",
    "keywords": "crypto dex limit order defi, defi · dex & liquidity, how do limit orders work on a defi limit order protocol",
    "lede": "The signed order is an off-chain instruction the protocol enforces on-chain, so no funds move until a counterparty fills it at your price.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A limit order protocol lets you sign an order stating the token, amount and price, and a filler or resolver executes it when the market reaches that price, often with a validity period and a nonce."
      },
      {
        "b": "Common trigger.",
        "t": "The order expired because the price never reached the limit before validUntil."
      },
      {
        "b": "What fixes it.",
        "t": "Keep the tokens for an open order in your wallet until it fills or is cancelled."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The signed order is an off-chain instruction the protocol enforces on-chain, so no funds move until a counterparty fills it at your price."
        ],
        "code": {
          "lines": [
            "order { maker, makerAsset, takerAsset, makingAmount, takingAmount, validUntil }",
            "sign order -> resolvers fill at price",
            "cancel: invalidate nonce or cancel the order"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The order expired because the price never reached the limit before validUntil.",
          "The maker transferred or spent the tokens the order was selling and the fill failed.",
          "A resolver filled the order at a slightly different amount within the allowed rounding."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the tokens for an open order in your wallet until it fills or is cancelled.",
          "Set a validity period and cancel orders you no longer want.",
          "Compare the protocol's fee and resolver spread with a CEX limit order."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do limit orders work on a DeFi limit order protocol?",
        "a": "A limit order protocol lets you sign an order stating the token, amount and price, and a filler or resolver executes it when the market reaches that price, often with a validity period and a nonce. Your funds stay in your wallet until the order is filled, you pay gas when it is filled or when you cancel, and some protocols charge a small fee."
      },
      {
        "q": "Do I pay gas to place the order?",
        "a": "Placing it is a signature; gas is paid when the order is filled or cancelled on chain."
      },
      {
        "q": "Is the price guaranteed?",
        "a": "The order fills at your price or better if the protocol enforces the ratio."
      },
      {
        "q": "Can a resolver choose when to fill?",
        "a": "Yes, resolvers fill when the market price makes the order profitable for them."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-uniswap-v4-flash-accounting-settle-take.html",
        "t": "What is flash accounting and how do I settle a v4 swap?",
        "d": "v4 uses flash accounting: interactions happen inside PoolManager.unlock(callback). Inside the callback you call swap/modifyLiquidity, which…"
      },
      {
        "h": "/qa/crypto-uniswap-v3-stf-transfer-from-failed.html",
        "t": "Why does a Uniswap V3 swap revert with 'TransferHelper: TRANSFER_FROM_FAILED' or 'STF'?",
        "d": "STF means the router's safe transfer from failed, so the router could not pull the input token from your wallet: the allowance is too small…"
      }
    ]
  },
  {
    "slug": "crypto-dex-mev-protected-rpc-swap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does an MEV-protected RPC protect my swap?",
    "shortQ": "An MEV-protected RPC sends your transaction directly to a block builder or searcher network instead of the public mempool, so bots cannot see and sandwich it before inclusion. Some builders offer protection only when the transaction does not revert or when a refund is returned for backruns, which is why MEV-protected sends may revert more often if your slippage is too tight.",
    "title": "MEV-Protected RPC for Swaps | AutoCat",
    "desc": "An MEV-protected RPC sends your transaction directly to a block builder or searcher network instead of the public mempool, so bots cannot see and sandwich it before inclusion.",
    "keywords": "crypto dex mev protected rpc, defi · dex & liquidity, how does an mev-protected rpc protect my swap",
    "lede": "Hiding the transaction from the public mempool removes the information a sandwich searcher needs to front-run it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An MEV-protected RPC sends your transaction directly to a block builder or searcher network instead of the public mempool, so bots cannot see and sandwich it before inclusion."
      },
      {
        "b": "Most common cause.",
        "t": "The protected transaction was not included because the builder did not take it."
      },
      {
        "b": "The fix.",
        "t": "Use a provider that documents inclusion rates and refunds for backruns."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Hiding the transaction from the public mempool removes the information a sandwich searcher needs to front-run it."
        ],
        "code": {
          "lines": [
            "// protected routes",
            "private RPC / builder endpoint -> direct bundle",
            "// tradeoff: may not be included if not profitable to include",
            "// check the provider's inclusion and refund policy"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The protected transaction was not included because the builder did not take it.",
          "The protection provider only refunds backrun losses on successful transactions.",
          "The user used a protected RPC with an ultra-tight slippage and the swap reverted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a provider that documents inclusion rates and refunds for backruns.",
          "Keep a realistic slippage tolerance even with MEV protection.",
          "Fall back to a normal send only when speed matters more than protection."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an MEV-protected RPC protect my swap?",
        "a": "An MEV-protected RPC sends your transaction directly to a block builder or searcher network instead of the public mempool, so bots cannot see and sandwich it before inclusion. Some builders offer protection only when the transaction does not revert or when a refund is returned for backruns, which is why MEV-protected sends may revert more often if your slippage is too tight."
      },
      {
        "q": "Is a protected transaction guaranteed to land?",
        "a": "No, if the builder does not include it the transaction can be dropped."
      },
      {
        "q": "Does MEV protection cost extra?",
        "a": "Some services charge a fee or share of saved MEV, others are free."
      },
      {
        "q": "Is it only for Ethereum?",
        "a": "Similar MEV protection services exist on other chains, but the details differ."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-lp-fee-apr-tvl-calculation.html",
        "t": "How is LP fee APR calculated from volume and TVL?",
        "d": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns…"
      },
      {
        "h": "/qa/crypto-uniswap-v3-quoter-contract-quote.html",
        "t": "Why does the Uniswap v3 Quoter revert when I call it?",
        "d": "The v3 Quoter is designed to revert internally to return a quote: it simulates the swap and reverts with the result so that no swap is…"
      }
    ]
  },
  {
    "slug": "crypto-dex-route-split-across-pools",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "Why do aggregators split a trade across several pools?",
    "shortQ": "A single pool's price moves more the larger the trade, so splitting the order across several pools or routes lowers the total price impact and usually improves the amount out. Aggregators compute the optimal split using each pool's liquidity, and a split route uses more gas and more transactions on some chains.",
    "title": "Why Aggregators Split Trades Across Pools | AutoCat",
    "desc": "A single pool's price moves more the larger the trade, so splitting the order across several pools or routes lowers the total price impact and usually improves the amount out.",
    "keywords": "crypto dex route split across, defi · dex & liquidity, why do aggregators split a trade across several pools",
    "lede": "Splitting spreads the trade over pools so each curve moves less, which lowers the averaging price impact.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A single pool's price moves more the larger the trade, so splitting the order across several pools or routes lowers the total price impact and usually improves the amount out."
      },
      {
        "b": "Why it happens.",
        "t": "The split route cost more gas but returned more output on a large trade."
      },
      {
        "b": "What to do.",
        "t": "Let an aggregator compute the split for large trades instead of using a single pool."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "Splitting spreads the trade over pools so each curve moves less, which lowers the averaging price impact."
        ],
        "code": {
          "lines": [
            "single route: impact ~ size / depth",
            "split across pools: weighted impact per pool",
            "// tradeoff: more gas and more hops on the split route"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The split route cost more gas but returned more output on a large trade.",
          "A pool in the split route had changed liquidity and part of the route filled worse.",
          "The aggregator's route used several hops and one hop's pool was thin."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Let an aggregator compute the split for large trades instead of using a single pool.",
          "Compare the extra gas against the improved amount out.",
          "Re-quote if a pool in the route changes before execution."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do aggregators split a trade across several pools?",
        "a": "A single pool's price moves more the larger the trade, so splitting the order across several pools or routes lowers the total price impact and usually improves the amount out. Aggregators compute the optimal split using each pool's liquidity, and a split route uses more gas and more transactions on some chains."
      },
      {
        "q": "Does splitting always help?",
        "a": "No, for small trades the extra gas can outweigh the better price."
      },
      {
        "q": "Is a split route one transaction?",
        "a": "It is usually one transaction with multiple pool calls, but multiple swaps on some chains."
      },
      {
        "q": "How does the aggregator know the liquidity?",
        "a": "It simulates each pool's curve and optimizes how much of the trade goes to each one."
      }
    ],
    "links": [
      {
        "h": "/glossary/impermanent-loss.html",
        "t": "Impermanent loss",
        "d": "What a liquidity position loses when the price ratio moves."
      },
      {
        "h": "/qa/crypto-curve-tricrypto-ng-pool.html",
        "t": "What is a Curve tricrypto-ng pool and how is it priced?",
        "d": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price…"
      },
      {
        "h": "/qa/crypto-uniswap-v3-fee-tiers-tick-spacing.html",
        "t": "Which fee tiers and tick spacing does Uniswap v3 use?",
        "d": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200…"
      }
    ]
  },
  {
    "slug": "crypto-dex-pool-reserves-getreserves",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How do I read a DEX pool's reserves on chain?",
    "shortQ": "A constant-product pair contract exposes getReserves returning reserve0, reserve1 and the last update timestamp, and the token order is sorted by address so token0 is the lower address. The reserves are stored as uint112, and a timestamp in the future or a stale reserve on some forks can be a sign of a manipulation attempt, so check the timestamp and the pair's token order.",
    "title": "Reading DEX Pool Reserves On Chain | AutoCat",
    "desc": "A constant-product pair contract exposes getReserves returning reserve0, reserve1 and the last update timestamp, and the token order is sorted by address so token0 is the lower address.",
    "keywords": "crypto dex pool reserves getreserves, defi · dex & liquidity, how do i read a dex pool's reserves on chain",
    "lede": "The pair contract stores both reserves and the block timestamp of the last update, which is the source for prices and liquidity checks.",
    "short": [
      {
        "b": "In short.",
        "t": "A constant-product pair contract exposes getReserves returning reserve0, reserve1 and the last update timestamp, and the token order is sorted by address so token0 is the lower address."
      },
      {
        "b": "Usual trigger.",
        "t": "The reserves were read as tokenA first when the pair had sorted them the other way."
      },
      {
        "b": "How to resolve it.",
        "t": "Sort tokens by address to know which reserve is which."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The pair contract stores both reserves and the block timestamp of the last update, which is the source for prices and liquidity checks."
        ],
        "code": {
          "lines": [
            "pair.getReserves() -> (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)",
            "token0 = address(tokenA) < address(tokenB) ? tokenA : tokenB",
            "// price = reserve1 / reserve0 after decimal adjustment"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The reserves were read as tokenA first when the pair had sorted them the other way.",
          "The timestamp was in the future and the pair's price was being manipulated in the same block.",
          "The pair's reserves were read on a fork chain with stale values."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Sort tokens by address to know which reserve is which.",
          "Check blockTimestampLast and the pair's token addresses before trusting a price.",
          "Adjust for token decimals when computing a price from reserves."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a DEX pool's reserves on chain?",
        "a": "A constant-product pair contract exposes getReserves returning reserve0, reserve1 and the last update timestamp, and the token order is sorted by address so token0 is the lower address. The reserves are stored as uint112, and a timestamp in the future or a stale reserve on some forks can be a sign of a manipulation attempt, so check the timestamp and the pair's token order."
      },
      {
        "q": "Is getReserves always current?",
        "a": "It is current for the last swap or mint/burn on the pair, updated each interaction."
      },
      {
        "q": "Why check the timestamp?",
        "a": "A timestamp ahead of the block can indicate the reserve was manipulated."
      },
      {
        "q": "Can a pool have reserves of zero?",
        "a": "Only before liquidity is added; a pool with zero reserves cannot be traded."
      }
    ],
    "links": [
      {
        "h": "/glossary/impermanent-loss.html",
        "t": "Impermanent loss",
        "d": "What a liquidity position loses when the price ratio moves."
      },
      {
        "h": "/qa/crypto-il-concentrated-range-risk.html",
        "t": "How does a narrow Uniswap v3 range increase impermanent loss?",
        "d": "In v3, liquidity in a narrow range acts like leveraged exposure to the pair's divergence: for a price move inside the range, the LP…"
      },
      {
        "h": "/qa/crypto-lp-position-out-of-range-rebalance.html",
        "t": "What should I do when my Uniswap v3 LP position goes out of range?",
        "d": "When a v3 position goes out of range, it stops earning fees and is 100% in the weaker asset. Choices: wait for the price to return (if you…"
      }
    ]
  },
  {
    "slug": "crypto-dex-flash-swap-uniswap-v3",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does a Uniswap v3 flash swap work?",
    "shortQ": "Uniswap v3 lets a contract borrow tokens from a pool in a swap callback and repay either the borrowed tokens plus the pool fee or the other token at the price, all within one transaction. It is used for arbitrage, collateral swaps and liquidations, and if the callback does not repay the pool by the end the transaction reverts.",
    "title": "Uniswap v3 Flash Swap Explained | AutoCat",
    "desc": "Uniswap v3 lets a contract borrow tokens from a pool in a swap callback and repay either the borrowed tokens plus the pool fee or the other token at the price, all within one transaction.",
    "keywords": "crypto dex flash swap uniswap, defi · dex & liquidity, how does a uniswap v3 flash swap work",
    "lede": "A flash swap executes the pool's swap logic first and checks the repayment in the callback, with the pool fee acting as the cost.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Uniswap v3 lets a contract borrow tokens from a pool in a swap callback and repay either the borrowed tokens plus the pool fee or the other token at the price, all within one transaction."
      },
      {
        "b": "Common trigger.",
        "t": "The callback did not repay the positive delta amount and the pool reverted."
      },
      {
        "b": "What fixes it.",
        "t": "Repay the positive delta with the fee in the callback."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A flash swap executes the pool's swap logic first and checks the repayment in the callback, with the pool fee acting as the cost."
        ],
        "code": {
          "lines": [
            "pool.swap(recipient, zeroForOne, amountSpecified, sqrtPriceLimitX96, data)",
            "// callback",
            "uniswapV3SwapCallback(amount0Delta, amount1Delta, data)",
            "// repay delta + fee before returning"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The callback did not repay the positive delta amount and the pool reverted.",
          "The repayment was in the wrong token when the swap delta was negative on the other side.",
          "The flash swap fee plus gas outweighed the arbitrage profit."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Repay the positive delta with the fee in the callback.",
          "Check both deltas to know which token you owe and which you received.",
          "Test the flash swap on a fork before deploying."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Uniswap v3 flash swap work?",
        "a": "Uniswap v3 lets a contract borrow tokens from a pool in a swap callback and repay either the borrowed tokens plus the pool fee or the other token at the price, all within one transaction. It is used for arbitrage, collateral swaps and liquidations, and if the callback does not repay the pool by the end the transaction reverts."
      },
      {
        "q": "Is it different from a flash loan?",
        "a": "A flash swap borrows within a swap and can repay in either token; a flash loan repays the same asset plus a fee."
      },
      {
        "q": "What is the fee?",
        "a": "It is the pool's swap fee tier applied to the amount borrowed."
      },
      {
        "q": "Who can use flash swaps?",
        "a": "Any contract that implements the swap callback and repays in the same transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-pendle-fixed-yield-implied-apy.html",
        "t": "How is the fixed APY (implied yield) calculated on Pendle?",
        "d": "The implied APY on a Pendle market comes from the PT's discount to the underlying: if PT trades at 0.95 SY with 6 months to maturity, the…"
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      }
    ]
  },
  {
    "slug": "crypto-dex-uniswap-v4-singleton-benefit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What does Uniswap v4's singleton PoolManager design change for traders and LPs?",
    "shortQ": "In v4 all pools live in one PoolManager contract and pools are identified by a PoolKey struct rather than a separate pair address, which makes pool creation cheaper and allows native ETH and hooks on any pool. For traders and integrators, routing must pass the full pool key including the hook address, and flash accounting settles balances at the end of the unlock call.",
    "title": "Uniswap v4 Singleton PoolManager | AutoCat",
    "desc": "In v4 all pools live in one PoolManager contract and pools are identified by a PoolKey struct rather than a separate pair address, which makes pool creation cheaper and allows native ETH and hooks on…",
    "keywords": "crypto dex uniswap v4 singleton, defi · dex & liquidity, what does uniswap v4's singleton poolmanager design change for traders and lps",
    "lede": "The singleton moves pool state into one contract and identifies pools by a key, which changes how pools are addressed and settled.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In v4 all pools live in one PoolManager contract and pools are identified by a PoolKey struct rather than a separate pair address, which makes pool creation cheaper and allows native ETH and hooks on any pool."
      },
      {
        "b": "Most common cause.",
        "t": "An integrator routed by pair address and could not find the pool in v4."
      },
      {
        "b": "The fix.",
        "t": "Identify v4 pools by their full PoolKey including hooks and tick spacing."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "The singleton moves pool state into one contract and identifies pools by a key, which changes how pools are addressed and settled."
        ],
        "code": {
          "lines": [
            "PoolKey { currency0, currency1, fee, tickSpacing, hooks }",
            "poolManager.unlock(data) -> callbacks settle/take",
            "// no separate pool contract per pair"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An integrator routed by pair address and could not find the pool in v4.",
          "The pool key used the wrong hooks address and routed to a different pool or none.",
          "The settlement was done inside the callback in the wrong order and the unlock reverted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Identify v4 pools by their full PoolKey including hooks and tick spacing.",
          "Use the v4 Quoter and Universal Router to build calls rather than hand-encoding.",
          "Settle all currency deltas before the unlock callback returns."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Uniswap v4's singleton PoolManager design change for traders and LPs?",
        "a": "In v4 all pools live in one PoolManager contract and pools are identified by a PoolKey struct rather than a separate pair address, which makes pool creation cheaper and allows native ETH and hooks on any pool. For traders and integrators, routing must pass the full pool key including the hook address, and flash accounting settles balances at the end of the unlock call."
      },
      {
        "q": "Do v4 pools have their own addresses?",
        "a": "No, they all live inside the singleton PoolManager and are addressed by PoolKey."
      },
      {
        "q": "Does v4 support native ETH?",
        "a": "Yes, a pool can use the native currency instead of a wrapped token."
      },
      {
        "q": "Are v3 pools migrated automatically?",
        "a": "No, v3 and v4 pools coexist on chain and each uses its own manager contract."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        "t": "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
        "d": "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app…"
      },
      {
        "h": "/qa/crypto-uniswapv2router-expired-deadline.html",
        "t": "Why does Uniswap say “UniswapV2Router: EXPIRED”?",
        "d": "The swap's deadline timestamp passed before the transaction was mined"
      }
    ]
  },
  {
    "slug": "crypto-dex-cowswap-batch-auction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does CoW Swap's batch auction protect trades from MEV?",
    "shortQ": "CoW Swap collects signed orders into a batch, and solvers compete to find the best combination of trades and on-chain liquidity to settle the whole batch in one transaction at uniform clearing prices. Because orders are filled at the same price and surplus is returned to traders, there is no sandwich in the batch, and unmatched orders simply are not included.",
    "title": "CoW Swap Batch Auction and MEV Protection | AutoCat",
    "desc": "CoW Swap collects signed orders into a batch, and solvers compete to find the best combination of trades and on-chain liquidity to settle the whole batch in one transaction at uniform clearing prices.",
    "keywords": "crypto dex cowswap batch auction, defi · dex & liquidity, how does cow swap's batch auction protect trades from mev",
    "lede": "A batch auction settles many orders together at uniform prices, so solvers compete on giving users the best surplus rather than front-running them.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "CoW Swap collects signed orders into a batch, and solvers compete to find the best combination of trades and on-chain liquidity to settle the whole batch in one transaction at uniform clearing prices."
      },
      {
        "b": "Why it happens.",
        "t": "The order expired because the limit price was not reachable in any batch before validTo."
      },
      {
        "b": "What to do.",
        "t": "Set a realistic limit price and a validity period for the order."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "A batch auction settles many orders together at uniform prices, so solvers compete on giving users the best surplus rather than front-running them."
        ],
        "code": {
          "lines": [
            "user signs order: sellToken, buyToken, sellAmount, buyAmount (min), validTo",
            "solvers submit settlements -> best surplus wins",
            "// one settlement tx, uniform price per token pair"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The order expired because the limit price was not reachable in any batch before validTo.",
          "The user changed their token balance after signing and the order could not fill.",
          "The order was partially fillable and only part of the amount was settled."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set a realistic limit price and a validity period for the order.",
          "Check the app before signing so the order's tokens and amounts are what you intend.",
          "Cancel by signing a cancellation if you no longer want the order filled."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does CoW Swap's batch auction protect trades from MEV?",
        "a": "CoW Swap collects signed orders into a batch, and solvers compete to find the best combination of trades and on-chain liquidity to settle the whole batch in one transaction at uniform clearing prices. Because orders are filled at the same price and surplus is returned to traders, there is no sandwich in the batch, and unmatched orders simply are not included."
      },
      {
        "q": "Do I pay gas to place an order?",
        "a": "No, the order is a signature; solvers pay the settlement gas, which is charged in the trade."
      },
      {
        "q": "Is there slippage?",
        "a": "There is no sandwich slippage; you get the limit price or better within the batch."
      },
      {
        "q": "Can an order fill at a worse price?",
        "a": "No, it fills at the limit price or better, or it does not fill."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "Where tokens sit and who supplies them."
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      },
      {
        "h": "/qa/crypto-curve-stableswap-invariant-amp.html",
        "t": "How does Curve StableSwap's amplification factor A work?",
        "d": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise). A high A…"
      }
    ]
  },
  {
    "slug": "crypto-dex-1inch-fusion-resolver",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "How does 1inch Fusion use resolvers for gasless swaps?",
    "shortQ": "1inch Fusion lets the user sign an intent with a price and a validity period, and professional resolvers compete to fill it from their own liquidity or market routes, paying the gas and taking the difference as their reward. The user's tokens stay in their wallet until the resolver fills the order, so there is no gas cost for the user and no on-chain approval needed in the common flow.",
    "title": "1inch Fusion: Resolver Swaps Explained | AutoCat",
    "desc": "1inch Fusion lets the user sign an intent with a price and a validity period, and professional resolvers compete to fill it from their own liquidity or market routes, paying the gas and taking the…",
    "keywords": "crypto dex 1inch fusion resolver, defi · dex & liquidity, how does 1inch fusion use resolvers for gasless swaps",
    "lede": "Fusion is an intent model where resolvers pay gas and compete on the price, similar to a Dutch auction on the user's order.",
    "short": [
      {
        "b": "In short.",
        "t": "1inch Fusion lets the user sign an intent with a price and a validity period, and professional resolvers compete to fill it from their own liquidity or market routes, paying the gas and taking the difference as their reward."
      },
      {
        "b": "Usual trigger.",
        "t": "The order's auction price was not filled before the deadline and the order expired."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the network, tokens and minimum output before signing the order."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Fusion is an intent model where resolvers pay gas and compete on the price, similar to a Dutch auction on the user's order."
        ],
        "code": {
          "lines": [
            "user signs Fusion order: srcToken, dstToken, amounts, permit, auction details",
            "resolvers fill with their liquidity, pay gas",
            "// no approve tx for the user in the common path"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The order's auction price was not filled before the deadline and the order expired.",
          "The user signed an order for the wrong network and no resolver could fill it.",
          "The resolver used a different fill path and the amount out differed from the quote."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the network, tokens and minimum output before signing the order.",
          "Sign a permit only for the amount the order needs.",
          "Compare the quoted output with other aggregators for large trades."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does 1inch Fusion use resolvers for gasless swaps?",
        "a": "1inch Fusion lets the user sign an intent with a price and a validity period, and professional resolvers compete to fill it from their own liquidity or market routes, paying the gas and taking the difference as their reward. The user's tokens stay in their wallet until the resolver fills the order, so there is no gas cost for the user and no on-chain approval needed in the common flow."
      },
      {
        "q": "Do I need ETH for gas?",
        "a": "No, in the common Fusion flow the resolver pays the gas and the cost is priced into the trade."
      },
      {
        "q": "Is the order a transaction?",
        "a": "No, it is a signed off-chain intent that a resolver executes on chain."
      },
      {
        "q": "Can the resolver take a bad price?",
        "a": "The order's auction and limit constraints define the minimum the user accepts."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-curve-stableswap-invariant-amp.html",
        "t": "How does Curve StableSwap's amplification factor A work?",
        "d": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise). A high A…"
      },
      {
        "h": "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        "t": "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
        "d": "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app…"
      }
    ]
  },
  {
    "slug": "crypto-dex-liquidity-pool-token-burn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · DEX & Liquidity",
    "question": "What happens when I burn my LP tokens to remove liquidity?",
    "shortQ": "LP tokens represent your share of the pool, and burning them through removeLiquidity returns the proportional share of both reserves and destroys those LP tokens. The pool's total supply shrinks and the remaining LPs' shares are unchanged in proportion, and in v2 the fees you earned come back as part of the returned tokens.",
    "title": "Burning LP Tokens: Removing Liquidity | AutoCat",
    "desc": "LP tokens represent your share of the pool, and burning them through removeLiquidity returns the proportional share of both reserves and destroys those LP tokens.",
    "keywords": "crypto dex liquidity pool token, defi · dex & liquidity, what happens when i burn my lp tokens to remove liquidity",
    "lede": "An LP token is a claim on a share of the pool's reserves, and burning it redeems that share and removes it from supply.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "LP tokens represent your share of the pool, and burning them through removeLiquidity returns the proportional share of both reserves and destroys those LP tokens."
      },
      {
        "b": "Common trigger.",
        "t": "The LP burned only part of the tokens and expected the full position out."
      },
      {
        "b": "What fixes it.",
        "t": "Use removeLiquidity with the exact LP amount you want to burn."
      }
    ],
    "blocks": [
      {
        "h": "How the route or position works",
        "p": [
          "An LP token is a claim on a share of the pool's reserves, and burning it redeems that share and removes it from supply."
        ],
        "code": {
          "lines": [
            "removeLiquidity(tokenA, tokenB, liquidity, amountAMin, amountBMin, to, deadline)",
            "amountA = liquidity x reserveA / totalSupply",
            "// burns LP tokens, returns proportional reserves + fees"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The LP burned only part of the tokens and expected the full position out.",
          "The min amounts were too tight and the removal reverted on a price move.",
          "The user sent LP tokens to the pair contract directly and the liquidity was not recoverable."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use removeLiquidity with the exact LP amount you want to burn.",
          "Set amountAMin and amountBMin around the current ratio to avoid failure or bad fills.",
          "Never transfer LP tokens directly to the pair contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when I burn my LP tokens to remove liquidity?",
        "a": "LP tokens represent your share of the pool, and burning them through removeLiquidity returns the proportional share of both reserves and destroys those LP tokens. The pool's total supply shrinks and the remaining LPs' shares are unchanged in proportion, and in v2 the fees you earned come back as part of the returned tokens."
      },
      {
        "q": "Do LP tokens have a fixed price?",
        "a": "Their value grows with fees and changes with pool composition, so their redemption value varies."
      },
      {
        "q": "Can I remove only one token?",
        "a": "Not directly; you remove proportionally and can swap afterwards."
      },
      {
        "q": "What if I burn all my LP tokens?",
        "a": "Your share of the pool is returned to you and you are no longer a liquidity provider."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-uniswap-v4-dynamic-fee-pool.html",
        "t": "How does a dynamic fee pool work in Uniswap v4?",
        "d": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by…"
      }
    ]
  }
];
