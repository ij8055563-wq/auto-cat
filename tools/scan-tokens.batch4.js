/* AutoCat — fourth batch: 50 more Solana tokens for the /scan/ cluster (101 → 151).

   Verification rule, same as batches 1-3: every mint below was taken from
   Jupiter's verified token list (lite-api.jup.ag/tokens/v2/tag?query=verified),
   then read back from DexScreener /latest/dex/tokens/<mint> (a live Solana pair
   whose base token is this exact mint) and RugCheck /v1/tokens/<mint>/report
   (a report whose mint field is this exact address) on 2026-12-08. All 50
   passed both. Nothing here was typed from memory.

   The batch is shaped so the cluster covers what people actually search:
   liquid staking receipts, the dollar tokens used to quote memecoins, the
   bridged assets that get faked most often, five newer DeFi names, eight
   AI-agent tokens, and a meme row. Bridged assets are framed for what they
   are — the risk is the bridge and the issuer, not a deployer's wallet. */
"use strict";

const ADDED4 = [
  {
    slug: "bnsol", sym: "BNSOL", name: "Binance Staked SOL", mint: "BNso1VUJnh4zcfpZa6986Ea66P6TCp59hvtNJ8b1X85", cat: "defi",
    blurb: "BNSOL is Binance's staked-SOL receipt: staking yield without locking the SOL, issued on Solana's stake-pool rails.",
    lede: "BNSOL is the liquid staking token Binance issues when customer SOL is staked on Solana. This page reads its live price, tape, pool depth and RugCheck flags, and links the terminal scan with the mint already filled in.",
    about: [
      "A staking receipt token solves a specific problem: staked SOL cannot be moved, so a token that represents the stake can be sold, lent or posted as collateral while the underlying stake keeps earning. BNSOL is that receipt for SOL staked through Binance, and it is one of the deepest liquidity pools on the chain because the issuing venue is also the largest place people hold SOL.",
      "What makes it different from JitoSOL or mSOL is where the stake is decided. Binance chooses the validator set and the redemption process, and the token is a claim on Binance's staking operation rather than on a set of delegations you can inspect directly. That is a convenience and a single point of dependence at the same time."
    ],
    watch: [
      ["Market price against the exchange rate", "A staking token is worth its redemption rate in SOL. When the traded price sits under it, the gap is telling you about exit liquidity, not about the asset."],
      ["Redemption venue", "Unstaking through an exchange follows that exchange's rules and hours. The pool above is the way out that does not."],
      ["Issuer dependence", "The stake, the validator choice and the receipt all sit with one company. Read that as counterparty risk, because it is."],
      ["Depth", "The deepest pools are deep until they are not. Read the panel before sizing an order."]
    ],
    riskNote: "RugCheck flags the mint authority on BNSOL, and that is structural: the token is minted when SOL is staked and burned on redemption. The contract-level rows are not where the risk lives here. It lives in the issuer, in the validator set behind the stake, and in the discount an exit queue can produce on a bad day.",
    q3: ["Is BNSOL the same as SOL?", "No. It is a claim on staked SOL that grows in SOL terms as staking rewards accrue, which is why its price drifts slightly above SOL's. It is not SOL, it is not a Binance share, and it carries no governance rights."]
  },
  {
    slug: "jupsol", sym: "JupSOL", name: "Jupiter Staked SOL", mint: "jupSoLaHXQiZZTSfEWMTRRgpnyFm8f6sZdosWBjx93v", cat: "defi",
    blurb: "JupSOL is Jupiter's staked SOL, with validator tips and priority fees routed back into the stake.",
    lede: "JupSOL is the liquid staking token issued by Jupiter, Solana's largest swap router. This page reads JupSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan for the exact mint.",
    about: [
      "Jupiter picks the validators its stake goes to, and those validators agree to pass back a share of the priority fees and MEV they earn. That makes the yield staking rewards plus tips rather than staking alone, and it is why the token has been popular with people who want their SOL working without giving up the ability to move it.",
      "The token is a stake-pool receipt: it accrues value against SOL through an exchange rate that only rises. What it does not do is remove the operator from the picture. Jupiter chooses the delegation policy, and the pool program underneath is a shared piece of Solana infrastructure that many liquid staking tokens depend on."
    ],
    watch: [
      ["Exchange rate", "SOL per JupSOL is the number that matters over months. The dollar price is that rate multiplied by SOL's price."],
      ["Fee-sharing policy", "The validator arrangement is the product. If the terms change, the yield changes with them."],
      ["Pool depth", "Selling a large position means either redemption or a pool. The panel shows how much the pool can take."],
      ["Discount windows", "In a cascade, staking tokens trade under redemption value because everyone sells at once. That is a liquidity event, not a change in the stake."]
    ],
    riskNote: "RugCheck's report above flags the JupSOL mint authority, which is how a staking receipt works rather than a hidden printing press. The risks worth reading are the stake-pool program, Jupiter's delegation choices, and how far the traded price can drift from the redemption rate when markets are stressed.",
    q3: ["Why does JupSOL cost more than SOL?", "Because it is redeemable for more SOL than it was issued against, as staking rewards and validator tips accrue. Its SOL price climbs over time, so part of any dollar move you see is that accrual rather than demand."]
  },
  {
    slug: "dsol", sym: "dSOL", name: "Drift Staked SOL", mint: "Dso1bDeDjCQxTrWHqUUi63oBvV7Mdm6WaobLbQ7gnPQ", cat: "defi",
    blurb: "dSOL is Drift's staked SOL, built to double as collateral inside the Drift trading venue.",
    lede: "dSOL is the liquid staking token from Drift, the Solana perpetuals exchange. This page reads dSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Drift is a derivatives venue, and dSOL was designed with that in mind: the token represents staked SOL, but its second job is to be usable as margin inside Drift without leaving the staking yield behind. That combination is the whole proposition, and it is also where the risk concentrates, because the token is now tied to one platform's risk engine.",
      "As a receipt it behaves like other stake-pool tokens: it accrues against SOL through an exchange rate and trades at a small premium or discount to it. As collateral it inherits whatever the venue's liquidation rules say, which is a different kind of exposure from simply holding staked SOL."
    ],
    watch: [
      ["Exchange rate against price", "The redemption rate is the asset. The market price is what the market will pay for it right now."],
      ["Venue coupling", "Collateral rules, liquidation thresholds and oracle choices at Drift decide how dSOL behaves in a squeeze."],
      ["Depth outside Drift", "A token that is easy to use on one venue can be thin everywhere else. The panel shows the deepest independent pool."],
      ["Reward accounting", "Read how the yield is credited. Receipt tokens that rise in value and tokens that rebase look different in a wallet."]
    ],
    riskNote: "The expected RugCheck flag is the mint authority, which a staking receipt needs in order to mint on deposit and burn on redemption. What that report cannot cover is platform risk: dSOL concentrates staking and trading exposure in the same place, so a bad day at the venue is a bad day for the token.",
    q3: ["Can I use dSOL as collateral?", "Inside Drift, that is the design intent. Whether any other venue accepts it, and on what terms, is that venue's decision and is not something this page can promise. Always check the collateral list before you rely on it."]
  },
  {
    slug: "hsol", sym: "hSOL", name: "Helius Staked SOL", mint: "he1iusmfkpAdwvxLNGV8Y1iSbj4rUy6yMhEA3fotn9A", cat: "defi",
    blurb: "hSOL is Helius's staked SOL — an infrastructure company's liquid staking receipt on the network it sells access to.",
    lede: "hSOL is the liquid staking token issued by Helius, the Solana RPC and data provider. This page reads hSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Helius sells RPC access and data to developers, and its staking product routes customer SOL into validators it runs or selects. hSOL is the receipt side of that: a token that earns staking rewards while staying transferable.",
      "The interesting part is the vertical integration. The same company that serves your RPC endpoint also holds a slice of the stake securing the chain your transactions land on. That is normal for Solana's infrastructure firms, and it is worth knowing rather than assuming the token is neutral plumbing."
    ],
    watch: [
      ["Redemption rate", "Read hSOL in SOL, not in dollars. The dollar number moves twice: once with the accrual, once with SOL."],
      ["Validator policy", "Who runs the stake decides decentralisation and uptime. Operator changes are the real product updates."],
      ["Pool depth", "The panel reads the deepest pool for this exact mint, so size against it before a large sale."],
      ["Concentration", "Infrastructure, staking and RPC in one company is efficient and also a single point of failure. Price that in."]
    ],
    riskNote: "RugCheck reports a mint authority on hSOL, which is expected for a stake-pool receipt. The rows that matter are not contract hazards: they are the operator, the validator set it delegates to, and the discount the token can take when redemptions queue up.",
    q3: ["Is hSOL a Helius share?", "No. It is a claim on staked SOL that Helius manages, redeemable for SOL at a rising exchange rate. It gives you no equity, no dividend and no vote in the company."]
  },
  {
    slug: "bbsol", sym: "bbSOL", name: "Bybit Staked SOL", mint: "Bybit2vBJGhPF52GBdNaQfUJ6ZpThSgHBobjWZpLPb4B", cat: "defi",
    blurb: "bbSOL is Bybit's staked SOL on Solana: an exchange receipt token that keeps trading while the stake earns.",
    lede: "bbSOL is the liquid staking token issued by the Bybit exchange for SOL staked on Solana. This page reads bbSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Bybit is one of the largest offshore exchanges, and bbSOL is its Solana staking receipt. Customers stake through the exchange, receive a token, and can hold or trade it without waiting for the unstaking period that on-chain staking imposes.",
      "For anyone who already keeps SOL on Bybit, this is the low-friction option; for anyone who does not, the token is a bet on an exchange's staking operation with a tradable wrapper. The mint lives on Solana, which means its on-chain rows can be read here even though the issuer sits off-chain."
    ],
    watch: [
      ["Issuer, not protocol", "The stake sits with an exchange. Its solvency and its withdrawal rules are the risk before anything on-chain."],
      ["Premium or discount", "Compare the market price with the redemption rate. A wide gap usually means exit demand, not free yield."],
      ["Pool depth", "Exchange receipts often trade in fewer pools than the LSTs issued by on-chain teams. Check the panel."],
      ["Regulatory posture", "Offshore venues change terms. If you would not leave SOL on the exchange, do not leave it in the exchange's receipt."]
    ],
    riskNote: "The mint authority flag on bbSOL is structural for a staking receipt. What RugCheck cannot see is the exchange behind it: custody, withdrawal processing and the counterparty risk of an offshore venue all sit outside the token's contract.",
    q3: ["Where does bbSOL's yield come from?", "From staking rewards on the SOL that backs it, passed through the issuing exchange after its own cut. This page prints the market price and the risk report, not the issuer's payout schedule."]
  },
  {
    slug: "psol", sym: "PSOL", name: "Phantom Staked SOL", mint: "pSo1f9nQXWgXibFtKf7NWYxb5enAM4qfP6UJSiXRQfL", cat: "defi",
    blurb: "PSOL is Phantom's staked SOL: a wallet company's liquid staking receipt, with one of the widest holder bases in the category.",
    lede: "PSOL is the liquid staking token offered inside Phantom, the most-used Solana wallet. This page reads PSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Phantom is where a large share of Solana users first see a token, which makes its staking receipt unusually well distributed: the token reaches people who would never have opened a stake-pool dashboard. The stake itself sits in standard Solana stake-pool infrastructure.",
      "That distribution is the interesting property. A widely held receipt token behaves differently from one concentrated in a few wallets, and it changes what happens when the market turns: more small sellers, fewer single actors who can move the book."
    ],
    watch: [
      ["Wallet-native staking", "The path in is the wallet, so the path out is too. Understand what the wallet does if you need the SOL back."],
      ["Exchange rate", "PSOL accrues against SOL. Judge it in SOL first."],
      ["Deep-pool check", "The panel reads the deepest pool for the mint. Wide adoption does not always mean wide liquidity."],
      ["Program dependence", "The receipt relies on the stake-pool program underneath, which is shared with several other tokens on this list."]
    ],
    riskNote: "A mint authority flag on PSOL is how the receipt is issued, not a hidden supply switch. The exposure is the stake-pool program, the wallet that fronts the product, and the market's ability to absorb sellers when everyone wants out at once.",
    q3: ["Is PSOL the same token as SOL?", "No. It is redeemable for SOL at an exchange rate that rises with staking rewards, so its price drifts above SOL's over time. It is not a Phantom share and it carries no rights in the company."]
  },
  {
    slug: "bonksol", sym: "bonkSOL", name: "Bonk SOL", mint: "BonK1YhkXEGLZzwtcvRTip3gAL9nCeQD7ppZBLXhtTs", cat: "defi",
    blurb: "bonkSOL is the Bonk community's staked SOL: a meme brand's liquid staking receipt, built on the same pool rails as the rest.",
    lede: "bonkSOL is the liquid staking token issued under the Bonk brand. This page reads bonkSOL's live price, tape, pool depth and RugCheck flags and links the terminal scan with the mint filled in.",
    about: [
      "Bonk began as a dog memecoin handed out to Solana users and has since grown a set of products around the brand, including this staking receipt. Mechanically it is the same trade as every liquid staking token on this list: SOL goes into a stake pool, a token comes out, and the token accrues as rewards are earned.",
      "The difference is who is behind it. A community brand issues the token and promotes it, but the stake itself is managed by the pool infrastructure it uses. That split matters when you are deciding whether you are buying a yield instrument or a meme with a yield attached."
    ],
    watch: [
      ["Smaller pools", "A brand token usually has thinner liquidity than the exchanges' receipts. The panel shows exactly how thin."],
      ["Brand risk", "If the community that promotes it moves on, the pool can outlive the demand to hold the token."],
      ["Redemption mechanics", "Check who operates the stake pool and what redemption looks like when the pool is quiet."],
      ["Relative yield", "Compare the rate with JupSOL, mSOL and BNSOL. If it is close, the choice is liquidity, not yield."]
    ],
    riskNote: "The mint authority flagged on bonkSOL is normal for a receipt token. The risks worth weighing are a thinner market than the major LSTs, the community's promotional half-life, and the shared stake-pool program that all of these tokens depend on.",
    q3: ["Is bonkSOL part of the Bonk memecoin supply?", "No. BONK and bonkSOL are different mints with different purposes: BONK is the community token, bonkSOL is a staked-SOL receipt. Same brand, separate assets, separate contract addresses."]
  },
  {
    slug: "usdc", sym: "USDC", name: "USD Coin", mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", cat: "defi",
    /* playbook #88: a dollar token is read for its reserve, its freeze
       authority and its pool depth, not for a sniper entry. */
    titleOverride: "USDC Reserve, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDC reserve, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDC Reserve, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDC price, 24h tape and pool depth on Solana, plus the RugCheck rows a dollar token is read for — mint and freeze authority, holder spread, reserve issuer — with the terminal scan one tap away.",
    blurb: "USDC is the dollar most Solana markets are priced in — native here, with a freeze authority Circle can use.",
    lede: "USDC on Solana is Circle's native dollar token, not a bridge. This page reads its live price, tape, pool depth and RugCheck flags, and explains what the authority rows mean for a regulated stablecoin.",
    about: [
      "Almost every memecoin pair on Solana quotes in USDC or SOL, which makes this the unit the rest of the market is measured in. The Solana mint is issued by Circle directly, so it is not a wrapped claim on a token living on another chain: the address above is the asset.",
      "Two authority rows on this page look alarming to anyone trained on memecoin scanning. USDC has a mint authority and a freeze authority, and both are real. Circle can create supply against reserves and can freeze addresses under legal order. That is the trade-off a regulated dollar token makes, and it is a feature of the category rather than a deployer's rug switch."
    ],
    watch: [
      ["Issuer, not contract", "The risk is Circle's reserves and its banking relationships, not the token program. A depeg here is a credit event, not a code exploit."],
      ["Freeze power", "Your balance can be frozen by the issuer if an authority instructs it. For most traders this never matters; for anyone facing sanctioned counterparties it does."],
      ["Multiple chains", "USDC exists on many chains. A USDC address on another chain is a different mint; a swap route must hand you the one you meant."],
      ["Depth", "USDC pools are the deepest on the chain, which is why slippage here is usually a rounding error."]
    ],
    riskNote: "RugCheck's score for USDC is effectively clean, and the authority rows are what a regulated issuer needs. Read them as disclosure, not as a hazard: the mint authority backs supply to reserves, and the freeze authority is a legal tool. Neither says anything about Circle's balance sheet, which is the risk that actually matters.",
    q3: ["Is USDC on Solana the same as USDC on Ethereum?", "It is the same issuer and the same dollar claim, but a different token on a different chain with its own mint address. Circle supports native issuance on both. Bridges that wrap one into the other are a third thing again, and they add their own risk."]
  },
  {
    slug: "usdt", sym: "USDT", name: "USDT", mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", cat: "defi",
    titleOverride: "USDT Reserve, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDT reserve, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDT Reserve, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDT price, 24h tape and Solana pool depth, with the issuer, mint and freeze authority rows RugCheck reports for Tether's own mint, and a one-tap terminal scan.",
    blurb: "USDT is Tether's dollar on Solana: the most traded stablecoin in the world, with issuer-only minting and freezing.",
    lede: "USDT on Solana is Tether's own issuance, not a bridge. This page reads its live price, tape, pool depth and RugCheck flags and explains the authority rows that come with an issuer-controlled dollar.",
    about: [
      "Tether is the largest stablecoin by volume and its Solana mint is a native issuance watched by the same treasury operation as its other chains. Pairs on Solana often quote in USDT because that is what arriving traders already hold.",
      "Like USDC, USDT carries a live mint authority and a freeze authority. Both exist for the issuer to manage supply and comply with legal orders. Anyone scanning a stablecoin should expect those rows and read them for what they are, rather than treating them as evidence of a scam."
    ],
    watch: [
      ["Reserve transparency", "Tether publishes attestations rather than full audits. That difference is the long-running argument about this token and it has not been settled by a scan."],
      ["Freeze authority", "Addresses can be frozen. This is rare and legally driven, but it is a real property of the asset."],
      ["Chain precision", "USDT exists on a dozen chains with different addresses. Confirm you are being paid on Solana if that is what you expect."],
      ["Pool depth", "The deepest USDT venue on Solana is not always the pair you are looking at. Read the panel."]
    ],
    riskNote: "USDT's scan comes back clean at the contract level, with the mint and freeze authorities that a fiat issuer requires. The risk that matters is off-chain: reserves, custody and the credibility of the attestations. A token scan cannot price a run on a stablecoin.",
    q3: ["Why does a stablecoin have a mint authority?", "Because supply has to grow and shrink with deposits and redemptions. A dollar token with a revoked mint could never issue new supply, which no issuer would accept. The question is who holds that authority, and here that is Tether."]
  },
  {
    slug: "pyusd", sym: "PYUSD", name: "PayPal USD", mint: "2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo", cat: "defi",
    titleOverride: "PYUSD Reserve, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "PYUSD reserve, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat PYUSD Reserve, Freeze Authority & Liquidity Monitor",
    descOverride: "Live PYUSD price, 24h tape and Token-2022 pool depth on Solana, with the mint, freeze authority and extension rows RugCheck reports for PayPal's dollar, and a one-tap terminal scan.",
    blurb: "PYUSD is PayPal's dollar token, issued by Paxos on Solana's Token-2022 program rather than the older token standard.",
    lede: "PYUSD is the PayPal-branded stablecoin issued by Paxos, minted on Solana using the Token-2022 program. This page reads its live price, tape, pool depth and RugCheck flags, and explains why the program id differs from every memecoin here.",
    about: [
      "Most tokens on Solana use the original token program. PYUSD uses Token-2022, the newer standard that allows extensions such as transfer controls and confidential transfers. On this page that shows up as a different program id in the risk table, and it is a legitimate difference rather than a red flag.",
      "The issuer is Paxos, with PayPal as the brand and distribution. That means a regulated trust structure, published reserve reports, and the same freeze power any compliant dollar token carries."
    ],
    watch: [
      ["Token-2022 extensions", "An extension can change how transfers behave, including who can block them. Read the report's extension rows rather than assuming the token behaves like USDC."],
      ["Wallet support", "Some older wallets and bots still handle Token-2022 badly. If a tool cannot see your balance, that is the tool."],
      ["Issuer and brand", "Paxos issues, PayPal distributes. Both names matter when you ask who can freeze or redeem."],
      ["Liquidity", "PYUSD's Solana pools are deep but not USDC-deep. The panel prints the real depth before you size an order."]
    ],
    riskNote: "The risks here are issuer risk and program maturity, not a deployer's wallet. Token-2022 is audited and widely used, but it introduces transfer-level controls that an older token does not have, so the extension list is worth reading once rather than assuming.",
    q3: ["Why does PYUSD use a different token program?", "Because Token-2022 supports features PayPal and Paxos need, such as transfer controls and metadata handled inside the mint. It is the same idea as a token on the original program, with more built-in policy levers."]
  },
  {
    slug: "usdg", sym: "USDG", name: "Global Dollar", mint: "2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH", cat: "defi",
    titleOverride: "USDG Reserve, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDG reserve, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDG Reserve, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDG price, 24h tape and pool depth on Solana, with the mint and freeze authority rows RugCheck reports for the Global Dollar mint, and a one-tap terminal scan.",
    blurb: "USDG is the Global Dollar network's stablecoin: a Paxos-issued dollar built for partners rather than retail trading pairs.",
    lede: "USDG is the token of the Global Dollar network, a consortium stablecoin issued on regulated rails. This page reads its live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Global Dollar is a consortium effort: a regulated issuer in Paxos, partners with distribution, and a model where the economic upside of reserve income is shared with the network rather than kept by one company. The token runs on Token-2022 on Solana.",
      "For a trader, USDG mostly shows up as a quote asset in deep pools and on partner exchanges. Its interest is structural — who issues it, who accepts it, and what happens to reserve income — rather than narrative."
    ],
    watch: [
      ["Consortium membership", "The value of a network dollar depends on who accepts it. Partner lists change, and that is the thing to follow."],
      ["Reserve income policy", "How the yield on reserves is split is unusual here and is the token's main differentiator."],
      ["Program and extensions", "Token-2022 with transfer controls. Read the extension rows if you are building anything that moves it."],
      ["Depth", "Pools exist and are real. They are not as deep as USDC's, so the panel matters for size."]
    ],
    riskNote: "The scan shows a Token-2022 dollar with issuer authorities, which is what a regulated stablecoin looks like. The questions a scan cannot answer are about the consortium: which partners actually settle in it, and what the governance of the reserve income looks like over time.",
    q3: ["Is USDG the same as USDC?", "No. Different issuer, different consortium, different contract. Both are dollar tokens on Solana, so pools and routes may treat them as interchangeable in practice, but they are separate claims on separate reserve arrangements."]
  },
  {
    slug: "usd1", sym: "USD1", name: "World Liberty Financial USD", mint: "USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB", cat: "defi",
    titleOverride: "USD1 Custodian, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USD1 custodian, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USD1 Custodian, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USD1 price, 24h tape and Solana pool depth, with the mint and freeze authority rows RugCheck reports for World Liberty Financial's dollar, and a one-tap terminal scan.",
    blurb: "USD1 is World Liberty Financial's dollar token: a politically connected stablecoin with a custodian rather than a bank issuer.",
    lede: "USD1 is the dollar token issued by World Liberty Financial. This page reads its live price, tape, pool depth and RugCheck flags and links the terminal scan with the mint filled in.",
    about: [
      "World Liberty Financial is the crypto venture associated with the Trump family, and USD1 is its stablecoin. Reserves are held with a custodian and attested rather than being a bank deposit structure, which is a different arrangement from USDC's.",
      "The token has found real use in settlement between large counterparties, which is unusual for a new dollar and is the main reason it appears in Solana pools at this depth. Whether that use persists is a question about its backers, not about its code."
    ],
    watch: [
      ["Issuer politics", "A token tied to a political family carries headline and policy risk that a neutral issuer does not. That is a factor, not a flaw."],
      ["Custody arrangement", "Read who holds the reserves and what the attestations say. Custody is not the same as a bank deposit."],
      ["Freeze authority", "The issuer can freeze. Expect it on any compliant dollar token."],
      ["Depth by venue", "Liquidity is concentrated in a few pools and venues. The panel shows the deepest Solana pool for this mint."]
    ],
    riskNote: "Contract-level rows are ordinary for an issued dollar: a mint authority for supply and a freeze authority for compliance. What is not ordinary is concentration of both ownership and narrative in one political enterprise, which makes sentiment a bigger driver of flows than for a neutral stablecoin.",
    q3: ["Is USD1 backed one to one by dollars?", "The issuer says reserves are held with a custodian and attested. This page does not verify reserves; it reads the on-chain report, which cannot see them. Treat the attestation as the claim it is and read it directly."]
  },
  {
    slug: "usde", sym: "USDe", name: "USDe", mint: "DEkqHyPN7GMRJ5cArtQFAWefqbZb33Hyf6s5iCwjEonT", cat: "defi",
    titleOverride: "USDe Backing, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDe backing, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDe Backing, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDe price, 24h tape and pool depth on Solana, with the RugCheck authority rows and the funding-rate context a synthetic dollar is read against, plus a one-tap terminal scan.",
    blurb: "USDe is Ethena's synthetic dollar: a delta-hedged position rather than a bank deposit, and it prices like one in a crisis.",
    lede: "USDe is Ethena's synthetic dollar, backed by hedged positions rather than fiat reserves. This page reads its live price, tape, pool depth and RugCheck flags and explains why its peg is a different animal from USDC's.",
    about: [
      "Ethena holds crypto collateral and shorts perpetual futures against it, so the position earns funding while staying roughly dollar-neutral. USDe is the token on top of that book. The construction is clever and it is not a deposit: its stability depends on funding rates staying positive and on exchanges honouring the hedge.",
      "That is why USDe has traded off peg during stress while USDC held. The token's supply is also the most concentrated on this list in a few hands, which makes its secondary market thinner than its market cap suggests."
    ],
    watch: [
      ["Funding rates", "The yield is the trade. When funding turns negative, the model pays instead of earning, and the peg is tested."],
      ["Exchange custody", "The hedge sits on exchanges. Counterparty failure is the scenario that does not recover."],
      ["Peg deviations", "Watch the market price against one dollar. Small deviations are normal; sustained ones are the signal."],
      ["Staking wrappers", "sUSDe and similar wrappers are a different token with a lock and a yield. Do not confuse the addresses."]
    ],
    riskNote: "RugCheck's token rows are unremarkable for USDe: a mint authority for supply and no freeze power. The risk is entirely in the strategy and the venues holding the hedge, which no token scan can price. A synthetic dollar is a trade with a dollar-shaped chart most of the time.",
    q3: ["Is USDe the same as a bank stablecoin?", "No. USDC and USDT hold reserves; USDe holds a hedged crypto position. That gives it a different yield source and a different failure mode, and it is why the peg has wobbled where a reserve-backed token would not."]
  },
  {
    slug: "usdy", sym: "USDY", name: "Ondo US Dollar Yield", mint: "A1KLoBrKBde8Ty9qtNQUtq3C2ortoC3u7twggz7sEto6", cat: "defi",
    titleOverride: "USDY Treasury, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDY treasury, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDY Treasury, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDY price, 24h tape and Solana pool depth, with RugCheck authority rows and the accrual premium to redemption value that a tokenised Treasury is read against.",
    blurb: "USDY is Ondo's yield-bearing dollar: tokenised short-term Treasuries that accrue instead of paying a coupon.",
    lede: "USDY is Ondo Finance's tokenised Treasury product on Solana. This page reads its live price, tape, pool depth and RugCheck flags, and explains why its price is not exactly one dollar.",
    about: [
      "Ondo buys short-dated US government debt and issues a token against it. USDY accrues value: instead of paying a coupon, the redemption price per token rises, which is why it trades slightly above a dollar and drifts upward over time.",
      "The structure is a securities product with transfer restrictions, not an open stablecoin. That shows up in the freeze authority and in who is allowed to hold it, and it means the token's legal character is closer to a fund share than to USDC."
    ],
    watch: [
      ["Accrual, not peg", "Judge USDY against its own redemption value, not against one dollar. A flat dollar price would mean the yield stopped."],
      ["Transfer restrictions", "Eligibility rules are part of the product. Check before assuming you can move it to any wallet."],
      ["Rate environment", "Treasury yields decide the return. Falling rates shrink the accrual, which is the whole product."],
      ["Depth", "Pools exist but are thin relative to the token's size. Size orders against the panel."]
    ],
    riskNote: "The freeze authority here is a compliance mechanism, not a rug switch, and a mint authority is needed to issue against new subscriptions. What a scan cannot show is the fund structure, the custody of the Treasury holdings, or the eligibility rules that govern who can hold the token at all.",
    q3: ["Why is USDY worth more than one dollar?", "Because it accrues interest into its price instead of paying it out. The redemption value rises as the Treasuries behind it earn yield, so a flat dollar quote would actually mean the product had stopped working."]
  },
  {
    slug: "usds", sym: "USDS", name: "USDS", mint: "USDSwr9ApdHk5bvJKMjzff41FfuX8bSxdKcR81vTwcA", cat: "defi",
    titleOverride: "USDS Collateral, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "USDS collateral, freeze authority &amp; liquidity monitor",
    appNameOverride: "AutoCat USDS Collateral, Freeze Authority & Liquidity Monitor",
    descOverride: "Live USDS price, 24h tape and pool depth on Solana, with the RugCheck authority rows and the freeze module Sky's dollar carries, plus a one-tap terminal scan of the mint.",
    blurb: "USDS is Sky's dollar — the stablecoin that used to be DAI, with a freeze function the older token never had.",
    lede: "USDS is the stablecoin issued by Sky, the protocol formerly known as MakerDAO. This page reads its live price, tape, pool depth and RugCheck flags and explains the upgrade path from DAI.",
    about: [
      "MakerDAO renamed itself Sky and its dollar became USDS, with DAI still redeemable and convertible. The collateral is a mix of real-world assets, stablecoins and crypto loans, governed by token holders who vote on risk parameters.",
      "The important change for a scanner is the freeze function. DAI had no way to freeze a balance; USDS does, through a security module that governance can trigger. It has been used sparingly, but the property is real and it is the main thing that distinguishes the two tokens."
    ],
    watch: [
      ["Freeze module", "A balance can be frozen by governance action. Rare, but this is the difference from DAI that matters most."],
      ["Collateral mix", "What backs it changes with governance votes. Read the current composition rather than the old DAI picture."],
      ["Savings rate", "The protocol's savings rate competes with Treasury yields and moves demand for the token."],
      ["DAI equivalence", "DAI and USDS are different mints with a conversion path. Make sure which one a pool actually holds."]
    ],
    riskNote: "The freeze authority in the report is not an accident of deployment; it is a deliberate governance tool introduced with the Sky upgrade. The rest of the exposure is the collateral book, which is diversified and largely real-world, and the governance that sets its parameters.",
    q3: ["Is USDS just DAI with a new name?", "Almost, but not exactly. Same protocol lineage and a conversion path, but different contracts, a different governance brand, and a freeze function that DAI did not have. Treat them as related assets with distinct addresses."]
  },
  {
    slug: "wbtc", sym: "WBTC", name: "Wrapped BTC (Portal)", mint: "3NZ9JMVBmGAqocybic2c7LQCJScmgsAZ6vQqTDzcqmJh", cat: "defi",
    blurb: "WBTC on Solana is a Wormhole-bridged bitcoin IOU: the token is only as good as the bridge and the custodian behind it.",
    lede: "This WBTC is the Wormhole-bridged bitcoin token on Solana, not the Ethereum WBTC contract and not bitcoin. This page reads its live price, tape, pool depth and RugCheck flags, and is explicit about what the wrapper adds.",
    about: [
      "Bitcoin lives on its own chain. To trade it on Solana you need a representation, and representations are issued by bridges. This mint is Wormhole's version: BTC is locked or custodied elsewhere and a Solana token is minted against it.",
      "That makes three separate things to trust: the bridge's contracts, the validators or guardians that attest to deposits, and whoever holds the underlying bitcoin. Each one is a failure mode that has nothing to do with Bitcoin's own security model."
    ],
    watch: [
      ["Bridge, not bitcoin", "The token's risk is the issuance mechanism. A perfect bitcoin price with a broken bridge is still a loss."],
      ["Ticker collisions", "Several tokens call themselves WBTC on several chains. This page reads one address; compare it before you swap."],
      ["Redemption path", "Ask how the token is turned back into BTC and who can pause that. If the answer is unclear, treat it as a derivative."],
      ["Depth", "Pools here are thinner than the Ethereum WBTC market. The panel prints the real number."]
    ],
    riskNote: "RugCheck will show a mint authority, which the bridge needs in order to mint on deposit. That row is not the risk. The risk is the bridge's attestation set, its history of incidents, and the custody of the underlying bitcoin, none of which a token scan can see.",
    q3: ["Is this the same WBTC as on Ethereum?", "No. Different chain, different contract, different issuer path. Ethereum's WBTC is custodied by a merchant arrangement; this one is issued through a bridge. Same ticker, separate assets, separate risks."]
  },
  {
    slug: "wxrp", sym: "wXRP", name: "Wrapped XRP", mint: "6UpQcMAb5xMzxc7ZfPaVMgx3KqsvKZdT5U718BzD5We2", cat: "defi",
    blurb: "wXRP is a bridged XRP on Solana: an IOU whose value depends on the bridge rather than on the XRP ledger.",
    lede: "wXRP is a Solana-side representation of XRP. This page reads its live price, tape, pool depth and RugCheck flags and spells out what a wrapper adds to the asset.",
    about: [
      "The XRP ledger and Solana do not speak to each other directly, so any XRP you trade here is a wrapped claim minted by a bridge against XRP held elsewhere. The token's price tracks XRP only as long as that arrangement holds.",
      "Wrapped assets are where fake contracts thrive, because a ticker is not an identity. Anyone can mint a token called XRP; only one address is the one this page reads, and the only way to be safe is to compare addresses rather than names."
    ],
    watch: [
      ["Issuer and bridge", "Who holds the XRP and who can mint against it is the entire risk. Read it before you size a position."],
      ["Freeze authority", "This mint reports one, which means transfers can be blocked. That is a property worth knowing."],
      ["Fake tickers", "Several XRP-named tokens exist on Solana. Verify the mint in the header before any swap."],
      ["Thin pools", "Bridged assets usually trade in fewer, thinner pools than native ones. The panel shows depth."]
    ],
    riskNote: "The report flags both a mint authority and a freeze authority, which is common for a bridged asset: one to mint on deposit, one to comply or to pause. Neither says whether the bridge actually holds the XRP it claims to, and that is the question that decides whether this token is worth its price.",
    q3: ["Can I redeem wXRP for real XRP?", "Only through whatever mechanism the issuer provides, and the terms are the issuer's, not this page's. If redemption is closed or gated, you are holding a derivative that trades at whatever the Solana market will pay."]
  },
  {
    slug: "wnear", sym: "wNEAR", name: "Wrapped NEAR", mint: "3ZLekZYq2qkZiSpnSvabjit34tUkjSwD1JFuW9as9wBG", cat: "defi",
    blurb: "wNEAR is NEAR bridged onto Solana: a custody claim on another chain's token, priced by Solana's pools.",
    lede: "wNEAR is a Solana token that represents NEAR from the NEAR protocol. This page reads its live price, tape, pool depth and RugCheck flags and explains what the wrapper means for risk.",
    about: [
      "NEAR is the token of a separate layer-one chain. Holding it on Solana means a bridge has locked or custodied the original and minted this token against it, with all of the counterparty questions that implies.",
      "For traders, the appeal is access: Solana's pools and routers are where the liquidity is, so a bridged NEAR can be swapped against SOL or stablecoins in one transaction. The cost is that you now depend on two systems instead of one."
    ],
    watch: [
      ["Bridge custody", "The claim is only as strong as the entity holding the NEAR. That is the first thing to understand about the token."],
      ["Supply and redemption", "Check whether the wrapper can be redeemed and who can pause it. A closed redemption turns a wrapper into a bet."],
      ["Price basis", "Compare wNEAR with NEAR on its own chain. A persistent discount is a signal about exit liquidity."],
      ["Depth", "Bridged pairs are usually thin. The panel prints the deepest Solana pool."]
    ],
    riskNote: "The mint authority on the report is how the bridge issues supply on deposit. The exposure a scan cannot measure is the bridge's solvency and its operational history, plus the risk that the two chains drift apart in a way that strands holders.",
    q3: ["Is wNEAR the same as NEAR?", "No. It is a Solana token that claims NEAR held elsewhere. The price should track NEAR, but the redemption path and the bridge's health are additional risks that holding NEAR natively does not carry."]
  },
  {
    slug: "hype", sym: "HYPE", name: "HYPE", mint: "98sMhvDwXj1RQi5c5Mndm3vPe9cBqPrbLaufMXFNMh5g", cat: "defi",
    blurb: "HYPE on Solana is a bridged claim on Hyperliquid's token, not the token staking on its own chain.",
    lede: "This HYPE token is a Solana-side representation of Hyperliquid's HYPE. This page reads its live price, tape, pool depth and RugCheck flags and separates the asset from the wrapper.",
    about: [
      "Hyperliquid runs its own chain and its own order books, and HYPE is the token that governs and funds that venue. On Solana, the token arrives through a bridge, so what trades here is a claim rather than the native asset.",
      "That matters for two reasons. Staking and fee mechanics belong to the native chain and are not reproduced by a wrapper, and the wrapper's backing is a third party's promise. The market price you see is Solana's opinion of all of that at once."
    ],
    watch: [
      ["Wrapper, not stake", "The economics that make HYPE interesting happen on its own chain. A bridged token usually does not carry them."],
      ["Bridge risk", "Minting, redemption and pauses are controlled by the issuer. That is the added layer."],
      ["Price basis", "Watch the spread against the native market. A widening discount means the wrapper is being questioned."],
      ["Ticker collisions", "Several tokens use the HYPE ticker. Verify the mint before swapping."]
    ],
    riskNote: "Contract rows are ordinary for a bridged token: a mint authority to issue against deposits. The real exposure is the bridge and the fact that a wrapper does not replicate staking, governance or fee rights that exist on Hyperliquid's own chain.",
    q3: ["Does this HYPE earn Hyperliquid fees or voting rights?", "Not by itself. Those mechanics live on Hyperliquid's chain. A bridged token is a tradable claim on the asset, and anyone promising native yield on the wrapper is promising something the wrapper does not provide."]
  },
  {
    slug: "zec", sym: "ZEC", name: "Zcash", mint: "A7bdiYdS5GjqGFtxf17ppRHtDKPkkRqbKtR27dxvQXaS", cat: "defi",
    blurb: "ZEC on Solana is a bridged representation of Zcash: privacy on another chain, wrapped in a public token.",
    lede: "This ZEC token is the Solana-side representation of Zcash. This page reads its live price, tape, pool depth and RugCheck flags and is blunt about the fact that a wrapper gives up the thing Zcash is for.",
    about: [
      "Zcash is a privacy chain: shielded transactions hide sender, receiver and amount. A Solana token named ZEC cannot do that. Whatever privacy properties the underlying asset has, the wrapped version moves on a fully public ledger like everything else here.",
      "What a trader gets is exposure to ZEC's price with Solana's liquidity, and what a trader gives up is the privacy, plus a new dependency on the bridge that issues the wrapper."
    ],
    watch: [
      ["Privacy is lost in the wrapper", "Every transfer of this token is public. If privacy is why you want ZEC, this token is not it."],
      ["Bridge backing", "The wrapper is a claim on ZEC held elsewhere. Its issuer and redemption rules are the risk."],
      ["Narrative vs fundamentals", "ZEC's price moves on privacy narratives. A Solana wrapper tracks the narrative, not the shielded pool usage."],
      ["Depth", "Pools are real but shallow. The panel prints them."]
    ],
    riskNote: "The mint authority shown is the bridge's ability to issue against deposits. The bigger point is conceptual: a wrapped privacy coin on a transparent chain has none of the privacy, and its price is a pure market claim on the original asset.",
    q3: ["Is this the same as holding Zcash?", "No. It is a Solana token that tracks ZEC's price through a bridge. You do not get shielded transactions, and you take on the bridge's risk in exchange for Solana liquidity."]
  },
  {
    slug: "trx", sym: "TRX", name: "TRON", mint: "GbbesPbaYh5uiAZSYNXTc7w9jty1rpg3P9L4JeN4LkKc", cat: "defi",
    blurb: "TRX on Solana is a bridged claim on TRON's token, used here mainly as a trading pair rather than for TRON's own uses.",
    lede: "This TRX token represents TRON's native asset on Solana. This page reads its live price, tape, pool depth and RugCheck flags and explains what a cross-chain claim does and does not carry.",
    about: [
      "TRON's chain is where TRX actually lives, along with its bandwidth and energy mechanics and the stablecoin flows that dominate that network. A Solana token with the same ticker is a bridge-issued claim on the asset, not the asset.",
      "The practical use is exposure and arbitrage: traders who want TRX against SOL or a dollar token can get it here without leaving Solana. The practical cost is an extra issuer between them and the coin."
    ],
    watch: [
      ["Claim, not coin", "Redemption runs through the bridge's rules. If those close, the price is whatever the Solana book says."],
      ["Different use case", "TRX's role on its own chain — fees, energy, stablecoin settlement — does not transfer to a wrapper."],
      ["Verification", "TRX tickers exist on many chains. The address in this page's header is the only one these numbers describe."],
      ["Liquidity", "The panel shows the deepest Solana pool. Bridged majors usually have one good pool and little else."]
    ],
    riskNote: "A mint authority is expected for a bridged token: it issues supply when TRX arrives. What a scan cannot tell you is whether the issuer actually holds the TRX it claims, which is the only question that matters for a wrapper.",
    q3: ["Can I use this TRX to pay TRON network fees?", "No. Fees on TRON are paid in native TRX on TRON. A Solana wrapper is a trading token; using it for another chain's gas is not part of its design."]
  },
  {
    slug: "meta", sym: "META", name: "MetaDAO", mint: "METAwkXcqyXKy1AtsSgJ8JiUHwGCafnZL38n3vYmeta", cat: "defi",
    titleOverride: "META (MetaDAO): Futarchy Governance, Treasury &amp; Rug Check | AutoCat",
    h1Override: "META (MetaDAO) — Futarchy Token Risk & Liquidity Scan",
    descOverride: "MetaDAO (META) runs proposals through futarchy: conditional markets decide, not votes. Read how the mechanism works, what backs the token, and the live RugCheck report.",
    blurb: "META is MetaDAO's governance token: the token behind a futarchy experiment where markets, not votes, decide proposals.",
    lede: "META is the token of MetaDAO, the Solana project that runs decisions through prediction markets rather than ordinary voting. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "MetaDAO's idea is futarchy: a proposal passes only if markets bet the project's token would be worth more with it than without it. Holders do not simply vote yes or no; they trade conditional markets and the price decides.",
      "META is the asset those markets are denominated in, and the project has also become a launch structure for other teams raising through the same mechanism. That makes the token a claim on a governance process and on its treasury, not on a product with revenue in the usual sense."
    ],
    watch: [
      ["Governance design", "The mechanism is the product. Changes to how markets and thresholds work matter more than any single announcement."],
      ["Treasury", "META's backing is largely the treasury the DAO controls. Read the runway rather than the chart alone."],
      ["Launches on the platform", "Other teams raising through MetaDAO pull demand into the ecosystem, and they fail too."],
      ["Liquidity", "Pools are moderate. The panel shows how much can be sold without moving the price far."]
    ],
    riskNote: "The report shows a mint authority, so supply is not fixed by contract. Futarchy is an unusual and genuinely interesting design, and it is also unproven at scale: the failure mode is governance that looks market-driven while a large holder dominates the markets.",
    q3: ["What does holding META give me?", "A role in a governance system where markets decide proposals, and exposure to a treasury. It does not give you a dividend, a revenue share or a claim on any company."]
  },
  {
    slug: "cards", sym: "CARDS", name: "Collector Crypt", mint: "CARDSccUMFKoPRZxt5vt3ksUbxEFEcnZ3H2pd3dKxYjp", cat: "defi",
    blurb: "CARDS is the token of a platform that puts graded trading cards on-chain — a real asset behind a speculative token.",
    lede: "CARDS is the token of Collector Crypt, which tokenises graded collectible cards on Solana. This page reads its live price, tape, pool depth and RugCheck flags and separates the card market from the token.",
    about: [
      "Collector Crypt buys graded cards, stores them, and mints tokens that represent individual items or shares in them. The cards are physical, the grading is third-party, and the redemption route runs through the platform rather than a chain.",
      "CARDS is the platform's own token, so its price reflects the business and the attention around it rather than the cards themselves. That is an important distinction: a card held in a vault is a specific asset, while the token is a claim on a marketplace whose value is a matter of opinion."
    ],
    watch: [
      ["Token vs card", "The token is not a basket of cards. If you want card exposure, you buy the item tokens, not this."],
      ["Custody and grading", "Physical assets in a vault depend on the vault, the insurer and the grader. Those are the real due-diligence items."],
      ["Platform flow", "Fees and volume on the marketplace are the business. Watch them rather than the token chart alone."],
      ["Supply", "The report shows no mint authority, which is a good sign for the contract and says nothing about the card operation."]
    ],
    riskNote: "The contract comes back clean: no mint authority, no freeze power. That is encouraging and also the limit of what a scan can say. The exposure is operational — a physical vault, an insurer, a grading company — and market risk on collectibles, which is its own cycle.",
    q3: ["Does one CARDS token represent a card?", "No. Item-level representation is a separate mechanism with its own tokens. CARDS is the platform token, and holding it is a bet on the marketplace rather than a claim on any single graded card."]
  },
  {
    slug: "tuna", sym: "TUNA", name: "DefiTuna", mint: "TUNAfXDZEdQizTMTh3uEvNvYqJmqFHZbEJt8joP4cyx", cat: "defi",
    blurb: "TUNA is DefiTuna's token: leverage and lending built around concentrated-liquidity positions on Solana.",
    lede: "TUNA is the token of DefiTuna, a Solana lending protocol aimed at leveraged liquidity provision. This page reads its live price, tape, pool depth and RugCheck flags and explains what it is a claim on.",
    about: [
      "Providing liquidity in a concentrated range can pay well and can also go badly wrong when price leaves the range. DefiTuna's pitch is that you can borrow against and lever those positions, which multiplies both outcomes.",
      "The token sits on top of that protocol rather than inside it. Holding TUNA is exposure to a young DeFi business in a competitive corner of Solana, where the main risks are smart-contract failure, liquidation cascades and a small market for the token itself."
    ],
    watch: [
      ["Protocol usage", "Fees and borrow demand are the business. A token with no usage is a ticker."],
      ["Liquidation design", "Leverage on liquidity positions is fragile in fast moves. Read the liquidation rules before trusting the yield."],
      ["Contract risk", "Young DeFi code is exploited more often than old code. The scan covers the token, not the protocol."],
      ["Very small float", "The market for this token is thin. The panel's depth number is the honest measure of what you can exit."]
    ],
    riskNote: "The token contract itself is clean in the report: no mint or freeze authority. That is the easy part. The hard part is a leveraged lending protocol with a short track record, where an exploit or a liquidation storm would hurt holders of the token and depositors alike.",
    q3: ["Is TUNA a yield-bearing token?", "No. It is the protocol's token, and any yield comes from staking or incentive programmes the project runs, not from the token itself. The lending yield belongs to depositors in the protocol."]
  },
  {
    slug: "syrupusdc", sym: "syrupUSDC", name: "Syrup USDC", mint: "AvZZF1YaZDziPY2RCK4oJrRVrbN3mTD9NL24hPeaZeUj", cat: "defi",
    blurb: "syrupUSDC is Maple's yield-bearing dollar: USDC lent to institutions, wrapped in a token that accrues value.",
    lede: "syrupUSDC is Maple Finance's yield-bearing USDC product on Solana. This page reads its live price, tape, pool depth and RugCheck flags and explains why it trades above a dollar.",
    about: [
      "Maple lends stablecoins to institutional borrowers through a managed credit facility, and syrupUSDC is the receipt for a share of that book. It accrues: the redemption value per token rises as interest is paid, which is why the price is not exactly one dollar.",
      "The distinction from a bank stablecoin is credit risk. You are lending to named counterparties through a manager, and if a borrower defaults the loss lands on the pool rather than on an insurer. Maple's history includes exactly that kind of event, which is why the yield is higher than a Treasury token's."
    ],
    watch: [
      ["Credit risk", "The yield is paid for by lending risk. Read who the borrowers are, not just the rate."],
      ["Manager and structure", "Maple manages the facility. Governance and reporting quality decide how much you can verify."],
      ["Accrual vs peg", "Judge the token against its redemption value. A flat dollar price means accrual stopped."],
      ["Queue risk", "Exit can be gated if the book is illiquid. Deep pools help, but they are not a redemption right."]
    ],
    riskNote: "The report shows issuer-style authorities, which a subscription product needs. The exposure a scan cannot price is credit: institutional borrowers, a manager's underwriting, and the fact that a default is not absorbed by anything except the pool.",
    q3: ["Why does syrupUSDC trade above one dollar?", "Because it accrues interest into its price. Each token is redeemable for a growing amount of USDC as the loan book pays, so a stable one-dollar quote would mean the product had stopped earning."]
  },
  {
    slug: "huma", sym: "HUMA", name: "Huma Finance", mint: "HUMA1821qVDKta3u2ovmfDQeW2fSQouSKE8fkF44wvGw", cat: "defi",
    blurb: "HUMA is the token of a payfi lending network: real-world payment flows used as collateral for on-chain credit.",
    lede: "HUMA is the governance token of Huma Finance, which lends against payment receivables rather than crypto collateral. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Huma's thesis is that payment flows — invoices, remittances, card settlement — are a large, boring, cash-generating asset class that crypto credit has mostly ignored. The protocol funds advances against those flows, with institutional partners originating them.",
      "A token on top of that is a claim on governance and on the network's growth, not on the loan book itself. The loan book's risk lands on liquidity providers, which is an important line to keep straight when a project markets both."
    ],
    watch: [
      ["Origination quality", "Real-world receivables depend on the counterparties behind them. Partner names and default history matter more than TVL."],
      ["Token vs pool", "HUMA is governance exposure. Yield on deposits belongs to depositors and carries credit risk."],
      ["Regulatory geography", "Payfi touches money transmission rules in many jurisdictions. That is a live constraint, not a footnote."],
      ["Liquidity", "The token's market is modest. The panel's pool depth is the real exit size."]
    ],
    riskNote: "The token contract reports no mint or freeze authority, which removes one class of risk. What remains is credit and operations in an asset class that depends on institutions actually paying their invoices, and a token whose price is a bet on the network growing.",
    q3: ["Does HUMA earn the interest on the loans?", "No. Interest accrues to the liquidity providers who fund the advances. The token represents governance and ecosystem exposure, and its price moves on the project's prospects rather than on the loan book's yield."]
  },
  {
    slug: "virtual", sym: "VIRTUAL", name: "Virtual Protocol", mint: "3iQL8BFS2vE7mww4ehAqQHAsbmRNCrPxizWAT2Zfyr9y", cat: "ai",
    blurb: "VIRTUAL is the token behind Virtuals Protocol, an AI-agent launchpad whose agents trade and earn on-chain.",
    lede: "VIRTUAL is the token of Virtuals Protocol, a platform where AI agents are launched with their own tokens. This page reads the Solana mint's live price, tape, pool depth and RugCheck flags.",
    about: [
      "Virtuals lets developers launch agents that can hold wallets, act on social platforms and earn fees, with each agent having its own token paired against VIRTUAL. The protocol token is the unit of account for that economy and the asset used to create new agents.",
      "The model made agents a tradable asset class in 2024 and 2025, and it also produced a large number of tokens with nothing behind them beyond an idea and a Telegram channel. This Solana mint is a bridged representation of the token that lives primarily on Base."
    ],
    watch: [
      ["Bridged, not native", "The economics belong to another chain. Confirm what this Solana mint actually claims before treating it as the same asset."],
      ["Agent quality", "The launchpad's value tracks the agents it produces. Most fail, and the token's price follows the few that work."],
      ["Supply and unlocks", "Read the emission schedule. Agent launches and incentives dilute holders."],
      ["Depth", "The Solana pool is thinner than the native market. The panel prints it."]
    ],
    riskNote: "The report shows both a mint and a freeze authority, consistent with a bridged token issued by a custodian. Beyond that, the exposure is a young sector's cycle: agent tokens are extremely speculative, and a platform token is a leveraged bet on that speculation continuing.",
    q3: ["Is the Solana VIRTUAL the same as the Base token?", "It is meant to track it through a bridge, which is a claim on tokens held elsewhere. Different chain, different contract, an added issuer. If the bridge's redemption were paused, the two prices could separate."]
  },
  {
    slug: "aixbt", sym: "AIXBT", name: "aixbt by Virtuals", mint: "14zP2ToQ79XWvc7FQpm4bRnp9d6Mp1rFfsUW3gpLcRX", cat: "ai",
    blurb: "AIXBT is the token of an AI agent that posts market commentary — an agent with an audience rather than a product.",
    lede: "AIXBT is the token attached to aixbt, an AI agent that posts crypto market commentary from a public account. This page reads the Solana mint's live price, tape, pool depth and RugCheck flags.",
    about: [
      "aixbt was one of the first Virtuals agents to attract a real following: it publishes market observations, accumulates a track record in public, and its token trades on the reputation of that output.",
      "That is a strange asset class. There is no revenue share to the token by default and no claim on the agent's account; the price reflects an audience's expectation that the agent stays relevant. When attention moves, the token has nothing else holding it up."
    ],
    watch: [
      ["Attention is the asset", "An agent's token tracks its audience. Follower growth and engagement are better signals than chart patterns."],
      ["Bridge wrapper", "This Solana mint represents the token that lives elsewhere. Read the issuer and the redemption terms."],
      ["Reputation risk", "One badly wrong call, or an account takeover, damages an agent's brand permanently."],
      ["Thin liquidity", "The Solana pool is small. Size against the panel, not against the market cap."]
    ],
    riskNote: "The contract rows reflect a bridged token: a mint authority for issuance against deposits. The rest is a bet on an AI persona staying interesting in a market that produces new personas every week, with no cash flow to anchor a valuation.",
    q3: ["Does AIXBT pay holders anything?", "Not by default. The token is a market position on the agent's relevance, and any fee-sharing would be a project announcement rather than something the contract guarantees."]
  },
  {
    slug: "claudia", sym: "CLAUDIA", name: "Claudia", mint: "2j5SaS7xy776qCBpyPQbZjyQSAtKiFgrwjfErthnW2ZM", cat: "ai",
    blurb: "CLAUDIA is an AI-agent meme token minted on Token-2022, with a clean contract and a story that is entirely narrative.",
    lede: "CLAUDIA is a Solana AI-agent token built on the newer Token-2022 program. This page reads its live price, tape, pool depth and RugCheck flags, and notes the program id because it changes how wallets see the token.",
    about: [
      "Most tokens here use the original SPL token program; CLAUDIA uses Token-2022. That does not make it safer or riskier by itself, but it does mean older tools may display or transfer it differently, and the report's extension rows are worth a look.",
      "The project is part of the AI-agent wave where the name and the persona carry the value. The contract is clean, which is the part a scan can confirm; everything about what the agent actually does is a claim from the team."
    ],
    watch: [
      ["Token-2022 support", "Check that the wallet or bot you use handles Token-2022, or your balance may look wrong."],
      ["Persona risk", "Agent tokens live and die on attention. Nothing in the contract creates demand."],
      ["Holder distribution", "A wide base with no authorities is a better starting point than a concentrated one, and the report prints both rows."],
      ["Liquidity", "Moderate pools, real depth. Read the panel before a large trade."]
    ],
    riskNote: "The report comes back clean: no mint authority, no freeze authority, and a low score. That is a genuinely good contract result and it says nothing about whether an AI persona has a future. Narrative tokens with clean contracts still go to zero.",
    q3: ["Why does CLAUDIA use Token-2022?", "It is the newer Solana token standard with optional extensions. Some projects prefer it for metadata and control features. For a holder the practical question is whether your wallet and the pools you use support it."]
  },
  {
    slug: "kled", sym: "KLED", name: "KLEDAI", mint: "1zJX5gRnjLgmTpq5sVwkq69mNDQkCemqoasyjaPW6jm", cat: "ai",
    blurb: "KLED is an AI-sector token on Solana with a clean contract, a moderate market, and a story the chain cannot verify.",
    lede: "KLED is a Solana token in the AI-agent corner of the market. This page reads its live price, tape, pool depth and RugCheck flags, and marks clearly where verified data stops.",
    about: [
      "The AI sector on Solana is large enough that tokens sort themselves by liquidity and age rather than by pitch. KLED trades in the middle of that pack: real pools, a real holder base, and a narrative built around AI tooling that a chain scan cannot confirm or deny.",
      "What the panel does confirm is the mechanical side. There is no mint authority and no freeze authority in the report, liquidity is moderate, and the tape shows whether people are buying or selling today. That is the honest floor for judging a token like this."
    ],
    watch: [
      ["Claims vs contracts", "The token's description comes from its team. The contract rows are what you can check yourself."],
      ["Tape", "Buy and sell counts show whether interest is real or a single wallet cycling."],
      ["Depth", "Moderate liquidity means a large order moves the price. Read the pool number first."],
      ["Sector beta", "AI tokens move with the sector more than with their own news. Expect correlation."]
    ],
    riskNote: "No authorities and a low risk score mean the contract itself is not the hazard. The hazard is the usual one for a small AI token: a story with no verifiable product, thin liquidity, and a price that depends on the sector staying fashionable.",
    q3: ["What does KLED actually do?", "That is a question for the project, not for a scanner. This page prints market data and contract facts. Anyone telling you a scan proves a roadmap is overselling what a token report can see."]
  },
  {
    slug: "avici", sym: "AVICI", name: "Avici", mint: "BANKJmvhT8tiJRsBSS1n2HryMBPvT5Ze4HU95DUAmeta", cat: "ai",
    titleOverride: "AVICI: Live Price, Market Cap, Holders &amp; Rug Check | AutoCat",
    h1Override: "AVICI — live price, market cap, holders and rug check",
    descOverride: "AVICI is a MetaDAO-launched Solana token: this page reads its live price, market-cap, pool depth, top holders and RugCheck flags from public data, with no wallet or sign-up.",
    blurb: "AVICI is a MetaDAO-launched token: a project that raised through futarchy markets rather than a conventional sale.",
    lede: "AVICI is a Solana token launched through MetaDAO's futarchy structure. This page reads its live price, tape, pool depth and RugCheck flags and explains what the launch mechanism means for holders.",
    about: [
      "MetaDAO's launch model asks the market to price a proposal before it is funded, so projects raise against a conditional bet rather than a fixed sale. AVICI came through that process, which gives it a public record of how its market behaved before the token traded widely.",
      "The mint address carries a suffix that identifies the issuer's programme, a detail worth noticing: it is not a pump.fun mint and it was not created by a random wallet. That does not guarantee anything about the product, but it does say who launched it and through what."
    ],
    watch: [
      ["Launch structure", "Futarchy launches have conditional funding rules. Read what applies to this token before you assume a normal float."],
      ["Treasury conduct", "Project-run treasuries that sell to fund operations dilute holders. Watch the wallet, not the posts."],
      ["Product evidence", "The launch mechanism is not the product. Look for anything shipping."],
      ["Liquidity", "Moderate depth. The panel shows what an exit would cost."]
    ],
    riskNote: "The report shows a mint authority, so supply is not frozen by contract. A MetaDAO launch comes with more process than most, and process is not performance: the token still has to earn a market after the launch market closes.",
    q3: ["What is futarchy in one line?", "A governance design where markets, not votes, decide: a proposal passes only if betting markets say the project would be worth more with it. MetaDAO popularised the idea on Solana, and AVICI launched through its version of it."]
  },
  {
    slug: "snai", sym: "SNAI", name: "SwarmNode.ai", mint: "APbVLtq66bKBpUUdncHtVSab9TM1UrcqZ9wodXzmpump", cat: "ai",
    blurb: "SNAI is SwarmNode's token: compute for AI agents, sold as a network rather than a single server.",
    lede: "SNAI is the token of SwarmNode.ai, a project offering serverless compute for AI agents. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Agents need somewhere to run, and running them cheaply on demand is a real infrastructure problem. SwarmNode's pitch is a marketplace of nodes that execute agent code without the developer managing servers, paid in the project's token.",
      "That is a DePIN-shaped idea with a small market cap attached. The token's value depends on developers actually using the network, and the panel will tell you how much trading interest exists while you decide whether that is happening."
    ],
    watch: [
      ["Real usage", "Node demand is the product. Without paying customers the token is a placeholder."],
      ["Token role", "If payments happen in the token, usage creates demand. If they do not, the token is only governance."],
      ["Tiny market", "This is a very small float, and the depth number on the panel is the honest size of what you can sell."],
      ["Contract", "The report shows no authorities, which is the good outcome for a launchpad mint."]
    ],
    riskNote: "The contract is clean and the market is tiny. Those two facts together mean the risk is not a rug in the classic sense: it is that a small infrastructure token with modest usage can lose most of its value through indifference rather than malice.",
    q3: ["Is SNAI a compute token like Render?", "Both sell compute, at very different scale. Render has years of paid usage and a large market; SNAI is a young network with a small float. Same category, not the same maturity."]
  },
  {
    slug: "buzz", sym: "BUZZ", name: "Hive AI", mint: "9DHe3pycTuymFk4H4bbPoAJ4hQrr2kaLDF6J6aAKpump", cat: "ai",
    blurb: "BUZZ is Hive AI's token: an agent-tooling project with a wide holder base and a small market.",
    lede: "BUZZ is the token of Hive AI, a Solana AI project. This page reads its live price, tape, pool depth and RugCheck flags and lays out what the data does and does not establish.",
    about: [
      "Hive AI positions itself around agent tooling: infrastructure for agents that need to coordinate or share work. That is a crowded pitch in 2026, and the differentiator usually turns out to be distribution rather than technology.",
      "The holder base here is wide for the market cap, which suggests the token reached real users rather than a few wallets. Whether that broad base translates into a product is the open question, and it is not one a scan can settle."
    ],
    watch: [
      ["Distribution vs product", "A wide base is encouraging. It is also what a well-run launch produces with no product at all."],
      ["Depth", "The market is small. Read the pool before sizing anything."],
      ["Tape", "Watch whether buys and sells are balanced or one side dominates on low volume."],
      ["Authorities", "The report shows no mint or freeze authority. That removes the classic rug vector."]
    ],
    riskNote: "A clean contract with no authorities is the strongest thing this token has going for it mechanically. The rest is sector risk: an AI label, a small market, and the possibility that the project never ships anything that anyone pays for.",
    q3: ["Is BUZZ related to the Buzz agent framework?", "That is a claim only the project can make. This page reads the mint and the market for it. Verify any association from the project's own channels before you rely on it."]
  },
  {
    slug: "frontier", sym: "FRONTIER", name: "AI Frontier", mint: "58QyXQ1UDgHh64EiTsCeevVM9cLPqBDNf3qZE6EdfUhZ", cat: "ai",
    blurb: "FRONTIER is a small AI-sector token on Solana: a name that promises a frontier and a market that has yet to price one.",
    lede: "FRONTIER is a Solana token in the AI category. This page reads its live price, tape, pool depth and RugCheck flags, and is explicit that the name is a claim rather than a description.",
    about: [
      "There is no shortage of tokens whose names reference artificial intelligence. Sorting them takes more than a scan: it takes a product, users, or at least a long enough history that the market has formed a view. FRONTIER has a small market and a short record.",
      "What the panel gives you is the mechanical picture. A mint authority still exists in the report, liquidity is thin, and the tape is small. Those are the facts to weigh against whatever the project says it is building."
    ],
    watch: [
      ["Mint authority", "Supply can still be expanded. Ask who holds that key and why."],
      ["Thin liquidity", "Small pools mean a modest order can move the price a long way. Check depth first."],
      ["Short history", "There is little record to judge conduct by. Early tokens are judged on the team's behaviour over time."],
      ["Sector correlation", "It will move with AI tokens generally, in both directions."]
    ],
    riskNote: "The live mint authority is the clearest concrete risk on this page: supply is not fixed by contract. Everything else is the ordinary hazard of a young, small AI token where the name promises more than the market has evidence for.",
    q3: ["What makes an AI token real?", "Usage you can verify: paying users, integrations, code that does something. A ticker and a landing page are not evidence, and neither is a token scan, which only reads contract state and market data."]
  },
  {
    slug: "wojak", sym: "WOJAK", name: "Wojak", mint: "8J69rbLTzWWgUJziFY8jeu5tDwEPBwUz4pKBMr5rpump", cat: "meme",
    blurb: "WOJAK is the token of the oldest crying-face meme on the internet, with a clean contract and no story beyond the face.",
    lede: "WOJAK is a Solana memecoin built on the Wojak character, the hand-drawn crying figure that has been a reaction image for over a decade. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Wojak predates almost every other meme in this cluster. The face has been used to mock earnestness, despair and the crypto market itself for years, which gives the token a recognition advantage and also a problem: a face everyone knows is not scarce.",
      "The contract comes back clean, with no mint or freeze authority, which is the best outcome available for a pump.fun-era launch. That leaves you with the question every meme asks: is the audience growing, or is this a familiar image with a small market attached."
    ],
    watch: [
      ["Recognition is not demand", "The meme is old and universal. That does not make this particular token the one people will buy."],
      ["Name collisions", "There are many Wojak tokens on many chains. The address in the header is the only one these numbers describe."],
      ["Holder base", "A decent spread means fewer single-wallet exits. The report prints the count."],
      ["Depth", "Small pools. The panel is the real measure of exit size."]
    ],
    riskNote: "No authorities and a low score, so the contract is not the risk. The risk is that the meme's cultural reach is already fully priced in: ten years of recognition and a market cap under a million dollars tells you something about how much of that attention converts.",
    q3: ["Is WOJAK the original Wojak?", "The character is a decade-old internet meme with no owner. This token is one of many that borrow it. Nothing here is official, and the ticker alone does not identify the canonical one."]
  },
  {
    slug: "birb", sym: "BIRB", name: "Moonbirds", mint: "G7vQWurMkMMm2dU3iZpXYFTHT9Biio4F4gZCrwFpKNwG", cat: "meme",
    blurb: "BIRB is the token attached to Moonbirds, an NFT brand that moved its collection and its token onto Solana.",
    lede: "BIRB is the token of the Moonbirds NFT brand, which relocated to Solana. This page reads its live price, tape, pool depth and RugCheck flags and separates the NFT collection from the fungible token.",
    about: [
      "Moonbirds was one of the highest-profile profile-picture collections of the last cycle, and its owners moved the project to Solana and launched a fungible token alongside it. BIRB is that token: a liquid expression of a brand whose main asset is an existing collector base.",
      "The distinction matters. The NFTs are individual items with their own market; BIRB is a fungible token whose price reflects the brand's momentum. Holding one is not holding a bird, and the two can move in opposite directions."
    ],
    watch: [
      ["Brand vs collection", "NFT floor prices and the token price are different markets. Watch both if you care about the underlying."],
      ["Holder base", "A large holder count with a modest market cap means a lot of small positions — less exit pressure per wallet, less conviction per wallet."],
      ["Timeline of a brand", "NFT brands have a habit of fading. The token inherits that risk directly."],
      ["Depth", "Reasonable pools for the size. The panel prints them."]
    ],
    riskNote: "The report shows no mint or freeze authority, so the contract is not a rug vector. The exposure is brand risk: a collection that peaked in a previous cycle, relaunched on a new chain, now asking the market to value its name again.",
    q3: ["Does BIRB give me any rights to the NFT collection?", "No. It is a separate fungible token launched by the project. Holding it does not entitle you to a Moonbird, to royalties, or to any share of the collection's sales."]
  },
  {
    slug: "spx", sym: "SPX", name: "SPX6900", mint: "J3NKxxXZcnNiMjKw9hYb2K4LUxgwB6t1FtPtQVsv3KFr", cat: "meme",
    blurb: "SPX is the Wormhole-bridged version of SPX6900, a satirical market-cap meme whose wrapper adds a trust layer.",
    lede: "This SPX token is the Wormhole-bridged SPX6900 on Solana. This page reads its live price, tape, pool depth and RugCheck flags and explains what the bridge adds to a joke about the stock index.",
    about: [
      "SPX6900 is a meme built on a fake index and a running gag about flipping the S&P 500's market cap. Its community is unusually persistent, which is the asset: a meme that survives a full cycle has demonstrated something a new one has not.",
      "This Solana mint is a bridged claim on the original token, most of whose liquidity lives elsewhere. That means the price here is derived, and the wrapper is a dependency the joke does not advertise."
    ],
    watch: [
      ["Wrapper dependency", "The token's value depends on the bridge holding the original. That is a separate risk from the meme."],
      ["Cross-chain price", "Compare with the native market. A persistent discount means the wrapper is being doubted."],
      ["Community persistence", "SPX6900's strength is longevity. Watch whether that holds rather than a single week's chart."],
      ["Depth", "Bridged pools are thinner. The panel prints the real exit size."]
    ],
    riskNote: "The mint authority in the report belongs to the bridging arrangement, not to a deployer who can print memes. The layered risk is what to weigh: a satirical asset, a community narrative, and an issuer in between you and the original token.",
    q3: ["Is SPX6900 the real S&P 500?", "No. It is a joke about the index, with no exposure to any equity, fund or index. The name is the punchline. Anyone conflating the two is either confused or selling something."]
  },
  {
    slug: "pepe", sym: "PEPE", name: "Pepe", mint: "PEPEqnuuCDbBC89p1u9vpnP1KQ2oj1xTcQBsjt9X55m", cat: "meme",
    blurb: "PEPE on Solana is not the Ethereum Pepe: same frog, different contract, entirely different liquidity.",
    lede: "This PEPE token is a Solana mint carrying the Pepe name. This page reads its live price, tape, pool depth and RugCheck flags and is explicit about the collision with the Ethereum token.",
    about: [
      "Pepe the Frog is the most reproduced meme in crypto, and the PEPE token on Ethereum became one of the largest memecoins in the market. Every chain has its own tokens using the name, and none of them are the same asset as the original.",
      "That makes this one of the pages where the address matters most. If someone tells you to buy PEPE, the only safe response is to ask which chain and which mint, then compare it with the address printed above."
    ],
    watch: [
      ["Ticker collision", "The Ethereum PEPE is a different token with far larger liquidity. This is not it."],
      ["Derivative dynamics", "A same-name token on another chain usually trades as a beta to the original, not as its own story."],
      ["Mint authority", "The report shows one, so supply can grow. That is material for a meme token."],
      ["Depth", "Small pools relative to the name's recognition. Read the panel before sizing."]
    ],
    riskNote: "A live mint authority plus a borrowed name is a combination to treat carefully: new supply can be issued on top of a token whose only asset is recognition it does not own. The scan can show the authority; it cannot show intent.",
    q3: ["Is this the famous PEPE?", "No. The widely traded PEPE is an Ethereum token with a different contract address. This is a Solana mint using the same name, and the two have separate supplies, separate pools and separate risks."]
  },
  {
    slug: "doge", sym: "DOGE", name: "Dogecoin", mint: "DoGEV7LASBkQbibMc5k5vKnTZoMg423GpJ5QtJEGfm7R", cat: "meme",
    blurb: "DOGE on Solana is a bridged dog, not Dogecoin: a claim on the original asset with a wrapper in between.",
    lede: "This DOGE token is a Solana representation of Dogecoin. This page reads its live price, tape, pool depth and RugCheck flags and makes the distinction that matters most: it is not DOGE on Dogecoin's chain.",
    about: [
      "Dogecoin has its own chain, its own miners and its own issuance. A token called DOGE on Solana is a claim on that asset issued by a bridge, and its price is derived from the original plus whatever premium or discount Solana's market applies.",
      "For traders the wrapper is convenient; for holders it is a stack of extra dependencies. The most common way people lose money with assets like this is not a crash in the underlying, it is buying the wrong contract for the ticker they meant."
    ],
    watch: [
      ["Bridge dependency", "The wrapper is only as good as the issuer. Its redemption terms are the risk to understand first."],
      ["Ticker ambiguity", "Many DOGE-named tokens exist across chains. Verify the mint, every time."],
      ["Derived pricing", "Compare against the native market. Persistent gaps tell you how the wrapper is being treated."],
      ["Thin Solana pools", "Liquidity here is a fraction of the original market. The panel shows it."]
    ],
    riskNote: "The mint authority belongs to the bridging mechanism that issues supply on deposit. That is expected and it is also the point of failure: if the bridge stops honouring redemptions, the token becomes a floating claim with no floor other than the pool.",
    q3: ["Is this Dogecoin?", "It is a Solana token that represents Dogecoin through a bridge. The coin itself lives on its own chain. Same name, different contract, an issuer in between, and additional risk that holding native DOGE does not carry."]
  },
  {
    slug: "gme", sym: "GME", name: "GameStop", mint: "8wXtPeU6557ETkp9WHFY1n1EcU6NxDvbAggHGsMYiHsB", cat: "meme",
    blurb: "GME is a Solana memecoin named after the stock: no equity, no company, just the ticker and the lore.",
    lede: "GME is a Solana memecoin that borrows the GameStop ticker. This page reads its live price, tape, pool depth and RugCheck flags and states the obvious thing plainly: it is not a share.",
    about: [
      "The GameStop saga made a ticker into a story about retail traders against institutions. A Solana token using that ticker inherits the story and none of the company: no equity, no dividend, no vote, no claim on a single store.",
      "That is normal for memecoins and worth saying anyway, because the confusion is the pitch. The token's price reflects how many people want to own a piece of the legend at this moment."
    ],
    watch: [
      ["Not a stock", "Zero connection to GameStop the company. Anyone implying otherwise is misleading you."],
      ["Lore decay", "The 2021 story is old. Memes that lean on a five-year-old event have to keep finding new participants."],
      ["Clean contract", "No mint or freeze authority in the report, which is the good outcome for a launch like this."],
      ["Depth", "Reasonable pools for a meme of this size. The panel prints them."]
    ],
    riskNote: "The contract is clean and the story is borrowed. That is a cleaner starting point than many memes here, and it still leaves a token whose value depends entirely on attention that the underlying company has no part in generating.",
    q3: ["Do I own GameStop stock if I buy this?", "No. It is a memecoin on Solana with no relationship to the company, its shares or its business. If you want the stock, a broker is the only route, and this token is not a substitute."]
  },
  {
    slug: "bert", sym: "Bert", name: "Bertram The Pomeranian", mint: "HgBRWfYxEfvPhtqkaeymCQtHCrKE46qQ43pKe8HCpump", cat: "meme",
    blurb: "Bert is a dog meme with a name and a face: a Pomeranian token with a clean contract and a small market.",
    lede: "Bert is a Solana memecoin built around Bertram the Pomeranian. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Dog memes are the backbone of Solana's meme economy, and each new one needs a specific dog rather than a generic one. Bertram is that: a named Pomeranian with a face the community can rally around.",
      "There is nothing to analyse beyond the mechanics and the audience. The contract reports no mint or freeze authority, liquidity is moderate, and the price will do whatever the community's attention does."
    ],
    watch: [
      ["Specific vs generic", "A named animal is a stronger meme than a breed. Attention still has to arrive."],
      ["Holder spread", "A wide base means fewer single wallets that can end the chart."],
      ["Depth", "Small pool, real price impact on size. The panel shows it."],
      ["Copycats", "Dog memes breed imitations fast. The mint in the header is the identity."]
    ],
    riskNote: "No authorities in the report, so the contract is not the hazard. The hazard is the standard meme one: a cute animal, a small market, and the fact that the next cute animal arrives within a week.",
    q3: ["Is Bert associated with a real dog?", "The token is named after a Pomeranian, and that is as far as a scan can go. Whether the dog is real, whose it is, and what the project does with the brand are claims from the team."]
  },
  {
    slug: "ufd", sym: "UFD", name: "Unicorn Fart Dust", mint: "eL5fUxj2J4CiQsmW85k5FG9DvuQjjUoBHoQBi2Kpump", cat: "meme",
    blurb: "UFD is the unicorn that became a viral joke about AI-generated memecoins — and then a real market.",
    lede: "UFD, Unicorn Fart Dust, is a Solana memecoin that went viral as an accidental-looking joke. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "UFD's rise was a story about a creator who did not look like a crypto native making a deliberately silly token, and a market that found the honesty refreshing. The token itself does nothing: it is a unicorn, a cloud, and a joke told in a ticker.",
      "That is not a weakness in memecoin terms. Recognition and an origin story are the product, and UFD has both in a way that a hundred imitators do not. What it does not have is anything that survives a change in fashion."
    ],
    watch: [
      ["Origin story", "The story is the asset. Its durability is the thing to judge."],
      ["Imitators", "The name invited copies immediately. Compare the mint before buying anything called UFD."],
      ["Holder base", "A wide distribution lowers the chance that one wallet ends the market."],
      ["Depth", "Moderate. The panel prints the pool that a large sale would hit."]
    ],
    riskNote: "The report shows no mint or freeze authority, and the market is real for its size. Everything else is narrative: a viral moment is a great start and a poor guarantee, and tokens built on one tend to fade when the next moment arrives.",
    q3: ["What does UFD do?", "Nothing functional. It is a memecoin: a joke, a mascot and a market. Anyone describing a utility roadmap for it is describing something the token does not currently have."]
  },
  {
    slug: "hodl", sym: "HODL", name: "HODL", mint: "Hh3oTaqDCKKfdBgsQEvxp9sUwyNf8x9qmKqEMLBWpump", cat: "meme",
    blurb: "HODL is a memecoin built on the oldest word in crypto, minted on Token-2022 rather than the standard program.",
    lede: "HODL is a Solana token that takes the crypto slang for holding as its entire premise. This page reads its live price, tape, pool depth and RugCheck flags, and notes that it uses Token-2022.",
    about: [
      "The word dates to a 2013 forum post written by someone who was drunk and misspelled hold. It became the industry's most repeated advice, which makes it a strong meme and a weak differentiator: everyone knows the word, so nobody needs this token to enjoy it.",
      "Token-2022 matters practically. Wallets and bots that only handle the original program can display or transfer it incorrectly, so check yours before treating a balance as wrong."
    ],
    watch: [
      ["Token-2022 handling", "Confirm your wallet and any bot you use support the newer program before trading size."],
      ["One-word premise", "A slogan is a low ceiling. The market has to keep finding the joke funny."],
      ["Clean contract", "No authorities in the report, which is the good outcome mechanically."],
      ["Depth", "Moderate pools for a small cap. Read the panel."]
    ],
    riskNote: "Contract rows are clean, and the only mechanical wrinkle is the Token-2022 program, which is a compatibility question rather than a risk rating. Beyond that this is a slogan token: the price is attention, and attention is not a business.",
    q3: ["Why does it matter that HODL is Token-2022?", "Because support varies. Pools and wallets built for the original token program may not handle it well, and a balance that looks wrong is usually the tool rather than the token."]
  },
  {
    slug: "buttcoin", sym: "Buttcoin", name: "Buttcoin", mint: "Cm6fNnMk7NfzStP9CZpsQA2v3jjzbcYGAxdJySmHpump", cat: "meme",
    blurb: "Buttcoin is a joke at crypto's expense: an old satire turned into a token, minted on Token-2022.",
    lede: "Buttcoin is a Solana memecoin named after the long-running internet satire of cryptocurrency. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Buttcoin started as a parody subreddit mocking crypto's excesses, which makes a token using the name a self-aware joke: buy the thing that makes fun of the thing you are doing. The irony is the product and it is also the limit.",
      "The token uses Token-2022, so older wallets can misread it. Otherwise the mechanics are ordinary: moderate liquidity, a wide holder base for the size, and no authorities in the report."
    ],
    watch: [
      ["Irony has a short arc", "The joke lands once. What keeps a parody token alive is community, not the pun."],
      ["Token-2022 compatibility", "Check your tools support it before you size a position."],
      ["Name spelling", "Buttcoin variants exist. Verify the mint in the header."],
      ["Depth", "Small pools. Read the panel before a large sale."]
    ],
    riskNote: "No mint or freeze authority, so the contract is not the risk. The risk is that a satire token's audience is people who are already laughing at crypto, which is a niche that does not reliably grow.",
    q3: ["Is Buttcoin a criticism of crypto?", "It borrows the name from one. The token itself is a memecoin that trades like any other: a market position on a joke, with no stance and no product behind it."]
  },
  {
    slug: "si", sym: "SI", name: "Super Inu", mint: "DEW9dSN6QpWyNthphCpMmAbZP1Q4cEKR9xQXAri98WDP", cat: "meme",
    blurb: "SI is Super Inu, a dog token on Token-2022 with a wide holder base and a short history.",
    lede: "SI, Super Inu, is a Solana dog memecoin minted on the Token-2022 program. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "The Inu suffix is the oldest naming convention in memecoins, inherited from the dog tokens that started the genre. Super Inu adds a prefix and a superhero pose, which is as much differentiation as most of this category gets.",
      "It uses Token-2022 and reports a small risk score with no authorities. The holder count is high for the market cap, which is worth reading as many small positions rather than deep conviction."
    ],
    watch: [
      ["Category ceiling", "The Inu family is crowded and old. Standing out takes more than a name."],
      ["Token-2022 support", "Make sure your wallet and the pools you use handle the newer program."],
      ["Holder spread", "High count with low cap means many small wallets. That cuts both ways."],
      ["Depth", "Moderate pools. The panel is the honest exit measure."]
    ],
    riskNote: "The contract is clean and the score is low, so the mechanical risk is small. The strategic risk is a generic dog token in a market where the leaders are already chosen and the imitators mostly trade sideways until they do not.",
    q3: ["Is Super Inu related to Shiba Inu?", "No. The Inu suffix is a naming tradition, not a family tree. Different chain here, different contract, different team, and no relationship to the older dog tokens."]
  },
  {
    slug: "mihao", sym: "mihao", name: "ni hao cat", mint: "4CxjZyMNoF1p6eXHXHv1TWpS2X47CuUmLwtGe18spump", cat: "meme",
    blurb: "ni hao cat is a Chinese-speaking community's cat meme on Solana, with a wide base and a modest market.",
    lede: "ni hao cat is a Solana cat memecoin with a Chinese-language community. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Solana's memecoin market is global, and different language communities produce their own mascots. A cat that says hello in Mandarin is a simple premise with a specific audience: traders who want a meme that reads in their own language.",
      "That focus is an advantage in a crowded field, because it gives the token a defined community rather than a generic animal. It also caps the upside to the size of that community and its willingness to keep buying."
    ],
    watch: [
      ["Community language", "The niche is the point. Watch whether the community is active in its own channels."],
      ["Cross-market flow", "Tokens with a regional base can move sharply when a large holder rotates out."],
      ["Contract", "No authorities in the report and a low score, which is a good mechanical start."],
      ["Depth", "Real pools for the size, but thin on a large order. The panel shows it."]
    ],
    riskNote: "The contract is clean, so the risk is social rather than technical: a meme tied to one language community can stay lively for years or lose its channel in a month, and the token has no other support beneath it.",
    q3: ["Is ni hao cat a Chinese project?", "It markets itself to Chinese-speaking traders and its name is the Mandarin greeting. Beyond that, a scan cannot tell you who the team is or where they are. Judge the community from its own channels."]
  },
  {
    slug: "dood", sym: "DOOD", name: "Doodles", mint: "DvjbEsdca43oQcw2h3HW1CT7N3x5vRcr3QrvTUHnXvgV", cat: "meme",
    blurb: "DOOD is Doodles' token: an NFT brand's bet that a fungible token can revive a collection.",
    lede: "DOOD is the token of Doodles, an NFT collection that launched a fungible token on Solana. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Doodles is one of the best-known profile-picture collections of the last cycle, with a distinctive illustrated style and a Hollywood-adjacent brand strategy. DOOD is separate from the NFTs: it is the liquid token meant to give the brand a broader audience than JPEG owners.",
      "The bet is that a fungible token can pull in people who would never buy an NFT. That has worked for some brands and not for others, and the deciding factor is usually whether the token comes with anything to do."
    ],
    watch: [
      ["Token vs NFT", "Two markets for one brand. The floor price of the collection and the token can move in opposite directions."],
      ["Utility", "Check whether the token actually unlocks anything in the ecosystem or is purely speculative."],
      ["Brand momentum", "NFT brands live and die on relevance. The token inherits that curve."],
      ["Depth", "Reasonable pools. The panel prints the depth a large order would hit."]
    ],
    riskNote: "The report shows no mint or freeze authority, which is the good contract outcome. The exposure is brand execution: a well-known name with a modest market cap is either undervalued attention or a sign that the audience has moved on.",
    q3: ["Do I get a Doodle NFT by holding DOOD?", "No. The NFTs and the token are separate. DOOD is a fungible token issued by the project, and any perks it unlocks are decided by the team rather than guaranteed by the contract."]
  },
  {
    slug: "npc", sym: "NPC", name: "Non-Playable Coin", mint: "BeGY8KqKxboEwRbJd1q9H2K829jS4Rc5dEyNMYXCbV5p", cat: "meme",
    blurb: "NPC is the Wormhole-bridged version of Non-Playable Coin: a meme about being a background character, wrapped for Solana.",
    lede: "This NPC token is the Wormhole-bridged Non-Playable Coin on Solana. This page reads its live price, tape, pool depth and RugCheck flags and explains the wrapper.",
    about: [
      "Non-Playable Coin is a long-running Ethereum meme that turns the NPC insult into a mascot: a hybrid face that says the holder is a background character in someone else's game. It has outlasted most of its contemporaries.",
      "The Solana version is bridged, so the price here is derived from the original market plus the bridge's health. If you are buying the meme, you are buying it through an extra layer."
    ],
    watch: [
      ["Bridge backing", "The wrapper depends on the issuer holding the original. That is the added risk."],
      ["Derived price", "Compare with the native market. A gap is information about the wrapper."],
      ["Longevity", "NPC has survived multiple cycles, which is rare. Durability is its strongest claim."],
      ["Depth", "Bridged pools are thinner. The panel prints the real number."]
    ],
    riskNote: "The mint authority belongs to the bridge, which needs it to issue against deposits. The layered risk is a meme that has held up for years plus an issuer that has to keep honouring redemptions; the second is the part that can fail without warning.",
    q3: ["What is an NPC?", "Non-player character: in games, a figure with no agency, and online, an insult for someone seen as following the crowd. The token leans on the second meaning and has no connection to any game."]
  },
  {
    slug: "jailstool", sym: "jailstool", name: "Stool Prisondente", mint: "AxriehR6Xw3adzHopnvMn7GcpRFcD41ddpiTWMg6pump", cat: "meme",
    blurb: "jailstool is a joke about a stool that went to prison: absurdist meme humour with a wide holder base.",
    lede: "jailstool, formally Stool Prisondente, is a Solana memecoin built on an absurdist joke. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Some memecoins are built on a character, some on a pun. Stool Prisondente is the second kind: a piece of furniture with a criminal record, played completely straight. The absurdity is the whole idea.",
      "That kind of humour travels well on crypto timelines and produces a fast, wide holder base. It also produces tokens with almost no staying power, because the joke has no second act."
    ],
    watch: [
      ["Joke structure", "Absurdist memes peak fast. Watch whether the community is still making things a month from now."],
      ["Holder spread", "A wide base softens a dump but does not create demand."],
      ["Imitators", "Names like this get cloned. Verify the mint before buying anything similar."],
      ["Depth", "Thin pools for a token this size. Check the panel before a large order."]
    ],
    riskNote: "The contract reports no authorities and a moderate risk score, so the mechanics are unremarkable. The exposure is duration: a one-line joke has to keep being retold, and most of them stop being funny before the market stops holding.",
    q3: ["What does the name mean?", "It is a pun: a stool as a defendant. There is no product, no utility and no reference to anything real. That is the entire premise, stated plainly."]
  },
  {
    slug: "purpe", sym: "PURPE", name: "Purple Pepe", mint: "HBoNJ5v8g71s2boRivrHnfSB5MVPLDHHyVjruPfhGkvL", cat: "meme",
    blurb: "PURPE is a purple frog: a Pepe derivative that bets a colour change is enough of a twist.",
    lede: "PURPE, Purple Pepe, is a Solana memecoin that recolours the most famous frog in crypto. This page reads its live price, tape, pool depth and RugCheck flags.",
    about: [
      "Pepe derivatives are the largest family of copycat memes, and the usual move is a costume change: a different colour, hat or expression. Purple Pepe is exactly that, and it is honest about it.",
      "The interesting question for any derivative is whether it develops its own community or simply trades as beta to the original. Holder distribution and the tape are the clues, and both are on this page."
    ],
    watch: [
      ["Derivative beta", "Expect it to follow the original PEPE family, with more volatility."],
      ["Own community", "A derivative needs its own base to survive a downturn in the parent meme."],
      ["Clean contract", "No authorities in the report and a low score, which removes the classic rug vector."],
      ["Depth", "Small pools. The panel shows what a meaningful sale would cost."]
    ],
    riskNote: "The contract is clean, and the risk is category: a recoloured derivative in an overcrowded family usually trades on borrowed enthusiasm, and borrowed enthusiasm is withdrawn without notice.",
    q3: ["Is Purple Pepe affiliated with Pepe?", "No. It is an independent token that borrows the character. The Pepe name and image are not owned by anyone, so derivatives need no permission and share no supply, team or roadmap."]
  }
];

module.exports = { ADDED4 };
