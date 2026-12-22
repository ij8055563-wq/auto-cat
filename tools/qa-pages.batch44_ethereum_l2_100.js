#!/usr/bin/env node
/* =====================================================================
   Batch 44 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-arbitrum-l1-data-cost-gas-per-byte",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How does Arbitrum charge for L1 data and how is the fee calculated?",
    "shortQ": "Arbitrum posts compressed transaction data to Ethereum and charges you for that L1 cost in addition to the L2 execution gas. The data fee depends on how many compressed bytes your transaction adds and the current L1 base fee, and estimateGas returns it in the result (l1GasUsed, l1GasPrice) with Nitro. It usually dominates the cost of small transactions, so a transaction that touches more storage and posts more bytes pays more.",
    "title": "Arbitrum L1 Data Fee: Cost per Byte and Gas Estimation | AutoCat",
    "desc": "Arbitrum posts compressed transaction data to Ethereum and charges you for that L1 cost in addition to the L2 execution gas.",
    "keywords": "crypto arbitrum l1 data cost, ethereum · arbitrum, how does arbitrum charge for l1 data and how is the fee calculated",
    "lede": "Nitro compresses L2 transaction data and posts it to the L1 inbox; the L1 data fee covers the Ethereum gas for those bytes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum posts compressed transaction data to Ethereum and charges you for that L1 cost in addition to the L2 execution gas."
      },
      {
        "b": "Most common cause.",
        "t": "The user compares the L2 gas price with the total fee and thinks Arbitrum is expensive."
      },
      {
        "b": "The fix.",
        "t": "Estimate with the node interface to see the L1 component separately."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Nitro compresses L2 transaction data and posts it to the L1 inbox; the L1 data fee covers the Ethereum gas for those bytes."
        ],
        "code": {
          "lines": [
            "// ethers v6: estimateGas gives the total; parse l1 outline via node interface",
            "// NodeInterface (0x00000000000000000000000000000000000000C8)",
            "// gasEstimateL1Component(to, contractCreation, data)",
            "// returns gasEstimateForL1, baseFee, l1BaseFee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compares the L2 gas price with the total fee and thinks Arbitrum is expensive.",
          "The transaction data grows (large calldata, many logs) and the L1 fee rises sharply.",
          "The fee estimate is taken when L1 base fee was low and the transaction lands when it is high."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Estimate with the node interface to see the L1 component separately.",
          "Keep calldata small (compact types, fewer bytes) to reduce the L1 fee.",
          "Add a margin to the gas limit and re-estimate if the L1 base fee moved."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Arbitrum charge for L1 data and how is the fee calculated?",
        "a": "Arbitrum posts compressed transaction data to Ethereum and charges you for that L1 cost in addition to the L2 execution gas. The data fee depends on how many compressed bytes your transaction adds and the current L1 base fee, and estimateGas returns it in the result (l1GasUsed, l1GasPrice) with Nitro. It usually dominates the cost of small transactions, so a transaction that touches more storage and posts more bytes pays more."
      },
      {
        "q": "Is the L1 data fee paid in ETH?",
        "a": "Yes. On Arbitrum One the fee is charged in ETH (the L2's native gas token) together with the execution gas."
      },
      {
        "q": "Does the L1 data fee change with network activity?",
        "a": "Yes. It tracks Ethereum's base fee, so it rises when L1 is congested."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-timeboost-auction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "What is Arbitrum Timeboost and how does it affect transaction ordering?",
    "shortQ": "Timeboost is Arbitrum's auction for transaction ordering: participants bid for a short time advantage that lets their transactions be sequenced ahead of others during the slot they win. Bids are paid in ETH and burned (or split per the design), and the winner's express lane expires quickly. It is Arbitrum's answer to MEV extraction, replacing pure priority fee races with an explicit market.",
    "title": "Arbitrum Timeboost: Auctioned Time Advantage Explained | AutoCat",
    "desc": "Timeboost is Arbitrum's auction for transaction ordering: participants bid for a short time advantage that lets their transactions be sequenced ahead of others during the slot they win.",
    "keywords": "crypto arbitrum timeboost auction, ethereum · arbitrum, what is arbitrum timeboost and how does it affect transaction ordering",
    "lede": "The sequencer sells a small time window of ordering priority to the highest bidder; everyone else is ordered after that window ends.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Timeboost is Arbitrum's auction for transaction ordering: participants bid for a short time advantage that lets their transactions be sequenced ahead of others during the slot they win."
      },
      {
        "b": "Most common cause.",
        "t": "Timeboost is confused with the priority fee and users think raising the tip buys the express lane."
      },
      {
        "b": "The fix.",
        "t": "For latency-sensitive arbitrage, understand if you are in or outside the express lane window."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The sequencer sells a small time window of ordering priority to the highest bidder; everyone else is ordered after that window ends."
        ],
        "code": {
          "lines": [
            "// concept",
            "bid -> win -> time advantage for the slot window",
            "// not the same as priority fee (that is base fee ordering)",
            "// arbitrum.json RPC methods for bids/auctions"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Timeboost is confused with the priority fee and users think raising the tip buys the express lane.",
          "A transaction sent during someone's express window is ordered after their transactions.",
          "The bids are assumed to go to the sequencer as revenue; the design burns them."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For latency-sensitive arbitrage, understand if you are in or outside the express lane window.",
          "For normal transactions, rely on normal fee estimation; the lane expires.",
          "Read Arbitrum's docs for the current auction parameters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Arbitrum Timeboost and how does it affect transaction ordering?",
        "a": "Timeboost is Arbitrum's auction for transaction ordering: participants bid for a short time advantage that lets their transactions be sequenced ahead of others during the slot they win. Bids are paid in ETH and burned (or split per the design), and the winner's express lane expires quickly. It is Arbitrum's answer to MEV extraction, replacing pure priority fee races with an explicit market."
      },
      {
        "q": "Does Timeboost change swap prices?",
        "a": "It changes ordering of transactions in a slot, which can affect who trades first, not the pool's price formula."
      },
      {
        "q": "Is Timeboost live on all Arbitrum chains?",
        "a": "Check Arbitrum's docs: Timeboost is deployed per chain and launched on Arbitrum One."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Why does an Arbitrum withdrawal to Ethereum take about 7 days?",
        "d": "Optimistic rollups wait out a 45,818-block challenge period, then you must press Claim"
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-retryable-ticket-redeem",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How do I redeem an Arbitrum retryable ticket that failed to auto-redeem?",
    "shortQ": "When an L1 contract calls an L2 contract via Arbitrum's inbox, it creates a retryable ticket. If auto-redeem does not cover the L2 gas (or fails), the ticket waits for manual redemption: go to the L1 transaction, find the retryable ticket (ticketId), and call redeem with the ticket id and excess fee refund address on the retryable ticket contract on L2. Tickets expire after about 7 days, after which only the L1 owner can sweep the unused fee.",
    "title": "Arbitrum Retryable Ticket: Redeem After Auto-Redeem Failure | AutoCat",
    "desc": "When an L1 contract calls an L2 contract via Arbitrum's inbox, it creates a retryable ticket.",
    "keywords": "crypto arbitrum retryable ticket redeem, ethereum · arbitrum, how do i redeem an arbitrum retryable ticket that failed to auto-redeem",
    "lede": "Retryable tickets are L2 messages paid up front; auto-redeem submits the L2 call when the message arrives, and a failed auto-redeem leaves the ticket for a manual call.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When an L1 contract calls an L2 contract via Arbitrum's inbox, it creates a retryable ticket."
      },
      {
        "b": "Most common cause.",
        "t": "The L2 gas limit supplied was too low and auto-redeem failed silently while the L1 tx succeeded."
      },
      {
        "b": "The fix.",
        "t": "Find the ticket id from the L1 transaction logs and check its status on Arbitrum's retryable ticket bridge page."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Retryable tickets are L2 messages paid up front; auto-redeem submits the L2 call when the message arrives, and a failed auto-redeem leaves the ticket for a manual call."
        ],
        "code": {
          "lines": [
            "// L1 tx -> ticketId (from the Inbox event)",
            "// on L2: RetryableTicket.redeem(ticketId)",
            "// check ticket status via the L2 gateway / retryable-ticket dashboard",
            "",
            "// expiry ~7 days"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The L2 gas limit supplied was too low and auto-redeem failed silently while the L1 tx succeeded.",
          "The ticket is redeemed after expiry and the call fails.",
          "The user pays again on L1 instead of redeeming the existing ticket."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Find the ticket id from the L1 transaction logs and check its status on Arbitrum's retryable ticket bridge page.",
          "Call redeem on the retryable ticket contract on L2 before it expires.",
          "For contract calls, set the L2 gas limit with enough headroom for auto-redeem."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I redeem an Arbitrum retryable ticket that failed to auto-redeem?",
        "a": "When an L1 contract calls an L2 contract via Arbitrum's inbox, it creates a retryable ticket. If auto-redeem does not cover the L2 gas (or fails), the ticket waits for manual redemption: go to the L1 transaction, find the retryable ticket (ticketId), and call redeem with the ticket id and excess fee refund address on the retryable ticket contract on L2. Tickets expire after about 7 days, after which only the L1 owner can sweep the unused fee."
      },
      {
        "q": "Is the retryable ticket a deposit?",
        "a": "It can be a plain ETH deposit or a contract call; the ticket is the L2 message envelope."
      },
      {
        "q": "What happens if the ticket expires?",
        "a": "The L2 call can no longer be redeemed; the L1 sender can reclaim the unused fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-arbitrum-one-vs-nova.html",
        "t": "What is the difference between Arbitrum One and Arbitrum Nova?",
        "d": "Arbitrum One is a full optimistic rollup that posts all transaction data to Ethereum and hosts general DeFi; Arbitrum Nova uses a Data…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-outbox-execute-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How do I finalize an Arbitrum withdrawal with the Outbox?",
    "shortQ": "An Arbitrum L2 to L1 withdrawal sends a message from L2; after the ~7-day challenge period, you finalize it on Ethereum by calling Outbox.executeTransaction(proof, index, l2Sender, l1Block, l2Block, l2Timestamp, value, data) with a Merkle proof from the L2 block's send root. The proof is built from the send root and the outgoing message; Arbitrum Bridge UI builds it for you. Finalizing before the challenge period ends reverts.",
    "title": "Arbitrum Withdrawal Finalization: Outbox Proof and Challenge | AutoCat",
    "desc": "An Arbitrum L2 to L1 withdrawal sends a message from L2; after the ~7-day challenge period, you finalize it on Ethereum by calling Outbox.executeTransaction(proof, index, l2Sender, l1Block, l2Block,…",
    "keywords": "crypto arbitrum outbox execute transaction, ethereum · arbitrum, how do i finalize an arbitrum withdrawal with the outbox",
    "lede": "L1 withdrawal messages are posted in the Outbox after the sequencer's confirmation; the challenge period gives fraud proofs time before funds are released.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Arbitrum L2 to L1 withdrawal sends a message from L2; after the ~7-day challenge period, you finalize it on Ethereum by calling Outbox.executeTransaction(proof, index, l2Sender, l1Block, l2Block, l2Timestamp, value, data) with a Merkle proof from the L2 block's send root."
      },
      {
        "b": "Most common cause.",
        "t": "The proof is sent before the challenge period elapsed and the call reverts."
      },
      {
        "b": "The fix.",
        "t": "Wait until the bridge UI shows the withdrawal as ready to finalize, then execute."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "L1 withdrawal messages are posted in the Outbox after the sequencer's confirmation; the challenge period gives fraud proofs time before funds are released."
        ],
        "code": {
          "lines": [
            "// after ~7 days",
            "outbox.executeTransaction(proof, index, l2Sender, l1Block, l2Block, l2Timestamp, value, data)",
            "// proof from the L2 block's send root (Outbox.getProof)",
            "",
            "// check: withdrawal finalized on Arbitrum Bridge UI"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The proof is sent before the challenge period elapsed and the call reverts.",
          "The proof, index and l2Block are from the wrong block or message.",
          "The withdrawal is from a third-party bridge faster than the canonical outbox; the user waits 7 days for nothing."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait until the bridge UI shows the withdrawal as ready to finalize, then execute.",
          "Use the official bridge or SDK to build the proof from the correct send root.",
          "Finalizing sends the funds to the L1 recipient set in the L2 withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I finalize an Arbitrum withdrawal with the Outbox?",
        "a": "An Arbitrum L2 to L1 withdrawal sends a message from L2; after the ~7-day challenge period, you finalize it on Ethereum by calling Outbox.executeTransaction(proof, index, l2Sender, l1Block, l2Block, l2Timestamp, value, data) with a Merkle proof from the L2 block's send root. The proof is built from the send root and the outgoing message; Arbitrum Bridge UI builds it for you. Finalizing before the challenge period ends reverts."
      },
      {
        "q": "Why is the challenge period 7 days?",
        "a": "It gives enough time for a fraud proof if the sequencer posted an invalid state root."
      },
      {
        "q": "Is Outbox finalization permissionless?",
        "a": "Yes. Anyone can call executeTransaction with a valid proof; the funds go to the recipient."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      },
      {
        "h": "/qa/crypto-arbitrum-stylus-contract-revert.html",
        "t": "Why does my Arbitrum Stylus (Rust/WASM) contract revert even though simulation passes?",
        "d": "A Stylus contract runs compiled WASM on Arbitrum's Stylus VM, so a revert is a panic, an out-of-ink condition, an unactivated program or an…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-nova-data-availability-committee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "What is Arbitrum Nova's Data Availability Committee?",
    "shortQ": "Arbitrum Nova is an Arbitrum chain that posts transaction data to a Data Availability Committee (a group of members who store data and sign attestations) instead of Ethereum calldata, which makes fees much cheaper. The trade-off is a trust assumption: the committee's majority can attest data availability and members must keep the data retrievable. For users it means Nova is cheaper but less trustless than Arbitrum One.",
    "title": "Arbitrum Nova DAC: Data Availability Committee and Trust | AutoCat",
    "desc": "Arbitrum Nova is an Arbitrum chain that posts transaction data to a Data Availability Committee (a group of members who store data and sign attestations) instead of Ethereum calldata, which makes…",
    "keywords": "crypto arbitrum nova data availability, ethereum · arbitrum, what is arbitrum nova's data availability committee",
    "lede": "Data availability is what lets anyone reconstruct L2 state; One puts it on Ethereum, Nova outsources it to a committee with signed attestations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum Nova is an Arbitrum chain that posts transaction data to a Data Availability Committee (a group of members who store data and sign attestations) instead of Ethereum calldata, which makes fees much cheaper."
      },
      {
        "b": "Most common cause.",
        "t": "Nova is treated as identical to Arbitrum One in security."
      },
      {
        "b": "The fix.",
        "t": "For high-value contracts, prefer Arbitrum One with Ethereum DA."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Data availability is what lets anyone reconstruct L2 state; One puts it on Ethereum, Nova outsources it to a committee with signed attestations."
        ],
        "code": {
          "lines": [
            "// Nova: Inbox posts DAC certificates",
            "// committee members sign attestations",
            "// if the committee withholds data -> state can be challenged",
            "",
            "// One: data posted to Ethereum calldata"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Nova is treated as identical to Arbitrum One in security.",
          "The committee's threshold is low enough that a majority could collude on unavailability.",
          "A dApp expects calldata-level L1 data for proofs and Nova's DAC posted data is missing."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For high-value contracts, prefer Arbitrum One with Ethereum DA.",
          "For Nova, understand the committee set and threshold from Arbitrum's docs.",
          "Check the chain id and bridge before sending assets to Nova."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Arbitrum Nova's Data Availability Committee?",
        "a": "Arbitrum Nova is an Arbitrum chain that posts transaction data to a Data Availability Committee (a group of members who store data and sign attestations) instead of Ethereum calldata, which makes fees much cheaper. The trade-off is a trust assumption: the committee's majority can attest data availability and members must keep the data retrievable. For users it means Nova is cheaper but less trustless than Arbitrum One."
      },
      {
        "q": "Is Nova faster than One?",
        "a": "Both use Nitro; Nova's cheaper DA mainly lowers fees rather than changing the ordering model."
      },
      {
        "q": "Can I bridge between One and Nova directly?",
        "a": "You can bridge L1 to each chain; a direct path may exist through Arbitrum Bridge."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-stylus-contract-revert.html",
        "t": "Why does my Arbitrum Stylus (Rust/WASM) contract revert even though simulation passes?",
        "d": "A Stylus contract runs compiled WASM on Arbitrum's Stylus VM, so a revert is a panic, an out-of-ink condition, an unactivated program or an…"
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-stylus-wasm-contract-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How does Arbitrum Stylus change gas costs for contract developers?",
    "shortQ": "Stylus lets developers deploy contracts written in Rust, C++ or other languages compiled to WebAssembly alongside Solidity contracts on Arbitrum. WASM programs are cheaper for heavy computation (cryptography, hashing, large loops) because they execute on the WASM VM at lower gas per operation, while simple token transfers remain Solidity's domain. Stylus contracts interoperate with EVM contracts via the same address space and calls.",
    "title": "Arbitrum Stylus: WASM Contracts and Compute Cost | AutoCat",
    "desc": "Stylus lets developers deploy contracts written in Rust, C++ or other languages compiled to WebAssembly alongside Solidity contracts on Arbitrum.",
    "keywords": "crypto arbitrum stylus wasm contract, ethereum · arbitrum, how does arbitrum stylus change gas costs for contract developers",
    "lede": "Stylus adds a second VM to Nitro: WASM execution is charged in a different gas schedule, and cross-VM calls bridge between them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Stylus lets developers deploy contracts written in Rust, C++ or other languages compiled to WebAssembly alongside Solidity contracts on Arbitrum."
      },
      {
        "b": "Most common cause.",
        "t": "A small contract is rewritten in Stylus and saves nothing because call overhead dominates."
      },
      {
        "b": "The fix.",
        "t": "Use Stylus for compute-heavy logic (crypto, math, parsing) and keep simple logic in Solidity."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Stylus adds a second VM to Nitro: WASM execution is charged in a different gas schedule, and cross-VM calls bridge between them."
        ],
        "code": {
          "lines": [
            "// stylus project: Rust crate + cargo stylus",
            "cargo stylus deploy --private-key ...",
            "// deploy creates a WASM contract address",
            "// EVM <-> WASM calls via interfaces"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A small contract is rewritten in Stylus and saves nothing because call overhead dominates.",
          "The Stylus program's gas model or size limits differ and the deployment fails.",
          "Solidity libraries are expected to work unchanged in Stylus; languages differ."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Stylus for compute-heavy logic (crypto, math, parsing) and keep simple logic in Solidity.",
          "Test gas for both deployment and call paths on Arbitrum's stylus-testnode.",
          "Read Stylus documentation for size limits and the VM gas schedule."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Arbitrum Stylus change gas costs for contract developers?",
        "a": "Stylus lets developers deploy contracts written in Rust, C++ or other languages compiled to WebAssembly alongside Solidity contracts on Arbitrum. WASM programs are cheaper for heavy computation (cryptography, hashing, large loops) because they execute on the WASM VM at lower gas per operation, while simple token transfers remain Solidity's domain. Stylus contracts interoperate with EVM contracts via the same address space and calls."
      },
      {
        "q": "Is Stylus audited like Solidity?",
        "a": "It is a different toolchain; audits need Rust/WASM knowledge and the cross-VM boundary."
      },
      {
        "q": "Does Stylus affect the L1 data fee?",
        "a": "It changes L2 execution gas; the L1 data fee still depends on the transaction bytes posted."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-deposit-alias-l1-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "Why do Arbitrum deposits from an L1 contract show an aliased L2 sender address?",
    "shortQ": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1 address plus a fixed offset (0x1111...1111 mod 2^160), not the original contract address. That prevents a contract on L1 from impersonating an account on L2. EOAs are not aliased, so a wallet-to-wallet deposit arrives from the same address.",
    "title": "Arbitrum Address Aliasing: L1 Contract Sender on L2 | AutoCat",
    "desc": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1 address plus a fixed offset (0x1111...1111 mod 2^160), not the…",
    "keywords": "crypto arbitrum deposit alias l1, ethereum · arbitrum, why do arbitrum deposits from an l1 contract show an aliased l2 sender address",
    "lede": "The inbox aliases contract senders by adding an offset to the address so L2 contracts can tell a cross-chain call from a direct one.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1 address plus a fixed offset (0x1111...1111 mod 2^160), not the original contract address."
      },
      {
        "b": "Most common cause.",
        "t": "A contract calls a deposit and the L2 contract checks msg.sender == the L1 contract and fails."
      },
      {
        "b": "The fix.",
        "t": "On L2, expect the aliased address for L1 contract senders and check against the alias."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The inbox aliases contract senders by adding an offset to the address so L2 contracts can tell a cross-chain call from a direct one."
        ],
        "code": {
          "lines": [
            "L2 sender for an L1 contract = uint160(L1 address + 0x1111111111111111111111111111111111111111)",
            "// for EOA: no alias, sender is the same address",
            "",
            "// when returning to L1, unalias the sender"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A contract calls a deposit and the L2 contract checks msg.sender == the L1 contract and fails.",
          "The aliased address is mistaken for a random attacker address.",
          "Unaliasing is applied to EOAs and the wrong address is expected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "On L2, expect the aliased address for L1 contract senders and check against the alias.",
          "For the reverse message, unalias the L1 sender appropriately.",
          "Use Arbitrum's docs for the alias formula and helper libraries."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Arbitrum deposits from an L1 contract show an aliased L2 sender address?",
        "a": "When an L1 contract sends a message to Arbitrum (deposit or retryable ticket), the L2 side sees the sender as an aliased address: the L1 address plus a fixed offset (0x1111...1111 mod 2^160), not the original contract address. That prevents a contract on L1 from impersonating an account on L2. EOAs are not aliased, so a wallet-to-wallet deposit arrives from the same address."
      },
      {
        "q": "For a plain ETH deposit from MetaMask, is the sender aliased?",
        "a": "No. EOAs are not aliased; the L2 sender is your same wallet address."
      },
      {
        "q": "Is the alias reversible?",
        "a": "Yes. The offset is fixed, so the original address can be recovered by subtracting it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-sequencer-downtime-forced-inclusion.html",
        "t": "What happens to my transaction when an L2 sequencer goes down, and can I force it through?",
        "d": "A centralized sequencer orders L2 transactions, so when it halts new L2 transactions wait; you can still deposit directly on Ethereum, some…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-block-number-vs-l1-block",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "Why is the block number on Arbitrum different from Ethereum's?",
    "shortQ": "Arbitrum One produces L2 blocks roughly every 0.25 seconds while Ethereum produces one every 12 seconds, so the L2 block number runs much faster than L1. On Arbitrum the block.number value is the L2 block number, and the block also carries the L1 block number it is based on; tools that assume block numbers map to Ethereum timestamps or reorg windows can be off.",
    "title": "Arbitrum Block Numbers: L2 Blocks vs L1 Blocks Explained | AutoCat",
    "desc": "Arbitrum One produces L2 blocks roughly every 0.25 seconds while Ethereum produces one every 12 seconds, so the L2 block number runs much faster than L1.",
    "keywords": "crypto arbitrum block number vs, ethereum · arbitrum, why is the block number on arbitrum different from ethereum's",
    "lede": "Nitro sequences L2 blocks quickly and records the L1 block in each block's header fields; serving the L1 block number requires reading those fields or the ArbSys precompile.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum One produces L2 blocks roughly every 0.25 seconds while Ethereum produces one every 12 seconds, so the L2 block number runs much faster than L1."
      },
      {
        "b": "Most common cause.",
        "t": "A time lock computed as N blocks assumes 12-second blocks and expires 48x faster."
      },
      {
        "b": "The fix.",
        "t": "Use timestamps for time-based logic, or scale block counts to Arbitrum's block time."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Nitro sequences L2 blocks quickly and records the L1 block in each block's header fields; serving the L1 block number requires reading those fields or the ArbSys precompile."
        ],
        "code": {
          "lines": [
            "// Arbitrum L2 block time ~0.25s, L1 ~12s",
            "// block.number = L2 block number",
            "// L1 block number readable via block fields / ArbSys",
            "",
            "// timestamps are real unix timestamps"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A time lock computed as N blocks assumes 12-second blocks and expires 48x faster.",
          "The L1 block number is assumed equal to L2 block number for L1 blockhash checks.",
          "Explorer block numbers are misread as Ethereum heights."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use timestamps for time-based logic, or scale block counts to Arbitrum's block time.",
          "Read the L1 block number field when you need the base L1 block.",
          "Check the block time on the specific Arbitrum chain (One vs Nova)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the block number on Arbitrum different from Ethereum's?",
        "a": "Arbitrum One produces L2 blocks roughly every 0.25 seconds while Ethereum produces one every 12 seconds, so the L2 block number runs much faster than L1. On Arbitrum the block.number value is the L2 block number, and the block also carries the L1 block number it is based on; tools that assume block numbers map to Ethereum timestamps or reorg windows can be off."
      },
      {
        "q": "Are Arbitrum block timestamps the real time?",
        "a": "They are real Unix timestamps matching when the block was produced."
      },
      {
        "q": "What is an L2 reorg on Arbitrum?",
        "a": "Nitro can reorg short L2 sequences around L1 reorganizations; for finality wait for the L1 confirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Why does an Arbitrum withdrawal to Ethereum take about 7 days?",
        "d": "Optimistic rollups wait out a 45,818-block challenge period, then you must press Claim"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-gas-price-floor-arbos",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "What sets the minimum gas price on Arbitrum?",
    "shortQ": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that the chain's L2 fee never drops to zero even when idle. The floor is set by the chain's operators and can change; it is separate from Ethereum's base fee, which only enters through the L1 data fee. A wallet that sets gas price 0 or below the floor will have its transaction rejected or stuck.",
    "title": "Arbitrum Gas Price Floor: Arbitrum's Price Floor Explained | AutoCat",
    "desc": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that the chain's L2 fee never drops to zero even when idle.",
    "keywords": "crypto arbitrum gas price floor, ethereum · arbitrum, what sets the minimum gas price on arbitrum",
    "lede": "ArbOS computes L2 gas price with a moving average/backlog model; a separate floor parameter keeps it above a minimum value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that the chain's L2 fee never drops to zero even when idle."
      },
      {
        "b": "Most common cause.",
        "t": "A legacy transaction with gasPrice 0 is sent from a script and is rejected."
      },
      {
        "b": "The fix.",
        "t": "Use the network's suggested gas price from the RPC instead of hard-coding 0 or a legacy value."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ArbOS computes L2 gas price with a moving average/backlog model; a separate floor parameter keeps it above a minimum value."
        ],
        "code": {
          "lines": [
            "// L2 gas price = max(computed price, price floor)",
            "// floor is an ArbOS chain parameter",
            "// L1 data fee is separate",
            "",
            "// check via Arbitrum gas price RPC/explorer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A legacy transaction with gasPrice 0 is sent from a script and is rejected.",
          "The floor is assumed fixed at the Ethereum base fee.",
          "L2 gas price and L1 data fee are summed incorrectly in a wallet display."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the network's suggested gas price from the RPC instead of hard-coding 0 or a legacy value.",
          "Read the chain's current floor from ArbOS/gas tools if you build fee logic.",
          "Let ethers viem estimate fees; type-2 transactions handle the base fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "What sets the minimum gas price on Arbitrum?",
        "a": "Arbitrum has its own L2 gas price that follows congestion, plus a floor: ArbOS enforces a minimum gas price (the L2 price floor) so that the chain's L2 fee never drops to zero even when idle. The floor is set by the chain's operators and can change; it is separate from Ethereum's base fee, which only enters through the L1 data fee. A wallet that sets gas price 0 or below the floor will have its transaction rejected or stuck."
      },
      {
        "q": "Can the floor change?",
        "a": "Yes. It is a chain parameter that operators have adjusted; always fetch the current gas price."
      },
      {
        "q": "Is Arbitrum's gas price in gwei usually tiny?",
        "a": "It is usually much smaller than Ethereum L1; the L1 data fee is the larger part of most costs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-receipt-l1-block-number",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "Why is my Arbitrum transaction receipt missing or not final?",
    "shortQ": "Arbitrum confirms transactions in L2 within seconds, but a transaction is only L1-final once its L2 block has been posted and confirmed on Ethereum. Receipts on Arbitrum show the L2 block and status; to check L1 inclusion you look at the block's L1 confirmation via Arbitrum's explorer or the block's l1BlockNumber field. Exchanges may wait for L1 confirmation, so a confirmed-on-L2 transaction can still show pending on a deposit credited by a CEX.",
    "title": "Arbitrum Transaction Receipts: L1 Block and Confirmation Status | AutoCat",
    "desc": "Arbitrum confirms transactions in L2 within seconds, but a transaction is only L1-final once its L2 block has been posted and confirmed on Ethereum.",
    "keywords": "crypto arbitrum receipt l1 block, ethereum · arbitrum, why is my arbitrum transaction receipt missing or not final",
    "lede": "Nitro posts batches of L2 blocks to Ethereum; L2 confirmation is fast, while L1 finality depends on Ethereum's ~12s slots and posting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum confirms transactions in L2 within seconds, but a transaction is only L1-final once its L2 block has been posted and confirmed on Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "An L2-confirmed receipt is treated as final for a large exchange deposit."
      },
      {
        "b": "The fix.",
        "t": "For exchange deposits, wait for the exchange's confirmation rule (often L1 confirmation)."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Nitro posts batches of L2 blocks to Ethereum; L2 confirmation is fast, while L1 finality depends on Ethereum's ~12s slots and posting."
        ],
        "code": {
          "lines": [
            "const receipt = await provider.getTransactionReceipt(txHash);",
            "// receipt.blockNumber = L2 block",
            "// block.l1BlockNumber (Arbitrum) = L1 block it was posted with",
            "",
            "// deeper finality: L1 block is finalized"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An L2-confirmed receipt is treated as final for a large exchange deposit.",
          "The explorer shows the tx but the RPC provider is a lagging node.",
          "The receipt is fetched before the L2 block is confirmed and returns null."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For exchange deposits, wait for the exchange's confirmation rule (often L1 confirmation).",
          "Check the L1 block number on the block and wait for it to be finalized if needed.",
          "Poll getTransactionReceipt until non-null and confirmed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Arbitrum transaction receipt missing or not final?",
        "a": "Arbitrum confirms transactions in L2 within seconds, but a transaction is only L1-final once its L2 block has been posted and confirmed on Ethereum. Receipts on Arbitrum show the L2 block and status; to check L1 inclusion you look at the block's L1 confirmation via Arbitrum's explorer or the block's l1BlockNumber field. Exchanges may wait for L1 confirmation, so a confirmed-on-L2 transaction can still show pending on a deposit credited by a CEX."
      },
      {
        "q": "How fast is an Arbitrum transaction confirmed?",
        "a": "Usually in well under a second to a second at L2; L2 blocks are ~250 ms."
      },
      {
        "q": "Can an L2 tx be reorged?",
        "a": "Short L2 reorgs near L1 reorgs are possible; finality comes with L1 confirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-eth-deposit-how-long",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How long does an ETH deposit from Ethereum to Arbitrum take?",
    "shortQ": "An ETH or token deposit from Ethereum to Arbitrum goes through the Inbox and normally arrives on L2 within about 10 minutes (often much faster). The deposit transaction is retryable; when auto-redeem works the funds appear automatically. If the L2 gas limit was too low for the call, the ticket waits for manual redeem. Deposits from L1 contracts have an aliased L2 sender and less predictable auto-redeem.",
    "title": "Arbitrum Deposit Time: L1 to L2 Usually Within Minutes | AutoCat",
    "desc": "An ETH or token deposit from Ethereum to Arbitrum goes through the Inbox and normally arrives on L2 within about 10 minutes (often much faster).",
    "keywords": "crypto arbitrum eth deposit how, ethereum · arbitrum, how long does an eth deposit from ethereum to arbitrum take",
    "lede": "The Inbox emits a message on L1; the sequencer includes it in an L2 block and the retryable ticket auto-redeems if gas covers it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An ETH or token deposit from Ethereum to Arbitrum goes through the Inbox and normally arrives on L2 within about 10 minutes (often much faster)."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects instant arrival and sends the funds again on L2."
      },
      {
        "b": "The fix.",
        "t": "Check the L1 deposit transaction status first, then the retryable ticket on Arbitrum's bridge page."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The Inbox emits a message on L1; the sequencer includes it in an L2 block and the retryable ticket auto-redeems if gas covers it."
        ],
        "code": {
          "lines": [
            "// L1 tx to Inbox (depositEth)",
            "// wait for L2 credit",
            "// bridge UI: Deposit tab shows arrival",
            "// if delayed: check retryable ticket status"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expects instant arrival and sends the funds again on L2.",
          "The deposit is a contract call with a low L2 gas limit, so auto-redeem fails and the ticket waits.",
          "The L1 transaction is still pending on Ethereum (low fee) and the user looks on L2."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the L1 deposit transaction status first, then the retryable ticket on Arbitrum's bridge page.",
          "If the L2 call needs more gas, redeem the ticket manually on L2.",
          "Use the official bridge or a known fast bridge for deposits that must arrive quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does an ETH deposit from Ethereum to Arbitrum take?",
        "a": "An ETH or token deposit from Ethereum to Arbitrum goes through the Inbox and normally arrives on L2 within about 10 minutes (often much faster). The deposit transaction is retryable; when auto-redeem works the funds appear automatically. If the L2 gas limit was too low for the call, the ticket waits for manual redeem. Deposits from L1 contracts have an aliased L2 sender and less predictable auto-redeem."
      },
      {
        "q": "Can a deposit be lost?",
        "a": "Not lost; a failed auto-redeem leaves a retryable ticket that can be redeemed within its expiry."
      },
      {
        "q": "Do third-party bridges arrive faster than the canonical inbox?",
        "a": "They front their own liquidity and are fast, but they are a different trust model from the canonical bridge."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-sequencer-downtime-forced-inclusion.html",
        "t": "What happens to my transaction when an L2 sequencer goes down, and can I force it through?",
        "d": "A centralized sequencer orders L2 transactions, so when it halts new L2 transactions wait; you can still deposit directly on Ethereum, some…"
      },
      {
        "h": "/qa/crypto-l2-arbitrum-one-vs-nova.html",
        "t": "What is the difference between Arbitrum One and Arbitrum Nova?",
        "d": "Arbitrum One is a full optimistic rollup that posts all transaction data to Ethereum and hosts general DeFi; Arbitrum Nova uses a Data…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-arbos-upgrade-effect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How does an ArbOS upgrade change fees or behavior on Arbitrum?",
    "shortQ": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing). Upgrades are scheduled by the Arbitrum governance/security council and activate at an L1 block or timestamp; they can change fee parameters, precompile behavior or transaction handling. A client that hard-codes fee parameters can drift from chain behavior after an upgrade, so read parameters dynamically.",
    "title": "Arbitrum ArbOS Upgrades: Fee and Precompile Changes | AutoCat",
    "desc": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing).",
    "keywords": "crypto arbitrum arbos upgrade effect, ethereum · arbitrum, how does an arbos upgrade change fees or behavior on arbitrum",
    "lede": "ArbOS runs inside the Nitro node; version upgrades are embedded in the node software and activated on-chain at a scheduled block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing)."
      },
      {
        "b": "Most common cause.",
        "t": "Fee parameters (L1 pricing, floors) are hard-coded and stale after an upgrade."
      },
      {
        "b": "The fix.",
        "t": "Query ArbOS version and current fee parameters from the node instead of constants."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ArbOS runs inside the Nitro node; version upgrades are embedded in the node software and activated on-chain at a scheduled block."
        ],
        "code": {
          "lines": [
            "// check ArbOS version",
            "ArbSys(0x64).arbOSVersion()  // returns e.g. 40+",
            "",
            "// upgrades scheduled via governance; activation at a block/timestamp"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Fee parameters (L1 pricing, floors) are hard-coded and stale after an upgrade.",
          "A precompile's behavior changed and the client still assumes old return values.",
          "Node operators upgrade at different times during the activation window, causing RPC differences."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Query ArbOS version and current fee parameters from the node instead of constants.",
          "Follow Arbitrum's upgrade announcements for breaking changes.",
          "Use an RPC provider that upgraded its Nitro nodes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an ArbOS upgrade change fees or behavior on Arbitrum?",
        "a": "ArbOS is the L2 operating system layer of Arbitrum (fee accounting, retryables, precompiles, L1 pricing). Upgrades are scheduled by the Arbitrum governance/security council and activate at an L1 block or timestamp; they can change fee parameters, precompile behavior or transaction handling. A client that hard-codes fee parameters can drift from chain behavior after an upgrade, so read parameters dynamically."
      },
      {
        "q": "Do ArbOS upgrades require a hard fork of Ethereum?",
        "a": "No. They are Arbitrum chain upgrades activated at an L1 block or timestamp."
      },
      {
        "q": "Can an upgrade change gas costs?",
        "a": "Yes; fee schedule and pricing parameters are part of ArbOS and can be adjusted by upgrades."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-sequencer-feed-inbox",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "How does the Arbitrum sequencer order transactions and post them to Ethereum?",
    "shortQ": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on Ethereum. Users who send a transaction to the sequencer rely on it for inclusion order; a delayed sequencer can be bypassed by sending the transaction directly to the L1 Inbox (a delayed message), which is included after a delay window (forced inclusion).",
    "title": "Arbitrum Sequencer: Ordering, Batches and the L1 Inbox | AutoCat",
    "desc": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on Ethereum.",
    "keywords": "crypto arbitrum sequencer feed inbox, ethereum · arbitrum, how does the arbitrum sequencer order transactions and post them to ethereum",
    "lede": "The sequencer is the single orderer that streams blocks; the Inbox contract on L1 accepts both sequencer batches and direct delayed messages as a censorship escape hatch.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction sent to L1 Inbox expecting instant inclusion waits for the forced-inclusion delay."
      },
      {
        "b": "The fix.",
        "t": "Send normal transactions to the L2 RPC; use the L1 Inbox path only for censorship resistance."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The sequencer is the single orderer that streams blocks; the Inbox contract on L1 accepts both sequencer batches and direct delayed messages as a censorship escape hatch."
        ],
        "code": {
          "lines": [
            "// normal: send tx to Arbitrum RPC -> sequencer -> L2 block",
            "// escape: send to Inbox on L1 as a delayed message",
            "// delayed inclusion has a forced-inclusion window (e.g. ~24h+)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction sent to L1 Inbox expecting instant inclusion waits for the forced-inclusion delay.",
          "The sequencer's ordering is assumed to be neutral; MEV ordering happens inside it.",
          "The user thinks posting to L1 bypasses fees; the L1 message still pays L1 gas."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send normal transactions to the L2 RPC; use the L1 Inbox path only for censorship resistance.",
          "For time-sensitive transactions, understand the sequencer's ordering and fee market.",
          "Monitor sequencer uptime for inclusion guarantees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Arbitrum sequencer order transactions and post them to Ethereum?",
        "a": "Arbitrum's sequencer receives transactions, orders them and produces L2 blocks; it periodically posts compressed batches to the L1 Inbox on Ethereum. Users who send a transaction to the sequencer rely on it for inclusion order; a delayed sequencer can be bypassed by sending the transaction directly to the L1 Inbox (a delayed message), which is included after a delay window (forced inclusion)."
      },
      {
        "q": "Can the sequencer steal funds?",
        "a": "It can reorder or delay, but it cannot forge invalid state; fraud proofs and the delayed inbox constrain it."
      },
      {
        "q": "What is the forced inclusion window?",
        "a": "The time after which a delayed message from L1 must be included; check Arbitrum's current parameters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
        "d": "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate…"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-token-deposit-wrong-network",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "I sent a token from Ethereum to Arbitrum with the wrong bridge — can I recover it?",
    "shortQ": "If you bridged a token to Arbitrum through the canonical Arbitrum Bridge, you receive the canonical bridged token (arb-token) at the same address as the L1 token. If you used a third-party bridge, you receive that bridge's wrapped token, which may have a different contract and liquidity. Sending tokens to a bridge that does not support them, or to the wrong chain, usually leaves them held by the bridge contract; recovery depends on the bridge's support/owner and is not guaranteed.",
    "title": "Wrong Arbitrum Bridge Recovery: Canonical vs Third-Party Tokens | AutoCat",
    "desc": "If you bridged a token to Arbitrum through the canonical Arbitrum Bridge, you receive the canonical bridged token (arb-token) at the same address as the L1 token.",
    "keywords": "crypto arbitrum token deposit wrong, ethereum · arbitrum, i sent a token from ethereum to arbitrum with the wrong bridge — can i recover it",
    "lede": "Bridges lock or burn on the source and mint a representation on the destination; the representation is specific to the bridge route you used.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you bridged a token to Arbitrum through the canonical Arbitrum Bridge, you receive the canonical bridged token (arb-token) at the same address as the L1 token."
      },
      {
        "b": "Most common cause.",
        "t": "A token sent through a third-party bridge is expected to arrive as the native Arbitrum token."
      },
      {
        "b": "The fix.",
        "t": "Identify the bridge used and read its docs for recovery of unsupported tokens."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Bridges lock or burn on the source and mint a representation on the destination; the representation is specific to the bridge route you used."
        ],
        "code": {
          "lines": [
            "// canonical bridge: L1 token -> arbitrum gateway -> same-address L2 token",
            "// third-party: wrapped token at a different contract",
            "",
            "// check what arrived: wallet -> token contract -> explorer"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token sent through a third-party bridge is expected to arrive as the native Arbitrum token.",
          "A token sent to a bridge contract that does not list it is stuck and requires the bridge's admin.",
          "The L2 token address is assumed to be the same as L1 for third-party wrapped tokens."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Identify the bridge used and read its docs for recovery of unsupported tokens.",
          "Check the destination token contract on the Arbitrum explorer; add the right token to the wallet.",
          "For future transfers use the canonical bridge for native Arbitrum tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "I sent a token from Ethereum to Arbitrum with the wrong bridge — can I recover it?",
        "a": "If you bridged a token to Arbitrum through the canonical Arbitrum Bridge, you receive the canonical bridged token (arb-token) at the same address as the L1 token. If you used a third-party bridge, you receive that bridge's wrapped token, which may have a different contract and liquidity. Sending tokens to a bridge that does not support them, or to the wrong chain, usually leaves them held by the bridge contract; recovery depends on the bridge's support/owner and is not guaranteed."
      },
      {
        "q": "Are canonical bridged tokens the same as native USDC on Arbitrum?",
        "a": "No. Native USDC is issued by Circle on Arbitrum; canonical bridged USDC is a separate bridged token."
      },
      {
        "q": "Can a bridge support recover unsupported tokens?",
        "a": "Some bridge owners can rescue stuck tokens; it is their discretion, so contact the bridge's support with the tx hash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Why does an Arbitrum withdrawal to Ethereum take about 7 days?",
        "d": "Optimistic rollups wait out a 45,818-block challenge period, then you must press Claim"
      }
    ]
  },
  {
    "slug": "crypto-arbitrum-withdraw-eth-vs-token-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Arbitrum",
    "question": "Does withdrawing an ERC-20 from Arbitrum to Ethereum take the same time as ETH?",
    "shortQ": "Both ETH and ERC-20 withdrawals from Arbitrum to Ethereum use the canonical bridge: the L2 message enters the Outbox on Ethereum and can be finalized after the ~7-day challenge period. The difference is on the Ethereum side: ETH is paid directly by the Outbox, while ERC-20 tokens are released by the L1 gateway contract for that token. Some tokens bridged through third-party gateways may have different timing.",
    "title": "Arbitrum Withdrawal Timing: ETH and ERC-20 Use the Same Outbox | AutoCat",
    "desc": "Both ETH and ERC-20 withdrawals from Arbitrum to Ethereum use the canonical bridge: the L2 message enters the Outbox on Ethereum and can be finalized after the ~7-day challenge period.",
    "keywords": "crypto arbitrum withdraw eth vs, ethereum · arbitrum, does withdrawing an erc-20 from arbitrum to ethereum take the same time as eth",
    "lede": "A withdrawal is an L2-to-L1 message; finalization calls the Outbox with a proof regardless of the asset, and the asset's gateway releases or burns on L1.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Both ETH and ERC-20 withdrawals from Arbitrum to Ethereum use the canonical bridge: the L2 message enters the Outbox on Ethereum and can be finalized after the ~7-day challenge period."
      },
      {
        "b": "Most common cause.",
        "t": "ERC-20 withdrawals are expected to be faster or slower than ETH; both share the challenge period."
      },
      {
        "b": "The fix.",
        "t": "Use the canonical Arbitrum bridge for ETH and canonical tokens."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A withdrawal is an L2-to-L1 message; finalization calls the Outbox with a proof regardless of the asset, and the asset's gateway releases or burns on L1."
        ],
        "code": {
          "lines": [
            "// L2: initiate withdrawal (ETH or ERC-20 gateway)",
            "// wait ~7 days",
            "// L1: Outbox.executeTransaction(proof ...)",
            "// token released by the L1 gateway"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "ERC-20 withdrawals are expected to be faster or slower than ETH; both share the challenge period.",
          "The token is a third-party bridge wrapper and the canonical bridge has no gateway for it.",
          "The user attempts to finalize before the challenge period ends."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the canonical Arbitrum bridge for ETH and canonical tokens.",
          "Check the token has an L1 gateway (canonical mapping) before withdrawing.",
          "Finalize after the bridge UI marks the withdrawal ready."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does withdrawing an ERC-20 from Arbitrum to Ethereum take the same time as ETH?",
        "a": "Both ETH and ERC-20 withdrawals from Arbitrum to Ethereum use the canonical bridge: the L2 message enters the Outbox on Ethereum and can be finalized after the ~7-day challenge period. The difference is on the Ethereum side: ETH is paid directly by the Outbox, while ERC-20 tokens are released by the L1 gateway contract for that token. Some tokens bridged through third-party gateways may have different timing."
      },
      {
        "q": "Is there a faster way to move ERC-20s off Arbitrum?",
        "a": "Third-party bridges offer fast liquidity but add counterparty risk and fees."
      },
      {
        "q": "Do I need ETH on L1 to finalize?",
        "a": "Yes. The finalization transaction on Ethereum needs L1 ETH for gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-arbitrum-one-vs-nova.html",
        "t": "What is the difference between Arbitrum One and Arbitrum Nova?",
        "d": "Arbitrum One is a full optimistic rollup that posts all transaction data to Ethereum and hosts general DeFi; Arbitrum Nova uses a Data…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-base-op-stack-deposit-transaction-type",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "What is the deposit transaction type 0x7e on Base and Optimism?",
    "shortQ": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits. It is created by the OptimismPortal contract on L1 and appears in L2 blocks with sourceHash, mint (for ETH deposits) and isSystemTx fields instead of a normal signature; the transaction is not signed by a user on L2. Explorers show it as a deposit or 'L1→L2' transaction.",
    "title": "OP Stack Deposit Transaction Type 0x7e: L1 to L2 Deposits | AutoCat",
    "desc": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits.",
    "keywords": "crypto base op stack deposit, ethereum · base, what is the deposit transaction type 0x7e on base and optimism",
    "lede": "The OP Stack has a system transaction type for deposits so the L2 can mint ETH and credit balances without a user signature.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits."
      },
      {
        "b": "Most common cause.",
        "t": "A deposit transaction is expected to have a normal from-address signature."
      },
      {
        "b": "The fix.",
        "t": "Recognize type 0x7e as an L1 deposit in indexers and exclude it from user metrics."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The OP Stack has a system transaction type for deposits so the L2 can mint ETH and credit balances without a user signature."
        ],
        "code": {
          "lines": [
            "// type 0x7e fields:",
            "sourceHash, from, to, mint, value, gas, isSystemTx, data",
            "// no signature fields",
            "",
            "// created by OptimismPortal on L1"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A deposit transaction is expected to have a normal from-address signature.",
          "The mint field is used to credit ETH deposits; ERC-20 deposits are a normal call to the token contract after the deposit.",
          "The transaction is treated as a user transaction in analytics and messes up active-address counts."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Recognize type 0x7e as an L1 deposit in indexers and exclude it from user metrics.",
          "For ERC-20 deposits, look for the deposit transaction that calls the token contract to mint/transfer.",
          "Use the chain's explorer to see the L1 origin of the deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the deposit transaction type 0x7e on Base and Optimism?",
        "a": "Base and other OP Stack chains use a special deposit transaction type 0x7e (126) for L1-to-L2 deposits. It is created by the OptimismPortal contract on L1 and appears in L2 blocks with sourceHash, mint (for ETH deposits) and isSystemTx fields instead of a normal signature; the transaction is not signed by a user on L2. Explorers show it as a deposit or 'L1→L2' transaction."
      },
      {
        "q": "Can a user send type 0x7e directly?",
        "a": "No. It is a system transaction created by the portal contract on L1."
      },
      {
        "q": "Are deposits reversible?",
        "a": "A deposit can be replayed if it was not finalized; once on L2 it cannot be reverted by the sender."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Why is my ETH on Base not showing in MetaMask or my wallet?",
        "d": "ETH on Base is a separate balance on chain ID 8453; the wallet has to be on the Base network to see it"
      },
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      }
    ]
  },
  {
    "slug": "crypto-base-l1-fee-component-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "Why is there an extra L1 fee on Base transactions?",
    "shortQ": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee. The L1 fee is computed by the GasPriceOracle precompile (0x420000000000000000000000000000000000000F) from the size of the transaction's data and the current L1 base fee. It is shown separately on explorers and included in the total fee deducted from your ETH.",
    "title": "Base L1 Fee: OP Stack Data Fee and GasPriceOracle | AutoCat",
    "desc": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee.",
    "keywords": "crypto base l1 fee component, ethereum · base, why is there an extra l1 fee on base transactions",
    "lede": "OP Stack charges for posting data to L1 via a predeploy oracle; the fee scales with the transaction's data footprint, not its compute.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee."
      },
      {
        "b": "Most common cause.",
        "t": "The L1 fee is compared with Ethereum L1 gas and looks like a double charge."
      },
      {
        "b": "The fix.",
        "t": "Estimate the total with the OP Stack fee functions (getL1Fee) or the RPC's estimate."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "OP Stack charges for posting data to L1 via a predeploy oracle; the fee scales with the transaction's data footprint, not its compute."
        ],
        "code": {
          "lines": [
            "// GasPriceOracle predeploy",
            "0x420000000000000000000000000000000000000F",
            "getL1Fee(bytes txData)",
            "// total fee = L2 gas fee + L1 fee"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The L1 fee is compared with Ethereum L1 gas and looks like a double charge.",
          "The transaction data is large and the L1 fee grows more than the L2 gas.",
          "The wallet's estimate ignores the L1 fee and the balance check fails."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Estimate the total with the OP Stack fee functions (getL1Fee) or the RPC's estimate.",
          "Reduce calldata to lower the L1 fee.",
          "Keep ETH on Base to cover both fee components."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is there an extra L1 fee on Base transactions?",
        "a": "Base (an OP Stack chain) posts transaction data to Ethereum, so every transaction pays an L2 execution fee plus an L1 data fee. The L1 fee is computed by the GasPriceOracle precompile (0x420000000000000000000000000000000000000F) from the size of the transaction's data and the current L1 base fee. It is shown separately on explorers and included in the total fee deducted from your ETH."
      },
      {
        "q": "Is the L1 fee paid in ETH?",
        "a": "Yes. On Base the fee is charged in ETH on L2 even though the cost comes from posting data to Ethereum, so your ETH balance covers both parts."
      },
      {
        "q": "Does the L1 fee change over time?",
        "a": "Yes, it tracks Ethereum's base fee and blob fees, so it rises when L1 is busy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-base-block-time-2-seconds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "What is Base's block time and why do confirmations feel instant?",
    "shortQ": "Base produces blocks every 2 seconds (OP Stack default), and the sequencer also gives a preconfirmation as soon as the transaction is accepted, which is why apps show near-instant confirmation. The preconfirmation is a promise by the sequencer, not L1 finality; for final settlement you wait for Base blocks to be posted and confirmed on Ethereum (and a withdrawal waits ~7 days in the challenge period).",
    "title": "Base Block Time: 2-Second Blocks and Soft Confirmations | AutoCat",
    "desc": "Base produces blocks every 2 seconds (OP Stack default), and the sequencer also gives a preconfirmation as soon as the transaction is accepted, which is why apps show near-instant confirmation.",
    "keywords": "crypto base block time 2, ethereum · base, what is base's block time and why do confirmations feel instant",
    "lede": "OP Stack sequences 2-second blocks and posts batches to L1; a preconfirmation is the sequencer's early receipt before the block is posted.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base produces blocks every 2 seconds (OP Stack default), and the sequencer also gives a preconfirmation as soon as the transaction is accepted, which is why apps show near-instant confirmation."
      },
      {
        "b": "Most common cause.",
        "t": "A preconfirmed transaction is treated as final for a large payment."
      },
      {
        "b": "The fix.",
        "t": "For most UX, show preconfirmation; for finality wait for L1 confirmation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "OP Stack sequences 2-second blocks and posts batches to L1; a preconfirmation is the sequencer's early receipt before the block is posted."
        ],
        "code": {
          "lines": [
            "// Base block time: 2s",
            "// preconfirmation -> instant UI",
            "// posting to L1 -> L1 finality",
            "// canonical withdrawal -> ~7 days"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A preconfirmed transaction is treated as final for a large payment.",
          "A 2-second block is assumed to be 12 seconds like Ethereum and a time lock is off.",
          "The user expects L1 finality in seconds and is confused by a delayed exchange credit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For most UX, show preconfirmation; for finality wait for L1 confirmation.",
          "Use timestamps for time-based logic, not block numbers.",
          "Use the OP Stack confirmation rules of the service you integrate with."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Base's block time and why do confirmations feel instant?",
        "a": "Base produces blocks every 2 seconds (OP Stack default), and the sequencer also gives a preconfirmation as soon as the transaction is accepted, which is why apps show near-instant confirmation. The preconfirmation is a promise by the sequencer, not L1 finality; for final settlement you wait for Base blocks to be posted and confirmed on Ethereum (and a withdrawal waits ~7 days in the challenge period)."
      },
      {
        "q": "Can a preconfirmed transaction be dropped?",
        "a": "A sequencer could reorder or drop preconfirmed transactions around an L1 reorg, so treat it as pending, not final."
      },
      {
        "q": "Is Base's block time fixed?",
        "a": "It is a chain setting controlled by the OP Stack configuration; check Base's documentation for the current block time value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      }
    ]
  },
  {
    "slug": "crypto-base-sequencer-fee-vault",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "Where do Base's transaction fees go?",
    "shortQ": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2 priority fee goes to the sequencer operator (Coinbase). The base fee portion is burned per EIP-1559 rules on L2. So Base fees do not all go to one place: the sequencer revenue is the L2 priority fee, and the L1 fee covers Ethereum data costs.",
    "title": "Base Fees: L2 Priority Fees to Sequencer and L1 Data Fee Burned | AutoCat",
    "desc": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2 priority fee goes to the sequencer operator (Coinbase).",
    "keywords": "crypto base sequencer fee vault, ethereum · base, where do base's transaction fees go",
    "lede": "OP Stack splits fees: L1 fee is forwarded to pay L1 posting, the L2 base fee is burned, and the L2 priority fee is collected by the sequencer's fee vault.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2 priority fee goes to the sequencer operator (Coinbase)."
      },
      {
        "b": "Most common cause.",
        "t": "All Base fees are assumed to go to Coinbase."
      },
      {
        "b": "The fix.",
        "t": "For cost estimation, sum L2 gas fee and L1 data fee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "OP Stack splits fees: L1 fee is forwarded to pay L1 posting, the L2 base fee is burned, and the L2 priority fee is collected by the sequencer's fee vault."
        ],
        "code": {
          "lines": [
            "// fee components on Base",
            "L2 base fee (burned)",
            "L2 priority fee -> sequencer",
            "L1 data fee -> L1 data posting cost",
            "",
            "// sequencer fee vault holds collected priority fees"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "All Base fees are assumed to go to Coinbase.",
          "The L2 priority fee is set high thinking it changes ordering on L1.",
          "The L1 fee is assumed to be revenue for the sequencer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For cost estimation, sum L2 gas fee and L1 data fee.",
          "To know revenue, look at the sequencer fee vault, not the total fees paid.",
          "Use the oracle's getL1Fee for L1 costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do Base's transaction fees go?",
        "a": "On Base, the L1 data fee portion of each transaction pays the cost of posting data to Ethereum (burned as L1 blob/gas cost), while the L2 priority fee goes to the sequencer operator (Coinbase). The base fee portion is burned per EIP-1559 rules on L2. So Base fees do not all go to one place: the sequencer revenue is the L2 priority fee, and the L1 fee covers Ethereum data costs."
      },
      {
        "q": "Is Base decentralized?",
        "a": "Base runs an OP Stack sequencer operated by Coinbase with a path to decentralization; it is not a permissionless sequencer today."
      },
      {
        "q": "Can priority fee on Base affect ordering?",
        "a": "Within the sequencer's ordering, yes; it does not bypass the L1 posting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      }
    ]
  },
  {
    "slug": "crypto-base-native-usdc-vs-bridged-usdc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "What is the difference between native USDC and bridged USDC on Base?",
    "shortQ": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived through a bridge from Ethereum. Native USDC can be redeemed with Circle and integrates with CCTP cross-chain transfers; USDC.e is a bridged wrapper with a different contract address. Many apps moved to native USDC, but some older pools still use USDC.e, so a swap may show two tokens with the same symbol.",
    "title": "Base USDC: Native Circle USDC vs Bridged USDC.e | AutoCat",
    "desc": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived through a bridge from Ethereum.",
    "keywords": "crypto base native usdc vs, ethereum · base, what is the difference between native usdc and bridged usdc on base",
    "lede": "Native USDC is minted by Circle on the chain; bridged USDC is a representation backed by a bridge's locked funds on another chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived through a bridge from Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "USDC.e is sent to an app expecting native USDC and the balance shows zero."
      },
      {
        "b": "The fix.",
        "t": "Always paste/verify the token contract address; do not rely on the symbol."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Native USDC is minted by Circle on the chain; bridged USDC is a representation backed by a bridge's locked funds on another chain."
        ],
        "code": {
          "lines": [
            "// native USDC on Base: issued by Circle (ask the app / check chain docs)",
            "// USDC.e: bridged wrapper contract",
            "",
            "// compare contract addresses, not symbols"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDC.e is sent to an app expecting native USDC and the balance shows zero.",
          "A pool uses USDC.e and the user swaps into native USDC by symbol and gets a different token.",
          "The bridge route is used to move USDC to Base when CCTP offers a native mint."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always paste/verify the token contract address; do not rely on the symbol.",
          "Use CCTP or Circle-supported routes for native USDC across chains.",
          "If an app needs USDC.e, swap on a pool with liquidity for that pair."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between native USDC and bridged USDC on Base?",
        "a": "Base has two common dollar assets: native USDC, issued directly by Circle on Base, and bridged USDC (often labeled USDC.e), which arrived through a bridge from Ethereum. Native USDC can be redeemed with Circle and integrates with CCTP cross-chain transfers; USDC.e is a bridged wrapper with a different contract address. Many apps moved to native USDC, but some older pools still use USDC.e, so a swap may show two tokens with the same symbol."
      },
      {
        "q": "Is USDC.e safe?",
        "a": "It depends on the bridge that backs it; native USDC has direct issuer redemption."
      },
      {
        "q": "Can native USDC and USDC.e be swapped 1:1?",
        "a": "Usually close to 1:1 on deep pools, but the exchange rate and liquidity depend on the pool."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Why is my ETH on Base not showing in MetaMask or my wallet?",
        "d": "ETH on Base is a separate balance on chain ID 8453; the wallet has to be on the Base network to see it"
      }
    ]
  },
  {
    "slug": "crypto-base-cdp-paymaster-usdc-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "How does a Base paymaster let users pay gas in USDC or get sponsored?",
    "shortQ": "A paymaster is an ERC-4337 contract that agrees to pay gas for a user operation. On Base, Coinbase's Developer Platform Paymaster can sponsor gas for smart wallets, or charge fees in USDC by swapping part of the user's USDC to ETH inside the operation. The app chooses sponsorship rules (which calls, which users, up to what limit) and the paymaster's deposit funds the gas on the EntryPoint.",
    "title": "Base Paymaster: USDC Gas Payment and Sponsored UserOps | AutoCat",
    "desc": "A paymaster is an ERC-4337 contract that agrees to pay gas for a user operation. On Base, Coinbase's Developer Platform Paymaster can sponsor gas for smart wallets, or charge fees in USDC by swapping…",
    "keywords": "crypto base cdp paymaster usdc, ethereum · base, how does a base paymaster let users pay gas in usdc or get sponsored",
    "lede": "The UserOperation carries paymasterAndData; the EntryPoint calls the paymaster's validatePaymasterUserOp and later charges it the gas cost from its deposit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A paymaster is an ERC-4337 contract that agrees to pay gas for a user operation."
      },
      {
        "b": "Most common cause.",
        "t": "The paymaster deposit runs out and user operations revert with AA31."
      },
      {
        "b": "The fix.",
        "t": "Fund and monitor the paymaster's EntryPoint deposit; set per-user and per-call spending limits."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The UserOperation carries paymasterAndData; the EntryPoint calls the paymaster's validatePaymasterUserOp and later charges it the gas cost from its deposit."
        ],
        "code": {
          "lines": [
            "// UserOperation includes",
            "paymasterAndData: paymaster address + data",
            "// paymaster validates and sponsors; EntryPoint deducts deposit",
            "",
            "// on Base: CDP Paymaster, USDC fee payment mode"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The paymaster deposit runs out and user operations revert with AA31.",
          "Sponsorship rules reject the call (wrong contract or selector) and the op fails validation.",
          "The app assumes gasless means free for everyone, exhausting the sponsorship budget."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fund and monitor the paymaster's EntryPoint deposit; set per-user and per-call spending limits.",
          "Whitelist the target contracts and selectors the paymaster will sponsor.",
          "Show the fee token (ETH or USDC) and amount to the user before the operation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Base paymaster let users pay gas in USDC or get sponsored?",
        "a": "A paymaster is an ERC-4337 contract that agrees to pay gas for a user operation. On Base, Coinbase's Developer Platform Paymaster can sponsor gas for smart wallets, or charge fees in USDC by swapping part of the user's USDC to ETH inside the operation. The app chooses sponsorship rules (which calls, which users, up to what limit) and the paymaster's deposit funds the gas on the EntryPoint."
      },
      {
        "q": "Do users need ETH on Base if a paymaster sponsors?",
        "a": "No. The paymaster pays the gas; the user still needs any token the app's action requires."
      },
      {
        "q": "Is the paymaster a wallet?",
        "a": "No. It is a contract that validates and pays for user operations; the user's smart account remains the sender."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-base-coinbase-smart-wallet-passkey-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "How does a Coinbase Smart Wallet address relate to my passkey?",
    "shortQ": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory. Its address is derived with CREATE2 from the factory address, salt and the owner (a passkey public key or a signer address), so the address exists before the contract is deployed; the first operation can deploy it. Passkeys sign user operations through the WebAuthn signature, and the wallet secures keys in the device's secure enclave rather than a seed phrase on paper.",
    "title": "Coinbase Smart Wallet: Passkey and Counterfactual Address | AutoCat",
    "desc": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory.",
    "keywords": "crypto base coinbase smart wallet, ethereum · base, how does a coinbase smart wallet address relate to my passkey",
    "lede": "Smart wallet addresses are counterfactual: CREATE2 predicts the address from factory inputs, and any first user operation with initCode deploys the account at that address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet address is thought to change after deployment; it is fixed by the factory inputs."
      },
      {
        "b": "The fix.",
        "t": "Back up the passkey (sync or a second signer) before holding funds."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Smart wallet addresses are counterfactual: CREATE2 predicts the address from factory inputs, and any first user operation with initCode deploys the account at that address."
        ],
        "code": {
          "lines": [
            "// address = CREATE2(factory, salt, initCodeHash(owner))",
            "// owner: WebAuthn passkey public key or EOA signer",
            "// first userOp includes factory + factoryData to deploy"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet address is thought to change after deployment; it is fixed by the factory inputs.",
          "Deleting the passkey from the device without a backup loses the owner; the wallet cannot sign.",
          "The passkey is created on the wrong domain/rpId and WebAuthn verification fails."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Back up the passkey (sync or a second signer) before holding funds.",
          "Verify the receiving address against the wallet's own address display.",
          "Understand that the wallet needs the paymaster or ETH to pay for its first deployment."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Coinbase Smart Wallet address relate to my passkey?",
        "a": "A Coinbase Smart Wallet is an ERC-4337 contract account deployed by the Coinbase Smart Wallet factory. Its address is derived with CREATE2 from the factory address, salt and the owner (a passkey public key or a signer address), so the address exists before the contract is deployed; the first operation can deploy it. Passkeys sign user operations through the WebAuthn signature, and the wallet secures keys in the device's secure enclave rather than a seed phrase on paper."
      },
      {
        "q": "Can I import a Coinbase Smart Wallet into MetaMask?",
        "a": "No. It is a contract account controlled by its passkey or signer; move funds to an EOA if you need a seed-phrase wallet."
      },
      {
        "q": "Is the smart wallet on other chains?",
        "a": "The same wallet can be deployed on supported chains; addresses depend on the factory deployed on each chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-base-withdrawal-prove-finalize-fault-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "What are the prove and finalize steps for a Base withdrawal?",
    "shortQ": "Withdrawing from Base to Ethereum through the canonical OP Stack bridge has two L1 steps. First proveWithdrawalTransaction submits the withdrawal's output root proof and gets it recorded against a dispute game; after the dispute game's finality period passes and the withdrawal's 7-day delay elapses, finalizeWithdrawalTransaction pays out ETH or releases the token. The Base Bridge UI tracks the status and runs both steps.",
    "title": "Base Withdrawal: proveWithdrawalTransaction then Finalize | AutoCat",
    "desc": "Withdrawing from Base to Ethereum through the canonical OP Stack bridge has two L1 steps. First proveWithdrawalTransaction submits the withdrawal's output root proof and gets it recorded against a…",
    "keywords": "crypto base withdrawal prove finalize, ethereum · base, what are the prove and finalize steps for a base withdrawal",
    "lede": "The OP Stack proves withdrawals against dispute games; finalization requires the game to be finalized and the withdrawal to be past its delay.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Withdrawing from Base to Ethereum through the canonical OP Stack bridge has two L1 steps."
      },
      {
        "b": "Most common cause.",
        "t": "finalize is called before proving or before the dispute game is finalized."
      },
      {
        "b": "The fix.",
        "t": "Use the Base Bridge UI or the OP Stack SDK to build prove and finalize transactions."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The OP Stack proves withdrawals against dispute games; finalization requires the game to be finalized and the withdrawal to be past its delay."
        ],
        "code": {
          "lines": [
            "// step 1 (after L2 state is on L1)",
            "optimismPortal.proveWithdrawalTransaction(...)",
            "// step 2 (after finality + delay ~7 days)",
            "optimismPortal.finalizeWithdrawalTransaction(...)",
            "",
            "// or let the Base Bridge UI do both"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "finalize is called before proving or before the dispute game is finalized.",
          "The wrong output root or dispute game index is used in the proof.",
          "A third-party bridge is used expecting the canonical timing; fast routes have their own rules."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Base Bridge UI or the OP Stack SDK to build prove and finalize transactions.",
          "Track the dispute game status and the withdrawal delay.",
          "Finalize from the L1 recipient address with ETH for gas."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the prove and finalize steps for a Base withdrawal?",
        "a": "Withdrawing from Base to Ethereum through the canonical OP Stack bridge has two L1 steps. First proveWithdrawalTransaction submits the withdrawal's output root proof and gets it recorded against a dispute game; after the dispute game's finality period passes and the withdrawal's 7-day delay elapses, finalizeWithdrawalTransaction pays out ETH or releases the token. The Base Bridge UI tracks the status and runs both steps."
      },
      {
        "q": "Can anyone finalize my withdrawal?",
        "a": "Yes. Finalization is permissionless once valid; the funds are sent to the recipient encoded in the withdrawal."
      },
      {
        "q": "Why 7 days?",
        "a": "The dispute game challenge window gives time to catch an invalid output root before funds are released."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-base-deposit-eth-from-l1-portal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "How do I deposit ETH from Ethereum to Base directly?",
    "shortQ": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit and data (or use the Base Bridge UI). The portal emits a deposit event and the L2 includes a type 0x7e deposit transaction that mints and sends the ETH, usually within a couple of minutes. For a contract call deposit, the L2 gas limit must cover the call; insufficient gas makes the deposit fail on L2 (it can be replayed).",
    "title": "Base ETH Deposit: OptimismPortal depositTransaction | AutoCat",
    "desc": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit and data (or use the Base Bridge UI).",
    "keywords": "crypto base deposit eth from, ethereum · base, how do i deposit eth from ethereum to base directly",
    "lede": "The portal locks ETH on L1 and the OP Stack sequencer includes a deposit transaction on L2 that mints the same amount to the recipient.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit and data (or use the Base Bridge UI)."
      },
      {
        "b": "Most common cause.",
        "t": "The L2 gas limit is too low for the contract call and the deposit fails on L2."
      },
      {
        "b": "The fix.",
        "t": "Call depositTransaction with enough gas for the L2 call, or use the Bridge UI."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The portal locks ETH on L1 and the OP Stack sequencer includes a deposit transaction on L2 that mints the same amount to the recipient."
        ],
        "code": {
          "lines": [
            "// L1",
            "optimismPortal.depositTransaction(_to, _value, _gasLimit, _isCreation, _data)",
            "// wait for L2 deposit tx to be included",
            "",
            "// or Base Bridge UI -> Deposit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The L2 gas limit is too low for the contract call and the deposit fails on L2.",
          "The user sends ETH to the portal contract address directly (not via depositTransaction) and the funds are stuck.",
          "The deposit is sent to an address whose key the user does not control."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call depositTransaction with enough gas for the L2 call, or use the Bridge UI.",
          "Never send a plain ETH transfer to the portal or bridge contract.",
          "Check the deposit transaction on BaseScan (type 0x7e) after a few minutes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit ETH from Ethereum to Base directly?",
        "a": "An ETH deposit to Base goes through the OptimismPortal contract on Ethereum: call depositTransaction with the recipient, value, gas limit and data (or use the Base Bridge UI). The portal emits a deposit event and the L2 includes a type 0x7e deposit transaction that mints and sends the ETH, usually within a couple of minutes. For a contract call deposit, the L2 gas limit must cover the call; insufficient gas makes the deposit fail on L2 (it can be replayed)."
      },
      {
        "q": "Is the deposit reversible?",
        "a": "Failed L2 deposits can be replayed from the L1 deposit record; a successful deposit cannot be reversed by the sender."
      },
      {
        "q": "How long does it take?",
        "a": "Usually under a few minutes depending on the sequencer's inclusion of the deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
        "d": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea…"
      },
      {
        "h": "/qa/crypto-l2-optimism-superchain-op-stack.html",
        "t": "What is the Superchain, and which chains run on the OP Stack?",
        "d": "The OP Stack is Optimism's open-source rollup software and the Superchain is the group of chains built on it that share L1 security and…"
      }
    ]
  },
  {
    "slug": "crypto-base-chain-id-rpc-network-settings",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "What network settings do I need to add Base to a wallet?",
    "shortQ": "Base mainnet uses chain ID 8453, currency ETH, the public RPC at mainnet.base.org (or a provider URL) and the explorer basescan.org. Base Sepolia testnet uses chain ID 84532. Wallets need these fields to show the network; the chain id matters because a transaction signed for another chain is invalid on Base and vice versa.",
    "title": "Base Network Settings: Chain ID 8453, RPC and Explorer | AutoCat",
    "desc": "Base mainnet uses chain ID 8453, currency ETH, the public RPC at mainnet.base.org (or a provider URL) and the explorer basescan.org. Base Sepolia testnet uses chain ID 84532.",
    "keywords": "crypto base chain id rpc, ethereum · base, what network settings do i need to add base to a wallet",
    "lede": "EIP-3085 lets a dApp request adding a chain by chain id and RPC; the wallet enforces EIP-155 chain ids on signatures.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Base mainnet uses chain ID 8453, currency ETH, the public RPC at mainnet.base.org (or a provider URL) and the explorer basescan.org."
      },
      {
        "b": "Most common cause.",
        "t": "The user's wallet is on Base Sepolia while the app is on mainnet and balances look wrong."
      },
      {
        "b": "The fix.",
        "t": "Add the network via the dApp's wallet_addEthereumChain request with the official values."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "EIP-3085 lets a dApp request adding a chain by chain id and RPC; the wallet enforces EIP-155 chain ids on signatures."
        ],
        "code": {
          "lines": [
            "// Base mainnet",
            "chainId: 8453",
            "RPC: mainnet.base.org (official public RPC)",
            "explorer: basescan.org",
            "currency: ETH",
            "",
            "// Base Sepolia: 84532"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user's wallet is on Base Sepolia while the app is on mainnet and balances look wrong.",
          "A copied RPC from an untrusted site is used and transactions are intercepted.",
          "Chain ID is entered as a string or wrong number and the wallet rejects the network."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add the network via the dApp's wallet_addEthereumChain request with the official values.",
          "Use a reputable RPC provider for production.",
          "Confirm the chain id in the wallet before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What network settings do I need to add Base to a wallet?",
        "a": "Base mainnet uses chain ID 8453, currency ETH, the public RPC at mainnet.base.org (or a provider URL) and the explorer basescan.org. Base Sepolia testnet uses chain ID 84532. Wallets need these fields to show the network; the chain id matters because a transaction signed for another chain is invalid on Base and vice versa."
      },
      {
        "q": "What is Base's gas token?",
        "a": "ETH is the only gas token on Base; there is no separate Base-branded gas token to buy or hold."
      },
      {
        "q": "Is Base Sepolia free for testing?",
        "a": "Testnet ETH is available from faucets; testnet has no real value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-l2-optimism-superchain-op-stack.html",
        "t": "What is the Superchain, and which chains run on the OP Stack?",
        "d": "The OP Stack is Optimism's open-source rollup software and the Superchain is the group of chains built on it that share L1 security and…"
      }
    ]
  },
  {
    "slug": "crypto-base-bridged-token-withdraw-l1-gateway",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "Why can't I withdraw a token from Base to Ethereum with the standard bridge?",
    "shortQ": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered L2-to-L1 token mapping (an L2 token created through the standard bridge). Tokens deployed only on Base, or third-party bridged tokens, have no canonical withdrawal route; you must use the bridge that supports them or a swap to a bridged asset. On the official bridge, the token must be the L2 token mapped to an L1 token.",
    "title": "Base Token Withdrawal: L1 Token Address and Gateway Mapping | AutoCat",
    "desc": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered L2-to-L1 token mapping (an L2 token created through the standard…",
    "keywords": "crypto base bridged token withdraw, ethereum · base, why can't i withdraw a token from base to ethereum with the standard bridge",
    "lede": "The standard bridge locks/burns tokens on L2 and unlocks on L1 using the token pair mapping stored in the L1 standard bridge; without a mapping the withdrawal call reverts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered L2-to-L1 token mapping (an L2 token created through the standard bridge)."
      },
      {
        "b": "Most common cause.",
        "t": "A token launched only on Base is sent to the bridge and the withdrawal fails."
      },
      {
        "b": "The fix.",
        "t": "Check the token's L1 counterpart exists (Base docs/token lists) before bridging."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The standard bridge locks/burns tokens on L2 and unlocks on L1 using the token pair mapping stored in the L1 standard bridge; without a mapping the withdrawal call reverts."
        ],
        "code": {
          "lines": [
            "// L1StandardBridge mapping",
            "l1Token <-> l2Token",
            "// withdraw only if mapping exists",
            "",
            "// check: token address on Base -> does it have an L1 token?"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token launched only on Base is sent to the bridge and the withdrawal fails.",
          "The token is a third-party bridge wrapper and does not use the canonical bridge.",
          "The wrong L1 token address is given as the target."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token's L1 counterpart exists (Base docs/token lists) before bridging.",
          "For native Base-only tokens, swap to ETH/USDC to move value to L1.",
          "Use the official bridge UI, which only lists mapped tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I withdraw a token from Base to Ethereum with the standard bridge?",
        "a": "The canonical OP Stack bridge can withdraw a token from Base to Ethereum only if the token has an L1 representation and a registered L2-to-L1 token mapping (an L2 token created through the standard bridge). Tokens deployed only on Base, or third-party bridged tokens, have no canonical withdrawal route; you must use the bridge that supports them or a swap to a bridged asset. On the official bridge, the token must be the L2 token mapped to an L1 token."
      },
      {
        "q": "Are tokens issued natively on Base bridged by Circle (USDC) different?",
        "a": "Circle's native USDC on Base uses CCTP for cross-chain transfer, not the standard token bridge; use CCTP or an exchange."
      },
      {
        "q": "Can the L1 token be the same address as L2?",
        "a": "For OP Stack bridged tokens the addresses usually differ; the mapping stores the pair."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      },
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      }
    ]
  },
  {
    "slug": "crypto-base-coinbase-exchange-withdrawal-eth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Base",
    "question": "I withdrew ETH from Coinbase to Base — where did it go?",
    "shortQ": "When withdrawing from Coinbase you choose the network: Ethereum, Base or another supported chain. If you chose Base, the ETH is sent on Base (chain 8453) and will not appear in a wallet set to Ethereum until you switch the wallet to Base or add the network. If you chose Ethereum, it arrives on L1. Coinbase may also credit it to the Coinbase account for a Coinbase user; check the withdrawal's destination address and network on the exchange.",
    "title": "Coinbase Withdrawal to Base: Network Choice and Missing ETH | AutoCat",
    "desc": "When withdrawing from Coinbase you choose the network: Ethereum, Base or another supported chain.",
    "keywords": "crypto base coinbase exchange withdrawal, ethereum · base, i withdrew eth from coinbase to base — where did it go",
    "lede": "Exchanges send on the network selected at withdrawal; the same ETH address can exist on multiple EVM chains and the balance is per chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When withdrawing from Coinbase you choose the network: Ethereum, Base or another supported chain."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal went to Base but the wallet is on Ethereum, so the balance shows zero."
      },
      {
        "b": "The fix.",
        "t": "Check the Coinbase withdrawal details for the network and tx hash."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Exchanges send on the network selected at withdrawal; the same ETH address can exist on multiple EVM chains and the balance is per chain."
        ],
        "code": {
          "lines": [
            "// withdrawal record",
            "network: Base (8453) vs Ethereum (1)",
            "tx hash -> basescan.org or etherscan.io",
            "to address -> same 0x address on both chains"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal went to Base but the wallet is on Ethereum, so the balance shows zero.",
          "The user copied an Ethereum-only address or a contract address as the destination.",
          "The withdrawal is still pending exchange review."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the Coinbase withdrawal details for the network and tx hash.",
          "Open the hash on the explorer for that network (BaseScan vs Etherscan).",
          "Switch the wallet to Base or import the address there to see the ETH."
        ]
      }
    ],
    "faq": [
      {
        "q": "I withdrew ETH from Coinbase to Base — where did it go?",
        "a": "When withdrawing from Coinbase you choose the network: Ethereum, Base or another supported chain. If you chose Base, the ETH is sent on Base (chain 8453) and will not appear in a wallet set to Ethereum until you switch the wallet to Base or add the network. If you chose Ethereum, it arrives on L1. Coinbase may also credit it to the Coinbase account for a Coinbase user; check the withdrawal's destination address and network on the exchange."
      },
      {
        "q": "Can I move ETH from Base to Ethereum?",
        "a": "Yes via the canonical bridge (7 days) or a fast third-party bridge, or send to an exchange that supports both networks."
      },
      {
        "q": "What if I sent to the wrong network?",
        "a": "If the address is yours, the funds exist on the network you chose; add that network to access them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
        "d": "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-gaspriceoracle-l1-fee-precompile",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How do I calculate the L1 data fee on Optimism with the GasPriceOracle?",
    "shortQ": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and getL2BaseFee. The L1 fee depends on the size of the transaction's data and Ethereum's blob/gas prices; total fee = L2 execution gas × L2 gas price + getL1Fee(serializedTx). Wallets and SDKs call the oracle instead of estimating the L1 part themselves.",
    "title": "Optimism L1 Fee: GasPriceOracle getL1Fee Precompile | AutoCat",
    "desc": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and getL2BaseFee.",
    "keywords": "crypto optimism gaspriceoracle l1 fee, ethereum · optimism, how do i calculate the l1 data fee on optimism with the gaspriceoracle",
    "lede": "The OP Stack computes the L1 data fee from the posted data footprint using parameters stored in the L1Block predeploy and Ethereum's base fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and getL2BaseFee."
      },
      {
        "b": "Most common cause.",
        "t": "The L1 fee is computed by multiplying L2 gas by the L2 gas price only."
      },
      {
        "b": "The fix.",
        "t": "Call getL1Fee with the serialized transaction (signed or the exact data) before sending."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The OP Stack computes the L1 data fee from the posted data footprint using parameters stored in the L1Block predeploy and Ethereum's base fee."
        ],
        "code": {
          "lines": [
            "// predeploy",
            "0x420000000000000000000000000000000000000F",
            "getL1Fee(bytes transactionData)",
            "getL2BaseFee()",
            "",
            "// total = gasUsed * effectiveGasPrice + l1Fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The L1 fee is computed by multiplying L2 gas by the L2 gas price only.",
          "The serialized transaction passed to getL1Fee is not the final signed form and the estimate is low.",
          "The oracle address is assumed to be the same as another OP Stack chain (it is a standard predeploy)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call getL1Fee with the serialized transaction (signed or the exact data) before sending.",
          "Add the L1 fee to the L2 gas cost for the total.",
          "Check the receipt for the actual L1 fee charged."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the L1 data fee on Optimism with the GasPriceOracle?",
        "a": "Optimism's GasPriceOracle predeploy at 0x420000000000000000000000000000000000000F exposes getL1Fee(txData), getL1FeeUpperBound and getL2BaseFee. The L1 fee depends on the size of the transaction's data and Ethereum's blob/gas prices; total fee = L2 execution gas × L2 gas price + getL1Fee(serializedTx). Wallets and SDKs call the oracle instead of estimating the L1 part themselves."
      },
      {
        "q": "Is the L1 fee charged even if the transaction fails?",
        "a": "Yes. The data was posted to L1, so the L1 fee is charged even for reverted transactions."
      },
      {
        "q": "Why does the L1 fee change between chains?",
        "a": "Different OP Stack chains can configure fee parameters and scalars; the oracle returns the chain-specific value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      },
      {
        "h": "/qa/crypto-l2-preconfirmation-soft-confirmation.html",
        "t": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
        "d": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-sequencer-batch-submission",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How does the Optimism sequencer submit batches to Ethereum?",
    "shortQ": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob transactions (Ecotone/ Fjord upgrades moved data to blobs with a compression). The batch inbox contract on L1 records the data; the L2 output root is derived from it and challenged in dispute games. The cost of posting this data is what the L1 fee on each transaction pays for.",
    "title": "Optimism Sequencer Batches: Channels, Compression and Blobs | AutoCat",
    "desc": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob transactions (Ecotone/ Fjord upgrades moved data to blobs…",
    "keywords": "crypto optimism sequencer batch submission, ethereum · optimism, how does the optimism sequencer submit batches to ethereum",
    "lede": "Batches are the data availability layer: if nobody posts them, L2 state cannot be verified on L1 and withdrawals cannot be proven.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob transactions (Ecotone/ Fjord upgrades moved data to blobs with a compression)."
      },
      {
        "b": "Most common cause.",
        "t": "A transaction is confirmed on L2 but the batch is not yet posted; L1 finality lags."
      },
      {
        "b": "The fix.",
        "t": "For L1 finality, wait for the L2 output root to be proposed and proven/finalized."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Batches are the data availability layer: if nobody posts them, L2 state cannot be verified on L1 and withdrawals cannot be proven."
        ],
        "code": {
          "lines": [
            "// OP Stack batch pipeline",
            "txs -> channel -> compressed -> batch submission tx",
            "// L1: BatchInbox address (chain-specific)",
            "// blobs (type 3) after Ecotone; calldata before"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A transaction is confirmed on L2 but the batch is not yet posted; L1 finality lags.",
          "The user assumes L2 blocks equal L1 inclusion.",
          "An L1 reorg changes the batch ordering around the L2 head."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For L1 finality, wait for the L2 output root to be proposed and proven/finalized.",
          "Understand that L1 fee tracks batch posting cost.",
          "Use the chain's explorer to see the L1 batch and output root for a block."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Optimism sequencer submit batches to Ethereum?",
        "a": "The Optimism sequencer collects L2 transactions into channels, compresses them and posts them to Ethereum as batch data in calldata or blob transactions (Ecotone/ Fjord upgrades moved data to blobs with a compression). The batch inbox contract on L1 records the data; the L2 output root is derived from it and challenged in dispute games. The cost of posting this data is what the L1 fee on each transaction pays for."
      },
      {
        "q": "Do batches contain the full transactions?",
        "a": "They contain enough data to reconstruct L2 state; with blobs the data is in the blob commitments."
      },
      {
        "q": "Who posts the batches?",
        "a": "The sequencer's batcher submits them to the L1 batch inbox contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-fault-proof-dispute-game",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "What is a fault proof dispute game on Optimism?",
    "shortQ": "Optimism's fault proofs let anyone challenge an L2 output root proposed on Ethereum. The proposer posts a claim; a challenger can dispute it in a dispute game that steps through the computation with the Cannon MIPS interpreter on L1 until one side is proven right. Once the game is resolved and the finality period ends, the output root is final and withdrawals can be proven against it. Honest proposals that face no valid challenge become final after the game window.",
    "title": "Optimism Fault Proof Games: Cannon, Claims and Finality | AutoCat",
    "desc": "Optimism's fault proofs let anyone challenge an L2 output root proposed on Ethereum. The proposer posts a claim; a challenger can dispute it in a dispute game that steps through the computation with…",
    "keywords": "crypto optimism fault proof dispute, ethereum · optimism, what is a fault proof dispute game on optimism",
    "lede": "Dispute games implement an interactive bisection of the state transition; the final single instruction is executed on L1 to decide the winner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Optimism's fault proofs let anyone challenge an L2 output root proposed on Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "A game still in progress is treated as final and the withdrawal proof fails."
      },
      {
        "b": "The fix.",
        "t": "Use the Optimism SDK or portal helpers that select a valid, uninvalidated game."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Dispute games implement an interactive bisection of the state transition; the final single instruction is executed on L1 to decide the winner."
        ],
        "code": {
          "lines": [
            "// L1 contracts",
            "DisputeGameFactory -> FaultDisputeGame",
            "// each game has a root claim, status, resolution time",
            "",
            "// withdrawals are proven against a game's output root"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A game still in progress is treated as final and the withdrawal proof fails.",
          "The game type (Cannon vs permissioned) differs and the proof targets the wrong factory.",
          "The challenger delays until the clock runs out on the defender."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Optimism SDK or portal helpers that select a valid, uninvalidated game.",
          "Wait for game finality plus the withdrawal delay before finalizing.",
          "Operate a monitor/challenger if you rely on the chain for high-value contracts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a fault proof dispute game on Optimism?",
        "a": "Optimism's fault proofs let anyone challenge an L2 output root proposed on Ethereum. The proposer posts a claim; a challenger can dispute it in a dispute game that steps through the computation with the Cannon MIPS interpreter on L1 until one side is proven right. Once the game is resolved and the finality period ends, the output root is final and withdrawals can be proven against it. Honest proposals that face no valid challenge become final after the game window."
      },
      {
        "q": "Are fault proofs permissionless?",
        "a": "Yes. Anyone can propose and challenge within the game rules on Optimism mainnet."
      },
      {
        "q": "Do fault proofs make withdrawals faster?",
        "a": "No. The 7-day delay remains as a security window for the dispute game."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Why has my Optimism (OP Stack) deposit not shown up on L2 yet?",
        "d": "An L1-to-L2 deposit on an OP Stack chain is a cross-domain message that must be included in an L2 block after the L1 transaction is final;…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-l2-to-l1-message-cross-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How do I send a message from Optimism to Ethereum using the CrossDomainMessenger?",
    "shortQ": "The OP Stack has a cross-domain messenger at a predeploy (0x4200000000000000000000000000000000000007 on both layers). A contract on Optimism calls sendMessage(target, message, minGasLimit) and pays a fee; after the message is included in an L2 output root and proven on L1, the recipient is called on Ethereum with the message. The relayer or anyone can call relayMessage on L1 with the proof once the output root is finalized.",
    "title": "Optimism CrossDomainMessenger: sendMessage on L2 to L1 | AutoCat",
    "desc": "The OP Stack has a cross-domain messenger at a predeploy (0x4200000000000000000000000000000000000007 on both layers).",
    "keywords": "crypto optimism l2 to l1, ethereum · optimism, how do i send a message from optimism to ethereum using the crossdomainmessenger",
    "lede": "Messages are stored in an append-only sent message list on L2 and proven on L1 against a finalized output root; a relayer submits the proof and executes the call.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The OP Stack has a cross-domain messenger at a predeploy (0x4200000000000000000000000000000000000007 on both layers)."
      },
      {
        "b": "Most common cause.",
        "t": "The L1 call is expected immediately; it waits for the output root finality (days)."
      },
      {
        "b": "The fix.",
        "t": "Set minGasLimit with headroom for the L1 call."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Messages are stored in an append-only sent message list on L2 and proven on L1 against a finalized output root; a relayer submits the proof and executes the call."
        ],
        "code": {
          "lines": [
            "// L2",
            "crossDomainMessenger.sendMessage{value: fee}(targetOnL1, message, minGasLimit)",
            "// L1 after finality",
            "crossDomainMessenger.relayMessage(...proof)",
            "",
            "// predeploy: 0x4200000000000000000000000000000000000007"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The L1 call is expected immediately; it waits for the output root finality (days).",
          "minGasLimit is too low for the L1 call and the relay fails (a failed relay can be retried).",
          "The message is sent to the L1 messenger instead of the L2 one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set minGasLimit with headroom for the L1 call.",
          "Use the Optimism SDK to build the proof and relayMessage call.",
          "Check if a relayer service covers your chain for faster relay."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I send a message from Optimism to Ethereum using the CrossDomainMessenger?",
        "a": "The OP Stack has a cross-domain messenger at a predeploy (0x4200000000000000000000000000000000000007 on both layers). A contract on Optimism calls sendMessage(target, message, minGasLimit) and pays a fee; after the message is included in an L2 output root and proven on L1, the recipient is called on Ethereum with the message. The relayer or anyone can call relayMessage on L1 with the proof once the output root is finalized."
      },
      {
        "q": "Does the messenger message wait 7 days?",
        "a": "It waits for the output root to be finalized on L1, which follows the withdrawal finality window."
      },
      {
        "q": "Can the message be replayed?",
        "a": "The messenger tracks successful messages; a message executed once cannot be re-executed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-withdrawal-finalize-after-proven",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How do I finalize an Optimism withdrawal after proving it?",
    "shortQ": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output root, and after the 7-day finalization period you call finalizeWithdrawalTransaction on the OptimismPortal. The Optimism/Base bridge UI does both steps; if you proved it yourself you must wait for the dispute game to be finalized and the delay to pass before finalize succeeds.",
    "title": "Optimism Withdrawal: Prove, Wait 7 Days, Finalize | AutoCat",
    "desc": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output root, and after the 7-day finalization period you call…",
    "keywords": "crypto optimism withdrawal finalize after, ethereum · optimism, how do i finalize an optimism withdrawal after proving it",
    "lede": "The portal records the proved withdrawal with its timestamp; finalization checks the delay and that the output root was not invalidated.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output root, and after the 7-day finalization period you call finalizeWithdrawalTransaction on the OptimismPortal."
      },
      {
        "b": "Most common cause.",
        "t": "The finalize call is made after proving but before the 7-day delay."
      },
      {
        "b": "The fix.",
        "t": "Track the withdrawal ID in the bridge UI and use its buttons or SDK calls."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The portal records the proved withdrawal with its timestamp; finalization checks the delay and that the output root was not invalidated."
        ],
        "code": {
          "lines": [
            "optimismPortal.proveWithdrawalTransaction(withdrawal, disputeGameIndex, outputRootProof, withdrawalProof)",
            "// wait finality + 7 days",
            "optimismPortal.finalizeWithdrawalTransaction(withdrawal)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The finalize call is made after proving but before the 7-day delay.",
          "The dispute game used for the proof was later invalidated.",
          "The withdrawal recipient is a contract that reverts on receiving ETH, blocking finalization."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track the withdrawal ID in the bridge UI and use its buttons or SDK calls.",
          "After proving, set a reminder for the finalization date.",
          "If the recipient contract rejects calls, use a withdrawal to an EOA address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I finalize an Optimism withdrawal after proving it?",
        "a": "An Optimism withdrawal (ETH or ERC-20) is initiated on L2, then proven on L1 with proveWithdrawalTransaction against a finalized output root, and after the 7-day finalization period you call finalizeWithdrawalTransaction on the OptimismPortal. The Optimism/Base bridge UI does both steps; if you proved it yourself you must wait for the dispute game to be finalized and the delay to pass before finalize succeeds."
      },
      {
        "q": "Can the recipient be changed after proving?",
        "a": "No. The withdrawal data fixes the recipient; a different recipient needs a new withdrawal."
      },
      {
        "q": "Do I pay gas to finalize?",
        "a": "Yes. The finalize transaction is sent on Ethereum, so the recipient needs L1 ETH to pay its gas fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-optimism-superchain-op-stack.html",
        "t": "What is the Superchain, and which chains run on the OP Stack?",
        "d": "The OP Stack is Optimism's open-source rollup software and the Superchain is the group of chains built on it that share L1 security and…"
      },
      {
        "h": "/qa/crypto-l2-preconfirmation-soft-confirmation.html",
        "t": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
        "d": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-deposit-erc20-standard-bridge",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How do I deposit an ERC-20 token from Ethereum to Optimism?",
    "shortQ": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To. First approve the bridge to spend the token on L1, then call depositERC20; the bridge locks the L1 token and the sequencer mints/credits the corresponding Optimism token through a deposit call on L2. The deposit arrives within a few minutes; the L2 token address is the bridged mapping, not necessarily the same as L1.",
    "title": "Optimism ERC-20 Deposit: L1StandardBridge and Approval | AutoCat",
    "desc": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To.",
    "keywords": "crypto optimism deposit erc20 standard, ethereum · optimism, how do i deposit an erc-20 token from ethereum to optimism",
    "lede": "The standard bridge maps L1 and L2 tokens; deposits are invariant messages that call the L2 token's mint/transfer through the L2StandardBridge.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To."
      },
      {
        "b": "Most common cause.",
        "t": "No approval is given before depositERC20 and the transferFrom fails."
      },
      {
        "b": "The fix.",
        "t": "Approve the bridge for the exact amount, then deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The standard bridge maps L1 and L2 tokens; deposits are invariant messages that call the L2 token's mint/transfer through the L2StandardBridge."
        ],
        "code": {
          "lines": [
            "// L1",
            "token.approve(L1StandardBridge, amount)",
            "L1StandardBridge.depositERC20(l1Token, l2Token, amount, l2Gas, data)",
            "// arrival on Optimism: bridged token (mapping)",
            "",
            "// or the Optimism Bridge UI"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "No approval is given before depositERC20 and the transferFrom fails.",
          "The user expects the same token address on L2; the bridged token has its own address.",
          "The L2 gas limit is too low for a contract call deposit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve the bridge for the exact amount, then deposit.",
          "Read the L2 token address from the bridge mapping/UI and add it to the wallet.",
          "Use the official bridge UI to avoid wrong addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit an ERC-20 token from Ethereum to Optimism?",
        "a": "An ERC-20 deposit to Optimism uses the L1StandardBridge (0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1) via depositERC20 or depositERC20To. First approve the bridge to spend the token on L1, then call depositERC20; the bridge locks the L1 token and the sequencer mints/credits the corresponding Optimism token through a deposit call on L2. The deposit arrives within a few minutes; the L2 token address is the bridged mapping, not necessarily the same as L1."
      },
      {
        "q": "Is the bridged token the same as a native Optimism token?",
        "a": "No. Bridged tokens are representations of L1 tokens; native tokens (like native USDC) use different issuers."
      },
      {
        "q": "Can I deposit any ERC-20?",
        "a": "Only tokens whose L1/L2 mapping exists via the standard bridge; official bridged tokens are listed in the Optimism docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Why has my Optimism (OP Stack) deposit not shown up on L2 yet?",
        "d": "An L1-to-L2 deposit on an OP Stack chain is a cross-domain message that must be included in an L2 block after the L1 transaction is final;…"
      },
      {
        "h": "/qa/crypto-l2-preconfirmation-soft-confirmation.html",
        "t": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
        "d": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-l1block-number-predeploy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "How do I read the latest L1 block number inside an Optimism contract?",
    "shortQ": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as number(), timestamp(), basefee() and blobBaseFee() return the latest L1 block data known to L2. Contracts use this instead of block.number (which is the L2 block number) to make L1-time decisions or price the L1 data fee.",
    "title": "Optimism L1Block Predeploy: L1 Block Number and Base Fee | AutoCat",
    "desc": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as number(), timestamp(), basefee() and blobBaseFee() return the…",
    "keywords": "crypto optimism l1block number predeploy, ethereum · optimism, how do i read the latest l1 block number inside an optimism contract",
    "lede": "The sequencer writes the latest L1 block info into the L1Block predeploy as part of L1 info deposits at the start of each L2 block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as number(), timestamp(), basefee() and blobBaseFee() return the latest L1 block data known to L2."
      },
      {
        "b": "Most common cause.",
        "t": "block.number inside L2 is treated as Ethereum's block number."
      },
      {
        "b": "The fix.",
        "t": "Call the L1Block predeploy functions for L1 values."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The sequencer writes the latest L1 block info into the L1Block predeploy as part of L1 info deposits at the start of each L2 block."
        ],
        "code": {
          "lines": [
            "// predeploy",
            "0x4200000000000000000000000000000000000015",
            "L1Block(0x4200...0015).number()",
            "L1Block(...).timestamp()",
            "L1Block(...).basefee()",
            "L1Block(...).blobBaseFee()"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "block.number inside L2 is treated as Ethereum's block number.",
          "The L1 block info is stale by a few L2 blocks and used for exact-time logic.",
          "The predeploy address is mistyped and returns empty data."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call the L1Block predeploy functions for L1 values.",
          "Use timestamps with tolerance for time-based logic.",
          "Remember L2 block time (2s on Base/Optimism) when converting block counts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the latest L1 block number inside an Optimism contract?",
        "a": "OP Stack chains expose the L1 block info through the L1Block predeploy at 0x4200000000000000000000000000000000000015: functions such as number(), timestamp(), basefee() and blobBaseFee() return the latest L1 block data known to L2. Contracts use this instead of block.number (which is the L2 block number) to make L1-time decisions or price the L1 data fee."
      },
      {
        "q": "Does L1Block update every L2 block?",
        "a": "The info deposit at the start of each L2 block writes the latest known L1 block data."
      },
      {
        "q": "Can I get L1 block hashes?",
        "a": "The predeploy exposes the latest L1 block hash and related fields; older L1 blockhashes are not available through it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-sequencer-downtime-forced-inclusion.html",
        "t": "What happens to my transaction when an L2 sequencer goes down, and can I force it through?",
        "d": "A centralized sequencer orders L2 transactions, so when it halts new L2 transactions wait; you can still deposit directly on Ethereum, some…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-block-explorer-etherscan",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "Which block explorer shows Optimism transactions and their L1 batch?",
    "shortQ": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer. A transaction page shows the L2 receipt and, under the batch view, the L1 transaction that posted its data along with the output root/dispute game status. This helps you see whether an L2-confirmed transaction has reached L1 finality.",
    "title": "Optimism Block Explorer: Optimistic Etherscan and L1 Batch Links | AutoCat",
    "desc": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer.",
    "keywords": "crypto optimism block explorer etherscan, ethereum · optimism, which block explorer shows optimism transactions and their l1 batch",
    "lede": "Explorers index L2 blocks and link them to L1 batch submissions and output roots; the L1 posting is separate from the L2 confirmation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer."
      },
      {
        "b": "Most common cause.",
        "t": "A confirmed L2 transaction is assumed final before the L1 batch is posted."
      },
      {
        "b": "The fix.",
        "t": "Read the tx page's batch and L1 links."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Explorers index L2 blocks and link them to L1 batch submissions and output roots; the L1 posting is separate from the L2 confirmation."
        ],
        "code": {
          "lines": [
            "// explorer pages",
            "optimistic.etherscan.io/tx/<hash>",
            "// batch index, L1 batch tx, output root game",
            "",
            "// compare: Basescan for Base, scrollscan for Scroll"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A confirmed L2 transaction is assumed final before the L1 batch is posted.",
          "The L1 batch transaction is looked up by the same hash as the L2 tx.",
          "The explorer shows 'pending' because the node is lagging."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the tx page's batch and L1 links.",
          "For finality, check the output root game state on L1.",
          "Use the explorer's L1-to-L2 deposit page for deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which block explorer shows Optimism transactions and their L1 batch?",
        "a": "Optimism transactions are viewable on Optimistic Etherscan (optimistic.etherscan.io) and the OP Mainnet explorer. A transaction page shows the L2 receipt and, under the batch view, the L1 transaction that posted its data along with the output root/dispute game status. This helps you see whether an L2-confirmed transaction has reached L1 finality."
      },
      {
        "q": "Why is the L2 tx not on Etherscan L1?",
        "a": "It is an L2 transaction; L1 only has the batch data transaction, not the individual tx."
      },
      {
        "q": "Does the explorer show preconfirmation?",
        "a": "Explorers usually show the transaction after the L2 block is produced (a couple of seconds), not the sequencer's preconfirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      },
      {
        "h": "/qa/crypto-l2-preconfirmation-soft-confirmation.html",
        "t": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
        "d": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-superchain-shared-sequencer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "What is the Optimism Superchain and how do its chains relate?",
    "shortQ": "The Superchain is Optimism's network of OP Stack chains (OP Mainnet, Base, Unichain, Ink and others) that share the same codebase, the OP governance framework and (in the plan) a shared sequencing layer. Each chain has its own sequencer and its own bridge/portal and L1 fee oracle; the shared stack means tooling and addresses (predeploys like the messenger) are similar. Being a Superchain member does not mean identical parameters or security.",
    "title": "Optimism Superchain: OP Stack Chains and Shared Security | AutoCat",
    "desc": "The Superchain is Optimism's network of OP Stack chains (OP Mainnet, Base, Unichain, Ink and others) that share the same codebase, the OP governance framework and (in the plan) a shared sequencing…",
    "keywords": "crypto optimism superchain shared sequencer, ethereum · optimism, what is the optimism superchain and how do its chains relate",
    "lede": "OP Stack defines the shared L2 contracts and predeploys; chains differ in gas settings, sequencing, data availability and governance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Superchain is Optimism's network of OP Stack chains (OP Mainnet, Base, Unichain, Ink and others) that share the same codebase, the OP governance framework and (in the plan) a shared sequencing layer."
      },
      {
        "b": "Most common cause.",
        "t": "A chain is assumed to inherit the security of OP Mainnet exactly."
      },
      {
        "b": "The fix.",
        "t": "Read each chain's parameters (block time, fee scalars, governance)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "OP Stack defines the shared L2 contracts and predeploys; chains differ in gas settings, sequencing, data availability and governance."
        ],
        "code": {
          "lines": [
            "// predeplace addresses are standard across OP Stack chains",
            "0x4200000000000000000000000000000000000007 messenger",
            "0x420000000000000000000000000000000000000F gas oracle",
            "",
            "// parameters differ per chain"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A chain is assumed to inherit the security of OP Mainnet exactly.",
          "Predeploy addresses are hard-coded the same but chain-specific fee scalars differ.",
          "Cross-chain messages between two OP Stack chains are expected to be native; they still go via L1."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read each chain's parameters (block time, fee scalars, governance).",
          "Verify predeploy addresses on the chain you use.",
          "For cross-chain flows, use the official bridges or messaging that route through L1."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Optimism Superchain and how do its chains relate?",
        "a": "The Superchain is Optimism's network of OP Stack chains (OP Mainnet, Base, Unichain, Ink and others) that share the same codebase, the OP governance framework and (in the plan) a shared sequencing layer. Each chain has its own sequencer and its own bridge/portal and L1 fee oracle; the shared stack means tooling and addresses (predeploys like the messenger) are similar. Being a Superchain member does not mean identical parameters or security."
      },
      {
        "q": "Are all Superchain chains compatible?",
        "a": "They share the OP Stack so contracts and tooling usually work, but gas token, fee parameters and governance differ."
      },
      {
        "q": "Is a shared sequencer live?",
        "a": "Shared sequencing is a roadmap item; check Optimism docs for current status."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Should I move funds with the official L2 bridge or a third-party bridge?",
        "d": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for…"
      }
    ]
  },
  {
    "slug": "crypto-optimism-l2-base-fee-burn",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Optimism",
    "question": "Is the L2 base fee burned on Optimism?",
    "shortQ": "On OP Stack chains the L2 base fee is burned (EIP-1559 style) while the L2 priority fee goes to the sequencer; the L1 data fee covers posting to Ethereum. So an Optimism transaction fee has three components: burned L2 base fee, sequencer priority fee, and L1 data fee. The sequencer revenue is the priority fee (and any block-building profit), not the L1 data fee.",
    "title": "Optimism L2 Base Fee: Burned or Sent to the Sequencer? | AutoCat",
    "desc": "On OP Stack chains the L2 base fee is burned (EIP-1559 style) while the L2 priority fee goes to the sequencer; the L1 data fee covers posting to Ethereum.",
    "keywords": "crypto optimism l2 base fee, ethereum · optimism, is the l2 base fee burned on optimism",
    "lede": "OP Stack follows EIP-1559 on L2: base fee burned, priority fee to coinbase; the L1 fee is forwarded for L1 data costs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On OP Stack chains the L2 base fee is burned (EIP-1559 style) while the L2 priority fee goes to the sequencer; the L1 data fee covers posting to Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "All fees are assumed to go to the sequencer."
      },
      {
        "b": "The fix.",
        "t": "Model total cost as base + priority + L1 data fee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "OP Stack follows EIP-1559 on L2: base fee burned, priority fee to coinbase; the L1 fee is forwarded for L1 data costs."
        ],
        "code": {
          "lines": [
            "// fee split on OP Stack",
            "L2 base fee -> burn",
            "L2 priority fee -> sequencer coinbase",
            "L1 data fee -> L1 data posting"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "All fees are assumed to go to the sequencer.",
          "The L1 fee is set to zero thinking it is optional; the protocol adds it regardless.",
          "The burned base fee is counted as sequencer revenue."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Model total cost as base + priority + L1 data fee.",
          "For sequencer revenue, read the coinbase priority fees.",
          "Use the GasPriceOracle for the L1 fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the L2 base fee burned on Optimism?",
        "a": "On OP Stack chains the L2 base fee is burned (EIP-1559 style) while the L2 priority fee goes to the sequencer; the L1 data fee covers posting to Ethereum. So an Optimism transaction fee has three components: burned L2 base fee, sequencer priority fee, and L1 data fee. The sequencer revenue is the priority fee (and any block-building profit), not the L1 data fee."
      },
      {
        "q": "Does Optimism have a gas token?",
        "a": "OP Mainnet and Base both use ETH as their L2 native gas token; there is no separate gas token for either chain."
      },
      {
        "q": "Can the L2 base fee be zero?",
        "a": "The base fee adjusts down toward a minimum parameter; check the chain's settings for the floor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
        "d": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-bytecode-evm-compatibility",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "Does Scroll require special compilation like zkSync Era?",
    "shortQ": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll without a special compiler, and the zk proof is generated by Scroll's prover from the EVM execution trace. zkSync Era, by contrast, needs its own compiler (zksolc) and EVM bytecode is not directly equivalent. Tooling (Foundry, Hardhat) works on Scroll with the chain's RPC.",
    "title": "Scroll zkEVM Compatibility: Bytecode-Level EVM vs zkSync | AutoCat",
    "desc": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll without a special compiler, and the zk proof is generated by…",
    "keywords": "crypto scroll bytecode evm compatibility, ethereum · scroll, does scroll require special compilation like zksync era",
    "lede": "Scroll's zkEVM executes standard EVM bytecode and proves the execution; zkSync Era translates bytecode for its own VM.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll without a special compiler, and the zk proof is generated by Scroll's prover from the EVM execution trace."
      },
      {
        "b": "Most common cause.",
        "t": "A contract compiled with zksolc is deployed to Scroll and behaves differently."
      },
      {
        "b": "The fix.",
        "t": "Compile with standard solc settings for Scroll."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Scroll's zkEVM executes standard EVM bytecode and proves the execution; zkSync Era translates bytecode for its own VM."
        ],
        "code": {
          "lines": [
            "// Scroll: standard solc bytecode -> deploy -> zk proof",
            "// zkSync Era: zksolc compiler required",
            "",
            "// Hardhat/Foundry: add Scroll RPC network"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A contract compiled with zksolc is deployed to Scroll and behaves differently.",
          "Precompiles or gas costs differ from Ethereum and an estimate is off.",
          "A developer expects zkSync-specific features (native AA) on Scroll."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compile with standard solc settings for Scroll.",
          "Test gas on Scroll's RPC; verify with the Scroll explorer.",
          "Use Scroll's bridged token addresses when integrating."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Scroll require special compilation like zkSync Era?",
        "a": "Scroll is a zkEVM that aims for bytecode-level compatibility with the EVM: Solidity contracts compiled for Ethereum usually run on Scroll without a special compiler, and the zk proof is generated by Scroll's prover from the EVM execution trace. zkSync Era, by contrast, needs its own compiler (zksolc) and EVM bytecode is not directly equivalent. Tooling (Foundry, Hardhat) works on Scroll with the chain's RPC."
      },
      {
        "q": "Is Scroll EVM-equivalent?",
        "a": "It targets bytecode-level EVM compatibility so standard EVM bytecode works; minor gas and precompile differences exist."
      },
      {
        "q": "Do I need a special wallet for Scroll?",
        "a": "No. You only need to add Scroll's chain id and an RPC endpoint to any standard EVM wallet such as MetaMask or Rabby."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      },
      {
        "h": "/qa/crypto-linea-bridge-manual-claim.html",
        "t": "How do I manually claim a Linea withdrawal after it is ready?",
        "d": "A Linea withdrawal to Ethereum has to be finalized on L1 and then claimed; the official bridge shows a claim button once the message is…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-bridge-claim-message-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "How do I claim a Scroll withdrawal on Ethereum?",
    "shortQ": "Withdrawing from Scroll to Ethereum through the canonical bridge requires a claim on L1: after the L2 withdrawal is included in a finalized Scroll batch (a zk proof is verified on Ethereum), you call the Scroll bridge's claim/relay function with the withdrawal proof (Merkle proof of the L2 message). The Scroll Bridge UI shows when the claim is available and lets you submit it; the L1 claim pays the ETH or releases the token.",
    "title": "Scroll Withdrawal Claim: Message Proof and Relay | AutoCat",
    "desc": "Withdrawing from Scroll to Ethereum through the canonical bridge requires a claim on L1: after the L2 withdrawal is included in a finalized Scroll batch (a zk proof is verified on Ethereum), you call…",
    "keywords": "crypto scroll bridge claim message, ethereum · scroll, how do i claim a scroll withdrawal on ethereum",
    "lede": "Scroll proves L2 state to L1 with zk proofs; once the batch is verified, L1 trusts the L2 message root and a Merkle proof unlocks the withdrawal.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Withdrawing from Scroll to Ethereum through the canonical bridge requires a claim on L1: after the L2 withdrawal is included in a finalized Scroll batch (a zk proof is verified on Ethereum), you call the Scroll bridge's claim/relay function with the withdrawal proof (Merkle proof of the L2 message)."
      },
      {
        "b": "Most common cause.",
        "t": "The claim is sent before the batch is finalized on L1 and fails."
      },
      {
        "b": "The fix.",
        "t": "Use the Scroll Bridge UI to claim when it shows available."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Scroll proves L2 state to L1 with zk proofs; once the batch is verified, L1 trusts the L2 message root and a Merkle proof unlocks the withdrawal."
        ],
        "code": {
          "lines": [
            "// L2: initiate withdrawal",
            "// wait for batch proof verification on L1",
            "// L1: relayMessageWithProof / claim",
            "// proof: merkle proof of withdrawal in the L2 message tree"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The claim is sent before the batch is finalized on L1 and fails.",
          "The proof is built with the wrong message root/index.",
          "A third-party bridge is assumed to use the canonical claim flow."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Scroll Bridge UI to claim when it shows available.",
          "Use the Scroll SDK to build the Merkle proof for the specific batch.",
          "Check the withdrawal status on the explorer before retrying."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim a Scroll withdrawal on Ethereum?",
        "a": "Withdrawing from Scroll to Ethereum through the canonical bridge requires a claim on L1: after the L2 withdrawal is included in a finalized Scroll batch (a zk proof is verified on Ethereum), you call the Scroll bridge's claim/relay function with the withdrawal proof (Merkle proof of the L2 message). The Scroll Bridge UI shows when the claim is available and lets you submit it; the L1 claim pays the ETH or releases the token."
      },
      {
        "q": "How long does a Scroll withdrawal take?",
        "a": "It depends on when the batch's zk proof is verified on Ethereum; often tens of minutes to a few hours, sometimes longer."
      },
      {
        "q": "Can anyone submit the claim?",
        "a": "Yes, once the proof is valid; funds go to the recipient you specified."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      },
      {
        "h": "/qa/crypto-blast-eth-yield-claim-gas.html",
        "t": "Why can't I claim my Blast ETH yield or gas revenue, and what gas does it need?",
        "d": "Blast pays native ETH yield from staked L1 ETH to bridged ETH/WETH balances and shares gas revenue with contracts; claiming is a…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-block-time-finality",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "What is Scroll's block time and when is a transaction final?",
    "shortQ": "Scroll produces L2 blocks about every 3 seconds, so transactions confirm at L2 quickly. Finality in the zkEVM sense requires the batch containing the transaction to be proven and verified on Ethereum; until then the state could in theory be reorged. For exchanges and withdrawals you wait for the zk finalization on L1, not just the L2 block.",
    "title": "Scroll Block Time and Finality: L2 Blocks vs zk Proofs | AutoCat",
    "desc": "Scroll produces L2 blocks about every 3 seconds, so transactions confirm at L2 quickly. Finality in the zkEVM sense requires the batch containing the transaction to be proven and verified on…",
    "keywords": "crypto scroll block time finality, ethereum · scroll, what is scroll's block time and when is a transaction final",
    "lede": "Scroll batches L2 blocks and proves them with a zk proof posted and verified on L1; the verified batch makes the state final on L1.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Scroll produces L2 blocks about every 3 seconds, so transactions confirm at L2 quickly."
      },
      {
        "b": "Most common cause.",
        "t": "An L2-confirmed transaction is treated as final for an exchange deposit."
      },
      {
        "b": "The fix.",
        "t": "For deposits, follow the exchange's Scroll confirmation rules."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Scroll batches L2 blocks and proves them with a zk proof posted and verified on L1; the verified batch makes the state final on L1."
        ],
        "code": {
          "lines": [
            "// block time ~3s",
            "// L2 confirmation: seconds",
            "// final: batch zk proof verified on L1",
            "// withdrawal claim after finality"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An L2-confirmed transaction is treated as final for an exchange deposit.",
          "The block time is assumed to be Ethereum's 12s.",
          "Timestamps are converted with the wrong block count assumption."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For deposits, follow the exchange's Scroll confirmation rules.",
          "For withdrawals, wait for the batch proof to verify on L1.",
          "Use timestamps for time-based logic."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Scroll's block time and when is a transaction final?",
        "a": "Scroll produces L2 blocks about every 3 seconds, so transactions confirm at L2 quickly. Finality in the zkEVM sense requires the batch containing the transaction to be proven and verified on Ethereum; until then the state could in theory be reorged. For exchanges and withdrawals you wait for the zk finalization on L1, not just the L2 block."
      },
      {
        "q": "Can a Scroll L2 block be reorged?",
        "a": "Short reorgs near the head are possible until the batch is proven; finality comes with the zk proof verification."
      },
      {
        "q": "Is the L1 proof verification frequent?",
        "a": "Scroll posts batches and proofs on a schedule; check the explorer for the latest verified batch."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-zk-rollup-withdrawal-finality-time.html",
        "t": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
        "d": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather…"
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-gas-fee-estimation-l1-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "How is the gas fee calculated on Scroll and why is it higher than expected?",
    "shortQ": "A Scroll transaction fee has an L2 execution component (gas used times the L2 gas price) plus an L1 data fee for posting the transaction to Ethereum. Wallets that only estimate the L2 gas price show a fee much lower than the total, and calldata-heavy transactions pay more of the L1 component. Scroll's RPC estimates include the L1 part when using its fee estimation endpoint, and the explorer receipt shows the components.",
    "title": "Scroll Gas Fee: L2 Execution Plus L1 Data Fee | AutoCat",
    "desc": "A Scroll transaction fee has an L2 execution component (gas used times the L2 gas price) plus an L1 data fee for posting the transaction to Ethereum.",
    "keywords": "crypto scroll gas fee estimation, ethereum · scroll, how is the gas fee calculated on scroll and why is it higher than expected",
    "lede": "Scroll batches transactions and posts data to Ethereum; the L1 data fee covers that posting based on the transaction's byte size and L1 gas price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Scroll transaction fee has an L2 execution component (gas used times the L2 gas price) plus an L1 data fee for posting the transaction to Ethereum."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet estimate shows only L2 gas and the transaction fails for insufficient funds."
      },
      {
        "b": "The fix.",
        "t": "Use Scroll's fee estimation (RPC or SDK) which includes the L1 data fee."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Scroll batches transactions and posts data to Ethereum; the L1 data fee covers that posting based on the transaction's byte size and L1 gas price."
        ],
        "code": {
          "lines": [
            "// total fee = L2 gasUsed * L2 gasPrice + L1 data fee",
            "// big calldata -> bigger L1 data fee",
            "",
            "// check the explorer receipt fee breakdown"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet estimate shows only L2 gas and the transaction fails for insufficient funds.",
          "The L1 fee is assumed constant; it tracks Ethereum's gas price.",
          "A large calldata deployment is compared with a simple transfer fee."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Scroll's fee estimation (RPC or SDK) which includes the L1 data fee.",
          "Reduce calldata where possible.",
          "Keep extra ETH in the account for the L1 portion."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the gas fee calculated on Scroll and why is it higher than expected?",
        "a": "A Scroll transaction fee has an L2 execution component (gas used times the L2 gas price) plus an L1 data fee for posting the transaction to Ethereum. Wallets that only estimate the L2 gas price show a fee much lower than the total, and calldata-heavy transactions pay more of the L1 component. Scroll's RPC estimates include the L1 part when using its fee estimation endpoint, and the explorer receipt shows the components."
      },
      {
        "q": "Is the L1 fee paid in ETH?",
        "a": "Yes. Scroll's native gas token is ETH, covering both the L2 and L1 fee components."
      },
      {
        "q": "Does the L1 fee change with L1 congestion?",
        "a": "Yes. It depends on Ethereum's gas price when the batch is posted, so the estimate can move."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-bridge-eth-deposit-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "How long does a deposit from Ethereum to Scroll take?",
    "shortQ": "A deposit from Ethereum to Scroll goes through the Scroll bridge contract on L1 and is included in an L2 block by Scroll's sequencer, usually within a few minutes. The bridge UI shows the deposit as pending until the L2 block includes the message; if it takes longer, check the L1 transaction first. Contract-call deposits need enough L2 gas or they fail on L2 and can be replayed.",
    "title": "Scroll Deposit Time: L1 to L2 Message and Confirmation | AutoCat",
    "desc": "A deposit from Ethereum to Scroll goes through the Scroll bridge contract on L1 and is included in an L2 block by Scroll's sequencer, usually within a few minutes.",
    "keywords": "crypto scroll bridge eth deposit, ethereum · scroll, how long does a deposit from ethereum to scroll take",
    "lede": "The L1 message is queued in the Scroll rollup contract and the sequencer includes it in an L2 block, where the L2 bridge mints or credits the funds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A deposit from Ethereum to Scroll goes through the Scroll bridge contract on L1 and is included in an L2 block by Scroll's sequencer, usually within a few minutes."
      },
      {
        "b": "Most common cause.",
        "t": "The user sends ETH by a plain transfer to the bridge contract address and loses it."
      },
      {
        "b": "The fix.",
        "t": "Use the Scroll Bridge UI or the official SDK to build the deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The L1 message is queued in the Scroll rollup contract and the sequencer includes it in an L2 block, where the L2 bridge mints or credits the funds."
        ],
        "code": {
          "lines": [
            "// L1: ScrollBridge deposit (ETH / token)",
            "// wait ~ minutes",
            "// L2: message included, funds credited",
            "",
            "// check the L1 tx and the L2 block by message hash"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sends ETH by a plain transfer to the bridge contract address and loses it.",
          "The L2 gas limit is too low for a contract call deposit.",
          "The L1 transaction is still pending because the L1 gas price was low."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Scroll Bridge UI or the official SDK to build the deposit.",
          "Check the L1 transaction status first, then the L2 message inclusion.",
          "For contract calls, supply enough L2 gas."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a deposit from Ethereum to Scroll take?",
        "a": "A deposit from Ethereum to Scroll goes through the Scroll bridge contract on L1 and is included in an L2 block by Scroll's sequencer, usually within a few minutes. The bridge UI shows the deposit as pending until the L2 block includes the message; if it takes longer, check the L1 transaction first. Contract-call deposits need enough L2 gas or they fail on L2 and can be replayed."
      },
      {
        "q": "Is the deposit instant?",
        "a": "It is fast compared with withdrawals but not instant; the sequencer includes the L1 message in a later L2 block."
      },
      {
        "q": "Do I need ETH on L1 to deposit?",
        "a": "Yes. You send the deposit transaction on Ethereum, so you need ETH on L1 to pay its gas fee before the funds ever reach Scroll."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-same-address-l1-l2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "Is my Ethereum address the same on Scroll?",
    "shortQ": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the balance is tracked separately per chain. Sending ETH to your address on Scroll from Ethereum via the bridge or an exchange credits the Scroll balance of that same address; a wallet must be switched to Scroll to see it.",
    "title": "Scroll Addresses: Same 0x Address on L1 and L2 | AutoCat",
    "desc": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the balance is tracked separately per chain.",
    "keywords": "crypto scroll same address l1, ethereum · scroll, is my ethereum address the same on scroll",
    "lede": "Accounts are derived from the same secp256k1 key and the chain id only affects signatures (EIP-155), not the address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the balance is tracked separately per chain."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects the Ethereum balance to show on Scroll in the wallet."
      },
      {
        "b": "The fix.",
        "t": "Switch the wallet network to Scroll to see the balance."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Accounts are derived from the same secp256k1 key and the chain id only affects signatures (EIP-155), not the address."
        ],
        "code": {
          "lines": [
            "// same private key -> same 0x address on Ethereum and Scroll",
            "// balances are per chain",
            "",
            "// bridge Ethereum -> Scroll: to = your address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expects the Ethereum balance to show on Scroll in the wallet.",
          "A contract address deployed on Ethereum is assumed to exist on Scroll at the same address.",
          "A transaction signed for the wrong chain id is broadcast to Scroll."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Switch the wallet network to Scroll to see the balance.",
          "For contract addresses, check whether the contract is deployed on Scroll too.",
          "Confirm the chain id before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is my Ethereum address the same on Scroll?",
        "a": "Yes: Scroll is an EVM chain, so an Ethereum address (its private key or smart contract) works at the same 0x address on Scroll, and the balance is tracked separately per chain. Sending ETH to your address on Scroll from Ethereum via the bridge or an exchange credits the Scroll balance of that same address; a wallet must be switched to Scroll to see it."
      },
      {
        "q": "Do I need a new wallet for Scroll?",
        "a": "No. Add the Scroll network to your existing EVM wallet and the same addresses work."
      },
      {
        "q": "Are tokens at the same address on Scroll?",
        "a": "Token contracts are deployed separately; the bridged token address can differ from the L1 token address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-zk-rollup-withdrawal-finality-time.html",
        "t": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
        "d": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather…"
      },
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-zk-prover-batch-finality",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "What is a zk proof batch on Scroll and when is it finalized?",
    "shortQ": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum, where the rollup contract verifies it and finalizes the batch. Scroll's pipeline has phases: committed, proven and finalized. Only a finalized batch is final on L1, and withdrawals can be claimed once the batch containing the withdrawal is finalized.",
    "title": "Scroll zk Proof Batches: Commit, Prove and Finalize on L1 | AutoCat",
    "desc": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum, where the rollup contract verifies it and finalizes the batch.",
    "keywords": "crypto scroll zk prover batch, ethereum · scroll, what is a zk proof batch on scroll and when is it finalized",
    "lede": "A zk rollup's security rests on the L1 verifier contract checking the proof; finality is the on-chain finalization not the L2 block time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum, where the rollup contract verifies it and finalizes the batch."
      },
      {
        "b": "Most common cause.",
        "t": "An L2 block is treated as final before its batch proof is verified."
      },
      {
        "b": "The fix.",
        "t": "Check the batch status on the Scroll explorer or L1 rollup contract."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "A zk rollup's security rests on the L1 verifier contract checking the proof; finality is the on-chain finalization not the L2 block time."
        ],
        "code": {
          "lines": [
            "// batch lifecycle",
            "committed -> proven -> finalized",
            "// explorer: batch status and proof tx on L1",
            "// withdrawal claim after finalization"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An L2 block is treated as final before its batch proof is verified.",
          "The batch status is read from a third-party API that lags the chain.",
          "A withdrawal is claimed before finalization and fails."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the batch status on the Scroll explorer or L1 rollup contract.",
          "For withdrawal claims, wait for finalized status.",
          "For deposits, follow the exchange's Scroll confirmation requirement."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a zk proof batch on Scroll and when is it finalized?",
        "a": "Scroll groups its L2 blocks into batches; for each batch a prover generates a zk proof of the state transition and posts it to Ethereum, where the rollup contract verifies it and finalizes the batch. Scroll's pipeline has phases: committed, proven and finalized. Only a finalized batch is final on L1, and withdrawals can be claimed once the batch containing the withdrawal is finalized."
      },
      {
        "q": "How long does proof generation take?",
        "a": "It varies with batch load and proof capacity; check the batch's proven/finalized timestamps on the explorer."
      },
      {
        "q": "Is the proof recursive?",
        "a": "Scroll's prover generates zk proofs for batches and aggregates them for L1 verification."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
        "d": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-scroll-message-passing-l2-to-l1-contract",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Scroll",
    "question": "How do contracts pass messages from Scroll back to Ethereum?",
    "shortQ": "Scroll's L2 messenger contract lets a contract send an arbitrary message to an L1 target with sendMessage; the message is appended to the L2 message tree. After the L2 batch is finalized, anyone can claim it on L1 with relayMessageWithProof using a Merkle proof of the message. The recipient contract is then called with the message from the messenger (the sender is the L2 messenger).",
    "title": "Scroll L2 to L1 Messaging: sendMessage and Claim with Proof | AutoCat",
    "desc": "Scroll's L2 messenger contract lets a contract send an arbitrary message to an L1 target with sendMessage; the message is appended to the L2 message tree.",
    "keywords": "crypto scroll message passing l2, ethereum · scroll, how do contracts pass messages from scroll back to ethereum",
    "lede": "Messaging uses the L2 message tree and L1 relay with proofs; the L1 messenger verifies the Merkle proof against the finalized L2 state root.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Scroll's L2 messenger contract lets a contract send an arbitrary message to an L1 target with sendMessage; the message is appended to the L2 message tree."
      },
      {
        "b": "Most common cause.",
        "t": "The L1 call happens immediately instead of after the batch finalization."
      },
      {
        "b": "The fix.",
        "t": "Build the proof from the finalized batch's message root with Scroll's SDK."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Messaging uses the L2 message tree and L1 relay with proofs; the L1 messenger verifies the Merkle proof against the finalized L2 state root."
        ],
        "code": {
          "lines": [
            "// L2",
            "l2Messenger.sendMessage(targetL1, value, message, gasLimit)",
            "// L1 after finalization",
            "l1Messenger.relayMessageWithProof(from, to, value, nonce, message, proof)",
            "",
            "// the recipient sees msg.sender = messenger"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The L1 call happens immediately instead of after the batch finalization.",
          "The Merkle proof is built for the wrong batch/root.",
          "The recipient checks msg.sender == the L2 contract instead of the messenger address."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the proof from the finalized batch's message root with Scroll's SDK.",
          "In the L1 recipient, check the messenger address and authenticate the original sender in the message.",
          "Set enough L1 gas for the relayed call."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do contracts pass messages from Scroll back to Ethereum?",
        "a": "Scroll's L2 messenger contract lets a contract send an arbitrary message to an L1 target with sendMessage; the message is appended to the L2 message tree. After the L2 batch is finalized, anyone can claim it on L1 with relayMessageWithProof using a Merkle proof of the message. The recipient contract is then called with the message from the messenger (the sender is the L2 messenger)."
      },
      {
        "q": "Is the L1 relay automatic?",
        "a": "Relayers or anyone can submit relayMessageWithProof; without a relayer you must send it yourself."
      },
      {
        "q": "Is messaging the same as the token bridge?",
        "a": "The token bridge uses this messaging under the hood to mint/unlock tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-linea-bridge-manual-claim.html",
        "t": "How do I manually claim a Linea withdrawal after it is ready?",
        "d": "A Linea withdrawal to Ethereum has to be finalized on L1 and then claimed; the official bridge shows a claim button once the message is…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-native-account-abstraction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "How does native account abstraction work on zkSync Era?",
    "shortQ": "On zkSync Era every account is a contract, and there are no EOAs in the protocol sense: a wallet is a contract with a validateTransaction function and paymaster support built in. That enables paying fees in ERC-20 tokens, sponsored transactions and multisig wallets natively, without ERC-4337's EntryPoint, while still exposing an address that looks like any Ethereum address. Standard wallets use the default account contract.",
    "title": "zkSync Era Native Account Abstraction: Accounts Are Contracts | AutoCat",
    "desc": "On zkSync Era every account is a contract, and there are no EOAs in the protocol sense: a wallet is a contract with a validateTransaction function and paymaster support built in.",
    "keywords": "crypto zksync era native account, ethereum · zksync, how does native account abstraction work on zksync era",
    "lede": "The Era VM runs accounts as contracts and the bootloader calls validateTransaction for every transaction; paymasters are first-class types handled by the protocol.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On zkSync Era every account is a contract, and there are no EOAs in the protocol sense: a wallet is a contract with a validateTransaction function and paymaster support built in."
      },
      {
        "b": "Most common cause.",
        "t": "An Ethereum EOA is assumed to behave identically on zkSync; default accounts are contracts with extra checks."
      },
      {
        "b": "The fix.",
        "t": "Use zkSync's SDK to build transactions with paymaster fields and custom signatures."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The Era VM runs accounts as contracts and the bootloader calls validateTransaction for every transaction; paymasters are first-class types handled by the protocol."
        ],
        "code": {
          "lines": [
            "// account contract functions",
            "validateTransaction, executeTransaction, payForTransaction,",
            "prePaymaster / payPrepaymaster? handled via paymaster input",
            "",
            "// transaction type 113 includes paymaster and custom fields"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An Ethereum EOA is assumed to behave identically on zkSync; default accounts are contracts with extra checks.",
          "ERC-4337 assumptions (EntryPoint, UserOperation) are applied to native AA; Era uses its own tx types.",
          "The account's code is expected to be removable like an EOA's."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use zkSync's SDK to build transactions with paymaster fields and custom signatures.",
          "Understand that the default account validates the signature differently from Ethereum EOA rules.",
          "Test paymasters on zkSync Sepolia before mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does native account abstraction work on zkSync Era?",
        "a": "On zkSync Era every account is a contract, and there are no EOAs in the protocol sense: a wallet is a contract with a validateTransaction function and paymaster support built in. That enables paying fees in ERC-20 tokens, sponsored transactions and multisig wallets natively, without ERC-4337's EntryPoint, while still exposing an address that looks like any Ethereum address. Standard wallets use the default account contract."
      },
      {
        "q": "Can a zkSync account pay fees in USDC?",
        "a": "Yes, through a paymaster or by the default account's paymaster flow, within the limits set by the paymaster."
      },
      {
        "q": "Does zkSync support ERC-4337?",
        "a": "It supports an ERC-4337-compatible EntryPoint for those who want UserOperations, alongside its native AA."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-zk-rollup-withdrawal-finality-time.html",
        "t": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
        "d": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather…"
      },
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-zksolc-compiler-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "Why does zkSync Era need a different compiler (zksolc)?",
    "shortQ": "zkSync Era's VM (EraVM) executes a different bytecode from the EVM, so Solidity contracts must be compiled with zksolc (or another EraVM-targeting compiler) instead of plain solc output. zksolc compiles the same Solidity source to EraVM bytecode and produces both the EraVM bytecode and a EVM bytecode fallback for tooling; contracts with inline assembly, precompile assumptions or size limits may behave differently.",
    "title": "zkSync Era zksolc: EVM Bytecode vs EraVM Bytecode | AutoCat",
    "desc": "zkSync Era's VM (EraVM) executes a different bytecode from the EVM, so Solidity contracts must be compiled with zksolc (or another EraVM-targeting compiler) instead of plain solc output.",
    "keywords": "crypto zksync era zksolc compiler, ethereum · zksync, why does zksync era need a different compiler (zksolc)",
    "lede": "The EraVM architecture differs from the EVM (registers, memory model, system contracts), so bytecode is not interchangeable.",
    "short": [
      {
        "b": "The short answer.",
        "t": "zkSync Era's VM (EraVM) executes a different bytecode from the EVM, so Solidity contracts must be compiled with zksolc (or another EraVM-targeting compiler) instead of plain solc output."
      },
      {
        "b": "Most common cause.",
        "t": "Plain solc bytecode is deployed to zkSync and fails or behaves unexpectedly."
      },
      {
        "b": "The fix.",
        "t": "Compile with zksolc using the zkSync Hardhat or Foundry plugin."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The EraVM architecture differs from the EVM (registers, memory model, system contracts), so bytecode is not interchangeable."
        ],
        "code": {
          "lines": [
            "// Hardhat: hardhat.config with zksolc compiler",
            "// Foundry: foundry-zksync with --zksync",
            "// deployment: create2 via the zkSync factory / ContractDeployer"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Plain solc bytecode is deployed to zkSync and fails or behaves unexpectedly.",
          "Inline assembly using EVM opcodes not supported by EraVM breaks.",
          "Gas estimates from an Ethereum fork do not match."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compile with zksolc using the zkSync Hardhat or Foundry plugin.",
          "Test assembly and precompile usage on a zkSync testnet.",
          "Use the zkSync explorer to verify with the EraVM bytecode."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does zkSync Era need a different compiler (zksolc)?",
        "a": "zkSync Era's VM (EraVM) executes a different bytecode from the EVM, so Solidity contracts must be compiled with zksolc (or another EraVM-targeting compiler) instead of plain solc output. zksolc compiles the same Solidity source to EraVM bytecode and produces both the EraVM bytecode and a EVM bytecode fallback for tooling; contracts with inline assembly, precompile assumptions or size limits may behave differently."
      },
      {
        "q": "Can I use Foundry on zkSync?",
        "a": "Yes, with foundry-zksync, which supports compiling and deploying to zkSync."
      },
      {
        "q": "Is zkSync EVM-compatible?",
        "a": "At the Solidity source level mostly, but not at the bytecode/VM level; check the compatibility list for opcodes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-zk-rollup-withdrawal-finality-time.html",
        "t": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
        "d": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather…"
      },
      {
        "h": "/qa/crypto-zksync-fee-estimation-failed.html",
        "t": "Why does zkSync Era say 'Fee estimation failed' or reject a transaction for low gas?",
        "d": "zkSync Era charges two fee components, an L2 execution fee and an L1 security fee for publishing calldata to Ethereum, so the wallet must…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-withdrawal-finalize-l1",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "How do I finalize a zkSync Era withdrawal on Ethereum?",
    "shortQ": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message. After the batch containing it is committed, proven and executed on Ethereum, the withdrawal can be finalized on L1 by calling finalizeEthWithdrawal (or the token variant) on the zkSync bridge contract with the Merkle proof; the official portal builds the proof and sends the call. Because the proof time varies, withdrawals typically take hours.",
    "title": "zkSync Era Withdrawal: Finalize on L1 After Proof | AutoCat",
    "desc": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message.",
    "keywords": "crypto zksync era withdrawal finalize, ethereum · zksync, how do i finalize a zksync era withdrawal on ethereum",
    "lede": "zkSync batches go through commit, prove and execute phases on L1; the bridge's L1 finalize checks the Merkle proof of the L2 message tree.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message."
      },
      {
        "b": "Most common cause.",
        "t": "The finalize call is made before the batch is executed on L1 and reverts."
      },
      {
        "b": "The fix.",
        "t": "Use the zkSync Bridge portal to finalize; it shows when the batch is executed."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "zkSync batches go through commit, prove and execute phases on L1; the bridge's L1 finalize checks the Merkle proof of the L2 message tree."
        ],
        "code": {
          "lines": [
            "// L2: withdraw (request L2->L1 message)",
            "// wait commit/prove/execute on L1",
            "// L1: finalizeEthWithdrawal / finalizeWithdrawal(proof)",
            "",
            "// zkSync Bridge portal builds the proof"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The finalize call is made before the batch is executed on L1 and reverts.",
          "The proof is from another batch or the wrong message index.",
          "The withdrawal is an ERC-20 using the wrong finalize function."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the zkSync Bridge portal to finalize; it shows when the batch is executed.",
          "For ERC-20 withdrawals call the token's finalize function with the proof.",
          "Summon enough L1 gas for the finalize transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I finalize a zkSync Era withdrawal on Ethereum?",
        "a": "A withdrawal from zkSync Era to Ethereum is initiated on L2 as a request for the L2→L1 message. After the batch containing it is committed, proven and executed on Ethereum, the withdrawal can be finalized on L1 by calling finalizeEthWithdrawal (or the token variant) on the zkSync bridge contract with the Merkle proof; the official portal builds the proof and sends the call. Because the proof time varies, withdrawals typically take hours."
      },
      {
        "q": "How long does it take?",
        "a": "It depends on the proving time and the batch lifecycle; check the portal's status for the withdrawal."
      },
      {
        "q": "Can I speed up a withdrawal?",
        "a": "Fast bridges front the funds for a fee; the canonical path always waits for the proof."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-evm-equivalence-vs-compatibility.html",
        "t": "What is EVM equivalence versus EVM compatibility on an L2?",
        "d": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-approval-based-paymaster",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "What is an approval-based paymaster input on zkSync Era?",
    "shortQ": "An approval-based paymaster lets a user pay gas in an ERC-20 token: the transaction's paymasterInput encodes an ApprovalBased payload (token address, minimum allowance, inner input), and the paymaster pulls the token fee from the user after validating the token's approve. The user first approves the paymaster for the token, then the paymaster charges its price for the gas in that token. Paymasters can also be general (any token) or sponsorship-style.",
    "title": "zkSync Paymaster: Approval-Based ERC-20 Gas Payment | AutoCat",
    "desc": "An approval-based paymaster lets a user pay gas in an ERC-20 token: the transaction's paymasterInput encodes an ApprovalBased payload (token address, minimum allowance, inner input), and the…",
    "keywords": "crypto zksync era approval based, ethereum · zksync, what is an approval-based paymaster input on zksync era",
    "lede": "Era's paymaster flow runs after the account validates the transaction; the paymaster checks the user's balance/allowance in its chosen token and is reimbursed in that token.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An approval-based paymaster lets a user pay gas in an ERC-20 token: the transaction's paymasterInput encodes an ApprovalBased payload (token address, minimum allowance, inner input), and the paymaster pulls the token fee from the user after validating the token's approve."
      },
      {
        "b": "Most common cause.",
        "t": "No token approval is given and the paymaster's transferFrom fails."
      },
      {
        "b": "The fix.",
        "t": "Approve the paymaster for the fee token with enough allowance before the transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Era's paymaster flow runs after the account validates the transaction; the paymaster checks the user's balance/allowance in its chosen token and is reimbursed in that token."
        ],
        "code": {
          "lines": [
            "// paymasterParams",
            "paymaster: <paymaster contract>",
            "paymasterInput: encodeApprovalBased(token, minimalAllowance, innerInput)",
            "// user must approve paymaster for token first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "No token approval is given and the paymaster's transferFrom fails.",
          "The allowance is less than the fee and the transaction fails validation.",
          "The paymaster's rate is worse than expected or its token is illiquid."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve the paymaster for the fee token with enough allowance before the transaction.",
          "Use the zkSync SDK's getPaymasterParams helper to encode the input.",
          "Compare paymaster fees with paying in ETH."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an approval-based paymaster input on zkSync Era?",
        "a": "An approval-based paymaster lets a user pay gas in an ERC-20 token: the transaction's paymasterInput encodes an ApprovalBased payload (token address, minimum allowance, inner input), and the paymaster pulls the token fee from the user after validating the token's approve. The user first approves the paymaster for the token, then the paymaster charges its price for the gas in that token. Paymasters can also be general (any token) or sponsorship-style."
      },
      {
        "q": "Who sets the token fee rate?",
        "a": "The paymaster operator sets it; it usually includes a margin over the ETH gas cost."
      },
      {
        "q": "Can a paymaster be a sponsorship for free gas?",
        "a": "Yes. A general paymaster can choose to pay for the user without taking a token, within its rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-starknet-braavos-argent-deploy.html",
        "t": "Why does my Starknet account show “deploy” or fail in Braavos or Argent?",
        "d": "A Starknet account is a contract that must be deployed on-chain before it can act; an address funded before deployment holds the tokens,…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-bootloader-system-contracts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "What are the bootloader and system contracts on zkSync Era?",
    "shortQ": "zkSync Era runs a bootloader program that orchestrates each block: it validates transactions, executes them and pays fees. A set of system contracts with fixed low addresses (0x8000-0x8fff range, such as the ContractDeployer, L1Messenger, NonceHolder and KSystemContext) provide protocol functionality that on Ethereum is built into the EVM. User contracts call them like normal contracts, and wallets interact with them indirectly.",
    "title": "zkSync Era Bootloader and System Contracts Explained | AutoCat",
    "desc": "zkSync Era runs a bootloader program that orchestrates each block: it validates transactions, executes them and pays fees.",
    "keywords": "crypto zksync era bootloader system, ethereum · zksync, what are the bootloader and system contracts on zksync era",
    "lede": "System contracts are privileged contracts whose bytecode is in the genesis state; the bootloader calls them to implement protocol rules without EVM opcodes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "zkSync Era runs a bootloader program that orchestrates each block: it validates transactions, executes them and pays fees."
      },
      {
        "b": "Most common cause.",
        "t": "A user contract sends ETH to a system contract address expecting a normal transfer."
      },
      {
        "b": "The fix.",
        "t": "Treat system contracts as part of the protocol; review their behavior in zkSync docs."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "System contracts are privileged contracts whose bytecode is in the genesis state; the bootloader calls them to implement protocol rules without EVM opcodes."
        ],
        "code": {
          "lines": [
            "// system contract address range 0x8000..0x8fff",
            "// ContractDeployer, L1Messenger, NonceHolder,",
            "// KSystemContext, MsgValueSimulator...",
            "",
            "// bootloader: system program at 0x8001"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user contract sends ETH to a system contract address expecting a normal transfer.",
          "The system contract's attack surface is overlooked in audits.",
          "System contract addresses are expected to be the same on every Era chain."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat system contracts as part of the protocol; review their behavior in zkSync docs.",
          "Never send user funds to system contract addresses.",
          "For upgrades, check the zkSync governance announcements."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the bootloader and system contracts on zkSync Era?",
        "a": "zkSync Era runs a bootloader program that orchestrates each block: it validates transactions, executes them and pays fees. A set of system contracts with fixed low addresses (0x8000-0x8fff range, such as the ContractDeployer, L1Messenger, NonceHolder and KSystemContext) provide protocol functionality that on Ethereum is built into the EVM. User contracts call them like normal contracts, and wallets interact with them indirectly."
      },
      {
        "q": "Can I call system contracts directly?",
        "a": "Some functions are callable by user contracts (like deploying via the ContractDeployer); privileged functions revert for non-system callers."
      },
      {
        "q": "Are the addresses the same on zkSync Sepolia?",
        "a": "The system contract ranges are standardized across Era chains; verify on the target network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-fee-estimation-failed-causes",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "Why does fee estimation fail on zkSync Era?",
    "shortQ": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input that fails, a contract call that reverts in validation, an unsupported transaction type (for example a raw EIP-1559 tx without Era fields) or a gas limit below the intrinsic cost including pubdata. Era's fees also include a pubdata cost for posting state diffs to L1, which can exceed the L2 gas estimate for storage-heavy transactions.",
    "title": "zkSync Era Fee Estimation Failed: Gas, Paymaster and Pubdata | AutoCat",
    "desc": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input that fails, a contract call that reverts in validation, an…",
    "keywords": "crypto zksync era fee estimation, ethereum · zksync, why does fee estimation fail on zksync era",
    "lede": "Era charges for L2 execution plus the pubdata (state diff bytes) posted to L1; the bootloader's validation step can fail before estimation returns a number.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input that fails, a contract call that reverts in validation, an unsupported transaction type (for example a raw EIP-1559 tx without Era fields) or a gas limit below the intrinsic cost including pubdata."
      },
      {
        "b": "Most common cause.",
        "t": "An EIP-1559 transaction built for Ethereum is sent without Era's paymaster/gas fields."
      },
      {
        "b": "The fix.",
        "t": "Use the zkSync SDK to build Era transaction types with the right fields."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Era charges for L2 execution plus the pubdata (state diff bytes) posted to L1; the bootloader's validation step can fail before estimation returns a number."
        ],
        "code": {
          "lines": [
            "// Era fee = L2 gas + pubdata cost",
            "// estimation runs validation; failures surface as estimateGas errors",
            "// common: paymaster approval missing, insufficient balance, wrong tx type"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An EIP-1559 transaction built for Ethereum is sent without Era's paymaster/gas fields.",
          "A paymaster is set but the user has not approved the token.",
          "Storage-heavy transactions have a high pubdata cost not covered in the estimate."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the zkSync SDK to build Era transaction types with the right fields.",
          "Approve paymasters and check token balance before estimating.",
          "Add a margin for pubdata costs on storage-heavy calls."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does fee estimation fail on zkSync Era?",
        "a": "Fee estimation on zkSync Era can fail when the transaction cannot be validated: an account balance too low for the fee, a paymaster input that fails, a contract call that reverts in validation, an unsupported transaction type (for example a raw EIP-1559 tx without Era fields) or a gas limit below the intrinsic cost including pubdata. Era's fees also include a pubdata cost for posting state diffs to L1, which can exceed the L2 gas estimate for storage-heavy transactions."
      },
      {
        "q": "What is pubdata?",
        "a": "The data zkSync posts to L1 to represent state changes; Era charges the user for it."
      },
      {
        "q": "Why does an estimate work in Remix but not in my script?",
        "a": "Remix uses Era-aware providers; a generic ethers/viem setup may omit Era-specific fields."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "Why does a zkSync Era withdrawal to Ethereum take hours or days?",
        "d": "A zkSync Era withdrawal must wait for the L2 batch to be proven and executed on Ethereum, which can take hours to about a day; after that a…"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-transaction-type-113",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "What is zkSync Era's transaction type 113?",
    "shortQ": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput, gasPerPubdataByteLimit, factoryDeps and customSignature. Standard EIP-1559 (type 2) transactions are also accepted when no paymaster or custom fields are needed, but any Era-specific feature requires type 113, and the transaction is hashed as EIP-712 over the Era fields.",
    "title": "zkSync Era Transaction Type 113: EIP-712 Transactions | AutoCat",
    "desc": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput, gasPerPubdataByteLimit, factoryDeps and customSignature.",
    "keywords": "crypto zksync era transaction type, ethereum · zksync, what is zksync era's transaction type 113",
    "lede": "Era extends the transaction envelope to include paymaster and bytecode factory dependencies; the type 113 hash and signing are Era-specific.",
    "short": [
      {
        "b": "The short answer.",
        "t": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput, gasPerPubdataByteLimit, factoryDeps and customSignature."
      },
      {
        "b": "Most common cause.",
        "t": "Ethers builds a type 2 transaction and the paymaster fields are dropped."
      },
      {
        "b": "The fix.",
        "t": "Use zkSync's SDK (ethers + zksync-ethers) to sign type 113 transactions."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Era extends the transaction envelope to include paymaster and bytecode factory dependencies; the type 113 hash and signing are Era-specific."
        ],
        "code": {
          "lines": [
            "// type 113 (0x71) fields",
            "to, from, nonce, value, data, gasLimit, maxFeePerGas, maxPriorityFeePerGas,",
            "paymaster, paymasterInput, gasPerPubdataByteLimit, factoryDeps, customSignature",
            "",
            "// hashed with zkSync's EIP-712 domain"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Ethers builds a type 2 transaction and the paymaster fields are dropped.",
          "The signing hash is computed as a standard EIP-1559 hash and the signature is invalid.",
          "factoryDeps are omitted when deploying via a custom signature deployment."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use zkSync's SDK (ethers + zksync-ethers) to sign type 113 transactions.",
          "Only add paymaster fields when you actually use a paymaster; otherwise type 2 works.",
          "Keep gasPerPubdataByteLimit aligned with the provider's suggested value."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is zkSync Era's transaction type 113?",
        "a": "zkSync Era adds transaction type 0x71 (113) for its EIP-712 transactions, which carry extra fields such as paymaster, paymasterInput, gasPerPubdataByteLimit, factoryDeps and customSignature. Standard EIP-1559 (type 2) transactions are also accepted when no paymaster or custom fields are needed, but any Era-specific feature requires type 113, and the transaction is hashed as EIP-712 over the Era fields."
      },
      {
        "q": "Can a standard wallet send type 113?",
        "a": "Wallets need Era support; zkSync's native tools and smart accounts handle the fields."
      },
      {
        "q": "Why are my transactions type 2 but still work?",
        "a": "Type 2 transactions are valid on Era for simple transfers and calls; Era-specific features need type 113."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-starknet-braavos-argent-deploy.html",
        "t": "Why does my Starknet account show “deploy” or fail in Braavos or Argent?",
        "d": "A Starknet account is a contract that must be deployed on-chain before it can act; an address funded before deployment holds the tokens,…"
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "Why does a zkSync Era withdrawal to Ethereum take hours or days?",
        "d": "A zkSync Era withdrawal must wait for the L2 batch to be proven and executed on Ethereum, which can take hours to about a day; after that a…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-contract-deploy-create2-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "How is a contract address derived on zkSync Era?",
    "shortQ": "On zkSync Era contracts are deployed through the ContractDeployer system contract. CREATE2 addresses use the zkSync formula: keccak256 of a prefix byte 0xff, the deployer address, a salt, and keccak256 of the bytecode hash (where the bytecode hash is a zkSync-specific SHA256-based bytecode hash, not the EVM keccak hash). A regular CREATE uses the deployer address and nonce via the same ContractDeployer, so the address may differ from what an Ethereum CREATE would give for the same inputs.",
    "title": "zkSync Era Contract Address: Create and Create2 via Deployer | AutoCat",
    "desc": "On zkSync Era contracts are deployed through the ContractDeployer system contract. CREATE2 addresses use the zkSync formula: keccak256 of a prefix byte 0xff, the deployer address, a salt, and…",
    "keywords": "crypto zksync era contract deploy, ethereum · zksync, how is a contract address derived on zksync era",
    "lede": "EraVM's ContractDeployer derives addresses with its own bytecode hash format for CREATE2; tooling must use the zkSync SDK to predict them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On zkSync Era contracts are deployed through the ContractDeployer system contract."
      },
      {
        "b": "Most common cause.",
        "t": "The EVM CREATE2 formula is used with the Solidity keccak bytecode hash and the predicted address is wrong."
      },
      {
        "b": "The fix.",
        "t": "Use zkSync's SDK helpers to compute and verify contract addresses."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "EraVM's ContractDeployer derives addresses with its own bytecode hash format for CREATE2; tooling must use the zkSync SDK to predict them."
        ],
        "code": {
          "lines": [
            "// zkSync CREATE2:",
            "keccak256(0xff || sender || salt || keccak256(bytecodeHash))",
            "// bytecodeHash = sha256-based EraVM bytecode hash (not keccak)",
            "",
            "// use zkSync ethers' create2Address / utils.getContractAddress"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The EVM CREATE2 formula is used with the Solidity keccak bytecode hash and the predicted address is wrong.",
          "A factory deployed via CREATE2 is expected to deploy children at EVM addresses.",
          "The nonce for CREATE on Era comes from the account's nonce including prior transactions."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use zkSync's SDK helpers to compute and verify contract addresses.",
          "Store the salt and bytecode hash used for deployments to reproduce addresses.",
          "Test the deployment on zkSync Sepolia before mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a contract address derived on zkSync Era?",
        "a": "On zkSync Era contracts are deployed through the ContractDeployer system contract. CREATE2 addresses use the zkSync formula: keccak256 of a prefix byte 0xff, the deployer address, a salt, and keccak256 of the bytecode hash (where the bytecode hash is a zkSync-specific SHA256-based bytecode hash, not the EVM keccak hash). A regular CREATE uses the deployer address and nonce via the same ContractDeployer, so the address may differ from what an Ethereum CREATE would give for the same inputs."
      },
      {
        "q": "Can I deploy to the same address as on Ethereum?",
        "a": "Not with the same create2 salt/bytecode; the Era formula and bytecode hash differ."
      },
      {
        "q": "Is CREATE2 deterministic across Era chains?",
        "a": "For the same deployer, salt and bytecode it is the same on Era chains sharing the format; check the chain settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      },
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-batch-commit-prove-execute",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "What are the commit, prove and execute phases of a zkSync batch?",
    "shortQ": "zkSync Era posts its batches to Ethereum in three steps: the sequencer commits batch data, provers generate a zk proof and the operator proves the batch on L1, and then execution applies the state transition to the L1 state. Only after execute is the batch final, so withdrawals and L1 finality wait for all three. Each phase is a separate L1 transaction with its own timing, which is why zkSync finality is slower than its L2 block time.",
    "title": "zkSync Era Batches: Commit, Prove, Execute on Ethereum | AutoCat",
    "desc": "zkSync Era posts its batches to Ethereum in three steps: the sequencer commits batch data, provers generate a zk proof and the operator proves the batch on L1, and then execution applies the state…",
    "keywords": "crypto zksync era batch commit, ethereum · zksync, what are the commit, prove and execute phases of a zksync batch",
    "lede": "The zkSync L1 contracts store the batch state machine; proofs are verified before state transitions are executed on L1.",
    "short": [
      {
        "b": "The short answer.",
        "t": "zkSync Era posts its batches to Ethereum in three steps: the sequencer commits batch data, provers generate a zk proof and the operator proves the batch on L1, and then execution applies the state transition to the L1 state."
      },
      {
        "b": "Most common cause.",
        "t": "An L2 transaction is assumed final when the batch is only committed."
      },
      {
        "b": "The fix.",
        "t": "Check batch status (commit/prove/execute) on the zkSync explorer or L1 contract."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The zkSync L1 contracts store the batch state machine; proofs are verified before state transitions are executed on L1."
        ],
        "code": {
          "lines": [
            "// L1 Diamond contract phases",
            "commitBatch -> proveBatch -> executeBatch",
            "// batch status per batch number",
            "// withdrawal finalize after execute"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An L2 transaction is assumed final when the batch is only committed.",
          "The proof takes long and the batch stays proven without execute.",
          "Proof generation fails and the batch must be re-proven."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check batch status (commit/prove/execute) on the zkSync explorer or L1 contract.",
          "For withdrawals, wait for execute before finalizing.",
          "Operate monitoring for stuck batches if you rely on the chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the commit, prove and execute phases of a zkSync batch?",
        "a": "zkSync Era posts its batches to Ethereum in three steps: the sequencer commits batch data, provers generate a zk proof and the operator proves the batch on L1, and then execution applies the state transition to the L1 state. Only after execute is the batch final, so withdrawals and L1 finality wait for all three. Each phase is a separate L1 transaction with its own timing, which is why zkSync finality is slower than its L2 block time."
      },
      {
        "q": "How long between prove and execute?",
        "a": "The operator executes proven batches in a later L1 transaction; the delay depends on the schedule."
      },
      {
        "q": "Are batches executed out of order?",
        "a": "Batches are committed and proven in order per the contract logic; check the explorer for the latest executed batch."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-starknet-braavos-argent-deploy.html",
        "t": "Why does my Starknet account show “deploy” or fail in Braavos or Argent?",
        "d": "A Starknet account is a contract that must be deployed on-chain before it can act; an address funded before deployment holds the tokens,…"
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "What is the difference between optimistic rollups, ZK rollups and validiums?",
        "d": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that…"
      }
    ]
  },
  {
    "slug": "crypto-zksync-era-pubdata-gas-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · zkSync",
    "question": "What is gasPerPubdataByteLimit on zkSync Era?",
    "shortQ": "On zkSync Era every state change produces pubdata that the batch posts to Ethereum, and the transaction's gasPerPubdataByteLimit says how many L2 gas units the user is willing to pay per byte of pubdata. The actual fee depends on the L1 gas price and the pubdata length; a too-low limit makes the transaction reject when L1 is expensive, while the SDK sets a default based on the node's current value.",
    "title": "zkSync Era gasPerPubdataByteLimit: Paying for L1 Data | AutoCat",
    "desc": "On zkSync Era every state change produces pubdata that the batch posts to Ethereum, and the transaction's gasPerPubdataByteLimit says how many L2 gas units the user is willing to pay per byte of…",
    "keywords": "crypto zksync era pubdata gas, ethereum · zksync, what is gasperpubdatabytelimit on zksync era",
    "lede": "Era converts pubdata cost into L2 gas via gasPerPubdataByte; the transaction specifies the maximum ratio it accepts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On zkSync Era every state change produces pubdata that the batch posts to Ethereum, and the transaction's gasPerPubdataByteLimit says how many L2 gas units the user is willing to pay per byte of pubdata."
      },
      {
        "b": "Most common cause.",
        "t": "The field is left at a tiny value and the transaction reverts with 'gas per pubdata' error on busy L1."
      },
      {
        "b": "The fix.",
        "t": "Use the zkSync provider's default or the value returned by zks_estimateFee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Era converts pubdata cost into L2 gas via gasPerPubdataByte; the transaction specifies the maximum ratio it accepts."
        ],
        "code": {
          "lines": [
            "// Era fee = L2 execution gas + pubdata_bytes * gasPerPubdataByte",
            "// tx field: gasPerPubdataByteLimit",
            "// node suggests a current value via zks_estimateFee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The field is left at a tiny value and the transaction reverts with 'gas per pubdata' error on busy L1.",
          "Storage-heavy writes are expected to cost only L2 gas.",
          "The limit is hardcoded while L1 gas price moved."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the zkSync provider's default or the value returned by zks_estimateFee.",
          "For storage-heavy contracts, budget for pubdata.",
          "Retry with a higher limit if the node requires."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is gasPerPubdataByteLimit on zkSync Era?",
        "a": "On zkSync Era every state change produces pubdata that the batch posts to Ethereum, and the transaction's gasPerPubdataByteLimit says how many L2 gas units the user is willing to pay per byte of pubdata. The actual fee depends on the L1 gas price and the pubdata length; a too-low limit makes the transaction reject when L1 is expensive, while the SDK sets a default based on the node's current value."
      },
      {
        "q": "Who pays for pubdata?",
        "a": "The transaction's sender pays through the fee; the batch's pubdata is posted to L1."
      },
      {
        "q": "Is the pubdata cost refunded if the tx fails?",
        "a": "Failed transactions still consume gas up to the revert point and may post some pubdata."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-address-same-on-all-evm-chains.html",
        "t": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
        "d": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-blob-versioned-hash",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "How is a blob's versioned hash computed (EIP-4844)?",
    "shortQ": "A blob's versioned hash is the SHA-256 hash of its KZG commitment (48 bytes) with the first byte replaced by the version byte 0x01. The blob transaction (type 3) carries the commitments and the versioned hashes in the execution layer; the blob data itself is in the consensus-layer sidecar. This lets the EVM reference blobs by a small hash without seeing the blob data.",
    "title": "EIP-4844 Versioned Hash: 0x01 Prefix and KZG Commitment | AutoCat",
    "desc": "A blob's versioned hash is the SHA-256 hash of its KZG commitment (48 bytes) with the first byte replaced by the version byte 0x01.",
    "keywords": "crypto eip 4844 blob versioned, ethereum · blobs, how is a blob's versioned hash computed (eip-4844)",
    "lede": "Versioned hashes link the execution payload's blob references to the KZG commitments in the consensus blob sidecar.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A blob's versioned hash is the SHA-256 hash of its KZG commitment (48 bytes) with the first byte replaced by the version byte 0x01."
      },
      {
        "b": "Most common cause.",
        "t": "The versioned hash is computed as keccak256 of the blob or commitment; it is SHA-256 with a version prefix."
      },
      {
        "b": "The fix.",
        "t": "Compute versioned hashes with a KZG library (c-kzg, go-kzg) and the version prefix."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Versioned hashes link the execution payload's blob references to the KZG commitments in the consensus blob sidecar."
        ],
        "code": {
          "lines": [
            "commitment = kzg_commitment(blob)  // 48 bytes",
            "hash = sha256(commitment)",
            "versioned_hash = 0x01 || hash[1:]",
            "",
            "// tx type 3 carries blob_versioned_hashes[]"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The versioned hash is computed as keccak256 of the blob or commitment; it is SHA-256 with a version prefix.",
          "The 0x01 version byte is missing and the hash is rejected.",
          "The blob data is expected to be readable from the execution payload; it lives in the consensus sidecar."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute versioned hashes with a KZG library (c-kzg, go-kzg) and the version prefix.",
          "For L2 batch data, read the blob from the beacon node sidecar using the versioned hash.",
          "Check the hash count matches the blob count in the type 3 transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a blob's versioned hash computed (EIP-4844)?",
        "a": "A blob's versioned hash is the SHA-256 hash of its KZG commitment (48 bytes) with the first byte replaced by the version byte 0x01. The blob transaction (type 3) carries the commitments and the versioned hashes in the execution layer; the blob data itself is in the consensus-layer sidecar. This lets the EVM reference blobs by a small hash without seeing the blob data."
      },
      {
        "q": "Why SHA-256 instead of keccak?",
        "a": "EIP-4844 specifies sha256 for compatibility with the KZG library/consensus-side hashing and a version byte for future versions."
      },
      {
        "q": "Can a blob be referenced without the commitment?",
        "a": "The transaction references versioned hashes; the commitment itself is verified in the consensus sidecar."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-type-3-blob-transaction-fields",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "What fields does an EIP-4844 blob transaction (type 3) contain?",
    "shortQ": "A type 3 blob transaction contains the usual EIP-1559 fields (chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList) plus maxFeePerBlobGas and blobVersionedHashes. The blobs themselves and their KZG commitments and proofs travel in the network sidecar, and the chain charges blob gas (1 blob = 131072 blob gas) at a blob base fee separate from the execution gas fee.",
    "title": "EIP-4844 Type 3 Transaction: Blob Fields and Blob Gas Fee | AutoCat",
    "desc": "A type 3 blob transaction contains the usual EIP-1559 fields (chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList) plus maxFeePerBlobGas and blobVersionedHashes.",
    "keywords": "crypto eip 4844 type 3, ethereum · blobs, what fields does an eip-4844 blob transaction (type 3) contain",
    "lede": "Blob transactions add a second fee market (blob gas) and reference blobs by versioned hash; execution gas and blob gas are paid separately.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A type 3 blob transaction contains the usual EIP-1559 fields (chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList) plus maxFeePerBlobGas and blobVersionedHashes."
      },
      {
        "b": "Most common cause.",
        "t": "A type 2 transaction is sent with blob hashes attached and it is invalid."
      },
      {
        "b": "The fix.",
        "t": "Build type 3 transactions with a library that handles the sidecar and commitments."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Blob transactions add a second fee market (blob gas) and reference blobs by versioned hash; execution gas and blob gas are paid separately."
        ],
        "code": {
          "lines": [
            "// type 3 fields",
            "chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList,",
            "maxFeePerBlobGas, blobVersionedHashes[]",
            "",
            "// sidecar: blobs[], commitments[], proofs[]",
            "// one blob = 131072 blob gas"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A type 2 transaction is sent with blob hashes attached and it is invalid.",
          "maxFeePerBlobGas is set to zero and the transaction is rejected when blob base fee > 0.",
          "The blob base fee is assumed equal to the execution base fee; they are separate."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build type 3 transactions with a library that handles the sidecar and commitments.",
          "Set maxFeePerBlobGas from the blob base fee plus a margin.",
          "Track the blob base fee via eth_blobBaseFee or block header fields."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fields does an EIP-4844 blob transaction (type 3) contain?",
        "a": "A type 3 blob transaction contains the usual EIP-1559 fields (chainId, nonce, maxPriorityFeePerGas, maxFeePerGas, gasLimit, to, value, data, accessList) plus maxFeePerBlobGas and blobVersionedHashes. The blobs themselves and their KZG commitments and proofs travel in the network sidecar, and the chain charges blob gas (1 blob = 131072 blob gas) at a blob base fee separate from the execution gas fee."
      },
      {
        "q": "Can an ordinary user send a blob transaction?",
        "a": "Yes, type 3 transactions are accepted from EOAs; the blob must be a valid KZG-committed blob."
      },
      {
        "q": "Is blob data stored in the execution layer?",
        "a": "No. The blob is in the consensus sidecar and expires after about 18 days; only the versioned hash remains in the execution layer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      },
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-kzg-proof-verify",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "How does KZG proof verification work for EIP-4844 blobs?",
    "shortQ": "A blob is a vector of 4096 field elements (about 128 KiB) whose polynomial is committed with a KZG commitment (48 bytes). The sender includes a KZG proof (48 bytes) that each blob matches its commitment, and the beacon node verifies the proof against Ethereum's KZG trusted setup before accepting the block; the execution layer only sees the versioned hashes, not the blobs. The proof makes it cheap to verify and lets blobs be pruned later.",
    "title": "EIP-4844 KZG Proofs: Commitments, Blobs and the Trusted Setup | AutoCat",
    "desc": "A blob is a vector of 4096 field elements (about 128 KiB) whose polynomial is committed with a KZG commitment (48 bytes).",
    "keywords": "crypto eip 4844 kzg proof, ethereum · blobs, how does kzg proof verification work for eip-4844 blobs",
    "lede": "KZG is a polynomial commitment scheme: the commitment proves the blob's contents at a point without revealing the polynomial, and verification needs the ceremony's powers of tau.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A blob is a vector of 4096 field elements (about 128 KiB) whose polynomial is committed with a KZG commitment (48 bytes)."
      },
      {
        "b": "Most common cause.",
        "t": "The blob is verified against the commitment using the wrong trusted setup or field modulus."
      },
      {
        "b": "The fix.",
        "t": "Use a maintained KZG library (c-kzg, go-kzg-4844) and the current Ethereum mainnet trusted setup file."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "KZG is a polynomial commitment scheme: the commitment proves the blob's contents at a point without revealing the polynomial, and verification needs the ceremony's powers of tau."
        ],
        "code": {
          "lines": [
            "blob = 4096 * 32 bytes = 131072 bytes",
            "commitment = 48 bytes (compressed G1 point)",
            "proof = 48 bytes",
            "versioned_hash = 0x01 || sha256(commitment)[1:]",
            "",
            "// verify: kzg_verify_blob_kzg_proof(commitment, proof, blob)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The blob is verified against the commitment using the wrong trusted setup or field modulus.",
          "The commitment count and proof count do not match the blob count and the block is rejected.",
          "The proof is treated as covering the versioned hash; it covers the blob-commitment relation."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a maintained KZG library (c-kzg, go-kzg-4844) and the current Ethereum mainnet trusted setup file.",
          "Verify each blob's proof and match the commitment to the transaction's versioned hash.",
          "Test against the EIP-4844 reference vectors."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does KZG proof verification work for EIP-4844 blobs?",
        "a": "A blob is a vector of 4096 field elements (about 128 KiB) whose polynomial is committed with a KZG commitment (48 bytes). The sender includes a KZG proof (48 bytes) that each blob matches its commitment, and the beacon node verifies the proof against Ethereum's KZG trusted setup before accepting the block; the execution layer only sees the versioned hashes, not the blobs. The proof makes it cheap to verify and lets blobs be pruned later."
      },
      {
        "q": "Who can verify a blob proof?",
        "a": "Any beacon node or client can; the proof is small and verification is constant time."
      },
      {
        "q": "What happens when the trusted setup changes?",
        "a": "A new ceremony would require a coordinated network upgrade and a new setup file; EIP-4844's setup is fixed for now."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      },
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-kzg-trusted-setup-ceremony",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "Where does the KZG trusted setup for blobs come from?",
    "shortQ": "KZG commitments need a trusted setup: the powers of tau generated in a ceremony where participants apply secret randomness and destroy it. Ethereum ran a public KZG ceremony with many participants whose outputs were combined, and the resulting setup (a large SRS file) is shipped with clients. Security relies on at least one participant being honest and discarding their secret; if the setup were compromised, invalid blobs could be proven.",
    "title": "Ethereum KZG Ceremony: The Trusted Setup Behind EIP-4844 | AutoCat",
    "desc": "KZG commitments need a trusted setup: the powers of tau generated in a ceremony where participants apply secret randomness and destroy it.",
    "keywords": "crypto eip 4844 kzg trusted, ethereum · blobs, where does the kzg trusted setup for blobs come from",
    "lede": "The SRS (structured reference string) defines the group elements used for commitments and proofs; nobody should know the secret trapdoor that generated it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "KZG commitments need a trusted setup: the powers of tau generated in a ceremony where participants apply secret randomness and destroy it."
      },
      {
        "b": "Most common cause.",
        "t": "The setup is assumed to be generated by a single trusted party."
      },
      {
        "b": "The fix.",
        "t": "Use the canonical Ethereum trusted setup file from the consensus specs for mainnet."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The SRS (structured reference string) defines the group elements used for commitments and proofs; nobody should know the secret trapdoor that generated it."
        ],
        "code": {
          "lines": [
            "// setup file: trusted_setup.txt (powers of tau)",
            "// ceremony: N participants combine contributions",
            "// clients load it from consensus spec constant",
            "",
            "// all KZG ops use this setup"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The setup is assumed to be generated by a single trusted party.",
          "A custom chain's blob parameters reuse Ethereum's setup without checking whether the chain requires a different one.",
          "A client uses a stale setup file and proof verification fails after an upgrade."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the canonical Ethereum trusted setup file from the consensus specs for mainnet.",
          "Don't invent a new ceremony per application; KZG commitments on Ethereum share the setup.",
          "Verify the file hash as published by the client teams."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the KZG trusted setup for blobs come from?",
        "a": "KZG commitments need a trusted setup: the powers of tau generated in a ceremony where participants apply secret randomness and destroy it. Ethereum ran a public KZG ceremony with many participants whose outputs were combined, and the resulting setup (a large SRS file) is shipped with clients. Security relies on at least one participant being honest and discarding their secret; if the setup were compromised, invalid blobs could be proven."
      },
      {
        "q": "Does a compromised setup let someone steal funds?",
        "a": "It would let a malicious party create false blob proofs, undermining data availability guarantees, not directly stealing L1 accounts."
      },
      {
        "q": "Is the ceremony output a secret?",
        "a": "No. The output is public; the secret randomness that produced it must be destroyed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-blob-gas-vs-execution-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "How is blob gas different from execution gas in EIP-4844?",
    "shortQ": "EIP-4844 created a second fee market for blobs: execution gas is paid for EVM computation at the base fee plus priority fee; blob gas is paid per blob (131,072 blob gas per blob) at a blob base fee that adjusts with excess blob gas from the previous blocks, capped by maxFeePerBlobGas. The two prices are independent: cheap blobs do not lower execution fees and vice versa.",
    "title": "Blob Gas vs Execution Gas: Two Separate Fee Markets | AutoCat",
    "desc": "EIP-4844 created a second fee market for blobs: execution gas is paid for EVM computation at the base fee plus priority fee; blob gas is paid per blob (131,072 blob gas per blob) at a blob base fee…",
    "keywords": "crypto eip 4844 blob gas, ethereum · blobs, how is blob gas different from execution gas in eip-4844",
    "lede": "Blob base fee follows its own EIP-1559-style exponential formula driven by blob demand; execution base fee follows block gas usage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-4844 created a second fee market for blobs: execution gas is paid for EVM computation at the base fee plus priority fee; blob gas is paid per blob (131,072 blob gas per blob) at a blob base fee that adjusts with excess blob gas from the previous blocks, capped by maxFeePerBlobGas."
      },
      {
        "b": "Most common cause.",
        "t": "A blob transaction is expected to cost only the execution fee."
      },
      {
        "b": "The fix.",
        "t": "Read blob base fee (eth_blobBaseFee or block header) and set maxFeePerBlobGas with a margin."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Blob base fee follows its own EIP-1559-style exponential formula driven by blob demand; execution base fee follows block gas usage."
        ],
        "code": {
          "lines": [
            "// execution gas: gasUsed * effectiveGasPrice",
            "// blob gas: blobCount * 131072 * blobBaseFee",
            "// cap: maxFeePerBlobGas",
            "",
            "// blob base fee from excess_blob_gas in block header"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A blob transaction is expected to cost only the execution fee.",
          "Blob base fee spikes are treated as execution base fee changes.",
          "maxFeePerBlobGas is set equal to maxFeePerGas and the transaction is rejected when the blob fee exceeds it."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read blob base fee (eth_blobBaseFee or block header) and set maxFeePerBlobGas with a margin.",
          "Price blob data and execution separately when estimating an L2 batch cost.",
          "Track both markets when planning rollup costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is blob gas different from execution gas in EIP-4844?",
        "a": "EIP-4844 created a second fee market for blobs: execution gas is paid for EVM computation at the base fee plus priority fee; blob gas is paid per blob (131,072 blob gas per blob) at a blob base fee that adjusts with excess blob gas from the previous blocks, capped by maxFeePerBlobGas. The two prices are independent: cheap blobs do not lower execution fees and vice versa."
      },
      {
        "q": "Who pays blob gas on an L2?",
        "a": "The L2's batcher pays for its blob transactions; the L2 charges its users through the L1 data fee."
      },
      {
        "q": "Is the blob gas fee burned?",
        "a": "Yes. Blob base fees are burned exactly like the execution base fee; validators only receive the execution priority fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      },
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-blob-calldata-cost-comparison",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "Are blobs cheaper than calldata for posting L2 data?",
    "shortQ": "Blobs are designed to be a cheaper data availability layer than calldata: the blob base fee is its own market and typically far below what 128 KiB of calldata would cost in execution gas (calldata costs 4 gas per zero byte and 16 per non-zero byte, while a blob can hold 131,072 bytes for a blob base fee). Rollups moved their data posting to blobs after EIP-4844 (and EIP-4844/████ upgrades), which cut L2 fees substantially.",
    "title": "Blobs vs Calldata Cost: Why L2s Moved Data to Blobs | AutoCat",
    "desc": "Blobs are designed to be a cheaper data availability layer than calldata: the blob base fee is its own market and typically far below what 128 KiB of calldata would cost in execution gas (calldata…",
    "keywords": "crypto eip 4844 blob calldata, ethereum · blobs, are blobs cheaper than calldata for posting l2 data",
    "lede": "Calldata is priced in execution gas and is permanent; blobs use a separate cheaper gas market and are pruned after about 18 days.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Blobs are designed to be a cheaper data availability layer than calldata: the blob base fee is its own market and typically far below what 128 KiB of calldata would cost in execution gas (calldata costs 4 gas per zero byte and 16 per non-zero byte, while a blob can hold 131,072 bytes for a blob base fee)."
      },
      {
        "b": "Most common cause.",
        "t": "The blob fee is assumed always cheaper; during blob congestion the blob base fee can spike."
      },
      {
        "b": "The fix.",
        "t": "For temporary data availability, use blobs; for permanent data, use calldata or L1 storage."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Calldata is priced in execution gas and is permanent; blobs use a separate cheaper gas market and are pruned after about 18 days."
        ],
        "code": {
          "lines": [
            "// calldata: 4 gas / zero byte, 16 gas / non-zero byte (plus intrinsic)",
            "// blob: 131072 bytes for 131072 blob gas at blob base fee",
            "// blob not stored forever (availability window)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The blob fee is assumed always cheaper; during blob congestion the blob base fee can spike.",
          "The 18-day availability window is ignored when an app needs permanent data.",
          "The transaction's calldata for the batch header is ignored in the comparison."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "For temporary data availability, use blobs; for permanent data, use calldata or L1 storage.",
          "Monitor blob base fee when budgeting.",
          "Keep the batch header small."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are blobs cheaper than calldata for posting L2 data?",
        "a": "Blobs are designed to be a cheaper data availability layer than calldata: the blob base fee is its own market and typically far below what 128 KiB of calldata would cost in execution gas (calldata costs 4 gas per zero byte and 16 per non-zero byte, while a blob can hold 131,072 bytes for a blob base fee). Rollups moved their data posting to blobs after EIP-4844 (and EIP-4844/████ upgrades), which cut L2 fees substantially."
      },
      {
        "q": "What is the blob availability window?",
        "a": "Blobs are kept by consensus nodes for about 18 days (4096 epochs), after which they can be pruned."
      },
      {
        "q": "Do rollups put all data in blobs?",
        "a": "Most do after 4844 (and later blob-count upgrades); some put a small part in calldata."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      },
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-blob-tx-replacement-rbf",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "Can a blob transaction be replaced or sped up?",
    "shortQ": "Like other transactions, a stuck blob transaction (type 3) can be replaced by sending a new transaction with the same nonce and a fee bump of at least the node's replacement threshold (commonly 10% on both fee components), and the replacement must include valid blobs and versioned hashes or be a plain transaction. Whether a node accepts a replacement that drops blobs depends on its mempool rules; a type 2 replacement without blob fields is allowed if it meets the bump rules.",
    "title": "Blob Transaction Replacement: Replacing a Stuck Type 3 Tx | AutoCat",
    "desc": "Like other transactions, a stuck blob transaction (type 3) can be replaced by sending a new transaction with the same nonce and a fee bump of at least the node's replacement threshold (commonly 10%…",
    "keywords": "crypto eip 4844 blob tx, ethereum · blobs, can a blob transaction be replaced or sped up",
    "lede": "Nodes replace pending transactions by nonce when the new fee is higher; for blob transactions the blob fee cap is part of the fee check.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Like other transactions, a stuck blob transaction (type 3) can be replaced by sending a new transaction with the same nonce and a fee bump of at least the node's replacement threshold (commonly 10% on both fee components), and the replacement must include valid blobs and versioned hashes or be a plain transaction."
      },
      {
        "b": "Most common cause.",
        "t": "A replacement with the same fee is rejected as underpriced."
      },
      {
        "b": "The fix.",
        "t": "Increase both maxFeePerGas and maxPriorityFeePerGas by at least 10% (and maxFeePerBlobGas if needed)."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Nodes replace pending transactions by nonce when the new fee is higher; for blob transactions the blob fee cap is part of the fee check."
        ],
        "code": {
          "lines": [
            "// replacement: same nonce, fee >= old * 1.10 (tip + fee cap)",
            "// type 3 -> type 2 or type 3, with valid blob hashes if type 3",
            "// if stuck: speed up via wallet's cancel/replace"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A replacement with the same fee is rejected as underpriced.",
          "Replacing a blob tx with another blob tx reuses the same blob sidecar and is rejected as duplicate.",
          "The wallet's cancel transaction is a type 2 with the same nonce; confirm the node accepts it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Increase both maxFeePerGas and maxPriorityFeePerGas by at least 10% (and maxFeePerBlobGas if needed).",
          "Use the wallet's cancel/replace function which handles the nonce bump.",
          "Wait for the blob transaction to drop from the mempool before sending a type 2 replacement if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a blob transaction be replaced or sped up?",
        "a": "Like other transactions, a stuck blob transaction (type 3) can be replaced by sending a new transaction with the same nonce and a fee bump of at least the node's replacement threshold (commonly 10% on both fee components), and the replacement must include valid blobs and versioned hashes or be a plain transaction. Whether a node accepts a replacement that drops blobs depends on its mempool rules; a type 2 replacement without blob fields is allowed if it meets the bump rules."
      },
      {
        "q": "Does a replaced blob transaction still pay blob fees?",
        "a": "Only the transaction that gets included pays; the replaced one is dropped."
      },
      {
        "q": "Can a stuck blob tx block my account?",
        "a": "All later transactions from the account use later nonces and wait; replace or cancel the nonce to unblock."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-l1-data-fee-vs-execution-gas.html",
        "t": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
        "d": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since…"
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      }
    ]
  },
  {
    "slug": "crypto-eip-4844-blob-beacon-api-download",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Blobs",
    "question": "How do I download a blob's data from a beacon node?",
    "shortQ": "Blob data lives in the consensus layer sidecar, not in the execution payload. To fetch it, query a beacon node's API for the block's blob sidecars by block root (for example /eth/v1/beacon/blob_sidecars/{block_root}), which returns blobs, KZG commitments and proofs. Indexers validating blob existence compare the returned commitment's versioned hash with the type 3 transaction's blobVersionedHashes.",
    "title": "Retrieving Blob Data: Beacon API Sidecars by Block Root | AutoCat",
    "desc": "Blob data lives in the consensus layer sidecar, not in the execution payload. To fetch it, query a beacon node's API for the block's blob sidecars by block root (for example…",
    "keywords": "crypto eip 4844 blob beacon, ethereum · blobs, how do i download a blob's data from a beacon node",
    "lede": "The execution client gives you the versioned hashes and block; the beacon node stores the blobs for the ~18-day retention window and serves them via the sidecar API.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Blob data lives in the consensus layer sidecar, not in the execution payload."
      },
      {
        "b": "Most common cause.",
        "t": "The execution RPC's getBlock is expected to return the blob data; it only has hashes."
      },
      {
        "b": "The fix.",
        "t": "Fetch the block root from the execution block, then query the beacon node's blob_sidecars endpoint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The execution client gives you the versioned hashes and block; the beacon node stores the blobs for the ~18-day retention window and serves them via the sidecar API."
        ],
        "code": {
          "lines": [
            "GET /eth/v1/beacon/blob_sidecars/{block_root}",
            "// { data: [{ index, blob, kzg_commitment, kzg_proof, signed_block_header }] }",
            "",
            "// versioned_hash = 0x01 || sha256(commitment)[1:] -> must match tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The execution RPC's getBlock is expected to return the blob data; it only has hashes.",
          "The node has pruned blobs after the retention window and the blob is unavailable.",
          "The versioned hash comparison uses keccak or misses the 0x01 prefix."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch the block root from the execution block, then query the beacon node's blob_sidecars endpoint.",
          "Verify each blob against its commitment and the versioned hash.",
          "Archive the data you need permanently before the retention window ends."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I download a blob's data from a beacon node?",
        "a": "Blob data lives in the consensus layer sidecar, not in the execution payload. To fetch it, query a beacon node's API for the block's blob sidecars by block root (for example /eth/v1/beacon/blob_sidecars/{block_root}), which returns blobs, KZG commitments and proofs. Indexers validating blob existence compare the returned commitment's versioned hash with the type 3 transaction's blobVersionedHashes."
      },
      {
        "q": "What if the beacon node does not serve blobs?",
        "a": "Not all beacon nodes enable the blob sidecar API; use an archive/beacon provider that does."
      },
      {
        "q": "Can blob data be retrieved after 18 days?",
        "a": "Only if someone (an indexer, a rollup, an explorer) archived it; the consensus network may have pruned it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-l2-blob-expiry-18-days-eip-4844.html",
        "t": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
        "d": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or…"
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can…"
      }
    ]
  },
  {
    "slug": "crypto-eip-1559-optimal-priority-fee-estimation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How do I estimate maxPriorityFeePerGas for an Ethereum transaction?",
    "shortQ": "Nodes expose eth_maxPriorityFeePerGas (a suggested tip) and recent blocks show what tips were actually paid. For a normal transaction, take the median tip from recent blocks or the RPC suggestion; for urgent ones take a higher percentile. maxFeePerGas must be at least base fee plus tip: set it to base fee × 2 plus tip (or the wallet's suggested value) so the transaction survives a few base-fee increases.",
    "title": "Ethereum Priority Fee: eth_maxPriorityFeePerGas and Tips | AutoCat",
    "desc": "Nodes expose eth_maxPriorityFeePerGas (a suggested tip) and recent blocks show what tips were actually paid.",
    "keywords": "crypto eip 1559 optimal priority, ethereum · gas, how do i estimate maxpriorityfeepergas for an ethereum transaction",
    "lede": "EIP-1559 charges min(maxFeePerGas, baseFee + maxPriorityFeePerGas) per gas, so maxFee caps the total while the priority fee is the tip.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Nodes expose eth_maxPriorityFeePerGas (a suggested tip) and recent blocks show what tips were actually paid."
      },
      {
        "b": "Most common cause.",
        "t": "maxFeePerGas is set equal to the current base fee plus tip, so the next block with a higher base fee rejects it."
      },
      {
        "b": "The fix.",
        "t": "Use eth_feeHistory percentiles or the wallet's fee suggestion and add headroom to maxFee."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "EIP-1559 charges min(maxFeePerGas, baseFee + maxPriorityFeePerGas) per gas, so maxFee caps the total while the priority fee is the tip."
        ],
        "code": {
          "lines": [
            "// RPC suggestions",
            "eth_maxPriorityFeePerGas  -> tip suggestion",
            "eth_feeHistory (percentiles) -> recent tips",
            "",
            "// maxFeePerGas = baseFee * 2 + maxPriorityFeePerGas",
            "// effective gas price = min(maxFee, baseFee + tip)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "maxFeePerGas is set equal to the current base fee plus tip, so the next block with a higher base fee rejects it.",
          "The tip is set as a total gas price instead of the extra over base fee.",
          "Priority fee is raised for every transaction even when the network is calm."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use eth_feeHistory percentiles or the wallet's fee suggestion and add headroom to maxFee.",
          "For time-sensitive transactions raise the tip; for ordinary ones keep it near the suggestion.",
          "Watch pending transactions and replace with a 10% fee bump if stuck."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate maxPriorityFeePerGas for an Ethereum transaction?",
        "a": "Nodes expose eth_maxPriorityFeePerGas (a suggested tip) and recent blocks show what tips were actually paid. For a normal transaction, take the median tip from recent blocks or the RPC suggestion; for urgent ones take a higher percentile. maxFeePerGas must be at least base fee plus tip: set it to base fee × 2 plus tip (or the wallet's suggested value) so the transaction survives a few base-fee increases."
      },
      {
        "q": "What happens if maxFeePerGas is below base fee?",
        "a": "The transaction stays pending until the base fee drops below its max fee, or is rejected outright."
      },
      {
        "q": "Is a high tip bad for the network?",
        "a": "It pays the validators and increases your cost; it does not affect the base fee burned."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-eip-3529-gas-refund-cap-20-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How does the EIP-3529 gas refund cap work?",
    "shortQ": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund. Storage clears (SSTORE from non-zero to zero) still give a refund of 4,800 gas per slot, but the sum of all refunds cannot exceed 20% of the gas used, so a transaction that clears many slots gets a smaller net discount than the per-slot refund suggests.",
    "title": "EIP-3529 Gas Refunds: 20% Cap and No SELFDESTRUCT Refund | AutoCat",
    "desc": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund.",
    "keywords": "crypto eip 3529 gas refund, ethereum · gas, how does the eip-3529 gas refund cap work",
    "lede": "Refunds reduce the final gas charged, capped as a fraction of gas used; the cap prevents refund-heavy transactions from paying near zero.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund."
      },
      {
        "b": "Most common cause.",
        "t": "Refunds from many cleared slots are expected to offset the whole gas cost."
      },
      {
        "b": "The fix.",
        "t": "Estimate refunds with the 20% cap applied to gas used."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Refunds reduce the final gas charged, capped as a fraction of gas used; the cap prevents refund-heavy transactions from paying near zero."
        ],
        "code": {
          "lines": [
            "// refundable: SSTORE non-zero -> zero (4,800 gas each)",
            "// cap: refund <= gasUsed / 5",
            "// SELFDESTRUCT refund removed (EIP-3529)",
            "",
            "// gasCharged = gasUsed - min(totalRefund, gasUsed / 5)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Refunds from many cleared slots are expected to offset the whole gas cost.",
          "The SELFDESTRUCT refund (original 24,000) is expected on London+ networks.",
          "Refund is computed on gas limit instead of gas used."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Estimate refunds with the 20% cap applied to gas used.",
          "Batch storage clears carefully; the refund beyond the cap is not paid.",
          "For new contracts do not rely on selfdestruct refunds; use explicit deletes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the EIP-3529 gas refund cap work?",
        "a": "EIP-3529 limits the total gas refunded to a transaction to gasUsed / 5 (20% of gas used) and removed the SELFDESTRUCT refund. Storage clears (SSTORE from non-zero to zero) still give a refund of 4,800 gas per slot, but the sum of all refunds cannot exceed 20% of the gas used, so a transaction that clears many slots gets a smaller net discount than the per-slot refund suggests."
      },
      {
        "q": "Why cap refunds?",
        "a": "Refund-heavy transactions let users pay very little and slowed block validation; the cap keeps pricing sane."
      },
      {
        "q": "Does the refund reduce the gasLimit needed?",
        "a": "Gas is charged up front against the limit; the refund comes after execution, so the limit must still cover the gross gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      },
      {
        "h": "/qa/crypto-eth-base-fee-burn-vs-priority-tip.html",
        "t": "After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?",
        "d": "Since EIP-1559 a transaction fee splits into a base fee that is burned and a priority fee, or tip, that goes to the block's validator or…"
      }
    ]
  },
  {
    "slug": "crypto-eip-2200-sstore-gas-20000",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How much gas does SSTORE cost after EIP-2200 and EIP-2929?",
    "shortQ": "Writing a non-zero value to a zero storage slot (SSTORE) costs about 20,000 gas on a cold slot (plus cold access costs from EIP-2929: 2,100 cold SLOAD or 2,900 for SSTORE cold surcharge); changing a non-zero value to another non-zero costs about 2,900 gas plus warmth, and clearing a slot to zero costs about 100 gas and gives a 4,800 gas refund subject to the 20% cap. The cold/warm distinction from EIP-2929 adds a 2,100 access charge the first time a slot is touched.",
    "title": "SSTORE Gas Cost: 20,000 to Set, 4,800 Refund to Clear | AutoCat",
    "desc": "Writing a non-zero value to a zero storage slot (SSTORE) costs about 20,000 gas on a cold slot (plus cold access costs from EIP-2929: 2,100 cold SLOAD or 2,900 for SSTORE cold surcharge); changing a…",
    "keywords": "crypto eip 2200 sstore gas, ethereum · gas, how much gas does sstore cost after eip-2200 and eip-2929",
    "lede": "EIP-2200 introduced the net-metered SSTORE gas and EIP-2929 added cold/warm access costs for addresses and slots.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Writing a non-zero value to a zero storage slot (SSTORE) costs about 20,000 gas on a cold slot (plus cold access costs from EIP-2929: 2,100 cold SLOAD or 2,900 for SSTORE cold surcharge); changing a non-zero value to another non-zero costs about 2,900 gas plus warmth, and clearing a slot to zero costs about 100 gas and gives a 4,800 gas refund subject to the 20% cap."
      },
      {
        "b": "Most common cause.",
        "t": "A single storage write in a loop is expected to stay cheap; each new slot costs ~20k."
      },
      {
        "b": "The fix.",
        "t": "Pack variables to reduce slots and writes; set slot from 0 to non-zero once."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EIP-2200 introduced the net-metered SSTORE gas and EIP-2929 added cold/warm access costs for addresses and slots."
        ],
        "code": {
          "lines": [
            "// EIP-2929 cold/warm",
            "cold SLOAD: 2100, warm SLOAD: 100",
            "cold SSTORE access: 2100 extra",
            "",
            "// SSTORE (London, warm unless noted)",
            "0 -> nonzero: ~20000",
            "nonzero -> nonzero: ~2900",
            "nonzero -> 0: ~100 (+4800 refund, capped)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A single storage write in a loop is expected to stay cheap; each new slot costs ~20k.",
          "Slots cleared for refunds are assumed to give back the full cost.",
          "Gas is estimated as if all slots were warm."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pack variables to reduce slots and writes; set slot from 0 to non-zero once.",
          "Use gas profilers (foundry snapshot, hardhat-gas-reporter) to see per-slot costs.",
          "Test cold vs warm paths in estimates."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much gas does SSTORE cost after EIP-2200 and EIP-2929?",
        "a": "Writing a non-zero value to a zero storage slot (SSTORE) costs about 20,000 gas on a cold slot (plus cold access costs from EIP-2929: 2,100 cold SLOAD or 2,900 for SSTORE cold surcharge); changing a non-zero value to another non-zero costs about 2,900 gas plus warmth, and clearing a slot to zero costs about 100 gas and gives a 4,800 gas refund subject to the 20% cap. The cold/warm distinction from EIP-2929 adds a 2,100 access charge the first time a slot is touched."
      },
      {
        "q": "Why are cold accesses charged extra?",
        "a": "EIP-2929 prices the state access to reduce worst-case block execution time and discourage state bloat attacks."
      },
      {
        "q": "Does setting a slot to zero reduce state size?",
        "a": "Yes and it gives a refund, but the refund is capped; the slot still occupies state until cleared."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-eip-6780-selfdestruct-same-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "What changed in SELFDESTRUCT with EIP-6780?",
    "shortQ": "After EIP-6780 (Dencun), SELFDESTRUCT only deletes an account and its storage if the contract was created in the same transaction. For contracts that existed before, SELFDESTRUCT now just sends the contract's ETH balance to the target and leaves the code and storage in place. This broke patterns that redeployed a new contract at the same address with CREATE2 after destroying the old one.",
    "title": "EIP-6780 SELFDESTRUCT: Only Same-Transaction Creations Deleted | AutoCat",
    "desc": "After EIP-6780 (Dencun), SELFDESTRUCT only deletes an account and its storage if the contract was created in the same transaction.",
    "keywords": "crypto eip 6780 selfdestruct same, ethereum · gas, what changed in selfdestruct with eip-6780",
    "lede": "EIP-6780 removed the 'delete account' effect from SELFDESTRUCT except for same-transaction creations to simplify state management and prove correctness.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After EIP-6780 (Dencun), SELFDESTRUCT only deletes an account and its storage if the contract was created in the same transaction."
      },
      {
        "b": "Most common cause.",
        "t": "A redeploy-via-selfdestruct pattern is used on mainnet and the old code remains."
      },
      {
        "b": "The fix.",
        "t": "Use upgradeable proxies or a migrate function instead of selfdestruct for redeploys."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "EIP-6780 removed the 'delete account' effect from SELFDESTRUCT except for same-transaction creations to simplify state management and prove correctness."
        ],
        "code": {
          "lines": [
            "// before Dencun: selfdestruct -> code/storage removed, ETH sent",
            "// after EIP-6780:",
            "// same-tx creation: deleted + ETH sent",
            "// existing contract: ETH sent, code/storage stay"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A redeploy-via-selfdestruct pattern is used on mainnet and the old code remains.",
          "The contract's ETH is expected to be withdrawn to a specific target but the target is wrong.",
          "Gas refunds from selfdestruct are expected (they were removed earlier by EIP-3529)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use upgradeable proxies or a migrate function instead of selfdestruct for redeploys.",
          "Test the behavior on a post-Dencun fork.",
          "Check whether the contract was created in the same transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What changed in SELFDESTRUCT with EIP-6780?",
        "a": "After EIP-6780 (Dencun), SELFDESTRUCT only deletes an account and its storage if the contract was created in the same transaction. For contracts that existed before, SELFDESTRUCT now just sends the contract's ETH balance to the target and leaves the code and storage in place. This broke patterns that redeployed a new contract at the same address with CREATE2 after destroying the old one."
      },
      {
        "q": "Can an existing contract still send its ETH with SELFDESTRUCT?",
        "a": "Yes. The ETH balance transfers to the target; only the deletion of the account no longer happens."
      },
      {
        "q": "Does selfdestruct still give a refund?",
        "a": "No. EIP-3529 removed the SELFDESTRUCT refund long before EIP-6780 limited when deletion happens."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-eip-2929-cold-warm-access-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "What are cold and warm access costs in EIP-2929?",
    "shortQ": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap). A cold external account access costs 2,600 gas, a cold SLOAD 2,100, and a cold SSTORE adds 2,100; warm account/storage accesses cost 100. Access lists (EIP-2930) pre-warm addresses and slots for 2,400 per address and 1,900 per key.",
    "title": "EIP-2929 Cold/Warm Access: 2600 vs 100 Gas | AutoCat",
    "desc": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap).",
    "keywords": "crypto eip 2929 cold warm, ethereum · gas, what are cold and warm access costs in eip-2929",
    "lede": "The state access gas schedule prices the first read of state to bound worst-case block execution and reward reuse within a transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap)."
      },
      {
        "b": "Most common cause.",
        "t": "A loop reading the same external account is expected to pay 2600 each time; later reads are warm."
      },
      {
        "b": "The fix.",
        "t": "Cache storage reads in memory inside a transaction to keep them warm."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The state access gas schedule prices the first read of state to bound worst-case block execution and reward reuse within a transaction."
        ],
        "code": {
          "lines": [
            "// EIP-2929",
            "cold account access: 2600",
            "warm account access: 100",
            "cold SLOAD: 2100, warm SLOAD: 100",
            "cold SSTORE surcharge: 2100",
            "",
            "// access list: 2400 per address + 1900 per storage key"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A loop reading the same external account is expected to pay 2600 each time; later reads are warm.",
          "The access list is added without checking whether it saves gas for the transaction size.",
          "A storage slot read through different contracts is assumed warm across contracts."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cache storage reads in memory inside a transaction to keep them warm.",
          "Use access lists for transactions that touch many known addresses/slots early.",
          "Profile with foundry's gas reports."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are cold and warm access costs in EIP-2929?",
        "a": "EIP-2929 makes the first access to an account or storage slot in a transaction cold (more expensive) and later accesses warm (cheap). A cold external account access costs 2,600 gas, a cold SLOAD 2,100, and a cold SSTORE adds 2,100; warm account/storage accesses cost 100. Access lists (EIP-2930) pre-warm addresses and slots for 2,400 per address and 1,900 per key."
      },
      {
        "q": "Does the warm status persist between transactions?",
        "a": "No. Each transaction starts with an empty access set (except the sender, recipient and precompiles)."
      },
      {
        "q": "When is an access list worth it?",
        "a": "When it pre-warms addresses or slots that would otherwise cost cold access, after accounting for the list's own gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-eip-3860-initcode-gas-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "What is the initcode limit and gas cost in EIP-3860?",
    "shortQ": "EIP-3860 caps a contract creation's initcode at 49,152 bytes (2 × the 24 KB runtime code limit) and charges 2 gas per 32-byte word of initcode. It stops transactions from carrying huge initcode cheaply and makes the cost of code deployment predictable. Deploying through a factory contract that itself is small still pays the initcode cost for the child at creation.",
    "title": "EIP-3860 Initcode Limit: 49,152 Bytes and 2 Gas per Word | AutoCat",
    "desc": "EIP-3860 caps a contract creation's initcode at 49,152 bytes (2 × the 24 KB runtime code limit) and charges 2 gas per 32-byte word of initcode.",
    "keywords": "crypto eip 3860 initcode gas, ethereum · gas, what is the initcode limit and gas cost in eip-3860",
    "lede": "Initcode is executed once at creation and was previously charged the calldata-style gas; EIP-3860 adds a per-word charge and a hard size cap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-3860 caps a contract creation's initcode at 49,152 bytes (2 × the 24 KB runtime code limit) and charges 2 gas per 32-byte word of initcode."
      },
      {
        "b": "Most common cause.",
        "t": "Initcode over 49 KB is deployed and the transaction reverts with an initcode size error."
      },
      {
        "b": "The fix.",
        "t": "Keep initcode under 49 KB; move big constructor data to separate calls."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Initcode is executed once at creation and was previously charged the calldata-style gas; EIP-3860 adds a per-word charge and a hard size cap."
        ],
        "code": {
          "lines": [
            "// initcode max: 49152 bytes",
            "// initcode word cost: 2 gas per 32-byte word",
            "// e.g. 24 KB = 768 words -> 1536 gas extra",
            "// plus 32,000 creation gas and 20,000 per SSTORE..."
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Initcode over 49 KB is deployed and the transaction reverts with an initcode size error.",
          "Large constructors are expected to fit the 24 KB runtime limit without the initcode cap.",
          "The initcode gas is not budgeted for factory deployments."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep initcode under 49 KB; move big constructor data to separate calls.",
          "Check gas estimation for contract deployment includes the per-word initcode cost.",
          "Use libraries or clones for large deployments."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the initcode limit and gas cost in EIP-3860?",
        "a": "EIP-3860 caps a contract creation's initcode at 49,152 bytes (2 × the 24 KB runtime code limit) and charges 2 gas per 32-byte word of initcode. It stops transactions from carrying huge initcode cheaply and makes the cost of code deployment predictable. Deploying through a factory contract that itself is small still pays the initcode cost for the child at creation."
      },
      {
        "q": "Is the initcode limit 24 KB or 49 KB?",
        "a": "Runtime code is limited to 24 KB (EIP-170); initcode is limited to 49 KB (EIP-3860)."
      },
      {
        "q": "Does EIP-3860 change CREATE2?",
        "a": "Yes; CREATE, CREATE2 and factory deployments all pay the initcode word cost and obey the limit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      },
      {
        "h": "/qa/crypto-eth-base-fee-burn-vs-priority-tip.html",
        "t": "After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?",
        "d": "Since EIP-1559 a transaction fee splits into a base fee that is burned and a priority fee, or tip, that goes to the block's validator or…"
      }
    ]
  },
  {
    "slug": "crypto-eth-maxfee-priority-fee-set-method",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How should I set maxFeePerGas and maxPriorityFeePerGas together?",
    "shortQ": "EIP-1559 charges per gas at min(maxFeePerGas, baseFee + maxPriorityFeePerGas). The priority fee must not exceed maxFeePerGas (some wallets clamp it), and maxFeePerGas must be at least the current base fee plus the tip for the transaction to be accepted now. A common setting is maxPriorityFeePerGas from the RPC suggestion, and maxFeePerGas = baseFee × 2 + priority fee to survive several blocks of base-fee increases.",
    "title": "Setting maxFeePerGas and maxPriorityFeePerGas: EIP-1559 Rules | AutoCat",
    "desc": "EIP-1559 charges per gas at min(maxFeePerGas, baseFee + maxPriorityFeePerGas). The priority fee must not exceed maxFeePerGas (some wallets clamp it), and maxFeePerGas must be at least the current…",
    "keywords": "crypto eth maxfee priority fee, ethereum · gas, how should i set maxfeepergas and maxpriorityfeepergas together",
    "lede": "The base fee is burned and changes each block; the tip goes to the validator; the max fee is the ceiling the sender accepts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-1559 charges per gas at min(maxFeePerGas, baseFee + maxPriorityFeePerGas)."
      },
      {
        "b": "Most common cause.",
        "t": "maxFeePerGas is set below the current base fee and the transaction sits pending."
      },
      {
        "b": "The fix.",
        "t": "Set the tip from eth_maxPriorityFeePerGas or recent block tips."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The base fee is burned and changes each block; the tip goes to the validator; the max fee is the ceiling the sender accepts."
        ],
        "code": {
          "lines": [
            "effectiveGasPrice = min(maxFeePerGas, baseFee + maxPriorityFeePerGas)",
            "// invalid: maxPriorityFeePerGas > maxFeePerGas",
            "// safe: maxFee = baseFee * 2 + tip"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "maxFeePerGas is set below the current base fee and the transaction sits pending.",
          "The tip exceeds max fee and the node rejects the transaction as invalid.",
          "A very high max fee is set and the effective price ends up capped by baseFee + tip anyway."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the tip from eth_maxPriorityFeePerGas or recent block tips.",
          "Set max fee with headroom over the current base fee.",
          "Use the wallet's EIP-1559 helper or fee data (maxFeePerGas, maxPriorityFeePerGas)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I set maxFeePerGas and maxPriorityFeePerGas together?",
        "a": "EIP-1559 charges per gas at min(maxFeePerGas, baseFee + maxPriorityFeePerGas). The priority fee must not exceed maxFeePerGas (some wallets clamp it), and maxFeePerGas must be at least the current base fee plus the tip for the transaction to be accepted now. A common setting is maxPriorityFeePerGas from the RPC suggestion, and maxFeePerGas = baseFee × 2 + priority fee to survive several blocks of base-fee increases."
      },
      {
        "q": "Is the priority fee charged if maxFee is lower?",
        "a": "The effective price is min(maxFee, baseFee + tip); if maxFee is below baseFee + tip the tip is effectively capped."
      },
      {
        "q": "Why was my transaction charged less than maxFee?",
        "a": "You pay the effective gas price, not the max; the max is only a ceiling."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      }
    ]
  },
  {
    "slug": "crypto-eth-replacement-fee-bump-10-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How much must I bump the fee to replace a stuck Ethereum transaction?",
    "shortQ": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold higher than the old one; common node implementations require about a 10% bump on both maxFeePerGas and maxPriorityFeePerGas (or gasPrice for legacy). Many wallets offer 'Speed up' and 'Cancel' buttons that do this; cancelling sends a 0-value transfer to yourself at the same nonce with the higher fee.",
    "title": "Replace a Stuck Tx: 10% Fee Bump for Same-Nonce Replacement | AutoCat",
    "desc": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold higher than the old one; common node implementations require…",
    "keywords": "crypto eth replacement fee bump, ethereum · gas, how much must i bump the fee to replace a stuck ethereum transaction",
    "lede": "Nodes keep at most one pending transaction per nonce; a new one replaces it only if its fee is sufficiently higher.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold higher than the old one; common node implementations require about a 10% bump on both maxFeePerGas and maxPriorityFeePerGas (or gasPrice for legacy)."
      },
      {
        "b": "Most common cause.",
        "t": "A replacement with the same fee or a 5% bump is rejected as underpriced."
      },
      {
        "b": "The fix.",
        "t": "Use the wallet's speed-up/cancel feature which computes the bump."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Nodes keep at most one pending transaction per nonce; a new one replaces it only if its fee is sufficiently higher."
        ],
        "code": {
          "lines": [
            "new maxFeePerGas >= old * 1.10",
            "new maxPriorityFeePerGas >= old * 1.10",
            "same nonce, different tx",
            "",
            "// cancel: self-transfer value 0 with the same nonce"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A replacement with the same fee or a 5% bump is rejected as underpriced.",
          "The replacement changes the nonce by mistake and becomes a second pending transaction.",
          "A cancellation transaction is a plain transfer to a contract address and executes code."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the wallet's speed-up/cancel feature which computes the bump.",
          "Bump both fee fields by at least 10% (or the node's configured minimum).",
          "For a cancel transaction, send to your own address with zero value."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much must I bump the fee to replace a stuck Ethereum transaction?",
        "a": "To replace a pending transaction, send a new transaction with the same nonce and a gas price at least the node's replacement threshold higher than the old one; common node implementations require about a 10% bump on both maxFeePerGas and maxPriorityFeePerGas (or gasPrice for legacy). Many wallets offer 'Speed up' and 'Cancel' buttons that do this; cancelling sends a 0-value transfer to yourself at the same nonce with the higher fee."
      },
      {
        "q": "What if the original transaction already confirmed?",
        "a": "The replacement is rejected as a nonce-too-low; the original stands."
      },
      {
        "q": "Does a replacement cost extra?",
        "a": "Only the transaction that gets included pays gas; the replaced one is dropped."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-eth-access-list-eip-2930-savings",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "When does an EIP-2930 access list save gas on Ethereum?",
    "shortQ": "An access list (type 1 or type 2 transaction field) pre-declares addresses and storage keys you will touch, costing 2,400 gas per address and 1,900 per storage key, but making those accesses warm (saving the cold surcharge of 2,600 or 2,100). It saves gas only when the transaction touches the declared items early and often enough; for simple transfers or a few calls the list costs more than it saves.",
    "title": "EIP-2930 Access Lists: Pre-Warming Addresses and Slots | AutoCat",
    "desc": "An access list (type 1 or type 2 transaction field) pre-declares addresses and storage keys you will touch, costing 2,400 gas per address and 1,900 per storage key, but making those accesses warm…",
    "keywords": "crypto eth access list eip, ethereum · gas, when does an eip-2930 access list save gas on ethereum",
    "lede": "EIP-2930 lists are paid up front and turn the first cold access into a warm one within the transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An access list (type 1 or type 2 transaction field) pre-declares addresses and storage keys you will touch, costing 2,400 gas per address and 1,900 per storage key, but making those accesses warm (saving the cold surcharge of 2,600 or 2,100)."
      },
      {
        "b": "Most common cause.",
        "t": "An access list is added to every transaction and costs more than it saves."
      },
      {
        "b": "The fix.",
        "t": "Measure with and without the list using estimateGas or a gas report."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EIP-2930 lists are paid up front and turn the first cold access into a warm one within the transaction."
        ],
        "code": {
          "lines": [
            "// cost: 2400 per address, 1900 per storage key",
            "// benefit: avoids 2600 cold account or 2100 cold SLOAD",
            "// worth it when used multiple times or to avoid cold re-access"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An access list is added to every transaction and costs more than it saves.",
          "A key declared in the list is never actually read.",
          "The list is built for the wrong contract addresses."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Measure with and without the list using estimateGas or a gas report.",
          "Include only addresses/slots that the transaction will use.",
          "Let tooling like ethers' access list helpers or a gas profiler build it."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does an EIP-2930 access list save gas on Ethereum?",
        "a": "An access list (type 1 or type 2 transaction field) pre-declares addresses and storage keys you will touch, costing 2,400 gas per address and 1,900 per storage key, but making those accesses warm (saving the cold surcharge of 2,600 or 2,100). It saves gas only when the transaction touches the declared items early and often enough; for simple transfers or a few calls the list costs more than it saves."
      },
      {
        "q": "Are access lists required?",
        "a": "No. They are optional; type 2 transactions can omit them (empty list)."
      },
      {
        "q": "Do access lists help cross-contract calls?",
        "a": "They can if you know the addresses in advance and the call path touches them cold; measure before using."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-eth-base-fee-increase-12-5-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "How much can Ethereum's base fee change in one block?",
    "shortQ": "EIP-1559 adjusts the base fee each block based on the parent block's gas used versus the target (half the gas limit): if the parent used more than the target the base fee rises, if less it falls, by at most 12.5% per block. So the base fee can rise quickly during congestion and decay back to the floor when idle. Wallets add headroom to maxFeePerGas to cover several blocks of increases.",
    "title": "Ethereum Base Fee: Up to 12.5% Change per Block | AutoCat",
    "desc": "EIP-1559 adjusts the base fee each block based on the parent block's gas used versus the target (half the gas limit): if the parent used more than the target the base fee rises, if less it falls, by…",
    "keywords": "crypto eth base fee increase, ethereum · gas, how much can ethereum's base fee change in one block",
    "lede": "base_fee_next = base_fee × (1 + (gasUsed - target) / target / 8), bounded by a 12.5% increase/decrease per block.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-1559 adjusts the base fee each block based on the parent block's gas used versus the target (half the gas limit): if the parent used more than the target the base fee rises, if less it falls, by at most 12.5% per block."
      },
      {
        "b": "Most common cause.",
        "t": "The base fee is assumed fixed for a transaction; it changes every block."
      },
      {
        "b": "The fix.",
        "t": "Set maxFeePerGas with headroom (for example 2x base fee + tip) for normal reliability."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "base_fee_next = base_fee × (1 + (gasUsed - target) / target / 8), bounded by a 12.5% increase/decrease per block."
        ],
        "code": {
          "lines": [
            "// target = gasLimit / 2 (e.g., 30M of a 60M limit)",
            "// max change per block: +/- 12.5%",
            "// 5 blocks of +12.5% ~ 1.8x"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The base fee is assumed fixed for a transaction; it changes every block.",
          "A transaction with maxFee only slightly above the current base fee gets stuck after one busy block.",
          "The target is computed from gas used in the pending block rather than the parent."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set maxFeePerGas with headroom (for example 2x base fee + tip) for normal reliability.",
          "Watch base fee trends to time larger transactions.",
          "Replace pending transactions after a few blocks if the base fee moved past their cap."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much can Ethereum's base fee change in one block?",
        "a": "EIP-1559 adjusts the base fee each block based on the parent block's gas used versus the target (half the gas limit): if the parent used more than the target the base fee rises, if less it falls, by at most 12.5% per block. So the base fee can rise quickly during congestion and decay back to the floor when idle. Wallets add headroom to maxFeePerGas to cover several blocks of increases."
      },
      {
        "q": "Does the base fee go to validators?",
        "a": "No. The base fee is burned by the protocol; validators receive only the priority fee you attach to the transaction."
      },
      {
        "q": "What is the minimum base fee?",
        "a": "The base fee decays toward a small floor (a few wei) when blocks are empty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      }
    ]
  },
  {
    "slug": "crypto-eth-transaction-stuck-low-gas-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "Why is my Ethereum transaction stuck even with a high gas price?",
    "shortQ": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when included but still mines), its maxFeePerGas is below the current base fee (never eligible), a lower nonce is pending ahead of it, or it was dropped from the mempool. Check the transaction on the explorer and the account's pending nonce; cancel with a same-nonce replacement (fee bump of at least 10%) or send a replacement that fixes the gas limit.",
    "title": "Stuck Ethereum Transaction: Gas Limit, Base Fee and Nonce | AutoCat",
    "desc": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when included but still mines), its maxFeePerGas is below the current…",
    "keywords": "crypto eth transaction stuck low, ethereum · gas, why is my ethereum transaction stuck even with a high gas price",
    "lede": "Nodes order a sender's transactions by nonce and only include transactions whose max fee covers the base fee; a stuck nonce blocks everything after it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when included but still mines), its maxFeePerGas is below the current base fee (never eligible), a lower nonce is pending ahead of it, or it was dropped from the mempool."
      },
      {
        "b": "Most common cause.",
        "t": "Only the gas price is raised; the max fee is still below base fee or the gas limit is too low."
      },
      {
        "b": "The fix.",
        "t": "Read the receipt/explorer status and the pending nonce."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Nodes order a sender's transactions by nonce and only include transactions whose max fee covers the base fee; a stuck nonce blocks everything after it."
        ],
        "code": {
          "lines": [
            "// check pending nonce vs tx nonce",
            "const [pending] = await Promise.all([provider.getTransactionCount(addr, \"pending\")]);",
            "// if maxFeePerGas < baseFee -> wait or replace",
            "// if gasLimit too low -> replace with higher gas limit"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the gas price is raised; the max fee is still below base fee or the gas limit is too low.",
          "A stuck nonce is ignored and newer transactions stay pending behind it.",
          "The transaction was dropped by the node after its block window and the explorer still shows pending."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the receipt/explorer status and the pending nonce.",
          "Replace the stuck nonce with a 10% bump and a correct gas limit.",
          "For low gas limit, cancel and resend with estimateGas plus a margin."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Ethereum transaction stuck even with a high gas price?",
        "a": "A pending Ethereum transaction can be stuck for reasons other than price: its gas limit is too low for execution (it will revert when included but still mines), its maxFeePerGas is below the current base fee (never eligible), a lower nonce is pending ahead of it, or it was dropped from the mempool. Check the transaction on the explorer and the account's pending nonce; cancel with a same-nonce replacement (fee bump of at least 10%) or send a replacement that fixes the gas limit."
      },
      {
        "q": "Will a transaction with a too-low gas limit revert or be included?",
        "a": "It gets included and reverts, paying gas; it becomes stuck only if it cannot be included for fee reasons."
      },
      {
        "q": "How do I unblock all later transactions?",
        "a": "Replace or cancel the lowest stuck nonce; the rest can then be included."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-bundler-rpc-endpoints",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "Which RPC methods does an ERC-4337 bundler expose?",
    "shortQ": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas, eth_getUserOperationByHash, eth_getUserOperationReceipt, eth_supportedEntryPoints and chainId. The bundler simulates the operation, includes it in a bundle transaction to the EntryPoint and returns a userOpHash you can poll for the receipt.",
    "title": "ERC-4337 Bundler RPC: sendUserOperation and the Other Methods | AutoCat",
    "desc": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas, eth_getUserOperationByHash, eth_getUserOperationReceipt,…",
    "keywords": "crypto erc 4337 bundler rpc, ethereum · erc-4337, which rpc methods does an erc-4337 bundler expose",
    "lede": "Bundlers are off-chain actors that collect UserOperations, validate them and pay L1/L2 gas through a bundle transaction to the EntryPoint contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas, eth_getUserOperationByHash, eth_getUserOperationReceipt, eth_supportedEntryPoints and chainId."
      },
      {
        "b": "Most common cause.",
        "t": "The client calls eth_sendTransaction to a bundler and gets method not found."
      },
      {
        "b": "The fix.",
        "t": "Use a 4337 SDK (permissionless.js, viem's bundler client) that targets the bundler's supported EntryPoint."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bundlers are off-chain actors that collect UserOperations, validate them and pay L1/L2 gas through a bundle transaction to the EntryPoint contract."
        ],
        "code": {
          "lines": [
            "eth_sendUserOperation(userOp, entryPoint) -> userOpHash",
            "eth_estimateUserOperationGas(userOp, entryPoint)",
            "eth_getUserOperationReceipt(userOpHash)",
            "eth_getUserOperationByHash(userOpHash)",
            "eth_supportedEntryPoints()"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client calls eth_sendTransaction to a bundler and gets method not found.",
          "The entryPoint address is for a different version than the bundler supports.",
          "The client polls the userOpHash with a normal transaction RPC instead of the 4337 receipt call."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a 4337 SDK (permissionless.js, viem's bundler client) that targets the bundler's supported EntryPoint.",
          "Check eth_supportedEntryPoints before submitting.",
          "Poll eth_getUserOperationReceipt with the returned userOpHash."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which RPC methods does an ERC-4337 bundler expose?",
        "a": "A bundler exposes a small RPC namespace: eth_sendUserOperation (submit a UserOperation for inclusion), eth_estimateUserOperationGas, eth_getUserOperationByHash, eth_getUserOperationReceipt, eth_supportedEntryPoints and chainId. The bundler simulates the operation, includes it in a bundle transaction to the EntryPoint and returns a userOpHash you can poll for the receipt."
      },
      {
        "q": "Is a bundler the same as a paymaster?",
        "a": "No. The bundler submits the bundle to the chain; the paymaster pays gas for the user. Bundlers can sponsor gas only through a paymaster."
      },
      {
        "q": "Do I need an API key for a bundler?",
        "a": "Public bundlers have rate limits; production apps use a provider with an API key."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa24-signature-error.html",
        "t": "How do I fix ERC-4337 AA24 signature error?",
        "d": "AA24 means the account's validateUserOp returned the SIG_VALIDATION_FAILED value, so the signature did not verify for this UserOperation.…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "Why does a paymaster fail with AA31 deposit too low?",
        "d": "AA31 means the paymaster's deposit in the EntryPoint is lower than the required prefund for the UserOperation, so the EntryPoint cannot…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-v0-7-vs-v0-6-useroperation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "What changed between EntryPoint v0.6 and v0.7 UserOperations?",
    "shortQ": "EntryPoint v0.7 uses PackedUserOperation: gas limits are packed into accountGasLimits (verificationGasLimit and callGasLimit), fees into gasFees (maxPriorityFeePerGas and maxFeePerGas), and paymasterAndData carries a fixed-length header with the paymaster address, its verification and postOp gas limits before the paymaster data. v0.6 has these as separate fields and a single verification gas limit for the paymaster. The EntryPoint contract addresses also differ between versions.",
    "title": "ERC-4337 v0.6 vs v0.7: PackedUserOperation and Gas Fields | AutoCat",
    "desc": "EntryPoint v0.7 uses PackedUserOperation: gas limits are packed into accountGasLimits (verificationGasLimit and callGasLimit), fees into gasFees (maxPriorityFeePerGas and maxFeePerGas), and…",
    "keywords": "crypto erc 4337 v0 7, ethereum · erc-4337, what changed between entrypoint v0.6 and v0.7 useroperations",
    "lede": "v0.7 packs fields to reduce calldata gas and splits paymaster gas limits; clients must build the version-specific struct for the EntryPoint they target.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EntryPoint v0.7 uses PackedUserOperation: gas limits are packed into accountGasLimits (verificationGasLimit and callGasLimit), fees into gasFees (maxPriorityFeePerGas and maxFeePerGas), and paymasterAndData carries a fixed-length header with the paymaster address, its verification and postOp gas limits before the paymaster data."
      },
      {
        "b": "Most common cause.",
        "t": "A v0.6 UserOperation is sent to a v0.7 EntryPoint and ABI decoding fails."
      },
      {
        "b": "The fix.",
        "t": "Pick the EntryPoint version your SDK and bundler support and build matching structs."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "v0.7 packs fields to reduce calldata gas and splits paymaster gas limits; clients must build the version-specific struct for the EntryPoint they target."
        ],
        "code": {
          "lines": [
            "// v0.7 PackedUserOperation",
            "sender, nonce, initCode, callData, accountGasLimits (packed 128+128),",
            "preVerificationGas, gasFees (packed 128+128), paymasterAndData, signature",
            "",
            "// v0.6 UserOperation: separate verificationGasLimit, callGasLimit, maxFeePerGas, maxPriorityFeePerGas"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A v0.6 UserOperation is sent to a v0.7 EntryPoint and ABI decoding fails.",
          "The paymasterAndData is built with the v0.6 layout (address + data only) on v0.7, which expects gas limits in its header.",
          "The client reads the wrong EntryPoint address for the version."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pick the EntryPoint version your SDK and bundler support and build matching structs.",
          "Check eth_supportedEntryPoints on the bundler.",
          "When migrating v0.6 to v0.7, update paymasterAndData layout and packed fields."
        ]
      }
    ],
    "faq": [
      {
        "q": "What changed between EntryPoint v0.6 and v0.7 UserOperations?",
        "a": "EntryPoint v0.7 uses PackedUserOperation: gas limits are packed into accountGasLimits (verificationGasLimit and callGasLimit), fees into gasFees (maxPriorityFeePerGas and maxFeePerGas), and paymasterAndData carries a fixed-length header with the paymaster address, its verification and postOp gas limits before the paymaster data. v0.6 has these as separate fields and a single verification gas limit for the paymaster. The EntryPoint contract addresses also differ between versions."
      },
      {
        "q": "Are both EntryPoint versions still in use?",
        "a": "Yes; v0.6 remains deployed for older accounts and v0.7 (and later) for new deployments. Check the chain's supported list."
      },
      {
        "q": "Does v0.7 change signature verification?",
        "a": "The account interface is similar but gas fields are packed; validation return data includes a validation data struct with sig authorizer and time range."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "What do ERC-4337 AA33 and AA34 mean?",
        "d": "AA33 means the paymaster's validatePaymasterUserOp function reverted or ran out of gas during verification. AA34 means the paymaster…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
        "t": "What do ERC-4337 AA40 and AA41 mean?",
        "d": "AA40 means the verification phase used more gas than verificationGasLimit, so the account or paymaster validation ran out of gas. AA41…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-useroperation-fields-explained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "What are the UserOperation fields and what does each control?",
    "shortQ": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what the account should execute), callGasLimit, verificationGasLimit, preVerificationGas, maxFeePerGas, maxPriorityFeePerGas, paymasterAndData (if a paymaster pays) and signature. The account's validation uses the gas limits; the bundler uses preVerificationGas to cover calldata and overhead.",
    "title": "ERC-4337 UserOperation Fields: sender, callData, Gas Limits | AutoCat",
    "desc": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what the account should execute), callGasLimit,…",
    "keywords": "crypto erc 4337 useroperation fields, ethereum · erc-4337, what are the useroperation fields and what does each control",
    "lede": "The EntryPoint calls the account to validate the operation, optionally a paymaster, then executes callData within the declared gas limits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what the account should execute), callGasLimit, verificationGasLimit, preVerificationGas, maxFeePerGas, maxPriorityFeePerGas, paymasterAndData (if a paymaster pays) and signature."
      },
      {
        "b": "Most common cause.",
        "t": "callData is set to a raw ETH transfer instead of the account's execute function encoding."
      },
      {
        "b": "The fix.",
        "t": "Encode callData with the account's execute interface (for example execute(to, value, data) or executeBatch)."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The EntryPoint calls the account to validate the operation, optionally a paymaster, then executes callData within the declared gas limits."
        ],
        "code": {
          "lines": [
            "sender, nonce,",
            "initCode (v0.6) / factory + factoryData (v0.7)",
            "callData,",
            "callGasLimit, verificationGasLimit, preVerificationGas,",
            "maxFeePerGas, maxPriorityFeePerGas,",
            "paymasterAndData, signature"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "callData is set to a raw ETH transfer instead of the account's execute function encoding.",
          "verificationGasLimit is too low for the account's signature validation and AA23/AA40 fails.",
          "preVerificationGas is set to zero and the bundler rejects the operation as unprofitable."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Encode callData with the account's execute interface (for example execute(to, value, data) or executeBatch).",
          "Estimate gas fields with eth_estimateUserOperationGas.",
          "Let the SDK fill preVerificationGas based on the operation size."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the UserOperation fields and what does each control?",
        "a": "A UserOperation has sender (the smart account), nonce, initCode/factoryData (how to deploy the account if not yet deployed), callData (what the account should execute), callGasLimit, verificationGasLimit, preVerificationGas, maxFeePerGas, maxPriorityFeePerGas, paymasterAndData (if a paymaster pays) and signature. The account's validation uses the gas limits; the bundler uses preVerificationGas to cover calldata and overhead."
      },
      {
        "q": "Who signs the UserOperation?",
        "a": "The account owner: an EOA key, a passkey or another signer depending on the account's signature validation."
      },
      {
        "q": "Is the UserOperation a transaction?",
        "a": "No. It is an off-chain struct submitted to a bundler, which wraps it in a real transaction to the EntryPoint."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa94-aa95-gas-overflow.html",
        "t": "What do ERC-4337 AA94 and AA95 mean?",
        "d": "AA94 and AA95 are gas value overflow errors from the EntryPoint's validation of UserOperation gas and fee fields. They appear when gas…"
      },
      {
        "h": "/qa/crypto-agent-ai-agent-gas-sponsorship.html",
        "t": "How can an AI agent pay gas without holding the native token?",
        "d": "An AI agent can pay gas without holding the native token through a paymaster or a gas sponsorship service. With account abstraction…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-account-factory-salt-create2",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "How does an ERC-4337 account factory use a salt to set the account address?",
    "shortQ": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a hash of the owner's public key or initializer data) and the init code hash. The address exists before deployment (counterfactual): a UserOperation can include the factory and factoryData to deploy the account in its first validation. The same owner with the same factory and salt always gets the same address.",
    "title": "ERC-4337 Account Factory: Salt and Counterfactual Address | AutoCat",
    "desc": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a hash of the owner's public key or initializer data) and the…",
    "keywords": "crypto erc 4337 account factory, ethereum · erc-4337, how does an erc-4337 account factory use a salt to set the account address",
    "lede": "CREATE2 address determinism lets a not-yet-deployed account receive funds and sign operations; the EntryPoint deploys it via initCode/factoryData during the first user operation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a hash of the owner's public key or initializer data) and the init code hash."
      },
      {
        "b": "Most common cause.",
        "t": "The account is expected at an address computed before the factory was chosen; different factory gives a different address."
      },
      {
        "b": "The fix.",
        "t": "Compute the address with the factory and salt you will actually use; store the inputs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CREATE2 address determinism lets a not-yet-deployed account receive funds and sign operations; the EntryPoint deploys it via initCode/factoryData during the first user operation."
        ],
        "code": {
          "lines": [
            "account = CREATE2(factory, salt, keccak256(initCode))",
            "// salt often = keccak256(abi.encode(owner) or initializerData)",
            "",
            "// first userOp includes factory + factoryData -> deploy"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The account is expected at an address computed before the factory was chosen; different factory gives a different address.",
          "The salt is not deterministic (random) so funds sent to a predicted address are not controllable.",
          "factoryData is omitted and the account is not deployed, so the operation fails."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the address with the factory and salt you will actually use; store the inputs.",
          "Fund the account after the address is fixed and verify it on the explorer.",
          "Use the SDK's getAccountAddress helper for the account implementation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an ERC-4337 account factory use a salt to set the account address?",
        "a": "Smart accounts are deployed by a factory contract using CREATE2, so the account address depends on the factory address, the salt (usually a hash of the owner's public key or initializer data) and the init code hash. The address exists before deployment (counterfactual): a UserOperation can include the factory and factoryData to deploy the account in its first validation. The same owner with the same factory and salt always gets the same address."
      },
      {
        "q": "Can funds be sent to an undeployed smart account?",
        "a": "Yes, the address is deterministic; once the account is deployed at that address with the same salt it controls the funds."
      },
      {
        "q": "What if I deploy with a different salt later?",
        "a": "You get a different address; funds sent to the first address stay there unless someone can deploy it with those inputs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "What do ERC-4337 AA33 and AA34 mean?",
        "d": "AA33 means the paymaster's validatePaymasterUserOp function reverted or ran out of gas during verification. AA34 means the paymaster…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa22-expired-not-due.html",
        "t": "What does ERC-4337 AA22 expired or not due mean?",
        "d": "AA22 means the UserOperation's time-range validity failed: validAfter is still in the future or validUntil is in the past relative to the…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-paymaster-erc20-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
    "shortQ": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside postOp after the operation: it transfers tokens from the user to the paymaster at a rate the paymaster sets (plus a margin), or uses a token-specific exchange rate oracle. The UserOperation's paymasterAndData includes the paymaster address and its data, and validation checks the user's token allowance/balance.",
    "title": "ERC-4337 ERC-20 Paymaster: postOp and Token Fee Settlement | AutoCat",
    "desc": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside postOp after the operation: it transfers tokens from the…",
    "keywords": "crypto erc 4337 paymaster erc20, ethereum · erc-4337, how does an erc-4337 paymaster accept fees in an erc-20 token",
    "lede": "The EntryPoint calls validatePaymasterUserOp before execution and postOp after; the paymaster's deposit covers gas, and postOp collects the ERC-20 fee from the account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside postOp after the operation: it transfers tokens from the user to the paymaster at a rate the paymaster sets (plus a margin), or uses a token-specific exchange rate oracle."
      },
      {
        "b": "Most common cause.",
        "t": "The user has not approved the paymaster for the token and validation fails (AA3x)."
      },
      {
        "b": "The fix.",
        "t": "Approve the paymaster to spend the fee token (or use an account that supports approve inside validation)."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The EntryPoint calls validatePaymasterUserOp before execution and postOp after; the paymaster's deposit covers gas, and postOp collects the ERC-20 fee from the account."
        ],
        "code": {
          "lines": [
            "// paymaster validates: user has enough token/allowance",
            "// EntryPoint deducts gas from paymaster deposit",
            "// postOp: paymaster pulls token fee from user account",
            "",
            "// paymasterAndData = paymaster || data (v0.7 adds gas limits header)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user has not approved the paymaster for the token and validation fails (AA3x).",
          "The token price changed and the paymaster's fee is charged at a stale rate.",
          "The paymaster's EntryPoint deposit runs low (AA31)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve the paymaster to spend the fee token (or use an account that supports approve inside validation).",
          "Check the paymaster's rate and the token before signing.",
          "Monitor the paymaster deposit and the postOp gas limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an ERC-4337 paymaster accept fees in an ERC-20 token?",
        "a": "A token paymaster pays the EntryPoint in ETH for the user operation (from its deposit) and charges the user in an ERC-20, typically inside postOp after the operation: it transfers tokens from the user to the paymaster at a rate the paymaster sets (plus a margin), or uses a token-specific exchange rate oracle. The UserOperation's paymasterAndData includes the paymaster address and its data, and validation checks the user's token allowance/balance."
      },
      {
        "q": "Does the paymaster need tokens to pay gas?",
        "a": "No. It needs ETH in its EntryPoint deposit for gas; it receives the ERC-20 from the user as its fee."
      },
      {
        "q": "Is ERC-20 gas payment cheaper than ETH gas?",
        "a": "It is often priced with a spread over the ETH gas cost; compare with paying in ETH before using it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa10-sender-already-constructed.html",
        "t": "What does ERC-4337 error AA10 sender already constructed mean?",
        "d": "AA10 means the UserOperation supplied initCode for a sender contract that already has code deployed. The EntryPoint only calls the factory…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "What do ERC-4337 AA33 and AA34 mean?",
        "d": "AA33 means the paymaster's validatePaymasterUserOp function reverted or ran out of gas during verification. AA34 means the paymaster…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-signature-aggregator",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "What is a signature aggregator in ERC-4337?",
    "shortQ": "In ERC-4337 an account's validateUserOp can return a signature authorizer pointing to an aggregator contract. The bundler then collects multiple UserOperations validated by that aggregator and submits them with an aggregated signature; the EntryPoint calls the aggregator's validateSignatures, which verifies that all operations in the batch are signed by the right account signers. It is used for schemes like BLS or passkey batch verification where verifying N signatures individually is expensive.",
    "title": "ERC-4337 Signature Aggregator: Combining Account Signatures | AutoCat",
    "desc": "In ERC-4337 an account's validateUserOp can return a signature authorizer pointing to an aggregator contract.",
    "keywords": "crypto erc 4337 signature aggregator, ethereum · erc-4337, what is a signature aggregator in erc-4337",
    "lede": "The account's validation returns an aggregator address plus a time range; the bundler groups operations by aggregator and verifies the combined signature once.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In ERC-4337 an account's validateUserOp can return a signature authorizer pointing to an aggregator contract."
      },
      {
        "b": "Most common cause.",
        "t": "A normal account returns an aggregator by mistake and the bundler cannot group it."
      },
      {
        "b": "The fix.",
        "t": "Use an aggregator only with accounts designed for it and a bundler that supports aggregated operations."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The account's validation returns an aggregator address plus a time range; the bundler groups operations by aggregator and verifies the combined signature once."
        ],
        "code": {
          "lines": [
            "// validateUserOp returns validationData",
            "// sigAuthorizer = aggregator address (or 0 for the account itself)",
            "// EntryPoint.handleAggregatedOps(...) calls aggregator.validateSignatures(userOps) "
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A normal account returns an aggregator by mistake and the bundler cannot group it.",
          "The time range in validation data is expired and the operation is rejected.",
          "The aggregator's verification of the batch is treated as per-account signature checks."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use an aggregator only with accounts designed for it and a bundler that supports aggregated operations.",
          "Set the valid time range properly in the validation return data.",
          "Test aggregated operations on a testnet bundler."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a signature aggregator in ERC-4337?",
        "a": "In ERC-4337 an account's validateUserOp can return a signature authorizer pointing to an aggregator contract. The bundler then collects multiple UserOperations validated by that aggregator and submits them with an aggregated signature; the EntryPoint calls the aggregator's validateSignatures, which verifies that all operations in the batch are signed by the right account signers. It is used for schemes like BLS or passkey batch verification where verifying N signatures individually is expensive."
      },
      {
        "q": "Do most smart accounts use an aggregator?",
        "a": "No. Most return the zero aggregator (their own validation), and the bundler verifies each signature separately."
      },
      {
        "q": "Which signature schemes use aggregators?",
        "a": "Schemes where batch verification matters, such as BLS signatures or large passkey batches."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-agent-ai-agent-gas-sponsorship.html",
        "t": "How can an AI agent pay gas without holding the native token?",
        "d": "An AI agent can pay gas without holding the native token through a paymaster or a gas sponsorship service. With account abstraction…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "Why does ERC-4337 return AA51 prefund below actual gas cost?",
        "d": "AA51 means that at settlement the UserOperation's actual gas cost was higher than the prefund collected from the sender or paymaster…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-bundler-validation-rules-7562",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "What are the ERC-7562 bundler validation rules?",
    "shortQ": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or timestamp beyond allowed fields, no reading of storage unrelated to the sender's own accounts, no banned opcodes such as ORIGIN, GASPRICE or COINBASE, no external calls outside the allowed set. Bundlers enforce these rules to prevent operations from reading mempool state or blocking inclusion; violating operations are rejected or treated as rejected.",
    "title": "ERC-7562 Bundler Validation Rules: Banned Opcodes | AutoCat",
    "desc": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or timestamp beyond allowed fields, no reading of storage unrelated to…",
    "keywords": "crypto erc 4337 bundler validation, ethereum · erc-4337, what are the erc-7562 bundler validation rules",
    "lede": "Validation must only depend on the account's own state and the operation, so bundlers can simulate many operations without interference and prevent DoS.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or timestamp beyond allowed fields, no reading of storage unrelated to the sender's own accounts, no banned opcodes such as ORIGIN, GASPRICE or COINBASE, no external calls outside the allowed set."
      },
      {
        "b": "Most common cause.",
        "t": "Validation reads block.timestamp to implement a time limit and the bundler rejects the op."
      },
      {
        "b": "The fix.",
        "t": "Keep validation logic self-contained in the account's own storage; do time checks in execution."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Validation must only depend on the account's own state and the operation, so bundlers can simulate many operations without interference and prevent DoS."
        ],
        "code": {
          "lines": [
            "// during validation, banned/restricted:",
            "blockhash, coinbase, timestamp, origin, gasprice,",
            "state access to accounts unrelated to the sender",
            "external calls to untrusted contracts",
            "",
            "// allowed: account's own storage, sender/entrypoint, allowed paymasters"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Validation reads block.timestamp to implement a time limit and the bundler rejects the op.",
          "The account checks a global price oracle in validation and unrelated state access violates the rules.",
          "A paymaster calls an external contract during validation without the allowed pattern."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep validation logic self-contained in the account's own storage; do time checks in execution.",
          "Follow ERC-7562 allowed/banned lists when designing validation.",
          "Use simulation tools (bundler debug endpoints) to see why an operation is rejected."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the ERC-7562 bundler validation rules?",
        "a": "ERC-7562 defines what an account or paymaster may do during validation (validateUserOp): no access to block data like blockhash or timestamp beyond allowed fields, no reading of storage unrelated to the sender's own accounts, no banned opcodes such as ORIGIN, GASPRICE or COINBASE, no external calls outside the allowed set. Bundlers enforce these rules to prevent operations from reading mempool state or blocking inclusion; violating operations are rejected or treated as rejected."
      },
      {
        "q": "Why ban block.timestamp in validation?",
        "a": "Reading it makes validation results depend on the block, so the operation could behave differently when bundled."
      },
      {
        "q": "Does this apply to execution?",
        "a": "No. callData execution after validation is unrestricted (within gas) — the rules constrain validation only."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
        "t": "What do ERC-4337 errors AA13 and AA14 mean?",
        "d": "AA13 means the EntryPoint called the factory in initCode and the call failed, reverted or ran out of gas, so the sender account was not…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "What do ERC-4337 AA33 and AA34 mean?",
        "d": "AA33 means the paymaster's validatePaymasterUserOp function reverted or ran out of gas during verification. AA34 means the paymaster…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-nonce-key-2d",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "How does the 2D nonce work in EntryPoint v0.7?",
    "shortQ": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an independent nonce sequence for the account, so an account can have parallel lanes (for example one key per session) that do not block each other. EntryPoint.getNonce(sender, key) returns the next nonce for a key, and validation rejects a wrong sequence (AA25).",
    "title": "ERC-4337 2D Nonce: Key and Sequence in One 256-bit Value | AutoCat",
    "desc": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq).",
    "keywords": "crypto erc 4337 nonce key, ethereum · erc-4337, how does the 2d nonce work in entrypoint v0.7",
    "lede": "The EntryPoint tracks a sequence per (account, key) instead of a single counter, letting multiple pending operations coexist if they use different keys.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq)."
      },
      {
        "b": "Most common cause.",
        "t": "The nonce is incremented by adding 1 and it spills into the sequence only (fine), but changing the key requires shifting."
      },
      {
        "b": "The fix.",
        "t": "Use EntryPoint.getNonce(sender, key) to obtain the nonce for the lane you want."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The EntryPoint tracks a sequence per (account, key) instead of a single counter, letting multiple pending operations coexist if they use different keys."
        ],
        "code": {
          "lines": [
            "nonce = (key << 64) | sequence",
            "getNonce(sender, key) -> next nonce",
            "// v0.7 EntryPoint tracks nonce sequence per sender+key",
            "",
            "// key 0: default sequence"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The nonce is incremented by adding 1 and it spills into the sequence only (fine), but changing the key requires shifting.",
          "The client uses the same key for all operations and they serialize as before.",
          "The nonce is built as key + sequence instead of key shifted."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use EntryPoint.getNonce(sender, key) to obtain the nonce for the lane you want.",
          "Assign a distinct key per independent flow (session, relayer).",
          "Let the SDK encode the 2D nonce helper."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the 2D nonce work in EntryPoint v0.7?",
        "a": "In EntryPoint v0.7 the nonce is a 256-bit value split into a 192-bit key and a 64-bit sequence (nonce = key << 64 | seq). Each key is an independent nonce sequence for the account, so an account can have parallel lanes (for example one key per session) that do not block each other. EntryPoint.getNonce(sender, key) returns the next nonce for a key, and validation rejects a wrong sequence (AA25)."
      },
      {
        "q": "Does v0.6 have 2D nonces?",
        "a": "No. v0.6 uses a single sequence per account; 2D nonce keys were introduced with v0.7."
      },
      {
        "q": "Can an operation with a later sequence be included before an earlier one?",
        "a": "Within the same key, no; different keys are independent lanes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa25-invalid-account-nonce.html",
        "t": "What does ERC-4337 AA25 invalid account nonce mean?",
        "d": "AA25 means the UserOperation's nonce does not equal the EntryPoint's current nonce for that sender and nonce key. ERC-4337 nonces are…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa22-expired-not-due.html",
        "t": "What does ERC-4337 AA22 expired or not due mean?",
        "d": "AA22 means the UserOperation's time-range validity failed: validAfter is still in the future or validUntil is in the past relative to the…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-prefund-missingaccountfunds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "What is missingAccountFunds in ERC-4337 validation?",
    "shortQ": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost: missingAccountFunds = maxFeePerGas × (verificationGasLimit + callGasLimit + preVerificationGas) minus the account's deposit. The account must send that amount to the EntryPoint (or have a deposit cover it) inside validateUserOp, otherwise the operation fails with AA21 (didn't pay prefund).",
    "title": "ERC-4337 missingAccountFunds: Prefunding the EntryPoint | AutoCat",
    "desc": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost: missingAccountFunds = maxFeePerGas × (verificationGasLimit +…",
    "keywords": "crypto erc 4337 prefund missingaccountfunds, ethereum · erc-4337, what is missingaccountfunds in erc-4337 validation",
    "lede": "The EntryPoint requires the gas to be secured before execution; the account's validation function receives missingAccountFunds and must transfer it, possibly via its own deposit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost: missingAccountFunds = maxFeePerGas × (verificationGasLimit + callGasLimit + preVerificationGas) minus the account's deposit."
      },
      {
        "b": "Most common cause.",
        "t": "The account returns success without sending missingAccountFunds and the EntryPoint reverts with AA21."
      },
      {
        "b": "The fix.",
        "t": "In validateUserOp, if missingAccountFunds > 0, transfer it to the EntryPoint (msg.sender)."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "The EntryPoint requires the gas to be secured before execution; the account's validation function receives missingAccountFunds and must transfer it, possibly via its own deposit."
        ],
        "code": {
          "lines": [
            "// validateUserOp(userOp, userOpHash, missingAccountFunds)",
            "if (missingAccountFunds > 0) {",
            "  payable(msg.sender).call{value: missingAccountFunds}(\"\");",
            "}",
            "// EntryPoint msg.sender is the EntryPoint address"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account returns success without sending missingAccountFunds and the EntryPoint reverts with AA21.",
          "The account sends the funds to the wrong address (not msg.sender / EntryPoint).",
          "The account has a deposit in the EntryPoint but doesn't use it correctly."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "In validateUserOp, if missingAccountFunds > 0, transfer it to the EntryPoint (msg.sender).",
          "Or keep an EntryPoint deposit: EntryPoint.depositTo(account) and use addDeposit.",
          "Estimate gas limits accurately so the prefund isn't larger than the account's balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is missingAccountFunds in ERC-4337 validation?",
        "a": "During validateUserOp the EntryPoint tells the account how much ETH it still needs to prepay for the operation's maximum gas cost: missingAccountFunds = maxFeePerGas × (verificationGasLimit + callGasLimit + preVerificationGas) minus the account's deposit. The account must send that amount to the EntryPoint (or have a deposit cover it) inside validateUserOp, otherwise the operation fails with AA21 (didn't pay prefund)."
      },
      {
        "q": "Does the account need ETH for gas?",
        "a": "A paymaster can cover missingAccountFunds via paymasterAndData; otherwise the account needs ETH or an EntryPoint deposit."
      },
      {
        "q": "Is the prefund refunded?",
        "a": "Unused gas is refunded to the account's EntryPoint deposit after execution, and the account can withdraw it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-base-smart-wallet-gas-sponsorship.html",
        "t": "Why did gas sponsorship fail on my Base smart wallet, and when do I need ETH?",
        "d": "A Base smart wallet (ERC-4337) can have its gas paid by an app's paymaster, but only when the app enables the paymaster capability for that…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "Why does ERC-4337 return AA51 prefund below actual gas cost?",
        "d": "AA51 means that at settlement the UserOperation's actual gas cost was higher than the prefund collected from the sender or paymaster…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-simulate-validation-vs-simulatehandleop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "How do I simulate a UserOperation validation before sending it?",
    "shortQ": "Bundlers simulate a UserOperation before including it: in v0.6 EntryPoint, simulateValidation(op) reverts with the validation result (returnData), while v0.7 replaces it with simulateHandleOp(op, target, targetCallData) which executes the operation in a simulation context and returns the result. Most developers use eth_estimateUserOperationGas or the SDK's simulate helper, which checks validateUserOp and paymaster validation without sending anything.",
    "title": "Simulating ERC-4337 UserOps: simulateHandleOp | AutoCat",
    "desc": "Bundlers simulate a UserOperation before including it: in v0.6 EntryPoint, simulateValidation(op) reverts with the validation result (returnData), while v0.7 replaces it with simulateHandleOp(op,…",
    "keywords": "crypto erc 4337 simulate validation, ethereum · erc-4337, how do i simulate a useroperation validation before sending it",
    "lede": "Validation must run without side effects; the EntryPoint simulation entry points call validateUserOp and the paymaster's validation and revert or return the result for inspection.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bundlers simulate a UserOperation before including it: in v0.6 EntryPoint, simulateValidation(op) reverts with the validation result (returnData), while v0.7 replaces it with simulateHandleOp(op, target, targetCallData) which executes the operation in a simulation context and returns the result."
      },
      {
        "b": "Most common cause.",
        "t": "simulateValidation is called on a v0.7 EntryPoint and the function does not exist."
      },
      {
        "b": "The fix.",
        "t": "Match the simulation function to the EntryPoint version."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Validation must run without side effects; the EntryPoint simulation entry points call validateUserOp and the paymaster's validation and revert or return the result for inspection."
        ],
        "code": {
          "lines": [
            "// v0.6: EntryPoint.simulateValidation(userOp) reverts with returnData",
            "// v0.7: EntryPoint.simulateHandleOp(userOp, target, targetCallData)",
            "",
            "// bundler RPC: eth_estimateUserOperationGas, eth_simulate... depending on bundler"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "simulateValidation is called on a v0.7 EntryPoint and the function does not exist.",
          "The simulation is done with a from address that is not the account's expected sender.",
          "A validation failure is read from a revert reason without decoding the encoded return data."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Match the simulation function to the EntryPoint version.",
          "Use eth_estimateUserOperationGas or the SDK's simulation helper.",
          "Decode revert data with the EntryPoint ABI to read the validation code (AAxx)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I simulate a UserOperation validation before sending it?",
        "a": "Bundlers simulate a UserOperation before including it: in v0.6 EntryPoint, simulateValidation(op) reverts with the validation result (returnData), while v0.7 replaces it with simulateHandleOp(op, target, targetCallData) which executes the operation in a simulation context and returns the result. Most developers use eth_estimateUserOperationGas or the SDK's simulate helper, which checks validateUserOp and paymaster validation without sending anything."
      },
      {
        "q": "Does simulation cost gas?",
        "a": "No on-chain gas; it is a free eth_call to the EntryPoint or bundler endpoint."
      },
      {
        "q": "Why does simulation pass but the real operation fail?",
        "a": "State can change between simulation and inclusion; or the bundler's own validation rules differ from a raw eth_call."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
        "t": "What do ERC-4337 errors AA13 and AA14 mean?",
        "d": "AA13 means the EntryPoint called the factory in initCode and the call failed, reverted or ran out of gas, so the sender account was not…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa22-expired-not-due.html",
        "t": "What does ERC-4337 AA22 expired or not due mean?",
        "d": "AA22 means the UserOperation's time-range validity failed: validAfter is still in the future or validUntil is in the past relative to the…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-entrypoint-deposit-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "How do I deposit to or withdraw from an ERC-4337 EntryPoint?",
    "shortQ": "An account or paymaster can hold a deposit in the EntryPoint to pay for gas: call EntryPoint.depositTo(address account) with ETH to add to that account's deposit, check it with balanceOf(account), and retrieve it with withdrawTo(withdrawAddress, amount) signed by the depositor. Paymasters typically keep a deposit so their operations don't need ETH transfers, and accounts can rely on it instead of missingAccountFunds.",
    "title": "EntryPoint Deposit: depositTo, balanceOf and withdrawTo | AutoCat",
    "desc": "An account or paymaster can hold a deposit in the EntryPoint to pay for gas: call EntryPoint.depositTo(address account) with ETH to add to that account's deposit, check it with balanceOf(account),…",
    "keywords": "crypto erc 4337 entrypoint deposit, ethereum · erc-4337, how do i deposit to or withdraw from an erc-4337 entrypoint",
    "lede": "Deposits are held inside the EntryPoint contract and are used before requiring the account to send ETH during validation; withdrawTo sends ETH back.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An account or paymaster can hold a deposit in the EntryPoint to pay for gas: call EntryPoint.depositTo(address account) with ETH to add to that account's deposit, check it with balanceOf(account), and retrieve it with withdrawTo(withdrawAddress, amount) signed by the depositor."
      },
      {
        "b": "Most common cause.",
        "t": "ETH is sent to the EntryPoint with a plain transfer instead of depositTo and is credited to the sender's own deposit."
      },
      {
        "b": "The fix.",
        "t": "Use depositTo(account) to credit the right account."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Deposits are held inside the EntryPoint contract and are used before requiring the account to send ETH during validation; withdrawTo sends ETH back."
        ],
        "code": {
          "lines": [
            "entryPoint.depositTo{value: 1 ether}(account)",
            "entryPoint.balanceOf(account)",
            "entryPoint.withdrawTo(payable(dest), amount)",
            "// deposit is per account inside the EntryPoint"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "ETH is sent to the EntryPoint with a plain transfer instead of depositTo and is credited to the sender's own deposit.",
          "withdrawTo is called by a different address than the depositor.",
          "Paymaster deposit is not monitored and runs dry."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use depositTo(account) to credit the right account.",
          "Keep a buffer of a few days of gas for paymasters.",
          "Withdraw only with the depositing account's signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit to or withdraw from an ERC-4337 EntryPoint?",
        "a": "An account or paymaster can hold a deposit in the EntryPoint to pay for gas: call EntryPoint.depositTo(address account) with ETH to add to that account's deposit, check it with balanceOf(account), and retrieve it with withdrawTo(withdrawAddress, amount) signed by the depositor. Paymasters typically keep a deposit so their operations don't need ETH transfers, and accounts can rely on it instead of missingAccountFunds."
      },
      {
        "q": "Can someone withdraw my deposit?",
        "a": "No. Only the account that owns the deposit can call withdrawTo for it."
      },
      {
        "q": "Is the deposit the same as sending ETH to the account?",
        "a": "No. It is held by the EntryPoint and used for gas, not part of the account's balance in its own contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "Why does a paymaster fail with AA31 deposit too low?",
        "d": "AA31 means the paymaster's deposit in the EntryPoint is lower than the required prefund for the UserOperation, so the EntryPoint cannot…"
      },
      {
        "h": "/qa/crypto-base-smart-wallet-gas-sponsorship.html",
        "t": "Why did gas sponsorship fail on my Base smart wallet, and when do I need ETH?",
        "d": "A Base smart wallet (ERC-4337) can have its gas paid by an app's paymaster, but only when the app enables the paymaster capability for that…"
      }
    ]
  },
  {
    "slug": "crypto-erc-4337-aa32-paymaster-expired",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · ERC-4337",
    "question": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
    "shortQ": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block: validAfter is in the future or validUntil has passed. Paymasters return this range to limit when their sponsorship applies (for example a session valid for an hour). The fix is on the client time or paymaster policy: wait until validAfter, or use a paymaster whose window covers the current block.",
    "title": "ERC-4337 AA32: Paymaster validAfter and validUntil Time Range | AutoCat",
    "desc": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block: validAfter is in the future or validUntil has passed.",
    "keywords": "crypto erc 4337 aa32 paymaster, ethereum · erc-4337, why do i get erc-4337 error aa32 paymaster expired or not due",
    "lede": "validatePaymasterUserOp returns validationData packed with validAfter and validUntil timestamps; the EntryPoint compares them with block.timestamp.",
    "short": [
      {
        "b": "The short answer.",
        "t": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block: validAfter is in the future or validUntil has passed."
      },
      {
        "b": "Most common cause.",
        "t": "The paymaster's sponsorship window expired and the client keeps retrying."
      },
      {
        "b": "The fix.",
        "t": "Check the paymaster policy's time window and retry inside it."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "validatePaymasterUserOp returns validationData packed with validAfter and validUntil timestamps; the EntryPoint compares them with block.timestamp."
        ],
        "code": {
          "lines": [
            "// validationData layout: sigAuthorizer (20 bytes) | validUntil (6 bytes) | validAfter (6 bytes)",
            "// AA32 -> block.timestamp < validAfter or > validUntil",
            "",
            "// check: time window from the paymaster policy"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The paymaster's sponsorship window expired and the client keeps retrying.",
          "The validAfter is set in the future because the policy uses a different time source/timezone.",
          "The paymaster data encodes the wrong policy id."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the paymaster policy's time window and retry inside it.",
          "Ask the paymaster for a fresh signature/validity if it signs the data.",
          "Ensure block timestamps on the chain you use (L2) are compared, not local time."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get ERC-4337 error AA32 paymaster expired or not due?",
        "a": "AA32 (paymaster expired or not due) means the paymaster's validation returned a time range that does not include the current block: validAfter is in the future or validUntil has passed. Paymasters return this range to limit when their sponsorship applies (for example a session valid for an hour). The fix is on the client time or paymaster policy: wait until validAfter, or use a paymaster whose window covers the current block."
      },
      {
        "q": "Who sets validAfter and validUntil?",
        "a": "The paymaster's validation logic does; the range can be part of its signed data or policy."
      },
      {
        "q": "Is AA32 a paymaster failure?",
        "a": "Not a revert; the paymaster declined for the current time window, so the operation is invalid at this block."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa94-aa95-gas-overflow.html",
        "t": "What do ERC-4337 AA94 and AA95 mean?",
        "d": "AA94 and AA95 are gas value overflow errors from the EntryPoint's validation of UserOperation gas and fee fields. They appear when gas…"
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa25-invalid-account-nonce.html",
        "t": "What does ERC-4337 AA25 invalid account nonce mean?",
        "d": "AA25 means the UserOperation's nonce does not equal the EntryPoint's current nonce for that sender and nonce key. ERC-4337 nonces are…"
      }
    ]
  },
  {
    "slug": "crypto-eth-block-gas-limit-target-30m",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "What is the block gas limit and the EIP-1559 target on Ethereum?",
    "shortQ": "Ethereum's block gas limit is set by validators and is currently around 60 million gas, with an EIP-1559 target of half the limit (about 30 million). Blocks can use up to the limit, but the base fee rises when they use more than the target and falls when they use less. A single transaction must fit within the block gas limit; a transaction with gasLimit above the block limit is rejected by nodes.",
    "title": "Ethereum Block Gas Limit and Target: 60M Limit, 30M Target | AutoCat",
    "desc": "Ethereum's block gas limit is set by validators and is currently around 60 million gas, with an EIP-1559 target of half the limit (about 30 million).",
    "keywords": "crypto eth block gas limit, ethereum · gas, what is the block gas limit and the eip-1559 target on ethereum",
    "lede": "EIP-1559: target = gasLimit / 2; fee adjustment is based on the parent block's gas used vs target; block gas limit can be changed by validator voting within bounds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ethereum's block gas limit is set by validators and is currently around 60 million gas, with an EIP-1559 target of half the limit (about 30 million)."
      },
      {
        "b": "Most common cause.",
        "t": "The gas limit is assumed fixed at 30M; validators have raised it in steps."
      },
      {
        "b": "The fix.",
        "t": "Read the latest block's gasLimit and gasUsed for current conditions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EIP-1559: target = gasLimit / 2; fee adjustment is based on the parent block's gas used vs target; block gas limit can be changed by validator voting within bounds."
        ],
        "code": {
          "lines": [
            "// block gas limit ~ 60,000,000 (validator-set)",
            "// target = limit / 2 ~ 30,000,000",
            "// tx gasLimit > block gas limit -> rejected",
            "",
            "// base fee rises if parent gasUsed > target"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The gas limit is assumed fixed at 30M; validators have raised it in steps.",
          "A transaction gas limit is set above the block limit and is rejected.",
          "Gas used versus target is confused with block fullness."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the latest block's gasLimit and gasUsed for current conditions.",
          "Keep transaction gas limits well below the block limit.",
          "Expect rising base fees when blocks are above target."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the block gas limit and the EIP-1559 target on Ethereum?",
        "a": "Ethereum's block gas limit is set by validators and is currently around 60 million gas, with an EIP-1559 target of half the limit (about 30 million). Blocks can use up to the limit, but the base fee rises when they use more than the target and falls when they use less. A single transaction must fit within the block gas limit; a transaction with gasLimit above the block limit is rejected by nodes."
      },
      {
        "q": "Can a transaction use more than the target?",
        "a": "Yes, one transaction can use up to the block gas limit; the target only drives the base fee."
      },
      {
        "q": "Who sets the block gas limit?",
        "a": "Validators vote on the block gas limit over blocks, within protocol bounds; the current value is visible in every block header."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      }
    ]
  },
  {
    "slug": "crypto-eth-gas-estimate-add-margin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "Should I add a margin to estimateGas before setting the gas limit?",
    "shortQ": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage changes that can cost more in the real block. Adding a margin of about 20-50% (or at least using estimateGas with the wallet's default buffer) avoids out-of-gas reverts when a storage slot is cold or a state branch changes, while excess gas is refunded within the limit. Do not set the limit to the estimate exactly.",
    "title": "Ethereum Gas Limit: estimateGas Plus a Safety Margin | AutoCat",
    "desc": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage changes that can cost more in the real block.",
    "keywords": "crypto eth gas estimate add, ethereum · gas, should i add a margin to estimategas before setting the gas limit",
    "lede": "The gas limit is a cap; you pay for gas used, not gas limit (the limit only matters for out-of-gas and block inclusion).",
    "short": [
      {
        "b": "The short answer.",
        "t": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage changes that can cost more in the real block."
      },
      {
        "b": "Most common cause.",
        "t": "The gas limit is set to the estimate and a cold slot makes the transaction revert out of gas."
      },
      {
        "b": "The fix.",
        "t": "Add a 20-50% margin to estimateGas, or use the wallet's suggested gas limit."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "The gas limit is a cap; you pay for gas used, not gas limit (the limit only matters for out-of-gas and block inclusion)."
        ],
        "code": {
          "lines": [
            "const est = await provider.estimateGas({...});",
            "const gasLimit = est * 120n / 100n;",
            "// excess gas is not charged; only gasUsed is",
            ""
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The gas limit is set to the estimate and a cold slot makes the transaction revert out of gas.",
          "A huge gas limit is set (above block limit) and the transaction is rejected.",
          "The estimate is taken from an eth_call that succeeded under different state."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add a 20-50% margin to estimateGas, or use the wallet's suggested gas limit.",
          "Simulate with the latest block and sufficient balance.",
          "For token approvals and swaps, the wallet's estimate is usually reliable; add margin for new contracts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I add a margin to estimateGas before setting the gas limit?",
        "a": "estimateGas simulates the call and returns the gas it would use; a transaction's gas limit must cover the full execution including storage changes that can cost more in the real block. Adding a margin of about 20-50% (or at least using estimateGas with the wallet's default buffer) avoids out-of-gas reverts when a storage slot is cold or a state branch changes, while excess gas is refunded within the limit. Do not set the limit to the estimate exactly."
      },
      {
        "q": "Am I charged for the full gas limit?",
        "a": "No. You are charged gasUsed × effective gas price; the limit only protects execution."
      },
      {
        "q": "What happens if the limit is too low?",
        "a": "The transaction runs out of gas, reverts, and still pays for the gas consumed up to the revert."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-bridge-canonical-vs-third-party-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "Is a canonically bridged token the same as a third-party bridged token?",
    "shortQ": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain; a third-party bridge issues its own wrapped token with its own contract, liquidity and trust model. The two may share a symbol (USDC vs USDC.e) but have different addresses, liquidity and redemption rights. Always check the contract address and the bridge that issued it before sending.",
    "title": "Canonical vs Third-Party Bridged Tokens: Different Contracts | AutoCat",
    "desc": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain; a third-party bridge issues its own wrapped token with its…",
    "keywords": "crypto bridge canonical vs third, ethereum · bridges, is a canonically bridged token the same as a third-party bridged token",
    "lede": "Each bridge holds or locks assets and mints its representation; the represented token is only as safe as that bridge's contracts and custodian.",
    "short": [
      {
        "b": "The short answer.",
        "t": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain; a third-party bridge issues its own wrapped token with its own contract, liquidity and trust model."
      },
      {
        "b": "Most common cause.",
        "t": "A token with the same symbol is sent to a dApp expecting the canonical token and the balance is invisible."
      },
      {
        "b": "The fix.",
        "t": "Verify the token contract address from official docs and check its issuer/bridge."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Each bridge holds or locks assets and mints its representation; the represented token is only as safe as that bridge's contracts and custodian."
        ],
        "code": {
          "lines": [
            "// canonical: L1 token -> official bridge -> canonical L2 token address",
            "// third party: its own wrapped token contract",
            "",
            "// compare contract addresses, not symbols"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A token with the same symbol is sent to a dApp expecting the canonical token and the balance is invisible.",
          "A third-party bridge's wrapped asset is assumed redeemable 1:1 even if its liquidity or bridge is compromised.",
          "The bridge route is chosen by symbol in a UI list without checking the token address."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the token contract address from official docs and check its issuer/bridge.",
          "For native assets (USDC, USDT), use the issuer's canonical representation and its cross-chain standard.",
          "If you receive a wrapped token, check the bridge's redemption path."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a canonically bridged token the same as a third-party bridged token?",
        "a": "No: a canonically bridged token is minted by the rollup's official bridge and backed 1:1 by the locked or burned asset on the source chain; a third-party bridge issues its own wrapped token with its own contract, liquidity and trust model. The two may share a symbol (USDC vs USDC.e) but have different addresses, liquidity and redemption rights. Always check the contract address and the bridge that issued it before sending."
      },
      {
        "q": "Can a third-party bridge token trade at a discount?",
        "a": "Yes; if the bridge is questioned or redemption is slow, its token can depeg from the underlying."
      },
      {
        "q": "Are canonical bridge tokens always safest?",
        "a": "They inherit the rollup's security model, but the rollup bridge itself can have delays and dependencies."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-approval-revoke-after-bridge",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "Do I need to revoke token approvals after using a bridge?",
    "shortQ": "Bridging an ERC-20 usually requires approving the bridge's router contract to spend your tokens. That approval stays after the transfer unless you revoke it; a bug or exploit in the bridge contract can then move your approved tokens. After bridging, revoke the approval with a token approve(router, 0) call (or a revoke tool) to keep your other balance out of reach. Approve only the amount you bridge when possible.",
    "title": "Bridge Token Approvals: Why You Should Revoke Them | AutoCat",
    "desc": "Bridging an ERC-20 usually requires approving the bridge's router contract to spend your tokens.",
    "keywords": "crypto bridge approval revoke after, ethereum · bridges, do i need to revoke token approvals after using a bridge",
    "lede": "ERC-20 allowances are persistent; the bridge pulls tokens with transferFrom inside the bridge call and the allowance is not automatically reduced to zero.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bridging an ERC-20 usually requires approving the bridge's router contract to spend your tokens."
      },
      {
        "b": "Most common cause.",
        "t": "An unlimited approval is given to a bridge router and left open forever."
      },
      {
        "b": "The fix.",
        "t": "Approve only the amount being bridged; revoke after when using the bridge rarely."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ERC-20 allowances are persistent; the bridge pulls tokens with transferFrom inside the bridge call and the allowance is not automatically reduced to zero."
        ],
        "code": {
          "lines": [
            "// before bridge: token.approve(bridgeRouter, amount)",
            "// after: token.approve(bridgeRouter, 0) or revoke.cash",
            "",
            "// best: approve exact amount per bridge"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An unlimited approval is given to a bridge router and left open forever.",
          "The approval is for the L1 token, but the user revokes a different token.",
          "A permit signature is used and the nonce/allowance is not tracked."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve only the amount being bridged; revoke after when using the bridge rarely.",
          "Use a revoke tool to scan and clear approvals on the source chain.",
          "Prefer bridges that use a fresh approval per transaction or permit with the exact amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to revoke token approvals after using a bridge?",
        "a": "Bridging an ERC-20 usually requires approving the bridge's router contract to spend your tokens. That approval stays after the transfer unless you revoke it; a bug or exploit in the bridge contract can then move your approved tokens. After bridging, revoke the approval with a token approve(router, 0) call (or a revoke tool) to keep your other balance out of reach. Approve only the amount you bridge when possible."
      },
      {
        "q": "Can a bridge spend my tokens without another transaction from me?",
        "a": "Yes, within the approved allowance, if its contract calls transferFrom on your account."
      },
      {
        "q": "Does revoking cost gas?",
        "a": "Yes. Revoking is an on-chain token transaction (approve with zero amount), so it costs the source chain's gas fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-destination-message-out-of-gas.html",
        "t": "Why did my cross-chain message run out of gas on the destination chain?",
        "d": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas…"
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-layerzero-oft-dvn-nonce",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
    "shortQ": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source transaction and attest to the message on the destination chain. The endpoint executes the message once the required DVN attestations are received and the nonce is in order (each application uses a nonce sequence per lane). A message can be delayed if DVNs are slow, or stuck if the destination fails.",
    "title": "LayerZero OFT: DVN Verification and Nonce Ordering | AutoCat",
    "desc": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source transaction and attest to the message on the destination chain.",
    "keywords": "crypto bridge layerzero oft dvn, ethereum · bridges, how does layerzero's dvn and nonce system verify a cross-chain message",
    "lede": "DVNs replace a single oracle/relayer pair: each DVN delivers a verification, and the endpoint requires a configured threshold before executing the payload.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source transaction and attest to the message on the destination chain."
      },
      {
        "b": "Most common cause.",
        "t": "The message is expected to execute as soon as the source tx confirms; it waits for DVN attestations."
      },
      {
        "b": "The fix.",
        "t": "Check the message status on the LayerZero scan explorer by source tx hash."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "DVNs replace a single oracle/relayer pair: each DVN delivers a verification, and the endpoint requires a configured threshold before executing the payload."
        ],
        "code": {
          "lines": [
            "// options: dvn config, executor gas",
            "// endpoint verifies: nonce in order, required DVN count",
            "// then calls lzReceive on the OApp/OFT",
            "",
            "// layerzero scan: message status by source tx hash"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The message is expected to execute as soon as the source tx confirms; it waits for DVN attestations.",
          "The destination lzReceive reverts (out of gas/executor limit) and the message sits in flight.",
          "The nonce is out of order for the lane and later messages wait."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the message status on the LayerZero scan explorer by source tx hash.",
          "Set enough executor gas in the options for the destination call.",
          "Contact the OApp owner to retry lzReceive if the payload reverted."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does LayerZero's DVN and nonce system verify a cross-chain message?",
        "a": "LayerZero sends a message with a source and destination endpoint; configured Decentralized Verifier Networks (DVNs) observe the source transaction and attest to the message on the destination chain. The endpoint executes the message once the required DVN attestations are received and the nonce is in order (each application uses a nonce sequence per lane). A message can be delayed if DVNs are slow, or stuck if the destination fails."
      },
      {
        "q": "Can I choose which DVNs verify my message?",
        "a": "The OApp's owner configures the DVN set; users usually inherit it."
      },
      {
        "q": "Who pays destination gas?",
        "a": "The sender typically pays via the messaging fee/options; a custom executor can pay separately."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-arbitrary-message-passing-contract.html",
        "t": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
        "d": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer…"
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-vaa-signed-unlock",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "How does a Wormhole VAA unlock tokens on the destination chain?",
    "shortQ": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA (Verified Action Approval), the signed VAA can be submitted on the destination chain's token bridge contract to complete the transfer. Without the VAA (or with an unsigned/expired one) the destination contract will not mint or unlock the tokens. Transfers are usually complete once the VAA is posted, typically in a couple of minutes.",
    "title": "Wormhole VAA: Guardian Signatures and Token Unlock | AutoCat",
    "desc": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA (Verified Action Approval), the signed VAA can be submitted…",
    "keywords": "crypto bridge wormhole vaa signed, ethereum · bridges, how does a wormhole vaa unlock tokens on the destination chain",
    "lede": "Wormhole relies on 19 Guardians whose signatures form the VAA; destination contracts verify the guardian set and the VAA digest before acting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA (Verified Action Approval), the signed VAA can be submitted on the destination chain's token bridge contract to complete the transfer."
      },
      {
        "b": "Most common cause.",
        "t": "The destination call is sent without a valid VAA and reverts."
      },
      {
        "b": "The fix.",
        "t": "Find the VAA and its status on the Wormhole explorer, then complete the transfer with the signed VAA."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Wormhole relies on 19 Guardians whose signatures form the VAA; destination contracts verify the guardian set and the VAA digest before acting."
        ],
        "code": {
          "lines": [
            "// source: publishMessage -> sequence number",
            "// guardians sign -> VAA bytes (base64)",
            "// destination: tokenBridge.completeTransfer(vaa)",
            "",
            "// wormholescan explorer shows VAA status"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The destination call is sent without a valid VAA and reverts.",
          "The VAA is for another chain/emitter and the destination rejects it.",
          "The guardian set changed (upgrade) and the old VAA verification fails."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Find the VAA and its status on the Wormhole explorer, then complete the transfer with the signed VAA.",
          "Use the Wormhole SDK's transfer/complete helpers.",
          "Wait for the guardian signatures before retrying the destination call."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Wormhole VAA unlock tokens on the destination chain?",
        "a": "A Wormhole transfer emits a message on the source chain that the Guardian network observes; after a supermajority of Guardians sign a VAA (Verified Action Approval), the signed VAA can be submitted on the destination chain's token bridge contract to complete the transfer. Without the VAA (or with an unsigned/expired one) the destination contract will not mint or unlock the tokens. Transfers are usually complete once the VAA is posted, typically in a couple of minutes."
      },
      {
        "q": "What is a guardian?",
        "a": "A node in Wormhole's validator set that observes chains and signs messages."
      },
      {
        "q": "Can a VAA be reused?",
        "a": "VWAs are tracked as consumed on the destination so they can be used only once."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      },
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
        "d": "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-ccip-execute-revert-recovery",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "What happens when a Chainlink CCIP message reverts on the destination chain?",
    "shortQ": "A CCIP message is committed and executed by the destination's router; the execution runs the receiver's ccipReceive with the token transfers. If the receiver reverts, the tokens are sent to the router (or a configured receiver) and the execution can be retried manually with more gas; CCIP's explorer marks the message as failed and provides the data to re-execute. After the retry window, an owner can recover the tokens from the router as the configured emergency receiver.",
    "title": "CCIP Execute Revert: Manual Execution and Recovery | AutoCat",
    "desc": "A CCIP message is committed and executed by the destination's router; the execution runs the receiver's ccipReceive with the token transfers.",
    "keywords": "crypto bridge ccip execute revert, ethereum · bridges, what happens when a chainlink ccip message reverts on the destination chain",
    "lede": "CCIP separates commit and execution; the OffRamp tracks execution success and allows a permissionless retry when the receiver fails, with the tokens held by the receiver or the router.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A CCIP message is committed and executed by the destination's router; the execution runs the receiver's ccipReceive with the token transfers."
      },
      {
        "b": "Most common cause.",
        "t": "The tokens are expected to be lost when ccipReceive reverts."
      },
      {
        "b": "The fix.",
        "t": "Check the CCIP explorer for the message state and use manual execution with a higher gas limit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CCIP separates commit and execution; the OffRamp tracks execution success and allows a permissionless retry when the receiver fails, with the tokens held by the receiver or the router."
        ],
        "code": {
          "lines": [
            "// message states",
            "committed -> executed (success) | failed -> retry / manual execution",
            "",
            "// CCIP explorer shows execution status and manual exec data"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tokens are expected to be lost when ccipReceive reverts.",
          "The retry is sent with the same low gas and reverts again.",
          "The receiver contract does not implement ccipReceive correctly."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the CCIP explorer for the message state and use manual execution with a higher gas limit.",
          "Fix or add a fallback in the receiver contract for failed execution.",
          "Set a proper extraArgs gasLimit when sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when a Chainlink CCIP message reverts on the destination chain?",
        "a": "A CCIP message is committed and executed by the destination's router; the execution runs the receiver's ccipReceive with the token transfers. If the receiver reverts, the tokens are sent to the router (or a configured receiver) and the execution can be retried manually with more gas; CCIP's explorer marks the message as failed and provides the data to re-execute. After the retry window, an owner can recover the tokens from the router as the configured emergency receiver."
      },
      {
        "q": "Are tokens stuck if execution fails?",
        "a": "They are held by the router/receiver according to CCIP's path and can be recovered by a retry or the emergency receiver."
      },
      {
        "q": "Can anyone execute a failed message?",
        "a": "Yes. Retries of a failed destination execution are permissionless in CCIP's OffRamp design; anyone can submit the retry transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
        "d": "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is…"
      },
      {
        "h": "/qa/crypto-bridge-arbitrary-message-passing-contract.html",
        "t": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
        "d": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-across-fill-deadline-expired",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "What does the fill deadline mean in an Across bridge deposit?",
    "shortQ": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race to fill the user's transfer from their own liquidity and are repaid later from the deposit; if no relayer fills before the deadline, the deposit is not lost — after the deadline the depositor can get a refund on the source chain through the SpokePool's refund function. The recipient receives the filled amount on the destination once a relayer fills.",
    "title": "Across Bridge Fill Deadline: Relayer Window and Refund | AutoCat",
    "desc": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain.",
    "keywords": "crypto bridge across fill deadline, ethereum · bridges, what does the fill deadline mean in an across bridge deposit",
    "lede": "Across uses an intent model: relayers front liquidity on the destination and are reimbursed from the source chain deposit after the fill; the deadline bounds how long the intent is open.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain."
      },
      {
        "b": "Most common cause.",
        "t": "The transfer is assumed lost when the deadline passes."
      },
      {
        "b": "The fix.",
        "t": "Wait for the relayer fill; check the transfer status on Across's explorer."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Across uses an intent model: relayers front liquidity on the destination and are reimbursed from the source chain deposit after the fill; the deadline bounds how long the intent is open."
        ],
        "code": {
          "lines": [
            "// deposit params: origin/destination chain, input/output token, output amount,",
            "//   fillDeadline, exclusivityDeadline, relayer",
            "// if not filled by fillDeadline -> refund on source chain"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transfer is assumed lost when the deadline passes.",
          "The user refunds too early (before the deadline) and the refund is rejected.",
          "The quote's output amount was too low for relayers to fill."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the relayer fill; check the transfer status on Across's explorer.",
          "If the deadline passes unfilled, call the refund on the SpokePool after the deadline.",
          "Set a realistic output amount and fill deadline when depositing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the fill deadline mean in an Across bridge deposit?",
        "a": "An Across deposit includes a fillDeadline (a timestamp) by which a relayer should fill the transfer on the destination chain. Relayers race to fill the user's transfer from their own liquidity and are repaid later from the deposit; if no relayer fills before the deadline, the deposit is not lost — after the deadline the depositor can get a refund on the source chain through the SpokePool's refund function. The recipient receives the filled amount on the destination once a relayer fills."
      },
      {
        "q": "Who pays for the fast fill?",
        "a": "The relayer fronts the liquidity and earns the fee built into the deposit (input minus output amount)."
      },
      {
        "q": "Is Across a lock-and-mint bridge?",
        "a": "No. It is an intent/liquidity bridge: a relayer fills on the destination and is repaid from the source deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-arbitrary-message-passing-contract.html",
        "t": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
        "d": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer…"
      },
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
        "d": "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-stargate-compose-message-fail",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "Why did my Stargate compose message fail on the destination?",
    "shortQ": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination call reverts, the token transfer may still have succeeded (depending on the compose mode) but the message is marked failed and its payload can be retried via the LayerZero endpoint. Failures usually come from too little gas for the destination call (lzCompose) or the contract reverting on the received token amount.",
    "title": "Stargate composeMsg: Destination Call Reverted After Transfer | AutoCat",
    "desc": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap.",
    "keywords": "crypto bridge stargate compose message, ethereum · bridges, why did my stargate compose message fail on the destination",
    "lede": "Stargate is built on LayerZero; compose adds an lzCompose call after the OFT transfer on the destination, paid for with executor gas in the messaging options.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap."
      },
      {
        "b": "Most common cause.",
        "t": "The compose gas limit in options is too low and lzCompose runs out of gas."
      },
      {
        "b": "The fix.",
        "t": "Set a sufficient gas limit in the LayerZero options for the destination lzCompose."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Stargate is built on LayerZero; compose adds an lzCompose call after the OFT transfer on the destination, paid for with executor gas in the messaging options."
        ],
        "code": {
          "lines": [
            "// compose message: send(token, amount, dst, composeMsg, options)",
            "// destination: token transfer -> lzCompose(receiver) ",
            "// fail -> payload stored; retry lzCompose"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The compose gas limit in options is too low and lzCompose runs out of gas.",
          "The receiver's lzCompose reverts because it checks a fixed amount or sender.",
          "The compose message is expected to be atomic with the transfer and the user assumes the transfer failed too."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set a sufficient gas limit in the LayerZero options for the destination lzCompose.",
          "Check the message status on LayerZero Scan and retry lzCompose with more gas.",
          "Make the receiver tolerant of the delivered amount and sender."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my Stargate compose message fail on the destination?",
        "a": "Stargate's compose feature sends tokens and a callData payload so the destination can execute a function after the swap. If the destination call reverts, the token transfer may still have succeeded (depending on the compose mode) but the message is marked failed and its payload can be retried via the LayerZero endpoint. Failures usually come from too little gas for the destination call (lzCompose) or the contract reverting on the received token amount."
      },
      {
        "q": "Can I recover the tokens if the compose call fails?",
        "a": "Yes, the tokens usually sit at the receiver/endpoint and the compose call can be retried; the message remains in a failed state until retried."
      },
      {
        "q": "What is the LayerZero 'extra options' field?",
        "a": "It encodes the destination gas limit and native drop options; it is paid with the message fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-ibc-channel-transfer-route.html",
        "t": "How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?",
        "d": "An IBC transfer sends tokens over a channel between two chains: you specify the destination chain and the source channel, or the wallet…"
      },
      {
        "h": "/qa/crypto-bridge-arbitrary-message-passing-contract.html",
        "t": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
        "d": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-debridge-dln-secret-reveal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "How does deBridge DLN's secret and order cancellation work?",
    "shortQ": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer fills on the destination chain using the hash, and the secret is revealed to claim funds on the source chain. If the order is not filled before its cancellation timestamp, the maker can cancel it and reclaim the locked funds; after the fill, the secret must be given to the maker so the source transfer can complete.",
    "title": "deBridge DLN: Secret, Hash and Order Cancellation Window | AutoCat",
    "desc": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer fills on the destination chain using the hash, and the secret is…",
    "keywords": "crypto bridge debridge dln secret, ethereum · bridges, how does debridge dln's secret and order cancellation work",
    "lede": "Hashed secrets with a timelock make the order trustless: the taker is protected by the cancel window, and the maker can claim only with the secret.",
    "short": [
      {
        "b": "The short answer.",
        "t": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer fills on the destination chain using the hash, and the secret is revealed to claim funds on the source chain."
      },
      {
        "b": "Most common cause.",
        "t": "The order is cancelled before the fill timestamp and the fill reverts."
      },
      {
        "b": "The fix.",
        "t": "Check the order's cancel timestamp before sending a fill."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Hashed secrets with a timelock make the order trustless: the taker is protected by the cancel window, and the maker can claim only with the secret."
        ],
        "code": {
          "lines": [
            "// order: maker, taker, give/take amounts, give/take chain",
            "// secret hash = keccak256(secret)",
            "// fill (destination) -> reveal secret -> claim (source)",
            "// cancel after cancelTimestamp on source"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The order is cancelled before the fill timestamp and the fill reverts.",
          "The secret is never shared and the maker cannot claim the source funds after the taker filled.",
          "The taker fills after the cancel timestamp passes."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the order's cancel timestamp before sending a fill.",
          "Share the secret through the deBridge flow once the destination fill confirms.",
          "If unfilled at the deadline, cancel to recover the source funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does deBridge DLN's secret and order cancellation work?",
        "a": "deBridge DLN (deSwap Liquidity Network) uses an intent order: the taker (maker) creates an order with a secret and its hash, a relayer fills on the destination chain using the hash, and the secret is revealed to claim funds on the source chain. If the order is not filled before its cancellation timestamp, the maker can cancel it and reclaim the locked funds; after the fill, the secret must be given to the maker so the source transfer can complete."
      },
      {
        "q": "Is the secret safe to share after the fill?",
        "a": "Yes; after the destination fill, the secret is used to claim the source funds and is public on-chain."
      },
      {
        "q": "Who pays the relayer fee?",
        "a": "It is priced into the order's give and take amounts, so the maker effectively pays the relayer through the rate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
        "d": "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination —…"
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use…"
      }
    ]
  },
  {
    "slug": "crypto-bridge-message-status-cross-chain-explorer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Bridges",
    "question": "How do I check the status of a cross-chain bridge transfer when it seems stuck?",
    "shortQ": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for LayerZero/Stargate, Wormholescan for Wormhole, CCIP Explorer for Chainlink, the Across explorer for Across, and the zkSync/Arbitrum/OP bridge pages for canonical rollup bridges. Each shows the source confirmation, the message/attestation state and the destination transaction; the bridge's own tracker is the fastest way to see which stage is pending.",
    "title": "Bridge Transfer Status: Explorer and Message Tracking Steps | AutoCat",
    "desc": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for LayerZero/Stargate, Wormholescan for Wormhole, CCIP Explorer for…",
    "keywords": "crypto bridge message status cross, ethereum · bridges, how do i check the status of a cross-chain bridge transfer when it seems stuck",
    "lede": "Cross-chain transfers have multiple stages: source confirmation, message attestation or proof, destination execution; each bridge exposes its status differently.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for LayerZero/Stargate, Wormholescan for Wormhole, CCIP Explorer for Chainlink, the Across explorer for Across, and the zkSync/Arbitrum/OP bridge pages for canonical rollup bridges."
      },
      {
        "b": "Most common cause.",
        "t": "The source explorer is checked and the destination never appears; the bridge tracker must be used instead."
      },
      {
        "b": "The fix.",
        "t": "Identify the bridge from the source transaction's contract address."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "Cross-chain transfers have multiple stages: source confirmation, message attestation or proof, destination execution; each bridge exposes its status differently."
        ],
        "code": {
          "lines": [
            "// 1. source tx hash",
            "// 2. bridge explorer for the protocol used",
            "// 3. check stages and destination tx",
            "// 4. read the reason if failed (gas, revert)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The source explorer is checked and the destination never appears; the bridge tracker must be used instead.",
          "The user waits on the wrong bridge's explorer.",
          "The destination is accepted as failed without checking whether the message is retryable."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Identify the bridge from the source transaction's contract address.",
          "Paste the source tx hash into that bridge's explorer (or a multi-bridge tracker).",
          "At the failing stage, read the error and use the retry/manual-execute option."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check the status of a cross-chain bridge transfer when it seems stuck?",
        "a": "To check a stuck bridge transfer, find the source transaction hash and the bridge explorer that tracks it: LayerZero Scan for LayerZero/Stargate, Wormholescan for Wormhole, CCIP Explorer for Chainlink, the Across explorer for Across, and the zkSync/Arbitrum/OP bridge pages for canonical rollup bridges. Each shows the source confirmation, the message/attestation state and the destination transaction; the bridge's own tracker is the fastest way to see which stage is pending."
      },
      {
        "q": "Can a bridge transfer be canceled?",
        "a": "Usually no after the source is confirmed; some intent bridges allow cancellation before fill."
      },
      {
        "q": "What is the most common stuck reason?",
        "a": "Destination execution failed (gas/revert) or the attestation is still pending."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Why does the bridge quote an extra fee for gas on the destination chain?",
        "d": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee…"
      },
      {
        "h": "/qa/crypto-polygon-pos-withdrawal-checkpoint-claim.html",
        "t": "Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?",
        "d": "A Polygon PoS withdrawal burns the tokens on Polygon and has to wait for a checkpoint that commits Polygon's state to Ethereum; once the…"
      }
    ]
  },
  {
    "slug": "crypto-eth-calldata-batch-bloating-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "Why does calldata size affect my Ethereum transaction fee so much?",
    "shortQ": "Before blobs, and still for normal transactions, calldata is charged in execution gas: 4 gas per zero byte and 16 gas per non-zero byte (plus intrinsic gas). A 10 KB non-zero calldata adds 160,000 gas to the fee, often more than the computation itself. Batching many calls or posting large arguments on L1 is therefore expensive; compressing, packing structs and using blobs (via rollups) or off-chain data reduces the cost.",
    "title": "Ethereum Calldata Gas: 16 Gas per Non-Zero Byte | AutoCat",
    "desc": "Before blobs, and still for normal transactions, calldata is charged in execution gas: 4 gas per zero byte and 16 gas per non-zero byte (plus intrinsic gas).",
    "keywords": "crypto eth calldata batch bloating, ethereum · gas, why does calldata size affect my ethereum transaction fee so much",
    "lede": "Calldata gas prices state size permanently, which is why EIP-2028 lowered it to 16 from 68 to encourage L2 data posting before blobs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before blobs, and still for normal transactions, calldata is charged in execution gas: 4 gas per zero byte and 16 gas per non-zero byte (plus intrinsic gas)."
      },
      {
        "b": "Most common cause.",
        "t": "Calldata is assumed to cost nothing and a large array is sent to a function."
      },
      {
        "b": "The fix.",
        "t": "Pack data into bytes and compress before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the L2 or EVM handles it",
        "p": [
          "Calldata gas prices state size permanently, which is why EIP-2028 lowered it to 16 from 68 to encourage L2 data posting before blobs."
        ],
        "code": {
          "lines": [
            "// intrinsic calldata cost",
            "zero byte: 4 gas",
            "non-zero byte: 16 gas",
            "// 10,000 non-zero bytes -> 160,000 gas + 21,000"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Calldata is assumed to cost nothing and a large array is sent to a function.",
          "The data is sent as strings instead of packed bytes, doubling the size.",
          "The batch is moved to blobs only by using a rollup; a direct L1 transaction cannot use blobs without type 3."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pack data into bytes and compress before sending.",
          "For large data use an L2 with blobs or a data availability layer.",
          "Use type 3 blob transactions for temporary data on L1."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does calldata size affect my Ethereum transaction fee so much?",
        "a": "Before blobs, and still for normal transactions, calldata is charged in execution gas: 4 gas per zero byte and 16 gas per non-zero byte (plus intrinsic gas). A 10 KB non-zero calldata adds 160,000 gas to the fee, often more than the computation itself. Batching many calls or posting large arguments on L1 is therefore expensive; compressing, packing structs and using blobs (via rollups) or off-chain data reduces the cost."
      },
      {
        "q": "Can a normal wallet send a blob transaction?",
        "a": "Yes, type 3 transactions are standard on Ethereum; the wallet needs to handle the KZG commitments and sidecar."
      },
      {
        "q": "Why are zeros cheaper?",
        "a": "EIP-2028 gives zero bytes a lower price because they compress well in state; the 4/16 schedule prices non-zero data more."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
        "d": "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is…"
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      }
    ]
  },
  {
    "slug": "crypto-eth-contract-creation-gas-intrinsic",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "What is the base gas cost to create an Ethereum contract?",
    "shortQ": "A contract creation transaction has an intrinsic cost of 21,000 plus 32,000 (the creation fee), so 53,000 gas before any execution; the constructor runs in that budget and the deployed runtime code costs 200 gas per byte (after EIP-1/EIP-170-era rules) plus the initcode per-word cost from EIP-3860. A typical small contract deployment therefore costs hundreds of thousands of gas, and a 24 KB contract just the code deposit is about 4.8 million gas.",
    "title": "Contract Creation Gas: 53,000 Intrinsic Plus Code Deposit | AutoCat",
    "desc": "A contract creation transaction has an intrinsic cost of 21,000 plus 32,000 (the creation fee), so 53,000 gas before any execution; the constructor runs in that budget and the deployed runtime code…",
    "keywords": "crypto eth contract creation gas, ethereum · gas, what is the base gas cost to create an ethereum contract",
    "lede": "Contract creation combines the base transaction intrinsic gas, the 32,000 creation fee, constructor execution and the 200 gas/byte code deposit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A contract creation transaction has an intrinsic cost of 21,000 plus 32,000 (the creation fee), so 53,000 gas before any execution; the constructor runs in that budget and the deployed runtime code costs 200 gas per byte (after EIP-1/EIP-170-era rules) plus the initcode per-word cost from EIP-3860."
      },
      {
        "b": "Most common cause.",
        "t": "Only the constructor gas is counted and the code deposit is forgotten."
      },
      {
        "b": "The fix.",
        "t": "Budget for 200 gas per byte of runtime code plus constructor work."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Contract creation combines the base transaction intrinsic gas, the 32,000 creation fee, constructor execution and the 200 gas/byte code deposit."
        ],
        "code": {
          "lines": [
            "// intrinsic: 21,000 + 32,000 = 53,000",
            "// constructor execution: variable",
            "// code deposit: 200 gas per byte of runtime code",
            "// 24,576 bytes * 200 = ~4.9M gas"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the constructor gas is counted and the code deposit is forgotten.",
          "Deployment is estimated without the initcode per-word cost (EIP-3860).",
          "A large contract is deployed on L1 without considering the 24 KB limit."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Budget for 200 gas per byte of runtime code plus constructor work.",
          "Use estimateGas for deployment; it includes the deposit.",
          "For large contracts, use L2s or proxies/libraries."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the base gas cost to create an Ethereum contract?",
        "a": "A contract creation transaction has an intrinsic cost of 21,000 plus 32,000 (the creation fee), so 53,000 gas before any execution; the constructor runs in that budget and the deployed runtime code costs 200 gas per byte (after EIP-1/EIP-170-era rules) plus the initcode per-word cost from EIP-3860. A typical small contract deployment therefore costs hundreds of thousands of gas, and a 24 KB contract just the code deposit is about 4.8 million gas."
      },
      {
        "q": "Can a contract be deployed with CREATE2 cheaper?",
        "a": "CREATE2 uses the same code deposit cost; only the address derivation differs."
      },
      {
        "q": "Does the constructor run in the same transaction?",
        "a": "Yes; constructor execution and code deposit happen at creation within the creation transaction's gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-eth-priority-fee-zero-base-fee-only",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Ethereum · Gas",
    "question": "Can I send an Ethereum transaction with a zero priority fee?",
    "shortQ": "Yes, a transaction can set maxPriorityFeePerGas to zero, paying only the base fee. Validators are not required to include zero-tip transactions and during congestion they may ignore them, so a zero-tip transaction can stay pending for a long time. With a priority fee of 0, the effective price is just the base fee; the base fee is burned and validators get nothing for including it.",
    "title": "Zero Priority Fee Transactions: Base Fee Only on Ethereum | AutoCat",
    "desc": "Yes, a transaction can set maxPriorityFeePerGas to zero, paying only the base fee. Validators are not required to include zero-tip transactions and during congestion they may ignore them, so a…",
    "keywords": "crypto eth priority fee zero, ethereum · gas, can i send an ethereum transaction with a zero priority fee",
    "lede": "EIP-1559 lets the sender choose a tip of zero; inclusion is up to validators who prefer higher tips, especially when blocks are full.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, a transaction can set maxPriorityFeePerGas to zero, paying only the base fee."
      },
      {
        "b": "Most common cause.",
        "t": "A zero-tip transaction is sent during congestion and never lands."
      },
      {
        "b": "The fix.",
        "t": "Use zero or near-zero tips only on quiet networks."
      }
    ],
    "blocks": [
      {
        "h": "What the network charges or checks",
        "p": [
          "EIP-1559 lets the sender choose a tip of zero; inclusion is up to validators who prefer higher tips, especially when blocks are full."
        ],
        "code": {
          "lines": [
            "// type 2 tx",
            "maxPriorityFeePerGas: 0",
            "maxFeePerGas: baseFee * 110 / 100",
            "// effective price = min(maxFee, baseFee + 0) = baseFee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A zero-tip transaction is sent during congestion and never lands.",
          "The tip is set to zero and maxFeePerGas equals the base fee; the next block's base fee increase makes it ineligible.",
          "The user expects validators to include zero-tip transactions as a public good."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use zero or near-zero tips only on quiet networks.",
          "Add headroom to maxFeePerGas for base fee changes.",
          "For reliability, pay at least the RPC's suggested tip."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send an Ethereum transaction with a zero priority fee?",
        "a": "Yes, a transaction can set maxPriorityFeePerGas to zero, paying only the base fee. Validators are not required to include zero-tip transactions and during congestion they may ignore them, so a zero-tip transaction can stay pending for a long time. With a priority fee of 0, the effective price is just the base fee; the base fee is burned and validators get nothing for including it."
      },
      {
        "q": "Does a zero tip help the network?",
        "a": "It saves you cost but gives validators no incentive; when blocks are full your transaction loses the auction."
      },
      {
        "q": "Is a zero-tip transaction valid?",
        "a": "Yes, it is valid and can be included; it is just unprofitable for validators to prioritize."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-base-fee-burn-vs-priority-tip.html",
        "t": "After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?",
        "d": "Since EIP-1559 a transaction fee splits into a base fee that is burned and a priority fee, or tip, that goes to the block's validator or…"
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      }
    ]
  }
];
