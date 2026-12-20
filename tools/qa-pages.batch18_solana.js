#!/usr/bin/env node
/* =====================================================================
   Batch 18a (2026-12-20): ten more Solana answers — the perp, LST,
   multisig, Blink, DAS, RPC, Anchor, governance and trading-bot edges
   people meet after the basics: Drift perp liquidation, Sanctum
   Infinity swaps, Squads thresholds, Solana Actions failing, Helius
   DAS "asset not found", QuickNode rate limits, Anchor IDL accounts,
   SPL Governance vote weight, BONKbot slippage and Trojan MEV Protect.
   Together with the other three batch-18 files this is the fifty pages
   from 300 to 350.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-drift-perp-margin-liquidation",
    group: "solana",
    date: "2026-12-20",
    tag: "Drift · Perps",
    question: "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
    shortQ: "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the last trade prints a loss",
    title: "Drift Perp Margin & Liquidation: How It Works | AutoCat",
    desc: "A Drift perp is liquidated when margin health reaches zero at the oracle mark price. Cross vs isolated margin, leverage, funding and the insurance fund decide how much cushion you had.",
    keywords: "drift protocol liquidation, drift perp margin, drift free collateral, drift margin health, drift isolated margin cross margin, solana perp liquidation price, drift insurance fund, drift funding rate",
    lede: "Drift Protocol runs perpetual futures on Solana on top of a cross-margin risk engine. Your collateral and your liabilities are both marked to the oracle price every slot, and a position is liquidated when the account can no longer cover its losses with the margin weight Drift assigns — not when the chart shows a red candle.",
    short: [
      { b: "Liquidation uses the oracle mark.", t: "Drift prices positions from its oracle feed (Pyth and Switchboard accounts), so a thin pool wick on a chart does not liquidate you, and a stale oracle read can." },
      { b: "Free collateral hits zero first.", t: "Drift subtracts weighted liabilities from weighted collateral; the moment free collateral is negative, the liquidation engine can close part or all of the position." },
      { b: "Margin mode changes the buffer.", t: "Cross margin shares all free collateral across markets in one account, while an isolated position keeps its own collateral and is liquidated on its own." }
    ],
    blocks: [
      {
        h: "How Drift turns collateral into free collateral",
        p: [
          "Drift does not add up unrealised profit as freely spendable cash. Each spot asset carries a <b>margin weight</b> (for example SOL or USDC are weighted below 100%), and each perp and borrow has a <b>liability weight</b> that inflates the debt side. Free collateral is the weighted value of the account's assets minus its weighted liabilities, all at the oracle's mark price.",
          "When you open a perp with leverage, the margin you post is the initial collateral Drift requires; the account stays healthy while the weighted assets cover the weighted liabilities. A loss, an increase in position size, a funding payment or a borrow that grows faster than the collateral pushes that number down toward zero."
        ],
        code: {
          lines: [
            "// simplified free-collateral read for one Drift account",
            "// every value is priced at the oracle mark, not the last trade",
            "const collateral = assets.reduce((s, a) => s + a.usd * a.marginWeight, 0);",
            "const liab = perps.reduce((s, p) =>",
            "  s + Math.abs(p.baseSize) * p.markPrice / p.liabilityWeight, 0)",
            "  + borrows.reduce((s, b) => s + b.usd / b.liabilityWeight, 0);",
            "",
            "const freeCollateral = collateral - liab;",
            "const healthy = freeCollateral > 0;",
            "// Drift liquidates as soon as free collateral is <= 0",
            "// and can take a partial fill at a time on a large position"
          ]
        }
      },
      {
        h: "Where the loss actually came from",
        table: {
          head: ["What changed", "Why it liquidated", "What would have prevented it"],
          rows: [
            ["Price moved against the perp", "Liability side grew faster than weighted collateral", "Lower leverage, more USDC collateral, wider stop"],
            ["Funding kept being paid", "Repeated funding payments drained free collateral while open", "Close stale trend positions, post more margin"],
            ["Oracle spike", "Mark price jumps to the oracle, not the pool's last trade", "Keep buffer above the margin requirement, not at it"],
            ["Isolated position ran out", "Only that position's collateral backs it; cannot borrow from the main account", "Use cross margin or add isolated collateral"],
            ["Large position, partial close", "A position too big for the book closes in pieces over several transactions", "Size the position against open interest and depth"]
          ]
        }
      },
      {
        h: "How to read the liquidation price before it happens",
        p: [
          "Drift shows a position's liquidation price using the current free collateral, the margin weights and the oracle feed for that market. Because cross margin shares collateral, adding USDC or closing a losing market moves the liquidation price of every other perp in the same sub-account. In isolated mode the liquidation price depends only on that position's collateral and its market.",
          "After a liquidation Drift's liquidation engine attempts to fill the position against the book and then the <i>insurance fund</i> covers any deficit the liquidator cannot recover. A large deficit can take a slice from the insurance fund, and in extreme cases Drift can socialise losses through the stake mechanism rather than leave the account negative.",
          "A liquidated account is not always fully closed at once. If the position is larger than the book can absorb, the engine closes a partial amount and leaves the rest open with a reduced size and updated liquidation price; you can still deposit collateral to stop the next partial close while the remaining position is alive."
        ]
      }
    ],
    faq: [
      { q: "What price does Drift use to liquidate?", a: "Drift marks positions at its oracle price — the Pyth or Switchboard price account configured for that market — rather than the last trade on a DEX. A wick on one pool does not set the mark unless the oracle follows it." },
      { q: "Does cross margin share collateral across all Drift perps?", a: "Yes. In cross margin every free collateral balance in the sub-account backs every market, so one losing position can pull the whole account toward zero. An isolated position only has its own collateral behind it." },
      { q: "What happens to my collateral after liquidation?", a: "The liquidator closes what it can and any remaining deficit is taken from the account's remaining collateral, then from Drift's insurance fund. You do not keep a negative balance on Drift." },
      { q: "Can I avoid liquidation by adding collateral late?", a: "Adding USDC or SOL while the position still exists raises free collateral and moves the liquidation price away. Once the engine has closed the position, the loss is realised and new collateral cannot undo it." }
    ],
    links: [
      { h: "/qa/solana-jupiter-perps-liquidation-price.html", t: "Jupiter Perps liquidation price", d: "How another Solana perp venue computes the same liquidation price from fees, collateral and position size." },
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "Why a stop order is a plan rather than a guarantee, and how it behaves on a thin book." },
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth, defined", d: "What a large position does to the book when the liquidation engine tries to close it." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-sanctum-lst-infinity-swap",
    group: "solana",
    date: "2026-12-20",
    tag: "Sanctum · LST",
    question: "Why does my Sanctum Infinity (INF) swap or withdrawal take longer than expected?",
    shortQ: "Sanctum Infinity is a pool of many LSTs whose value is the weighted NAV of its reserves; buying or selling INF routes through that pool, and redeeming a specific LST can wait on its reserves or unstake path",
    title: "Sanctum Infinity Swap Stuck or Delayed: Why | AutoCat",
    desc: "Sanctum Infinity (INF) swaps route through a multi-LST pool. Delays and errors come from slippage, a thin LST reserve, the pool's swap fee and the unstake delay on the LST you asked for.",
    keywords: "sanctum infinity swap, sanctum inf swap failed, sanctum lst swap slippage, sanctum infinity withdrawal delayed, sanctum infinity nav, solana lst swap, sanctum unstake delay, sanctum router error",
    lede: "Sanctum Infinity lets you hold one token — INF — that represents a basket of Solana liquid staking tokens, priced by the value of the basket rather than by a single pool. Swapping SOL or an LST into INF deposits into that basket, and swapping back out asks the router for the best LST or for SOL. Delays and failures come from the pool and from the specific LST you asked for, not from the network.",
    short: [
      { b: "INF is priced by its NAV.", t: "The INF exchange rate is the total value of the pool's LST reserves divided by its supply, so its price in SOL drifts up with staking rewards instead of trading freely." },
      { b: "LST reserves are finite.", t: "Redeeming INF for a specific LST needs that LST in the pool, or the router routes through a DEX swap; a thin reserve or a low weight can fail or slip." },
      { b: "Unstaking is an epoch wait.", t: "Going all the way to SOL means switching to an LST and then calling its unstake, which deactivates and pays out at the end of an epoch." }
    ],
    blocks: [
      {
        h: "What the Infinity pool actually holds",
        p: [
          "Each LST in the Sanctum Infinity basket has a staking rate — SOL per LST — that grows with every epoch. The pool's NAV is the sum of each LST's balance times its rate, and the mint and redemption of INF use that NAV per token. The pool also charges a small swap fee and rebalances the weights among LSTs so no single token dominates.",
          "When you swap SOL or an LST to INF you add liquidity at NAV; when you swap INF to an LST the router either takes the LST out of the pool's reserve or swaps INF through a partner pool. That is why the quote for INF to an LST can differ from the NAV: the difference is fee, slippage and reserve availability."
        ],
        code: {
          lines: [
            "// read Infinity's LST list and each token's rate from the Sanctum API",
            "// GET https://sanctum-s-api.fly.dev/v1/sol-lst/list",
            "{",
            "  \"lsts\": [",
            "    { \"symbol\": \"INF\", \"mint\": \"5oVNBeEEQvYi1cX3ir8Dx5n1P7pdxydbGF2X4TxVusJm\",",
            "      \"solValue\": \"1.193\", \"isInfinity\": true }",
            "  ]",
            "}",
            "",
            "// a swap INF -> someLST fails or slips when:",
            "// - the quote's minOut is not met at execution (slippage)",
            "// - the reserve of that LST is below the amount you asked for",
            "// - the route falls back to a DEX pool with a different price"
          ]
        }
      },
      {
        h: "The three paths back to SOL",
        table: {
          head: ["You want", "What it does", "How long", "What can fail"],
          rows: [
            ["INF → another LST", "Sanctum router swaps or redeems from the Infinity reserve", "Seconds", "Slippage, thin reserve, route not found"],
            ["INF → SOL (instant)", "Router swaps INF through a DEX or LST market at the market price", "Seconds", "Price impact, lower price than NAV"],
            ["LST → SOL (unstake)", "Calls the LST's own unstake; stake is deactivated then paid out", "Usually about one epoch (roughly 2 days)", "Epoch boundary, reserve liquidity, minimum amount"],
            ["INF → SOL (two steps)", "Swap INF to an LST, then unstake that LST", "One epoch plus a swap", "Both of the above"]
          ]
        }
      },
      {
        h: "What to check when the swap fails",
        p: [
          "Read the route the Sanctum app shows before signing: the pool fee, the price impact and the LST it chose. If the failure is a slippage error, widen the tolerance slightly or split the trade rather than sending the same transaction again, because the pool state has changed since the quote. If the route says it needs a partner DEX, the price is coming from that DEX, not from NAV.",
          "If the wait is after you pressed unstake, that is not the Infinity pool at all: the LST's own unstake is deactivating stake accounts, which settles at the end of an epoch. Check the epoch on a Solana explorer and wait for the next epoch boundary before expecting SOL to land."
        ],
        warn: "INF is a pool token, not a promise of 1:1 SOL. Its NAV per token grows with staking rewards and can move with the pool's fee and composition. A quote far from the displayed NAV is a red flag — read the route rather than trusting the headline number."
      }
    ],
    faq: [
      { q: "Why is the INF price not exactly the sum of its LSTs?", a: "It is the pool's total NAV divided by the INF supply. A quote that differs from that NAV is reflecting the swap fee, the pool's weight limits or a route through a DEX, not the token's accounting value." },
      { q: "Can I turn INF into SOL immediately?", a: "Yes, at the market price: the router swaps INF through an LST or DEX pool. If you instead unstake an LST, the stake deactivates for one epoch before SOL is withdrawable." },
      { q: "Why did my Sanctum quote expire?", a: "Solana rates change every epoch and pool reserves change with every swap, so a quote is only valid for a few seconds. Re-quote, confirm the route and sign the fresh transaction." }
    ],
    links: [
      { h: "/qa/solana-marinade-msol-delayed-unstake.html", t: "Marinade mSOL delayed unstake", d: "Why an LST unstake waits for an epoch and where the SOL sits in the meantime." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How a pool of LSTs is valued and why its TVL is not the same as its supply." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The gap between a quote and a fill, and how a route through a pool produces it." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "The reserves and invariant behind an AMM quote." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-squads-multisig-threshold-execute",
    group: "solana",
    date: "2026-12-20",
    tag: "Squads · Multisig",
    question: "Why won't my Squads multisig transaction execute after enough members approved?",
    shortQ: "A Squads proposal executes only after it reaches the multisig threshold, is not stale or cancelled, and the executor pays the vault rent and fee; a member or threshold change after creation can leave it unexecutable",
    title: "Squads Multisig Threshold Not Executing: Fix | AutoCat",
    desc: "Squads executes a proposal once approvals reach the threshold and a member runs the execute instruction. Stale indexes, a cancelled or rejected proposal and vault rent explain the rest.",
    keywords: "squads multisig execute failed, squads threshold not met, squads proposal stale, squads multisig transaction index, squads execute transaction, solana squads v4 error, squads proposal cancelled, squads vault not enough sol",
    lede: "Squads is the common multisig for Solana teams and treasuries: a set of members, a threshold, and proposals that are approved one by one and then executed. “Enough members approved but the transaction did not run” is usually not a signature problem — it is the proposal's state, the vault's transaction index or the vault's SOL balance.",
    short: [
      { b: "Approvals must reach the threshold.", t: "A Squads proposal becomes executable when the number of member approvals is at least the multisig's threshold; a member who approved with a different key or a removed member does not count." },
      { b: "Proposals execute in vault order.", t: "Each vault transaction has a sequential index; executing a later index can make an earlier proposal stale, and a stale proposal cannot be executed." },
      { b: "The vault pays rent and fees.", t: "The transaction is signed by the vault PDA, so the vault needs enough SOL for the account rent and the network fee of anything the instruction creates." }
    ],
    blocks: [
      {
        h: "The proposal's state machine",
        p: [
          "In Squads v4 a proposal moves through states: <code>Active</code> while members approve or reject it, <code>Approved</code> once the threshold is met, then <code>Executed</code>, or <code>Rejected</code> / <code>Cancelled</code> if a member cancels it before execution. A proposal that looks “approved” in the UI but is still <code>Active</code> has not reached the threshold the program reads.",
          "A configured threshold set at multisig creation applies to every new proposal. If the threshold was raised after a proposal was drafted, old approvals may no longer be enough. If a member was removed after approving, their approval no longer counts toward the current member set — the program counts approvals from the multisig's current members."
        ],
        table: {
          head: ["What the UI shows", "What the program sees", "What to do"],
          rows: [
            ["“2 of 3 approved” but execution fails", "Threshold is actually 3, or a signer is no longer a member", "Open the multisig settings and check the threshold and member list"],
            ["Proposal approved, button greyed out", "Proposal is stale: a later vault transaction index was executed first", "Create a fresh proposal at the current index"],
            ["“Proposal is rejected/cancelled”", "Another member rejected or cancelled it", "Create a new proposal; a cancelled proposal cannot be revived"],
            ["Execute transaction fails with insufficient funds", "Vault PDA lacks SOL for rent or the inner instruction's fee", "Send SOL to the vault address, then retry execute"],
            ["Threshold looks met but approval was by a removed member", "Approvals only count from current members", "Have a current member approve again"]
          ]
        }
      },
      {
        h: "Reading the vault and the transaction index",
        p: [
          "The vault PDA is the account that actually signs on-chain. Its SOL balance is what pays for the rent of accounts the inner instruction creates and for the fee. A vault that only holds the treasury token and a little SOL can still fail if the transaction is supposed to create a new account or close one with a rent refund going elsewhere.",
          "Every transaction a vault proposes takes the next index from the vault's <code>transactionIndex</code> counter. The program requires the executed index to match the vault's current expected index. If an earlier proposal was never executed and someone executed a later one first, the earlier proposal's index is behind the counter and the program rejects it as stale — the fix is a new proposal, not more approvals."
        ],
        code: {
          lines: [
            "// find the vault PDA for a Squads v4 multisig (index 0 is the default)",
            "import { PublicKey } from '@solana/web3.js';",
            "import * as multisig from '@sqds/multisig';",
            "",
            "const [vault] = multisig.getVaultPda({",
            "  multisigPda, index: 0n,",
            "});",
            "",
            "// the vault's SOL pays rent + fee",
            "const lamports = await connection.getBalance(vault);",
            "console.log(vault.toBase58(), lamports / 1e9, 'SOL');",
            "",
            "// a stale proposal: transactionIndex < vault.transactionIndex",
            "// -> create a new proposal at the current index"
          ]
        }
      },
      {
        h: "What to check in order before asking for more signatures",
        ul: [
          "<b>Threshold.</b> Settings → Members: the number next to the multisig is the number of approvals an <code>Active</code> proposal needs before it is approved.",
          "<b>Proposal state.</b> Open the proposal itself; <code>Approved</code> is executable, <code>Active</code> still needs a member's approval, and <code>Rejected</code> or <code>Cancelled</code> is finished.",
          "<b>Vault index.</b> The transaction's index has to equal the vault's next index. A mismatch is a stale proposal — draft a new one.",
          "<b>Vault SOL.</b> The vault PDA needs SOL for rent of accounts the inner instruction creates and for the network fee; it cannot borrow from your wallet.",
          "<b>Wrong program or cluster.</b> A Squads v3 multisig and a v4 multisig are different programs; a transaction built for one will not execute on the other."
        ]
      }
    ],
    faq: [
      { q: "How many approvals does a Squads transaction need before execute?", a: "The multisig's threshold. A proposal moves from Active to Approved when the number of current-member approvals reaches that threshold; any member can then submit the execute instruction." },
      { q: "What is a stale proposal in Squads?", a: "A proposal whose transaction index is lower than the vault's current transaction index. Because vault transactions execute in order, once a later index has run, the skipped proposal can no longer execute and has to be recreated." },
      { q: "Where does the SOL for a Squads transaction come from?", a: "The vault PDA pays the network fee and any rent for accounts the instruction creates. Fund the vault address, not a member wallet, if the execute fails with insufficient funds." },
      { q: "Can a removed member's approval count?", a: "No. Approvals are counted against the multisig's current member list, so if the member who approved was removed after approving, the proposal may fall back below the threshold." }
    ],
    links: [
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe multisig threshold not met", d: "The same threshold arithmetic on an EVM Safe, and why an old approval can vanish." },
      { h: "/qa/crypto-gnosis-safe-nonce-out-of-order.html", t: "Safe nonce out of order", d: "How ordering rules block one signed transaction behind another." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address, defined", d: "Why a vault address has no private key and signs through the program." },
      { h: "/glossary/authority-renounced.html", t: "Authority, defined", d: "Who can sign for a PDA and what an authority can still change." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-dialect-blinks-action-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "Dialect · Blinks",
    question: "Why does a Solana Blink or Solana Action fail with “action failed” when I press it?",
    shortQ: "A Blink is an Action URL that builds a transaction on its server; the action fails when the endpoint errors, the CORS headers are missing, the POST account is not a valid Solana address, or the wallet cannot sign what came back",
    title: "Solana Blink / Action Failed: Causes and Fixes | AutoCat",
    desc: "A Blink fetches JSON from an Action URL and asks your wallet to sign a transaction. “Action failed” means the endpoint errored, a header was missing, or the wallet refused it.",
    keywords: "solana blink action failed, solana actions error, blink url not working, solana action post response, action failed phantom, dialect blinks failed, blink cors headers, solana actions api",
    lede: "A Blink is a Solana Action wrapped in a URL that a wallet or an X post can turn into a button. The wallet sends a GET to the action URL for the label, then a POST with your account address and expects back a base64 transaction. “Action failed” is the wallet's catch-all message for every step in that exchange going wrong.",
    short: [
      { b: "GET describes, POST builds.", t: "The GET response is a JSON document with a title, icon and label; the POST with your account returns the transaction. An error in either step is shown as “action failed”." },
      { b: "The endpoint must send the right headers.", t: "A Solana Action needs CORS for the wallet's origin, JSON content type, the action-version and supported-chain headers, and an uncompressed response." },
      { b: "The returned transaction must match.", t: "The transaction has to be serialised as base64, use a fresh blockhash, and only touch accounts your wallet can sign or read; an expired blockhash fails at send." }
    ],
    blocks: [
      {
        h: "The two requests a Blink makes",
        p: [
          "A Blink URL, in its <code>solana-action:</code> or <code>solana:https://</code> form, points at an Action API endpoint. The wallet or client sends a <code>GET</code> to render it, then when you press the button sends a <code>POST</code> whose JSON body is <code>{ \"account\": \"&lt;your wallet&gt;\" }</code> and expects a <code>transaction</code> field that is a base64-encoded serialised Solana transaction, plus an <code>message</code> string for the toast.",
          "If the endpoint cannot build a transaction for the account you passed, it should return a JSON error body with a <code>message</code>; the client shows “action failed” either way, so the real cause is on the endpoint or in the headers it returned."
        ],
        code: {
          lines: [
            "# 1) ask what the action is",
            "curl -s https://example.com/actions/claim | jq",
            "# -> { title, icon, label, disabled, links... }",
            "",
            "# 2) ask it to build the transaction for your wallet",
            "curl -s -X POST https://example.com/actions/claim \\",
            "  -H 'Content-Type: application/json' \\",
            "  -d '{\"account\":\"9xQe...YourWallet\"}' | jq",
            "# -> { transaction: \"base64...\", message: \"...\" }",
            "",
            "# headers an Action endpoint must answer with:",
            "# Access-Control-Allow-Origin: *",
            "# Access-Control-Allow-Methods: GET,POST,OPTIONS",
            "# Access-Control-Allow-Headers: Content-Type, Authorization, Content-Encoding",
            "# Content-Type: application/json",
            "# X-Action-Version: 2.1.3",
            "# X-Blockchain-Ids: solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"
          ]
        }
      },
      {
        h: "Where “action failed” actually comes from",
        table: {
          head: ["Symptom", "Likely cause", "Fix on the site"],
          rows: [
            ["Works in curl, fails in the wallet", "CORS origin or headers missing, or response compressed", "Allow the wallet origin, send the Action headers, keep the response uncompressed"],
            ["Fails with “failed to deserialize”", "POST body missing account or account is not a base58 public key", "Validate the account field and return a JSON message"],
            ["Wallet opens and then errors", "Transaction blockhash already expired or wrong cluster", "Use a fresh blockhash and target the cluster the wallet is on"],
            ["Action disabled / button greyed", "GET response has disabled:true (wallet not eligible)", "Return disabled reasons in the message field"],
            ["Blink in an X post does nothing", "URL is not https or the action endpoint is not registered", "Serve over https and test with the Blinks Inspector"]
          ]
        }
      },
      {
        h: "Testing a Blink without a wallet",
        p: [
          "The Dialect Blinks Inspector is the fastest way to see the GET JSON, the POST transaction and the exact headers. Paste the URL there, check that the GET response has a title and a label, then press the action with a test public key and confirm the transaction deserialises.",
          "For an endpoint you run yourself, log the POST <code>account</code> and return a small JSON message on every failure path. The wallet only shows a toast; the endpoint's own log is where the real reason lives."
        ],
        warn: "A Blink URL can be a phishing lure. Only sign an action from a link you trust, read the transaction in your wallet's simulation or review screen, and never approve a request that asks for your seed phrase or a blind signature."
      }
    ],
    faq: [
      { q: "What is the difference between a Blink and a Solana Action?", a: "A Solana Action is the API: a URL that returns JSON and a transaction. A Blink is the client-side rendering of that action — a button in a wallet or a post on X — that uses the same action URL." },
      { q: "Why does my Blink work in the inspector but fail in Phantom?", a: "The inspector is not constrained by the wallet's CORS rules or its transaction review. Check the Access-Control-Allow-Origin header for the wallet's origin, the response Content-Encoding and the blockhash age." },
      { q: "Which headers does a Solana Action endpoint need?", a: "CORS headers that allow the wallet origin and the POST content type, Content-Type: application/json, an X-Action-Version header, and X-Blockchain-Ids with the Solana mainnet chain id. The response should be sent uncompressed." }
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "The flags to send the POST body and read the response headers an Action returns." },
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired", d: "Another wallet request that fails before a transaction is signed." },
      { h: "/qa/solana-versioned-transaction-legacy-wallet.html", t: "Versioned transaction on a legacy wallet", d: "Why a wallet refuses a transaction whose format it does not understand." },
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "The account a Blink's claim transaction often has to create first." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-helius-das-api-asset-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Helius · DAS",
    question: "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
    shortQ: "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or a non-DAS RPC returns “asset not found”",
    title: "Helius DAS API “Asset Not Found”: Causes | AutoCat",
    desc: "getAsset returns “asset not found” when the id is not an indexed digital asset, the mint is fungible, the Token-2022 mint is not in the index, or the endpoint is not a DAS-enabled RPC.",
    keywords: "helius das asset not found, getasset asset not found, helius das api error, solana das asset not found, helius getasset 400, das rpc getAssetsByOwner, helius token metadata, solana cnft not indexed",
    lede: "The Digital Asset Standard (DAS) API is a Helius (and Triton) index of Solana NFTs and tokens that turns a mint or asset id into metadata, authorities and off-chain JSON in one call. It is an index, not the chain itself: “asset not found” means the index has no row for the id you sent, which is not always the same as the account not existing.",
    short: [
      { b: "The id must be the asset id.", t: "getAsset takes the asset's id (for an NFT usually its mint address) as a base58 string; a truncated address, a token account address or a transaction signature returns not found." },
      { b: "Fungible tokens need another call.", t: "A plain SPL fungible mint is not a digital asset in DAS; getAssetsByOwner with showFungible:true lists it, while getAsset on that mint can return asset not found." },
      { b: "The RPC must support DAS.", t: "DAS methods are a Helius/Triton add-on; sent to a plain public RPC they answer method not found, and an endpoint without the add-on enabled may return an empty error." }
    ],
    blocks: [
      {
        h: "What DAS indexes and what it does not",
        p: [
          "DAS indexes Metaplex Token Metadata, Metaplex Core assets and compressed NFTs (cNFTs), plus Token-2022 tokens that carry metadata. Each indexed asset has an id (its mint), an interface (<code>V1_NFT</code>, <code>V1_PRINT</code>, <code>LEGACY_NFT</code>, <code>FUNGIBLE</code>, <code>FUNGIBLE_ASSET</code>, <code>PROGRAMMABLE_NFT</code>, <code>MplCoreAsset</code>) and a grouping of collection, creators and royalties.",
          "A freshly minted NFT left out of the index, a mint with broken or missing Metaplex metadata, or a Token-2022 token whose extension the index does not understand can all return <code>asset not found</code> on <code>getAsset</code> even though the mint account exists on-chain. The RPC account and the DAS index are read separately."
        ],
        code: {
          lines: [
            "// DAS getAsset — the id is the asset's mint, base58",
            "const res = await fetch(heliusRpc, {",
            "  method: 'POST',",
            "  headers: { 'Content-Type': 'application/json' },",
            "  body: JSON.stringify({",
            "    jsonrpc: '2.0', id: 1, method: 'getAsset',",
            "    params: { id: 'MintAddressHere', displayOptions: { showFungible: true } }",
            "  })",
            "}).then(r => r.json());",
            "",
            "// list a wallet's fungible + NFT assets instead of one id:",
            "// method: 'getAssetsByOwner', params: { ownerAddress, page: 1, limit: 100,",
            "//   displayOptions: { showFungible: true, showNativeBalance: true } }",
            "",
            "// confirm the mint exists on chain first:",
            "// getAccountInfo(mint) -> { value: { owner: 'Tokenkeg...' } }"
          ]
        }
      },
      {
        h: "Which failure you are looking at",
        table: {
          head: ["Call and result", "Meaning", "What to do"],
          rows: [
            ["getAsset → asset not found", "The id is not an indexed digital asset", "Confirm the id is the mint, then try getAssetsByOwner to see what the index has"],
            ["getAsset on a USDC-like mint", "Fungible mints are not returned as an asset by getAsset", "Use getAssetsByOwner with showFungible:true or getTokenAccountsByOwner"],
            ["-32601 method not found", "The RPC is not a DAS endpoint", "Use the Helius DAS endpoint or another DAS-enabled RPC"],
            ["getAssetsByOwner returns nothing for a known NFT", "Mint not indexed yet or compacted cNFT needs a tree lookup", "Retry later, or read the asset via getCompressedNftProof / DAS getAssetProof"],
            ["getAsset works, metadata JSON is null", "The asset is indexed but its off-chain JSON is missing", "Read the URI from content.json_uri and fetch it yourself"]
          ]
        }
      },
      {
        h: "Before blaming Helius: check the mint on-chain",
        p: [
          "Call <code>getAccountInfo</code> with the mint on the same RPC. If it returns null, the mint does not exist on this cluster — a devnet mint checked on mainnet, or a typo in one character, looks exactly like a missing asset. If the owner is the Token program and the account is a plain fungible mint, DAS will not return it as an asset.",
          "If the mint is a compressed NFT, the asset account does not live at the mint address on-chain; the DAS index is the only place the leaf is resolved. Keep the tree address and the leaf id from the mint transaction and query the DAS proof method when a transaction has to act on it."
        ]
      }
    ],
    faq: [
      { q: "Why does getAsset say asset not found for a valid Solana mint?", a: "Because the id has to be an indexed digital asset. A fungible SPL mint, an unindexed Token-2022 token, or a mint whose metadata is missing is not a DAS asset, so the index has no row to return." },
      { q: "Is “asset not found” the same as “account not found”?", a: "No. “Account not found” is an RPC error for an account that does not exist on-chain at that address. “Asset not found” is the DAS index saying it has no digital-asset record for the id." },
      { q: "Which DAS method should I use for fungible tokens?", a: "Use getAssetsByOwner with displayOptions.showFungible set to true to list a wallet's fungible tokens and native balance, or read the token accounts directly with getTokenAccountsByOwner." }
    ],
    links: [
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Compressed NFT not showing", d: "Why a cNFT lives in a tree and an index instead of its own mint account." },
      { h: "/qa/solana-token-metadata-missing-phantom-metaplex.html", t: "Token metadata missing in Phantom", d: "The Metaplex metadata account a mint needs before a wallet draws it." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who can change the name, image and JSON pointer of an asset." },
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "The token program whose extensions a DAS index has to understand." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-quicknode-add-on-rate-limit",
    group: "solana",
    date: "2026-12-20",
    tag: "QuickNode · RPC",
    question: "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
    shortQ: "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its monthly quota answers 429 or a plan error before the node is down",
    title: "QuickNode Rate Limit & Add-On Quota Errors | AutoCat",
    desc: "QuickNode's Solana endpoints have per-method rate limits, plan credit balances and separate add-on quotas. A 429 or add-on error means one of those meters is spent, not that the node is down.",
    keywords: "quicknode rate limit, quicknode 429 solana, quicknode add-on error, quicknode credits exceeded, quicknode solana rpc limit, quicknode das addon, quicknode token metadata api error, quicknode plan limit reached",
    lede: "QuickNode sells Solana RPC as metered endpoints: each plan has a request-per-second rate limit, a monthly credit balance and a set of add-ons (DAS, Token Metadata, NFT API, priority-fee API and others) with their own quotas. When one of those meters runs out, the endpoint still answers — with a 429, a plan error or an add-on error — and that is different from the chain being unavailable.",
    short: [
      { b: "Method limits are per endpoint.", t: "QuickNode applies a per-method rate limit and a total request limit to your endpoint; expensive calls such as getProgramAccounts count more and trip their own cap." },
      { b: "Add-ons have their own quotas.", t: "DAS, Token Metadata and NFT API calls are billed as add-on requests and are only enabled on the plans that include them; over the quota the add-on answers an error." },
      { b: "A 429 is not a dead node.", t: "Retry with backoff, batch where the method allows it and cache repeated reads; moving heavy reads to a second provider stops one quota from starving the rest." }
    ],
    blocks: [
      {
        h: "The meters QuickNode runs on a Solana endpoint",
        table: {
          head: ["Meter", "What trips it", "What you see", "What to do"],
          rows: [
            ["Requests per second", "Burst of JSON-RPC calls from a bot or front end", "HTTP 429 with a rate-limit message", "Back off exponentially, batch, add a queue"],
            ["Method-level limit", "Heavy methods called in a loop (getProgramAccounts, getSignaturesForAddress)", "429 on that method only", "Use dataSlice filters, smaller pages, cache"],
            ["Monthly credits", "Total credits for the plan used up", "402 / plan limit error", "Upgrade the plan or wait for the reset"],
            ["Add-on quota", "DAS / Token Metadata / NFT API calls over their monthly cap", "Add-on quota or plan error", "Enable the add-on on the right plan; cache results"],
            ["Disabled add-on", "Calling a DAS method on an endpoint without the add-on", "Add-on not available / method error", "Turn on the add-on in the QuickNode dashboard"]
          ]
        }
      },
      {
        h: "How to back off without making it worse",
        p: [
          "A 429 means the server has already counted the request against the limit. Retrying in a tight loop keeps the window full and can extend the throttle. Read the retry hint if the response includes one, wait with jitter, and reduce the burst before retrying. For polling, a 400 ms–1 s interval with a cached result is usually enough for wallet balances; only block and transaction lookups need to be faster.",
          "Expensive reads are the usual cause. <code>getProgramAccounts</code> without a dataSlice or memcmp returns megabytes and costs as much as many small calls; <code>getSignaturesForAddress</code> with a large limit does the same. Page through signatures with <code>before</code> and cache the page in your own store."
        ],
        code: {
          lines: [
            "async function rpcWithBackoff(url, body, tries = 5) {",
            "  let wait = 250;",
            "  for (let i = 0; i < tries; i++) {",
            "    const res = await fetch(url, {",
            "      method: 'POST',",
            "      headers: { 'Content-Type': 'application/json' },",
            "      body: JSON.stringify(body),",
            "    });",
            "    if (res.status !== 429 && res.status !== 503) return res;",
            "    await new Promise(r => setTimeout(r, wait + Math.random() * wait));",
            "    wait *= 2; // 250, 500, 1000, 2000 ms",
            "  }",
            "  throw new Error('RPC still throttled after retries');",
            "}",
            "",
            "// batch independent reads instead of one request each:",
            "// [{ jsonrpc:'2.0', id:1, method:'getBalance', params:[a] },",
            "//  { jsonrpc:'2.0', id:2, method:'getBalance', params:[b] }]",
            "// a JSON array body is one HTTP request and one rate-limit slot"
          ]
        }
      },
      {
        h: "Splitting the load across endpoints",
        p: [
          "Keep a second free or paid RPC behind a simple router and send heavy reads (holder lists, transaction history, getProgramAccounts) to one provider while the wallet UI's balance and sendTransaction calls stay on QuickNode. QuickNode itself recommends a dedicated endpoint per environment so a test script cannot exhaust the production quota.",
          "Check the QuickNode dashboard's usage view before assuming a limit: it breaks credits down per method and per add-on, so a 429 on <code>getAsset</code> while normal RPC calls pass points straight at the DAS add-on quota rather than at the endpoint's request-per-second limit."
        ]
      }
    ],
    faq: [
      { q: "Does QuickNode have a free Solana endpoint?", a: "QuickNode's free tier gives a small monthly credit allowance and a low per-second limit on a shared endpoint. DAS and other add-ons are generally plan features; check the plan table for the endpoint you created." },
      { q: "Why do normal RPC calls work while getAsset fails?", a: "getAsset is a DAS add-on method, not a base JSON-RPC method. If the add-on is not enabled or its monthly quota is spent, only add-on calls fail while getBalance and sendTransaction keep working." },
      { q: "Is a 429 from QuickNode a network error?", a: "No. A 429 means QuickNode's meter for your request rate, your method or your plan credits is full. Back off, batch or reduce the request, and check the dashboard usage breakdown." }
    ],
    links: [
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate-limit backoff", d: "Why a public RPC throttles and how to back off without hammering it." },
      { h: "/errors/rpc-429-rate-limit.html", t: "RPC 429 rate limit error", d: "The error page for a throttled Solana JSON-RPC request." },
      { h: "/errors/rpc-403-forbidden.html", t: "RPC 403 forbidden", d: "When the endpoint answers 403 instead of 429 — usually the key or origin, not the rate." },
      { h: "/qa/solana-rpc-node-behind-slots.html", t: "RPC node behind slots", d: "How to tell a lagging node from a rate-limited one." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-anchor-idl-account-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Anchor · IDL",
    question: "Why does Anchor say “Account Not Found” or fail to load the IDL for my program?",
    shortQ: "Anchor's IDL is a JSON description a client needs to decode a program, and it is not stored on-chain unless the program published an IDL account; “account not found” usually means the wrong program id, cluster or PDA seeds",
    title: "Anchor IDL or Account Not Found Error: Fix | AutoCat",
    desc: "An Anchor client needs the program's IDL and the id for the right cluster. “Account not found” usually means the wrong program id, cluster or PDA seeds, or an IDL account never published.",
    keywords: "anchor idl account not found, anchor idl fetch error, anchor account not found, anchor program id mismatch, anchor account not initialized, anchor idl account, solana anchor client error, anchor idl init",
    lede: "Anchor makes Solana programs easier to call: an IDL describes every instruction, account and type, and the client uses it to build and decode transactions. The confusion starts because an IDL is not part of the on-chain program by default. A missing IDL account, a program id for another cluster and a PDA that was never initialised all surface as a not-found error.",
    short: [
      { b: "The IDL is not on-chain by default.", t: "Anchor stores an IDL in a separate IDL account only if the developer ran anchor idl init; otherwise your client must be given the JSON file directly." },
      { b: "Program id and cluster must match.", t: "A program id deployed on devnet does not exist on mainnet; the client builds the wrong address and gets account not found or owner mismatch." },
      { b: "A PDA exists only after init.", t: "PDAs are derived from seeds and never stored until an initialise instruction creates them; reading one before creation returns null." }
    ],
    blocks: [
      {
        h: "The three different “not found” errors",
        table: {
          head: ["Message", "What Anchor is doing", "Usual cause"],
          rows: [
            ["Account Not Found (client-side)", "The client looked up an IDL account or a program account and got null", "No IDL account published, wrong program id, wrong cluster"],
            ["AccountNotInitialized (3008)", "An instruction read a PDA the program expects to exist", "PDA was never created with initialize, or seeds differ"],
            ["AccountOwnedByWrongProgram (3007)", "An account exists but its owner is another program", "Wrong account address, or the program id in the IDL does not match the deployed program"],
            ["getIdl: IDL account not found", "anchor idl fetch read the IDL PDA and found nothing", "The program was built without anchor idl init or IDL is embedded in the program binary instead"]
          ]
        },
        code: {
          lines: [
            "// check what is actually deployed at the program id on this cluster",
            "const info = await connection.getAccountInfo(new PublicKey(programId));",
            "if (!info) console.log('no program at this id on this cluster');",
            "else console.log('owner:', info.owner.toBase58(),",
            "  'executable:', info.executable);",
            "",
            "// check a PDA before every read:",
            "const [pda] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from('config'), user.toBuffer()], programId);",
            "const acc = await connection.getAccountInfo(pda);",
            "if (!acc) console.log('not initialized yet:', pda.toBase58());",
            "",
            "// the anchor client with the IDL JSON bundled (no on-chain IDL needed)",
            "const program = new Program(idlJson, programId, provider);"
          ]
        }
      },
      {
        h: "How Anchor finds an IDL on-chain",
        p: [
          "Anchor's CLI can publish an IDL to a PDA derived from the program id (the IDL account), but publishing is opt-in: a program deployed with <code>anchor deploy</code> alone has no IDL account. Newer Anchor versions can also embed the IDL in the program binary, and some teams publish the JSON to a metadata server or a GitHub release instead, so <code>anchor idl fetch</code> fails even though the program works.",
          "If you are the developer, keep the built <code>target/idl/&lt;name&gt;.json</code> in your front end and pass it to the Program constructor directly. If you are integrating someone else's program, ask for the IDL or read the program's instructions from its source and the on-chain transaction logs."
        ]
      },
      {
        h: "Why a PDA read returns null",
        p: [
          "A program-derived address has no key and holds no data until an instruction writes to it. The seeds are the whole identity: change a seed prefix, the order of the seeds or the program id and you derive a different address that was never initialised. Anchor's <code>seeds</code> constraint checks the same derivation on-chain, so an off-chain mismatch is usually a wrong program id (devnet vs mainnet) or a missing bump.",
          "For an associated token account, the seed set is the wallet and the mint under the token program — a token account that was never created is null until the owner's first transfer or an explicit create instruction."
        ]
      }
    ],
    faq: [
      { q: "Does Anchor store the IDL on-chain?", a: "Only if the developer publishes it: anchor idl init writes the IDL to a dedicated PDA. A plain anchor deploy does not, and newer Anchor builds can embed the IDL in the program binary instead of a separate account." },
      { q: "What does error 3008 AccountNotInitialized mean?", a: "An instruction expected a PDA to hold data but the account is empty or owned by the system program. The account has not been created by the program's initialize instruction, or the seeds derived a different address." },
      { q: "How do I use an Anchor program without the IDL?", a: "Build the instruction manually from the program's discriminator (the first eight bytes of sha256 of the instruction name) and the account list, or use the program's published source to reconstruct the types." }
    ],
    links: [
      { h: "/qa/solana-anchor-account-discriminator-mismatch.html", t: "Anchor account discriminator mismatch", d: "How Anchor checks an account's first eight bytes and why a mismatch fails decoding." },
      { h: "/errors/anchor-account-discriminator-mismatch-3002.html", t: "AnchorError 3002 explained", d: "The error page for a discriminator that does not match the account type." },
      { h: "/errors/anchor-account-did-not-deserialize-3003.html", t: "AnchorError 3003 explained", d: "What Anchor reports when the account's data cannot be decoded into the expected type." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address, defined", d: "How seeds turn into a PDA and why it has no private key." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-spl-governance-realm-vote-weight",
    group: "solana",
    date: "2026-12-20",
    tag: "SPL Governance",
    question: "How is voting weight counted in an SPL Governance realm, and why didn't my vote count?",
    shortQ: "SPL Governance weighs a vote from the governing tokens deposited in your TokenOwnerRecord for that realm, capped by the realm's max vote weight; tokens that were never deposited, or in a different mint, carry no vote",
    title: "SPL Governance Vote Weight Not Counting: Why | AutoCat",
    desc: "An SPL Governance vote is weighted by the community or council tokens deposited in your TokenOwnerRecord, up to the realm's max vote weight. Undeposited tokens or the wrong mint give no vote.",
    keywords: "spl governance vote weight, solana realm voting, spl governance token owner record, spl governance community mint max vote weight, solana dao vote not counting, realm council vote, spl governance deposit tokens, solana governance proposal vote",
    lede: "SPL Governance is the on-chain DAO program behind many Solana realms. A realm has a community mint, often a council mint, a vote-weight cap and a set of Token Owner Records — one per voter — that hold the governing tokens a wallet has deposited. Your vote weight comes from that deposit, not from the token balance sitting in your wallet.",
    short: [
      { b: "You must deposit into the realm.", t: "Tokens in your wallet are not counted; a TokenOwnerRecord is created by depositing the realm's governing mint, and the deposited amount becomes your voting power." },
      { b: "The realm caps vote weight.", t: "A realm config sets a maximum vote weight (per deposit source or per mint) so no single whale can outweigh the cap; a deposit above the cap still votes only up to it." },
      { b: "Community and council are separate.", t: "A realm can have a community vote and a council vote; a deposit in one mint gives no weight in the other, and an uncirculating council mint is often a single NFT." }
    ],
    blocks: [
      {
        h: "Where the weight comes from",
        p: [
          "The realm's <code>RealmConfig</code> holds <code>communityMintMaxVoteWeightSource</code> and <code>communityMintMaxVoteWeight</code> for the community vote, and <code>councilMintMaxVoteWeight</code> for the council vote. A community mint's weight can be capped as a fixed number or as a fraction of the mint's total supply; the council mint's cap is a fixed number of tokens, which is why councils are usually a small set of NFTs or a 1-of-1.",
          "When you deposit community or council tokens you receive or update a <code>TokenOwnerRecord</code> for that realm and mint. Every vote you cast is recorded against that record with the weight the program computes from the deposited amount at that moment. Moving tokens out of the deposit (withdrawing governing tokens) lowers the weight and is what a vote checks against."
        ],
        code: {
          lines: [
            "// read a realm's vote-weight configuration with the spl-governance SDK",
            "import { getRealm } from '@solana/spl-governance';",
            "",
            "const realm = await getRealm(connection, realmAddress);",
            "console.log({",
            "  communityMint: realm.account.communityMint.toBase58(),",
            "  councilMint: realm.account.config.councilMint?.toBase58(),",
            "  communityMaxVoteWeight: realm.account.config.communityMintMaxVoteWeight,",
            "  councilMaxVoteWeight: realm.account.config.councilMintMaxVoteWeight,",
            "  voteWeightSource: realm.account.config.communityMintMaxVoteWeightSource,",
            "});",
            "",
            "// a vote only counts tokens deposited in a TokenOwnerRecord:",
            "// wallet token balance alone is never voting power"
          ]
        }
      },
      {
        h: "Why a vote shows zero or does not count",
        table: {
          head: ["What happened", "Why", "Fix"],
          rows: [
            ["Tokens sit in the connected wallet", "The realm counts only deposited governing tokens", "Deposit the realm's community or council mint first"],
            ["Deposited the wrong token", "A TokenOwnerRecord is per mint; a random SPL token gives no weight", "Deposit the realm's exact communityMint or councilMint"],
            ["Voted after withdrawing the deposit", "Withdrawing the deposit reduces the TokenOwnerRecord balance", "Keep the deposit in the realm until voting ends"],
            ["Weight is tiny compared with supply", "Vote weight is the deposit amount — not a share of everything you hold across wallets", "Consolidate the deposit in one TokenOwnerRecord"],
            ["Proposal already in a final state", "Voting has ended or the proposal moved to Succeeded/Defeated", "Open the next proposal while it is in Voting"]
          ]
        }
      },
      {
        h: "Withdrawing and vote tipping",
        p: [
          "Some realms enable vote tipping: a large holder can lend voting weight to another wallet's TokenOwnerRecord for a specific proposal. A tipped vote counts on the recipient's record only for that proposal, and the tipper has to sign the tip transaction themselves. If a vote you expected to see is missing, check whether it was a tip that expired with the proposal.",
          "Withdrawing the governance deposit is how you get your tokens back, but it is the wrong move while a proposal is open: the deposited amount in the TokenOwnerRecord is the only number the vote instruction reads. Withdraw after the voting period closes, and check the record's balance on the realm page before assuming the withdrawal is what changed your weight."
        ]
      }
    ],
    faq: [
      { q: "Do my tokens in my wallet count as votes in SPL Governance?", a: "No. A wallet's token balance is not voting power by itself. You have to deposit the realm's community or council mint to create a TokenOwnerRecord, and the deposited amount is what the vote instruction counts." },
      { q: "What is communityMintMaxVoteWeight in SPL Governance?", a: "A cap on the community vote weight. A realm can cap a voter at a fixed amount or at a percentage of total supply, so no single deposit can outweigh the cap no matter how many tokens it holds." },
      { q: "Can I transfer voting power in an SPL Governance realm?", a: "Some realms support vote tipping, where a holder lends weight to another record for one proposal with their own signature. It is not a transfer of tokens; the tip applies only to the named proposal." },
      { q: "Why does the council vote look different from the community vote?", a: "They are separate TokenOwnerRecords for separate mints. Council mints are often small (even one NFT), and the council vote counts council deposits only — a community deposit does not add to it." }
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Token decimals, defined", d: "How a raw deposit amount turns into the UI amount a realm page prints." },
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "The token account a realm's deposit lives in once you join." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Stake unstake deactivation epoch", d: "Another Solana balance that stays locked while a governance vote is open." },
      { h: "/glossary/authority-renounced.html", t: "Authority, defined", d: "Which authority the realm and its config transactions still answer to." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-bonkbot-buy-failed-slippage",
    group: "solana",
    date: "2026-12-20",
    tag: "BONKbot · Slippage",
    question: "Why does BONKbot say my buy failed because of slippage or “too much slippage”?",
    shortQ: "BONKbot sends a swap with a fixed slippage ceiling; on a fast or thin pool the price moves past it before the transaction lands and the route reverts, so the buy fails and only the network fee is spent",
    title: "BONKbot Buy Failed Slippage: Causes and Fixes | AutoCat",
    desc: "A BONKbot buy fails on slippage when the pool moves past the configured tolerance before the transaction confirms. Raise the ceiling or size down, and check price impact before retrying.",
    keywords: "bonkbot buy failed slippage, bonkbot slippage error, bonkbot transaction failed, bonkbot too much slippage, bonkbot buy not going through, solana slippage tolerance exceeded bot, bonkbot priority fee, bonkbot settings slippage",
    lede: "BONKbot is a Telegram trading bot that builds a Jupiter swap on Solana and sends it from a wallet it holds for you. Every swap carries a slippage ceiling — the most the price is allowed to move between quote and execution. When the market moves faster than that ceiling, the swap is rejected rather than filled at a worse price, and BONKbot reports a slippage failure.",
    short: [
      { b: "The ceiling is the quote's minOut.", t: "The bot asks Jupiter for a route and sets the minimum tokens out from your slippage setting; if the pool can't fill that minimum at execution, the program aborts." },
      { b: "It usually costs only the network fee.", t: "A failed swap does not buy the token; you lose the transaction fee plus any priority fee, and the trade amount stays in the bot wallet." },
      { b: "Raising slippage is not always the fix.", t: "A higher tolerance lets the buy fill at a much worse price on a thin pool; smaller size, a fresh quote or a slower moment is often better." }
    ],
    blocks: [
      {
        h: "What happens between your tap and the fill",
        p: [
          "The bot gets a quote from Jupiter for the route it prefers, applies your slippage percentage to the expected output and builds a Solana transaction. That transaction is signed by the bot's wallet and sent with your priority fee or Jito tip. Between the quote and the slot that includes the transaction, other buyers can move the pool — on a new token that happens every block.",
          "If the price at execution is below the minimum out, the router refuses to fill and the whole transaction reverts. BONKbot's toast then says the buy failed, often with “slippage” in the message. There is no partial fill: the swap either lands within the tolerance or does not happen."
        ],
        code: {
          lines: [
            "// what a Jupiter swap includes (simplified)",
            "{",
            "  \"quoteResponse\": { \"outAmount\": \"...\", \"priceImpactPct\": \"0.012\" },",
            "  \"swapTransaction\": \"base64...\",",
            "  \"slippageBps\": 500   // 5% ceiling from the bot setting",
            "}",
            "",
            "// minimum out the route will accept:",
            "minOut = quote.outAmount * (1 - slippageBps / 10000)",
            "",
            "// why it failed is one of:",
            "// - price moved below minOut between quote and execution",
            "// - price impact was already large and the pool thinned",
            "// - the transaction landed late and its blockhash expired",
            "// - the priority fee was too low for the current slot"
          ]
        }
      },
      {
        h: "Choosing between higher slippage and a smaller trade",
        table: {
          head: ["Pool state", "Typical slippage", "Better response"],
          rows: [
            ["Deep pool, slow tape", "0.5%–1% is comfortable", "Keep the default and retry"],
            ["New pump.fun token, busy", "5%–15% moves fast", "Size down and retry with a fresh quote"],
            ["Very thin pool", "20%+ impact already", "The fill itself is the problem; skip it"],
            ["Transaction lands late", "Slippage looks fine but blockhash expired", "Raise priority fee or tip rather than slippage"],
            ["Price impact in the quote is high", "The quote itself is already moving the pool", "Reduce trade size before setting slippage"]
          ]
        }
      },
      {
        h: "Before you try again",
        ul: [
          "<b>Check the price impact in the quote.</b> BONKbot's preview shows impact and the minimum received; if impact is already near or above your slippage, a retry will fail the same way.",
          "<b>Check the fee wasn't the cause.</b> A dropped or expired transaction is a priority-fee or blockhash issue, not slippage — raise the fee setting or the tip, and retry.",
          "<b>Slippage stays in the bot's wallet.</b> After a failed buy the amount is still in the BONKbot wallet; press buy again or withdraw it back to your wallet.",
          "<b>Don't set 50% to force it through.</b> On a thin pool a huge tolerance lets a sandwich or a bad route fill at a far worse price than the one you saw."
        ]
      }
    ],
    faq: [
      { q: "Did I lose my SOL when BONKbot said the buy failed on slippage?", a: "You lost the network fee and any priority fee, not the trade amount. The swap reverted, so the SOL you tried to spend stays in the bot wallet and can be used for the next attempt or withdrawn." },
      { q: "Why does BONKbot keep failing on the same token?", a: "Because the pool is moving faster than your slippage ceiling, usually on a new or thin token. Reduce the amount, wait for a calmer moment or re-quote; raising slippage on a thin pool only fills you at a worse price." },
      { q: "Is slippage the same as the transaction fee?", a: "No. Slippage is the price range the swap will accept; the fee is the SOL paid to the network and the validator. A slippage failure pays the fee and spends nothing on the token." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Work out the price impact of your size before you tap buy." },
      { h: "/errors/slippage-tolerance-exceeded-6001.html", t: "Slippage tolerance exceeded 6001", d: "The Solana program error behind most failed swaps." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The gap between the quote and the fill, and why a bot uses a ceiling." },
      { h: "/qa/solana-priority-fee-too-low.html", t: "Priority fee too low", d: "When the transaction never lands and the bot sees an expiry instead of slippage." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-trojan-bot-mev-protect-slow",
    group: "solana",
    date: "2026-12-20",
    tag: "Trojan · MEV",
    question: "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
    shortQ: "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to land and may retry rather than land in the first slot at a worse price",
    title: "Trojan Bot MEV Protect Slow: Why It Waits | AutoCat",
    desc: "Trojan Bot's MEV Protect sends a swap privately so searchers cannot sandwich it. The cost is latency: a bundle can wait extra slots or fail, while a plain swap lands in one.",
    keywords: "trojan bot mev protect slow, trojan mev protect delay, trojan bot transaction slow, solana mev protect jito bundle, trojan bot buy pending, trojan bot anti mev, solana private transaction slow, jito bundle not landed",
    lede: "Trojan Bot's MEV Protect is an anti-sandwich setting: instead of broadcasting your swap to Solana's public mempool, it submits it privately, usually as a Jito bundle with a tip, so searchers cannot see it and front-run it. That protection is paid for in time — a private route only lands if a bundle is included, and bundles are not guaranteed a slot.",
    short: [
      { b: "Private means not public.", t: "A normal swap goes through the normal block-building path and can be seen before it lands; MEV Protect holds it back and submits a bundle straight to a block producer." },
      { b: "Bundles can miss slots.", t: "If the Jito tip is too low or the leader is not including bundles, the transaction waits another slot or is retried; failure is reported as a pending or dropped transaction." },
      { b: "The trade-off is latency vs. price.", t: "With protection on, a buy may wait several seconds and still land at the quote; with it off, it fills in one slot but can be sandwiched on a fast token." }
    ],
    blocks: [
      {
        h: "What MEV Protect changes in the transaction",
        p: [
          "A plain swap is a signed transaction sent to an RPC and included by whichever validator builds the next block. A searcher watching the mempool can see it, buy ahead of it to push the price up, and sell right after — a sandwich — so your fill is worse than the quote. MEV Protect instead submits the swap inside a Jito bundle with a transfer of SOL to a Jito tip account, and the bundle is atomic: either all its transactions land in one block or none do.",
          "Because the bundle is only offered to validators running the Jito client, the swap can land only in a slot whose leader is part of that set. If the next leader is not, the bundle waits; if the tip is below what the leader is accepting, the bundle is dropped and the bot rebuilds it."
        ],
        code: {
          lines: [
            "// what a Jito bundle - and MEV Protect - adds:",
            "//   tx 1: the swap (signed by the bot's wallet)",
            "//   tx 2: a SOL transfer to a Jito tip account (the tip)",
            "// both are sent together, atomically, to Jito's block engine",
            "",
            "// tip too small relative to the swap -> the bundle loses the auction",
            "// and is not included in the next block; the swap is re-quoted",
            "",
            "// on a public swap instead:",
            "//   sendTransaction -> mempool -> next leader -> 1 slot (~400 ms)",
            "//   visible to searchers in between"
          ]
        }
      },
      {
        h: "Why it feels slow — and when to turn it off",
        table: {
          head: ["What you see", "What is happening", "Suggestion"],
          rows: [
            ["Buy takes 5–30 seconds", "Bundle waits for a Jito-enabled leader slot", "Expected with MEV Protect on; wait for confirmation before retrying"],
            ["Buy stays pending and then fails", "Bundle not included; tip too low or route failed", "Raise the Jito tip or retry; don't send a second buy on top"],
            ["Sell also slow", "Sells use the same protection and also wait on a bundle", "Keep it on for thin tokens; consider turning it off for liquid ones"],
            ["Price moved a lot while waiting", "The quote is stale after the wait; the bundle rebuilds at the new price", "Set a slippage ceiling you accept rather than infinite retries"],
            ["Normal buy, no wait", "MEV Protect is off; the swap goes via the public path", "Fastest, but open to sandwich on a fast token"]
          ]
        }
      },
      {
        h: "A sensible default",
        p: [
          "On a deep, liquid token a sandwich is rare and the extra seconds cost more in missed price than protection saves — a plain buy is fine. On a new or thin token with an active bot crowd, MEV Protect is worth the wait because a sandwich on a 10% move costs far more than a few seconds of slippage. If you turn it off temporarily, lower your slippage ceiling rather than raising it, so a sandwich fails the route instead of filling at a bad price.",
          "Do not press buy again while a protected buy is pending: a second buy can fill alongside the first bundle and double your position at two different prices. Wait for the bot's confirmation or timeout message, then decide."
        ]
      }
    ],
    faq: [
      { q: "Why does Trojan Bot take longer with MEV Protect turned on?", a: "MEV Protect submits the swap as a private Jito bundle rather than broadcasting it publicly. The bundle can only land in a block whose leader accepts bundles, so it may wait a slot or two instead of landing in the very next block." },
      { q: "Does MEV Protect cost extra?", a: "It adds a Jito tip (SOL paid to the validator that includes the bundle) on top of the normal priority fee and the bot's own fee. A larger tip makes the bundle more likely to land sooner." },
      { q: "Should I keep MEV Protect on for every trade?", a: "For thin or new tokens yes, because a sandwich can cost many times a priority fee. For deep, liquid tokens you may prefer the faster public path and rely on a tight slippage ceiling to catch a bad fill." }
    ],
    links: [
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Solana Jito MEV protection guide", d: "How a bundle and a tip protect a swap, and when a private route is worth the wait." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich, defined", d: "The front-run and back-run that MEV Protect exists to prevent." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle, defined", d: "Why a bundle is atomic and why it can miss a block." },
      { h: "/qa/solana-jito-tip-not-landed.html", t: "Jito tip not landed", d: "What to check when a bundle or a tip transaction never lands." }
    ]
  }
];
