/* =====================================================================
   Guide batch 4 — guide 21 of the /guides/ cluster.

     · the pre-buy rug pull check, in English

   Why this one exists: `solana-rugpull-check` is the only topic written in
   all twelve localized clusters, and until now it was the one topic with no
   English page behind it — twelve pages pointed at the English hub instead
   of at a twin. This page is that twin, so every localized copy of the
   topic finally has an English member for its hreflang cluster (and for
   x-default) that is the same document rather than a hub about something
   else. The glossary entry /glossary/rug-pull.html stays a definition; this
   is the procedure, in the four checks a buyer runs before pressing buy.

   Same rules as batches 1-3: free public data only, no holder count, no
   profit promise, and every check names what it cannot prove.
   ===================================================================== */
"use strict";

const GUIDES4 = [
  /* ==================================================================
     21 · The pre-buy rug pull check
     ================================================================== */
  {
    slug: "solana-rugpull-check",
    key: "Rug pull check",
    short: ["Check a token for a rug", "Four checks, in the order they matter"],
    title: "Solana Rug Pull Check: 4 Free Checks Before You Buy",
    desc: "The four checks that separate a rug pull from a real launch on Solana — mint and freeze authority, LP burned or locked, who holds the supply, and whether the token can be sold at all.",
    keywords: "solana rug pull check, how to check if a solana token is a rug, solana rugpull, mint authority check, freeze authority, lp burned or locked, honeypot check solana",
    eyebrow: "Guide 21 · Pre-buy check",
    h1: "Is this Solana token a rug pull?",
    lede: "A rug pull is not one event. Liquidity gets pulled, supply gets minted, accounts get frozen, sells get blocked, and insiders get out — five different exits, and each one leaves a different mark on chain. This guide is the four checks that cover them, in the order that saves you the most time, and what each check can and cannot prove.",
    badges: ["4 checks", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only run one check, read the mint and freeze authorities",
      lines: [
        "<b>A rug pull</b> is five different exits, not one: pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps.",
        "<b>First</b>, open the mint: if the mint authority or the freeze authority is still live, the team can still touch the supply or your account.",
        "<b>Second</b>, look at the pool that carries the volume: burned is stronger than locked, and a burned LP with a live mint can be reprinted.",
        "<b>Third</b>, check the exit: a token you can buy but not sell has no price, whatever the chart says.",
      ],
    },
    sections: [
      {
        h2: "A rug pull is five exits, not one",
        blocks: [
          { p: "People remember a rug pull as one picture: the chart goes vertical, the liquidity disappears, the chat goes quiet. On chain it is closer to five different mechanisms, and they do not share a fingerprint. A check that only looks for one of them is how a buyer ends up confident about the wrong thing." },
          { ul: [
            "<b>Pulled liquidity</b> — whoever holds the LP withdraws it from the pool. The oldest method, and the one a burned LP genuinely blocks.",
            "<b>Printed supply</b> — the mint authority is still live, so new tokens are minted and sold into the same pool. This works perfectly well with a burned LP.",
            "<b>Frozen accounts</b> — the freeze authority locks holder accounts, so nobody can transfer out. The Token-2022 extension set adds more ways to do the same thing.",
            "<b>Blocked sells</b> — a transfer hook, a transfer fee or a default-frozen account state makes every sell fail. Most buyers discover this after the fact.",
            "<b>Insider dumps</b> — no technical trick at all: a large share of supply sits with a few wallets that bought far cheaper, and their exit is your loss.",
          ] },
          { p: "Keeping the five apart is what makes the checks useful. A buyer who sees a burned LP and stops there is answering the first mechanism and ignoring the other four, which is exactly the state a professional launch is designed to produce: one clean, visible signal and four quiet risks behind it." },
          { note: "A checklist is not a device that makes risk zero. It is a device that turns risk into numbers: how much supply can be printed, how much liquidity can leave, how much of the float sits with people who paid less than you." },
        ],
      },
      {
        h2: "Check 1 — the two authorities on the mint",
        blocks: [
          { p: "Open the mint address in any Solana explorer and read the mint account. Two fields decide most of what follows. The <b>mint authority</b> can create more tokens. The <b>freeze authority</b> can freeze a holder's token account, which blocks that holder from transferring or selling. Both should read as revoked — and revoked is a different field from \"renounced\"; what matters is that the address is empty." },
          { table: {
            head: ["Authority state", "What the team can still do", "How to read it"],
            rows: [
              ["Both revoked", "Nothing to the supply or to your account", "The baseline any other check should start from"],
              ["Mint authority only", "Print new supply and sell it into the pool", "Heavy risk — size down hard or skip"],
              ["Freeze authority only", "Freeze your account and stop you selling", "Heavy risk, especially on Token-2022"],
              ["Both live", "Either of the above, at any time", "No reason to enter without another reason to be there"],
            ]
          } },
          { p: "AutoCat's RugCheck panel prints both values as badges next to the score, and that is the right place to start because it is one paste. But the badge is a summary written by a free public service; the mint account is the source. When the two disagree, trust the account." },
          { p: "Token-2022 mints add a second layer that the two authorities do not describe. A transfer fee can take a cut of every move, a permanent delegate can move tokens out of any account, a transfer hook can run a program on every transfer and reject it, and a default account state can start every new account frozen. Those extensions live beside the authorities, not inside them, so they need their own read — the <a href=\"/guides/token-2022-freeze-authority-risks.html\">Token-2022 authority guide</a> goes through each one." },
        ],
      },
      {
        h2: "Check 2 — the pool, and what \"LP burned\" actually means",
        blocks: [
          { p: "Find the pool that carries the volume before you judge the liquidity. A token can have three pools, and it is common for the smallest one to have its LP burned while the pool people actually trade against is untouched. The market page usually ranks pools by liquidity; start at the top of that list, not at the first pool you see." },
          { ul: [
            "<b>Burned</b> — the LP tokens were sent to an address nobody controls, usually the incinerator, and the supply of the LP mint equals the burned balance. Nobody can withdraw the pool. This is the strongest state.",
            "<b>Locked</b> — a locker program holds the LP and releases it on a date. The date, and whether early withdrawal is possible, is the whole question; a lock that ends next week is a schedule for a rug, not a protection against one.",
            "<b>Held in a wallet</b> — no promise at all. That wallet can withdraw whenever it likes, and nothing on chain records an intention not to.",
          ] },
          { p: "The detail that catches people: burning the LP does not necessarily burn the ability to make more. If the LP mint's own mint authority is still live, the team can print new LP tokens and add them to the pool, which restores exactly the position the burn was supposed to remove. A burned LP beside a live LP mint authority is a pool built to look safe rather than to be safe." },
          { p: "Ownership is half of this check and depth is the other half. A pool whose entire liquidity would fit in one sell is a pool whose price is a suggestion: the same twenty percent exit that a deep pool absorbs will take a thin one to the floor. The <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP burned or locked guide</a> walks the burn-address comparison step by step, and the sell-impact simulator prices your own exit against the pool you are looking at." },
          { fine: "Read the pool in the token you would actually sell into. A pool quoted in SOL and a pool quoted in USDC behave differently when the whole market moves, and the depth you see is denominated in the quote asset, not in dollars." },
        ],
      },
      {
        h2: "Check 3 — who holds the supply, and when they bought it",
        blocks: [
          { p: "The holder count is the easiest number on the page to fake, because wallets cost nothing to make. What is expensive to fake is the shape of the distribution: how much of the float the top wallets hold together, and at what price those wallets got it." },
          { ul: [
            "<b>The top ten, added up.</b> If the ten largest wallets hold a quarter of the supply or more, a handful of decisions set the price, whatever the holder count says.",
            "<b>Wallets that share a funder.</b> Several wallets funded from one address in one batch are one hand with several bags. The bundle guide covers the funding trace that proves it.",
            "<b>The deployer's balance.</b> The most honest number on the page: if the wallet that launched the token still holds a large share, that person has not sold yet.",
            "<b>The launch-slot cohort.</b> Wallets that bought in the pool's first slots paid a fraction of your price. What they still hold is the wall above your entry.",
          ] },
          { p: "AutoCat's bundle X-ray groups the first buyers by shared funder and by slot, then prints the group's remaining holding as a share of supply. The cluster map draws the same relationships as lines between wallets, which is faster to read than a table when there are thirty of them — and also easier to over-read, so the two views are worth comparing rather than choosing between." },
          { p: "This is where the sizing decision actually happens. A launch-slot cohort still holding eight percent of supply into a pool that can absorb it is a cost you can price. The same cohort holding thirty percent of a thin pool is the exit itself, waiting for a reason." },
        ],
      },
      {
        h2: "Check 4 — can you sell it at all",
        blocks: [
          { p: "The cruelest version of a rug is not the price, it is the exit. There are tokens that accept a buy without complaint and fail every sell, and on those the quoted price is decoration: it describes trades that cannot happen to you." },
          { p: "Three causes cover most of it. A transfer hook can allow transfers only to addresses on a list. A transfer fee can be set high enough that selling costs more than the position is worth. And the freeze authority — or the default frozen state on a Token-2022 mint — can lock the account at the moment the team decides to." },
          { ol: [
            "Run a sell simulation for your size before you buy, not after.",
            "Read the Token-2022 extensions, if the mint has any: transfer fee, transfer hook, permanent delegate, default account state.",
            "Treat a live freeze authority as a promise that the token can be made unsellable at any time.",
            "Do one small round trip on a size you can lose, and write down what the fee and the slippage actually were.",
          ] },
          { warn: "If the sell simulation fails before you buy, that failure is the answer. A token that cannot be sold at the price shown is not a cheap token; it is a token with no exit, and no discount makes an exit appear." },
        ],
      },
      {
        h2: "What the checklist cannot prove",
        blocks: [
          { p: "Revoked authorities, a burned LP and a distribution that looks reasonable mean one thing: the direct paths from the team to your money are narrower. They do not mean the price goes up, and they do not make the token a good buy. Every check on the list is about removing a way to lose, not about finding a way to win." },
          { p: "Off-chain promises are invisible to all of it. A plan announced in a group chat, a listing that is supposed to happen, a treasury wallet held by a foundation — none of that is on chain, and none of it can be verified by pasting an address. Free public data can see the token; it cannot see the people." },
          { p: "The checks are also always a little late. A deployer can revoke an authority tonight and dump tomorrow, and a wallet that looked like a long-term holder can send everything to one fresh address an hour after you look. What you checked was a state, and states change." },
          { warn: "None of this is a recommendation to buy or to avoid. The output of the four checks is what you would be accepting — printed supply, withdrawable liquidity, insider float, a possibly closed exit — and what to do with that number stays your decision." },
        ],
      },
    ],
    howto: {
      name: "The Solana rug pull check, in five minutes",
      description: "Authorities first, then the pool, then the float, then the exit — and write down what is left when all four are done.",
      totalTime: "PT5M",
      steps: [
        { name: "Read the two authorities on the mint", text: "Open the mint address and confirm that both the mint authority and the freeze authority are revoked. If either is live, the rest of the check is about how much you would accept, not whether the risk exists." },
        { name: "Find the pool that carries the volume", text: "Rank the pools by liquidity and take the one people actually trade against. A burned LP on a pool nobody uses says nothing about the pool your order will hit." },
        { name: "Check the LP, and its mint authority", text: "Compare the LP mint's supply with the burned balance, or read the lock date if it is locked. Then check whether the LP mint can still print — a live mint authority undoes a burn." },
        { name: "Add up the float the insiders still hold", text: "Total the top wallets, group any that share a funder, and read what the launch-slot buyers still hold. That number is the sell wall above your entry." },
        { name: "Simulate the sell before the buy", text: "Run a sell simulation at your size and read the Token-2022 extensions. A token whose sell fails in simulation has no exit, whatever the chart shows." },
        { name: "Write down the risk that is left, and size it", text: "Name what you are still accepting — insider float, thin liquidity, a deployer balance, a lock that expires — and enter at a size you can lose entirely." },
      ],
    },
    toolsHead: "Four free screens that run the same checks",
    toolsIntro: "No wallet and no sign-up: each check above has a view in the terminal that reads the same free public data.",
    tools: [
      ["RugCheck panel", "Mint and freeze authority, LP state, holder concentration and the risk flags on one screen.", "/#scanPanel"],
      ["Sell-impact simulator", "Prices your exit against the pool that carries the volume, in the quote asset you would sell into.", "/#whale-cluster"],
      ["Bundle X-ray", "Groups the first buyers by funder and slot and prints what the group still holds as a share of supply.", "/#bubblePanel"],
      ["8-point pre-trade gate", "Runs authorities, LP, float and exit in order and stops at the first one that fails.", "/#scanPanel"]
    ],
    faq: [
      ["How do I check if a Solana token is a rug pull?", "In four steps, and the order matters. Read the mint and freeze authorities on the mint account, then the pool that carries the volume and whether its LP is burned or locked, then the share of supply the top and launch-slot wallets still hold, then whether a sell actually goes through. Each step uses free public data, and AutoCat prints the same values on one screen so you do not have to open four tabs to compare them."],
      ["Is a token safe if its LP is burned?", "No. A burned LP closes one of the five exits: nobody can withdraw the pool. The other four stay open. If the mint authority is live the team can print supply into that pool, if the freeze authority is live they can lock your account, and if insiders hold a large share they can still sell. A burn is the cheapest check to run and the weakest one to trust on its own."],
      ["Does a high holder count mean a token is safer?", "Not really. Wallets are free to create, so the holder count is the easiest number to inflate — twenty wallets funded from one address are one holder wearing twenty names. What matters is the share the top wallets hold together, whether those wallets share a funder, and how much of the launch-slot supply is still held. Read the distribution, not the count."],
      ["Why can I buy a token but not sell it?", "Usually one of three things. A Token-2022 transfer hook can allow transfers only to approved addresses, a transfer fee can make a sell cost more than the position, or a freeze authority can lock the account so nothing moves. A sell simulation before you buy shows most of these in advance, which is why it is the last step of the check rather than something to try after the price has already moved."],
    ],
    seeAlso: ["how-to-check-solana-token-honeypot", "solana-lp-burn-vs-lock-check", "token-2022-freeze-authority-risks"],
  },
];

module.exports = { GUIDES4 };
