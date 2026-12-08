/* AutoCat — Wave A2: the last 37 Solana tokens that complete the /scan/ cluster (251 -> 288).

   Same verification rule as batches 1-5: each mint below came from Jupiter's verified list,
   was then read back from DexScreener /latest/dex/tokens/<mint> (a live Solana pair whose base
   token is this exact mint) and from RugCheck /v1/tokens/<mint>/report (a report whose mint
   equals the address), all on 2026-12-08. All 37 answered HTTP 200 on all three, and every
   one has a real 24h tape on its deepest pair: nothing here was typed from memory, and no
   entry quotes a price in its copy, because the page reads those live.

   The set is built around what this cluster still did not cover: the tokenised-equity family
   (xStocks and Backpack Securities), the PreStocks pre-IPO marks, one leveraged DeFi product,
   one stablecoin, and eighteen memecoins chosen for interesting structure rather than size —
   a serial launcher survivor, a fifty-thousand-holder clean mint, a token quoted in another
   memecoin, a raccoon with a court record, and a few that simply refuse to die. */
"use strict";

const WAVEA2 = [
  {
    slug: "aaplx", sym: "AAPLx", name: "Apple xStock", mint: "XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp", cat: "defi",
    titleOverride: "AAPLx Apple xStock Price, Custody &amp; Freeze Authority | AutoCat", h1Override: "AAPLx Apple xStock price, custody &amp; freeze authority",
    appNameOverride: "AutoCat AAPLx Apple xStock Price & Custody Scan", descOverride: "Live AAPLx price, 24h tape and pool depth on Solana, with the custody, mint and freeze authority rows a tokenised share is read for, plus the terminal scan one tap away.",
    blurb: "AAPLx is Apple as a Solana token: the most-owned share in the world, priced in a pool that never takes a night off.",
    lede: "AAPLx is the xStock version of Apple. This page reads its live price, the tape and depth of its deepest pool, and RugCheck's report for the exact mint, then hands the address to the terminal scan.",
    about: [
      "Apple is the equity people assume they already understand: a hardware company that earns most of its profit on one phone launch a year, plus a services line that grows in the gaps between launches. The token does not add a new opinion about that business. It adds a different place and a different clock to price it on.",
      "AAPLx is a token issued against shares the issuer says it holds with a custodian. It trades on Solana around the clock, so the price on a Sunday night belongs to whoever is awake and willing to quote, not to the closing auction in New York. Whether that is useful or merely noisier depends on the pool behind it, which is what the panel above measures."
    ],
    watch: [
      ["Opening bell, closing bell", "The share has an exchange session; the token does not. Compare the two prices before you read a weekend move as news about Apple."],
      ["The issuer's promise", "A tokenised share is a claim on a custody arrangement the chain cannot show. Read who issues it, what the redemption terms are, and who audits the shares."],
      ["One wallet, most of the float", "RugCheck reports a single account holding the large majority of supply. On an issuer-run equity token that is normally the custody wallet, and it still decides how thin the tradable float is."],
      ["Permanent control", "This mint carries Token-2022's permanent delegate extension, which lets the issuer move tokens out of any wallet. It is a compliance tool and a genuine power in the same line of code."]
    ],
    riskNote: "RugCheck scores AAPLx as risky, and the rows explain why: mint authority live, freeze authority live, permanent delegate control, and top-10 ownership above ninety percent. For a tokenised share those describe how the issuer operates the token rather than a team about to disappear with the pool, but they also mean the rules can be rewritten by the issuer at any time.",
    q3: ["Is AAPLx the same as owning Apple stock?", "No. It is a token issued against shares held by a custodian. Voting and the legal claim on the company sit with that arrangement, not with the wallet, and the token's rights are whatever the issuer's terms say they are."]
  },
  {
    slug: "googlx", sym: "GOOGLx", name: "Alphabet xStock", mint: "XsCPL9dNWBMvFtTmwcCA5v3xWPSMEBCszbQdiLLq6aN", cat: "defi",
    titleOverride: "GOOGLx Alphabet xStock Price, Custody &amp; Concentration | AutoCat", h1Override: "GOOGLx Alphabet xStock price, custody &amp; concentration",
    appNameOverride: "AutoCat GOOGLx Alphabet xStock Price & Concentration Scan", descOverride: "Live GOOGLx price, 24h tape and pool depth on Solana, with the custody row, the single-holder concentration RugCheck reports, and the terminal scan one tap away.",
    blurb: "GOOGLx is Alphabet in token form: an advertising auction, a cloud business and a pile of long-shot bets, all under one ticker.",
    lede: "GOOGLx is the xStock for Alphabet. The page prints its live price, the depth of its deepest pool and RugCheck's flags for the mint, then opens the AutoCat terminal scan with the address already filled in.",
    about: [
      "Alphabet is two businesses wearing one ticker. One turns searches and video views into an advertising auction; the other sells compute by the hour and is now large enough to move the consolidated numbers. Around them sit the bets that do not have to make money yet, from self-driving to biology, plus a regulatory file that keeps growing.",
      "The tokenised version keeps that whole bundle and changes the venue. GOOGLx quotes against USDC on Solana continuously, so it can print a price on Asian hours and weekend headlines while the share itself is not trading. That is either a service or a source of noise, and the pool depth on this page is how you tell which."
    ],
    watch: [
      ["Ad cycle versus cloud", "The two halves of Alphabet fail and succeed on different clocks. Watch which one is carrying the quarter rather than reading the headline number."],
      ["Custody, not code", "The token is a claim on shares held elsewhere. The question to ask is who holds them, who verifies that, and what happens if the issuer stops operating."],
      ["A single fifth", "RugCheck flags one holder above twenty percent and high concentration overall. Read whether that account is custody, and what a redemption would do to the float."],
      ["Mutable metadata", "The token's name and symbol can still be changed. Compare what the mint calls itself with what this page and your wallet show."]
    ],
    riskNote: "RugCheck's report reads like every issuer-run equity token here: mint authority live, freeze authority live, permanent delegate control, one account above twenty percent and high concentration across the top ten. None of that is evidence of a scam; all of it is evidence that the issuer, not the market, sets the token's rules.",
    q3: ["Does GOOGLx pass on Alphabet's dividend?", "Dividends on the underlying shares are handled by the issuer, not by the token contract. The chain shows transfers and supply only; the issuer's terms say what a holder receives and when."]
  },
  {
    slug: "qqqx", sym: "QQQx", name: "Nasdaq xStock", mint: "Xs8S1uUs1zvS2p7iwtsG3b6fkhpvmwz4GYU3gWAmWHZ", cat: "defi",
    titleOverride: "QQQx Nasdaq xStock Price, Index Tracking &amp; Pool Depth | AutoCat", h1Override: "QQQx Nasdaq xStock price, index tracking &amp; pool depth",
    appNameOverride: "AutoCat QQQx Nasdaq xStock Price & Pool Depth Scan", descOverride: "Live QQQx price against the index it tracks, the pool that sets it, and the mint, freeze and permanent-delegate rows RugCheck reports for this Nasdaq token.",
    blurb: "QQQx is a hundred companies in one token: an index you can hold in a Solana wallet, with nobody to blame for a bad quarter.",
    lede: "QQQx tracks the Nasdaq-100 as an xStock. This page reads the mint's live price, its deepest pool and RugCheck's report; the terminal scan opens with the same address for the wallet-level questions.",
    about: [
      "An index is not a company. There is no product, no earnings call, no chief executive to criticise, and no dividend decision of its own. QQQx gives a Solana wallet exposure to a basket of the largest non-financial names on Nasdaq, which means the thing you are actually tracking is a rulebook about which companies get included and at what weight.",
      "The tokenised wrapper adds the usual two questions. The first is tracking: an index token has to be rebalanced as the index is, and the gap between the index and the token is where the costs live. The second is venue: this market is open when the underlying one is closed, so its price during those hours is a forecast, not a quote."
    ],
    watch: [
      ["What is in the basket", "An index's behaviour is its constituents. A handful of names usually explain most of the move, whatever the label on the fund says."],
      ["Rebalance drift", "When the index changes weights, someone has to trade. That trade, and who pays for it, is the quiet cost of an index token."],
      ["Index versus futures", "Outside exchange hours the token price is a bet on where the index will open, not where it is. Read it as a forecast until the bell."],
      ["Issuer levers", "Mint, freeze and permanent delegate authority are all live here. The issuer can change supply and move tokens; that is the structure, not a rumour."]
    ],
    riskNote: "RugCheck flags the standard issuer stack on QQQx: mint authority, freeze authority and permanent delegate control, plus top-10 ownership around three quarters of supply. An index token's contract risk is not a memecoin rug; it is the far duller risk that the wrapper's terms, fees or redemption rules change and the token keeps trading as if nothing did.",
    q3: ["Is QQQx a share in any of the companies it tracks?", "No. It is a token tied to an index, not to a share register. There is no vote and no direct dividend right; what the token offers is the index's move, net of whatever the issuer's structure costs."]
  },
  {
    slug: "gldx", sym: "GLDx", name: "Gold xStock", mint: "Xsv9hRk1z5ystj9MhnA7Lq4vjSsLwzL2nxrwmwtD3re", cat: "defi",
    titleOverride: "GLDx Gold xStock Price, Bullion Custody &amp; Pool Depth | AutoCat", h1Override: "GLDx Gold xStock price, bullion custody &amp; pool depth",
    appNameOverride: "AutoCat GLDx Gold xStock Price & Pool Depth Scan", descOverride: "Live GLDx price, the 24h tape and the USDC pool behind it, with the bullion custody question and the top-10 ownership RugCheck reports for this gold mint.",
    blurb: "GLDx is gold with a contract address: no earnings, no dividend, and a price that answers to real yields rather than to a business.",
    lede: "GLDx is the xStock for gold. The page shows its live price, the pool that sets it and RugCheck's report for the mint, then links the terminal scan for the wallets on the other side.",
    about: [
      "Gold is the oldest thing on this site that does not produce anything. It has no cash flow to discount, so its price is not a valuation but an argument about real interest rates, currency debasement and fear. That makes it a clean example of what a token can and cannot tell you: the mint shows supply and holders, while the argument happens somewhere else entirely.",
      "The xStock version puts a piece of that argument on Solana and quotes it against USDC. So the price on this page has two moving parts, the metal and the dollar, and its pool depth decides how much either one costs you to act on. Bullion custody is the third part, and it lives off-chain with the issuer."
    ],
    watch: [
      ["Real yields first", "Gold tends to rise when the return on safe cash falls in real terms. If you cannot say what real yields are doing, the chart is just noise with a story attached."],
      ["Custody and audit", "A token claim on bullion depends on bars existing in a vault. Who holds them, who counts them, and how often, is the part no block explorer shows."],
      ["One wallet holds the bars", "RugCheck reports a single account with about seventy percent of supply and top-10 ownership above ninety percent. That is the custody structure, and it is also why the float can be thin."],
      ["The dollar leg", "GLDx quotes against USDC, so a flat metal price can still move the token. Separate the two before blaming gold for a red day."]
    ],
    riskNote: "RugCheck's report is blunt: mint authority live, freeze authority live, permanent delegate control, one holder near seventy percent, top-10 above ninety. On a gold claim those are operating facts rather than a countdown, but they mean the issuer can mint, freeze and move the token, and that the price you get depends on a pool the issuer is a large part of.",
    q3: ["Can GLDx be redeemed for physical gold?", "Redemption is an issuer process, not a chain call. The token tells you what the market will pay for the claim today; the issuer's terms tell you what, if anything, it will hand back."]
  },
  {
    slug: "mstrx", sym: "MSTRx", name: "MicroStrategy xStock", mint: "XsP7xzNPvEHS1m6qfanPUGjNmdnmsLKEoNAnHjdxxyZ", cat: "defi",
    titleOverride: "MSTRx MicroStrategy xStock Price, Bitcoin Exposure &amp; Risk | AutoCat", h1Override: "MSTRx MicroStrategy xStock price, Bitcoin exposure &amp; risk",
    appNameOverride: "AutoCat MSTRx MicroStrategy xStock Price & Risk Scan", descOverride: "Live MSTRx price and the 24h tape on Solana, with the custody and authority rows RugCheck reports and what the Bitcoin holdings behind the share mean for the pool.",
    blurb: "MSTRx is equity in a company whose main asset is bitcoin, quoted on Solana against SOL: leverage on leverage, with a ticker.",
    lede: "MSTRx is the xStock for MicroStrategy. This page reads its live price against SOL, the tape on its deepest pool and RugCheck's flags for the mint, then opens the terminal scan on the same address.",
    about: [
      "MicroStrategy stopped being a software company in the eyes of the market some time ago. What people buy is a treasury strategy: a company that issues debt and equity to accumulate bitcoin, so its share price becomes a geared claim on bitcoin with a corporate balance sheet in the middle. The premium or discount to the coins it holds is the number that matters, and it is set by sentiment, not by arithmetic.",
      "There is a second layer here. The deepest MSTRx pool pairs the token with SOL rather than USDC, so its dollar price is the product of two volatile prices. A day when both fall looks nothing like a day when one rises and the other falls, and the panel above shows only the result."
    ],
    watch: [
      ["Premium to the coins", "A treasury company can trade above or below the value of what it holds. Read that gap before reading the chart."],
      ["Debt and dilution", "The strategy is funded by issuing claims on the company. Every new convertible or share sale changes what an existing holder owns."],
      ["Two prices in one", "Quoted against SOL, MSTRx moves when bitcoin moves and when SOL moves. Decompose the pair before acting on a candle."],
      ["Top-10 ownership", "RugCheck puts the top ten near three quarters of supply with one account around a quarter. On an issuer token that is custody; it still sets the float."]
    ],
    riskNote: "RugCheck flags a live mint authority, a live freeze authority, permanent delegate control and heavy top-10 ownership. For a tokenised equity those rows are how the issuer runs the product. The risk specific to MSTRx sits off-chain: the treasury strategy, the debt behind it, and the premium the market is paying for both.",
    q3: ["Does MSTRx give me bitcoin?", "No. It gives you a token tied to a company that holds bitcoin. The exposure is to the company's balance sheet and to the premium the market puts on it, which can move in the opposite direction to the coin."]
  },
  {
    slug: "amznx", sym: "AMZNx", name: "Amazon xStock", mint: "Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg", cat: "defi",
    titleOverride: "AMZNx Amazon xStock Price, Custody &amp; Top-10 Ownership | AutoCat", h1Override: "AMZNx Amazon xStock price, custody &amp; top-10 ownership",
    appNameOverride: "AutoCat AMZNx Amazon xStock Price & Ownership Scan", descOverride: "Live AMZNx price, 24h tape and the depth of its deepest pool, with the custody, freeze authority and top-10 ownership rows RugCheck reports for this share token.",
    blurb: "AMZNx is Amazon as a token: a retail business that runs on thin margins and a cloud business that pays for everything else.",
    lede: "AMZNx is the xStock for Amazon. The page prints its live price, the depth of the pool behind it and RugCheck's report for the mint, with the terminal scan one tap away.",
    about: [
      "Amazon's story is a simple trick repeated at scale: sell goods at a margin thin enough to keep everyone else out, then use the volume to build a logistics network and a cloud business that earn the actual profit. The retail half is a machine for scale; the cloud half is where the money is made, and its capital spending now shapes the whole company's numbers.",
      "The tokenised share changes none of that. What it changes is when and where you can act on it. AMZNx trades against USDC on Solana outside New York hours, so its price in those hours is a crowd's guess at the next open. The pool depth above tells you how much conviction that crowd can actually express."
    ],
    watch: [
      ["Which half is earning", "Retail margin and cloud margin are different businesses. Read the split before you read the total."],
      ["Capital spending", "Cloud growth is bought with data centres. Rising spend with flat revenue is the pattern to notice early."],
      ["Issuer levers", "Mint and freeze authority are live, and permanent delegate control is enabled. The issuer can change supply and move tokens; the chain will not stop it."],
      ["Float against holders", "RugCheck reports a single account with the large majority of supply. That is custody, and it still means the tradable float is small next to the headline supply."]
    ],
    riskNote: "RugCheck's rows are the same issuer stack seen across this equity family: mint authority, freeze authority, permanent delegate control and heavy top-10 ownership. The token's contract risk is administrative rather than predatory, which is worth saying plainly and does not make the token safe to size blindly.",
    q3: ["Why does AMZNx trade when the stock market is shut?", "Because it is a separate market with its own pool. Anyone willing to quote can trade at three in the morning, and the price that results is a forecast of the next session rather than a quote from it."]
  },
  {
    slug: "metax", sym: "METAx", name: "Meta xStock", mint: "Xsa62P5mvPszXL1krVUnU5ar38bBSVcWAB6fmPCo5Zu", cat: "defi",
    titleOverride: "METAx Meta xStock Price, Custody &amp; LP Unlock Status | AutoCat", h1Override: "METAx Meta xStock price, custody &amp; LP unlock status",
    appNameOverride: "AutoCat METAx Meta xStock Price & LP Scan", descOverride: "Live METAx price, 24h tape and pool depth on Solana, with the LP-unlock and permanent-control rows RugCheck reports, and the terminal scan one tap away.",
    blurb: "METAx is Meta as a Solana token: an advertising auction with a capital-spending problem, priced around the clock.",
    lede: "METAx is the xStock for Meta. This page reads its price, its deepest pool and RugCheck's report, including the liquidity-lock flag that most equity tokens here carry.",
    about: [
      "Meta sells attention. Its revenue comes from auctioning ad slots across a family of apps that most of the world opens without thinking, and its costs are increasingly dominated by the infrastructure and headcount behind artificial intelligence. The share therefore tracks two things at once: how well the auction is clearing, and how much the company is spending to stay in the race.",
      "A tokenised version of that share inherits both, plus a venue question. METAx trades against USDC on Solana continuously, so its price on a Saturday belongs to whoever is quoting then. That price can be reasonable and still be nobody's opinion you should act on, which is why the pool depth above is printed next to it."
    ],
    watch: [
      ["Ad auction health", "Meta's revenue is a price-per-impression story. Watch whether advertisers are paying more for the same attention or the same for less."],
      ["Spending versus revenue", "Infrastructure commitments arrive before the revenue they are meant to earn. The gap is where the share gets punished."],
      ["Unlocked liquidity", "RugCheck reports a large share of LP unlocked, meaning the pool can be withdrawn. Read who holds that LP before sizing an exit."],
      ["One wallet, most of the supply", "Top-10 ownership is above ninety percent with one account near seventy. Custody explains it; it still leaves a thin float to trade against."]
    ],
    riskNote: "RugCheck flags a live mint authority and freeze authority, permanent delegate control, unlocked LP and heavy concentration. The unlocked liquidity is the row that deserves a second read: an equity token's pool can be pulled like any other pool, and the fact that the issuer is respectable does not change what happens to a price with no depth behind it.",
    q3: ["Does METAx reflect Meta's earnings report?", "The token's price will react to the report because traders react to it, but the token has no claim on the earnings. It is a market's opinion of a share price, traded on a different venue and a different clock."]
  },
  {
    slug: "msftx", sym: "MSFTx", name: "Microsoft xStock", mint: "XspzcW1PRtgf6Wj92HCiZdjzKCyFekVD8P5Ueh3dRMX", cat: "defi",
    titleOverride: "MSFTx Microsoft xStock Price, Custody &amp; Liquidity Flags | AutoCat", h1Override: "MSFTx Microsoft xStock price, custody &amp; liquidity flags",
    appNameOverride: "AutoCat MSFTx Microsoft xStock Price & Liquidity Scan", descOverride: "Live MSFTx price and the 24h tape in a thinner pool, with the custody, freeze and low-liquidity rows RugCheck reports before you size an order against it.",
    blurb: "MSFTx is Microsoft as a token: enterprise software, a cloud that sells compute, and a stake in the most talked-about AI lab.",
    lede: "MSFTx is the xStock for Microsoft. The page shows its live price, its deepest pool and RugCheck's flags for the mint, including the low-liquidity warning this row carries on the same report.",
    about: [
      "Microsoft's business is subscriptions and compute. Office and Windows bill by the seat, Azure bills by the hour, and both are sticky in the way enterprise software is sticky: switching costs are measured in years. The company's bet on artificial intelligence runs through that installed base, which is why a single partnership is discussed in every earnings call.",
      "Tokenised, the share becomes a 24-hour instrument on Solana quoted against USDC. It also becomes a thinner one: the pool behind MSFTx is shallower than the biggest equity rows here, and RugCheck prints a low-liquidity flag for it. That combination is worth understanding before treating a small trade as a small trade."
    ],
    watch: [
      ["Seat growth versus cloud growth", "Two different demand cycles share one income statement. Falling seat growth can be hidden by cloud for a while."],
      ["Low liquidity, real flag", "RugCheck calls the pool thin. Thin pools mean a market order pays more than the chart suggests."],
      ["Unlocked LP", "The report also flags a large amount of LP unlocked. Depth that can leave is not depth you can count on."],
      ["Issuer authority", "Mint, freeze and permanent delegate powers are live. Supply and transfers follow the issuer's policy, not a fixed contract."]
    ],
    riskNote: "RugCheck's report on MSFTx is the issuer stack plus two rows that are specific to this token: low liquidity and a large unlocked share of LP. Read those together. A respectable underlying, a thin pool and withdrawable liquidity is a combination that produces prices with no relationship to the share's real market.",
    q3: ["Why does MSFTx trade at a different price from Microsoft shares?", "Because it is a separate pool with its own depth and its own hours. The two prices converge only when arbitrage is possible, and arbitrage needs a redemption route and enough liquidity to use it."]
  },
  {
    slug: "mcdx", sym: "MCDx", name: "McDonald's xStock", mint: "XsqE9cRRpzxcGKDXj1BJ7Xmg4GRhZoyY1KpmGSxAWT2", cat: "defi",
    titleOverride: "MCDx McDonald's xStock Price, Custody &amp; Dividend Terms | AutoCat", h1Override: "MCDx McDonald's xStock price, custody &amp; dividend terms",
    appNameOverride: "AutoCat MCDx McDonald's xStock Price & Dividend Scan", descOverride: "Live MCDx price, the 24h tape and pool depth on Solana, with the custody and authority rows RugCheck reports and how the issuer handles the share's dividend.",
    blurb: "MCDx is McDonald's as a token: a franchise machine that earns royalties and rent, dressed up as a hamburger business.",
    lede: "MCDx is the xStock for McDonald's. This page reads the live price, the pool behind it and RugCheck's report for the mint, then opens the terminal scan with the same address.",
    about: [
      "McDonald's is not really in the restaurant business. It owns or leases the land, franchises the brand, and collects rent and a percentage of sales from operators who take the operating risk. That makes it a real-estate and royalty company with a menu attached: steadier than a retailer, slower than a technology stock, and unusually sensitive to the cost of borrowing.",
      "The token version keeps the royalty model and moves the trading to Solana, quoted against USDC. A defensive equity is an odd thing to trade at three in the morning, but that is exactly what a 24-hour pool allows, and the depth above is the only honest measure of whether the market is really there when the exchange is not."
    ],
    watch: [
      ["Royalties, not burgers", "Revenue comes from rent and a share of franchisee sales. Watch same-store sales because they set the royalty base."],
      ["Rates and the property book", "A company that owns real estate is a company with a cost of debt. Rate moves reach the share through that door."],
      ["Two single-holder flags", "RugCheck lists a single-holder warning and a single-holder danger on this report. One account explains most of the supply; read who it belongs to."],
      ["Top-10 at ninety-five", "Almost all of the supply sits in ten accounts. Custody or not, the float you can trade is a small fraction of the token."]
    ],
    riskNote: "RugCheck scores MCDx with the usual issuer stack, and adds a duplicated single-holder flag that is worth noticing rather than dismissing: it means the concentration is extreme even by this family's standards. Mint, freeze and permanent delegate powers are all live, so the token's supply and transfer rules remain an operational decision.",
    q3: ["Is McDonald's the biggest restaurant company by revenue?", "The token does not settle arguments about the company's ranking. What the page does is show how the market prices a claim on it, and what the contract behind that claim allows."]
  },
  {
    slug: "hoodx", sym: "HOODx", name: "Robinhood xStock", mint: "XsvNBAYkrDRNhA7wPHQfX3ZUXZyZLdnCQDfHZ56bzpg", cat: "defi",
    titleOverride: "HOODx Robinhood xStock Price, Custody &amp; 24h Turnover | AutoCat", h1Override: "HOODx Robinhood xStock price, custody &amp; 24h turnover",
    appNameOverride: "AutoCat HOODx Robinhood xStock Price & Turnover Scan", descOverride: "Live HOODx price, the 24h tape and the turnover of its deepest pool, with the LP-unlock and custody rows RugCheck reports for this brokerage share token.",
    blurb: "HOODx is Robinhood as a token: a brokerage whose revenue rises when retail traders are excited and falls when they are not.",
    lede: "HOODx is the xStock for Robinhood. This page reads its live price, the depth of its pool and RugCheck's flags, including unlocked liquidity, then hands the mint to the terminal scan.",
    about: [
      "Robinhood's income is a toll on its customers' activity. Order flow, subscriptions, crypto spreads and interest on customer cash all scale with how much people trade and how much cash sits on the platform. That makes it one of the most cyclical financial businesses on the market: wonderful in a mania, quiet in a range, and always one regulatory headline away from a repricing.",
      "The equity token inherits that cycle and adds a venue. HOODx quotes against USDC on Solana around the clock, which means the token can react to a weekend crypto move before the share's market exists. Whether that reaction is information or reflex is the question this page cannot answer, but the pool depth above says how much money is behind the answer."
    ],
    watch: [
      ["Retail activity", "Revenue tracks engagement. Falling volumes with rising accounts is the pattern that hurts brokers."],
      ["Crypto and interest mix", "Two revenue lines that behave very differently. Read the split, not just the total."],
      ["Unlocked LP", "RugCheck flags a large unlocked LP position. The pool can be withdrawn by whoever holds it, respectability notwithstanding."],
      ["High-ownership flags", "Top-10 ownership is above ninety percent with one wallet near seventy. That is custody, and it still bounds the float."]
    ],
    riskNote: "RugCheck's report on HOODx shows the issuer stack, unlocked LP and extreme concentration. The point of reading it is not to declare the token a rug; it is to notice that the market you are trading into can get much thinner than the screen suggests, and that the issuer retains the levers to change supply and move tokens.",
    q3: ["Does HOODx track Robinhood's customer accounts?", "No. It is a token tied to the share price. The account and revenue numbers are the company's disclosures; the token only carries the market's view of them."]
  },
  {
    slug: "spcx", sym: "SPCX", name: "SpaceX - Backpack Securities", mint: "SPCXxcqXj6e5dJDVNovHN8744zkbhM2bYudU45BimGb", cat: "defi",
    titleOverride: "SPCX SpaceX Token Price, Custody &amp; Daily Volume | AutoCat", h1Override: "SPCX SpaceX token price, custody &amp; daily volume",
    appNameOverride: "AutoCat SPCX SpaceX Token Price & Volume Scan", descOverride: "Live SPCX price, the busiest tape in this scan set and the pool depth behind it, with the custody and authority rows RugCheck reports for SpaceX's private-share token.",
    blurb: "SPCX is SpaceX exposure on Solana before any listing: a private valuation, a public pool, and an issuer that can still mint.",
    lede: "SPCX is the Backpack Securities token tied to SpaceX. This page reads its price, its unusually deep pool and RugCheck's report, then opens the terminal scan on the mint.",
    about: [
      "SpaceX has no public share price because it has no public shares. Everything the market thinks it is worth comes from private rounds, tender offers and secondary sales, each with its own terms and its own eligible buyers. A token like SPCX is an attempt to put a tradable mark on that valuation, which makes it interesting and dangerous in the same way: there is no exchange price to arbitrage against.",
      "Here the mark is set entirely inside these pools, against USDC, twenty-four hours a day. When the underlying company's valuation is repriced by a private round, the token can move before anyone publishes a number, or not move at all. The mint authority is live and held by an issuer key, so supply itself is a decision, not a constant."
    ],
    watch: [
      ["No reference price", "Nothing forces the token toward the company's last private valuation. Read the pool as a market's opinion, not as a NAV."],
      ["Issuer-held mint", "Mint authority is still enabled and the supply has been changed before. Ask what issue and redemption do to the float you hold."],
      ["Rights are contractual", "A tokenised private company gives you what the issuer's agreement says. Read that agreement before assuming equity."],
      ["Deep pool, thin float", "Liquidity here is the largest of this batch, but top-10 ownership is still around forty percent. Size against the float, not the volume"]
    ],
    riskNote: "RugCheck flags mint authority, freeze authority and permanent delegate control, and this is the rare case where the mint authority matters most: the issuer can create supply for a company whose valuation is renegotiated privately. The contract risks are administrative rather than predatory; the valuation risk is the one nobody can measure from a pool.",
    q3: ["Is SPCX the same as owning SpaceX shares?", "No. SpaceX shares are private and restricted. The token is a claim issued by a third party and governed by its terms, so the exposure is to the issuer's arrangement as much as to the company."]
  },
  {
    slug: "ttwo", sym: "TTWO", name: "Take-Two Interactive Software - Backpack Securities", mint: "TTWofwAge91oFhZs7kpQdyrVRkmevgM88xijGvQFbKo", cat: "defi",
    titleOverride: "TTWO Take-Two Token Price, Custody &amp; Pool Depth | AutoCat", h1Override: "TTWO Take-Two token price, custody &amp; pool depth",
    appNameOverride: "AutoCat TTWO Take-Two Token Price & Pool Scan", descOverride: "Live TTWO price, the 24h tape and a thin pool, with the LP-unlock and low-liquidity rows RugCheck reports before an order of yours moves the price.",
    blurb: "TTWO is Take-Two on Solana: a games publisher whose whole valuation is waiting on one release date.",
    lede: "TTWO is the Backpack Securities token for Take-Two Interactive. The page prints its live price, the depth of its pool and RugCheck's report, then carries the mint into the terminal scan.",
    about: [
      "Take-Two is a publisher with a portfolio of sports franchises and one enormous open question: when the next Grand Theft Auto arrives and how much it earns when it does. Games businesses are hit-driven, and a hit is not a subscription. Revenue can be flat for years and then jump in a quarter, which makes the share a bet on a calendar as much as on a company.",
      "The tokenised version adds two wrinkles visible on this page. The issuer has minted supply many times, so the token's history is a series of supply events rather than one fixed issuance, and the pool is thin enough that RugCheck prints a low-liquidity warning. A release-date rumour can therefore move the price further than it moves the share."
    ],
    watch: [
      ["The release calendar", "For a hit-driven publisher, the date is the thesis. Delays cost more than the market admits at first."],
      ["Supply events", "The mint has been used repeatedly. Read how new supply has been issued and who receives it."],
      ["Thin pool", "RugCheck calls the liquidity low and part of the LP unlocked. Small orders can move this price."],
      ["Rights, not shares", "The token is a claim on the issuer's arrangement. Voting and dividends sit with the underlying share, not the wallet."]
    ],
    riskNote: "RugCheck's rows are the issuer stack plus unlocked LP and low liquidity. For a stock token with a thin pool, the practical risk is slippage and a price that decouples from the share for days at a time, not a sudden drain; the contract still gives the issuer the power to mint, freeze and move tokens.",
    q3: ["Does TTWO react to game announcements?", "It can, and more sharply than the share, because the pool is thin. The token has no claim on a game's revenue, only on the market's reaction to the news."]
  },
  {
    slug: "usdv", sym: "USDv", name: "Solomon USDv", mint: "USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk", cat: "defi",
    titleOverride: "USDv Solomon Stablecoin Peg, Authority &amp; Pool Depth | AutoCat", h1Override: "USDv Solomon stablecoin peg, authority &amp; pool depth",
    appNameOverride: "AutoCat USDv Stablecoin Peg & Pool Scan", descOverride: "Live USDv price and its premium or discount to a dollar, the pool depth behind it, and the mint authority and holder rows RugCheck reports for Solomon's stablecoin.",
    blurb: "USDv is a dollar token from Solomon Labs: a stablecoin whose peg is a promise, and whose RugCheck page is unusually clean.",
    lede: "USDv is Solomon's dollar token, quoted against USDC on Solana. This page reads its price, its deepest pool and RugCheck's report, which returns no token-level hazards at all.",
    about: [
      "A stablecoin is the one token where the interesting question is not the contract. The contract can be immaculate and the peg can still break, because what holds a dollar token at a dollar is the reserve behind it and the willingness of someone to redeem at par. USDv trades against USDC in a deep pool, and the number to watch is not the chart but the gap between the two dollars.",
      "On-chain, this mint looks unusually tidy: no mint authority, no freeze authority, and a RugCheck report with no risks and no holder concentration rows to speak of. That is a statement about the token's code, not about the issuer's balance sheet, and confusing the two is the most common mistake people make with stablecoins."
    ],
    watch: [
      ["The peg, not the chart", "A dollar token's chart should be a flat line. Any real move is a statement about redemption, not about demand."],
      ["Reserves and who attests", "What backs the dollar lives off-chain. Read the attestations and who signs them."],
      ["The USDC leg", "USDv is quoted against USDC, so its price depends on two dollar tokens agreeing. A USDC wobble shows up here."],
      ["A clean score is not a rating", "RugCheck found no token hazards. It does not audit reserves, custody or the issuer's ability to redeem."]
    ],
    riskNote: "RugCheck returns no risks for USDv, which is rare in this cluster and worth stating precisely: no mint authority, no freeze authority, no concentration flags. None of that speaks to whether the reserves exist. A stablecoin's failure mode is redemption, and no contract scan can see a bank account.",
    q3: ["Is USDv the same as USDC?", "No. Both aim at a dollar, but they are different issuers with different reserves and different redemption routes. The pool on this page prices one against the other."]
  },
  {
    slug: "xhype", sym: "xHYPE", name: "Hylo Leveraged HYPE", mint: "7ga6rtE9qSb3wdEiDCpTu2kHqoGVfT52jD8ign1rYTvx", cat: "defi",
    blurb: "xHYPE is a leveraged claim on Hyperliquid's token, issued on Solana: the exposure is real, the underlying lives on another chain.",
    lede: "xHYPE is Hylo's leveraged HYPE token on Solana. The page shows its price against USDC, its pool and RugCheck's flags, then opens the terminal scan on the mint.",
    about: [
      "Hylo builds structured exposure on Solana: a stable leg and a leveraged leg, backed by a collateral pool that rebalances as prices move. xHYPE is the leveraged leg pointed at HYPE, the token of the Hyperliquid exchange, which trades on its own chain and not on Solana. So the thing you are exposed to and the thing you hold live in different places.",
      "Leveraged tokens have a mechanic that simple charts hide. Rebalancing keeps the target multiple intact, and that process can cost you in a choppy market even when the underlying ends the week where it started. The pool above quotes xHYPE in USDC, so its price is the market's estimate of that structure, not the price of HYPE itself."
    ],
    watch: [
      ["The multiple is maintained, not promised", "Leverage is reset as the pool rebalances. Volatility can erode the position while the underlying goes nowhere."],
      ["Two chains, one product", "The underlying trades on Hyperliquid and the wrapper on Solana. Bridging, oracle and settlement risk sit between them."],
      ["Mint authority is live", "Hylo mints and burns as the structure changes, so supply follows protocol flows rather than a fixed cap."],
      ["Unlocked LP", "The LP is not locked here. Read who provides the exit, and how quickly they could take it away."]
    ],
    riskNote: "RugCheck's report shows a live mint authority, a large unlocked LP position and mutable metadata. For a structured product the mint authority is expected, because supply follows deposits and withdrawals; the LP row is the one to think about, since a leveraged token's price is only as good as the pool willing to quote it.",
    q3: ["Does xHYPE track HYPE one for one?", "No. It targets a multiple of HYPE's move, and that multiple is maintained by rebalancing. Over time the compounding of those resets can differ materially from the underlying's return."]
  },
  {
    slug: "openai", sym: "OPENAI", name: "OpenAI PreStocks", mint: "PreweJYECqtQwBtpxHL171nL2K6umo692gTm7Q3rpgF", cat: "ai",
    titleOverride: "OPENAI Pre-IPO Price, Custody &amp; RugCheck Risk Score | AutoCat", h1Override: "OPENAI pre-IPO price, custody &amp; RugCheck risk score",
    appNameOverride: "AutoCat OPENAI Pre-IPO Price & Risk Scan", descOverride: "Live OPENAI price on Solana, the 24h tape and pool depth, with the pre-IPO custody claim and the concentration rows RugCheck reports for the PreStocks mint.",
    blurb: "OPENAI is a PreStocks token tied to the most watched private company in the world, priced by a pool instead of a round.",
    lede: "OPENAI here is the PreStocks token for OpenAI, not a share and not a claim on the lab's model weights. The page reads its price, pool and RugCheck report for the exact mint.",
    about: [
      "OpenAI has no public shares, so any price attached to it is a mark rather than a quote. PreStocks issues tokens tied to private companies and lets them trade, which creates something the private market has never had: a continuous, public, often wrong opinion about what those companies are worth. For a company at the centre of the artificial intelligence boom, that opinion moves on headlines rather than on audits.",
      "The ticker is the trap. Several tokens call themselves OPENAI, and only the mint identifies this one. The report below describes a Token-2022 contract with a transfer fee configuration, an issuer that can mint and freeze, and a holder base large enough that the top ten still own most of the supply."
    ],
    watch: [
      ["A mark, not a valuation", "Nothing anchors the token to OpenAI's last round. Treat the price as sentiment with a market attached."],
      ["Ticker collisions", "Any token can be named OPENAI. The address in the header is the only identity that counts."],
      ["Transfer fee configuration", "The mint carries a fee configuration. Check what a transfer actually costs before moving size through it."],
      ["Concentration", "RugCheck reports high holder concentration and a large single holder. The float is smaller than the holder count suggests."]
    ],
    riskNote: "RugCheck flags mint authority, freeze authority and permanent delegate control, plus a fee configuration and high concentration. For a token whose value rests on an off-chain valuation, the contract risks are the ones you can actually read: an issuer that can mint, freeze and charge on transfers, and a supply that is not distributed as widely as the holder count implies.",
    q3: ["Is this token equity in OpenAI?", "No. It is a third-party token tied to the company's valuation by the issuer's arrangement. Equity in a private company is a restricted security; a token that trades freely is something else."]
  },
  {
    slug: "anthropic", sym: "ANTHROPIC", name: "Anthropic PreStocks", mint: "Pren1FvFX6J3E4kXhJuCiAD5aDmGEb7qJRncwA8Lkhw", cat: "ai",
    titleOverride: "ANTHROPIC Pre-IPO Price, Custody &amp; Pool Depth | AutoCat", h1Override: "ANTHROPIC pre-IPO price, custody &amp; pool depth",
    appNameOverride: "AutoCat ANTHROPIC Pre-IPO Price & Pool Scan", descOverride: "Live ANTHROPIC price, the 24h tape and pool depth on Solana, with the custody question and the high-concentration row RugCheck reports for the PreStocks mint.",
    blurb: "ANTHROPIC is a PreStocks token for the AI lab, quoted in the deepest pool against another PreStocks token rather than a dollar.",
    lede: "ANTHROPIC is the PreStocks token for Anthropic. This page reads its price, the pool that sets it and RugCheck's report; note which token sits on the other side of that pool.",
    about: [
      "Anthropic is the other big private artificial intelligence lab, and like its rival it has no public share price, only rounds and secondary marks. A token gives that valuation a live price, with all the caveats that come with pricing something that has never been auctioned in public: the number is a crowd's estimate of a private negotiation it cannot see.",
      "The structural detail worth noticing here is the quote currency. The deepest ANTHROPIC pool is priced against ANT, another PreStocks token, not against USDC. That means the dollar price on this page is a cross rate between two private-company marks, and a move in one can look like a move in the other. It is a small window into how thin the plumbing under these tokens still is."
    ],
    watch: [
      ["Cross-quoted price", "Priced against ANT, not dollars. Decompose the pair before reading a move as news about Anthropic."],
      ["Two private marks at once", "Both sides of the pool are pre-IPO valuations. Neither is anchored to a public market."],
      ["Concentration", "RugCheck reports high holder concentration. A holder base near two hundred thousand accounts with most of the supply in a few wallets is a specific kind of thin."],
      ["Fee configuration", "The mint has a transfer fee configuration enabled. Read what a transfer costs and who collects it."]
    ],
    riskNote: "RugCheck's report shows the issuer stack and a fee configuration, with high holder concentration and no LP lock flag on this pool. The unusual risk is the pairing: a cross-quoted pool can gap when the other token moves, and there is no deep dollar market to absorb that.",
    q3: ["Why is ANTHROPIC priced in ANT?", "Because the deepest pool pairs the two PreStocks tokens. The token's dollar price is then a cross rate, and it can move for reasons that have nothing to do with Anthropic."]
  },
  {
    slug: "neuralink", sym: "NEURALINK", name: "Neuralink PreStocks", mint: "PrekqLJvJ3qVdXmBGDiexvwUTF4rLFDa6HWS4HJbw9S", cat: "ai",
    titleOverride: "NEURALINK Pre-IPO Price, Custody &amp; Liquidity Check | AutoCat", h1Override: "NEURALINK pre-IPO price, custody &amp; liquidity check",
    appNameOverride: "AutoCat NEURALINK Pre-IPO Price & Liquidity Scan", descOverride: "Live NEURALINK price and a thinner 24h tape, with the pool depth, the custody claim and the low-liquidity, LP-unlock rows RugCheck reports for this PreStocks mint.",
    blurb: "NEURALINK is a PreStocks token for a company that has not sold a product yet, priced by a pool that is thinner than its holder count suggests.",
    lede: "NEURALINK is the PreStocks token tied to Neuralink. The page prints its price, its deepest pool and RugCheck's report, including the low-liquidity and unlocked-LP rows.",
    about: [
      "Neuralink is a pre-revenue company working on brain-computer interfaces, which means its valuation is a probability estimate dressed as a number. Clinical milestones, regulatory decisions and one or two demonstration events carry the entire story, and none of them arrive on a schedule a market can price smoothly. A token tied to that valuation is therefore a bet on announcements.",
      "What the chain adds is a place to trade the bet between announcements. The pool here is modest and part of its liquidity is unlocked, so the price can move on small size and can move for reasons that are not about Neuralink at all. The holder count looks large until you notice how much of the supply the top accounts hold."
    ],
    watch: [
      ["Milestones, not earnings", "There is no revenue to read. Regulatory and clinical steps are the only fundamentals available."],
      ["Low liquidity flag", "RugCheck calls the pool thin. A market sell here pays for the privilege."],
      ["Unlocked LP", "Part of the liquidity can leave. Depth today is not depth tomorrow."],
      ["Issuer powers", "Mint, freeze and permanent delegate control are live, plus a transfer fee configuration on the mint."]
    ],
    riskNote: "RugCheck flags the issuer stack, a transfer fee configuration, low liquidity and unlocked LP. Read the last two together: a thin pool with withdrawable liquidity is the setup for a price that looks stable right up until it is not, on a token whose only real driver is news.",
    q3: ["Does NEURALINK give exposure to Neuralink's technology?", "It gives exposure to a market's view of the company, through an issuer's arrangement. The technology, the trials and the patents are not in the token."]
  },
  {
    slug: "higgsfield", sym: "HIGGSFIELD", name: "Higgsfield PreStocks", mint: "Pre2ce4UVGe12icCHmg8Q1DLg2pYoQ6688ewYB1dnFZ", cat: "ai",
    titleOverride: "HIGGSFIELD Pre-IPO Price, Custody &amp; Pool Depth | AutoCat", h1Override: "HIGGSFIELD pre-IPO price, custody &amp; pool depth",
    appNameOverride: "AutoCat HIGGSFIELD Pre-IPO Price & Pool Scan", descOverride: "Live HIGGSFIELD price and a thin 24h tape, with the pool depth, the custody claim and the low-liquidity rows RugCheck reports for this PreStocks mint.",
    blurb: "HIGGSFIELD is the newest PreStocks listing in this batch, and its supply is dominated by a single wallet.",
    lede: "HIGGSFIELD is the PreStocks token for Higgsfield. This page reads a mint whose pool was created in late November 2026, with all the thin-float caveats that implies.",
    about: [
      "Higgsfield is a generative video company, one of a set of artificial intelligence startups whose valuations have been made in private rounds over the last two years. The PreStocks token attached to it is very new: the pool behind this mint was created at the end of November 2026, so there is barely any price history to read and no long-run relationship to the company's valuation.",
      "New listings have a specific failure mode. The holder list is small enough to measure, the float is small enough to move, and one wallet holds about sixty percent of supply. That is not proof of anything except that the market for this token is still a handful of participants. What the price does in the next few months will be set by who else arrives."
    ],
    watch: [
      ["No price history", "With weeks of trading, there is no base rate. Any chart pattern is a guess about a sample of one."],
      ["One wallet, most of the supply", "RugCheck reports a single holder near sixty percent and top-10 near ninety. That account sets the float."],
      ["Low liquidity", "RugCheck flags the pool as thin, which for a new listing is the most predictable risk on the page."],
      ["Transfer fees", "A fee configuration is enabled on the mint. Know the cost of moving the token before you buy it."]
    ],
    riskNote: "RugCheck's report on HIGGSFIELD combines the issuer stack with low liquidity, a fee configuration and extreme concentration. On a two-week-old listing those rows are not administrative detail; they describe a market where a single seller can define the price and where the issuer can change the rules.",
    q3: ["Is HIGGSFIELD priced like a funding round?", "No. A funding round is a negotiated price among professional investors. The token is a public pool's guess, updated every block, on a company whose numbers are private."]
  },
  {
    slug: "gork", sym: "gork", name: "New XAI gork", mint: "38PgzpJYu2HkiYvV8qePFakB8tuobPdGm2FFEn7Dpump", cat: "ai",
    blurb: "gork is a memecoin that borrowed an AI company's name, kept a clean mint, and is still trading a year and a half later.",
    lede: "gork, or New XAI gork, is a Solana memecoin named after xAI's assistant. This page reads its price, tape and RugCheck report, and is careful about what the name does not mean.",
    about: [
      "The name is the product. gork borrows the sound of a well-known artificial intelligence assistant, and a memecoin that borrows a name is making a joke rather than a claim: there is no xAI equity here, no model, no revenue, and no relationship to the company whose trademark it echoes. The interesting part is what happened afterwards, because most name-jokes die inside a week.",
      "This one did not. The mint has no mint authority and no freeze authority, RugCheck returns a clean report, and the trading has continued since April 2025 on a single pump-swap pool. Clean contract plus a borrowed name plus a long tail is a useful combination to study: the technical risk is low, and the reason to hold it is a community that decided the joke was worth keeping."
    ],
    watch: [
      ["The name is not a claim", "No token called gork has anything to do with xAI. Read the mint, not the ticker."],
      ["Clean mint, thin tape", "Mint and freeze authority are revoked and RugCheck is clean, but daily volume is small. A clean contract does not make a liquid market."],
      ["One pool", "Nearly all the trading sits in a single pump-swap pool. Its depth is your exit."],
      ["Holder concentration", "Top-10 wallets hold over half the supply. On a memecoin that is the float."]
    ],
    riskNote: "RugCheck finds nothing to flag on gork, which is unusually good and easy to over-read. A clean score says the mint cannot be inflated and tokens cannot be frozen; it says nothing about whether anyone will buy yours, and the top-10 concentration means a few wallets can still define the price.",
    q3: ["Is gork affiliated with xAI?", "No. It is an independent memecoin that uses a similar name. There is no equity, no product and no agreement connecting the two, and the ticker is the only thing they share."]
  },
  {
    slug: "cyberleek", sym: "CYBERLEEK", name: "CyberLeek", mint: "ApZuxdpzMrbEYTGEzeY9afh5pj9d6qPRJCTgQYiipbKg", cat: "meme",
    blurb: "CYBERLEEK has fifty thousand holders and almost nothing for RugCheck to flag, which is rarer than it sounds on a memecoin.",
    lede: "CYBERLEEK is a Solana memecoin with an unusually wide holder base. This page reads its price, its single deep pool and RugCheck's report, which returns one warning and nothing else.",
    about: [
      "Most memecoins are a mint, a logo and a chart. CYBERLEEK is at least a distribution story: Jupiter counts around fifty thousand holders, and RugCheck's report returns a single warning about mutable metadata. There is no mint authority, no freeze authority, no LP lock flag and no concentration alarm, which on a token of this age and size is a genuinely unusual combination.",
      "That is where the facts stop being flattering in an obvious way. A token with tens of thousands of holders and a modest pool has a holder base far larger than its liquidity, so the average holder could not sell without moving the price. Wide ownership and shallow exits are not a contradiction; they are the normal shape of a memecoin that worked."
    ],
    watch: [
      ["Ownership is not depth", "Fifty thousand holders on a pool this size means most of them are small and the exit is narrow. Read the pool, not the holder count."],
      ["One pool", "Trading concentrates in a raydium pair. If that pool thins, there is no second market to fall back on."],
      ["Mutable metadata", "The only RugCheck warning is that the token's name and symbol can still be changed. Watch what the mint calls itself."],
      ["No product", "There is no website to check and no team to assess. Price is the only disclosure."]
    ],
    riskNote: "RugCheck's single warning is mutable metadata; the mint and freeze authorities are revoked. That makes CYBERLEEK one of the cleaner contracts in this group and still a memecoin: clean code has never stopped a token from falling ninety percent, and the pool depth is the only thing standing between a holder and a bad fill.",
    q3: ["Why does the report show one holder with twenty percent?", "RugCheck does not flag it separately, but the top wallet holds about a fifth of supply. That is common for a token distributed through a launch, and it still means one seller can move the price."]
  },
  {
    slug: "alon", sym: "ALON", name: "alon", mint: "8XtRWb4uAAJFMP4QQhoYYCWR6XXb7ybcCdiqPwz9s5WS", cat: "meme",
    blurb: "ALON has survived since 2024 on a launchpad that its developer has used more than a hundred times.",
    lede: "ALON is a Solana memecoin with a long and noisy issuance history. This page reads its price, its deepest pool and the RugCheck report, then opens the terminal scan on the mint.",
    about: [
      "Behind many launchpad tokens there is one person pressing the button again. ALON's on-chain history shows the same developer deploying well over a hundred mints and migrating dozens of pools, which is worth knowing before you read the name as a project: the identity here is a serial launcher, not a company.",
      "What is surprising is that this one lasted. The mint authorities are revoked, RugCheck returns no risks, the pool is deep enough to trade, and the token has been around since June 2024, through a cycle that killed most of its contemporaries. Longevity in this category is less a sign of quality than evidence that a community kept showing up."
    ],
    watch: [
      ["The developer's record", "A hundred-plus mints from one deployer is the most informative fact on this page. Read the history before the chart."],
      ["Survivorship", "Since 2024 is a long life for a memecoin. It says the community persisted, not that the token has a business."],
      ["One pool, one exit", "Trading sits in a single raydium pool. Its depth is your liquidity."],
      ["Top-10 ownership", "About a quarter of supply sits in ten wallets, with the largest near twelve percent."]
    ],
    riskNote: "RugCheck reports no risks: mint and freeze authority are revoked and no concentration row fires. The risk that remains is the ordinary one for a launchpad survivor, a price driven entirely by whether the community keeps trading, plus a developer with a very long history of launching new things.",
    q3: ["Is ALON connected to the person named Alon?", "The ticker and the social accounts suggest a reference, but the chain shows only a mint and a deployer. Identity claims in a memecoin are marketing until someone verifiable stands behind them."]
  },
  {
    slug: "solangeles", sym: "SOLANGELES", name: "SolAngeles", mint: "8wxkvAfEns76yBzu4MnbV7VnXWjg3iDPA9uwAQ6cpump", cat: "meme",
    blurb: "SOLANGELES is a pump.fun token that quotes in USDC rather than SOL, which changes what its chart actually measures.",
    lede: "SOLANGELES is a Token-2022 memecoin trading against USDC. This page reads its price, its single pool and RugCheck's report for the mint, then hands the address to the terminal scan.",
    about: [
      "Most launchpad tokens trade against SOL, because that is the pair the curve produces. SOLANGELES is quoted in USDC, a small structural difference with a real consequence: the token's price no longer inherits SOL's daily swing, so a trader can hold a view on the meme without also holding a view on Solana.",
      "The other thing worth reading is the holder count. Jupiter counts a few thousand holders while RugCheck's report counts several times that, a gap that usually means one index sees wallets the other excludes. Neither number is wrong; both describe a token whose float is spread across many small accounts and one pool, which is the shape of a memecoin that graduated rather than one that was distributed."
    ],
    watch: [
      ["Quoted in dollars", "A USDC pair removes SOL from the price but not the meme's volatility. It makes the chart purer, not safer."],
      ["Two holder counts", "Jupiter and RugCheck disagree by a factor of three. Read which wallets each one is counting before quoting a number."],
      ["One pool on pumpswap", "Depth lives in a single pair. Graduation does not create a second market."],
      ["Token-2022 details", "The mint is Token-2022. Check its extensions before assuming it behaves like an ordinary SPL token."]
    ],
    riskNote: "RugCheck reports no risks on SOLANGELES: mint and freeze authorities are revoked and nothing fires on concentration. The structural risks are the ordinary ones, a single pool, a memecoin's demand curve, and a Token-2022 contract whose extensions are worth reading even when the score is clean.",
    q3: ["What does graduating from pump.fun mean?", "It means the token filled its launch curve and moved off it onto a pumpswap pool. Graduation is a plumbing event, not an endorsement, and this one is quoted in USDC, so the price on the page is in dollars."]
  },
  {
    slug: "tokabu", sym: "Tokabu", name: "The Spirit of Gambling", mint: "H8xQ6poBjB9DTPMDTKWzWPrnxu4bDEhybxiouF8Ppump", cat: "meme",
    blurb: "Tokabu is a gambling-themed memecoin whose name promises a casino and whose contract promises nothing at all.",
    lede: "Tokabu, or The Spirit of Gambling, is a pump-swap memecoin. The page prints its price, the depth of its single pool and the RugCheck report for the mint, then carries the address into the AutoCat terminal scan.",
    about: [
      "Memecoins often borrow a vice rather than a company. Tokabu borrows gambling: the name, the imagery and the implied promise of a house edge that the token itself does not have. There is no casino in the contract, no revenue share and no mechanism that turns wagering into holder income, only a chart that behaves like the thing it is named after.",
      "The contract is clean by the standards of this group: mint and freeze authorities revoked, no RugCheck risks, a pool deep enough to trade in and a holder base in the low tens of thousands. What remains is the ordinary memecoin question, whether the community that finds the name funny keeps trading it after the joke has been told."
    ],
    watch: [
      ["A theme, not a business", "The name is the whole product. A gambling meme has no house edge to distribute."],
      ["Holder base versus volume", "Tens of thousands of holders and a modest daily tape. Most holders are small and the exit is narrow."],
      ["Single pool", "One pump-swap pair carries the trading. Read its depth as your exit."],
      ["Concentration", "About thirty percent of supply sits in ten wallets. That is the float that can move the price."]
    ],
    riskNote: "RugCheck returns no risks and both mint authorities are revoked, so the contract-level story is clean. The risks that remain are demand and liquidity: a themed memecoin trades on attention, and the pool is small enough that attention leaving is visible in the price immediately.",
    q3: ["Is Tokabu linked to any gambling platform?", "The name and branding point at gambling. The chain shows a mint and a pool, so any link to an operator would have to be documented off-chain by the people making the claim."]
  },
  {
    slug: "retire", sym: "retire", name: "The Last Play", mint: "zGh48JtNHVBb5evgoZLXwgPD2Qu4MhkWdJLGDAupump", cat: "meme",
    blurb: "retire has been trading since October 2024, which in memecoin years makes it a survivor rather than a launch.",
    lede: "retire, or The Last Play, is one of the older memecoins on this site. The page reads its price, its deepest pool and RugCheck's report, and links the terminal scan for the wallet view.",
    about: [
      "Memecoins are usually measured in weeks. retire launched in October 2024 and is still quoting two years later, which is the single most interesting fact about it. Whatever the original joke was, the token outlived the cycle that produced it, and that survival is a datapoint about the community rather than about the contract, which is unremarkable in the good way.",
      "The market around it has aged too. The pool is deep relative to the daily volume, which means the price moves slowly and a position can be entered or exited without much slippage; that is the opposite of the launch-day profile. Older memecoins tend to trade like small-cap stocks with no earnings, quiet most days and violent when something changes."
    ],
    watch: [
      ["Survival as the story", "Two years of trading is rare. It tells you the community persisted, not that the token does anything."],
      ["Quiet tape, real depth", "The pool is deeper than the daily volume. That combination means low slippage and slow price discovery."],
      ["Top-10 near a fifth", "RugCheck's holders show roughly twenty percent in ten wallets. Not extreme for this category, still the float."],
      ["No product", "There is nothing to research beyond the community. Price is the disclosure."]
    ],
    riskNote: "RugCheck reports no risks and the mint authorities are revoked, which is what a clean surviving memecoin should look like. The exposure is purely to sentiment, and a token that has lasted two years can still lose most of its value in a month if the community stops trading.",
    q3: ["Why do old memecoins matter?", "Because most of them do not survive. A token still trading after two years has a holder base that kept choosing it, which is the only asset a memecoin has."]
  },
  {
    slug: "gback", sym: "GBACK", name: "GIVEBACK", mint: "Fh7mLxtPAysdvHcMcJ37A3vc6WvBVh7JVDwxmwk6pump", cat: "meme",
    blurb: "GIVEBACK is a small memecoin with a big promise in its name and a very short holder list.",
    lede: "GBACK, or GIVEBACK, is a pump-swap memecoin. This page reads its price, its pool and RugCheck's report, and is explicit about which parts of the name the chain can verify.",
    about: [
      "The name is a claim: giveback. Tokens with names like this usually mean a share of fees or trading revenue is returned to holders, which is a promise made in a document and executed by a wallet, not by a contract. The chain can show you supply, holders and transfers; it cannot show you a distribution that never appears in a transaction.",
      "On the measurable side, GBACK is small. A few thousand holders, a pool deep enough to trade, and a clean RugCheck report with both mint authorities revoked. The token moved sharply on the day it was measured, which for a float this small is normal: with few holders, one buyer changes the chart."
    ],
    watch: [
      ["Promises need a wallet", "A giveback is only real when a transaction shows it. Ask who sends it and when."],
      ["Small float", "A few thousand holders means one determined buyer can move the price. Volatility here is a function of size."],
      ["One pool", "A pump-swap pair carries all the trading. Depth is the exit."],
      ["Clean contract", "Mint and freeze authorities are revoked and RugCheck is clean, so the contract is not the risk."]
    ],
    riskNote: "RugCheck's report is empty of risks and both authorities are off. The open questions are all off-chain: whether the giveback described in the branding actually happens, who decides it, and how a token with so few holders behaves when the first one leaves.",
    q3: ["Does GIVEBACK share revenue with holders?", "That is what the name implies. To check it, find the distribution transactions; a promise without transfers is marketing."]
  },
  {
    slug: "claw", sym: "CLAW", name: "clawpump.tech", mint: "739dnZEG4yaBWFsY8L8ZwrfhGG6dhtCSercW8Umspump", cat: "meme",
    blurb: "CLAW is the token of a launchpad, which makes it a bet on other people launching things.",
    lede: "CLAW belongs to clawpump.tech, a Solana launchpad. Below are its live market panel, the RugCheck flags on the mint and a one-tap terminal scan with the contract already filled in.",
    about: [
      "A launchpad's token is a derivative of the launchpad's traffic. Fees come from people creating and trading tokens, so demand for the platform token rises when the platform is busy and collapses when the launch cycle cools. That makes CLAW a leveraged bet on memecoin issuance rather than on any single memecoin, which is a different exposure from most of this cluster.",
      "The concentration on this page is what stands out. RugCheck puts the top ten wallets above seventy percent of supply, with the developer holding several percent, and the holder count is in the low thousands. A platform token with a small community and a large insider share behaves like a private company with a public quote: thin, reactive and easy to move."
    ],
    watch: [
      ["Launch traffic", "The product is other people's launches. Watch whether new tokens are being created, not just traded."],
      ["Insider share", "Top-10 above seventy percent and a developer balance on top of that. The float is a fraction of supply."],
      ["Single pool", "One pump-swap pair carries the market. Position size against it."],
      ["Fee capture", "Ask how platform fees reach the token. If they do not, the token is branding on the launchpad."]
    ],
    riskNote: "RugCheck returns a clean report and the mint authorities are revoked, so the contract is not the hazard here. The hazard is ownership and demand: three quarters of supply in ten wallets on a token whose revenue depends on a launch cycle that can end without warning.",
    q3: ["Does CLAW earn launchpad fees?", "Only if the platform routes fees to the token, which would show up in transactions and in the project's documentation. The contract alone does not create that flow."]
  },
  {
    slug: "ember", sym: "EMBER", name: "embercurve", mint: "5dvXTZ5qwgafnHtwu3Ls3QrWx1U4LQsFeCuJgkk4QEC6", cat: "meme",
    blurb: "EMBER trades against Meteora's own token, so its dollar price is a cross rate between a memecoin and a protocol.",
    lede: "EMBER, or embercurve, is a Meteora-quoted memecoin. This page reads its price, its deepest pool and RugCheck's report, and pays attention to the quote side of the pair.",
    about: [
      "Most pairs on Solana quote in SOL or USDC. EMBER's deepest market quotes it against MET, Meteora's token, which makes the dollar price a product of two things: what people will pay for the memecoin and what the market thinks of the venue it trades on. When MET moves, EMBER's chart moves without a single EMBER trade.",
      "The token itself is young, launched in September 2026, with a holder base near twenty thousand and a clean RugCheck report. It produced a very large one-day move when measured, which is what a small float does when attention arrives. The lesson the pair teaches is more durable than the move: always read the quote currency before reading a candle."
    ],
    watch: [
      ["Quote currency", "Priced in MET, not dollars. A move in Meteora's token changes this chart on its own."],
      ["Small float, violent days", "A few hundred thousand dollars of market value can double on a day of attention."],
      ["One pool", "Meteora carries the only deep market. Depth is the exit."],
      ["Clean contract", "Mint and freeze authorities are revoked and RugCheck returns no risks."]
    ],
    riskNote: "RugCheck reports no risks on EMBER and both mint authorities are revoked. The price risk is structural: a young token quoted against another volatile token, in a single pool, with a float small enough that a modest buy moves it.",
    q3: ["Why is EMBER priced in MET?", "Because the deepest pool pairs the two. The dollar price therefore depends on Meteora's token as well, which is why the pair can move when neither the meme nor its community changed."]
  },
  {
    slug: "swordcat", sym: "swordcat", name: "cat wif sword", mint: "5tCju6YNxHq5zrA6tGndr6F7TK42mpUFmeE31cSFpump", cat: "meme",
    blurb: "swordcat is a Token-2022 cat meme with a clean report and a pool that says the trading is still local.",
    lede: "swordcat, or cat wif sword, is a Token-2022 memecoin. This page reads its price, its pump-swap pool and RugCheck's report, then opens the terminal scan on the mint.",
    about: [
      "Cat memes are their own genre on Solana, and swordcat follows the form: a name built from the same grammar as the ones before it, a launchpad origin, and a community that arrives for the joke. What distinguishes it structurally is the token program. It is a Token-2022 mint, so it can carry extensions that a plain SPL token cannot, and the report below is where those would show up.",
      "The measurables describe a token in the middle of its life: ten thousand holders, a pool in the tens of thousands of dollars, a daily tape of a similar size, and a clean RugCheck report with both authorities revoked. Nothing here is a red flag and nothing here is large. It is a meme trading in its own lane."
    ],
    watch: [
      ["Token-2022 extensions", "The mint is Token-2022. Read the report for transfer fees or other extensions before assuming plain behaviour."],
      ["Depth equals your exit", "The pool and the daily volume are close in size. A large order is the market."],
      ["Holder count versus supply", "Ten thousand holders, most of them small. The average position could not exit without moving the price."],
      ["Clean authorities", "Neither authority is active, so nobody can print more supply or freeze a wallet."]
    ],
    riskNote: "RugCheck returns no risks for swordcat and both mint authorities are revoked. The exposure is the ordinary memecoin one: a themed token whose price depends on whether the community keeps trading, in a pool small enough that its largest holder is effectively the market.",
    q3: ["Is swordcat an official project token?", "There is no company behind the ticker that the chain can show. It is a community memecoin, so any official status would come from the people running its channels, not from the mint."]
  },
  {
    slug: "xeris", sym: "XERIS", name: "XerisCoin", mint: "9ezFthWrDUpSSeMdpLW6SDD9TJigHdc4AuQ5QN5bpump", cat: "meme",
    blurb: "XERIS has a website, a telegram and a single wallet holding half its supply.",
    lede: "XERIS, or XerisCoin, is a pump-swap token with an unusually concentrated holder list. The panel below measures its market; the RugCheck rows measure who actually owns it.",
    about: [
      "Most memecoins that survive past a week acquire some scaffolding: a site, a channel, a story about what the token is for. XERIS has that, with a domain and a telegram listed in the token's own metadata. What it also has, and what the report below makes impossible to miss, is one wallet holding about half of the supply while the rest is spread across a few thousand accounts.",
      "Half the supply in one wallet changes the arithmetic of the token. The price you see is set by a pool that the large holder can influence simply by moving, and the float that trades is the other half. That is not automatically a scam; it is a structure, and structures like this one have a habit of resolving in one direction when the holder decides to sell."
    ],
    watch: [
      ["One wallet, half the supply", "RugCheck flags single-holder ownership as a danger. Read that row before anything else on this page."],
      ["Thin float", "With half the supply parked, the tradable float is a fraction of what market value implies."],
      ["One pool", "The pump-swap pair is the only market. Depth is the exit."],
      ["Authorities revoked", "Mint and freeze are off, so supply cannot grow and tokens cannot be frozen. Concentration is the risk, not inflation."]
    ],
    riskNote: "RugCheck scores XERIS far worse than its memecoin peers for one reason: a single holder with about half of supply, plus high concentration overall. The contract itself is clean, with mint and freeze revoked. The risk is entirely about what one wallet chooses to do.",
    q3: ["What happens if the largest holder sells?", "The float is a fraction of supply, so a large sale would move the price far more than the position's size suggests. That is the practical meaning of concentration."]
  },
  {
    slug: "fred", sym: "FRED", name: "First Convicted RACCON", mint: "CNvitvFnSM5ed6K28RUNSaAjqqz5tX1rA5HgaBN9pump", cat: "meme",
    blurb: "FRED is the raccoon that became a court case and then a memecoin, with thirty thousand holders and a quiet tape.",
    lede: "FRED, or First Convicted RACCON, launched in October 2024 and is still trading. Its price, its raydium pool and RugCheck's rows for the mint are below.",
    about: [
      "The name comes from a story rather than a product: a raccoon, a legal case, and a corner of the internet that found the combination funny enough to fund a token. That origin is why FRED has a holder base in the tens of thousands, and it is also why there is nothing underneath the token except the memory of the joke.",
      "On-chain the token is unremarkable in the good way. Mint and freeze authorities are revoked, RugCheck returns no risks, and the pool is reasonably deep. The odd number is the tape: a holder base this large trading only a few thousand dollars a day, which means almost everyone who owns it is holding, and the price is being set by a very small number of trades."
    ],
    watch: [
      ["A story, not a product", "The raccoon is the whole thesis. There is no revenue and no roadmap that the chain can verify."],
      ["Large holders, thin tape", "Tens of thousands of holders and a few thousand dollars of daily volume. Price discovery is done by very few trades."],
      ["One wallet near half", "RugCheck's top holder carries over forty percent of supply. That is the number that sets the float."],
      ["Clean contract", "Authorities are revoked and the report is clean, so supply and transfers are fixed."]
    ],
    riskNote: "RugCheck returns no risks, and the mint and freeze authorities are revoked, which is the best a memecoin contract can look. The risk sits in the distribution: one wallet holds over forty percent of supply while daily trading is thin, so the price is a function of a handful of decisions.",
    q3: ["Is FRED connected to the real raccoon story?", "The token borrows the story. Connection to the animal or the case is a matter of the community's claim, not of the contract."]
  },
  {
    slug: "chud", sym: "Chud", name: "Chudjak", mint: "6yjNqPzTSanBWSa6dxVEgTjePXBrZ2FoHLDQwYwEsyM6", cat: "meme",
    blurb: "Chud is a 2024-vintage internet insult turned token, still quoting two summers later.",
    lede: "Chud, or Chudjak, is one of the older meme tokens on Solana. This page reads its price, its raydium pool and RugCheck's report, then opens the terminal scan.",
    about: [
      "Chud is a meme about a type of person, drawn badly and repeated until it meant something. Tokens like this have no founder story worth reading and no product to evaluate; what they have is a word that a subculture recognises instantly, which is a more durable form of branding than most startups manage.",
      "The market has thinned out with age. The holder count is in the thousands rather than the tens of thousands, the daily tape is small, and the pool is deep enough that trading does not move the price much. For a token from mid-2024 that is a normal outcome: the crowd moved on, a smaller group stayed, and the price now reflects whatever that group thinks."
    ],
    watch: [
      ["A word, not a company", "The meme is the asset. Nothing in the contract generates value."],
      ["Aged holder base", "Thousands of holders rather than tens of thousands. The community that remains is the market."],
      ["Quiet volume", "Daily trading is small relative to the pool, so price discovery is slow and thin."],
      ["Concentration", "The top ten wallets hold around a third of supply. Not extreme, still the float."]
    ],
    riskNote: "Nothing fires on RugCheck's report and neither authority remains active. What is left is the standard long-tail memecoin profile: a small holder base, a quiet tape and a price that is mostly a function of how many of those holders decide to sell.",
    q3: ["Why do old meme tokens keep trading?", "Because a small community keeps them alive. The volume is low, the holders are loyal, and the price mostly reflects the few trades that happen."]
  },
  {
    slug: "bullish", sym: "BULLISH", name: "Bullish Degen", mint: "C2omVhcvt3DDY77S2KZzawFJQeETZofgZ4eNWWkXpump", cat: "meme",
    blurb: "BULLISH is a degen meme with thirty thousand holders and a clean contract, which is the whole story.",
    lede: "BULLISH, or Bullish Degen, is a pump-swap memecoin. This page reads its price, its pool and RugCheck's report, then carries the mint into the terminal scan.",
    about: [
      "Some memecoins are built on a character, some on a word. BULLISH is built on an attitude: the permanent optimism of the degen, stated as a ticker. That is enough to gather thirty thousand holders on Solana, because the attitude is the entry ticket to the whole category and a token is the cheapest way to wear it.",
      "The contract matches the joke rather than working against it. Mint and freeze authorities are revoked, RugCheck returns no risks, and the pool has real depth relative to the daily volume. The weak point is the one every token in this genre has: thirty thousand holders on a small float means the average position is tiny and the price is still set by a few."
    ],
    watch: [
      ["Attitude as the product", "The ticker is the thesis. There is no mechanism behind it and nothing to audit."],
      ["Float versus holders", "A large holder count on a small market value means most positions are negligible. The price is set by the few who trade."],
      ["One pool", "All the trading sits in a single pump-swap pair. Its depth is the exit."],
      ["Clean authorities", "Mint and freeze are revoked, so the contract is not the risk."]
    ],
    riskNote: "RugCheck finds nothing to flag on BULLISH and both mint authorities are revoked. The risk is demand, not code: a sentiment token can lose most of its market value on a quiet week, and the pool is small enough that the exit is visible in the price.",
    q3: ["Is BULLISH tied to any product or platform?", "Not on-chain. The name expresses a trading attitude, and any product claim would come from the community rather than the mint."]
  },
  {
    slug: "uranus", sym: "URANUS", name: "Uranus", mint: "BFgdzMkTPdKKJeTipv2njtDEwhKxkgFueJQfJGt1jups", cat: "meme",
    blurb: "URANUS is a launchpad joke trading against USDC on Meteora, with a top ten that holds forty percent.",
    lede: "URANUS is a Solana memecoin quoted in USDC on Meteora. This page reads its price, its deepest pool and RugCheck's report for the mint.",
    about: [
      "The name is the joke that keeps giving, and the token has been trading since July 2025 on the back of it. What makes the market slightly unusual is the pair: a USDC quote on Meteora rather than the SOL pair most launchpad tokens keep. That removes Solana's daily move from the chart and leaves the meme's own demand as the only variable.",
      "The structure is ordinary for a mid-size memecoin. Twelve thousand holders, a pool in the tens of thousands, a daily tape in the same range, and a clean RugCheck report. The top ten wallets hold about forty percent, which is higher than the cleanest tokens here and lower than the concentrated ones; it is the number that decides how much price the float can absorb."
    ],
    watch: [
      ["USDC quote", "The price no longer tracks SOL, so a quiet day really is quiet. Compare it with the SOL-quoted peers before reading relative strength."],
      ["Top ten at forty percent", "A meaningful share of supply in a few wallets. Read who holds before sizing."],
      ["One Meteora pool", "Single market, single depth. That is your exit."],
      ["Clean contract", "Mint and freeze authorities are revoked and no RugCheck risks fire."]
    ],
    riskNote: "RugCheck reports no risks on URANUS and both mint authorities are revoked. The concentration is the only structural caveat: around forty percent in ten wallets, on a pool small enough that those wallets define the market when they move.",
    q3: ["Why does URANUS trade in USDC?", "Because that is the pair its pool uses. It makes the dollar price independent of SOL, but it does not make the token less volatile."]
  },
  {
    slug: "kitty", sym: "KITTY", name: "Hello Kitty", mint: "4N4DnNo3qpPks9aQCkcWkzoir8tnvT6diS4TnnZibonk", cat: "meme",
    blurb: "KITTY borrows the most recognisable cat brand in the world and has no connection to it whatsoever.",
    lede: "KITTY is a memecoin named Hello Kitty. This page reads its price, its raydium pool and RugCheck's report, and starts by separating the brand from the token.",
    about: [
      "Hello Kitty is one of the most valuable character brands on earth, owned by a Japanese company that has never issued a Solana token. The KITTY mint is an unofficial memecoin using the name, which is exactly the kind of confusion the contract address is there to prevent: anyone searching for the brand will find several tokens and only the mint tells them which one this is.",
      "That said, the token is a well-behaved meme by the numbers. A few thousand holders, a clean RugCheck report with both authorities revoked, a pool in the low six figures and a daily tape that is small but real. The name does the marketing; the market does the rest."
    ],
    watch: [
      ["Unofficial by default", "There is no Sanrio token. Any claim of official status would need the company behind it."],
      ["A name that invites copies", "Several tokens use this brand. The address in the header is the only identity."],
      ["Small holder base", "A few thousand holders means the price is set by a small group of decisions."],
      ["Clean contract", "Mint and freeze are revoked, so the contract cannot inflate or freeze."]
    ],
    riskNote: "RugCheck returns no risks for KITTY and both mint authorities are revoked. The risk is not the contract; it is the brand. A token using a famous name without a licence can be asked to stop using it, and nothing in the mint prevents that.",
    q3: ["Is this the official Hello Kitty token?", "No. Sanrio has not issued this token. It is an independent memecoin using the name, and the mint in the header is the only thing that identifies it."]
  },
  {
    slug: "pbtc", sym: "PBTC", name: "Purple Bitcoin", mint: "HfMbPyDdZH6QMaDDUokjYCkHxzjoGBMpgaUvpLWGbF5p", cat: "meme",
    blurb: "Purple Bitcoin is a bitcoin-themed token with a real community and no bitcoin in it.",
    lede: "PBTC, or Purple Bitcoin, has been trading since December 2024. The page shows the pair that prices it, the token's risk rows and a shortcut into the terminal scan.",
    about: [
      "Bitcoin-themed tokens are a genre of their own: tokens that borrow the aesthetics and the vocabulary of bitcoin without holding any. PBTC is one of the older ones, launched in December 2024, and it has the scaffolding a serious attempt usually builds, with a website, a telegram and a discord in its metadata.",
      "The contract is the cleanest kind: both mint authorities revoked, a RugCheck report with no risks, and a top ten that holds about a fifth of supply, which is lower than most of this cluster. The tape is active, with tens of thousands of dollars a day. What it is not is a claim on bitcoin, and the difference between a bitcoin-themed token and bitcoin is the entire investment case."
    ],
    watch: [
      ["No bitcoin inside", "The token holds no BTC and has no redemption route. It is a meme with a bitcoin costume."],
      ["Brand versus coin", "Purple Bitcoin is not Bitcoin. Read the mint before the logo."],
      ["Active tape, small pool", "Trading is real but the pool is modest. Watch your fill."],
      ["Distribution", "Top ten near twenty percent with no single dominant wallet. Cleaner than most memecoins here."]
    ],
    riskNote: "RugCheck returns no risks and the mint authorities are revoked, and the distribution is better than average for this group. None of that makes PBTC a bitcoin proxy: its price is a memecoin's price, and it can fall heavily while bitcoin rises.",
    q3: ["Does PBTC track bitcoin's price?", "No. It is a themed memecoin. Any correlation to bitcoin comes from sentiment, not from a mechanism that holds or redeems BTC."]
  },
  {
    slug: "fone", sym: "fone", name: "apeonfone", mint: "CTPoyCwkjMvoJwU4xvZZqoD8tiYk6yDchySiN5gGpump", cat: "meme",
    blurb: "fone is a Token-2022 ape meme with the widest holder spread in this batch and a site that explains the joke.",
    lede: "fone, or apeonfone, is a Token-2022 memecoin with a website in its metadata. This page reads its price, its pump-swap pool and RugCheck's report for the mint.",
    about: [
      "The ape is the oldest character in crypto memes, and fone is a late entry built on a phone. It launched in August 2026, which makes it young by the standards of this cluster, but it has already accumulated a holder base in the tens of thousands, spread across more accounts than most tokens this size manage.",
      "That distribution is the interesting part. RugCheck puts the top ten near thirty percent with the largest wallet around twelve, which is close to what a fair launch looks like in practice. The contract is clean, the authorities are revoked, and the pool is deep enough to trade without drama. The risk left is the usual one: a young meme whose audience has not yet been tested by a quiet month."
    ],
    watch: [
      ["Wide distribution, young token", "A fair-ish spread of holders is promising and says nothing about durability. Watch whether the base stays."],
      ["Token-2022 rules", "The mint is Token-2022. Read the report for extensions before moving size."],
      ["One pool", "All the trading sits in a single pair. Its depth is your exit."],
      ["Clean authorities", "Both authorities are off, which removes inflation and freezing from the list of things to worry about."]
    ],
    riskNote: "RugCheck returns no risks and both mint authorities are revoked, and the holder distribution is among the healthiest in this batch. The exposure is a new memecoin's demand curve: a wide base can leave as quickly as it arrived.",
    q3: ["Does fone have a product?", "It has a website and a theme. The chain shows a token and its holders, so anything beyond that is a claim to check on the project's own channels."]
  },
  {
    slug: "qst", sym: "QST", name: "QuStream", mint: "AUuCEHQ7sm2i5GmaHrpE961voWcTY8U6mgrkhcV7pump", cat: "meme",
    blurb: "QST is a product token from a launchpad origin, which puts a real company's name behind a memecoin-shaped chart.",
    lede: "QST, or QuStream, lists a website and an X account in its metadata. The page reads what the market pays for it and what RugCheck finds in the contract, then opens the terminal scan on the mint.",
    about: [
      "Most tokens on this site can be sorted into memes and financial instruments. QST sits awkwardly between: it came through a launchpad and trades like a meme, but the mint points at qustream.com and an X account, and the name suggests a data or streaming product. That makes it a token where the off-chain part matters, because the chart alone cannot tell you whether there is a company or only a plan.",
      "The measurable side is small and clean. A few thousand holders, a pool in the low six figures, daily volume around a third of the pool, and no RugCheck risks with both mint authorities revoked. A token this size with a product claim is worth the five minutes it takes to read the site, which is more than can be said for most of its neighbours."
    ],
    watch: [
      ["Read the product", "A product token's case is the product. If the site is a placeholder, the token is a meme with better branding."],
      ["Launchpad origin", "It launched like a memecoin and can behave like one, whatever the website says."],
      ["Small float", "A few thousand holders on a modest market value means one buyer moves the price."],
      ["Clean contract", "Authorities revoked and no RugCheck risks, so the contract is not the concern."]
    ],
    riskNote: "RugCheck reports no risks on QST and both mint authorities are revoked. The risk is the gap between the product claim and the trading behaviour: a small-cap token with a company story can still move on nothing, and the pool is thin enough for that to happen quickly.",
    q3: ["Is QST a utility or governance token?", "The mint carries no rights by itself. Any utility comes from the product the team operates, so read their documentation and check that the token actually appears in it."]
  }
];

module.exports = { WAVEA2, ADDED7: WAVEA2 };
