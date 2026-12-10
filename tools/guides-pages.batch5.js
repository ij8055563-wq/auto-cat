/* =====================================================================
   Guide batch 5 — guide 22 of the /guides/ cluster.

     · the eight-step pre-buy check, in English

   Why this one exists: `solana-token-check-before-buying` is the page that
   answers "cek token solana" in Indonesian, "token check bago bumili" in
   Filipino, "टोकन खरीदने से पहले जाँच" in Hindi and "verificar token antes
   de comprar" in Portuguese — and until now it was the one topic in four
   markets with no English twin at all, so every one of those pages emitted
   neither an `en` alternate nor an x-default. This file writes the twin, in
   the same eight-step order, so the whole cluster finally has an English
   member that is the same document rather than the hub.

   Same rules as batches 1-4: free public data only, no holder count, no
   profit promise, and every step names what it cannot prove.
   ===================================================================== */
"use strict";

const GUIDES5 = [
  /* ==================================================================
     22 · The pre-buy token check
     ================================================================== */
  {
    slug: "solana-token-check-before-buying",
    key: "Pre-buy token check",
    partner: "vpn",
    short: ["Check a token before buying", "Eight steps, cheapest first"],
    title: "Solana Token Check Before Buying: the 8-Step Order",
    desc: "The eight checks a Solana buyer runs before pressing buy — the mint address, both authorities, Token-2022 extensions, LP and pool depth, holder concentration and a sell test, all on free public data.",
    keywords: "solana token check before buying, how to check a solana token, is this solana token safe, solana token safety check, check token contract solana, solana rug check before buy, solana sell test",
    eyebrow: "Guide 22 · The check order",
    h1: "Check a Solana token before buying: eight steps in order",
    lede: "Between seeing a ticker and pressing buy there is about one minute that decides how the trade ends. The eight checks below are ordered from the cheapest to the most expensive, and each one answers a single question — so you stop at the right step instead of the noisiest one.",
    badges: ["8 steps", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "Start at the mint authority, finish with a sell test",
      lines: [
        "<b>The mint address</b> comes from the pool where the token actually trades, never from a comment or a group chat. A ticker can be reused by anyone.",
        "<b>Mint and freeze authority</b> are the two signatures that can change the supply or lock your account. Both are read on the mint account.",
        "<b>Liquidity</b> is the deepest pool: whether its LP is burned or locked, and how deep it is against the size you want to hold.",
        "<b>The exit</b> is tested last — a sell simulation at your size, then one small round trip. A chart does not prove you can get out."
      ]
    },
    sections: [
      {
        h2: "Why a token check is not one score",
        blocks: [
          { p: "A risk score from any screen answers one question: can the contract mint more supply or freeze an account. That is a useful check, and it is the one people share most. The problem is that most buyers stop there." },
          { ul: [
            "<b>About the contract</b> — whether the team can add supply, freeze accounts or set a sell fee. This is what the score reads.",
            "<b>About the market</b> — how deep the pool is, what the entry costs, and what your exit returns. The score does not read any of it.",
            "<b>About ownership</b> — who holds the supply once the pool is stripped out. The score does not read that either."
          ] },
          { note: "A high score is not wrong. It answers a third of the question, and the other two thirds are where most losses actually happen." }
        ]
      },
      {
        h2: "Steps 1-3: the mint address, the mint account, and two authorities",
        blocks: [
          { p: "Start from the address, not the name. Open the pool the token trades in on DexScreener or GeckoTerminal and copy the mint address from that pool page. An address from a comment, a group chat or a name search can belong to a different token using the same ticker." },
          { table: { head: ["What you read", "Where", "The answer you want"], rows: [
            ["Mint address", "The pool page on DexScreener or GeckoTerminal", "One address, the same everywhere"],
            ["Mint authority", "The mint account in an explorer or the RugCheck panel", "Empty (revoked), not an address"],
            ["Freeze authority", "The same mint account", "Empty, unless you accept a frozen account"],
            ["Token-2022 extensions", "The extension list on the mint account", "No transfer hook, fee or permanent delegate"]
          ] } },
          { p: "If either authority is still live, the remaining risk is large and the later steps matter less: the team can still print supply or freeze your account before you sell. On a Token-2022 mint, the extension list adds three more routes to a blocked sell without any freeze authority at all." }
        ]
      },
      {
        h2: "Steps 4-5: liquidity and pool depth",
        blocks: [
          { p: "When a token has several pools, the deepest one is the reference. Often only a small pool has burned LP while the real trading happens in another pool whose liquidity is still held by a private wallet." },
          { ul: [
            "<b>Burn</b> — the LP tokens are sent to an address with no key, so the pool cannot be pulled. This is the strongest state.",
            "<b>Lock</b> — a program holds the LP until a date. That date, and whether an admin can release early, is the whole story.",
            "<b>Private wallet</b> — there is no guarantee; the contents of the pool can leave in one transaction."
          ] },
          { p: "Read the LP mint's own mint authority too. If the LP supply is zero but that authority is still live, new liquidity can be minted and the pool composition changes. A burn that can be re-minted is not a burn." },
          { fine: "Pool depth is compared with your position, not with the price. A wallet holding 5% of supply in a $30,000 pool is most of the sell side; the same amount in a $500,000 pool is absorbed without much movement." }
        ]
      },
      {
        h2: "Steps 6-7: supply distribution and where the money came from",
        blocks: [
          { p: "The holder count is not a safety measure. One position can be split across many wallets, so the holder list looks wide while one group owns the supply. What you read is the share of the largest wallets once the pool address is removed, then the supply held by the wallets that bought in the launch slot." },
          { p: "Wallets funded from the same source, buying nearly identical amounts in the same slot, are one hand. A cluster map shows this faster than a table, and the combined share is usually far larger than the biggest holder you can see." },
          { note: "If two addresses hold a large share and both were funded from one source, ask how much they will sell, not how many wallets are on the list." }
        ]
      },
      {
        h2: "Step 8: simulate the sell, then do one small round trip",
        blocks: [
          { p: "The cruellest part of a broken token is not the price, it is the exit. Some tokens can be bought without trouble and cannot be sold. At that point the chart on the screen is irrelevant." },
          { ol: [
            "Run a sell simulation at your position size against the deepest pool.",
            "Read the gap between the quote and the average price you would actually receive.",
            "If you still want in, buy a small amount and sell it straight away. Read the transaction error if it fails.",
            "Write the numbers down: entry cost, exit cost and the difference. That is the price of admission, not a loss."
          ] },
          { warn: "A token whose sell simulation fails is not worth buying, however good the chart looks. The failure is the answer." }
        ]
      },
      {
        h2: "Red flags outside the eight steps",
        blocks: [
          { p: "The eight steps read using the chain. A few things outside the chain are used regularly to make a check feel better than it is." },
          { ul: [
            "<b>Badges and audit claims</b> that do not open: if the audit report is not reachable, treat it as absent.",
            "<b>Paid boosts</b> on a price-tracker page. That is advertising, not an assessment.",
            "<b>\"Community takeover\" comments</b> in the chat while a large share stays in the same hands.",
            "<b>A tidy price climb with no volume</b> in a thin pool: easy to draw and easy to unwind.",
            "<b>The same ticker, a different address</b> in every link. Always match the mint address before pasting anything."
          ] },
          { fine: "One habit saves more money than any tool: paste the mint address, and never look a token up by its name." }
        ]
      },
      {
        h2: "What this check cannot prove",
        blocks: [
          { p: "An empty authority and a burned LP do not make the price go up. The check removes the direct routes for a team to take your money; demand is a separate matter." },
          { p: "Off-chain promises are invisible too: listing plans, market-maker agreements, the intentions of a large wallet. None of it is recorded on chain, and no tool can read it." },
          { warn: "A check is a one-minute photograph. An authority can be revoked tonight and a large supply sold tomorrow morning. Read it again before adding to a position, not only before the first buy." }
        ]
      }
    ],
    howto: {
      name: "The five-minute pre-buy check on a Solana token",
      description: "From the mint address to the sell simulation, all on free public data and without connecting a wallet.",
      totalTime: "PT5M",
      steps: [
        { name: "Take the mint address from the pool", text: "Open the pool on DexScreener or GeckoTerminal and copy the mint address from there. Do not take an address from a comment or a name search." },
        { name: "Read both authorities on the mint", text: "Confirm that mint authority and freeze authority are empty. If either is live, the remaining risk is large and the rest of the check matters less." },
        { name: "Read the Token-2022 extensions", text: "If the mint is Token-2022, open its extension list: a transfer hook, a transfer fee, a permanent delegate and the default account state can each block a sell." },
        { name: "Find the deepest pool and the LP state", text: "Use the pool with the most liquidity. Compare the LP mint supply with the balance at the burn address, or read the unlock date if the LP sits in a lock program." },
        { name: "Read concentration and funding", text: "Look at the largest wallets once the pool is removed, then the supply held by the launch-slot buyers. Group those wallets by their first fee payer." },
        { name: "Simulate your own sell", text: "Run a sell of your position size against that pool and read the average price and the cost. If the execution is a fraction of the quote, the exit is economically gone." }
      ]
    },
    toolsHead: "Four free screens for this order",
    toolsIntro: "No wallet and no sign-up: AutoCat prints the same public fields you would read by hand in an explorer, plus the comparison with other tokens' reports.",
    tools: [
      ["Token scanner", "One pasted mint: mint and freeze authority, LP state, holder concentration and the contract score on one screen.", "/#scanPanel"],
      ["Bundle X-ray", "Groups the launch-slot buyers by funding source and totals the supply they still hold.", "/#bubblePanel"],
      ["Sell-impact simulator", "The average price you would receive selling your size into that pool right now.", "/#whale-cluster"],
      ["289 written scans", "Real reports of both healthy and broken tokens, in the same format, so you know what a normal number looks like.", "/scan/"]
    ],
    faq: [
      ["Do I need a wallet or an account to check a token on AutoCat?", "No. Every check reads public data and asks for no wallet, no signature and no sign-up. You paste a mint address, and nothing can be moved from your account because there is no connection to it."],
      ["How long does a token check take before buying?", "The eight steps above usually take five minutes when the pool and the mint are simple. The slow part is the sell simulation and the small round trip, because those two involve real transactions."],
      ["Does a high risk score mean the token is safe?", "No. A score reads the contract — authorities and a few risk markers — not pool depth, not supply concentration and not the intentions of a large holder. A high score in a thin pool can still lose most of its value in one sale."],
      ["Why take the mint address from the pool instead of the token name?", "Because a name and a ticker can be reused without limit. Two different tokens can share a ticker, and the one pasted in a comment is often the newer and thinner one. An address from the pool page guarantees you are checking the token that is actually trading."]
    ],
    seeAlso: ["solana-rugpull-check", "how-to-check-solana-token-honeypot", "solana-lp-burn-vs-lock-check"]
  }
];

module.exports = { GUIDES5 };
