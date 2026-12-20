#!/usr/bin/env node
/* =====================================================================
   Batch 17c (2026-12-20): fifteen crypto answers — cross-chain bridges
   (Wormhole, LayerZero, Stargate, Across), exchange operations (Binance
   P2P and Futures ADL, OKX margin, Bybit copy trading, KuCoin, Gate.io,
   Coinbase, Kraken, Upbit, Bithumb Travel Rule) and MetaMask Snaps.
   Pages 21–35 of the fifty from 250 to 300.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-wormhole-vaa-redeem-not-found",
    group: "crypto",
    date: "2026-12-20",
    tag: "Wormhole · bridge",
    question: "Why does Wormhole say the VAA is not found or already redeemed?",
    shortQ: "A Wormhole transfer is redeemed with a VAA signed by the guardians; the VAA exists only after they observe the source chain, and each VAA can be redeemed once",
    title: "Wormhole VAA Not Found or Already Redeemed: Why | AutoCat",
    desc: "Wormhole's guardians sign a VAA after seeing the source transaction. Redeem fails if the VAA is not signed yet, on the wrong chain, or already consumed on the destination.",
    keywords: "wormhole vaa not found, wormhole vaa already redeemed, wormhole redeem failed, wormhole guardian vaa, wormhole scan vaa, wormhole token bridge not received, cross chain bridge vaa stuck",
    lede: "Wormhole moves a message, not a token: a source-chain transaction emits an event, a set of guardian nodes observes it, and when a supermajority agrees they produce a VAA — a Verified Action Approval — that the destination chain accepts to mint or unlock the asset. Every failure to redeem is one of three things: the VAA does not exist yet, you are looking at the wrong one, or it has already been used.",
    short: [
      { b: "The VAA is signed after the fact.", t: "After the source transaction confirms, the guardians need time to observe and sign; until then Wormhole Scan shows the message as pending and there is no VAA to redeem." },
      { b: "A VAA is tied to its chain and emitter.", t: "The redeem checks the source chain id, the emitter address (the token bridge on that chain) and the sequence number; a VAA for another transfer or another bridge will not match." },
      { b: "Each VAA is consumed once.", t: "The destination token bridge marks the VAA as processed; a second redeem fails with “already redeemed” / “VAA already consumed”." }
    ],
    blocks: [
      {
        h: "Following one transfer end to end",
        p: [
          "The sending transaction calls the token bridge's <code>transferTokens</code> (or the wrapped-asset variant) and emits a message with a sequence number. Wormhole Scan finds it by the source transaction signature or by the emitter and sequence. The guardians watch each supported chain, sign the observation, and a VAA becomes available through the Wormhole API or the Scan page. The destination side calls <code>completeTransfer</code> (or <code>redeem</code> for native assets on some chains) with the VAA bytes.",
          "If the Scan page shows the transfer as pending, the VAA has not been produced yet; no amount of retrying on the destination will create it. If the message is available, the destination transaction can fail on the rent, the recipient token account, the gas or the VAA fields themselves — read the destination program's error rather than the source explorer."
        ],
        code: {
          lines: [
            "// fetch the VAA for a source transaction from Wormhole's public API",
            "// GET https://api.wormholescan.io/api/v1/vaas/<chain>/<emitter>/<seq>",
            "// or by transaction: /api/v1/transactions/<txHash>",
            "",
            "// the VAA bytes end up in:",
            "const vaa = Buffer.from(resp.data.vaaBytes, \"base64\");",
            "",
            "// the destination token bridge checks:",
            "// - the guardian signatures and guardian set",
            "// - chain id and emitter of the VAA",
            "// - that the VAA has not been consumed before",
            "// - the destination recipient account exists / can be created"
          ]
        }
      },
      {
        h: "Where each message fails",
        table: {
          head: ["What you see", "Meaning", "What to do"],
          rows: [
            ["Wormhole Scan: pending / no VAA", "Guardians have not signed yet or the source tx is not final", "Wait for source finality and the guardian quorum; re-check the Scan page"],
            ["“VAA not found” in a script", "Wrong chain id, emitter or sequence, or source tx not observed", "Look the transfer up on Scan by the transaction signature, not by a hand-built URL"],
            ["“Already redeemed” / “VAA already consumed”", "Someone (possibly an automatic relayer) redeemed it", "Check the destination explorer for the mint / unlock transaction; the asset is already at the recipient"],
            ["Destination tx fails on recipient account", "Recipient token account missing or wrong program", "Create the associated token account or use the portal's auto-create path"],
            ["Unsigned VAA / guardian set", "Signatures are from an expired or unknown guardian set", "Fetch the VAA again; old cached VAAs can reference a retired guardian set"],
            ["Asset not credited despite success", "The transfer was a wrapped asset minted to another program", "Check the wrapped mint address the bridge created for the source asset"]
          ]
        }
      },
      {
        h: "Safety and the “recovery” trap",
        p: [
          "A Wormhole transfer that has a valid VAA does not need a third-party recovery service. The redeem is a normal instruction with public inputs: anyone can submit it on behalf of the recipient, and the asset always goes to the recipient encoded in the VAA. Tools that ask you to connect a wallet and “recover a stuck Wormhole transfer” for a fee are usually trying to get the redeem signed with your account or to drain approvals.",
          "Also check which bridge you actually used: Wormhole Connect routes through multiple underlying bridges (Portal, native asset bridges, and others), and the VAA belongs to the route that moved the token. A transaction that looks like a Wormhole message but went through a different bridge will not be redeemable on the Wormhole token bridge, and vice versa."
        ],
        ul: [
          "<b>Read the Scan page first.</b> It shows the signed VAA, the chain, the emitter and whether the destination has redeemed it.",
          "<b>Check destination before retrying.</b> If the VAA is already consumed, the asset is at the recipient; a retry only burns fees.",
          "<b>Keep the source transaction signature.</b> It is the key to finding the VAA even if your wallet history is cleared.",
          "<b>Never share a seed phrase with a recovery service.</b> A redeem needs only a normal transaction signature from the destination wallet."
        ]
      }
    ],
    faq: [
      { q: "What is a VAA in Wormhole?", a: "A Verified Action Approval: a message signed by a supermajority of Wormhole's guardian nodes confirming that an event happened on the source chain. The destination chain's Wormhole or token bridge contract accepts the VAA to mint or unlock the asset." },
      { q: "How long does it take a Wormhole VAA to appear?", a: "Usually seconds to a few minutes after the source transaction reaches the confirmation level each chain requires. During congestion or a chain halt it can be longer; Wormhole Scan shows the transfer as pending until the guardians sign." },
      { q: "Why does it say the VAA was already redeemed?", a: "Each VAA can be processed only once. If a relayer or another transaction already called the redeem on the destination, the asset is already at the VAA's recipient; check the destination explorer before trying again." },
      { q: "Can I redeem a Wormhole transfer from a different wallet?", a: "Yes. The redeem instruction is permissionless — the asset always goes to the recipient encoded in the VAA — so any wallet that pays the destination gas can submit it. It does not need the sender's key." },
      { q: "The source transaction succeeded but no tokens arrived. What now?", a: "Find the transfer on Wormhole Scan by the source transaction signature. If the VAA is pending, wait; if it is available but not redeemed, submit the redeem on the destination; if it is already consumed, look up the destination redeem transaction to see where the tokens went." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a lock-and-mint bridge proves a source transfer on the destination chain — the VAA's job." },
      { h: "/qa/crypto-cosmos-ibc-timeout-refund.html", t: "Cosmos IBC timeout and refund", d: "Another message-based bridge: what a timeout means and when the origin chain refunds." },
      { h: "/qa/crypto-layerzero-lz-scan-inflight-stuck.html", t: "LayerZero transfer stuck Inflight", d: "The LayerZero equivalent: a message delivers only after the destination executor runs it." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH on a bridge not showing", d: "When a bridge transfer succeeded but the token is on a chain the wallet is not showing." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-layerzero-lz-scan-inflight-stuck",
    group: "crypto",
    date: "2026-12-20",
    tag: "LayerZero · bridge",
    question: "Why is my LayerZero transfer stuck as Inflight on LayerZero Scan?",
    shortQ: "LayerZero delivers a message only after DVNs verify the source transaction and an executor runs lzReceive on the destination; Inflight means one of those two steps has not finished",
    title: "LayerZero Transfer Stuck Inflight on lzScan: Why | AutoCat",
    desc: "LayerZero Scan marks a transfer Inflight while DVNs verify the source message and the executor delivers it. Low destination gas, a paused route or a failed lzReceive keeps it there.",
    keywords: "layerzero inflight stuck, layerzero scan inflight, lzscan stuck message, layerzero lzreceive failed, layerzero dvn verification, layerzero destination gas, stargate layerzero stuck, layerzero retry payload",
    lede: "LayerZero is a messaging protocol: the token you bridge is moved by a message that has to be verified on the destination chain and then executed there. LayerZero Scan (lzScan) shows a transfer as Inflight from the source transaction until the destination <code>lzReceive</code> is executed. Being Inflight is normal for a short while; being stuck usually means the destination execution ran out of gas or the message failed and needs a retry.",
    short: [
      { b: "Two steps have to finish.", t: "First the configured DVNs observe the source transaction and commit a verification; then an executor calls <code>lzReceive</code> on the destination with the message and enough gas." },
      { b: "Low destination gas leaves it Inflight.", t: "If the native fee you paid did not cover enough gas for the destination call, the executor's transaction reverts and the message stays unexecuted." },
      { b: "A failed payload can be retried.", t: "Scan shows the payload as failed or stored; a retry (paying destination gas to the executor or calling the endpoint's retry/compose path) can complete it without re-bridging." }
    ],
    blocks: [
      {
        h: "What LayerZero Scan is telling you",
        p: [
          "Each row on lzScan is one nonce of one pathway (source chain → destination chain, from one endpoint). The status moves from <code>INFLIGHT</code> to <code>DELIVERED</code> when the destination transaction executes. Expanding the row shows the source transaction, the destination transaction (if any), the DVN verification transactions and any compose or native drop that still has to run. A row with no destination transaction yet is waiting on DVNs or the executor; a row with a reverted destination transaction is a <code>lzReceive</code> that ran out of gas or failed inside the application.",
          "DVN verification time depends on the source chain's finality and the DVN's own logic. Some pathways use multiple DVNs and need all of them; one slow DVN keeps the whole transfer Inflight. A destination chain that is halted or congested also delays the executor."
        ],
        code: {
          lines: [
            "// LayerZero Scan API: look up a source transaction",
            "// GET https://scan.layerzero-api.com/v1/messages/tx/<sourceTxHash>",
            "",
            "const msg = (await res.json()).data[0];",
            "console.log(msg.status.name);      // INFLIGHT | DELIVERED | FAILED",
            "console.log(msg.pathway);           // e.g. Optimism -> Base",
            "console.log(msg.destination.tx?.txHash);",
            "console.log(msg.destination.lzReceive?.status);",
            "",
            "// for a message that failed on the destination, the Scan page",
            "// offers a retry that pays extra destination gas to the executor"
          ]
        }
      },
      {
        h: "Why a message stays Inflight",
        table: {
          head: ["Cause", "What Scan shows", "Fix"],
          rows: [
            ["Source chain not final yet", "No DVN verification transactions", "Wait for the source chain's finality level"],
            ["DVN slow or offline", "Some verifications present, not all", "Wait; if a DVN is down, the pathway's other DVN set may not help — LayerZero's docs show the configured set"],
            ["Destination gas too low", "Destination tx reverted with out of gas / lzReceive failed", "Retry the payload with extra gas from the Scan page or the app's retry function"],
            ["Application's lzReceive reverts", "Destination tx failed with the app's error", "Read the app error; a failed message can be retried once the cause is fixed"],
            ["Compose / native drop missing", "Message delivered but compose step pending", "The executor's compose transaction runs after delivery; check the compose status"],
            ["Destination chain congestion / halted", "No destination tx though verified", "Wait for the chain; do not send a second bridge transaction"],
            ["Wrong destination address", "Delivered to the encoded recipient, which cannot handle it", "If the message was delivered, it cannot be re-addressed; bridges validate the recipient from the source tx"]
          ]
        }
      },
      {
        h: "Retrying instead of bridging again",
        p: [
          "A LayerZero message can be executed only once. If the destination call reverted, the message is not lost: the endpoint stores the payload hash and the app or the executor can call <code>lzReceive</code> again with a fresh gas allowance. The LayerZero Scan page has a “retry” action for messages with a failed execution; it asks for a small extra fee to cover destination gas. Sending a new bridge transaction starts a second nonce and leaves the first message still pending; you then have two transfers in flight and twice the fees.",
          "On the application side — Stargate, an OFT token or a custom OApp — the retry is usually the app's own “complete transfer” or “retry” button. If the app does not expose one, the endpoint's <code>lzReceive</code> can be called directly with the message bytes and the proof from Scan, paying destination gas. The recipient of the message is fixed by the source transaction, so a retry cannot send the tokens to a different wallet."
        ],
        ul: [
          "<b>Expand the row.</b> Source tx, DVN tx, destination tx and compose status tell you which step is missing.",
          "<b>Check the destination transaction's revert.</b> An out-of-gas error or an app error is the difference between retry and wait.",
          "<b>Pay enough destination gas upfront.</b> Quotes from the bridge include destination gas; a manual quote with the minimum often fails on the first try.",
          "<b>Do not re-bridge without checking.</b> A second transaction means a second nonce and every fee paid twice."
        ]
      }
    ],
    faq: [
      { q: "What does Inflight mean on LayerZero Scan?", a: "The source transaction is confirmed and the message exists, but the destination lzReceive has not executed yet. It is waiting on DVN verification or on the destination executor's transaction." },
      { q: "How long does a LayerZero transfer take?", a: "Usually seconds to a few minutes depending on the source chain's finality and the DVN set. If it stays Inflight much longer than that, expand the Scan row: a missing destination transaction or a reverted one says which step stalled." },
      { q: "My LayerZero destination transaction failed. Are my tokens lost?", a: "No. The message is stored and can be retried with enough destination gas. The LayerZero Scan page or the app's retry function executes the same message again; the recipient is fixed by the source transaction." },
      { q: "Why did lzReceive run out of gas?", a: "The native fee paid on the source covered a destination gas amount set in the message options; if the destination call needs more than that (a complex app, a compose step, a busy chain), the executor's transaction reverts." },
      { q: "Should I send a new bridge transaction if the first is stuck?", a: "Check the first transfer on LayerZero Scan first. If it is waiting only on verification or a retry, a second transfer adds a second nonce and fees without speeding up the first." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a message-based bridge verifies a source transaction and delivers it on the destination chain." },
      { h: "/qa/crypto-wormhole-vaa-redeem-not-found.html", t: "Wormhole VAA not found or already redeemed", d: "The Wormhole version of the same problem: the message exists only after the guardians sign it." },
      { h: "/qa/crypto-stargate-bridge-dst-gas-low.html", t: "Stargate dst gas too low", d: "The Stargate failure behind many LayerZero Inflight rows, and how to pick the gas option." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum withdrawal's 7-day challenge period", d: "A different bridge delay: the canonical L2 exit that waits on a fault-proof window instead of a message." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-stargate-bridge-dst-gas-low",
    group: "crypto",
    date: "2026-12-20",
    tag: "Stargate · bridge",
    question: "Why does a Stargate bridge transaction fail with “dst gas too low” or deploy/get stuck on the destination?",
    shortQ: "Stargate pays for the destination lzReceive call out of the destination gas option you set; too little gas makes the destination transaction revert and the transfer wait for a retry",
    title: "Stargate Bridge “Dst Gas Low” Error: How to Fix | AutoCat",
    desc: "Stargate bridges with LayerZero. A destination gas option that is too low makes the destination lzReceive revert, leaving the transfer Inflight until you retry with more gas.",
    keywords: "stargate dst gas low, stargate destination gas error, stargate bridge stuck, layerzero dst gas low, stargate v2 destination gas, stargate bridge failed destination, lzReceive out of gas stargate",
    lede: "Stargate runs on LayerZero, so every Stargate bridge is a source transaction plus a destination message call. The bridge quotes a native fee that includes two gas budgets: the source transaction the user signs and the destination <code>lzReceive</code> the executor will send. If the destination budget is set too low — often because a manual quote or a custom integration asks for the minimum — the destination call runs out of gas and the transfer sits until it is retried.",
    short: [
      { b: "The fee covers destination gas.", t: "Stargate's quote returns the native fee for the source chain and the destination gas option; the destination executor is paid from that same fee to call lzReceive." },
      { b: "Too little gas reverts on arrival.", t: "If the destination call needs more gas than the option allowed, lzReceive runs out of gas, the message is stored, and the bridge does not complete." },
      { b: "Retry with more gas.", t: "The transfer is not lost: retry the message on LayerZero Scan or the Stargate page with a larger destination gas allowance; only the extra destination fee is paid." }
    ],
    blocks: [
      {
        h: "Where the destination gas option comes from",
        p: [
          "In Stargate v2 the bridge quote takes the destination chain, the amount and a <code>dstGasForCall</code>-style option. A plain transfer needs enough gas to credit the recipient; a transfer that also executes a compose call on the destination needs more because the destination contract does extra work. The SDK's <code>createQuote</code> returns a <code>nativeFee</code> that already accounts for the option you passed, and the UI picks a default sized for a standard transfer.",
          "A script that hardcodes the minimum option or reuses a quote from another route (a compose transfer's gas, a different destination contract) is the usual cause. The destination transaction then fails with an out-of-gas error and the relay keeps reporting the message pending. On some chains the destination endpoint also charges a small native drop or messaging fee that must be included in the option."
        ],
        code: {
          lines: [
            "// Stargate v2 (LayerZero) quote shape, simplified",
            "const quote = await createQuote(sdk, {",
            "  srcChainKey: \"ethereum\",",
            "  dstChainKey: \"base\",",
            "  srcToken: \"USDC\",",
            "  dstToken: \"USDC\",",
            "  srcAddress: userAddress,",
            "  dstAddress: userAddress,",
            "  amount: 100_000000n,          // 100 USDC, 6 decimals",
            "  dstGasForCall: 200_000n,      // not 0 even for a plain transfer",
            "});",
            "",
            "console.log(quote.nativeFee);",
            "// if destination executes app logic, raise dstGasForCall",
            "// and re-quote: nativeFee grows with the gas option"
          ]
        }
      },
      {
        h: "Reading the stuck transfer",
        table: {
          head: ["What happens", "Where you see it", "What to do"],
          rows: [
            ["Destination tx reverted out of gas", "LayerZero Scan row: destination tx with failed status; Stargate page shows pending", "Retry the message with higher destination gas"],
            ["Source tx succeeded, no destination tx yet", "Scan: Inflight with DVN verifications pending", "Wait for DVNs and the executor; if too long, check the DVN step"],
            ["Stargate page: “in-flight” for a long time", "Message is verified but executor's first attempt reverted", "Use Scan's retry; a second bridge transaction is not needed"],
            ["Error “dst gas too low” before signing", "The quote/SDK rejects the option", "Raise dstGasForCall and re-quote; pay the new nativeFee"],
            ["Message delivered but no tokens at recipient", "Destination tx succeeded; recipient wrong or wrapped asset", "Check the destination explorer and the wrapped mint address"],
            ["Compose step failed", "Scan shows message delivered, compose pending/failed", "Retry the compose call; partially received funds stay in the intermediate contract"]
          ]
        }
      },
      {
        h: "Preventing it before you sign",
        ul: [
          "<b>Use the app's quote.</b> The Stargate website sizes the destination gas for the transfer type; copy the values rather than the minimum.",
          "<b>Re-quote after changing gas.</b> The native fee is the sum of source and destination gas; changing the option changes the fee you must attach.",
          "<b>Keep the source wallet funded for the fee.</b> The native fee is paid on the source chain in its gas token (ETH, MATIC, etc.), separate from the token being bridged.",
          "<b>Check the destination address format.</b> A recipient address that is not valid for the destination chain produces a failure after the bridge, not before it.",
          "<b>Do not double-bridge to “push” a stuck transfer.</b> Retry the original message; a second bridge pays everything twice."
        ]
      }
    ],
    faq: [
      { q: "What does “dst gas too low” mean on Stargate?", a: "The destination gas allowance in the LayerZero message options is smaller than the gas the destination lzReceive call needs. The destination execution therefore runs out of gas and the transfer waits until the message is retried with more gas." },
      { q: "Is my bridged money lost if the destination transaction failed?", a: "No. The message is stored on LayerZero's endpoint and can be retried. The funds stay in the bridge's intermediate state until the destination call executes; a retry completes the transfer to the recipient fixed in the source transaction." },
      { q: "How do I retry a stuck Stargate transfer?", a: "Open the transfer on LayerZero Scan, expand the row, and use the retry action to pay extra destination gas to the executor. The Stargate app's activity page also links the pending transfer to the same retry flow." },
      { q: "Does a Stargate transfer need destination gas even if I am only sending tokens?", a: "Yes. Even a plain transfer mints or unlocks tokens on the destination, which is an on-chain call that needs gas. The destination gas option can be small for a simple transfer but never zero." },
      { q: "Why does the original amount arrive lower than I sent?", a: "Stargate charges a pool fee and a native fee. The pool fee is a percentage of the amount and the native fee is paid in the source chain's gas token; the destination amount is the input minus the pool fee." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "The lock-and-mint bridge model and how the destination call is paid for." },
      { h: "/qa/crypto-layerzero-lz-scan-inflight-stuck.html", t: "LayerZero transfer stuck Inflight", d: "How LayerZero Scan shows DVN verification and the executor step that follows." },
      { h: "/qa/crypto-wormhole-vaa-redeem-not-found.html", t: "Wormhole VAA not found", d: "A different bridge protocol's pending state and why a retry is safer than re-bridging." },
      { h: "/errors/transaction-simulation-failed.html", t: "Transaction simulation failed", d: "How to read a revert before signing, so a destination gas problem is caught early." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-across-bridge-relayer-fill-delay",
    group: "crypto",
    date: "2026-12-20",
    tag: "Across · bridge",
    question: "Why is my Across bridge transfer taking longer than the usual few seconds?",
    shortQ: "Across relayers front the destination funds and are repaid later; a transfer waits when no relayer has inventory for the route, the amount exceeds their limit, or the chain is congested",
    title: "Across Bridge Slow or Delayed: Why a Transfer Waits | AutoCat",
    desc: "Across is usually filled in seconds by relayers. Delays come from relayer liquidity or size limits on the route, source-chain finality, or a slow fill that refunds on the origin.",
    keywords: "across bridge slow, across bridge delayed, across relayer fill, across bridge stuck, across slow fill refund, across bridge pending, intent bridge relayer liquidity, across destination chain",
    lede: "Across is an intent-style bridge. You deposit tokens on the source chain with a quote that promises an amount on the destination. A relayer sees the deposit and immediately pays you on the destination out of its own inventory, then later gets reimbursed from the source chain. That is why a fill can land in seconds — and why a transfer can wait when no relayer is willing to front it.",
    short: [
      { b: "Relayers front the money.", t: "They pay on the destination first and reclaim from the source deposit after it settles; the speed depends on whether a relayer has inventory and appetite for your route and size." },
      { b: "Size and route limits matter.", t: "Small routes or amounts larger than a relayer's remaining limit wait longer, or fill via the slower “slow fill” path that pays out after the source chain finalizes." },
      { b: "A slow fill is automatic.", t: "If no relayer fills within the protocol's window, the deposit can be refunded on the origin chain or filled later; the destination amount is guaranteed by the quote." }
    ],
    blocks: [
      {
        h: "How a fill is supposed to happen",
        p: [
          "A deposit records the input token, the output token on the destination, the recipient, the quote's fee and a fill deadline. Relayers watch deposits across chains; one with sufficient inventory on the destination sends the fill transaction almost at once, often within the next block. The user gets the destination asset right away, and the relayer is repaid from the source deposit once that deposit is finalized and proven on the destination.",
          "Because the relayer takes the finality risk, its willingness depends on the source chain's finality time (fast on L2s, minutes on Ethereum mainnet), the size of the deposit relative to its balance on the destination, and whether the route is open. On a bad day — a congested chain or a new route — the same transfer that usually took five seconds can sit for minutes."
        ],
        table: {
          head: ["What you see", "What is happening", "What to do"],
          rows: [
            ["Source tx confirmed, no destination fill", "No relayer has picked it up yet", "Wait; check the deposit on Across's explorer for relayer status"],
            ["Deposit status: filled after a few minutes", "A relayer filled late or via slow fill", "Nothing — the destination asset is delivered"],
            ["Deposit status: expired / refunded", "No fill before the deadline", "Claim the refund on the origin chain; then bridge again or use another route"],
            ["Destination amount smaller than quoted", "Fee or price impact on the quoted route", "Check the quote breakdown; the quote locks the minimum received"],
            ["Deposit stuck at “deposited” on a halted chain", "The source chain or destination chain is halted/paused", "Wait for the chain; do not deposit again"],
            ["Wallet shows no tokens on destination", "Filled to a different address, or wrong destination token", "Look up the deposit on Across's explorer by the source transaction"]
          ]
        }
      },
      {
        h: "Checking a deposit on Across",
        p: [
          "Across's explorer lists deposits by source transaction and shows their status: pending, filled (with the destination transaction), expired or refunded. The deposit id is derived from the source transaction; the explorer links both sides. If the status is filled, the tokens are at the recipient and any “missing” balance is a wallet or network display issue. If it expired unfilled, the deposit is refundable on the source chain: a transaction from the depositor's wallet returns the input minus the settlement fee.",
          "A common confusion is the destination token. A quote between two chains can output the native asset or a bridged version (for example USDC vs USDC.e), and the output token address differs by chain. The explorer names the mint that was delivered; add that token to the destination wallet if it is not shown."
        ],
        code: {
          lines: [
            "// Across API (public): look up deposits by a source transaction",
            "// GET https://api.across.to/api/deposits?transactionHash=<sourceTx>",
            "",
            "const d = (await res.json()).deposits[0];",
            "console.log(d.depositStatus);     // filled | pending | expired",
            "console.log(d.destinationChainId, d.destinationToken);",
            "console.log(d.fillTx);            // destination transaction when filled",
            "",
            "// if expired and unfilled, the depositor can refund on the",
            "// origin chain through the SpokePool; the quote's deadline",
            "// and fillDeadline are in the deposit record"
          ]
        }
      },
      {
        h: "When to refund and bridge again",
        ul: [
          "<b>Wait past the fill deadline first.</b> A refund before the deadline is not possible; the deposit can still be filled by a relayer.",
          "<b>Check the source transaction on the explorer.</b> If the deposit transaction reverted, no deposit exists and no relayer will fill it.",
          "<b>Claim the refund from the same wallet.</b> The refund goes to the depositor on the origin chain; another wallet cannot claim it.",
          "<b>Pick a smaller amount or a different route.</b> Relayer inventory limits are per route and token; splitting or using a more liquid route often fills faster.",
          "<b>Do not bridge twice before checking.</b> A second deposit while the first is still pending gives two deposits and no guarantee the second is faster."
        ]
      }
    ],
    faq: [
      { q: "How long does an Across bridge transfer usually take?", a: "Most fills land in seconds to a couple of minutes because a relayer pays on the destination immediately. The source chain's finality still matters for the relayer's risk, so Ethereum mainnet deposits can take a little longer than L2 deposits." },
      { q: "What is a slow fill in Across?", a: "If no relayer fills the deposit before its fill deadline, the protocol allows a slower fill path that pays out from the deposit proof after the source chain finalizes. If the deposit expires unfilled, the depositor can claim a refund on the origin chain." },
      { q: "Why didn't a relayer fill my Across deposit?", a: "No relayer had enough inventory on the destination for that route and size, the fee was too low for the finality risk, or the destination chain was congested or paused. It may still fill before the deadline; after expiry, refund it." },
      { q: "How do I refund an expired Across deposit?", a: "Open the deposit on Across's explorer and use the refund action, or call the SpokePool's refund on the origin chain from the depositing wallet. The refund returns the input token minus the settlement fee." },
      { q: "Can I recover an Across transfer sent to the wrong address?", a: "The recipient is fixed in the deposit and the fill pays that address. If it was a valid destination address that you control, add the delivered token to that wallet; if it was not, the funds are at the encoded address and cannot be re-addressed." }
    ],
    links: [
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal's 7-day challenge period", d: "The canonical L2 exit that waits on a fault-proof window rather than a relayer." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Intent bridges against lock-and-mint bridges, and who carries the finality risk." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "Why relayer inventory on the destination is the real limit on how fast a bridge fills." },
      { h: "/qa/crypto-stargate-bridge-dst-gas-low.html", t: "Stargate dst gas too low", d: "A different bridge's stuck transfer caused by destination execution gas." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-binance-p2p-appeal-frozen-order",
    group: "crypto",
    date: "2026-12-20",
    tag: "Binance · P2P",
    question: "How do I appeal a Binance P2P order that is frozen or disputed?",
    shortQ: "A Binance P2P order freezes the seller's crypto in escrow while the buyer pays; if the parties disagree, either side opens an appeal and Binance support decides with the payment proof",
    title: "Binance P2P Appeal: Frozen or Disputed Order Steps | AutoCat",
    desc: "A frozen Binance P2P order is in escrow during payment or an appeal. Open the appeal from the order, upload payment proof, never release before payment and never go off platform.",
    keywords: "binance p2p appeal, binance p2p order frozen, binance p2p dispute, binance p2p stuck appeal, binance p2p release crypto, binance p2p buyer not paying, binance p2p appeal time",
    lede: "In a Binance P2P trade the seller's crypto is held by Binance in escrow and only released to the buyer when the seller confirms payment (or Binance decides in an appeal). While a trade is in payment or in an appeal, both the crypto and the fiat side are frozen by the platform. The appeal process is the only path to a decision; what matters is the evidence you upload inside it.",
    short: [
      { b: "Frozen means escrow.", t: "The seller's crypto is locked in Binance's escrow while the order is open; neither side can move it until the seller releases it or support resolves an appeal." },
      { b: "Open the appeal from the order.", t: "In Orders → P2P → the order, choose Appeal / Contact support and describe what went wrong; the order stays frozen until the appeal is closed." },
      { b: "Payment proof decides it.", t: "Upload the bank or payment receipt with the exact amount, time, payer name and reference; a screenshot of a chat or a promise to pay is not proof." }
    ],
    blocks: [
      {
        h: "What each side should do in an appeal",
        table: {
          head: ["Situation", "Your evidence", "Do not"],
          rows: [
            ["Buyer paid, seller has not released", "Bank statement or payment app receipt showing the exact amount and the payee matching the seller's name; transaction reference", "Cancel the appeal after a seller's chat promise; do not pay a second time outside the order"],
            ["Seller received no payment", "Bank statement showing no credit, name mismatch details", "Release the crypto before the fiat clears"],
            ["Buyer clicked “cancel” after paying", "Payment receipt with timestamp; order chat where the seller asked to wait", "Send money again; the appeal can restore the trade"],
            ["Payment made to a wrong account", "Proof of the wrong transfer and the chat showing the account detail came from the other side", "Ask the other party to settle off platform"],
            ["Account got a risk-control notice", "Screenshot from Binance with the case number and time", "Open multiple appeals or new orders in the same period"]
          ]
        },
        note: "Upload original files (PDF/photo) rather than cropped screenshots: Binance's reviewers look for the bank reference, the date and the counterparty name in one document."
      },
      {
        h: "Timeline and what happens to the money",
        p: [
          "An appeal usually pauses the trade's payment timer and notifies both parties. Support may ask each side for additional evidence in the order chat; the answers are read by a reviewer. If the appeal finds the buyer paid, the escrow releases the crypto to the buyer; if it finds no valid payment, the crypto stays with the seller (or is returned to the seller's Binance balance) and the order is cancelled. The buyer's fiat payment, if already made to a bank account, is a matter between the buyer and the bank — Binance cannot reverse a bank transfer, which is why the proof review is strict.",
          "The frozen state is not a penalty: a trade under appeal shows frozen while the escrow is held. If the order is not frozen and the seller's assets still cannot be withdrawn, that is a separate risk-control hold on the account, not this order's escrow."
        ],
        code: {
          lines: [
            "// Binance P2P order statuses you may see in the order list:",
            "// PENDING_PAYMENT   buyer has not paid yet",
            "// PAID              buyer marked paid; seller must verify",
            "// APPEALING         dispute open; escrow frozen",
            "// COMPLETED         released to buyer",
            "// CANCELLED         returned to seller",
            "// The order chat is where Binance support asks for documents;",
            "// never move the conversation to Telegram or WhatsApp."
          ]
        }
      },
      {
        h: "Protecting yourself from the common scams",
        ul: [
          "<b>Never release before the fiat is in your account.</b> A bank “pending” notification or a screenshot is not a cleared payment; wait for your own bank's record.",
          "<b>Match the payer name.</b> Binance requires the buyer's verified name on the transfer; a third-party transfer is a dispute waiting to happen.",
          "<b>Keep it in the order.</b> Payment outside Binance, a “platform fee” in a chat, or a support agent on Telegram are all scam patterns.",
          "<b>Do not cancel a paid order.</b> Cancelling after paying hands the seller their crypto back and leaves the appeal harder; open an appeal instead.",
          "<b>Check appeal messages inside Binance.</b> Genuine support writes in the order chat and the official appeal page, never asks for a seed phrase or an OTP."
        ],
        warn: "A “Binance P2P support” account that messages you first on Telegram, WhatsApp or X is not Binance. The appeal stays inside the Binance app's order screen and the official support chat."
      }
    ],
    faq: [
      { q: "Why is my Binance P2P order frozen?", a: "The seller's crypto is escrowed while the order is in payment or under appeal. Binance holds the asset until the seller releases it or a support reviewer decides the appeal." },
      { q: "How do I open a Binance P2P appeal?", a: "Go to Orders → P2P, open the trade and choose Appeal or Contact support. Describe the issue and upload the bank receipt or payment proof with the amount, time, payer and reference; the order stays frozen while the appeal is open." },
      { q: "How long does a Binance P2P appeal take?", a: "It depends on how fast both sides upload evidence and how busy support is; it can range from under an hour to a couple of days. Answer the reviewer's requests in the order chat promptly so it does not stall." },
      { q: "What if the buyer clicked cancel after paying?", a: "Open or continue the appeal and upload the payment proof. If the payment was made to the seller's verified account during the trade, support can review it and proceed with the order." },
      { q: "The buyer paid a third account, not mine. What should I do?", a: "Do not release. Binance's P2P rules require the buyer to pay from an account in the buyer's verified name; a third-party payment is a typical dispute or scam pattern. State it in the appeal and upload your statement showing no credit." }
    ],
    links: [
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance withdrawal network congestion", d: "Why a Binance withdrawal can be delayed after the trade, and how to check network status." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange deposit minimum not credited", d: "Another exchange balance issue: when a deposit below the minimum does not arrive." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange deposit without memo", d: "The Korean exchange equivalent of an escrow/credit problem, and how recovery works there." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How a fake “support” address or a lookalike wallet address is used to steal a transfer." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-binance-futures-adl-auto-deleveraging",
    group: "crypto",
    date: "2026-12-20",
    tag: "Binance · Futures",
    question: "What is Binance Futures ADL (auto-deleveraging), and why was my position closed?",
    shortQ: "ADL is Binance's last-resort step when the insurance fund cannot cover a liquidation: it force-closes the most profitable, highest-leverage opposing positions at a fair price",
    title: "Binance Futures ADL Auto-Deleveraging Explained | AutoCat",
    desc: "Auto-deleveraging closes profitable opposing positions when a bankruptcy cannot be covered by the insurance fund. Your ADL queue rank depends on profit and leverage.",
    keywords: "binance adl, binance auto deleveraging, binance futures adl indicator, binance adl explained, binance position closed adl, insurance fund liquidation, adl ranking leverage profit",
    lede: "Liquidation on Binance Futures normally works through the liquidation engine: part of the margin is taken, a liquidation fee is charged and the remainder goes back to the trader. When the market moves so fast that the engine cannot close a position at a price better than the bankruptcy price, the loss can exceed the trader's margin. The insurance fund covers that gap; when even the insurance fund cannot, Binance uses Auto-Deleveraging (ADL) on the winning side of the trade.",
    short: [
      { b: "ADL closes the winners.", t: "Instead of hunting for liquidity to close an insolvent position, the exchange force-closes opposing positions that are in profit at the insolvent position's bankruptcy price." },
      { b: "Profit and leverage set your rank.", t: "Each position gets an ADL ranking from its profit percentage and effective leverage; the highest-ranked positions are reduced first, shown as the ADL indicator bars in the position panel." },
      { b: "It cannot be turned off.", t: "ADL is a condition of using the exchange's futures product; the only way to lower your priority is less leverage and taking profit, which lowers your ranking." }
    ],
    blocks: [
      {
        h: "The liquidation pipeline and where ADL sits",
        table: {
          head: ["Step", "What happens", "Who pays"],
          rows: [
            ["Mark price crosses the liquidation price", "Position enters the liquidation engine", "Trader's margin"],
            ["Engine can close at a price better than bankruptcy price", "Normal liquidation; fees and remaining margin settled", "Trader's margin + liquidation fee"],
            ["Closing would be worse than bankruptcy price", "Loss exceeds margin; insurance fund covers the gap", "Insurance fund"],
            ["Insurance fund insufficient for the gap", "ADL: opposing profitable positions closed at the bankruptcy price", "Profitable traders on the other side"],
            ["Any residual after ADL", "Cleared at the bankruptcy price; no further debt", "—"]
          ]
        },
        note: "Binance's ADL indicator in the position panel ranks your position from 1 to 5 bars; five bars means your position is at the front of the queue if ADL is triggered on this symbol."
      },
      {
        h: "How the ADL queue is ranked",
        p: [
          "Binance ranks positions on the opposite side by two factors: the profit percentage (unrealised PnL relative to margin) and the effective leverage. A position with a large profit percentage and high leverage sits at the top of the queue; a low-leverage position barely in profit sits at the bottom and may never be touched. The queue updates continuously as the mark price moves, so the indicator bars can change without you doing anything.",
          "When ADL triggers, the closing price is the bankruptcy price of the liquidated position, not the current mark price. That is usually between the mark price and the position's entry for the side being closed: the ADL'd trader keeps the profit up to that price and does not lose beyond it, but may get less than the market's last price. The liquidation fee charged to the original trader is separate; the ADL'd trader is not charged one."
        ],
        code: {
          lines: [
            "// ADL ranking factors, simplified:",
            "// profitPct = unrealizedPnl / margin",
            "// leverage  = positionNotional / margin",
            "// a position that is both very profitable and highly levered",
            "// ranks above one with the same profit at 2x leverage.",
            "",
            "// rough numbers: long 1 BTC at 50,000, mark 60,000, margin 2,000",
            "const pnl = 10_000;",
            "const margin = 2_000;",
            "const notional = 60_000;",
            "console.log({ profitPct: pnl / margin, leverage: notional / margin });",
            "// profitPct 5.0 and leverage 30x -> near the top of the queue"
          ]
        }
      },
      {
        h: "What to do before and after an ADL",
        ul: [
          "<b>Watch the ADL indicator.</b> It is in the position panel; when it climbs toward five bars, the market is stretched and your position is exposed.",
          "<b>Take partial profit.</b> Reducing the position or taking profit resets the ranking and lowers leverage.",
          "<b>Use lower leverage.</b> Leverage multiplies both the profit percentage and the queue rank; a 3× position rarely sees the front of the queue.",
          "<b>Check the notification.</b> After an ADL Binance sends a notification naming the auto-deleveraging and the price; the closed PnL appears in the order history like a trade.",
          "<b>Do not try to “re-enter to avoid ADL”.</b> Opening a new position after ADL starts at the new price and can rank up again if the market is still moving."
        ],
        warn: "ADL is not a liquidation and does not take more than the position's profit up to the bankruptcy price. If your PnL looks lower than the mark price suggested, compare your fill price with the bankruptcy price shown in the notification before assuming an error."
      }
    ],
    faq: [
      { q: "What is ADL on Binance Futures?", a: "Auto-Deleveraging: when a liquidation loss is bigger than the insurance fund can absorb, Binance force-closes opposing positions that are in profit, at the liquidated position's bankruptcy price. It is the exchange's last line of defence." },
      { q: "How do I lower my ADL ranking?", a: "Lower your leverage and take some profit. The queue ranks by profit percentage and effective leverage, so reducing either moves you down the list. The indicator bars in the position panel show your current rank." },
      { q: "Does ADL take my whole profit?", a: "No. The position is closed at the bankruptcy price, so you keep the profit up to that price; you may receive less than you would at the current mark price. No liquidation fee is charged to the ADL'd trader." },
      { q: "Can I disable ADL?", a: "There is no setting to opt out of ADL; it is part of the futures product. The only control is your own position size and leverage, which determine how high you rank in the queue." },
      { q: "How is ADL different from a normal liquidation?", a: "A normal liquidation closes the losing trader's position in the market and charges a liquidation fee. ADL closes profitable opposing positions when the losing position cannot be closed without leaving a bad debt the insurance fund cannot cover." }
    ],
    links: [
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "A planned exit that closes a losing position before the liquidation engine does." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "Why a market order in a fast move fills at a worse price and can push a position into liquidation." },
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "Lending liquidation arithmetic, with a health factor rather than an insurance fund." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The gap between the price you expected and the price you got in a fast market." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-okx-unified-account-margin-ratio",
    group: "crypto",
    date: "2026-12-20",
    tag: "OKX · margin",
    question: "How is the OKX unified account margin ratio calculated, and when is it liquidated?",
    shortQ: "OKX's unified account margin ratio compares adjusted equity with the maintenance margin of all positions and borrows; the account is liquidated when the ratio reaches the 100% threshold",
    title: "OKX Unified Account Margin Ratio and Liquidation | AutoCat",
    desc: "OKX unified account margin ratio is adjusted equity divided by maintenance margin. When it falls to the 100% trigger the account is liquidated; modes change the formula.",
    keywords: "okx margin ratio, okx unified account margin ratio, okx liquidation price, okx unified account liquidation, okx maintenance margin, okx margin mode, okx adjusted equity, okx cross vs isolated",
    lede: "OKX's unified account lets one balance of USDT (and other assets) back spot, margin, futures, swaps and options at the same time. Instead of a per-position margin, it computes one account-level margin ratio: the adjusted equity divided by the maintenance margin required for everything you hold. Understanding what goes into each side explains why a small spot loss can move a futures liquidation price on OKX.",
    short: [
      { b: "One ratio for the account.", t: "Margin ratio = adjusted equity ÷ maintenance margin × 100%. Adjusted equity is the account's total equity after unrealised PnL and the haircuts OKX applies to each asset." },
      { b: "100% is the trigger.", t: "At or below the 100% threshold OKX starts liquidation; above 100% the account is healthy. Higher is safer — unlike a loan-to-value ratio, it is not “more leverage”." },
      { b: "The mode changes the inputs.", t: "Single-currency margin, multi-currency margin and portfolio margin weight assets and calculate maintenance margin differently, and each mode has its own limits." }
    ],
    blocks: [
      {
        h: "The two sides of the ratio",
        p: [
          "Adjusted equity starts with the account's total equity in USD (all assets valued at their mark prices), adds unrealised PnL of derivatives, and then applies a haircut to assets that OKX does not count at 100% for margin. USDT is usually counted near its full value; a volatile coin used as collateral is discounted. Borrowed amounts and pending fees reduce the equity.",
          "Maintenance margin is the sum of what each open position and borrow requires at the maintenance rate: the position's notional times its maintenance margin rate (which rises with position size on a tiered schedule for many instruments), plus the maintenance requirement for borrowed spot or margin amounts. Because maintenance margin grows with position size and changes with price, the ratio moves even when your equity does not."
        ],
        code: {
          lines: [
            "// simplified OKX unified account margin ratio",
            "// totalEquityUsd: all assets at mark price, in USD",
            "// unrealizedPnl: derivatives PnL in USD",
            "// assetHaircuts: e.g. USDT 1.0, volatile tokens discounted",
            "const adjustedEquity = totalEquityUsd + unrealizedPnl - borrowValueUsd;",
            "const maintenanceMargin = positions.reduce((sum, p) =>",
            "  sum + Math.abs(p.notionalUsd) * p.mmr(p.notionalUsd), 0);",
            "",
            "const marginRatio = adjustedEquity / maintenanceMargin * 100;",
            "// healthy above 100%; liquidation begins at or below the trigger",
            "console.log(marginRatio.toFixed(1) + \"%\");"
          ]
        }
      },
      {
        h: "The account modes and what each changes",
        table: {
          head: ["Mode", "Collateral used", "Mainly for"],
          rows: [
            ["Single-currency margin", "One margin currency per position; assets in other currencies do not offset", "Simple directional futures with one base currency"],
            ["Multi-currency margin", "All assets count with per-asset haircuts; one unified margin ratio", "Spot plus derivatives in one account"],
            ["Portfolio margin", "Risk-based margin across correlated positions; offsets reduce maintenance margin", "Options and hedged portfolios"],
            ["Cross vs isolated (within a mode)", "Cross shares the account balance; isolated ring-fences one position's margin", "Cross = shared risk; isolated = a defined loss per position"]
          ]
        },
        note: "Changing margin mode can trigger an immediate margin check, and moving a position between cross and isolated needs the required margin to be free. Check the account's mode before assuming a position's liquidation price is fixed."
      },
      {
        h: "Practical ways the ratio surprises people",
        ul: [
          "<b>A spot buy lowers the ratio.</b> Converting USDT to a discounted asset reduces adjusted equity while futures maintenance stays the same.",
          "<b>Unrealised PnL counts.</b> A derivatives loss reduces adjusted equity immediately even before it is realised.",
          "<b>Fees and funding accrue.</b> Funding payments and fees shift the equity a little each period.",
          "<b>Tiered MMR steps.</b> A larger position sits in a higher maintenance-margin tier; adding to a position can jump the rate.",
          "<b>Borrowed spot has its own maintenance.</b> A spot margin borrow adds to the maintenance side and to the borrow value subtracted from equity."
        ],
        warn: "The ratio in the app is the authoritative number; the formula above is a simplification of OKX's published method. The tier thresholds and asset haircuts are in OKX's help center and change over time."
      }
    ],
    faq: [
      { q: "What is OKX's unified account margin ratio?", a: "It is adjusted equity divided by the maintenance margin required for all positions and borrows, shown as a percentage. When it drops to or below the 100% trigger, OKX begins liquidating the account." },
      { q: "What is adjusted equity on OKX?", a: "The account's total equity in USD plus unrealised derivative PnL minus borrows and fees, with each asset valued at OKX's mark price and discounted by its haircut. Assets OKX does not accept as margin do not count." },
      { q: "Is a higher margin ratio safer on OKX?", a: "Yes. A ratio of 300% means the adjusted equity is three times the maintenance margin; a ratio close to 100% means little room. It is not a leverage number." },
      { q: "Why did my OKX liquidation price change after I bought spot?", a: "The unified account shares one margin ratio across spot and derivatives. Buying a discounted asset or spending USDT lowers adjusted equity, so the futures position has less cushion and its liquidation price moves closer." },
      { q: "What is the difference between cross and isolated margin on OKX?", a: "Cross margin shares the whole account balance across positions, so one position can draw on another's excess. Isolated margin assigns a fixed margin to one position, capping the loss to that margin but not sharing the rest of the account." }
    ],
    links: [
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The same collateral-versus-debt ratio in a lending market, with its own threshold below 1.0." },
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "An exit order that closes a position before the margin ratio reaches the liquidation trigger." },
      { h: "/qa/crypto-okx-withdrawal-suspended-maintenance.html", t: "OKX withdrawal suspended for maintenance", d: "The other OKX notice people hit: withdrawals paused during maintenance or network congestion." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor on Solana", d: "On-chain lending's version of the same weighted collateral formula." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-bybit-copy-trading-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bybit · copy trading",
    question: "Why does Bybit copy trading fill at a worse price or show slippage?",
    shortQ: "A follower's order is placed after the master's and sized differently, so it fills at the next available price and can differ from the master's entry by slippage, leverage and lot rounding",
    title: "Bybit Copy Trading Slippage and Fill Price Explained | AutoCat",
    desc: "Bybit copy trading mirrors a master trader after a delay. Price movement, order size limits, leverage limits and copy ratios make the follower's fill differ from the master's entry.",
    keywords: "bybit copy trading slippage, bybit copy trading price difference, bybit copy trade fill price, bybit copy trading not copying, bybit copy trading leverage, bybit copy trading amount, copy trading lag",
    lede: "Copy trading on Bybit is not a single shared order. When the master trader opens a position, Bybit creates a separate order for every follower who mirror-trades that symbol. The follower's order arrives a moment later, at a size and leverage set by the follower's own copy settings and balance. The difference between the master's entry price and yours is usually slippage from that delay and size — not a system error.",
    short: [
      { b: "The follower's order comes second.", t: "The master's fill happens first; each follower order is sent after it, so the price has already moved by the time the copy lands." },
      { b: "Size and leverage differ.", t: "Your copy amount or ratio, leverage setting and available margin decide your order size; a smaller order can fill at a different level than the master's in a thin book." },
      { b: "Rounding and minimums apply.", t: "Each symbol has a minimum order value and step size; the copy can be rounded up, down or skipped when your copy amount is below the minimum." }
    ],
    blocks: [
      {
        h: "Where the difference between your price and the master's comes from",
        table: {
          head: ["Factor", "What it does", "How to reduce it"],
          rows: [
            ["Mirroring delay", "The follower order is placed after the master's fill; in a fast market the price has moved", "Choose a master with lower turnover and longer holds; avoid copying during news spikes"],
            ["Copy amount / ratio", "Your order size differs from the master's; a bigger follower order moves a thin book further", "Use proportional copy amount rather than fixed size when your balance is similar"],
            ["Leverage limit", "Bybit caps leverage per symbol and per copy setting; your effective leverage may not match the master's", "Set your copy leverage to match the master's if the platform allows"],
            ["Minimum order value", "A copy below the symbol minimum is skipped or rounded", "Increase the copy amount per trade"],
            ["Slippage / price protection", "An order that would fill beyond the allowed deviation is rejected or filled partially", "Use a master whose entries are limit-like, not chasing pumps"],
            ["Closing slippage", "The master closes and followers close after, often in a falling market", "Understand that exits have the same lag, usually worse in drawdowns"]
          ]
        },
        note: "Bybit shows each copy trade's execution price in the copy trading history beside the master's. Compare the two on a few trades to see whether the gap is mostly delay or size."
      },
      {
        h: "The copy-trading math on an example",
        p: [
          "Suppose the master buys 10,000 units at 1.000 USDT. Your copy ratio is 50% of the master's position size in USD terms, and the order is sent 1.5 seconds later when the ask is 1.004. Your fill is 1.004, a 0.4% difference before fees. If you later close 10% lower, that 0.4% is the difference between your result and the master's on the entry side; the exit side can add another gap. Over many trades the entry and exit gaps compound into a measurable drag.",
          "Leverage does not change the fill price directly, but it changes how much a small percentage move costs in margin terms. A 20× follower copying a 5× master takes the same price but feels a 0.4% entry difference four times as hard relative to margin. Bybit's copy setting shows the master's leverage and the follower's cap; if the platform lowers your leverage, your margin per unit is larger but your liquidation distance changes too."
        ],
        code: {
          lines: [
            "// compare a master and follower fill from the trade history",
            "const gapPct = (followerPrice - masterPrice) / masterPrice * 100;",
            "console.log(gapPct.toFixed(3) + \"% entry slippage\");",
            "",
            "// effective leverage on your margin after a gap:",
            "// notional = units * followerPrice",
            "// margin   = notional / leverage",
            "// the gap is the same %, but the margin impact is the same % of notional",
            "// regardless of leverage — leverage only scales the margin"
          ]
        }
      },
      {
        h: "If a copy did not happen at all",
        ul: [
          "<b>Below the minimum.</b> Your copy amount was under the symbol's minimum order value; the trade is skipped and shows in the copy history as not copied.",
          "<b>Funds in another account.</b> Copy trading uses the copy-trading account balance; funds in the funding or spot account are not used until transferred.",
          "<b>Symbol not supported.</b> The master traded a symbol your copy settings exclude or that is not available in your region.",
          "<b>Risk controls.</b> A high-risk symbol or a master's trade above your max copy amount is filtered by your settings.",
          "<b>Master closed before copy.</b> A very short-lived trade can open and close before the follower order fills, leaving a partial or no position."
        ]
      }
    ],
    faq: [
      { q: "Why is my Bybit copy trade fill price different from the master's?", a: "Your order is sent after the master's and at a size set by your own copy settings. Price movement during that delay — plus order-size and rounding differences — makes your fill differ. It is slippage, not a wrong price." },
      { q: "Does Bybit copy trading use the master's leverage?", a: "Your copy settings set the maximum leverage you allow, within Bybit's symbol limits. Your effective leverage can be lower than the master's, which changes your margin and liquidation distance even at the same entry price." },
      { q: "Why was a copy trade skipped?", a: "The most common reasons are a copy amount below the symbol's minimum order value, insufficient balance in the copy-trading account, a symbol excluded by your settings, or the master closing the trade before your order filled." },
      { q: "How do I reduce copy-trading slippage?", a: "Use proportional sizing, copy masters who trade liquid symbols with longer holding periods, avoid periods of high volatility and check the entry gap in history. No setting removes the delay completely." },
      { q: "Are copy trading profits guaranteed to match the master's?", a: "No. Entry and exit slippage, leverage differences, skipped trades and fees make your result differ from the master's. Past performance of a master does not predict the follower's result." }
    ],
    links: [
      { h: "/glossary/copy-trading.html", t: "Copy trading, defined", d: "How a follower mirrors a lead trader, and the delay and sizing differences built into the model." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The gap between the expected price and the fill, and why thin books make it larger." },
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Estimate how far an order moves a book from its depth before you size a copy." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost or reset", d: "The other Bybit account task: resetting two-factor authentication when the device is lost." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-kucoin-trading-password-reset",
    group: "crypto",
    date: "2026-12-20",
    tag: "KuCoin · security",
    question: "How do I reset my KuCoin trading password if I forgot it?",
    shortQ: "KuCoin's trading password is separate from the login password; reset it from Security → Trading Password with identity verification, and withdrawals may be held briefly afterwards",
    title: "KuCoin Trading Password Reset: Steps and Holds | AutoCat",
    desc: "KuCoin's trading password unlocks trading and withdrawals. Reset it from Account Security with KYC verification; a security hold can restrict withdrawals for a period after the reset.",
    keywords: "kucoin trading password forgot, kucoin trading password reset, kucoin trading password change, kucoin reset trading password kyc, kucoin withdrawal locked after reset, kucoin security hold, kucoin 24 hour withdrawal",
    lede: "KuCoin asks for two different passwords: the login password for the account and a six-digit trading password for trading and withdrawals. Forgetting the trading password does not lock you out of the account, but resetting it is treated as a security event: you verify your identity, set a new code and the account may enter a short withdrawal hold while the change settles.",
    short: [
      { b: "It is a separate six-digit code.", t: "The trading password is set in Security and used for trades, withdrawals and API changes; it is not the login password and not the SMS/2FA code." },
      { b: "Reset from Account Security.", t: "Choose Forgot trading password, complete the identity verification KuCoin asks for (email, SMS, authenticator, ID documents in some cases), then set a new code." },
      { b: "Expect a security hold.", t: "After a trading-password reset, KuCoin may pause withdrawals for a set period (often 24 hours) as protection; the Security page shows the hold and its end." }
    ],
    blocks: [
      {
        h: "The reset flow, step by step",
        p: [
          "Sign in on the KuCoin website or app, open Account → Security and find Trading Password. Choosing “Forgot trading password” starts a verification sequence: the platform confirms your email code, your phone or authenticator code, and depending on the account's risk level may ask for an ID document or a selfie. Once verified, you set a new six-digit code and confirm it.",
          "The reset invalidates the old trading password and any API key permission that depended on it. If you use API trading, rotate those API keys after a reset; old keys with trade permission should be deleted and recreated. Two-factor authentication (Google Authenticator or SMS) is a separate setting and stays as it was unless you also reset it."
        ],
        code: {
          lines: [
            "// a trading password is required on these actions:",
            "// - placing orders and cancelling them (in some modes)",
            "// - withdrawing crypto or fiat",
            "// - changing security settings and API permissions",
            "// the login password and the 2FA code are separate factors;",
            "// resetting the trading password does not change them"
          ]
        }
      },
      {
        h: "Why withdrawals may still be blocked after the reset",
        table: {
          head: ["What you see", "Why", "What to do"],
          rows: [
            ["Withdrawal disabled for N hours", "Security hold after a trading-password reset", "Wait for the timer shown on the Security page; support cannot shorten it"],
            ["Withdrawal asks for the new trading password", "Reset worked; the hold has ended", "Enter the new code; if it fails, check for leading zeros and keyboard layout"],
            ["Reset page asks for ID verification", "Account risk level or a change from a new device/location", "Complete the KYC verification with the document matching the account"],
            ["“Trading password incorrect” after reset", "An old session or API key still sends the old code", "Log out of all devices, re-login, delete old API keys"],
            ["2FA prompt loops", "Authenticator clock is off", "Sync the authenticator's time; use a backup code if KuCoin offers one"],
            ["Account restricted / frozen", "A risk-control case separate from the reset", "Open a support ticket from the official app; never through social media"]
          ]
        },
        note: "KuCoin's exact hold length and verification requirements depend on the account's region and risk level; the Security page's notice is the source of truth for your account."
      },
      {
        h: "Account safety while you reset",
        ul: [
          "<b>Use only the official site or app.</b> Search-ad links for “KuCoin reset” are a common phishing route; type the address or use the downloaded app.",
          "<b>Never share codes.</b> No KuCoin agent asks for your trading password, 2FA code, login password or seed phrase in chat, Telegram or email.",
          "<b>Check the withdrawal whitelist.</b> If you had whitelisted addresses, a reset can reset the whitelist timer too; re-verify the address carefully.",
          "<b>Rotate API keys.</b> An API key with trade or withdrawal permission should be deleted and recreated after the reset, with an IP whitelist.",
          "<b>Review login history.</b> If the reset was triggered by an unexpected login or device, change the login password and revoke all sessions as well."
        ]
      }
    ],
    faq: [
      { q: "What is the difference between my KuCoin login password and trading password?", a: "The login password signs you into the account. The trading password is a six-digit code required for trading, withdrawals and security changes. They are stored separately and reset through different flows." },
      { q: "How do I reset a forgotten KuCoin trading password?", a: "Sign in, open Account → Security → Trading Password → Forgot trading password, complete the email, SMS or authenticator verification and any identity check KuCoin asks for, then set a new six-digit code." },
      { q: "Why can't I withdraw after resetting my KuCoin trading password?", a: "KuCoin places a temporary security hold on withdrawals after a trading-password reset, often around 24 hours, to protect the account. The Security page shows the hold and when it lifts." },
      { q: "Will resetting the trading password affect my API keys?", a: "Yes — keys with trade or withdrawal permission should be treated as compromised by the reset. Delete and recreate them with the least permission and an IP whitelist after the new trading password is set." },
      { q: "Does resetting the trading password change my 2FA?", a: "No. Two-factor authentication (Google Authenticator or SMS) is a separate setting. If you also lost the authenticator, use the account's 2FA reset flow or a backup code." }
    ],
    links: [
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost or reset", d: "The same kind of account-security reset on another exchange, including the verification steps." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "Another exchange security hold that blocks a withdrawal until a waiting period passes." },
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "Why a Korean exchange can hold a deposit until the sender information is verified." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How a swapped withdrawal address is used to steal funds after a security reset." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-gateio-startup-kyc-restricted",
    group: "crypto",
    date: "2026-12-20",
    tag: "Gate.io · KYC",
    question: "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
    shortQ: "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending or restricted account cannot join or withdraw",
    title: "Gate.io KYC Restricted: Startup and Withdrawal Limits | AutoCat",
    desc: "Gate.io Startup, withdrawals and higher limits require completed KYC. A pending verification, a restricted region or a mismatch in the submitted ID blocks them until resolved.",
    keywords: "gate.io kyc restricted, gate io startup kyc, gate io withdrawal kyc required, gate.io verification pending, gate io account restricted region, gate io startup not eligible, gate io identity verification failed",
    lede: "Gate.io runs identity verification in tiers: an unverified account can hold assets but cannot use features such as Startup launches, larger withdrawals or fiat ramps. Participation is also filtered by region, and the platform's risk controls can restrict an account independently of its KYC level. The restriction message usually names which of these applies; the fix is different for each.",
    short: [
      { b: "Startup needs verified KYC.", t: "Gate.io Startup (its launchpad) requires the account to pass identity verification and meet the VIP or holding requirement for the project; an unverified or pending account is not eligible." },
      { b: "Withdrawals have KYC tiers.", t: "Withdrawal limits rise with verification level; an account that has not completed the level's verification sees the withdrawal page restricted." },
      { b: "Region and risk controls are separate.", t: "A restricted jurisdiction or a risk-control flag can block Startup and withdrawals even when KYC is approved; those need support or a region-appropriate account." }
    ],
    blocks: [
      {
        h: "What the “restricted” message can mean",
        table: {
          head: ["Message or screen", "Likely cause", "What to do"],
          rows: [
            ["KYC required to use this feature", "Account is at a lower verification tier", "Complete identity verification in Account → KYC with a valid ID and a live photo"],
            ["Verification pending / under review", "Documents are in the queue or need a better photo", "Wait for the review; resubmit a clear, uncropped document if it is rejected"],
            ["Startup not available in your region", "Regional restriction on the launchpad", "Check Gate.io's terms; a VPN is against the terms and does not lift the restriction"],
            ["Withdrawal restricted — contact support", "Withdrawal hold after a security change or a risk flag", "Open a ticket from the official app; do not use a social-media “support”"],
            ["KYC mismatch / name different", "Name on the ID differs from the account profile or the bank", "Correct the profile if allowed or contact support; never use someone else's ID"],
            ["Account frozen for review", "Compliance review of a deposit or trading pattern", "Respond to the request for source-of-funds documents; keep it in the official ticket"]
          ]
        }
      },
      {
        h: "Startup participation requirements",
        p: [
          "Gate.io Startup distributes new project tokens through a subscription; to take part an account needs completed KYC and often a minimum holding of GT (Gate.io's token) or a VIP level, and the terms vary by project. A verification that is still pending, or an account that fails the region check, cannot subscribe — the Startup page shows the eligibility line with the specific condition.",
          "A common confusion is that KYC “approved” does not mean Startup-eligible: the eligibility also depends on the specific project's region list and the account's GT balance at the snapshot time. Read the project's Startup rules and your own eligibility line side by side before the subscription window opens."
        ],
        code: {
          lines: [
            "// Gate.io KYC levels (general shape; limits change):",
            "// - basic: email/phone; small or no withdrawal",
            "// - verified/advanced: government ID + selfie; higher limits",
            "// Startup requires the verified level plus the project's own",
            "// holding / VIP / region conditions."
          ]
        }
      },
      {
        h: "Getting the verification approved the first time",
        ul: [
          "<b>Use the exact legal name.</b> The ID, the selfie and any bank account must match; a nickname or a transliterated middle name causes a rejection.",
          "<b>Photo quality.</b> All four corners visible, no glare, no edited images; a scan or a phone photo both work if the text is sharp.",
          "<b>One account per person.</b> Duplicate accounts are a common reason for a block on Startup and withdrawals; Gate.io's terms forbid multiple verified accounts.",
          "<b>Region.</b> The country picked at signup must match the ID's country and the IP you use; using a VPN to appear elsewhere can trigger a risk flag.",
          "<b>Respond to source-of-funds requests.</b> For larger deposits a compliance team may ask for the origin of the assets; answering with documents resolves it faster than opening another ticket."
        ],
        warn: "A “Gate.io verification service” that offers to pass KYC for you is a scam and can get the account permanently closed. KYC must be completed by the account holder with their own document."
      }
    ],
    faq: [
      { q: "Why does Gate.io require KYC for Startup?", a: "Gate.io's launchpad is treated as a higher-risk feature and restricted to verified accounts. The project's terms also filter participants by region and often by GT holdings or VIP level, so a pending or unverified account is not eligible." },
      { q: "How long does Gate.io KYC take?", a: "A straightforward verification is often reviewed within minutes to a few hours; a busy queue or a document that needs a closer look can take longer. If the status stays pending for a day or more, open a ticket from the official app." },
      { q: "Why is my Gate.io withdrawal restricted even though KYC is approved?", a: "A security hold after a password or 2FA change, a risk-control review or a regional restriction can block withdrawals independently of KYC. The notice on the withdrawal page and the official ticket are where it is resolved." },
      { q: "Can I use a VPN to access Gate.io Startup from a restricted region?", a: "No. Using a VPN to bypass a regional restriction is against the terms and often triggers a risk-control flag that blocks withdrawals. The restriction is set by the account's verified country." },
      { q: "What documents does Gate.io ask for?", a: "Usually a government photo ID (passport, driver's licence or national ID) and a live selfie, and for higher limits or source-of-funds checks a bank statement or exchange statement. The exact list is shown in the verification flow." }
    ],
    links: [
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "How a Korean exchange's region and identity checks block a deposit in the same way." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "Another exchange account restriction that resolves only when the identity and wallet are verified." },
      { h: "/qa/crypto-kucoin-trading-password-reset.html", t: "KuCoin trading password reset", d: "A security change that can also place a temporary hold on withdrawals." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "A risk when withdrawals open up again after a hold: check the destination address character by character." }
    ]
  },

  /* ------------------------------------------------------------------ 31 */
  {
    slug: "crypto-coinbase-account-under-review-hold",
    group: "crypto",
    date: "2026-12-20",
    tag: "Coinbase · account",
    question: "Why is my Coinbase account under review or my funds on hold?",
    shortQ: "Coinbase places an account under review when its compliance checks need information about you or a transaction; trading and withdrawals stay limited until the review closes",
    title: "Coinbase Account Under Review or Funds on Hold | AutoCat",
    desc: "A Coinbase account review or hold comes from compliance checks: source of funds, identity, a deposit under scrutiny or suspicious activity. Respond to the request and wait.",
    keywords: "coinbase account under review, coinbase funds on hold, coinbase account restricted, coinbase review how long, coinbase source of funds, coinbase withdrawal hold, coinbase account limited",
    lede: "Coinbase is a regulated exchange with a compliance team. When a deposit, trade or login pattern looks unusual — a large transfer in or out, a new bank account, a mismatch in identity data, a sanctions or source-of-funds question — the account can be placed under review. During the review, some or all activity is limited and a notice appears on the account; it is a temporary control, not a judgment.",
    short: [
      { b: "A review is a compliance hold.", t: "Coinbase needs to verify who you are, where the funds came from, or what a transaction was for; the account's trading or withdrawals are restricted until it closes." },
      { b: "Answer the request inside Coinbase.", t: "Coinbase sends an email and an in-app notice naming the documents it needs. Upload them through the official app or website; support in chat cannot lift the hold." },
      { b: "Timing varies.", t: "Simple checks clear in hours to a few days; source-of-funds or law-enforcement requests take longer. Opening a second account does not speed it up and can trigger more review." }
    ],
    blocks: [
      {
        h: "What triggers a review",
        table: {
          head: ["Trigger", "What Coinbase may ask for", "How to prepare"],
          rows: [
            ["Large or unusual deposit or withdrawal", "Source of funds: a payslip, bank statement, sale agreement, exchange history", "A statement showing the origin of the money and the matching transaction"],
            ["New device, location or IP", "Identity confirmation, selfie, a code from your registered phone", "Use the official app on the registered device; make sure the phone number is current"],
            ["Name or address mismatch", "A new ID or proof of address", "A statement in your legal name; correct the profile through the official flow"],
            ["Another party sent you crypto", "The sender's identity and the purpose of the transfer", "A message from the sender or a contract explaining the transfer"],
            ["Sanctions or risk screening hit", "Additional identity or country information", "Answer truthfully; a false answer makes the restriction permanent"],
            ["Account accessed without permission", "Identity and transaction history", "Secure the account first: change the password, revoke sessions and 2FA"]
          ]
        }
      },
      {
        h: "What “on hold” affects",
        p: [
          "The review can restrict different parts of the account: buying and selling can be paused while deposits are still allowed, or deposits may be allowed but withdrawals held, or the whole account limited to sign-in only. The in-app notice usually says which. Funds already on Coinbase stay on Coinbase during the review; they are not confiscated just because the account is limited.",
          "A separate kind of hold comes from the payment method: a bank transfer (ACH) or card deposit is held until it settles, and Coinbase may let you trade with it before the cash clears but not withdraw the fiat. That payment hold has a date on the transaction; it is different from the compliance review and lifts by itself."
        ],
        code: {
          lines: [
            "// two different holds look similar in the app:",
            "// 1. compliance review  -> account-level restriction, notice with documents",
            "// 2. payment settlement -> deposit date + estimated clearance, lifts on its own",
            "// check the account notice first, then the individual transaction's date"
          ]
        }
      },
      {
        h: "What actually helps the review close",
        ul: [
          "<b>Reply promptly and completely.</b> Upload the exact document requested; a partial answer restarts the queue.",
          "<b>Use the official channel.</b> The Coinbase app's Help / Support form and the email reply to Coinbase's notice are the record; a support agent on X or Telegram is not.",
          "<b>Do not move funds around to avoid the hold.</b> Trying to withdraw through another route while restricted can extend the review or lead to account closure.",
          "<b>One account.</b> Opening a second account to bypass the hold violates the terms and the second account gets linked to the first.",
          "<b>Keep the paper trail.</b> Keep the transaction IDs, bank statements and your replies so a later follow-up can reference them."
        ],
        warn: "Coinbase will never ask for your password, 2FA code or recovery phrase to “complete the review”. A request for those is a phishing message, even if it looks like Coinbase email."
      }
    ],
    faq: [
      { q: "Why is my Coinbase account under review?", a: "A compliance check was triggered by a large or unusual transaction, a login from a new device or location, an identity mismatch or a screening hit. Coinbase restricts activity until it has verified the information it asked for." },
      { q: "How long does a Coinbase account review take?", a: "It varies: simple identity or payment checks clear in hours to a few days, while source-of-funds or law-enforcement requests can take longer. Responding with the exact documents requested is the fastest path." },
      { q: "Is my money safe while Coinbase reviews my account?", a: "The funds remain in your Coinbase account during the review; the hold restricts what you can do with them, it does not take them away. Respond to the request through the official app or email." },
      { q: "Why can I trade but not withdraw my deposit?", a: "That is usually a payment-settlement hold on an ACH bank deposit or card top-up, not a compliance review. The transaction shows an estimated clearance date and the withdrawal opens once it passes." },
      { q: "Can I open another Coinbase account to get around the hold?", a: "No. Duplicate accounts violate Coinbase's terms, get linked to the original and can extend the restriction. Resolve the review on the account that has the funds." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "A pending withdrawal that is not a review: what the status means and when it lands." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange deposit minimum not credited", d: "Another reason a deposit does not show up, and when support can recover it." },
      { h: "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html", t: "Kraken ACH withdrawal 7-day hold", d: "The bank-deposit settlement hold on another US exchange, and why it cannot be lifted early." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "A scam that often triggers a hold: check every withdrawal address against a known one." }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "crypto-kraken-ach-withdrawal-7-day-hold",
    group: "crypto",
    date: "2026-12-20",
    tag: "Kraken · deposits",
    question: "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
    shortQ: "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears — commonly up to seven days",
    title: "Kraken ACH Deposit Hold and 7-Day Withdrawal Delay | AutoCat",
    desc: "Kraken holds USD from ACH bank deposits until the transfer settles, often up to seven business days. The hold is a bank settlement rule, not support discretion.",
    keywords: "kraken ach hold, kraken 7 day hold, kraken withdrawal hold, kraken deposit hold, kraken ach withdrawal delay, kraken deposit pending, kraken usd withdrawal locked, ach reversal hold exchange",
    lede: "An ACH transfer is not a final payment: US banks allow an ACH debit to be returned for days after it appears. When you deposit USD into Kraken by ACH, Kraken credits your balance but keeps the withdrawal right on hold until the bank window for a reversal has passed. That window is the source of the familiar “up to 7 days” notice.",
    short: [
      { b: "ACH can be reversed.", t: "The bank can return an ACH debit for several business days; until that window closes, the exchange treats the deposit as provisional." },
      { b: "Trading and withdrawal differ.", t: "Kraken may let you buy crypto with the provisional USD, but a USD withdrawal or a crypto withdrawal funded by it stays blocked until the hold clears." },
      { b: "The hold lifts on a date.", t: "Each deposit shows an “on hold until” date in the history; it is calculated from the deposit date and cannot be shortened by asking support." }
    ],
    blocks: [
      {
        h: "Why the hold exists and how long it lasts",
        p: [
          "An ACH deposit is a pull from your bank account. If the bank account has insufficient funds or the account holder disputes the debit, the bank returns it days later and the exchange is left with a credit it already gave you. To limit that risk, exchanges place a settlement hold on the funds. The length depends on the bank, the amount and the account's history: commonly a few business days and in the worst case up to seven.",
          "Kraken's funding page shows each fiat deposit with its status and release date. The hold applies to the value of the deposit: if you bought crypto with held USD and then try to withdraw the crypto, the withdrawal may also be blocked or limited to the amount not covered by the hold. A later deposit that has cleared does not release an earlier held deposit; each is tracked separately."
        ],
        table: {
          head: ["Funding method", "Typical hold", "Why"],
          rows: [
            ["ACH bank deposit (US)", "Several business days, up to 7", "The ACH return window"],
            ["Domestic wire", "Short, after the wire is confirmed", "Wires are final when received"],
            ["Debit card / instant funding", "Immediate availability, higher fee", "Card payments are authorised immediately and carry a fee"],
            ["Crypto deposit", "After network confirmations", "The network's confirmation policy, not a bank window"],
            ["USD withdrawal to bank", "After any deposit hold clears", "The held USD cannot leave until it is final"]
          ]
        },
        note: "Kraken prohibits using held funds to withdraw fiat or crypto; trying to move them can trigger a withdrawal lock on the whole account. Check the deposit's release date before planning a transfer."
      },
      {
        h: "What you can do during the hold",
        p: [
          "Held USD is still shown in your balance and can usually be used for trading on Kraken (the position is covered if the deposit is returned, which is why trading is often allowed while withdrawal is not). What you cannot do is take the held value off the exchange. If you need the money out sooner, the practical route is to wait for the displayed release date, or to use a funding method that settles immediately next time — a wire or instant card funding — accepting its fee.",
          "If the release date passes and the hold is still there, first check whether the deposit was marked as disputed or returned by your bank; a returned ACH leaves the account with a negative balance or a clawed-back credit. Otherwise open a support ticket from the account and include the deposit reference."
        ],
        code: {
          lines: [
            "// what a ledger entry looks like in an exchange API (shape varies):",
            "// { type: \"deposit\", asset: \"USD\", method: \"ACH\",",
            "//   amount: 500, status: \"On hold\", releaseDate: \"2026-12-27\" }",
            "// compare releaseDate with today before scheduling a withdrawal."
          ]
        }
      },
      {
        h: "Avoiding the hold next time",
        ul: [
          "<b>Plan around the date.</b> The release date is shown at deposit time; treat USD as unavailable for withdrawal until then.",
          "<b>Use a wire for time-sensitive transfers.</b> A wire settles final and has a much shorter hold, though the sending bank charges a fee.",
          "<b>Keep the bank account in your verified name.</b> A third-party ACH is returned and can lock the account.",
          "<b>Don't spend held USD twice.</b> Buying crypto with held USD then withdrawing the crypto is treated the same as withdrawing the USD.",
          "<b>Check the bank account is funded.</b> An ACH return for insufficient funds leaves a negative balance and a longer restriction."
        ]
      }
    ],
    faq: [
      { q: "Why does Kraken hold my ACH deposit for 7 days?", a: "An ACH transfer can be returned by the bank for several business days. Kraken holds the deposit until that reversal window closes so a returned transfer cannot leave a negative balance; the hold is typically a few business days and up to seven." },
      { q: "Can Kraken support release my deposit hold early?", a: "No. The hold is tied to the bank settlement window and is applied automatically. The deposit history shows the release date; support cannot move it earlier." },
      { q: "Can I trade with USD that is still on hold?", a: "Often yes — held USD can be used for trading on Kraken — but withdrawing the USD, or crypto bought with it, is blocked until the hold clears." },
      { q: "Why is my crypto withdrawal blocked after an ACH deposit?", a: "Because the crypto was bought with USD that is still held. The withdrawal block follows the held value; once the deposit's release date passes, the withdrawal opens." },
      { q: "What is the fastest way to fund an exchange?", a: "A wire transfer or instant card funding settles fast and has a short or no hold, at the cost of a bank fee or a card fee. ACH is the cheapest method but carries the multi-day hold." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "How another US exchange shows a withdrawal that is waiting on settlement." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange deposit minimum not credited", d: "What happens when a deposit is below the credited minimum, and whether it is recoverable." },
      { h: "/qa/crypto-coinbase-account-under-review-hold.html", t: "Coinbase account under review or funds on hold", d: "The compliance-review hold as opposed to the bank-settlement hold, and how to tell them apart." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange deposit without memo", d: "The Korean-exchange version of a held deposit: missing memo or tag." }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "crypto-upbit-withdraw-limit-24h-first-deposit",
    group: "crypto",
    date: "2026-12-20",
    tag: "Upbit · withdrawal",
    question: "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
    shortQ: "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and account-takeover protection",
    title: "Upbit 24-Hour Withdrawal Limit After First Deposit | AutoCat",
    desc: "Upbit blocks withdrawals for 24 hours after a first KRW deposit, a linked bank account change or a suspicious device change. The hold lifts on its own after the period.",
    keywords: "upbit 24 hour withdrawal limit, upbit first deposit withdrawal, upbit withdrawal blocked 24 hours, upbit withdrawal restriction, upbit bank account change 24h, upbit cannot withdraw, upbit 출금 24시간 제한",
    lede: "Korean exchanges apply account-takeover protections on top of the Travel Rule. On Upbit, a first KRW deposit, a change to the linked bank account, or an unusual login environment can trigger a 24-hour withdrawal restriction. The money is in the account and the trade can usually proceed; what is paused is the withdrawal for the stated period.",
    short: [
      { b: "A first deposit starts a clock.", t: "After the first KRW deposit into a new account, Upbit limits withdrawals for 24 hours while the bank link and account holder are verified." },
      { b: "Changes restart it.", t: "Changing the linked bank account, resetting security settings or logging in from a new device can place a new 24-hour restriction on withdrawals." },
      { b: "The timer is shown, and it is automatic.", t: "The withdrawal page shows the restriction and its end time; it lifts by itself and cannot be lifted early by support." }
    ],
    blocks: [
      {
        h: "The situations that trigger a 24-hour hold",
        table: {
          head: ["Trigger", "What is restricted", "When it lifts"],
          rows: [
            ["First KRW deposit on a new account", "KRW and often crypto withdrawals", "24 hours after the deposit (the notice shows the exact end)"],
            ["Linked bank account change", "KRW withdrawals", "24 hours after the change is confirmed"],
            ["Withdrawal address newly registered", "Crypto withdrawals to that address", "A short verification window; the address is on a cooldown before first use"],
            ["New device or unusual location login", "Withdrawals", "After the security confirmation or the hold period"],
            ["Password or 2FA reset", "Withdrawals", "24 hours after the reset"],
            ["Travel Rule information missing for a deposit", "The deposit's use", "After the sender info is provided, see the Travel Rule page"]
          ]
        }
      },
      {
        h: "Why the first-deposit rule exists",
        p: [
          "The first deposit on a new account is the point where the exchange knows least about who is using it. A fraudster who opened an account with stolen identity data would want to deposit and withdraw quickly. The 24-hour restriction gives the bank link time to verify the account holder's name matches and gives the real owner a window to notice a takeover. Korean authorities require similar protections across exchanges, so the exact trigger list differs slightly from one platform to another.",
          "Because the hold is time-based rather than case-based, the fastest route is to check the timer and wait. Trading and KRW deposits usually remain possible during the hold; if even deposits are blocked, that is a different restriction (account suspension or KYC review) and the notice on the account says so."
        ],
        code: {
          lines: [
            "// Upbit shows a notice on the withdrawal screen, e.g.:",
            "// \"출금이 제한되었습니다. 2026-12-21 11:00 까지\"",
            "// (withdrawals restricted until a date and time)",
            "// the same notice appears in the account's security messages;",
            "// compute the wait from that time rather than from the deposit time."
          ]
        }
      },
      {
        h: "If you need to move funds during the hold",
        ul: [
          "<b>Wait for the timer.</b> The restriction is enforced by the platform's system and lifts automatically; opening tickets only adds noise.",
          "<b>Don't change your bank account in a hurry.</b> A change restarts the 24-hour KRW withdrawal clock, so do it when you are not planning a withdrawal.",
          "<b>Check the name match.</b> The bank account must be in the same name as the Upbit account; a mismatch is a longer block, not just 24 hours.",
          "<b>Do not use another person's account.</b> Receiving a deposit from or sending to a third party's account is against the rules and triggers a much longer restriction.",
          "<b>Keep the login device stable.</b> Logging in from a new phone or a VPN location is one of the triggers; disable the VPN for exchange logins."
        ],
        warn: "Anyone who offers to “remove the 24-hour limit” on Upbit is scamming. There is no manual override; a support message asking for your password or OTP is not from Upbit."
      }
    ],
    faq: [
      { q: "Why does Upbit restrict withdrawals for 24 hours after the first deposit?", a: "It is an account-takeover protection. The first deposit is when the bank link and the account holder's identity are verified; the 24-hour hold gives the verification time and the owner a window to notice unauthorized use." },
      { q: "Does the Upbit 24-hour limit apply to crypto as well as KRW?", a: "After a first deposit Upbit restricts both KRW and crypto withdrawals for the period. Other triggers, such as a bank-account change, affect KRW withdrawals mainly; crypto withdrawals to a newly registered address have their own cooldown." },
      { q: "Can Upbit lift the 24-hour withdrawal limit early?", a: "No. The restriction is time-based and lifts automatically at the time shown in the notice. Support cannot shorten it." },
      { q: "What happens if I change my linked bank account?", a: "Changing the linked bank account restarts a 24-hour KRW withdrawal restriction after the change is confirmed. Make sure the new account is in the same name as your Upbit account." },
      { q: "Why is my Upbit withdrawal still blocked after 24 hours?", a: "Check whether another trigger applied — a withdrawal-address cooldown, a password or 2FA reset, a device change or a KYC/Travel Rule request. The account's notice names the restriction and its end time." }
    ],
    links: [
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The Travel Rule check on a deposit, which is separate from the 24-hour withdrawal timer." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "The address-registration cooldown on another Korean exchange, and how to verify a wallet." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange deposit without memo", d: "What happens when the deposit tag is missing on a Korean exchange." },
      { h: "/qa/crypto-bithumb-travel-rule-metamask-verify.html", t: "Bithumb Travel Rule MetaMask verification", d: "How an external wallet is verified for the Travel Rule with a MetaMask signature." }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "crypto-bithumb-travel-rule-metamask-verify",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bithumb · Travel Rule",
    question: "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
    shortQ: "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an external wallet like MetaMask with a signed message",
    title: "Bithumb Travel Rule: Verify MetaMask Wallet Ownership | AutoCat",
    desc: "Korean exchanges apply the Travel Rule above 1 million KRW. Bithumb verifies an external wallet like MetaMask by a signed message, and deposits from unverified wallets can be blocked.",
    keywords: "bithumb travel rule metamask, bithumb wallet verification metamask, upbit bithumb travel rule, verify external wallet ownership signature, bithumb travel rule deposit blocked, korea travel rule 1 million won, metamask sign message exchange",
    lede: "Korea's Travel Rule, in force since 2022, requires a virtual asset service provider to collect and transmit the identity of the sender and receiver on transfers above 1 million KRW. For a transfer between two exchange accounts that is automatic. For an external wallet like MetaMask there is no exchange account on the other side, so Korean exchanges ask you to prove the wallet is yours — usually by signing a message with the wallet's private key.",
    short: [
      { b: "The threshold is 1 million KRW.", t: "Transfers of 1,000,000 KRW or more (about $700–$750 depending on the rate) must carry sender and receiver information; many exchanges apply the rule to all external-wallet transfers regardless of size." },
      { b: "Ownership is proved by a signature.", t: "Bithumb gives a message or a nonce; you sign it in MetaMask with the wallet that will send or receive; the exchange checks the signature recovers to your wallet address." },
      { b: "Unverified wallets are restricted.", t: "Deposits from an external wallet that has not been verified can be returned or blocked, and withdrawals to it can be refused until the wallet is registered." }
    ],
    blocks: [
      {
        h: "How the wallet verification works",
        p: [
          "A wallet address is public; anyone can type it into a form. To show you control it, the exchange asks you to sign a specific message with the wallet. MetaMask asks you to review the message and approve; nothing is sent on chain and no transaction fee is paid. The exchange recovers the address that produced the signature and compares it with the address you registered. If they match, the wallet is attached to your verified identity, and transfers between it and your exchange account carry your identity in the Travel Rule layer.",
          "The message is usually a string containing the exchange name, a nonce and a timestamp. Never sign a message you do not understand: a plain-text login message is safe, while a structured transaction or a request to “set approval” is not the verification. If the site asks you to approve a transaction or a token allowance instead of signing a message, stop — it is not the exchange's verification flow."
        ],
        code: {
          lines: [
            "// MetaMask verification is a personal_sign of a fixed text message",
            "const message = \"Bithumb wallet verification nonce: 8f3c...\";",
            "const sig = await ethereum.request({",
            "  method: \"personal_sign\",",
            "  params: [message, account],",
            "});",
            "",
            "// the exchange recovers the signer and checks it equals",
            "// the address you are registering; no on-chain transaction happens",
            "",
            "// a smart-contract wallet (Safe, Argent) may not support personal_sign",
            "// the same way — check the exchange's guidance for contract wallets"
          ]
        }
      },
      {
        h: "Why a deposit can be blocked even with MetaMask",
        table: {
          head: ["Problem", "Cause", "Fix"],
          rows: [
            ["Deposit held / returned", "Sent from a wallet not registered to your Bithumb account", "Register the wallet first; then send from that exact address"],
            ["Signature accepted but verification fails", "Signed with a different account than the registered address", "Switch MetaMask to the registered account and sign again"],
            ["Wrong network", "Sent on a network Bithumb does not support for that asset", "Use the network Bithumb lists for the asset; a wrong-network deposit is hard to recover"],
            ["Missing memo/tag", "The asset requires a destination tag", "Include the tag shown in the deposit screen; without it the credit may not be automatic"],
            ["Smart-contract wallet", "personal_sign not supported the same way by a Safe", "Use an EOA MetaMask or follow Bithumb's contract-wallet procedure"],
            ["Transfer below threshold but still held", "Exchange applies the rule to all external transfers", "Complete verification regardless of the amount"]
          ]
        }
      },
      {
        h: "Staying safe through the verification",
        ul: [
          "<b>Connect through Bithumb's own site or app.</b> Start the verification from the exchange's deposit/withdrawal screen, not from a link in a message.",
          "<b>Read the MetaMask prompt.</b> It should be a “Signature request” with plain text; a transaction request or an approval is not the verification.",
          "<b>Check the address.</b> MetaMask shows the account at the top of the prompt; make sure it is the address you registered.",
          "<b>One wallet, one identity.</b> Register only wallets you own; a borrowed or shared wallet breaks the identity record.",
          "<b>Keep records.</b> Save the verification confirmation from the exchange in case a later deposit is questioned."
        ],
        warn: "A “Travel Rule verification” link from Telegram, SMS or email that asks you to connect MetaMask and sign a transaction is a phishing site. Open Bithumb directly and use the verification button inside the exchange's own screen."
      }
    ],
    faq: [
      { q: "What is the Korea Travel Rule threshold?", a: "Transfers of 1,000,000 KRW or more must carry sender and receiver identity information between virtual asset service providers. Because an external wallet has no provider on the other side, Korean exchanges verify your ownership of the wallet for external transfers." },
      { q: "How does Bithumb verify a MetaMask wallet?", a: "It gives you a message to sign in MetaMask. You approve a plain-text signature (no gas, no on-chain transaction), and Bithumb checks that the recovered address matches the wallet you registered." },
      { q: "Why is my deposit from MetaMask blocked on Bithumb?", a: "The sending wallet was not registered to your Bithumb account, the transfer came on an unsupported network, the memo/tag was missing, or the transfer fell under the Travel Rule without sender information. Register the wallet first and send from that exact address." },
      { q: "Can a smart-contract wallet like Safe be verified on Bithumb?", a: "MetaMask's personal_sign works for standard EOA accounts. A smart-contract wallet such as Safe may not produce a compatible signature; check Bithumb's guidance for contract wallets or use a standard MetaMask account for the transfer." },
      { q: "Is signing a message in MetaMask dangerous?", a: "A plain-text signature does not move funds or approve token spending — it only proves you hold the key. Still, read the message: if MetaMask shows a transaction or an approval rather than a text signature, cancel it." }
    ],
    links: [
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "How registering an external wallet works and why a withdrawal is blocked until it is registered." },
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The same Travel Rule check on Upbit, and the documents it asks for a deposit." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange deposit without memo", d: "What happens when the destination tag is left out on a Korean exchange deposit." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How a lookalike address in your transfer history is used to redirect a withdrawal after verification." }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "crypto-metamask-snap-permission-blocked",
    group: "crypto",
    date: "2026-12-20",
    tag: "MetaMask · Snaps",
    question: "Why does MetaMask say a Snap is blocked or I don't have permission?",
    shortQ: "A Snap runs only after the user installs it for the site and grants its permissions; a dApp that calls a Snap without approval, or a Snap MetaMask blocked, gets a permission error",
    title: "MetaMask Snap Permission Blocked: Causes and Fixes | AutoCat",
    desc: "MetaMask Snaps need a user-approved install and per-site permission. A blocked Snap, an unapproved wallet_requestSnaps call or a revoked permission produces the error.",
    keywords: "metamask snap permission blocked, metamask snap not installed, wallet_requestsnaps error, metamask snap blocked, snap invoke permission, metamask snaps directory, snap 4100 unauthorized, metamask flask snap",
    lede: "MetaMask Snaps extend the wallet with third-party code — new chains, hardware-wallet integration, account management, notifications. The security model is that nothing runs until you install the Snap and the site asking for it gets your consent. A “permission blocked” error means one of those consents is missing or the Snap itself is no longer allowed by MetaMask.",
    short: [
      { b: "Each Snap needs installation.", t: "A dApp calls <code>wallet_requestSnaps</code>; MetaMask shows an install and permission prompt and only then connects the site to the Snap." },
      { b: "Permissions are per site.", t: "Even an installed Snap can be denied to a particular site; the dApp then gets an unauthorized or permission error when it invokes it." },
      { b: "MetaMask can block a Snap.", t: "Snaps in the public directory are security-reviewed; a Snap removed or blocked by MetaMask (for example for a security issue) cannot be installed or called." }
    ],
    blocks: [
      {
        h: "What the dApp is asking for",
        p: [
          "A dApp asks MetaMask for a Snap by its id with <code>wallet_requestSnaps</code>. MetaMask looks up the Snap and, if it is not installed, shows a prompt listing the permissions the Snap requests (network access to specific domains, entropy, keyring, cron, etc.). If you approve, the Snap is installed and the site is connected to it. Later calls use <code>wallet_invokeSnap</code> with the Snap id and a method name.",
          "Errors come from three places: the Snap is not installed and the request was never approved (the call rejects rather than prompting if it was not made from a user gesture, or the user cancelled the prompt), the site's permission was revoked in MetaMask's settings, or the Snap id is not allowed (not in the directory, blocked by MetaMask, or the version is incompatible with the installed MetaMask)."
        ],
        code: {
          lines: [
            "// dApp side: request the Snap (must be from a user click in most providers)",
            "const result = await window.ethereum.request({",
            "  method: \"wallet_requestSnaps\",",
            "  params: { \"npm:@metamask/example-snap\": {} },",
            "});",
            "",
            "// later, invoke one of its methods",
            "const out = await window.ethereum.request({",
            "  method: \"wallet_invokeSnap\",",
            "  params: { snapId: \"npm:@metamask/example-snap\", request: { method: \"hello\" } },",
            "});",
            "// error 4100 = unauthorized (permission not granted)",
            "// error -32601 = method not found / snap not installed"
          ]
        }
      },
      {
        h: "Matching the error to the cause",
        table: {
          head: ["Error / symptom", "Meaning", "Fix"],
          rows: [
            ["4100 Unauthorized", "The site does not have permission to call this Snap", "Reconnect the site and approve the Snap prompt; check MetaMask → Settings → Snaps for the site's permission"],
            ["-32601 Method not found / Snap not found", "Snap id not installed or wrong id", "Install the Snap from the site's prompt or the Snaps directory; verify the npm id"],
            ["“Snap is blocked” / removed", "MetaMask blocked or delisted the Snap", "There is no override; use another wallet or a different Snap approved for the chain"],
            ["Prompt never appears", "Request not from a user gesture, or popup blocked", "Click the connect button again; allow the MetaMask popup window"],
            ["Installed but calls fail after an update", "Old Snap version or revoked permission after reinstall", "Update the Snap in MetaMask, then reconnect the dApp"],
            ["Works in one browser profile only", "Snap installed in that MetaMask instance", "Install in the profile you are using; Snaps are per MetaMask installation"]
          ]
        }
      },
      {
        h: "Managing Snaps safely",
        ul: [
          "<b>Read the permission list.</b> A Snap that asks for keyring access can manage accounts; one asking for broad network access talks to its own servers.",
          "<b>Use the directory.</b> Install Snaps from MetaMask's Snaps directory or the dApp's official page, not a random npm id from a chat.",
          "<b>Revoke what you don't use.</b> Settings → Snaps lists installed Snaps and connected sites; remove ones you no longer use.",
          "<b>Check the chain support.</b> A Snap that exists for one network will not answer for another; a “permission” error on the wrong network may really be a not-supported error.",
          "<b>Don't paste a seed into a Snap UI.</b> No legitimate Snap needs the recovery phrase typed into a web form; the wallet manages keys inside its sandbox."
        ],
        warn: "A Snap asking you to approve a transaction that replaces your accounts or exports the seed is malicious. MetaMask's review reduces that risk but does not make every Snap safe; remove it if its prompts do not match the dApp you are using."
      }
    ],
    faq: [
      { q: "What does a MetaMask Snap permission error mean?", a: "The site called a Snap without an approved permission — either the Snap was never installed, the site's permission was revoked, or the request did not come from a user click. Reconnect the site and approve the Snap prompt." },
      { q: "How do I install a Snap in MetaMask?", a: "Open the dApp's connect flow and click the button that requests the Snap; MetaMask shows an install prompt with its permissions. You can also browse the Snaps directory and install from there. After approving, the site is connected to that Snap." },
      { q: "Why is a Snap blocked by MetaMask?", a: "MetaMask reviews Snaps in its public directory and can remove or block one for a security issue or a policy violation. A blocked Snap cannot be installed or invoked; there is no user override, so use another wallet or an approved alternative." },
      { q: "Can a Snap see my seed phrase?", a: "Snaps run in a sandbox with permissions you approve; a normal Snap gets only the permissions it requested. If a Snap's prompts ask for your recovery phrase directly, it is not behaving the way MetaMask's key management expects — remove it." },
      { q: "Do Snaps work in MetaMask mobile?", a: "Snaps are supported in MetaMask extension and mobile in current versions, but some Snaps or dApps are extension-only. If a Snap works in the desktop extension and not on the phone, check the Snap's own compatibility note." }
    ],
    links: [
      { h: "/qa/crypto-metamask-unrecognized-chain-id.html", t: "MetaMask unrecognized chain ID", d: "How MetaMask validates a dApp's chain request and why a new chain may be refused." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "Wallet sign transaction error", d: "What a dApp receives when the wallet rejects a signature or does not answer at all." },
      { h: "/qa/crypto-metamask-token-not-showing-import.html", t: "MetaMask token not showing after import", d: "Another permission-and-network mismatch: the token exists on chain but the wallet view is on another network." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What approving a transaction you cannot fully see means, in a wallet or a Snap." }
    ]
  }
];
