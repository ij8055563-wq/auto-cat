/* =====================================================================
   Guide batch 2 — guides 11 to 15 of the /guides/ cluster.

   Every page is a question typed into Google before a buy:
     · is this contract address the real one
     · can I sell this token at all
     · what approvals am I carrying
     · which DexScreener filters are worth setting
     · why market cap and FDV disagree

   Same rules as the first ten: free public data only, no holder count,
   no profit promise, and every guide names the limit of its own method.
   ===================================================================== */
"use strict";

const GUIDES2 = [
  /* ==================================================================
     11 · Fake contract address
     ================================================================== */
  {
    slug: "how-to-spot-fake-solana-contract-address",
    key: "Fake contract address",
    short: ["Spot a fake contract address", "The mint is the identity, the ticker is a label"],
    title: "Spot a Fake Solana Contract Address — Free Checks",
    desc: "A copy token reuses the name, ticker and logo of a real one. Four free checks on the mint — address, authorities, decimals and pool — that tell the two apart in a minute.",
    keywords: "fake solana contract address, how to spot fake token solana, solana fake token, copy token solana, contract address check, fake mint address",
    eyebrow: "Guide 11 · Token identity",
    h1: "How to spot a fake contract address",
    lede: "A fake token costs almost nothing to make: pick a name, copy the logo, mint a supply, open a pool. The only thing it cannot copy is the mint address, and that is the one field most buyers never look at. This guide is the four checks that separate the token you meant to buy from the one that was built to look like it.",
    badges: ["4 checks", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, compare the mint address character by character",
      lines: [
        "<b>The mint address is the token.</b> Name, ticker and logo are metadata that anyone can set on any mint.",
        "<b>A copy usually skips the boring fields</b>: different decimals, a rounder supply, a live update authority and a pool created this week.",
        "<b>Fake pools are usually shallow</b>: depth is expensive to fake, and a fake token has no reason to fund it.",
        "<b>Copy the address from the project's own site</b>, never from a chart, a DM or a search result.",
      ],
    },
    sections: [
      {
        h2: "Why the ticker is not the token",
        blocks: [
          { p: "On Solana a token is a mint account with an address. Everything a person recognises — the name, the symbol, the logo, the social links in the metadata — is data attached to that mint, and the attach step is open to anyone. A copy costs a few cents of rent and a minute of work." },
          { p: "That is why a search for a ticker can return several tokens with the same name and one of them can be a stranger's. The real one is the one whose mint address appears on the project's own channels, in the wallet you were told to use, or in a verified token list on an explorer." },
          { note: "Copy addresses, do not type them. A single changed character produces a valid address for a different token, and the eye is bad at base58 strings." },
        ],
      },
      {
        h2: "The four tells on the mint",
        blocks: [
          { table: { head: ["Check", "What the real token shows", "What a copy often shows"], rows: [
            ["Address", "Matches the project's published mint", "Same name, different address"],
            ["Mint and freeze authority", "Usually revoked, or a known program", "Often live, held by a plain wallet"],
            ["Decimals and supply", "The values the market quotes", "A rounder supply, copied decimals from another chain"],
            ["Metadata update authority", "Revoked once the branding is final", "Live, so the logo can be swapped to match a rebrand"],
          ] } },
          { p: "None of these proves the real token is good, and a copy can get all four right if someone bothers. What they do is separate the cheap fake from the real mint, which is the question you are asking when you paste an address." },
        ],
      },
      {
        h2: "The pool is the second half of the test",
        blocks: [
          { p: "A fake token needs a market to trade in, and a market needs liquidity. That is the expensive part: a copy has to put real SOL into a pool to look convincing, and the pool's owner can take it back at any moment. Real projects usually have several pools, longer history and LP arrangements they can point to." },
          { ul: [
            "<b>Age of the pool</b>: created today is a copy, a relaunch or a launch — check which.",
            "<b>Depth</b>: a $3k pool on a token claiming millions in market value is a display, not a market.",
            "<b>LP ownership</b>: one wallet means the market can end at its discretion.",
            "<b>Trades</b>: a pool with a handful of transactions is a stage set with one actor.",
          ] },
          { p: "The pool also tells you which token people are actually trading. If the ticker you want has two pools with the same symbol and one has a hundred times the volume, the market has already decided which address is real." },
        ],
      },
      {
        h2: "How the trick is delivered",
        blocks: [
          { p: "Most people meet a fake through a link: a reply under the project's post, a search ad, a DM with a \"new pair\" announcement, or a screenshot of a chart with the address cropped out. The link opens a page that looks like a swap or a chart, and the address behind it is the copy." },
          { p: "The second delivery is a poisoned history. Someone sends you a tiny amount of a token, or a transaction appears in your history from a lookalike address, so that the next time you copy an address from the list you pick the wrong one. Reading the first and last four characters is the defence, and it is the check people skip." },
          { warn: "If a site asks you to paste your seed phrase or to sign a message to \"verify\" a token, the token is not the subject. Close it. No legitimate check of a mint needs your keys." },
        ],
      },
      {
        h2: "A one-minute procedure",
        blocks: [
          { ol: [
            "<b>Get the address from the primary source</b>, not from a chart or a chat. The project's site, its pinned post, or a verified explorer list.",
            "<b>Paste it into the terminal or an explorer</b> and open the mint. Read authorities, decimals, supply and the metadata authority.",
            "<b>Open its pools</b> and note age, depth and LP ownership. If the pool is hours old and shallow, ask what you are buying.",
            "<b>Compare with the market you saw advertised</b>: if the market cap or the volume does not match, you are looking at a different token.",
          ] },
          { fine: "The whole check is free and takes about a minute. The loss it prevents is total, which is why it is worth doing on every token, not only the suspicious ones." },
        ],
      },
      {
        h2: "What the check cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the real token is worth buying. A verified address can belong to a project with an open mint authority, a thin pool and a team that leaves next week. Identity and quality are separate questions." },
          { p: "It also cannot stop a copy from being created tomorrow. Anyone can mint a lookalike at any time, so the check is something you do per trade rather than per project." },
          { fine: "Free sources: the mint account for authorities and supply, the pool account for depth and LP, and the project's own pinned links for the address. AutoCat prints the mint, the authorities and the deepest pool on one screen, which is the whole check in one place." },
        ],
      },
    ],
    howto: {
      name: "Verify a Solana token address before buying",
      description: "Four checks on free public data, in about a minute, with no wallet connection.",
      totalTime: "PT2M",
      steps: [
        { name: "Copy the mint from the project", text: "Take the mint address from the project's own site or pinned post, not from a chart, a reply or a search result. Copy it rather than typing it." },
        { name: "Paste it into the terminal", text: "Open AutoCat with the address. The scan card reads the mint, the authorities and the deepest pool for that exact token." },
        { name: "Read the authorities", text: "Check mint, freeze and metadata update authority. A copy usually leaves them live so the branding can be changed later." },
        { name: "Read the pool", text: "Look at age, depth and LP ownership. A pool created today with a few thousand dollars of liquidity is not the market the ticker suggested." },
        { name: "Compare with what you saw", text: "If the volume or market cap on the real mint does not match the chart you were shown, you were looking at a different address." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Every field above comes from a public account. Nothing here needs a wallet, a signature or an account.",
    tools: [
      ["Mint and authority card", "The mint, its authorities, decimals and supply, printed for the address you paste.", "/#scanPanel"],
      ["Pool depth ladder", "The deepest pool's reserves and what a sell of your size would move.", "/#scanPanel"],
      ["RugCheck report", "Contract risk flags for the exact mint, including mutability.", "/#scanPanel"],
      ["Live token scans", "The same read applied to 151 tokens, so you can compare what a real one looks like.", "/scan/"],
    ],
    faq: [
      ["Can two Solana tokens have the same name?", "Yes, and easily. Name, ticker and logo are metadata fields on a mint, and anyone can create a mint with any values. Only the address is unique, which is why the address is the identity and everything else is a label."],
      ["How do I find the real contract address?", "From the project itself: its website, its pinned social post, or a verified token page on an explorer. If two sources disagree, the older verified one is usually right — and a chart page is not a source, because anyone can create a pair."],
      ["What happens if I buy a fake token?", "You buy a token whose only market is a pool someone controls. They can withdraw the liquidity, leaving you with a balance that cannot be sold, or sell their own supply into your buy. There is no recovery mechanism; the transaction is final."],
      ["Is a token with a revoked authority always real?", "No. Revoking authorities is a normal step for a real project and a cheap step for a copy, so it narrows the field without closing the question. The address, the pool's history and the market's volume are what decide which mint the market treats as real."],
    ],
    seeAlso: ["how-to-check-solana-token-honeypot", "read-solana-token-holder-distribution", "how-to-spot-solana-bundler"],
  },

  /* ==================================================================
     12 · Honeypot check
     ================================================================== */
  {
    slug: "how-to-check-solana-token-honeypot",
    key: "Honeypot check",
    short: ["Check for a honeypot", "Buy works, sell does not"],
    title: "How to Check a Solana Token for a Honeypot (2026)",
    desc: "A honeypot lets you buy and blocks the sell. The four Solana mechanisms behind it, the free checks that catch each, and the one test that proves an exit.",
    keywords: "honeypot check solana, cannot sell token solana, honeypot token test, solana sell blocked, honeypot detector, token sell test",
    eyebrow: "Guide 12 · Exit risk",
    h1: "How to check a Solana token for a honeypot",
    lede: "A honeypot is a token that accepts your buy and refuses your sell. On Solana there is no hidden contract logic to find: the block is always one of a few permissions, and each one is a public field. The work is knowing which field to read, and running the one test that a field cannot replace.",
    badges: ["4 mechanisms", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check that a sell is possible",
      lines: [
        "<b>A freeze authority is the classic block</b>: it can stop your token account from sending.",
        "<b>Token-2022 adds three more</b>: a transfer hook, a near-maximum transfer fee and a permanent delegate.",
        "<b>Buys working proves nothing</b>. The trap is on the other side of the trade.",
        "<b>The only proof is a sell</b>: simulate it, and if you still want in, buy a tiny amount and sell it immediately.",
      ],
    },
    sections: [
      {
        h2: "What a honeypot is on Solana",
        blocks: [
          { p: "A honeypot is a token whose transfers in work and transfers out do not, or cost so much that the sale is pointless. The chart looks alive because buys land and the price ticks up; the holder list grows; nothing looks broken until someone tries to leave." },
          { p: "On other chains this is usually hidden code inside a token contract. On Solana the standard token program has no branch like that, so a honeypot has to be built from permissions that already exist: a freeze authority, a Token-2022 extension, or a fee that can be raised." },
          { note: "That is good news, because permissions are readable before you buy, and none of them require trusting an audit. It is also why the check is a checklist rather than a search for a clever exploit." },
        ],
      },
      {
        h2: "The four mechanisms",
        blocks: [
          { table: { head: ["Mechanism", "How it blocks a sell", "Where to look"], rows: [
            ["Freeze authority", "Your token account is frozen and cannot send", "Mint account: freeze authority field"],
            ["Transfer hook", "A program rejects the transfer out", "Token-2022 extension list, then the hook program"],
            ["Transfer fee", "Selling pays a fee near the whole amount", "Token-2022 extension list and fee authority"],
            ["Permanent delegate", "The delegate can empty or burn your account", "Token-2022 extension list"],
          ] } },
          { p: "There is a fifth case that is not a mechanism at all: a pool so thin that a sell has no price. The result is the same — you cannot realise value — but nothing on the mint is wrong, and no permission check will catch it. That is why depth is part of this guide and not a separate topic." },
        ],
      },
      {
        h2: "Testing the exit",
        blocks: [
          { p: "A permission list tells you what could block a sale. Only a sell tells you what does. The gap matters because a freeze authority can be used selectively and later, a hook can trigger on a specific wallet, and a fee authority can raise the rate after your buy." },
          { ol: [
            "<b>Read the permissions.</b> Mint and freeze authority, then the Token-2022 extensions. Any live mechanism goes on the list.",
            "<b>Read the pool.</b> Depth and LP ownership. A pool with no exit depth is a sell block by economics.",
            "<b>Simulate your size.</b> Run the sell through a price-impact simulator. If the simulated fill is a fraction of the quote, the exit is already gone.",
            "<b>Do a tiny round trip.</b> Buy a small amount and sell it at once. If the sell fails, read the error on an explorer before adding anything.",
          ] },
          { fine: "The round trip costs two fees and a little slippage. It is the cheapest audit available on a token whose contract you do not fully understand." },
        ],
      },
      {
        h2: "Reading a failed sell",
        blocks: [
          { p: "When a sell fails, the transaction's error names the program that refused it. A token program error on a frozen account is a freeze; a custom program error from a hook program is the hook; a slippage error is not a honeypot at all but a price that moved past your limit." },
          { ul: [
            "<b>Account frozen</b>: the mint's freeze authority acted, or the account was frozen at creation by a default-state extension.",
            "<b>Custom error from an unknown program</b>: likely a transfer hook. Open the program id in the mint's extensions and check its upgrade authority.",
            "<b>Fee exceeds amount</b>: a Token-2022 transfer fee is taking the proceeds.",
            "<b>Slippage exceeded</b>: not a honeypot. The pool moved; the trade would have filled at a worse price.",
          ] },
        ],
      },
      {
        h2: "What a clean check does not prove",
        blocks: [
          { p: "It does not prove the exit will work tomorrow. A fee authority can raise a fee, a hook program can be upgraded, a freeze authority can freeze a specific wallet after a delay. The safe reading is the live permission list, not the successful sell you saw an hour ago." },
          { p: "It also does not prove the token is worth holding. A token with every permission revoked and a clean simulated sell can still be a token whose price falls while you hold it. Honeypot is one failure mode among many." },
          { warn: "Any token whose team promotes buys while the freeze authority is open deserves no benefit of the doubt. The intent may be benign; the permission is not." },
        ],
      },
      {
        h2: "Where this check fits",
        blocks: [
          { p: "Run it before the first buy, and again before a large add. The check is cheap, and the failure mode — a position you cannot exit — is the one that cannot be fixed by waiting." },
          { p: "If you trade many new tokens, keep the order fixed: permissions, pool, simulation, round trip. A checklist exists to stop the step that gets skipped under excitement, and the round trip is always the step people skip." },
          { fine: "AutoCat prints the freeze authority, the Token-2022 extensions and the pool depth on one card, so the first three steps are a single read. The round trip is still yours to do." },
        ],
      },
    ],
    howto: {
      name: "Check whether a Solana token can be sold",
      description: "Four steps, free until the last, in the order that catches most traps.",
      totalTime: "PT3M",
      steps: [
        { name: "Read the mint", text: "Open the mint and check the freeze authority. If it is live, a sell can be blocked at any time and the rest of the check is academic." },
        { name: "List the extensions", text: "For a Token-2022 mint, read the extension list. A transfer hook, a transfer fee near the maximum or a permanent delegate each blocks or taxes an exit." },
        { name: "Simulate the sell", text: "Run your intended size through the sell-impact simulator against the deepest pool. If the fill collapses, the exit is gone for economic reasons." },
        { name: "Do a tiny round trip", text: "Buy a small amount and sell it immediately. If the sell fails, open the transaction and read which program refused before doing anything else." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Authorities, extensions and pool depth are public fields. The simulator applies the pool's own curve to your size.",
    tools: [
      ["Freeze and authority card", "Mint, freeze and update authorities for the exact token.", "/#scanPanel"],
      ["Extension list", "Token-2022 hooks, fees and delegates on the same card.", "/#scanPanel"],
      ["Sell-impact simulator", "What your size would actually fill at, before you buy it.", "/#scanPanel"],
      ["Honeypot glossary term", "The mechanism and its limits in one page.", "/glossary/honeypot.html"],
    ],
    faq: [
      ["Can a honeypot be detected without buying?", "Partly. The permissions that block a sell are public, and a simulator can price your exit against the pool. What cannot be detected without a sale is a block that triggers only for your wallet or only after a delay, which is why a tiny round trip is the only conclusive test."],
      ["Is my sell failing because of a honeypot?", "Not always. The three common causes are a frozen account, a hook or fee rejecting the transfer, and slippage: the pool moved past your limit while the transaction waited. The failed transaction names which; read it before changing anything."],
      ["Do all Token-2022 tokens block sells?", "No. Token-2022 is a standard, and most mints use its features for legitimate purposes — fees for a treasury, hooks for compliance, delegates for a program. The question is which extensions are present and who controls them, not which program the mint uses."],
      ["What if the freeze authority is revoked but the pool is thin?", "You can sell, at a price set by the pool's depth. A sell that returns a fraction of the quote is economically the same as a block: the tokens are transferable and the value is not. Check depth alongside permissions."],
    ],
    seeAlso: ["how-to-spot-fake-solana-contract-address", "how-to-spot-solana-bundler", "calculate-amm-slippage-before-selling"],
  },

  /* ==================================================================
     13 · Revoke approvals
     ================================================================== */
  {
    slug: "how-to-revoke-solana-token-approvals",
    key: "Revoke approvals",
    short: ["Revoke token approvals", "Phantom and Solflare, step by step"],
    title: "Revoke Token Approvals on Phantom & Solflare (2026)",
    desc: "Every approval you leave open is a standing permission. Where Phantom and Solflare list them, how to read a delegate on chain, and how to revoke one safely. Free to check.",
    keywords: "revoke token approval solana, phantom revoke approvals, solflare revoke, spl token delegate, how to revoke solana, token approval check",
    eyebrow: "Guide 13 · Wallet hygiene",
    h1: "How to revoke token approvals on Phantom and Solflare",
    lede: "An approval is a permission you gave once and probably forgot. On Solana it sits in your token account as a delegate, it survives disconnecting the wallet, and it lets another address move that token until you clear it. Revoking is a single transaction — the work is finding the ones worth clearing.",
    badges: ["Step by step", "176 tools · $0", "Free public data", "No sign-up"],
    quick: {
      head: "If you only check one thing, clear approvals on tokens you no longer trade",
      lines: [
        "<b>The permission lives in your token account</b>, in the delegate and delegated-amount fields.",
        "<b>Phantom and Solflare both list open approvals</b> in their settings, with a revoke action that sends the Revoke instruction.",
        "<b>Disconnecting does not revoke anything</b>. The delegate stays on chain until a transaction clears it.",
        "<b>Revoke is cheap</b>: one network fee per token account, no contract to pay.",
      ],
    },
    sections: [
      {
        h2: "What an approval is, in one paragraph",
        blocks: [
          { p: "The token program lets a token account's owner name a delegate and an amount. From that moment the delegate can move up to that amount without the owner signing again. A Revoke instruction clears the delegate and the amount." },
          { p: "Because the permission is stored per token account rather than per program, Solana does not accumulate the long list of per-contract allowances an EVM wallet does. What it does accumulate is one delegate per token, on every token account you have ever approved, and those stay until cleared." },
          { note: "An approval cannot move SOL or move other tokens: it is scoped to the token account it sits in. The wallet-wide losses come from other signatures, which is why this guide also covers what to look for next to an approval." },
        ],
      },
      {
        h2: "Finding approvals in Phantom",
        blocks: [
          { ol: [
            "<b>Open Phantom and select the wallet</b> whose approvals you want to check.",
            "<b>Go to the wallet's settings</b> and find the connected apps or approvals section. Phantom lists the apps that hold permissions, with the tokens and amounts.",
            "<b>Pick the ones you no longer use</b>: a bot you stopped trading with, a site you visited once, a marketplace you do not use.",
            "<b>Confirm the revoke</b> and approve the transaction. It costs a network fee and clears the delegate.",
          ] },
          { p: "Interfaces move between versions, so the label may read differently on yours. The transaction is always the same: a Revoke instruction on the token account, visible on an explorer as such after it lands." },
        ],
      },
      {
        h2: "Finding approvals in Solflare",
        blocks: [
          { ol: [
            "<b>Open Solflare and select the wallet</b>, then open its settings or the token's detail view.",
            "<b>Look for the approvals or permissions list</b>, which shows tokens with an open delegate.",
            "<b>Revoke individually</b> rather than all at once if you still use some of the tools, so you do not break a position you are managing.",
            "<b>Confirm and check the explorer</b>: the token account's delegate field should now be empty.",
          ] },
          { fine: "Both wallets read the same on-chain field. If the interface lags, the explorer is the source of truth." },
        ],
      },
      {
        h2: "Reading a delegate directly",
        blocks: [
          { p: "If you would rather skip the wallet interface, read the token accounts yourself. Open your wallet address on an explorer, switch to token accounts, and open one. The delegate field is either null or an address, and the delegated amount sits next to it." },
          { table: { head: ["What you see", "What it means", "What to do"], rows: [
            ["Delegate null", "Nothing is approved", "Nothing"],
            ["Delegate is a known program vault", "A tool you use holds the permission", "Keep if you still use it"],
            ["Delegate is a plain wallet", "A person or a service holds the permission", "Revoke unless you know why"],
            ["Delegated amount near total supply", "The delegate can empty the account", "Revoke now"],
          ] } },
        ],
      },
      {
        h2: "What else to look for while you are there",
        blocks: [
          { p: "Approvals are one of several signatures that can cost you a wallet. While you are auditing, look for the others: an account owner change, a close-account instruction on a token account, a set-authority instruction on a mint you own, and any transaction that asked you to sign a message with no readable action." },
          { ul: [
            "<b>SetAuthority</b>: changes who controls a mint or a token account. Rarely legitimate from a site.",
            "<b>CloseAccount</b>: closes a token account and returns rent, which can be used to make an approval look like a harmless cleanup.",
            "<b>Transfer</b>: moves the balance outright; no revoke can undo it.",
            "<b>Approve with a huge amount</b>: the classic drainer setup, disguised as a swap or a mint.",
          ] },
          { warn: "A site that asks for a signature to \"verify ownership\" and shows no readable action is asking for a blind signature. Decline and close the tab; there is no legitimate reason for it." },
        ],
      },
      {
        h2: "How often to do this",
        blocks: [
          { p: "Once a month is enough for most wallets, plus immediately after any site you did not expect to approve. The cost is a fee per token account, and the alternative is a permission that outlives the reason for it." },
          { p: "The better habit is to revoke at the end of the session. When you close a position or stop using a tool, clear its approval in the same sitting; the permission exists to support an action, and when the action is over it is only a liability." },
          { fine: "Use a separate wallet for anything you do not trust. A wallet with nothing in it can approve whatever it likes, and the wallet holding your positions never sees the site." },
        ],
      },
    ],
    howto: {
      name: "Audit and clear Solana token approvals",
      description: "A four-step sweep through a wallet's open permissions, using free tools only.",
      totalTime: "PT6M",
      steps: [
        { name: "List the token accounts", text: "Open the wallet address on an explorer and switch from balances to token accounts. Each account carries its own delegate." },
        { name: "Read each delegate", text: "Open the accounts and note whether the delegate field is empty. A filled field is a live permission with the delegated amount beside it." },
        { name: "Decide which are stale", text: "Keep approvals for tools you use now. Clear the ones for sites you visited once, bots you stopped using and tokens you no longer hold a position in." },
        { name: "Revoke and confirm", text: "Revoke through the wallet's approvals screen or a direct Revoke instruction, then reopen the token account and check the delegate is empty." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Nothing here needs a signature. The reads are public, and the only transaction is the revoke you decide to send.",
    tools: [
      ["Token account reader", "Delegates and authorities printed for any wallet or mint.", "/#scanPanel"],
      ["Freeze authority", "The mint-level permission a revoke cannot clear.", "/glossary/freeze-authority.html"],
      ["Permanent delegate", "A Token-2022 delegate that cannot be revoked at all.", "/glossary/permanent-delegate.html"],
      ["Blind signing", "The signature that costs more than an approval.", "/glossary/blind-signing.html"],
    ],
    faq: [
      ["Does disconnecting a wallet revoke approvals?", "No. Disconnecting ends the site's ability to request signatures. The delegate recorded in your token account stays until a Revoke instruction clears it, which is why the approvals list is worth checking separately."],
      ["Can revoking break a position I am managing?", "It can. If a bot or a lending position relies on the approval, clearing it stops that tool from moving the token. Revoke the ones you no longer need and leave the active ones, then clear them when the position closes."],
      ["How much does a revoke cost?", "One network fee per token account, plus the priority fee if the network is busy. There is no contract fee, because the instruction goes to the token program. Revoking ten accounts is ten small fees."],
      ["Are approvals the only way a wallet can be drained?", "No. A transfer, a close-account, a set-authority or a blind signature can each cost you funds, and none of them is an approval. That is why the habit that matters most is reading what a transaction will do before signing it."],
    ],
    seeAlso: ["solana-wallet-drainer-signatures", "how-to-check-solana-token-honeypot", "read-solana-token-holder-distribution"],
  },

  /* ==================================================================
     14 · DexScreener filters
     ================================================================== */
  {
    slug: "dexscreener-filters-for-solana",
    key: "DexScreener filters",
    short: ["DexScreener filters", "Six settings that remove the noise"],
    title: "DexScreener Filters for Solana: 6 Free Settings",
    desc: "DexScreener's filters hide the pairs you would never trade. Which six settings do the work on Solana, what each one removes, and where the filters stop helping. Free reads.",
    keywords: "dexscreener filters, dexscreener solana filter, how to filter dexscreener, liquidity filter dexscreener, dexscreener settings, find solana pairs",
    eyebrow: "Guide 14 · Screening",
    h1: "DexScreener filters for Solana: the six that matter",
    lede: "DexScreener lists thousands of Solana pairs, most of which are dead, duplicated or unswappable. The filters exist to cut that list to something a person can read. Six of them do almost all the work, and knowing what each one hides is more useful than adding more of them.",
    badges: ["6 filters", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only set one filter, set a liquidity floor",
      lines: [
        "<b>Liquidity is the filter that removes the unswappable</b>. A floor in dollars is the single biggest cut.",
        "<b>Age hides the launch noise</b> or shows it, depending on which way you set it.",
        "<b>Volume and transaction count separate a market from a display</b>, and they disagree more often than you would think.",
        "<b>Filters do not check safety</b>. They remove pairs you cannot trade; they do not tell you whether you should.",
      ],
    },
    sections: [
      {
        h2: "What the filter panel is doing",
        blocks: [
          { p: "Every filter is a condition on a field DexScreener computes per pair: liquidity, volume, price change, age, transaction counts. Applying one removes pairs that do not meet it, and the list you see is the intersection of everything you set." },
          { p: "That means filters compound. A liquidity floor plus an age floor plus a volume floor can leave a list so short that you are looking at the same six pairs every day — which may be correct, and is worth noticing, because a short list is a statement about the market rather than about your settings." },
          { note: "Filters are a first pass, not a verdict. Everything they cannot see — authorities, LP ownership, holder concentration — is where the actual decision lives." },
        ],
      },
      {
        h2: "The six worth setting",
        blocks: [
          { table: { head: ["Filter", "What it removes", "A starting point"], rows: [
            ["Liquidity", "Pairs too thin to exit", "A floor you can sell your size into, not a fixed number"],
            ["Age", "Brand-new launches, or old ones, depending on the direction", "Hours to days for new tokens, weeks for established"],
            ["24h volume", "Pools with no trading", "A multiple of your intended position"],
            ["Transactions", "Pairs with a handful of trades", "Enough that a single wallet is not the market"],
            ["Price change", "Whatever you are not looking for", "Only if you are screening for a move"],
            ["DEX or pair", "Other venues and quote assets", "The pool type you can actually read"],
          ] } },
          { p: "The liquidity floor is the one to think hardest about, because it has to be relative. The question is not \"is $30k enough\" but \"is the pool deep enough that my exit does not move the price\". A $30k pool absorbs a $300 sell; it does not absorb a $3,000 one." },
        ],
      },
      {
        h2: "How the filters mislead",
        blocks: [
          { p: "Volume is the field most easily manufactured. A wash trader can produce volume without conviction, so a pair that passes a volume floor can be a pair with no real buyers. The transaction count is slightly harder to fake, and the ratio of volume to liquidity is a useful sanity check: a pool trading ten times its own depth in a day is either genuinely active or being cycled." },
          { p: "Age is ambiguous. A pair created two minutes ago has no history to read; a pair created two years ago may be a token nobody wants. The filter is useful for choosing which question you are asking, not for judging quality." },
          { ul: [
            "<b>Filtered-out does not mean bad</b>: a real token can fail a volume floor on a quiet day.",
            "<b>Filtered-in does not mean safe</b>: a pair can pass every filter and have an open freeze authority.",
            "<b>Numbers are per pair, not per token</b>: a token with three pools shows three rows, and the biggest is not always the one with the best price.",
          ] },
        ],
      },
      {
        h2: "A workable setup for a first pass",
        blocks: [
          { ol: [
            "<b>Start on the Solana pairs list</b>, sorted by volume rather than by price change, so you are not looking at the day's noise first.",
            "<b>Set a liquidity floor you can justify</b>: a number at which your usual position is a small fraction of the pool.",
            "<b>Add a transaction floor</b> so a pair with five trades does not appear as a market.",
            "<b>Set age to the window you are interested in</b>: new launches for a launch screen, days or weeks for a swing screen.",
            "<b>Open the pair and read what the list cannot show</b>: authorities, LP ownership, holder concentration and the sell-side depth.",
          ] },
          { fine: "Save different filter sets for different questions. A launch screen and a swing screen want opposite age settings, and mixing them produces a list that is bad at both." },
        ],
      },
      {
        h2: "Where the filters stop",
        blocks: [
          { p: "They stop at the contract. DexScreener does not tell you whether the freeze authority is live, whether the LP is one wallet or whether the top holders are a bundle. Those are separate reads, and they are the ones that decide whether a pair that passed your filters can hurt you." },
          { p: "They also stop at the pool. A pair's liquidity is the pool's reserves, not the token's market: a token can have a deep pool and a concentrated float, which the pair page does not show in a way that is easy to read." },
          { warn: "A filter panel can create false confidence: the list looks curated, so everything on it feels vetted. It is vetted for the six fields you set and nothing else." },
        ],
      },
      {
        h2: "The next read after the filter",
        blocks: [
          { p: "Once a pair passes, the useful sequence is: mint authorities, LP ownership, holder concentration with the pool excluded, then sell-side depth at your size. Four reads, all free, and each one answers a question the filters deliberately ignore." },
          { p: "AutoCat prints those four on the same page as the pair, which is why it exists next to a chart rather than instead of one. The chart tells you what happened; the four reads tell you what can happen next." },
          { fine: "If you only ever add one habit to a DexScreener workflow, make it this: after the filters, open the mint. The filters choose what to look at; the mint decides whether to trade it." },
        ],
      },
    ],
    howto: {
      name: "Set up a Solana pair screen that filters the noise",
      description: "Five steps to a short list you can actually read, then the reads the filters cannot do.",
      totalTime: "PT5M",
      steps: [
        { name: "Open the Solana pairs list", text: "Sort by volume rather than by price change so the first page is activity, not the day's biggest mover." },
        { name: "Set a liquidity floor", text: "Choose a floor relative to your position: your usual size should be a small fraction of the pool, not a large one." },
        { name: "Add a transaction floor", text: "Require enough trades that a single wallet cannot be the entire market. Five trades is not a market." },
        { name: "Set age to your question", text: "New launches need hours; swing trades need days or weeks. A single setting cannot serve both screens." },
        { name: "Read the mint and the pool", text: "For each pair that passes, open the mint authorities, the LP ownership and the holder concentration before deciding anything." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "The filters choose the list; these tools answer the questions the filters cannot.",
    tools: [
      ["Mint and authority card", "Freeze, mint and update authority for the token behind the pair.", "/#scanPanel"],
      ["LP ownership", "Who can withdraw the pool the filter counted as liquidity.", "/glossary/lp-burn.html"],
      ["Holder concentration", "Top holders with the pool excluded, and insider networks.", "/#whale-cluster"],
      ["Sell-impact simulator", "Whether the pool that passed your floor can absorb your exit.", "/#scanPanel"],
    ],
    faq: [
      ["What liquidity filter should I use on DexScreener?", "One relative to your position, not a fixed number: your usual sell should be a small fraction of the pool, so a $300 position is comfortable in a $30k pool and a $3,000 one is not. Start from your exit and set the floor beneath it."],
      ["Can DexScreener filters detect scams?", "No. The filters work on liquidity, volume, age and trade counts, none of which describe permissions or ownership. A pair can pass every filter while the mint's freeze authority is live and the LP sits in one wallet."],
      ["Why do several pairs show for one token?", "Because a token can have several pools across venues and quote assets. Each pair has its own liquidity, volume and price, and the deepest one is usually but not always the best to trade. Read the pool you would actually use."],
      ["Does high volume mean the token is real?", "It means trades happened. Volume can be manufactured by wash trading, and on a new pair it can come from bots crossing each other. Compare volume with liquidity and with the number of distinct wallets trading before treating it as demand."],
    ],
    seeAlso: ["how-to-spot-solana-bundler", "read-solana-token-holder-distribution", "how-to-check-solana-token-honeypot"],
  },

  /* ==================================================================
     15 · Market cap vs FDV
     ================================================================== */
  {
    slug: "market-cap-vs-fdv-dilution-trap",
    key: "Market cap vs FDV",
    short: ["Market cap vs FDV", "The dilution number nobody quotes"],
    title: "Market Cap vs FDV: Solana's Dilution Trap (2026)",
    desc: "Market cap prices the supply in circulation; FDV prices all of it. How the gap is created on Solana launches in 2026, how to compute both, and what a wide gap means for a buyer.",
    keywords: "market cap vs fdv, fdv meaning crypto, fully diluted valuation, solana token dilution, circulating supply, mcap vs fdv trap",
    eyebrow: "Guide 15 · Valuation",
    h1: "Market cap vs FDV: the dilution trap on Solana tokens",
    lede: "Market cap is the price multiplied by the supply that exists. FDV is the price multiplied by the supply that will exist. On a token where most of the supply is still locked or unissued, those two numbers can differ by a factor of ten — and the chart headline almost always quotes the smaller one.",
    badges: ["Two numbers", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, ask what supply you are pricing",
      lines: [
        "<b>Market cap uses circulating supply</b>, which on a new token may be a small fraction of the total.",
        "<b>FDV uses the full supply</b>, including what is locked, vested or still to be minted.",
        "<b>A wide gap is a promise of future selling</b> at prices your entry helped set.",
        "<b>Neither number is a valuation</b>: they are the price times a supply, and the supply is an estimate nobody audits.",
      ],
    },
    sections: [
      {
        h2: "The two definitions, exactly",
        blocks: [
          { p: "Market capitalisation is price times circulating supply: the tokens that are tradeable today. Fully diluted valuation is price times the total supply that will ever exist, or that exists including locked allocations, depending on who is counting." },
          { p: "The ambiguity is the point. \"Circulating\" is not a field on a mint account; it is a definition a data provider applies. Locked team tokens, treasury balances, unclaimed airdrops and liquidity that is technically in a pool all get counted differently by different sites, so the same token can show three market caps." },
          { note: "FDV is firmer, because total supply is either the mint's supply or a stated maximum. That is why the two numbers disagreeing is informative: the disagreement is a statement about how much supply is not circulating." },
        ],
      },
      {
        h2: "Where the gap comes from on a Solana launch",
        blocks: [
          { p: "A launchpad token typically starts with a small float: the curve sells a portion, the rest is held by the deployer, a treasury or a lock. The price is set by the small float, so market cap looks modest while the fully diluted number is many times larger." },
          { p: "Unlocks then arrive as selling pressure on a schedule the token's own documentation may or may not publish. A buyer who priced the token at market cap is buying a claim that will be diluted; the seller on the other side is often the party whose tokens were cheap or free." },
          { ul: [
            "<b>Team and treasury allocations</b>: usually the largest locked block, released on a schedule or at the team's discretion.",
            "<b>Liquidity incentives</b>: tokens paid to depositors, which enter the float continuously.",
            "<b>Unminted supply</b>: a live mint authority is FDV with no limit at all.",
            "<b>Airdrops and points conversions</b>: announced distributions that have not landed yet.",
          ] },
        ],
      },
      {
        h2: "How to compute both yourself",
        blocks: [
          { ol: [
            "<b>Read the mint's supply and decimals.</b> Divide by ten to the decimals to get the display supply; that is your maximum if the mint authority is revoked.",
            "<b>Read the mint authority.</b> If it is live, total supply is not a maximum and FDV is a lower bound.",
            "<b>Estimate the float</b>: the pool's balance plus the balances of wallets that are free to sell, excluding locked programs and burn addresses.",
            "<b>Multiply each by the price</b> and compare. A float of 15% means the market cap you see is a sixth of the FDV.",
          ] },
          { fine: "The estimate is rough, and rough is the correct standard: the number a data provider prints is also an estimate, usually one it does not explain." },
        ],
      },
      {
        h2: "What a wide gap means for a buyer",
        blocks: [
          { p: "A wide gap is not automatically bad. A token with a long vesting schedule, a real product and a treasury that funds development can have a large FDV and a healthy float. The question is who holds the locked supply and what they are likely to do with it when it unlocks." },
          { p: "What makes it a trap is when the gap is not disclosed. If the chart header shows a market cap that implies a small, cheap token while the FDV is ten times higher, every buyer is pricing the wrong thing. The price is set at the margin by the float, and the float is the least informed participant's supply." },
          { table: { head: ["Situation", "Market cap vs FDV", "What it usually means"], rows: [
            ["Small float, most supply locked", "Wide gap", "Future selling on a schedule"],
            ["Live mint authority", "FDV is unbounded", "Dilution at someone's discretion"],
            ["All supply in the pool", "Numbers converge", "No overhang, but the pool sets the price"],
            ["Burn address holds a large block", "Gap without sellers", "Supply removed, overhang gone"],
          ] } },
        ],
      },
      {
        h2: "The number nobody quotes",
        blocks: [
          { p: "Between market cap and FDV there is a third number that matters more than either: the float-adjusted value of what can be sold in the next month. It is not on any dashboard, because it requires reading who holds what and when their lock ends." },
          { p: "For a trader holding for hours, the unlock schedule rarely matters. For a holder of weeks, it is the dominant variable, because the unlock is the moment the supply that was priced at the margin becomes supply that can sell." },
          { warn: "If a project will not say what its float is or when the rest unlocks, treat the FDV as unknown rather than as the smaller number. Unknown dilution is a reason to size down, not a reason to trust the market cap." },
        ],
      },
      {
        h2: "What neither number tells you",
        blocks: [
          { p: "Neither is a valuation of the business or the token's usefulness. A memecoin has no cash flow to discount; its price is a coordination game, and the supply numbers only describe how many tickets exist." },
          { p: "Neither accounts for demand. A token with a low market cap and no buyers is cheap on the way to zero, and a token with a high FDV and real demand can keep rising. Supply sets the arithmetic; demand sets the outcome." },
          { fine: "Read both, note the gap, and then read the thing that decides your exit: the pool's depth. A supply argument does not matter if the pool cannot absorb your sell." },
        ],
      },
    ],
    howto: {
      name: "Check a Solana token's supply and FDV",
      description: "Four reads on the mint and the float, all free, in a few minutes.",
      totalTime: "PT4M",
      steps: [
        { name: "Read total supply", text: "Open the mint, read the supply and decimals, and divide to get the display supply. With a revoked mint authority this is the maximum." },
        { name: "Check the mint authority", text: "If it is live, the total is not fixed and FDV is a floor rather than a ceiling. That is a different risk from a locked schedule." },
        { name: "Estimate the float", text: "Add the pool balance and the wallets that are free to sell, excluding lock programs and burn addresses. Divide by total supply for the float percentage." },
        { name: "Compare the two valuations", text: "Multiply price by float and by total supply. Note the gap, then find out who holds the gap and when it unlocks." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Supply comes from the mint, the float from the holders, and the overhang from the insider networks. All three are public.",
    tools: [
      ["Supply and decimals", "Total supply in display units with the mint authority beside it.", "/#scanPanel"],
      ["Holder concentration", "Top holders with the pool excluded, which is the float's shape.", "/#whale-cluster"],
      ["Insider networks", "Which supply came from the launch and how much is still held.", "/#scanPanel"],
      ["FDV glossary term", "The definition and its limits in one page.", "/glossary/market-cap-vs-fdv.html"],
    ],
    faq: [
      ["Which number should I use, market cap or FDV?", "Both, and for different questions. Market cap tells you what the tradeable supply is priced at today; FDV tells you what the whole supply would be worth at that price. If you plan to hold through an unlock, FDV is the number that describes the supply that will compete with your exit."],
      ["Why is FDV so much higher than market cap on new tokens?", "Because the float is small. A launch that sells a fraction of supply sets its price on that fraction, so the price is high relative to the total. The rest of the supply is held or locked, and it becomes sellable later — which is why the gap is a schedule, not a valuation."],
      ["Does a high FDV mean a token will fall?", "Not by itself. A high FDV with a long lock, a funded treasury and real demand can hold. What tends to fall is a high FDV whose holders are the team, whose schedule is short, and whose float was priced by buyers who never saw the number."],
      ["How do I find the unlock schedule?", "From the project's own documentation, if it publishes one, and from the lock program's accounts if the tokens are locked on chain. If neither exists, the schedule is the deployer's discretion, which is the least favourable answer for a buyer."],
    ],
    seeAlso: ["read-solana-token-holder-distribution", "how-to-spot-fake-solana-contract-address", "solana-stop-loss-take-profit"],
  },
];

module.exports = { GUIDES2 };
