/* =====================================================================
   Editorial data for the /glossary/ cluster — 20 Solana and memecoin
   terms that traders actually search for, each one written the way the
   /guides/ cluster is written: what the term means, how to check it on
   chain with free public data, and what the check cannot prove.

   Every page is static HTML built by tools/build-glossary-pages.js.
   Nothing here is live data, so nothing here can age into a wrong price.

   Rules the builder enforces:
     - no holder count is ever stated
     - no profit promise, no "guaranteed", no "100x"
     - every term names AutoCat's own limits
     - every page ends with the same not-financial-advice box

   Blocks understood by the builder:
     {p}  {h3}  {ul:[…]}  {ol:[…]}  {note}  {warn}  {fine}
     {table:{head:[…], rows:[[…]]}}
   Inline HTML (<a>, <b>, <code>) is allowed inside block text and list
   items; it is written here, not fetched from anywhere.
   ===================================================================== */
"use strict";

/* Three dates, because they are three different facts — the same split the
   /compare/ cluster uses. TODAY is the day the cluster went live and it is
   what datePublished reports; LAST_CHECKED is the day the copy was last read
   and it is what the reader is told; MODIFIED is the day these pages were
   last edited, and it is what dateModified and the sitemap's lastmod report.
   Keeping them apart is the point: a page that says "checked today" while
   its markup was last touched a week ago is the mismatch a reviewer spots
   first. */
const TODAY = "2026-12-08";
const LAST_CHECKED = "11 December 2026";
const MODIFIED = "2026-12-11";

