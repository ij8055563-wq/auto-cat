/* AutoCat — fifth batch: 50 more Solana tokens for the /scan/ cluster (151 → 201).

   Verification rule, same as batches 1-4: every mint below was taken from
   Jupiter's verified token list (lite-api.jup.ag/tokens/v2/tag?query=verified),
   then read back from DexScreener /latest/dex/tokens/<mint> (a live Solana pair
   whose base token is this exact mint) and RugCheck /v1/tokens/<mint>/report
   (a report whose tokenMeta mint is this exact address) on 2026-12-08. All 50
   returned at least one Solana pair and a RugCheck report; nothing here was
   typed from memory. The Token-2022 rows (ZCAT's 3% transfer fee, WINGS'
   mutable metadata authority, AgenC and JOB and TripleT and MANIFEST) were read
   from the mint's own extensions in that report.

   The batch is shaped around what this cluster did not yet cover: the older
   liquid-staking receipts, the DePIN and casino and betting tokens, the
   wrapped-Bitcoin row, the launchpad memecoins that actually kept a holder
   base, and six AI-named tokens. Where a token's identity cannot be settled
   from the chain, the copy says so and reads the mint instead of guessing at
   a team. */
"use strict";

const ADDED5 = [
  {
    slug: "stsol", sym: "stSOL", name: "Lido Staked SOL", mint: "7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj", cat: "defi",
    blurb: "stSOL is Lido's staked-SOL receipt: a token whose price should track a growing exchange rate rather than a story.",
    lede: "stSOL is the staked-SOL receipt Lido issues on Solana. This page reads the live price, tape and pool depth for its mint and prints RugCheck's report for the same address, with the terminal scan one tap away.",
    about: [
      "A staked-SOL receipt turns a locked position into something that can move. The SOL is delegated, the receipt is liquid, and the receipt's price is meant to sit at or slightly above the redemption rate, drifting up as staking rewards accrue. Lido's stSOL is one of the oldest versions of that idea on Solana, and one of the easiest to read badly.",
      "What that means here is that the price column is not the interesting number; the gap between price and redemption rate is. When stSOL trades under its exchange rate the discount measures how crowded the exit is. When it trades above, the premium measures what people will pay to skip an unstaking queue. Neither number lives in the token contract. Both live in the pool this page reads."
    ],
    watch: [
      ["Discount to the exchange rate", "A staking receipt is worth its redemption rate. Price sitting above or below that rate is the first thing to read, not the last."],
      ["Who holds the stake", "The receipt is a claim on someone's delegation. Read who chooses the validator set and who runs the redemption process."],
      ["Pool depth against supply", "The deepest pool is the exit. Thin depth does not make a discount a bargain; it explains why the discount exists."],
      ["Mint authority", "RugCheck reports it. On a staking receipt it usually stays enabled by design, because supply grows with deposits and shrinks with redemptions. The question is who can use it."]
    ],
    riskNote: "The contract rows on stSOL are structural: a staking receipt keeps a mint authority because its supply follows deposits and redemptions. The risk that matters is issuer and redemption risk — who honours the receipt, at what rate, and how quickly — and no token scan can see it.",
    q3: ["Is stSOL the same as SOL?", "No. It is a receipt for staked SOL, priced off a redemption rate rather than one-for-one, and it carries staking and issuer exposure that holding SOL does not."]
  },
  {
    slug: "jsol", sym: "JSOL", name: "JPOOL Solana Token", mint: "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn", cat: "defi",
    blurb: "JSOL is JPool's staked-SOL receipt: a small pool's claim on SOL, trading in pools far thinner than the stake behind it.",
    lede: "JSOL is the staked-SOL token issued by JPool. The page reads its market panel, its RugCheck report and its pool depth, then hands off to the terminal scan for the wallet-level questions the public feeds cannot answer.",
    about: [
      "JPool gathers SOL from many holders, delegates it to a validator set it selects, and issues JSOL in return. The receipt gains value in SOL terms as rewards land, so its dollar price follows SOL while its SOL price should creep upward. That is the whole design, and it is a design shared by a dozen tokens on Solana.",
      "The difference between them is where the stake sits and how liquid the receipt is. A smaller staking pool's receipt trades in pools that are much thinner than the SOL it represents, so the market price can drift away from its redemption rate for reasons that have nothing to do with the stake itself."
    ],
    watch: [
      ["Price against redemption rate", "Every staking receipt has a second price — its value in SOL. Compare the two before reading the dollar chart."],
      ["Validator selection and commission", "The pool decides who earns the stake. Commission taken by the operator comes out of your yield before it reaches the token."],
      ["Depth in the trading pool", "A receipt worth tens of millions can trade in a pool worth tens of thousands. Size your exit before you size your entry."],
      ["Top holders", "A few accounts usually hold most of a staking receipt, because the large depositors are the issuers and their partners. That is normal, and it is also the concentration to understand."]
    ],
    riskNote: "RugCheck's report on JSOL reads like most staking receipts: an enabled mint authority, a large share of supply in a handful of accounts, and LP that may not be locked. Those are structure rather than scandal — the useful question is which accounts hold it, and whether they are custody wallets belonging to the issuer.",
    q3: ["Does JSOL pay staking rewards automatically?", "In a sense: the receipt's redemption rate rises as the pool's stake earns, so you hold a token that is worth more SOL over time. Nothing is claimed and nothing is distributed as a separate payment, and the market price is a separate thing that can sit at a discount."]
  },
  {
    slug: "lst", sym: "LST", name: "Liquid Staking Token", mint: "LSTxxxnJzKDFSLr4dUkPcmCf5VyryEqzPLz5j4bpxFp", cat: "defi",
    blurb: "LST is a staking receipt that took the category name as its ticker — the plainest label on this list and the easiest to confuse.",
    lede: "LST is a staked-SOL receipt that trades under the literal name of its category. This page reads its live market panel and RugCheck report for the exact mint, because with a name like this the mint is the only identity that counts.",
    about: [
      "Search for 'LST' and you get the concept, not a project: liquid staking tokens are the category, and a dozen Solana issuers make them. The token on this page chose the abbreviation as its ticker, which makes it a useful example of why this site always prints the contract address in the header.",
      "Mechanically it behaves like every other staking receipt: it is issued against delegated SOL, it accrues value in SOL terms, and its market price can diverge from its redemption rate whenever the exit is crowded. The report below prints the supply, the holder concentration and whatever RugCheck flags for this specific mint."
    ],
    watch: [
      ["The mint, not the name", "Anyone can issue a token called LST. The address in the header is the one this page reads and the one the terminal opens with."],
      ["Holder concentration", "A receipt held by a few accounts can move sharply when one of them rebalances, whatever the stake behind it is worth."],
      ["LP lock state", "Unlocked LP means the pool can be withdrawn by whoever holds it. RugCheck flags the condition; who holds the key is the question it cannot answer."],
      ["Redemption route", "Know how the receipt is turned back into SOL before you need to. An exit that depends on one operator's queue is a different asset from one that does not."]
    ],
    riskNote: "The report flags an enabled mint authority and a single holder with a large share of supply. Both are ordinary for a receipt token and both are still worth reading, because the same two fields are how a staking token quietly turns into a mintable one.",
    q3: ["Is 'Liquid Staking Token' one company's token?", "The phrase describes a category; the ticker is one mint. Read the address, because a search for LST will return several different assets that share the same three letters."]
  },
  {
    slug: "vsol", sym: "vSOL", name: "The Vault", mint: "vSoLxydx6akxyMD9XEcPvGYNGq6Nn66oqVb3UkGkei7", cat: "defi",
    blurb: "vSOL is a SOL-denominated vault receipt: the token is a claim on staked SOL, and its price is a claim on how easy the exit is.",
    lede: "vSOL is the receipt of a SOL staking vault that trades under the name The Vault. The page reads its price, tape, pool depth and RugCheck flags for the exact mint and links the terminal scan with the address already filled in.",
    about: [
      "A vault receipt works like a staking receipt with an extra layer of framing: SOL goes in, a token comes out, and the token is redeemable for the SOL plus whatever the vault earned. The name 'The Vault' is doing marketing work; the mechanics are the ones every liquid staking token on Solana uses.",
      "For a reader the two numbers that matter are the same two as everywhere else in this group: the gap between the traded price and the redemption rate, and the depth of the pool that sets that price. A vault can be perfectly honest and still trade at a discount for a month if its pool is thin."
    ],
    watch: [
      ["Redemption rate versus price", "The vault's accounting and the market's opinion are two different numbers. The page shows the second; the issuer publishes the first."],
      ["Vault operator", "A vault is a promise held by whoever runs it. Read the operator's terms and the keys behind the withdrawal path."],
      ["Top-10 ownership", "RugCheck flags high top-10 ownership here. On a receipt that usually means large depositors, and it still means a few wallets decide the float."],
      ["Unlocked LP", "Liquidity that is not locked can leave. That is the difference between a pool with depth and a pool that had depth."]
    ],
    riskNote: "The report flags an enabled mint authority, high top-10 ownership and LP that is not locked. None of those is unusual for a staking receipt; together they describe a token whose float is small, whose issuer can mint, and whose pool can be pulled. Read them as three separate questions rather than one verdict.",
    q3: ["Why does vSOL trade close to SOL's price?", "Because it is a claim on SOL held in a staking vault. The small gap between the two is the vault's accrued rewards minus the market's discount for however easy an exit is today."]
  },
  {
    slug: "bmt", sym: "BMT", name: "Bubblemaps", mint: "FQgtfugBdpFN7PZ6NdPrZpVLDBrPGxXesi4gVu3vErhY", cat: "defi",
    blurb: "BMT is Bubblemaps' token — the paid half of a wallet-cluster job that AutoCat's whale map also does for free.",
    lede: "BMT is the token of Bubblemaps, the tool that draws wallets as bubbles so funding links become visible. This page reads the token's market data and risk report; the comparison page puts the two cluster maps side by side.",
    about: [
      "Bubblemaps made its name by drawing the transfer graph: wallets that were funded from the same source appear as connected bubbles, which is how most bundle and insider stories get told. The product is a research surface, and the token is the way the company funds it.",
      "That makes BMT a bet on a tool rather than on a chain: its demand comes from people paying for deeper analysis, not from any protocol revenue the mint can enforce. AutoCat's whale cluster map covers part of the same ground for nothing, which is worth knowing before treating the token as a toll on the category."
    ],
    watch: [
      ["What the token unlocks", "A research token's value depends on what the paid tier holds back. Read the product's pricing before the chart."],
      ["Competition from free tools", "Cluster maps exist in several free forms. A paid tier has to show something the free ones do not, and that gap is the whole business."],
      ["Holder concentration", "RugCheck flags high top-10 ownership and an enabled mint authority. Both matter more on a small-cap tool token than on a large one."],
      ["Pool depth", "At this size the pool, not the market cap, is what sets the price you get."]
    ],
    riskNote: "The report flags a live mint authority, high top-10 ownership and LP that is not locked. On a tools token the practical risk is demand, not a rug: a product token with a thin float can fall 60% on no news at all, and RugCheck will never mention that.",
    q3: ["Does BMT give access to Bubblemaps?", "The token is the project's, and what it buys inside the product is set by the company, not by the mint. The chain shows supply and holders; the pricing page shows the rest."]
  },
  {
    slug: "borg", sym: "BORG", name: "SwissBorg Token", mint: "3dQTr7ror2QPKQ3GbBCokJUmjErGg8kTJzdnYjNfvi3Z", cat: "defi",
    blurb: "BORG is SwissBorg's app token: a fee-rebate and tier token whose value depends on a company you cannot audit from the chain.",
    lede: "BORG is the token of SwissBorg, a centralised crypto wealth app. This page reads the token's price, tape, pool and RugCheck report; the parts of the product it pays for live off-chain.",
    about: [
      "Centralised platforms issue tokens for a simple reason: it turns customers into holders and holders into marketers. BORG's stated job is to sit inside the app's tier system, where holding it changes what the platform charges you and what it pays you.",
      "That design makes the token's fundamentals a company policy rather than a contract. The app can change the tiers, the rewards or the eligibility whenever it likes, and the chain will show none of it. Read the pool for what the market thinks today, and the platform's own terms for what the token is actually supposed to do."
    ],
    watch: [
      ["Platform policy, not token code", "Everything the token does happens inside one company's app. Its terms are the real documentation."],
      ["Custody", "A token on a centralised platform is also a question about who holds the assets behind the platform."],
      ["Liquidity on-chain", "The pool here is the only public exit. Its depth is what a holder can actually sell into."],
      ["Regulatory exposure", "A yield-and-rebate token in Europe sits close to rules that keep changing. That is a risk the chart will not show you."]
    ],
    riskNote: "RugCheck flags an enabled mint authority, high holder concentration and mutable metadata. All three are ordinary for a platform token and none of them describes the real exposure, which is that the claim lives inside one company's books.",
    q3: ["Is BORG a claim on SwissBorg's assets?", "No. It is a utility token for the platform's tiers and rebates. Treat platform solvency as a separate risk from token price: the company can change what the token does without the chain noticing."]
  },
  {
    slug: "scs", sym: "SCS", name: "Solcasino Token", mint: "SCSuPPNUSypLBsV4darsrYNg4ANPgaGhKhsA3GmMyjz", cat: "defi",
    blurb: "SCS is the token of a Solana-rail casino: a gambling utility token whose holders are, by design, also its customers.",
    lede: "SCS is the token of Solcasino, an on-chain casino. The page reads its market panel and RugCheck report for the exact mint, and points at the terminal scan for the wallet-level reads a casino token usually needs.",
    about: [
      "A casino token is a loyalty scheme with a price. Players hold it for rebates, bonuses or a share of the house's take, and the operator gets a holder base that is also a customer list. Whether any of that is a claim on revenue depends entirely on what the operator published, not on what the mint contains.",
      "The on-chain part is refreshingly simple: a fixed supply, a pool, and a holder table. The house edge is not on-chain, the licence is not on-chain, and the promise to share revenue is only as good as the operator's word. Read those two halves separately."
    ],
    watch: [
      ["What the token actually pays", "Rebates and revenue shares are operator policy. Find the written terms before treating either as income."],
      ["Licence and jurisdiction", "An on-chain casino still needs a place to be legal. Where it is licensed decides what recourse a player has."],
      ["Holder concentration", "RugCheck flags high top-10 ownership and a single large holder. On a casino token those are usually treasury and operations wallets — usually."],
      ["Pool depth", "At a few million in cap the pool is the market. Read it before you plan an exit."]
    ],
    riskNote: "The report's flags are the ordinary ones: top-10 concentration, a single holder with a large share, and a pool that is small against the supply. The risk that is not printed anywhere is counterparty: a casino token is a promise from a business that can stop honouring it.",
    q3: ["What backs SCS?", "The operator's revenue and its willingness to share it. That is a business promise rather than a right written into the mint, so read the casino's terms before treating the token as a claim on anything."]
  },
  {
    slug: "umbra", sym: "UMBRA", name: "Umbra", mint: "PRVT6TB7uss3FrUd2D9xs2zqDBsa3GbMJMwCQsgmeta", cat: "defi",
    blurb: "UMBRA is the token of Solana's shielded-transfer protocol — the part of the chain a scanner honestly cannot see into.",
    lede: "UMBRA is the token of Umbra, a privacy protocol on Solana that hides amounts and recipients inside shielded transfers. This page reads the token's public market data and says plainly where its own data stops.",
    about: [
      "Umbra's product is a shielded pool: deposits and withdrawals are public, what happens in between is not. That is a legitimate use of a public chain and also the reason a scanner has to be honest about its limits — there is no public feed that can total a shielded balance.",
      "The token is a separate question from the protocol. What it governs or entitles the holder to is set by the project; what this page can show is the supply, the holders, the pool and RugCheck's flags. The privacy set around the token can also mean the holder table is less informative than usual, because the same people who use the product know how to move without leaving a trail."
    ],
    watch: [
      ["What the token governs", "Privacy protocols usually put fee switches or treasury control behind governance. Read what the mint's holders can actually decide."],
      ["Regulatory attention", "Shielded transfers draw scrutiny from exchanges and regulators. That attention lands on the token even when the protocol is used legitimately."],
      ["Public data is partial by design", "Holder counts and volumes on a privacy token describe the visible surface only. Do not read them as the whole picture."],
      ["Liquidity", "The pool here is the only public price. Privacy users who want to exit quietly are not necessarily in it."]
    ],
    riskNote: "RugCheck flags a live mint authority, high top-10 ownership and unlocked LP — the same list a hundred small tokens carry. The exposure that is specific to UMBRA is policy: a privacy protocol's biggest risk is usually a regulatory or exchange decision, not a deployer's wallet.",
    q3: ["Can AutoCat see inside Umbra's shielded pool?", "No, and no public feed can. Amounts and recipients inside a shielded transfer are hidden by design — that is the product — which is why a scan of this token stops at the public pool and the holder table."]
  },
  {
    slug: "gp", sym: "GP", name: "Graphite", mint: "31k88G5Mq7ptbRDf3AM13HAq6wRQHXHikR8hik7wPygk", cat: "defi",
    blurb: "GP is Graphite's token: a DeFi tag, a clean contract report, and a project the chain can describe but not vouch for.",
    lede: "GP is the token that trades under the name Graphite. This page reads the mint's live market data and RugCheck report, and stays careful about the difference between what the chain can prove and what a project claims.",
    about: [
      "Most of the tokens on this site have a product you can name. GP's on-chain footprint is easier to verify than its story: a supply, a holder table, a pool that turns over steadily, and a RugCheck report with no authority flags at all. That last part is a low bar, not an endorsement.",
      "The honest way to read a token like this is bottom-up. Start with the pool, because that is where your exit lives. Then the holders, because a handful of wallets decide the float. Then the contract, because an enabled mint is a dilution switch and a clean one is not. A project's product claims come after all three."
    ],
    watch: [
      ["Clean contract is not a clean project", "No mint or freeze authority means the token cannot be printed or frozen. It says nothing about the team, the treasury or the roadmap."],
      ["Pool depth against cap", "The two numbers rarely line up on a token this size, and the pool is the one that prices your exit."],
      ["Trading pattern", "Steady volume with a flat price can be market making, and market making is not demand."],
      ["Who holds the float", "RugCheck's holder table is the fastest way to see whether the supply is distributed or parked."]
    ],
    riskNote: "RugCheck's report on GP is quiet: only mutable metadata is flagged, with no mint or freeze authority. That removes two specific hazards and leaves the ordinary ones — thin liquidity, concentration and demand that may not exist.",
    q3: ["Is a token with no RugCheck flags safe?", "No. A clean report means the contract cannot print supply or freeze your balance. It says nothing about the team, the treasury, the unlock schedule or whether the product exists."]
  },
  {
    slug: "cred", sym: "CRED", name: "Credible Finance", mint: "CREDBHvVqREBCAxMihzr8D1nepHMr2gmQoZWpmgGmeta", cat: "defi",
    blurb: "CRED is Credible Finance's token: the deepest pool in this batch, attached to a name that promises credit the chain cannot show.",
    lede: "CRED is the token of Credible Finance. The page reads its market panel and RugCheck report for the exact mint, and separates what a credit token can prove on-chain from what it simply promises.",
    about: [
      "Credit is the one corner of DeFi where the interesting part is off-chain by construction. A lending or receivables protocol can put its pool, its token and its repayments on a chain; the borrower's ability to pay stays in the real world. That gap is the whole risk of the category and no scanner can close it.",
      "What the chain does show for CRED is unusually orderly: a pool with real depth, a holder base in the thousands, and flags that point at issuer-style custody rather than a deployer cashing out. Read that as a starting point. The loans behind the token are the part you have to take on the project's word."
    ],
    watch: [
      ["Counterparty, not contract", "Credit tokens depend on repayment. RugCheck sees the mint; it cannot see who owes what to whom."],
      ["Where the yield comes from", "If the token pays, the money has a source. Find it and ask what happens when it stops."],
      ["Custody flags", "A live mint authority on a credit token is usually the issuer's treasury function. Double-check that the wallets holding the float belong to the issuer and not to a market maker."],
      ["Depth", "This is the deepest pool in the batch, which means the exit works — and also that size can move it."]
    ],
    riskNote: "RugCheck flags a live mint authority, top-10 concentration and a single large holder. On a credit token those can all be treasury operations. The risk they do not describe is the one that matters: whether the lending book performs.",
    q3: ["What is the main risk on a credit token like CRED?", "Counterparty risk. Lending depends on someone repaying, and the chain shows the supply and the pool, not the loans behind them."]
  },
  {
    slug: "payai", sym: "PAYAI", name: "PayAI", mint: "PAYmo6moDF3Ro3X6bU2jwe2UdBnBhv8YjLgL1j4DxGu", cat: "defi",
    blurb: "PAYAI is a payments token from the agent wave: machines paying machines, settled in tokens nobody prices twice.",
    lede: "PAYAI is the token of PayAI, a payments project aimed at the agent economy. The page reads the mint's market data and risk report, and keeps the payments pitch at arm's length until it shows up in the tape.",
    about: [
      "The agent-payments thesis is easy to state and hard to verify: an API that is paid per call needs a unit of value that is cheap to move and programmable. A token fits that description, and so does a stablecoin, and so does a credit card. Which one wins is not a token question.",
      "What is a token question is the float. PAYAI's supply, holders and pool are all visible, and they describe a small, actively traded asset with a holder base in the thousands. If agent payments ever arrive in volume here, they will show up as buys that are not round trips. Until then, read the tape for what it is."
    ],
    watch: [
      ["Usage versus speculation", "Payments volume should look like many small buys. Speculation looks like few large round trips. The tape tells them apart."],
      ["Stablecoin competition", "If the product needs a unit of account, a stablecoin already does that job without price risk."],
      ["Token utility", "A payments token that is not the payment unit is a governance token with a payments story."],
      ["Float", "Small caps with thin pools move on single orders; the panel above is your liquidation estimate."]
    ],
    riskNote: "The report flags an enabled mint authority and holder concentration, both normal at this size. The category-specific risk is narrative: an AI-payments token can trade for a year on a pitch, and its price falls when the pitch does, not when the product does.",
    q3: ["Is PAYAI a stablecoin?", "No. It trades at a market price and can fall. A payments token is only a unit of account when the issuer guarantees one, and nothing here says it does."]
  },
  {
    slug: "natix", sym: "NATIX", name: "NATIX Network", mint: "FRySi8LPkuByB7VPSCCggxpewFUeeJiwEGRKKuhwpKcX", cat: "defi",
    blurb: "NATIX is a DePIN token for a camera network: drivers collect road data, the token pays them, and demand depends on someone buying it.",
    lede: "NATIX is the token of NATIX Network, a DePIN project that pays for street-level camera data collected by drivers. This page reads its price, tape, pool and RugCheck report for the exact mint.",
    about: [
      "DePIN tokens are employment contracts written as emissions: contributors give the network something physical — here, dashcam footage and road data — and the network pays in a token that is worth whatever the market says when it lands. That makes the contributor the first seller and the buyer of the data the only real source of demand.",
      "NATIX's design is a map built by its users, sold to whoever needs current street imagery. The chain shows the supply and the float; it does not show how many contributors open the app on a Tuesday or who buys the output. Both of those are the actual business, and both are off-chain."
    ],
    watch: [
      ["Emissions", "A token that pays contributors has a supply schedule. If issuance outpaces demand, the price does the accounting."],
      ["The buyer side", "Data networks live or die on customers. A map nobody buys is a subsidy programme."],
      ["Contributor count", "More contributors than buyers is an inflated float waiting to be sold."],
      ["Concentration", "RugCheck flags high holder concentration here. On a DePIN token that usually means the treasury and early partners hold the float."]
    ],
    riskNote: "The report's flags are concentration and mutable metadata; neither is exotic. The category risk is different: DePIN tokens pay people in their own supply, so the token competes with itself as a reward and with every other network for the same contributors.",
    q3: ["What creates demand for NATIX?", "Someone paying for the data the network collects. If that side is thin, the only buyer is speculation, and the panel above is the honest read on how much of that there is today."]
  },
  {
    slug: "wings", sym: "WINGS", name: "Wingbits", mint: "WingsAYbfs4qnEgcw8jpSvetqp8XHM3GkKvow54WLcd", cat: "defi",
    blurb: "WINGS is Wingbits' DePIN token for crowd-sourced flight tracking — hardware in, tokens out, and an emissions schedule that matters more than the chart.",
    lede: "WINGS is the token of Wingbits, a DePIN network that pays for aircraft tracking data collected by small ground stations. The page reads its market panel and RugCheck report for the exact mint.",
    about: [
      "Wingbits crowdsources the radio receivers that pick up aircraft transponders, then sells the aggregated feed to people who want live flight data. The token is how the network pays the people who host a receiver in their window, and how it tries to keep them from leaving.",
      "That model makes the token's float unusual: suppliers are paid in it, so there is constant sell pressure proportional to how many stations are online. Reading the token means reading the network's growth against its emissions, and the market panel above is the only free view of the demand side."
    ],
    watch: [
      ["Emissions against growth", "If station count grows faster than data sales, the supply of sellers outgrows the supply of buyers."],
      ["Token-2022 metadata authority", "WINGS is a Token-2022 mint with a live metadata update authority. The name and image can be changed by that key — a small detail that matters for impersonation."],
      ["Hardware dependency", "DePIN supply depends on physical devices staying online. That is a slower, stickier curve than speculation and it cuts both ways."],
      ["Thin pools", "At this cap the pool sets the price. A single seller can move it."]
    ],
    riskNote: "RugCheck flags only mutable metadata for WINGS, which leaves the contract cleaner than most. The risk sits in the model: a token that pays for hardware has to keep paying, and the paying is dilution unless the data sells.",
    q3: ["Does WINGS have a transfer fee?", "Not on this mint — the Token-2022 extensions show no transfer-fee configuration. What it does carry is a live metadata authority, so the name and logo can be updated by whoever holds that key."]
  },
  {
    slug: "io", sym: "IO", name: "IO", mint: "BZLbGTNCSFfoth2GYDtwr7e4imWzpR5jqcUuGEwr646K", cat: "defi",
    blurb: "IO is io.net's token: GPU capacity from a distributed network, paid in a token that competes with every other compute story.",
    lede: "IO is the token of io.net, a distributed GPU cloud built from machines that are not in a data centre. This page reads its price, tape, pool and RugCheck report, and hands off to the terminal scan for the wallet-level reads.",
    about: [
      "io.net's pitch is that GPU capacity is wasted everywhere — idle rigs, small operators, consumer cards — and a network that aggregates it can undercut the clouds for the workloads that tolerate a patchier machine. It is one of the few AI-adjacent tokens whose product is physical: someone rents a GPU.",
      "That makes IO a compute-market token, and the market it competes in is priced in dollars per hour rather than in narrative. The chain shows 86,000 holders, a modest float and a report that flags concentration. What it cannot show is utilisation, which is the number that decides whether the network earns anything."
    ],
    watch: [
      ["Utilisation, not registrations", "A network can list millions of GPUs and rent out very few. Only one of those numbers is revenue."],
      ["Concentration", "RugCheck flags a single large holder and high concentration. On a network token that is usually the treasury, which can still be sold."],
      ["Compute competition", "Cloud prices fall, and network tokens compete with cash-priced capacity that does not carry token risk."],
      ["Float and unlocks", "Team and investor allocations on a token like this are the schedule to find before sizing anything."]
    ],
    riskNote: "The report flags a single-owner concentration, high holder concentration and mutable metadata, with no mint authority. The contract is the least interesting risk here; the interesting one is whether a rental market for distributed GPUs is profitable at all.",
    q3: ["Is IO a share in io.net?", "No. It is a utility token for the network. Any link between the company's revenue and the token's price runs through the project's policy, not through an enforceable claim on earnings."]
  },
  {
    slug: "xbtc", sym: "xBTC", name: "OKX Wrapped BTC", mint: "CtzPWv73Sn1dMGVU3ZtLv9yWSyUAanBni19YWDaznnkn", cat: "defi",
    blurb: "xBTC is OKX's wrapped Bitcoin on Solana: the asset is BTC, the risk is the custodian and the bridge, and both stay off-chain.",
    lede: "xBTC is Bitcoin wrapped by OKX and issued on Solana. This page reads the token's price, pool depth, tape and RugCheck report, which is a report about a wrapper rather than about Bitcoin.",
    about: [
      "Wrapped Bitcoin exists so that a chain without native BTC can still trade it. Someone holds the Bitcoin, someone issues a token that claims to be redeemable one-for-one, and the token trades at BTC's price minus whatever discount the market applies to the claim.",
      "That discount is the whole story. When it is a few basis points the wrapper is trusted; when it widens, the market is saying something about the custodian, the redemption queue or the issuer's disclosures. The contract can be immaculate and the wrapper can still fail, because the failure would happen in a vault you cannot see."
    ],
    watch: [
      ["The peg, not the price", "xBTC should track BTC. A widening gap is the market re-pricing the custodian, and it is the first thing to check."],
      ["Who holds the Bitcoin", "Custody, attestations and redemption terms are the real documentation for a wrapped asset."],
      ["Freeze authority", "This mint keeps both a mint and a freeze authority, which is normal for a custodian-issued wrapper and also means balances can be frozen by the issuer."],
      ["Bridge history", "Wrapped BTC has been the target of several large exploits on other chains. Read who runs this bridge before sizing a position."]
    ],
    riskNote: "RugCheck flags a live mint and freeze authority, and both are structural for a custodian wrapper: the issuer must mint on deposit, burn on redemption, and can freeze a balance. The risk those flags represent is issuer risk, and it is not visible from Solana.",
    q3: ["Is xBTC the same as Bitcoin?", "It is a claim on Bitcoin held by the issuer. If that custody or redemption fails, the token fails while the Bitcoin ledger is unaffected — which is exactly why the peg and the issuer's attestations matter more than the chart."]
  },
  {
    slug: "lbtc", sym: "LBTC", name: "Lombard Staked BTC", mint: "LBTCgU4b3wsFKsPwBn1rRZDx5DoFutM6RPiEt1TPDsY", cat: "defi",
    blurb: "LBTC is Lombard's staked-BTC receipt: Bitcoin yield through a staking layer, wrapped again onto Solana.",
    lede: "LBTC is the Lombard liquid-staking Bitcoin token issued on Solana. The page reads its price, tape, pool and RugCheck report for the exact mint — a report about the wrapper, not about the Bitcoin behind it.",
    about: [
      "Bitcoin does not have native staking, so 'staked BTC' means the Bitcoin was handed to a protocol that uses it to secure something else and pays a yield for the privilege. Lombard's version wraps that position in a token that can then be bridged to Solana and traded here.",
      "That stacks three risks into one ticker: a yield strategy that can be slashed, an issuer that holds the Bitcoin, and a bridge that moves the claim between chains. RugCheck can only read the last of the three, which is why the report below is the least informative part of this page for once."
    ],
    watch: [
      ["Slashing", "Yield from staking security is paid for with the risk of losing principal. Read what the underlying strategy secures."],
      ["Two hops of custody", "The Bitcoin is held by an issuer, and the claim was bridged. Both hop operators have to work."],
      ["Peg to BTC", "This token should track BTC. A discount is the market pricing the stack, and it usually moves before the news does."],
      ["Wrapper authorities", "A mint and freeze authority are enabled here. Normal for an issuer-issued asset, and still a switch that can act on your balance."]
    ],
    riskNote: "The report shows an enabled mint and freeze authority, which is expected for a custodial receipt, plus concentration in a few wallets. The failure modes that matter — slashing, a custodian problem, a bridge exploit — happen off this chain entirely.",
    q3: ["Where does LBTC's yield come from?", "From a Bitcoin staking arrangement run by the issuer, where the Bitcoin secures another network and earns for doing so. That kind of yield is paid for with slashing risk, and none of it is visible in the Solana mint this page reads."]
  },
  {
    slug: "bc", sym: "BC", name: "BCGame Coin", mint: "BCNT4t3rv5Hva8RnUtJUJLnxzeFAabcYp8CghC1SmWin", cat: "defi",
    blurb: "BC is BC.Game's casino token: large by market cap and thin by pool, two numbers that rarely move together.",
    lede: "BC is the token of BC.Game, an online casino that runs on crypto rails. This page reads its market panel and RugCheck report — and the gap between its market cap and its pool is the first thing to notice.",
    about: [
      "Casino tokens in this market usually come in two shapes: a loyalty point that buys perks inside the house, or a share of the house's take dressed as a token. BC.Game's is the first kind by most public descriptions, held by players who want the perks and by speculators who want the float.",
      "The unusual thing about BC is the ratio. A market cap in the hundreds of millions sitting on a pool worth a couple of million is a price set by very little trading. It is not a fraud signal on its own — plenty of large tokens trade thin — but it does mean the chart is a poor guide to what size you can move."
    ],
    watch: [
      ["Cap versus pool", "Market cap is supply times last price. Liquidity is what is actually quoted. When the gap is this wide, only one of them survives a real seller."],
      ["Casino counterparty", "The operator can change the perks, the payout policy or the jurisdiction it serves."],
      ["Top-10 ownership", "RugCheck flags high ownership concentration and a single large holder, which on a casino token is usually operations."],
      ["Volume quality", "Casino tokens attract wash volume. Compare buys to holders, not to itself."]
    ],
    riskNote: "The report lists top-10 concentration, a single large holder, low liquidity against the supply, and mutable metadata. None of it is a smoking gun; together it describes a token whose price is thin, whose operator holds the float, and whose real risk is the business behind it.",
    q3: ["Why is BC's market cap so much larger than its pool?", "Because market cap multiplies supply by the last traded price, while the pool holds only what is quoted for sale right now. A thin pool under a large cap is the setup for a violent move in either direction."]
  },
  {
    slug: "riv", sym: "RIV", name: "RIV Coin", mint: "2bpT3ksMdwdZ6DuHyq3FDUr7HDwvZ5DRZoT1fUPALJaH", cat: "defi",
    blurb: "RIV is a DeFi-tagged token whose pool turns over more in a day than it holds — read the tape before the chart.",
    lede: "RIV is the token that trades under the name RIV Coin and the DeFi tag. This page reads its market panel and RugCheck report, and treats the volume figure as something to question rather than celebrate.",
    about: [
      "A pool that trades several times its own depth in 24 hours can mean two very different things. Either there is real two-way interest from many wallets, or a small number of wallets are passing the same tokens back and forth to create a chart. Both look identical in an aggregate volume number.",
      "What separates them is the holder count, the wallet graph and whether the buys and sells are roughly balanced at the same sizes. RugCheck's holder table and the tape above give you the first read; the terminal's cluster map is how you check the second."
    ],
    watch: [
      ["Volume against holders", "High volume with a small holder base is the shape of wash trading."],
      ["Symmetric tape", "Real markets see uneven buys and sells at different sizes. Round-tripping tends to be suspiciously even."],
      ["Depth", "The pool is a few hundred thousand dollars. That is the size of the exit, not the size of the cap."],
      ["Clean contract", "RugCheck raises nothing here, which means the contract cannot print or freeze — and nothing more."]
    ],
    riskNote: "RugCheck's report on RIV is clean, with no authority flags. The risk this page can only hint at is volume quality: a clean mint on a thin pool is exactly the setup a wash-trading campaign needs.",
    q3: ["Does high volume mean real demand?", "Not on its own. Volume is buys plus sells, and round-trip trading inflates both. Compare it with the number of holders and the depth of the pool before reading it as interest."]
  },
  {
    slug: "1win", sym: "1WIN", name: "1win Token", mint: "FjPKUGnF5zBpdEv18gT8FJCtxh3MKrFkoeYekgYr1win", cat: "defi",
    blurb: "1WIN is the token of a betting brand: a bookmaker's revenue, a token with no claim on it, and a holder base that is also the customer list.",
    lede: "1WIN is the token attached to a sportsbook brand that accepts crypto. This page reads the mint's market data and RugCheck report, and keeps the brand's business separate from what the token can prove.",
    about: [
      "Betting brands issue tokens for loyalty, not for capital. Holders get perks, the operator gets a marketing channel, and the relationship is governed by the operator's terms rather than by anything in the mint. That is a legitimate design and a very different asset class from a DeFi token.",
      "The on-chain part is thin and readable: supply, holders in the thousands, a pool under a million, and a RugCheck report that flags concentration. The bookmaker's actual business — margins, licences, payouts — sits off-chain and is not something a scan can audit."
    ],
    watch: [
      ["Licence and jurisdiction", "Where the operator can legally take bets decides whether the brand's promises mean anything to you."],
      ["Token utility", "Perks and rebates are policy. Read the terms rather than the chart."],
      ["Concentration", "RugCheck flags top-10 ownership and a single large holder. On a brand token those are usually corporate wallets."],
      ["Volume quality", "A betting brand's token can be traded by its own customers for promotions, which makes volume hard to read."]
    ],
    riskNote: "The flags here are top-10 concentration, a single large holder, high ownership and mutable metadata. The category risk sits outside them: gambling regulation moves, and a token attached to a brand inherits whatever happens to that brand.",
    q3: ["Is 1WIN licensed where I live?", "That depends on the operator and your jurisdiction, and no token scan can answer it. What the scan does show is the supply, the holders and the pool for this exact mint."]
  },
  {
    slug: "omfg", sym: "OMFG", name: "Omnipair", mint: "omfgRBnxHsNJh6YeGbGAmWenNkenzsXyBXm3WDhmeta", cat: "defi",
    blurb: "OMFG is Omnipair's token: an AMM name with a small pool and a ticker whose search results are useless.",
    lede: "OMFG is the token of Omnipair, an automated market maker on Solana. The page reads its market panel and RugCheck report for the exact mint — which matters more than usual when the ticker is an exclamation.",
    about: [
      "Automated market makers earn a slice of every swap in their pools, and their tokens usually do one of two things: govern the fee switch, or pay liquidity providers in emissions. Both are policies rather than guarantees, and on a small venue the policy is the whole product.",
      "OMFG's on-chain footprint is small but legible: a handful of pools, a supply in the hundreds of millions, and a RugCheck report with no authority flags and a live metadata pointer. The question a reader should carry into the terminal is whether the venue's fees are real, because that is the only thing that would eventually bid for the token."
    ],
    watch: [
      ["Fee revenue", "An AMM token is worth the fees its venue earns, if the token has a claim on them. Check which."],
      ["LP emissions", "If the token pays its own liquidity providers, the supply is the incentive budget and it runs out."],
      ["Thin pools", "At this size a single LP can be most of the market, and can leave."],
      ["Name collisions", "Searching an exclamation mark returns everything. Use the mint."]
    ],
    riskNote: "The contract is clean: no mint or freeze authority, only a metadata pointer. That is the strongest contract-level reading on this list and says nothing about whether the venue earns enough to matter.",
    q3: ["What does an AMM token like OMFG do?", "It usually governs or shares in the fees of a liquidity venue. Whether it does either is a project decision; the chain only shows who holds it and how deep it trades."]
  },
  {
    slug: "fight", sym: "FIGHT", name: "Fight", mint: "8f62NyJGo7He5uWeveTA2JJQf4xzf8aqxkmzxRQ3mxfU", cat: "meme",
    blurb: "FIGHT is a political-patriotic memecoin: the image is the product, the news cycle is the catalyst, and the supply is concentrated.",
    lede: "FIGHT is a memecoin built on a political moment rather than a product. This page reads its live price, tape, pool depth and RugCheck report for the exact mint, with the terminal scan one tap away.",
    about: [
      "The strongest memecoins are the ones whose image can be recognised with no explanation. FIGHT attached itself to a news event that millions of people watched in real time, and that is the entire reason anyone bought the first tokens. There is no team revenue, no protocol and no yield — only a flag and a ticker.",
      "What that produces on-chain is a token with a real holder base, a real pool and a price that moves when the story moves. The chart above is therefore a chart of attention rather than a chart of value, and the honest questions are how concentrated the supply is and how much of the float a single seller could absorb."
    ],
    watch: [
      ["Attention decay", "A news-cycle token has no earnings to re-rate. When the cycle moves on, the bid does not come back on its own."],
      ["Supply concentration", "RugCheck flags high top-10 ownership and a live mint authority. Both decide how much of the float is one decision away from the market."],
      ["Thin pool against cap", "A market cap in the hundreds of millions on a pool under a million means the chart is not a liquidation estimate."],
      ["Copycat mints", "Political names get cloned constantly. The address in this page's header is the one that is read here."]
    ],
    riskNote: "RugCheck flags an enabled mint authority, high top-10 ownership and a large single holder. On a political memecoin those are the whole risk surface: the image belongs to everybody, so the supply distribution is the only thing that makes one version of it different from another.",
    q3: ["Why does FIGHT move with political news?", "Because attention is its only input. There is no cash flow to reprice, so the market re-prices the story itself, and the tape above shows how fast that happens."]
  },
  {
    slug: "gohome", sym: "GOHOME", name: "GOHOME", mint: "2Wu1g2ft7qZHfTpfzP3wLdfPeV1is4EwQ3CXBfRYAciD", cat: "meme",
    blurb: "GOHOME is one of the largest memecoins on this list by market cap and one of the thinnest by pool — the gap is the story.",
    lede: "GOHOME is a memecoin whose market cap dwarfs the pool it trades in. The page reads both numbers from free public feeds and prints RugCheck's report for the exact mint.",
    about: [
      "GOHOME's joke is the two-word refusal at the end of a bad argument, which is exactly the kind of phrase a memecoin can carry. The holder base arrived for that, and stayed for a price that kept being repriced upward on very little volume.",
      "This is the clearest example on the whole cluster of why market cap and liquidity have to be read together. Supply multiplied by the last price produces a number in the hundreds of millions; the pool it rests on is worth a fraction of a percent of that. Only one of those numbers tells you what happens when a large holder sells."
    ],
    watch: [
      ["Cap versus pool", "A cap is an estimate. A pool is a promise you can actually test with an order."],
      ["Top-10 ownership", "RugCheck flags a single large holder and high concentration. On a token this thin, one wallet is the market."],
      ["Volume quality", "Low reported volume with a high cap usually means the price is being marked rather than discovered."],
      ["The joke's half-life", "A slogan token has no product cycle to bring people back. Narratives fade on their own schedule."]
    ],
    riskNote: "RugCheck flags concentration and a single large holder, with no mint authority. The missing authority removes the printing risk; it does not touch the liquidity risk, which on this token is the only one that matters.",
    q3: ["How can a token be worth hundreds of millions with under a million in liquidity?", "Market cap multiplies supply by the last traded price. Liquidity is what is actually quoted for sale. The two only meet on the day somebody sells size."]
  },
  {
    slug: "harold", sym: "HAROLD", name: "Harold", mint: "3vgopg7xm3EWkXfxmWPUpcf7g939hecfqg18sLuXDzVt", cat: "meme",
    blurb: "HAROLD is a drawn-character memecoin: a face, a ticker and a holder base that showed up for the joke.",
    lede: "HAROLD is a memecoin carrying a drawn character rather than a product. This page reads its live market panel and RugCheck report for the exact mint, and leaves the character to its own copyright questions.",
    about: [
      "Character memecoins are the purest form of the genre: an image people already like, a ticker that fits on one line, and a supply that exists only because somebody deployed it. There is nothing to build and nothing to ship, which is why the good ones trade on recognition alone.",
      "What keeps a token like HAROLD alive is a community that keeps making things with the character — edits, stickers, replies. That output is not on-chain, but its absence is: a token whose mentions stop tends to bleed volume first and price second."
    ],
    watch: [
      ["The character's owner", "Fan tokens often use art they do not own. A takedown or a rights claim lands on the token as a surprise."],
      ["Community output", "Mentions and original posts lead volume on this kind of token. Watch what people make, not what the account says."],
      ["Holder distribution", "RugCheck flags top-10 ownership and a single large holder here; both decide how fragile the price is."],
      ["Copycats", "The same drawing gets deployed under a dozen tickers. The mint is the identity."]
    ],
    riskNote: "The report flags top-10 concentration, a single large holder and unlocked LP. Those are the standard memecoin hazards, and they matter more than usual on a token with no venue behind it that could support the price.",
    q3: ["Does HAROLD have any utility?", "None the chain shows. Supply, holders and pool are what this page can verify; a roadmap is a document, not a fact."]
  },
  {
    slug: "zcat", sym: "ZCAT", name: "Anonymous Cat", mint: "HcRLc9VDgjLeK154xDawfb1dmVJ98DoSqcwTHGqiDeJR", cat: "meme",
    blurb: "ZCAT is a cat memecoin on a Token-2022 mint, and every transfer of it pays a 3% fee to the mint's withdraw authority.",
    lede: "ZCAT is a cat memecoin minted on Token-2022, which lets it carry extensions a normal SPL token cannot. This page reads its market panel and RugCheck report, and the extension that matters most is a transfer fee.",
    about: [
      "Token-2022 is the newer Solana token program, and it lets a mint attach behaviour to itself: a transfer fee, a metadata pointer, a permanent delegate, a freeze-by-default account state. Those are tools, and like any tool they cut both ways — the same extension that funds a treasury can quietly tax every trade.",
      "ZCAT's mint carries a transfer-fee configuration at 300 basis points. In plain terms, three percent of every transfer is withheld and can be withdrawn by the authority named in that configuration. That changes what a round trip costs before any price move, and it is exactly the kind of detail a chart never shows."
    ],
    watch: [
      ["The 3% transfer fee", "A round trip pays it twice. Any trade has to clear roughly 6% before it breaks even, which most short-horizon strategies do not."],
      ["Withheld balance", "The mint shows a withheld amount accumulating in the fee vault. Whoever can withdraw it decides what happens to that value."],
      ["Exchanges and routers", "Some interfaces do not price a transfer fee in. A quote that ignores it is wrong by three percent."],
      ["The contract's other fields", "No mint or freeze authority, metadata authority renounced — the fee is the one live switch on this mint."]
    ],
    riskNote: "RugCheck's report is clean on authorities for ZCAT, which is unusual and genuinely good. It does not score the Token-2022 transfer fee, and that fee is the single most expensive property of this token for a trader.",
    q3: ["Does ZCAT charge a fee on every transfer?", "Yes. The mint's Token-2022 transfer-fee configuration is set to 300 basis points, so 3% of each transfer is withheld for the authority configured there. Check it in RugCheck's token extensions before trading size."]
  },
  {
    slug: "fartboy", sym: "FARTBOY", name: "FARTBOY", mint: "y1AZt42vceCmStjW4zetK3VoNarC1VxJ5iDjpiupump", cat: "meme",
    blurb: "FARTBOY is the sequel-shaped memecoin: the same joke as the biggest one in the sector, a different mint, and no share of anything.",
    lede: "FARTBOY is a memecoin in the same genre as Fartcoin and shares none of its supply. The page reads its own price, tape, pool and RugCheck report for this exact mint.",
    about: [
      "When a joke works, the market fills with variations on it, and the variations are usually better marketed and worse owned than the original. FARTBOY is one of those: a name that explains itself, minted on the pump.fun rails, with its own community rather than a franchise.",
      "That is not automatically a bad thing — plenty of memecoins have outgrown the joke they borrowed — but it does mean the token has to be read on its own numbers. Its pool, its holder base and its tape are all that stand behind the ticker."
    ],
    watch: [
      ["No relation to Fartcoin", "Different mint, different deployer, no shared supply. The ticker similarity is marketing, not ownership."],
      ["Launchpad graduation", "On pump.fun rails, the pool that matters is the post-graduation DEX pool. Depth there is the real liquidity."],
      ["Holder base", "Twelve thousand holders at a ten-million cap is a community; it is also a float that can be sold."],
      ["Concentration", "RugCheck's holder table is the fastest read on whether the supply sits with the community or with a few wallets."]
    ],
    riskNote: "RugCheck's report on FARTBOY is clean at the contract level — no mint or freeze authority — which is the floor a memecoin should clear. What remains is the ordinary risk of a joke token: demand that exists only as long as the joke is funny.",
    q3: ["Is FARTBOY related to Fartcoin?", "No. Same genre, different mint, different deployer, and no shared supply or claim. Tickers are not unique and neither are jokes."]
  },
  {
    slug: "pumpcade", sym: "PUMPCADE", name: "PUMPCADE", mint: "Eg2ymQ2aQqjMcibnmTt8erC6Tvk9PVpJZCxvVPJz2agu", cat: "meme",
    blurb: "PUMPCADE is a launchpad-native memecoin: arcade framing, a graduated curve behind it and a pool that now sets the price.",
    lede: "PUMPCADE is a memecoin that came up through the launchpad pipeline and now trades in ordinary DEX pools. This page reads its price, tape, pool depth and RugCheck report for the exact mint.",
    about: [
      "Launchpad tokens spend their first hours on a bonding curve, where price is a formula and anyone can see exactly where the curve ends. Once the curve fills, liquidity migrates to a pool and price discovery becomes a negotiation between buyers and sellers instead of an equation.",
      "PUMPCADE is past that handover, which is why this page reads a pool rather than a curve. The interesting number is the depth left after migration: it is usually much smaller than the market cap implies, and it is the only thing standing between a holder and a buyer."
    ],
    watch: [
      ["Post-graduation depth", "The curve's liquidity lands in a pool that is often thin relative to the cap. Check depth before sizing."],
      ["Trading venue", "A pumpswap or raydium pool behaves differently from a curve. Quotes come from whoever holds the LP."],
      ["Early wallets", "Graduation keeps the first buyers' cost basis visible. Their exits are the supply overhang."],
      ["Category fatigue", "Launchpad memes compete for the same attention pool and the same buyers."]
    ],
    riskNote: "The report flags an enabled mint authority and holder concentration. On a launchpad token that is common and not automatically fatal, but the mint authority is the one switch that can dilute every holder without a vote.",
    q3: ["What happens to a pump.fun token after it graduates?", "Liquidity moves to a DEX pool and the bonding curve stops being the venue. Everything on this page is then read from the post-graduation market, which is where price discovery actually happens."]
  },
  {
    slug: "jobcoin", sym: "jobcoin", name: "buy instead of getting a job", mint: "AyrQpt5xsVYiN4BqgZdd2tZJAWswT9yLUZmP1jKqpump", cat: "meme",
    blurb: "jobcoin's name is its pitch: buy instead of getting a job. Four words, no product, and a tape that says who is still around.",
    lede: "jobcoin is a memecoin whose entire thesis is written in its name. This page reads the price, tape, pool and RugCheck report for the exact mint, and does not pretend the name is a plan.",
    about: [
      "There is a long tradition of tokens whose ticker is an insult to the buyer, and it keeps working because the joke is the honesty. 'Buy instead of getting a job' is a pitch that knows it is a pitch, which is more self-awareness than most of this list can offer.",
      "Underneath the joke the mechanics are ordinary: a pump.fun mint, a pool after graduation, a holder base in the thousands, and a supply that can be sold by anyone who bought before you. The name is the marketing; the pool is the exit."
    ],
    watch: [
      ["The joke is not a strategy", "A self-aware name does not reduce the risk. It just makes the risk easier to explain later."],
      ["Volume against holders", "Nearly four thousand holders with a six-figure pool means most of them cannot exit at once."],
      ["Launchpad history", "The curve's early buyers are visible and their cost basis is a fraction of the current price."],
      ["Contract", "Clean report, no authority flags — the risk is entirely in the float and in demand."]
    ],
    riskNote: "RugCheck raises nothing on the contract for jobcoin, which means no printing and no freezing. Everything else about this token is attention: a pool of a few hundred thousand dollars under a cap near nine million, with a name doing the work.",
    q3: ["Is jobcoin an income product?", "No. The name is a joke about a wage, not a yield schedule. Nothing in the mint pays the holder anything."]
  },
  {
    slug: "job", sym: "JOB", name: "DogWifJob", mint: "9Pq7aLAbhDG2tTnS22cm6kuysZVcZpLFE368HWuypump", cat: "meme",
    blurb: "JOB is DogWifJob: dogwifhat's joke with an employment contract, minted on Token-2022 and long past the hat.",
    lede: "JOB is DogWifJob, a memecoin that takes the most borrowed format on Solana and adds a punchline about work. This page reads its market panel and RugCheck report for the exact mint.",
    about: [
      "dogwifhat established the template: one animal, one piece of clothing, one sentence of a name. Every token since has been a variation, and the variations compete for the same buyers, which is why most of them peak early and settle into a long quiet.",
      "JOB's twist is a Token-2022 mint with a metadata pointer and no authorities attached to it, which is a cleaner deployment than most of the genre manages. That does not make the price less dependent on attention; it just means the contract is not the part to worry about."
    ],
    watch: [
      ["Borrowed format, separate asset", "The image family is shared. The supply, the deployer and the pool are not."],
      ["Token-2022 details", "The mint's extensions are readable and currently show no transfer fee and no freeze configuration."],
      ["Thin pool", "A hundred thousand dollars of depth under a three-million cap is a market that moves on one order."],
      ["Holder count", "Under three thousand holders means the float is concentrated by default."]
    ],
    riskNote: "The contract report is clean: no mint authority, no freeze authority, only a metadata pointer. The token's risk is the industry standard for the genre — a thin pool, a small holder base and a joke that has to keep being told.",
    q3: ["Is JOB affiliated with dogwifhat?", "No. It borrows the format — an animal and a piece of clothing — without sharing the mint, the team or the supply."]
  },
  {
    slug: "crime", sym: "CRIME", name: "Crime onchain", mint: "7M3gDRgozcumFsiTeXwjB8cYxpg7Q9R7rH7rkw2Fpump", cat: "meme",
    blurb: "CRIME is a self-aware memecoin about the part of the market it lives in, with a pool that says the joke still trades.",
    lede: "CRIME is a memecoin that names the behaviour it participates in. This page reads its price, tape, pool and RugCheck report for the exact mint, and prints the risks the joke is about.",
    about: [
      "Every cycle has a token that says the quiet part: the market is full of extraction and everyone knows it. CRIME is that token for this one, and the joke lands because the mechanics underneath are exactly what it is mocking — a launchpad mint, a pool, and a crowd of wallets hoping to sell before the others.",
      "Reading it is straightforward once you accept the premise. The contract is clean, the pool is thin, the holders are few, and there is no product that could ever make the token worth more than the attention it holds. That is not cynicism; it is what the panel above is telling you."
    ],
    watch: [
      ["Irony is not a floor", "A token that jokes about rugs can still be one. The contract being clean is the only guarantee here."],
      ["Pool depth", "A few hundred thousand dollars of depth sets the price of a four-million cap."],
      ["Holder count", "Under three thousand wallets means the float is a handful of decisions."],
      ["Attention cycle", "Self-aware memes have unusually short cycles because the joke is consumed quickly."]
    ],
    riskNote: "RugCheck's report raises nothing for CRIME, so the contract cannot print supply or freeze a balance. The risk left over is the ordinary one for a launchpad meme: a small holder base, a thin pool, and demand made of attention.",
    q3: ["What does 'onchain' add to a joke token?", "Transparency, not safety. Anyone can watch the deployer, the early buyers and the pool — very few do, which is why the same patterns keep working."]
  },
  {
    slug: "triplet", sym: "TripleT", name: "Tung Tung Tung Sahur", mint: "J8PSdNP3QewKq2Z1JJJFDMaqF7KcaiJhR7gbr5KZpump", cat: "meme",
    blurb: "TripleT is an Italian-brainrot animation turned into a token: a viral character, a Token-2022 mint, and no royalties in the code.",
    lede: "TripleT is the token named after Tung Tung Tung Sahur, one of the animated characters that spread as Italian brainrot. This page reads its market panel and RugCheck report for the exact mint.",
    about: [
      "Brainrot is the most honest meme genre there is: short, absurd animations built for a feed, with no story and no owner. When something that formless goes viral, the token that names it appears within days, usually without any permission from the people who made the animation.",
      "TripleT follows that pattern with an above-average deployment: a Token-2022 mint, metadata fixed to the mint itself, no transfer fee and no authority that can print. What it does not have is a connection to the creators, a revenue share, or any reason to exist after the character stops being funny."
    ],
    watch: [
      ["No royalty path", "Nothing in the mint pays the animation's creators. If a claim appears later, it lands on the token as a shock."],
      ["Viral half-life", "Brainrot characters burn bright and short. The volume curve is the tell."],
      ["Holder base relative to supply", "Ninety thousand holders on a small cap is a lot of small positions, which can mean a lot of small sellers."],
      ["Clean contract", "No mint or freeze authority and no transfer fee — the deployment is not the risk here."]
    ],
    riskNote: "The contract is clean and the extensions show no transfer fee, which puts TripleT above most of this genre on deployment hygiene. The risk is entirely that the character is a trend, and trends do not have to keep going.",
    q3: ["Does TripleT pay the animation's creators?", "Nothing in the mint does. A revenue share or royalty would be a promise made outside the token, and this page cannot see one."]
  },
  {
    slug: "manifest", sym: "MANIFEST", name: "Manifesting", mint: "BCdwQBAn8dYB5YjTsoB6TdHAWokxv28k2oZUodERpump", cat: "meme",
    blurb: "MANIFEST is a Token-2022 memecoin built on the manifesting joke: repeat the word, watch the chart.",
    lede: "MANIFEST is a memecoin built on the idea that saying a thing makes it true. The page reads its price, tape, pool and RugCheck report for the exact mint — the one part of manifesting that is measurable.",
    about: [
      "The joke writes itself, which is why it works: a community repeating a word at a token is a fair description of how most of this market prices things. The token is a mirror held up to the genre, and it arrived with a Token-2022 mint and a clean deployment.",
      "What the scan can add is the boring part. Thirty-five thousand holders, a pool under a hundred thousand dollars, no authority flags, and a price that has to be discovered every day by people deciding to say the word again."
    ],
    watch: [
      ["Holder count versus pool", "Thirty-five thousand holders cannot all exit through a pool that size. That gap is the risk, not the joke."],
      ["Token-2022 extensions", "No transfer fee and no authority configured on this mint — the deployment is clean."],
      ["Attention", "A word-of-mouth token needs the words to keep coming. Volume fades before price does."],
      ["Copycats", "Every joke gets redeployed under a similar ticker. The mint is the only identity."]
    ],
    riskNote: "RugCheck raises nothing on the contract for MANIFEST. The exposure is the pool: a six-figure depth under a small cap, held by tens of thousands of wallets, is a market that can gap on a single seller.",
    q3: ["Is there utility behind MANIFEST?", "None that the chain shows. Supply, holders and pool are what this page can verify, and a roadmap is a document rather than a fact."]
  },
  {
    slug: "lmao", sym: "LMAO!", name: "LMAO!", mint: "H74CYmXgMkYHYuSRsZt6RJb4NYp2u72Vw8BS5huApump", cat: "meme",
    /* 2026-12-18 (1218v): the meta description drops the ticker's exclamation
       mark — audit #2037 counts "!" in descriptions as hype punctuation. The
       title, h1 and body still print the token's real name, LMAO!. */
    descOverride: "LMAO rug check on a Solana memecoin: RugCheck risk score and flags, the mint and freeze authority, top holders, pool depth and the live price.",
    blurb: "LMAO! is a ticker joke with a punctuation mark: the smallest cap in this batch and a holder count that dwarfs it.",
    lede: "LMAO! is a memecoin whose entire content is the laugh at the end of its name. This page reads its market data and RugCheck report for the exact mint, punctuation included.",
    about: [
      "A ticker with an exclamation mark is a design choice: it looks like a reaction, and it searches badly on purpose. The token behind it is a launchpad mint with a few hundred thousand dollars of market cap and fifteen thousand holders, which is a ratio worth looking at before anything else.",
      "Holder counts that large on caps that small almost always come from the way supply was seeded — airdrops, farming, or a launch that handed tokens to everyone who clicked. That produces addresses, not buyers, and the tape is where you check which is which."
    ],
    watch: [
      ["Holders are not buyers", "Fifteen thousand addresses on a sub-million cap is a distribution event, not a demand signal."],
      ["Searchability", "An exclamation mark returns noise. Use the mint, never the ticker."],
      ["Pool depth", "A hundred and eighty thousand dollars of depth is what the cap is really worth to a seller."],
      ["Contract", "Clean report, no authorities — nothing to fear there, and nothing to lean on either."]
    ],
    riskNote: "RugCheck raises nothing on the contract. The risk is the shape of the token: a tiny cap, a large address count and a thin pool, which together describe a market where the price can move far on almost no money.",
    q3: ["Why does a tiny token have fifteen thousand holders?", "Because holders are addresses, and airdrops or a wide launch create them without creating buyers. The 24-hour tape above is a closer read on demand than the holder count."]
  },
  {
    slug: "cupsey", sym: "Cupsey", name: "Cupsey", mint: "6NwarBvDkXhByqVp2Qkq5i9XbtA2B3Bwe8SWGu9vpump", cat: "meme",
    blurb: "Cupsey is a mascot memecoin from the launchpad pipeline: one character, a fixed supply and no cash flow to reprice.",
    lede: "Cupsey is a character memecoin minted through pump.fun rails. This page reads its live market panel, pool depth and RugCheck report for the exact mint.",
    about: [
      "Mascot tokens are a bet on a face being charming enough that people make things with it. Cupsey is one of the many that came out of the launchpad pipeline, and like most of them the price history is a story of a first spike and a long tail.",
      "The mechanics never vary: fixed supply, thin pool, a holder base that arrived early. Whether the character earns a second act depends on the community, not on anything in the mint."
    ],
    watch: [
      ["Second acts are rare", "Most mascots peak in their first week. The volume chart is the honest record of whether this one did not."],
      ["Pool against cap", "A hundred and seventy thousand in depth under a two-million cap means the cap is an estimate."],
      ["Community output", "New art and replies are the leading indicator. Nothing else here leads anything."],
      ["Contract", "Clean deployment with no authorities — the float is the only lever."]
    ],
    riskNote: "The contract report is clean for Cupsey, with no mint or freeze authority. Its risk is the one every mascot token carries: attention can leave, and when it does the pool is all that is left.",
    q3: ["What makes a mascot token last?", "People making new things with the character without being paid. That is not visible on-chain, which is why the pool and the tape are the only evidence this page has."]
  },
  {
    slug: "jotchua", sym: "Jotchua", name: "Jotchua", mint: "BcHEaaTCvycPwwsJ9yQTXdHP9X2gCLkznDbZ8VySpump", cat: "meme",
    blurb: "Jotchua is a real viral dog turned into an unofficial Token-2022 token: the animal exists, the claim does not.",
    lede: "Jotchua is the token named after a dog that became a meme. This page reads its price, tape, pool and RugCheck report for the exact mint — none of which involves the dog's owner.",
    about: [
      "Animal memes have the longest shelf life in this genre because the affection is real. Jotchua, a Peruvian dog photographed at a protest, is exactly the kind of image that travels without needing an explanation, and a token was minted to hold the name.",
      "The token and the dog are separate things. No rights were transferred, no revenue is shared, and the mint is a Token-2022 deployment by an anonymous party. What it does have is a clean contract and a pool that trades — which is more than many tokens in this row can claim."
    ],
    watch: [
      ["Unofficial by construction", "The dog is real; the token is not run by its owner. Treat the character and the mint as unrelated."],
      ["Token-2022 details", "No transfer fee and no authority configured — the deployment is clean."],
      ["Holder base", "Twelve thousand holders on a small cap means a wide, shallow float."],
      ["Pool", "A hundred thousand dollars of depth is the size of the exit."]
    ],
    riskNote: "RugCheck raises nothing on the contract, and the mint's extensions show no fee or delegate. The remaining risk is the usual: thin liquidity and a demand curve made of affection for an animal.",
    q3: ["Is Jotchua official?", "The dog is real and the token is not run by its owner. Image rights are not part of the mint, so the character and the token are two different things to judge."]
  },
  {
    slug: "rizzmas", sym: "Rizzmas", name: "Rizzmas", mint: "85cQsFgbi8mBZxiPppbpPXuV7j1hA8tBwhjF4gKW6mHg", cat: "meme",
    blurb: "Rizzmas is a seasonal pun token whose holder count runs far ahead of its market cap — read the distribution, not the name.",
    lede: "Rizzmas is a memecoin built on a seasonal pun. This page reads its market panel and RugCheck report for the exact mint, and starts with a number that does not fit the size: the holder count.",
    about: [
      "A token worth a few hundred thousand dollars with a hundred and thirty thousand holders is describing something other than adoption. That ratio usually means an airdrop, a claim, or a launch designed to hand tokens to as many addresses as possible, and each of those produces wallets that never intended to buy.",
      "The useful questions are therefore about supply rather than demand: how much sits in the top ten, whether the pool is locked, and whether the holders can even sell into a pool this small. RugCheck's report below answers the first two."
    ],
    watch: [
      ["Holders versus buyers", "A hundred and thirty thousand addresses on a sub-million cap is a distribution, not a market."],
      ["Metadata authority", "RugCheck flags mutable metadata for this mint. The name and image can be changed by whoever holds that key."],
      ["Exit size", "A pool under a hundred thousand dollars means most holders cannot sell at the quoted price."],
      ["Seasonality", "A holiday pun has a calendar. Outside it, the bid tends to evaporate."]
    ],
    riskNote: "The report flags mutable metadata and nothing else, which leaves the contract mostly clean. The risk that shows up in the numbers instead is distribution: an enormous address count on a tiny float is a crowd that will try to exit through one small pool.",
    q3: ["Do airdropped holders count as demand?", "No. An airdrop creates addresses, not buyers. The 24-hour tape in the panel above is much closer to demand than the holder count is."]
  },
  {
    slug: "bobo", sym: "BOBO", name: "Bobo", mint: "4nV5gNwwP68zUDat26ySChREqVaQaLudfJBkSgEzpump", cat: "meme",
    blurb: "BOBO is the bear meme on Solana: a face that predates the token and a supply that has nothing to do with the original.",
    lede: "BOBO is a Solana memecoin carrying a bear that has been a market mascot for years. This page reads the price, tape, pool and RugCheck report for this mint, not for the name.",
    about: [
      "Bear memes travel between chains the way the images themselves travel between feeds. The Bobo character has been used on more than one network, which makes this token a new deployment of an old joke rather than a continuation of an old asset.",
      "That distinction matters for anyone comparing prices or supply with a version they saw elsewhere. The token on this page has its own mint, its own float and a pool of its own; nothing is shared except the drawing."
    ],
    watch: [
      ["Same name, different asset", "A version of this character trades on other chains. The mint is the identity, and this one is Solana-only."],
      ["Launchpad origin", "A pump.fun deployment means the early buyers' cost basis is public and much lower than today's price."],
      ["Pool depth", "Two pools and under two hundred thousand dollars of depth — the price is thin."],
      ["Contract", "Clean report with no authority flags. Nothing to watch there."]
    ],
    riskNote: "RugCheck raises nothing on BOBO's contract, which means it cannot be printed or frozen. The risk is the market around it: an eight-thousand-wallet base, a thin pool and a meme that already has a longer history elsewhere.",
    q3: ["Is this BOBO the same as the one I saw on another chain?", "No. Names travel between chains and supply does not. This token has its own mint, its own holders and its own pool."]
  },
  {
    slug: "jimothy", sym: "Jimothy", name: "Jimothy The Raccoon", mint: "Ge87EtsjwRQbHaqQmKRno69RFTwh9bfSsm99XNxTpump", cat: "meme",
    blurb: "Jimothy is a raccoon with a Token-2022 mint and one of the larger holder bases in this row of the list.",
    lede: "Jimothy The Raccoon is a character memecoin on a Token-2022 mint. The page reads its price, tape, pool and RugCheck report for the exact mint and links the terminal scan for the deeper wallet reads.",
    about: [
      "Raccoons are a reliable meme: the hands, the bin, the expression. Jimothy turns that into a name and a token, deployed on Token-2022 with a metadata pointer and no authorities that could print or freeze.",
      "The numbers describe a small token with a wide, shallow holder base — nearly thirty thousand wallets on a cap near a million. That is the shape of a community that arrived cheap and stayed small, and it means the pool, not the cap, is where any real size gets priced."
    ],
    watch: [
      ["Token-2022 extensions", "No transfer fee and no authority configured on this mint; the deployment is clean."],
      ["Holders versus depth", "Thirty thousand wallets and a pool of two hundred thousand dollars is a queue, not a market."],
      ["Character momentum", "New art from the community is the only leading indicator the genre has."],
      ["Launchpad overhang", "Early buyers from the curve are visible and their basis is far below the current price."]
    ],
    riskNote: "RugCheck raises nothing on the contract for Jimothy. The exposure is distribution and depth: many small holders, a thin pool, and a price that depends on a character staying funny.",
    q3: ["What is the difference between holding this and holding a coin on a launchpad curve?", "On a curve the price is a formula. After graduation it is a pool, and the pool has a finite depth that the two-hundred-thousand-dollar figure describes."]
  },
  {
    slug: "mori", sym: "MORI", name: "MORI COIN", mint: "8ZHE4ow1a2jjxuoMfyExuNamQNALv5ekZhsBn5nMDf5e", cat: "meme",
    blurb: "MORI COIN is a mascot memecoin with a clean contract report and a pool that trades mostly in small size.",
    lede: "MORI COIN is a mascot memecoin on Solana. This page reads its market panel, its pool depth and RugCheck's report for the exact mint, and points at the terminal for the wallet-level questions.",
    about: [
      "MORI is one of the many mascot tokens that found a small, persistent audience rather than a viral moment. Its contract is clean — no mint authority, no freeze authority — and its pool turns over a modest amount of money on a mostly flat price, which is what a settled community token looks like.",
      "What that means practically is that the token is easy to read and hard to move. There is no printing risk and no obvious extraction path in the contract; there is also no liquidity to speak of, so size changes the price more than news does."
    ],
    watch: [
      ["Settled does not mean safe", "A quiet chart with a thin pool can still fall 50% on one seller."],
      ["Insider clusters", "RugCheck's transfer graph links thousands of wallets here, which on a small token often means a launch cohort funded together."],
      ["Pool depth", "Under two hundred thousand dollars of depth sets the price of a two-million cap."],
      ["Clean authority set", "No mint or freeze authority — one of the few things that is fully settled."]
    ],
    riskNote: "The contract is clean, with no authority flags. The interesting field is the insider graph, which links thousands of wallets — worth reading before assuming the holder table represents independent buyers.",
    q3: ["What does the insider-linked wallet count mean on MORI?", "It is RugCheck's transfer-graph count of wallets it can link through funding patterns. A high number means a large share of the holder base may have been funded from the same places at launch."]
  },
  {
    slug: "kori", sym: "KORI", name: "Kori The Pom", mint: "HtTYHz1Kf3rrQo6AqDLmss7gq5WrkWAaXn3tupUZbonk", cat: "meme",
    blurb: "KORI is a Pomeranian mascot token: a launchpad origin, a verified mint and a small, steady tape.",
    lede: "KORI is a dog mascot memecoin that came up through a launchpad and now trades in ordinary pools. This page reads its price, tape, depth and RugCheck report for the exact mint.",
    about: [
      "Small dog tokens are the backbone of this sector: a pet, a name, a community that posts the same photograph in different crops. KORI is one of them, with a verified mint, a few thousand holders and a pool that trades in modest size most days.",
      "The read is the same as its neighbours in this row. The contract is clean, the float is small, and the price is whatever the pool says when somebody wants out. There is no product cycle and no earnings, so the interesting question is whether the community is still making things."
    ],
    watch: [
      ["Launchpad overhang", "Early curve buyers sit far below the current price and are the supply overhang."],
      ["Depth against cap", "Two hundred and seventy thousand dollars of depth under a two-million cap — thin, but thicker than most of this row."],
      ["Community output", "The only leading indicator in the genre: new posts, new art, new jokes."],
      ["Contract", "Clean report, no authority flags; the risk is demand rather than code."]
    ],
    riskNote: "RugCheck raises nothing on KORI's contract. With no printing and no freeze, what is left is the standard memecoin exposure: attention, a thin pool, and a float that a few early wallets still hold.",
    q3: ["Is KORI audited?", "No audit is published for a token like this. The public check is RugCheck's report for the mint, which is printed above and refreshed as the report changes."]
  },
  {
    slug: "pwease", sym: "PWEASE", name: "PWEASE", mint: "CniPCE4b3s8gSUPhUiyMjXnytrEqUrMfSsnbBjLCpump", cat: "meme",
    blurb: "PWEASE is a baby-talk memecoin whose pool is thicker than most of its neighbours, and that is the entire edge.",
    lede: "PWEASE is a memecoin whose name is a request typed in a cute voice. This page reads its price, tape, pool depth and RugCheck report for the exact mint.",
    about: [
      "The internet has been shortening please to pwease for as long as it has had comment sections, which makes the ticker instantly legible to anyone under forty. The token behind it is a launchpad mint with a holder base in the tens of thousands and a pool that is unusually deep for its cap.",
      "Unusual depth changes the risk profile in a specific way: it makes the price harder to move and easier to exit. That is worth noting because most tokens in this row have the opposite problem, where the cap is large and the pool is a rounding error."
    ],
    watch: [
      ["Depth is the edge", "Four hundred thousand dollars of depth under an eighteen-hundred-thousand cap is a healthier ratio than most here."],
      ["Holder base", "Nearly twenty thousand wallets means the float is distributed, and also that most positions are small."],
      ["Contract", "Clean report with no authority flags — no printing, no freezing."],
      ["Genre saturation", "Cute-name tokens compete with everything else cute. Attention is the scarce input."]
    ],
    riskNote: "RugCheck raises nothing on the contract, and the pool is deeper than the genre average. The remaining risk is the ordinary one: no product, no cash flow, and a price that exists because people find the word funny.",
    q3: ["Does a deeper pool make PWEASE safer?", "It makes it easier to exit at the quoted price, which is a real difference. It does not protect against the price itself falling, and it does not make the token a claim on anything."]
  },
  {
    slug: "tsuki", sym: "TSUKI", name: "Tsuki", mint: "463SK47VkB7uE7XenTHKiVcMtxRsfNE2X4Q9wByaURVA", cat: "meme",
    blurb: "TSUKI means moon in Japanese, which is the thesis of half this list — this token just says it out loud.",
    lede: "TSUKI is a memecoin whose name is the oldest price target in crypto. This page reads its price, tape, pool and RugCheck report for the exact mint.",
    about: [
      "Every cycle produces tokens named after the thing everyone is hoping for. Tsuki — moon — is the least subtle version possible, and the token behind it is a community-style mint with a few thousand holders and a pool that trades quietly.",
      "There is no story to research beyond that. The mint has no authorities, the supply is what it is, and the price is a function of how many people still want to say the word. Read it as a sentiment token, because that is what it is."
    ],
    watch: [
      ["Sentiment only", "A token named after a price target has no other input. Volume is the sentiment meter."],
      ["Two pools", "With two pairs, the venue you trade on decides your price. Check depth on the one you use."],
      ["Holder count", "Five thousand wallets is a small float and a fast market."],
      ["Contract", "Clean report and a community tag; the code is not the risk."]
    ],
    riskNote: "RugCheck raises nothing on TSUKI's contract. With the code clean, everything that can hurt a holder here is market structure: thin pools, few holders, and demand that is a mood rather than a schedule.",
    q3: ["Is TSUKI a Japanese project?", "The name is Japanese; nothing about the deployment says the team is. The mint is the only identity this page can verify."]
  },
  {
    slug: "usduc", sym: "USDUC", name: "unstable coin", mint: "CB9dDufT3ZuQXqqSfa1c5kY935TEreyBw9XJXxHKpump", cat: "meme",
    blurb: "USDUC is a parody of a stablecoin: the ticker pretends to be USDC, and the design is the exact opposite.",
    lede: "USDUC calls itself the unstable coin, which is a joke aimed at the tickers it imitates. This page reads its price, tape, pool and RugCheck report for the exact mint — not for USDC.",
    about: [
      "Stablecoin tickers are the most impersonated strings in crypto, and USDUC inverts the joke: a token that looks like USDC at a glance and is designed to float. The similarity is the marketing, and the difference is the entire risk.",
      "That makes the address the only thing worth reading here. A wallet, a swap interface or a post that says USDC and shows USDUC is a different asset with a different price, and this page's header is the mint it reads."
    ],
    watch: [
      ["Impersonation by design", "The ticker is one character away from a stablecoin's. Always paste the mint, never the symbol."],
      ["Not a stablecoin", "Nothing pegs this. The price can fall and has no redemption behind it."],
      ["Pool depth", "Two hundred thousand dollars of depth under a small cap — the price is thin."],
      ["Holder base", "Fifteen thousand wallets on a small float means a wide queue for a narrow exit."]
    ],
    riskNote: "RugCheck raises nothing on the contract for USDUC, so it cannot be printed or frozen. The specific danger is naming: a token that looks like a dollar in a screenshot is a phishing aid even when its contract is clean.",
    q3: ["Is USDUC a stablecoin?", "No — that is the joke. Its price floats and there is no peg or redemption. The name is a warning label written as a ticker."]
  },
  {
    slug: "yzy", sym: "YZY", name: "YZY", mint: "DrZ26cKJDksVRWib3DVVsjo9eeXccc7hKhDJviiYEEZY", cat: "meme",
    blurb: "YZY is a brand memecoin with a cap in the hundreds of millions and a tape that has gone quiet — read the two together.",
    lede: "YZY is a memecoin built on a fashion brand's name, with one of the largest market caps on this list. The page reads its market panel, depth and RugCheck report for the exact mint.",
    about: [
      "Brand tokens sell association. A name people already wear becomes a ticker people can hold, and the price is a measure of how much association the market wants that week. There is no revenue share and no product access in the mint itself — the brand's own promises are the only possible link.",
      "What the numbers show for YZY is a very large cap, a deep pool and almost no trading. That combination is worth sitting with: a market can hold a high price on very little activity when the float is concentrated and the holders are not trying to sell."
    ],
    watch: [
      ["Association, not ownership", "Holding the token does not give you a share of a brand. Read the issuer's own material for anything beyond that."],
      ["Silent tape", "A large cap with almost no volume can hold a price that no real buyer has tested."],
      ["Float concentration", "Seventeen thousand holders on a cap this size means a handful of wallets hold the float."],
      ["Brand risk", "A personal brand's reputation moves the token in both directions, and it moves fast."]
    ],
    riskNote: "RugCheck's report flags only mutable metadata, so the contract itself is not the hazard. The hazard is the price: a cap near three hundred million resting on a tape that trades almost nothing is a number that has not been tested by sellers.",
    q3: ["What does holding YZY give you?", "Nothing the mint specifies beyond the token itself. Brand tokens sell association, and anything more than that is a promise made outside the chain."]
  },
  {
    slug: "antfun", sym: "ANTFUN", name: "AntFun", mint: "CWZ6BsdnjkDVTGkmL6bGbJXXig6ceef12KvyGQW14cMt", cat: "meme",
    blurb: "ANTFUN is a memecoin with one of the largest holder bases on this list and a pool that carries real size.",
    lede: "ANTFUN is a memecoin with a holder base in the hundreds of thousands. This page reads its price, tape, pool depth and RugCheck report, and starts with the graph that does not match the size.",
    about: [
      "Very few memecoins reach six figures of holders, and the ones that do usually get there through a launch mechanic that gave tokens away widely. ANTFUN's holder base is the largest in this batch by a wide margin, and its pool is deep enough that the number is not purely theoretical.",
      "The thing to read is the transfer graph. RugCheck links an extraordinary number of wallets here, which is what a mass distribution looks like — wallets funded together at launch, then left to trade against each other. That is not a rug by itself; it is a float that many small holders will eventually try to sell."
    ],
    watch: [
      ["A very wide float", "Hundreds of thousands of wallets means constant small sell pressure, which caps how fast price can climb on the same flow."],
      ["Insider-linked wallets", "RugCheck's graph links a six-figure count. Read it as a launch cohort, not as independent demand."],
      ["Pool depth", "This is one of the deeper pools in the batch, which makes the price harder to move in one order."],
      ["Concentration flags", "RugCheck flags a single large holder and high concentration — the other side of a wide distribution."]
    ],
    riskNote: "The report flags a single large holder and high holder concentration while the graph links an enormous wallet cohort. Both can be true at once: a very wide float and one account that still owns a lot of it.",
    q3: ["Why does ANTFUN have so many holders?", "Because holders are addresses and a wide launch creates them. RugCheck's transfer graph is the way to see whether they were funded independently or in one cohort."]
  },
  {
    slug: "alpha", sym: "ALPHA", name: "Alpha Ai", mint: "3wtGGWZ8wLWW6BqtC5rxmkHdqvM62atUcGTH4cw3pump", cat: "ai",
    blurb: "ALPHA is an AI-named memecoin from the pump.fun pipeline: the label says agent, the mint says nothing at all.",
    lede: "ALPHA is a token that carries an AI name and a launchpad mint. This page reads its price, tape, pool and RugCheck report, and treats the AI label as a marketing claim rather than a property of the token.",
    about: [
      "The AI sector on Solana grew a second layer of tokens whose only AI content is the ticker. This is not a criticism of any one of them; it is a description of how a hot label behaves. When a category performs, its vocabulary gets deployed by projects that have no model, no agent and no product.",
      "So the useful read is the one this page does anyway. A clean contract with no authority flags, a small holder base, a thin pool, and a price that moves on attention. If a model ever ships here it will show up as sellers accumulating a token they use, and that is a longer signal than a chart."
    ],
    watch: [
      ["The label is not the product", "Nothing in the mint runs a model. Judge the token by its float and the project by its code."],
      ["Holder base", "Two and a half thousand wallets is a small float and a fast market."],
      ["Pool depth", "A hundred and thirty thousand dollars of depth prices a three-million cap."],
      ["Contract", "Clean report with no authorities — the deployment is not the problem, demand is."]
    ],
    riskNote: "RugCheck raises nothing on ALPHA's contract, so no printing and no freezing. What the label does is attract buyers who may not read the supply: an AI name on a small cap is a narrative that can be sold twice, first up and then down.",
    q3: ["Is ALPHA an AI agent?", "The name says AI; nothing in the mint runs a model. Judge the token on its supply, holders and pool, and judge the project on its code."]
  },
  {
    slug: "moby", sym: "MOBY", name: "Moby AI", mint: "Cy1GS2FqefgaMbi45UunrUzin1rfEmTUYnomddzBpump", cat: "ai",
    blurb: "MOBY is an AI-tagged mascot token: a whale name, an agent narrative, and eighty thousand holders behind a small pool.",
    lede: "MOBY is an AI-branded memecoin with one of the larger holder bases in this batch. This page reads its market data and RugCheck report for the exact mint.",
    about: [
      "MOBY sits where two narratives overlap: an animal mascot that travels easily as an image, and an AI label that brings in a different set of buyers. That combination is why its holder count is so far ahead of its market cap — ninety thousand wallets on a cap under a million.",
      "The mechanics underneath are a launchpad mint with a clean contract and a pool of a couple of hundred thousand dollars. There is no agent to inspect and no model to run here, so the honest reading is that this is a meme with an AI name rather than an AI product with a meme."
    ],
    watch: [
      ["Holders versus depth", "Ninety thousand wallets trying to exit a two-hundred-thousand-dollar pool is a queue."],
      ["Meme with a label", "The AI tag widens the audience and does not change the supply."],
      ["Launchpad origin", "Early buyers' cost basis is visible and much lower than today's price."],
      ["Contract", "Clean report, no authority flags; the risk is attention and float."]
    ],
    riskNote: "RugCheck raises nothing on MOBY's contract. With no printing or freeze, the exposure is entirely market structure: a huge address count on a small cap and a pool that cannot absorb many of them at once.",
    q3: ["Does MOBY have an AI product?", "Nothing in the mint points to one. The name and the community do the work; treat the AI label as a claim to verify on the project's own pages."]
  },
  {
    slug: "dreams", sym: "dreams", name: "Daydreams", mint: "GMzuntWYJLpNuCizrSR7ZXggiMdDzTNiEmSNHHunpump", cat: "ai",
    blurb: "dreams is Daydreams' token: an agent-framework name in the part of the market where the product is usually a repository.",
    lede: "dreams is the token of Daydreams, a name from the agent-framework corner of Solana. This page reads its price, tape, pool and RugCheck report for the exact mint.",
    about: [
      "Agent frameworks are developer tools: they let a model take actions — call an API, move a token, post a message — and every framework eventually needs a way to pay for inference and to reward the people who wire it up. A token is one answer to that, and open-source software is the other.",
      "What that means for a reader is that the project's value lives in its code and in the agents built on it, neither of which a scanner can read. What the scanner can show is a clean token with a small float, a few thousand holders and a thin pool, which is the shape of an early developer project's token."
    ],
    watch: [
      ["Repositories, not charts", "For a framework token the useful signal is commits and integrations, not volume."],
      ["Inference costs", "If the token pays for compute, its demand is tied to how much agents actually run."],
      ["Thin float", "Six thousand holders and a small pool means early buyers are the market."],
      ["Contract", "Clean report, no authority flags — nothing to watch there."]
    ],
    riskNote: "RugCheck raises nothing on the contract for dreams. The category risk is what to watch: framework tokens tend to be long-dated bets on developer adoption, and adoption is invisible to every feed on this page.",
    q3: ["What is an agent-framework token for?", "Usually to pay for inference or to govern a protocol that routes agents. Whether this one does either is a project fact; the chain shows only who holds it."]
  },
  {
    slug: "agenc", sym: "AgenC", name: "AgenC", mint: "5yC9BM8KUsJTPbWPLfA2N8qH1s9V8DQ3Vcw1G6Jdpump", cat: "ai",
    blurb: "AgenC is a Token-2022 agent token: the extensions are the first thing to read and the narrative is the second.",
    lede: "AgenC is an AI-named token issued on Token-2022. This page reads its market panel and RugCheck report, and starts with the mint's own settings, because on a new token program those are the most concrete thing available.",
    about: [
      "Token-2022 lets a mint carry behaviour: metadata held inside the mint, a transfer fee, a permanent delegate, a transfer hook that runs a program on every movement. Each of those is worth reading before a trade, because each can change what you actually receive.",
      "AgenC's mint carries only a metadata pointer, with no transfer fee, no delegate and no authority that can print or freeze. That is a clean configuration, which is worth saying plainly in a batch where several tokens cannot claim it. The AI story behind it remains a story."
    ],
    watch: [
      ["Read the extensions", "Metadata pointer only: no fee, no delegate, no transfer hook. That is the cleanest shape a Token-2022 mint takes."],
      ["Narrative risk", "The agent label is doing the pricing work; the code is a mint and nothing else."],
      ["Thin pool", "A hundred and thirty thousand dollars of depth under a one-million cap."],
      ["Early wallets", "Launchpad deployment means the first buyers' cost basis is public."]
    ],
    riskNote: "The contract is clean in both programs' terms: no mint or freeze authority, no Token-2022 extension beyond metadata. With the code quiet, the risk is a story-driven price on a thin float.",
    q3: ["Does AgenC have a transfer fee?", "No. Its Token-2022 extensions show a metadata pointer and nothing else — no transfer-fee configuration, no delegate, no hook."]
  },
  {
    slug: "codec", sym: "CODEC", name: "Codec Flow", mint: "69LjZUUzxj3Cb3Fxeo1X4QpYEQTboApkhXTysPpbpump", cat: "ai",
    blurb: "CODEC is Codec Flow's token: a media-and-agent name that graduated off the pump.fun curve into a modest pool.",
    lede: "CODEC is the token of Codec Flow, a project in the AI-media corner of the market. The page reads its price, tape, pool depth and RugCheck report for the exact mint.",
    about: [
      "Generating media with models turns a cost that used to be a crew into a cost that is a GPU bill, and projects in this corner usually sell access to that pipeline. A token is a way to charge early users and to pay the people supplying compute.",
      "CODEC came up through the launchpad pipeline and now trades in ordinary pools with a clean contract and a float of a few thousand holders. The product, if it exists, is a pipeline somewhere; the token is the part the public feeds can see, and they describe a small, thinly traded asset."
    ],
    watch: [
      ["Product surface", "Media pipelines are visible if they exist — a demo, an API, output. Demand follows those, not the name."],
      ["Graduation depth", "The pool after the curve is what prices the token now, and it is small."],
      ["Clean authority set", "No mint or freeze authority: the contract cannot dilute or freeze."],
      ["Category crowding", "Every AI-media project competes with the model labs themselves, who do not need a token."]
    ],
    riskNote: "The contract is clean, with no authority flags. The risk is a small-cap media token in a category where the actual competitors are better funded and do not need a token at all.",
    q3: ["What does CODEC's token pay for?", "That is a project decision, not a property of the mint. The chain shows the supply and the pool; the pricing page, if there is one, shows what the token buys."]
  },
  {
    slug: "anon", sym: "Anon", name: "HeyAnon", mint: "9McvH6w97oewLmPxqQEoHUAv3u5iYMyQ9AeZZhguYf1T", cat: "ai",
    blurb: "HeyAnon is an AI DeFi agent whose mint authority is still live — the risk table says so before the chart does.",
    lede: "HeyAnon is an AI agent project aimed at DeFi actions, and its token still has an enabled mint authority. This page reads its market panel and RugCheck report, and starts with that switch.",
    about: [
      "An agent that can execute DeFi actions needs three things: a model, permissions, and a way to be paid. HeyAnon's corner of the market sells the first two to people who do not want to click through a dozen interfaces, and the token is the third — or at least the fundraising for it.",
      "The on-chain facts are simpler than the pitch. The mint authority is still enabled, which means the issuer can create more supply; the metadata is mutable, which means the name and image can change; and the pool is under a hundred thousand dollars, which means the price is set by very little."
    ],
    watch: [
      ["Live mint authority", "The issuer can mint more. That is the one switch that dilutes holders without a vote, and it is on."],
      ["Mutable metadata", "The name, symbol and image can be changed by the update authority. Verify the mint, not the logo."],
      ["Thin pool", "Under a hundred thousand dollars of depth under a two-million cap — the chart is an estimate."],
      ["What the agent can touch", "An AI agent with wallet permissions is a new kind of key management problem. Read what it is allowed to sign."]
    ],
    riskNote: "RugCheck flags an enabled mint authority and mutable metadata on this mint. Both are live switches held by the issuer rather than historical accidents, and on a token this thin either one can reprice it overnight.",
    q3: ["What does a live mint authority mean for Anon?", "That the issuer can create more supply. It does not mean they will, but it is the switch that can dilute holders without a vote — which is exactly why RugCheck prints it."]
  }
];

module.exports = { ADDED5 };
