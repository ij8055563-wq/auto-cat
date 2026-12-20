#!/usr/bin/env node
/* =====================================================================
   Batch 19d (2026-12-20): fifteen more crypto answers — Jumper/LI.FI
   routes, THORChain streaming swaps, Chainlink CCIP execution, Binance
   Earn locked staking, OKX Web3 swap slippage, Bybit Unified Trading
   margin, the Kraken Pro API nonce, Gemini withdrawal holds, the
   Crypto.com Cronos memo, MetaMask Portfolio bridging, Phantom
   multichain gas, Revoke.cash gas estimates, address poisoning against
   a multisig, a malicious browser extension and a SIM swap. Together
   with batch19_crypto.js this is the thirty crypto pages from 370 to
   400.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "crypto-jumper-lifi-bridge-route-failed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Jumper · LI.FI",
    question: "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
    shortQ: "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an approval or gas step is missing, or the chosen bridge has an outage, and the funds are either still in your wallet or held by that bridge's own refund path",
    title: "Jumper LI.FI Bridge Route Failed: Causes and Recovery | AutoCat",
    desc: "Jumper is LI.FI's bridge aggregator. A failed route usually means an expired quote, exceeded slippage, a missing approval or a bridge outage; whether funds come back depends on which step ran.",
    keywords: "jumper bridge failed, lifi route failed, jumper swap error, lifi bridge stuck, jumper transaction failed, lifi refund, jumper approval gas, lifi status api",
    lede: "Jumper is the interface in front of LI.FI, a liquidity aggregator that chains together bridges, exchanges and DEX swaps into one route. A single Jumper transaction can be a series of steps — approve, swap, bridge, execute on the destination — which is why a route failure is not one thing: the failure happens in one step, and what you need to do depends on which step that was.",
    short: [
      { b: "A route is several steps.", t: "A route can include an ERC-20 approval, a source-chain swap, a bridge deposit and a destination-chain execution; the UI shows the steps and marks the one that failed." },
      { b: "Quotes expire.", t: "The quote is a snapshot of bridge and DEX rates. If you sign after it expires or the price moves past the slippage limit, the step reverts and no bridge transfer starts." },
      { b: "Funds follow the step.", t: "If the failure was before the bridge deposit, the tokens are in your wallet (or approved); if the bridge deposit executed, the transfer is in that bridge's hands and any recovery goes through its refund or support process." }
    ],
    blocks: [
      {
        h: "Reading which step failed",
        p: [
          "LI.FI's API and the Jumper explorer report a transfer's status step by step: an approval, a source-chain swap, a bridge deposit, a wait on the bridge and a destination-chain execution. A transaction hash on the source chain tells you what actually ran: if the bridge claim event is absent, the transaction reverted at an earlier step and the funds never left your wallet (apart from gas). If the bridge deposit is present but the destination execution is missing, the bridge is carrying the transfer and its own status applies.",
          "The common errors on the source chain are '<code>TRANSACTION_REVERTED</code>', slippage or minimum-output failures, and out-of-gas on routes that bundle approve and swap. On the destination the message may be a bridge delay rather than a failure. Jumper's status page lets you paste the source transaction and see which of the two you are looking at."
        ],
        code: {
          lines: [
            "// LI.FI status API for a completed source-chain tx",
            "GET https://li.quest/v1/status?txHash=<SOURCE_TX_HASH>",
            "// { status: 'PENDING' | 'DONE' | 'FAILED', substatus: ...,",
            "//   sending: { txHash, amount, token, chainId },",
            "//   receiving: { txHash, amount, token, chainId, gasUsed },",
            "//   tool: 'stargate' | 'across' | '...' }",
            "",
            "// how to read it:",
            "//   PENDING, no receiving tx -> the bridge is still in flight",
            "//   DONE, receiving tx present -> funds arrived",
            "//   FAILED, source tx reverted -> funds stayed in your wallet",
            "//   FAILED with a sending tx -> contact that bridge's support",
            "",
            "// check the token balance before retrying; if the approval step",
            "// ran but the swap failed, only gas was spent"
          ]
        }
      },
      {
        h: "Why a Jumper route fails",
        table: {
          head: ["Error / symptom", "Cause", "What to do"],
          rows: [
            ["Quote expired / rate changed", "The route was built minutes ago or the market moved past slippage", "Start a new route and sign promptly"],
            ["Slippage exceeded", "Price moved during the source swap or bridge pricing", "Increase slippage modestly or split the amount across routes"],
            ["Insufficient allowance / approval failed", "The token approval did not confirm or was rejected", "Approve the token again; check the wallet's spending allowance"],
            ["Route not found / no route", "Amount too small for bridge minimums or the bridge is down", "Try another destination token or a larger amount"],
            ["Source tx reverted", "Out of gas, slippage or a DEX pool moved", "Funds stay in your wallet; re-route with a higher gas limit"],
            ["Bridge deposit done, no funds yet", "Bridge relayer or destination execution in flight", "Check status; do not start a second bridge for the same funds"]
          ]
        }
      },
      {
        h: "What happens to funds when it fails",
        p: [
          "If the source transaction reverted, the only cost is the network gas. The tokens remain in your wallet, but any approval that ran before the failed step is still in place, so you can retry or revoke it. If the source transaction succeeded and included the bridge deposit, the funds are with the bridge named in the route — LI.FI is the aggregator, not the holder of the funds — and the destination delivery or refund is that bridge's process.",
          "Do not send a second transfer to 'retry' before checking the status. An in-flight bridge transfer that is delayed can be delivered later, and resending would move the amount twice. Most bridges refund a failed destination execution to the sender's address on the source chain minus gas; the status page and the bridge's support are the way to see which route is being taken."
        ],
        ul: [
          "<b>Save the source transaction hash.</b> It is the key to the LI.FI status call and to any support ticket.",
          "<b>Check whether a bridge deposit event is in the transaction.</b> That decides between wallet and bridge.",
          "<b>Revoke stale approvals</b> from routes you abandoned."
        ]
      }
    ],
    faq: [
      { q: "Stayed in my wallet or stuck in a bridge after a Jumper failure?", a: "Look at the source transaction. If it reverted, the funds never left your wallet; only gas was spent. If it succeeded and included the bridge deposit, the transfer is in the bridge's hands and its status or refund process applies." },
      { q: "Why does Jumper say the quote expired?", a: "Jumper quote is a snapshot of bridge and DEX rates with a short validity. Signing after it expires, or a market move past the slippage limit, makes the route revert. Request a fresh quote and sign it right away." },
      { q: "Does LI.FI refund a failed bridge transfer?", a: "For steps that executed, the refund comes from the bridge that holds the funds, not from LI.FI. LI.FI's status API shows the bridge and sub-status; many bridges return a failed destination execution to the source address minus gas." },
      { q: "Should I retry a Jumper route that seems delayed?", a: "No. Check the LI.FI status for the source transaction first. A delayed bridge transfer can still complete; sending a second one would move your funds twice." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How aggregator routes chain bridges and swaps together." },
      { h: "/qa/crypto-debridge-dln-order-cancel-refund.html", t: "deBridge DLN order cancel and refund", d: "How an unfilled intent order is cancelled and its source funds unlocked." },
      { h: "/qa/crypto-stargate-bridge-dst-gas-low.html", t: "Stargate bridge destination gas low", d: "One of the bridges a Jumper route can use and the gas error it returns." }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "crypto-thorchain-streaming-swap-refund",
    group: "crypto",
    date: "2026-12-20",
    tag: "THORChain · Streaming swap",
    question: "Why did my THORChain streaming swap refund only part of the amount, or get refunded completely?",
    shortQ: "A streaming swap breaks one trade into many small sub-swaps over blocks; sub-swaps that fail the memo's price limit are refunded, if the first attempt fails everything is refunded, and every refund pays the source chain's outbound fee",
    title: "THORChain Streaming Swap Refund: Why and What It Costs | AutoCat",
    desc: "A THORChain streaming swap executes as multiple sub-swaps. Sub-swaps that miss the price limit are refunded, a failed first attempt refunds everything, and refunds pay the source chain's outbound fee.",
    keywords: "thorchain streaming swap refund, thorchain swap refunded, thorchain memo limit interval quantity, thorchain refund fee, thorchain swap failed refund memo, thorchain trade limit, midgard refund, thorchain swap not filled",
    lede: "THORChain's streaming swap lets a large trade be patient: instead of one swap that moves the pool price against you, the network performs several sub-swaps spaced over blocks so arbitrageurs can rebalance in between. The memo carries a limit, interval and quantity. That same mechanism produces partial refunds when a sub-swap cannot meet the limit, which looks like 'my swap only half filled' or 'my swap was refunded'.",
    short: [
      { b: "One memo, many sub-swaps.", t: "The swap memo is <code>SWAP:ASSET:DESTADDR:LIM/INTERVAL/QUANTITY</code>; LIM is the price limit, INTERVAL the block gap between sub-swaps and QUANTITY how many are attempted (0 lets the network choose)." },
      { b: "Sub-swaps can be refunded.", t: "Each sub-swap that does not achieve the limit is skipped and its amount is refunded to the refund address at the end, together with any unswapped remainder." },
      { b: "A failed first attempt refunds all.", t: "If the very first sub-swap fails, the network refunds the entire amount and makes no further attempts; refunds pay the source chain's outbound fee." }
    ],
    blocks: [
      {
        h: "Reading a streaming swap memo",
        p: [
          "The core swap memo is <code>SWAP:ASSET:DESTADDR</code>, optionally followed by <code>/LIM</code>, <code>/INTERVAL</code> and <code>/QUANTITY</code>. A limit swap uses the <code>=&lt;</code> prefix, a market swap <code>=</code>. The limit is expressed in the source asset's units at 1e8 (or scientific notation); a sub-swap that would produce less than the limit is refunded instead of executed. The refund address is the originator on the source chain unless you supply <code>/REFUNDADDR</code> that is valid on that chain.",
          "After all attempts, the network sends the successfully swapped output to the destination address and the part that failed the limit back to the source as a refund, with a refund memo in the outbound transaction. Streaming is limited to 24 hours (the Mimir <code>STREAMINGSWAPMAXLENGTH</code> of 14,400 blocks)."
        ],
        code: {
          lines: [
            "// memo shape",
            "// SWAP:ASSET:DESTADDR:LIM/INTERVAL/QUANTITY:AFFILIATE:FEE",
            "",
            "// example: sell BTC.BTC to ETH.ETH, min 0.95 ETH per sub-swap,",
            "// one sub-swap every 10 blocks, 5 sub-swaps",
            "SWAP:BTC.BTC:0xYourEthAddress:95000000/10/5",
            "",
            "// market swap prefix '=' ; limit swap prefix '=<'",
            "=:BTC.BTC:0xYourEthAddress:95000000/10/5",
            "",
            "// result:",
            "//   successful sub-swaps -> ETH to destination address",
            "//   failed sub-swaps     -> refund in BTC to originator (minus outbound fee)",
            "//   first attempt fails  -> entire amount refunded, no further attempts",
            "// check: Midgard / THORChain explorer actions for the tx hash"
          ]
        }
      },
      {
        h: "Why a refund was partial or complete",
        table: {
          head: ["What happened", "Cause", "What to check"],
          rows: [
            ["Partial refund, partial output", "Some sub-swaps met the limit, others did not", "The limit was too tight for the price during the stream"],
            ["Full refund, no output", "Limit never met on the first sub-swap, or the memo/asset was invalid", "Read the refund memo and the Midgard action reason"],
            ["Swap sent but no outbound at all", "Inbound below dust or recommended minimum, or the route was halted", "Check network diagnostics for route halts and the quote minimum"],
            ["Refund is smaller than sent", "The refund pays the source chain's outbound fee", "Outbound fee is set by the chain's current gas/fee, not by THORChain's profit"],
            ["No refund and no swap", "Transaction below the inbound dust threshold or memo missing", "Tiny amounts can be ignored; check the memo and the amount"],
            ["Destination wrong or rejected", "DESTADDR invalid for the destination chain", "A rejected destination causes an L1 inbound refund"]
          ]
        }
      },
      {
        h: "Getting a clean fill instead of a refund",
        p: [
          "The price limit is a protection and a rejection rule at once: a limit close to the current price means a small adverse move refunds a sub-swap; a loose limit fills but accepts a worse price. For a streaming swap, use the quote from the current official quote flow and set the limit from it, rather than copying an old number from a wiki. A larger quantity with a longer interval gives arbitrage more time to rebalance, which is the reason streaming exists.",
          "Refunds are not free: the outbound transaction on the source chain pays the chain's fee, so frequent small refunds can cost more than the price difference they avoided. If the refund reason is a halt, a stale inbound address or a memo error, no limit setting fixes it — re-quote the route, re-fetch the inbound address, and send a new transaction with the fresh memo. Keep the original tx hash; Midgard and THORChain explorers show the inbound, any refund outbound and the reason."
        ],
        ul: [
          "<b>Use a fresh quote.</b> Inbound addresses and quotes rotate; a cached memo can be refunded for a stale address.",
          "<b>Set the limit, interval and quantity deliberately.</b> 0 quantity lets the network choose the stream.",
          "<b>Provide /REFUNDADDR</b> only if it is valid on the source chain; an invalid one is rejected."
        ]
      }
    ],
    faq: [
      { q: "Why was my THORChain streaming swap only partly refunded?", a: "A streaming swap is many sub-swaps. Those that could not meet the memo's price limit were skipped and refunded at the end, while the successful ones paid out to the destination address. The refund also pays the source chain's outbound fee." },
      { q: "Why was my whole THORChain swap refunded?", a: "Common causes are a price limit that the first sub-swap could not meet (which refunds everything and stops), a malformed memo, an invalid asset or destination, or a halted route. The Midgard action and the refund memo give the reason." },
      { q: "Does a THORChain refund cost a fee?", a: "Yes. The refund is an outbound transaction on the source chain and pays that chain's outbound fee. Refund memos are included in the outbound transaction so the reason is visible on chain." },
      { q: "What do LIM, INTERVAL and QUANTITY mean in a THORChain memo?", a: "LIM is the minimum acceptable price ratio for each sub-swap (else it is refunded), INTERVAL is the number of blocks between sub-swaps, and QUANTITY is how many sub-swaps are attempted; 0 lets the network pick the quantity." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a native cross-chain DEX like THORChain differs from a wrapped-asset bridge." },
      { h: "/qa/crypto-jumper-lifi-bridge-route-failed.html", t: "Jumper LI.FI bridge route failed", d: "The aggregator-style route failure and how it differs from a THORChain refund." },
      { h: "/qa/crypto-solana-wormhole-ntt-transfer-stuck.html", t: "Wormhole NTT transfer stuck", d: "Another cross-chain swap that can queue or need a second release step." }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "crypto-chainlink-ccip-message-execution-failed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Chainlink · CCIP",
    question: "Why did my Chainlink CCIP transfer fail execution on the destination chain, and how do I retry it?",
    shortQ: "CCIP execution on the destination chain is a separate step that can revert with ReceiverError, TokenHandlingError or a gas shortage; the message stays in a FAILURE or UNTOUCHED state and can be retried manually from the CCIP Explorer with a higher gas limit",
    title: "Chainlink CCIP Message Execution Failed: Manual Retry | AutoCat",
    desc: "A CCIP message that commits on the source can fail on the destination: receiver revert, gas shortage or token handling. Read the execution state and retry manually with a higher gas limit.",
    keywords: "chainlink ccip execution failed, ccip manual execution, ccip receivererror, ccip tokenhandlingerror, ccip getexecutionstate failure, ccip explorer retry, ccip gas limit override, ccip message stuck",
    url: "",
    lede: "Chainlink CCIP sends a cross-chain message in two phases: the source chain commits the message (with fees and a gas limit for the destination callback), and the destination OffRamp executes it against the receiver contract. If the destination execution reverts, the message is not lost — it is recorded as a failure and can be retried by anyone, once the cause is fixed.",
    short: [
      { b: "Execution can fail after commit.", t: "The destination OffRamp records each message's state as UNTOUCHED, IN_PROGRESS, SUCCESS or FAILURE. A FAILURE means the receiver callback reverted and the message can be retried; SUCCESS is final." },
      { b: "Most failures are receiver gas or logic.", t: "<code>ReceiverError</code> with empty revert data usually means the receiver ran out of gas, while non-empty data is the receiver's own revert; <code>TokenHandlingError</code> points to the token pool or a rate limit." },
      { b: "Anyone can retry.", t: "Manual execution needs no special role: the CCIP Explorer's Trigger Manual Execution, or the CLI/SDK, submits a destination transaction with the encoded message and verifier proofs, optionally raising the callback gas limit." }
    ],
    blocks: [
      {
        h: "Reading the message state and error",
        p: [
          "Every CCIP message has a <code>messageId</code>. On the destination OffRamp, <code>getExecutionState(messageId)</code> returns the enum; the message API at <code>api.ccip.chain.link/v2/messages/{messageId}</code> returns the overall status, executor status and each verifier's status. An <code>UNTOUCHED</code> message may simply have no executor, a missing verifier attestation or an expired executor retry window; a <code>FAILURE</code> means execution ran and reverted inside the OffRamp's protected path.",
          "The recorded error names the cause: <code>RequiredCCVMissing</code> for an incomplete verifier set, <code>TokenHandlingError</code> for the token pool (often a rate limit), <code>ReceiverError</code> with empty data for receiver gas and non-empty data for the receiver's own revert, and <code>NotEnoughGasForCall</code> or <code>InsufficientGasForStaticCall</code> for an outer transaction gas limit that is too low."
        ],
        code: {
          lines: [
            "// destination OffRamp (EVM) — read the state first",
            "const state = await offRamp.getExecutionState(messageId);",
            "// 0 UNTOUCHED, 1 IN_PROGRESS, 2 SUCCESS, 3 FAILURE",
            "",
            "// API view of the message and its verifier/executor fields",
            "GET https://api.ccip.chain.link/v2/messages/<MESSAGE_ID>",
            "// execution inputs for a manual retry:",
            "GET https://api.ccip.chain.link/v2/messages/<MESSAGE_ID>/execution-inputs",
            "",
            "// retry with the CCIP CLI (or the Explorer's Trigger Manual Execution):",
            "// ccip-cli show <messageId>",
            "// ccip-cli manual-exec <messageId> --gas-limit 400000",
            "",
            "// the gas limit override only raises the receiver callback gas;",
            "// raise the outer tx gas limit separately if the whole tx runs out"
          ]
        }
      },
      {
        h: "CCIP failure causes and the retry",
        table: {
          head: ["Symptom", "Likely cause", "Action"],
          rows: [
            ["UNTOUCHED, no destination tx", "No executor, missing verifier data or retry window expired", "Fetch execution inputs and call execute manually"],
            ["ReceiverError, empty revert data", "Receiver callback ran out of gas", "Retry with a higher callback gas limit"],
            ["ReceiverError, non-empty data", "Receiver contract reverted with its own error", "Decode the selector, fix the receiver condition, then retry"],
            ["TokenHandlingError", "Token pool reverted or a rate limit applies", "Fix the pool condition or wait for the limit; gas override will not help"],
            ["RequiredCCVMissing", "Submitted verifier list incomplete", "Include every CCV returned by getCCVsForMessage"],
            ["NotEnoughGasForCall", "Outer transaction gas too low", "Raise the outer transaction gas limit, not the callback override"]
          ]
        }
      },
      {
        h: "Why a retry still fails, and when the message is final",
        p: [
          "A manual execution transaction can have a receipt status of 1 and still record a FAILURE inside the OffRamp — re-read <code>getExecutionState</code> and the <code>ExecutionStateChanged</code> events after every attempt. A retry that fails again with the same error means the underlying condition has not changed: the receiver still reverts, the token pool is still rate-limited, or the callback still needs more gas. A message at SUCCESS cannot be replayed.",
          "When the receiver is your own contract, the fix is usually in its <code>ccipReceive</code>: keep the callback cheap, make it idempotent (CCIP can deliver once, but a manual retry after a partial state change should not double-credit), and emit an event so the delivery can be verified. If the transfer involved a token, confirm the token pool's rate limit and the receiver's ability to handle that token before retrying; raising the gas limit cannot fix a token handling revert."
        ],
        ul: [
          "<b>Re-read the state after every attempt.</b> A successful transaction hash is not the same as a SUCCESS message state.",
          "<b>Gas override scope.</b> A callback gas override does not raise the outer transaction gas limit.",
          "<b>Manual execution is permissionless.</b> The sender, receiver or anyone with the message ID can run it."
        ]
      }
    ],
    faq: [
      { q: "What does it mean when a CCIP message execution fails?", a: "The message was committed on the source chain but the destination OffRamp's execution reverted, leaving the state FAILURE. The message is not lost and can be retried manually once the receiver, gas or token condition is fixed." },
      { q: "How do I manually execute a failed CCIP message?", a: "Open the message in the CCIP Explorer and use Trigger Manual Execution, or use the CCIP CLI/SDK to submit OffRamp.execute with the message and verifier proofs from the execution-inputs API, optionally raising the callback gas limit." },
      { q: "What is CCIP ReceiverError with empty revert data?", a: "It usually means the receiver callback ran out of gas. Retry with a higher receiver callback gas limit; if the revert data is non-empty, decode it as the receiver's own error and fix the contract condition." },
      { q: "Can a CCIP message be executed twice?", a: "No. A message that reaches SUCCESS is final and cannot be replayed; the OffRamp rejects a second execution. A message in FAILURE can be retried until it succeeds." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How message-passing protocols like CCIP compare with lock-and-mint bridges." },
      { h: "/qa/crypto-layerzero-lz-scan-inflight-stuck.html", t: "LayerZero Inflight stuck", d: "The other major message-passing network and why a message can stay in flight." },
      { h: "/qa/crypto-solana-wormhole-ntt-transfer-stuck.html", t: "Wormhole NTT transfer stuck", d: "A rate-limited cross-chain token transfer waiting on a release step." }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "crypto-binance-earn-locked-staking-early-redeem",
    group: "crypto",
    date: "2026-12-20",
    tag: "Binance · Earn locked staking",
    question: "Why can I not redeem my Binance Earn locked staking early, and when does it unlock?",
    shortQ: "Binance Simple Earn 'Locked' products commit the asset for a fixed term and normally cannot be redeemed before maturity; only 'Flexible' products redeem at any time, and a few locked products offer an early redemption option under their own terms with rewards forfeited",
    title: "Binance Earn Locked Staking Early Redeem: Why Locked | AutoCat",
    desc: "Binance Simple Earn locked staking holds the asset for a fixed term and normally cannot be redeemed early. Flexible products redeem instantly; a few locked ones allow early exit on their own terms.",
    keywords: "binance earn locked staking early redeem, binance locked staking cannot redeem, binance simple earn locked early redemption, binance earn flexible vs locked, binance staking unlock time, binance locked product early exit, binance eth staking lock",
    lede: "Binance's Simple Earn splits products into two kinds. <b>Flexible</b> products let you redeem at any time, with a lower or variable rate. <b>Locked</b> products pay a higher rate for a fixed term because Binance can use the asset for that term. The redeem button for a locked position is therefore unavailable until the term ends, unless that specific product's terms include an early redemption option.",
    short: [
      { b: "Locked means a fixed term.", t: "A locked product has a start date, a term (for example 30, 60, 90 or 120 days) and a maturity date. Redeeming early is not part of the standard locked product." },
      { b: "Flexible redeems any time.", t: "If you see a redeem button and immediate availability, you are in a Flexible product; moving funds to Flexible trades the higher locked rate for liquidity." },
      { b: "Early redemption is product-specific.", t: "Some locked products show an early redemption option in their terms — typically returning principal with the accrued rewards forfeited and sometimes a fee. If the button is absent, the product has no early exit." }
    ],
    blocks: [
      {
        h: "Reading a locked position",
        p: [
          "A locked position shows the subscribed amount, the term, the annualised reward rate and the maturity date. While the term is running the position is not part of your available balance, and the redeem action is disabled or absent. At maturity the principal and rewards are credited to the spot wallet; some products auto-renew if you chose auto-subscribe. Auto-subscribe is the most common reason someone finds their funds still locked after the first term ended: the product rolled into a new term at maturity.",
          "Binance's on-chain staking products (for example ETH staking, SOL or other proof-of-stake assets) differ from simple locked earn: the staking itself may depend on the chain's unstake period and Binance's own processing. Check the product's 'Early redemption' row in the Terms & Conditions page for that product; the general FAQ cannot override what a specific product states."
        ],
        table: {
          head: ["Product type", "Redeem before term", "Rewards on early exit", "Notes"],
          rows: [
            ["Simple Earn Flexible", "Yes, at any time", "Accrued up to redemption", "Lower or variable APR; instant to same-day"],
            ["Simple Earn Locked (standard)", "No", "—", "Unlocks automatically at maturity or rolls over if auto-subscribe"],
            ["Locked with early redemption option", "If the product page offers it", "Usually forfeited, sometimes a fee", "Read the product's own terms before subscribing"],
            ["On-chain staking via Binance", "Depends on the chain's unstake period", "Varies", "Unstaking may take an epoch or a processing window"],
            ["BNB Locked Staking / Launchpool", "Product-specific", "Varies", "Often tied to a launchpool snapshot rather than a fixed APR"]
          ]
        },
        code: {
          lines: [
            "Binance app: Wallets → Earn → Simple Earn → Locked",
            "  select the position",
            "    ├─ Amount, APR, term, maturity date",
            "    ├─ Auto-subscribe: ON/OFF   <- turn OFF if you want funds back at maturity",
            "    └─ Early redemption: shown only if that product allows it",
            "",
            "if no early redemption is shown:",
            "  - the position is locked until maturity",
            "  - principal + rewards credit to Spot at maturity",
            "  - auto-subscribe ON rolls it into a new term (turn it off now)",
            "",
            "Flexible: Wallets → Earn → Simple Earn → Flexible → Redeem",
            "  (available immediately; rate may be lower)"
          ]
        }
      },
      {
        h: "When the funds actually become available",
        ul: [
          "<b>At maturity.</b> The subscription is closed and the principal plus rewards are returned to the spot wallet; the exact time is shown on the position.",
          "<b>Flexible products.</b> Redeem is immediate or within a short processing window depending on the asset and the platform's daily limits.",
          "<b>On-chain staking exits.</b> Unstaking follows the network's unbonding period; Binance may add its own processing time.",
          "<b>Auto-subscribe.</b> If it is ON, maturity starts a new term instead of returning the funds; turn it off before maturity.",
          "<b>Promotional locked products.</b> They follow the promotion's own rules and usually require the full lock to keep the bonus."
        ]
      },
      {
        h: "Planning liquidity around Binance Earn",
        p: [
          "If you might need the asset within the term, do not put it in a locked product; keep it in Flexible or outside Binance. The extra APR on a locked product is compensation for giving up liquidity, and no support ticket can unlock a standard locked position early because the platform has already allocated the asset to its earning strategy for the term.",
          "When a lock is close to maturity, decide whether you want auto-subscribe on. A locked product that rolls over continues to earn, but a rate that was attractive when you subscribed can reset to a lower promotional rate at each renewal; many products display the renewal rate before you confirm. Read the specific product page's terms for early redemption and renewal rather than relying on a general answer, because Binance changes them per asset and per promotion."
        ],
        ul: [
          "<b>Check auto-subscribe before maturity.</b> Turning it off returns the funds to spot at the end of the term.",
          "<b>Read the product's terms</b> for an early-redemption clause; only that product's terms decide.",
          "<b>Never trust an outside 'unlock Binance staking' service.</b> No one can release a locked position except Binance at maturity."
        ]
      }
    ],
    faq: [
      { q: "Can I redeem Binance Simple Earn locked staking early?", a: "For most locked products, no. The asset is committed for the term and only redeems at maturity. A few products offer an early redemption option in their own terms, usually with rewards forfeited and sometimes a fee; if the option is not shown on the position, it is not available." },
      { q: "What is the difference between Flexible and Locked on Binance Earn?", a: "Flexible products can be redeemed at any time, usually at a lower or variable rate. Locked products pay a fixed rate for a fixed term and normally cannot be redeemed before maturity." },
      { q: "Why are my Binance locked funds still locked after the term ended?", a: "The product likely had auto-subscribe enabled and rolled into a new term at maturity. Turn auto-subscribe off before the next maturity to have the principal and rewards returned to your spot wallet." },
      { q: "How long does Binance on-chain staking take to unstake?", a: "It follows the asset's network unbonding period plus Binance's processing time. Ethereum staking, for example, depends on the validator exit queue; the product page shows the expected window." }
    ],
    links: [
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance withdrawal network congestion", d: "What a paused or congested withdrawal network means for getting assets off Binance." },
      { h: "/qa/crypto-binance-p2p-appeal-frozen-order.html", t: "Binance P2P appeal frozen order", d: "The other way funds on Binance can be temporarily unavailable to you." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What staking and locked earn products count as locked value." }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "crypto-okx-web3-wallet-swap-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "OKX Web3 · Slippage",
    question: "Why does my OKX Web3 Wallet swap fail with a slippage or transaction reverted error?",
    shortQ: "OKX Web3 Wallet routes swaps through a DEX aggregator, so a swap fails when the price moves past the slippage tolerance, the quote expires, a token tax or transfer hook breaks the route, or the approval and gas are not enough for the chosen path",
    title: "OKX Web3 Wallet Swap Failed: Slippage and Revert Fix | AutoCat",
    desc: "An OKX Web3 Wallet swap is an aggregator route across DEXes. A slippage or reverted error comes from price movement past tolerance, an expired quote, a token tax or hook, or not enough gas.",
    keywords: "okx web3 wallet swap failed, okx wallet slippage error, okx dex swap reverted, okx web3 slippage setting, okx wallet swap transaction failed, okx aggregator route, okx web3 anti-mev, okx swap minimum received",
    lede: "OKX Web3 Wallet is a self-custody wallet with a built-in DEX aggregator: it splits a trade across pools and routes to get the best price and submits one transaction. That route is built from a quote, and the quote can go stale, the price can move, or the token itself can take a fee on transfer. When any of those happens the swap reverts and the wallet shows a slippage or failure message.",
    short: [
      { b: "Slippage is your tolerance.", t: "The swap sets a minimum received amount based on your slippage setting (often 0.5% or 1%). If the route can no longer return at least that much, the transaction reverts instead of filling at a worse price." },
      { b: "Quotes and routes expire.", t: "The aggregator quote is valid for a short window. Signing after it expires, or after the pool moved, is treated as a new trade at a price the transaction did not agree to." },
      { b: "Token quirks break routes.", t: "A buy/sell tax, a transfer hook, a rebasing token or a Token-2022 extra makes the aggregator's estimate wrong and the swap reverts after the token's own fee is applied." }
    ],
    blocks: [
      {
        h: "What the OKX Web3 swap transaction contains",
        p: [
          "The wallet asks the OKX DEX aggregator for a quote, which returns a router address, a calldata payload, a minimum output amount and the route. The wallet first sends an approval if the token is an ERC-20 (or the SPL delegate approval on Solana), then sends the swap transaction. The <code>minOut</code> in the payload is the slippage protection; the route may split across several pools in one call.",
          "A revert means the on-chain state no longer met that payload: the price moved beyond slippage, a pool's liquidity changed, the deadline in the quote passed, or the token's transfer fee reduced what the router received. OKX also offers MEV protection and limit orders on some chains, which build a different transaction (private submission or a conditional order) than an ordinary market swap."
        ],
        code: {
          lines: [
            "// OKX Web3 swap settings (mobile: Swap → settings icon)",
            "//   Slippage tolerance:  0.5% / 1% / 3% / custom",
            "//   Gas price / priority: network-dependent",
            "//   MEV protection:      on where supported",
            "//   Limit order:         price-triggered instead of market",
            "",
            "// what the swap transaction carries (EVM, simplified):",
            "//   approve(token, router, amount)        once per token per router",
            "//   swap(routerData)                      with minOut >= quote * (1 - slip)",
            "",
            "// if slippage is raised, the minimum received drops;",
            "// check the 'Minimum received' figure before confirming.",
            "",
            "// a token with a 5% transfer fee needs >5% slippage just to pass",
            "// the route's own minOut check — usually a sign to avoid the token"
          ]
        }
      },
      {
        h: "Why an OKX Web3 swap reverts",
        table: {
          head: ["Error / symptom", "Cause", "Fix"],
          rows: [
            ["Slippage exceeded / minimum received not met", "Price moved past tolerance between quote and execution", "Raise slippage modestly or re-quote and sign faster"],
            ["Transaction reverted", "Pool state changed, deadline passed or token fee broke the estimate", "Refresh the quote; check for token tax or transfer hooks"],
            ["Insufficient allowance", "Approval not confirmed or approved to another router", "Approve the token again for the router the quote names"],
            ["Insufficient gas / out of gas", "Complex route or network congestion", "Raise gas limit or priority fee; try a single-route DEX"],
            ["No route found", "Liquidity too thin for the amount or the token is not indexed", "Try a smaller amount, another network or a different aggregator"],
            ["Swap succeeded but received less", "High price impact on a thin pool", "Use the slippage/price-impact display; split the trade"]
          ]
        }
      },
      {
        h: "Slippage, price impact and MEV protection",
        p: [
          "Slippage tolerance and price impact are different numbers. Price impact is the move your own trade causes in the pool — it shows before you sign and does not improve with a higher slippage setting. Slippage is how far the price can move against you between the quote and the fill. Raising slippage helps a fast-moving market fill, but it also widens the range a sandwich attacker can take from; that is why OKX's MEV protection and a modest slippage work better together than a 10% tolerance on a liquid pair.",
          "On Solana, OKX Web3 Wallet swaps use the Solana program route and the same approval concept is a delegate approval; a failure may be the token account frozen, the token-2022 transfer hook, or a stale blockhash. On an L2, the gas token is the network's own token (ETH on Arbitrum or Base, BNB on BNB Chain) — a wallet with the token being sold but none of the network's gas token still fails before the swap executes."
        ],
        ul: [
          "<b>Re-quote, do not retry the same transaction.</b> A reverted swap spent gas and the old quote is stale.",
          "<b>Check the token contract on a block explorer</b> for transfer fees or hooks before blaming slippage.",
          "<b>Use a limit order or split the trade</b> when price impact is high on a thin pool."
        ]
      }
    ],
    faq: [
      { q: "Why does my OKX Web3 Wallet swap keep failing with slippage?", a: "The route's minimum received amount is no longer reachable because the price moved past your slippage tolerance, or the quote expired. Re-quote, check price impact, and raise slippage modestly — unless the token itself takes a fee on transfer, which needs a different approach." },
      { q: "What slippage should I set on OKX Web3 Wallet?", a: "For a liquid pair 0.5%–1% is typical, with a fresh quote and MEV protection where available. Higher slippage lets a fast market fill but also gives a sandwich attacker more room; a token with a transfer tax may need more than its tax, which is a warning sign." },
      { q: "What is the difference between slippage and price impact on OKX?", a: "Price impact is how much your own order moves the pool price and is shown before you sign. Slippage is the allowed price movement between quote and execution. Raising slippage does not reduce price impact." },
      { q: "Why does an OKX swap say transaction reverted on Solana?", a: "Common causes are a frozen token account, a Token-2022 transfer hook or fee, slippage exceeded, or an expired blockhash. Re-quote and check the token account state and the token's extensions." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage and price impact calculator", d: "Work out what a swap costs from pool depth before changing the tolerance." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Unlimited token allowance and revoke", d: "How the approval step before a swap works and how to take it back." },
      { h: "/qa/crypto-uniswapv2router-expired-deadline.html", t: "Uniswap EXPIRED deadline", d: "The Uniswap router version of a quote or deadline that ran out before the swap." }
    ]
  },

  /* ------------------------------------------------------------------ 41 */
  {
    slug: "crypto-bybit-unified-trading-margin-liq",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bybit · Unified Trading",
    question: "How does liquidation work in a Bybit Unified Trading Account, and why is my margin ratio near 100%?",
    shortQ: "A Bybit Unified Trading Account shares one equity pool across spot, derivatives and options; liquidation starts when the account's margin ratio reaches 100%, calculated from maintenance margin against equity, and spot collateral is valued with its own haircut",
    title: "Bybit Unified Trading Margin Ratio and Liquidation | AutoCat",
    desc: "In a Bybit Unified Trading Account, margin ratio = maintenance margin ÷ equity and liquidation starts at 100%. Cross-collateral, collateral haircuts and auto-borrow decide how close you are.",
    keywords: "bybit unified trading liquidation, bybit uta margin ratio, bybit margin ratio 100%, bybit unified account liquidation price, bybit cross margin maintenance margin, bybit auto borrow repay, bybit portfolio margin liquidation",
    lede: "Bybit's Unified Trading Account (UTA) replaces separate spot, USDT-perp and coin-perp wallets with one account. Every position and balance is margined together, which makes capital efficient but also means one losing position can draw on all the collateral in the account. The single number that decides a liquidation is the <b>margin ratio</b>.",
    short: [
      { b: "One account, one equity pool.", t: "Spot balances, derivatives PnL and options sit in the same account; the equity is the sum of all balances and unrealised PnL in USD terms." },
      { b: "Margin ratio = maintenance margin ÷ equity.", t: "Bybit computes a maintenance margin for each position and the account's margin ratio from it. When the margin ratio reaches 100%, the account is liquidated." },
      { b: "Collateral has a haircut.", t: "Non-stable assets used as collateral are valued at a discounted rate, and some modes limit which assets count; equity is lower than the raw balance value suggests." }
    ],
    blocks: [
      {
        h: "The margin ratio arithmetic",
        p: [
          "Maintenance margin is the minimum collateral the account must keep to hold its open positions; each position adds its size times the instrument's maintenance margin rate, reduced by any hedge or portfolio-margin offsets. Equity is the account's total USD value: wallet balance plus unrealised PnL, with collateral assets discounted by their haircut. The margin ratio is <code>maintenance margin / equity</code>. When it reaches 100%, the risk engine begins liquidating positions, and it can cancel open orders before that.",
          "Margin ratio moving toward 100% can come from a losing position, from an open order reserving margin, from borrowing (auto-borrow interest or negative available balance), or from a collateral asset losing value and its haircut reducing equity. Adding USDT or another collateral lowers the ratio; reducing or closing positions lowers maintenance margin. Because the account is cross-collateralised, a spot asset held as collateral can be sold by liquidation if the account fails, so keeping long-term spot holdings away from a leveraged UTA is a risk decision, not just a convenience one."
        ],
        code: {
          lines: [
            "// UTA risk view (numbers illustrative)",
            "//   equity          = wallet balance + unrealised PnL (collateral haircut applied)",
            "//   maintenance     = sum(position size * MMR) - hedge/portfolio offsets",
            "//   margin ratio    = maintenance / equity * 100%",
            "",
            "//   equity 10,000 USDT, maintenance 6,000 -> 60%   ok",
            "//   equity  6,000 USDT, maintenance 6,000 -> 100%  liquidation starts",
            "",
            "// actions that lower the ratio:",
            "//   deposit USDT / collateral, close or reduce positions, cancel orders",
            "// actions that raise it:",
            "//   add size, lose on a position, borrow, collateral price falls",
            "",
            "// UTA borrows automatically when a trade needs more than the balance;",
            "// check 'liabilities' and repay or keep a positive available balance"
          ]
        }
      },
      {
        h: "Why the liquidation price differs from your entry maths",
        table: {
          head: ["Factor", "Effect on margin ratio", "What to check"],
          rows: [
            ["Collateral haircut", "Equity is lower than the spot balance's market value", "The UTA collateral value page for each asset's rate"],
            ["Cross-collateralisation", "A spot loss or a spot collateral sale can cover a perp loss", "Keep long-term spot assets in a separate account"],
            ["Auto-borrow", "Negative available balance accrues interest and grows maintenance", "Repay liabilities or deposit the quote asset"],
            ["Open orders", "Reserve margin and reduce available equity", "Cancel far-from-market orders to free margin"],
            ["Portfolio margin mode", "Offsets between hedged positions can lower maintenance margin", "Check the risk unit and scenario analysis in the app"],
            ["Funding / fees", "Repeated funding payments lower equity over time", "Track funding in the position history"]
          ]
        }
      },
      {
        h: "Liquidation, ADL and what remains",
        p: [
          "When the margin ratio hits 100%, Bybit's risk engine cancels orders and liquidates positions, typically starting with the largest or riskiest ones, at the mark price or through the order book. Liquidation is not necessarily the loss of the whole account: the engine closes enough to restore the ratio and leaves the remaining equity, but in a fast market the fill can be worse than the bankruptcy price and the account can lose most of its collateral. A liquidation fee is charged on the liquidated notional.",
          "Auto-Deleveraging (ADL) is a separate mechanism: when the insurance fund cannot absorb a bankruptcy, profitable counterparties are ranked and reduced. If your position was closed without a liquidation order at a price you did not set, check whether it was an ADL event in the order history. To avoid liquidation, keep the margin ratio well below 100% — many traders treat 50–60% as their personal ceiling — because the mark price can move between a margin call and your reaction."
        ],
        ul: [
          "<b>Equity is not wallet balance.</b> It includes unrealised PnL and collateral haircuts.",
          "<b>Cross collateral means cross risk.</b> A spot asset in the UTA can be used to cover a leveraged loss.",
          "<b>Funding is a slow liquidation.</b> Long-held leveraged positions pay funding that erodes the ratio."
        ]
      }
    ],
    faq: [
      { q: "What is the liquidation threshold on Bybit Unified Trading Account?", a: "Liquidation begins when the margin ratio reaches 100%, where margin ratio is the account's maintenance margin divided by its equity. Maintenance margin comes from each position's size and maintenance margin rate." },
      { q: "How is margin ratio calculated in a Bybit UTA?", a: "It is maintenance margin divided by account equity. Equity includes wallet balance and unrealised PnL, with non-stable collateral valued at its haircut rate." },
      { q: "Why is my Bybit margin ratio high with profitable positions?", a: "Open orders reserve margin, borrowed liabilities accrue interest, and collateral haircuts lower equity. Check the UTA risk details for maintenance margin, liabilities and the collateral value of each asset." },
      { q: "What is the difference between liquidation and ADL on Bybit?", a: "Liquidation closes your own account when its margin ratio reaches 100%. Auto-Deleveraging reduces profitable counterparties when the insurance fund cannot cover a bankruptcy, and appears as an ADL order in your history." }
    ],
    links: [
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "A stop is a plan; the exchange's liquidation engine is the fallback when it is not placed." },
      { h: "/qa/crypto-bybit-copy-trading-slippage.html", t: "Bybit copy trading slippage", d: "Why a copied trade fills at a different price than the master's entry." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost reset", d: "Account security controls and withdrawal holds on the same exchange." }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "crypto-kraken-pro-api-invalid-nonce",
    group: "crypto",
    date: "2026-12-20",
    tag: "Kraken · API",
    question: "Why does the Kraken Pro API return EAPI:Invalid nonce, and how do I fix it?",
    shortQ: "Kraken's private REST API requires a nonce that is strictly increasing for each API key; EAPI:Invalid nonce comes from two requests using the same or out-of-order nonce, a clock in the past, or two processes sharing one key",
    title: "Kraken API EAPI:Invalid Nonce: Causes and Fix | AutoCat",
    desc: "Kraken requires a strictly increasing nonce on every private API call. Invalid nonce means two requests collided, a process restarted with an older value, a clock is behind, or workers share one key.",
    keywords: "kraken api invalid nonce, eapi invalid nonce, kraken nonce error fix, kraken rest api nonce increasing, kraken api nonce milliseconds, kraken api multiple processes nonce, kraken private api error",
    lede: "Kraken's private endpoints (Balance, AddOrder, OpenOrders and the rest) are signed with your API key and secret, and every request carries a <code>nonce</code> parameter. Kraken accepts a request only if its nonce is larger than the last one it saw for that API key. When it is not, the API returns <code>EAPI:Invalid nonce</code> and does nothing — no order, no balance change.",
    short: [
      { b: "The nonce must always increase.", t: "Each private call carries a nonce; Kraken remembers the highest nonce per API key and rejects anything that is not strictly greater, so two identical nonces or a lower one fail." },
      { b: "Concurrency is the usual cause.", t: "Two threads, two containers or a retry and an original request using the same millisecond produce the same nonce; the slower one arrives second and is rejected." },
      { b: "Fix it with one generator.", t: "Use a single monotonic nonce source per API key (for example milliseconds × 1000 with a lock, or a persisted counter), sync the system clock, and never share one API key across independent processes." }
    ],
    blocks: [
      {
        h: "How Kraken checks the nonce",
        p: [
          "The nonce is part of the signed payload: it is included in the HMAC-SHA256 signature over <code>nonce + postdata</code> (the API-Sign header). Kraken decodes the signature, reads the nonce and compares it with the highest nonce seen for that API key. If it is not greater, the call returns <code>EAPI:Invalid nonce</code> with the paired error category <code>EAPI</code>. Because the nonce is per key, rotating keys does not help; each new key starts its own sequence.",
          "A common pattern is <code>nonce = Date.now()</code> in milliseconds. That works for a single process making occasional calls but collides under concurrency (two calls in the same millisecond) and can fall behind if the system clock steps backward or a retry uses a stored old timestamp. A counter persisted alongside the key, or milliseconds multiplied by 1000 and incremented, gives room for thousands of calls in the same millisecond."
        ],
        code: {
          lines: [
            "// one monotonic nonce source per API key (Node.js)",
            "let last = 0;",
            "function nextNonce() {",
            "  const now = Date.now() * 1000;   // microseconds since epoch",
            "  last = now > last ? now : last + 1;",
            "  return String(last);",
            "}",
            "",
            "// sign: HMAC-SHA256(secret, nonce + postdata) -> base64 -> API-Sign",
            "const postdata = new URLSearchParams({ nonce: nextNonce(), asset: 'XBT' }).toString();",
            "const sign = crypto.createHmac('sha256', apiSecret)",
            "  .update(postdata.nonce + postdata).digest('base64');",
            "// headers: API-Key, API-Sign",
            "",
            "// if multiple workers must use the API:",
            "//   - use one API key per worker, or",
            "//   - share a nonce counter (Redis INCR) across workers, or",
            "//   - serialize private calls through one queue"
          ]
        }
      },
      {
        h: "Why it still fails after the fix",
        table: {
          head: ["Cause", "How it shows", "Fix"],
          rows: [
            ["Two concurrent requests, same nonce", "One succeeds, the other returns Invalid nonce", "Lock or serialize private calls; use one nonce generator"],
            ["Clock behind or stepped backwards", "Every call fails until the clock catches up", "Sync NTP; use a monotonic counter, not raw time"],
            ["Retry reuses the old request", "A retry after a timeout sends the same nonce again", "Generate a new nonce and re-sign on every retry"],
            ["Shared API key across processes", "Random Invalid nonce from another process", "One key per process, or a shared counter service"],
            ["Old process still running after deploy", "Two instances alternate nonces", "Stop the old worker before starting the new one"],
            ["Code resets the counter on restart", "After a restart the first calls use a lower number", "Start the counter from the persisted last value or from time"]
          ]
        }
      },
      {
        h: "Permissions and rate limits alongside the nonce",
        p: [
          "Kraken API keys carry permissions (query funds, query open orders, trade, withdraw). A key without trade permission returns a permission error rather than a nonce error, and a withdraw permission has its own extra confirmation for some destinations. Invalid nonce is purely the sequencing check and happens before the endpoint logic, so an order rejected with Invalid nonce was never evaluated and never placed — it is safe to retry with a fresh nonce.",
          "Kraken's private endpoints also have call rate limits (the counter and decay vary by tier). A burst of calls that trips the rate limit returns a rate-limit error, not Invalid nonce; fixing a nonce storm by hammering the endpoint faster makes both worse. A single worker with a queue, a monotonic nonce and a simple backoff covers almost every use case: balance polling, order placement and cancel."
        ],
        ul: [
          "<b>Re-sign on every retry.</b> The nonce is inside the signature; changing it means recomputing API-Sign.",
          "<b>Persist the last nonce</b> if the process restarts frequently.",
          "<b>Use a separate API key per bot</b> so two bots can never race each other's nonce."
        ]
      }
    ],
    faq: [
      { q: "What causes Kraken EAPI:Invalid nonce?", a: "A private API request whose nonce is not strictly greater than the last one Kraken saw for that API key. The usual causes are concurrent requests sharing a millisecond, a retry that reused an old nonce, a clock behind the previous value, or two processes sharing one key." },
      { q: "How should I generate a Kraken API nonce?", a: "With one monotonic source per API key: for example Date.now() multiplied by 1000 and incremented if it would not be greater than the previous value, guarded by a lock or a single worker. Persist it if the process restarts." },
      { q: "Does Invalid nonce mean my order was placed?", a: "No. Kraken checks the nonce before running the endpoint logic, so the request was rejected and the order was not evaluated or placed. Retry with a new nonce and a re-signed payload." },
      { q: "Can two programs share one Kraken API key?", a: "They can, but they will race on the nonce and one will keep getting Invalid nonce. Give each process its own API key or route all private calls through a single nonce-sharing worker." }
    ],
    links: [
      { h: "/qa/crypto-exchange-api-key-ip-whitelist-error.html", t: "Exchange API key IP whitelist error", d: "The other common Kraken and exchange API key rejection: the request comes from an unlisted IP." },
      { h: "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html", t: "Kraken ACH withdrawal 7-day hold", d: "Why a fiat withdrawal on Kraken can be held for days after a deposit." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "Send signed REST requests and inspect the response from a terminal." }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "crypto-gemini-active-trader-withdrawal-hold",
    group: "crypto",
    date: "2026-12-20",
    tag: "Gemini · Withdrawal hold",
    question: "Why is my Gemini withdrawal on hold, including on ActiveTrader, and how long does it last?",
    shortQ: "Gemini holds crypto withdrawals for several account-level reasons — a new device, a pending ACH deposit (4–5 business days), a debit card purchase, a password or 2FA reset (72 hours), an open sell order, incomplete verification or a 7-day address protection — and ActiveTrader is the same account",
    title: "Gemini Withdrawal Hold: ActiveTrader Holds and Timings | AutoCat",
    desc: "Gemini pauses crypto withdrawals for account-level reasons: a new device, pending ACH for 4–5 business days, a card hold, 72 hours after a password or 2FA reset, an open sell order or KYC.",
    keywords: "gemini withdrawal hold, gemini active trader withdrawal, gemini cannot withdraw crypto, gemini ach hold 5 days, gemini withdrawal protection 7 days, gemini new device authorization, gemini 72 hour hold, gemini open sell limit order",
    lede: "Gemini's withdrawal holds are account-wide security checks, not a feature of a particular trading screen. Switching to ActiveTrader does not skip them, and the same holds apply to any crypto withdrawal to an external address. Most of them have a fixed length (a few hours to a few business days) and end when the underlying deposit, reset or device change has cleared.",
    short: [
      { b: "Pending deposits hold funds.", t: "An ACH bank transfer is pre-credited for trading but cannot be withdrawn until it clears, which Gemini says takes four to five business days; a debit card purchase has its own shorter hold." },
      { b: "Security changes add a timer.", t: "A password reset or a new authenticator device triggers a 72-hour withdrawal hold; a sign-in from an unrecognised device requires email authorisation before withdrawals resume." },
      { b: "Address protection and open orders.", t: "Withdrawal Protection can hold a newly added external address for seven days, and an open sell limit order locks the coins it is selling until the order is cancelled." }
    ],
    blocks: [
      {
        h: "Every hold Gemini lists, with its duration",
        table: {
          head: ["Reason", "Typical hold", "What clears it"],
          rows: [
            ["Sign-in from a new device", "Until the device is authorised", "Enter the device authorisation code from the email on the sign-in screen"],
            ["Pending ACH bank transfer", "4–5 business days", "The ACH deposit clearing at the bank"],
            ["Debit card purchase", "A short hold (hours, up to 24h per Gemini help)", "The card transfer clearing"],
            ["Password reset", "72 hours", "Wait; the hold counts from the reset"],
            ["New Authy / 2FA device", "72 hours", "Wait; the hold counts from the new authenticator"],
            ["Email address change", "24 hours", "Wait after the change"],
            ["Incomplete verification / pending registration", "Until verified", "Complete KYC and account verification"],
            ["Open sell limit order", "Until the order is cancelled", "Cancel the limit order to free the coins"],
            ["Withdrawal Protection (new address)", "7 days for a newly added address", "Wait out the 7 days or use an address added earlier"],
            ["EU/EEA & UK approved addresses", "Per their address rules", "Follow the region's approved-address process"]
          ]
        }
      },
      {
        h: "Reading the hold on your account",
        p: [
          "Gemini shows a hold next to the balance as a note such as 'Holds Pending' with details on hover, and the withdrawal page usually names the reason before the amount field. ActiveTrader uses the same balances and the same hold engine as the rest of the account, so the withdrawal is blocked there for the same reason. If the withdrawal page says the account is not fully verified, trading may be allowed while crypto withdrawals are not.",
          "The device authorisation email is the one hold that waits on you. A newly detected device sign-in is not completed until the code from the 'A new device is using your account' email is entered on the sign-in screen. Outlook SafeLinks can rewrite the email link; Gemini's help suggests copying the URL and checking it begins with <code>exchange.gemini.com</code> before opening it, or disabling SafeLinks for the message."
        ],
        code: {
          lines: [
            "Gemini account hold checklist",
            "  Settings → Security       : password reset? new Authy? 72h hold",
            "  Settings → Address Book   : Withdrawal Protection ON? new address waits 7 days",
            "  Account / Portfolio       : 'Holds Pending' next to USD — pending ACH (4–5 business days)",
            "  Trading → Open Orders     : an open sell limit order locks those coins",
            "  Verification              : account fully verified?",
            "  Sign-in                   : new device -> enter the Device Authorization Code",
            "",
            "ActiveTrader withdraw = same account balances and the same holds",
            "No setting in ActiveTrader bypasses a hold; it ends when its cause clears"
          ]
        }
      },
      {
        h: "Getting a withdrawal through faster",
        p: [
          "The fastest path is usually to address the cause: complete the device authorisation, cancel the open sell order, finish verification, or wait for the ACH to clear. A withdrawal of coins bought with a pre-credited ACH transfer cannot be pushed through early; the hold exists because the bank transfer can still be reversed until it settles. Using a bank transfer that has already cleared, or buying with a balance already on the account, avoids the hold.",
          "Withdrawal Protection is a toggle in Address Book; when it is turned on, an address newly added to the book must age seven days before it can receive a withdrawal, and turning the protection off itself starts a 7-day hold before the change takes effect. Addresses that were added before the protection was enabled stay usable immediately. Keep a small set of verified addresses on the account in advance rather than adding one when you need to withdraw."
        ],
        ul: [
          "<b>ActiveTrader is not a separate account.</b> Its balances, verification level and holds are the same.",
          "<b>Cancel an open sell order</b> before trying to withdraw the coins it locks.",
          "<b>For an urgent withdrawal</b>, check that no password or 2FA change happened in the last 72 hours."
        ]
      }
    ],
    faq: [
      { q: "Why can't I withdraw from Gemini even though I have a balance?", a: "Gemini puts account-level holds on crypto withdrawals: a pending ACH deposit (4–5 business days), a recent password or 2FA reset (72 hours), an unauthorised new device, an open sell limit order, incomplete verification or a new address under Withdrawal Protection." },
      { q: "Does ActiveTrader have different withdrawal rules on Gemini?", a: "No. ActiveTrader is a trading interface on the same Gemini account; its balances, verification status and withdrawal holds are the same as the rest of the account." },
      { q: "How long is the Gemini hold after a password reset?", a: "72 hours for a password reset or a new authenticator device, 24 hours after an email address change, and 4–5 business days for an ACH transfer to clear. Debit card holds are shorter." },
      { q: "What is Gemini Withdrawal Protection?", a: "An optional Address Book feature that makes a newly added external address wait 7 days before it can receive a withdrawal. Addresses added before it was enabled are unaffected; disabling it also starts a 7-day hold before taking effect." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-account-under-review-hold.html", t: "Coinbase account under review hold", d: "The Coinbase version of an account-level withdrawal restriction." },
      { h: "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html", t: "Kraken ACH withdrawal 7-day hold", d: "Why a bank transfer hold outlasts the trade on another exchange." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost reset", d: "What an exchange asks for when the second factor is lost or changed." }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "crypto-crypto-com-app-cronos-chain-memo",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto.com · Cronos",
    question: "Why does my Crypto.com App deposit need a memo on the Cronos POS chain, and what happens if I forget it?",
    shortQ: "Native CRO on the Cronos POS chain uses cro… addresses and needs a memo when sent to or from another exchange; Cronos EVM (0x…) and ERC-20 CRO do not need a memo, so picking the wrong network or leaving the memo blank can leave a deposit uncredited",
    title: "Crypto.com App Cronos Memo Required: Deposit Not Credited | AutoCat",
    desc: "Cronos POS chain CRO uses cro… addresses and needs a memo for exchange deposits, while Cronos EVM (0x…) and ERC-20 CRO do not. A missing memo or wrong network leaves a deposit uncredited.",
    keywords: "crypto.com memo required, cronos memo, crypto.com app deposit not credited, cro cronos pos chain memo, crypto.com cronos evm vs cronos chain, crypto.com wrong network deposit, cro deposit missing, crypto.com support memo",
    lede: "Crypto.com App supports several networks for the same asset name, and CRO is the clearest example: native CRO on the Cronos POS chain, CRO on Cronos EVM (CRC-20, <code>0x…</code> addresses) and CRO on Ethereum (ERC-20). The Cronos POS chain uses <code>cro…</code> addresses and, when the receiver is an exchange, a memo alongside the address. Mixing these up is the most common reason a CRO deposit does not appear.",
    short: [
      { b: "Cronos POS chain needs a memo for exchanges.", t: "Crypto.com App's help says depositing CRO over the Cronos POS chain requires both the address (<code>cro…</code>) and the memo to identify the deposit when it is sent to another exchange, and when withdrawing to another exchange." },
      { b: "Cronos EVM and ERC-20 do not.", t: "<code>0x…</code> addresses on Cronos EVM (CRC-20) and Ethereum (ERC-20) identify the recipient on their own; there is no memo field for them." },
      { b: "Wrong network or no memo means a manual match.", t: "The funds are on chain, but the exchange cannot credit them automatically without the memo or on the wrong network; support has to match the transaction by hand using its hash." }
    ],
    blocks: [
      {
        h: "Telling the three CRO networks apart",
        table: {
          head: ["Network", "Address format", "Memo", "Withdrawal fee (example)"],
          rows: [
            ["Cronos POS chain (native CRO)", "cro…", "Required when sending to/from another exchange", "Low (0.001 CRO in the help table)"],
            ["Cronos EVM (CRC-20)", "0x…", "Not required", "0.2 CRO in the help table"],
            ["Ethereum (ERC-20 CRO)", "0x…", "Not required", "Higher (70 CRO in the help table)"]
          ]
        },
        code: {
          lines: [
            "Crypto.com App → Accounts → Transfer → Deposit / Withdraw",
            "  select the token (e.g. CRO)",
            "  choose the network in the deposit drawer:",
            "    CRO          -> Cronos POS chain   cro1...   + MEMO required",
            "    CRO (Cronos) -> Cronos EVM         0x...     no memo",
            "    CRO (ERC20)  -> Ethereum           0x...     no memo",
            "",
            "  withdrawing to an external exchange:",
            "    paste the cro... address and that exchange's memo/tag",
            "  withdrawing to your own wallet:",
            "    tap 'no memo required for my wallet' (decentralised wallet)",
            "",
            "  whitelisting a new external address is required before withdrawing"
          ]
        }
      },
      {
        h: "Deposit not showing after a missing memo",
        p: [
          "On a memo-based chain the address alone is a shared deposit address: it belongs to the exchange, and the memo identifies which customer's account should be credited. A transaction sent to the right address without the memo arrives at the exchange's wallet but cannot be attributed automatically, so the balance does not update. Nothing is lost on chain, and the transaction hash shows where it went.",
          "The recovery is manual: contact Crypto.com support (or the receiving exchange's support) with the transaction hash, the sending address, the network and the amount, and ask for a memo-less deposit review. Exchanges usually charge a review fee and take days; the outcome depends on their policy for that asset. The same applies when the network was wrong — for example Cronos EVM CRO sent to a Cronos POS chain deposit address — the funds are at a different address than the exchange expected."
        ]
      },
      {
        h: "Avoiding the mistake next time",
        p: [
          "Check both the network and the address prefix before sending: <code>cro…</code> is Cronos POS chain and needs a memo when the recipient is an exchange; <code>0x…</code> is EVM and has no memo. When withdrawing from another exchange to Crypto.com App, choose the network that matches the deposit address App gives you, not the one with the lowest fee. A small test transfer before a large one is the cheapest insurance on any multi-network asset.",
          "Whitelisting a new external address in Crypto.com App is a separate security step: the first withdrawal to a new address must add and confirm it, and only then can funds be sent. For a self-custody wallet, tap 'No memo required for my wallet' so the App does not fill a memo the wallet does not need; for another exchange, paste that exchange's memo exactly, including any leading zeros."
        ],
        ul: [
          "<b>Memo goes with the exchange, not the chain alone.</b> A personal wallet on Cronos POS chain does not need one; another exchange does.",
          "<b>Matching network = matching address prefix.</b> cro… never equals 0x….",
          "<b>Copy the memo from the receiving exchange's deposit page.</b> A memo typed from memory is a common failure."
        ]
      }
    ],
    faq: [
      { q: "Why does Crypto.com ask for a memo on a CRO deposit?", a: "Native CRO on the Cronos POS chain uses cro… addresses where the exchange shares one deposit address among customers and the memo identifies your account. Without the memo the deposit cannot be credited automatically." },
      { q: "Does Cronos EVM CRO need a memo?", a: "No. CRO on Cronos EVM (CRC-20) uses a 0x… address that identifies the recipient on its own, and CRO on Ethereum (ERC-20) is the same. Only the Cronos POS chain deposit to another exchange needs a memo." },
      { q: "I forgot the memo on my Crypto.com deposit — what now?", a: "The funds are at the exchange's address but uncredited. Open a ticket with the transaction hash, the sending address, the network and the amount and ask for a memo-less deposit review; the exchange has to match it manually and may charge a fee." },
      { q: "What if I sent CRO on the wrong Cronos network?", a: "The funds went to an address on a different chain than the deposit the exchange expected. Contact support with the tx hash; recovery depends on whether the exchange controls the receiving address on that network and may not be possible." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo or tag missing", d: "The general memo/tag rule across exchanges and how reviews work." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange memo missing", d: "The same memo requirement for Korean exchanges and Travel Rule deposits." },
      { h: "/qa/crypto-cosmos-ibc-timeout-refund.html", t: "Cosmos IBC timeout refund", d: "Another chain where a transfer needs the right channel and memo to land." }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "crypto-metamask-portfolio-bridge-pending",
    group: "crypto",
    date: "2026-12-20",
    tag: "MetaMask · Portfolio bridge",
    question: "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
    shortQ: "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not confirmed or the chosen bridge is still relaying to the destination, and MetaMask does not hold the funds",
    title: "MetaMask Portfolio Bridge Pending: Why and What to Do | AutoCat",
    desc: "MetaMask Portfolio bridges through third-party providers. A pending bridge can be an unconfirmed source transaction, an approval or gas step, or a slow relayer; MetaMask does not hold the funds.",
    keywords: "metamask portfolio bridge pending, metamask bridge stuck, metamask bridge how long, metamask bridge failed funds, metamask portfolio bridge status, metamask bridge relayer, metamask cross chain swap pending, metamask bridge support",
    lede: "MetaMask Portfolio (and the Swap screen's cross-chain option) is an aggregator: it pulls quotes from bridges, picks one and builds the source-chain transaction. The bridge provider — not MetaMask — locks or burns your tokens on the source and delivers them on the destination. That is why a 'pending bridge' is really a question of which step is waiting and which provider is carrying it.",
    short: [
      { b: "MetaMask does not hold the funds.", t: "Once the source transaction succeeds, the tokens are with the bridge named in the quote. MetaMask only submitted the transaction; the provider relays the destination delivery." },
      { b: "Pending can be normal.", t: "Bridge times are estimates. Ethereum-to-L2 and cross-chain swaps can take minutes to tens of minutes; routes involving Bitcoin or a slow bridge can take longer." },
      { b: "Check the source transaction first.", t: "If the source transaction is still unconfirmed, the bridge has not started; if it succeeded and the destination has no delivery, you are waiting on the bridge's relayer or its refund path." }
    ],
    blocks: [
      {
        h: "The steps behind one bridge quote",
        p: [
          "A MetaMask Portfolio bridge transaction typically includes an approval (if it is an ERC-20), the bridge deposit on the source chain and then a destination transaction sent by the bridge's relayer or by you. The quote names the provider (for example a major bridge or DEX-bridge hybrid) and shows an estimated time. A pending status can be the source transaction waiting for confirmation, a destination transaction the provider has not sent yet, or a destination claim that needs a manual step in some bridges.",
          "Because the portfolio holds many tokens across networks, it is easy to look at the wrong balance: the source tokens leave before the destination tokens arrive. The activity entry for the bridge links the source transaction, and MetaMask's support page explains that delays can happen for several reasons such as network conditions and that in most cases the transfer is just delayed and will go through automatically."
        ],
        code: {
          lines: [
            "MetaMask Portfolio → Activity → the bridge entry",
            "  ├─ Source tx: status (pending / confirmed) on the source explorer",
            "  ├─ Provider: the bridge named in the quote",
            "  └─ Destination tx: appears when the bridge delivers",
            "",
            "if source tx is pending:",
            "  speed up / cancel in the wallet's activity (same nonce replacement)",
            "if source tx confirmed and no destination tx:",
            "  check the provider's explorer with the source tx hash",
            "  do NOT send a second bridge for the same amount",
            "",
            "keep: source tx hash, quote/provider name, source & destination chain"
          ]
        }
      },
      {
        h: "Why a bridge stays pending",
        table: {
          head: ["Where it is stuck", "Likely cause", "What to do"],
          rows: [
            ["Source transaction unconfirmed", "Low gas, stuck nonce, pending approval", "Speed up or cancel the transaction in MetaMask activity"],
            ["Source confirmed, provider relaying", "Bridge relayer is slow or busy", "Wait; check the provider's own explorer with the tx hash"],
            ["Destination needs a claim", "Some bridges require a manual claim on the destination", "Open the activity entry; follow the claim step if offered"],
            ["Approval step missing", "Token approval did not run and the bridge call reverted", "The source transaction failed; no bridge started — retry"],
            ["Delivered to a different token contract", "Wrapped or bridged version of the asset", "Add the token contract shown in the destination details to see the balance"],
            ["Provider reports failure", "Bridge could not fill or destination execution reverted", "Use the provider's refund or support path with the tx hash"]
          ]
        }
      },
      {
        h: "Waiting, cancelling and refunds",
        p: [
          "If the source transaction is still pending in your wallet, it has not reached the bridge. Speeding it up (same nonce, higher gas) or cancelling it is safe if the bridge deposit is not yet confirmed. Once the source transaction is confirmed, cancelling is no longer possible; the only paths are the bridge's delivery or its refund process if delivery fails. Resending a second bridge transfer for the same amount is the costliest mistake — you would send the funds twice.",
          "MetaMask's support can help locate the transaction but does not control the bridge; the provider's support and explorer are the authority for the destination delivery. If the destination balance is missing after a successful bridge, look for a wrapped or bridged token contract in the destination details rather than the native asset you expected, and add that contract to MetaMask to display the balance."
        ],
        ul: [
          "<b>Check the source tx status before anything else.</b> Pending source = your wallet, confirmed source = the bridge.",
          "<b>Wait out the estimate</b> and use the provider's explorer; do not trust a wallet's 'pending' label alone.",
          "<b>Save the quote and provider name</b> from the bridge entry for any support ticket."
        ]
      }
    ],
    faq: [
      { q: "How long can a MetaMask Portfolio bridge take?", a: "It depends on the provider and the route. Many L2 and cross-chain routes take minutes to tens of minutes; routes involving Bitcoin or congested bridges can take longer. The quote shows an estimate, and a delay is not always a failure." },
      { q: "Does MetaMask hold my funds while a bridge is pending?", a: "No. Once the source transaction confirms, the funds are held by the bridge provider named in the quote. MetaMask submitted the transaction; the provider handles the destination delivery or refund." },
      { q: "What should I do if my MetaMask bridge is stuck?", a: "Check the source transaction first. If it is pending, speed up or cancel it in the wallet. If it is confirmed, check the provider's explorer with the transaction hash and wait for delivery; do not send a second bridge transfer." },
      { q: "Why don't I see the tokens after the bridge completed?", a: "The destination may be a wrapped or bridged token contract rather than the native asset. Find the destination token contract in the bridge details and import it into MetaMask to display the balance." }
    ],
    links: [
      { h: "/qa/crypto-solana-to-base-usdc-cctp.html", t: "Solana to Base USDC via CCTP", d: "A specific cross-chain route whose attestation and mint steps decide the arrival time." },
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "USDC ERC-20 vs native bridge", d: "Why a bridged token can arrive as a different contract than the native asset." },
      { h: "/qa/crypto-jumper-lifi-bridge-route-failed.html", t: "Jumper LI.FI bridge route failed", d: "Another aggregator's bridge failure paths and how to tell which step ran." }
    ]
  },

  /* ------------------------------------------------------------------ 46 */
  {
    slug: "crypto-phantom-multichain-eth-polygon-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Phantom · Multichain",
    question: "Why does Phantom say I don't have enough ETH or POL for gas on Ethereum or Polygon?",
    shortQ: "Phantom holds each network's assets separately, so a swap or send on Ethereum pays gas in ETH on Ethereum, Polygon in POL, and Base in ETH on Base; ETH on Ethereum cannot pay a Polygon or Base fee, and SOL never pays an EVM fee",
    title: "Phantom Multichain ETH/POL Gas: Insufficient Funds Fix | AutoCat",
    desc: "Phantom supports Ethereum, Polygon, Base and more, and each network pays gas in its own token: ETH on Ethereum, POL on Polygon, ETH on Base. A balance on another chain, or SOL, cannot cover the fee.",
    keywords: "phantom insufficient funds gas, phantom polygon pol gas, phantom ethereum eth fee, phantom multichain gas token, phantom swap not enough eth, phantom base eth, phantom polygon matic pol, phantom gas fee fix",
    lede: "Phantom started on Solana and now holds Ethereum, Polygon, Base, Bitcoin and other networks in the same wallet. Each network is a separate chain with its own gas token. When Phantom refuses a transaction with 'insufficient funds' or 'not enough ETH/POL', it is usually because the gas token is missing on that specific network — not because the wallet is empty overall.",
    short: [
      { b: "Gas is paid on the network you are using.", t: "Ethereum transactions need ETH on Ethereum, Polygon needs POL, Base needs ETH on Base, BNB Chain needs BNB and Bitcoin needs BTC for its fee." },
      { b: "Balances do not cross networks.", t: "ETH on Ethereum cannot pay for a transaction on Base or Polygon, and SOL cannot pay any EVM fee; the gas token has to be on the same chain as the action." },
      { b: "Some swaps are gasless.", t: "Phantom sponsors or collects the network fee from the swapped token for some eligible swaps, but a plain send or an approval still needs the native gas token in the wallet." }
    ],
    blocks: [
      {
        h: "The gas token for each Phantom network",
        table: {
          head: ["Network", "Gas token", "Suggested balance to keep", "Notes"],
          rows: [
            ["Solana", "SOL", "~0.02 SOL", "Token accounts also need a little SOL for rent"],
            ["Ethereum", "ETH on Ethereum", "~0.002 ETH", "Most expensive L1 fees"],
            ["Polygon", "POL", "~0.5 POL", "POL replaced MATIC for gas"],
            ["Base", "ETH on Base", "~0.002 ETH", "An L2; ETH must be bridged or withdrawn on Base"],
            ["BNB Chain", "BNB", "~0.01 BNB", "BNB Smart Chain fees"],
            ["Bitcoin", "BTC", "~500 satoshis", "Fee based on transaction size"],
            ["Arbitrum / Optimism", "ETH on that L2", "~0.002 ETH", "ETH on mainnet is a different balance"]
          ]
        },
        code: {
          lines: [
            "Phantom → network selector (top of the wallet)",
            "  switch to the chain you are using, e.g. Polygon",
            "  check the native balance in that view: POL, not USDC",
            "",
            "common errors:",
            "  'Insufficient funds' on Polygon with USDC balance -> no POL for gas",
            "  'Not enough ETH' on Base with ETH on Ethereum  -> bridge ETH to Base",
            "  swap fails: reduce the amount if swapping the gas token itself",
            "",
            "to get gas:",
            "  1) withdraw the gas token from an exchange on that exact network",
            "  2) bridge a little ETH to the L2 from Ethereum via the wallet",
            "  3) use a gasless swap if Phantom offers it for that pair"
          ]
        }
      },
      {
        h: "Why the swap fails even when the token balance is there",
        p: [
          "An EVM token swap needs the native gas token twice: once for the ERC-20 approval (unless the wallet bundles it) and once for the swap itself. A wallet holding only USDC on Polygon has no POL to pay either. Swapping the native token itself (for example all of your ETH to USDC) also needs to leave enough ETH behind for the fee, so Phantom reduces the available amount to sell for Bitcoin or native swaps.",
          "Cross-chain swaps in Phantom are executed by bridge providers such as LI.FI, Mayan, Relay, deBridge or Garden, and the quote includes a network fee on the source chain plus any bridge fee. A cross-chain swap can take longer and cost more, and if it is not gasless the source chain still needs its gas token. Phantom charges a 0.85% fee on most same-network and cross-network swaps, separate from the network fee."
        ],
        ul: [
          "<b>Check the network view, not the portfolio total.</b> The wallet shows the native balance for the selected chain.",
          "<b>Keep a gas buffer.</b> A few dollars of ETH on each L2, POL on Polygon, SOL on Solana stops a failed send.",
          "<b>Withdraw from an exchange on the right network.</b> 'ETH on Base' is a network option; 'ETH' alone usually means Ethereum mainnet."
        ]
      },
      {
        h: "Polygon's POL and the MATIC migration",
        p: [
          "Polygon migrated its native gas token from MATIC to POL. On Polygon in Phantom the gas token is POL; if an older exchange or tutorial still says MATIC, the asset may have been converted at the migration or need the upgrade path. A wallet with a MATIC balance from before the migration may not cover a POL fee until it is upgraded or the network's gas token is deposited.",
          "For Bitcoin, the fee is paid in BTC and depends on the transaction size in virtual bytes, not on the amount sent; sending a small amount can cost a noticeable share of it. Phantom's fee table says a Bitcoin transaction usually needs roughly 500 satoshis for the fee, but the actual fee follows the network's current fee rate."
        ]
      }
    ],
    faq: [
      { q: "Why does Phantom say insufficient funds when I have USDC on Polygon?", a: "The gas token on Polygon is POL, not USDC. A swap or send needs a small POL balance for the network fee (and for the approval in a swap); USDC alone cannot pay it." },
      { q: "Can I use ETH on Ethereum to pay gas on Base in Phantom?", a: "No. ETH on Ethereum and ETH on Base are different balances on different chains. You need ETH on the Base network, which you can bridge from Ethereum or withdraw on Base from an exchange." },
      { q: "Which token pays gas on each Phantom network?", a: "SOL on Solana, ETH on Ethereum and on Base/Arbitrum/Optimism, POL on Polygon, BNB on BNB Chain and BTC on Bitcoin. The gas token must be on the same network as the transaction." },
      { q: "Why can't I swap my whole ETH balance to USDC in Phantom?", a: "The swap transaction itself needs ETH for gas. Phantom reduces the available amount so you keep enough of the native token for the network fee; a gasless swap can cover the fee from the token you spend when eligible." }
    ],
    links: [
      { h: "/qa/crypto-polygon-matic-pol-migration-stuck.html", t: "Polygon MATIC to POL migration stuck", d: "What to do when a pre-migration MATIC balance does not cover POL gas." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "Base network ETH not showing", d: "Why ETH sent on the wrong network does not appear in the Base balance." },
      { h: "/compare/phantom-vs-solflare-vs-backpack.html", t: "Phantom vs Solflare vs Backpack", d: "How Phantom's multichain support compares with Solana-only wallets." }
    ]
  },

  /* ------------------------------------------------------------------ 47 */
  {
    slug: "crypto-revoke-cash-gas-estimation-high",
    group: "crypto",
    date: "2026-12-20",
    tag: "Revoke.cash · Gas",
    question: "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
    shortQ: "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance to zero before a new value, the wallet's estimate simulates the token's own code, and on Ethereum mainnet every revocation is a separate paid transaction",
    title: "Revoke.cash Gas Estimation High or Failed: Why | AutoCat",
    desc: "Revoke.cash sends an approve(spender, 0) transaction per allowance. A high estimate comes from tokens that need a zero-first reset, gas estimation on unusual token code, or Ethereum mainnet fees.",
    keywords: "revoke cash gas high, revoke.cash gas estimation failed, revoke approval gas fee, usdt approve zero first, revoke unlimited allowance gas, ethereum revoke gas cost, revoke.cash error, approve spender 0",
    lede: "Revoke.cash is a dashboard that reads your token allowances and lets you reset them. It does not have any special power: a revocation is an ordinary <code>approve(spender, 0)</code> transaction (or <code>setApprovalForAll(false)</code> for NFTs) sent from your wallet. The gas number you see is the real cost of that transaction, and the estimation failures come from the token contracts themselves.",
    short: [
      { b: "Every revocation is a transaction.", t: "Each allowance reset is a transaction from your wallet to the token contract with <code>approve(spender, 0)</code>; Ethereum mainnet charges L1 gas for each one." },
      { b: "Some tokens need zero first.", t: "A few token contracts (USDT is the classic) revert when an approve changes a non-zero allowance directly to another non-zero value; the reset has to go through zero, and Revoke.cash shows that step." },
      { b: "Estimation runs the token's code.", t: "A wallet estimates gas by simulating the call against the current state. Unusual token code, a paused contract or a zero-balance edge can make the estimate high or fail even though the call would revert." }
    ],
    blocks: [
      {
        h: "What Revoke.cash is actually sending",
        p: [
          "For an ERC-20 allowance the call is <code>approve(spender, 0)</code> on the token contract, with the user as the sender. For an ERC-721 or ERC-1155 operator approval it is <code>setApprovalForAll(operator, false)</code>. For a Permit2 or an EIP-2612 allowance, the reset targets the contract that holds the allowance. The dashboard reads the chain for the current allowance and shows only those that are non-zero.",
          "On Ethereum mainnet each revocation is a separate transaction with L1 gas and, if you want it to land quickly, a priority fee. That is why revoking ten approvals can cost several dollars on a busy day. On an L2 such as Base, Arbitrum or Optimism, the same revocations cost cents. Revoke.cash supports batched revocation on chains and wallets that allow it, but many tokens still require one call per allowance."
        ],
        code: {
          lines: [
            "// what a revoke transaction looks like (ERC-20)",
            "token.approve(spender, 0);",
            "",
            "// NFT operator approval",
            "nft.setApprovalForAll(operator, false);",
            "",
            "// USDT-style tokens reject changing a non-zero allowance directly;",
            "// the safe sequence is two transactions:",
            "//   approve(spender, 0)   -> confirmed",
            "//   approve(spender, new) -> only when you actually need a new amount",
            "",
            "// gas estimate fails in a wallet when the simulated call reverts:",
            "//   token paused, spender already 0, wrong network, stale nonce",
            "// check the token on a block explorer with eth_call / simulate"
          ]
        }
      },
      {
        h: "Why the estimate is high or fails",
        table: {
          head: ["Symptom", "Cause", "What to do"],
          rows: [
            ["High gas on Ethereum", "Each revocation is an L1 transaction; busy base fee", "Revoke on an L2 where you hold the approval, or wait for lower fees"],
            ["Estimate higher than a normal approve", "Token code path for zero-first reset or extra storage writes", "Normal for that token; compare with the token's own approve cost"],
            ["Gas estimation failed", "Simulation reverted: token paused, wrong network, nonce or balance", "Switch to the token's network, fix nonce, keep a little ETH for gas"],
            ["Revocation succeeds but allowance stays", "Wrong chain or a different spender contract (Permit2)", "Confirm the network and the spender Revoke.cash listed"],
            ["Revoke.cash shows nothing", "Wallet address typo or wrong network", "Paste the address and switch to the network where the approval lives"],
            ["Batch fails", "One token in the batch reverts", "Revoke individually and find which token fails"]
          ]
        }
      },
      {
        h: "Revoking without overpaying",
        p: [
          "The most important revocation is on the chain where the risky approval lives. If you used a dApp on Base, the allowance is on Base, not Ethereum; revoking it there costs cents. Ethereum mainnet revocations are worth doing for large allowances to unknown contracts on tokens you still hold, and can wait for a quiet fee period for the rest.",
          "If a token refuses to reset, it is usually because the allowance is already zero or the contract has a custom rule; a transaction that simulates to a revert is not worth sending with a manual gas limit — it will fail and cost gas anyway. Revoke before selling or moving a token if you no longer use the dApp, and prefer exact approvals over unlimited ones when a dApp offers the choice."
        ],
        ul: [
          "<b>Use the right network.</b> An allowance is per chain; revoking on Ethereum does nothing for the Base one.",
          "<b>Keep a little gas token</b> on that chain, or the revoke transaction cannot be sent at all.",
          "<b>Check the spender address</b> in the Revoke.cash row before approving the reset; a malicious site can show a lookalike token."
        ]
      }
    ],
    faq: [
      { q: "Why is my Revoke.cash gas fee so high?", a: "Each revocation is a separate on-chain approve(spender, 0) transaction. On Ethereum mainnet that is L1 gas per allowance, and some token contracts use more gas for the reset; on an L2 the same revocations cost much less." },
      { q: "Why does Revoke.cash say gas estimation failed?", a: "The wallet simulated the approve call and it reverted, usually because the token is paused, the allowance is already zero, the wallet is on the wrong network, or the transaction's nonce or gas balance is off. Fix the condition rather than forcing a manual gas limit." },
      { q: "Why does USDT need two transactions to change an allowance?", a: "USDT's contract rejects an approve that changes a non-zero allowance directly to another non-zero value. Resetting to zero first and then setting the new amount (or leaving it at zero to revoke) is the way around it." },
      { q: "Does revoking an approval cost gas even if it fails?", a: "Yes. A failed transaction still pays gas for the computation that reverted. Simulate first and only send a revocation that would succeed." }
    ],
    links: [
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Unlimited token allowance and revoke", d: "What an unlimited approval gives a spender and how to take it back." },
      { h: "/guides/how-to-revoke-solana-token-approvals.html", t: "How to revoke Solana token approvals", d: "The Solana side: delegate approvals and how to close them." },
      { h: "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", t: "setApprovalForAll NFT drainer", d: "Why an NFT operator approval is worth revoking first." }
    ]
  },

  /* ------------------------------------------------------------------ 48 */
  {
    slug: "crypto-multisig-address-poisoning-zero-transfer",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · Address poisoning",
    question: "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
    shortQ: "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value transfer from it so it appears in transaction history; a signer who copies the lookalike address from history proposes a payment to the attacker",
    title: "Multisig Address Poisoning and Zero-Value Transfers | AutoCat",
    desc: "Address poisoning sends a zero-value transfer from a lookalike address into a multisig's history. A signer who copies it instead of the address book can propose a payment to the attacker.",
    keywords: "address poisoning multisig, zero value transfer poisoning, safe address poisoning, crypto address saver attack, lookalike address history, vanity address attack, multisig signer verification, safe transaction address book",
    lede: "Address poisoning does not break a key or a contract. It attacks the habit of copying an address from a wallet's transaction history. The attacker creates an address whose first and last few characters match an address you often send to, then sends a zero-value token transfer (or a tiny amount) from it to your wallet. Your history now shows two similar addresses, and the next time someone copies the wrong one, the payment goes to the attacker.",
    short: [
      { b: "The lookalike is in your history.", t: "A zero-value or dust transfer from a vanity address with the same prefix and suffix lands in the wallet's activity list, next to the real address you use." },
      { b: "Multisig makes it a proposal problem.", t: "In a Safe or similar multisig, one signer builds the transaction with the recipient address; if that signer copies the poisoned address, the other signers are asked to approve a payment to the attacker." },
      { b: "The full address is the check.", t: "Every signer should compare the recipient against an address book entry or a known-good full address, not against the transaction history or a block explorer's recent list." }
    ],
    blocks: [
      {
        h: "How the attack is set up",
        p: [
          "Ethereum and EVM addresses are 42 characters; matching the first four and last four hex digits by brute force is cheap, and matching six and six takes more compute but is still feasible. The attacker sends a transfer of zero (or a negligible amount) of a token the target holds or a widely held stablecoin from the lookalike address to the target. Because the transfer is valid, it appears in the target wallet's activity feed with the attacker's address attached.",
          "A multisig treasury is a high-value target. The attacker may repeat the dust transfer before a known payout date so the lookalike sits near the top of the recent history. Some variants also use a lookalike ENS name or a token symbol to make the address look more familiar. The attack succeeds only if a human copies the wrong address or approves a transaction without checking the full address.",
          "On a Safe, a proposed transaction shows the recipient address as a full hex string in the review screen and the confirmations each signer gives are on the Safe's transaction hash. A signer who only glances at the first and last characters can be fooled; one who opens the recipient in an explorer or matches it against the address book is not."
        ],
        code: {
          lines: [
            "real treasury:   0x1A2b3C4d5E6f7A8b9C0d1E2f3A4b5C6d7E8f9A0b",
            "poison address:  0x1A2b...9A0b   (same first 4 + last 4 hex digits)",
            "history shows:   0x1A2b...9A0b sent 0 USDC to treasury",
            "",
            "What to verify before signing:",
            "  1. full address — paste it into an explorer or address book",
            "  2. checksum/case — EIP-55 mixed case catches a typo",
            "  3. the Safe address book entry (the only trusted source)",
            "  4. amount, token contract and chain id",
            "",
            "Never copy a recipient from transaction history or a block explorer's",
            "'recent transfers' list; use the saved address book entry."
          ]
        }
      },
      {
        h: "What to look for in a multisig workflow",
        table: {
          head: ["Signal", "What it means", "Action"],
          rows: [
            ["Zero-value transfer in history", "Classic poisoning setup", "Do not copy that address; add the real one to the address book"],
            ["Similar prefix/suffix, different middle", "Vanity lookalike", "Compare the full string, not the edges"],
            ["Proposal recipient not in address book", "One signer may have pasted a poisoned address", "Reject or re-create the proposal from the saved address"],
            ["Lookalike ENS or token name", "Name-based poisoning", "Resolve the name yourself and compare the resolved address"],
            ["Unexpected tiny incoming transfer before a payout", "Preparing a history slot", "Warn signers; verify every payout recipient from source"],
            ["Signer approved without comment", "Approved on a glance", "Use a rule that each signer verifies the full recipient"]
          ]
        }
      },
      {
        h: "Protecting a multisig treasury",
        p: [
          "Put every recurring recipient into the multisig's address book (Safe has one) and never copy a recipient from the activity list. When a payment must go to a new address, verify it out of band — a signed message, a call to the counterparty on a known number, or a previous invoice — and send a small test payment before the full amount. The address book entry should be added only after that verification.",
          "A zero-value transfer is harmless in itself; it cannot move funds. Do not interact with the token it sent, do not approve it, and do not try to 'return' it. Some attacks also send a dust amount with a memo or a token name designed to get you to open a site; treat the transaction as noise. If a wrong proposal was already created, it needs enough signers to reject or simply be left unsigned — a multisig's protection is that one fooled signer is not enough to move funds."
        ],
        ul: [
          "<b>Compare the full address.</b> First-and-last-character checking is exactly what the attack is built for.",
          "<b>Use the address book.</b> Add recipients once, after out-of-band verification, and reuse the entry.",
          "<b>Test with a small amount</b> to a new recipient before a treasury-sized payment."
        ]
      }
    ],
    faq: [
      { q: "What is address poisoning?", a: "An attack that sends a zero-value or tiny transfer from a vanity address matching the first and last characters of an address you use, so the lookalike appears in your transaction history and can be copied by mistake." },
      { q: "Can a zero-value transfer drain a multisig wallet?", a: "No. The transfer itself moves nothing. The risk is that a signer later copies the lookalike address from history and creates a payment proposal to the attacker, which the other signers then approve." },
      { q: "How do multisig signers prevent address poisoning?", a: "Keep every recipient in the wallet's address book after out-of-band verification, and have each signer compare the full recipient address of every proposal against the address book rather than the activity history." },
      { q: "Should I interact with a poisoned token transfer or try to send it back?", a: "No. Do not approve or interact with the token; the transfer is harmless. Sending anything back only confirms the address is active and wastes gas." }
    ],
    links: [
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "The vanity-address and zero-transfer attack in plain terms." },
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe multisig threshold not met", d: "How Safe's m-of-n approval works when a proposal is waiting for signers." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting attack unknown token", d: "Why an unexpected tiny token balance appears in a wallet and what not to do with it." }
    ]
  },

  /* ------------------------------------------------------------------ 49 */
  {
    slug: "crypto-malicious-browser-extension-drain",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · Browser extension",
    question: "How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?",
    shortQ: "A browser extension can read pages, the clipboard and form input, and on a browser where a hot wallet is unlocked it can swap addresses or alter a transaction; the response is a clean device and a new seed, then revoke the approvals the attacker used",
    title: "Malicious Browser Extension Wallet Drain: Detection and Recovery | AutoCat",
    desc: "A malicious browser extension can rewrite a recipient address, read the clipboard or inject a script into the wallet page. Recovery needs a clean device, a new seed and revoking the approvals used.",
    keywords: "malicious browser extension crypto drain, wallet drainer extension, chrome extension stolen crypto, clipboard hijacker extension, extension changed my wallet address, revoke approvals after hack, fake wallet extension, browser extension crypto wallet drain",
    lede: "A browser extension runs with broad access: it can read and modify web pages, watch the clipboard, and in many cases see what you type. A wallet extension or a web wallet in the same browser shares that environment. A malicious extension does not need to break cryptography; it can replace the address you paste, inject a transaction into an approval prompt, or wait for a seed phrase to appear in a form.",
    short: [
      { b: "Extensions can alter what you see and sign.", t: "The right permission lets an extension change the page DOM, intercept the clipboard and inject scripts into the wallet page, so an address or a transaction can be swapped before you approve." },
      { b: "Seed phrase forms are the biggest target.", t: "Typing a 12 or 24-word phrase into a website, a 'wallet recovery' page or a text field exposes it to any extension that reads page input." },
      { b: "Hot wallets on that browser are exposed.", t: "A hardware wallet still asks the device for approval and shows the recipient, while a hot wallet signs inside the browser or extension; the same malicious script can prepare both." }
    ],
    blocks: [
      {
        h: "How a malicious extension drains a wallet",
        p: [
          "The common paths are address replacement (rewriting a destination address you paste into a send form or into a wallet to the attacker's address), clipboard hijacking (reading clipboard contents and overwriting a copied address), approval injection (adding an approve or a transfer to a transaction you are about to confirm), and page spoofing (showing a fake wallet popup). An extension with cookie or storage access may also steal session tokens for exchange accounts open in the same browser.",
          "A compromised legitimate extension is as dangerous as a fake one: an extension that was trusted for years can receive an update from the developer's stolen account and add the malicious code. The browser's permission model does not catch a bad update. The Chrome Web Store lists permissions per extension, but 'read and change all your data on all websites' is broad enough for every one of these attacks."
        ],
        code: {
          lines: [
            "Signs a browser or extension is tampering:",
            "  - a pasted address changes after you paste it",
            "  - a transaction in the wallet shows a different recipient or amount",
            "  - unexpected approval prompts appear on pages you did not click",
            "  - a wallet extension shows a new version or unknown extension",
            "  - clipboard content changes right after copying an address",
            "",
            "Check: chrome://extensions (or about:extensions)",
            "  - list every extension, its permissions and who published it",
            "  - remove anything you do not recognise, even if it 'looks' official",
            "  - check the wallet page at a known URL / bookmarked address"
          ]
        }
      },
      {
        h: "What to do first, in order",
        table: {
          head: ["Step", "Action", "Why"],
          rows: [
            ["1. Stop using the device for funds", "Do not sign more transactions", "The extension can alter what you are about to approve"],
            ["2. Move remaining funds from a clean device", "New seed in a hardware wallet or a clean phone", "Any seed typed into the compromised browser must be treated as exposed"],
            ["3. Revoke approvals", "Revoke.cash or the wallet's approval tool from a clean device", "The attacker may still hold token/NFT approvals it used or added"],
            ["4. Remove the extension", "Uninstall and reset browser profile if needed", "Removing it ends the active script"],
            ["5. Change exchange passwords and 2FA", "From a clean device; check active sessions", "Extensions with cookie access can take login sessions"],
            ["6. Report", "Chrome Web Store report, exchange support, police report", "Helps recovery and the issuer's review; exchanges may freeze"],
            ["7. New seed everywhere", "Never reuse the exposed seed", "Funds sent to addresses derived from it can be swept"]
          ]
        }
      },
      {
        h: "Why a hardware wallet changes the outcome",
        p: [
          "A hardware wallet shows the recipient and amount on its own screen, so an extension that rewrites the transaction in the browser does not change what the device displays unless it rewrites it before the device sees it — in which case the device's screen shows the attacker's address and you can still catch it. A hot wallet in the browser has no separate screen to compare; what you sign is what the compromised page showed you.",
          "For day-to-day safety, keep a separate browser profile (or a different browser) for crypto with no other extensions, bookmark the wallet and exchange URLs instead of searching, verify recipient addresses against the device screen, and never type a seed phrase into a web page. Extensions for wallets themselves are still needed, but each extra extension multiplies the trust you place in that browser profile."
        ],
        ul: [
          "<b>Assume any seed typed in the compromised browser is gone.</b> Move to a new seed created on a clean device.",
          "<b>Revoke before moving</b> if the attacker might still hold approvals; then transfer what remains.",
          "<b>Check what the extension could reach:</b> wallet, exchange sessions, email, password manager — rotate those credentials."
        ]
      }
    ],
    faq: [
      { q: "Can a browser extension really steal crypto from my wallet?", a: "Yes. With permission to read and change pages an extension can replace a recipient address, read the clipboard, inject a transaction into an approval prompt or read a seed phrase typed into a page. Hot wallets in that browser are exposed; a hardware wallet's own screen is the check." },
      { q: "How do I know which extension drained my wallet?", a: "List extensions in the browser and check their permissions and updates around the time of the loss. The transaction history shows the recipient and the contract called; a drainer usually leaves an approval or a transfer to an unfamiliar address." },
      { q: "Should I revoke approvals before or after moving remaining funds?", a: "If the attacker still holds approvals, revoke them first from a clean device, then move the rest of the funds to a new wallet with a new seed. Do not sign anything from the compromised browser." },
      { q: "Is a hardware wallet safe if my browser has a malicious extension?", a: "A hardware wallet displays the recipient and amount on its own screen, so a tampered transaction can be caught before signing. If you confirm a transaction whose device screen shows the attacker's address, the device cannot save you — always compare the screen." }
    ],
    links: [
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Solana wallet drainer signatures", d: "The transaction patterns a drainer asks a wallet to sign on Solana." },
      { h: "/qa/crypto-clipboard-hijacker-malware-address.html", t: "Clipboard hijacker malware address", d: "Malware that swaps a copied crypto address for its own." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Unlimited token allowance and revoke", d: "How the approvals a drainer relies on work and how to remove them." }
    ]
  },

  /* ------------------------------------------------------------------ 50 */
  {
    slug: "crypto-sim-swap-sms-2fa-recovery-lock",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · SIM swap",
    question: "My phone number was SIM swapped and my exchange account is locked — how do I recover it?",
    shortQ: "In a SIM swap the attacker ports your number to their SIM to receive SMS codes; exchanges lock withdrawals when they detect a number change or suspicious reset, and recovery needs identity verification through support plus moving every account off SMS 2FA",
    title: "SIM Swap SMS 2FA Exchange Lockout: Recovery Steps | AutoCat",
    desc: "A SIM swap moves your phone number to the attacker's SIM so SMS codes arrive there. Recovery starts with exchange support and identity checks, then moves every account off SMS 2FA.",
    keywords: "sim swap exchange recovery, sms 2fa sim swap locked, phone number swapped crypto account, exchange sms 2fa hacked, sim swap recovery steps, port out pin carrier, authenticator app instead of sms, sim swap withdrawal hold",
    lede: "SMS 2FA assumes the person holding your phone number is you. A SIM swap breaks that assumption: the attacker persuades the mobile carrier to port your number to a SIM they control, and from that moment every SMS code goes to them. Exchanges have added number-change and SIM-swap holds in response, which is why the legitimate owner often finds the account locked rather than emptied.",
    short: [
      { b: "SMS is the weak factor.", t: "A one-time code sent by text can be intercepted by anyone who controls the number; the carrier's porting process is the attacker's target, not the exchange." },
      { b: "Exchanges freeze on the signal.", t: "A changed number, a recent SIM swap report, a password/2FA reset or a withdrawal to a new address triggers a hold while support verifies the account holder." },
      { b: "Recovery starts with the carrier and support.", t: "Get the number back or a port-out lock with the carrier, contact each exchange's support with identity verification, and treat every credential as exposed until changed." }
    ],
    blocks: [
      {
        h: "What the attacker does with your number",
        p: [
          "With your number on their SIM the attacker can receive SMS codes for accounts that still use SMS 2FA, request password resets by text, and pass some exchanges' SMS verification for withdrawals or new-device logins. They often pair this with data from phishing or a breach — an email address, a partial password, a list of exchanges you use — so the first visible symptom can be a password-reset email you did not request or a withdrawal confirmation you did not make.",
          "Exchanges that support app-based authenticators, passkeys or hardware security keys are not opened by an SMS code alone. Where SMS is still the second factor, the attacker may try to add their own device or withdrawal address; exchanges now place holds after a number change or a detected SIM swap, and some require a cooling-off period before any withdrawal from a new device or address."
        ],
        code: {
          lines: [
            "what to do, in order:",
            "  1. call the mobile carrier: report SIM swap, ask for port-out lock/PIN",
            "     and the number restored to your SIM (new SIM if needed)",
            "  2. change the email password first from a clean device (email is the",
            "     root key for password resets), enable passkey/authenticator there",
            "  3. contact each exchange: account compromised / SIM swap / number changed",
            "     follow their identity verification; expect withdrawals frozen",
            "  4. remove SMS 2FA: authenticator app, passkey or hardware security key",
            "  5. revoke active sessions and API keys, check withdrawal address whitelists",
            "  6. file a police report; keep copies for exchange and carrier claims",
            "  7. check for new device logins in email and social accounts too"
          ]
        }
      },
      {
        h: "Why the exchange is locked and how support unlocks it",
        table: {
          head: ["Lock reason", "What support wants", "How long it can take"],
          rows: [
            ["Phone number changed / SIM swap flag", "Government ID, selfie verification, proof of number", "Days to a few weeks depending on the exchange"],
            ["Withdrawal hold after a new device", "Device authorisation and waiting period", "Hours to days"],
            ["2FA reset by the attacker", "Identity verification and a waiting period before 2FA removal", "Often 24 hours to several days"],
            ["Withdrawal to a new address", "Address whitelist delay after account recovery", "24–72 hours on most exchanges"],
            ["Account under review", "Compliance review of the login and withdrawal pattern", "Variable; complete the requested documents once"]
          ]
        }
      },
      {
        h: "Moving off SMS for good",
        p: [
          "After recovery, remove SMS 2FA from every account that offers another option: an authenticator app (TOTP), a passkey, or a hardware security key. Some exchanges let you keep a backup method; choose one that does not depend on the SIM. Ask the mobile carrier for a port-out PIN and an account lock, and consider a separate number or a VOIP number for accounts that still force SMS.",
          "Remember that email is the next weak point: whoever reads your email can reset passwords. Put an authenticator or passkey on the email account first, then the exchanges, then the wallet services. Exchange support will never ask for your seed phrase, a 2FA code or your password; a person who calls claiming to be support and asks for those is running the second half of the scam."
        ],
        ul: [
          "<b>Never read an SMS code to anyone</b>, even someone claiming to be from the exchange or carrier.",
          "<b>Password reset emails are the tell.</b> If you get one you did not request, change the email password first.",
          "<b>Keep a backup of TOTP secrets</b> offline; a lost authenticator is its own recovery headache."
        ]
      }
    ],
    faq: [
      { q: "What is a SIM swap attack?", a: "An attacker persuades the mobile carrier to port your phone number to a SIM they control, so they receive your SMS codes. They then use those codes to reset passwords or approve withdrawals on accounts that still rely on SMS 2FA." },
      { q: "How do I recover an exchange account after a SIM swap?", a: "Report the swap to the carrier, secure your email first from a clean device, then contact the exchange's support and complete its identity verification. Expect a withdrawal freeze while it confirms you are the account holder." },
      { q: "Why did the exchange lock my account when the attacker was the one who changed the phone number?", a: "Exchanges hold or restrict accounts when they detect a number change, a SIM-swap report, a 2FA reset or a new device, because that is the same pattern as a takeover. Support verifies the real owner before releasing the account." },
      { q: "What is the safest 2FA for a crypto exchange?", a: "A hardware security key or a passkey, with an authenticator app (TOTP) as the next best. SMS is the weakest because it depends on the phone number, which can be ported; remove SMS 2FA wherever another option exists." }
    ],
    links: [
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost reset", d: "What an exchange asks for when the second factor is lost or must be reset." },
      { h: "/qa/crypto-metamask-snap-permission-blocked.html", t: "MetaMask Snaps permission blocked", d: "Another security setting that blocks an action until the risk is reviewed." },
      { h: "/qa/crypto-exchange-api-key-ip-whitelist-error.html", t: "Exchange API key IP whitelist", d: "Locking an API key to a trusted IP so a stolen key cannot be used from elsewhere." }
    ]
  }
];