const TERMS = [
  /* ==================================================================
     1 · Rug pull
     ================================================================== */
  {
    slug: "rug-pull",
    term: "Rug Pull",
    short: "Rug pull",
    title: "Rug Pull on Solana: What It Means and How to Check It",
    desc: "What a rug pull is on Solana, the three on-chain ways one happens, and the free checks — LP lock, mint and freeze authority, dev wallet — that expose each one.",
    keywords: "rug pull solana, solana rug check, what is a rug pull, lp removed solana, rug pull meaning crypto, solana rug pull check free",
    eyebrow: "Glossary 01 · Exit risk",
    h1: "Rug pull",
    lede: "A rug pull is the moment the people who control a token take the value out of it and leave everyone else holding the bag. On Solana it is rarely a mystery: the pool, the mint and the creator's wallet are all public, and the three ways a rug happens each leave a trace you can read before you buy.",
    definition: "A rug pull is an exit in which a token's creators or largest holders remove the liquidity, print supply, or block selling, leaving other buyers with an asset they cannot sell at a fair price.",
    quick: {
      head: "If you only check one thing, check who can remove the pool",
      lines: [
        "<b>A rug is an exit, not a chart pattern.</b> The price falling is the symptom; the cause is liquidity leaving, supply being printed, or selling being blocked.",
        "<b>Three mechanics cover almost every case:</b> the LP is pulled, the mint authority prints and dumps, or a freeze / transfer control stops you selling.",
        "<b>LP burned is the strongest single signal</b> — burned liquidity cannot be withdrawn, only traded against. Locked is weaker than burned, and unlocked is a countdown.",
        "<b>RugCheck's score is a starting point, not a verdict.</b> It reads contract permissions; it cannot read intent, and a clean contract can still dump on you.",
      ],
    },
    sections: [
      {
        h2: "What a rug pull is, precisely",
        blocks: [
          { p: "In a normal market, the price falls because sellers accept lower prices. In a rug pull, the price falls because the thing that made the price meaningful was taken away: the pool's liquidity, the supply cap, or your ability to sell at all. That distinction matters, because a token can lose 80% honestly and a token can be rugged while its chart still looks flat." },
          { p: "Four shapes account for nearly everything called a rug:" },
          { ul: [
            "<b>The liquidity pull.</b> The team holds the LP tokens that represent ownership of the pool, then withdraws them. The token still exists, the chart shows a cliff, and there is suddenly nothing to sell into.",
            "<b>The supply print.</b> The mint authority was never revoked, so the team mints new tokens to itself and sells them into the pool until the pool is empty.",
            "<b>The control rug.</b> A freeze authority or a Token-2022 extension (a <a href=\"permanent-delegate.html\">permanent delegate</a>, a transfer hook, a 100% transfer fee) makes your tokens unsellable while buying still works.",
            "<b>The slow rug.</b> No single dramatic event: the creator and early wallets sell into every rally, for weeks. The chart bleeds and nobody can point to one transaction.",
          ] },
          { note: "The useful question is not \"is this a scam?\" but \"what can the people who control this token still do to me?\" Every one of those powers is readable on chain before you buy." },
        ],
      },
      {
        h2: "How a rug shows up on chain",
        blocks: [
          { p: "A rug needs a permission. Solana gives token creators exactly three that matter: the LP tokens, the mint authority, and the freeze authority (plus the Token-2022 extensions, which are their own category). If all three are neutralised, the classic rug is off the table and the remaining risk is ordinary market risk." },
          { p: "The LP tokens are the important one, because liquidity is what turns a token into money. On an AMM the pool holds two assets and pays out LP tokens that represent a share of it. Whoever holds those LP tokens can redeem them for the pool at any time — that is the withdrawal everyone calls \"pulling the rug\". Burning the LP tokens sends them to an address nobody controls, so the pool can never be redeemed, only traded against." },
          { p: "Mint and freeze authority live in the mint account itself, which is why they are visible to any explorer. A mint authority that is not revoked can create supply from nothing; a freeze authority that is not revoked can freeze any holder's token account, which stops that holder selling. Both are single fields you can read in one click." },
        ],
      },
      {
        h2: "Checking a token for rug risk in about a minute",
        blocks: [
          { p: "Start with the contract, not the chart. Open the token in a free checker such as the <a href=\"https://autocatsol.com/?ca=\">AutoCat terminal</a> or RugCheck, paste the mint, and read four fields in this order: LP locked or burned, mint authority, freeze authority, and the top-holder concentration. Each answers a different question, and the order matters — an unlocked LP makes everything else academic." },
          { p: "Then look at the wallet, not the field. RugCheck tells you what the contract allows; the creator's wallet tells you what happened. Find the first buyer or the deployer, open its token accounts on Solscan, and see whether it still holds the supply it started with. A creator who has been selling for three days is a slow rug in progress even if every authority is revoked." },
          { fine: "Free sources used here: RugCheck's public report for mint and freeze authority, LP lock and flags; DexScreener for pool depth; Solscan for the LP wallet and the deployer's transaction history. AutoCat reads the same free feeds and prints them with their source." },
        ],
      },
      {
        h2: "What a rug check cannot tell you",
        blocks: [
          { p: "A clean contract is not a safe trade. Rug checks read permissions; they cannot read promises, partnerships, unlock agreements, or the intent of a wallet that still holds 15% of supply. They also cannot see the future: a team can revoke every authority, trade honestly for a month, and dump in week five." },
          { p: "The other limit is definitional. Most losses on Solana are not rugs — they are ordinary collapses on tokens that were honestly launched and honestly sold. A token with no mint authority, burned LP and a distributed holder base can still fall 90% because nobody wants to buy it. Public data can tell you which risks are structural; it cannot tell you which token will work." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["LP unlocked or held by one wallet", "The pool can be withdrawn in one transaction", "Highest — nothing else matters until this changes"],
            ["Mint authority still open", "Supply can be printed and sold into the pool", "High — dilution without warning"],
            ["Freeze authority still open", "Your account can be frozen, so you cannot sell", "High — this is a sell-block, not a price risk"],
            ["Token-2022 with a permanent delegate or transfer hook", "A third party can move or block your tokens", "High — read the extension list before buying"],
            ["Creator wallet still holds a large share and is selling", "Slow rug in progress", "Medium — the chart will bleed, not cliff"],
            ["RugCheck score low but pool depth tiny", "No contract risk, no exit liquidity either", "Medium — slippage will do what a rug would"],
          ] } },
          { fine: "Thresholds are conventions, not rules. A team can hold 10% and be honest; a team can hold 1% and still ruin the pool with a mint authority. Read the permission, then read the behaviour." },
        ],
      },
    ],
    verify: {
      name: "Check any Solana token for rug risk",
      intro: "Four free steps, in this order, using public data only.",
      steps: [
        ["Read the LP state", "Open the token's report in RugCheck or the AutoCat terminal and find the markets section. It prints whether the LP is burned, locked (and until when) or unlocked, and which wallet holds it. An unlocked pool controlled by one wallet is the whole answer."],
        ["Read the two authorities", "On the same report, mint authority and freeze authority each show either revoked or open. Open means the power still exists. Follow any open authority to its address and check whether it is a single wallet or a multisig."],
        ["Read the extensions if it is Token-2022", "If the mint belongs to the Token-2022 program, list its extensions: permanent delegate, transfer hook, transfer fee, non-transferable. Any of them can override normal selling, so they belong in the same breath as a freeze authority."],
        ["Read the creator's wallet", "Copy the deployer or first buyer address into Solscan, open its token holdings, and check whether the supply it started with is still there. Then look at its recent transactions for sells into the pool."],
      ],
    },
    tools: [
      ["176-tool terminal", "Paste any mint and read its authorities, LP and bundle in one screen", "https://autocatsol.com/"],
      ["Live token scans", "%SCANS% tokens with the same risk table already filled in", "/scan/"],
      ["12-point rug checklist", "The longer version of this page in the research library", "/guides.html#rug-checklist"],
      ["RugCheck vs AutoCat", "What each free checker sees, and what it misses", "/compare/rugcheck-vs-autocat.html"],
    ],
    related: ["mint-authority", "lp-burn", "honeypot"],
    faq: [
      ["Is a token with burned LP safe from a rug?", "Burned LP removes the most common rug, because nobody can redeem the pool. It does not remove the others: an open mint authority can still print supply and sell it into the burned pool, a freeze authority can still block your account, and the creator can still sell whatever they hold. Burned LP means \"the pool cannot be withdrawn\", not \"the token is safe\"."],
      ["Can a rug pull happen weeks after launch?", "Yes, and that is the common case. Authorities can be revoked on day one and the team can still sell a large early allocation for months — the slow rug. The contract stays clean and the chart bleeds. This is why checking the deployer's remaining holdings and recent sells matters as much as checking the mint."],
      ["Does a low RugCheck score mean the token will not rug?", "No. RugCheck scores contract-level hazards: mint authority, freeze authority, LP state and similar flags. It does not model intent, off-chain promises, future unlocks or ordinary price collapse. A perfect score on a token with no buyers is still a token with no buyers."],
      ["What is the fastest free way to check a token for a rug?", "Paste the mint into a free terminal that reads RugCheck and DexScreener together, such as AutoCat. Four fields decide most of it: LP burned or locked, mint authority, freeze authority and pool depth. It takes about a minute and costs nothing."],
    ],
  },

  /* ==================================================================
     2 · Bundler
     ================================================================== */
  {
    slug: "bundler",
    term: "Bundler",
    short: "Bundler",
    title: "Bundler Wallets on Solana: How a Launch Gets Bundled",
    desc: "What a bundler is on Solana, how a launch team splits one position across many wallets in the first slot, and three free signals that expose the bundle.",
    keywords: "solana bundler, bundled wallets solana, what is a bundler crypto, bundle check solana, solana launch bundle, bundler meaning memecoin",
    eyebrow: "Glossary 02 · Launch forensics",
    h1: "Bundler",
    lede: "A bundler is a tool — or a person using one — that buys a new Solana token from many wallets at once, in the same slot, so that one position looks like a crowd. The wallets are real, the buys are real, and the holder list looks healthy. The supply is still in one hand.",
    definition: "A bundler is software that fires many pre-signed buys into the same Solana slot, or a launch team using it to hold a large share of a new token across wallets that appear independent.",
    quick: {
      head: "If you only check one thing, check who paid each wallet's first fee",
      lines: [
        "<b>A bundle is one buy split many ways</b>, usually in the launch slot, so no single wallet looks large.",
        "<b>The strongest signal is funding.</b> Wallets created in one batch from one source were made by one person.",
        "<b>Second strongest is timing.</b> Many buys in the same slot means the transactions were signed before the pool existed.",
        "<b>What matters is the remainder.</b> A bundle that already sold is an overhang gone; a bundle still holding is a wall above your entry.",
      ],
    },
    sections: [
      {
        h2: "What a bundler does",
        blocks: [
          { p: "Solana confirms blocks in slots of roughly 400 milliseconds, and a launchpad can open a pool and let anyone trade inside the same slot. A team that wants a large early position has a problem: buying 25% of supply from one wallet is visible, and it spooks buyers. The bundler solves it by splitting the buy into twenty or fifty transactions, signing them all in advance, and firing them together as the pool opens." },
          { p: "On chain this looks like twenty separate wallets that all happened to buy in the first second, often for round amounts, often with identical compute limits. The transaction graph gives it away: the wallets were funded minutes earlier from one address, or from a handful of fresh wallets funded from one address." },
          { p: "Bundling is not automatically fraud. Teams bundle to stop external snipers eating their first candle, and a launchpad's own migration can look bundled because it is one transaction moving many accounts. The question a trader cares about is not whether a bundle happened — assume some did — but how much supply it still controls and at what price it bought." },
        ],
      },
      {
        h2: "How a bundle shows up on chain",
        blocks: [
          { ul: [
            "<b>Same-slot buys.</b> Several buys share one slot number, all before any organic-looking trade. Identical slot numbers are the tell, not identical seconds.",
            "<b>Shared first fee payer.</b> Every wallet's earliest transaction was paid for by the same address, or by wallets funded from it in one batch.",
            "<b>Identical size and settings.</b> Round buys, the same priority fee, the same compute unit limit, the same slippage — one script with one config.",
            "<b>One sell pattern.</b> When the bundle exits, the wallets sell in the same order and often in the same slot, too.",
          ] },
          { p: "AutoCat's bundle X-ray groups first buyers by shared funding and by slot, then prints each group's remaining holding as a share of supply. The <a href=\"/#bubblePanel\">bubble map</a> draws the same relationship as lines between wallets, which is easier to read than a table once there are thirty of them." },
        ],
      },
      {
        h2: "Checking a launch for a bundle",
        blocks: [
          { p: "Open the token's earliest transactions on Solscan or in the terminal's bundle panel. Sort by time, look at the first slot with more than a handful of buys, and count how many of those wallets are still holding. Then follow two of them back to their first incoming transfer: if both were funded by the same address, you have the stem." },
          { p: "The number to carry forward is not the count of wallets. It is the bundled supply still held, as a percentage. A bundle that bought 30% and sold 25% leaves a 5% overhang — annoying but survivable. A bundle that bought 30% and still holds it all is a wall that can be sold into any rally." },
          { fine: "Free sources: Solscan for slots, fee payers and first transfers; DexScreener for when the pool opened; AutoCat for the grouped view with the remaining share already computed." },
        ],
      },
      {
        h2: "What bundle detection cannot prove",
        blocks: [
          { p: "It cannot prove intent, and it cannot prove coordination for wallets funded separately days apart. A determined team funds each wallet from a different exchange withdrawal at a different time; the bundle is real and the graph is clean. Detection degrades exactly where the effort goes up." },
          { p: "It also cannot tell you the bundle will dump. Plenty of bundled launches run because the team keeps holding and marketing works. What the bundle guarantees is a price advantage: those wallets paid a fraction of your entry and can exit before you without the chart noticing. Size your position with that in mind rather than treating the bundle as an automatic no." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How to read it"], rows: [
            ["A dozen buys in the pool's first slot", "Pre-signed bundle at launch", "Count how much of it is still held"],
            ["Early wallets funded in one batch", "One owner, many wallets", "Follow the funder's other outgoing transfers"],
            ["Identical buy sizes and fees", "One script, one config", "Corroborates the funding trace"],
            ["Bundled share above a quarter of supply, still held", "A large overhang above your entry", "Treat every rally as their exit window"],
            ["Bundled wallets already sold", "Overhang removed", "Less dangerous, but the chart has absorbed the sell"],
            ["No bundle at all, but one wallet holds most supply", "Concentration without the disguise", "Same risk, easier to see"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check a Solana launch for a bundle",
      intro: "Four steps on free public data. The first two decide most cases.",
      steps: [
        ["Find the launch slot", "Open the token on DexScreener to see when the deepest pool opened, then open that pool's first transactions on Solscan. The launch slot is the block where the first trade against the new pool landed."],
        ["Count the same-slot buyers", "List every buy in that slot and the next two. Several wallets above the minimum size, all before organic flow, is a bundle. Note their sizes — near-identical sizes suggest one config."],
        ["Trace the funding", "For two or three of those wallets, open their first incoming SOL transfer and copy the sender. If the senders match, or were themselves funded from one address minutes earlier, the wallets share an owner."],
        ["Measure what is left", "Compare each bundled wallet's current token balance with what it bought. The sum still held, as a share of supply, is the overhang. That number, not the wallet count, is what you are trading against."],
      ],
    },
    tools: [
      ["Bundle X-ray", "Groups first buyers by funding and slot, then prints the remaining share", "https://autocatsol.com/#bubblePanel"],
      ["176-tool terminal", "Paste a mint and get the bundle view with the rest of the scan", "https://autocatsol.com/"],
      ["Spot a Solana bundler", "The full six-signal guide behind this page", "/guides/how-to-spot-solana-bundler.html"],
      ["Live token scans", "See the same layout on %SCANS% tokens", "/scan/"],
    ],
    related: ["sniper-bot", "sybil-cluster", "dev-sell"],
    faq: [
      ["Is bundling illegal or always a scam?", "No. Bundling is a trading technique: a team signs many buys in advance so they land together. Teams do it to keep snipers from taking the launch, and launchpad migrations can look bundled because one transaction moves many accounts. It becomes a problem for buyers when the bundled share is large and still held, because those wallets paid far less and can exit first."],
      ["How many wallets make a bundle?", "There is no threshold. Two wallets funded together and buying in one slot are a bundle of two; fifty are a bundle of fifty. What matters is the supply they control and whether they still hold it, not the number of addresses involved."],
      ["Can a bundle be hidden?", "Partly. A team can fund each wallet separately, from different sources, at different times, and use different sizes and fees. That defeats the cheap signatures — shared funder, identical config — but usually not the behavioural one: wallets that buy together tend to sell together, in the same order, into the same rally."],
      ["Does a bundle mean the price will fall?", "Not by itself. A bundled launch can run for weeks if the team holds and the market is there. What the bundle guarantees is that a large share of supply sits with people whose entry price is far below yours and who can sell before you without moving the chart much."],
    ],
  },

  /* ==================================================================
     3 · Mint authority
     ================================================================== */
  {
    slug: "mint-authority",
    term: "Mint Authority",
    short: "Mint authority",
    title: "Mint Authority on Solana: What It Can Still Do to You",
    desc: "Mint authority is the key that can create new token supply out of nothing. How to read it free, why revoked is the only safe state, and what it still cannot tell you.",
    keywords: "mint authority solana, what is mint authority, revoke mint authority, solana token mint authority check, mint authority meaning, solana token supply",
    eyebrow: "Glossary 03 · Supply control",
    h1: "Mint authority",
    lede: "Every Solana token has a mint account, and that account may name an authority allowed to create more of the token at will. If the field is empty, supply is fixed forever. If it is not, someone can dilute you at any moment — and the dilution does not need your permission or a vote.",
    definition: "Mint authority is the address permitted by a Solana token's mint account to create new supply; while it exists, the token's supply is not fixed.",
    quick: {
      head: "If you only check one thing, check whether the field is empty",
      lines: [
        "<b>Mint authority is a permission, not a balance.</b> It can create tokens from nothing and sell them into the pool.",
        "<b>Revoked means the field is empty</b> and supply is capped for good. This is a one-way action — it cannot be restored.",
        "<b>Still open means unlimited dilution</b>, even if nobody has used it yet. Intent is not visible; the capability is.",
        "<b>A multisig authority is better than one wallet</b> but still an authority: check the threshold and who holds the keys.",
      ],
    },
    sections: [
      {
        h2: "What the mint authority is",
        blocks: [
          { p: "On Solana, a token is not a contract with code you have to trust; it is an account owned by the token program. The mint account stores the supply, the decimals, and optionally two authorities: one that may mint new supply, one that may freeze accounts. Both are plain addresses, readable by anyone, and both are visible on the token's explorer page." },
          { p: "If a mint authority is set, that address can call the token program's mint instruction and increase total supply by any amount. The new tokens land in an account the authority chooses. There is no cap, no timelock and no notification — the first thing holders see is usually the price." },
          { p: "Revoking means submitting a transaction that sets the authority to none. It is permanent: the token program offers no way to set it back. That is why \"mint authority revoked\" is one of the few genuinely meaningful safety claims in this market, and why you should verify it yourself rather than believe a badge." },
        ],
      },
      {
        h2: "How it shows up on chain",
        blocks: [
          { p: "In RugCheck's report the field is printed as mint authority: either an address (open) or nothing (revoked). In the AutoCat terminal the same field appears in the scan card and in the risk table, with the address clickable. On Solscan or the Solana Explorer, open the mint address and look for \"Mint Authority\" in the overview — the value is either a base58 address or absent." },
          { p: "Token-2022 mints can carry extensions that change the picture. A mint with a permanent delegate can move tokens without a mint authority; a transfer hook can block transfers; an interest-bearing extension changes balances. If the mint's program is Token-2022 rather than the original token program, read the extension list before deciding the authorities are the whole story." },
          { fine: "Free sources: RugCheck /v1/tokens/&lt;mint&gt;/report (mintAuthority), Solscan token page, Solana Explorer mint account. All three print the same field from the same account." },
        ],
      },
      {
        h2: "Checking mint authority in four steps",
        blocks: [
          { p: "The check itself takes seconds; the interpretation is what matters. Read the field, then ask what the holder of that address could do today, then ask whether they have done it before." },
          { ol: [
            "Paste the mint into the terminal or RugCheck and find the mint authority row.",
            "If it shows an address, copy it and look it up: a single wallet, a multisig, or a program such as a launchpad's migration authority.",
            "If it is a multisig, read the threshold — 2-of-3 held by one team is not meaningfully safer than one key.",
            "If it is revoked, the supply is fixed; move on to the freeze authority and the LP, which are different risks.",
          ] },
        ],
      },
      {
        h2: "What the field cannot tell you",
        blocks: [
          { p: "A revoked mint authority says supply cannot grow. It says nothing about how much of the existing supply one wallet holds, whether that wallet is selling, or whether the pool is deep enough to absorb a sell. Supply cap and price support are unrelated facts." },
          { p: "An open mint authority, meanwhile, is not proof of a plan to print. Many live tokens keep one for emissions, bridges or a treasury, and some of those are legitimate. But the risk is asymmetric: you cannot see the print coming, and the person who can do it does not need to ask you. Price it as a permission held over your position, and size accordingly." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Mint authority is a single fresh wallet", "Unlimited dilution, one key", "Treat supply as uncapped"],
            ["Mint authority is a multisig with a low threshold", "Unlimited dilution, a few keys", "Check who holds them; still uncapped"],
            ["Mint authority is a launchpad program", "Usually migration or fee logic", "Read what that program does before assuming it is benign"],
            ["Mint authority revoked, token-2022 with a permanent delegate", "Supply fixed, but tokens can still be moved or burned", "Read the extension list, not just the authority"],
            ["Authority revoked days after launch, after large mints", "Supply was already printed", "Compare supply now with supply at launch"],
            ["Authority revoked and supply stable since launch", "The one clean state", "Move on to LP, concentration and the creator's wallet"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Verify a token's mint authority",
      intro: "Four checks on free public data. The last one catches what the field alone misses.",
      steps: [
        ["Read the field", "Open RugCheck's report for the mint, or the AutoCat scan card, and find mint authority. It is either an address or empty. Empty means revoked."],
        ["Identify the holder", "If there is an address, open it in Solscan. A wallet means one key; a multisig shows as a program account with its own configuration; a launchpad authority is identifiable by its program id."],
        ["Compare supply over time", "Open the mint account's history and look at mint instructions. Supply that jumped after launch, before the authority was revoked, means tokens were already printed — check who received them."],
        ["Check the token program", "If the mint is owned by Token-2022, list its extensions. Permanent delegate, transfer hook, transfer fee and non-transferable each add a power that a revoked mint authority does not remove."],
      ],
    },
    tools: [
      ["176-tool terminal", "Shows mint authority, supply history and the rest of the contract in one screen", "https://autocatsol.com/"],
      ["Token-2022 freeze risks", "Why the extension list matters as much as the authority fields", "/guides/token-2022-freeze-authority-risks.html"],
      ["RugCheck vs AutoCat", "What each free checker prints for authorities, side by side", "/compare/rugcheck-vs-autocat.html"],
      ["Live token scans", "See the authority rows on %SCANS% real tokens", "/scan/"],
    ],
    related: ["freeze-authority", "token-2022", "permanent-delegate"],
    faq: [
      ["Can a revoked mint authority be restored?", "No. Revoking sets the mint's authority field to none, and the token program has no instruction that sets it back. That permanence is what makes \"mint authority revoked\" worth checking, and why a project that revokes it usually announces the transaction rather than asking you to trust a badge."],
      ["What happens if a team mints new tokens?", "Total supply increases and the new tokens arrive in an account the authority chooses. If they are sold into the pool, the price falls and every existing holder is diluted in the same transaction. Holders are not notified and do not get a vote; the first signal is usually the chart."],
      ["Is an open mint authority always a rug?", "No. Some tokens keep one for emissions, treasury operations or bridges, and some of those are run honestly. But the capability is asymmetric: the holder can dilute you without warning, and you cannot see the intent. Treat it as a permission priced against your position rather than as proof of fraud."],
      ["How do I check mint authority for free?", "Paste the mint into RugCheck's public report or the AutoCat terminal and read the mint authority row; both read the mint account directly. To confirm independently, open the mint on Solscan or the Solana Explorer, where the authority is part of the account overview. It takes seconds and needs no wallet or sign-up."],
    ],
  },

  /* ==================================================================
     4 · Freeze authority
     ================================================================== */
  {
    slug: "freeze-authority",
    term: "Freeze Authority",
    short: "Freeze authority",
    title: "Freeze Authority: Why a Token You Bought Cannot Be Sold",
    desc: "Freeze authority lets one address freeze any holder's token account on Solana, so their tokens cannot move. How to read it free and why revoked is the only safe state.",
    keywords: "freeze authority solana, what is freeze authority, solana token frozen, freeze authority check, cannot sell solana token, revoke freeze authority",
    eyebrow: "Glossary 04 · Sell risk",
    h1: "Freeze authority",
    lede: "A freeze authority is the power to switch a holder's token account off. The tokens stay in the wallet, the balance still shows on chain, and every attempt to sell fails. It is the cleanest way to turn a bad trade into a total loss without touching the price, and it is a single field you can read before buying.",
    definition: "Freeze authority is the address permitted by a Solana token's mint account to freeze a token account, blocking that holder from sending or selling until it is thawed.",
    quick: {
      head: "If you only check one thing, check that nobody can freeze you",
      lines: [
        "<b>A freeze is not a price event.</b> Your balance stays visible; the transfer instruction is simply rejected while the account is frozen.",
        "<b>Revoked is the only safe state.</b> An open freeze authority is a sell-block that can be used at any time, on any holder.",
        "<b>It is separate from mint authority.</b> A token can have fixed supply and still be freezable.",
        "<b>Token-2022 adds more ways to block a transfer</b>, so read the extension list too, not just this field.",
      ],
    },
    sections: [
      {
        h2: "What the freeze authority can do",
        blocks: [
          { p: "The token program gives a mint an optional freeze authority. That address can issue a freeze instruction against any token account of that mint. A frozen account can still receive tokens in most configurations, but it cannot send them: the token program rejects the transfer until the same authority thaws the account. The authority is not obliged to thaw anything, and holders have no recourse on chain." },
          { p: "This is what people mean when they say a token is a honeypot. On EVM chains the trap is usually code in the token contract; on Solana the clean version is just an open freeze authority plus a team that freezes sellers. Nothing in the chart shows it, and the wallet still reads a healthy balance." },
          { p: "Freezing is occasionally legitimate. A regulated issuer may freeze accounts for legal reasons, and a stablecoin-style token may use it as a compliance tool. For a memecoin with no issuer, the only reason to keep the power is to use it." },
        ],
      },
      {
        h2: "How it shows up on chain",
        blocks: [
          { ul: [
            "<b>RugCheck</b> prints freeze authority next to mint authority: an address means open, blank means revoked.",
            "<b>Solscan and the Solana Explorer</b> show \"Freeze Authority\" in the mint account overview, with the address linked.",
            "<b>A transaction view</b> shows a freeze as a token-program instruction with the authority's signature. If you are already frozen, this is how you find out why.",
            "<b>Token-2022 mints</b> may also carry a transfer hook or permanent delegate that blocks or moves tokens without any freeze instruction at all.",
          ] },
          { p: "Because the whole thing is one field, there is no excuse for not checking it. The terminal shows it in the risk table on every scan page, and the scan card names it in the same breath as the mint authority." },
        ],
      },
      {
        h2: "Checking it before you buy",
        blocks: [
          { p: "Read the freeze authority, then read the mint's program. If the program is Token-2022, list the extensions: a transfer hook can return an error on every transfer, a permanent delegate can move your tokens without a freeze, and a transfer fee can tax a sale to nothing. Those are the same class of risk under different names." },
          { ol: [
            "Open the token in RugCheck or the AutoCat terminal and find the freeze authority row.",
            "If it shows an address, open that address: a single wallet is one key, a multisig is several, a program may be a launchpad default.",
            "If the mint is Token-2022, open the extension list and check for transfer hook, permanent delegate and transfer fee.",
            "If you are already holding and cannot sell, look up the failed transaction on Solscan to see whether a freeze is the reason.",
          ] },
        ],
      },
      {
        h2: "What it cannot tell you",
        blocks: [
          { p: "A revoked freeze authority means nobody can freeze your account through this mechanism. It does not mean you can sell at a good price: pool depth and slippage decide that, and a token with a clean mint can still have a pool too thin to exit. Nor does it cover Token-2022 extensions, which are separate permissions in the same mint." },
          { p: "An open authority is not proof that anyone will use it. Plenty of tokens keep one and never freeze a wallet. But a power that exists can be used on the day the team wants out, and it is used on sellers specifically — the one moment you need the market to work." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Freeze authority is a single wallet", "Any holder can be frozen at will", "Treat the position as unsellable until it is revoked"],
            ["Freeze authority is a multisig", "Several keys can freeze", "Still a sell-block; check who signs"],
            ["Freeze authority revoked", "No freeze path through this field", "Check Token-2022 extensions instead"],
            ["Token-2022 transfer hook present", "Transfers can be rejected by a program", "Read the hook program before buying"],
            ["Token-2022 permanent delegate present", "Tokens can be moved or burned without you", "Same class of risk as a freeze"],
            ["Sells failing while buys succeed", "The honeypot pattern in progress", "Stop buying; check for a freeze on the failed transaction"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check a token's freeze authority",
      intro: "Four checks on free public data, including the Token-2022 case.",
      steps: [
        ["Read the field", "Open the mint in RugCheck or the AutoCat terminal and find freeze authority. An address means the power exists; blank means revoked."],
        ["Identify the holder", "Open the authority address in Solscan. One wallet, a multisig, or a launchpad program each imply a different practical risk."],
        ["Read the mint's program and extensions", "If the mint is owned by Token-2022, list every extension. Transfer hook, permanent delegate and transfer fee can block or tax a sale without a freeze."],
        ["Test the exit before it matters", "Use a sell-impact or slippage simulator on the actual pool to see what your size costs. A clean mint with no depth is its own kind of trap."],
      ],
    },
    tools: [
      ["176-tool terminal", "Freeze authority, mint authority and extensions on one screen", "https://autocatsol.com/"],
      ["Token-2022 freeze risks", "The full guide to extensions that block or tax a sale", "/guides/token-2022-freeze-authority-risks.html"],
      ["Honeypot", "The glossary entry for the buy-but-cannot-sell pattern", "/glossary/honeypot.html"],
      ["Live token scans", "Authority rows filled in on %SCANS% real tokens", "/scan/"],
    ],
    related: ["mint-authority", "token-2022", "honeypot"],
    faq: [
      ["Can a frozen token account be unfrozen by anyone else?", "No. Only the mint's current freeze authority can thaw an account, and it is not obliged to. If the authority is a single wallet, that wallet decides; if it is a multisig, the threshold decides. There is no on-chain appeal, and the token program has no timeout."],
      ["Does a revoked freeze authority mean I can always sell?", "It means no freeze instruction can stop you. It does not guarantee a buyer: a pool with no depth, a Token-2022 transfer hook, or a transfer fee can still make selling impossible or ruinous. Read the extension list and the pool depth as well as the authority field."],
      ["Why would a legitimate token keep a freeze authority?", "Compliance is the usual answer: a regulated issuer may need to freeze accounts on a court order, and a stablecoin-style token may treat it as a safety tool. For a memecoin with no issuer there is no compliance story, which is why an open freeze authority there is read as a sell-block waiting to happen."],
      ["How is a freeze different from a transfer hook?", "A freeze is an explicit instruction from the freeze authority against a specific token account, and it is visible as such. A Token-2022 transfer hook is a program that runs on every transfer and can reject it based on its own rules. Both can stop you selling; the hook does not need a freeze authority at all."],
    ],
  },
  /* ==================================================================
     5 · LP burn
     ================================================================== */
  {
    slug: "lp-burn",
    term: "LP Burn",
    short: "LP burn",
    title: "LP Burn and Liquidity Locks: What They Do and Don't Prove",
    desc: "LP burn sends pool ownership to an address nobody controls; a lock only rents that safety. How to tell burned from locked from unlocked, and what each one still leaves open.",
    keywords: "lp burn solana, lp locked meaning, solana liquidity lock, lp burned check, what is lp burn, lp unlock rug",
    eyebrow: "Glossary 05 · Pool ownership",
    h1: "LP burn",
    lede: "LP burn means sending the pool's ownership tokens to an address that cannot spend them. It removes the single most common rug: nobody can withdraw the liquidity. It does not make a token safe, and the difference between burned, locked and merely \"locked by us\" is where most of the confusion lives.",
    definition: "LP burn is the permanent destruction of a liquidity pool's LP tokens by sending them to an unrecoverable address, so the pool can only be traded against and never withdrawn.",
    quick: {
      head: "If you only check one thing, check whether the pool can still be withdrawn",
      lines: [
        "<b>LP tokens are the deed to the pool.</b> Whoever holds them can redeem the pool's assets at any time.",
        "<b>Burned is permanent.</b> The tokens went to an address with no private key; nothing can redeem them again.",
        "<b>Locked is temporary.</b> A lock has an end date and a custodian; both are worth reading, and either can be worse than they look.",
        "<b>Burned LP caps the pool, not the supply.</b> An open mint authority can still print and sell into it.",
      ],
    },
    sections: [
      {
        h2: "What LP tokens are",
        blocks: [
          { p: "An automated market maker pool holds two assets — usually SOL and the token — and gives the liquidity provider LP tokens that represent a proportional claim on both. On Raydium, Meteora, Orca and most Solana venues the same rule holds: burn or redeem the LP tokens and you take your share of the pool out. Selling the token into the pool is a trade; redeeming the LP is a withdrawal." },
          { p: "That asymmetry is why the LP matters more than any other single field. A trade moves the price along a curve; a withdrawal removes the curve. When a pool is emptied, holders can still see their balance and the token still has a mint, but there is nothing left to sell into at any price." },
          { p: "Burning is the irreversible fix: send the LP tokens to an address whose private key does not exist, such as the well-known incinerator address, and the pool can never be redeemed. Locking is the reversible one: the LP tokens go to a custody program or a third-party locker for a fixed term, after which they come back to someone." },
        ],
      },
      {
        h2: "Burned, locked, unlocked: three different promises",
        blocks: [
          { table: { head: ["State", "What it promises", "What it does not"], rows: [
            ["Burned", "The pool can never be withdrawn by anyone", "Supply can still be printed; the creator can still sell what they hold"],
            ["Locked with a public locker", "The pool stays until the unlock date", "The lock can end, the custodian can be the team, and the unlock is a scheduled exit"],
            ["\"Locked\" with no address or date", "Nothing you can verify", "Treat as unlocked"],
            ["Unlocked, held by the deployer", "The pool can be pulled at any moment", "Everything else is secondary"],
            ["Unlocked but LP sent to a burn-looking address", "Depends on the address", "Check that the address has no key and is not a team wallet"],
          ] } },
          { note: "A lock ending next week is a countdown, not a safety feature. If the team wanted the pool permanent they would have burned it; a lock usually means they intend to get the liquidity back." },
        ],
      },
      {
        h2: "How to check whether the LP is burned",
        blocks: [
          { p: "Find the token's main pool on DexScreener, then open the pool's LP mint on Solscan. The LP supply and its largest holders tell you the state: if the LP supply is held by an address with no transaction history and no key, it is burned; if one wallet holds most of it, that wallet owns the pool." },
          { p: "RugCheck prints a markets section with an LP-locked percentage and the LP owner for each market. AutoCat's scan pages read the same fields and print the deepest pool's state. Where a locker is involved, the percentage comes from the locker's own record — which is a claim by the custodian, not by the chain." },
          { fine: "If two sources disagree, trust the LP mint's holder list on Solscan: it is the chain's own record of who can redeem the pool." },
        ],
      },
      {
        h2: "What a burn does not cover",
        blocks: [
          { p: "A burned pool with an open mint authority is still printable: the team can mint supply and sell it into the burned pool until the pool is drained. A burned pool with a large creator allocation is still a slow rug: the creator sells into every rally. And a burned pool with tiny depth is still an exit problem — your sell moves the price more than any rug would." },
          { p: "There is also a subtle case: burning the LP of one pool says nothing about the others. A token can have five pools; the burned one may be a decoy with $2,000 in it while the real depth sits in an unlocked pool the team controls. Check the pool you would actually trade in." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How to read it"], rows: [
            ["LP burned, mint authority revoked", "No withdrawal and no printing", "The cleanest pool state available"],
            ["LP burned, mint authority open", "Pool is safe, supply is not", "Dilution risk remains"],
            ["LP locked until a near date", "A scheduled exit", "Price the unlock into your hold time"],
            ["LP locked by an address the team controls", "A lock in name only", "Treat as unlocked"],
            ["LP unlocked and one wallet holds it", "The classic rug setup", "Do not buy until it changes"],
            ["Deep pool burned, but a second pool is not", "Depth may be somewhere else", "Check the pool you would actually exit into"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check whether a Solana pool's LP is burned",
      intro: "Four steps using DexScreener, Solscan and a free checker.",
      steps: [
        ["Find the pool you would trade in", "Open the token on DexScreener and note the deepest Solana pair and its venue. That pool, not any other, is the one your exit depends on."],
        ["Open the LP mint", "From the pool page, open the LP token's mint on Solscan. Look at total supply and the top holders of that LP mint."],
        ["Read the holder", "If the largest LP holder is an address with no outgoing transfers and no key, the LP is burned. If it is a wallet or a locker contract, note the address and the share it holds."],
        ["Cross-check the report", "Compare with RugCheck's markets section, which prints the LP-locked percentage and owner per market. Where they disagree, the on-chain holder list wins."],
      ],
    },
    tools: [
      ["176-tool terminal", "Reads LP state, mint authority and pool depth together", "https://autocatsol.com/"],
      ["Pool depth and slippage", "What your exit actually costs at each size", "/glossary/liquidity-depth.html"],
      ["Rug pull", "The other ways value leaves a token", "/glossary/rug-pull.html"],
      ["Live token scans", "LP state printed on %SCANS% token pages", "/scan/"],
    ],
    related: ["rug-pull", "liquidity-depth", "mint-authority"],
    faq: [
      ["Is burned LP the same as a locked LP?", "No. Burning destroys the LP tokens at an address nobody controls, permanently; the pool can never be redeemed. Locking moves them to a custodian for a fixed term, after which they return to someone. A burn is a one-way door and a lock is a calendar, so a lock ending soon is closer to unlocked than to burned."],
      ["Can a token rug after the LP is burned?", "Yes, through supply or behaviour rather than withdrawal. An open mint authority can print tokens and sell them into the burned pool; a creator holding a large allocation can sell for weeks; a freeze authority can block holders. Burning the LP removes one rug, not all of them."],
      ["What is the incinerator address?", "It is a well-known Solana address used to destroy tokens: it has no private key, so anything sent there is unrecoverable. Sending LP tokens to it is the standard way to prove the pool can never be withdrawn. Verify the address before trusting a claim — a lookalike address controlled by the team proves nothing."],
      ["Does a high LP-locked percentage mean the token is safe?", "Only that the pool cannot be withdrawn for the lock term, and only if the percentage comes from a custodian you can check. It says nothing about supply, concentration or depth elsewhere. Read the LP state beside the mint and freeze authority rather than on its own."],
    ],
  },

  /* ==================================================================
     6 · Slippage
     ================================================================== */
  {
    slug: "slippage",
    term: "Slippage",
    short: "Slippage",
    title: "Slippage on Solana: Price Impact, Tolerance and Real Cost",
    desc: "Slippage is the gap between the quote and the fill. How AMM price impact is calculated, why tolerance is not the same as impact, and how to price your exit before you buy.",
    keywords: "slippage solana, what is slippage crypto, price impact vs slippage, solana slippage calculator, amm slippage formula, slippage tolerance meaning",
    eyebrow: "Glossary 06 · Execution cost",
    h1: "Slippage",
    lede: "Slippage is the difference between the price a trade was quoted at and the price it actually got. On an automated market maker it is not an accident: the pool pays out along a curve, and the size of your order relative to the pool decides how far along that curve you push it. Slippage tolerance is a separate thing — a limit you set, not a cost you pay.",
    definition: "Slippage is the difference between the expected and executed price of a trade, caused by your own order moving an AMM pool and by other orders landing first.",
    quick: {
      head: "If you only check one thing, check your size against the pool",
      lines: [
        "<b>Price impact is arithmetic, not bad luck.</b> On a constant-product pool, doubling your order does not double the cost — it roughly quadruples the impact.",
        "<b>Tolerance is a limit, not a fee.</b> Setting 5% does not charge 5%; it allows the fill to be up to 5% worse before the transaction reverts.",
        "<b>Liquidity depth is the real variable.</b> A $2M pool and a $20,000 pool quote the same token very differently.",
        "<b>Round trips pay twice.</b> You pay impact on the way in and again on the way out, so a token must rise more than both to break even.",
      ],
    },
    sections: [
      {
        h2: "Two different numbers called slippage",
        blocks: [
          { p: "Price impact is what your own order does to the pool. A constant-product AMM holds reserves of two assets and prices them by a formula; a large buy takes more of the scarce side, so each unit costs more than the last. The average price you pay is worse than the quote you saw before the trade, and the gap grows faster than your size." },
          { p: "Slippage tolerance is the maximum worse price you will accept before the transaction fails. Set it too low and your buy reverts when the pool moves; set it too high and a sandwich or a fast pool will fill you at the worst edge of your limit. It is a guard rail, not a cost — but on a thin pool the guard rail is the only thing between you and an absurd fill." },
          { p: "A third number, fee, is separate again: the venue's swap fee and any Token-2022 transfer fee come out of the trade on top of price impact. A 1% transfer fee on both sides is 2% of your round trip before the pool has moved at all." },
        ],
      },
      {
        h2: "The arithmetic, without the hand-waving",
        blocks: [
          { p: "For a constant-product pool with reserves x and y, selling an amount dx of x returns dy = (y · dx) / (x + dx). The average execution price is dy/dx, which is always worse than y/x, and the gap is roughly proportional to dx/x. That is why impact explodes as your order approaches the pool's size: at 1% of the reserve the impact is about 1%, at 10% it is about 10%, and the second 10% costs far more than the first." },
          { p: "Concentrated-liquidity pools change the shape but not the direction: depth is concentrated in a range, so a trade that stays inside the active range costs little and a trade that crosses out of it costs a lot. The practical rule is the same — measure your size against the depth at the price you are trading." },
          { fine: "The <a href=\"/guides/calculate-amm-slippage-before-selling.html\">slippage guide</a> works the formula with real numbers, and the terminal's slippage simulator applies it to the pool you paste in." },
        ],
      },
      {
        h2: "How to price a trade before you send it",
        blocks: [
          { ol: [
            "Open the pool on DexScreener and read its liquidity, not the token's market cap.",
            "Put your actual order size into a depth ladder or slippage simulator and read the average fill and the impact.",
            "Add the venue fee and any token transfer fee to get the true round-trip cost.",
            "Set tolerance just above the measured impact so the trade fills only if the pool is still what you priced, and no higher.",
          ] },
          { p: "Do it in both directions. The exit impact is what decides whether a trade was ever profitable: a token that must rise 8% before you break even is a different trade from one that must rise 1%." },
        ],
      },
      {
        h2: "What slippage numbers cannot tell you",
        blocks: [
          { p: "A simulated impact is a snapshot. Pools change between quote and fill, and on a busy launch the depth you measured may be gone by the time your transaction lands. A simulator also cannot see pending orders: on Solana the leader schedules transactions, and a bundle can move the price between your quote and your fill in the same slot." },
          { p: "Finally, low impact is not safety. A deep, honest pool on a token nobody wants will still fall; a shallow pool on a token everyone wants will still cost you a fortune to exit. Slippage prices the exit, not the asset." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Your order is more than ~2% of pool depth", "Impact starts to dominate the trade", "Split the order or size down"],
            ["Tolerance set at 10-50% \"to be safe\"", "A sandwich or a moving pool fills you at the worst edge", "Measure impact and set tolerance just above it"],
            ["Liquidity under a few thousand dollars", "Any real sell moves the price badly", "Treat the position as illiquid"],
            ["Token-2022 with a transfer fee", "A second cost on every transfer", "Add it to both legs of the round trip"],
            ["Quote keeps failing on a volatile token", "Your tolerance is below the pool's real movement", "Raise slightly or wait; do not disable the guard"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Measure slippage before you trade",
      intro: "Four free steps that turn a feeling into a number.",
      steps: [
        ["Read pool depth", "Open the token's deepest Solana pair on DexScreener and note the liquidity figure. That, not market cap, is what your order trades against."],
        ["Size the order against it", "Enter your real order size into the AutoCat depth ladder or a constant-product calculator. Read the average fill price and the impact percentage."],
        ["Add the fees", "Add the venue swap fee and, if the mint is Token-2022, the transfer fee. Repeat for the sell leg to get the true round-trip cost."],
        ["Set tolerance from the number", "Set slippage tolerance just above the measured impact. A tolerance far above it is not extra safety; it is permission for a worse fill."],
      ],
    },
    tools: [
      ["Slippage simulator", "Applies the AMM formula to the pool you paste in", "https://autocatsol.com/"],
      ["Calculate AMM slippage", "The formula with worked examples, before you sell", "/guides/calculate-amm-slippage-before-selling.html"],
      ["Liquidity depth", "Why the same order costs more on some pools", "/glossary/liquidity-depth.html"],
      ["Live token scans", "Pool depth printed for %SCANS% tokens", "/scan/"],
    ],
    related: ["liquidity-depth", "mev-sandwich", "priority-fee"],
    faq: [
      ["What is the difference between slippage and price impact?", "Price impact is the cost your own order creates by moving the pool along its curve; it is arithmetic and predictable from size and depth. Slippage is the total gap between expected and executed price, which includes your impact plus anything that moved the pool between quote and fill. Tolerance is the limit you set on that gap, not a charge."],
      ["Why does my 1 SOL buy cost more on one token than another?", "Because the pools differ in depth. A 1 SOL order in a deep pool is a small fraction of the reserve; the same order in a thin pool is a large fraction, and impact grows faster than size. The token's price has nothing to do with it — the pool's depth does."],
      ["Should I set slippage tolerance high to make sure the trade fills?", "No. A tolerance far above the measured impact does not improve the fill; it only removes the protection that stops a transaction filling at a much worse price. Measure the impact, then set tolerance just above it. If a trade keeps reverting, the pool is moving faster than you priced, which is information."],
      ["Does slippage matter on the way out as well as the way in?", "It matters more, because the exit is the moment you need the pool to work. Both legs pay impact, so a token must rise by more than the sum of both impacts and all fees before the round trip breaks even. Price the exit before you buy, not after."],
    ],
  },

  /* ==================================================================
     7 · MEV / sandwich attack
     ================================================================== */
  {
    slug: "mev-sandwich",
    term: "MEV / Sandwich Attack",
    short: "MEV sandwich",
    title: "MEV and Sandwich Attacks on Solana: How They Work",
    desc: "MEV is profit taken by reordering transactions. How sandwich attacks work on Solana, why Jito bundles changed the game, and the settings that shrink the window.",
    keywords: "mev solana, sandwich attack solana, what is mev, solana frontrun, jito bundle mev, mev sandwich meaning, solana transaction ordering",
    eyebrow: "Glossary 07 · Order flow",
    h1: "MEV / sandwich attack",
    lede: "MEV is the profit available to whoever decides the order of transactions. A sandwich attack is its most visible form: a bot buys in front of your trade and sells behind it, and your slippage pays for both legs. Solana's ordering rules and Jito's bundle market make the mechanics different from Ethereum's, but the cost to you is the same.",
    definition: "MEV (maximal extractable value) is profit earned by reordering, inserting or censoring transactions; a sandwich attack is a buy placed immediately before a victim's trade and a sell immediately after, capturing the price move the victim creates.",
    quick: {
      head: "If you only check one thing, check how much slippage you are willing to hand over",
      lines: [
        "<b>A sandwich is two trades around yours.</b> The attacker buys first, your trade pushes the price, the attacker sells into your impact.",
        "<b>Your tolerance is their budget.</b> A 20% tolerance tells every searcher that a 20% move is available at your expense.",
        "<b>Solana orders by leader, not by fee market.</b> There is no public mempool to watch, but bundles and priority fees still buy position inside a slot.",
        "<b>Mitigation is boring and effective:</b> tighter tolerance, smaller size, private routes, and avoiding thin pools at busy moments.",
      ],
    },
    sections: [
      {
        h2: "What MEV is on Solana",
        blocks: [
          { p: "Every blockchain processes transactions in some order, and the person or program that chooses the order can profit from it. On Ethereum that role is the block builder; on Solana it is the scheduled leader plus the validator's transaction scheduler. A searcher who can get two transactions into the right positions inside one slot can extract value from anyone trading in between." },
          { p: "The classic sandwich needs three trades in one block: the attacker's buy, the victim's buy, the attacker's sell. The victim's own order moves the price up; the attacker's sell captures that move. The victim receives fewer tokens than quoted, within whatever slippage tolerance they allowed." },
          { p: "Solana does not have a public mempool where pending transactions are visible, so the Ethereum-style copy-the-mempool sandwich is not the main pattern. Instead, searchers work through bundle auctions — Jito's is the largest — where a bundle is an ordered list of transactions executed atomically. Bundles can contain other people's transactions, which is how a sandwich gets built on Solana." },
        ],
      },
      {
        h2: "How your settings become their budget",
        blocks: [
          { p: "Slippage tolerance is the maximum price movement your swap will accept. A searcher who can see or infer that tolerance knows exactly how far a sandwich can push you before the transaction reverts. That is why the same trade is sandwiched at 20% tolerance and left alone at 1%: the profit is in the tolerance, not the token." },
          { p: "Order size matters for the same reason. A large order on a thin pool moves the price a lot by itself, so the attacker's profit per sandwich is larger. On a deep pool, the same size produces a smaller move and a smaller prize — which is why sandwiches concentrate on launches and low-liquidity tokens." },
          { note: "A failed transaction is not free protection. Reverted swaps still cost the network fee and the priority fee, and repeated reverts on a moving pool are a sign that your tolerance and the pool's real volatility are out of step." },
        ],
      },
      {
        h2: "Reducing the window",
        blocks: [
          { ul: [
            "<b>Measure impact and set tolerance just above it.</b> The gap between measured impact and tolerance is the budget you hand to searchers.",
            "<b>Split large orders</b> into sizes the pool absorbs without moving much, and accept that you will pay more fees and more legs.",
            "<b>Use a private or protected route</b> where your venue offers one, so your transaction is not visible as an order to be sandwiched.",
            "<b>Avoid thin pools at launch</b>, which is exactly where sandwiches are most profitable and most common.",
          ] },
          { p: "None of this removes MEV. It reduces what you hand over per trade, which is the only part you control. The rest is a cost of trading on a public market." },
        ],
      },
      {
        h2: "What you cannot see from a chart",
        blocks: [
          { p: "A sandwich does not leave a mark on the price chart; it leaves a mark on your fill. To find one, compare your quoted price with the executed price and count the transactions immediately before and after yours in the same slot. Two trades by one wallet, one before you and one after, with the second selling what the first bought, is the signature." },
          { p: "What public data cannot show is intent. A wallet that bought just before you and sold just after may be a searcher, a fast trader, or a coincidence in a busy slot. The pattern is evidence of the cost, not proof of a crime — and either way, the cost is real." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Fill far worse than the quote on a thin pool", "Your own impact, or a sandwich, or both", "Measure impact first; tighten tolerance"],
            ["Same wallet buys just before and sells just after your swap", "Sandwich signature", "Lower tolerance and size, or use a protected route"],
            ["Tolerance set very high \"so it fills\"", "An open invitation to searchers", "Tolerance just above measured impact"],
            ["Repeated reverts on a volatile token", "Your guard is below the pool's movement", "Wait, split, or raise slightly — never disable"],
            ["Large order into a launch pool", "Maximum sandwich profitability", "Split, wait for depth, or skip"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check a fill for a sandwich",
      intro: "Four steps on free public data. No wallet needed.",
      steps: [
        ["Compare quote and fill", "Note the quoted price before you sign and the average fill after. The gap is your total slippage; your own price impact is the part you can calculate from size and depth."],
        ["Open your transaction in Solscan", "Look at the transactions in the same slot immediately before and after yours. A sandwich is a buy by one wallet just before and a sell by the same wallet just after."],
        ["Check the attacker's two legs", "If the same address appears on both sides, compare the amounts: roughly equal token amounts in the first buy and the second sell is the classic pattern."],
        ["Adjust the two knobs you own", "Halve the size and set tolerance just above measured impact, then compare the next fill. Fewer sandwiches and lower cost on the same pool is the measurable result."],
      ],
    },
    tools: [
      ["Slippage simulator", "Price your impact before a searcher prices it for you", "https://autocatsol.com/"],
      ["Slippage", "Impact versus tolerance, and the round-trip maths", "/glossary/slippage.html"],
      ["Priority fee", "What you pay for inclusion, and what it does not buy", "/glossary/priority-fee.html"],
      ["Calculate AMM slippage", "The formula with worked numbers", "/guides/calculate-amm-slippage-before-selling.html"],
    ],
    related: ["slippage", "priority-fee", "jito-tip"],
    faq: [
      ["Are sandwich attacks common on Solana?", "The Ethereum-style version that watches a public mempool is not the main pattern, because Solana does not expose pending transactions that way. Sandwiches do happen through bundle auctions, where an ordered bundle can include a buy, another user's swap and a sell atomically. They concentrate on launches and thin pools, where the price move per trade is large enough to pay for the attempt."],
      ["Does lowering slippage tolerance stop sandwiches?", "It caps the profit available from your trade, which is the part you control. At a tight tolerance the attacker cannot push far enough to cover fees, so the attempt is not worth making, and your transaction either fills close to the quote or reverts. It does not remove MEV from the market, only from your order."],
      ["Does a higher priority fee protect me from MEV?", "No. A priority fee buys you inclusion and position relative to other transactions competing for the same block space; it does not hide your order or stop a bundle from being ordered around it. A very high fee can even make your transaction a more attractive target because it confirms the value of the sandwich."],
      ["What is a Jito bundle in plain terms?", "A Jito bundle is an ordered group of transactions that executes atomically in one slot. Searchers pay a tip to have bundles included. That design is efficient, and it is also what makes an atomic sandwich possible on Solana: buy, victim, sell, all in one bundle, all or nothing."],
    ],
  },
  /* ==================================================================
     8 · Bonding curve
     ================================================================== */
  {
    slug: "bonding-curve",
    term: "Bonding Curve",
    short: "Bonding curve",
    title: "Bonding Curve on Solana: How Launchpad Pricing Works",
    desc: "A bonding curve prices a new token by its own supply, so early buys are cheap and the curve steepens. How it works, what graduation means, and where the risk sits.",
    keywords: "bonding curve solana, what is a bonding curve, pump fun bonding curve, bonding curve meaning crypto, solana launchpad pricing, graduation bonding curve",
    eyebrow: "Glossary 08 · Launch mechanics",
    h1: "Bonding curve",
    lede: "A bonding curve is a formula that sets a token's price from its own supply instead of from an order book. Buy more of the supply and the price rises along the curve; sell back and it falls. It is how most Solana launchpads open a market without needing a counterparty on day one, and it is why the first buyers in a launch always have the best entry.",
    definition: "A bonding curve is a pricing function that maps a token's circulating supply to its price, so buys mint along the curve and sells burn back down it.",
    quick: {
      head: "If you only check one thing, check where you are on the curve",
      lines: [
        "<b>The curve is the market maker.</b> No order book, no counterparty: a contract holds the reserve and prices each buy from supply.",
        "<b>Early is cheap by construction.</b> The first buy pays the starting price; every later buy pays more for the same step.",
        "<b>Graduation changes the venue, not the risk.</b> When the curve completes, liquidity usually migrates to an AMM, where depth and slippage take over.",
        "<b>Steepness is a choice.</b> A curve can rise slowly or violently per unit bought; read the launchpad's parameters, not the chart alone.",
      ],
    },
    sections: [
      {
        h2: "What a bonding curve does",
        blocks: [
          { p: "A normal market needs a seller before you can buy. A bonding curve removes that need: the contract itself holds a reserve and issues new tokens at a price determined by a formula. Buyers pay into the reserve and receive tokens; sellers return tokens and get reserve assets back. The price rises with supply, so the curve is a machine that makes early participation cheap and late participation expensive." },
          { p: "On Solana this pattern is best known from launchpads, where a new token opens on a curve with a virtual reserve so that the first trade has a sensible price. The curve runs until a threshold — usually a market cap or a reserve size — at which point the token graduates: the remaining reserve and supply are moved into an AMM pool and trading continues there." },
          { p: "The important consequence is that a curve is not a valuation. It is a schedule. The price at any moment says how much reserve has been paid in, not what anyone thinks the token is worth. A curve that has run 80% of the way to graduation is expensive compared with its own start and says nothing about whether it will keep going." },
        ],
      },
      {
        h2: "How the curve shows up in practice",
        blocks: [
          { ul: [
            "<b>Before graduation</b>, price impact is the curve's own slope: every buy costs more than the last, and there is no pool depth to measure in the usual way.",
            "<b>At graduation</b>, liquidity is deposited into an AMM. From that moment the token has a pool, a liquidity figure and a normal slippage model.",
            "<b>After graduation</b>, the original curve no longer prices anything; the AMM does. Charts often show one continuous line across the change, which hides a change of mechanism.",
            "<b>On a failed launch</b>, the curve may never fill and the reserve sits in the contract. Read what the launchpad does with it, and with unsold supply.",
          ] },
          { p: "AutoCat's scan pages read the AMM pool, so a token that is still on its curve may have no DexScreener pair at all. That absence is information: there is no pool depth yet, and the curve is the only market.",
          },
        ],
      },
      {
        h2: "Reading your place on the curve",
        blocks: [
          { ol: [
            "Identify the venue: which launchpad opened it, and what curve parameters it uses.",
            "Find how much of the curve has been filled, in reserve or in market cap terms — the launchpad page usually prints it.",
            "Ask what happens at graduation: how much liquidity lands in the pool, and who controls the LP afterwards.",
            "Price the exit, not just the entry: post-graduation depth decides what a sell costs, and pre-graduation the curve's own reserve decides it.",
          ] },
          { p: "A launch that is 90% along the curve gives you very little room: the remaining move to graduation is small, and the buyers before you have paid far less. The same launch at 10% has more curve left but no proof anyone will follow. Neither is a recommendation; both are arithmetic." },
        ],
      },
      {
        h2: "What a curve cannot tell you",
        blocks: [
          { p: "A curve is a pricing mechanism, not a promise of demand. It will keep selling tokens at rising prices as long as buyers appear; if they stop, the price falls back down the same curve. Nothing in the formula creates a floor, and the reserve is only as large as what buyers paid in." },
          { p: "It also says nothing about who holds what. A team that buys the first 20% on the cheapest part of the curve has a permanent cost advantage, and graduation does not change that. Curve mechanics and concentration are separate reads; you need both." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Curve almost full before you arrive", "Small remaining upside, large early-buyer advantage", "Price the post-graduation exit before entering"],
            ["Launchpad controls the post-graduation LP", "Depth depends on a custodian, not a burn", "Check LP ownership after migration"],
            ["No DexScreener pair yet", "Still on the curve, no AMM depth", "Treat every sell as curve-cost, not pool-cost"],
            ["Reserve tiny relative to market cap claim", "The \"price\" is thin arithmetic", "Size as if illiquid"],
            ["Team bought the cheapest part of the curve", "Structural cost advantage", "Compare their entry with the current price"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check where a token sits on its bonding curve",
      intro: "Four steps using the launchpad page and free public data.",
      steps: [
        ["Find the launch venue", "Open the token's launchpad page and read which curve it uses and what the graduation threshold is. The venue, not the chart, defines the mechanism."],
        ["Read the fill level", "Note how much of the curve is filled — in reserve or market cap — and how much is left to graduation. This is your position on the schedule."],
        ["Check what happens at graduation", "Look at how much liquidity migrates and who receives the LP. A graduated token whose LP stays with the team is a different risk from one that burns it."],
        ["Price the exit both ways", "Before graduation, estimate the reserve you would be selling back into; after it, read the AMM pool depth. Either number is the real exit."],
      ],
    },
    tools: [
      ["176-tool terminal", "Paste a mint to see its live pool, depth and bundle view", "https://autocatsol.com/"],
      ["LP burn", "What happens to liquidity when a curve graduates", "/glossary/lp-burn.html"],
      ["Liquidity depth", "Why the exit cost changes after migration", "/glossary/liquidity-depth.html"],
      ["Live token scans", "Post-graduation pools with depth printed", "/scan/"],
    ],
    related: ["lp-burn", "slippage", "liquidity-depth"],
    faq: [
      ["What does graduation mean on a bonding curve?", "Graduation is the moment the curve reaches its threshold and the token moves to an automated market maker. The remaining reserve and supply become pool liquidity, and from then on price is set by the pool rather than the formula. Liquidity depth and slippage replace curve slope as the thing that decides your exit cost."],
      ["Why is the price higher for the same token later on the curve?", "Because the curve prices from supply: each buy takes tokens out of the contract and raises the price for the next buyer. The first buyers pay the starting price and everyone after pays progressively more. That is a designed feature, and it is why early entries carry a permanent cost advantage over yours."],
      ["Can a bonding curve go down?", "Yes. The same formula that prices buys prices sells: returning tokens to the contract releases reserve and lowers the price. A curve has no floor other than the reserve at the bottom of the schedule, and if demand stops, the price retraces the path it climbed."],
      ["Is a bonding curve safer than an AMM pool?", "It is a different mechanism with different failure modes. There is no LP to pull because the contract holds the reserve, but there is also no traditional pool depth to measure, and graduation hands liquidity to someone. Safety depends on what the launchpad does at graduation, not on the curve itself."],
    ],
  },

  /* ==================================================================
     9 · Priority fee
     ================================================================== */
  {
    slug: "priority-fee",
    term: "Priority Fee",
    short: "Priority fee",
    title: "Priority Fee on Solana: What It Buys and What It Doesn't",
    desc: "A priority fee is a bid for block space, not for a better price. How Solana computes it, how to read it, and when paying more just costs more.",
    keywords: "priority fee solana, solana transaction fee, compute unit price, solana fee too low, priority fee meaning, solana transaction dropped",
    eyebrow: "Glossary 09 · Inclusion",
    h1: "Priority fee",
    lede: "A priority fee is how a Solana transaction competes for space in a block. It is set per compute unit, and it buys position relative to other transactions asking for the same block — nothing more. It does not improve your price, it does not protect you from a sandwich, and paying the maximum does not guarantee inclusion.",
    definition: "A priority fee is an optional per-compute-unit payment attached to a Solana transaction to make it more attractive to the validator scheduling the next block.",
    quick: {
      head: "If you only check one thing, check whether your fee matches current demand",
      lines: [
        "<b>It is a bid for space.</b> Compute unit limit times compute unit price, paid whether or not the transaction does what you hoped.",
        "<b>Too low and you wait, or get dropped.</b> The transaction expires if it is not included before its blockhash does.",
        "<b>Too high and you overpay.</b> Nothing about a large fee improves your fill or your safety.",
        "<b>Market rate changes by the minute.</b> Read recent fees on chain instead of copying a number from a post.",
      ],
    },
    sections: [
      {
        h2: "What you are actually paying for",
        blocks: [
          { p: "A Solana transaction declares a compute budget: a limit on how much work it may do, and optionally a price per unit of that work. The fee is the limit multiplied by the price. The base fee is tiny and fixed; the priority fee is the part that varies, and it is what makes a validator prefer your transaction over another when the block is full." },
          { p: "Setting a compute unit limit too high overpays, because you are bidding on units you will never use. Setting it too low can make the transaction fail during execution, which still costs the fee. That is why the sensible pattern is to simulate first, then set the limit close to the simulated usage and the price close to the current market." },
          { p: "The fee is not escrowed for success. A transaction that reverts still pays, so a losing trade can cost you the fee twice if you retry. This is the part people forget when they raise the fee to \"make it work\": it does not make the trade better, it just makes the attempt more expensive." },
        ],
      },
      {
        h2: "How to read the current rate",
        blocks: [
          { p: "The RPC method getRecentPrioritizationFees returns the fees recent blocks actually paid, per slot. Wallets and bots use it to pick a percentile. Public data also shows up on explorers: open any recent transaction and read the prioritization fee line, then compare with a transaction from a quiet hour to see the spread." },
          { ul: [
            "<b>Quiet hours:</b> the market rate is close to the floor, and a small fee is enough.",
            "<b>Launch and airdrop moments:</b> the market rate spikes, and a modest fee that worked an hour ago will not land.",
            "<b>Failed transactions:</b> read whether the failure was compute exhaustion (raise the limit) or a revert (the trade itself did not work).",
          ] },
          { fine: "Free sources: Solana Explorer and Solscan show the prioritization fee on any transaction; getRecentPrioritizationFees on any public RPC returns the recent distribution." },
        ],
      },
      {
        h2: "Setting it without guessing",
        blocks: [
          { ol: [
            "Simulate the transaction to see how many compute units it really uses.",
            "Set the compute unit limit just above that number, not at the maximum.",
            "Read recent prioritization fees and set the price around a high percentile of what actually landed.",
            "If it fails, read the error before raising anything: compute exhaustion and a reverted trade need opposite fixes.",
          ] },
          { p: "This is also the honest limit of fee tuning. Past a certain point you are in a bidding war with bots that will always be able to outbid a retail trade on a launch. Paying more to lose the race more expensively is not a strategy." },
        ],
      },
      {
        h2: "What the fee cannot do",
        blocks: [
          { p: "It cannot improve your execution price, and it cannot stop a sandwich. A searcher's bundle is ordered around your transaction regardless of what you paid; a high fee can even make the sandwich more profitable because it confirms the trade is worth capturing." },
          { p: "It also cannot make an illiquid trade liquid. If the pool is thin, the fee is noise next to the price impact. And it cannot guarantee inclusion: if the block is full of higher bids, your transaction waits and eventually expires, at which point you need a fresh blockhash." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Transaction dropped repeatedly", "Priority fee below the current market", "Read recent fees and raise modestly"],
            ["Compute budget exceeded", "Limit too low for the instruction set", "Raise the limit from a simulation"],
            ["Transaction reverts but the fee is charged", "The trade failed, not the network", "Fix the trade; do not raise the fee"],
            ["Fee set to the maximum \"to be safe\"", "Overpaying on every leg", "Simulate and read the market rate"],
            ["Launch-day fee war", "Bots outbid retail by design", "Accept the loss of the race or skip it"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Read what a transaction really paid",
      intro: "Four checks on free explorers and public RPC data.",
      steps: [
        ["Open the transaction", "Paste the signature into Solscan or Solana Explorer and read the fee breakdown: base fee, prioritization fee and compute units consumed."],
        ["Compare with the market", "Look at a few transactions in nearby slots and note their prioritization fees. That range is the market rate you were bidding against."],
        ["Check the compute usage", "Compare units consumed with the limit set. A large gap means the transaction overpaid for headroom it never used."],
        ["Diagnose failures before raising", "Read the error: compute exhaustion needs a higher limit, an insufficient balance or a reverted swap needs a different fix entirely."],
      ],
    },
    tools: [
      ["176-tool terminal", "Free contract and pool reads before you sign anything", "https://autocatsol.com/"],
      ["Jito tip", "The other way a Solana transaction buys position", "/glossary/jito-tip.html"],
      ["MEV sandwich", "Why a higher fee does not protect a fill", "/glossary/mev-sandwich.html"],
      ["Live token scans", "Check the pool before you pay to trade it", "/scan/"],
    ],
    related: ["jito-tip", "mev-sandwich", "slippage"],
    faq: [
      ["What is a normal priority fee on Solana?", "There is no normal number, because it is a market rate that moves with demand. In quiet periods the floor is enough; during launches and airdrops the rate can rise by orders of magnitude for a few minutes. Read getRecentPrioritizationFees or recent transactions rather than copying a figure from a guide."],
      ["Does a higher priority fee make my trade fill at a better price?", "No. The priority fee buys inclusion and position in the block, not a better price. Your execution price is set by the pool and your slippage tolerance. Raising the fee only changes how likely and how quickly the transaction lands, and how much it costs when it does not work."],
      ["Why was my transaction dropped even with a fee?", "Because the fee is a bid, not a reservation. If the block filled with higher bids, or the transaction expired before it was included, it never landed. By then its blockhash is stale, so the fix is to rebuild and resubmit with a current blockhash and a fee read from the current market."],
      ["Is the priority fee refunded if the transaction fails?", "No. The fee is paid for the attempt, not the result. A reverted swap still costs the base fee and the priority fee, which is why a retry loop on a failing trade is expensive and why reading the error before resubmitting matters."],
    ],
  },
  /* ==================================================================
     10 · Jito tip
     ================================================================== */
  {
    slug: "jito-tip",
    term: "Jito Tip",
    short: "Jito tip",
    title: "Jito Tip on Solana: Bundles, Tip Accounts and Landing Odds",
    desc: "A Jito tip buys a transaction a place in a bundle auction, not in a normal block. How tips work, how they differ from priority fees, and where the cost goes.",
    keywords: "jito tip solana, jito bundle, jito tip meaning, solana bundle auction, jito tip account, jito vs priority fee",
    eyebrow: "Glossary 10 · Inclusion",
    h1: "Jito tip",
    lede: "A Jito tip is a payment to a validator for including your transaction in a Jito bundle. It is a different market from the normal fee market: bundles are ordered lists executed atomically, and the tip is what makes a searcher's bundle worth landing. For a normal trader it is mostly a cost line; for a bot it is the price of the race.",
    definition: "A Jito tip is a SOL transfer to one of Jito's tip accounts, included in a bundle, that pays the validator for executing that bundle atomically in its slot.",
    quick: {
      head: "If you only check one thing, check which market your transaction is in",
      lines: [
        "<b>Tip and priority fee are different auctions.</b> One bids in the normal block, the other in Jito's bundle market.",
        "<b>A bundle is all or nothing.</b> Every transaction in it lands in one slot, in order, or none of them do.",
        "<b>The tip must be in the bundle.</b> It is a transfer to a Jito tip account, usually the last instruction of the last transaction.",
        "<b>Tips go to the validator, not to Jito.</b> The auction decides who gets the slot; the tip is the payment for it.",
      ],
    },
    sections: [
      {
        h2: "What Jito is and why bundles exist",
        blocks: [
          { p: "Jito runs a block engine and a bundle auction on Solana. A bundle is an ordered group of up to five transactions that execute atomically in a single slot: if one fails, the whole bundle fails. Searchers use bundles for arbitrage and liquidations, where atomicity is the whole point, and validators run the client that accepts them." },
          { p: "A tip is how a bundle competes. It is a plain SOL transfer to one of Jito's designated tip accounts, placed inside the bundle, and it goes to the validator that lands the bundle. The auction ranks bundles by tip, so a higher tip makes inclusion more likely when the slot is contested." },
          { p: "This is the mechanism that makes an atomic sandwich possible on Solana: a buy, someone else's swap and a sell can be bundled together, ordered, and landed as one unit. The MEV is captured by the searcher and shared with the validator through the tip." },
        ],
      },
      {
        h2: "How a tip differs from a priority fee",
        blocks: [
          { table: { head: ["", "Priority fee", "Jito tip"], rows: [
            ["What it bids for", "Space in the normal block", "Position in the bundle auction"],
            ["Who receives it", "The validator, via the fee mechanism", "The validator, via a SOL transfer to a tip account"],
            ["Unit", "Price per compute unit × limit", "A flat amount of SOL"],
            ["Failure behaviour", "Charged even if the transaction reverts", "Charged as part of a bundle only if the bundle lands"],
            ["Typical user", "Any transaction", "Searchers, bots, and tools that need atomic landing"],
          ] } },
          { p: "A transaction can carry both. A bot that sends a bundle will usually pay a priority fee inside the transactions and a tip on top, because the two markets are separate and it wants to land in either." },
        ],
      },
      {
        h2: "Reading tips on chain",
        blocks: [
          { ul: [
            "<b>Tip accounts</b> are a fixed set of addresses published by Jito. A transfer to one of them inside a bundle is a tip; a transfer to a lookalike is not.",
            "<b>Jito's own dashboards</b> publish recent tip percentiles per slot, which is the market rate at that moment.",
            "<b>On an explorer</b>, a landed bundle shows its transactions in order with the tip transfer last. Comparing the tip with the bundle's profit tells you why it landed.",
            "<b>A failed bundle</b> may still cost the simulation effort, but the tip is only paid when the bundle is included.",
          ] },
          { fine: "Free sources: Jito's public tip-floor API for the current rate, Solscan for the landed bundle and its tip transfer." },
        ],
      },
      {
        h2: "What a tip cannot do",
        blocks: [
          { p: "A tip does not make a bad transaction good. If the swap would revert because of slippage, the whole bundle fails atomically and nothing lands. It also does not guarantee inclusion: a higher-tipping bundle in the same slot wins, and the slot may simply be full." },
          { p: "For a normal buy or sell, a tip is usually unnecessary cost. The priority fee market is enough for a transaction that only needs to land eventually. Tips matter when atomicity matters — and if you are not running a strategy that needs it, you are paying for someone else's." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["A tool asks for a large tip on a simple swap", "You are paying for an auction you do not need", "Use a normal transaction with a priority fee"],
            ["Tip sent to an address not on Jito's list", "Not a tip; possibly a scam", "Verify the tip account against Jito's published list"],
            ["Bundle fails repeatedly despite a high tip", "The transactions themselves fail", "Fix the swap, not the tip"],
            ["Sandwich-shaped transactions around yours", "Bundle-based MEV", "Tighten tolerance, split size, use a protected route"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check whether a transaction paid a Jito tip",
      intro: "Four steps on free public data.",
      steps: [
        ["Open the transaction", "Paste the signature into Solscan and look at the SOL transfers, not just the swap instructions."],
        ["Match the recipient", "Compare any SOL transfer recipient with Jito's published tip account list. A match inside a landed bundle is a tip."],
        ["Read the bundle", "Look at the transactions in the same slot immediately before and after. A bundle appears as an ordered group that all landed together."],
        ["Compare with the fee", "Note the priority fee as well. Seeing both tells you which auction the transaction was actually bidding in."],
      ],
    },
    tools: [
      ["176-tool terminal", "Free reads before any transaction you pay to send", "https://autocatsol.com/"],
      ["Priority fee", "The other auction, and when it is enough", "/glossary/priority-fee.html"],
      ["MEV sandwich", "Why bundles make atomic sandwiches possible", "/glossary/mev-sandwich.html"],
      ["Slippage", "The setting that decides what a sandwich can take", "/glossary/slippage.html"],
    ],
    related: ["priority-fee", "mev-sandwich", "slippage"],
    faq: [
      ["Do I need a Jito tip to buy a token?", "No. A normal transaction with a sensible priority fee will land. Tips matter when you need atomic execution of several transactions in one slot, which is a bot or arbitrage requirement rather than a retail one. Paying a tip for a simple swap is paying for an auction you are not really competing in."],
      ["Who receives a Jito tip?", "The validator that lands the bundle. The tip is a SOL transfer to one of Jito's designated tip accounts, and it is distributed to the validator through Jito's system. Jito itself takes a cut of MEV rewards, but the tip is the payment for the slot, not a service fee to a website."],
      ["How much should a tip be?", "There is no fixed number: it is an auction, and the market rate moves by slot. Jito publishes recent tip percentiles, and a bundle that fails to land is evidence the tip was below the market at that moment. Read the rate before setting one rather than copying a figure from a post."],
      ["Is a Jito tip the same as a bribe?", "No. It is a published, protocol-level payment for block space in an auction that any validator running the Jito client can accept. The mechanism is transparent and measurable on chain. Whether the MEV it enables is good for traders is a separate question, and the answer for a sandwiched trader is no."],
    ],
  },

  /* ==================================================================
     11 · Token-2022
     ================================================================== */
  {
    slug: "token-2022",
    term: "Token-2022",
    short: "Token-2022",
    title: "Token-2022 on Solana: Extensions That Change the Rules",
    desc: "Token-2022 is Solana's token program with extensions: transfer fees, hooks, permanent delegates and more. What each one can do to a trade, and how to read them free.",
    keywords: "token-2022 solana, token extensions solana, token 2022 meaning, transfer hook solana, token-2022 transfer fee, solana token program",
    eyebrow: "Glossary 11 · Token standard",
    h1: "Token-2022",
    lede: "Token-2022 is the newer Solana token program, and its point is extensions: features a token can switch on that the original program does not have. Some are useful — metadata, transfer fees for creators, confidential balances. Some can take your ability to sell away, and they do it without touching the mint or freeze authority fields you have learned to check.",
    definition: "Token-2022 is Solana's Token Extensions program, a token standard that adds optional on-mint features such as transfer fees, transfer hooks, permanent delegates and confidential transfers.",
    quick: {
      head: "If you only check one thing, check the mint's program",
      lines: [
        "<b>Token-2022 is a different program, not a different chain.</b> The mint account's owner tells you which one you are looking at.",
        "<b>Extensions are permissions.</b> Each one changes what can happen to your tokens after you buy them.",
        "<b>Two of them can block selling:</b> a transfer hook that rejects transfers, and accounts that start frozen by default.",
        "<b>One can tax every sale:</b> a transfer fee, set by whoever holds the fee authority, up to the configured maximum.",
      ],
    },
    sections: [
      {
        h2: "What Token-2022 is",
        blocks: [
          { p: "Solana has two token programs. The original one is simple and fixed: a mint, a supply, two authorities. Token-2022 (the Token Extensions program) keeps that base but lets a mint carry extra configuration, called extensions, each adding a behaviour the original program cannot express." },
          { p: "The extensions are not cosmetic. A transfer fee takes a cut of every transfer and sends it to a fee authority. A transfer hook calls a program on every transfer that can reject it. A permanent delegate can move or burn any holder's tokens. A default account state can open every new token account frozen, so nobody can receive or send until the freeze authority thaws them." },
          { p: "None of this is hidden: the mint account lists its extensions, and any explorer shows the program it belongs to. The problem is that most traders check \"mint authority\" and \"freeze authority\" and stop, and Token-2022 makes those two fields an incomplete summary." },
        ],
      },
      {
        h2: "The extensions that matter for a trade",
        blocks: [
          { table: { head: ["Extension", "What it does", "Effect on you"], rows: [
            ["Transfer fee", "Takes a configured share of every transfer for a fee authority", "A tax on entry and exit, on top of pool fees"],
            ["Transfer hook", "Runs a program on every transfer that can reject it", "Can make selling fail outright"],
            ["Permanent delegate", "Names an address that can move or burn any holder's tokens", "Your tokens are not fully yours"],
            ["Default account state", "New token accounts open frozen", "Nobody can trade until the authority thaws them"],
            ["Non-transferable", "Tokens cannot be transferred at all", "Only useful for credentials, not for trading"],
            ["Confidential transfer", "Hides amounts, not the fact of a transfer", "Less transparency, same pool mechanics"],
            ["Metadata pointer", "Points at the token's name and image record", "Cosmetic, but a common reason to use Token-2022"],
          ] } },
          { note: "A Token-2022 token with only a metadata pointer is functionally close to an ordinary token. The risk is not the standard; it is the specific extension list on the mint you are about to buy." },
        ],
      },
      {
        h2: "How to read a Token-2022 mint",
        blocks: [
          { ol: [
            "Open the mint on Solscan and check the owner program: TokenzQd… means Token-2022.",
            "Open the extensions section and list every extension by name before reading anything else.",
            "For a transfer fee, note the fee in basis points, the maximum fee and who holds the fee authority.",
            "For a transfer hook, open the hook program and see what it checks; for a permanent delegate, note the delegate address.",
          ] },
          { p: "RugCheck raises several of these as flags, and the AutoCat risk table prints the flags it receives. Neither replaces opening the mint: a flag says an extension exists, the mint says how it is configured and who controls it." },
        ],
      },
      {
        h2: "What Token-2022 does not change",
        blocks: [
          { p: "It does not change the pool. Slippage, depth and price impact work exactly as before; a transfer fee is an additional cost on top. It does not change concentration either: a Token-2022 token can be perfectly distributed or held by one wallet." },
          { p: "It also does not make a token unsafe by itself. Token-2022 is the standard the ecosystem is moving toward, and many extensions are there for legitimate reasons — creator royalties, compliance, credentials. The honest read is the extension list, not the program name." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Transfer hook with an upgradeable program", "The rules of transfer can change later", "Treat selling as conditional"],
            ["Transfer fee above a few percent", "A tax on both legs", "Add it to the round-trip cost before buying"],
            ["Permanent delegate set", "A third party can move your tokens", "Read who the delegate is and why"],
            ["Default account state frozen", "Accounts need the authority to thaw", "Trade only if you trust the issuer"],
            ["Metadata pointer only", "The ordinary case for Token-2022", "Read the rest of the contract as usual"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Read a Token-2022 mint's extensions",
      intro: "Four steps on Solscan or any explorer that shows program ownership.",
      steps: [
        ["Identify the program", "Open the mint address and read the owner. TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb is Token-2022; the other token program id is the original."],
        ["List the extensions", "Open the extensions section and read every entry. Note the type and its parameters before you read anything else about the token."],
        ["Read the authorities", "For transfer fee, note the fee authority and basis points; for permanent delegate, note the address; for default account state, note whether accounts start frozen."],
        ["Price it into the trade", "Add the transfer fee to both legs and check the hook program's logic if there is one. If either can block a sale, size the position as illiquid."],
      ],
    },
    tools: [
      ["176-tool terminal", "Contract reads including Token-2022 flags, free", "https://autocatsol.com/"],
      ["Token-2022 freeze risks", "The full guide to the extensions that block a sale", "/guides/token-2022-freeze-authority-risks.html"],
      ["Permanent delegate", "The single most powerful Token-2022 extension", "/glossary/permanent-delegate.html"],
      ["Live token scans", "Risk flags printed beside each pool", "/scan/"],
    ],
    related: ["permanent-delegate", "freeze-authority", "honeypot"],
    faq: [
      ["Is Token-2022 less safe than the old token program?", "Not inherently. It is a superset: the base behaviour is the same and the extensions are optional. A Token-2022 token using only a metadata pointer behaves much like an ordinary token. The risk is in the specific extensions, because several of them can block or tax a sale in ways the original program cannot."],
      ["How do I know if a token is Token-2022?", "Open the mint address on any explorer and read the owner program. Token-2022 mints are owned by the Token Extensions program id, which starts TokenzQd. RugCheck also raises Token-2022 as a flag when it sees extensions worth noting, and the AutoCat risk table prints those flags."],
      ["Can a transfer fee be changed after I buy?", "If the mint still has a transfer fee authority, yes: that authority can update the fee within the extension's allowed range. That is why the authority matters as much as the current number. A token with no fee authority has a fixed fee; one with an authority can raise it later."],
      ["What is a transfer hook in plain language?", "It is a program that runs on every transfer of that token and can approve or reject it. Legitimate uses include allowlists for regulated assets and royalty enforcement. The same mechanism can simply reject sells, which makes it a honeypot that no freeze authority field will warn you about."],
    ],
  },
  /* ==================================================================
     12 · Permanent delegate
     ================================================================== */
  {
    slug: "permanent-delegate",
    term: "Permanent Delegate",
    short: "Permanent delegate",
    title: "Permanent Delegate: The Token-2022 Power Over Your Tokens",
    desc: "A permanent delegate can move or burn any holder's tokens without consent, and it cannot be revoked. What it is, how to spot it on a mint, and why it outranks a freeze authority.",
    keywords: "permanent delegate solana, token-2022 permanent delegate, what is permanent delegate, solana token delegate, permanent delegate risk, token extensions delegate",
    eyebrow: "Glossary 12 · Token control",
    h1: "Permanent delegate",
    lede: "A permanent delegate is a Token-2022 extension that names an address with authority over every holder's tokens. It can move them, burn them or send them anywhere, at any time, without your signature. Unlike a freeze authority it does not block you — it simply acts as if the tokens were its own.",
    definition: "A permanent delegate is a Token-2022 mint extension granting a named address transfer and burn authority over every token account of that mint, for the life of the mint.",
    quick: {
      head: "If you only check one thing, understand that this one cannot be turned off",
      lines: [
        "<b>It is not a normal delegate.</b> An ordinary token delegate needs your approval and can be revoked; this one is in the mint and applies to everyone.",
        "<b>It can burn your tokens.</b> Not freeze them: destroy them, from your account, without your transaction.",
        "<b>It cannot be revoked</b> once the mint is created with it — the extension has no off switch.",
        "<b>It is visible before you buy</b>, in the mint's extension list, next to the delegate address.",
      ],
    },
    sections: [
      {
        h2: "What it actually grants",
        blocks: [
          { p: "The original token program has delegates: a token account owner can approve another address to spend up to a limited amount, and can revoke that approval at any time. A permanent delegate is a different thing. It lives on the mint, not on an account, and it applies to every token account of that mint from the moment the token exists." },
          { p: "The delegate can transfer tokens out of any holder's account and can burn them. It does not need a freeze first and it does not need the holder's signature. For a tokenised fund or a regulated security, that is the point: the issuer can recover or destroy assets under legal process. For a memecoin, it means the tokens in your wallet are held at the pleasure of one address." },
          { p: "Because the extension is fixed at mint creation, there is no later transaction that removes it. A project that says it will \"renounce the delegate\" cannot: the only honest options are not to create it, or to explain who holds it and why." },
        ],
      },
      {
        h2: "How it shows up on chain",
        blocks: [
          { ul: [
            "<b>The mint's extension list</b> shows PermanentDelegate with the delegate address beside it.",
            "<b>The delegate address is a normal account</b> — a wallet, a multisig or a program. Its history tells you whether it has used the power.",
            "<b>A burn or transfer by the delegate</b> appears on the holder's account as a transaction they never signed, which is the signature worth searching for.",
            "<b>RugCheck</b> flags permanent delegate on Token-2022 mints; the AutoCat risk table prints the flags it receives.",
          ] },
          { p: "If the mint belongs to the original token program, this extension cannot exist. The program id is the quickest filter: TokenzQd… means extensions are possible, and the list is the answer." },
        ],
      },
      {
        h2: "Checking it before you buy",
        blocks: [
          { ol: [
            "Open the mint on Solscan and confirm the owner program.",
            "If it is Token-2022, open the extensions section and look for PermanentDelegate.",
            "If it is present, copy the delegate address and open its transaction history.",
            "Decide whether you are comfortable holding an asset that address can burn — and if not, treat the position as unownable.",
          ] },
          { p: "The check takes under a minute and needs no wallet. The common mistake is to read \"freeze authority: revoked\" and stop, which is exactly the wrong conclusion for this extension: a revoked freeze authority sits comfortably beside a live permanent delegate." },
        ],
      },
      {
        h2: "What it does not tell you",
        blocks: [
          { p: "The presence of a delegate does not prove it will be used. Some legitimate tokens have one and never touch a holder's balance. What it proves is that they can, at any moment, without recourse — and that the power does not expire when the token \"goes to the community\"." },
          { p: "The absence of a delegate does not make a token safe either. Mint authority, freeze authority, transfer hooks and a thin pool are separate risks, and a token can be clean on all of them and still fall because nobody wants it." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["PermanentDelegate on a memecoin", "One address can burn or move every holder's tokens", "Treat the position as revocable by them"],
            ["Delegate is a single wallet", "One key controls the whole supply", "Highest severity version of the risk"],
            ["Delegate has already moved tokens from a holder", "The power is in use", "Do not hold"],
            ["Delegate on a tokenised fund with a legal wrapper", "A designed recovery power", "Read the terms, not the chart"],
            ["\"Renounced\" claim plus a live delegate", "The claim is impossible", "Verify the mint, not the announcement"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check a Token-2022 mint for a permanent delegate",
      intro: "Four steps, free, no wallet.",
      steps: [
        ["Confirm the program", "Open the mint on Solscan. If the owner is TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb, the mint can carry extensions; otherwise this risk cannot exist."],
        ["Open the extension list", "Read every extension by name. PermanentDelegate is listed with the delegate address; if it is not there, this particular power is absent."],
        ["Read the delegate", "Open the address and check whether it is a wallet, a multisig or a program, and whether it has ever moved or burned tokens of this mint."],
        ["Check the claim against the mint", "If a project says the delegate was renounced, look at the mint again. If the extension is still present, the claim is false and the mint is the source of truth."],
      ],
    },
    tools: [
      ["176-tool terminal", "Token-2022 extensions and flags in one free read", "https://autocatsol.com/"],
      ["Token-2022", "The full extension list and what each one does", "/glossary/token-2022.html"],
      ["Token-2022 freeze risks", "The long guide to authorities and hooks", "/guides/token-2022-freeze-authority-risks.html"],
      ["Freeze authority", "The other power that stops a sale", "/glossary/freeze-authority.html"],
    ],
    related: ["token-2022", "freeze-authority", "honeypot"],
    faq: [
      ["Can a permanent delegate be revoked?", "No. The extension is part of the mint's configuration from creation and has no instruction that removes it. A project can stop using it, and the delegate address can be a program with rules, but the authority itself remains. Any claim that it was renounced can be checked in one click on the mint's extension list."],
      ["What is the difference between a permanent delegate and a freeze authority?", "A freeze authority stops a specific account from sending; the tokens stay yours but cannot move. A permanent delegate does not need to freeze anything: it can transfer tokens out of your account or burn them outright. The delegate is strictly more powerful, and it is easy to miss because the freeze authority field can read revoked."],
      ["Why would a legitimate token use one?", "Regulated assets need recovery powers: a tokenised fund may have to seize or destroy tokens under a court order, and a compliance design may need to move balances between custodians. That is a real use case. The question for a buyer is whether the token you are buying is that kind of asset, or a memecoin with an issuer power bolted on."],
      ["Does a permanent delegate mean the token is a scam?", "Not by itself — it means the tokens you buy can be moved or burned by one address without your consent. That may be appropriate for a regulated product and inappropriate for a memecoin. The honest read is: the power exists, it cannot be removed, and the price you pay should reflect holding an asset that is not fully yours."],
    ],
  },

  /* ==================================================================
     13 · Sybil cluster
     ================================================================== */
  {
    slug: "sybil-cluster",
    term: "Sybil Cluster",
    short: "Sybil cluster",
    title: "Sybil Cluster: Many Wallets, One Owner on Solana",
    desc: "A sybil cluster is one owner wearing many wallets. How to spot shared funding, identical behaviour and airdrop farming on Solana, and what the cluster can still hide.",
    keywords: "sybil cluster solana, sybil wallets crypto, what is a sybil attack, solana wallet cluster, airdrop farming sybil, wallet funding graph",
    eyebrow: "Glossary 13 · Wallet identity",
    h1: "Sybil cluster",
    lede: "A sybil cluster is a set of wallets that look independent but answer to one owner. On Solana, creating a wallet costs nothing, so the holder list of a new token can show hundreds of participants while the supply sits with a handful of people. The funding graph is what gives them away.",
    definition: "A sybil cluster is a group of wallets controlled by one entity, created to appear as separate participants in a token, an airdrop or a vote.",
    quick: {
      head: "If you only check one thing, follow the first SOL each wallet received",
      lines: [
        "<b>Wallets are free; funding is not.</b> Every wallet needs SOL to trade, and that SOL comes from somewhere.",
        "<b>Shared origin is the tell.</b> Wallets funded in one batch from one address are one owner.",
        "<b>Behaviour confirms it.</b> Identical sizes, identical timing and identical exits are one script.",
        "<b>Clusters matter for supply, not for count.</b> A hundred wallets holding dust is noise; ten holding a fifth of supply is a wall.",
      ],
    },
    sections: [
      {
        h2: "What a sybil cluster is for",
        blocks: [
          { p: "The word comes from sybil attacks: one actor pretending to be many. In crypto the motive is usually one of three. A launch team wants a large position that does not look large. An airdrop farmer wants many allocations from one person. A manipulator wants a holder count that looks organic while the wallets trade among themselves to fake volume." },
          { p: "On Solana the cost of a wallet is a few thousand lamports, so the constraint is operational, not financial: someone has to fund, sign and manage each wallet. Most clusters skip the hard part and fund everything from one place, which is exactly what makes them visible." },
          { p: "The practical consequence for a buyer is that holder count and holder distribution are different facts. A token can have thousands of wallets and one effective owner, and the reverse is also true: a token with few wallets can be genuinely distributed." },
        ],
      },
      {
        h2: "How a cluster shows up on chain",
        blocks: [
          { ul: [
            "<b>Batch funding.</b> Many wallets received their first SOL from one address, minutes apart, in similar amounts.",
            "<b>Fresh wallets.</b> The wallets were created just before the launch and have no history before it.",
            "<b>Mirrored trades.</b> Buys and sells in the same slots, in similar sizes, sometimes with the same priority fee.",
            "<b>Round-trip transfers.</b> Tokens move between cluster wallets, which can inflate volume without changing the owner.",
            "<b>Shared exit.</b> The cluster sells together, often in one slot, which is the moment the cluster becomes visible to everyone.",
          ] },
          { p: "RugCheck's report prints an insider-network count derived from its transfer graph, and the AutoCat bubble map draws wallet relationships as lines. Both are heuristics: they show funding and transfer links, not legal ownership." },
       ],
      },
      {
        h2: "Tracing a cluster yourself",
        blocks: [
          { ol: [
            "Pick the most suspicious wallet: a top holder with no history before launch is a good start.",
            "Open its first incoming SOL transfer and note the sender.",
            "Open that sender's outgoing transfers and count how many fresh wallets it funded around the same time.",
            "Add up the token balances of those wallets to get the cluster's real share of supply.",
          ] },
          { p: "The number you want is not the wallet count. It is the cluster's combined holding, and whether any of it has been sold. A cluster of thirty wallets holding 2% is theatre; a cluster of five holding 20% is the whole trade." },
        ],
      },
      {
        h2: "What clustering cannot prove",
        blocks: [
          { p: "Shared funding is strong evidence of shared control, but not proof. An exchange withdrawal address funds thousands of unrelated users, and a launchpad's fee payer funds many real buyers. That is why the first transfer is the signal and the second question is whether the behaviour also matches." },
          { p: "The reverse also fails quietly: a careful operator funds each wallet from a different exchange, at a different time, in a different amount. The graph looks clean and the cluster is real. No public tool can close that gap, and any tool that claims to is selling certainty it does not have." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Twenty wallets funded in one batch", "One owner, twenty bags", "Add up their holdings"],
            ["Top holders created before launch, no history", "Fresh sybils", "Trace their first SOL"],
            ["Identical buy sizes and timestamps", "One script, one config", "Count them as one position"],
            ["Volume from wallets trading with each other", "Manufactured activity", "Ignore the volume figure"],
            ["Cluster holding a large share, unsold", "A coordinated overhang", "Price it as a single seller"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Trace a Solana wallet cluster",
      intro: "Four steps on Solscan, free and wallet-free.",
      steps: [
        ["Start from the top holders", "Open the token on RugCheck or the terminal and read the top-holder list. Mark any wallet whose history starts at the launch."],
        ["Open the first incoming transfer", "For one of those wallets, open its earliest SOL transfer and copy the sender address."],
        ["List the sender's funding", "Open that address and read its outgoing transfers around the launch time. Count distinct fresh wallets funded in the batch."],
        ["Sum the cluster", "Add those wallets' current token balances and compare with total supply. Then check whether the cluster has sold since launch."],
      ],
    },
    tools: [
      ["Bubble map", "Wallet relationships drawn as lines instead of a table", "https://autocatsol.com/#bubblePanel"],
      ["176-tool terminal", "Bundle and cluster view for any mint, free", "https://autocatsol.com/"],
      ["Bundler", "The launch-time version of the same pattern", "/glossary/bundler.html"],
      ["Live token scans", "Holder and insider rows on %SCANS% tokens", "/scan/"],
    ],
    related: ["bundler", "whale-netflow", "copy-trading"],
    faq: [
      ["What is the difference between a sybil cluster and a bundle?", "A bundle is a coordinated buy at launch, usually in one slot. A sybil cluster is the ongoing set of wallets one owner controls, which may have been created by a bundle or funded later. Bundles are a launch pattern; clusters are an ownership pattern, and a cluster can exist on a token that was never bundled."],
      ["Can I tell a cluster from exchange wallets?", "Sometimes. Exchange hot wallets fund thousands of unrelated users, but they behave like infrastructure: huge volumes, many unrelated destinations, well-known addresses. A cluster's funder is usually a small wallet whose only activity is creating and topping up fresh wallets around a launch. Behaviour and scale separate the two."],
      ["Does a high holder count mean a token is distributed?", "No. Wallet creation is nearly free on Solana, so holder count can be inflated by one owner at trivial cost. Distribution is about how much supply sits with how many independent owners, which is why cluster analysis and concentration matter more than the count itself."],
      ["What happens when a cluster sells?", "It usually sells together, in a short window, which is why clusters matter more on the way out than on the way in. The chart shows one sharp move and the holder list barely changes, because the wallets remain and their balances do not. Reading the sell transactions is the only way to see it."],
    ],
  },
  /* ==================================================================
     14 · Sniper bot
     ================================================================== */
  {
    slug: "sniper-bot",
    term: "Sniper Bot",
    short: "Sniper bot",
    title: "Sniper Bot on Solana: What It Takes and Who Pays for It",
    desc: "A sniper bot buys a launch in its first slots and sells into the first wave. How to see them in the transaction list, and what their remaining bags mean for your entry.",
    keywords: "sniper bot solana, solana sniper, what is a sniper bot, solana launch sniper, first block buyers, sniper wallets check",
    eyebrow: "Glossary 14 · Launch flow",
    h1: "Sniper bot",
    lede: "A sniper bot is software that buys a new token in the first slot it can, then sells into the first wave of buyers. On every permissionless launchpad there will be some. The useful question is not whether they were there but how much of the supply they still hold and what they paid for it.",
    definition: "A sniper bot is an automated trader that detects a new Solana pool and buys within the first slots, usually selling into the initial demand.",
    quick: {
      head: "If you only check one thing, check what the first buyers still hold",
      lines: [
        "<b>Snipers are a cost of an open launch</b>, not evidence of fraud on their own.",
        "<b>They are visible:</b> the earliest buys in the pool's first slots, often similar sizes, often one wallet per launch.",
        "<b>Sold snipers are fine.</b> Their sell is the dip you may be buying; the overhang is gone.",
        "<b>Unsold snipers are supply above you</b> at a fraction of your price, and they will sell into strength.",
      ],
    },
    sections: [
      {
        h2: "What a sniper bot does",
        blocks: [
          { p: "A launchpad creates a pool at a known address. A sniper bot watches for that creation, or is told in advance, and submits a buy with a high priority fee or inside a Jito bundle so that it lands in the first slot. The buy is sized to take a meaningful share of the initial supply at the cheapest point on the curve." },
          { p: "The bot then waits for organic buyers. As the price rises on the first wave, it sells, often in pieces to avoid one visible dump. Some bots hold longer if volume keeps rising; some sell immediately for a few percent. Either way, the profit comes from being earlier than everyone else, not from being right about the token." },
          { p: "This is a normal feature of permissionless launches. Every open launch has snipers, and a launch team that blocks them is choosing slower, fairer distribution at the cost of a colder start. What matters to a later buyer is the part that did not sell." },
        ],
      },
      {
        h2: "How snipers show up on chain",
        blocks: [
          { ul: [
            "<b>The first slot.</b> Several buys in the block where the pool opened, before any trade that looks organic.",
            "<b>Similar sizes.</b> Bots are configured with a fixed SOL amount, so first buys often cluster around the same size.",
            "<b>High fees or a bundle.</b> The first transactions usually carry unusually high priority fees, or arrive as a Jito bundle.",
            "<b>Early sells.</b> A wave of sells minutes after launch, from the same wallets, is the bot exiting into the first buyers.",
          ] },
          { p: "AutoCat's early sniper and dev exit tracker lists the first buyers, their entry price and their remaining balance, so the sold and unsold parts are separated instead of being averaged into one scary number." },
        ],
      },
      {
        h2: "Reading the sniper picture",
        blocks: [
          { ol: [
            "Open the pool's first transactions and list the buys in the launch slot and the next two.",
            "Note each wallet's entry size and whether it has sold: the tracker or Solscan's token accounts show it.",
            "Add up what the unsold snipers still hold as a share of supply.",
            "Compare that overhang with the pool's daily volume: if it is large relative to volume, any rally is their exit.",
          ] },
          { p: "A common misread is treating all sniper activity as a red flag and all absence as safety. A launch with no snipers may be a launch nobody wanted, and a launch with snipers that already sold may be cleaner than one where a quiet wallet is still holding the same amount." },
        ],
      },
      {
        h2: "What the sniper read cannot tell you",
        blocks: [
          { p: "It cannot tell you when they will sell. A sniper sitting on a bag may be waiting for a market cap, a listing or a specific buyer. Their position is a known overhang, not a known event." },
          { p: "It also cannot separate a bot from a fast human or from the team's own early wallet. Some \"snipers\" are the team's allocation wearing a bot's clothes, which is why the funding trace matters alongside the timing." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["First-slot buys, already sold", "Snipers took the easy money", "The dip may be the entry; overhang is gone"],
            ["First-slot buys, still held", "Supply above you at a lower cost", "Treat every rally as their exit window"],
            ["Sniper wallets funded by the deployer", "Team allocation in disguise", "Read it as a bundle, not a bot"],
            ["Continuous sniping on every launch from one wallet", "A professional bot", "Its behaviour is predictable; size around it"],
            ["No early buys at all", "No bot interest", "Not safety — possibly no demand"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Check a launch for sniper bots",
      intro: "Four steps on free public data.",
      steps: [
        ["Find the launch slot", "Open the deepest pool on DexScreener, then the pool's first transactions on Solscan. The launch slot is where the first trade against the new pool landed."],
        ["List the first buyers", "Read every buy in that slot and the next two, with wallet, size and priority fee. Similar sizes and high fees are bot signatures."],
        ["Check what they still hold", "Open each wallet's token accounts and compare the balance with the buy. Sold versus unsold is the only distinction that matters."],
        ["Trace one funding source", "Open the first SOL transfer of one suspicious buyer. A funder shared with the deployer changes the read from \"bot\" to \"team allocation\"."],
      ],
    },
    tools: [
      ["Early sniper & dev exit tracker", "First buyers, entry prices and remaining bags", "https://autocatsol.com/#devExitPanel"],
      ["176-tool terminal", "Bundle and sniper view on any mint", "https://autocatsol.com/"],
      ["Bundler", "When the early wallets are one owner, not many bots", "/glossary/bundler.html"],
      ["Live token scans", "Open the first trades on any of %SCANS% tokens", "/scan/"],
    ],
    related: ["bundler", "dev-sell", "copy-trading"],
    faq: [
      ["Is it bad if a token was sniped at launch?", "Not necessarily. Snipers are a normal cost of permissionless launches, and a bot that already sold has left a dip and no remaining supply. The problem is an unsold sniper bag, because it is supply above your entry that costs them a fraction of what you paid, and they will sell into the first real rally."],
      ["How can I tell a sniper bot from a real early buyer?", "Timing, size and history: a bot buys in the launch slot, often for a fixed amount, from a wallet with no prior interest in the token, and frequently sells within minutes. A real early buyer usually has a history of trading that token's community or holds through the first dip. The distinction is probabilistic, not absolute."],
      ["Can I avoid snipers when I buy a launch?", "You can avoid being the exit liquidity by waiting for the first wave to clear and checking what the early wallets still hold. You cannot stop snipers from participating, and a launch that tries usually does it through allowlists or delays, which changes who gets the cheap supply rather than removing the advantage."],
      ["Do snipers pay more fees than I do?", "Usually yes. A bot needs its buy to land in the first slot, so it pays a high priority fee or a Jito tip. That cost is part of why it sells quickly: the bot is running a thin margin that only works if it is first. It is also why the fee line on early transactions is a useful tell."],
    ],
  },

  /* ==================================================================
     15 · Dev sell
     ================================================================== */
  {
    slug: "dev-sell",
    term: "Dev Sell / Dev Dump",
    short: "Dev sell",
    title: "Dev Sell: How to Track the Creator's Wallet on Solana",
    desc: "A dev sell is the creator selling their own allocation. How to find the deployer wallet, read what it still holds, and separate a normal exit from an ongoing dump.",
    keywords: "dev sell solana, dev dump meaning, creator wallet solana, deployer wallet check, dev sold token, solana dev wallet tracker",
    eyebrow: "Glossary 15 · Creator behaviour",
    h1: "Dev sell / dev dump",
    lede: "The dev is the wallet that deployed the token, and a dev sell is that wallet taking money out. One sell is normal — creators have bills. A dev dump is the same wallet selling continuously into every rally while the community holds. The difference is in the wallet's history, which is public.",
    definition: "A dev sell is a sale by the token's creator or deployer wallet; a dev dump is a sustained pattern of those sales into the market.",
    quick: {
      head: "If you only check one thing, check the deployer's remaining balance",
      lines: [
        "<b>Find the deployer first.</b> It is the wallet that signed the token's creation, and it is not always the marketing wallet.",
        "<b>What it holds is the overhang.</b> A dev with a fifth of supply and a habit of selling is a slow rug.",
        "<b>What it sold is history.</b> Sales into strength are the pattern that matters, not one sale.",
        "<b>Watch transfers, not just swaps.</b> Devs often move tokens to fresh wallets before selling them.",
      ],
    },
    sections: [
      {
        h2: "Who the dev actually is",
        blocks: [
          { p: "The deployer is the wallet that signed the transaction creating the mint and the associated accounts. On a launchpad it may be a program rather than a person, in which case the real creator is the wallet that paid the launchpad or received the initial allocation. That second wallet is the one to track." },
          { p: "Creators often split their allocation immediately: a marketing wallet, a treasury wallet, a locked wallet and a personal wallet. Tracking only the deployer then undercounts the overhang, which is why the token's first transfers are as informative as the deployer's balance." },
          { p: "There is no rule that a creator must never sell. A dev who sells 2% of supply over a month to pay for development is not the same as one who sells 5% every time the price ticks up. The chart cannot tell you which is happening; the wallet history can." },
        ],
      },
      {
        h2: "How a dev sell shows up on chain",
        blocks: [
          { ul: [
            "<b>A swap from the deployer to SOL or USDC</b>, usually into the deepest pool, which is the same pool your exit uses.",
            "<b>A transfer to a fresh wallet first</b>, then a sale from that wallet — a pattern designed to break the direct link.",
            "<b>Sales timed to rallies</b>, which is the clearest sign of a dump rather than a one-off.",
            "<b>Liquidity removal by the deployer</b> if the LP was never burned, which is a rug rather than a dev sell.",
          ] },
          { p: "AutoCat's dev exit panel lists the creator's current balance, its last sells and the price at which they happened, so the pattern is visible without reading transactions one by one." },
        ],
      },
      {
        h2: "Tracking a creator wallet",
        blocks: [
          { ol: [
            "Open the token's first transaction and identify the signer that created the mint, or the launchpad's first allocation recipient.",
            "Open that wallet's token accounts and note the balance of this mint.",
            "Read its recent transactions for swaps back to SOL and for transfers of the token to other wallets.",
            "Follow any recipient wallets once: a dev's exit often runs through two or three hops.",
          ] },
          { p: "Then form a view on the overhang. Supply still held by the creator plus their known side wallets, as a share of total supply, is the number that will cap every rally. If it is large, the token's upside is partly the creator's exit liquidity." },
        ],
      },
      {
        h2: "What the wallet cannot tell you",
        blocks: [
          { p: "It cannot tell you why. A sale may fund development, a buyback, a partnership or a holiday. It also cannot prove the wallet is the only one: a creator can hold supply in wallets funded before the token existed, and those have no direct link to the deployer at all." },
          { p: "And it cannot tell you the future. A dev who has held for a month may sell tomorrow; a dev who sold everything has no overhang left. Read the balance, not the reputation." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Deployer holds a large share and sells on rallies", "Slow rug in progress", "Treat every rally as their exit"],
            ["Deployer sold everything already", "Overhang gone, no creator alignment", "Price it as a community-only token"],
            ["Tokens moved to fresh wallets, then sold", "Deliberate obfuscation", "Follow one hop and add it up"],
            ["Deployer wallet is a launchpad program", "Find the real allocation wallet", "Track the first recipient"],
            ["Deployer buys back after selling", "Possible support, possible theatre", "Watch whether it repeats"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Track a Solana token's creator wallet",
      intro: "Four steps on Solscan, free.",
      steps: [
        ["Find the deployer", "Open the token's mint on Solscan and read the creation transaction. The signer is the deployer; on a launchpad, the first allocation recipient is the wallet to track."],
        ["Read the balance", "Open that wallet's token accounts for this mint. What it still holds is the overhang above your entry."],
        ["Read the sells", "Scan its transactions for swaps back to SOL and note when they happened relative to price rallies. Repeated sales into strength are a dump."],
        ["Follow one hop", "If tokens left the wallet without a sale, open the recipient and check whether the sale happened there. Add the hops back into the creator's total."],
      ],
    },
    tools: [
      ["Early sniper & dev exit tracker", "Creator balance and last sells, with the price they sold at", "https://autocatsol.com/#devExitPanel"],
      ["176-tool terminal", "Full scan including the creator's wallet", "https://autocatsol.com/"],
      ["Whale netflow", "When the seller is large enough to be a whale", "/glossary/whale-netflow.html"],
      ["Live token scans", "Creator and holder rows on %SCANS% tokens", "/scan/"],
    ],
    related: ["sniper-bot", "whale-netflow", "sybil-cluster"],
    faq: [
      ["Is any dev sell a bad sign?", "No. Creators sell for ordinary reasons, and a small sale over months is not a dump. The sign that matters is repetition: sales into every rally, in sizes that grow with volume, from a wallet that still holds a meaningful share. That pattern turns the creator into a permanent seller above your entry."],
      ["How do I find the dev wallet?", "Open the token's mint on Solscan and read the creation transaction: the signer deployed it. On a launchpad launch the deployer is often a program, so the real creator is the wallet that received the initial allocation or paid the launch fee. Trace that first transfer, not the program."],
      ["Can a dev hide their selling?", "Partly. Moving tokens to fresh wallets before selling breaks the direct link, and selling through several hops makes the pattern harder to see. It does not hide the supply: the tokens still come from a wallet that received them from the creator, and one hop of tracing usually reveals the sale."],
      ["What if the dev wallet holds nothing?", "That removes the overhang but also removes the creator's stake in the token's success. Some of the strongest community tokens have no dev allocation left, and some of the worst have a creator who sold early and abandoned the project. Balance the two facts rather than reading either as good news."],
    ],
  },
  /* ==================================================================
     16 · Whale netflow
     ================================================================== */
  {
    slug: "whale-netflow",
    term: "Whale Netflow",
    short: "Whale netflow",
    title: "Whale Netflow: Reading Large Wallet Flow on Solana",
    desc: "Whale netflow is the net change in what large wallets hold. How to measure it free on Solana, what a positive or negative reading means, and where the method breaks.",
    keywords: "whale netflow solana, solana whale tracker, whale flow meaning, large wallet flow solana, solana top holder changes, whale accumulation",
    eyebrow: "Glossary 16 · Holder flow",
    h1: "Whale netflow",
    lede: "Whale netflow is the difference between what large wallets bought and what they sold over a period. It is the closest thing to a position read on a public market: not what holders say, but what the biggest ones did with their balances. Read correctly it is informative; read alone it is a way to be late.",
    definition: "Whale netflow is the net change in token or SOL holdings of a defined set of large wallets over a chosen window, positive when they accumulated and negative when they distributed.",
    quick: {
      head: "If you only check one thing, check what the top wallets did this week",
      lines: [
        "<b>It is a change, not a level.</b> Who holds supply matters less than whether they added or sold.",
        "<b>The set of whales is a choice.</b> Top 20 holders, wallets above a size, or known smart-money addresses — each gives a different number.",
        "<b>Negative netflow into a rally is distribution</b>, even while the price rises.",
        "<b>Positive netflow can be a wallet moving house</b>, not accumulating: transfers between own wallets look like buying.",
      ],
    },
    sections: [
      {
        h2: "What netflow measures",
        blocks: [
          { p: "A netflow reading takes a set of wallets, measures what they held at the start and the end of a window, and subtracts. If the set held more at the end, netflow is positive — accumulation. If it held less, negative — distribution. The window matters as much as the set: a day, a week and a month can tell opposite stories on the same token." },
          { p: "On Solana the data is free: the token's largest accounts are listed by RugCheck and by any explorer, and each account's balance history is public. DexScreener and the terminal show the price and volume side; the holder side comes from the chain." },
          { p: "The reason traders watch it is that price follows supply. A token where large wallets are quietly selling into a rally has a cap on how far it can go, even if the chart looks strong. The reverse — large wallets adding while the price is flat — is the setup people call accumulation." },
        ],
      },
      {
        h2: "How to compute it without an indexer",
        blocks: [
          { ol: [
            "Define the set: the top 20 token accounts, excluding known pool and exchange addresses.",
            "Record each one's balance at the start of the window, from its token account history.",
            "Record each one's balance at the end, and list the transfers and swaps that changed it.",
            "Sum the difference and divide by circulating supply to express it as a percentage.",
          ] },
          { p: "A spreadsheet with a column per wallet and one row per day is enough. The manual version also forces you to see the exceptions: a wallet that moved its whole balance to another wallet of its own, a pool address that looks like a holder, a burn that looks like a sale." },
        ],
      },
      {
        h2: "Reading a positive or negative number",
        blocks: [
          { table: { head: ["Reading", "What it usually means", "What to check next"], rows: [
            ["Positive netflow, flat price", "Large wallets absorbing supply", "Whether buys are real swaps or wallet moves"],
            ["Positive netflow, rising price", "Accumulation into strength", "Whether the buyers are the creator's side wallets"],
            ["Negative netflow, rising price", "Distribution into strength", "Which wallets sold and how much is left"],
            ["Negative netflow, falling price", "Everyone leaving; no one absorbing", "Pool depth and whether a bid exists"],
            ["Near-zero netflow, high volume", "Churn; the same wallets trading", "Whether volume is wash trading"],
          ] } },
          { note: "Netflow is a description of the past window, not a forecast. A week of accumulation can end with one wallet dumping the whole position, and the netflow number will still read positive until it does." },
        ],
      },
      {
        h2: "Where the method breaks",
        blocks: [
          { p: "Wallet moves. A whale splitting a position across five new wallets shows as five buys and no sells, which is a false positive. The tell is that the source wallet lost the same amount at the same time; netflow across a superset of related wallets cancels it out, but only if you know they are related." },
          { p: "Pool and exchange addresses. A liquidity pool holds a large token balance and changes constantly with every trade. Counting it as a whale makes the number meaningless, so exclude known venues and compare only owned accounts." },
          { p: "Label lag. Wallets are identified by behaviour, and behaviour changes. A wallet that was a smart buyer last month may be the creator's exit wallet this month. Treat every label as provisional." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Whales selling while price rallies", "You are the exit liquidity", "Check how much overhang remains"],
            ["Whales adding but price flat", "Possible accumulation or wallet moves", "Read the source wallets"],
            ["One wallet holds most of the netflow", "Concentration hiding behind a total", "Read the single wallet, not the sum"],
            ["Netflow positive, volume mostly between the same wallets", "Wash trading", "Ignore the volume; price the supply"],
            ["Constant netflow with no price response", "Supply is not the constraint; demand is", "Look at depth and buyers instead"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Measure whale netflow on a Solana token",
      intro: "Four steps with a spreadsheet and free explorer data.",
      steps: [
        ["Pick the whale set", "Read the top token accounts from RugCheck or an explorer, exclude known pool and exchange addresses, and note the addresses you will track."],
        ["Record start balances", "For each wallet, open its token account history and write down the balance at the start of your window — a week is a good default."],
        ["Record end balances and the changes", "Repeat at the end of the window, then list the swaps and transfers that moved each balance. Separate real sales from transfers to other wallets."],
        ["Convert to a share of supply", "Sum the net change, divide by circulating supply, and read it beside the price change for the same window. That pair is the story."],
      ],
    },
    tools: [
      ["Whale cluster map", "Wallet relationships and flows drawn as a graph", "https://autocatsol.com/#whale-cluster"],
      ["176-tool terminal", "Holder and pool reads on any mint", "https://autocatsol.com/"],
      ["Track whale wallets free", "The full method without a paid API", "/guides/solana-whale-wallet-tracking-free.html"],
      ["Live token scans", "Live tape and pool depth beside the risk table", "/scan/"],
    ],
    related: ["dev-sell", "sybil-cluster", "market-cap-vs-fdv"],
    faq: [
      ["What counts as a whale on Solana?", "There is no fixed threshold. A practical definition is a wallet whose position is large enough that selling it would move the pool materially — often the top 10 to 20 owned accounts, excluding pools and exchange wallets. The set should be chosen for the token and stated, because the number only means something relative to the supply."],
      ["Is positive whale netflow a buy signal?", "It is a fact about the past window, not a signal. Large wallets adding while price is flat can be accumulation, or one owner moving tokens between their own wallets. The reading is only useful when you check who the wallets are, whether the buys were real swaps, and how much supply the same wallets still control."],
      ["Why does netflow disagree with the price?", "Because price is set at the margin by the pool, while netflow measures balances over a window. A few large sellers can cap a rally while smaller buyers keep the price up for days, and a large buyer can be absorbing slowly without moving the price. The two readings answer different questions."],
      ["Can I track whale flow without paying for an indexer?", "Yes, slowly. The chain lists every token account and its history, and a spreadsheet over the top 20 owned wallets is enough for a weekly read. Paid tools automate the labelling and the history; the underlying data is the same public ledger."],
    ],
  },

  /* ==================================================================
     17 · Market cap vs FDV
     ================================================================== */
  {
    slug: "market-cap-vs-fdv",
    term: "Market Cap vs FDV",
    short: "Market cap vs FDV",
    title: "Market Cap vs FDV: The Number a Token's Supply Hides",
    desc: "Market cap uses circulating supply, FDV uses total supply. Why the gap matters on Solana, how to read both free, and what unlocks do to the ratio.",
    keywords: "market cap vs fdv, fdv meaning crypto, fully diluted valuation, circulating supply solana, fdv calculation, token unlock dilution",
    eyebrow: "Glossary 17 · Valuation",
    h1: "Market cap vs FDV",
    lede: "Market cap multiplies the price by the supply trading today. Fully diluted valuation multiplies it by the supply that will exist when every token is unlocked. On a token where most of the supply is still locked, those two numbers can differ by an order of magnitude — and the higher one is what the future sellers will be measuring themselves against.",
    definition: "Market cap is price times circulating supply; FDV (fully diluted valuation) is price times total supply, including tokens not yet in circulation.",
    quick: {
      head: "If you only check one thing, check the ratio",
      lines: [
        "<b>Market cap is today's supply.</b> It is the number on the price site, and it flatters tokens with locked supply.",
        "<b>FDV is the final supply.</b> It counts tokens that will be sold later, at your price.",
        "<b>A big gap is future selling pressure</b>, on a schedule you can usually read.",
        "<b>Memecoins often have no gap</b> because supply is fully minted on day one — a rare honest feature.",
      ],
    },
    sections: [
      {
        h2: "The two numbers, defined",
        blocks: [
          { p: "Circulating supply is the number of tokens that exist and can trade right now. Total supply is everything that will ever exist, including tokens held in vesting contracts, team allocations, treasury and future emissions. Market cap is price × circulating supply; FDV is price × total supply. Both are useful, and quoting one without the other is how valuations get flattered." },
          { p: "If a token has 10% of its supply circulating and a $10M market cap, its FDV is $100M. That is not a technicality: it says that when the other 90% reaches the market, the same price would value the token at ten times the number buyers used to justify their entry. The market cap was real; it was just measured on the supply that existed." },
          { p: "On Solana, memecoins usually mint their entire supply at launch, so circulating and total supply are the same and market cap equals FDV. Tokens with a treasury, emissions, or a vesting schedule are where the gap appears, and that is where the number deserves a second look." },
        ],
      },
      {
        h2: "How the gap gets closed",
        blocks: [
          { ul: [
            "<b>Unlocks</b> release locked tokens on a schedule, adding supply that can be sold.",
            "<b>Emissions</b> create new tokens continuously as rewards, diluting holders every epoch.",
            "<b>Treasury spending</b> sells tokens that were always counted in total supply but never circulating.",
            "<b>Burns</b> reduce both numbers, which is why they are popular with tokens that want the ratio to look better.",
          ] },
          { p: "The honest read is a schedule, not a ratio. Find the unlock dates and the amount per date, then ask what happens if the recipients sell. A token with a large unlock in three weeks is a different trade from one with everything circulating, even if the charts look identical today." },
        ],
      },
      {
        h2: "Reading both numbers for free",
        blocks: [
          { p: "DexScreener prints market cap and FDV side by side for each pair; the difference between them is the locked supply. The AutoCat market panel prints both, and the risk table shows liquidity as a share of market cap, which is a different and equally useful ratio." },
          { p: "For the schedule, read the project's docs or the token's mint and vesting accounts on chain. A vesting contract's balance and unlock date are public, and so is the treasury wallet. Where a project publishes a schedule that disagrees with the chain, the chain is the source of truth." },
          { fine: "Free sources: DexScreener pair data (marketCap and fdv fields), RugCheck supply figures, Solscan for vesting and treasury accounts holding the mint." },
        ],
      },
      {
        h2: "What the ratio cannot tell you",
        blocks: [
          { p: "A low FDV-to-market-cap ratio is not safety: a fully circulating token can still be concentrated in one wallet and fall 90%. A high ratio is not automatically bad either, because locked supply that belongs to a long-term treasury may never be sold." },
          { p: "The other limit is timing. FDV assumes every token eventually sells at today's price, which is never exactly true. Some unlocks are sold, some are staked, some are burned. The number is a ceiling on dilution, not a forecast of it." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Market cap far below FDV", "Most supply is still locked", "Find the unlock schedule"],
            ["A large unlock within weeks", "Known future selling pressure", "Size for the date, not the chart"],
            ["Circular supply and FDV equal", "Everything is already tradeable", "Dilution risk removed; concentration remains"],
            ["Emissions running every epoch", "Continuous dilution", "Compare emission value with volume"],
            ["Burns promoted as a price driver", "Supply reduction with no demand change", "Read it as marketing until volume responds"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Compare market cap and FDV on a token",
      intro: "Four steps on free public data.",
      steps: [
        ["Read both numbers", "Open the token's deepest pair on DexScreener and note market cap and FDV side by side. The gap is the locked or future supply."],
        ["Find the schedule", "Open the project's docs or the vesting accounts on Solscan. Note the dates and amounts of the largest unlocks."],
        ["Price the unlock", "Multiply the unlock's token amount by the current price to see the value that could reach the market, then compare it with daily volume."],
        ["Check the ratio against volume", "A token whose next unlock is larger than a week of volume has a structural cap on any rally until that date passes."],
      ],
    },
    tools: [
      ["176-tool terminal", "Market cap, FDV and liquidity in one free panel", "https://autocatsol.com/"],
      ["Liquidity depth", "The ratio that decides your exit cost", "/glossary/liquidity-depth.html"],
      ["Whale netflow", "Who is already selling the supply that exists", "/glossary/whale-netflow.html"],
      ["Live token scans", "Market cap and FDV printed side by side", "/scan/"],
    ],
    related: ["liquidity-depth", "whale-netflow", "rug-pull"],
    faq: [
      ["Is FDV the same as market cap for a memecoin?", "Usually, because memecoins tend to mint their entire supply at launch and there is no vesting. When the two numbers are equal, dilution is off the table and the questions shift to concentration, liquidity and who is selling. When they differ, the gap is future supply and the schedule is worth finding."],
      ["Which number should I use to value a token?", "Use both, and state which one you mean. Market cap describes what the market pays for the supply that exists today; FDV describes what the same price implies for the supply that will exist. A valuation argument built only on market cap for a token with most supply locked is incomplete."],
      ["Do unlocks always crash the price?", "No. An unlock gives recipients the option to sell, not an obligation, and a well-distributed unlock into strong demand can pass without a mark. The risk is size relative to volume: an unlock larger than the market absorbs in weeks is a structural cap on the rally, while a small one is noise."],
      ["Where do I find the unlock schedule?", "Start with the project's own docs or token page, then verify against the chain: vesting contracts and treasury wallets holding the mint are visible on Solscan, with balances and dates. Where the published schedule and the on-chain balances disagree, trust the chain."],
    ],
  },
  /* ==================================================================
     18 · Liquidity depth
     ================================================================== */
  {
    slug: "liquidity-depth",
    term: "Liquidity Depth",
    short: "Liquidity depth",
    title: "Liquidity Depth: What Your Exit Really Costs on Solana",
    desc: "Liquidity depth is how much the pool can absorb before the price moves. How to read it free, why depth-to-market-cap beats the liquidity headline, and how to price an exit.",
    keywords: "liquidity depth solana, pool depth meaning, solana liquidity check, liquidity to market cap ratio, slippage depth ladder, exit liquidity",
    eyebrow: "Glossary 18 · Exit cost",
    h1: "Liquidity depth",
    lede: "Liquidity depth is how much you can sell before the price moves against you. It is the number that decides whether a position is real or theoretical: a token can be worth a fortune on paper and impossible to exit without giving most of it back. Depth is measured in the pool, not on the chart.",
    definition: "Liquidity depth is the amount of an asset a pool can absorb at a given price before the price moves materially, usually read as the liquidity figure or a depth ladder around the current price.",
    quick: {
      head: "If you only check one thing, check the pool against your size",
      lines: [
        "<b>Depth is per pool, not per token.</b> The deepest pair is the one your exit uses, even if a shallower pair has a nicer chart.",
        "<b>The useful ratio is depth to market cap.</b> Below a few percent, your own sell moves the price.",
        "<b>Depth is two-sided.</b> A large sell drains one side and leaves the price lower for the next buyer.",
        "<b>Depth can leave.</b> Liquidity providers withdraw when it suits them, so a depth reading is a snapshot.",
      ],
    },
    sections: [
      {
        h2: "What liquidity depth means",
        blocks: [
          { p: "In an AMM, price is a function of the ratio of the two reserves. Selling a large amount into the token side increases that side and decreases the SOL side, moving the price down along the curve. The more tokens you sell relative to the reserve, the worse the average price. Depth is simply how big those reserves are relative to what you want to trade." },
          { p: "This is why a token can have a market cap in the millions and still be unsellable. Market cap is price × supply; depth is what sits in one pool. If a fifth of the supply would need to be sold to realise that valuation, and the pool holds 2% of the supply, the valuation is a number rather than a bid." },
          { p: "Depth also has a second dimension: distribution across price levels. In a constant-product pool the depth is spread along the whole curve, while concentrated-liquidity pools put most of it in a narrow range. A token can look deep at the current price and be empty a few percent away, which is exactly where a real sell goes." },
        ],
      },
      {
        h2: "How to read depth on Solana",
        blocks: [
          { ul: [
            "<b>DexScreener</b> prints liquidity per pair; the deepest Solana pair is the one that matters.",
            "<b>RugCheck's markets section</b> prints liquidity and the liquidity-to-market-cap ratio per pool.",
            "<b>A depth ladder</b> shows how much can be sold at each 1% price step, which is more useful than a single figure.",
            "<b>The pool's LP owners</b> tell you whether the depth can be withdrawn tomorrow by one wallet.",
          ] },
          { p: "AutoCat's scan pages read the same liquidity figure for the deepest pool and show it as a share of market cap, so a token with a large cap and a small pool is visible at a glance rather than hidden behind an impressive headline." },
        ],
      },
      {
        h2: "Pricing an exit with the depth ladder",
        blocks: [
          { p: "A depth ladder answers the only question that matters for a position: what would my sell do to the price? Read the amount that can be sold for a 1%, 2% and 5% price move, then compare those amounts with your position size. If your position is larger than the 5% step, an exit will cost more than 5% before fees." },
          { p: "Then ask who is on the other side. Depth is not a promise of buyers: it is a promise of a price. Selling into a pool always works, at a price the curve decides. The risk is not that the sale fails; it is that it succeeds at a terrible fill." },
          { fine: "The <a href=\"/guides/calculate-amm-slippage-before-selling.html\">slippage guide</a> works through the formula, and the terminal's simulator applies it to any pool you paste in." },
        ],
      },
      {
        h2: "What depth cannot tell you",
        blocks: [
          { p: "It cannot tell you the depth tomorrow. Liquidity providers can remove their share at any time unless the LP is burned or locked, and the largest provider is often the team. A deep pool with unlocked LP is a deep pool until someone decides otherwise." },
          { p: "It also cannot tell you about the buyers. Depth is the ability to transact, not demand: a deep pool on a token nobody wants will absorb your sell and hand you a lower price, which is the opposite of exit liquidity in the sense traders mean." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Liquidity under a few percent of market cap", "The valuation is not a bid", "Size the position as illiquid"],
            ["One wallet holds most of the LP, unlocked", "The depth can leave in one transaction", "Treat as a rug risk, not just a depth risk"],
            ["Depth concentrated in a narrow price range", "Empty a few percent away", "Check the ladder, not the headline"],
            ["Deep pool but tiny daily volume", "Depth without demand", "Your sell is the volume"],
            ["Liquidity rising while price falls", "Providers adding into a decline", "Read who and whether the LP is locked"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Read a pool's depth and price your exit",
      intro: "Four steps on free public data.",
      steps: [
        ["Find the deepest pool", "Open the token on DexScreener and note the Solana pair with the most liquidity. That is the pool your exit uses, regardless of which one the chart defaults to."],
        ["Read the ratio", "Divide liquidity by market cap. A low ratio means the paper valuation is far above what the pool can pay out."],
        ["Run a depth ladder", "Use the terminal's depth ladder or a constant-product calculator to see how much can be sold at each 1% price step. Compare with your position size."],
        ["Check who owns the LP", "Open the LP mint on Solscan and see whether the largest holder is a burn address, a locker or a wallet. Depth you cannot rely on tomorrow is not depth."],
      ],
    },
    tools: [
      ["Depth ladder & slippage", "What each size costs at each 1% step", "https://autocatsol.com/"],
      ["Slippage", "The formula behind the ladder", "/glossary/slippage.html"],
      ["Calculate AMM slippage", "Worked examples before you sell", "/guides/calculate-amm-slippage-before-selling.html"],
      ["Live token scans", "Liquidity as a share of market cap on %SCANS% tokens", "/scan/"],
    ],
    related: ["slippage", "lp-burn", "market-cap-vs-fdv"],
    faq: [
      ["What is a good liquidity-to-market-cap ratio?", "There is no universal number, and any figure is a convention rather than a rule. The useful version is relative: compare the pool with your position size and with the daily volume, then ask what a 5% price move would cost you. A ratio that looks healthy for a small position can be thin for a large one."],
      ["Why does liquidity differ between pools for the same token?", "Because each pool is funded separately by its own liquidity providers. A token can have a deep pool on one venue and a shallow one elsewhere, and the deepest is the one that sets the practical price. Checking the pool you would trade in is the only reading that applies to your exit."],
      ["Can liquidity be removed after I buy?", "Yes, unless the LP is burned. Locked liquidity can be removed when the lock ends, and unlocked liquidity can be removed at any time by whoever holds the LP tokens. That is why depth and LP ownership are read together: a deep unlocked pool is a deep pool until the owner decides otherwise."],
      ["Does a deep pool guarantee I can sell at the current price?", "No. It guarantees that a sell will execute, at a price the curve sets. The deeper the pool, the closer that price is to the quote for a given size, but every sale moves the price. Depth reduces the cost of an exit; it does not remove it."],
    ],
  },

  /* ==================================================================
     19 · Honeypot
     ================================================================== */
  {
    slug: "honeypot",
    term: "Honeypot",
    short: "Honeypot",
    title: "Honeypot Token: Why You Can Buy but Not Sell",
    desc: "A honeypot lets you buy and blocks the sell. How the pattern appears on Solana through freeze authorities and Token-2022 extensions, and how to test an exit for free.",
    keywords: "honeypot token solana, what is a honeypot crypto, cannot sell token solana, honeypot check solana, solana token sell blocked, honeypot meaning",
    eyebrow: "Glossary 19 · Sell block",
    h1: "Honeypot",
    lede: "A honeypot is a token designed to let money in and not out. Buying works; every attempt to sell fails or pays a ruinous fee, and the price keeps looking healthy because nobody can realise it. On Solana there is no hidden contract code to audit — the mechanism is always one of a small set of permissions, and every one is public.",
    definition: "A honeypot is a token that accepts buys but blocks or taxes sells so heavily that holders cannot exit, leaving the price as a display rather than a market.",
    quick: {
      head: "If you only check one thing, check that a sell is possible",
      lines: [
        "<b>A honeypot needs a permission, not code.</b> Freeze authority, a transfer hook, a 100% transfer fee, or a permanent delegate.",
        "<b>Buys succeeding proves nothing.</b> The trap is on the other side of the trade.",
        "<b>Failed sells are the signature.</b> On Solscan, a reverted swap with a token-program error is the trace.",
        "<b>The exit is testable before you buy</b>, with a simulator or a tiny live sell you are willing to lose.",
      ],
    },
    sections: [
      {
        h2: "What a honeypot is, and how it differs from a rug",
        blocks: [
          { p: "A rug takes the pool away. A honeypot leaves the pool in place and takes your ability to use it. The chart can look perfectly normal: buys land, the price ticks up, the pool depth is visible. The only thing that does not work is the direction you need." },
          { p: "On EVM chains a honeypot is usually a hidden branch in the token contract — a check that blocks transfers from addresses that are not the deployer. Solana's token program has no such branch in the original standard, so the trap has to be built from permissions: a freeze authority that freezes sellers, a Token-2022 transfer hook that rejects transfers out, a transfer fee set near 100%, a permanent delegate that empties seller accounts, or accounts that start frozen by default." },
          { p: "That difference is useful: every Solana honeypot mechanism is a field you can read before buying, and none of them require trusting an audit. The hard part is remembering to look at the right side of the trade." },
        ],
      },
      {
        h2: "The mechanisms that make a Solana honeypot",
        blocks: [
          { table: { head: ["Mechanism", "How it blocks a sell", "Where to see it"], rows: [
            ["Freeze authority", "Sellers' accounts are frozen and cannot transfer", "Mint account freeze authority field"],
            ["Token-2022 transfer hook", "A program rejects the transfer out", "Mint extension list, then the hook program"],
            ["Token-2022 transfer fee near the maximum", "Selling costs almost the whole amount", "Mint extension list and fee authority"],
            ["Permanent delegate", "The delegate can empty or burn seller accounts", "Mint extension list"],
            ["Default account state frozen", "New accounts must be thawed before trading", "Mint extension list"],
            ["No mechanism, just no depth", "Sells land at a price near zero", "Pool depth and ladder"],
          ] } },
        ],
      },
      {
        h2: "Testing an exit before you buy",
        blocks: [
          { ol: [
            "Read the mint: freeze authority, Token-2022 extensions, and the fee or hook configuration.",
            "Read the pool: depth, LP ownership and whether a sell of your size has a price at all.",
            "Simulate the sell with the terminal's sell-impact simulator, which applies the pool's curve to your size.",
            "If you still want in, buy a tiny amount and sell it immediately. A small loss is the cheapest audit available.",
          ] },
          { note: "A simulation cannot catch a hook or freeze that triggers on a specific wallet or after a certain time. Only a real sell can. That is why the tiny round trip is worth doing on any token whose contract you do not fully understand." },
        ],
      },
      {
        h2: "What the checks cannot prove",
        blocks: [
          { p: "A clean contract does not prove the exit works. If depth is near zero, your sell will land at a price that is functionally a honeypot even though every permission is revoked. The mechanism and the market are two different traps." },
          { p: "A working sell today does not prove it works tomorrow: a fee authority can raise a transfer fee, a hook program can be upgraded, a freeze authority can freeze a specific wallet after a delay. The safe reading is the live permission list, not the last successful sell you saw." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["Freeze authority open while the team promotes buys", "Sellers can be frozen later", "Do not buy until it is revoked"],
            ["Transfer fee near the maximum with a live fee authority", "Exit tax that can be raised", "Price both legs; assume the worst setting"],
            ["Transfer hook from an upgradeable program", "Rules can change after your buy", "Treat the exit as conditional"],
            ["Sells failing while buys succeed", "Honeypot in progress", "Do not buy more; read the failed transaction"],
            ["Pool depth near zero", "A sell is technically possible and economically fatal", "Same outcome, different mechanism"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Test whether a Solana token can be sold",
      intro: "Four steps, free until the last one.",
      steps: [
        ["Read the permissions", "Open the mint and check freeze authority and, if it is Token-2022, the extension list. Any mechanism that can block or tax a transfer goes on the list."],
        ["Read the pool", "Open the deepest pair and note liquidity. A pool too small to absorb your size is a sell-block by economics rather than by code."],
        ["Simulate the sell", "Run your size through the terminal's sell-impact simulator. If the simulated fill is a fraction of the quote, the exit is already gone."],
        ["Do a tiny round trip", "Buy a small amount and sell it immediately. If the sell fails, read the error on Solscan before adding anything: the failure names the mechanism."],
      ],
    },
    tools: [
      ["176-tool terminal", "Freeze, extensions, depth and sell-impact in one read", "https://autocatsol.com/"],
      ["Freeze authority", "The classic sell-block permission", "/glossary/freeze-authority.html"],
      ["Token-2022", "Hooks, fees and delegates that block a transfer", "/glossary/token-2022.html"],
      ["Live token scans", "Authorities and pool depth on %SCANS% tokens", "/scan/"],
    ],
    related: ["freeze-authority", "token-2022", "liquidity-depth"],
    faq: [
      ["How can I tell if a token is a honeypot before buying?", "Read the mint's permissions before anything else: an open freeze authority, a transfer hook, a near-maximum transfer fee or a permanent delegate are each enough to block an exit. Then read the pool's depth. A simulated sell and, if you still want in, a tiny real round trip are the only checks that test the exit itself."],
      ["Is a honeypot the same as a rug pull?", "No. A rug removes the liquidity or prints supply; a honeypot leaves the market looking intact and blocks your side of it. The loss is similar — you cannot realise value — but the mechanism is different, and so is the check. A token can be a honeypot with a burned LP and a perfect rug score."],
      ["Why do my sells fail while buys still work?", "Because the block is applied to transfers out, not in. On Solana that usually means a freeze on your token account, a transfer hook rejecting the transfer, or a fee so high the swap would exceed your slippage limit. The failed transaction on Solscan names which one it was."],
      ["Can a token become a honeypot after I buy?", "Yes, if the permission still exists. A freeze authority can freeze your account later, a fee authority can raise a transfer fee, and an upgradeable hook program can change its rules. That is why the live permission list matters more than a clean sell you saw yesterday."],
    ],
  },

  /* ==================================================================
     20 · Copy trading
     ================================================================== */
  {
    slug: "copy-trading",
    term: "Copy Trading",
    short: "Copy trading",
    title: "Copy Trading on Solana: What a Mirror Bot Really Costs",
    desc: "Copy trading mirrors another wallet's trades through a bot. How Solana copy bots work, the lag and fee drag nobody quotes, and the four checks that make a wallet worth copying.",
    keywords: "copy trading solana, solana copy bot, wallet copy trading, trojan copy trade, copy trading meaning crypto, mirror trading bot solana",
    eyebrow: "Glossary 20 · Execution",
    h1: "Copy trading",
    lede: "Copy trading means a bot watches a wallet and mirrors its buys and sells in your own account. It sounds like outsourcing the hard part. In practice you are buying the same token a few seconds later, at a worse price, paying your own fees, and taking on a position whose exit the other wallet has already planned.",
    definition: "Copy trading is the automated mirroring of another wallet's trades in your own account, usually through a bot that detects its transactions and submits follow-up orders.",
    quick: {
      head: "If you only check one thing, check the wallet's exits, not its entries",
      lines: [
        "<b>You trade second.</b> By the time the bot sees a buy, the price already moved; your entry is structurally worse.",
        "<b>Their exit is your exit, and it is behind you.</b> When the copied wallet sells, you are selling into the same move, after them.",
        "<b>Fees and slippage compound per trade.</b> A strategy with a thin edge dies after your costs, even if it worked for them.",
        "<b>Skill and luck look identical in a short history.</b> Check the wallet's losses and average hold time, not just its wins.",
      ],
    },
    sections: [
      {
        h2: "How a copy bot works",
        blocks: [
          { p: "The bot watches an address through an RPC subscription or a stream. When the wallet buys, the bot detects the transaction, builds an equivalent swap in your account and submits it with a priority fee high enough to land quickly. Some bots read the wallet's bundle or use pre-signed transactions; the fastest ones are also the ones most likely to be front-run by someone watching the same wallet." },
          { p: "The gap between their fill and yours is the whole problem. A copied buy lands one to several slots later, at a price the copied wallet's own trade helped move. On a launch that can be tens of percent; on a liquid token it can be a fraction of a percent. Copy trading works best where the price moves slowly, which is the opposite of where the strategy is usually sold." },
          { p: "Sells are worse. Your bot mirrors the sell when it sees it, so the copied wallet's sell is already in the pool, moving the price against your exit. If the wallet sells in pieces, you are last in every piece. If it sells everything at once, you are behind the dump." },
        ],
      },
      {
        h2: "The costs nobody quotes",
        blocks: [
          { ul: [
            "<b>Lag:</b> the price move between their fill and yours, which is largest exactly when the trade is most interesting.",
            "<b>Slippage:</b> your own size against the pool, on both legs, which the copied wallet may have optimised for its size instead of yours.",
            "<b>Fees:</b> priority fee per attempt, plus the bot's subscription or profit share, plus any Token-2022 transfer fee.",
            "<b>Failed copies:</b> transactions that revert still cost the fee, and a fast wallet generates a lot of them.",
          ] },
          { p: "Add them up and the copied wallet's edge has to be larger than the sum before you make anything. A wallet that turns a 15% average gain becomes a losing strategy once lag and fees take 8% per round trip, and that is before the trades that go wrong." },
        ],
      },
      {
        h2: "Judging a wallet worth copying",
        blocks: [
          { ol: [
            "Open the wallet on Solscan and look at its full history, not a leaderboard snippet.",
            "Read the losses as carefully as the wins: a wallet with a few large wins and many small losses is a lottery, not a strategy.",
            "Check average hold time and trade frequency: fast wallets are the hardest to copy profitably because your lag is largest.",
            "Check whether the wallet is an insider: funding linked to launches, first-slot buys or a creator relationship change what you are copying.",
          ] },
          { p: "Then paper-trade it. Mirror the wallet's trades in a simulated account for a few weeks and compare the simulated result with the wallet's. The gap is your real cost, measured rather than assumed." },
        ],
      },
      {
        h2: "What copy trading cannot give you",
        blocks: [
          { p: "It cannot give you the other person's information. A wallet that buys before announcements, or that is the creator's own, is not sharing that advantage; you are the exit liquidity for it. Copying an insider is the most expensive way to be the last buyer." },
          { p: "It also cannot give you their risk management. Position sizing, stop discipline and the decision to sit out are not in the transaction stream. You inherit the trades without the judgement that produced them, which is why copied accounts often hold positions through drawdowns the original wallet exited." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it means", "How to read it"], rows: [
            ["A leaderboard of wins with no losses shown", "Selection bias", "Open the wallet's full history"],
            ["Very fast trades, high frequency", "Your lag is largest where it hurts most", "Paper-trade before committing"],
            ["Wallet funded by a launchpad or the deployer", "You are copying an insider", "Read the funding, not the PnL"],
            ["Both your copies fail to land", "Fee cost with no position", "Count failed attempts in the cost"],
            ["Same wallet sells before you see it", "Structural exit disadvantage", "Size as if the exit is worse than theirs"],
          ] } },
        ],
      },
    ],
    verify: {
      name: "Evaluate a wallet before copy trading it",
      intro: "Four steps on free public data, before you pay a bot.",
      steps: [
        ["Read the full history", "Open the wallet on Solscan and page through its transactions. Count losses and wins rather than reading a leaderboard summary."],
        ["Measure hold time", "Note how long positions stay open. A wallet that holds minutes is nearly impossible to copy profitably because your lag is a large share of its edge."],
        ["Read the funding", "Check the wallet's first SOL transfer and its early positions. Insider funding changes the strategy from skill to advantage you cannot copy."],
        ["Paper-trade it first", "Mirror the trades in a simulated account for a few weeks and compare with the wallet's own results. The difference is your real cost."],
      ],
    },
    tools: [
      ["$10,000 paper arena", "Mirror a strategy before you risk anything", "https://autocatsol.com/#arena"],
      ["176-tool terminal", "Read the wallet and the token before you copy", "https://autocatsol.com/"],
      ["Paper trading guide", "A 30-day plan for testing a strategy honestly", "/guides/paper-trading-solana-memecoins.html"],
      ["Whale netflow", "What large wallets are doing, without following them", "/glossary/whale-netflow.html"],
    ],
    related: ["whale-netflow", "sniper-bot", "slippage"],
    faq: [
      ["Is copy trading profitable on Solana?", "Sometimes, but your result is not the copied wallet's result. You enter later, exit later, and pay your own fees and slippage on both legs, so the copied edge has to be larger than those costs. Fast strategies rarely clear that bar; slower, larger, more liquid trades have a better chance. Paper-trading the wallet first is the only honest test."],
      ["Why does my copied buy fill worse than theirs?", "Because their transaction moved the price before yours landed. The bot sees the trade after it is in the pool, then builds and sends yours, and by then the pool is at a worse price. The faster the strategy, the larger that gap, which is why copying launch snipers tends to be the worst case."],
      ["Can I copy a wallet without a paid bot?", "Not in real time, but you can copy the method: study the wallet's entries, exits and sizing, and make your own slower trades with the same criteria. That removes the lag advantage but also removes the fee drag, and it forces you to understand the strategy rather than inherit it."],
      ["How do I know a copied wallet is not an insider?", "Read the funding. A wallet whose first SOL came from a launch deployer, whose buys are first-slot, or whose positions sit in tokens before they are announced is trading on information rather than analysis. Copying it makes you the buyer it exits into — the last and most expensive participant in the sequence."],
    ],
  },

];

/* Batch 2 — terms 21 to 40 (AMM mechanics, wallet forensics and safety,
   supply and execution cost). It lives in its own file so these first
   twenty pages stay readable; everything downstream — the builder, the
   guides hub, the scan sitemap and the tests — reads the merged list. */
const { TERMS2 } = require("./glossary-pages.batch2.js");

/* Batches 3 to 6 — terms 41 to 60 (DeFi accounting, wallet hygiene,
   execution, token mechanics and the Solana account model). Each file is
   self-contained so a batch can be read or replaced on its own; the
   builder, the hub, the sitemap and the tests read the merged list. */
const { TERMS3 } = require("./glossary-pages.batch3.js");
const { TERMS4 } = require("./glossary-pages.batch4.js");
const { TERMS5 } = require("./glossary-pages.batch5.js");
const { TERMS6 } = require("./glossary-pages.batch6.js");

module.exports = {
  TERMS: TERMS.concat(TERMS2, TERMS3, TERMS4, TERMS5, TERMS6),
  TODAY,
  LAST_CHECKED,
  MODIFIED
};
