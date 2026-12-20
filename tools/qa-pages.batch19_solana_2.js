#!/usr/bin/env node
/* =====================================================================
   Batch 19b (2026-12-20): ten more Solana answers — pump.fun King of the
   Hill against graduation, Raydium CPMM pool creation costs, dropped Jito
   bundles, Blinks on X, SPL token metadata update authority, SNS and
   AllDomains .sol renewal, the devnet airdrop rate limit, keypair
   permission errors and a frozen USDC token account. Together with
   batch19_solana.js this is twenty Solana pages from 350 to 370.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-pumpfun-king-of-the-hill-threshold",
    group: "solana",
    date: "2026-12-20",
    tag: "pump.fun · Bonding curve",
    question: "What does King of the Hill mean on pump.fun, and how much SOL does it take to reach it or graduate?",
    shortQ: "King of the Hill is pump.fun's top-of-page slot for the token currently leading the bonding-curve board, while graduation is the fixed threshold of about 85 SOL of real reserves that migrates a token to PumpSwap",
    title: "pump.fun King of the Hill: Threshold vs Graduation | AutoCat",
    desc: "King of the Hill is pump.fun's top-of-page ranking for the token leading its curve. Graduation is separate: about 85 SOL of real reserves (115 SOL with the 30 SOL seed) migrates it to PumpSwap.",
    keywords: "pump fun king of the hill, pumpfun koth threshold, pump fun graduation 85 sol, pumpfun bonding curve progress, pumpfun king of the hill meaning, pump fun migrate pumpswap, pumpfun curve completed",
    lede: "pump.fun starts every token on a bonding curve with no liquidity pool. Two ideas get mixed up on its home page: <b>King of the Hill</b>, the top spot the current leading token holds, and <b>graduation</b>, the fixed point where the curve is full and the token moves to a real AMM. One is a ranking that changes by the minute; the other is arithmetic.",
    short: [
      { b: "King of the Hill is a ranking.", t: "It is the token at the top of pump.fun's board at that moment — the one leading on market cap and activity on the curve — and it changes as other tokens grow past it." },
      { b: "Graduation is a fixed threshold.", t: "When the bonding curve accumulates about 85 SOL of real reserves (115 SOL including the 30 SOL virtual seed), the curve is complete and the token migrates to a PumpSwap AMM pool." },
      { b: "You do not need graduation to trend.", t: "Many tokens take the King of the Hill slot while the curve is only partly filled; the slot is about momentum, not about reaching 100% of the curve." }
    ],
    blocks: [
      {
        h: "The bonding curve numbers",
        p: [
          "A new pump.fun token starts on a virtual constant-product curve seeded with 30 virtual SOL and about 1.073 billion virtual tokens, of which roughly 793 million are the real minted side. Every buy moves the curve and raises the real SOL reserve. The displayed progress bar is the real reserve against the graduation target.",
          "At graduation the curve holds 115 SOL in total (30 virtual + 85 real). The 30 virtual SOL is reclaimed, and the remaining 85 SOL plus about 206.9 million tokens become the initial PumpSwap AMM pool, keeping the price continuous across the migration. Older documentation mentions Raydium because that was the destination before PumpSwap; the mechanics of the 85 SOL threshold did not change."
        ],
        code: {
          lines: [
            "// bonding curve state (Anchor account) fields worth reading:",
            "//   virtualTokenReserves   u64",
            "//   virtualSolReserves     u64",
            "//   realTokenReserves      u64   // tokens left to sell",
            "//   realSolReserves        u64   // real SOL raised so far",
            "//   tokenTotalSupply       u64",
            "//   complete               bool  // true after graduation",
            "",
            "const curve = await connection.getAccountInfo(bondingCurvePda);",
            "// progress ~ realSolReserves / 85 SOL (lamports: 85_000_000_000)",
            "// at complete = true the token has migrated to PumpSwap",
            "// before that, the homepage KOTH slot is just the top ranked token"
          ]
        }
      },
      {
        h: "King of the Hill against graduation",
        table: {
          head: ["", "King of the Hill", "Graduation"],
          rows: [
            ["What it is", "Top slot on the pump.fun home board", "Curve complete, migrated to an AMM pool"],
            ["Fixed threshold", "No — depends on the current competition", "Yes — about 85 SOL of real reserves"],
            ["How often it changes", "Continuously, as tokens overtake each other", "Once per token"],
            ["What it needs", "More market cap and buy velocity than the current leader", "Cumulative buys filling the curve to 100%"],
            ["Where trading happens after", "Still on the bonding curve", "On the PumpSwap pool with real liquidity"]
          ]
        }
      },
      {
        h: "Why a token can be King of the Hill at 40%",
        p: [
          "The King of the Hill slot ranks tokens by market cap on the curve and recent buy activity, not by curve progress. In quiet hours a token that has filled 30–60% of its curve can sit at the top; during a busy launch window the token that leads may be near the end of the curve because larger buys are competing. That is why 'reaching KOTH' does not mean the curve is about to graduate.",
          "For a buyer the two moments mean different things. On the curve, price follows a known formula and every sale meets the curve's own reserves. After graduation the token trades on a real pool where price impact depends on pool depth, and the bonding curve account is closed. A token's progress bar, the <code>complete</code> flag and the existence of a PumpSwap pool for the mint are the three on-chain facts that tell you which stage it is in."
        ],
        ul: [
          "<b>Progress bar is not a momentum score.</b> It is simply real SOL raised against 85 SOL.",
          "<b>KOTH is a visibility spike.</b> Being featured brings attention, not a guaranteed buyer flow.",
          "<b>Check complete before buying.</b> A token at 100% but with complete = false may be waiting for its migration transaction."
        ]
      }
    ],
    faq: [
      { q: "What is the King of the Hill threshold on pump.fun?", a: "There is no fixed SOL threshold. King of the Hill is the token currently leading the pump.fun board on market cap and buy activity, so the amount needed changes with the competition; graduation is the fixed threshold of about 85 SOL of real reserves." },
      { q: "How much SOL does it take for a pump.fun token to graduate?", a: "About 85 SOL of real SOL reserves on the bonding curve, which is 115 SOL once the 30 SOL virtual seed is counted. At that point the curve is complete and the token migrates to a PumpSwap pool with 85 SOL and roughly 206.9 million tokens." },
      { q: "Does King of the Hill mean a pump.fun token is about to graduate?", a: "No. The top slot is a ranking on current momentum and can be held at 30–60% curve progress. Graduation depends only on whether cumulative buys have filled the curve to the 85 SOL target." },
      { q: "What happens to my pump.fun tokens when the curve completes?", a: "They become ordinary tokens trading on the PumpSwap pool created at graduation. You do not need to swap or claim anything; the token balance in your wallet stays the same." }
    ],
    links: [
      { h: "/glossary/pumpfun-king-of-the-hill.html", t: "pump.fun King of the Hill, defined", d: "The home-page ranking and how it differs from the graduation threshold." },
      { h: "/glossary/bonding-curve.html", t: "Bonding curve, defined", d: "How a token price follows a formula until a liquidity pool takes over." },
      { h: "/qa/pumpfun-bonding-curve-migration-paused.html", t: "pump.fun migration paused", d: "What happens when a curve completes but the migration cannot run." },
      { h: "/qa/solana-pumpfun-dev-sold-all-warning.html", t: "pump.fun dev sold all warning", d: "Reading the creator's token balance on a new launch before buying." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-raydium-cpmm-pool-create-fee",
    group: "solana",
    date: "2026-12-20",
    tag: "Raydium · CPMM",
    question: "How much does it cost to create a Raydium CPMM pool, and why did my pool creation fail?",
    shortQ: "A Raydium CPMM pool costs a 0.15 SOL pool creation fee plus about 0.04 SOL of account rent, and creation fails when the wallet lacks SOL, the mints are not sorted or one of them is a Token-2022 mint with an extension the CPMM does not support",
    title: "Raydium CPMM Pool Creation Fee and Failure Fix | AutoCat",
    desc: "Creating a Raydium CPMM pool costs 0.15 SOL in protocol fee plus about 0.04 SOL of rent. Failures come from missing SOL for the fee, an unsorted mint pair, a Token-2022 mint or the wrong AmmConfig.",
    keywords: "raydium cpmm pool create fee, raydium create pool cost, raydium cpmm create pool failed, raydium 0.15 sol pool fee, raydium cpmm ammconfig, raydium token-2022 pool, raydium insufficient funds create pool",
    lede: "Raydium's CPMM (constant-product market maker) is the standard pool for a new Solana token and its quote asset. Creating one is a single transaction that pays a fixed protocol fee in SOL, opens the pool and vault accounts, and seeds the initial price from the ratio of the two tokens you deposit. The fee is small, but the transaction touches several accounts, and any one of them being wrong fails the whole thing.",
    short: [
      { b: "The creation fee is 0.15 SOL.", t: "Raydium charges a 0.15 SOL pool creation fee for both CPMM and the older standard AMM v4; account rent for the pool, vaults and observation state adds roughly 0.04 SOL on CPMM." },
      { b: "The initial price is your ratio.", t: "The pool opens at the ratio of the two amounts you seed it with, so the deposit amounts decide the starting price and bots will arbitrage any mistake within seconds." },
      { b: "Most failures are account or balance errors.", t: "Not enough SOL for fee plus rent, one mint's token account missing, mints not passed in canonical order, or a Token-2022 mint carrying an extension the CPMM cannot hold." }
    ],
    blocks: [
      {
        h: "What the creation transaction pays",
        table: {
          head: ["Cost", "CPMM", "Standard AMM v4", "CLMM"],
          rows: [
            ["Protocol creation fee", "0.15 SOL", "0.15 SOL", "0"],
            ["Account rent (typical)", "~0.04 SOL", "~0.15 SOL", "~0.061 SOL"],
            ["Extra per position", "—", "—", "~0.072 SOL per tick array touched"],
            ["Typical total", "~0.19 SOL", "~0.30 SOL", "~0.061 SOL + tick arrays"],
            ["Fee tier", "AmmConfig index, e.g. 0.25%", "0.25% fixed", "e.g. 0.25%, tick spacing 60"]
          ]
        },
        code: {
          lines: [
            "import { Raydium, TxVersion } from '@raydium-io/raydium-sdk-v2';",
            "",
            "const raydium = await Raydium.load({ connection, owner, cluster: 'mainnet' });",
            "const configs = await raydium.api.getCpmmConfigs();",
            "const feeConfig = configs.find(c => c.index === 0); // 0.25% tier",
            "// feeConfig.createPoolFee is '150000000' lamports = 0.15 SOL",
            "",
            "const { execute } = await raydium.cpmm.createPool({",
            "  mintA, mintB,                    // canonical order is handled by SDK",
            "  mintAAmount, mintBAmount,        // sets the initial price",
            "  startTime: new BN(0),",
            "  feeConfig,",
            "  associatedOnly: false,",
            "  owner,",
            "  txVersion: TxVersion.V0,",
            "  computeBudgetConfig: { units: 600000, microLamports: 100000 },",
            "});",
            "await execute({ sendAndConfirm: true });"
          ]
        }
      },
      {
        h: "Why a CPMM pool creation fails",
        table: {
          head: ["Error or symptom", "Cause", "Fix"],
          rows: [
            ["Insufficient funds", "Wallet has the tokens but not 0.15 SOL fee plus ~0.04 SOL rent", "Leave about 0.2 SOL free in the wallet before creating"],
            ["Invalid mint / wrong mint order", "The two mints passed in the wrong canonical order or one is the same as the other", "Let the SDK sort mintA/mintB; the mints must be different"],
            ["Token-2022 transfer fee or hook", "A Token-2022 extension the CPMM vault cannot handle on that mint", "Remove the extension at mint time or pick a CPMM-supported token"],
            ["Account already exists", "A CPMM pool for this pair and config already exists, or a stale pool PDA", "Look up the existing pool; the SDK derives the pool PDA from the pair and config"],
            ["Slippage / insufficient liquidity", "Seed amounts too tiny or start time already passed", "Seed meaningful amounts; the first deposit sets the price"],
            ["Simulation succeeded, execution failed", "Another transaction changed the accounts or the blockhash expired", "Retry with a fresh blockhash and priority fee"]
          ]
        }
      },
      {
        h: "Setting the opening price safely",
        p: [
          "A CPMM pool's opening price is simply <code>mintBAmount / mintAAmount</code> adjusted for decimals. If you seed it away from the market price, arbitrageurs will buy the cheap side until it matches, and you will have given away the difference. Before creating the pool, compare the ratio you are seeding against the token's recent trades on any existing venue.",
          "Raydium also supports Token-2022 mints in CPMM, but not every Token-2022 extension is allowed in a vault. If you launch your own token, decide on transfer-fee or permanent-delegate extensions before creating the pool, because the CPMM's vault accounts have to be able to hold and release the token. For a liquid new launch the 0.25% tier (AmmConfig index 0) is the usual choice."
        ],
        ul: [
          "<b>Check the fee on chain.</b> The creation fee lives in the AmmConfig account's <code>createPoolFee</code> field, which is 0.15 SOL in the current mainnet configs.",
          "<b>Leave gas aside.</b> The transaction also needs a small amount of SOL for its own network fee and priority fee.",
          "<b>Do not reuse a pool.</b> One CPMM pool per mint pair per fee config; a second attempt for the same pair returns the existing pool."
        ]
      }
    ],
    faq: [
      { q: "How much SOL does it cost to create a Raydium CPMM pool?", a: "The protocol charges a 0.15 SOL pool creation fee, and the pool, vaults and observation accounts need roughly 0.04 SOL in rent, so about 0.19 SOL in total before the tokens you seed." },
      { q: "Why does Raydium say insufficient funds when I have both tokens?", a: "Pool creation also needs SOL for the 0.15 SOL creation fee, the rent of the new accounts and the network fee. A wallet holding only the two tokens has nothing to pay those SOL costs." },
      { q: "Does Raydium CPMM support Token-2022 tokens?", a: "Yes, CPMM accepts both SPL Token and Token-2022 mints, but Token-2022 mints with some extensions (such as a transfer hook or certain fees) cannot be held by the CPMM vault and the creation fails." },
      { q: "What sets the initial price of a Raydium CPMM pool?", a: "The ratio of the two token amounts you deposit when creating the pool, after decimal adjustment. The pool opens at exactly that ratio, so a mispriced seed is arbitraged away quickly." }
    ],
    links: [
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM, defined", d: "The constant-product pool Raydium uses for new token pairs." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "What the two vaults hold and how a swap moves the price." },
      { h: "/qa/raydium-lp-remove-liquidity-failed.html", t: "Raydium LP remove liquidity failed", d: "What to check when withdrawing from a Raydium pool reverts." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Turn the SOL figures in this answer into lamports and check the rent-exempt deposit." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-jito-mev-bundle-dropped",
    group: "solana",
    date: "2026-12-20",
    tag: "Jito · MEV bundle",
    question: "Why was my Jito bundle dropped, and how do I get it to land?",
    shortQ: "A Jito bundle is an atomic group of up to five transactions that only lands if that slot's leader runs Jito, the tip is worth including, every transaction succeeds and the blockhash is fresh; a dropped bundle changes no state and has to be re-sent",
    title: "Jito Bundle Dropped: Why It Failed to Land and How to Retry | AutoCat",
    desc: "A Jito bundle lands if its tip is worth it, every transaction succeeds atomically, the blockhash is fresh and a Jito validator leads the slot. A dropped bundle changes no state and can be re-sent.",
    keywords: "jito bundle dropped, jito bundle not landing, jito bundle status, jito tip too low, jito inflight bundle status, solana bundle failed, jito block engine, jito tip account",
    lede: "Jito bundles are a way to send up to five transactions that a block engine tries to land together, in order, in the same block. They are how MEV searchers, liquidators and snipers protect a trade from being sandwiched and how a tip can buy priority that a plain priority fee cannot. The catch is that a bundle is all-or-nothing, and the block engine silently drops most failed attempts.",
    short: [
      { b: "A bundle is atomic.", t: "If any transaction in the bundle reverts or fails its conditions, the whole bundle is dropped and none of the transactions land; this is a feature, not an error." },
      { b: "The tip has to be worth it.", t: "The tip paid to one of Jito's tip accounts is the incentive for the block engine and validator to include the bundle; too low a tip against the current landing rate gets it dropped." },
      { b: "The leader has to be Jito-enabled.", t: "Only slots whose leader runs Jal Network's client will consider bundles; a bundle sent for the wrong slot waits, expires with its blockhash, or is dropped." }
    ],
    blocks: [
      {
        h: "How a bundle gets from your client to a block",
        p: [
          "You sign transactions and add a transfer of a tip to one of Jito's tip accounts as the last instruction or last transaction. The client sends the bundle to a block engine with the current slot information. The engine simulates it, holds it, and forwards it to the validator for a Jito-enabled slot when the tip is high enough compared with other bundles for that slot. If the bundle is accepted and included, all transactions land in order in one block.",
          "If the bundle is not included, the transactions never touched the chain's state except for the bundle that did land. Some bundles are dropped at simulation (a revert, an expired blockhash, a sanitisation error); others wait in the queue and are simply not selected this slot. That is why a dropped Jito bundle is not a partially filled trade."
        ],
        code: {
          lines: [
            "// send a bundle with a tip transfer instruction (solana-web3.js)",
            "const tipAccount = new PublicKey(tipAccounts[Math.floor(Math.random() * tipAccounts.length)]);",
            "const tipIx = SystemProgram.transfer({",
            "  fromPubkey: payer.publicKey,",
            "  toPubkey: tipAccount,",
            "  lamports: tipLamports, // e.g. 1_000_000 lamports = 0.001 SOL",
            "});",
            "const tx = new Transaction().add(...ixs, tipIx);",
            "tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;",
            "",
            "const bundle = await blockEngine.sendBundle([tx], { encoding: 'base64' });",
            "// status: getBundleStatuses / getInflightBundleStatuses",
            "",
            "// a retry uses a fresh blockhash and a higher tip; the first bundle",
            "// either landed once or never changed state"
          ]
        }
      },
      {
        h: "Reasons a Jito bundle is dropped",
        table: {
          head: ["Why it dropped", "How to tell", "What to change"],
          rows: [
            ["Tip too low", "Bundle accepted but never included; landing rate around the current tip is low", "Raise the tip, or use a dynamic tip based on simulated profit"],
            ["Leader is not Jito-enabled", "Bundle sent for a slot whose validator does not run Jito", "Send near the end of the slot for the next Jito leader; check leader schedule"],
            ["Transaction reverted in simulation", "Bundle simulation error / status failed", "Fix the transaction's slippage, account or price condition"],
            ["Blockhash expired", "Bundle waited past 150 slots", "Rebuild with a fresh blockhash and resend"],
            ["Revert/state conflict", "Another transaction took the opportunity first", "Re-quote and rebuild; the opportunity is gone"],
            ["Size or encoding rejected", "sendBundle returns an error immediately", "Up to five transactions, each under the packet limit, base64 encoded"]
          ]
        }
      },
      {
        h: "Checking whether it landed and retrying",
        p: [
          "Jito's status APIs distinguish a bundle that is still in flight from one that landed or failed. <code>getInflightBundleStatuses</code> returns <code>Invalid</code>, <code>Pending</code>, <code>Failed</code> or <code>Landed</code>; <code>getBundleStatuses</code> returns the same with the transactions' signatures and confirmation level once it has landed. A <code>Failed</code> status means the bundle was simulated, did not land and will not; a <code>Pending</code> bundle is still waiting for a slot and can land if a Jito leader picks it.",
          "When you retry, use the same transactions only if they are idempotent or if the first bundle is confirmed failed — otherwise you could double-execute a trade. A new blockhash and a higher tip are normal on a retry; resending the exact same bundle after it was dropped usually produces the same drop. For a plain transfer or a swap that is not exploitable, a normal transaction with a priority fee is often simpler than a bundle."
        ],
        ul: [
          "<b>Tip in SOL</b> to a Jito tip account; there is no Jito token tip.",
          "<b>Keep the bundle small.</b> Five transactions is the maximum and fewer leaves more room for tip and compute.",
          "<b>Do not confuse priority fee with tip.</b> The priority fee pays the validator for compute; the tip is the extra bid for inclusion in a Jito block."
        ]
      }
    ],
    faq: [
      { q: "What does it mean when a Jito bundle is dropped?", a: "It was not included in a block. Either it failed simulation, its tip was too low for the slot, the leader was not Jito-enabled or its blockhash expired. No transaction in the bundle landed, so the chain state is unchanged." },
      { q: "How do I check if my Jito bundle landed?", a: "Call Jito's getBundleStatuses or getInflightBundleStatuses with the bundle ID. Landed means the transactions are confirmed; Failed means it will not land; Pending means it is still waiting for a Jito validator to include it." },
      { q: "Why was my Jito bundle accepted but never landed?", a: "Usually the tip was too low compared with other bundles for that slot, or the slot's leader was not a Jito validator. Raising the tip and sending close to a Jito leader's slot improves the odds; waiting bundles also expire with their blockhash." },
      { q: "Is it safe to resend the same bundle after it was dropped?", a: "Only after you confirm it did not land. If the bundle is still Pending it could land later and execute twice. Check the status and the transaction signatures before rebuilding and resending." }
    ],
    links: [
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Solana Jito MEV protection guide", d: "How bundles and tips protect a trade from sandwiching and when they are worth using." },
      { h: "/qa/solana-jito-tip-not-landed.html", t: "Jito tip not landed", d: "Why a tip transfer alone does not guarantee inclusion and what to check." },
      { h: "/qa/solana-priority-fee-too-low.html", t: "Priority fee too low", d: "The plain-transaction version of not getting into the next block." },
      { h: "/glossary/jito-bundle.html", t: "Jito bundle, defined", d: "Atomic transaction groups, tips and the block engine in one place." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-blinks-twitter-x-extension-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Blinks",
    question: "Why isn't my Solana Blink showing on X, and how do I make an Action unfurl?",
    shortQ: "X only turns an Action URL into a Blink card when the endpoint answers the Action protocol correctly, the domain is registered in Dialect's Blinks registry, and the viewer's wallet or browser extension renders Actions",
    title: "Solana Blinks Not Showing on X: Action Unfurl Checklist | AutoCat",
    desc: "An X post shows a Blink card only when the Action URL answers, the domain is in Dialect's Blinks registry, and the viewer's client renders Actions. Without that it stays a plain link.",
    keywords: "solana blink not showing on x, blinks not unfurling, solana action url, dial.to register blink, blinks extension x, actions.json solana, solana-action header, blink inspector",
    lede: "A Solana Action is an HTTPS endpoint that describes a transaction and returns it to be signed; a Blink is the client-side rendering of that endpoint as a button card. X can display Blinks, but only for endpoints it can verify and only to viewers whose wallet or extension knows what a Blink is. If either side is missing, the post just shows a URL.",
    short: [
      { b: "The endpoint must speak the protocol.", t: "GET returns ActionGetResponse JSON with an absolute icon, title, description and links; OPTIONS returns CORS headers; POST returns a transaction. It must be HTTPS and include the Action headers." },
      { b: "The domain must be registered.", t: "X shows the card for Actions in Dialect's Blinks registry. Register the domain at dial.to; review is manual, and until it passes a shared link should use dial.to's preview URL." },
      { b: "The viewer must render Blinks.", t: "The viewer needs a Blink-aware wallet or the browser extension that unfurls Actions on X; without it, the same URL renders as a normal link." }
    ],
    blocks: [
      {
        h: "What an Action endpoint has to return",
        p: [
          "The minimal Blink is an <code>actions.json</code> at the domain root that maps a URL path to the Action endpoint, plus the endpoint itself. The endpoint's GET response carries <code>title</code>, <code>icon</code> (an absolute URL), <code>description</code> and either <code>label</code> or <code>links.actions</code> with parameters. Every response includes <code>Access-Control-Allow-Origin: *</code>, <code>X-Action-Version</code> and <code>X-Blockchain-Ids</code>, and an OPTIONS handler that echoes the CORS and content headers.",
          "The POST response returns a base64-encoded transaction for the wallet to sign. A page that returns HTML at the Action URL, or JSON without the CORS headers, passes in a browser tab but fails in every Blink client. Test the GET with curl and look at the headers before blaming X."
        ],
        code: {
          lines: [
            "// GET /api/actions/vote  — minimal ActionGetResponse (Next.js route)",
            "const headers = {",
            "  'Access-Control-Allow-Origin': '*',",
            "  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',",
            "  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Content-Encoding, Accept-Encoding',",
            "  'Content-Type': 'application/json',",
            "  'X-Action-Version': '2.1.3',",
            "  'X-Blockchain-Ids': 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1',",
            "};",
            "return Response.json({",
            "  title: 'Vote on the proposal',",
            "  icon: 'https://example.com/icon.png',   // absolute URL required",
            "  description: 'One tap, one vote',",
            "  label: 'Vote Yes',",
            "}, { headers });",
            "",
            "// and at the domain root:  /.well-known/actions.json  or  /actions.json",
            "// maps page paths to the Action endpoint for the site itself"
          ]
        }
      },
      {
        h: "Why the Blink is missing on X",
        table: {
          head: ["Check", "What fails", "Fix"],
          rows: [
            ["Endpoint URL", "Post links the website page, not the Action endpoint", "Post the Action URL itself: https://yourdomain/api/actions/..."],
            ["Dialect registry", "Domain not registered or review not passed", "Submit the domain at dial.to; use the dial.to preview link until approved"],
            ["CORS and headers", "GET works in a tab but no client can fetch it", "Return Access-Control-Allow-Origin plus X-Action-Version and X-Blockchain-Ids"],
            ["actions.json", "The site URL does not map to an Action", "Put actions.json at the domain root with rules for the paths you post"],
            ["Viewer client", "Viewer has no Blink-aware wallet or extension", "Install the Blinks extension or open the link in a wallet; the card is client-side"],
            ["Chain mismatch", "Action targets a different cluster than the wallet", "Match X-Blockchain-Ids to the cluster the wallet is using"]
          ]
        }
      },
      {
        h: "Testing before you post",
        p: [
          "Paste the Action URL into Dialect's Blinks Inspector or open <code>https://dial.to/?action=solana-action:&lt;encoded Action URL&gt;</code>. dial.to renders unregistered Actions with a warning, so you can sign with a wallet and see the transaction before the domain is approved. If that page fails, X will fail too.",
          "After registration, test from a real X post with an account that has a Blink-enabled wallet or the browser extension. Remember that Blinks are rendered by the client, so two accounts viewing the same post can see different things — one a card, one a plain link. That is not a bug in your endpoint; it is the viewer's client."
        ],
        ul: [
          "<b>One endpoint per action.</b> Keep the URL stable; changing it after registration means the registry entry no longer matches.",
          "<b>Use HTTPS.</b> Action endpoints on plain HTTP or localhost only work through dial.to's test view.",
          "<b>Check the icon.</b> The icon must be an absolute https URL; a relative path leaves the card without an image."
        ]
      }
    ],
    faq: [
      { q: "Why does my Blink show on dial.to but not on X?", a: "X only renders Blinks for Actions whose domain is in Dialect's Blinks registry and whose endpoint answers the Action protocol with CORS headers. If registration has not passed, X shows the post as a plain link; dial.to renders unregistered Actions with a warning." },
      { q: "How do I register my domain for Blinks on X?", a: "Submit the domain and its Action URL through Dialect's registration process. Review is manual; until it passes, share the https://dial.to/?action=solana-action:<your Action URL> link instead." },
      { q: "What headers must a Solana Action return?", a: "At minimum Access-Control-Allow-Origin, X-Action-Version and X-Blockchain-Ids on every response, plus a JSON body for GET and a base64 transaction for POST. An OPTIONS handler must return the CORS headers too." },
      { q: "Do all X users see Blink cards?", a: "No. A Blink is rendered by the viewer's client — a Blink-aware wallet or the browser extension — so only viewers whose client supports Actions see the card; everyone else sees a link." }
    ],
    links: [
      { h: "/qa/solana-dialect-blinks-action-failed.html", t: "Solana Blinks action failed", d: "Why an Action that renders still fails when the transaction is posted." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "Check an Action's GET response and headers from the terminal in one line." },
      { h: "/qa/solana-phantom-mobile-inapp-browser-connect.html", t: "Phantom mobile dApp connect", d: "Where mobile wallet clients render an Action link and why the browser matters." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-spl-token-metadata-update-authority",
    group: "solana",
    date: "2026-12-20",
    tag: "SPL · Token metadata",
    question: "Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?",
    shortQ: "A token's name, symbol, logo URI and mutable flag live in its Metaplex Token Metadata account, and the update authority named there can change them while the account is mutable; the mint authority and freeze authority are separate powers",
    title: "SPL Token Metadata Update Authority: Check and Revoke | AutoCat",
    desc: "A token's name, symbol and logo live in its Metaplex metadata account, and whoever its update authority is can change them while mutable. Check that address before trusting the name or logo.",
    keywords: "solana token metadata update authority, metaplex update authority, spl token name change, token metadata immutable, update metadata account v2, solana token logo change, metadata account pda, token update authority revoke",
    lede: "On Solana a token mint says nothing about a name or a picture. Those live in a separate Metaplex Token Metadata account addressed by the mint, which records the name, symbol, URI, creators, is-mutable flag and an <b>update authority</b>. Reading that one field tells you whether the token you are looking at can be renamed or re-logoed tomorrow.",
    short: [
      { b: "Three different authorities.", t: "The mint authority can mint new supply, the freeze authority can freeze token accounts, and the metadata update authority can change the name, symbol and URI; they can be the same wallet or three different ones." },
      { b: "Mutable means editable.", t: "While the metadata account is mutable, the update authority can point the URI at a new logo or rename the token; once it is made immutable, no one can change it." },
      { b: "Check the authority, not the logo.", t: "A token's name and image are just the content of its metadata account. Before trusting them, read the metadata account and see who the update authority is." }
    ],
    blocks: [
      {
        h: "Reading the metadata account",
        p: [
          "The metadata PDA is derived from the Metaplex Token Metadata program and the mint. Its fields include <code>updateAuthority</code>, <code>mint</code>, <code>data { name, symbol, uri, sellerFeeBasisPoints, creators }</code>, <code>primarySaleHappened</code>, <code>isMutable</code> and the edition nonce. The URI usually points at a JSON file holding the image and description, so changing the URI swaps the picture without touching a single token.",
          "The Metaplex SDK's <code>fetchMetadataFromSeeds</code> reads it directly, and a DAS API returns the same data as JSON. Reading <code>getAccountInfo</code> on the mint only gives you supply and decimals — not the name — which is why a token can look different in two explorers that index different sources."
        ],
        code: {
          lines: [
            "import { fetchMetadataFromSeeds } from '@metaplex-foundation/mpl-token-metadata';",
            "import { publicKey } from '@metaplex-foundation/umi';",
            "",
            "const md = await fetchMetadataFromSeeds(umi, { mint: publicKey(mint) });",
            "console.log({",
            "  updateAuthority: md.updateAuthority.toString(),",
            "  isMutable: md.isMutable,",
            "  name: md.name,",
            "  symbol: md.symbol,",
            "  uri: md.uri,          // JSON file with the image / description",
            "});",
            "",
            "// updateAuthority = the wallet or PDA that can change any of the above",
            "// isMutable = false  -> the metadata can no longer be updated",
            "// mint authority / freeze authority are read from the mint account, not here"
          ]
        }
      },
      {
        h: "Who can do what to a token",
        table: {
          head: ["Authority", "Stored in", "What it can do"],
          rows: [
            ["Mint authority", "The mint account", "Mint more supply; revoking it by setting to none ends minting"],
            ["Freeze authority", "The mint account", "Freeze / thaw token accounts, stopping transfers for holders"],
            ["Metadata update authority", "The Metaplex metadata account", "Change name, symbol, URI (logo) and creators while mutable"],
            ["Token-2022 extensions", "The mint account", "Permanent delegate, transfer fee, transfer hook and other extra powers"],
            ["Creator verification", "The metadata account", "Mark a creator as verified; creator royalties are a separate field"]
          ]
        }
      },
      {
        h: "Making metadata immutable or handing over the authority",
        p: [
          "The update authority can transfer the authority to another wallet with <code>UpdateMetadataAccountV2</code>, or set <code>newUpdateAuthority</code> to null and <code>isMutable</code> to false in the same instruction, after which the name, symbol and URI are fixed. That is the on-chain meaning of 'immutable metadata'. Revoking the mint authority and the freeze authority is a separate step on the mint account and does not lock metadata by itself.",
          "Many launchpads keep the update authority in a program PDA during the bonding curve and revoke it around migration; others keep it in a team wallet indefinitely. Neither is automatically a scam — a mutable token can be legitimate — but a token that looks like a well-known asset while its metadata account is mutable by an unknown wallet can be renamed or re-imaged at any time."
        ],
        ul: [
          "<b>Compare the update authority with the team's disclosed wallet.</b> An unknown authority with isMutable = true is a risk, not a verdict.",
          "<b>Do not trust the logo alone.</b> Copy the mint from a source you trust, then read the metadata account for that mint.",
          "<b>Revoking mint authority does not lock metadata.</b> Check both accounts if you need the token to be fixed."
        ]
      }
    ],
    faq: [
      { q: "What is the metadata update authority of an SPL token?", a: "The address recorded in the token's Metaplex Token Metadata account that can change its name, symbol, URI and creators while the account is mutable. It is a separate authority from the mint authority and the freeze authority." },
      { q: "How do I check who can change a Solana token's name or logo?", a: "Read the token's Metaplex metadata account (fetchMetadataFromSeeds or a DAS API) and look at updateAuthority and isMutable. If isMutable is true, that authority can still change the name, symbol and image URI." },
      { q: "Can a token's metadata be made immutable?", a: "Yes. The update authority signs an UpdateMetadataAccountV2 instruction that sets isMutable to false and can set the update authority to none. After that, no one can change the name, symbol or URI." },
      { q: "Does revoking the mint authority also freeze the metadata?", a: "No. Revoking the mint authority only stops new supply from being minted. The metadata stays editable until the update authority is removed and the account is made immutable." }
    ],
    links: [
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "The field that controls a token's name, symbol and image, in plain language." },
      { h: "/glossary/mint-authority.html", t: "Mint authority, defined", d: "The separate authority that can create more supply." },
      { h: "/qa/solana-token-metadata-missing-phantom-metaplex.html", t: "Token metadata missing in Phantom", d: "What happens when a token has no working metadata account at all." },
      { h: "/qa/solana-token-freeze-authority-warning.html", t: "Token freeze authority warning", d: "Why a live freeze authority is a separate risk from mutable metadata." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "solana-sns-bonfida-domain-resolver-expired",
    group: "solana",
    date: "2026-12-20",
    tag: "SNS · Bonfida",
    question: "Why does my .sol domain not resolve, and how do I renew an expired Bonfida SNS domain?",
    shortQ: "A .sol name resolves only while its Bonfida SNS name account has not expired and its resolver record points at your wallet; an expired domain stops resolving, enters a grace period and can be re-registered once that ends",
    title: "SNS .sol Domain Not Resolving or Expired: Renewal | AutoCat",
    desc: "A .sol name resolves only while its SNS name account is unexpired and its resolver record points at your wallet. An expired domain stops resolving and can be re-registered after the grace period.",
    keywords: "solana sns domain expired, bonfida .sol not resolving, sns domain renew, sol name service resolver, bonfida name account, .sol domain grace period, solana domain not found, sns getDomainOwner",
    lede: "Bonfida's Solana Name Service maps a human name such as <code>alice.sol</code> to a wallet through a name account owned by the SNS program and a resolver record that points at the address. The name is registered for a term (one year by default), and both the expiry date and the resolver have to be in order for a wallet or exchange to resolve it.",
    short: [
      { b: "Expiry stops resolution.", t: "A .sol name is registered for a fixed term. When the term ends and is not renewed, the name stops resolving and no wallet or exchange will send to it." },
      { b: "A missing resolver points nowhere.", t: "The name account can exist and be unexpired while its resolver record is empty or points to an old address; the lookup then returns nothing or the wrong wallet." },
      { b: "Renew on the SNS app before expiry.", t: "Connect the owning wallet at the SNS app and extend the name's term; the same wallet that owns the name account is the one that can pay to extend it." }
    ],
    blocks: [
      {
        h: "How .sol resolution works",
        p: [
          "SNS derives a name account PDA from the name string and the Bonfida program. The account records the owner, the name's expiry and a resolver, and the registry keeps the list of names. A wallet resolving <code>alice.sol</code> looks up that account, checks the expiry, reads the resolver record (which itself holds the address records such as SOL, BTC, ETH), and returns the address for the record type requested.",
          "That is why two different failures look the same in a wallet: an expired name account and an existing name whose resolver record was never set both return 'not found' or a blank address. You can read the account directly with the SNS SDK to see which one it is."
        ],
        code: {
          lines: [
            "import { Connection, PublicKey } from '@solana/web3.js';",
            "import { getDomainOwner, getDomainKey, NameRegistryState } from '@bonfida/spl-name-service';",
            "",
            "const domain = 'alice';",
            "// registry account for alice.sol",
            "const { pubkey } = await getDomainKey(domain + '.sol');",
            "const owner = await getDomainOwner(connection, domain, { readOnly: true });",
            "// owner = the wallet that controls the name",
            "",
            "// resolve the SOL record (a special sub-record)",
            "// if this returns null, the resolver or the SOL record is not set",
            "const solRecord = await resolve(connection, domain + '.sol');",
            "// an expired name account no longer resolves even if the account still exists"
          ]
        }
      },
      {
        h: "Expired, resolver missing or wrong record",
        table: {
          head: ["What a wallet says", "What is actually wrong", "Fix"],
          rows: [
            ["'Could not find owner' / not found", "Name account expired or the name is misspelled", "Check the exact .sol spelling and the expiry on the SNS app"],
            ["Resolves to an old address", "Resolver record points at a wallet you no longer use", "Update the resolver record to the current wallet from the SNS app"],
            ["Resolves in one wallet, not another", "The client caches or does not read the SOL record", "Refresh; verify the SOL record is set, not only the name account"],
            ["Cannot renew", "Connected wallet is not the name owner", "Switch to the wallet that owns the name account"],
            ["Grace period ended and name is gone", "Anyone could register it after expiry plus grace", "Re-register the name if still available; old records do not carry over"]
          ]
        }
      },
      {
        h: "Renewing and keeping a .sol name",
        p: [
          "Open the SNS app with the wallet that owns the name, find the domain in your names list and extend the registration. The renewal is a Solana transaction paid in SOL; the term is added to the existing expiry. If the name is already past expiry, SNS keeps a grace period during which the original owner can still renew before the name is released back to the registry.",
          "After the grace period ends anyone can register the name, and if they do your old resolver records do not follow. A name that resolved until last month and suddenly does not is usually an expiry, not a network problem. Exchanges that support .sol deposits check the same account; a name that is not resolving on SNS will not resolve there either."
        ],
        ul: [
          "<b>Renew before the date</b> rather than after; a lapsed name is a public invitation.",
          "<b>Keep the owner wallet safe.</b> The name is only as secure as the key that owns the name account.",
          "<b>Set the SOL record.</b> Owning the name account is not enough; the resolver record is what a wallet reads."
        ]
      }
    ],
    faq: [
      { q: "Why is my .sol domain not resolving?", a: "Either the Bonfida SNS name account has expired, or its resolver record does not point at a wallet address. Read the name account and the SOL record with the SNS SDK, or check the domain on the SNS app, to see which." },
      { q: "How do I renew an expired .sol domain?", a: "Connect the wallet that owns the name on the SNS app and extend the registration before the grace period ends. After the grace period the name is released and anyone can register it." },
      { q: "Can I use my .sol domain to receive crypto from an exchange?", a: "Only if the exchange resolves SNS names and the name is unexpired with a valid SOL record. An expired name or a missing record returns no address, so the exchange will refuse the withdrawal." },
      { q: "What happens if I do not renew my .sol name in the grace period?", a: "The name account is released back to the registry and anyone can register the same name. Your old resolver records do not carry over to the new owner." }
    ],
    links: [
      { h: "/qa/solana-alldomains-sol-domain-renew.html", t: "AllDomains .sol PLUS renewal", d: "How the other .sol registration system handles upgrades, renewal fees and its 50-day grace period." },
      { h: "/glossary/vanity-address.html", t: "Vanity address, defined", d: "Why a human-readable name still resolves to an ordinary base58 address." },
      { h: "/dev/base58.html", t: "Base58 ⇄ Hex ⇄ Bytes", d: "Turn the address a domain resolves to into hex and back." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "solana-alldomains-sol-domain-renew",
    group: "solana",
    date: "2026-12-20",
    tag: "AllDomains · .sol PLUS",
    question: "How do I renew an AllDomains .sol PLUS domain, and why can I not renew it for free?",
    shortQ: "AllDomains turns a .sol domain into a renewable .sol PLUS name: the wallet that upgraded it renews for free every year before expiry, later owners pay a yearly fee by name length, and a 50-day grace period follows expiry",
    title: "AllDomains .sol PLUS Renewal: Free for Upgrader, Grace | AutoCat",
    desc: "An AllDomains .sol PLUS name renews each year: the wallet that upgraded it renews free, later owners pay by length, and a 50-day grace period follows expiry before the name is released.",
    keywords: "alldomains sol plus renew, alldomains .sol renewal fee, sol plus domain grace period 50 days, alldomains upgrade .sol, sol domain renewal cost, alldomains dashboard renew, alldomains expiration",
    lede: "AllDomains offers a different way to hold a <code>.sol</code> name: upgrade an existing Bonfida .sol domain into a <b>.sol PLUS</b> domain. The name stays the same, but the ownership moves to AllDomains' contract and the name becomes a renewable asset with royalties, a yearly renewal requirement and its own rules about who pays.",
    short: [
      { b: "Upgrading is permanent.", t: "Upgrading a .sol domain to .sol PLUS transfers ownership to AllDomains' smart contract and gives you the .sol PLUS version of the same name; the process is irreversible." },
      { b: "The upgrader renews for free.", t: "The wallet that performed the upgrade can renew its .sol PLUS domain for free every year as long as it renews before the expiration date; a later owner pays the yearly fee." },
      { b: "There is a 50-day grace period.", t: "After expiration the owner has 50 days to renew before the name returns to AllDomains and becomes available for resale; reminders go out by Dialect, email and Telegram." }
    ],
    blocks: [
      {
        h: "What .sol PLUS changes about a .sol name",
        p: [
          "A standard <code>.sol</code> name on Bonfida SNS is owned by your wallet directly. Upgrading it through AllDomains moves ownership of the name into AllDomains' smart contract and gives you the <code>.sol PLUS</code> asset that keeps the identical name. In return the domain becomes renewable year by year, earns a share of royalties from future sales and renewals, and is protected against dormancy and squatting by the renewal rules.",
          "Because the ownership transfer is permanent, treat the upgrade as a decision, not a setting. You cannot undo it back to a plain .sol domain. Once upgraded, renewals are handled through the AllDomains dashboard and the name's expiry is managed there rather than on Bonfida."
        ],
        table: {
          head: ["Holder", "Renewal cost per year"],
          rows: [
            ["The wallet that upgraded the .sol domain", "Free, must renew before the expiration date each year"],
            ["1-character name", "$375"],
            ["2-character name", "$350"],
            ["3-character name", "$320"],
            ["4-character name", "$80"],
            ["5 or more characters", "$10"]
          ]
        }
      },
      {
        h: "Renewing and the expiry clock",
        p: [
          "Open the AllDomains dashboard with the wallet that owns the .sol PLUS name, find the domain and use Extend / Renew to add a year. The renewal has to happen before the expiration date shown on the domain; after that the 50-day grace period begins, during which the original owner can still renew. AllDomains sends reminders through Dialect, email and Telegram if notifications are enabled.",
          "When the grace period ends the name is returned to AllDomains and can be resold. A name that stops resolving after its anniversary is usually past due rather than broken; check the dashboard before assuming a resolver problem. If you bought the name from someone else rather than upgrading it yourself, the free renewal belongs to the original upgrader, so a transfer changes that privilege to the paid table."
        ],
        code: {
          lines: [
            "AllDomains dashboard (alldomains.id)",
            "  Profile → your domains",
            "    → select the .sol PLUS name",
            "       → Extend / Renew",
            "       → choose the period (1 year)",
            "       → sign the Solana transaction",
            "",
            "Timeline:",
            "  before expiry   -> renew (upgrader: free, later owner: fee by length)",
            "  day 0 expired   -> 50-day grace period (owner can still renew)",
            "  day 50+         -> name returned to AllDomains, available for resale"
          ]
        }
      },
      {
        h: "Why the renew button or the free renewal is not available",
        table: {
          head: ["What you see", "Cause", "Fix"],
          rows: [
            ["Renew asks for a fee although you upgraded it", "The connected wallet is not the original upgrader address", "Switch to the wallet that performed the upgrade, or pay the length-based fee"],
            ["Domain not listed in the dashboard", "It belongs to another wallet, or it is a plain .sol not yet upgraded", "Connect the owner wallet; upgrade it to .sol PLUS to manage renewal"],
            ["No renew option", "The dashboard is on the wrong network or wallet", "Use Solana mainnet and the owner wallet, then refresh"],
            ["Expiry date passed and name is gone", "The 50-day grace period already ended", "The name was released; it can only be bought back if relisted"],
            ["Notifications did not arrive", "Dialect / email / Telegram reminder not enabled", "Enable notifications in the dashboard; set a calendar reminder a month before expiry"]
          ]
        }
      }
    ],
    faq: [
      { q: "Is renewing an AllDomains .sol PLUS domain free?", a: "For the wallet that upgraded the original .sol domain, yes: it can renew free every year as long as it renews before the expiration date. Anyone who bought the .sol PLUS later pays the yearly fee based on name length." },
      { q: "How long is the grace period on an AllDomains .sol name?", a: "50 days after expiration, during which you retain ownership and can renew. After the grace period the name is returned to AllDomains and becomes available for resale." },
      { q: "What does upgrading a .sol domain to .sol PLUS do?", a: "It keeps the same .sol name but moves ownership to AllDomains' smart contract and makes the name renewable, with royalty sharing and renewal-based protection against dormancy. The upgrade is permanent and cannot be reversed." },
      { q: "How much does a .sol PLUS renewal cost if I did not upgrade it myself?", a: "The yearly fee depends on the name length: $10 for five or more characters, $80 for four, $320 for three, $350 for two and $375 for one character." }
    ],
    links: [
      { h: "/qa/solana-sns-bonfida-domain-resolver-expired.html", t: "SNS .sol expired or not resolving", d: "How a plain Bonfida .sol name is registered, expires and resolves." },
      { h: "/glossary/vanity-address.html", t: "Vanity address, defined", d: "What a readable name like .sol actually maps to on chain." },
      { h: "/dev/base58.html", t: "Base58 ⇄ Hex ⇄ Bytes", d: "Convert the address a name resolves to between base58, hex and bytes." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "solana-solana-cli-airdrop-rate-limit",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana CLI · Devnet",
    question: "Why does solana airdrop fail with a rate limit on devnet, and how do I get test SOL?",
    shortQ: "The devnet faucet behind solana airdrop limits requests per IP and per amount, so repeated calls return 429 or a rate-limit error; ask for small amounts with pauses, use a web faucet, or run solana-test-validator locally where you own the faucet",
    title: "solana airdrop Rate Limit on Devnet: How to Get Test SOL | AutoCat",
    desc: "The devnet faucet behind solana airdrop limits requests by IP and amount, returning 429 or a rate-limit error. Ask for 1 SOL at a time and wait, use a web faucet, or run solana-test-validator locally.",
    keywords: "solana airdrop rate limit, solana devnet airdrop failed 429, solana airdrop too many requests, solana-test-validator airdrop, solana cli devnet sol faucet, solana airdrop not working, devnet faucet limit",
    lede: "Devnet SOL has no market value, which is exactly why the faucet is guarded. <code>solana airdrop</code> asks a public faucet service for lamports on devnet or testnet, and that service throttles by IP address and requested amount. When the throttle bites, the command returns a 429 or a rate-limit message instead of test SOL — and nothing is wrong with your wallet.",
    short: [
      { b: "The faucet is shared.", t: "Devnet airdrops come from a public faucet shared by every developer, so it caps how much one IP can request over a time window." },
      { b: "Ask for small amounts.", t: "Requests for 1 SOL or less succeed more often than 5 or 100 SOL; a large request can be rejected outright or trigger a longer cooldown." },
      { b: "Run your own validator for unlimited SOL.", t: "solana-test-validator starts a local cluster whose faucet airdrops any amount to your local wallet; it is the reliable way to test." }
    ],
    blocks: [
      {
        h: "What the command is doing",
        p: [
          "The CLI sends a <code>requestAirdrop</code> JSON-RPC call to whatever <code>--url</code> (or the configured cluster) points at. On mainnet there is no airdrop endpoint, so it fails. On devnet and testnet the public RPC forwards to a faucet that tracks the requesting IP; the cluster's own logs show the request and the throttle. A 410 Gone means the old public faucet path is closed, and a 429 means the rate limit is active.",
          "The amount is in SOL (not lamports) and the CLI adds no delay between calls. A script that loops <code>solana airdrop 1</code> until it succeeds will keep hitting the same window and can make the cooldown longer."
        ],
        code: {
          lines: [
            "# one small request at a time, with a pause between attempts",
            "solana airdrop 1 --url devnet",
            "sleep 60",
            "solana airdrop 1 --url devnet",
            "solana balance --url devnet",
            "",
            "# local cluster: you control the faucet",
            "solana-test-validator --reset --quiet &",
            "solana config set --url http://127.0.0.1:8899",
            "solana airdrop 100            # no rate limit: it is your validator",
            "solana config set --url devnet  # switch back when finished",
            "",
            "# check the RPC directly with curl",
            "curl -s -X POST https://api.devnet.solana.com -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"requestAirdrop\",\"params\":[\"<PUBKEY>\",1000000000]}'"
          ]
        }
      },
      {
        h: "Ways to get devnet SOL when the CLI is throttled",
        table: {
          head: ["Method", "Limit", "When to use"],
          rows: [
            ["solana airdrop 1 with pauses", "Per-IP window; small amounts", "Quick small top-ups when the window is clear"],
            ["Public web faucet (faucet.solana.com)", "Similar IP throttle, captcha", "When the CLI is refused but a browser session works"],
            ["solana-test-validator --reset", "None — your own faucet", "Any test that needs lots of SOL or a clean chain"],
            ["Transfer from a colleague / another devnet wallet", "None", "One-time donation of test SOL"],
            ["Anchor's local validator / Surfpool", "None — local", "Anchor programs and integration tests"],
            ["Mainnet", "No airdrop exists", "Never — mainnet SOL must be bought or earned"]
          ]
        }
      },
      {
        h: "Why it still fails after waiting",
        p: [
          "If a 429 persists after a minute, check what address you are asking from: a shared office or cloud NAT counts every user behind it against the same IP. A VPN or a CI runner with a fresh IP changes the window, though the faucet's limit is designed to survive that too. Scripts should treat a 429 as a backoff signal with exponential delay, not as a retry immediately.",
          "A local validator is the cleanest answer for program tests. It runs a full ledger on 127.0.0.1, has no throttle, and resets on demand. The only cost is that it is not devnet: programs deployed on devnet need a <code>--bpf-program</code> preload or a deploy to the local cluster, and the state is yours alone."
        ],
        ul: [
          "<b>Do not loop tightly.</b> A tight retry loop keeps the same rate-limit window active.",
          "<b>Request SOL, not lamports.</b> <code>solana airdrop 1</code> asks for 1 SOL; <code>1000000000</code> is only valid in the RPC call.",
          "<b>Check the cluster.</b> <code>solana config get</code> should show devnet before an airdrop; a mainnet URL will always fail."
        ]
      }
    ],
    faq: [
      { q: "Why does solana airdrop say rate limit exceeded?", a: "The devnet or testnet faucet limits requestAirdrop calls per IP address and per amount. The command reached the public faucet and was throttled; wait for the window to clear or request a smaller amount." },
      { q: "How do I get devnet SOL without the airdrop limit?", a: "Run solana-test-validator locally, where you control the faucet and can airdrop any amount, or use a web faucet or transfer test SOL from another devnet wallet. Mainnet has no airdrop." },
      { q: "Why does solana airdrop fail on mainnet?", a: "Mainnet has no faucet endpoint. requestAirdrop is only available on devnet, testnet and local clusters; mainnet SOL has to be bought or transferred in." },
      { q: "How much can I airdrop at once on devnet?", a: "Requests of 1 SOL or less are most likely to pass the faucet's limit. Larger requests can be refused or trigger a longer cooldown, so ask for smaller amounts with pauses between them." }
    ],
    links: [
      { h: "/qa/solana-devnet-airdrop-faucet-410.html", t: "Devnet airdrop faucet HTTP 410", d: "What the closed faucet path's 410 response means and the current ways to get test SOL." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limit backoff", d: "How to back off when a public RPC endpoint, not just the faucet, returns 429." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "Call requestAirdrop and the other JSON-RPC methods from the terminal." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "solana-keypair-json-permission-denied",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana CLI · Keypair",
    question: "Why does the Solana CLI say Permission denied when it reads my keypair JSON?",
    shortQ: "The Solana CLI requires the keypair file to be owned by your user and readable only by you (mode 600), and every directory on the path must be traversable; a root-owned file, a world-readable mode or a Windows/WSL mount produces Permission denied",
    title: "Solana Keypair JSON Permission Denied: chmod 600 Fix | AutoCat",
    desc: "The CLI opens the keypair JSON strictly: a file owned by another user, a mode wider than 600 or an untraversable directory fails with Permission denied. Fix ownership, chmod 600 and set the path.",
    keywords: "solana keypair permission denied, solana cli id.json permission denied, solana-keygen permission denied, chmod 600 solana keypair, solana config keypair path, wsl solana keypair permission, docker solana keypair root",
    lede: "A Solana keypair is a JSON file holding 64 bytes — the 32-byte secret seed followed by the 32-byte public key — and the CLI is deliberately strict about who can read it. <code>Permission denied</code> usually means the operating system refused to open the path for the user running <code>solana</code>, not that the key is wrong.",
    short: [
      { b: "The key file must be mode 600.", t: "solana-keygen and the CLI refuse a keypair file readable by group or others; a file created under another umask or copied from elsewhere often arrives as 644." },
      { b: "The owner must be your user.", t: "A keypair created by root or another UID — common in Docker containers, sudo, or a WSL mount — cannot be read by your normal user and fails with Permission denied." },
      { b: "The whole path must be traversable.", t: "If a parent directory such as ~/.config/solana lacks execute permission for your user, the file is unreachable even when its own mode is 600." }
    ],
    blocks: [
      {
        h: "Finding the path the CLI is actually reading",
        p: [
          "The CLI uses the path in <code>solana config get</code> (or <code>--keypair</code>, or the default <code>~/.config/solana/id.json</code>). Before changing any permissions, print the path and look at the file and every parent directory with <code>ls -ld</code>. A symlink to another disk or a path inside <code>/mnt/c</code> on WSL behaves differently from a plain file in your home directory.",
          "The error message names the path: <code>Error: failed to read keypair file ... Permission denied (os error 13)</code>. If that path is not the one you expected, set it explicitly with <code>solana config set --keypair /path/to/id.json</code> or pass <code>--keypair</code> on the command."
        ],
        code: {
          lines: [
            "solana config get                  # Keypair Path: /home/me/.config/solana/id.json",
            "ls -ld ~/.config ~/.config/solana ~/.config/solana/id.json",
            "# expect:  drwx------  .config/solana",
            "#          -rw-------  id.json",
            "",
            "# fix ownership and mode for the current user",
            "sudo chown -R $USER:$USER ~/.config/solana",
            "chmod 700 ~/.config/solana",
            "chmod 600 ~/.config/solana/id.json",
            "",
            "# if the key lives elsewhere",
            "solana config set --keypair /home/me/keys/id.json",
            "solana address --keypair /home/me/keys/id.json",
            "",
            "# a keypair file is a JSON array of 64 bytes, not a base58 string",
            "head -c 20 ~/.config/solana/id.json   # [ 12, 34, 56, ... ]"
          ]
        }
      },
      {
        h: "Causes of Permission denied on a keypair",
        table: {
          head: ["Where it happens", "What is wrong", "Fix"],
          rows: [
            ["File copied from another machine", "Mode is 644 or owned by the source UID", "chown to your user, chmod 600"],
            ["Docker container", "The container user differs from the mounted file owner, or file written as root", "Run the container with your UID (-u $(id -u):$(id -g)) or chown inside"],
            ["WSL /mnt/c path", "DrvFs permissions or Windows owner", "Move the key to the WSL home (~/.config/solana) with 600, or mount with metadata"],
            ["sudo was used to generate it", "The file is owned by root", "sudo chown $USER ~/.config/solana/id.json, then chmod 600"],
            ["Parent directory is 700 by another user or 000", "Directory not traversable", "chmod 700 the directory and chown it to yourself"],
            ["Keypair is a base58 private key pasted into a .json", "Content is not a JSON byte array; parser throws a different error", "Use solana-keygen recover or a wallet export with the right format"]
          ]
        }
      },
      {
        h: "Docker and WSL specifics",
        p: [
          "A keypair bind-mounted into a Docker container keeps the host UID. If the container runs as root, root may be unable to read a 600 file owned by your host user; if the container runs as its own non-root user, it cannot read a file owned by you. The simplest fix is to pass <code>-u $(id -u):$(id -g)</code> and mount the directory containing the key; the CLI then runs as the same UID that owns the 600 file. Do not chmod the key to 644 to make the container work — that opens the key to every process on the host.",
          "On WSL the <code>/mnt/c</code> drive is often mounted with metadata disabled, which reports both ownership and permissions differently from what the CLI expects. A key stored in the Windows filesystem and read from WSL is better moved into the Linux home directory (<code>~/.config/solana/id.json</code>) where chmod and chown behave normally. If you need the same wallet in Windows and WSL, keep separate copies rather than sharing a 600 file across the boundary."
        ],
        ul: [
          "<b>Never loosen the key to 644.</b> Fix the owner or the directory instead; the CLI checks the file's mode on purpose.",
          "<b>Pass --keypair explicitly</b> in scripts so the wrong default path cannot surprise you.",
          "<b>Back up before chown.</b> The 64-byte JSON array is the key; copy it somewhere safe before moving it."
        ]
      }
    ],
    faq: [
      { q: "Why does Solana CLI say Permission denied for id.json?", a: "The OS refused to open the keypair path for your user. Usual causes are a file owned by root or another UID, a file mode wider than 600 that the CLI rejects, or a parent directory you cannot traverse. Fix ownership, chmod 600 the file and 700 the directory." },
      { q: "What permissions should a Solana keypair file have?", a: "Mode 600, owned by the user that runs the CLI, inside a directory the same user can traverse (mode 700). The CLI is built to reject keys readable by other users." },
      { q: "How do I fix a keypair permission error in Docker?", a: "Run the container as your host user with -u $(id -u):$(id -g) and mount the directory that holds the key, or chown the file inside the container. Do not chmod the key to 644 to make it readable." },
      { q: "Is a Solana keypair JSON the same as a base58 private key?", a: "No. The CLI expects a JSON array of 64 bytes: the 32-byte secret seed followed by the 32-byte public key. A base58 string pasted into a .json file fails to parse, usually with a different error than Permission denied." }
    ],
    links: [
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "Solana keypair JSON is 64 bytes", d: "Why the keypair file holds the 32-byte seed plus the appended public key." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "Linux cheat sheet", d: "chmod, chown and ownership checks for a file you cannot read." },
      { h: "/dev/base58.html", t: "Base58 ⇄ Hex ⇄ Bytes", d: "Turn an address into bytes when you need to check a keypair's public half." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-token-account-frozen-usdc-blacklist",
    group: "solana",
    date: "2026-12-20",
    tag: "SPL Token · Frozen account",
    question: "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
    shortQ: "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses for compliance; a frozen account cannot send, receive or swap that token until the issuer thaws it",
    title: "USDC Token Account Frozen on Solana: Why and What Now | AutoCat",
    desc: "An SPL token account can be frozen by the mint's freeze authority; for USDC on Solana that is Circle. A frozen account cannot send or receive that token until the issuer thaws it.",
    keywords: "usdc frozen solana, token account frozen solana, spl token account frozen, circle blacklist solana, account frozen error 0x11, freeze authority usdc, solana usdc frozen thaw, token account state frozen",
    lede: "Solana's SPL token program has a per-account switch called <b>freeze</b>. The mint's freeze authority can flip a token account to frozen, after which the token program refuses every transfer in or out of that account. For USDC on Solana the freeze authority is Circle, so a frozen USDC account is a compliance action by the issuer rather than a wallet bug or a Solana network failure.",
    short: [
      { b: "Frozen is a per-account state.", t: "The token account itself has a state field that reads frozen; the balance is still there and visible, but the token program rejects transfers from or to it." },
      { b: "Only the freeze authority can thaw.", t: "For USDC the freeze authority on the mint is Circle (and for USDT it is Tether); no wallet, DEX or RPC node can unfreeze an account except the authority's signed thaw instruction." },
      { b: "A new token account is not a workaround.", t: "The associated token account address for a wallet and mint is fixed. Closing and reopening it gives the same address, and the authority can freeze any account holding that mint." }
    ],
    blocks: [
      {
        h: "Reading the frozen state",
        p: [
          "An SPL token account is 165 bytes: mint, owner, amount, delegate, state, is-native, delegated amount, close authority. The <code>state</code> field is 0 for uninitialized, 1 for initialized and 2 for frozen. <code>getAccountInfo</code> with <code>jsonParsed</code> shows it directly as <code>state: 'frozen'</code>; a plain decoded buffer shows byte 108 as 2.",
          "A failed transfer from a frozen account returns the token program's <code>AccountFrozen</code> error, which surfaces as <code>custom program error: 0x11</code> (decimal 17). Wallets sometimes show it as an unexplained simulation failure; the transaction log line names the token program and the error code."
        ],
        code: {
          lines: [
            "// read the token account state with jsonParsed",
            "const info = await connection.getParsedAccountInfo(tokenAccount);",
            "const parsed = info.value.data.parsed.info;",
            "console.log(parsed.state);     // 'initialized' | 'frozen' | 'uninitialized'",
            "console.log(parsed.mint, parsed.owner, parsed.tokenAmount.uiAmount);",
            "",
            "// byte 108 of the 165-byte account: 1 = initialized, 2 = frozen",
            "const raw = info.value.data;",
            "if (Buffer.isBuffer(raw)) console.log('state byte 108 =', raw[108]);",
            "",
            "// a transfer fails with:",
            "//   Error: failed to send transaction: ... custom program error: 0x11",
            "//   SPL Token error: AccountFrozen (17)",
            "",
            "// thaw requires a signed instruction from the mint's freezeAuthority,",
            "// which for USDC on Solana is Circle, not the holder or a DEX"
          ]
        }
      },
      {
        h: "Who can freeze which token",
        table: {
          head: ["Token on Solana", "Who holds the freeze authority", "What a freeze means"],
          rows: [
            ["USDC (Circle)", "Circle", "Compliance freeze; contact Circle support with the account and transaction"],
            ["USDT (Tether)", "Tether", "Issuer-level freeze following Tether's own blacklist policy"],
            ["A memecoin or launch token", "Whoever the deployer named on the mint", "The deployer can freeze holders' accounts at will — a honeypot risk"],
            ["A token with freeze authority revoked", "Nobody", "No account can be frozen; \"freeze authority: null\" on the mint"],
            ["WSOL / wrapped SOL", "None", "Wrapped SOL accounts are never frozen"]
          ]
        }
      },
      {
        h: "What to do if your USDC account is frozen",
        p: [
          "Start by confirming the freeze is on the token account and who the freeze authority is: read the mint account's <code>freezeAuthority</code>. If it is Circle's address for USDC, the only path to a thaw is to contact Circle's support with your wallet address, the USDC account, and the transaction history that explains the funds. Circle freezes addresses for sanctions, stolen funds, law-enforcement requests or flagged flows; a thaw happens when compliance clears it, and not every request is approved.",
          "Your other tokens are not affected: a freeze applies to one token account for one mint. SOL, other SPL tokens and other wallets remain usable. Do not send more USDC into the frozen account, and do not pay anyone who claims they can thaw it — that is a common scam aimed at holders of frozen funds. If the frozen funds came from a counterparty, the sender's transaction history and any police report help the issuer's review."
        ],
        ul: [
          "<b>Do not try to route around it.</b> A new wallet can receive USDC unless it is also frozen, but moving funds to avoid a freeze after being notified can make the situation worse.",
          "<b>Keep evidence.</b> The deposit or withdrawal history for the USDC account is what the issuer's compliance team asks for first.",
          "<b>Beware of 'unfreeze' services.</b> No third party can sign a thaw; anyone asking for a fee or a seed phrase is scamming you."
        ],
        warn: "Only the freeze authority can thaw an account. A wallet, a DEX, an RPC provider or a paid 'recovery' agent cannot, and asking you for the seed phrase is always a theft attempt."
      }
    ],
    faq: [
      { q: "Why is my USDC on Solana frozen?", a: "Circle, the issuer of USDC, holds the mint's freeze authority and can freeze a specific token account for compliance reasons. The balance stays visible, but the token program rejects transfers until Circle thaws the account." },
      { q: "Can I unfreeze my own USDC token account?", a: "No. The thaw instruction has to be signed by the mint's freeze authority, which for USDC on Solana is Circle. Contact-and-review is the only path; a wallet or DEX cannot do it." },
      { q: "Does a frozen USDC account affect my SOL or other tokens?", a: "No. The freeze is set on one token account for the USDC mint. Your SOL and other SPL tokens live in separate accounts and remain usable." },
      { q: "What error does a frozen token account produce?", a: "The SPL token program returns AccountFrozen, which appears in the transaction log as custom program error 0x11 (decimal 17). An RPC simulation fails with the same code." }
    ],
    links: [
      { h: "/glossary/freeze-authority.html", t: "Freeze authority, defined", d: "The mint-level power to freeze a token account and how to check whether it is revoked." },
      { h: "/qa/solana-token-freeze-authority-warning.html", t: "Token freeze authority warning", d: "What a live freeze authority means for a token you are considering buying." },
      { h: "/qa/solana-usdc-usdt-official-mint-address.html", t: "Official USDC and USDT mint addresses", d: "Confirm you are holding the real USDC mint before contacting the issuer." },
      { h: "/glossary/token-account-rent.html", t: "Token account rent, defined", d: "Why a token account holds a small SOL deposit and what closing it returns." }
    ]
  }
];
