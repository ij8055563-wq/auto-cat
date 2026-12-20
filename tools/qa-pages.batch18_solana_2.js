#!/usr/bin/env node
/* =====================================================================
   Batch 18b (2026-12-20): ten more Solana answers — the trading-terminal
   and wallet-tooling edges: Photon priority fees, BullX limit orders,
   DexScreener token info updates, RugCheck top-holder warnings, the
   sol-incinerator NFT scam, Jupiter's rent shortfall, a frozen Phantom
   extension, missing Solflare staking rewards, the Ledger Solana app
   version and pump.fun's "dev sold all" badge. With batch 18a these are
   the twenty Solana pages from 300 to 320.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-photon-sol-priority-fee-setting",
    group: "solana",
    date: "2026-12-20",
    tag: "Photon · Fees",
    question: "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
    shortQ: "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite out of the position, so set the fee against the size of the trade",
    title: "Photon Priority Fee Setting: Stop Overpaying SOL | AutoCat",
    desc: "Photon lets you choose priority-fee presets and a Jito tip for every trade. A high preset or an automatic tip on small buys adds up, so here is how to read and tune both in SOL.",
    keywords: "photon priority fee setting, photon solana fee too high, photon jito tip setting, photon bot priority fee, photon trading fee sol, solana priority fee calculator, photon slippage fee settings, photon swap fee",
    lede: "Photon is a fast Solana trading terminal, and like every sniper tool it lets you pay extra SOL to be included sooner. The fee you set is charged per transaction: a priority fee for the compute units the swap uses, and in many modes a Jito tip for a bundle. On a trade of a fraction of a SOL both can be a large share of the amount you are buying.",
    short: [
      { b: "Priority fee is per compute unit.", t: "A Solana transaction sets a compute-unit limit and a price in micro-lamports per unit; the fee is limit × price ÷ 1,000,000 lamports, on top of the 5,000-lamport base fee per signature." },
      { b: "A Jito tip is a separate SOL transfer.", t: "In protected or fast modes Photon adds a transfer to a Jito tip account; it is paid whether or not the trade is profitable, and it is the same on a 0.1 SOL buy as on a 10 SOL one." },
      { b: "Tune it to the trade size.", t: "A fixed high preset is fine for a large buy and wasteful for a small one; Photon's fee settings let you pick a lower preset or a custom fee for quiet markets." }
    ],
    blocks: [
      {
        h: "Reading the three parts of a Photon fee",
        p: [
          "Every swap Photon sends costs the base fee (5,000 lamports per signature), the priority fee (your compute-unit price times the compute-unit limit), and any Jito tip or Photon's own service fee. The base fee is fixed by the protocol; the other two are set by you in the wallet or the terminal's settings.",
          "The math for the priority fee is the same as for any Solana transaction. A typical swap with a 200,000 CU limit at 50,000 micro-lamports per CU pays 10,000 lamports — 0.00001 SOL. At 5,000,000 micro-lamports the same swap pays 0.001 SOL, which is 10% of a 0.01 SOL buy."
        ],
        code: {
          lines: [
            "// priority fee in lamports = cuLimit * cuPriceMicroLamports / 1e6",
            "const cuLimit = 200_000;",
            "const cuPrice = 50_000; // micro-lamports per CU",
            "const priorityLamports = cuLimit * cuPrice / 1e6; // 10,000",
            "console.log(priorityLamports / 1e9, 'SOL'); // 0.00001 SOL",
            "",
            "// total fee for a simple swap",
            "// base 5,000 lamports + priority 10,000 + Jito tip you set",
            "// tip of 0.001 SOL = 1,000,000 lamports (about 66x the fee)",
            "",
            "// on a 0.01 SOL buy that is a large % of the position;",
            "// on a 5 SOL buy the same tip is negligible"
          ]
        }
      },
      {
        h: "Which setting to change for what symptom",
        table: {
          head: ["What you see", "Likely setting", "What to do"],
          rows: [
            ["Buys land slowly or not at all", "Priority fee or tip too low for the slot", "Raise priority fee one preset, or enable a small Jito tip"],
            ["SOL balance drops faster than trades", "High priority preset plus a tip on every buy", "Use a lower preset for small trades; turn the tip off in calm markets"],
            ["Transaction dropped before landing", "Blockhash expired while waiting", "Raise the fee or tip, don't just resend"],
            ["Fee is a big % of the position", "Trade size too small for the fee", "Trade a larger size or a lower-fee route"],
            ["Everything fails during a launch", "Network congestion, not your fee", "Wait a slot or two; a higher fee won't beat a full block"]
          ]
        }
      },
      {
        h: "Where the fee settings live and what to record",
        p: [
          "In Photon the fee presets (often labelled normal / fast / turbo, or given in SOL) and the Jito tip toggle sit in the terminal's wallet and trading settings. The slippage setting sits beside them but is not a fee — it changes the price the swap will accept, not the SOL it costs.",
          "Before blaming the bot for a shrinking balance, open a recent transaction on Solscan and read the fee and the inner tip transfer. The transaction detail breaks the cost into the base fee, the priority fee and any SOL transfer to the Jito tip account, which tells you exactly which setting to lower."
        ],
        warn: "Paying a higher fee only improves your place in the queue; it cannot make a bad token good or a filled block accept more. Do not raise both priority fee and tip to maximum on every trade in the hope of a fill."
      }
    ],
    faq: [
      { q: "How much does Photon charge per trade?", a: "Photon's own service fee plus the Solana network fee (base fee, priority fee and any Jito tip). The network part is the one you set in the terminal, and it is paid in SOL whether the trade wins or loses." },
      { q: "Is a Jito tip the same as the priority fee?", a: "No. The priority fee is part of the transaction's fee paid to the validator that includes it. A Jito tip is a separate SOL transfer inside a bundle, paid to the bundle's validator, and it is not refunded if the trade loses money." },
      { q: "How do I lower Photon's priority fee?", a: "Choose a lower fee preset or enter a custom compute-unit price in the terminal's trading settings. On a quiet token the lowest preset usually lands in the next block; save the higher presets for launches." }
    ],
    links: [
      { h: "/dev/priority-fee.html", t: "Priority fee & CU calculator", d: "Turn a compute-unit limit and price into a fee in SOL, before you set a preset." },
      { h: "/qa/solana-priority-fee-too-low.html", t: "Priority fee too low", d: "How a low fee shows up as a delayed or dropped swap." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and CU limit explained", d: "Why the fee is charged on the limit, not the compute actually used." },
      { h: "/glossary/jito-tip.html", t: "Jito tip, defined", d: "What a tip is for and when it is worth paying." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-bullx-limit-order-not-triggered",
    group: "solana",
    date: "2026-12-20",
    tag: "BullX · Limit order",
    question: "Why didn't my BullX limit order trigger even though the price hit my target?",
    shortQ: "A BullX limit order triggers on a price the terminal can route, not the last wick on a chart; thin liquidity, a pool migration, the wrong chain or an expired order leaves the order unfilled",
    title: "BullX Limit Order Not Triggered: Why and Fix | AutoCat",
    desc: "BullX limit orders fire when its price source reaches your target and a route can fill it. A wick on one pool, thin liquidity, a migrated token, the wrong chain or expiry explains a miss.",
    keywords: "bullx limit order not triggered, bullx limit order not filled, bullx neo limit order failed, bullx limit order expired, solana limit order not executing, bullx slippage limit order, bullx token migrated order, bullx limit order cancelled",
    lede: "BullX is a multi-chain trading terminal with limit orders that watch the market for you and send a market order when your price is reached. “The price hit my target and nothing happened” has a short list of causes: the price BullX watches is a routable quote rather than a single chart candle, the order had a slippage setting that failed at the trigger, or the token moved to a different pool.",
    short: [
      { b: "It fires on a quotable price.", t: "BullX evaluates the order against the price its router can fill at, not the last trade print; a wick that appears on one chart may never have been fillable at your size." },
      { b: "The trigger still needs a fill.", t: "When the target is reached BullX sends a market swap with your slippage ceiling; if the pool moves past it at that moment, the fill fails and the order can stay waiting or cancel." },
      { b: "Pools and chains change underneath.", t: "A pump.fun migration to Raydium, a new liquidity pool or the wrong chain selected in the terminal can leave a limit order watching an address that no longer trades." }
    ],
    blocks: [
      {
        h: "What a BullX limit order actually watches",
        p: [
          "A limit order is stored off-chain by the terminal. A price service checks the token's market price against your trigger, and when it crosses, the terminal builds a swap through its router. The order has a trigger price, a slippage tolerance, an amount and (for some chains) an expiry. If any of the fill conditions cannot be met, the swap is not sent or reverts.",
          "The price service usually follows the deepest pool and may weight several sources. A single candle that spikes on a shallow pool — or a printed price on a different pair than the one BullX routes through — can show your target on the chart while the routed quote never reaches it."
        ],
        code: {
          lines: [
            "// what a limit order needs to fire:",
            "// 1. watched price >= limit (buy) or <= limit (sell)",
            "// 2. a route exists on the selected chain",
            "// 3. quote price impact + slippage still meets minOut",
            "// 4. the wallet has SOL for the fee and any new token account rent",
            "// 5. the order has not expired or been cancelled",
            "",
            "// the fill itself is a market swap, not a resting order:",
            "// if the pool moves 20% in the trigger slot and slippage is 1%,",
            "// the swap reverts and the order does not fill"
          ]
        }
      },
      {
        h: "The usual reasons an order misses its price",
        table: {
          head: ["Clue", "Cause", "Fix"],
          rows: [
            ["Chart wick touched the line on another pair", "BullX routes through a different pool", "Check the price on BullX's own chart and the pair it trades"],
            ["Price sat at the target for seconds then bounced", "Trigger slot moved past the slippage ceiling", "Give the limit order a slightly wider slippage or split it"],
            ["Token migrated from pump.fun to Raydium", "The old bonding-curve pool stopped trading", "Delete the old order and place one on the new pool"],
            ["Order sits above a recent price with no fill", "Min order size or low liquidity", "Check the minimum and the pool's depth, size down"],
            ["Wrong chain selected", "Order is on Solana but the token is on Base or BSC", "Switch the terminal to the network the token trades on"],
            ["Order shows expired/cancelled", "Expiry passed or trigger failed repeatedly", "Create a fresh order with a new expiry"]
          ]
        }
      },
      {
        h: "Placing a limit order that can actually fill",
        ul: [
          "<b>Confirm the token and the pool.</b> Paste the mint into BullX and check the pool it shows; if the token just migrated, the market address has changed.",
          "<b>Set slippage for the trigger, not the quote.</b> The trigger is evaluated in a live slot; 1% on a fast token will often fail, while 5%–10% on a thin one is realistic.",
          "<b>Keep SOL in the wallet.</b> BullX does not reserve gas when it accepts an order; the swap needs the network fee and about 0.00204 SOL for a new token account.",
          "<b>Check the expiry.</b> A limit order with a short expiry disappears quietly if the price arrives after it has passed.",
          "<b>Watch the order list.</b> BullX shows pending / filled / cancelled; a failed trigger often appears there rather than as a toast."
        ]
      }
    ],
    faq: [
      { q: "Does a BullX limit order guarantee I get my price?", a: "No. When the trigger price is reached BullX sends a market swap with your slippage setting, so the actual fill can be a little better or worse and can fail if the pool moves too far in the trigger slot." },
      { q: "Why did BullX cancel my limit order?", a: "An order is cancelled when it expires, when it fails to fill at the trigger repeatedly, or when the market or pool it watched is no longer valid — commonly after a token migration." },
      { q: "Do limit orders work on every BullX chain?", a: "BullX supports limit orders on several chains, but the order is tied to the chain you placed it on. A token that trades on a different network needs an order there, not on Solana." }
    ],
    links: [
      { h: "/qa/solana-jupiter-limit-order-not-filling.html", t: "Jupiter limit order not filling", d: "The same trigger-vs-fill gap on Jupiter's on-chain limit orders." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "What a resting order does and what it still needs to fill." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "How a swap's tolerance turns a trigger into a fill or a revert." },
      { h: "/qa/solana-bonkbot-buy-failed-slippage.html", t: "BONKbot buy failed slippage", d: "The same slippage revert seen from a Telegram bot." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-dexscreener-token-info-update-paid",
    group: "solana",
    date: "2026-12-20",
    tag: "DexScreener · Token info",
    question: "Why does DexScreener ask me to pay to update my token's info or socials?",
    shortQ: "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token profile (logo, description, socials), not for a ranking, a score or a verified token",
    title: "DexScreener Token Info Update: Why It Costs | AutoCat",
    desc: "DexScreener's token info update is a paid profile review, not a listing fee. Pairs appear automatically from DEX activity; the fee buys a reviewed logo, description and social links.",
    keywords: "dexscreener token info update, dexscreener update paid, dexscreener token profile, dexscreener socials update, dexscreener enhanced token info, how to update token on dexscreener, dexscreener rejected token updates, dexscreener listing",
    lede: "DexScreener is a market pair explorer: it finds a token's pools from on-chain DEX activity and draws a chart without anyone applying. The “update token info” flow is a separate, curated profile (logo, name, description, socials) that a team can submit, and its review is a paid service. Confusing the two is why a lot of people think DexScreener is charging for a listing that is already free.",
    short: [
      { b: "The chart is free and automatic.", t: "DexScreener discovers pairs from DEX factories and aggregators; a new token appears with its name, symbol and chart as soon as a pool exists and trades." },
      { b: "The paid part is the profile review.", t: "A token's logo, description, socials and website can be submitted for review; the fee covers the review and the display, and it is not a payment for a rank or a score." },
      { b: "It is not a verification.", t: "A paid update does not make the token safe or vetted; DexScreener still shows the same pair data, liquidity and trades for a scam and a serious project alike." }
    ],
    blocks: [
      {
        h: "What appears for free and what needs a submission",
        table: {
          head: ["Field", "Free / automatic", "Reviewed profile update"],
          rows: [
            ["Name and symbol", "Taken from the token's on-chain metadata", "Can be corrected in the reviewed profile"],
            ["Chart, price, liquidity, volume", "Automatic from DEX pairs", "Never changed by a profile fee"],
            ["Logo", "Shown when the metadata resolves", "Reviewed logo uploaded for the token"],
            ["Description and socials", "Only what the metadata or the pair shows", "Reviewed text and links"],
            ["Score, ranking, verification", "Not sold by DexScreener", "Not part of the update"]
          ]
        },
        code: {
          lines: [
            "// the data DexScreener reads automatically:",
            "// GET https://api.dexscreener.com/latest/dex/tokens/<mint>",
            "{",
            "  \"pairs\": [{",
            "    \"chainId\": \"solana\",",
            "    \"dexId\": \"raydium\",",
            "    \"baseToken\": { \"name\": \"...\", \"symbol\": \"...\" },",
            "    \"liquidity\": { \"usd\": 0 },",
            "    \"fdv\": 0, \"pairCreatedAt\": 0",
            "  }]",
            "}",
            "",
            "// the metadata a wallet or explorer shows:",
            "// Metaplex metadata account for the mint (name, symbol, uri)",
            "// the URI JSON holds image, description, links"
          ]
        }
      },
      {
        h: "Why a missing logo is often not DexScreener's fault",
        p: [
          "On Solana, the name, symbol and image DexScreener shows come from the token's metadata. If the mint has a Metaplex metadata account whose JSON URI is missing, returns 404, is hosted somewhere slow or has the wrong image field, the chart falls back to the mint address and a blank icon. Fixing the metadata on-chain (or the JSON it points to) fixes what every wallet and explorer shows, not only DexScreener.",
          "If the metadata is fine and the pair still shows an old name, the pair may have been created before the metadata changed; a reviewed profile update is the way to correct the display without minting a new token."
        ]
      },
      {
        h: "Before paying anyone: verify the page",
        p: [
          "Open the token's page on dexscreener.com itself and use the link there to the update form. Scam sites copy DexScreener's design and charge a “listing fee” or ask you to connect a wallet to a fake “update” page — a real profile update never asks for your seed phrase and never requires a wallet approval to a random contract.",
          "Read what the fee covers before paying. A reviewed profile changes how the token's card reads; it does nothing to market cap, the chart, liquidity, the risk of a rug, or another platform's listing. If the goal is visibility, a paid DexScreener profile is one channel among many, not a shortcut to a healthy market."
        ],
        warn: "A token with a paid DexScreener profile is still unvetted. DexScreener sells the review of the details a team supplies; it does not audit the contract, the holders or the pool."
      }
    ],
    faq: [
      { q: "Do I have to pay to get my token listed on DexScreener?", a: "No. DexScreener discovers DEX pairs automatically and shows a chart as soon as a pool trades. The paid update is an optional reviewed profile for the token's logo, description and social links." },
      { q: "Does paying for a token info update change the chart or ranking?", a: "No. The chart, price, liquidity, volume and the pair's position come from on-chain trades. The profile update only changes the curated name, logo, description and links shown for the token." },
      { q: "Why is my token's logo not showing on DexScreener?", a: "Usually because the mint's metadata is missing or its JSON URI is broken or unreachable. Fix the on-chain metadata or the JSON it points to; otherwise the display falls back to the address and a blank icon." }
    ],
    links: [
      { h: "/compare/autocat-vs-dexscreener.html", t: "AutoCat vs DexScreener", d: "What each site reads, what it charges and what the free chart does not tell you." },
      { h: "/guides/dexscreener-filters-for-solana.html", t: "DexScreener filters for Solana", d: "Reading liquidity, pair age and volume on a DexScreener listing." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "The pool behind the chart DexScreener draws and how it is discovered." },
      { h: "/glossary/fdv-dilution.html", t: "FDV and dilution, defined", d: "The supply number beside the price on a token page." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-rugcheck-danger-top-holders-pct",
    group: "solana",
    date: "2026-12-20",
    tag: "RugCheck · Holders",
    question: "What does a “Danger” top-holders percentage mean on RugCheck?",
    shortQ: "RugCheck compares the share held by the largest non-pool accounts with its concentration thresholds; “danger” means a few wallets can sell enough supply to crush the pool, which is a warning about exit depth rather than proof of a scam",
    title: "RugCheck Danger Top Holders %: What It Means | AutoCat",
    desc: "RugCheck flags top-holder concentration as danger when the largest wallets, with pools excluded, hold enough supply to crush the price. It is a warning about exit depth, not proof of a scam.",
    keywords: "rugcheck danger top holders, rugcheck top holders percentage, rugcheck top ten holders danger, solana holder concentration, rugcheck risk score holders, top holders too high solana, rugcheck insiders, rugcheck holder distribution",
    lede: "RugCheck is a free Solana token checker that turns on-chain state into a risk report. One of its rows is the top-holders percentage: the share of supply held by the largest accounts, with liquidity pools excluded. When that number is high enough, RugCheck labels it as a danger — a mechanical warning that the supply is concentrated in very few wallets.",
    short: [
      { b: "Pools are left out of the count.", t: "RugCheck tries to exclude AMM pools and burn addresses, so the percentage reflects real holders rather than the liquidity the token trades in." },
      { b: "Danger is a threshold, not a verdict.", t: "The label triggers when the top accounts' share is above RugCheck's concentration bound; it says the exit is fragile, not that the team is a scam." },
      { b: "Check who the wallets are.", t: "A large holder can be a CEX wallet, a DAO treasury, a locked vault or a team wallet; the on-chain list and the lock status matter more than the single number." }
    ],
    blocks: [
      {
        h: "How RugCheck counts the top holders",
        p: [
          "RugCheck reads the token's largest accounts and filters out the accounts it identifies as pools, the burn address and program-owned vaults. The remaining share is the top-holders percentage; the report also splits some of it further into “insiders” and “bundlers” when it can link wallets by funding or trade timing.",
          "The thresholds are heuristics tuned by RugCheck, not a law. A token where the top 10 non-pool wallets hold 40% can be tagged danger even though a large part of that is a team vesting wallet, while a token where the top 10 hold 25% of a very thin pool can still be impossible to sell into. Read the number next to the pool's depth, not on its own."
        ],
        code: {
          lines: [
            "// what to read beside the top-holders percentage:",
            "// - liquidity (USD) in the token's deepest pool",
            "// - top holder share with pools excluded",
            "// - whether the largest accounts are locked / vesting",
            "// - insider and bundler share, if RugCheck shows it",
            "//",
            "// rough exit math:",
            "// price impact of selling X% of a pool's quote side grows fast;",
            "// a holder with 10% of supply into a $50k pool is a full exit,",
            "// while 10% into a $5M pool is depth the pool can absorb"
          ]
        }
      },
      {
        h: "Reading the label together with the rest of the report",
        table: {
          head: ["RugCheck row", "What it measures", "How to combine it"],
          rows: [
            ["Top holders % (danger)", "Supply held by largest non-pool accounts", "Compare with pool depth and whether those wallets are locked"],
            ["Insiders / bundlers", "Linked wallets that bought together or funded each other", "A high share with danger means a few related wallets control the exit"],
            ["LP locked / LP burn", "Whether the pool's LP tokens are locked or burned", "Liquidity can be removed only if LP is not locked"],
            ["Mint / freeze authority", "Whether supply can grow or wallets can be frozen", "Active mint authority changes the holder math entirely"],
            ["Risk score", "Weighted total of all findings", "A low score with a danger label means other rows were fine"]
          ]
        }
      },
      {
        h: "What to do with a danger flag",
        ul: [
          "<b>Open the holder list.</b> Click the top accounts and see what they are: a known CEX wallet, a program vault, a locker, or a fresh wallet that bought at launch.",
          "<b>Check the lock.</b> A team wallet holding 20% is a different risk if it is locked for a year than if it can sell tomorrow.",
          "<b>Compare with liquidity.</b> Run the concentration against the pool's USD depth; the question is how many dollars leave the pool if those wallets sell.",
          "<b>Don't treat the label as proof.</b> A danger flag is a prompt to look closer, not a statement that the team will rug. A clean flag does not mean the token is safe either."
        ]
      }
    ],
    faq: [
      { q: "Does RugCheck's danger top-holders label mean the token is a scam?", a: "No. It means a small number of non-pool wallets hold enough supply that their sales could move the price sharply. Whether that is malicious depends on who holds those wallets and whether they are locked." },
      { q: "Why is the top-holders percentage different from my wallet's share?", a: "RugCheck excludes liquidity pools and burn addresses and looks at the largest accounts overall. A wallet holding a small percent of the supply is simply below the top slice the report lists." },
      { q: "What percentage is considered dangerous?", a: "RugCheck applies its own concentration thresholds and labels a row danger when the top non-pool holders' share crosses them. The right reading is to compare that share with the pool's liquidity rather than with a single fixed number." }
    ],
    links: [
      { h: "/compare/rugcheck-vs-autocat.html", t: "RugCheck vs AutoCat", d: "What RugCheck's report covers and how the free checker reads the same chain state." },
      { h: "/glossary/rug-check-score.html", t: "Rug check score, defined", d: "What the 0–100 style risk score aggregates and what it leaves out." },
      { h: "/glossary/holder-concentration.html", t: "Holder concentration, defined", d: "Why a few large wallets decide how deep the exit is." },
      { h: "/guides/read-solana-token-holder-distribution.html", t: "Read holder distribution", d: "A step-by-step walk through the largest accounts, pools and locked wallets." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-sol-incinerator-burn-scam-nft",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · NFT scam",
    question: "Is the “burn this NFT with sol-incinerator” airdrop a scam?",
    shortQ: "Yes — an airdropped NFT that tells you to connect your wallet and burn it through a link is a phishing pattern; the real sol-incinerator is a public burn tool, but the site linked from a scam NFT is a copy that drains wallets",
    title: "Sol-Incinerator Burn NFT Airdrop Scam: Yes | AutoCat",
    desc: "Airdropped NFTs that tell you to “burn with sol-incinerator” are a phishing pattern: the link leads to a copycat site that asks for a signature and drains your wallet. Never connect from an NFT.",
    keywords: "sol incinerator scam, sol-incinerator nft burn scam, solana nft burn airdrop scam, sol-incinerator phishing, fake nft burn claim, solana wallet drainer nft, burn nft to claim sol, unknown nft airdrop solana",
    lede: "If an unknown NFT lands in your wallet with a name or description that says “burn this at sol-incinerator” and promises SOL or a reward, treat it as bait. Solana's spam airdrop wave uses the reputation of a real public tool — Sol Incinerator, which closes empty token accounts for rent — to push you to a lookalike site that asks for a wallet signature and sweeps your assets.",
    short: [
      { b: "The real tool never comes to you.", t: "Sol Incinerator is a website you go to yourself; it does not airdrop NFTs, offer rewards for burning, or ask you to connect from a link in an NFT's metadata." },
      { b: "The link is the attack.", t: "The NFT's name or description points to a lookalike domain; connecting there and signing asks your wallet for a transaction that moves your SOL or tokens to the attacker." },
      { b: "Burning needs no approval.", t: "A burn or an account-close is signed by you for that one asset; anything that also asks for a token approval or a blind signature is the drainer, not a burn." }
    ],
    blocks: [
      {
        h: "Why the scam uses Sol Incinerator's name",
        p: [
          "Sol Incinerator is a familiar utility: it burns unwanted tokens and NFTs and closes empty token accounts so the rent (about 0.00204 SOL per account) returns to your wallet. That is a real, free flow people run to clean up spam. Scammers borrow the name because it is a reason for a wallet to “connect and burn” without sounding suspicious.",
          "The fake NFT's metadata carries a link to a clone site. On the clone, pressing the burn button opens a wallet request that is not a burn instruction: it can be an approval for an attacker's program, a transfer of your SOL, or a “sign message” that authorises more than the screen says. Once signed, the drainer moves what it can."
        ],
        code: {
          lines: [
            "// before signing anything triggered by an NFT:",
            "// 1. never follow a link in an NFT name, description or image",
            "// 2. the transaction should contain ONE burn or closeAccount",
            "//    for the spam asset — no SPL token approve, no SOL transfer",
            "// 3. read the simulation and the signer's balance changes",
            "//",
            "// if an approval already happened:",
            "// revoke the token approval from a wallet you trust,",
            "// check the wallet's signature history for unknown programs,",
            "// and move remaining funds to a fresh wallet"
          ]
        }
      },
      {
        h: "What the fake flow asks for vs. what a real burn looks like",
        table: {
          head: ["Step", "Real burn / close", "Scam NFT lure"],
          rows: [
            ["How you get there", "You type the site address or find it in a guide", "A link in the NFT's metadata or an airdrop notice"],
            ["What you sign", "Burn or closeAccount for that one asset", "Approve, transfer, or a message signature"],
            ["Fee", "Small Solana fee, rent refunded to you", "“Activation” payment or an unlimited approval"],
            ["Reward", "None promised; you reclaim rent", "“Claim 5 SOL” or a free mint"],
            ["Result", "Spam goes away, rent back", "Wallet drained of SOL and tokens"]
          ]
        }
      },
      {
        h: "How to clean spam NFTs safely",
        ul: [
          "<b>Use a wallet's own burn or hide.</b> Phantom and Solflare can burn or hide spam assets without a third-party site.",
          "<b>Go to the real tool directly.</b> Type sol-incinerator.com yourself or use a bookmark; never tap a link inside an NFT.",
          "<b>Close empty accounts.</b> After burning, closing the empty token account returns about 0.00204 SOL per account to you.",
          "<b>If you already signed, act fast.</b> Revoke approvals from a clean device, move remaining assets to a new wallet, and treat the old one as compromised."
        ],
        warn: "An unsolicited NFT with a reward promise is advertising aimed at your wallet, not a gift. The name on it — sol-incinerator, a marketplace, a “claim” — is chosen because it sounds helpful."
      }
    ],
    faq: [
      { q: "Is Sol Incinerator itself a scam?", a: "No. Sol Incinerator is a known public tool for burning unwanted Solana tokens and NFT and closing empty token accounts for rent. The scam is a lookalike site reached through the link inside an airdropped NFT." },
      { q: "Can burning a spam NFT drain my wallet?", a: "A genuine burn or account close cannot move your other assets — it only acts on the one account. The drain happens when you sign an approval, transfer or message on a copycat site that the NFT links to." },
      { q: "I already connected and signed the sol-incinerator NFT link — what now?", a: "Assume the wallet is compromised. Revoke token approvals from a device you trust, move SOL and valuable tokens to a fresh wallet, and check your transaction history for programs you do not recognise." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How unsolicited tokens and NFTs are used as bait and what to check." },
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The EVM version of the same burn-to-claim trap." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Solana wallet drainer signatures", d: "What a malicious signature looks like before you approve it." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "Lookalike addresses planted in your transaction history." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-jupiter-swap-insufficient-sol-rent",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · Swap",
    question: "Why does Jupiter say “insufficient SOL” when I have SOL, or fail on rent for a new token account?",
    shortQ: "A swap into a token you don't hold yet has to create its associated token account, which needs about 0.00204 SOL in rent plus the transaction fee and priority fee; staked or locked SOL cannot pay it",
    title: "Jupiter Swap Insufficient SOL for Rent: Fix | AutoCat",
    desc: "Jupiter swaps that open a new token account need the rent-exempt deposit (about 0.00204 SOL) plus the fee and priority fee in free SOL. Staked or locked SOL does not count toward it.",
    keywords: "jupiter insufficient sol, jupiter swap rent, solana insufficient lamports for rent, jupiter swap failed sol, associated token account rent 0.00204 sol, jupiter not enough sol for fee, solana rent exempt token account, jupiter swap insufficient funds",
    lede: "Jupiter itself does not hold your funds, but a swap that touches a token account your wallet has never held still has to create that account on Solana. Every token account must carry a rent-exempt deposit, and the transaction also pays a signature fee and your priority fee. “Insufficient SOL” from Jupiter is usually those three costs compared with the SOL that is actually free in the wallet.",
    short: [
      { b: "A new token account costs rent.", t: "An SPL associated token account holds about 0.00204 SOL (2,039,280 lamports) as a refundable rent deposit; a swap into a token you have never held creates one." },
      { b: "The fee is on top of the rent.", t: "A swap signature costs 5,000 lamports and the priority fee you set; the total free SOL needed is rent + fee + a small buffer for any wrapped SOL account." },
      { b: "Staked SOL is not free SOL.", t: "SOL in a native stake account or a staking dApp is locked; the wallet's balance for fees comes only from liquid SOL in the system account." }
    ],
    blocks: [
      {
        h: "Where the SOL goes in a swap that opens an account",
        p: [
          "When you swap USDC into a token your wallet has never held, the transaction includes a create-account instruction (or an idempotent version of it) that opens the associated token account, a swap instruction through Jupiter, and possibly a wrapped-SOL account to pay for the route. The rent deposit for the new account stays in that account until you close it; the fee is gone.",
          "That is why the wallet can show more SOL than the swap needs and still fail: the balance includes SOL in staked accounts or in open orders that are not liquid at the moment of the transaction. Only the lamports available to the system account pay rent and fees."
        ],
        code: {
          lines: [
            "// rent-exempt deposit for a 165-byte SPL token account",
            "const r = await connection.getMinimumBalanceForRentExemption(165);",
            "console.log(r, 'lamports =', r / 1e9, 'SOL');",
            "// 2039280 lamports = 0.00203928 SOL",
            "",
            "// rough free-SOL needed for one swap into a brand-new token:",
            "// rent for the new ATA      ~0.00204 SOL",
            "// signature base fee          0.000005 SOL",
            "// priority fee (set by you)   e.g. 0.0001 SOL",
            "// buffer for wrapped SOL      0.001 SOL or more",
            "// total                     ~0.003+ SOL free",
            "",
            "// token accounts you already hold cost no new rent"
          ]
        }
      },
      {
        h: "Which cost is actually missing",
        table: {
          head: ["Error or symptom", "What is short", "Fix"],
          rows: [
            ["Insufficient lamports for rent", "New token account deposit", "Keep at least 0.005 SOL liquid before a swap into a new token"],
            ["Insufficient SOL for fee", "Base + priority fee", "Add free SOL; lower the priority fee"],
            ["Swap fails after many routes tried", "Not enough to wrap SOL for the route", "Leave a small buffer above the fee"],
            ["SOL shows in wallet but swap says insufficient", "SOL is staked / locked / in a bot wallet", "Unstake or move liquid SOL into the wallet"],
            ["Wrapped SOL account error", "A wSOL account needs its own rent", "Close old wSOL accounts to reclaim their rent"]
          ]
        }
      },
      {
        h: "A quick cleanup that frees rent",
        p: [
          "Old token accounts full of worthless spam each hold about 0.00204 SOL of rent. Closing the ones you do not use — a wallet's account manager, a burn tool or a Solana explorer — returns those lamports to your free balance immediately, which is often enough to cover a swap fee several times over. Closing a wrapped SOL account also returns whatever SOL is inside it.",
          "For the swap itself, keep a standing buffer of about 0.01 SOL in liquid SOL, never only in stake. If the token is brand new and the route needs multiple intermediate accounts, the rent can be larger than the 0.00204 SOL for a single standard token account; the wallet's preview shows the fee before you sign."
        ]
      }
    ],
    faq: [
      { q: "Why does Jupiter say insufficient SOL when my wallet shows SOL?", a: "Because the SOL it needs is free liquid SOL for rent and fees, while your total may include staked SOL or SOL in another account. A swap that opens a new token account also needs about 0.00204 SOL for that account's rent." },
      { q: "How much SOL should I keep for swaps?", a: "About 0.01 SOL of liquid SOL covers the fee, a priority fee and rent for one or two new token accounts comfortably. Each new SPL token account takes about 0.00204 SOL, refunded when you close it." },
      { q: "Is the rent lost forever?", a: "No. The rent-exempt deposit stays in the token account and comes back when the account is closed — burn and close the token account from a wallet, and the lamports return to your SOL balance." }
    ],
    links: [
      { h: "/dev/lamports-rent.html", t: "Lamports & rent calculator", d: "Convert lamports to SOL and look up the rent-exempt deposit for an account size." },
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Cannot send full SOL balance", d: "Why a wallet keeps a rent-exempt reserve when you try to send everything." },
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "Where the rent sits for the token account a swap creates." },
      { h: "/errors/insufficient-lamports-for-rent.html", t: "Insufficient lamports for rent", d: "The error page for a transaction that cannot fund a new account's deposit." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-phantom-browser-extension-freeze",
    group: "solana",
    date: "2026-12-20",
    tag: "Phantom · Extension",
    question: "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
    shortQ: "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension, a locked browser profile or a stale pending popup leaves the page waiting on a promise that never resolves",
    title: "Phantom Browser Extension Frozen: Causes and Fixes | AutoCat",
    desc: "When Phantom freezes the browser or its connect popup never appears, the extension's service worker or stored session is stuck. Reload the extension, check the profile and reset the connection.",
    keywords: "phantom extension frozen, phantom browser crashing, phantom wallet not responding, phantom extension lagging, phantom stuck loading, phantom extension unresponsive chrome, phantom popup frozen, phantom wallet browser freeze",
    lede: "Phantom runs as a browser extension, and Chrome or Brave can suspend the extension's background worker when it looks idle. When a page calls the wallet while the worker is suspended or while a previous request is still pending, the popup can hang or the tab can feel frozen. The fix is usually to reset the extension's connection rather than to reinstall the wallet.",
    short: [
      { b: "The extension runs a service worker.", t: "Chrome stops an extension's background worker after a short idle period; if a wallet call wakes it mid-request, the page can sit on a pending promise and look frozen." },
      { b: "A stuck pending request blocks the next.", t: "Phantom allows one approval at a time; a popup that was closed without answering or a site that never received a reply can leave the queue blocked until the extension reloads." },
      { b: "The browser profile is part of it.", t: "A corrupted extension install, several wallet extensions fighting over the same page, or a low-memory tab can freeze the whole tab; disabling other wallets and reloading helps." }
    ],
    blocks: [
      {
        h: "First, is it Phantom or the page?",
        table: {
          head: ["What you see", "Likely cause", "Try first"],
          rows: [
            ["Connect button spins forever", "Pending approval queue stuck or worker asleep", "Close the Phantom popup, reload the tab, open the extension icon once"],
            ["Whole browser lags when Phantom is enabled", "Corrupted extension storage or a conflicting wallet extension", "Disable other wallet extensions, restart the browser"],
            ["Popup opens blank or white", "Extension files corrupted after an update", "Reload the extension in chrome://extensions, then reinstall if it persists"],
            ["Only one site fails", "That site's request is malformed or it calls a removed method", "Test on another dApp; check the browser console for the wallet error"],
            ["Works in a new profile", "Old profile's extension data is corrupted", "Reset Phantom's data in that profile or reinstall and restore the seed"]
          ]
        }
      },
      {
        h: "The reset that fixes most freezes",
        ol: [
          "Close the Phantom popup and any pending approval window.",
          "Reload the page you were on — the old request is dropped and the page starts a fresh connect.",
          "If it still hangs, open <code>chrome://extensions</code> (or your browser's equivalent), find Phantom and press <b>Reload</b> — that restarts its service worker without losing the wallet.",
          "Restart the browser entirely if the whole tab is lagging; Chrome clears suspended workers on restart.",
          "As a last step, remove and reinstall Phantom and restore from your recovery phrase — never share that phrase with anyone or type it into a site."
        ]
      },
      {
        h: "How to avoid the freeze next time",
        p: [
          "Keep only one Solana wallet extension enabled at a time on the same profile. Phantom, Solflare and Backpack all inject a provider into the page; a dApp that picks the wrong one can hang on a request that never gets an answer. If you need several, put them in separate browser profiles.",
          "A dApp calling the wallet on every page load, or opening a connect request while a previous one is pending, is the other common trigger. Approve or reject the popup, and if a site leaves a request hanging with no popup, reject it from Phantom's <b>Connected apps</b> list and reconnect."
        ]
      }
    ],
    faq: [
      { q: "Will reloading the Phantom extension lose my wallet?", a: "No. Reloading restarts the extension's background worker; your accounts and keys stay in the extension's encrypted storage. Only removing the extension wipes it, and then you restore from your recovery phrase." },
      { q: "Why does Phantom freeze only on one website?", a: "That page is probably leaving a request pending or calling a method the current Phantom version no longer supports. Reload the tab, check the browser console, and test the wallet on another dApp to confirm the extension itself is fine." },
      { q: "Can another wallet extension make Phantom freeze?", a: "Yes. Several extensions inject a provider into every page and a dApp can bind to one that is not the wallet you expected. Keep one Solana wallet per browser profile or disable the others while trading." }
    ],
    links: [
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Phantom connect popup not opening", d: "The connection-side twin of a frozen extension." },
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom transaction dropped", d: "When the popup answered but the transaction never confirmed." },
      { h: "/errors/wallet-not-ready-error.html", t: "Wallet not ready error", d: "The error a page throws while the extension is still waking up." },
      { h: "/qa/chrome-extension-corrupted-could-not-load-manifest.html", t: "Chrome extension corrupted", d: "When the browser itself says the extension cannot load its manifest." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-solflare-staking-reward-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solflare · Staking",
    question: "Why don't my Solflare staking rewards show up in the wallet?",
    shortQ: "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token; Solflare shows them inside the staked balance, and they only appear after the epoch has ended",
    title: "Solflare Staking Rewards Not Showing: Where They Are | AutoCat",
    desc: "Solana stake rewards compound into the stake account every epoch and are not a separate token. Solflare shows them inside the staked balance; a reward appears after the epoch boundary.",
    keywords: "solflare staking rewards not showing, solana staking rewards not appearing, solflare epoch reward, solana stake account rewards, solflare staking balance wrong, solflare unstake reward, solana staking rewards claim, solflare sol staking",
    lede: "Staking SOL natively does not pay a reward token: the validator's share of inflation is added to the stake account's lamports when the epoch ends, so the amount of SOL in the stake account grows in place. Solflare displays that growth as part of the staked balance rather than as a separate line you claim, which is why a reward can feel missing when it is already in the balance.",
    short: [
      { b: "Rewards compound into the stake account.", t: "At every epoch boundary (about 432,000 slots, roughly two days) the stake account's lamports increase by its share of inflation; there is no reward mint or claim transaction." },
      { b: "Activation takes one epoch.", t: "A newly delegated stake account starts in the activation queue and earns nothing until it is fully active at the next epoch; the first reward can be one to two epochs after you stake." },
      { b: "Deactivating moves it out.", t: "When you unstake, the stake account cools down for an epoch and then pays out the principal plus the rewards already earned straight to your wallet." }
    ],
    blocks: [
      {
        h: "Where a staking reward actually lives",
        p: [
          "A native stake account has no token account for rewards. The validator votes on the epoch's inflation and the protocol credits each active stake account in lamports at the epoch boundary. The stake account's balance therefore grows by an amount proportional to the stake and the epoch's reward rate, and that growth is the reward.",
          "Solflare's staking page shows your stake accounts, their state (activating, active, deactivating) and the amount. The reward is folded into the balance, so the right check is the stake account's lamports on a Solana explorer compared with what you originally staked, not a separate rewards tab."
        ],
        code: {
          lines: [
            "// list native stake accounts and their balances",
            "const accounts = await connection.getParsedProgramAccounts(",
            "  new PublicKey('Stake11111111111111111111111111111111111111'),",
            "  { filters: [{ dataSize: 200 }], encoding: 'jsonParsed' }",
            ");",
            "// each account's info.stake.delegation shows:",
            "//   stake:  <active lamports incl. accrued rewards>",
            "//   voter:  <validator vote account>",
            "//   activationEpoch / deactivationEpoch",
            "",
            "// rewards are in the stake lamports themselves:",
            "// compare the stake amount to your original deposit",
            "// epoch info: getEpochInfo() -> epoch, slotIndex, slotsInEpoch"
          ]
        }
      },
      {
        h: "The timeline from stake to reward",
        table: {
          head: ["Stage", "State", "Earns rewards?", "How long"],
          rows: [
            ["Just delegated", "activating", "No", "Until the next epoch boundary"],
            ["Active", "active", "Yes, every epoch", "Every ~2 days"],
            ["Just deactivated", "deactivating", "No (from deactivation)", "One epoch cooldown"],
            ["Withdrawable", "deactivated", "No", "After the cooldown epoch"],
            ["Reward paid", "added to stake lamports", "—", "At the epoch boundary"]
          ]
        }
      },
      {
        h: "Why the number can still look off",
        ul: [
          "<b>It is not a separate claimable amount.</b> Look at the stake account's lamports on an explorer, not only the wallet's SOL balance; the reward sits in the stake account until you withdraw.",
          "<b>Your stake is still activating.</b> A fresh delegation earns nothing until the next epoch boundary, which can be up to about two days; the epoch and its slot count are visible in Solflare.",
          "<b>You deactivated before the boundary.</b> A deactivating stake account stops earning immediately; the reward from the epochs it was active is already in its lamports.",
          "<b>You are looking at an LST, not native stake.</b> LSTs like mSOL or jitoSOL are SPL tokens whose exchange rate grows; their rewards appear as a higher token price, not more tokens."
        ]
      }
    ],
    faq: [
      { q: "Do I have to claim Solana staking rewards?", a: "No. Native stake rewards are credited directly to the stake account's lamports at each epoch boundary; there is no claim transaction. You see them when you look at the stake account's balance or withdraw after deactivating." },
      { q: "Why is my reward zero right after staking?", a: "A newly delegated stake account is in the activation queue for the rest of the current epoch and only earns from the next epoch that starts after it becomes active. Give it one full epoch before expecting a reward." },
      { q: "Does unstaking keep the rewards I already earned?", a: "Yes. Rewards already credited to the stake account's lamports are part of the stake when you deactivate and are paid out along with the principal after the one-epoch cooldown." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Stake unstake deactivation epoch", d: "Why unstaked SOL takes an epoch to become withdrawable." },
      { h: "/qa/solana-epochinfo-slotindex-432000.html", t: "getEpochInfo slot index", d: "How to read the epoch clock and know when a reward will be credited." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked SOL is counted and why its value changes with rewards." },
      { h: "/qa/solflare-extension-locked-not-signing.html", t: "Solflare extension locked", d: "When Solflare itself is locked and cannot sign a stake transaction." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-ledger-solana-app-update-required",
    group: "solana",
    date: "2026-12-20",
    tag: "Ledger · Solana app",
    question: "Why does Phantom or Solflare say the Ledger Solana app must be updated?",
    shortQ: "The Ledger device runs a separate Solana app whose version has to match what the wallet integration expects; an older app rejects the transaction format or new instructions, so the wallet stops before you can sign",
    title: "Ledger Solana App Update Required: How to Fix | AutoCat",
    desc: "A “Solana app update required” prompt means the Ledger device's Solana app is older than the wallet integration supports. Update the app in Ledger Live, then reconnect and reopen the wallet.",
    keywords: "ledger solana app update required, ledger solana app outdated, ledger solana app version phantom, ledger live solana update, ledger solana app not supported, solflare ledger app update, phantom ledger update required, ledger solana app install",
    lede: "A Ledger hardware wallet does not understand Solana by itself: the device runs a small Solana app that you install and update through Ledger Live, and Phantom or Solflare talk to that app over USB or Bluetooth. When the device's app version is older than the wallet's integration expects, the wallet refuses to build the transaction and tells you to update rather than letting it fail on the device.",
    short: [
      { b: "The Solana app is its own install.", t: "Ledger Live manages the device firmware and each coin app separately; updating Ledger Live does not update the Solana app on the device." },
      { b: "Wallets check the version first.", t: "Phantom, Solflare and Backpack read the Solana app version over the transport and block signing when it is below the version they support, so you see the prompt before any transaction is sent." },
      { b: "Update needs Ledger Live open on a computer or phone.", t: "USB on desktop is still the reliable way to update; the device must be unlocked, the Solana app closed, and only one app connected at a time." }
    ],
    blocks: [
      {
        h: "Updating the Solana app on the device",
        ol: [
          "Unlock the Ledger and close the Solana app on the device (return to the dashboard).",
          "Open Ledger Live on a computer, go to <b>My Ledgers → Apps</b> (Manager) and let it read the device.",
          "Find <b>Solana</b> in the app catalog and press <b>Update</b> (or install it if it is missing).",
          "Keep the device plugged in and unlocked until Ledger Live says the app is installed, then close Ledger Live.",
          "Reopen Phantom or Solflare, reconnect the Ledger, and unlock the Solana app on the device before signing."
        ],
        code: {
          lines: [
            "// what the wallet checks before asking the device to sign:",
            "// - transport connected (USB HID in Chrome, WebHID)",
            "// - Solana app open on the Ledger",
            "// - app version >= the minimum the wallet supports",
            "// - blind signing enabled only if the transaction needs it",
            "",
            "// typical prompt in Phantom:",
            "// \"Please update the Solana app on your Ledger device\"",
            "// typical prompt in Solflare:",
            "// \"Ledger Solana app version is too old\"",
            "",
            "// fix: Ledger Live -> Apps -> Solana -> Update",
            "// then close Ledger Live so it releases the USB device"
          ]
        }
      },
      {
        h: "If the prompt keeps coming back",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Update button does nothing", "Firmware too old for the latest app", "Update device firmware first in Ledger Live, then the Solana app"],
            ["Wallet still says outdated", "Ledger Live stayed open and holds the USB device", "Quit Ledger Live completely, then reconnect in the wallet"],
            ["Device not found after update", "Browser WebHID permission lost on reconnect", "Unplug and replug the Ledger, allow the HID device in the browser prompt"],
            ["App opens but signing fails", "Blind signing is off for a transaction that needs it", "Enable blind signing in the Solana app settings on the device, or use a wallet that decodes it"],
            ["Two wallets open at once", "Only one app can hold the device connection", "Close other wallet tabs and reconnect"]
          ]
        }
      },
      {
        h: "Why the version matters for Solana",
        p: [
          "The Ledger Solana app implements the transaction parser and the signing protocol the wallet uses. Newer Solana transaction features — versioned transactions, address lookup tables, priority-fee instructions — are understood only by newer app versions, so an outdated app would show an unreadable transaction or fail to deserialise it. Blocking the transaction in the wallet is the safe failure.",
          "Firmware and app updates come only from Ledger Live, which verifies the device's genuine chip signature. Any website, browser extension or DM that offers a “Ledger update” is a phishing attempt; the update path is the Ledger Live app you install from the vendor's own site."
        ],
        warn: "Never type your 24-word recovery phrase into Ledger Live, a wallet, a website or a chat to “restore” after an update. The phrase is only entered on the Ledger device itself."
      }
    ],
    faq: [
      { q: "How do I update the Solana app on my Ledger?", a: "Open Ledger Live, go to My Ledgers → Apps, select Solana and press Update. Close the Solana app on the device first, keep it unlocked and plugged in, and quit Ledger Live when it is done before reconnecting your wallet." },
      { q: "Why does Ledger Live say the app is updated but Phantom still complains?", a: "Usually Ledger Live is still open and holding the USB device, or the browser lost its WebHID permission after the replug. Quit Ledger Live, unplug and replug the Ledger, and run the wallet's connect step again." },
      { q: "Does updating the Solana app wipe my accounts?", a: "No. Accounts live on the device's seed, which an app update does not change. The updated app will show the same accounts and addresses; you do not re-enter your recovery phrase." }
    ],
    links: [
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing required", d: "What blind signing is, why a transaction asks for it and when to refuse." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger transport error device not found", d: "The connection error when the browser cannot see the device at all." },
      { h: "/qa/solana-phantom-hardware-ledger-usb-hid.html", t: "Phantom and Ledger over USB HID", d: "How Phantom reaches the Ledger in Chrome and why it can lose the device." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "When the device cannot display what it is about to sign." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-pumpfun-dev-sold-all-warning",
    group: "solana",
    date: "2026-12-20",
    tag: "pump.fun · Dev sold",
    question: "What does the “dev sold all” warning on pump.fun mean for a token?",
    shortQ: "It means the creator's wallet has sold its entire remaining allocation on the bonding curve; the supply on the market is now held only by buyers, and a dev who sold everything early has removed their own stake in the token",
    title: "pump.fun “Dev Sold All” Warning: What It Means | AutoCat",
    desc: "pump.fun flags “dev sold all” when the creator sells the last of their tokens. It removes the dev's stake and any reason to keep building; it does not prove the token is finished.",
    keywords: "pumpfun dev sold all, pump.fun dev sold warning, pumpfun dev sold all meaning, pump fun creator sold, pumpfun dev dump, pumpfun dev holding, solana memecoin dev sold, pumpfun creator allocation",
    lede: "On pump.fun the wallet that launches a token (the “dev”) usually starts with a small allocation bought on the bonding curve. The token page tracks that wallet and shows badges such as “dev holding”, “dev sold 50%” or “dev sold all” as it sells. The warning is a factual label about the creator's wallet, not a verdict on the token's future.",
    short: [
      { b: "It tracks the creator wallet.", t: "pump.fun labels the wallet that minted the token and reads its current balance; “dev sold all” appears when that wallet's remaining tokens reach zero." },
      { b: "Selling everything removes their stake.", t: "A dev who sold the whole allocation has taken their money out; there is no large creator holding left to manage, and often no financial reason for them to keep building." },
      { b: "It is not the whole story.", t: "The dev could have sold from another wallet, and insider or bundle wallets may still hold a large share; check the top holders separately from the badge." }
    ],
    blocks: [
      {
        h: "What the badge is reading on-chain",
        p: [
          "A pump.fun launch records the creator and the first buy. The token page watches that creator wallet's token balance and shows a percentage sold since launch. When the balance reaches zero the page prints <b>dev sold all</b>. The signal is simple and mechanical: it does not mean the dev transferred the tokens to a treasury or locked them unless the holder list shows that.",
          "It also does not say when they sold — selling at a 2× and selling after a 20× both end in the same badge. The transaction history and the price at the time of the sale are the parts that tell you whether the creator exited early."
        ],
        code: {
          lines: [
            "// check the creator wallet's history and current balance:",
            "// 1. open the token on pump.fun -> creator wallet address",
            "// 2. open that address on Solscan -> SPL token transfers",
            "// 3. look for sells of this mint after the launch buy",
            "// 4. check the token's top holders for other wallets",
            "",
            "// a balance of zero on the creator wallet means the badge",
            "// is true; it says nothing about bundles or insiders:",
            "// look at top ten holders, fresh wallets and same-slot buys"
          ]
        }
      },
      {
        h: "What the badge does and does not mean",
        table: {
          head: ["Badge", "What it means", "What to look at next"],
          rows: [
            ["dev holding", "Creator still holds some allocation", "How much, and is it locked or just sitting there"],
            ["dev sold 50%", "Creator has sold half", "When and at what price; did they leave the rest"],
            ["dev sold all", "Creator wallet's balance is zero", "Whether they sold early, and whether other wallets hold supply"],
            ["dev bought back", "Creator bought again after selling", "Is the new balance real or a wallet split"],
            ["no badge", "No creator wallet identified or launch type differs", "Check the deployer and the first buyers on the mint"]
          ]
        }
      },
      {
        h: "Judge the exit, not the label",
        ul: [
          "<b>Look at the sale time.</b> A dev selling right after launch and a dev selling after a 10× run are different stories even though both end at “sold all”.",
          "<b>Look at the other holders.</b> Bundles, insiders and sniper wallets on the top-holder list can hold more than the creator ever did.",
          "<b>Look at the liquidity.</b> A token whose pool is thin can be pushed around by small wallets whether or not the dev is still holding.",
          "<b>Don't treat it as a sell signal by itself.</b> A popular token with a dev who sold early can keep trading; the warning is a reason to look closer, not a prediction."
        ]
      }
    ],
    faq: [
      { q: "Does “dev sold all” mean the token is dead?", a: "No. It means the creator wallet no longer holds tokens. The price can still move on buyers and other holders, but a dev who exited early has no remaining stake and often no reason to keep developing the project." },
      { q: "Can the dev still be holding in another wallet?", a: "Yes. The badge watches the creator wallet that launched the token. Tokens sent to a second wallet before launch or bought by linked wallets do not count, so check the top-holder list and fresh-wallet clusters separately." },
      { q: "Why does the badge appear right after launch?", a: "If the creator sells their launch allocation in the first minutes, the creator wallet's balance goes to zero and the page shows “dev sold all” immediately. That is usually read as an early exit." }
    ],
    links: [
      { h: "/glossary/pumpfun-king-of-the-hill.html", t: "pump.fun King of the Hill, defined", d: "What the bonding-curve badge means and when a token approaches migration." },
      { h: "/glossary/bonding-curve.html", t: "Bonding curve, defined", d: "The pricing math behind a pump.fun launch and the creator's allocation." },
      { h: "/qa/pumpfun-bonding-curve-migration-paused.html", t: "pump.fun migration paused", d: "What happens to trading when a token reaches the migration step." },
      { h: "/guides/pumpfun-graduation-migration-guide.html", t: "pump.fun graduation and migration", d: "How the pool moves to Raydium and what changes for holders." }
    ]
  }
];
