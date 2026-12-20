#!/usr/bin/env node
/* =====================================================================
   Batch 21a (2026-12-20): ten Solana answers — Moonshot migration to
   Raydium, pump.fun creator fees, Blink actions.json domains, Jupiter
   Perps collateral requests, Solflare RPC fetch failures, Jito Restaking
   vault cooldowns, Solana Pay QR expiry, OpenBook orders that will not
   fill, staking activation epochs and browser RPC CORS/403 errors.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-moonshot-token-migrated-raydium-sell",
    group: "solana",
    date: "2026-12-20",
    tag: "Moonshot · Migration",
    question: "My Moonshot token migrated — where did it go, and how do I sell it?",
    shortQ: "When a Moonshot launch graduates, trading moves off the launchpad curve into a Raydium pool and the token stays in your wallet as an ordinary SPL token; sell it by mint address on Raydium or through a Jupiter route, and a token that will not sell is usually the wrong mint, slippage or leftover dust",
    title: "Moonshot Token Migrated to Raydium: Where It Went, How to Sell | AutoCat",
    desc: "A migrated Moonshot token stays in your wallet as an SPL token. Sell it on Raydium or through Jupiter by mint address; a failed sell is usually the wrong mint, slippage or dust.",
    keywords: "moonshot token migrated, moonshot rug? migration raydium, moonshot coin disappeared, how to sell moonshot token, moonshot bonding curve graduated, moonshot token not showing, raydium pool moonshot",
    lede: "Moonshot is a Solana launchpad: a new coin trades on a bonding curve while it is being launched, and once it reaches the launch threshold the remaining supply and liquidity are moved into a public market — a Raydium pool (and usually a migration event visible on chain). Nothing is claimed and nothing is sent to you. The token was always an SPL token in your own token account; what changes is where the market is and who is quoting a price.",
    short: [
      { b: "Your tokens did not move.", t: "Migration moves the market and the liquidity, not your balance; the same mint stays in the same wallet and is now traded on a Raydium pool." },
      { b: "Sell by mint, not by name.", t: "Open a DEX or aggregator page with the token's mint address so a lookalike coin with the same ticker cannot be picked by mistake." },
      { b: "Failed sells have simple causes.", t: "Most are the wrong mint, a quote that went stale on a thin pool, a slippage limit set too low, or a dust balance too small to cover the network fee." }
    ],
    blocks: [
      {
        h: "What migration actually changes",
        p: [
          "While a launch is on the curve, the launchpad owns the pricing formula and a buy or sell goes through its program. At the migration point the launchpad seeds a Raydium pool with the remaining liquidity and the token becomes a normal pool token: the price is now set by the AMM reserves and by whoever swaps against them.",
          "The wallet does not need to 'claim' a migrated token and there is no migration deadline. If a portfolio tracker still shows the old launchpad price, refresh the token by mint or open the pool on a DEX screen."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Token still in wallet, launchpad page gone", "The coin graduated and moved to its Raydium pool", "Search the mint on a DEX screen and swap there"],
            ["Two tokens with the same name", "A copycat mint was created with the same ticker", "Copy the mint from your own wallet history, never from a chat"],
            ["Balance is not a round number", "Migration leaves your token balance, including small remainders", "Sell the whole balance with a percentage option; dust may stay behind"],
            ["Price on the launchpad differs from the pool", "The curve quote is stale or the tracker has not switched venues", "Use the live pool quote and a fresh route before signing"],
            ["Order fails on a thin pool", "Price impact or slippage is larger than the setting allows", "Lower the size, raise slippage only as far as the pool justifies, or route through an aggregator"]
          ]
        }
      },
      {
        h: "Finding the mint and the new market",
        p: [
          "The mint address is the identity of the token; the name and ticker are not unique. Open your wallet's token list or the original launch transaction, copy the mint, and use only that address. On a DEX screen, the pool whose quote token is SOL or USDC and which shows real liquidity and recent swaps is the migrated market."
        ],
        code: {
          lines: [
            "# list token accounts held by a wallet (mint, amount, account address)",
            "spl-token accounts --owner <WALLET_ADDRESS>",
            "",
            "# open the market by mint address, not by the token name",
            "# https://dexscreener.com/solana/<MINT>",
            "# https://jup.ag/swap/SOL-<MINT>",
            "",
            "# from a wallet, the mint is also the 'mint' field of the original",
            "# launch transaction in the wallet's activity tab"
          ]
        }
      },
      {
        h: "Why a migrated token will not sell",
        p: [
          "A token that suddenly stopped selling after migration is usually not locked: the pool is on Raydium, the aggregator is routing to a different pair, or the quote is failing because the amount is tiny relative to the pool. If the token had a transfer fee or a freeze authority when it was created, that behaviour does not disappear at migration — check the mint's authorities before blaming the launchpad.",
          "If a swap reverts, read the simulation message rather than pressing sell again. On a fresh pool the price moves between the quote and the signed transaction, so a 0.5% slippage on a large sell can fail on almost every attempt."
        ],
        ul: [
          "<b>Check the mint twice.</b> Copy it from your wallet, not from social media; copycats use identical tickers.",
          "<b>Check the pool's liquidity before sizing.</b> A pool with a few thousand dollars cannot absorb a large sell without huge impact.",
          "<b>Leave SOL for fees.</b> Selling a token can create or close a token account and always needs a network fee.",
          "<b>Do not approve a random 'migration fix' site.</b> There is no claim step; any site asking for your seed phrase is a drainer."
        ],
        warn: "A token with the freeze authority still active can be frozen by its issuer at any time, and a Token-2022 transfer fee or hook still applies after migration. Migration itself does not remove those controls."
      }
    ],
    faq: [
      { q: "Did my Moonshot tokens move after migration?", a: "No. The tokens stay in your wallet as SPL tokens. Migration moves the trading venue and liquidity into a Raydium pool, so you sell there or through an aggregator using the same mint address." },
      { q: "Do I need to claim a migrated Moonshot token?", a: "No. There is no claim for the token itself. If a site tells you to connect a wallet and sign to 'claim' a migration, close it; you only need to sign a swap if you choose to sell." },
      { q: "Why does my migrated token not show a price?", a: "The tracker may still be pointed at the old launchpad market, or the new Raydium pool may be very thin. Open the pool by mint on a DEX screen to see the live reserves and recent trades." },
      { q: "Why does a sell fail after migration?", a: "Common causes are the wrong mint, slippage that is lower than the pool's price impact, a stale quote, or a balance too small to sell after fees. Refresh the quote, check the pool depth and leave a little SOL for the fee." }
    ],
    links: [
      { h: "/glossary/raydium-migration.html", t: "Raydium migration, defined", d: "What a migration does to a launchpad token and where the liquidity ends up." },
      { h: "/qa/pumpfun-bonding-curve-migration-paused.html", t: "Bonding curve migration paused", d: "Why a launchpad can pause or delay the move to a public pool." },
      { h: "/qa/solana-jupiter-swap-insufficient-sol-rent.html", t: "Jupiter: insufficient SOL for rent", d: "Why a swap needs SOL even when you are selling a token." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-pumpfun-creator-fee-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "pump.fun · Fees",
    question: "Why is my pump.fun creator fee not showing, or why can't I claim it?",
    shortQ: "pump.fun creator fees accrue to the wallet recorded as the coin's creator, not to whoever holds the token now; if you launched from a different wallet, created through another tool, or simply bought in, the fee dashboard will show zero, and a claim needs the creator wallet plus a little SOL for the transaction",
    title: "pump.fun Creator Fee Not Showing or Claim Failing: Why | AutoCat",
    desc: "pump.fun creator fees belong to the wallet that created the coin and are claimed from the coin or creator dashboard. The wrong wallet, zero accrued fee or missing SOL for fees explains a failed claim.",
    keywords: "pumpfun creator fee not showing, pumpfun creator fee claim failed, pumpfun creator rewards wallet, pumpfun fee sharing, pumpfun creator fee zero, pumpfun claim creator fees, pumpfun creator revenue",
    lede: "pump.fun pays a share of trading fees to the coin's creator. That right is attached to the creator address written into the coin when it was launched — it is not attached to the token, not to the current top buyer, and not to whichever wallet is connected to the site. A creator-fee balance that reads zero or a claim button that will not complete usually comes down to which wallet is asking and whether anything has accrued yet.",
    short: [
      { b: "The creator wallet is fixed at launch.", t: "Fees are credited to the public key that signed the coin's creation. A wallet that bought the token later is not the creator and sees no fees to claim." },
      { b: "Fees accrue only while the coin trades.", t: "A brand-new coin with little volume, or one not yet earning a creator share, can legitimately show zero; the balance is not a claim you missed." },
      { b: "A claim is a transaction.", t: "The creator wallet has to sign, and it needs a small SOL balance for the network fee and any account rent the claim creates." }
    ],
    blocks: [
      {
        h: "Who the fee belongs to",
        p: [
          "When a coin is created on pump.fun, the creating wallet becomes the creator address stored by the program. Every trade through the bonding curve or the post-graduation pool splits a fee between the protocol, liquidity providers and that creator address. The site's creator dashboard simply reads that stored address and the fees accrued to it.",
          "If the coin was created from a different wallet than the one you are inspecting, or created through another launchpad or bot that used its own address, the creator fee goes there. Beginner confusion is common when a trader buys a coin from a second 'clean' wallet and then wonders why the creator page does not recognise it."
        ],
        table: {
          head: ["What you see", "Why it happens", "What to do"],
          rows: [
            ["Creator fee shows 0 right after launch", "No or very little volume has been traded yet", "Wait for trades to accrue a fee; a balance is not due on creation"],
            ["Connected wallet sees no coin", "You launched from a different wallet or a bot's wallet", "Reconnect the wallet that signed the creation transaction"],
            ["Claim button fails", "The wallet has too little SOL for the fee or the quote is stale", "Add a little SOL, refresh the coin page and try the claim again"],
            ["Fees look lower than the whole trading fee", "The creator share is only part of the fee; the rest goes to the protocol and liquidity", "Compare the creator share, not the total swap fee"],
            ["Fees exist but withdrawal is locked", "A fee-sharing or vesting arrangement was configured at launch", "Check the coin's creator fee settings and the wallets named there"]
          ]
        }
      },
      {
        h: "Checking the coin's creator and fee state",
        p: [
          "The coin's mint and its creator are both public. The creation transaction and the coin's page on a block explorer show the creator address, and the pump.fun coin page shows the creator-fee row when the connected wallet matches. If the creator address is a program or a vault rather than a wallet you hold, the fee is designed to go to that address."
        ],
        code: {
          lines: [
            "# the creation transaction is the first transaction of the mint",
            "# find it in the wallet's activity or on a Solana explorer:",
            "#   https://solscan.io/token/<MINT>",
            "",
            "# the creator address is the signer that created the mint,",
            "# not the fee payer if a launch bot paid the fee for you",
            "",
            "# a claim transaction needs the creator keypair and a little SOL:",
            "#   - transaction fee: 5,000 lamports per signature",
            "#   - plus any newly created token account rent, if one is needed"
          ]
        }
      },
      {
        h: "Why a claim fails even in the creator wallet",
        p: [
          "The claim is an on-chain instruction, not a UI toggle. It fails when the wallet has no SOL for the network fee, when the page is holding an old quote of the accrued amount, when the claim would need a token account the wallet does not have yet and cannot fund, or when the wallet was not the signer that created the coin. Refresh the page so the quote is read fresh, fund the wallet with a small SOL amount, and approve the transaction from the creator wallet.",
          "Be careful with 'claim your pump.fun creator fee' sites that are not pump.fun. A fee claim only ever asks the creator wallet to sign a transaction inside the official app; no legitimate claim asks for a seed phrase, a private key, or a transfer to 'unlock' fees."
        ],
        ul: [
          "<b>Confirm the creator address first.</b> If it is not the wallet you hold, the fee is not yours to claim.",
          "<b>Keep a little SOL in the creator wallet.</b> Every claim is a transaction with a fee and possibly rent.",
          "<b>Refresh before claiming.</b> The accrued amount moves with every trade.",
          "<b>Use only the official interface.</b> A third-party claim page asking for your seed phrase is a drainer."
        ],
        warn: "Creator fees are not a guarantee of income: a coin with no trading volume earns nothing, and fees already credited to a different creator address cannot be reassigned by a later holder."
      }
    ],
    faq: [
      { q: "Who receives pump.fun creator fees?", a: "The wallet recorded as the creator when the coin was launched. Buying the token later does not make a wallet the creator or give it a claim on the fee." },
      { q: "Why does the creator dashboard show zero?", a: "The connected wallet may not be the creator wallet, the coin may have accrued no fee yet, or the page is reading a stale balance. Reconnect the creating wallet, refresh the page and check the coin's creation transaction." },
      { q: "Why does claiming the creator fee fail?", a: "The claim is a signed transaction. It needs the creator wallet, a small SOL balance for the fee and any account rent, and a fresh quote. Refresh the page after funding the wallet and approve the transaction again." },
      { q: "Can I change which wallet gets the creator fee?", a: "Only through the fee-sharing settings the coin was configured with at launch. If none were set, the stored creator address is the recipient and a later holder cannot redirect it." }
    ],
    links: [
      { h: "/glossary/pumpfun-king-of-the-hill.html", t: "King of the Hill on pump.fun", d: "What the milestone means and how it relates to graduation and trading." },
      { h: "/qa/solana-pumpfun-dev-sold-all-warning.html", t: "pump.fun dev sold all warning", d: "What the creator selling out means for the coin and its fee stream." },
      { h: "/qa/solana-pumpfun-king-of-the-hill-threshold.html", t: "pump.fun King of the Hill threshold", d: "How much SOL is needed to reach the milestone and graduate." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-blinks-actions-domain-verification-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Blinks",
    question: "Why does my Solana Blink fail to register or show 'invalid domain' in a wallet?",
    shortQ: "A Blink only works when its HTTPS URL maps to an actions.json at the domain root and that file points to an Action API that answers GET and POST with the right CORS headers; a missing or redirecting actions.json, an http URL, a mismatched domain or a blocked preflight makes registration and wallets report an invalid domain or failed action",
    title: "Blink 'Invalid Domain' or Registration Failed: actions.json Fix | AutoCat",
    desc: "A Solana Blink needs an actions.json at its domain root that maps the Blink URL to an Action API. Missing files, http URLs, redirects or bad CORS make wallets reject the domain.",
    keywords: "solana blink invalid domain, blink actions.json, solana actions registration failed, blink not working domain, dialect blink verification, solana actions api cors, blink url actions.json rules",
    lede: "A Solana Blink is a URL that a Blink-aware client turns into an action: the client fetches the URL, reads the Action metadata, and later posts the user's account to get a transaction to sign. For that to work the client has to know the URL belongs to a site that actually implements Blinks. It learns that from the site's actions.json at the domain root, and every part of that chain — scheme, host, path mapping, CORS, content type — has to line up.",
    short: [
      { b: "actions.json is the domain proof.", t: "The client looks for https://<domain>/actions.json and uses its rules to map the Blink path to the API path that returns Action metadata." },
      { b: "The URL must be https and on the same host.", t: "A Blink under http, a URL with a different subdomain than the one serving actions.json, or a redirecting URL fails the domain check before the action is ever fetched." },
      { b: "The API has to answer both verbs.", t: "GET returns the Action metadata as JSON; POST accepts the account and returns a transaction. Both need CORS headers or a browser client will block them." }
    ],
    blocks: [
      {
        h: "How a client validates the domain",
        p: [
          "The Blink URL is an https URL on the site's own domain. The client fetches <code>https://&lt;domain&gt;/actions.json</code> (no path prefix) and checks the <code>rules</code> list: each rule has a <code>pathPattern</code> and an <code>apiPath</code>, and a wildcard <code>*</code> in the pattern stands for the matching part of the Blink path. The rule must cover the Blink URL path and point at an API endpoint that returns a JSON document with <code>type: 'action'</code>.",
          "If actions.json is missing, returns HTML (a 404 or SPA fallback page), redirects to another host, or is served over http, the client has no proof for the domain and reports the domain as invalid. The same happens when the Blink URL uses <code>www.</code> while actions.json is only on the apex domain, or the other way round."
        ],
        code: {
          lines: [
            "// https://example.com/actions.json",
            "{",
            "  \"rules\": [",
            "    { \"pathPattern\": \"/blink/*\", \"apiPath\": \"/api/action/*\" },",
            "    { \"pathPattern\": \"/tip\", \"apiPath\": \"/api/tip\" }",
            "  ]",
            "}",
            "",
            "// GET https://example.com/api/action/123  (the API the rule maps to)",
            "{",
            "  \"type\": \"action\",",
            "  \"icon\": \"https://example.com/icon.png\",",
            "  \"title\": \"Tip the creator\",",
            "  \"description\": \"Send a tip in SOL\",",
            "  \"label\": \"Send\",",
            "  \"links\": { \"actions\": [{ \"label\": \"Send\", \"href\": \"/api/action/123\" }] }",
            "}",
            "",
            "// POST to the same API with { \"account\": \"<wallet pubkey>\" }",
            "// must return { \"transaction\": \"<base64 wire transaction>\" }"
          ]
        }
      },
      {
        h: "The CORS headers both requests need",
        p: [
          "A wallet or browser client calls the Action API cross-origin, and a POST that carries <code>Content-Type: application/json</code> triggers a preflight OPTIONS request. The endpoint must answer the preflight with <code>Access-Control-Allow-Origin: *</code> (or the specific client origin), allow the methods GET, POST and OPTIONS, and allow headers such as <code>Content-Type</code>, <code>Authorization</code>, <code>Content-Encoding</code> and <code>Accept-Encoding</code>. A 404 or 405 on OPTIONS looks like an invalid domain or a failed action to the client."
        ],
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["'Invalid domain' before any metadata loads", "actions.json missing, or served as HTML by a SPA fallback", "Serve a real JSON file at the exact path /actions.json with 200"],
            ["Blink URL opens, pressing the button fails", "The rule's apiPath does not match the path the client calls", "Check pathPattern/apiPath wildcards and test the GET with curl"],
            ["Works in a terminal, fails in a wallet", "CORS header missing on GET or the OPTIONS preflight", "Allow origin *, methods GET/POST/OPTIONS and Content-Type"],
            ["Metadata loads but POST is blocked", "POST returns a non-2xx or a transaction that is not base64", "Return { transaction: base64 } with status 200 and JSON content type"],
            ["Works on one client, not on X", "X needs its Blink client or extension and an unfurlable URL", "Test the raw URL and check the X integration path"]
          ]
        }
      },
      {
        h: "Checking the URL end to end",
        p: [
          "Test the pieces separately. Fetch actions.json and confirm it is JSON with a rule that covers the path. Fetch the mapped API path with GET and confirm the metadata fields (<code>icon</code> must be an absolute https URL, <code>type</code> must be <code>action</code>). Then send an OPTIONS and a POST with a sample account and check the response is a base64 transaction. If all three pass in curl but a wallet still refuses, the wallet is usually enforcing https, a same-host rule, or a header list your server does not send."
        ],
        code: {
          lines: [
            "# 1. the domain proof",
            "curl -sI https://example.com/actions.json",
            "curl -s  https://example.com/actions.json | head",
            "",
            "# 2. the metadata behind the mapped API path",
            "curl -s https://example.com/api/action/123 | head -40",
            "",
            "# 3. the CORS preflight a browser sends",
            "curl -si -X OPTIONS https://example.com/api/action/123 \\",
            "  -H 'Origin: https://dial.to' \\",
            "  -H 'Access-Control-Request-Method: POST' \\",
            "  -H 'Access-Control-Request-Headers: content-type,authorization'"
          ]
        },
        warn: "Never put a seed phrase or private key into a Blink or Action: a Blink only ever asks the wallet to sign a transaction the wallet itself shows. A page that asks for a recovery phrase is not a Blink."
      }
    ],
    faq: [
      { q: "Where does actions.json have to live?", a: "At the root of the domain that hosts the Blink URL: https://<domain>/actions.json. It must be served as JSON, return 200, and not redirect to a different host." },
      { q: "Why does a Blink say invalid domain when the API works?", a: "The client validates the domain before it calls the API. A missing or HTML actions.json, an http URL, a www/apex mismatch or a redirecting actions.json fails that check even when the API itself is healthy." },
      { q: "What must the Action API return?", a: "GET returns Action metadata as JSON with type 'action', an absolute https icon, a title, a description, a label and a links.actions array. POST with an account returns a JSON object with a base64-encoded transaction." },
      { q: "Why does the action work in curl but not in my wallet?", a: "CORS. A browser client needs Access-Control-Allow-Origin and the OPTIONS preflight answered with the methods and headers it asks for, and the content type must be application/json." }
    ],
    links: [
      { h: "/qa/solana-dialect-blinks-action-failed.html", t: "Solana Blink action failed", d: "What to check when the metadata loads but pressing the action fails." },
      { h: "/qa/solana-blinks-twitter-x-extension-not-showing.html", t: "Blink not showing on X", d: "Why a Blink does not unfurl into a button on X and how to fix it." },
      { h: "/qa/cors-preflight-options-403-404-fix.html", t: "CORS preflight 404 or 403", d: "Why an OPTIONS request comes back 404 and the server-side fix." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-jupiter-perps-collateral-request-pending",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · Perps",
    question: "Why is my Jupiter Perps deposit or withdrawal request still pending or cancelled?",
    shortQ: "Jupiter Perps does not change a position or move pool liquidity in the same transaction the user signs; it records a request account and a keeper executes it later, so a request can sit pending while the keeper lags, fail the price or slippage check, or be cancelled after its timeout and return the rent",
    title: "Jupiter Perps Deposit or Withdrawal Request Pending or Cancelled | AutoCat",
    desc: "Jupiter Perps runs deposits, withdrawals and position changes through request accounts and keepers. Pending or cancelled requests come from keeper lag, stale prices, slippage or an expired request.",
    keywords: "jupiter perps request pending, jupiter perps withdrawal cancelled, jupiter perps deposit not showing, jupiter perps request expired, jupiter perps keeper, jupiter perps slippage failed, jupiter swap request account",
    lede: "Jupiter Perps is built around a request-then-execute flow. When you open or close a position, add or remove collateral, or deposit and withdraw from the JLP pool, the wallet transaction does not do the trade itself: it creates a request account with the parameters and the price the user will accept. A keeper picks the request up, checks the oracle price and slippage, and executes it. That extra step is where a deposit can look 'missing' and a withdrawal can show as pending or cancelled.",
    short: [
      { b: "A request is not the fill.", t: "The first signature only stores the request on chain; the position or pool change happens when a keeper executes it in a later transaction." },
      { b: "Prices and slippage can reject it.", t: "If the oracle price has moved beyond the acceptable price in the request, execution fails and the request can be cancelled instead of filled." },
      { b: "A cancelled request refunds the input.", t: "Cancellation returns the tokens and the rent to the wallet, typically minus the network fee; it is not a loss of the deposit." }
    ],
    blocks: [
      {
        h: "Inside the request flow",
        p: [
          "The Jupiter Perps program stores each action in a temporary request account. The account holds the owner, the market or custody, the size of the action and the price limit. The keeper's job is to compare that request with the current oracle price and execute only when the conditions hold. Because the keeper is a separate transaction, there is a window between the user's signature and the fill during which the market keeps moving.",
          "For a position that already exists, a pending decrease request keeps the position open until it executes. For a deposit or withdrawal from the JLP pool, the pool's token balance and the JLP price change only on execution, so a wallet or portfolio view that reads the pool will not show the deposit until then."
        ],
        table: {
          head: ["State you see", "What it means", "What to do"],
          rows: [
            ["Request pending", "The request account exists and no keeper has executed it yet", "Wait; check the transaction on an explorer and the app's history"],
            ["Request cancelled or expired", "The price moved past the limit or the request timed out", "The input is refunded; submit a new request with a fresh quote"],
            ["Deposit not in position", "The request exists but the position has not changed", "Confirm the request transaction; do not send a second deposit"],
            ["Withdrawal not in wallet", "The request is waiting or the pool had no free liquidity", "Check the request state, then cancel and retry if it is stale"],
            ["Transaction failed in wallet", "The request was never created; the wallet transaction itself reverted", "Check SOL for fees and rent, refresh the quote and retry"]
          ]
        }
      },
      {
        h: "Checking a request on chain",
        p: [
          "Every request has its own transaction signature and a request account address. An explorer shows whether the keeper's execution transaction came after it. If only the first transaction exists, the request is still waiting or was cancelled by a later transaction; if the second exists, the position or pool state has already changed and there is nothing left to fix in the UI."
        ],
        code: {
          lines: [
            "# the user's transaction creates a request account; a later one executes it",
            "# look for two signatures in the wallet activity:",
            "#   1) the request  (signer: your wallet)",
            "#   2) the execution (signer: the keeper)",
            "",
            "# while only (1) exists the action is pending or waiting to be cancelled",
            "# if a cancellation transaction appears, the input token is returned",
            "# to the owner's token account and the request rent is closed",
            "",
            "# keep SOL in the wallet: a new request account needs rent,",
            "# and every signature costs 5,000 lamports"
          ]
        }
      },
      {
        h: "Why a keeper will not execute a request",
        p: [
          "The keeper checks the oracle price against the acceptable price set when the request was created. In a fast market the price can move outside that band, and the request is cancelled rather than filled at a worse price. A stale or invalid oracle price, a paused market, or a request whose owner no longer has the input tokens in the right account also stops execution. Finally, a request can sit pending simply because keepers are busy during a volatile period.",
          "The fix is almost always the same: wait for the pending request to resolve, then resubmit with a fresh quote and a slippage tolerance you are willing to accept. Sending a second deposit while the first request is pending does not speed it up and can double the position you intended to open."
        ],
        ul: [
          "<b>Look for the execution transaction.</b> One signature means pending; two mean filled.",
          "<b>Do not double-send.</b> A second request while the first is pending can open twice the size.",
          "<b>Refresh the quote before retrying.</b> An old acceptable price is the usual reason for a cancellation.",
          "<b>Keep SOL for rent and fees.</b> Request accounts need a refundable rent deposit."
        ],
        warn: "A position still exists while a decrease request is pending. Do not assume it is closed until the execution transaction is confirmed; the position can still be liquidated in the meantime."
      }
    ],
    faq: [
      { q: "Why is my Jupiter Perps request still pending?", a: "The request account has been created on chain but no keeper has executed it yet. Keepers check the oracle price and your acceptable price before executing, so a busy market or a price outside your limit can delay or cancel the request." },
      { q: "What happens if a Jupiter Perps request is cancelled?", a: "The input tokens and the request account rent are returned to the owner's wallet, minus network fees. Nothing is lost beyond the fee; you simply need to submit a new request with a fresh quote." },
      { q: "My Jupiter Perps deposit is not showing in my position. Where is it?", a: "Check the wallet history for the request and a second execution transaction. If only the request exists, it is pending; if a cancellation exists, the input was refunded and the deposit never opened." },
      { q: "Can I cancel a pending Jupiter Perps request myself?", a: "A request that is past its validity can be cancelled, and the app usually offers the cancel action. The owner's signature is required and the rent and input come back to the owner." }
    ],
    links: [
      { h: "/qa/solana-jupiter-perps-liquidation-price.html", t: "Jupiter Perps liquidation price", d: "How the liquidation price is calculated and what moves it." },
      { h: "/qa/solana-jupiter-dca-order-skipped.html", t: "Jupiter DCA order skipped", d: "Why a Jupiter DCA cycle can be skipped and what happens to the input." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "How a price limit changes whether an order fills or is cancelled." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-solflare-failed-to-fetch-rpc",
    group: "solana",
    date: "2026-12-20",
    tag: "Solflare · RPC",
    question: "Why does Solflare say 'Failed to fetch' or show zero balance?",
    shortQ: "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is rate-limited, blocked by a network or VPN, or the extension is out of date; check the wallet on an explorer, switch to a working RPC inside Solflare's own network settings, and never enter a seed phrase on a 'fix' site",
    title: "Solflare 'Failed to Fetch' or Zero Balance: RPC Fix | AutoCat",
    desc: "Solflare 'Failed to fetch' and zero balances usually come from a rate-limited or blocked RPC endpoint, a stale extension or the wrong network. Check the chain and switch RPC in settings.",
    keywords: "solflare failed to fetch, solflare balance not showing, solflare rpc error, solflare zero balance, solflare network error, solflare custom rpc endpoint, solflare stuck loading",
    lede: "Solflare does not hold your balance; it asks a Solana RPC node for it and indexes the answer. When the page says 'Failed to fetch', spins forever or shows a zero balance, the wallet is usually fine and the connection is not: the default endpoint is rate-limiting the browser, a VPN or firewall is blocking it, the extension is stale, or Solflare is pointed at a different cluster than the wallet you are looking at.",
    short: [
      { b: "First confirm on chain.", t: "Look up the wallet address on a Solana explorer. If the tokens are there, the wallet's RPC view is stale, not the funds." },
      { b: "Switch RPC inside the wallet.", t: "Solflare lets you choose or add a Solana RPC endpoint in its network settings; a rate-limited public endpoint is the most common cause." },
      { b: "Beware 'RPC fix' sites.", t: "No legitimate RPC change ever asks for a seed phrase or private key. Change the endpoint in Solflare itself." }
    ],
    blocks: [
      {
        h: "What the error is really telling you",
        p: [
          "A 'Failed to fetch' message is the browser's generic text for a request that never completed: the endpoint refused the connection, the CORS policy blocked the response, or the request timed out. The Solana public endpoint at <code>api.mainnet-beta.solana.com</code> is shared by a huge number of wallets and apps and rate-limits aggressively; a busy browser tab or a VPN can push it over the line.",
          "A zero balance with no error can also mean the wallet is on a different network (for example, a custom cluster or a devnet endpoint), or that the extension's cached account data has not refreshed since the last transaction. Solflare's own staking and token views read the chain through the same RPC, so a broken endpoint makes several tabs look empty at once."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["'Failed to fetch' on load", "RPC endpoint unreachable, rate-limited or blocked by the network", "Try another network, then add a working RPC endpoint in Solflare settings"],
            ["Balance shows 0 but explorer shows funds", "Wallet is reading a stale or wrong cluster", "Confirm the cluster is mainnet and refresh the account"],
            ["Token list empty after a swap", "Indexer or RPC cache has not caught up", "Refresh the page, clear the extension cache or restart the browser"],
            ["Extension spins forever", "Old extension version or a corrupt local cache", "Update Solflare, then reload the extension"],
            ["Works on one computer, not another", "Firewall, VPN or DNS blocking the RPC host", "Disable the VPN for the session or change the RPC endpoint"]
          ]
        }
      },
      {
        h: "Confirming the chain state and swapping the endpoint",
        p: [
          "Before changing anything, verify the wallet address on an explorer. Then open Solflare's network settings (the network or cluster selector, then the RPC endpoint list) and switch to another endpoint or add a dedicated one from a provider you trust. If you are a developer, a <code>getHealth</code> and <code>getBalance</code> call tells you whether the endpoint is answering at all."
        ],
        code: {
          lines: [
            "# is the endpoint answering, and does it see the balance?",
            "curl -s -X POST https://api.mainnet-beta.solana.com \\",
            "  -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getHealth\"}'",
            "",
            "curl -s -X POST https://api.mainnet-beta.solana.com \\",
            "  -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"getBalance\",\"params\":[\"<WALLET_ADDRESS>\"]}'",
            "",
            "# in Solflare: Settings -> Network -> RPC endpoint -> add or select",
            "# a dedicated endpoint (Helius, QuickNode, Triton or another provider)"
          ]
        }
      },
      {
        h: "When it is the extension rather than the endpoint",
        p: [
          "If the endpoint answers in curl and a fresh browser profile works, the local extension is the problem. Update Solflare to the latest version, disable other wallet extensions to rule out a conflict, restart the browser, and clear the site's storage for the Solflare page. If a hardware wallet signer is involved, reconnect it after the update — a stale signer session looks like a fetch failure when the wallet asks for the next step.",
          "Do not copy your seed phrase into a web page that claims to repair the RPC. The only place a seed phrase belongs is inside the wallet's own recovery screen; any third-party 'connection fix' is a phishing attempt."
        ],
        ul: [
          "<b>Verify on an explorer first.</b> Funds on chain mean the problem is the wallet's view.",
          "<b>Change RPC in the wallet's settings.</b> A working endpoint is a setting, not a download.",
          "<b>Update the extension and restart the browser.</b> Stale caches cause empty token lists.",
          "<b>Never enter a seed phrase on a repair site.</b> There is no legitimate request for it."
        ],
        warn: "A zero balance caused by an RPC error does not mean funds were lost, and it also does not mean a transaction will succeed. Verify the balance on an explorer before trying to move anything."
      }
    ],
    faq: [
      { q: "Why does Solflare say 'Failed to fetch'?", a: "The browser could not complete the request to a Solana RPC endpoint. The public endpoint may be rate-limiting you, a VPN or firewall may be blocking the host, or the extension's local cache is stale. Switch to a working RPC inside Solflare's network settings." },
      { q: "Why does Solflare show zero balance when I have tokens?", a: "Solflare reads balances from an RPC node. If the endpoint is failing, rate-limited or pointed at the wrong cluster, the account view stays empty. Check the address on an explorer to confirm the tokens are there." },
      { q: "How do I change the RPC endpoint in Solflare?", a: "Open Solflare's settings, go to Network or the RPC endpoint list, and select another endpoint or add a dedicated one from a provider. Do this inside the wallet; never give a seed phrase to a website offering to fix the connection." },
      { q: "Is my money lost when Solflare fails to fetch?", a: "No. The failure is in the wallet's connection to a node, not in the chain. Confirm the balance on an explorer and fix the RPC setting or extension before sending any transaction." }
    ],
    links: [
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limit", d: "Why public endpoints throttle requests and how to back off or switch." },
      { h: "/qa/solana-rpc-node-behind-slots.html", t: "Solana RPC node behind slots", d: "What it means when the node you are reading lags behind the chain." },
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Phantom balance not updating", d: "The same stale-view problem in Phantom and how to refresh it." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-jito-restaking-vault-withdraw-delay",
    group: "solana",
    date: "2026-12-20",
    tag: "Jito · Restaking",
    question: "Why can't I withdraw from a Jito Restaking vault right away?",
    shortQ: "Depositing into a Jito Restaking vault gives you a VRT receipt token, and redeeming it for the underlying goes through the vault's cooldown period while operators exit; the wait is a vault setting, not a wallet bug, and the VRT stays in your wallet (and keeps its exchange rate) during the cooldown",
    title: "Jito Restaking Vault Withdrawal Delay and VRT Cooldown | AutoCat",
    desc: "Jito Restaking deposits mint a VRT and withdrawals wait for the vault's cooldown while delegated operators exit. The delay is configured per vault; the VRT can also be sold or transferred.",
    keywords: "jito restaking withdraw delay, jito restaking cooldown, jito vrt withdraw, jito restaking vault withdrawal, jito restaking unstake, jito restaking vrt redeem",
    lede: "Jito Restaking lets a depositor put SOL or another asset into a vault and receive a VRT — a vault receipt token that represents a share of the vault's underlying. The vault delegates that capital to operators who run additional services. Because the capital is out earning with operators, getting it back is not an instant burn: each vault sets a cooldown during which the withdrawal is queued and the operators exit their positions.",
    short: [
      { b: "You hold a receipt, not the asset.", t: "A deposit mints a VRT representing your share; the underlying is delegated from the vault, so redeeming has to wait for the vault to unwind." },
      { b: "Cooldown is set per vault.", t: "Each vault chooses its own withdrawal cooldown (often measured in days or epochs). Check the vault's page for the exact number before depositing." },
      { b: "The VRT is still yours.", t: "During the cooldown the VRT sits in your wallet and its exchange rate keeps tracking the vault; you can also sell or transfer it if a market exists." }
    ],
    blocks: [
      {
        h: "Where the withdrawal is in the pipeline",
        p: [
          "A withdrawal from a restaking vault has two parts: you ask the vault to start the cooldown, and after the cooldown the vault releases the underlying assets for the VRT you hold (or the VRT is burned and the assets are sent to you). Until the cooldown finishes, the vault's delegated stake has not finished exiting from the operators, so there is nothing to pay out yet.",
          "The cooldown length is a configuration value of the vault, chosen by the vault's creators and visible on its page. It is not the same as Solana's native unstake epoch, and it is not the same as the JitoSOL unstake ticket delay."
        ],
        table: {
          head: ["Stage", "What is happening", "What you can do"],
          rows: [
            ["Deposit confirmed", "VRT minted to your wallet at the vault exchange rate", "Nothing; the VRT is your position"],
            ["Cooldown started", "Withdrawal is queued and operators begin exiting", "Wait; watch the vault page's countdown"],
            ["Cooldown complete", "Vault allows the VRT to be redeemed for the underlying", "Send the redeem transaction and keep SOL for the fee"],
            ["VRT sold on a market", "Another buyer takes the VRT and the claim on the vault", "Usually at a discount to the vault rate; only if you accept it"],
            ["Vault paused or slashed", "Withdrawals or the exchange rate may be affected", "Read the vault's notices; do not send more funds to 'fix' it"]
          ]
        }
      },
      {
        h: "Reading the vault before you deposit",
        p: [
          "The vault page shows the VRT exchange rate, the delegated operators, the cooldown and any fees. The exchange rate is not fixed at 1:1: rewards earned by the vault raise the assets behind each VRT, and a slashing event on an operator can reduce them. Compare the VRT price to the vault rate if you are thinking of buying or selling VRT on a DEX."
        ],
        code: {
          lines: [
            "# the four numbers to read on a restaking vault page before depositing:",
            "#   1) cooldown length            -> how long a withdrawal queues",
            "#   2) VRT exchange rate          -> assets per 1 VRT, not always 1.0",
            "#   3) operators delegated to     -> their status affects the vault",
            "#   4) vault fees                 -> deposit, withdrawal and reward fees",
            "",
            "# after starting a cooldown, the redeem transaction is separate:",
            "#   hold the VRT in the same wallet until the cooldown completes,",
            "#   keep a little SOL for the network fee"
          ]
        }
      },
      {
        h: "Why a withdrawal may look stuck",
        p: [
          "If the UI still shows the VRT after the countdown ends, the redeem transaction has not been sent — the cooldown completes the eligibility, it does not push the assets to you. If the transaction fails, the wallet usually lacks SOL for the fee, or the vault is temporarily paused while an operator is updated or a slashing event is resolved. If the VRT is in a different wallet from the one that started the cooldown, that wallet has to redeem it.",
          "Check the vault's own announcements before deciding the funds are lost. Restaking withdrawals are slow by design because the capital is delegated; a wait of days to weeks is expected, not a sign that the vault has failed."
        ],
        ul: [
          "<b>Read the cooldown first.</b> If you may need the SOL sooner, do not deposit it here.",
          "<b>Redeem after the cooldown.</b> The countdown finishing is not the payout; send the redeem transaction.",
          "<b>Keep the VRT in the wallet that owns the position.</b> Moving it moves the right to redeem.",
          "<b>Do not trust a 'withdrawal unlock' site.</b> Redemption happens inside the vault app; no seed phrase is ever needed."
        ],
        warn: "Restaking adds slashing risk on top of Solana staking: the vault rate can fall if a delegated operator is slashed. A high advertised yield is compensation for that risk, not a guarantee."
      }
    ],
    faq: [
      { q: "How long does a Jito Restaking withdrawal take?", a: "It depends on the vault. Each vault configures its own cooldown, and the withdrawal is queued until that cooldown finishes and the delegated operators exit. The vault page shows the exact length." },
      { q: "Why do I get a VRT instead of the staked asset?", a: "The VRT is the vault receipt token: it represents your share of the vault's underlying assets. Rewards raise the assets behind each VRT, and the cooldown governs how you redeem the VRT back into the underlying." },
      { q: "Can I sell my VRT instead of waiting for the cooldown?", a: "If a market exists, the VRT can be sold or transferred like any SPL token. It usually trades at a discount to the vault exchange rate, so selling early costs some of the value." },
      { q: "Why does the app still show my VRT after the cooldown?", a: "The cooldown makes the VRT redeemable; the assets arrive only when you send the redeem transaction. Check that the same wallet holds the VRT and has a little SOL for the fee, then redeem again." }
    ],
    links: [
      { h: "/qa/solana-jito-sol-unstake-delayed-ticket.html", t: "JitoSOL unstake delayed ticket", d: "How the separate JitoSOL unstake ticket delay works." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "Why native Solana stake also waits for an epoch boundary." },
      { h: "/qa/crypto-eigenlayer-restaking-7-day-escrow.html", t: "EigenLayer restaking 7-day escrow", d: "The same cooldown idea on Ethereum restaking." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-solana-pay-qr-expired-message",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana Pay · QR",
    question: "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
    shortQ: "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the scan-to-sign step took longer than a blockhash lives (about a minute), the wallet is on the wrong cluster, or the QR's token mint or amount is malformed",
    title: "Solana Pay QR 'Transaction Expired' or Scan Failed: Fix | AutoCat",
    desc: "A Solana Pay QR is a URL the wallet turns into a fresh transaction. 'Expired' means the wallet waited past the blockhash window or used the wrong cluster; token mints and amounts must be exact.",
    keywords: "solana pay qr expired, solana pay transaction expired, solana pay qr not scanning, solana pay spl-token mint, solana pay url format, solana pay reference expired, solana pay failed",
    lede: "Solana Pay is a URL scheme: a QR code encodes a payment request, and the customer's wallet reads it, builds a Solana transaction for that request, and asks the customer to sign. Because the QR itself carries no transaction and no blockhash, the usual reasons a payment 'expires' are the time it took to sign, the wrong network, or a field in the URL that the wallet could not interpret.",
    short: [
      { b: "The QR is a request, not a transaction.", t: "It encodes the recipient, an optional amount, an optional SPL token mint and an optional reference. The wallet creates the transaction only after the scan." },
      { b: "Blockhash life is the clock.", t: "A signed transaction is only valid for about 150 blocks (roughly a minute). Scan, sign and send within that window or the wallet must rebuild it." },
      { b: "Mint and amount must be exact.", t: "spl-token takes a mint address, not a ticker, and amount is a decimal string in UI units; a wrong mint sends the wrong asset or cannot be valued." }
    ],
    blocks: [
      {
        h: "The URL a Solana Pay QR actually carries",
        p: [
          "The standard URL starts with <code>solana:</code> followed by the recipient's public key, then query parameters. <code>amount</code> is in UI units (for example 1.5 USDC, not 1500000), <code>spl-token</code> is the mint address of the token when it is not SOL, <code>reference</code> is a public key the point of sale watches the chain for, and <code>label</code>, <code>message</code> and <code>memo</code> are optional text. Every value has to be URL-encoded."
        ],
        code: {
          lines: [
            "solana:<recipient-pubkey>?amount=1.5",
            "  &spl-token=<token-mint-address>",
            "  &reference=<reference-pubkey>",
            "  &label=Shop",
            "  &message=Order%201042",
            "  &memo=invoice-1042",
            "",
            "# SOL payment: omit spl-token",
            "solana:<recipient-pubkey>?amount=0.25&reference=<reference-pubkey>",
            "",
            "# the point of sale watches for the reference key in a confirmed",
            "# transaction from the customer's wallet to the recipient"
          ]
        }
      },
      {
        h: "Why the wallet reports the payment expired",
        p: [
          "A wallet fetches a recent blockhash, builds the transaction and signs it. If the customer takes too long between scan and approve, the blockhash is more than 150 blocks old and the network rejects the transaction as expired. Rescanning the same QR builds a fresh transaction with a fresh blockhash — the QR itself did not expire.",
          "If the point of sale shows the invoice as expired, that is a different timer: the merchant's own order timeout stopped watching for the <code>reference</code> key. If the customer did pay after that timeout, the transaction is still on chain; the merchant has to look it up by reference rather than by the expired invoice."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Wallet: 'transaction expired'", "The blockhash was older than about 150 blocks when it was sent", "Rescan the QR and sign within a minute"],
            ["POS: 'payment expired'", "The merchant's order timer ran out", "The transfer may still be on chain; check the reference or wallet history"],
            ["QR will not scan", "Too dense (long label/message) or the scanner is reading it as a plain address", "Shorten text, increase QR size, use the wallet's Solana Pay scanner"],
            ["Wrong token sent", "spl-token was a ticker or a wrong mint", "Refund is a manual transfer; check the mint before paying"],
            ["Wallet says unsupported", "The wallet does not implement Solana Pay", "Use a Solana Pay capable wallet or pay by a normal transfer"]
          ]
        }
      },
      {
        h: "What to check before generating the QR",
        p: [
          "Generate the URL from the exact recipient address and, for a token, the exact mint address — copy it from the issuer's official page, not from a token name search, because tickers are not unique. Keep <code>label</code> and <code>message</code> short so the QR stays easy to scan. Make sure the customer's wallet is on the same cluster as the merchant: a devnet QR will not be paid from a mainnet wallet.",
          "For a merchant integration, the <code>reference</code> key is what lets the point of sale match a payment automatically. If payments are being missed, verify that the reference was generated fresh for each order and that the watcher is querying the right cluster and commitment."
        ],
        ul: [
          "<b>Rescan to refresh the blockhash.</b> The QR carries no blockhash of its own.",
          "<b>Use the mint, not the ticker.</b> spl-token expects the token's mint address.",
          "<b>Check the cluster on both sides.</b> Mainnet QR, mainnet wallet.",
          "<b>Keep the QR simple.</b> Long messages make the code denser and slower to scan."
        ],
        warn: "Never approve a Solana Pay request you did not initiate. A QR pasted by a stranger can request any amount to any recipient; read the recipient and amount on the wallet's confirmation screen first."
      }
    ],
    faq: [
      { q: "Does a Solana Pay QR expire?", a: "The QR is only a URL and has no expiry of its own. The transaction the wallet builds from it expires after about 150 blocks. If it was not signed and sent in that window, rescan the QR to build a fresh transaction." },
      { q: "Why does my Solana Pay QR fail to scan?", a: "Common causes are a very long label or message making the code dense, a display too small, or a camera app that does not hand the URL to a Solana Pay wallet. Shorten the text and use the wallet's own scanner." },
      { q: "What is the reference parameter for?", a: "It is a public key the point of sale generates per order and watches for in confirmed transactions. It is how the merchant matches a payment to the order without asking the customer for a transaction signature." },
      { q: "Why did my customer send the wrong token?", a: "The spl-token parameter was probably missing or held a ticker instead of a mint address. Put the token's mint address in spl-token and show the token symbol in the label so the wallet displays the right asset." }
    ],
    links: [
      { h: "/qa/solana-usdc-usdt-official-mint-address.html", t: "Official USDC and USDT mints on Solana", d: "The mint addresses to use in spl-token for the two common stablecoins." },
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired", d: "Another QR flow that times out, and how its session window works." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Blockhash not found after 150 blocks", d: "Why a Solana transaction expires about a minute after it is built." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-openbook-v2-order-not-filling",
    group: "solana",
    date: "2026-12-20",
    tag: "OpenBook · DEX",
    question: "Why isn't my OpenBook order filling even though the price crossed?",
    shortQ: "An OpenBook order rests in a central limit order book and fills only when a taker actually matches it on that market; a chart price from another DEX, an order that expired or was cancelled, a post-only flag, self-trade prevention or the wrong market address all make a crossed price look like an unfilled order",
    title: "OpenBook Order Not Filling Even When the Price Crossed | AutoCat",
    desc: "OpenBook orders fill only when a taker matches them on that market. Other-venue charts, expiry, post-only flags, self-trade prevention and wrong market IDs explain an unfilled order.",
    keywords: "openbook order not filling, openbook limit order stuck, openbook v2 order expired, openbook order book crossed price, openbook cancel order, openbook market id wrong, solana order book not filled",
    lede: "OpenBook is an on-chain central limit order book. A limit order you place is a resting order in that market's book; it does not trade by itself when an index or another exchange prints a price. It fills only when someone sends a taker order to the same OpenBook market and the matching engine pairs it with yours, at a price and size that satisfy both sides.",
    short: [
      { b: "A chart is not a taker.", t: "A price line on DexScreener, a CEX or an AMM pool does not send an order to OpenBook. A fill needs a taker order on that exact market." },
      { b: "Orders can expire or be cancelled.", t: "OpenBook orders can carry an expiry timestamp, and anyone can cancel an expired order; a stale order may already be gone from the book." },
      { b: "Flags and market IDs matter.", t: "Post-only, self-trade prevention and the wrong market address (there are many OpenBook markets) will leave an order resting while the price 'crosses' somewhere else." }
    ],
    blocks: [
      {
        h: "How an OpenBook fill actually happens",
        p: [
          "Each OpenBook market is identified by its market address and has its own order book of bids and asks, lot sizes and tick size. When you place a limit order it is written into the book. When a taker arrives with a crossing order, the program's matching engine pairs the two and writes fill events that a crank consumes. If no taker arrives on that market, your order simply sits there, however far the price moves on another venue.",
          "OpenBook has many markets for the same base token (different quote tokens, different venues, different versions of the program). A wallet or interface that opens one market while you are watching another shows two different books for what looks like the same pair."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["Price crossed on a chart, order still open", "No taker came to this OpenBook market", "Check the book's trades; a limit order is not guaranteed to fill"],
            ["Order not in the book at all", "Expired or was cancelled by a crank", "Replace it with a new expiry and check the order status"],
            ["Order rejected or immediately cancelled", "Post-only would cross, or self-trade prevention triggered", "Change price or size, or use a different wallet side"],
            ["Filled at a different price than the chart", "The book's tick size and lot size round the price and amount", "Read the market's tick and lot settings before ordering"],
            ["Two different balances for the pair", "You are looking at two different market addresses", "Confirm the exact market address in the interface and explorer"]
          ]
        }
      },
      {
        h: "Where to confirm the order state",
        p: [
          "A Solana explorer shows the transactions for your wallet: the order placement, any cancel or expiry transaction, and the fill transactions. The OpenBook market's own page or CLI shows the open orders and the event heap. If the placement transaction is the only one, the order is still resting; if a cancel or fill appears after it, the UI is showing stale data."
        ],
        code: {
          lines: [
            "# look at the wallet's transactions for the market:",
            "#   1) placement  -> the order entered the book",
            "#   2) fill       -> a taker matched all or part of it",
            "#   3) cancel/expiry -> the order left the book",
            "",
            "# an order can be partially filled: the remainder stays open",
            "# until it fills, expires or is cancelled",
            "",
            "# confirm the market address on the explorer; a token can have",
            "# several OpenBook markets with different quote tokens and tick sizes",
            "",
            "# cancel and replace is a normal move when an order is stale:",
            "# cancel the old order, then place a new one with a fresh expiry"
          ]
        }
      },
      {
        h: "Why 'the price hit my target' is not enough",
        p: [
          "A chart prints the last trade on whichever market the chart follows, which is often an AMM pool with continuous liquidity. An order book is different: your ask needs a buyer willing to lift it, and your bid needs a seller willing to hit it. Thin books can sit with a visible price gap all day when there is no counterparty. If you want a fill at any cost, a market order or an immediate-or-cancel order crosses the spread; a resting limit order waits.",
          "Also check the order's size against the lot and tick rules, and whether the market is still live. A market that has been superseded by a newer OpenBook version may have little or no activity, even if its page is still reachable."
        ],
        ul: [
          "<b>Check the market's recent trades.</b> No trades means no takers, whatever the chart says.",
          "<b>Use a fresh expiry.</b> An old order may have expired and been cleaned up.",
          "<b>Check post-only and self-trade settings.</b> Both can stop an order from crossing.",
          "<b>Cross the spread if you need it now.</b> A limit order is a wait, not a guarantee."
        ],
        warn: "A resting order still locks the tokens or SOL it is offering. If you need the balance elsewhere, cancel the order first; otherwise the cancel or a fill will fail for lack of funds."
      }
    ],
    faq: [
      { q: "Why is my OpenBook order not filling even though the price crossed?", a: "The price you saw was probably from another venue or a chart. OpenBook fills an order only when a taker order arrives on that exact market and the matching engine pairs it with yours. A resting order can wait indefinitely." },
      { q: "Did my OpenBook order expire?", a: "Orders can carry an expiry timestamp and any expired order can be cancelled by a crank. Check the wallet's transactions for a cancel or expiry after the placement; if one exists, replace the order." },
      { q: "Why was my OpenBook order cancelled immediately?", a: "The most common reasons are a post-only order that would have crossed the spread, self-trade prevention, or a price and size that do not fit the market's tick and lot settings." },
      { q: "How do I cancel an OpenBook order?", a: "Use the same interface that placed it, or the OpenBook CLI/explorer for that market. Cancelling unlocks the funds the order was holding; if the book has already filled or expired it, the cancel will say the order is gone." }
    ],
    links: [
      { h: "/glossary/order-book-dex.html", t: "Order-book DEX, defined", d: "How a central limit order book differs from an AMM pool." },
      { h: "/qa/solana-phoenix-clob-limit-order-cancel.html", t: "Phoenix CLOB cancel order", d: "Cancelling a limit order on another Solana order-book DEX." },
      { h: "/qa/solana-raydium-openbook-market-not-found.html", t: "Raydium OpenBook market not found", d: "How OpenBook market IDs are created and used on Raydium." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-staking-activation-epoch-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Staking",
    question: "Why does my newly staked SOL show as inactive or not earning rewards yet?",
    shortQ: "A Solana stake delegated during an epoch does not become active until the next epoch boundary (an epoch is about 432,000 slots, roughly two days); until then it is activating and earns nothing, and even an active stake earns nothing from a delinquent validator that is not voting",
    title: "Newly Staked SOL Inactive or No Rewards Yet: Activation Epoch | AutoCat",
    desc: "Newly delegated Solana stake stays activating until the next epoch boundary, about two days, then earns its first reward. A delinquent validator or a liquid staking token behaves differently.",
    keywords: "solana stake not active, solana staking activation epoch, newly staked sol no rewards, solana stake activating, solana epoch 432000 slots, solana validator delinquent rewards, solana stake pending activation",
    lede: "Solana processes staking at epoch boundaries, not at the moment of the transaction. An epoch is a fixed number of slots — 432,000, about two days at normal speed. A stake account delegated in the middle of an epoch becomes active at the start of the next one, and rewards are calculated over each full epoch and credited at the boundary after it. So a fresh stake that reads 'activating' or shows no rewards is usually just early.",
    short: [
      { b: "Activation waits for the boundary.", t: "A newly delegated stake account is activating until the next epoch starts; only then does it count towards the validator's stake and begin earning." },
      { b: "Rewards land at boundaries.", t: "Rewards for an epoch are distributed at the end of that epoch. A stake that became active at the start of epoch N is first paid for epoch N." },
      { b: "Check the validator, not just the stake.", t: "An active stake on a delinquent validator — one that is not voting — earns nothing until the validator recovers." }
    ],
    blocks: [
      {
        h: "The epoch timeline for a new stake",
        p: [
          "Every stake account has an activation epoch. The RPC and CLI show it alongside the current epoch. If the activation epoch is the next epoch, the stake is in warmup: it is delegated, its SOL is committed, but it does not earn rewards and is not yet fully counted for the validator. When the epoch rolls over, the stake becomes active.",
          "A stake pool or liquid staking token (mSOL, JitoSOL, kSOL and similar) behaves differently: you hold a token whose exchange rate grows as rewards accrue, so there is no separate 'activating' row to watch. An exchange rate that has not moved in an hour is normal; it moves over epochs."
        ],
        table: {
          head: ["What you see", "State", "What to expect"],
          rows: [
            ["Activating", "Delegated this epoch, not yet counted", "Becomes active at the next epoch boundary"],
            ["Active, no rewards yet", "Active this epoch", "Rewards are credited after this epoch ends"],
            ["Active, rewards tiny", "Commission and performance of the validator", "Check the validator commission and vote credits"],
            ["Active on a delinquent validator", "Validator is not voting", "No rewards while it stays delinquent; consider redelegating"],
            ["Liquid staking token unchanged", "Exchange rate accrues per epoch", "Check the protocol rate; nothing is 'activating'"]
          ]
        }
      },
      {
        h: "Reading the stake account and the epoch clock",
        p: [
          "The CLI prints a stake account's delegated validator, state and activation epoch. If the stake is activating and the activation epoch is the current epoch plus one, there is nothing to fix. To check the clock, read the epoch info: the current epoch, its slot index and the slot count."
        ],
        code: {
          lines: [
            "# what epoch is it, and how far into it are we?",
            "solana epoch-info",
            "solana get-epoch-info --output json",
            "",
            "# inspect a stake account: state, validator, activation epoch",
            "solana stake-account <STAKE_ACCOUNT_ADDRESS>",
            "",
            "# a delegated stake that shows activationEpoch = current + 1",
            "# is activating; it turns active at the next epoch boundary",
            "",
            "# rewards are credited once per epoch, after the epoch ends"
          ]
        }
      },
      {
        h: "When it is genuinely not earning",
        p: [
          "If the stake is active, the validator is voting and the epoch has rolled over, the usual culprit is commission: a validator at a high commission takes most of the reward, and a small stake can show a few lamports that look like nothing. Another is a delinquent validator, which misses its vote credits and pays no rewards; the validator's page on a stake explorer shows vote credits and delinquency. A third is looking at the wrong wallet: a stake account is owned by the staker's authority, not held inside the wallet's token list.",
          "To change validators, deactivate the stake first (which takes effect at an epoch boundary), withdraw after the deactivation epoch, and delegate again — or use the stake program's redelegate instruction which moves the stake and still respects epoch timing. Do not expect same-epoch moves; the epoch lock is the network's design."
        ],
        ul: [
          "<b>Wait for the boundary.</b> An activating stake cannot earn until the next epoch.",
          "<b>Check the validator's vote credits.</b> A delinquent validator earns nothing while it is down.",
          "<b>Read commission.</b> A high commission leaves only a small share for the staker.",
          "<b>Look in the right place.</b> Native stake accounts live in the stake program, not in the wallet's SPL token list."
        ],
        warn: "A stake account delegated to a validator can be deactivated at any time, but the SOL is not withdrawable until the deactivation completes at an epoch boundary. There is no way to speed that up by sending another transaction."
      }
    ],
    faq: [
      { q: "How long does it take for staked SOL to become active?", a: "Until the next epoch boundary. An epoch is 432,000 slots, about two days. A stake delegated in the middle of an epoch stays activating, earning nothing, until the next epoch begins." },
      { q: "When do I get my first staking reward?", a: "After the first full epoch in which the stake is active. Rewards are calculated for the epoch and credited at its end, so a stake that activates at the start of epoch N is first paid after epoch N ends." },
      { q: "Why is my active stake earning no rewards?", a: "Check the validator. If it is delinquent (not voting) it earns no rewards regardless of your stake. Also check the commission and whether the rewards are simply small on a small stake." },
      { q: "Does a liquid staking token show activation?", a: "No. With mSOL, JitoSOL or a similar token the reward is reflected in the exchange rate over epochs; there is no stake account to activate. A rate that has not changed between epochs is the only thing that would be unusual." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "Why unstaking also waits for an epoch boundary before withdrawal." },
      { h: "/qa/solana-stake-account-rent-unstake-withdraw.html", t: "Stake account rent and withdrawal", d: "How rent and the stake account balance show up when you withdraw." },
      { h: "/qa/solana-validator-vote-account-closed-stake.html", t: "Validator vote account closed", d: "What happens to delegated stake when a validator closes its vote account." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-rpc-cors-403-browser-dapp",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · RPC",
    question: "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
    shortQ: "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the preflight; a public endpoint that rate-limits, a provider whose domain allowlist excludes your origin, a missing API key or a WAF blocking the request all surface as a CORS error or HTTP 403",
    title: "Solana RPC CORS Error or 403 in the Browser: Causes and Fix | AutoCat",
    desc: "Browser dApps hit Solana RPC cross-origin. A missing CORS header, a public endpoint throttling, a provider domain allowlist or a missing API key returns a CORS error or 403.",
    keywords: "solana rpc cors error, solana rpc 403 forbidden browser, solana web3 connection failed to fetch, solana rpc access-control-allow-origin, solana dapp rpc blocked, solana public rpc rate limit browser, quicknode helius 403 origin",
    lede: "In a browser, the Solana RPC endpoint is a different origin from your app, so every JSON-RPC call is a cross-origin request. The browser sends a preflight when the request uses custom headers such as Content-Type: application/json or an Authorization header, and it will not hand the response to your code unless the RPC replies with the right CORS headers. A 403 or a 'Failed to fetch' TypeError in the browser console is often one of these policy rejections rather than the chain refusing the call.",
    short: [
      { b: "The browser hides the real error.", t: "When CORS fails, fetch rejects with a generic TypeError or 'Failed to fetch' and the status is often invisible to JavaScript; the console and the Network tab show the actual 403 or missing header." },
      { b: "Public RPC is rate-limited.", t: "api.mainnet-beta.solana.com is shared and throttles browsers; 429 and 403 responses are common under load or from a restrictive network." },
      { b: "Provider keys and origins.", t: "Paid RPC endpoints often check the API key and may restrict which origins or domains may use it; a missing key, a referrer mismatch or an expired key returns 401/403." }
    ],
    blocks: [
      {
        h: "What the server has to send",
        p: [
          "For a cross-origin JSON-RPC call the RPC must answer the preflight OPTIONS request with <code>Access-Control-Allow-Origin</code> (either the exact origin of your app or <code>*</code>), <code>Access-Control-Allow-Methods</code> including POST and OPTIONS, and <code>Access-Control-Allow-Headers</code> including <code>Content-Type</code> and any custom header your client sends (web3.js sends a <code>solana-client</code> header). The actual POST also needs <code>Access-Control-Allow-Origin</code>.",
          "If the endpoint is behind a WAF or CDN that blocks the request before the RPC sees it — a blocked country, a blocklisted user agent, a burst of requests — you get a 403 HTML page instead of JSON-RPC, which the browser reports as a CORS failure because the 403 response has no CORS headers."
        ],
        table: {
          head: ["Console or status", "Likely cause", "Fix"],
          rows: [
            ["CORS policy: No 'Access-Control-Allow-Origin'", "RPC response lacks the header, or it is an error page", "Use a CORS-enabled endpoint; check with curl -i"],
            ["403 with an HTML body", "WAF, country block or provider origin restriction", "Try another network; allow your origin in the provider dashboard"],
            ["429 Too Many Requests", "Public endpoint rate limit", "Back off, cache, or use a dedicated RPC endpoint"],
            ["401 Unauthorized", "Missing or wrong API key in the endpoint URL", "Put the key in the endpoint URL as the provider documents"],
            ["TypeError: Failed to fetch", "Browser hid a CORS or network failure", "Open the Network tab and look at the real request and response"]
          ]
        }
      },
      {
        h: "Testing the endpoint outside the browser",
        p: [
          "Curl does not enforce CORS, so it separates a network or key problem from a browser policy problem. First check the RPC answers a plain POST. Then send the OPTIONS preflight with your app's origin and see which headers come back. If the POST works in curl and the browser still fails, the response is missing a CORS header."
        ],
        code: {
          lines: [
            "# does the endpoint answer JSON-RPC at all?",
            "curl -si -X POST https://api.mainnet-beta.solana.com \\",
            "  -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getHealth\"}'",
            "",
            "# does it answer the browser preflight?",
            "curl -si -X OPTIONS https://api.mainnet-beta.solana.com \\",
            "  -H 'Origin: https://your-dapp.example' \\",
            "  -H 'Access-Control-Request-Method: POST' \\",
            "  -H 'Access-Control-Request-Headers: content-type,solana-client'",
            "",
            "# look for: Access-Control-Allow-Origin, -Methods, -Headers"
          ]
        }
      },
      {
        h: "The architecture fix for a dApp",
        p: [
          "For a real application, do not ship a provider API key in front-end code and do not depend on the public endpoint for every user. Put a small proxy on your own domain that holds the key server-side, forwards JSON-RPC to the provider, and adds the CORS headers your app needs (or serves the app from the same origin). That gives you one place to add rate limiting, caching and retries, and it keeps the key out of the browser.",
          "If you must call a provider directly, add your production domain to the provider's allowed origins or allowed referrers and make sure the endpoint URL includes the key exactly as the dashboard shows it. A key restricted to one network or one method will reject calls it was not issued for."
        ],
        ul: [
          "<b>Read the Network tab, not the thrown error.</b> The real status and response headers tell you whether it is CORS, 403 or 429.",
          "<b>Use a dedicated endpoint.</b> Public RPC throttles browsers under load.",
          "<b>Keep API keys server-side.</b> A key in the frontend is public.",
          "<b>Allow your origin in the provider dashboard.</b> Many keys are restricted by domain or referrer."
        ],
        warn: "A JSON-RPC 403 can also be a legitimate access-control response from the RPC provider, not a bug. Never paste a private key or seed phrase into a 'fix the RPC' website; RPC settings live in code or in the wallet's own network menu."
      }
    ],
    faq: [
      { q: "Why does my Solana dApp get a CORS error in the browser?", a: "The RPC response is missing Access-Control-Allow-Origin or the preflight OPTIONS response is missing the method or header allowance. Browser fetch hides the details behind 'Failed to fetch'; the Network tab shows the real status." },
      { q: "Why does the Solana public RPC return 403 to my browser?", a: "The public endpoint is heavily rate-limited and may be behind a firewall that blocks some origins, networks or bursts. A 403 HTML page has no CORS headers, so the browser reports it as a CORS failure." },
      { q: "Does curl work while the browser fails?", a: "Yes, that is the classic sign of a CORS policy failure: curl does not enforce CORS, so the RPC answers it normally while the browser refuses to expose the response. Compare the response headers with and without Origin." },
      { q: "How should a production dApp talk to Solana RPC?", a: "Through your own backend proxy on the same origin that keeps the provider API key server-side, adds CORS headers, and handles caching, retries and rate limits. Calling a provider directly from the browser exposes the key and runs into origin restrictions." }
    ],
    links: [
      { h: "/errors/rpc-403-forbidden.html", t: "RPC 403 forbidden", d: "The error page for an HTTP 403 returned by a Solana RPC endpoint." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limit", d: "How rate limiting shows up and how to back off or switch endpoints." },
      { h: "/qa/cors-preflight-options-403-404-fix.html", t: "CORS preflight 404 or 403", d: "Why the OPTIONS preflight fails on a server and how to answer it." }
    ]
  }
];
