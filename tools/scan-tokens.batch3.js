/* AutoCat — third batch: 30 more Solana tokens for the /scan/ cluster (71 → 101).

   Verification rule, same as batch 1 and 2, but this time two sources instead of
   one: every mint below was taken from Jupiter's verified token list
   (lite-api.jup.ag/tokens/v2/tag?query=verified) and then read back from
   DexScreener /latest/dex/tokens/<mint> and RugCheck /v1/tokens/<mint>/report
   on 2026-12-08 — each one returns a live Solana pair and a report that lists
   holders. Nothing here was typed from memory.

   The list is deliberately shaped: liquid staking receipts, the DeFi and
   infrastructure tokens beneath them, wrapped bitcoin and euro, one AI-agent
   token, and a meme row. Wrapped assets get their own honest framing — a
   wrapper's risk is the custodian or the bridge, not a deployer's wallet. */
"use strict";

const ADDED3 = [
  {
    slug: "jitosol", sym: "JitoSOL", name: "Jito Staked SOL", mint: "J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn", cat: "defi",
    blurb: "JitoSOL is staked SOL with MEV tips baked in: a receipt token for Jito's validator stake, not a memecoin.",
    lede: "JitoSOL is a liquid staking token: you deposit SOL, Jito stakes it across its validator set, and you hold a token that keeps earning while it stays transferable. This page reads JitoSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Liquid staking solves a plain problem. Staked SOL is locked and cannot be sold or posted as collateral, so a liquid staking token keeps the stake working while giving you something you can move. JitoSOL is the largest of these on Solana, which makes it the one most often used as collateral in lending markets — worth remembering on the day everyone wants out at once.",
      "Jito's differentiator was MEV. Its block engine routes transactions and passes a share of the tips to stakers, so the yield is staking rewards plus tips rather than staking alone. The trade-off is dependence on one operator's infrastructure and one delegation policy, and on Solana's staking economics continuing to look the way they do today."
    ],
    watch: [
      ["Exchange rate, not price", "An LST's real value is its redemption rate in SOL, which only moves up. If the market price sits below that rate, you are watching a liquidity event rather than a change in the asset."],
      ["Discounts under stress", "Liquid staking tokens have traded below redemption value in past cascades, because supply arrives faster than buyers. The panel above prints the current price; read it next to the pool depth."],
      ["Delegation and MEV policy", "Where the stake goes and how the tips are split are governance decisions. Those changes are the real product updates here."],
      ["Depth", "Pools are deep by Solana standards. Size against the panel anyway, because depth is what makes the redemption rate reachable."]
    ],
    riskNote: "RugCheck's report above flags the mint authority on JitoSOL, and that is how a staking token works: it is minted on deposit and burned on redemption. The risks that matter are not contract-level — they are program risk in the stake pool, operator concentration, and the discount an LST takes when the queue to exit is longer than the book.",
    q3: ["Is JitoSOL the same as SOL?", "No. It is a receipt for staked SOL and is redeemable for slightly more than one SOL over time as rewards accrue, which is why its price drifts above SOL's. It is not a claim on Jito the company and it does not carry a vote."]
  },
  {
    slug: "msol", sym: "mSOL", name: "Marinade Staked SOL", mint: "mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So", cat: "defi",
    blurb: "mSOL is Marinade's staked SOL: the oldest liquid staking token on Solana and still the widest integrated.",
    lede: "mSOL is Marinade's liquid staking token — staked SOL that keeps trading while it earns. It has been on Solana since 2021, which gives it the longest public record of any LST. This page reads mSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Marinade spreads its stake across a large validator set through an open delegation strategy, and the MNDE token governs how that stake is allocated. mSOL is the receipt side of that arrangement: it can be redeemed for SOL at an exchange rate that rises as rewards accrue.",
      "Being first mattered. mSOL collected integrations with lending markets, pools and vaults that later tokens had to earn one at a time, and its holder base is the broadest of the older LSTs. It also means most of its supply has lived through several cycles, so its behaviour under stress is documented rather than imagined."
    ],
    watch: [
      ["Redemption rate", "The SOL-per-mSOL rate is the asset. Everything else is the market quoting that rate at a discount or a premium."],
      ["Pool depth", "The panel reads the deepest pool. Redemption at par takes time; selling into a pool takes depth."],
      ["Delegation votes", "Where Marinade points its stake decides decentralisation and rewards. Governance changes move both."],
      ["Relative yield", "mSOL competes with JitoSOL and the rest on yield. When the spread widens, stake migrates, and supply follows it."]
    ],
    riskNote: "mSOL's exposure is the stake pool program and the validator set beneath it. RugCheck's report above flags the mint authority, which is structural for any liquid staking token rather than a hidden printing press. A clean token report says nothing about whether the pool's code or its operator behaves.",
    q3: ["Why does mSOL cost more than SOL?", "Because it accrues rewards. One mSOL is redeemable for more SOL than it was issued against, so its SOL price drifts upward over time. When mSOL is quoted in dollars, part of the move you are watching is that accrual rather than a change in demand."]
  },
  {
    slug: "bsol", sym: "bSOL", name: "BlazeStake Staked SOL", mint: "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1", cat: "defi",
    blurb: "bSOL is SolBlaze's staked SOL: an LST that shares stake-pool rewards and a slice of MEV with holders.",
    lede: "bSOL is the liquid staking token of SolBlaze, a stake pool that passes both staking rewards and a share of MEV revenue to the pool. This page reads bSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "SolBlaze runs a stake pool with a twist: a portion of MEV revenue is routed back to the pool, so bSOL's yield is staking plus tips rather than staking alone. That made it a credible third option behind the two larger LSTs without needing to out-integrate them.",
      "The token itself is deliberately boring — an exchange rate that rises, and a redemption back to SOL. What changes about bSOL is decided off-chain by the operator: where the stake is delegated, which MEV arrangements are in place, and what the pool charges for its service."
    ],
    watch: [
      ["Exchange rate vs market price", "Compare the two. A gap is the market's view of how easy it is to redeem, not a change in the underlying stake."],
      ["MEV share", "The extra yield depends on SolBlaze's arrangements holding. If the share falls, bSOL's appeal falls with it."],
      ["Pool depth", "Smaller than the majors. The panel prints it; a large order will move it."],
      ["Sector discounts", "LSTs correlate in a selloff. When one trades at a discount, the others usually follow within hours."]
    ],
    riskNote: "RugCheck's report above shows bSOL with no authority flags, which is unusual for a staking token and worth noting. The exposure that remains is program and operator risk: a stake pool is code plus a delegation policy, and neither is something a token scanner can audit for you.",
    q3: ["What does bSOL earn?", "Staking rewards from the stake pool plus a share of MEV that SolBlaze routes back to it. The exchange rate in the panel is the compounded result; the yield is not fixed and moves with network conditions and with how much MEV the pool captures."]
  },
  {
    slug: "inf", sym: "INF", name: "Infinity", mint: "5oVNBeEEQvYi1cX3ir8Dx5n1P7pdxydbGF2X4TxVusJm", cat: "defi",
    blurb: "INF is Sanctum's Infinity pool token: one receipt for a basket of many liquid staking tokens.",
    lede: "INF is Sanctum Infinity's pool token — a single receipt for a basket of Solana liquid staking tokens, redeemable into one of them under the pool's rules. That is a different shape of asset from a single-validator LST. This page reads INF's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Sanctum's idea was to make liquid staking tokens interchangeable. Its Infinity pool holds many of them and issues INF, which can be redeemed into whichever one you want, subject to what the pool allows. The effect is to turn a fragmented market of small staking tokens into one liquid asset.",
      "The consequence is that INF's value follows an index rather than one operator. Its risks are distributed the same way: you are exposed to the pool's code and to every LST inside it, including the small ones whose own liquidity is thin. Diversification here is real, and so is the complexity."
    ],
    watch: [
      ["Pool composition", "Which LSTs sit in the basket decides what you own. The composition changes as deposits and redemptions arrive."],
      ["Redemption route", "INF is only as liquid as the tokens it can be redeemed into. Read the terms rather than assuming par."],
      ["Price vs the basket", "A premium or discount to the underlying LSTs is the market's estimate of how easy that redemption is."],
      ["Depth", "The panel reads the deepest pool. Compare it with the size you intend to trade."]
    ],
    riskNote: "RugCheck's report above flags the mint authority, which a pool token needs in order to mint and burn as deposits move. The specific concern with INF is composition: you hold a claim on many LSTs at once, so the weakest link in the basket is part of your exposure even though the token itself reads clean.",
    q3: ["Is INF a staking token for one validator?", "No. It is a pool token from Sanctum's Infinity programme that represents a basket of liquid staking tokens, and redeeming it returns one of them according to the pool's rules. That makes it more diversified than a single LST and harder to reason about at a glance."]
  },
  {
    slug: "jlp", sym: "JLP", name: "Jupiter Perps", mint: "27G8MtK7VtTcCHkpASjSDdkWWYfoqT6ggEuKidVJidD4", cat: "defi",
    blurb: "JLP is the Jupiter Perps liquidity token: LPs earn trading fees and take the other side of every leveraged trade.",
    lede: "JLP is the liquidity provider token of Jupiter Perpetuals. Holders supply the basket that traders bet against — SOL, ETH, BTC and stablecoins — and earn fees for it, while carrying the profit and loss of the traders on the other side. This page reads JLP's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "A perpetuals venue needs a counterparty. Jupiter's answer was a tokenised pool: deposits of major assets become JLP, traders open leveraged positions against it, and the pool collects fees and keeps what traders lose. When traders win, the pool pays.",
      "That makes JLP a bet on the venue's flow and on its traders being, on average, worse than the fees they pay. It also means the token can fall for reasons that have nothing to do with Solana: one large, well-placed position is a loss the pool absorbs, and the panel's price is the market's running estimate of that ledger."
    ],
    watch: [
      ["Fees against trader PnL", "The pool's income is fees minus what traders take out. Both numbers are published by the venue and both move the token."],
      ["Basket composition", "How much of the pool is SOL, ETH, BTC or stable changes what a market move does to JLP."],
      ["Utilisation limits", "Caps on open interest are the venue's brake. When they bind, JLP's risk stops growing and so does its fee income."],
      ["Custody and admin keys", "A pool token depends on the program and on whoever can change its parameters. Read who that is."]
    ],
    riskNote: "RugCheck's report above shows JLP with both a mint authority and a freeze authority, which is part of its admin design rather than a bug — read it as a statement about who can act on the token. The market risk is separate and larger: the pool is the counterparty to leveraged traders, and it pays when they are right.",
    q3: ["Does JLP track SOL?", "Only partly. The pool holds a basket of SOL, ETH, BTC and stablecoins, so its price follows a blend, and it also moves with the pool's trading PnL. Fees accrue to holders over time; a bad week can take more out than a month of fees brings in."]
  },
  {
    slug: "met", sym: "MET", name: "Meteora", mint: "METvsvVRapdj9cFLzq4Tr43xK4tAjQfwX76z3n6mWQL", cat: "defi",
    blurb: "MET is Meteora's token: the governance asset of the DLMM and dynamic-AMM venues most new pools launch into.",
    lede: "MET is the token issued by Meteora, the Solana AMM suite whose DLMM pools are where a large share of new memecoin liquidity ends up. This page reads MET's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Meteora runs two pool designs. DLMM prices liquidity in discrete bins, which is efficient for assets that trend in one direction, and its dynamic AMM adjusts fees with volatility. Both are infrastructure that works without a token, which is exactly the question a token holder has to answer.",
      "The case for the token is that fee revenue and the launch business around the venue can be directed at it: buybacks, incentives, or a cut of platform fees. Whether that happens is governance and published terms, not something the contract enforces, so read the terms before the chart."
    ],
    watch: [
      ["Fee revenue", "The venue earns from pools it hosts. That number, not the token's own trading, is the business."],
      ["Where value accrues", "A token has to be connected to the fees to be worth anything beyond governance. Look for the mechanism, not the announcement."],
      ["Emissions", "Incentive programmes pay in the token and dilute it. Check what is scheduled."],
      ["Pool depth against market cap", "The panel prints a real pool, but the market cap in the same panel is larger than the depth by a wide margin."]
    ],
    riskNote: "RugCheck's report above is clean at the token level. MET's risk is the gap between a venue that genuinely earns fees and a token that may or may not be entitled to them. No rug checker can see that link, and neither can this page — it is a question for the project's published terms.",
    q3: ["Is this the official Meteora token?", "It is the mint Jupiter's verified token list carries as Meteora, METvsvVRapdj9cFLzq4Tr43xK4tAjQfwX76z3n6mWQL, and the one the panel above reads. Before treating any address as official, compare it with the one Meteora publishes itself — tickers are not unique on Solana."]
  },
  {
    slug: "ore", sym: "ORE", name: "ORE", mint: "oreoU2P8bN6jkk3jbaiVxYnG1dCXcYxwhwyK9jSybcp", cat: "defi",
    blurb: "ORE is a mined token: supply comes out of a proof-of-work-like game on Solana instead of a presale.",
    lede: "ORE has to be mined. Instead of a presale or an airdrop, supply is released by a program that pays participants who lock capital and win a round on a grid. This page reads ORE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The design borrows Bitcoin's shape: a fixed emission schedule, a mining process with a real cost, and no team allocation minted up front. On Solana the cost is opportunity cost — SOL locked in a miner account — rather than electricity, and each round pays whoever lands on the winning square.",
      "That gives ORE something most Solana tokens do not have: a supply curve anyone can compute and a holder base made up mostly of people who paid to acquire it. It also ties the token to mining economics, because when the reward stops covering the lock, miners leave and the float stops growing."
    ],
    watch: [
      ["Emission schedule", "The schedule is fixed and public. The supply in a year is knowable today, which is rare in this cluster."],
      ["Mining economics", "The reward has to beat the cost of locking capital. That spread decides whether the network keeps working."],
      ["Holder concentration", "A mined token with a small circulating float is concentrated by construction. The rows above show how much."],
      ["Depth", "The pool is modest. Read the panel before sizing anything."]
    ],
    riskNote: "RugCheck's report above lists a live mint authority and high holder concentration, both real features of a mined token with a small float. The larger question is not contract-level: it is whether the mining game keeps paying enough to hold capital in it once the novelty has passed.",
    q3: ["How is ORE created?", "By mining: participants lock SOL in a miner account and compete in rounds that award ORE to a winning square on a grid. There was no presale, the emission schedule is fixed, and the supply curve can be calculated rather than trusted."]
  },
  {
    slug: "dbr", sym: "DBR", name: "deBridge", mint: "DBRiDgJAMsM95moTzJs7M9LnkGErpbv9v6CUR1DXnUu5", cat: "defi",
    blurb: "DBR is deBridge's token: a cross-chain network that settles intent-based transfers instead of wrapping assets.",
    lede: "DBR is the token of deBridge, a protocol that moves value between Solana and other chains through signed intents rather than locked-and-minted wrappers. This page reads DBR's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Most bridges hold your asset on one chain and mint a representation on the other. deBridge's design takes a different route: a taker delivers the asset on the destination chain and is repaid from the source side, so what arrives is the native asset rather than an IOU. The validators that sign those settlements are what the token is meant to govern and secure.",
      "The economics are the usual infrastructure problem. Fees are small, volume is cyclical, and the token competes with routes that charge nothing visible. DBR's price therefore tracks how much cross-chain flow the protocol captures more than anything the team says about it."
    ],
    watch: [
      ["Cross-chain volume", "Settlement volume is the revenue base. It moves with the market and with which chains are active."],
      ["Security record", "A bridge is a target. One exploit anywhere in the sector reprices the category."],
      ["Unlocks and incentives", "Tokens released on a schedule or paid to users add supply. Know the dates."],
      ["Depth", "The panel reads the deepest pool. Compare it with the position you have in mind."]
    ],
    riskNote: "RugCheck's report above is clean at the token level, and for a bridge token that is the smaller half of the question. The risk is category risk: bridges are attacked, and a clean contract on Solana does not tell you whether the signing set or the settlement logic is sound.",
    q3: ["How is deBridge different from a wrapped-asset bridge?", "A wrapped bridge locks an asset on one chain and issues a representation on the other, so you end up holding an IOU. deBridge has a taker deliver the real asset on the destination chain and settles the taker on the source side, which removes the wrapper but adds a counterparty who must fill."]
  },
  {
    slug: "layer", sym: "LAYER", name: "Solayer", mint: "LAYER4xPpTCb3QL8S9u41EAhAX7mhBn8Q6xMTwY2Yzc", cat: "defi",
    blurb: "LAYER is Solayer's token: restaking on Solana plus a hardware-accelerated chain, with most volume off-chain.",
    lede: "LAYER is the token of Solayer, a Solana restaking protocol that lets staked SOL secure additional services, and of the chain being built alongside it. This page reads LAYER's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Restaking reuses the economic security of an existing stake. You delegate SOL, and the same capital is made available to secure other protocols, which pay for the privilege. Solayer applies that to Solana, where the staked base is large and the services wanting security keep arriving.",
      "The token is meant to govern that market and its incentives. A large share of LAYER's trading happens on centralised exchanges, so the on-chain pool in the panel above is much thinner than the market cap suggests — a distinction worth internalising before you judge an asset's liquidity from the depth of one pool."
    ],
    watch: [
      ["Total restaked", "The protocol's whole case is the amount of stake pointed at it. That number is public."],
      ["Fee or reward flow", "Restaking only matters to the token if some of the payment reaches it. Look for the mechanism."],
      ["On-chain depth vs market cap", "The gap between them is the story of this page: thin pools, large paper value."],
      ["Execution", "Restaking plus a new chain is two hard projects at once. Judge them separately."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority and freeze authority plus concentrated holders, and the panel's own liquidity is thin. That combination makes the on-chain price easy to move. It is not evidence of fraud; it is evidence of a shallow book that a single order can shift.",
    q3: ["Why is LAYER's on-chain liquidity so small?", "Because most of its volume trades on centralised exchanges. The Solana pools read above are a fraction of the market, so a large order on-chain moves the price far more than the same order on an exchange. Depth here describes the pool, not the asset."]
  },
  {
    slug: "mnde", sym: "MNDE", name: "Marinade", mint: "MNDEFzGvMt87ueuHvVU9VcTqsAP5b3fTGPsHuuPA5ey", cat: "defi",
    blurb: "MNDE votes on where Marinade points its stake: governance over real capital, not a meme.",
    lede: "MNDE is the governance token of Marinade, the liquid staking protocol behind mSOL. Votes decide how the protocol's stake is delegated across validators, which gives it a direct line to where a large amount of SOL actually goes. This page reads MNDE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Marinade's stake is directed by an open delegation strategy that MNDE holders can change. That is a real lever: validator rewards, decentralisation and the protocol's own fee take all follow from it, and the votes are public.",
      "What the token is worth has never been obvious, and it is honest to say so. Governance over a fee stream is worth what the market thinks that stream is worth, and staking fees are a thin percentage of rewards. MNDE trades as an option on that being repriced, not as a yield."
    ],
    watch: [
      ["Delegation votes", "Every vote changes which validators receive stake. Read them as the product."],
      ["mSOL share", "Marinade's importance follows mSOL's share of staked SOL. If that shrinks, so does the thing being governed."],
      ["Fee switches", "Any change to what the protocol charges is a direct change to the value case."],
      ["Depth", "A modest pool. The panel prints it."]
    ],
    riskNote: "RugCheck's report above flags holder concentration, which is ordinary for a governance token handed out over years. The risk is not contract-level: it is that governance rights over thin fees may not be worth the market cap the market assigns them on a good day.",
    q3: ["What does MNDE actually control?", "The delegation strategy of Marinade's stake pool — which validators receive the protocol's stake — and parameters around its fee and reward distribution. It does not give holders a claim on the SOL behind mSOL, which belongs to the people who deposited it."]
  },
  {
    slug: "me", sym: "ME", name: "Magic Eden", mint: "MEFNBXixkEbait3xn9bkm8WsJzXtVsaJEn4c8Sam21u", cat: "defi",
    blurb: "ME is Magic Eden's token: a multi-chain marketplace and wallet trying to turn trading into a reward.",
    lede: "ME is the token of Magic Eden, the NFT marketplace that grew from Solana into Bitcoin ordinals, Ethereum and its own wallet. This page reads ME's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Marketplaces are a fee business with brutal competition, and Magic Eden's answer was to become multi-chain and attach a token to trading: rewards for using the venue, plus a governance claim on how those rewards are handed out.",
      "The token still has to compete with the fact that marketplaces can switch incentives off whenever they choose. Its long-run value depends on volume that stays after the rewards stop, and that is the part no chart shows."
    ],
    watch: [
      ["Marketplace volume", "Fees follow volume. Watch the venue's trading, not the token's own tape."],
      ["Reward emissions", "Incentives pay in the token and dilute it. When a programme ends, the volume it bought usually ends with it."],
      ["Cross-chain mix", "Ordinals and Ethereum trading are a different business from Solana NFTs, with different competitors."],
      ["Depth", "The panel reads a modest pool for a token with a long holder list."]
    ],
    riskNote: "RugCheck's report above flags holder concentration and a single large holder, which is what a token distributed to early users and backers looks like. Beyond that, ME inherits the NFT cycle: marketplace volume on Solana is a fraction of its peak, and a token tied to fees inherits that arithmetic.",
    q3: ["Is ME the same as the Magic Eden marketplace?", "No. The marketplace is the product; ME is a token that rewards trading on it and carries governance rights. Holding ME does not give you a share of the company, and the marketplace can change or end its reward programme."]
  },
  {
    slug: "mplx", sym: "MPLX", name: "Metaplex Token", mint: "METAewgxyPbgwsseH8T16a39CQ5VyVxZi9zXiDPY18m", cat: "defi",
    blurb: "MPLX is Metaplex's token: the protocol that standardised Solana NFTs and now charges for creating assets.",
    lede: "MPLX is the token of Metaplex, whose programs define how most Solana NFTs and a good deal of token metadata are stored. Every mint you scan on this site is likely described by a Metaplex account. This page reads MPLX's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Metaplex became a standard: Token Metadata first, then Core, then a set of programs for candy machines, auctions and compressed assets. Standards are sticky, which is why the protocol outlived several marketplaces built on top of it.",
      "Its revenue is tied to protocol fees on creation and updates rather than to trading volume. That makes it a quieter business than a marketplace and a more durable one, though the fee base shrinks when fewer new assets are being minted."
    ],
    watch: [
      ["New asset creation", "A metadata standard earns on new mints. That number tracks the NFT cycle, not the roadmap."],
      ["Program fee flow", "Fees have to reach the token to matter. Check the mechanism rather than the announcement."],
      ["Core adoption", "A newer standard replacing an older one is good for the protocol and disruptive for the integrations around it."],
      ["Depth", "The panel reads a pool larger than most DeFi tokens its size."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority and holder concentration. The real exposure is demand: a metadata standard is paid per new asset, and new assets follow the NFT cycle rather than any governance decision the token holder can influence.",
    q3: ["What does Metaplex do?", "It publishes the on-chain programs that store NFT and token metadata on Solana, including Token Metadata and the newer Core standard. Most Solana NFTs are described by a Metaplex account, which is why the protocol survived the marketplaces that used it."]
  },
  {
    slug: "zbcn", sym: "ZBCN", name: "Zebec Network", mint: "ZBCNpuD7YMXzTHB2fhGkGi78MNsHGLRXUhRewNRm9RU", cat: "defi",
    blurb: "ZBCN is Zebec's token: streaming payments and a card, aimed at paying people by the second.",
    lede: "ZBCN is the token of Zebec Network, which builds streaming payments — money that moves continuously instead of arriving in monthly lumps — plus a card and payroll products on top. This page reads ZBCN's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Streaming pay is a genuine primitive: a salary that accrues per second, a subscription that stops when you stop using it, a treasury payout that releases on a schedule. Zebec puts that on-chain and connects it to a spendable card, which is where most similar projects stop.",
      "The token sits inside that flow as an incentive and a fee medium, which is both its use and its weakness. Payments work without a speculative token, so the price mostly reflects how much of the flow is routed through it."
    ],
    watch: [
      ["Payment volume", "The product's usage is the only real fundamental. Look for processed volume, not users."],
      ["Card and payroll adoption", "A card turns a stream into something spendable. Merchant and employer uptake is what decides it."],
      ["Token utility changes", "Any rework of how ZBCN is used in the flow is a direct change to the case."],
      ["Depth", "A modest pool against a large nominal market cap."]
    ],
    riskNote: "RugCheck's report above flags holder concentration and a single large holder, common for a token distributed to early backers. The market risk is adoption: payment products live or die on employers and merchants using them, and that does not appear on-chain.",
    q3: ["What is streaming payment?", "Money that accrues continuously instead of arriving in one transfer. An employee on a salary stream can withdraw whatever has accrued so far, second by second, instead of waiting for payday; Zebec builds that on-chain and pairs it with a card so the balance can be spent."]
  },
  {
    slug: "geod", sym: "GEOD", name: "Geodnet Token", mint: "7JA5eZdCzztSfQbJvS8aVVxMFfd81Rs9VvwnocV1mKHu", cat: "defi",
    blurb: "GEOD is a DePIN token: rewards for running GPS correction stations that make positioning centimetre-accurate.",
    lede: "GEOD is the token of GEODNET, a physical network of GPS reference stations whose corrections give devices centimetre-level positioning instead of metres. This page reads GEOD's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "A network like this needs hardware in fields: receivers that compare satellite signals against a surveyed location and broadcast the error, so nearby devices can correct theirs. GEODNET pays the operators of those stations and sells the corrections to customers — surveyors, drones, agriculture and autonomous equipment.",
      "That makes it one of the few crypto designs where the token is tied to a verifiable physical service with paying customers. It is also slow: stations take time to install, coverage is regional, and revenue grows at the speed of industrial adoption rather than the speed of a timeline."
    ],
    watch: [
      ["Station count and coverage", "Coverage maps are published. Density in the places customers care about is what sells the service."],
      ["Paid subscriptions", "Revenue, not devices. A station earns only if someone buys the correction stream."],
      ["Emissions against revenue", "The network pays operators in GEOD. If the payment outruns the revenue in, the token carries the difference."],
      ["Depth", "A thin pool for the market cap; the panel prints it."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority, which is how the network pays station operators. The exposure here is execution rather than contract risk: coverage and paying customers decide the business, and neither is visible in a token scan.",
    q3: ["What is RTK correction?", "Real-time kinematic positioning. A fixed station with a surveyed location measures the error in satellite signals and broadcasts a correction, letting a nearby receiver compute its position to centimetres rather than metres. GEODNET's stations do this and sell the stream; GEOD is how operators are paid."]
  },
  {
    slug: "2z", sym: "2Z", name: "DoubleZero", mint: "J6pQQ3FAcJQeWPPGppWRb4nM8jU3wLyYbRrLh7feMfvd", cat: "defi",
    blurb: "2Z is DoubleZero's token: a private fibre network built to cut blockchain latency and jitter.",
    lede: "2Z is the token of DoubleZero, which is building a dedicated network of fibre links and switches so that blockchains and their validators can talk with lower latency and less jitter than the public internet allows. This page reads 2Z's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Blockchains are latency-sensitive in ways that surprise people: block times, leader schedules and vote timing all interact with how fast a packet crosses the world. DoubleZero's approach is to operate capacity and sell it as a service to validators and other users who need a predictable path.",
      "The token pays contributors of links and bandwidth and is used to buy access to the network. It is infrastructure in the plainest sense, so its value depends on how many users need the latency and will pay for it rather than routing over the open internet for free."
    ],
    watch: [
      ["Links and cities live", "The map is the product. Count the routes that actually carry traffic."],
      ["Validator adoption", "Validators are the natural first customer. Their participation is measurable."],
      ["Revenue against emissions", "A capital-intensive network has to earn its keep. Compare what comes in with what is paid out."],
      ["Depth", "The panel reads a pool that is real but modest against the market cap."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority, normal for a network that pays contributors. The risk is commercial: a private network is expensive to run and competes with a free public one, so adoption has to be earned route by route.",
    q3: ["Why would a blockchain need its own network?", "Because the public internet routes packets unpredictably, and validators care about the worst case as much as the average. A dedicated path can hold latency and jitter far lower, which matters for leader schedules, voting and anything with a deadline measured in milliseconds."]
  },
  {
    slug: "skr", sym: "SKR", name: "Seeker", mint: "SKRbvo6Gf7GondiT3BbTfuRDPqLWei4j2Qy2NPGZhW3", cat: "defi",
    blurb: "SKR is Solana Mobile's Seeker token: the crypto-native phone's ecosystem currency and airdrop.",
    lede: "SKR is the token attached to Seeker, the Solana Mobile phone that followed the Saga. It is meant to carry the ecosystem around the device — apps, rewards and governance — rather than being a phone accessory. This page reads SKR's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Solana Mobile's first phone sold out largely because of one airdrop; the second was designed with a token in mind from the start. SKR was distributed to device owners and is tied to the dApp store and to the incentives that keep developers building for it.",
      "The bet is that a phone with a built-in wallet, a seed vault and a curated store finds a market beyond enthusiasts. The token funds that and rewards the people using it, which also means its demand is tied to how many devices are in daily use rather than how many were sold."
    ],
    watch: [
      ["Devices in use", "Shipped units are a one-off; daily use is the number that decides whether the ecosystem survives."],
      ["dApp store activity", "A curated store is only worth curating if apps ship and people install them."],
      ["Emissions and unlocks", "Airdrops and incentives add supply on a schedule. Know what is coming."],
      ["Depth", "The panel reads a modest pool. A phone ecosystem is not a liquidity provider."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority and heavy holder concentration. The market risk is hardware: phone ecosystems either reach a self-sustaining developer base or quietly stop shipping, and a token cannot fix a device that people stop carrying.",
    q3: ["What is Seeker?", "Solana Mobile's second phone, the successor to Saga. It runs a crypto-native Android build with a built-in wallet and a curated dApp store, and SKR is the token distributed to its owners and used across that ecosystem."]
  },
  {
    slug: "arx", sym: "ARX", name: "Arcium", mint: "ARXwZkNAtzPfdcoqQiduJn8EPv9fKiDfGn2KyggyDrFs", cat: "defi",
    blurb: "ARX is Arcium's token: encrypted computation on a network of nodes that never see the plaintext.",
    lede: "ARX is the token of Arcium, a network for encrypted computation: work runs across several nodes using multi-party computation so that no single machine sees the data in the clear. This page reads ARX's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Most smart contracts are public by construction. Arcium's pitch is the opposite: let an application compute on data that stays secret — an order book that hides orders, a risk check over private records, a game with hidden state — and still settle the result on-chain.",
      "The token pays the nodes that do the computation and coordinates the network around them. It is a hard technical sell with a real use case, and the open question is whether developers build on it before the incentives paying for the nodes run down."
    ],
    watch: [
      ["Applications live", "Confidential computing needs a product people use. Count the applications, not the partnerships."],
      ["Node count and security", "MPC security depends on how many independent nodes a computation is spread across."],
      ["Emissions", "Node payments come from the token. That is supply hitting the market on a schedule."],
      ["Depth", "The panel reads a pool that is thin next to the market cap."]
    ],
    riskNote: "RugCheck's report above flags high holder ownership and concentration. Confidential computing is also a young field with real throughput limits: no token price changes how much arithmetic a cluster can do per second, and applications have to fit inside that.",
    q3: ["What does multi-party computation protect?", "It lets several parties compute a result together without any one of them seeing the inputs. In Arcium's design the nodes running a computation never hold the plaintext, so breaching one node does not expose the data being processed."]
  },
  {
    slug: "bp", sym: "BP", name: "Backpack", mint: "BPxxfRCXkUVhig4HS1Lh7kZqV6SPJhzfEk4x6fVBjPCy", cat: "defi",
    blurb: "BP is Backpack's token: the exchange and wallet built by the team behind Mad Lads.",
    lede: "BP is the token of Backpack, the exchange and self-custody wallet built by the team behind the Mad Lads collection. This page reads BP's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Backpack started as a wallet with an unusual focus on key management and grew into an exchange with a compliance-first posture, including licensed operations rather than an offshore shell. The token is meant to link the two halves through fee rewards and governance.",
      "Exchange tokens are a well-understood shape: they trade at a multiple of the venue's business and carry the venue's regulatory risk. BP is young in that comparison, so more of its value sits in volume it has not yet booked than in history it has."
    ],
    watch: [
      ["Exchange volume", "Fees follow volume. The venue's numbers matter more than the token's chart."],
      ["Rewards to holders", "Fee sharing or buybacks are the mechanism, if there is one. Read how it is funded."],
      ["Licensing and jurisdiction", "A compliant venue is a slower one and a safer one. Both are priced."],
      ["Depth", "The panel prints a real pool; the market cap is far larger than it."]
    ],
    riskNote: "RugCheck's report above shows a live mint authority and freeze authority plus concentrated top holders, which is what an exchange token with admin controls looks like. The larger risk is the venue itself: an exchange token is a claim on a regulated business, and that business can be curtailed by a regulator.",
    q3: ["Is BP a share of Backpack?", "No. It is a token that carries rewards and governance rights. It is not equity and it does not give you a claim on the exchange's assets; an exchange token is a bet on the venue's business rather than ownership of it."]
  },
  {
    slug: "cbbtc", sym: "cbBTC", name: "Coinbase Wrapped BTC", mint: "cbbtcf3aa214zXHbiAZQwf4122FBYbraNdFqgw4iMij", cat: "defi",
    blurb: "cbBTC is Coinbase's wrapped bitcoin on Solana: custodial, redeemable, and a different trust model from a bridge.",
    lede: "cbBTC is Coinbase Wrapped BTC, a token that stands for bitcoin held by Coinbase. On Solana it is the shortest route from a Coinbase balance into lending and liquidity. This page reads cbBTC's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "There are two ways to get bitcoin onto Solana: a bridge that locks BTC in a contract, or a custodian that holds it and issues a token. cbBTC is the second. You trust Coinbase to hold the coins and to redeem them, and in exchange you skip the bridge contract entirely.",
      "That trade is the whole page. A custodial wrapper is simpler to explain and different to audit: one entity controls the balance sheet and can act on the token, and the peg depends on that entity rather than on a program. The premium or discount in the panel is the market pricing that dependency."
    ],
    watch: [
      ["Peg against BTC", "A wrapper should trade at par minus a small friction. A widening discount is the market losing faith in redemption, not a sale."],
      ["Redemption terms", "Read who can redeem, in what size and with what delay. The peg exists only as far as that door is open."],
      ["Issuer attestations", "The backing is a balance sheet, and a balance sheet is a claim rather than a proof. Check what the issuer publishes and how often."],
      ["Depth", "The panel reads the deepest Solana pool, which is large enough for retail size and not for more."]
    ],
    riskNote: "RugCheck's report above flags a live mint and freeze authority, and for a custodial wrapper that is the point: the issuer can mint and can freeze. A clean rug-check score is not a statement about the custodian's reserves, its willingness to redeem, or the legal terms attached to the token.",
    q3: ["Is cbBTC the same as bitcoin?", "No. It is a token issued by Coinbase that is backed by bitcoin it holds and redeemable under its terms. You are holding a claim on a custodian rather than bitcoin itself, and that custodian can act on the token in ways a self-custodied coin cannot be acted on."]
  },
  {
    slug: "eth", sym: "ETH", name: "Wrapped Ether", mint: "7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs", cat: "defi",
    blurb: "This ETH is Wormhole-wrapped ether on Solana: the canonical bridged version, and a lesson in what canonical means.",
    lede: "This ETH is the Wormhole (Portal) wrapped ether — ether from Ethereum represented on Solana by a bridge rather than by a custodian. This page reads its live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Wormhole's model is lock and mint: tokens are held by the bridge's contracts on the source chain, and an equivalent is minted here by a set of guardians attesting to the deposit. Redeem by burning here and releasing there.",
      "That makes the token a claim on the bridge's honesty and its code, which is why the sector's history matters. Wormhole was exploited in 2022 for a large amount of unbacked wrapped ether before the hole was patched and the shortfall filled. The asset recovered; the lesson — a wrapped token is only as good as its bridge — did not change."
    ],
    watch: [
      ["Peg against ether", "Compare this price with the ETH you would get on Ethereum. The gap is bridge risk being priced."],
      ["Bridge security", "Every wrapped asset inherits its bridge's incident history. That history is public and worth reading."],
      ["Guardian set", "Who attests to deposits decides how decentralised the bridge really is."],
      ["Depth", "Real liquidity, thinner than the market cap suggests. Read the panel."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority that belongs to the bridge's minting process. The risk that matters is the bridge: a wrapped asset's peg is a promise made by a program and a guardian set, and a token scan cannot audit either of them.",
    q3: ["Which wrapped ether is this?", "The Wormhole (Portal) version, mint 7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs. Several wrapped ethers exist on Solana from different eras and issuers, including the legacy Sollet ETH; they are different assets with different redemption routes."]
  },
  {
    slug: "eurc", sym: "EURC", name: "EURC", mint: "HzwqbKZw8HxMN6bF2yFZNrht3c2iXXzpKcFu7uBEDKtr", cat: "defi",
    blurb: "EURC is Circle's euro on Solana: a regulated stablecoin with published reserves and a freeze list.",
    lede: "EURC is Circle's euro-denominated stablecoin on Solana, the euro counterpart of USDC and issued under the same framework. This page reads EURC's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "A euro stablecoin on a dollar-heavy chain is useful precisely because so much of crypto is denominated in dollars: paying a European supplier, holding euro without a bank, hedging without leaving the chain. EURC provides that without a synthetic euro or a lending position.",
      "It is also a regulated instrument, so the rules are explicit. Reserves are published, redemption is at par with the issuer, and addresses can be frozen on a lawful request. Those are features of the design rather than flaws, and they are part of why the peg holds."
    ],
    watch: [
      ["Peg against the euro", "A fiat token should trade at par. Persistent deviation is the market pricing issuer risk."],
      ["Reserve reports", "The backing is a published attestation, not an on-chain pool. Read the latest one."],
      ["Freeze actions", "The issuer can freeze. Track how often that power is used, because it is the main departure from self-custody."],
      ["Depth", "A real pool for a stablecoin, far smaller than USDC's. Check slippage before a large swap."]
    ],
    riskNote: "RugCheck's report above is clean, and the mint authority that exists belongs to Circle's issuance process. The risk with any fiat token is issuer and regulatory risk: the peg depends on reserves and on the issuer's ability to redeem, not on the contract on Solana.",
    q3: ["Is EURC the same as a euro in a bank?", "No. It is a token issued by Circle, redeemable for euros under its terms and backed by reserves it reports. It carries issuer risk instead of bank risk, and the issuer can freeze tokens in a way a bank deposit cannot be reached without legal process."]
  },
  {
    slug: "soeth", sym: "soETH", name: "Sollet Wrapped Ether", mint: "2FPyTwcZLUg1MDrwsyoP4D6s1tM7hAkHYRjkNb5w6Pxk", cat: "defi",
    blurb: "soETH is a Sollet-era wrapped ether: a live example of a wrapper whose redemption door closed.",
    lede: "soETH is Wrapped Ethereum (Sollet) — ether wrapped by the Sollet bridge in the early days, before the current generation of bridges existed. It still trades. This page reads its live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Sollet was the first wallet many Solana users had, and its bridge was how early DeFi got dollars and ether onto the chain. When that bridge was wound down, the wrapped assets it had issued stayed in circulation as tokens without a working route back to what they were named after.",
      "That is what makes this page worth reading. soETH is a real, trading example of the thing every wrapped-token page warns about: a token named after an asset, quoted against it, and not exchangeable for it. Compare its price in the panel with the Portal ether on the same site — the gap is the market pricing that missing door, every minute."
    ],
    watch: [
      ["Discount against ETH", "The gap to real ether is the whole story. It widens when holders want out and there is no exit."],
      ["Redemption route", "Ask who, if anyone, will take it. Without a program, the answer is a market maker's price."],
      ["Pool depth", "A small pool with years of history. The panel prints what is left of it."],
      ["Legacy asset risk", "Old wrappers attract copycats and false claims that the bridge is reopening. Verify anything you are told about it."]
    ],
    riskNote: "RugCheck's report above flags a live mint authority and top-holder concentration. The bigger fact is structural: the programme that issued this token is dormant, so its value rests on a market's willingness to trade it rather than on backing anyone can redeem.",
    q3: ["Can I redeem soETH for ether?", "Not through the original bridge, which is not the route it once was. Treat it as a legacy token that trades on its own rather than as a claim you can settle; anyone offering to redeem it is asking you to trust them personally, not a program."]
  },
  {
    slug: "ava", sym: "AVA", name: "Ava AI", mint: "DKu9kykSfbN5LBfFXtNNDPaX35o4Fv6vJ9FKk7pZpump", cat: "ai",
    blurb: "AVA is an AI-agent token: an agent that reads markets and posts, with a token attached to the ecosystem.",
    lede: "AVA is the token of an AI agent platform — software that watches markets, writes about them, and in some configurations acts on-chain. This page reads AVA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The promise of this sector is that a model with a wallet and a timeline can do research continuously at almost no marginal cost. What has actually shipped so far is a lot of agents that post, a few that trade, and a token attached to nearly all of them.",
      "AVA's version is a platform for those agents, with a token that funds the ecosystem and is used inside it. Whether that becomes a product or stays a mascot is the question every token in the sector faces, and usage is the only honest way to answer it."
    ],
    watch: [
      ["Agent usage", "How many people use the agents, and for what? A demo is not usage."],
      ["Token utility", "The token has to do something inside the product. Look for the mechanism, not the roadmap."],
      ["Treasury and team wallets", "AI-agent projects often hold large unlocked positions. The holder rows above show how large."],
      ["Depth", "The panel reads a real pool for a token this size, which is better than most of its peers."]
    ],
    riskNote: "RugCheck's report above flags holder concentration typical of a launchpad token. AI-agent tokens are also the sector where a token can outlive its product by a year, so check that the agents do something before reading the chart as agreement.",
    q3: ["What does the AVA token do?", "It funds an AI-agent platform and is used inside it: the token is attached to agents that produce research and content, and to the ecosystem around them. It is not a claim on the model or on revenue the agents generate unless the project states that explicitly."]
  },
  {
    slug: "useless", sym: "USELESS", name: "USELESS COIN", mint: "Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk", cat: "meme",
    blurb: "USELESS is the anti-utility meme: a coin whose only claim is that it has no claim.",
    lede: "USELESS is a Solana meme that made its lack of utility the product. No roadmap, no product, no promise — the ticker is the joke. This page reads USELESS's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "By the time it launched, the market was saturated with tokens claiming to be infrastructure, so a coin that admitted it was nothing found an audience. The honesty is the marketing: every other token gets accused of being useless, and this one agrees first.",
      "As an asset it is pure sentiment with a wide holder base and, by meme standards, real depth. That combination makes it slower to move and slower to die than the average launch, which is as close to a fundamental as this category offers."
    ],
    watch: [
      ["Holder count", "A wide base is what keeps a meme from being one wallet's exit. The rows above show the shape."],
      ["Depth", "Real for a meme, thin in absolute terms. Size accordingly."],
      ["Meme output", "New formats keep the joke alive. When the timeline stops making variations, the bid stops."],
      ["Sector rotation", "Memes run in packs. USELESS follows the basket more often than it leads."]
    ],
    riskNote: "RugCheck's report above is clean, with no authority flags and a wide holder base. The exposure is the category: a token with no utility is priced entirely by attention, and attention is the one input nobody can hedge.",
    q3: ["Why would anyone buy a useless coin?", "For the same reason people buy any meme: the joke is shared, the ticker is recognisable, and there is a market to sell into. It is a sentiment trade rather than an investment, and the honest version of the pitch says so."]
  },
  {
    slug: "jellyjelly", sym: "jellyjelly", name: "jelly-my-jelly", mint: "FeR8VBqNRSUD5NtXAj2n3j1dAHkZHfyDktKuLXD4pump", cat: "meme",
    blurb: "jellyjelly is a token tied to a short-video social app: attention measured, then priced.",
    lede: "jellyjelly is a Solana token attached to a short-video social app of the same name — the pattern where a product grows first and a token is issued on top of it. This page reads its live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The app is the pitch: short clips, a feed, and a token that rewards the people making and watching. That is a model with a real growth loop if the feed works, and a very familiar failure mode if the rewards are the only reason anyone opens it.",
      "For a trader the token is a proxy for app usage. That is measurable, just not on-chain — downloads, retention and how much of the timeline is spent in the app — and it is the number to watch rather than the token's own momentum."
    ],
    watch: [
      ["App usage", "The product's attention is the only real fundamental. Check it before the chart."],
      ["Reward emissions", "If the token pays for engagement, some of that engagement is bought. Read the programme."],
      ["Product and token alignment", "The app can keep running while the token does not. Check who is committed to which."],
      ["Depth", "The panel reads one of the deeper meme pools in this cluster."]
    ],
    riskNote: "RugCheck's report above flags holder concentration and a single large holder, which is what a launchpad-era distribution looks like. The risk is product risk: a social app's token usually falls faster than the app does, and the app surviving is not the same as the token recovering.",
    q3: ["Is jellyjelly a memecoin?", "Effectively yes, with a product attached. The token trades on the attention the app generates rather than on fees it collects, so it behaves like a meme with a marketing budget and a team behind it."]
  },
  {
    slug: "troll", sym: "TROLL", name: "TROLL", mint: "5UUH9RTDiSpq6HKS6bp4NdU9PNJpXRXuiw6ShBTBhgH2", cat: "meme",
    blurb: "TROLL is the trollface meme on Solana: an old image with a new ticker and a wide holder base.",
    lede: "TROLL is the trollface — the drawing that has been the internet's default smirk since the late 2000s — turned into a Solana token. It is one of the memes that kept a holder base after the launch glut. This page reads TROLL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The image predates crypto by more than a decade and needs no explanation, which is exactly why it travels. Memes with that kind of age have already been tested for staying power outside a market cycle, and the ones that survive it arrive with recognition built in.",
      "The token is the image plus a market. No treasury, no team commitment, no product; the holder base is the asset, and it is wide enough that the price does not move on one wallet alone."
    ],
    watch: [
      ["Holder count", "A wide base is the closest thing a meme has to a moat. The rows above show it."],
      ["Depth", "The panel prints it. The book is real, and still small relative to what a large order would want."],
      ["Meme reuse", "The face is remixed constantly. That keeps it alive at no cost to anyone."],
      ["Sector mood", "Memes run together. TROLL's own news is rarely the reason it moves."]
    ],
    riskNote: "RugCheck's report above is clean, with no authority flags. The exposure is a small-cap meme's usual one: attention decays, and depth that looks adequate on a calm day can be gone in an afternoon.",
    q3: ["Is TROLL linked to the original trollface artist?", "No. The drawing is a 2000s internet meme with no connection to this token. The token uses the image; there is no licence, no royalty and no team behind the picture."]
  },
  {
    slug: "stonk", sym: "STONK", name: "STONK", mint: "6GmAFSYs4gk3FDao5FzzySQpPZaWsa4rUJHacpMpUNgx", cat: "meme",
    blurb: "STONK is a Solana meme with an unusually wide base: a ticker that reads as a parody of itself.",
    lede: "STONK is a Solana meme whose name is a deliberate misspelling of the finance word it mocks. It has one of the wider holder bases in this cluster. This page reads STONK's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The joke is the genre: every token is a stonk, and this one says it out loud. That kind of self-awareness is all the differentiation a meme needs, and it worked well enough to distribute the token across a large number of wallets.",
      "As a market it is a wide, thin book: many holders, modest depth, and a price that follows the meme sector rather than any news of its own."
    ],
    watch: [
      ["Holder count", "A wide base reduces the odds of one wallet ending the story."],
      ["Depth against market cap", "The gap between them tells you what a real order would do to the price."],
      ["Meme output", "The joke has to keep being made. Check the timeline, not the roadmap."],
      ["Rotation", "When the meme basket runs, STONK runs with it and rarely first."]
    ],
    riskNote: "RugCheck's report above is clean at the token level. The risk is the usual one for a wide, thin meme: a large holder can move it, and the sector's mood moves it more.",
    q3: ["What does STONK mean?", "It is a deliberate misspelling of stock, used as a joke about treating a memecoin like an equity. The token has no connection to any listed company or exchange product."]
  },
  {
    slug: "ansem", sym: "ANSEM", name: "The Black Bull", mint: "9cRCn9rGT8V2imeM2BaKs13yhMEais3ruM3rPvTGpump", cat: "meme",
    blurb: "ANSEM is the Black Bull: a meme built around a trader's public persona rather than a company.",
    lede: "ANSEM is The Black Bull, a Solana meme named after the trader whose handle it borrows. It is a persona token: the brand is a person's public posting, and the asset is how the market prices that attention. This page reads ANSEM's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Crypto has a long history of tokens named after the people who call trades. They work while the persona is loud and the timeline is watching, and they are exposed to anything the person does, including saying publicly that they have nothing to do with it.",
      "That is the whole risk model. The holder base is large for the size of the token, and its value is a bet on attention around one account rather than on a product or a treasury."
    ],
    watch: [
      ["The persona's activity", "Every post is a catalyst and silence is the default. Follow the account, not the chart."],
      ["Holder count", "A wide base on a persona token means the joke is shared widely, which cuts both ways when the persona moves on."],
      ["Depth", "The panel prints a real pool. Read it before sizing."],
      ["Disavowals", "If the person named in the ticker distances themselves, the token reprices immediately."]
    ],
    riskNote: "RugCheck's report above flags holder concentration. Beyond that, this is a persona token: the person named in the ticker has no obligation to it, and a single post can move it as far as any market order.",
    q3: ["Is ANSEM officially connected to the trader?", "There is no public arrangement that makes the token official, which is true of most persona tokens. The name borrows recognition; the token is a separate thing that the person named can endorse, ignore or disavow."]
  },
  {
    slug: "neet", sym: "neet", name: "NEET", mint: "Ce2gx9KGXJ6C9Mp5b5x1sn9Mg87JwEbrQby4Zqo3pump", cat: "meme",
    blurb: "neet is a joke about being neither employed nor in school: a meme with real depth.",
    lede: "neet stands for Not in Employment, Education or Training — a demographic label turned into a Solana ticker. This page reads neet's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The joke is generational self-deprecation, the same reflex that made earlier tokens work: name the thing the audience is embarrassed about, and the audience recognises itself. It travelled because the label is a real statistic as much as an insult.",
      "As an asset there is nothing behind it but the joke and the market. Its depth is better than most tokens its age, which says more about how it launched than about what it does."
    ],
    watch: [
      ["Holder count", "A wide base is what a joke needs to keep trading."],
      ["Depth", "The panel reads a deeper pool than most memes here. That is the one measurable advantage."],
      ["Meme output", "The label has to keep being used. When it dates, the bid dates with it."],
      ["Rotation", "It follows the meme basket rather than leading it."]
    ],
    riskNote: "RugCheck's report above is clean, with no authority flags. The exposure is narrative: a joke about a demographic has a shelf life, and the token's price is the market's estimate of how long that is.",
    q3: ["What does NEET mean?", "Not in Employment, Education or Training: a term from labour statistics for young people outside work and study, which the internet uses as a self-describing joke. The token borrows the label and has no link to any organisation that measures the group."]
  },
  {
    slug: "cate", sym: "CATE", name: "Cate", mint: "Ai66LHZG9MCzg1WKdawwqduVAXpNDUuV8M3uyq5ppump", cat: "meme",
    blurb: "CATE is a cat token with a wide base and a short history: a meme that leads with the animal.",
    lede: "CATE is a Solana cat meme — one of a crowded field where the mascot does the marketing. This page reads CATE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Cat tokens are their own sector on Solana, with a leader everything else follows. Being a follower is not a flaw: it means the token's moves are largely the sector's moves, which is at least honest about where the beta comes from.",
      "The holder base is wide for a token this young, which usually means it was distributed rather than accumulated. Distribution is a genuine asset in a meme, because it makes a slow bleed less likely, but it does not create demand by itself."
    ],
    watch: [
      ["Holder count", "Distribution is the only thing a young meme has. The rows above show it."],
      ["Cat sector rotation", "CATE follows the leaders in its niche more than it sets the pace."],
      ["Depth", "Real for its age. Read the panel before a large order."],
      ["Name collisions", "Several cat tokens use similar names. The mint in the header is the identity."]
    ],
    riskNote: "RugCheck's report above is clean at the token level. The exposure is competition: CATE shares its audience with a dozen other cats, and attention does not divide evenly.",
    q3: ["Is CATE the same as other cat tokens?", "No. Several cat memes trade on Solana with different mints and different communities. This page reads one specific address, printed in the header and in the panel; compare addresses before buying anything you were told is this token."]
  }
];

module.exports = { ADDED3 };
