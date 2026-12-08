/* =====================================================================
   Glossary batch 4 — terms 46 to 50.

   Incentives and wallet hygiene: airdrop farming, the rug check score,
   token approvals, renounced authorities and the migration a pump.fun
   launch goes through when its curve completes.
   ===================================================================== */
"use strict";

const TERMS4 = [
  /* ==================================================================
     46 · Airdrop farming
     ================================================================== */
  {
    slug: "airdrop-farming",
    term: "Airdrop Farming",
    short: "Airdrop farming",
    title: "Airdrop Farming: Cost, Sybil Filters and the Real Odds",
    desc: "Airdrop farming means using a protocol to qualify for a token that may never come. What it costs on chain, how sybil filters work, and how to keep the maths honest.",
    keywords: "airdrop farming, solana airdrop farming, points program, sybil filter, how to farm airdrops, airdrop farming cost",
    eyebrow: "Glossary 46 · Incentives",
    h1: "Airdrop farming",
    lede: "Airdrop farming is using a protocol for a reward that has not been announced, on terms that have not been published, at a date nobody has fixed. Sometimes it pays. The part that gets left out of the guides is the cost: fees, locked capital, divergence and the chance that the distribution excludes you.",
    definition: "Airdrop farming is the practice of interacting with a protocol in order to accumulate points or usage that a future token distribution may reward, before the distribution's rules, size or date are known.",
    quick: {
      head: "If you only check one thing, total the cost before the reward",
      lines: [
        "<b>You are buying an unpriced option.</b> The premium is every fee, every locked token and every position you would not otherwise hold.",
        "<b>Points are not tokens.</b> A points balance is a database entry the protocol can redefine, weight differently or cap.",
        "<b>Sybil filters remove accounts, not effort.</b> Wallets that look like one person usually end up with nothing.",
        "<b>The cost is measurable and the reward is not</b>, so farm only with money you would spend on a lottery ticket with better odds.",
      ],
    },
    sections: [
      {
        h2: "How farming is supposed to work",
        blocks: [
          { p: "A protocol needs usage before it has a token. It rewards the usage with points, then converts points into a share of a future distribution. The hope is that the early users stay, and that the token's value pays for the growth. The farmer's hope is simpler: be early enough that the share is large." },
          { p: "Both hopes are plausible and neither is contractual. Nothing on chain obliges a protocol to distribute anything, and nothing stops it from rewording what a point means a week before the snapshot. Farming is therefore a bet on governance, not on code." },
        ],
      },
      {
        h2: "The costs that do not appear in the guide",
        blocks: [
          { table: { head: ["Cost", "Where it comes from", "How it adds up"], rows: [
            ["Transaction fees", "Every interaction, including failed ones", "Small per trade, large over hundreds of wallet-days"],
            ["Priority fees", "Congestion during a points campaign", "Can dwarf the base fee when everyone farms at once"],
            ["Locked capital", "Deposits held to accrue points", "Capital that cannot exit a better trade"],
            ["Divergence", "LP positions used to farm", "Realised when the position is closed or leaves range"],
            ["Token exposure", "Pairs you would not otherwise hold", "The largest cost, and the one that is never counted"],
          ] } },
          { p: "Add those lines up for one wallet and the number is usually a few percent of the capital deployed — before considering that the token you farmed with may be the token that paid the reward and lost most of its value while you waited." },
        ],
      },
      {
        h2: "How sybil filters change the odds",
        blocks: [
          { p: "Most distributions include a filter for accounts that look like one person: wallets funded from a single source in one batch, identical trade sizes, no independent history. The filter is not a court; it is a score, and it removes accounts after the fact, which means the work was done and the reward is not paid." },
          { p: "That is why splitting into many wallets is a poor strategy for anyone who is not already good at making wallets look independent. The filter looks at funding, timing, behaviour and relationships — the same signals a bundle check reads — and a farmer who cannot beat those signals is better off farming with one honest wallet." },
          { note: "If your plan requires twenty freshly funded wallets, you are not farming a protocol; you are farming an anti-sybil system whose rules you have not read. See <a href=\"/glossary/sybil-cluster.html\">sybil cluster</a> for how the grouping is actually done." },
        ],
      },
      {
        h2: "Keeping the maths honest",
        blocks: [
          { ol: [
            "<b>Write the total cost in dollars</b>, not percentages: fees, priority fees, realised divergence, and the drawdown on tokens you would not have held.",
            "<b>Write the reward as a range</b>: what a plausible distribution per point would be worth, and what it would be worth if the token opens at a tenth of that.",
            "<b>Ask what happens if nothing is distributed.</b> If the answer is that you would still be fine, the farm is a side activity. If not, it is a position.",
            "<b>Decide the exit before you start</b>: the point at which you stop adding interactions because the cost has outrun any plausible reward.",
          ] },
        ],
      },
      {
        h2: "What farming cannot give you",
        blocks: [
          { p: "It cannot give you information. The people who know the snapshot date and the weighting are inside the protocol; the public gets a blog post. Any edge from farming is an edge in effort and cost control, not in knowledge." },
          { p: "It also cannot be undone cheaply. Positions taken to farm are positions you have to unwind, at the market's price and with fees on the way out, and campaigns usually end with everyone unwinding at once." },
          { warn: "Unsolicited airdrop claims are a separate thing entirely and usually hostile: the site asks for a signature that transfers your tokens. A real distribution does not need your approval to send you a token." },
        ],
      },
    ],
    verify: {
      name: "Price an airdrop farm before you commit",
      intro: "Four numbers that turn a hopeful plan into a costed one.",
      steps: [
        ["List the actions the protocol rewards", "Read the protocol's own documentation for what accrues points. If it does not say, treat any farming as speculative and cap the spend."],
        ["Price the fees for a month", "Multiply the number of transactions you would send by the current base and priority fees. Include the failures; campaigns are congested by design."],
        ["Price the capital", "Note what is locked and what it would earn elsewhere. A deposit that pays points but not fees has an opportunity cost even when the principal is safe."],
        ["Check the sybil exposure", "If you plan more than one wallet, read how the last distribution filtered accounts. One honest wallet beats five that get excluded."],
      ],
    },
    tools: [
      ["176-tool terminal", "Fees, pools and wallet history in one read", "https://autocatsol.com/"],
      ["Sybil cluster", "How wallets get grouped and excluded", "/glossary/sybil-cluster.html"],
      ["Fake airdrop", "The hostile version of the same word", "/glossary/fake-airdrop.html"],
      ["Fresh wallet", "Why a new wallet looks like a farm", "/glossary/fresh-wallet.html"],
    ],
    related: ["sybil-cluster", "fake-airdrop", "fresh-wallet"],
    faq: [
      ["Is airdrop farming profitable?", "Sometimes, for people who were early and whose cost was low. For most participants the honest answer is that the cost is a few percent of capital and the reward is unknown until it is paid, so the expected value has to be a range rather than a number. Farming with positions you would hold anyway is the only version whose cost is close to zero."],
      ["How do projects detect sybil farmers?", "By grouping wallets on shared funding, identical behaviour, timing and on-chain relationships. A wallet funded from the same address in the same batch as nineteen others is not independent. Projects read the same public data any trader can, which is why the grouping is visible in advance."],
      ["Do I need many wallets to farm effectively?", "Not if the distribution is per-account with a cap, and not if the filter removes clusters. Many wallets multiply the work and the exclusion risk while the per-wallet reward is often capped. For a trader without wallet-creation discipline, one wallet with genuine usage is the stronger position."],
      ["What is the difference between an airdrop and a fake airdrop?", "A real distribution sends tokens to your wallet without asking for anything; the transaction is the project's, not yours. A fake one asks you to connect a wallet and sign or approve something, and that signature is the product being sold. Never sign to receive."],
    ],
  },

  /* ==================================================================
     47 · Rug check score
     ================================================================== */
  {
    slug: "rug-check-score",
    term: "Rug Check Score",
    short: "Rug check score",
    title: "Rug Check Score: What a 0–100 Risk Number Really Measures",
    desc: "A rug check score sums a token's permissions, holder concentration and pool state into one number. What it includes, what it cannot include, and how to read a low score.",
    keywords: "rug check score, rugcheck score meaning, solana token risk score, rugchecker solana, is a low rug score safe, token risk score explained",
    eyebrow: "Glossary 47 · Contract risk",
    h1: "Rug check score",
    lede: "A rug check score compresses a dozen separate facts about a token into one number between zero and a hundred. That is useful for sorting and dangerous for deciding, because the number cannot see the price, the demand or the wallet that owns the pool.",
    definition: "A rug check score is a risk rating produced by a token-checking service that combines mint and freeze authorities, supply concentration, liquidity state and insider patterns into a single comparable number.",
    quick: {
      head: "If you only check one thing, open the flags behind the score",
      lines: [
        "<b>A low score is a checklist result, not an opinion</b>: it says the usual red flags are absent, not that the token is worth buying.",
        "<b>Different checkers score differently.</b> One weights authorities heavily, another weights holder concentration; the numbers are not interchangeable.",
        "<b>The score cannot see demand.</b> A token with perfect permissions and no buyers scores well and trades at zero.",
        "<b>Read it as a filter</b>: a high-risk score is a reason to look closer or pass, and a low one is a reason to keep reading the other tabs.",
      ],
    },
    sections: [
      {
        h2: "What goes into the number",
        blocks: [
          { table: { head: ["Input", "Why it is scored", "Typical weight"], rows: [
            ["Mint authority", "Can print supply and dilute holders", "High"],
            ["Freeze authority", "Can stop accounts from transferring", "High"],
            ["Top-holder concentration", "One wallet can sell into your exit", "High"],
            ["LP state", "Whether liquidity can be withdrawn", "Medium to high"],
            ["Insider networks", "Supply held by coordinated wallets", "Medium"],
            ["Metadata mutability", "The name and logo can change after a buy", "Low to medium"],
          ] } },
          { p: "The list is mechanical: each input is a field a program can read, and the score is a weighting of them. That is the strength of the approach — it cannot be argued with — and its limit, because the weightings are a judgement baked into software." },
        ],
      },
      {
        h2: "Why a good score is not a green light",
        blocks: [
          { p: "Every input above describes a permission or a distribution. None describes whether anyone wants the token, whether the pool is deep enough to exit, or whether the team is still holding an unlocked position through a wallet the checker did not group. A token can score in the safest band and still fall most of its value on one sell." },
          { p: "The score also ages. Supply concentration, pool ownership and insider positions change with every trade, and a score printed when you opened the page describes that minute." },
          { note: "The practical rule: the score answers \"is this token structurally hostile?\" Use it to discard, never to select. Selection needs pool depth, price impact and the holder mix, which are different reads." },
        ],
      },
      {
        h2: "Where scores disagree",
        blocks: [
          { p: "Two checkers can give the same token very different numbers, and neither is lying. If one weighs an open mint authority as near-fatal and the other treats it as one flag among twenty, the same mint lands at opposite ends of the scale. If one counts the pool as a holder and the other excludes it, the concentration score moves as well." },
          { p: "So compare within a checker, not across them. The useful signals are the change over time and the individual flags, both of which are stable across weightings. A token whose score improved because the mint authority was revoked is a real change; a token that scores 4 in one tool and 60 in another is a weighting argument." },
        ],
      },
      {
        h2: "How to read a report in a minute",
        blocks: [
          { ol: [
            "<b>Read the highest-severity flag first.</b> An open freeze authority or a live mint authority outranks the total score.",
            "<b>Then the concentration line.</b> Look at the top holders with the pool excluded, and at the insider networks and what they still hold.",
            "<b>Then the pool.</b> Depth, LP ownership and whether the LP is burned or locked. The score often summarises this in one line you should not trust alone.",
            "<b>Then the price.</b> If the token has no volume, the score is a statement about a market that does not exist.",
          ] },
        ],
      },
      {
        h2: "What a score can never include",
        blocks: [
          { p: "Off-chain intent. A team with a perfect score can be three people in a group chat planning to sell into the first rally; nothing in the mint account records that. The score can only see what the chain enforces." },
          { p: "Future unlocks and agreements. If a share of supply sits in a wallet that has promised not to sell, the promise is not on chain and the score treats the balance as held, which is exactly what it is until it moves." },
          { warn: "Treat any site that prints a score as a recommendation with suspicion. A score is a summary of fields; a recommendation is someone else's risk appetite applied to your money." },
        ],
      },
    ],
    verify: {
      name: "Read a rug check report properly",
      intro: "Four passes through the same report, in order of what can hurt you.",
      steps: [
        ["Open the flags", "Read the individual flags, not the number. Mint and freeze authority first; anything open is a live permission over your position."],
        ["Read concentration and insiders", "Check top-holder share with the pool removed, then the insider networks with their original and current holdings. Remaining insider supply is the overhang above your entry."],
        ["Read the pool", "Note depth and LP ownership. A perfect score and a pool owned by one wallet is a score about a trap that has not been sprung."],
        ["Re-check later", "Open the same report after you buy and again before you sell. The flags that matter can change when authorities or wallets move."],
      ],
    },
    tools: [
      ["176-tool terminal", "The report printed beside depth, price and holders", "https://autocatsol.com/"],
      ["Rug pull", "The event the score is trying to predict", "/glossary/rug-pull.html"],
      ["Holder concentration", "The input that moves most between checkers", "/glossary/holder-concentration.html"],
      ["Mint authority", "The permission that outweighs any total", "/glossary/mint-authority.html"],
    ],
    related: ["rug-pull", "holder-concentration", "mint-authority"],
    faq: [
      ["Is a rug check score of zero safe?", "No. Zero means the checker found none of the risks it measures, a narrow claim covering permissions, concentration and pool state. It says nothing about demand, price, the team's intentions or whether the pool can be drained by a wallet the checker did not group. Use it to rule tokens out, not to rule them in."],
      ["Why do two rug checkers give different scores?", "Because the score is a weighting, and each service chooses its own weights and inputs. One may treat an open mint authority as fatal, another as one flag of many, and one may exclude the pool from holder concentration while the other includes it. Compare flags, not totals, and compare within a single tool over time."],
      ["Does a high score mean I should not buy?", "A high score means the token carries one or more of the risks the checker measures, so it is a prompt to read which one. Some high-risk scores come from a burned-liquidity token with a concentrated holder list, which may be a deliberate launch structure; others come from open authorities that can freeze you. The number is a doorway to that reading, not a verdict."],
      ["How often does the score update?", "The score recomputes when the report is generated, which for most services means when someone opens the page. Nothing pushes an alert when a wallet starts selling or an authority changes, so a screenshot from yesterday is not a current score. Open it again before you act."],
    ],
  },

  /* ==================================================================
     48 · Token approval
     ================================================================== */
  {
    slug: "token-approval",
    term: "Token Approval",
    short: "Token approval",
    title: "Token Approval on Solana: What a Delegate Can Do to Your Wallet",
    desc: "An approval lets a program or wallet move your tokens. How SPL delegates work, how to read them on chain, and how to revoke one in Phantom or Solflare.",
    keywords: "token approval, revoke approval solana, spl token delegate, phantom revoke, solflare revoke, token approval scam, approve token",
    eyebrow: "Glossary 48 · Wallet hygiene",
    h1: "Token approval",
    lede: "An approval is a standing permission: someone else may move your tokens, up to an amount, until you take it back. On Solana it lives in the token account as a delegate field, which makes it readable and revocable — and makes a forgotten one a permanent invitation.",
    definition: "A token approval is a permission recorded in a token account that allows another address, called a delegate, to transfer or burn up to a set amount of that token without further signatures from the owner.",
    quick: {
      head: "If you only check one thing, look for a delegate you did not set",
      lines: [
        "<b>The permission lives in your token account</b>, in the delegate and delegated-amount fields, which are public and readable.",
        "<b>One delegate at a time per token account</b>, unlike EVM chains where each contract holds its own allowance.",
        "<b>Unlimited approvals are usually convenience</b> for a trading bot or a lending market, and a liability the moment that program is compromised.",
        "<b>Revoking is one transaction</b> that clears the field, and it costs a network fee rather than gas to a contract.",
      ],
    },
    sections: [
      {
        h2: "What an approval is on Solana",
        blocks: [
          { p: "The SPL token program has an Approve instruction: the owner of a token account names a delegate and an amount. From then on the delegate can transfer up to that amount out of the account without the owner's signature. A Revoke instruction clears both fields." },
          { p: "Because the permission sits in the token account rather than in a contract's internal ledger, there is exactly one delegate per token account. A second approval replaces the first, which is why a wallet can look clean while one forgotten delegate still holds a large allowance on a token you stopped trading weeks ago." },
          { note: "Setting the delegate to the owner's own address is how many tools \"revoke\" a delegate without a separate instruction; either way the effect is that no third party can move the tokens." },
        ],
      },
      {
        h2: "How an approval turns into a loss",
        blocks: [
          { p: "The ordinary case is benign: a trading bot or a lending market asks for an approval so it can move your tokens when you ask it to. The dangerous case is the same request from a site that will not be the one moving them — a drainer asks for an approval, waits, and then transfers the balance to itself at a moment of its choosing." },
          { ul: [
            "<b>Approvals survive the site.</b> Deleting a tab, disconnecting the wallet or clearing cookies does not touch the on-chain permission.",
            "<b>Approvals are silent.</b> Nothing in your wallet shows a delegate in the main balance view; it lives in the token account's detail.",
            "<b>Approvals can be for one token or for a set amount</b>, and a delegated amount above your balance is effectively unlimited.",
          ] },
          { p: "There is a second, less-discussed permission in the same family: the account owner or close authority. A token account can be closed by its owner, and closing returns the rent to the owner — but it also removes the account. A signature that grants anything of that kind deserves the same suspicion as an approval." },
        ],
      },
      {
        h2: "Reading a delegate on chain",
        blocks: [
          { ol: [
            "<b>Open your wallet's address on an explorer</b> and list its token accounts, not just its balances.",
            "<b>Open the token account</b> for the token you care about and read the delegate field. A blank or null delegate means nothing is approved.",
            "<b>Read the delegated amount</b> next to it. An amount near the token's total supply means the delegate can empty the account.",
            "<b>Identify the delegate address</b>: a known program's vault is normal; a plain wallet with no history is not.",
          ] },
          { fine: "Wallets that offer a revoke screen read the same fields and send the Revoke instruction for you. Phantom and Solflare both show a list of open approvals under their wallet settings; the transaction is signed like any other." },
        ],
      },
      {
        h2: "How to keep approvals from accumulating",
        blocks: [
          { p: "Treat approvals as part of position management. When you close a position or stop using a tool, revoke the approval in the same session. A quarterly sweep of open approvals costs a few fees and removes a class of loss that no price check can catch." },
          { p: "When a site asks for an amount, prefer the exact amount over the unlimited option when the interface allows it, and prefer a fresh wallet for anything you do not trust. The wallet you use for experiments should hold nothing you would miss." },
          { warn: "Never approve a token you have not chosen to hold. A drainer's favourite approval is on a token with a large balance and a familiar name; the approval itself does not ask your permission to be useful later." },
        ],
      },
      {
        h2: "What a revoke cannot undo",
        blocks: [
          { p: "It cannot recover what a delegate already moved. Revoking stops the next transfer, not the last one, and a drained account is drained whether or not the approval is cleared afterwards." },
          { p: "It also cannot fix a mint-level permission. If the token has a freeze authority, someone can still freeze your account; if it has a permanent delegate, that delegate can move tokens regardless of your token-account approvals. Those are properties of the mint, not of your account." },
          { fine: "The clean reading is: approvals are yours to control, mint permissions are the issuer's. Check both, and do not confuse a clean approval list with a safe token." },
        ],
      },
    ],
    verify: {
      name: "Check and clear your approvals",
      intro: "Four steps, about a minute per token, all free.",
      steps: [
        ["List your token accounts", "Open your wallet address on an explorer and switch from balances to token accounts. Each row is one account with its own delegate field."],
        ["Read each delegate", "Open an account and find the delegate. Null means nothing is approved; an address means someone can move that token up to the delegated amount."],
        ["Judge the delegate", "A known program vault used by a tool you still use is normal. A wallet with no history, or a program you stopped using, is a reason to revoke now."],
        ["Revoke and confirm", "Send Revoke for the account, or use the wallet's revoke screen, then reopen the token account and confirm the delegate is null."],
      ],
    },
    tools: [
      ["176-tool terminal", "Authorities and permissions printed with the token", "https://autocatsol.com/"],
      ["Freeze authority", "The mint-level permission a revoke cannot clear", "/glossary/freeze-authority.html"],
      ["Permanent delegate", "A delegate that cannot be revoked at all", "/glossary/permanent-delegate.html"],
      ["Blind signing", "The signature that hands over more than an approval", "/glossary/blind-signing.html"],
    ],
    related: ["freeze-authority", "permanent-delegate", "blind-signing"],
    faq: [
      ["How do I revoke a token approval on Phantom?", "Open Phantom, go to the wallet's settings or the token's detail view, and find the approvals or connected apps section; Phantom lists open approvals with a revoke action. Confirm the transaction, then reopen the token account on an explorer to check the delegate field is empty."],
      ["Does disconnecting a wallet remove approvals?", "No. Disconnecting ends the site's ability to ask for signatures; it does not touch permissions already recorded on chain. The delegate stays in the token account until a Revoke instruction clears it."],
      ["Can an approval drain my whole wallet?", "An approval is per token account, so it can drain that token up to the delegated amount. It cannot move SOL or other tokens from other accounts. The wallet-wide loss usually comes from a different signature — a transfer, a close-account or a change of owner — which is why reading what you sign matters even more than the approval list."],
      ["Why does my token show a delegate I never set?", "Some tools set an approval as part of a swap or a deposit without making it obvious, and some discard the fact in their interface. Open the token account on an explorer and look at when the approval was made; the transaction that set it will name the program."],
    ],
  },

  /* ==================================================================
     49 · Renounced authority
     ================================================================== */
  {
    slug: "authority-renounced",
    term: "Renounced Authority",
    short: "Renounced authority",
    title: "Renounced Authority: What Revoked Mint and Freeze Rights Prove",
    desc: "\"Renounced\" means the mint and freeze authorities are set to none. What that proves, what it leaves untouched, and why a renounced token can still take your money.",
    keywords: "renounced authority, renounced contract solana, mint authority revoked, what does renounced mean crypto, freeze authority none, safe token check",
    eyebrow: "Glossary 49 · Token permissions",
    h1: "Renounced authority",
    lede: "Renounced is a word from marketing, and the chain has a narrower version of it: the mint authority and freeze authority fields are empty. That is a real and checkable improvement over an open mint. It is also a very small part of what decides whether a token can hurt you.",
    definition: "A renounced authority is a token whose mint, freeze or update authority has been set to none, so no key can mint new supply, freeze a holder's account or change the token's metadata.",
    quick: {
      head: "If you only check one thing, check what was renounced",
      lines: [
        "<b>Three different authorities</b> can be renounced: mint, freeze and metadata update. A page that says \"renounced\" rarely says which.",
        "<b>Renouncing is permanent on most SPL mints.</b> Once the mint authority is set to none there is no instruction to set it again, which is why teams do it publicly.",
        "<b>It says nothing about supply held.</b> A renounced token can still be concentrated in a few wallets that bought before you.",
        "<b>Token-2022 adds permissions that cannot be renounced at all</b>, such as a permanent delegate on already-issued tokens.",
      ],
    },
    sections: [
      {
        h2: "Which authorities exist",
        blocks: [
          { table: { head: ["Authority", "What it can do while live", "Once renounced"], rows: [
            ["Mint authority", "Create new supply", "Supply is fixed forever"],
            ["Freeze authority", "Stop an account from transferring", "No one can freeze your account"],
            ["Metadata update authority", "Change name, symbol, logo, links", "Metadata is fixed (the token page cannot be edited)"],
            ["Owner of the mint program", "Not renounceable per token", "Program-level control, unrelated to the token"],
          ] } },
          { p: "A token can have all three renounced and still be a bad trade, because renouncing removes powers rather than adding guarantees. What remains is the market: how much supply exists, who holds it, and how deep the pool is." },
        ],
      },
      {
        h2: "What renouncing actually proves",
        blocks: [
          { p: "It proves that the deployer gave up two specific abilities and published the fact on chain. That is worth something: a token whose mint authority is live can be diluted at will, and a token whose freeze authority is live can trap buyers regardless of how good the pool looks." },
          { p: "It does not prove the deployer is honest. The classic pattern is to mint a large supply before renouncing, then sell it slowly from wallets that were funded earlier. The mint is fixed; the supply distribution is not. A renounced token with one wallet holding a quarter of the supply is a rug with better paperwork." },
          { note: "Some teams \"renounce\" by sending the authority to a burn address instead of setting it to none. The effect can be the same — nobody can sign for a burned address — but the field will show a non-null address, so read what the field contains rather than trusting the label." },
        ],
      },
      {
        h2: "Token-2022 makes the word harder",
        blocks: [
          { p: "Under the newer token program a mint can carry extensions that the original standard could not express. A permanent delegate can move tokens out of any account at any time, and it cannot be revoked for tokens already issued. A transfer hook can run code on every transfer, and an upgradeable hook program can change what that code does later." },
          { p: "So a Token-2022 mint with renounced mint and freeze authorities can still be a honeypot: the sell-blocking permission was never one of the two the team renounced. Read the extension list, not the claim." },
          { ul: [
            "<b>Transfer fee</b>: a cut off every transfer, settable by a fee authority if one is live.",
            "<b>Transfer hook</b>: a program that can reject a transfer, upgradeable if its authority is live.",
            "<b>Permanent delegate</b>: a delegate that cannot be removed for existing tokens.",
            "<b>Default account state</b>: new accounts start frozen until someone thaws them.",
          ] },
        ],
      },
      {
        h2: "How to verify the claim",
        blocks: [
          { ol: [
            "<b>Open the mint on an explorer.</b> Read the mint authority and freeze authority fields directly; do not rely on a badge on a website.",
            "<b>Check the metadata update authority</b> on the token's metadata account if the team claims the identity is fixed.",
            "<b>If it is Token-2022, open the extensions list.</b> Look for a permanent delegate, a transfer hook and a fee configuration, and check whether their authorities are live.",
            "<b>Read the holder distribution.</b> Renounced authorities plus one dominant wallet is a different token from renounced authorities plus a distributed float.",
          ] },
        ],
      },
      {
        h2: "What it does not change",
        blocks: [
          { p: "It does not change the pool. The LP can still be owned by one wallet, the depth can still be too thin for your exit, and the pair can still be a pool created minutes ago at a price the deployer chose." },
          { p: "It does not change the future. Renounced mint authority prevents dilution and nothing else; it does not prevent the team from selling, the market from losing interest, or a large holder from exiting into your buy." },
          { warn: "Treat \"renounced\" as one line in the checklist, alongside LP ownership, holder concentration and pool depth. A page that leads with it is telling you which line it wants you to read." },
        ],
      },
    ],
    verify: {
      name: "Check whether a token's authorities are really renounced",
      intro: "Four reads on the mint and its metadata, none of them on the token's own site.",
      steps: [
        ["Read the mint fields", "Open the mint address on an explorer. Mint authority and freeze authority should read none; if either shows an address, the claim is false or partial."],
        ["Read the metadata authority", "Open the metadata account and check the update authority. If the team says the token page cannot change, this field should be none too."],
        ["Open the extension list", "For Token-2022 mints, list the extensions. A permanent delegate, a live fee authority or an upgradeable transfer hook each survives a renouncement of the other two."],
        ["Read the distribution", "Check the top holders with the pool excluded and the insider networks' remaining share. The authority tells you what cannot happen; the distribution tells you what can."],
      ],
    },
    tools: [
      ["176-tool terminal", "Authorities, extensions and holders in one read", "https://autocatsol.com/"],
      ["Mint authority", "The permission being renounced", "/glossary/mint-authority.html"],
      ["Permanent delegate", "The Token-2022 permission that cannot be renounced", "/glossary/permanent-delegate.html"],
      ["Holder concentration", "The risk that survives a renouncement", "/glossary/holder-concentration.html"],
    ],
    related: ["mint-authority", "permanent-delegate", "holder-concentration"],
    faq: [
      ["Does renounced mean safe?", "No. It means specific powers were given up: minting, freezing and sometimes editing metadata. The supply can still be concentrated, the pool can still be owned by one wallet, and a Token-2022 mint can still carry a permanent delegate or a transfer hook. Safety is a set of reads, and renouncement is one of them."],
      ["Can a renounced authority be restored?", "On the standard token program, setting an authority to none is a one-way action; there is no instruction to restore it. That is why the claim is meaningful. On a custom or proxy program, check whether the mint is actually owned by the standard program before believing the field."],
      ["What does it mean if the freeze authority is renounced but the mint authority is not?", "It means accounts cannot be frozen but supply can still be printed. For a buyer the printing is usually worse: a freeze traps your existing bag, while minting dilutes it — often both appear together in the same scam sequence."],
      ["Why do some tokens show a burn address instead of none?", "Because the team sent the authority to an address nobody can sign for rather than clearing the field. The practical effect is the same, but the field reads as an address, so a check that only looks for the word none will misread it. Read what the field holds and whether that address is a burn."],
    ],
  },

  /* ==================================================================
     50 · Raydium migration
     ================================================================== */
  {
    slug: "raydium-migration",
    term: "Raydium Migration",
    short: "Raydium migration",
    title: "Raydium Migration: What Happens When a Launch Curve Completes",
    desc: "When a pump.fun bonding curve fills, liquidity migrates to a Raydium pool. What moves, what the price does at the seam, and what to check before the migration.",
    keywords: "raydium migration, pumpfun migration, bonding curve graduation, pumpfun graduation raydium, token migration price, solana launch migration",
    eyebrow: "Glossary 50 · Launch flow",
    h1: "Raydium migration",
    lede: "Migration is the seam between two markets. A launch curve fills, its tokens and SOL are pulled into a Raydium pool, and trading continues on a different program with different depth and different mechanics. Most of the damage around a migration happens at that seam, not before it.",
    definition: "A Raydium migration is the automatic handover of a completed launchpad bonding curve's tokens and raised SOL into a Raydium liquidity pool, after which trading continues on the AMM instead of the curve.",
    quick: {
      head: "If you only check one thing, know which market you are actually in",
      lines: [
        "<b>A curve and a pool price differently.</b> The curve has a formula and a fixed supply schedule; an AMM has reserves and fees.",
        "<b>The seam is where bots work.</b> The first trades in the new pool happen before most humans see the migration notice.",
        "<b>Liquidity is not depth.</b> The migrated pool may be small, and the token's exit cost is set by the pool, not by the launch momentum.",
        "<b>Read the pool after migration, not the curve before it.</b> That is the market you can sell into.",
      ],
    },
    sections: [
      {
        h2: "What migration is mechanically",
        blocks: [
          { p: "A launchpad sells a token along a bonding curve: as supply is bought, the price rises along a fixed formula, and the SOL raised sits in the curve's account. When the curve reaches its final supply or raises its target, the launch is complete, and the remaining tokens plus the raised SOL are deposited into a DEX pool." },
          { p: "The result is a normal AMM market where the launchpad's liquidity is the initial depth. The token then trades exactly like any other pool token: price set by reserves, fees on every swap, and a price impact that depends on the size of your order against that depth." },
          { note: "The exact destination has changed over time as launchpads have moved between pool programs. Read the pool account's owner rather than assuming a program: the mechanic is the same, the address is not." },
        ],
      },
      {
        h2: "Why the seam is dangerous",
        blocks: [
          { p: "Migration is announced by a transaction, not by a schedule. Anyone watching the chain sees it at the same moment the pool is created, and automated buyers can be in the first block of the new market. By the time a website banner updates, the first move has happened." },
          { p: "There is also a price discontinuity to reason about. The curve's last price and the pool's opening price are related but not identical, and the pool's opening ratio is set by the deposited amounts. Traders who assume the curve price is the market price can be surprised by the first quotes." },
          { ul: [
            "<b>Bots are faster than the notice.</b> Assume the first seconds belong to automation.",
            "<b>Liquidity can be thinner than the curve's momentum implied.</b> The raised SOL is the pool, and it may be small.",
            "<b>Sniper exits land on you.</b> Early curve buyers often sell into the first wave after migration, which is the moment the pool is thinnest.",
          ] },
        ],
      },
      {
        h2: "What to check before and after",
        blocks: [
          { table: { head: ["When", "What to read", "Why"], rows: [
            ["Before", "Curve progress and the remaining supply", "How close the launch is to completing"],
            ["Before", "Who holds the curve supply", "Whether early buyers are one group"],
            ["After", "Pool reserves and owner program", "The depth and the mechanics you now trade against"],
            ["After", "LP ownership and burn state", "Whether the migrated liquidity can be withdrawn"],
            ["After", "Fee setting", "What every swap now costs, which the curve did not charge"],
          ] } },
          { p: "The most common mistake is to do the pre-migration checks and then trade on them after migration. Every field that matters changed when the pool was created, and the report is a page about a market that no longer exists." },
        ],
      },
      {
        h2: "Migration is not a quality signal",
        blocks: [
          { p: "Completing a curve means the token sold its allocation. It does not mean the token has demand beyond the curve, a team that will keep building, or holders who are not one cluster. Many completed launches migrate into a pool, trade for a day and then lose most of their liquidity as buyers leave." },
          { p: "Nor does it mean the pool is protected. If the migrated LP is held by the launchpad's program, the withdrawal rules are the program's; if it is burned, the liquidity is permanent but the supply is not. Those two states mean very different things for your exit." },
          { fine: "Read the migration as an event that changes the market's mechanics, not as a certificate. The next hour is decided by the pool's depth and who is selling into it." },
        ],
      },
      {
        h2: "What the notice cannot tell you",
        blocks: [
          { p: "It cannot tell you when the selling starts. A migrated token can hold its price for hours and then lose most of it when the curve's early buyers decide to exit, and nothing in the migration transaction schedules that." },
          { p: "It cannot tell you whether the pool will stay. LP ownership is a separate read, and on launchpad migrations it changes hands between program-controlled and burned states for reasons the token's own page rarely explains." },
          { warn: "Do not use \"about to migrate\" as a reason to buy. It is the most heavily front-run moment in the launch cycle, and the buyers who arrive because of the notice are the exit liquidity for the buyers who arrived at the curve." },
        ],
      },
    ],
    verify: {
      name: "Check a launch around its migration",
      intro: "Four reads, timed to the side of the seam you are on.",
      steps: [
        ["Read the curve first", "Note how much supply remains and who bought the early slots. A curve near completion with a concentrated early group is a migration into a sell wall."],
        ["Confirm the migration happened", "Check whether the pool exists by searching the token's address for pairs. Do not trade on a curve quote after the pool is live."],
        ["Read the new pool", "Open the pool account and note its owner program, reserves and fee. This is the market your sell will land in, and its depth is your exit cost."],
        ["Read the LP", "Check who holds the LP tokens. Burned means the liquidity cannot be withdrawn; program-held means the rules are the launchpad's; a single wallet means one decision."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool owner, reserves and LP state after migration", "https://autocatsol.com/"],
      ["Raydium CPMM", "The pool type most migrations land in", "/glossary/raydium-cpmm.html"],
      ["Bonding curve", "The pricing model that completes", "/glossary/bonding-curve.html"],
      ["King of the Hill", "The launchpad's own completion marker", "/glossary/pumpfun-king-of-the-hill.html"],
    ],
    related: ["bonding-curve", "pumpfun-king-of-the-hill", "raydium-cpmm"],
    faq: [
      ["What happens to my tokens when a launch migrates?", "Nothing is taken from you: the tokens in your wallet stay there. What changes is the market they trade in — the curve is replaced by a pool, so the price, the fees and the depth are now the pool's. The correct next step is to read that pool rather than the curve you bought on."],
      ["Does migration mean the token is legitimate?", "No. It means the launch sold its allocation. Legitimacy would require a team, a plan and a distribution that is not one cluster, and none of those are checked by a migration. Many migrated tokens lose most of their value within days."],
      ["Why does the price jump or drop at migration?", "Because two different pricing mechanisms meet. The curve's final price and the pool's opening ratio are set by different inputs, and the first trades in the pool move within it quickly. Automated buyers and early curve sellers are both active in those first seconds."],
      ["Can I buy before migration and sell after?", "You can, but you are crossing the most competitive moment in the token's life. Your exit lands in the thinnest version of the new pool, at the same time as every other early buyer's. If you would not hold the token at the migrated pool's depth, the curve is not a reason to enter."],
    ],
  },
];

module.exports = { TERMS4 };
