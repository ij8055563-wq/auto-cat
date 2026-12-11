/* =====================================================================
   /alternatives/ batch thirteen, part two — five more jobs:

     · what a pool's fee tier costs on the trade you are about to make
     · a fully diluted market cap for a stock, from a share count
     · the tip question that comes before the tip calculator: tax or not
     · what a lamport is worth in dollars, at a price you choose
     · a markdown cheat sheet you can paste into and watch render

   Same shape and rules as the other batches. Figures read on
   LAST_CHECKED from the pages named in each sources block: Uniswap's fees
   page (v2 0.30% flat, v3's 0.05/0.30/1.00 tiers, v4's 0%–100% in
   0.0001% steps, protocol fees active since December 2025) and Raydium's
   fee-comparison page (AMM v4 0.25%, the CPMM and CLMM tier lists, the
   84/12/4 split, the worked $1,000 example); StockAnalysis (Apple's
   $4.92T market cap on 11 December 2026, Nasdaq Data Link, daily history)
   and CompaniesMarketCap (11,101 companies, $142.674T ranked); Calculator.net's
   tip page (a price and a percentage, no tax field, the US/Canada table)
   and Omni's (a Bill and a Total field, a split toggle); Solana's accounts
   documentation (the (size + 128) × lamports-per-byte formula, 5,080 as of
   October 2026, SIMD-0437) and CoinGecko's SOL page (the live price and the
   SOL↔USD converter); the Markdown Guide's cheat sheet (10 basic and 11
   extended elements, a downloadable .md) and GitHub's basic writing and
   formatting syntax (1–6 heading levels, the auto outline, eight text
   styles).
   ===================================================================== */
"use strict";

const THIRTEENTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "pool-fee-tier-calculator",
    key: "Uniswap docs & Raydium docs",
    title: "Pool Fee Tiers: What 0.30% Costs on Your Swap",
    desc: "A pool's fee tier is a number you can see before you trade: $12.50 on a $5,000 swap at 0.25%, $50 at 1%. Put your size and the pool's fee side by side with the price impact.",
    keywords: "uniswap fee tiers, pool fee tier, lp fee calculator, raydium swap fee, 0.3% pool fee, dex pool fee, fee tier meaning",
    eyebrow: "Alternatives · Pool fees",
    h1: "The fee is on the pool's page. The cost is arithmetic on your size.",
    lede: "Every swap pays the pool it trades against, and the rate is not a secret: Uniswap v2 charges a flat 0.30% on every pool, v3 introduced tiers of 0.05%, 0.30% and 1%, and v4 lets a pool creator set anything from 0% to 100% in 0.0001% steps. On Solana, Raydium's standard AMM charges 0.25%, its CPMM publishes 21 tiers between 0.005% and 4%, and LaunchLab takes 1% before a token graduates. What none of those pages do is multiply the rate by the trade you are about to make: $5,000 at 0.25% is $12.50, at 1% it is $50 — and on a thin pool the price impact beside it can be several times larger than the fee. AutoCat's slippage calculator takes the pool's fee and its depth, and prints both.",
    badges: ["Fee and impact apart", "Six fee presets", "No wallet"],
    verdictHead: "Read the pool's fee tier before the quote: it is the one part of the cost that is fixed.",
    verdict: [
      "<b>Uniswap's docs</b> are the clearest statement of what a fee tier is: one pool per tier for the same pair, so a trade can be routed through the 0.05% pool or the 1% one, and in v4 a creator can set the rate itself. The page also says where the fee goes — to the LPs whose liquidity was in range, plus a protocol share where it is enabled.",
      "<b>Raydium's fee page</b> is the most detailed of any DEX: the standard AMM's 0.25%, the CPMM's 21 tiers from 0.005% to 4%, the CLMM's 21 from 0.01%, the 84/12/4 split on CPMM and CLMM, and a worked example — $1,000 at 0.25% is $2.50, of which $2.10 stays with LPs.",
      "<b>AutoCat</b> takes the rate you found and your trade size, and answers the question the docs leave: what the fee is in dollars, what the price impact is on a pool that deep, and which of the two is costing you more. It does not fetch a quote or route a swap — it is the arithmetic before the wallet opens."
    ],
    cols: ["Uniswap docs (free)", "Raydium docs (free)", "AutoCat slippage calculator"],
    rows: [
      ["What sets the fee", "The tier the pool was created in", "The pool's AmmConfig, one per pool", "A percentage you type"],
      ["Tiers in use", "0.30% on v2; 0.05%, 0.30% and 1.00% on v3; 0%–100% on v4", "0.25% on AMM v4; 21 tiers from 0.005% to 4% on CPMM", "Whatever the pool charges — six presets to start from"],
      ["Fee on a $5,000 swap at 0.25%", "$12.50", "$12.50 — $10.50 LP, $1.50 protocol, $0.50 fund", "$12.50"],
      ["The same at 1.00%", "$50", "$50", "$50"],
      ["The same at 0.05%", "$2.50", "$2.50", "$2.50"],
      ["Where the fee goes", "To the LPs in range, plus a protocol share where enabled", "84% LP, 12% protocol, 4% fund on CPMM and CLMM", "Stated as paid by the swapper, not modelled further"],
      ["Price impact on top", "Not on the docs page", "Not on the docs page", "Computed from the pool's depth and your size"],
      ["Fee and impact in one number", "—", "—", "Yes, plus the total cost of the trade"],
      ["A size that keeps the impact under a cap", "—", "—", "Yes — the largest trade inside a tolerance"],
      ["Account, wallet or API key", "Not required to read", "Not required to read", "Never asked — no wallet connected"],
      ["Where your numbers go", "—", "—", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where the two documentation pages are still the better tool",
    strength: [
      "Raydium's fee page is the one to keep open while comparing pools: the tier list is on-chain and admin-mutable, it says so, and it tells you to read AmmConfig rather than hard-code the number — including that CPMM has no 0% tier and no 0.01% tier, which is exactly the sort of absence that a list of tiers does not otherwise convey. Its worked split is the clearest explanation anywhere of where 0.25% actually goes.",
      "Uniswap's docs are the reference for the concept: one pool per tier, a router that chooses between them, in-range liquidity earning the fee, and v4's move to arbitrary rates set by the pool creator, with dynamic fees through hooks. If you are choosing a pool rather than costing one, that is the page that explains the choice."
    ],
    limitsHead: "Where a fee-tier calculation stops",
    limits: [
      "The fee is only half the cost and usually the smaller half. Price impact on a constant-product pool grows with the trade's share of the reserves: $20,000 into a $200,000 pool moves the price far more than 0.3% does, and the same trade split into five pieces pays the fee five times but meets a better average price. That trade-off is what a slippage calculator exists to make visible, and it is why a low fee tier on a thin pool is not automatically the cheaper route.",
      "A quote is not a fill. Between the quote and the confirmation the pool moves — that is what a slippage tolerance is for — and on a busy token a sandwich bot can take the difference. Nothing on this page models the mempool, the priority fee or the route through three pools; it models one pool and one price."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The pool's fee, your size, and what each costs.",
    tools: [
      ["Slippage & Price Impact", "Pool depth, trade size, pool fee and spot price to a fee, a price impact and a total cost.", "Open /dev/slippage-calculator.html"],
      ["Slippage Tolerance", "The largest trade that stays inside a tolerance you set, and the size that keeps the impact under 1%.", "Open /dev/slippage-calculator.html"],
      ["FDV & Market Cap", "What the pool is a market for: a valuation at a price and a supply, before the trade.", "Open /dev/fdv-calculator.html"],
      ["Priority Fee & CU", "The other cost of a Solana swap: the fee that decides whether the transaction lands at all.", "Open /dev/priority-fee.html"]
    ],
    stepsHead: "A pool fee in three steps",
    steps: [
      ["Find the pool's fee, not the protocol's", "On Uniswap, the tier is in the pool's name (0.05%, 0.30%, 1%). On Raydium, it is in the pool's AmmConfig, and the default 0.25% is not the only option. A route through two pools pays two fees, which is why an aggregator's quote can be worse than the pool you were looking at."],
      ["Multiply it by your size, then look at the depth", "The fee is linear and dull: $5,000 at 0.25% is $12.50. The price impact is the interesting number, and it needs the pool's liquidity, not the token's market cap. If the impact is larger than the fee, splitting the order is the only lever that helps."],
      ["Compare the total against a limit order", "A fee plus an impact is what the trade costs; a limit order costs time instead. If the difference is a few dollars on a $5,000 trade, the pool is fine and the decision is about price; if it is fifty, the venue is the problem."]
    ],
    stripTitle: "autocat · pool fee tier · what leaves the tab",
    strip: [
      ["Trade figures sent anywhere", "0", "ok"],
      ["Wallet or account", "not asked — nothing to connect", "ok"],
      ["Quote fetched", "none — your numbers only", "off"],
      ["Fee and impact reported apart", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Pool fees and tiers: the questions that come up",
    faq: [
      ["What is a pool fee tier?", "It is the percentage a pool charges on every swap that trades against it, set when the pool was created. Uniswap v3 runs one pool per tier for the same pair — 0.05% for stable pairs, 0.30% for most, 1% for exotic ones — so the tier is a property of the pool rather than of the token, and a router can choose between them."],
      ["Why do the same two tokens have three pools?", "Because each tier attracts different liquidity and different traders. A 0.05% pool suits a trade between two assets that should track each other; a 1% pool compensates LPs for the risk of a token that can move 40% in a day. The pools are separate markets, so quoting them separately is the only way to see which is cheaper for your size."],
      ["Is the fee taken in the token I am buying or selling?", "On most constant-product pools the fee is taken from the input, before the curve runs, so you receive slightly less than the curve alone would give. Raydium's own maths spells this out, including a creator fee that can be taken from the output instead. Either way the effect on your result is the same: the fee is a percentage of what you put in."],
      ["What is the difference between fee and price impact?", "The fee is a known percentage that does not change with size; the price impact is how far your own trade moves the price, and it grows with your share of the pool. A $5,000 trade in a $200,000 pool pays $12.50 at 0.25% and moves the price by a couple of percent; a $50,000 trade pays the same 0.25% and moves it far more."],
      ["Does a lower fee tier always mean a cheaper trade?", "No. A 0.01% tier with $30,000 of liquidity can be far more expensive than a 0.30% tier with $3 million, because the impact dominates the fee. The useful comparison is the total — fee plus impact — at your size, which is the number this page prints and neither documentation page does."],
      ["What is a protocol fee?", "A share of the swap fee that the protocol itself takes rather than the liquidity providers. Uniswap's docs say protocol fees have been active across its versions since December 2025, taken out of the LP fee on v2 and v3 and added on top of the swapper's cost on v4. Raydium's CPMM splits the trade fee 84% LP, 12% protocol and 4% fund."]
    ],
    sources: [
      ["Uniswap — Fees: v2's flat 0.30%, v3's 0.05/0.30/1.00 tiers, v4's 0%–100% in 0.0001% steps, protocol fees", "https://docs.uniswap.org/concepts/protocol/fees"],
      ["Raydium — Fee comparison: AMM v4 0.25%, the CPMM and CLMM tier lists, the 84/12/4 split, the $1,000 worked example", "https://docs.raydium.io/reference/fee-comparison"],
      ["AutoCat — slippage and price impact calculator (the tool this page links)", "https://autocatsol.com/dev/slippage-calculator.html"]
    ],
    finePrint: "Both documentation pages were read on 12 December 2026. The dollar figures at 0.05%, 0.25% and 1% on a $5,000 swap are arithmetic on the rates those pages print, not vendor quotes; Raydium's own worked example is at $1,000 and is reproduced as it states it. Fee tiers are admin-mutable on both protocols, so read the pool before you trade. AutoCat's column describes the slippage calculator on this site, which is free, needs no wallet and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fully-diluted-market-cap-stock",
    key: "StockAnalysis & CompaniesMarketCap",
    title: "Fully Diluted Market Cap for a Stock, From the Share Count",
    desc: "A listed company's market cap is on every screener. The fully diluted one, with options, RSUs and convertibles counted, is arithmetic on two numbers most pages never put side by side.",
    keywords: "fully diluted market cap, shares outstanding market cap, diluted shares outstanding, market cap per share, stock market cap from shares, diluted share count",
    eyebrow: "Alternatives · Diluted market cap",
    h1: "Two share counts, two valuations, and only one of them is on the screen",
    lede: "A screener prints one market cap, and it is the share price times the shares outstanding — the count of shares that exist today. The number that matters to somebody modelling a position is the fully diluted one: the same price times every share that could exist, counting options, restricted stock and convertibles. StockAnalysis prints the first per ticker, sourced from Nasdaq Data Link, and keeps a daily history of it; CompaniesMarketCap ranks 11,101 of them and totals $142.674 trillion. Neither will do the second for a company you are modelling — a private round, a subsidiary, a what-if — which is the arithmetic AutoCat's FDV calculator was built for: a price, a present count and a diluted count, and the multiple between them.",
    badges: ["Two share counts", "A private round too", "No account"],
    verdictHead: "Compute the diluted number before you decide the market cap is cheap.",
    verdict: [
      "<b>StockAnalysis</b> is the page to check a listed company against: a market cap per ticker, updated through the trading day and kept daily for years, with Nasdaq Data Link named as the source. Apple's $4.92 trillion on 11 December 2026 is the kind of number it does well, and its history table is the reason to use it rather than a search result.",
      "<b>CompaniesMarketCap</b> is the ranking: 11,101 companies, a $142.674 trillion total, sorted, with prices and countries beside each row, and private companies that have a valuation and no ticker. For “where does this sit against everything else”, it is one page.",
      "<b>AutoCat</b> is the calculator neither of them has: type a price, the shares outstanding and the fully diluted count, and read the market cap, the diluted valuation and the multiple — plus the price at full dilution if the market cap stays put. It fetches nothing, so it works for a company with no ticker at all."
    ],
    cols: ["StockAnalysis (free)", "CompaniesMarketCap (free)", "AutoCat FDV calculator"],
    rows: [
      ["What it prints", "A market cap per ticker, with history", "A ranking by market cap, with price and country", "Market cap, diluted valuation and the multiple for the numbers you type"],
      ["A company with no ticker", "Needs a listed ticker", "Some private companies are included — 11,101 in all", "Any price and share count at all"],
      ["The diluted share count", "Not on the market-cap page read", "Not shown", "A second supply field, with the ratio printed"],
      ["A what-if price", "—", "—", "Yes — change the price, read the valuation"],
      ["History", "Daily, from Nasdaq Data Link", "A time-machine page", "No history — a snapshot of your numbers"],
      ["Where the numbers come from", "Nasdaq Data Link, as the page states", "Its own collection", "You — nothing is fetched"],
      ["A position after dilution", "—", "—", "Yes — a position field, and what an unlock does to it"],
      ["Coverage", "Listed companies, per ticker", "11,101 companies, $142.674T in total", "One company at a time, any company"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where StockAnalysis and CompaniesMarketCap are still the better tool",
    strength: [
      "StockAnalysis's history is the part a calculator cannot replace: a market cap per day going back years, with the source named, which is how you answer “what was this worth when the deal was struck” rather than “what is it worth now”. Its per-company pages also carry enterprise value and a rank, so a valuation can be read against debt rather than alone.",
      "CompaniesMarketCap's value is the ranking and the coverage: 11,101 companies in one sortable list, including private ones whose valuation comes from a funding round rather than a ticker, with a CSV download and a time machine. For a sanity check on where a number sits — “is $1.9 trillion plausible?” — that is the fastest page there is."
    ],
    limitsHead: "What a diluted market cap gets right, and what it cannot",
    limits: [
      "The diluted count is an estimate by the company, not a fact about the future. Options at a strike below the current price are in the money and belong in the count; options far above it may never be exercised, and a treasury-method calculation adds only the net shares. Two analysts can compute the same company's diluted cap differently, which is why a 10-K prints both the basic and the diluted share count and neither is wrong.",
      "A valuation is not a price you can sell at. At full dilution the market cap is the same dollars spread over more shares, so the price per share falls — the tool prints that arithmetic, and it is the reason a company with a large option overhang can look cheap on a diluted basis and expensive on a basic one. It says nothing about whether the market will keep paying the same total, which is a held-fixed assumption worth naming."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A price and two share counts, and the multiple between them.",
    tools: [
      ["FDV & Market Cap", "Price, shares outstanding and a diluted count, with the multiple, the price at full dilution and a position field.", "Open /dev/fdv-calculator.html"],
      ["Market Cap Calculator", "The basic figure on its own, when the diluted count is not the question.", "Open /dev/fdv-calculator.html"],
      ["Percentage Calculator", "The diluted count as a percentage above the outstanding one — the overhang, in one number.", "Open /dev/percentage-calculator.html"],
      ["Compound Interest", "What the position is worth if the price compounds from here, at a rate you choose.", "Open /dev/compound-interest-calculator.html"]
    ],
    stepsHead: "A diluted market cap in three steps",
    steps: [
      ["Get both share counts from the filing", "The cover of a 10-K or 10-Q prints the shares outstanding on a date; the income statement prints basic and diluted weighted averages. For a private company, the cap table is the source, and the difference between the two numbers is the option pool plus anything convertible."],
      ["Multiply by the price you are testing", "Price times shares outstanding is the market cap every screener prints; price times the diluted count is what the company would be worth if every option and convertible were exercised at that price. The ratio between the two is the overhang — 1.08 on a mature company, 1.4 on a recently listed one."],
      ["Read the price at full dilution", "Divide the market cap you believe by the diluted count: that is the price per share if nothing else changed, and the honest floor under a valuation argument. If the difference from today's price is large, the options are the story rather than the business."]
    ],
    stripTitle: "autocat · diluted market cap · what leaves the tab",
    strip: [
      ["Figures sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Data fetched", "none — your numbers only", "off"],
      ["Share counts stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Diluted market caps: the questions that come up",
    faq: [
      ["What is a fully diluted market cap?", "The share price multiplied by every share that could exist: the shares outstanding plus options, restricted stock units and anything convertible into shares. It answers “what is the whole company worth if everything converts”, which is the number to compare against a company that is still issuing equity, and it is always at least as large as the basic figure."],
      ["Why is the diluted market cap higher?", "Because the diluted count is larger and the price is the same. On a company with 14.5 billion shares and a 9% option overhang, the same $338.65 prices 15.8 billion shares — about $5.4 trillion rather than $4.92 trillion. Whether the market would actually pay that total is a separate question; the arithmetic is what the field multiplies."],
      ["Should I use basic or diluted for a valuation?", "Both, and for different questions. Basic is what the market is pricing today; diluted is what the equity has to earn to be worth the same per share once everything is exercised. A company that looks cheap on basic and expensive on diluted is a company whose growth is partly promised to its employees rather than its shareholders."],
      ["How do I value a private company with no ticker?", "From the last priced round: the post-money valuation divided by the fully diluted shares gives the price per share, and that price multiplied by the current diluted count is the company's mark. The hard part is not the arithmetic but the cap table, which changes with every SAFE, note and option grant — so re-do it with the latest numbers rather than an old spreadsheet."],
      ["What about buybacks and new issuance?", "They change the count, not the formula. A buyback reduces shares outstanding, which raises the price for the same market cap; issuance does the opposite. Watch the gap between the basic and diluted count: a company buying back stock while handing out options can shrink the basic count and leave the diluted one flat."],
      ["Is a diluted market cap the same as enterprise value?", "No. Market cap counts equity only; enterprise value adds debt and preferred stock and subtracts cash, which is the number to use when comparing companies with different balance sheets. A company with $4.92 trillion of equity and $2 trillion of net debt is an $6.92 trillion enterprise, and the diluted share count does not touch that at all."]
    ],
    sources: [
      ["StockAnalysis — Apple market cap: $4.92T on 11 December 2026, Nasdaq Data Link as the source, a daily history", "https://stockanalysis.com/stocks/aapl/market-cap/"],
      ["CompaniesMarketCap — 11,101 companies ranked by market cap, $142.674T in total, private companies included", "https://companiesmarketcap.com/"],
      ["AutoCat — FDV, market cap and dilution calculator (the tool this page links)", "https://autocatsol.com/dev/fdv-calculator.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026, and the figures quoted are the ones they printed that day — market caps move, and an index total is a snapshot rather than a fact about a company. The 14.5 billion shares and the $5.4 trillion dilution example are arithmetic on Apple's printed price and printed market cap, not a filing's share count, and are shown to demonstrate the method. AutoCat's column describes the FDV calculator on this site, which is free, needs no account and fetches nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tip-before-or-after-tax",
    key: "Calculator.net & Omni Calculator",
    title: "Tip on the Subtotal or the Total? The 1.37 Difference",
    desc: "Whether a tip is a percentage of the bill before tax or after it is a one-switch question worth about a dollar on a normal dinner — and most tip calculators do not show both.",
    keywords: "tip on subtotal or total, should i tip on tax, tip before tax or after tax, tip on pre tax amount, 18 percent tip on a bill, tip on the total",
    eyebrow: "Alternatives · Tip and tax",
    h1: "Eighteen percent of what, exactly",
    lede: "On an 85.50 bill with 8.875% tax, an 18% tip is 15.39 on the subtotal and 16.76 on the post-tax total: a difference of 1.37, or about 1.3% of the bill. It is small enough that nobody minds and large enough that a table can argue about it, which is why the switch should be visible rather than baked into the calculator. Calculator.net's tip page takes a price and a percentage and states that 15% of the before-tax meal price is the US convention — its page has no tax field at all. Omni's has a Bill box and a Total box, which is the other way to ask the same question. AutoCat's tip and split calculator has a tax field and a switch, prints both, and rounds each person's share to a unit you choose.",
    badges: ["Both bases printed", "Rounding you pick", "No account"],
    verdictHead: "Decide the basis once, then the only number left is how much to leave.",
    verdict: [
      "<b>Calculator.net</b> is the fastest answer to “what is 18% of 85.50”, and its page is honest about the convention: 15% of the before-tax price, with a table of typical US and Canadian tips by service — restaurants 15–20%, taxis 15–20%, hairstylists 10–20%, housekeeping $1–2 per person per night — and a world map of where a tip is expected at all.",
      "<b>Omni</b> handles the basis with two boxes instead of a switch: a Bill and a Total, so you can enter the pre-tax amount in one and the taxed amount in the other and read the per-person figure. It also links out to a “tip from net price” calculator, which is a fair admission that the question is common enough to deserve its own page.",
      "<b>AutoCat</b> makes the basis a switch and prints both answers side by side, which is the whole point: 15.39 and 16.76 on the same bill, so the choice is visible rather than assumed. It adds the tax field, six currencies, a rounding step for each share, and a note on what to do when the split is not even."
    ],
    cols: ["Calculator.net tip page (free)", "Omni tip calculator (free)", "AutoCat tip & split"],
    rows: [
      ["A tax field", "None — one price box", "A Bill box and a Total box", "A tax % field"],
      ["Tip on the subtotal or the total", "Not on the page — one basis, stated as the convention", "Via the two boxes", "A switch, with both answers printed"],
      ["18% on 85.50 with 8.875% tax", "15.39 — the page has no tax to add", "Depends which box you use", "15.39 before tax, 16.76 after — both shown"],
      ["The difference, in dollars", "—", "—", "1.37 on that bill"],
      ["People at the table", "The shared-bill calculator", "A split toggle, then a per-person total", "A people field"],
      ["Rounding each share", "—", "—", "Exact, 1, 5, 10 or 100"],
      ["Currency", "$ only", "—", "6 — $ € £ ₩ ¥ ₹"],
      ["Typical tips by service", "Yes — a US/Canada table", "A world section in prose", "No — the arithmetic, not the custom"],
      ["A service charge already on the bill", "Mentioned in the guidance", "Mentioned in the guidance", "A note: check before adding a tip on top"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the bill goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0, with ads", "$0", "$0"]
    ],
    strengthHead: "Where Calculator.net and Omni are still the better tool",
    strength: [
      "Calculator.net's page is a small reference work: a world map of tipping expectations, a table of typical percentages and flat amounts by service, and a sentence that states the US convention plainly rather than leaving it to be inferred. When the question is “do I tip the housekeeper”, it is the page that answers, and no arithmetic tool can.",
      "Omni's two-box design is quietly elegant: a Bill and a Total admit that the person holding the receipt has both numbers, and its link to a dedicated tip-from-net-price calculator shows the page knows the pre-tax question exists. For a bill where the tax line is already printed, that is one field fewer to think about."
    ],
    limitsHead: "Where the tip arithmetic gets argued",
    limits: [
      "A service charge is not a tip, and both are printed on the same bill. A 12.5% discretionary charge is often distributed to staff but sometimes not, and adding 18% on top of it doubles the cost of service; the right move is to read the menu and the receipt before opening a calculator. The other direction is just as common — a bill that says “service included” in a country where the server is paid a wage rather than a tip credit.",
      "Rounding up hides a number rather than removing it. On 85.50 with tax and an 18% tip the total is 108.48, the exact share for three is 36.16, and rounding to the next dollar collects 111.00 — 2.52 more than the bill. That is fine as an extra tip and worth knowing as a number, which is why the page prints the difference rather than absorbing it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Tax, tip, basis and rounding — all four on one screen.",
    tools: [
      ["Tip & Bill Split", "Bill before tax, a tax %, a tip %, a basis switch, a people field and a rounding step, with both bases printed.", "Open /dev/tip-split-calculator.html"],
      ["Rent Split", "The same even split for a household rather than a table, rounded to cash.", "Open /dev/tip-split-calculator.html"],
      ["Percentage Calculator", "A tip as a percentage of a bill, when the tip is the only thing you need.", "Open /dev/percentage-calculator.html"],
      ["VAT Calculator", "Where the tax is included in the price rather than added — the case where the basis question disappears.", "Open /dev/percentage-calculator.html"]
    ],
    stepsHead: "A tip in three steps",
    steps: [
      ["Read the bill for tax and service", "Two lines decide everything: the tax (if it is added rather than included) and any service charge. Put the subtotal in the bill field and the tax rate beside it; if the price already includes tax, set the tax to 0 and the question disappears."],
      ["Choose the basis and look at both", "The switch shows 18% on the subtotal and 18% on the total at once, so the cost of the choice is a number rather than an opinion — 1.37 on an 85.50 bill. Pick one, and say which you used if the table is splitting."],
      ["Round each share deliberately", "Exact, or up to the next dollar, five, ten or hundred. The page prints what the rounding collects above the bill, which is the difference between a tip and an accident. On a card, the exact figure is easier; in cash, the next unit is easier."]
    ],
    stripTitle: "autocat · tip and tax · what leaves the tab",
    strip: [
      ["Bill sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Which basis you used", "a switch, not a default", "ok"],
      ["Bill stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Tipping and tax: the questions that come up",
    faq: [
      ["Should you tip on the pre-tax or post-tax amount?", "On the pre-tax subtotal is the US convention, because the tax is not the server's work: on an 85.50 bill with 8.875% tax that is 15.39 at 18%, against 16.76 on the taxed total. Many people round up anyway, and in countries where the menu price includes tax the question does not arise at all."],
      ["Why do some calculators not have a tax field?", "Because they take a single price and a percentage and leave the basis to you — which is fine for “what is 20% of 60” and useless for the pre-tax question. If the page has no tax field, the number you type is the number it takes the percentage of, so type the subtotal if you want the convention."],
      ["How much should I tip?", "Custom, not law. A sit-down restaurant in the United States is commonly 15% for adequate service and 20% for good; Canada is similar; the United Kingdom is 10–15% and often already added as a service charge; most of Europe includes service and rounding up is enough; in Korea and Japan tipping is not customary and can confuse."],
      ["What if a service charge is already on the bill?", "Check before adding anything. A 12.5% or 15% charge is not the same as a tip — in many places it is distributed to staff, in some it is not — and an 18% tip on top doubles the cost of service. If the charge is there, set the tip rate to 0 to see the total, or to a small number to add something on top."],
      ["Why does rounding up collect more than the bill?", "Because each person's share is rounded independently. Three shares of 36.16 rounded up to the dollar are 37.00 each — 111.00 collected against a 108.48 bill, so 2.52 is extra. The page prints that figure so you can decide whether it is a tip or a mistake, which is more than a calculator that silently rounds does."],
      ["Is a tip on a card taxed differently?", "For the customer, no: the total you authorise is what you pay. For the server, a card tip is reported and a cash tip may not be, which is why some people tip in cash — and why a tip that appears on the receipt is the version with a record. Nothing on this page changes what either of you owes."]
    ],
    sources: [
      ["Calculator.net — Tip Calculator: a tip %, a shared-bill calculator, the 15% before-tax convention, the US and Canada table", "https://www.calculator.net/tip-calculator.html"],
      ["Omni Calculator — Tip Calculator: a Bill and a Total field, a split toggle, a link to its tip-from-net-price page", "https://www.omnicalculator.com/finance/tip"],
      ["AutoCat — tip and bill split calculator (the tool this page links)", "https://autocatsol.com/dev/tip-split-calculator.html"]
    ],
    finePrint: "Both calculators were read on 12 December 2026. The 15.39, 16.76 and 1.37 figures are arithmetic on the 85.50 bill and 8.875% tax rate that the AutoCat page's own text uses, not a vendor's quote; the percentage ranges quoted are Calculator.net's table, which is a statement of custom rather than a rule. AutoCat's column describes the tip and split calculator on this site, which is free, needs no account and stores nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lamports-to-dollars",
    key: "CoinGecko & Solana docs",
    title: "Lamports to Dollars: What a Rent Deposit Costs",
    desc: "A Solana balance is in lamports and a wallet shows dollars. Convert between them at a price you type — and see what the rent-exempt deposit on a token account really costs.",
    keywords: "lamports to dollars, how much is 1 lamport, lamport value in usd, sol price to lamports, rent deposit in dollars, solana balance in dollars",
    eyebrow: "Alternatives · Lamports and dollars",
    h1: "Nine decimals, and then a price you have to supply yourself",
    lede: "One SOL is 1,000,000,000 lamports, so every figure in a Solana account is a fraction of a coin with nine decimal places, and the dollar value of that fraction depends entirely on a price nobody on the page can know. CoinGecko has the price and a converter beside it, live and correct for this minute; Solana's own documentation has the unit and the formula for the rent-exempt deposit — (account size + 128) × lamports per byte — and no dollars at all. AutoCat's lamports and rent page does the part neither does: it converts lamports, SOL and dollars in one box at a price you type, and computes the rent-exempt deposit for an account size you choose, so a 165-byte token account reads as 754,475 lamports and, at $57.15, about four cents.",
    badges: ["Nine decimals", "Rent in dollars", "Your own price"],
    verdictHead: "Use the live price for today and your own for the question you are actually asking.",
    verdict: [
      "<b>CoinGecko</b> is the right page for “what is SOL worth”: a live price, a SOL↔USD converter on the same screen, market cap, both supplies and a 24-hour range. The price is the point — it is also the one thing it will not let you change, which is exactly what you need when the question is about a price that is not today's.",
      "<b>Solana's documentation</b> is the authority for the arithmetic: a refundable minimum balance proportional to the account's data size, the (size + 128) formula, the base 64-byte overhead, and 5,080 lamports per byte as it stood in October 2026 — with a note to call getMinimumBalanceForRentExemption rather than hard-code it, because SIMD-0437 has been cutting the rate in stages.",
      "<b>AutoCat</b> is the two of them in one box: type lamports, SOL or dollars and the other two follow; enter an account size and read the deposit in all three. The rate is a field with six presets, so a guide written in September and a mainnet call from December can be compared rather than confused."
    ],
    cols: ["CoinGecko (free)", "Solana docs (free)", "AutoCat lamports & rent"],
    rows: [
      ["Lamports to SOL", "Not shown on the page — it deals in SOL", "The unit is defined; no converter", "Both boxes live, nine decimals"],
      ["SOL to dollars", "A live price and a converter", "—", "At a price you type, nothing fetched"],
      ["Which price is used", "Today's, live", "—", "Yours — the one you expect or remember"],
      ["The rent-exempt deposit", "—", "The formula, (size + 128) × lamports per byte", "Computed, with six account-size presets"],
      ["The deposit in dollars", "—", "—", "Yes, at the same price"],
      ["The rate per byte", "—", "5,080 as of October 2026, and a note to ask the cluster", "A field, with 2,575, 5,080, 6,333 and three more"],
      ["A 165-byte token account", "—", "2,039,280 lamports at 6,960; 1,488,440 at 5,080", "754,475 lamports at 2,575 — about $0.043 at $57.15"],
      ["Where the numbers come from", "A live market feed", "The protocol and the SIMD", "You — nothing is fetched"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Works with the network off", "No", "Yes — a static page", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where CoinGecko and the documentation are still the better tool",
    strength: [
      "CoinGecko is the one to trust for the price, and its page carries the context a bare number lacks: market cap, circulating and total supply, the 24-hour range, an all-time high. If the question is “what is my balance worth right now”, a live feed is the only correct answer, and anything typed in by hand is already wrong.",
      "Solana's documentation is where the formula lives, and it is careful in the way that matters: the 64-byte base overhead, the 10 MiB account limit, and the instruction to call getMinimumBalanceForRentExemption rather than trust a constant, because SIMD-0437's staged cuts mean the rate in force has changed twice this autumn. A calculator that quoted one number without that caveat would be lying by omission."
    ],
    limitsHead: "Where a hand-typed price stops being true",
    limits: [
      "The rate per byte is not a constant any more. Until September 2026 every tutorial printed 6,960 lamports per byte; SIMD-0437 set out five staged cuts down to 696, each behind its own feature gate. Mainnet returned 2,575 on 10 December 2026, which makes a 165-byte token account 754,475 lamports rather than the 2,039,280 that older guides give — and the documentation still prints 5,080 because it was written between two steps.",
      "A dollar figure computed from a typed price is a scenario, not a balance. The price you remember is the price on the day you remember it, and a rent deposit quoted at a 2024 price is wrong by however much SOL has moved. For a decision — how many accounts to open, whether a transfer is worth it — use today's price; for a plan, use a range and accept that it is a plan."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Lamports, SOL, dollars and the deposit — from one price field.",
    tools: [
      ["Lamports, SOL & Rent", "Three boxes that fill each other, six account-size presets and six rate presets, deposit in lamports, SOL and dollars.", "Open /dev/lamports-rent.html"],
      ["SOL to Lamports", "The unit conversion on its own, when the account size is not the question.", "Open /dev/lamports-rent.html"],
      ["Rent-Exempt Minimum", "The deposit for a wallet, a mint, a token account, a nonce, a stake account or a multisig.", "Open /dev/lamports-rent.html"],
      ["Priority Fee & CU", "The other thing a SOL balance has to cover: the fee that gets a transaction landed.", "Open /dev/priority-fee.html"]
    ],
    stepsHead: "Lamports to dollars in three steps",
    steps: [
      ["Convert the amount first", "Type the lamports and the SOL box fills, or the other way round — one SOL is 1,000,000,000 lamports, so 754,475 is 0.000754475 SOL. Nine decimals is not a formatting choice; it is the unit, and a wallet that shows six is rounding."],
      ["Type the price you mean", "One dollar figure fills the dollar box for that amount. Today's price if the question is today; a price you are planning around if it is a projection — and say which, because the two answers differ by however much SOL moves between them."],
      ["Add the deposit, if the account is new", "An empty wallet holds nothing and still needs a rent-exempt balance to exist; a token account needs 165 bytes' worth. Enter the size and read the deposit in all three units — about four cents for a token account at today's rate, which is why opening a hundred of them is a real cost and not a rounding error."]
    ],
    stripTitle: "autocat · lamports to dollars · what leaves the tab",
    strip: [
      ["Balance or amount sent anywhere", "0", "ok"],
      ["Account or wallet", "not asked — nothing to connect", "ok"],
      ["A price fetched", "no — you type it, stated", "off"],
      ["Values stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Lamports and dollars: the questions that come up",
    faq: [
      ["How many lamports are in a SOL?", "One billion — one SOL is 1,000,000,000 lamports, which is why every amount in a Solana account has nine decimal places. A thousand lamports is a thousandth of a millionth of a coin, and the smallest unit anyone sends is one lamport, because there is nothing smaller to send."],
      ["How much is one lamport in dollars?", "One billionth of the SOL price. At $57.15 a lamport is $0.0000000572, which is why nobody quotes lamports in dollars and everybody quotes SOL. The useful conversion is the other direction: a deposit or a fee in lamports, at a price, is a number small enough that it only matters multiplied by a hundred."],
      ["What is a rent-exempt deposit?", "A refundable balance every Solana account must hold to stay on-chain, proportional to its data size: (account size + 128) × lamports per byte. A 165-byte token account at 2,575 lamports per byte is 754,475 lamports. It comes back when the account is closed, which is why it is a deposit rather than a fee."],
      ["Why does the documentation say 5,080 when my node says 2,575?", "Because the rate has been cut in stages. SIMD-0437 set out five reductions, each released after the previous one was measured; the documentation you read was written after a step that printed 5,080 and before the one that landed at 2,575. Ask the cluster — getMinimumBalanceForRentExemption for a byte size — and divide by (size + 128) to recover the rate in force."],
      ["Why can I not send my whole balance?", "Because the transaction has to leave enough behind to keep the account rent-exempt, and it has to pay its own fee. A wallet that offers “max” usually solves both for you; a hand-built transaction does not, and the error comes back as insufficient funds for rent or for fee rather than as an explanation."],
      ["Does a dollar figure change what I can send?", "No. The chain counts lamports, and the price is only how the wallet displays them. A balance worth $10 today is the same lamports when it is worth $5 tomorrow, which is why a plan built on a dollar target has to be re-read whenever the price moves."]
    ],
    sources: [
      ["Solana — Accounts: the (size + 128) × lamports-per-byte rent formula, 5,080 as of October 2026, SIMD-0437", "https://solana.com/docs/core/accounts"],
      ["CoinGecko — Solana: the live price, a SOL↔USD converter, market cap and both supplies", "https://www.coingecko.com/en/coins/solana"],
      ["AutoCat — lamports, SOL and rent-exempt calculator (the tool this page links)", "https://autocatsol.com/dev/lamports-rent.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026, and the price quoted — $57.15 — is the one CoinGecko printed that day, which is the reason a page like this one takes a price as an input rather than printing one. The 754,475 lamports is the figure the AutoCat page's own mainnet call returned on 10 December 2026 for a 165-byte account; the 2,039,280 is the same account at the legacy 6,960 rate. One SOL = 1,000,000,000 lamports is a protocol constant, not a vendor's claim. AutoCat's column describes the calculator on this site, which is free, needs no account and fetches nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "markdown-cheat-sheet",
    key: "Markdown Guide & GitHub Docs",
    title: "Markdown Cheat Sheet You Can Paste Into and Watch",
    desc: "Every element worth knowing — headings, tables, task lists, what GitHub supports and what it does not — with the source beside the render, so the syntax is tested rather than memorised.",
    keywords: "markdown cheat sheet, markdown syntax reference, gfm cheat sheet, markdown table syntax, markdown task list syntax, markdown quick reference",
    eyebrow: "Alternatives · Markdown cheat sheet",
    h1: "A cheat sheet is a table you have to test to trust",
    lede: "The Markdown Guide's cheat sheet lists ten basic elements and eleven extended ones and says plainly that not every application supports the extended half — which is the sentence a cheat sheet most needs. GitHub's documentation is the other authority, written for one renderer in particular: one to six heading levels, eight ways to style text, an outline generated from the headings. Both are documents you read and then test somewhere else. AutoCat's markdown preview is the somewhere else: the source on one side, the render on the other, a table of exactly what the parser supports and five things it deliberately does not.",
    badges: ["Source beside render", "What is not supported", "No account"],
    verdictHead: "Copy the pattern, paste it, and see what your renderer actually does with it.",
    verdict: [
      "<b>The Markdown Guide</b> is the closest thing to a standard reference: 10 basic elements from Gruber's original document, 11 extended ones from the dialects that followed, and a download of the whole sheet as a .md file. Its honesty about extended syntax is the reason to prefer it — a table without that caveat has broken more READMEs than it has fixed.",
      "<b>GitHub's docs</b> are the reference for the renderer most READMEs are read in: heading levels one to six with an automatic outline, eight text styles with their keyboard shortcuts, quotes, and links out to the GFM spec and the emoji shortcode list. If the target is a pull request, this is the page whose behaviour you are actually writing for.",
      "<b>AutoCat</b> is the test bench: paste the pattern and read the result, with a printed table of what is supported — tables with alignment, task lists, fenced code with a language class — and a named list of what is not, so a cheat sheet page cannot promise a renderer that is not on it."
    ],
    cols: ["Markdown Guide (free)", "GitHub Docs (free)", "AutoCat Markdown preview"],
    rows: [
      ["Headings", "3 in the table — #, ##, ###", "1 to 6, with an auto-generated outline", "# to ######, plus === and --- underlines"],
      ["Tables", "Extended syntax", "Yes — part of GFM", "Pipes with a --- row, colons for alignment"],
      ["Task lists", "Extended syntax", "Yes, with a page of its own", "- [x] and - [ ], rendered disabled"],
      ["Footnotes", "Extended syntax", "Not in the page read", "Not implemented — named as missing"],
      ["Text styles", "Bold, italic", "8 — bold, italic, strike, sub, super, underline, nested, all three", "Bold, italic and strikethrough"],
      ["Code", "Inline and fenced", "Fenced blocks with syntax highlighting", "Inline and fenced, with a language class on the fence"],
      ["Elements covered", "21 — 10 basic, 11 extended", "The GFM subset GitHub renders", "10 groups implemented, 5 named as missing"],
      ["Try the pattern in place", "No — a document, and a .md download", "No", "Yes — source on the left, render on the right"],
      ["Output you can copy", "The .md source", "The rendered page", "The HTML, with everything escaped"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where your text goes", "Nothing — a static page", "Nothing", "Your tab — nothing sent"],
      ["Works with the network off", "Yes — a static page", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where the Markdown Guide and GitHub's docs are still the better tool",
    strength: [
      "The Markdown Guide is a reference rather than a renderer, and that is its advantage: it names the differences between dialects instead of picking one, lists the syntax for eleven extended elements including the four most renderers skip — highlight, subscript, superscript, definition lists — and hands you the sheet as a .md file you can keep beside the project.",
      "GitHub's documentation is the one to follow when the destination is GitHub, because it documents intent rather than syntax: the outline that appears from your headings, the keyboard shortcuts for bold and italic, the task-list behaviour that turns a checklist into a progress bar in an issue, and links to the GFM spec when the two disagree."
    ],
    limitsHead: "Where a cheat sheet stops being true",
    limits: [
      "There is no single Markdown. Gruber's original has no tables, no task lists and no footnotes; CommonMark standardised the core; GFM added the table, the strikethrough and the task list; and each renderer then added its own — footnotes, definition lists, emoji shortcodes, callouts, wikilinks. A cheat sheet that does not name its dialect is a list of guesses, which is why this page names what its own renderer does and does not do.",
      "The differences that bite are the ones in syntax nobody tests. A single newline does not start a new paragraph in CommonMark — you need a blank line; two trailing spaces do make a line break, invisibly; a table needs its separator row; and an underscore inside a word is not emphasis while an asterisk is. Each of those turns a correct-looking document into a wall of text in one renderer and not another."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "The source, the render, and the list of what is missing.",
    tools: [
      ["Markdown Preview", "Source beside render, tables with alignment, task lists, fenced code, and the HTML export escaped.", "Open /dev/markdown-preview.html"],
      ["Markdown Table Generator", "Build the pipe table rather than type it: rows and columns in, a table block out.", "Open /dev/markdown-preview.html"],
      ["Markdown to HTML", "The other half of the same page: the render as an HTML file you can keep.", "Open /dev/markdown-preview.html"],
      ["Word Counter", "How long the document reads, which is a markdown question only when it is a README.", "Open /dev/word-counter.html"]
    ],
    stepsHead: "Testing a cheat sheet in three steps",
    steps: [
      ["Paste the block you are unsure about", "A table, a task list, a fenced block with a language after the backticks. The render on the right is the answer for this parser; if it differs from what you expected, the difference is the dialect rather than your typing."],
      ["Check the two rows that break most", "A table without its separator row, and a paragraph that relies on a single newline. Both look right in an editor and wrong in a renderer, and both are one blank line away from working."],
      ["Copy the HTML, not the screen", "The export escapes everything, so a stray angle bracket becomes text rather than a tag. That is the version safe to paste into a page — a rendered table copied from the screen carries the look and not the semantics."]
    ],
    stripTitle: "autocat · markdown cheat sheet · what leaves the tab",
    strip: [
      ["Text sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Unsupported syntax", "5 named, not silently dropped", "off"],
      ["Document stored", "nothing", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Markdown: the questions that come up",
    faq: [
      ["How do I make a table in Markdown?", "A header row of pipe-separated cells, a separator row of dashes, then the rows — one line each. The separator can carry colons for alignment: “:---” left, “:---:” centre, “---:” right. Most renderers need at least three dashes per column, and a missing separator row is the single most common reason a table renders as text."],
      ["Why does my line break not work?", "Because one newline is not a paragraph break in CommonMark; you need a blank line. For a break inside a paragraph, two trailing spaces at the end of the line do it in most renderers — invisibly, which is why people forget them. A backslash before the newline is the more visible version in some dialects, and an empty line is the version that works everywhere."],
      ["What is the difference between Markdown and GitHub Flavored Markdown?", "GFM is a superset of CommonMark with a defined extension set: tables, strikethrough, task lists, autolinks and a few details about how HTML is sanitised. Much of what people think of as “Markdown” — tables and checkboxes especially — is GFM rather than the original, which is why a table can work on GitHub and fail in a chat app."],
      ["How do I add a task list?", "A list item followed by a checkbox: “- [x] done” or “- [ ] todo”. GitHub renders it as a tickable box in an issue or a README; most static-site renderers show a disabled checkbox, and the plain ones show the characters. The page here renders it disabled on purpose, so the export matches what a README looks like."],
      ["Should I use HTML or Markdown for something complex?", "Markdown, until you cannot. HTML inside Markdown works in most renderers but is stripped by some — for security reasons, and this page strips nothing but escapes it — and a block of HTML inside a list item breaks indentation rules in ways that are hard to debug. If a layout needs a table inside a table, an HTML file is the honest format."],
      ["Does Markdown support footnotes?", "Not in the original, and not in CommonMark. Footnotes are a Pandoc extension that some renderers adopted — GitHub supports them in issues and documents — while others show “[^1]” as literal text. This page does not implement them and says so, which is more useful than a footnote that renders as a character on some platforms."]
    ],
    sources: [
      ["Markdown Guide — Cheat Sheet: 10 basic and 11 extended elements, the .md download, the warning about extended support", "https://www.markdownguide.org/cheat-sheet/"],
      ["GitHub Docs — Basic writing and formatting syntax: 1–6 heading levels, the outline, eight text styles, the GFM spec link", "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax"],
      ["AutoCat — Markdown preview (the tool this page links)", "https://autocatsol.com/dev/markdown-preview.html"]
    ],
    finePrint: "Both reference pages were read on 12 December 2026. The element counts are the tables those pages print — 10 and 11 on the Markdown Guide, eight text styles on GitHub's page — and “not in the page read” means exactly that rather than a claim about what GitHub supports. AutoCat's column describes the Markdown preview on this site, which is free, needs no account, keeps the document in the tab and names the five things its parser does not implement."
  }
];

module.exports = { THIRTEENTH_B };
