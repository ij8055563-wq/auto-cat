/* AutoCat — Wave A batch: 50 more Solana tokens for the /scan/ cluster (201 → 251).

   Verification rule, same as batches 1-5: every mint below came out of the
   2026-12-08 three-way check — Jupiter lite-api /tokens/v2/search for the
   mint, DexScreener /latest/dex/tokens/<mint> for a live Solana pair whose
   base is this exact mint, RugCheck /v1/tokens/<mint>/report for a report
   whose mint field matches. 77 candidates were checked, 50 kept; the ones
   dropped for no indexed pool or for a pool too thin to print are listed in
   work/wave-a-50-tokens-1208-summary.md. Nothing here was typed from memory
   and nothing below is a rating.

   Two shapes are handled differently on purpose. The dollar tokens (JupUSD,
   USX, CASH, hyUSD, eUSX, PRIME, ONyc, jlUSDC) carry head overrides, because
   a reserve is read for its issuer rows and its pool depth, not for a sniper
   entry (playbook #88). The five xStocks are read as what they are: Token-2022
   mints of a claim on a listed share, where the interesting rows are the
   permanent delegate, the freeze switch and the gap between the pool's price
   and the share's own market.

   Where a famous ticker sits on a mint whose metadata does not point at the
   project that owns the name — and several in this batch do — the copy says
   so and leans on the address, the authority rows and the holder table
   instead of guessing at a team. The page's job is to print what the chain
   and the free feeds show; the reader decides the rest. */
"use strict";

const ADDED6 = [
  {
    slug: "psyopanime", sym: "PsyopAnime", name: "PsyopAnime", mint: "2nP9yKQNSGQy851iyawDvBkzkK2R2aqKArQCKc2gpump", cat: "meme",
    blurb: "PsyopAnime is a 2026 anime meme that turned over five times its pool depth in a day — a clean contract carrying a very busy tape.",
    lede: "PsyopAnime is an anime-themed memecoin launched in January 2026 that spent this session as one of the busiest tapes in the batch. This page reads its live price, pool depth and RugCheck report for the exact mint, with the terminal scan one tap away.",
    about: [
      "Most memecoins in this list are read for the contract first, because that is where the traps live. PsyopAnime is the other kind of case: a Token-2022 mint with no mint authority and no freeze authority, so the supply cannot be printed and a balance cannot be frozen, and a holder table that spreads across tens of thousands of accounts. The report is quiet, which moves the interesting question from the contract to the tape.",
      "And the tape is the reason this page exists. The deepest pool is a little over a hundred thousand dollars deep but traded several times that in twenty-four hours, which is the signature of a token people are moving in and out of rather than holding. That is not a compliment or a warning; it is what a pool with five times its own depth in daily turnover means for slippage in both directions."
    ],
    watch: [
      ["Turnover against depth", "A pool that trades several times its own size in a day prices every order by how crowded the moment is. Read the depth row, not the chart line."],
      ["Clean authority set", "No mint and no freeze authority on this Token-2022 mint. That removes dilution and freezing as hazards, and it is the strongest thing RugCheck can say about any mint."],
      ["What the anime is", "The name is a joke about staged internet theatre. Nothing in the mint ties the token to a studio, a licence or a person who could be asked about it."],
      ["Holder spread", "The top ten accounts hold roughly a third of supply. On a token this age that is a normal float, and it is also the group whose exits set the price."]
    ],
    riskNote: "RugCheck's report carries no flag at all on this mint: no authority, no concentration warning, nothing marked rugged. That is a contract answer and only a contract answer. The tape above shows a token trading many times its own pool depth a day, and turnover like that cuts the price in both directions with no help from anyone.",
    q3: ["Why is PsyopAnime's volume so much larger than its liquidity?", "Because the same tokens are cycling in and out rather than settling. When a pool trades several times its depth in a day, most of the volume is the same float changing hands, and the depth number is what a single large sell would actually meet."]
  },
  {
    slug: "pois", sym: "Pois", name: "Pois", mint: "CM65K38bqGePYkNQBjGRRDYMhyxgh9xTQg2HPQTFpump", cat: "meme",
    blurb: "Pois is a community takeover: the token outlived its original launch, and the people running it now are the people holding it.",
    lede: "Pois is a memecoin that changed hands as a project rather than only as supply — a takeover by its own holders. This page reads the live market panel and the RugCheck report for its exact mint, and keeps the difference between a community and a team in view.",
    about: [
      "A takeover happens when the original launch team walks away and the holders decide to keep going: they take over the socials, the site, the memes and the pool, usually without a treasury and without a contract. Pois is one of the ones that kept a holder base and a daily market after that handover, which is more than most managed.",
      "What the chain shows is a plain SPL mint from September 2025 with no mint or freeze authority, a pool in the low six figures and a holder table in the tens of thousands. What it cannot show is who is answering the messages today, whether anyone is being paid to, or what happens when the people doing it get tired. For a takeover token that last part is the whole risk."
    ],
    watch: [
      ["Who is actually running it", "A takeover means the operators are volunteers or holders. Find out who signs off on the site and the socials, because nobody is contractually obliged to."],
      ["The mint could not be changed", "No mint or freeze authority: the contract is finished, and the takeover cannot introduce a new supply lever even if it wanted to."],
      ["Rate of new holders", "A community token lives on new people arriving. A flat holder table with a steady price is a closed loop."],
      ["Depth against age", "This mint is over a year old and still trades in a pool that a single mid-sized order can move. Age is not depth."]
    ],
    riskNote: "The report is clean: no authority, no concentration flag, nothing marked rugged. On a takeover token the exposure that is not printed is continuity — the site, the socials and the willingness to keep posting all depend on people who can stop at any time.",
    q3: ["What is a community takeover token?", "A token whose original team left and whose holders kept the project alive, usually taking over the social accounts and the site. It has no company behind it and no obligation to anyone, which is both the appeal and the risk."]
  },
  {
    slug: "etchy", sym: "ETCHY", name: "Etchy", mint: "GM8EysYT8NRSsoULdeYShbRsUdhoUoiB9EN4eW3YETCH", cat: "meme",
    blurb: "ETCHY is the one memecoin here whose deepest pool is priced in wrapped bitcoin, not SOL — and it doubled in the session we read.",
    lede: "ETCHY is an etching-themed memecoin whose deepest indexed pool quotes against wrapped BTC rather than SOL or a dollar. This page reads its live panel and RugCheck report for the exact mint, and notes what a bitcoin-quoted pool means for the price you see.",
    about: [
      "Almost every memecoin on Solana is measured in SOL: the pool holds SOL, the chart is SOL, and the dollar price is a second conversion. ETCHY's deepest pool is priced against wrapped bitcoin, so the number on this page is a chain of two conversions — bitcoin to dollars, then the token to bitcoin — and the two can move apart on a day when bitcoin does.",
      "The rest of the picture is ordinary for a young meme: a mint from October 2026 with no mint or freeze authority, a pool in the low six figures, and a holder table in the thousands rather than the tens of thousands. The session we read had it up roughly a hundred percent, which on a holder base this size is a few hundred wallets agreeing at once."
    ],
    watch: [
      ["Two conversions in the price", "A WBTC-quoted pool means the dollar figure moves when bitcoin moves even if nothing trades in the token. Compare the token against bitcoin before reading the dollar chart."],
      ["Thin holder base against the cap", "A market cap in the low millions sitting on a holder table in the low thousands is a float that can be repriced by a handful of accounts."],
      ["Concentration", "The top ten accounts hold close to half the supply. RugCheck does not flag it, but half the float in ten wallets is the fact behind the flag."],
      ["What is being etched", "The theme is a meme about making a mark. There is no product, no fee, and no roadmap that the mint can enforce."]
    ],
    riskNote: "The report raises no flag and the mint has no authority, so the contract is as clean as a memecoin contract gets. What is left is market structure: a pool in the low six figures, half the supply in ten accounts, and a price quoted through bitcoin rather than dollars.",
    q3: ["Why is ETCHY priced against bitcoin instead of SOL?", "Because that is the deepest pool DexScreener indexes for the mint — whoever provided the liquidity chose bitcoin as the quote. It works, and it means the dollar price carries bitcoin's moves as well as the token's."]
  },
  {
    slug: "float", sym: "FLOAT", name: "FLOAT", mint: "Bv1a7cEj5aRnJQhMw4kRQqAFesMSd5LwcDnUzq52BMmr", cat: "meme",
    blurb: "FLOAT is a launchpad token with a pool that turns over as fast as it trades and a price that went nowhere all session.",
    lede: "FLOAT is the token of a Solana launchpad that named itself after the part of a share issue everyone argues about. This page reads its market panel and RugCheck report for the exact mint, and starts with the gap between a busy tape and a flat chart.",
    about: [
      "The word in the ticker is the useful one. A float is the supply actually available to trade, as opposed to the supply that exists, and on a launchpad token the float is usually a small slice of the total held by early buyers and market makers. A token named after that idea is inviting you to look at the same two numbers a share investor would.",
      "The session we read is a good demonstration. Volume and pool depth were roughly equal over twenty-four hours while the price barely moved, which is what market making looks like from outside: a lot of two-way flow, no net direction, and a book that keeps quoting. Diligence on a token like this starts with who is providing that depth."
    ],
    watch: [
      ["Volume without direction", "Equal turnover and a flat price usually means both sides are being filled continuously. That can be a healthy market or a rented one, and the tape cannot tell you which."],
      ["The launchpad behind it", "A platform token's demand comes from fees the platform earns. Read what the platform charges before reading what the token might be worth."],
      ["Clean authority set", "No mint or freeze authority: the platform cannot issue more, and nobody can freeze a balance. That is the floor, not the ceiling."],
      ["Top ten holders", "Roughly three in ten tokens sit in ten accounts. On a platform token those are often the treasury and the market maker."]
    ],
    riskNote: "RugCheck flags nothing on FLOAT and the mint has no authority, which leaves the ordinary hazards: a pool in the low six figures, a price set by whoever is quoting it, and a business model — running a launchpad — that has to survive the memecoin cycle.",
    q3: ["What does a launchpad token actually own?", "Usually a claim on fees the platform charges for launches, if the project has committed to one, and nothing else. The mint does not enforce a revenue share; the platform's own terms do."]
  },
  {
    slug: "qi", sym: "QI", name: "Quantum Inu", mint: "8TiMkgvsrat9tM2esko8zVTt99LZLpefUM4SnZaziXaQ", cat: "meme",
    blurb: "Quantum Inu is a dog meme with the full social stack, a Token-2022 contract with no authority, and a thirty percent drop on the day we read it.",
    lede: "Quantum Inu is a dog memecoin with an unusually complete set of channels for its size. This page reads its live price, pool depth and RugCheck report for the exact mint, and treats the drop in the panel as part of the description.",
    about: [
      "The joke is a merger of two memes — a dog and a physics word — and the build-out is more serious than the joke: a site, an X account, a Telegram, a Discord and a TikTok. That is a marketing operation, and marketing is what a memecoin has instead of a product. It tells you the team intends to keep promoting, not that anything is coming.",
      "The chain facts are plain. A Token-2022 mint from October 2026 with no mint or freeze authority, a pool under a hundred thousand dollars, a market cap under a million, and a holder table around thirty-eight thousand accounts with about a quarter of supply in the top ten. The session we read had it down nearly a third."
    ],
    watch: [
      ["A drop is not a discount", "A token down thirty percent in a day is being repriced by its holders, not marked down by a shop. There is no reference value to return to."],
      ["Depth under a hundred thousand", "At this pool size a single committed seller sets the price for everyone behind them. Work out your exit before your entry."],
      ["Marketing is the product", "The channel stack is the deliverable. Watch whether posting continues after the price stops paying for it."],
      ["Authority already renounced", "Mint and freeze authority are both revoked on this Token-2022 mint, so the two classic switches are off."]
    ],
    riskNote: "RugCheck raises nothing on the mint and both authorities are revoked, which is unusual for a meme this young. The risk that remains is the ordinary one: a sub-million-dollar cap, a pool that a few orders can empty, and a price that had already given up a third of itself in the session we looked.",
    q3: ["Does Quantum Inu have any connection to quantum computing?", "No. The name is a wordplay meme. Nothing in the mint or its metadata funds, licenses or represents any research or hardware."]
  },
  {
    slug: "mask", sym: "MASK", name: "Nullmask", mint: "HuAXPyDWDaMYFKuwQHpqL1oPnj93zdzWmtvFGzCeCUa7", cat: "meme",
    blurb: "Nullmask's Token-2022 mint carries a fee switch the owner can turn at any time — the one flag that changes what a trade costs.",
    lede: "MASK is the token of Nullmask, a privacy-themed project with one of the deepest pools among this batch's memes. This page reads its live panel and RugCheck report, and leads with the flag that actually changes a trade: an owner-controlled fee.",
    about: [
      "On the original token program a transfer costs what the pool says and nothing else. Token-2022 adds extensions, and one of them lets the mint's owner set a transfer fee that every movement of the token pays. RugCheck lists it as 'Fee config enabled', which is not a bug and not a rumour — it is a live setting whose current value and future value are decided by one key.",
      "That is why the fee row matters more than the chart here. A token whose holder table is in the tens of thousands, whose deepest pool quotes against ZEC, and whose market cap is a little over half its fully diluted value is a project with a real float and a real lock-up. All of that can be true while a fee switch quietly takes a percentage of every exit."
    ],
    watch: [
      ["Fee config enabled", "The owner can change transfer fees at any time. Before you size anything, check what the fee is set to today and who holds the key that changes it."],
      ["Four in ten tokens are not circulating", "Market cap sits well under fully diluted value, so more than forty percent of supply is not circulating. Find the unlock before you assume the float you see is the float there is."],
      ["Privacy theme, public ledger", "A privacy project's token still trades in a public pool with a public holder table. The product hides transfers; the token does not."],
      ["One large holder", "RugCheck flags a single holder with a large share on top of the 50% top-ten concentration. Two rows, one question: who are those wallets?"]
    ],
    riskNote: "Three flags here and each is specific: a single holder holding a large share, more than half the supply in ten accounts, and a fee configuration the owner controls. None of them is a rug on its own. Together they describe a token where cost per trade and cost per exit are someone else's setting.",
    q3: ["Can the Nullmask owner take a fee when I sell?", "The mint has a fee configuration the owner controls, and RugCheck flags it. Whether a fee is applied, and at what rate, is a setting on that mint — read it on the mint itself before trading rather than assuming today's number holds."]
  },
  {
    slug: "rush", sym: "RUSH", name: "Sat Rush", mint: "SATqS9DYpLQsM2z51P4QCoqJRHa5wboV4qjJerJRUSH", cat: "meme",
    blurb: "Sat Rush has the worst report in this batch: a live mint authority, unlocked LP and nine of ten tokens in the top ten wallets.",
    lede: "Sat Rush is the token whose RugCheck report is the clearest thing about it: mint authority still live, a large share of LP unlocked, and more than ninety percent of supply in the top ten accounts. This page prints those rows first.",
    about: [
      "Nine of every ten tokens sitting in ten accounts is the number to start with, because it decides how the other rows read. A live mint authority means the issuer can add supply; unlocked LP means whoever holds the pool position can withdraw it; and a single-holder warning repeated twice means the concentration is not only at the top but in one place below it.",
      "The price column looks strange — a token quoted near fifty-five dollars with a market cap in the low millions — and the arithmetic explains it: a cap that size at that price is a supply in the tens of thousands of tokens, not in the billions. Small supply makes each token large, and makes a thin float look expensive."
    ],
    watch: [
      ["Mint authority is on", "The issuer can create more supply whenever it chooses. That is the switch that dilutes every holder without a vote."],
      ["LP unlocked", "RugCheck says a large amount of the pool's LP is unlocked, meaning the position can be removed. A pool that can be withdrawn is not a floor."],
      ["Ninety percent in ten wallets", "The float is not the supply. With this concentration, the price you see is a price ten accounts permit."],
      ["Few LP providers", "One more row here says only a handful of wallets provide liquidity. That is the same fact as the previous bullet, seen from the pool side."]
    ],
    riskNote: "RugCheck raises four danger rows and four warning rows on this mint — live mint authority, unlocked LP, top-ten ownership above 70%, total ownership above 80%, a single large holder, few LP providers and mutable metadata. This is the most flagged report in the batch, and no part of the copy above softens it.",
    q3: ["What does a fifty-five dollar price on a cheap-looking token mean?", "That the supply is small. Price is market cap divided by supply, so a cap in the low millions with a token price in the tens of dollars implies a supply in the tens of thousands. A high unit price says nothing about quality."]
  },
  {
    slug: "wasted", sym: "WASTED", name: "WASTED", mint: "GexThZHgaswpAQ7Fi8QrHFubjPimUNSYhJiAA7XZpump", cat: "meme",
    blurb: "WASTED has the thinnest pool among this batch's memecoins — fifty thousand dollars deep, trading twice that in a day.",
    lede: "WASTED is a memecoin whose defining number is the smallest among the memecoins here: a deepest pool of roughly fifty thousand dollars, turned over about twice in twenty-four hours. This page reads that pool and the RugCheck report for the exact mint.",
    about: [
      "Pool depth is the number that decides what happens when someone sells, and on this token it is thin even by memecoin standards. Fifty thousand dollars of liquidity means an order in the low thousands already moves the price several percent, and the twenty-four hour volume being roughly double the pool says that is happening continuously.",
      "The rest is a young meme with a clean contract: a Token-2022 mint from late October 2026, no mint or freeze authority, a cap in the low hundreds of thousands, and a holder table above thirty thousand accounts. A large holder count on a small cap means the average balance is tiny, which is a community and not a coalition of size."
    ],
    watch: [
      ["Thinnest pool among the memes", "Depth is the only honest measure of exit. At this size, plan the sell in pieces or accept the slippage."],
      ["Volume twice the pool", "Constant two-way flow against shallow liquidity is how the price moves several percent on ordinary orders."],
      ["Authority renounced", "No mint and no freeze authority on this Token-2022 mint, so neither dilution nor freezing is available to anyone."],
      ["Holder count versus cap", "Tens of thousands of holders under a low-hundreds-of-thousands cap is a dust float. It distributes fast and sells fast."]
    ],
    riskNote: "RugCheck's flags are absent here and the authorities are revoked, so the contract risk is low and specific. The market risk is the exact opposite of hidden: this is the thinnest pool among the memecoins here, and the panel above is the most direct measure of it.",
    q3: ["How much can be sold from WASTED without moving the price?", "Less than the pool depth suggests. Fifty thousand dollars of liquidity does not mean fifty thousand dollars of exit at the quoted price; the price moves as the pool is consumed, and the deepest pool is the only estimate the free feeds give."]
  },
  {
    slug: "baton", sym: "baton", name: "baton", mint: "Hg5Ja55T5wESq4vyFoiVCMeHXtGyVA69X2UHq8hgpump", cat: "meme",
    blurb: "baton has the most distributed holder table in this batch — under a fifth of supply in the top ten — and a pool quoted in PUMP.",
    lede: "baton is a lowercase memecoin with the least concentrated float in this batch and a deepest pool priced against PUMP instead of SOL. This page reads its market panel and RugCheck report for the exact mint.",
    about: [
      "Under twenty percent in the top ten accounts is unusual for a token this age, and it changes the character of the chart: there is no whale whose single decision reprices everyone. The cost of that spread is a supply sitting in tens of thousands of small hands, which is a different kind of overhang — many sellers, each small.",
      "The pool quotes against PUMP, the launchpad's own token, which makes the dollar price a two-step conversion and makes PUMP's own moves part of this token's chart. Daily volume was modest against a pool just under three hundred thousand dollars, so most of the float was quiet in the session we read."
    ],
    watch: [
      ["Distributed float", "No single holder dominates. That removes the whale-risk row and adds a broad seller base — both are facts about who can move the price."],
      ["PUMP as the quote", "The deepest pool prices baton in PUMP. If PUMP moves, this chart moves without a single baton trade."],
      ["Quiet tape, large pool", "A pool just under three hundred thousand dollars with modest daily volume is depth without demand. Size the exit against the pool, not the volume."],
      ["Clean contract", "No mint or freeze authority on this Token-2022 mint. Nothing can be printed and no balance can be frozen."]
    ],
    riskNote: "RugCheck raises no flag on baton and both authorities are revoked. With the float this spread out, the risk that is left is the boring one: a memecoin with a wide holder base, a modest tape and no product, priced by a pool that quotes in another memecoin.",
    q3: ["Why does baton trade against PUMP?", "Because PUMP is the quote asset of its deepest pool. It is the launchpad's token, so the pair keeps both sides of the same ecosystem in one book — and it means a PUMP move shows up in baton's dollar price."]
  },
  {
    slug: "cbucks", sym: "CBUCKS", name: "Cartoon Money", mint: "DtcicPCKTKeAh7TDEzTym3hXeoHAoMiBdYJhMYxZpump", cat: "meme",
    blurb: "Cartoon Money is an AI-cartoon meme with a multi-million cap but a holder table in the low thousands — a narrow float behind a big number.",
    lede: "CBUCKS is the token of Cartoon Money, a cartoon-studio memecoin that pairs an AI-branded theme with an unusually narrow holder table. This page reads its live price, pool depth and RugCheck report for the exact mint.",
    about: [
      "A market cap is a multiplication, and this token shows why the multiplication is not the whole story. Low single-digit millions of cap on a holder table in the low thousands means the average holding is large, that a small number of people set the price, and that the token has not been distributed the way a viral meme usually is.",
      "The pool is one of the deeper ones in the meme group and quotes against USDC, which makes the dollar figure on this page a single conversion rather than two. The contract is a Token-2022 mint from October 2026 with no mint or freeze authority and no RugCheck flag, so the traps are off and the structure is the story."
    ],
    watch: [
      ["Cap against holders", "Millions in cap over a few thousand holders is a narrow float. Price moves come from few decisions."],
      ["Concentration", "The top ten accounts hold over a third of supply. RugCheck tolerates it; a seller of that size would not be tolerated by the pool."],
      ["AI as a theme, not a product", "The brand points at generated cartoons. Nothing in the mint pays for, licenses or owns any of it."],
      ["USDC-quoted depth", "A dollar-quoted pool removes the second conversion and leaves the pool size as the only variable in your exit."]
    ],
    riskNote: "RugCheck's report has no flags and the mint has no authority. What it cannot flag is the shape: a low-millions cap held by a few thousand accounts, which makes this one of the narrower floats among the memecoins here.",
    q3: ["Is Cartoon Money a studio I can invest in?", "No. It is a memecoin using a cartoon-studio theme. Any studio, if one exists, is a separate business and the mint gives you nothing in it."]
  },
  {
    slug: "knots", sym: "KNOTS", name: "KNOTS", mint: "8RVBk8vxLiUHueLUW1f4izFVqN3nWippLhkohKg6EGkS", cat: "meme",
    blurb: "KNOTS has one flag on its report and it is the only one that costs you money: a fee the mint's owner can change.",
    lede: "KNOTS is a meme that trades against STONK, on a Token-2022 mint whose only RugCheck flag is a configurable transfer fee. This page reads its live panel and risk table for the exact mint and explains why that single row leads.",
    about: [
      "Most of the memecoins in this batch have either a clean report or a list of them. KNOTS has exactly one: 'Fee config enabled', the Token-2022 switch that lets the mint's owner set a transfer fee. It is not a rumour and it is not a rug. It is a setting that exists on the mint and that someone can move.",
      "Everything else about the token reads better than average: a pool just under two hundred thousand dollars, a holder table in the tens of thousands with under a quarter in the top ten, no mint authority and no freeze authority, and a session that closed up nearly thirty percent. The fee row is what a reader should carry into any trade, because it is the row that changes the cost of getting out."
    ],
    watch: [
      ["Fee config enabled", "The owner can change the transfer fee. Check the current fee on the mint and assume the setting can be moved by whoever holds the key."],
      ["STONK as the quote", "The deepest pool prices KNOTS in STONK, so a move in STONK shows up here without a KNOTS trade."],
      ["No supply switch", "Mint and freeze authority are both revoked. The fee is live; the dilution and freezing levers are not."],
      ["Spread float", "Under a quarter of supply in ten accounts is a healthy distribution for a meme this age, and it means many small sellers rather than one large one."]
    ],
    riskNote: "One flag on the report, and it is a live fee configuration rather than a broken contract. The rest is ordinary meme structure: a six-figure pool, a broad float, and a price that moved a third in a session with nothing behind it but attention.",
    q3: ["Is a Token-2022 transfer fee already being taken on KNOTS?", "The mint has a fee configuration the owner controls, which is what RugCheck reports. What rate is applied is a setting on the mint itself — read it there rather than assuming it is zero."]
  },
  {
    slug: "jeanphil", sym: "JEANPHIL", name: "Jean Phil", mint: "GTBxUiw6wJdmmkCGZgRHLyYxqu1vG4KtRpeox6yDpump", cat: "meme",
    blurb: "Jean Phil holds a holder table bigger than its own market cap — seventy-five thousand accounts under a sub-million dollar cap.",
    lede: "JEANPHIL is a person-named memecoin whose holder table is the most disproportionate in this batch against its market cap. This page reads its live price, pool depth and RugCheck report for the exact mint.",
    about: [
      "A cap just under a million dollars spread across tens of thousands of accounts is a very particular shape: the average holding is a few dollars, most wallets are spectators, and the float is a long tail rather than a stack. That is what a meme looks like when it went wide and stayed small, and it behaves differently from a token with a dozen large holders.",
      "The contract is a Token-2022 mint from September 2026 with no mint or freeze authority and nothing flagged. The deepest pool is in the low six figures against SOL and turned over roughly half its size in a day. The session we read was down about fourteen percent, which on this float means many small holders selling at once rather than one exit."
    ],
    watch: [
      ["Average holding size", "Tens of thousands of wallets under a sub-million cap means tiny balances. Moves come from many small orders, not one big one."],
      ["Who the name is", "The ticker names a character, not a person who launched it. Nothing in the mint connects to whoever the name belongs to."],
      ["Pool depth", "A low-six-figure SOL pool sets the price. Small orders are cheap here, and a single mid-sized seller is not."],
      ["Clean authority set", "Mint and freeze authority both revoked on this Token-2022 mint. Nothing can be printed, nothing can be frozen."]
    ],
    riskNote: "No flag on RugCheck and no authority on the mint, so the contract is done and clean. The exposure is a memecoin's usual: an audience instead of a product, a pool a few orders wide, and a price that fell fourteen percent in the session we read.",
    q3: ["Does Jean Phil have anything to do with the person in the name?", "No. It is a memecoin borrowing a name. The mint has no relationship to that person, and no endorsement is claimed or implied by the contract."]
  },
  {
    slug: "nearkat", sym: "NEARKAT", name: "NearKat", mint: "6UtY9iTZMQQ5QZVrbzFnNaJntV7oySm9k97mvwnuZcxr", cat: "meme",
    blurb: "NearKat is a cat meme that prices against NEAR instead of SOL, with a fee switch live on its mint.",
    lede: "NEARKAT is a cat memecoin whose deepest pool quotes against NEAR, the token of a different chain entirely. This page reads its market panel and RugCheck report for the exact mint, and explains what that pairing does to a dollar price.",
    about: [
      "Pairing a Solana memecoin against NEAR is a joke with a mechanical consequence: the dollar price on this page is the token's price in NEAR multiplied by NEAR's price in dollars, and both move. A quiet day for the cat can still print a red number because the quote asset had one.",
      "The mint is a Token-2022 contract from September 2026 with no mint or freeze authority and one flag — the configurable transfer fee. Volume in the session we read was under a tenth of the pool, so this is a market where depth exists and trading does not: an illiquid float parked in a real pool."
    ],
    watch: [
      ["NEAR in the price", "A NEAR-quoted pool adds a second conversion. Read the token against NEAR before reading it against the dollar."],
      ["Fee config enabled", "The owner can move the transfer fee. That is the only flag on the report and it is a live setting."],
      ["Depth without volume", "A six-figure pool trading a fraction of its size daily means the exit exists and nobody is using it. Slippage is small, but so is the buyer pool."],
      ["No supply switch", "Mint and freeze authority are revoked, so the only adjustable lever left is the fee."]
    ],
    riskNote: "One flag — the fee configuration — and no authority on the mint. The rest is quiet: a six-figure NEAR pool, a holder table in the low tens of thousands, and a day's volume that would not fill a small order book.",
    q3: ["Why is a Solana cat token priced in NEAR?", "Because the deepest indexed pool for this mint uses NEAR as its quote asset. It is unusual and it works; it just means the dollar figure carries a second asset's volatility."]
  },
  {
    slug: "guac", sym: "GUAC", name: "Guacamole", mint: "AZsHEMXd36Bj1EMNXhowJajpUXzrKcK57wW4ZGXVa7yR", cat: "meme",
    blurb: "Guacamole is the oldest mint in this batch — a 2024 survivor whose pool is forty times its daily volume.",
    lede: "GUAC is a 2024 memecoin that outlasted the cycle it launched in, and its numbers show a different kind of survival: a real pool, a wide holder base and almost no trading. This page reads both panels for the exact mint.",
    about: [
      "Most tokens in this batch were minted this year. GUAC dates from June 2024, which on Solana is several cycles of memecoins ago, and it still has a pool of about a hundred and fifty thousand dollars and a holder table in the tens of thousands. Surviving is not the same as thriving, and the tape says which this is.",
      "Daily volume against that pool runs at a few percent of it — the pool is roughly forty times the size of a normal day's trading. That is a community that has stopped trading rather than one that has stopped holding, and it changes the risk profile: a token this dormant can still fall twenty percent on a single exit because there is no bid waiting behind it."
    ],
    watch: [
      ["Dormancy, not depth", "A big pool with a tiny tape is not protection. It means the price is stale until someone trades."],
      ["Age is not a guarantee", "Two and a half years of existence says the mint survived, not that the project did. Check what the site and channels are doing now."],
      ["Mutable metadata", "The only RugCheck flag is a metadata authority that can change the name and image. Verify the mint, not the logo."],
      ["Wide but concentrated", "Almost half of supply sits in the top ten accounts even with a long tail of holders. Both things are true at once."]
    ],
    riskNote: "One warning on the report — mutable metadata — and no mint or freeze authority. The risk here is the market's shape: an old, quiet float where a single seller meets little opposition, and a name that can still be edited by whoever holds the metadata key.",
    q3: ["Why does GUAC trade so little for its pool size?", "Because most of its holders are not trading. Volume at a few percent of the pool means the market is dormant rather than deep, and a dormant pool prices the next order on its own."]
  },
  {
    slug: "penguin", sym: "PENGUIN", name: "Nietzschean Penguin", mint: "8Jx8AAHj86wbQgUTjGuj6GTTL5Ps3cqxKRTvpaJApump", cat: "meme",
    blurb: "Nietzschean Penguin has a six-figure holder count under a quarter-million cap — the most extreme spread in this batch.",
    lede: "PENGUIN is a philosopher-penguin meme whose RugCheck holder count runs into six figures while its market cap sits under a quarter of a million dollars. This page reads that spread and the report behind it.",
    about: [
      "Holders per dollar of cap is a useful ratio and this token breaks it. Six-figure accounts against a cap under a quarter million means the average holding is measured in cents, which is what a mass airdrop, a dust distribution or a viral joke looks like on-chain. It also means almost none of those wallets can move the price.",
      "The contract is a Token-2022 mint from January 2026 with no mint and no freeze authority and no RugCheck flag. Liquidity sits just under a hundred thousand dollars against SOL and the day's trading was a few thousand dollars, so this is a crowded room with very little happening in it."
    ],
    watch: [
      ["Holders are not buyers", "A six-figure holder count on a dust float does not mean six figures of demand. The tape is the demand."],
      ["Organic score of zero", "Jupiter's organic score reads zero on this mint, which says the volume it sees looks like the same wallets cycling rather than new ones arriving."],
      ["Quarter of a million cap", "At this cap the pool, not the chart, is the price. A few thousand dollars of orders can move it."],
      ["Clean contract", "No mint or freeze authority and no RugCheck flag: the contract cannot be used against a holder."]
    ],
    riskNote: "RugCheck reports nothing on this Token-2022 mint and neither authority is live. The risk is entirely in the market: a dust-level float, a pool under a hundred thousand dollars, and a tape that barely trades.",
    q3: ["Why do so many wallets hold PENGUIN if the market cap is so small?", "Because distribution is not the same as value. A dust distribution can put a few cents in a hundred thousand wallets; the market cap divides the total supply by a low price, and neither number says anyone is buying."]
  },
  {
    slug: "chillhouse", sym: "CHILLHOUSE", name: "Chill House", mint: "GkyPYa7NnCFbduLknCfBfP7p8564X1VZhwZYJ6CZpump", cat: "meme",
    blurb: "Chill House has no website at all — an April 2025 meme whose entire public identity is an X account and a pool.",
    lede: "CHILLHOUSE is a memecoin from April 2025 that lists no site, only a social account, which makes the contract address the only identity it has. This page reads that mint's market panel and RugCheck report.",
    about: [
      "Not every token on this list has somewhere to look. CHILLHOUSE carries an X account and nothing else — no site, no docs, no token page. When the off-chain footprint is one social handle, the address is not a formality: it is the only thing that separates this token from the next one using the same name.",
      "On-chain it is a plain SPL mint with no mint or freeze authority, a pool in the low six figures against SOL, a holder table above sixty thousand accounts and roughly half the supply in the top ten. Trading in the session we read was a few thousand dollars, which is a crowd that has stopped watching."
    ],
    watch: [
      ["One channel, no site", "With no site and no docs, the social account is the whole public record. If it goes quiet, nothing else remains to check."],
      ["Verify the address", "Tokens with no off-chain footprint are the easiest to impersonate. Copy the mint from this header, not from a reply."],
      ["Half in ten wallets", "RugCheck does not flag it, but roughly half of supply in ten accounts decides this price."],
      ["Tiny tape", "A few thousand dollars of daily volume behind a six-figure pool means the next seller sets the price."]
    ],
    riskNote: "No flag on the report and no authority on the mint. The structural weakness is the missing footprint: a token with one social account has no fallback if that account disappears, and no way for a reader to verify anything beyond the chain.",
    q3: ["Why does Chill House have no website?", "It lists none. With only a social account behind it, the mint address is the identity to check, and any site claiming to be the project should be treated as unverified until it is linked from somewhere authoritative."]
  },
  {
    slug: "luigi", sym: "Luigi", name: "Luigi Mangione", mint: "5XyKkFaJpAmsH4Tf2EFj3S61W3hC5cJhxNZQQ5h1pump", cat: "meme",
    blurb: "Luigi is a news-cycle meme that has traded through two years of headlines and dozens of copycats — the mint is the only identity.",
    lede: "Luigi is a memecoin named after a person in the news, minted in December 2024 and still trading through a takeover of its own community. This page reads its live panel and RugCheck report, and starts with the name problem.",
    about: [
      "A token named after a person is the hardest kind to verify, because the name belongs to a story rather than a company and any wallet can mint the same ticker. This one dates from December 2024 — the first weeks of that story — and has kept a holder table in the tens of thousands while the headlines moved on.",
      "The contract is a plain SPL mint with no mint and no freeze authority and nothing flagged by RugCheck. The pool is a low-six-figure SOL book that traded a fifth of its depth in a day and closed up roughly a third, which on a token this old is the news cycle returning rather than a new launch."
    ],
    watch: [
      ["The name is not a licence", "Nothing ties this mint to the person or anyone acting for them. A token can carry a name; it cannot carry consent."],
      ["Cohorts of the same name", "Several mints have used this ticker across the story. Only the address in this header is the one this page reads."],
      ["A two-year-old float", "A holder base this size from a 2024 launch has been through several waves. Look for who is still holding rather than who bought."],
      ["Clean contract", "No mint or freeze authority on the mint, and no RugCheck flag. The risk is the narrative and the pool."]
    ],
    riskNote: "RugCheck reports no flags on this mint and both authorities are revoked. What is left is the familiar pair for a news meme: a story that decides demand, and a low-six-figure pool that decides what demand pays.",
    q3: ["Is this the official Luigi token?", "No such thing exists. The name refers to a news story, not a company, so several mints have used it. This page reads one specific address and makes no claim about who launched it."]
  },
  {
    slug: "burnie", sym: "BURNIE", name: "Burnie Senders", mint: "CGEDT9QZDvvH5GmVkWJH2BXiMJqMJySC9ihWyr7Spump", cat: "meme",
    blurb: "Burnie Senders has a forty-thousand-account holder table and a tape that barely trades — a crowd that has stopped looking.",
    lede: "BURNIE is a character memecoin minted in April 2026 with a holder table in the tens of thousands and a daily turnover small enough to fit in a single order. This page reads both panels for the exact mint.",
    about: [
      "A memecoin's holder count tells you how many people once cared; its volume tells you how many still do. BURNIE has a wide holder table and a tape that would fit inside one mid-sized trade, which is a dormancy pattern rather than an accumulation one: nobody is buying and nobody is selling.",
      "The contract is a Token-2022 mint with no mint and no freeze authority, no RugCheck flag, and a pool in the low six figures against SOL. In a market this quiet the price is a memory of the last trade, and the first person to sell into it discovers what the real bid is."
    ],
    watch: [
      ["Dormant tape", "Daily volume in the low thousands against a six-figure pool means the price has not been tested recently."],
      ["Concentration", "About a third of supply sits in ten accounts. In a dormant market, that is the only real liquidity."],
      ["Character memes need new material", "The brand is a character, and a character needs posting. A quiet account and a quiet tape usually arrive together."],
      ["Clean authority set", "No mint or freeze authority on the Token-2022 mint, so the contract itself is finished."]
    ],
    riskNote: "Nothing is flagged on this mint and neither authority is live, so the contract is clean. The risk is the state of the market: a wide holder base, a very thin tape and a third of supply in ten accounts, which means the exit is the pool and the pool is quiet.",
    q3: ["Why does Burnie Senders trade so little with so many holders?", "Because holding and trading are different activities. A wide holder table built during a launch can sit almost entirely still, and the volume row is the honest measure of whether anyone is still active."]
  },
  {
    slug: "67", sym: "67", name: "The Official 67 Coin", mint: "9AvytnUKsLxPxFHFqS6VLxaxt5p6BhYNr53SD2Chpump", cat: "meme",
    blurb: "The Official 67 Coin uses a two-digit number as its ticker — the least searchable label on Solana, which is why the address leads.",
    lede: "67 is a memecoin whose entire ticker is two digits. This page reads its live price, pool depth and RugCheck report for the exact mint, because with a name like this no search result can be trusted to mean the same token.",
    about: [
      "Search '67' on any token site and you get noise: other chains, other years, other memes, and a dozen mints that liked the number. That is not a flaw in the token, it is a property of the label, and it is why this site prints the mint in the header of every page and repeats it in the FAQ below.",
      "The token behind the digits is a September 2025 SPL mint with no mint and no freeze authority, a pool of about a hundred and seventy thousand dollars against SOL, and a holder table above sixty thousand accounts with about a quarter in the top ten. It has a wider off-chain footprint than most — a site, an X account, Telegram, Discord, TikTok, a YouTube channel and even a GitHub org — which makes the brand easier to follow but no easier to verify."
    ],
    watch: [
      ["A number is not a name", "Two digits cannot identify a token. Whatever site or video you came from, match the address before you swap."],
      ["Brand footprint", "This one has more channels than most memes here, which raises the impersonation risk rather than lowering it."],
      ["Pool depth", "A pool of about a hundred and seventy thousand dollars sets the price. Ordinary orders are fine; a large exit is not."],
      ["Clean contract", "No mint or freeze authority and no RugCheck flag: the contract cannot print or freeze."]
    ],
    riskNote: "RugCheck flags nothing on this SPL mint and both authorities are revoked. The specific hazard is identification, not the contract: a numeric ticker shared by many assets, where the only reliable check is the address in this page's header.",
    q3: ["How do I know this is the 67 coin people are talking about?", "You match the mint. The ticker alone identifies nothing, so compare the address in this page's header with whatever the person posting it used — if they differ, it is a different token."]
  },
  {
    slug: "paid", sym: "PAID", name: "Paid", mint: "98kfF7rmsg1QDUEoCqNE7g7M1FdrTt92TEp2CLzypump", cat: "meme",
    blurb: "PAID has the widest float in this batch: a six-figure holder table with only a quarter of supply in the top ten.",
    lede: "PAID is a payments-named memecoin with the broadest distribution in this batch — a holder table in the six figures and a top ten that holds only a quarter of supply. This page reads its market panel and RugCheck report.",
    about: [
      "Distribution is the quiet variable in a memecoin, and PAID is the outlier here. Six-figure holder accounts with a quarter of supply in the top ten is a float that has genuinely spread, which means no whale can end the chart alone and every sell is a crowd of small ones.",
      "Everything else is modest. The pool is a six-figure SOL book, the day's trading was a fifth of it, the cap is under a million, and the contract is a Token-2022 mint from September 2026 with no mint or freeze authority and no RugCheck flag. A token called Paid that pays nothing is a joke about the name, not a yield product."
    ],
    watch: [
      ["The name promises nothing", "Nothing here pays a holder. The ticker is a joke; treat any yield claim about it as unverified."],
      ["A spread float", "A quarter in the top ten means price moves come from many wallets. That is rare at this size and it does not stop a slow decline."],
      ["Depth and tape", "Six figures of pool with a fifth of it traded daily is a working market with no depth to spare."],
      ["Clean authority set", "No mint and no freeze authority. The contract cannot be used against a holder."]
    ],
    riskNote: "No flags on the report and no authority on the mint. The exposure is what it is for every sub-million memecoin: a pool that sets the price, a broad float that can sell in unison, and a name that sounds like a promise without being one.",
    q3: ["Does PAID pay anything to holders?", "No. It is a memecoin that uses a payments word as its ticker. There is no distribution, rebate or revenue share in the mint, whatever any post about it says."]
  },
  {
    slug: "vvv", sym: "VVV", name: "Venice Token", mint: "VVV4UdRywr7SLafPHzqXwRCw7myXkmgCtitXUvj8g8c", cat: "ai",
    blurb: "VVV carries a well-known AI name, a live mint authority and nineteen thousand tokens of supply — the authority row leads.",
    lede: "VVV is a Solana mint using the name of a well-known private AI service. This page reads its market panel and RugCheck report for the exact address, and starts with the two rows that a borrowed name makes more important, not less.",
    about: [
      "When a token is named after a service people already trust, the name does most of the marketing and none of the verifying. Nothing on-chain distinguishes a mint issued by a project from one issued by someone who liked its name, and public feeds cannot settle it either. That is why this page prints the address and the authority rows instead of a logo.",
      "The rows themselves are not quiet. The mint authority is still enabled, which means the issuer can create more supply; the metadata is mutable, so the name and image can be changed; and the top ten accounts hold about three fifths of the supply. The token price near twenty-three dollars against a sub-million market cap implies a supply in the tens of thousands of coins, not in the billions."
    ],
    watch: [
      ["Borrowed name", "A recognizable brand on a mint is a reason to check the address twice, not a reason to trust it. Nothing here confirms who issued it."],
      ["Mint authority live", "The issuer can add supply at will. That is the one switch that dilutes holders without a vote."],
      ["Mutable metadata", "The name, ticker and image can be changed by the update authority. Verify the mint, not the branding."],
      ["Tiny supply, thin float", "Tens of thousands of coins exist and 60% of them are in ten accounts. The price is set by a very small number of units."]
    ],
    riskNote: "RugCheck raises a live mint authority as a danger and mutable metadata as a warning, and the concentration is above 60%. On a mint that carries someone else's name, those three rows are the whole case: the issuer can mint, the branding can change, and the float is in a handful of wallets.",
    q3: ["Is this the token of the Venice AI service?", "This page cannot confirm that. What it can show is a Solana mint using that name, with a live mint authority and a small float. If you came here expecting a specific project's token, check the address against that project's own published contracts."]
  },
  {
    slug: "bluai", sym: "BLUAI", name: "Bluwhale AI", mint: "6ZnCkq5t8XG4q42b5JiVvU6hV5cZFaNdSBoFq5E7Vf9q", cat: "ai",
    blurb: "BLUAI is the most concentrated token in this batch: ninety-seven percent of supply in ten accounts, with a live mint authority on top.",
    lede: "BLUAI trades under an AI-data name on a mint whose top ten accounts hold almost the entire supply. This page reads its market panel and RugCheck report for the exact mint, and does not dress that up.",
    about: [
      "Ninety-seven percent of supply in ten accounts is the number that reframes everything else on this page. The market cap is small, the pool is in the low six figures, and daily volume was most of the cap — but with a float that narrow, all of those figures describe a price set by a handful of decisions rather than by a market.",
      "The contract adds two more rows. The mint authority is still enabled, so the issuer can create more supply whenever it likes, and a large amount of the LP is unlocked, so the pool position can be withdrawn. A wallet that holds the token is holding something whose supply and whose exit are both controlled elsewhere."
    ],
    watch: [
      ["Ninety-seven percent in ten", "Almost no supply is in public hands. The chart is ten wallets talking to each other."],
      ["Mint authority live", "The issuer can dilute at any time. On a float this thin, one minting event resets the market."],
      ["LP unlocked", "RugCheck reports a large unlocked LP position, meaning the pool can be pulled. Depth that can be withdrawn is not depth."],
      ["No public footprint", "The mint carries no site and no social links, so there is nothing off-chain to check it against."]
    ],
    riskNote: "This is one of the most flagged mints in the batch: live mint authority, a large unlocked LP position, few liquidity providers and mutable metadata, on top of a top-ten concentration above 96%. Each row is specific, and together they describe a token whose supply, pool and branding are all switchable.",
    q3: ["What does ninety-seven percent top-ten ownership mean?", "That almost none of the supply is circulating. Price moves come from a few wallets, and a single one of them selling is the whole market's problem — which is why RugCheck treats concentration as a risk separate from the contract."]
  },
  {
    slug: "tos", sym: "TOS", name: "TokenOS AI", mint: "HmjCoarLh5duURfJ333DwfFiPyTCgFT35pRSAoP8pump", cat: "ai",
    blurb: "TokenOS AI is a May 2025 AI-tools token with a renounced mint and ninety-five percent of supply in ten wallets.",
    lede: "TOS is the token of TokenOS AI, a tooling project whose supply is about as concentrated as a public token gets while its contract is clean. This page reads the market panel and RugCheck report for the exact mint.",
    about: [
      "Concentration and contract risk are different things, and this token is the cleanest example of the difference in the batch. The mint authority is revoked and the freeze authority is gone, so nobody can print supply or freeze a balance — and ninety-five percent of that fixed supply sits in ten accounts anyway.",
      "The market is quiet for a two-million-dollar cap: a pool in the low six figures against SOL, daily volume in the low thousands, and a holder table in the low thousands. A project token with a small public float and a product to build is a normal early shape; it is also a shape where the public price is a formality until the float widens."
    ],
    watch: [
      ["Fixed supply, narrow hands", "The mint cannot print, which is good, and 95% of what exists is in ten accounts, which is the part that decides price."],
      ["Product or nothing", "Tooling tokens live on usage. Read what the project ships before reading what the chart did."],
      ["Quiet tape", "Daily volume in the low thousands on a low-six-figure pool means the price is stale between orders."],
      ["Metadata still editable", "The mint cannot mint or freeze, but the metadata authority can still change the name and image."]
    ],
    riskNote: "RugCheck's three dangers are all about ownership — top ten above 70%, a single large holder, and top holders above 80% — with no mint authority at all. The contract is fixed; the float is not distributed, and that is the risk this page can show.",
    q3: ["Does TokenOS AI have a fixed supply?", "The mint authority is revoked, so the supply on chain is final unless someone changes the token program, which nobody can. The concentration of that supply is a separate question, and it is high."]
  },
  {
    slug: "chip", sym: "CHIP", name: "USD.AI", mint: "chipCAT7vi5CZtbZsn9z7iMPXvFwyAnKz3QFu8XVuHm", cat: "ai",
    blurb: "CHIP uses a dollar name at a two-cent price on the most heavily flagged AI mint in this batch.",
    lede: "CHIP is a token that carries a dollar-flavoured AI name while trading at a few cents. This page reads its live panel and RugCheck report for the exact mint, and prints the seven flags before anything else.",
    about: [
      "The name is doing something dangerous: it contains the word for a dollar, and the token is nothing of the kind. It trades at a market price with no peg, no reserve and no redeemability visible in the mint, and anyone reading the ticker as a stablecoin is reading a brand rather than a balance sheet.",
      "The report is the most crowded in this batch — a live mint authority, a large unlocked LP position, top-ten ownership above 70%, a single large holder, top-holder ownership above 80%, a low-liquidity danger and mutable metadata. A project with a real product can still carry all of those; a reader should treat each one as an open question rather than a verdict."
    ],
    watch: [
      ["Not a dollar", "Despite the name, nothing here is pegged or redeemable. It is a market-priced token that can go to zero."],
      ["Seven flags", "Mint authority, unlocked LP, top-ten and top-holder concentration, low liquidity and mutable metadata. Read them as seven questions."],
      ["Mint authority on an AI-credit story", "If the project lends against its own token, the ability to mint is a balance-sheet lever, not just a dilution one."],
      ["Thin pool against the story", "A pool in the mid six figures is small for a name that suggests a credit market."]
    ],
    riskNote: "Seven flags and no soft ones: live mint authority, unlocked LP, top-ten ownership, a single large holder, top-holder ownership above 80%, low liquidity and mutable metadata. Whatever the product becomes, the token as issued can be diluted, the pool can be pulled, and the float is held by very few.",
    q3: ["Is CHIP a stablecoin?", "No. It has no peg, no reserve and no redemption in the mint, and it trades at a market price. The dollar word in its name is branding, and treating it as a dollar would be a mistake about what the asset is."]
  },
  {
    slug: "xmr", sym: "XMR", name: "Monero", mint: "WXMRyRZhsa19ety5erZhHg4N3xj3EVN92u94422teJp", cat: "defi",
    blurb: "This XMR is a Solana representation of Monero — a privacy coin whose every trade here is completely public.",
    lede: "XMR here is a Solana mint carrying the name of the privacy coin, priced against USDC in a pool anyone can read. This page reads that market panel and the RugCheck report for the exact address, and explains the contradiction at the centre of it.",
    about: [
      "Monero's value proposition is that nobody can see its ledger. A Solana token using its name has the opposite property: every transfer, every holder and every pool movement is public and permanent. That does not make the token illegitimate — wrapped representations are how assets move between chains — it makes the two things different, and worth keeping apart.",
      "The mint is a January 2026 SPL contract with the mint authority still enabled and mutable metadata, which is what a bridge-minted representation usually looks like: the authority belongs to whoever issues the wrapped supply. The pool is a USDC book of about a hundred and seventy thousand dollars, daily volume is modest against it, and the token carries one of the highest organic scores among the non-dollar assets here, so there is real trading interest behind the name."
    ],
    watch: [
      ["Wrapped, not native", "This is a Solana mint representing XMR, not Monero's own chain. The issuer of the wrapped supply is the party to trust, and its authority is live."],
      ["A public version of a private asset", "Every holder and transfer on this mint is visible. Privacy claims do not transfer with the name."],
      ["Organic interest", "Jupiter's organic score for this pool sits above the batch's median, which suggests the flow does not look like a wash."],
      ["Pool depth", "Just under two hundred thousand dollars against USDC. Fine for ordinary orders, thin for a large exit."]
    ],
    riskNote: "The report flags a live mint authority and mutable metadata — standard for a wrapped representation, and still two levers in someone's hands. The risk specific to this token is the wrapper: a claim on another chain's asset is only as good as the issuer's redemption, and nothing here shows redemption.",
    q3: ["Can this XMR be redeemed for Monero?", "The mint itself says nothing about redemption. A wrapped token is a claim administered off-chain by its issuer, so the answer lives in that issuer's terms — and the live mint authority is the row that tells you supply is centrally issued."]
  },
  {
    slug: "inj", sym: "INJ", name: "Injective", mint: "1NJMqVM4PadjuzYmeB7zV7q7DV8oB3ExaQCd9x6KsLz", cat: "defi",
    blurb: "This INJ is a satellite market: a five-dollar name trading in a pool that RugCheck already calls thin.",
    lede: "INJ here is a Solana mint using the name of a token issued on another network, trading against USDC in a pool of about a hundred and seventy thousand dollars. This page reads that pool and the RugCheck report for the exact mint, including the flag the pool earns.",
    about: [
      "A satellite market is what happens when an asset is better known elsewhere: a small pool on a second chain, priced off the first, with a fraction of the liquidity and a fraction of the float. The dollar number on this page tracks the name rather than setting it, and a large order in this pool moves the local price away from the global one.",
      "RugCheck's report on this mint carries a live mint authority, mutable metadata and a low-liquidity danger — which is what a satellite mint looks like when a third party issues the supply. The holder table is in the tens of thousands with more than half in the top ten, so the local float is narrow even for the pool it trades in."
    ],
    watch: [
      ["Local price, global name", "This pool prices the name, it does not define it. A big local order can leave you at a price the rest of the market never saw."],
      ["Low-liquidity flag", "RugCheck calls this pool thin even though it looks ordinary-sized, because the asset's total market is much larger than this pool."],
      ["Issued supply", "The mint authority is live, so whoever issues this representation controls how much of it exists here."],
      ["Over half in ten wallets", "A narrow local float means the price is decided by a small group, whatever the global market does."]
    ],
    riskNote: "Three flags: live mint authority, a low-liquidity danger and mutable metadata. For a named asset from another chain, the useful reading is that this is a local representation with its own issuer and its own thin pool, and the global price is context rather than an anchor.",
    q3: ["Is this the same asset as INJ on its own chain?", "No. It is a Solana mint using the name, with its own supply, pool and issuer. Prices usually track the original loosely, and locally they can separate whenever this pool is asked for more than it holds."]
  },
  {
    slug: "tao", sym: "TAO", name: "Bittensor", mint: "taoC6xyv2v8tDLcev4uaGUgV4vdQsWJrGft2kcBRrBY", cat: "defi",
    blurb: "This TAO trades five thousand dollars a day in a six-figure pool — a big name on a very quiet satellite book.",
    lede: "TAO here is a Solana mint carrying the name of an AI-network token issued elsewhere, with a pool of about a hundred and ninety thousand dollars and daily volume under six thousand dollars. This page reads the panel and the report for the exact mint.",
    about: [
      "The quietest market in this batch belongs to one of its loudest names. A pool of nearly two hundred thousand dollars turned over less than three percent in a day, which means the price has barely been tested and the exit is theoretical until someone uses it. On a satellite market for another chain's asset, that is what low local interest looks like.",
      "The mint itself is a May 2026 SPL contract with the mint authority still enabled and mutable metadata. The holder table is wider than most here — about a quarter in the top ten across more than twenty thousand accounts — so the local distribution exists even though the local trading does not."
    ],
    watch: [
      ["Quiet tape, named asset", "Volume at a few percent of the pool means the local price is stale. Check the original market before trusting this one."],
      ["Issued supply", "The mint authority is live: whoever issues this representation can add to it."],
      ["Holder spread without flow", "Twenty thousand accounts and a quiet tape is a holding pattern. It says nothing about demand today."],
      ["AI-sector beta", "This name moves with the AI narrative on its home chain. The local pool adds liquidity risk on top."]
    ],
    riskNote: "RugCheck's flags are a live mint authority and mutable metadata, and nothing about the pool is flagged despite the thin turnover. The real risk in a satellite book this quiet is execution: the price you see is the last trade, not the price you would get.",
    q3: ["Why does TAO trade so little on Solana?", "Because the asset's main market is on another network. This pool is a local representation with local liquidity, and when nobody needs to trade locally the volume falls to a trickle while the pool still sits there."]
  },
  {
    slug: "akt", sym: "AKT", name: "Akash Network", mint: "5d3fjPDdkYbtYcAMR9PC2TANaEyhzuyP8JxTEwqjVgBZ", cat: "defi",
    blurb: "AKT is the newest mint in this batch: a six-figure pool built before the holder base arrived.",
    lede: "AKT is a Solana representation of the Akash name, minted in November 2026 — the youngest in this batch — with a pool that arrived before its holder base did. This page reads that mismatch.",
    about: [
      "Liquidity first and holders later is a distinctive launch pattern: someone puts real depth into a pool, the price prints, and the holder table fills in slowly afterwards. This mint is weeks old, has a pool of about four hundred thousand dollars against USDC, and a RugCheck holder count around a thousand accounts with seventy percent of supply in the top ten.",
      "That combination is neither good nor bad by itself. It means the float is still almost entirely where it started, the depth is there for whoever arrives, and the price has had very little trading to test it. The contract adds a live mint authority and mutable metadata, so the supply and the branding belong to whoever issued this representation."
    ],
    watch: [
      ["Four weeks old", "A mint this new has no price history worth reading. The pool is the only real information."],
      ["Depth before distribution", "A real pool with a thousand holders means the depth came first. Watch whether holders follow or the LP leaves."],
      ["Seventy percent in ten", "Almost no public float yet. The price will stay a function of a few wallets until that changes."],
      ["Issued supply", "Live mint authority on a weeks-old representation: the amount that exists here is a decision, not a fact."]
    ],
    riskNote: "RugCheck flags a live mint authority, a single large holder, high holder concentration and mutable metadata. On a mint this young, the flags mostly describe a launch that has not distributed yet — which is exactly the period when a pool can be more confident than the market behind it.",
    q3: ["What does it mean that AKT has a big pool and few holders?", "That the liquidity was provided before anyone bought in. It makes entry easy and exit untested: the pool is real, but nobody knows yet whether there are buyers behind it."]
  },
  {
    slug: "link", sym: "LINK", name: "Chainlink", mint: "LinkhB3afbBKb2EQQu7s7umdZceV3wcvAUJhQAfQ23L", cat: "defi",
    blurb: "This LINK is the one non-dollar, non-share mint here with a freeze authority — somebody can stop your balance from moving.",
    lede: "LINK on this page is a Solana mint using the Chainlink name, and unlike almost every other token in this batch it still carries a freeze authority. This page reads both that row and one of the thinnest pools in the batch.",
    about: [
      "Of the fifty tokens checked here, the ones with a live freeze authority are the dollar tokens and the tokenised equities — instruments with an issuer who needs compliance levers. This mint is neither, and it has the switch anyway. A freeze authority can stop a balance from moving; on a token with no compliance story, the reason it exists is worth asking about.",
      "The market side is equally specific. The deepest pool is a little under thirty-five thousand dollars against SOL — among the smallest here — while daily volume was roughly the same size, so the book is both thin and active. The mint authority is also still live and the metadata is mutable, so supply, branding and balances are all adjustable by someone."
    ],
    watch: [
      ["Freeze authority live", "A wallet holding this token can have its balance frozen. That is the row to read before anything else on a non-stablecoin."],
      ["Near the bottom of the batch on depth", "Under thirty-five thousand dollars of depth with matching daily volume means ordinary orders move the price."],
      ["Mint authority live", "The issuer can add supply. Combined with the freeze switch, both sides of the contract are open."],
      ["Borrowed name", "The name refers to a well-known project. Nothing here confirms who issued this mint."]
    ],
    riskNote: "Three flags, and one of them is rare outside issuer-backed assets: a live freeze authority, on top of a live mint authority and mutable metadata. Add one of the batch's thinnest pools and the honest summary is a small book with three issuer-style levers attached.",
    q3: ["What can a freeze authority actually do?", "It can mark a token account as frozen so the balance cannot be moved or traded. It is a compliance tool on regulated assets and an unexplained lever on anything else, which is why RugCheck reports it as a danger."]
  },
  {
    slug: "aave", sym: "AAVE", name: "Aave", mint: "AavE1kKKnesPw4MuRJmJ9jZs9QzEE8CPxQ3ViczUDfc1", cat: "defi",
    blurb: "This AAVE is a ninety-dollar unit price sitting in a forty-thousand-dollar pool — one sizeable order is the whole market.",
    lede: "AAVE here is a Solana mint carrying the name of a large lending protocol, priced near ninety dollars in one of the batch's thinnest pools. This page reads the arithmetic that puts those two facts together.",
    about: [
      "A unit price and a pool size are two different measurements of a market, and this token shows how far apart they can sit. A price near ninety dollars in a pool of a few tens of thousands of dollars means each token is expensive and the book behind it is small — an order of a few tokens is already a meaningful share of the liquidity.",
      "The mint is an April 2026 SPL contract with a live mint authority, mutable metadata and a low-liquidity warning. The session we read had it up about ten percent on volume a fifth of the pool, so the move was made by a small number of trades in a small book rather than by any change in the wider market for the name."
    ],
    watch: [
      ["Price is not liquidity", "A ninety-dollar unit price says nothing about depth. The pool is what your order meets."],
      ["Order size in tokens", "In a pool this small, a handful of tokens is a large trade. Think in tokens, not in dollars."],
      ["Issued supply", "The mint authority is live, so the local supply of this representation is adjustable."],
      ["Low-liquidity flag", "RugCheck calls the pool thin outright. That is the row to trust over any chart."]
    ],
    riskNote: "RugCheck raises a live mint authority, a low-liquidity warning and mutable metadata. The pool is among the three thinnest in the batch, and the price is a high unit price, which makes the slippage per token larger than the dollar figure suggests.",
    q3: ["Why is one AAVE worth ninety dollars here?", "Because price is market cap divided by supply, and this representation has a small supply. The unit price does not imply the pool is deep; the pool is a separate row, and here it is thin."]
  },
  {
    slug: "ena", sym: "ENA", name: "Ethena", mint: "72QvBVwpxqmheEPfaCwWSWqEFsUy3rhWt6JhQBMNTwD1", cat: "defi",
    blurb: "This ENA's report carries two separate ways the pool can go: unlocked LP and low liquidity, flagged on the same page.",
    lede: "ENA here is a Solana mint using the Ethena name, and its RugCheck report happens to contain both pool risks at once — an unlocked LP position and a low-liquidity warning. This page reads what those two rows mean together.",
    about: [
      "Unlocked LP and low liquidity are different failures. The first says the position behind the pool can be withdrawn by whoever holds it, so the depth can disappear in one transaction. The second says the depth is already too small for the orders likely to arrive. Both are flagged here, on a mint from August 2024, which makes the pool risk the most concrete thing about the token.",
      "The rest is a satellite market for a well-known name: a pool under sixty thousand dollars against USDC, daily volume a fifth of that, a holder table in the thousands, and a live mint authority with mutable metadata. Nothing about the issuer of this representation is confirmed on-chain, and a name like this attracts imitations."
    ],
    watch: [
      ["Unlocked LP", "The pool position can be pulled. Depth that can be removed is a quote, not a floor."],
      ["Low liquidity", "The second flag says the pool is already thin. Both rows land on the same exit."],
      ["Borrowed name", "This mint uses a name issued elsewhere. The address is the only reliable identifier."],
      ["Two-year-old satellite", "A mint from 2024 with a small pool and a small float has had time to distribute and did not. Read the holders before the chart."]
    ],
    riskNote: "RugCheck's dangers here are an unlocked LP position and low liquidity, with a live mint authority and mutable metadata behind them. Four rows, one theme: this pool can be removed or exhausted, and the supply can be changed by whoever issues this rep.",
    q3: ["What is the difference between unlocked LP and low liquidity?", "Unlocked LP means the liquidity that exists can be withdrawn by its owner. Low liquidity means there is not much of it. One is a risk of the pool vanishing, the other is a risk of it being too small — and this mint is flagged for both."]
  },
  {
    slug: "wld", sym: "WLD", name: "Worldcoin", mint: "WLDTE73PPdfFFjhpBz8Yuhvx5N45gvgEgyMXqwa3rFn", cat: "defi",
    blurb: "This WLD borrows an identity project's name and puts seventy percent of supply in ten accounts.",
    lede: "WLD here is a Solana mint using the Worldcoin name, minted in October 2026, with more than seventy percent of its supply in ten wallets. This page reads that concentration and the rest of the report for the exact address.",
    about: [
      "The name belongs to a project whose entire premise is proving that each holder is one unique person. This mint proves nothing of the kind: it is a plain SPL mint, two months old, with a small pool and a top ten holding most of the supply. The contrast is the point — a name about verified identity attached to an anonymous float.",
      "On the market side, the pool is in the low six figures, daily volume is a fraction of it, and the holder table is in the low thousands. The mint authority is live, so the supply of this representation can grow, and the metadata can be rewritten by its update authority."
    ],
    watch: [
      ["Seventy percent in ten wallets", "The float is almost entirely where it started. Price comes from a few accounts."],
      ["No identity behind the mint", "The name is about proving personhood. The mint proves nothing about who holds it."],
      ["Live mint authority", "Whoever issues this representation can add supply whenever they like."],
      ["Quiet pool", "A low-six-figure book with a fraction of it traded daily. The exit is the pool and the pool is small."]
    ],
    riskNote: "RugCheck flags a live mint authority and mutable metadata; the concentration above 70% does not need a flag to be the main fact. On a three-month-old mint carrying a well-known name, the honest read is a small float, an adjustable supply and no confirmed issuer.",
    q3: ["Is this the Worldcoin token?", "This page can only say what the mint is: a Solana token using that name, with its own supply and issuer. If you want the project's own asset, check the contract address against the project's published list."]
  },
  {
    slug: "mon", sym: "MON", name: "Monad", mint: "CrAr4RRJMBVwRsZtT62pEhfA9H5utymC2mVx8e7FreP2", cat: "defi",
    blurb: "MON has thirty thousand holders and a twenty-five thousand dollar pool — the biggest gap between audience and depth here.",
    lede: "MON is a Solana mint using the Monad name with more holders than dollars of liquidity per holder could possibly support. This page reads the gap between thirty thousand accounts and a pool in the low tens of thousands.",
    about: [
      "There is a ratio in this batch that no other token comes close to. MON's holder table runs to tens of thousands of accounts; its deepest pool is around twenty-five thousand dollars. If even a small fraction of those holders tried to leave at once, the pool would be emptied long before the price stabilised.",
      "The contract is from November 2025 with a live mint authority and mutable metadata, and the price is set against SOL. The holder spread is not extreme — about forty percent in the top ten — which makes the pool, rather than the wallets, the binding constraint on this token."
    ],
    watch: [
      ["Depth, not holders", "Tens of thousands of holders behind a low-tens-of-thousands pool is a queue waiting to happen. The pool is the number that matters."],
      ["Borrowed name", "The ticker refers to another network. This mint is a Solana representation with its own issuer."],
      ["Issued supply", "The mint authority is live, so the supply of this rep is adjustable."],
      ["SOL-quoted", "Priced in SOL, so the dollar figure carries SOL's move as well as the token's."]
    ],
    riskNote: "RugCheck flags a live mint authority and mutable metadata and nothing else, so the contract is only partly the story. The structural risk is the ratio above: a wide holder table over a pool small enough that a coordinated exit would find no bid.",
    q3: ["What happens if many MON holders sell at once?", "The pool sets the limit. At around twenty-five thousand dollars of depth, a run of ordinary sells consumes the liquidity quickly and the price falls with the pool rather than after it."]
  },
  {
    slug: "bnb", sym: "BNB", name: "Binance Coin (Portal)", mint: "9gP2kCy3wA1ctvYWQk75guqXuHfrEomqydHLtcTCqiLa", cat: "defi",
    blurb: "This BNB says what it is on-chain: Wrapped BNB by Wormhole — so the mint authority belongs to a bridge, not a company.",
    lede: "BNB here is the one mint in this batch whose on-chain name declares itself a wrapped asset and names the bridge that issued it. This page reads its pool and report, and explains why that changes what the authority row means.",
    about: [
      "Most of the borrowed names in this batch are ambiguous: a famous ticker on a mint that might be a wrap, an imitation or something else. This one is not. The token's own name field reads Wrapped BNB (Wormhole), so the issuer is a bridge, and the live mint authority is the bridge's ability to mint on this chain when someone locks BNB on another one.",
      "That makes the risk legible rather than mysterious. A wrapped asset is a claim on whatever custody the bridge keeps, and the mint authority is the mechanism that expands and contracts the local supply. The pool is a SOL book of about sixty-five thousand dollars that trades a fraction of its size daily, and the holder table is in the tens of thousands — a normal distribution for a wrapped major."
    ],
    watch: [
      ["The bridge is the issuer", "Supply here is minted by the bridge against locks elsewhere. Its security is the bridge's security, not a company's promise."],
      ["Live mint authority is expected", "Unlike a memecoin, a wrapped asset needs its authority live to expand supply. Read it as the mechanism, and read the bridge for the risk."],
      ["Missing file metadata", "One warning on the report says no file metadata is attached — a cosmetic gap that makes logo verification harder."],
      ["Modest depth", "About sixty-five thousand dollars in the pool — enough for ordinary orders in a major, thin for anything sizeable. Check the original chain's book before moving size."]
    ],
    riskNote: "Flags are a live mint authority, missing file metadata and mutable metadata. For a wrapped asset, two of those are structural and the third is cosmetic. The real exposure — bridge custody and redemption — is exactly what RugCheck cannot see.",
    q3: ["Why does a wrapped token have a mint authority?", "Because the bridge has to mint local supply when someone deposits on the other chain and burn it on withdrawal. The authority is the wrap mechanism. What it does not tell you is how safe the custody behind it is."]
  },
  {
    slug: "lit", sym: "LIT", name: "Lighter", mint: "EicWvteVi2fWepEzS3FYWsnuPoP6caZfjnKqNvydLjCH", cat: "defi",
    blurb: "LIT is a perps-DEX name on a pool with unlocked LP — the flag that matters most for a trading token.",
    lede: "LIT here is a Solana mint using the Lighter name, a perps exchange brand, on a pool whose LP position RugCheck reports as unlocked. This page reads that row and the tape around it.",
    about: [
      "For a token whose name evokes a derivatives venue, the market's mechanics matter more than the story. This mint's deepest pool is a SOL book of just under three hundred thousand dollars that turned over close to a third of its depth in a day — active for its size — and RugCheck reports a large amount of the LP as unlocked, meaning that depth can be withdrawn by whoever holds the position.",
      "The mint itself is a December 2025 SPL contract with a live mint authority and mutable metadata, and the holder table sits in the tens of thousands with nearly half in the top ten. It is a satellite of a brand rather than the venue itself: nothing on-chain links it to an exchange, and the trading that gives it volume is on this pool, not on any order book."
    ],
    watch: [
      ["Unlocked LP", "The pool's position can be pulled. On an active book, that is the risk that moves the price fastest."],
      ["Brand without a link", "The name evokes a venue. Nothing here connects the mint to it, so read the address before the logo."],
      ["Active tape", "Turnover near a third of the pool in a day is real interest at this size, and it is also how quickly the pool gets tested."],
      ["Nearly half in ten wallets", "A narrow float with a live mint authority: the supply can grow and the price is decided by a few."]
    ],
    riskNote: "RugCheck raises a live mint authority, a large unlocked LP position and mutable metadata. The pool is the live issue: active trading is what makes an unlocked position dangerous, because there is a market to sell it into.",
    q3: ["What does unlocked LP mean for a trader?", "That the liquidity you are trading against is not committed. If the holder of the LP position withdraws it, the pool thins immediately and the price moves on much smaller orders than before."]
  },
  {
    slug: "peaq", sym: "PEAQ", name: "peaq", mint: "PEAQjk7SRS6rXHVFFmpRr7zrC4g5ZuEebpwTxvaLr3b", cat: "defi",
    blurb: "PEAQ is a machine-economy name on a mint flagged for unlocked LP and low liquidity at the same time.",
    lede: "PEAQ here is a Solana mint using the name of a machine-economy network, and its report carries both pool dangers: an unlocked LP position and low liquidity. This page reads them together, for the exact mint.",
    about: [
      "Two pool dangers on one mint is the thing to understand here. Low liquidity means the book is too small for the size likely to trade. Unlocked LP means even that book is not committed. A reader who sees only one of those rows underrates the exit; seeing both makes the exit the first question rather than the last.",
      "The contract is an August 2026 SPL mint with the mint authority live and mutable metadata, trading against USDC in a six-figure pool. The holder table is small — a few thousand accounts with about half in the top ten — which fits a name that arrived here recently rather than a distributed community."
    ],
    watch: [
      ["Both pool flags at once", "Small depth and withdrawable depth. Size an exit against neither as if it were the other."],
      ["Issued supply", "The mint authority is live, so whoever issues this representation can add to it."],
      ["Small holder table", "A few thousand accounts with half in the top ten is a narrow float for a mid-six-figure pool."],
      ["Theme is not revenue", "A machine-economy pitch for a token this size is a narrative. The pool is what trades."]
    ],
    riskNote: "RugCheck's two dangers here are both about the pool — low liquidity and a large unlocked LP position — plus a live mint authority and mutable metadata. Every one of those rows is a way the market can change without the price chart suggesting it.",
    q3: ["Can the PEAQ pool be removed?", "RugCheck reports a large amount of the LP as unlocked, which means the position can be withdrawn by its holder. That is not a certainty, it is a capability — and it is why the flag is printed."]
  },
  {
    slug: "shib", sym: "SHIB", name: "SHIBA INU", mint: "shib5gSoVKPjwkXrxRk7SbQFzb2R9rQB3TgQWYX4RwW", cat: "meme",
    blurb: "This SHIBA INU is a three-month-old Solana mint using the most copied ticker in crypto — volume, not age, is its story.",
    lede: "SHIB here is a Solana mint carrying the SHIBA INU name, minted in October 2026. This page reads its market panel and RugCheck report for the exact address, and says plainly what a familiar ticker on a new mint means.",
    about: [
      "There is no ticker in crypto with more copies than this one. The name has been minted on every chain that can mint, and the overwhelming majority of those mints are not the original project and have no relationship to it. A three-month-old Solana contract using it belongs in that majority unless proven otherwise, and nothing here proves otherwise.",
      "What is unusual is the tape. Daily volume exceeded the pool's depth — a pool under fifty thousand dollars against nearly seventy thousand dollars of turnover — so this is one of the most actively churned book in the batch relative to its size. The mint authority is live and the metadata mutable, so the supply and the branding are both adjustable."
    ],
    watch: [
      ["The most copied ticker on Solana", "A familiar name on a new mint is a warning, not an introduction. Match the address against the project's published contracts."],
      ["Volume above the pool", "Turnover larger than depth means the same float is cycling through a very thin book. Expect slippage in both directions."],
      ["Live mint authority", "The issuer can create more supply at any time. On a borrowed name, that is the switch to read first."],
      ["Three months old", "There is no history here to compare against. The panel is all the evidence there is."]
    ],
    riskNote: "RugCheck flags a live mint authority and mutable metadata on this October 2026 mint. The impersonation risk is the specific hazard: a brand this well known attached to a mint with no confirmed issuer, where a buyer who skips the address may be buying someone else's token entirely.",
    q3: ["How is this different from the original Shiba Inu?", "It is a different token on a different chain with a different supply and issuer. Only the name is shared. The original project does not issue a Solana token with this address."]
  },
  {
    slug: "cash", sym: "CASH", name: "CASH", mint: "CASHx9KJUStyftLFWGvEVf59SGeG9sh5FfcnZMVPCASH", cat: "defi",
    titleOverride: "CASH Freeze Authority, Permanent Control &amp; Liquidity Monitor | AutoCat",
    h1Override: "CASH freeze authority, permanent control & liquidity monitor",
    appNameOverride: "AutoCat CASH Freeze Authority & Liquidity Monitor",
    descOverride: "Live CASH price, the 24h tape and a multi-million-dollar USDC pool, with the permanent-control, freeze and mint authority rows RugCheck reports for this Token-2022 dollar.",
    blurb: "CASH is a dollar token on Token-2022 with permanent control enabled — the strongest set of issuer levers of any dollar here.",
    lede: "CASH is a dollar token that trades at its peg in one of the deepest pools in this batch, on a Token-2022 mint whose report carries the most control rows here. This page reads the issuer rows before the chart, as a dollar token should be read.",
    about: [
      "A Token-2022 dollar can carry features the older token standard never had: transfer fees, a permanent delegate able to move balances, a freeze authority, and a mint authority for supply that follows deposits. RugCheck reports three of those on this mint, and one of them — permanent control — is the strongest lever a token can have, because it lets the creator act on any balance.",
      "That is not automatically a scandal. A regulated issuer with a compliance desk needs exactly those tools, and a dollar's supply has to be mintable or it could never redeem. What it does mean is that a holder's balance is a claim administered by someone, and the pool depth below is the only part of the arrangement the market itself enforces."
    ],
    watch: [
      ["Permanent control enabled", "The creator can control tokens permanently. On a dollar this is compliance plumbing; on anything else it is a red flag. Here it is the first row to read."],
      ["Freeze authority live", "A balance can be frozen and prevented from trading. Ask who holds that key and under what terms."],
      ["Mint authority live", "Supply grows and shrinks with issuance. That is normal for a dollar and still a lever held by one party."],
      ["Peg and depth", "The pool is deep — millions against USDC — and the price is a peg, so what matters is exit capacity, not direction."]
    ],
    riskNote: "RugCheck's report is the busiest in the batch for control rows: permanent control, a live freeze authority, a live mint authority, top-ten concentration above 70%, a single large holder and mutable metadata. For a dollar token those can be ordinary compliance design; they are also six separate powers held by the issuer.",
    q3: ["What is permanent control on a Token-2022 dollar?", "A permanent delegate extension that lets the token's creator act on balances beyond the normal owner permissions. It exists so an issuer can reverse erroneous or illicit transfers. Whether that is protection or exposure depends entirely on who holds the key."]
  },
  {
    slug: "jupusd", sym: "JupUSD", name: "Jupiter USD", mint: "JuprjznTrTSp2UFa3ZBUFgwdAmtZCq4MQCwysN55USD", cat: "defi",
    titleOverride: "JupUSD Reserve, Freeze Authority &amp; Liquidity Monitor | AutoCat",
    h1Override: "JupUSD reserve, freeze authority & liquidity monitor",
    appNameOverride: "AutoCat JupUSD Reserve & Freeze Authority Monitor",
    descOverride: "Live JupUSD price, the 24h tape and a multi-million-dollar pool on Solana, with the mint, freeze and concentration rows RugCheck reports for this dollar token's mint.",
    blurb: "JupUSD is a Jupiter-issued dollar with the busiest pool in this batch — three million dollars traded against a peg that barely moved.",
    lede: "JupUSD is the dollar token issued under the Jupiter name, and its pool is the busiest in this batch: several million traded in a day against a price that did not move. This page reads the pool, the peg and the issuer rows for the exact mint.",
    about: [
      "A dollar token is not read for direction. The interesting numbers are the depth of the deepest pool, the turnover through it, and whether the issuer holds switches over balances. This mint has all three in a form worth looking at: a pool in the low millions against USDC, turnover roughly equal to that depth, and a live mint authority with a live freeze authority on top.",
      "Nearly ninety percent of supply in ten accounts is the row that surprises readers most, and on a dollar it usually means the issuer and its integrators hold the float while the public uses it as a means of exchange rather than a store. That is a different shape from a memecoin's concentration, and it is still the reason a large redemption is a conversation with one counterparty."
    ],
    watch: [
      ["Turnover, not direction", "A pegged token's volume measures how much is being routed, not how much it is worth. Read depth and turnover together."],
      ["Freeze authority live", "The issuer can freeze a balance. On a dollar that is compliance; on your balance it is still a stop."],
      ["Ninety percent in ten accounts", "The float is institutional. Public holders are users of the dollar, not its owners."],
      ["Peg drift", "A dollar token trading a few tenths of a percent off its peg is normal and is the number to watch in a stress."]
    ],
    riskNote: "RugCheck flags a live mint authority, a live freeze authority, single-holder concentration twice over, top-ten concentration above 50% and mutable metadata. Those describe an issuer-administered dollar, and the risk they do not cover is the reserve behind it, which no token scan can see.",
    q3: ["Why does a dollar token have a mint and a freeze authority?", "Because supply has to follow deposits and redemptions, and because an issuer needs to be able to stop a balance it is legally required to stop. Both are ordinary for a regulated dollar. Who holds those keys is the question that matters."]
  },
  {
    slug: "usx", sym: "USX", name: "USX", mint: "6FrrzDk5mQARGc1TDYoyVnSyRdds1t4PbtohCD6p3tgG", cat: "defi",
    titleOverride: "USX Freeze Authority, Reserve &amp; Liquidity Monitor | AutoCat",
    h1Override: "USX freeze authority, reserve & liquidity monitor",
    appNameOverride: "AutoCat USX Reserve & Freeze Authority Monitor",
    descOverride: "Live USX price, the deepest dollar pool in this scan set and the mint and freeze authority rows RugCheck reports for this dollar token's mint.",
    blurb: "USX trades on the second-deepest pool in this batch and turns over three percent of it a day — depth without a crowd.",
    lede: "USX is a dollar token sitting on the second-deepest pool in this batch, five and a half million dollars against USDC, and it barely turns over. This page reads that combination and the issuer rows for the exact mint.",
    about: [
      "Depth and activity are separate virtues and this token has only the first. Several million dollars of liquidity with a day's turnover at a few percent of it is a book built for redemptions that mostly do not happen: a deep, quiet peg, which is what a settlement dollar looks like when it is not being traded.",
      "The report is the standard issuer set — a live mint authority, a live freeze authority, top-ten ownership above 70% and mutable metadata. RugCheck's holder count on this mint reads exactly one million, which is a cap in the feed rather than a count, so the honest statement is that the number is large and this page cannot tell you how large."
    ],
    watch: [
      ["Deep and quiet", "A five-million-dollar pool with three percent turnover is a redemption book, not a trading market. That is fine and it is not the same as liquidity you can scalp."],
      ["Freeze authority live", "A balance can be stopped. Who holds the key, and on what terms, is the question a dollar holder should ask."],
      ["Holder count is capped", "The feed reports exactly one million holders, which is a limit rather than a count. Read it as 'many', not as a measurement."],
      ["Top-ten concentration", "Three quarters of supply in ten accounts is normal for an issuer-administered dollar and still means redemptions are counterparty business."]
    ],
    riskNote: "The flagged rows are a live mint authority, a live freeze authority, top-ten ownership above 70% and mutable metadata — the ordinary set for an issuer-administered dollar. The reserve behind the peg is not on-chain and not in any scanner's reach.",
    q3: ["Why does USX's holder count show exactly one million?", "Because that is where the public feed caps the number. A count that lands exactly on a round million is a limit, not a measurement, and this page would rather say so than print it as a fact."]
  },
  {
    slug: "hyusd", sym: "hyUSD", name: "hyUSD", mint: "5YMkXAYccHSGnHn9nob9xEvv6Pvka9DZWH7nTbotTu9E", cat: "defi",
    titleOverride: "hyUSD Vault Concentration &amp; Freeze Authority Monitor | AutoCat",
    h1Override: "hyUSD vault concentration & freeze authority monitor",
    appNameOverride: "AutoCat hyUSD Vault Concentration Monitor",
    descOverride: "Live hyUSD price, the 24h tape and a million-dollar USDC pool, with the concentration and mint authority rows RugCheck reports for this dollar mint.",
    blurb: "hyUSD puts ninety-seven percent of supply in ten accounts — on a yield dollar, that is usually the protocol's own vaults.",
    lede: "hyUSD is a dollar token with the most concentrated holder table in this batch and a pool in the low millions. This page reads the concentration first, because on a yield-bearing dollar it usually has a structural explanation — and a structural risk.",
    about: [
      "Ninety-seven percent in ten accounts on a memecoin is an alarm. On a dollar built as a vault, it is closer to an accounting entry: the supply is minted into the protocol's own positions, and the public holds claims the report cannot separate from the treasury's. RugCheck flags it as single-holder and high-ownership because that is what the numbers look like, not because it knows who the wallets are.",
      "The market side is sturdier than most here: a pool in the low millions against USDC that turned over about half its depth in a day, and a price that stayed on its peg through it. The mint authority is live, which is what a dollar needs, and the metadata is mutable, which is what Token-2022 tooling offers by default."
    ],
    watch: [
      ["Concentration with a vault explanation", "Most of the supply sits in a few accounts, likely the protocol's own. The risk is not a whale selling; it is that the float the public holds is opaque."],
      ["Peg is the only price", "The dollar figure should not move. A drift of a few tenths of a percent is the number worth watching."],
      ["Live mint authority", "Supply follows issuance. That is expected on a dollar and still a lever held by one party."],
      ["Holder count is capped", "The feed reports exactly one million holders, a cap rather than a count. Read it as 'many'."]
    ],
    riskNote: "RugCheck flags a live mint authority, top-ten ownership above 70%, a single large holder, top-holder ownership above 80% and mutable metadata. On a vault dollar, the concentration rows are probably the protocol looking at itself — probably. This page cannot tell which wallets those are.",
    q3: ["Why is ninety-seven percent of hyUSD in ten wallets?", "Because a vault dollar mints most of its supply into protocol positions rather than to the public. RugCheck reports the concentration without knowing who holds it, so treat the row as a question about whose wallets those are."]
  },
  {
    slug: "eusx", sym: "eUSX", name: "eUSX", mint: "3ThdFZQKM6kRyVGLG48kaPg5TRMhYMKY1iCRa9xop1WC", cat: "defi",
    titleOverride: "eUSX Yield Accrual, Parent Pool &amp; Liquidity Monitor | AutoCat",
    h1Override: "eUSX yield accrual, parent pool & liquidity monitor",
    appNameOverride: "AutoCat eUSX Yield Accrual Monitor",
    descOverride: "Live eUSX price and the premium over its parent dollar, with the pool depth and the mint, concentration and metadata rows RugCheck reports for this mint.",
    blurb: "eUSX trades at a dollar five because it is the yield-bearing version of USX — the premium is the accrual, not a signal.",
    lede: "eUSX is the yield-bearing counterpart of USX, and it trades above its parent rather than at a dollar. This page reads that premium, the pool it trades in and the RugCheck report for the exact mint.",
    about: [
      "A dollar that is meant to accrue is not supposed to sit at a dollar. The 'e' version of a dollar token usually keeps a rate inside the token's redemption value, so its market price drifts upward as interest accrues — which is why this one reads around a dollar and five cents rather than a dollar. The premium is the yield, expressed as a price.",
      "The interesting structural detail is where it trades. The deepest pool for this mint quotes against USX itself, its own parent, so the exit is a swap back into the dollar rather than a sale for cash. That makes the pair efficient within the family and dependent on one pool depth — a mid-six-figure book that traded a fraction of itself in the session we read."
    ],
    watch: [
      ["Premium over the parent", "The gap to USX is the accrued yield plus market opinion. A premium that falls is not necessarily a depeg."],
      ["Exit is through the parent", "The deepest pool is eUSX/USX. Your liquidity route runs through another token's pool, not straight to USDC."],
      ["Concentration", "More than three quarters of supply sits in ten accounts, which on a yield vault usually means the protocol and its integrations."],
      ["Issued supply", "The mint authority is live, as a yield receipt's must be: supply follows deposits and withdrawals."]
    ],
    riskNote: "RugCheck's rows are a live mint authority, top-ten ownership above 70%, single-holder concentration flagged twice and mutable metadata. None of that is unusual for a yield receipt. What the report cannot see is the strategy that produces the yield, which is the actual risk.",
    q3: ["Why does eUSX trade above one dollar?", "Because it is the accruing version of a dollar token. Its redemption value grows with the yield the vault earns, so the market price sits above a dollar by roughly the accrued amount — the premium is the point, not an anomaly."]
  },
  {
    slug: "prime", sym: "PRIME", name: "PRIME", mint: "3b8X44fLF9ooXaUm3hhSgjpmVs6rZZ3pPoGnGahc3Uu7", cat: "defi",
    titleOverride: "PRIME Deep Pool, Freeze Authority &amp; Name Mismatch Monitor | AutoCat",
    h1Override: "PRIME deep pool, freeze authority & name mismatch monitor",
    appNameOverride: "AutoCat PRIME Deep Pool & Freeze Authority Monitor",
    descOverride: "Live PRIME price in the deepest pool in this scan set, with the name mismatch, freeze authority and concentration rows RugCheck reports for this mint.",
    blurb: "PRIME sits on the deepest pool in this batch, and its mint's own name field is empty — the ticker is all the label there is.",
    lede: "PRIME trades in the deepest pool in this batch, nearly ten million dollars against PYUSD, on a mint whose name field is blank and whose report includes a name mismatch. This page reads both facts for the exact address.",
    about: [
      "Depth this size is unusual in a set of small tokens, and it makes PRIME the easiest exit here by a wide margin — nearly ten million dollars of liquidity against a dollar-ish price. A market that deep is usually a redemption venue rather than a speculation, which fits a token priced a little above a dollar.",
      "The report has one row this page should not smooth over: a name mismatch, raised because the token's name field does not match the file metadata attached to it. On this mint the name field is empty, so the ticker is doing all the work of identifying the asset — which is precisely the case where the address has to be checked before anything else."
    ],
    watch: [
      ["Deepest pool in the batch", "Depth is the one thing here that is unambiguously good: an exit at this size exists. It does not say the asset is sound."],
      ["Name mismatch", "RugCheck raises the row because the mint's name does not match its file metadata. With an empty name field, the ticker is the only label."],
      ["Freeze authority live", "A balance can be stopped. On a token priced near a dollar, that is an issuer lever, not a market one."],
      ["Few holders, many tokens", "RugCheck also warns that the market cap is high relative to the holder count. Few accounts carry a large float."]
    ],
    riskNote: "Six rows here: a live mint authority, a live freeze authority, high market cap per holder, top-ten ownership above 70%, a single large holder and mutable metadata, plus the name mismatch. The pool is the strong part; the identification and the issuer switches are the weak parts.",
    q3: ["What does the name mismatch flag mean on PRIME?", "That the name in the mint does not match the file metadata attached to it — on this mint the name field is empty. It is a data-integrity warning, and it means the ticker alone should never be used to identify this asset."]
  },
  {
    slug: "onyc", sym: "ONyc", name: "OnRe Tokenized Reinsurance", mint: "5Y8NV33Vv7WbnLfq3zBcKSdYPrk7g2KoiQoe7M2tcxp5", cat: "defi",
    titleOverride: "ONyc Reinsurance, Custody &amp; Liquidity Monitor | AutoCat",
    h1Override: "ONyc reinsurance, custody & liquidity monitor",
    appNameOverride: "AutoCat ONyc Tokenized Reinsurance Monitor",
    descOverride: "Live ONyc price and a two-million-dollar pool paired against USDG, with the mint authority row and the holder rows RugCheck leaves empty for this RWA mint.",
    blurb: "ONyc is tokenised reinsurance: a real-world asset where the yield comes from underwriting, and the chain only shows the claim.",
    lede: "ONyc is a tokenised reinsurance position — a real-world asset whose return comes from underwriting rather than from a protocol. This page reads its live panel, its two-million-dollar pool and the rows RugCheck does and does not return for this mint.",
    about: [
      "Reinsurance is the business of taking the tail risk an insurer does not want. Tokenising it puts a transferable claim on that cash flow on a chain, which is a real financial structure rather than a meme with a chart: the yield has a source, and the source is premiums against losses nobody can predict.",
      "That is also why this page has to say what it cannot show. RugCheck returns no holder count and no concentration figures for this mint at all, so the risk table's holder rows come back empty; the mint authority, however, is live, and the pool is a two-million-dollar book against USDG that traded about its own size in a day. A live panel with an empty holder table is a limit of the free data, not a clean bill."
    ],
    watch: [
      ["Underwriting is the risk", "The yield comes from taking on losses. Read the terms — what is covered, who pays out, and what a bad year does to the claim."],
      ["Holder rows are empty", "RugCheck returns no holder table for this mint. Empty here means unknown, not safe."],
      ["Mint authority live", "An issuer-managed RWA needs to mint against subscriptions. That is also a lever held by one party."],
      ["Paired against USDG", "The deepest pool quotes a regulated dollar, so the exit is a swap into a stablecoin rather than a sale for cash."]
    ],
    riskNote: "RugCheck's normalized score is clean, but its holder and concentration rows come back empty for this mint, and the mint authority is live. Empty rows are not absolution. The exposure that matters is off-chain by construction: whether the reinsurance behind the token performs.",
    q3: ["Why does the holder table show nothing for ONyc?", "Because the free RugCheck report returns no holder count or concentration for this mint. This page prints what the feed gives and says when it gives nothing — a blank row is an unknown, not a clean result."]
  },
  {
    slug: "jlusdc", sym: "jlUSDC", name: "Jupiter Lend USDC", mint: "9BEcn9aPEmhSPbPQeFGjidRiEKki46fVQDyPpSQXPA2D", cat: "defi",
    titleOverride: "jlUSDC Lend Receipt, Pool Depth &amp; Liquidity Monitor | AutoCat",
    h1Override: "jlUSDC lend receipt, pool depth & liquidity monitor",
    appNameOverride: "AutoCat jlUSDC Lend Receipt Monitor",
    descOverride: "Live jlUSDC price, its premium over a dollar, and the tens-of-thousands-of-dollars pool it actually trades in, kept apart from the vault it represents.",
    blurb: "jlUSDC is a Jupiter Lend receipt: the vault behind it and the pool it trades in are two different sizes, and only one is on this page.",
    lede: "jlUSDC is a lend receipt from Jupiter's lending market, and the number most people confuse it with — the vault's size — is not the number this page shows. This page reads the actual trading pool for the exact mint and keeps the two apart.",
    about: [
      "A lend receipt is a claim on a lending position. The protocol's vault can hold hundreds of millions of dollars of assets, and the receipt's market price can still be set by a pool worth a tiny fraction of that, because the two are different things: one is the size of the business, the other is the size of the market where the receipt trades. Confusing them is the most common mistake made about this token.",
      "The pool DexScreener indexes here is a low-tens-of-thousands Meteora book, and it does not even quote a dollar: it pairs jlUSDC against ONe, a reinsurance token. So the dollar price on this panel is the receipt's value against a dollar plus whatever it traded against that other asset, and the exit from this pool is a swap into something that is not cash."
    ],
    watch: [
      ["Vault size is not pool depth", "The lending market behind the receipt is large; this trading pool is tens of thousands of dollars. Never read one as the other."],
      ["The quote asset is not a dollar", "The deepest pool pairs against ONe. Your dollar exit from this market is a two-step trade."],
      ["Premium over a dollar", "The receipt trades above a dollar by roughly its accrued interest. The premium is the yield, and it can compress."],
      ["Redeem through the protocol", "The intended exit is redemption with the lending market, not this pool. The pool is what the market will pay, not what the receipt is worth."]
    ],
    riskNote: "RugCheck returns a clean score, with a live mint authority and no holder or concentration rows for this mint. The real risk is a mismatch of scale: a receipt whose redemption is large, whose tradable pool is small, and whose quoted price is expressed in another asset.",
    q3: ["Is jlUSDC's liquidity the size of Jupiter's lending vault?", "No. The vault and this pool are unrelated sizes. The pool DexScreener indexes for this mint is in the tens of thousands of dollars and pairs against ONe; Jupiter's vault is a much larger book that this page does not read."]
  },
  {
    slug: "nvdax", sym: "NVDAx", name: "NVIDIA xStock", mint: "Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh", cat: "defi",
    blurb: "NVDAx is a tokenised NVIDIA share that trades on Solana while the stock exchange is shut — and carries a permanent delegate.",
    lede: "NVDAx is an xStock: a Solana token representing one NVIDIA share, minted on Token-2022 with a permanent delegate and a freeze authority. This page reads its live panel and report, and explains what those two rows are for.",
    about: [
      "A tokenised equity has two clocks. The pool trades twenty-four hours a day, seven days a week, and the share it represents trades only while an exchange is open. That mismatch is the whole character of the asset: overnight and at weekends the pool's price is the only price, and it can drift from the last close without a single share changing hands.",
      "The second thing to know is the extension set. This mint carries a permanent delegate and a freeze authority, which on a tokenised share are not accidents — they are how an issuer applies corporate actions, handles compliance and reverses errors. They also mean the balance is administered: someone can act on it, and that someone is the issuer, not the pool."
    ],
    watch: [
      ["Trading hours", "The pool never closes; the share does. Compare the pool's price with the last close before treating a gap as a signal."],
      ["Permanent delegate", "The issuer can act on balances. On a tokenised equity that is corporate-action plumbing; it is still a lever."],
      ["Freeze authority live", "A balance can be frozen. Read the issuer's terms for when that happens."],
      ["Among the deepest of the five", "Millions of depth against USDC and turnover close to matching it — one of the two most liquid tokenised shares in this batch."]
    ],
    riskNote: "RugCheck's score is high and the rows are all issuer-shaped: a live mint authority, permanent control, a live freeze authority, top-ten concentration above 50% and mutable metadata. For a tokenised share that is the structure, not a scandal. The risk it cannot show is the custodian holding the shares and the issuer's terms.",
    q3: ["What am I actually holding with NVDAx?", "A Solana token issued as a claim on one NVIDIA share under the xStock framework. The share is held by the issuer's custodian, and your claim is only as good as that arrangement — the mint shows the token, not the shares."]
  },
  {
    slug: "tslax", sym: "TSLAx", name: "Tesla xStock", mint: "XsDoVfqeBukxuZHWhdvWHBhgEHjGNst4MLodqsJHzoB", cat: "defi",
    blurb: "TSLAx is a tokenised Tesla share: a 24/7 pool, an issuer that can freeze a balance, and one large holder in the float.",
    lede: "TSLAx is a Solana xStock tracking one Tesla share, on a Token-2022 mint with permanent control and a freeze authority. This page reads its market panel and report for the exact address, and separates the two clocks it runs on.",
    about: [
      "The price of a tokenised share is a market's opinion of a share at a moment when the share itself cannot trade. That is a different number from the stock's last close, and on a volatile name the gap can be wide by Monday morning. Reading this chart means knowing what time it is where the exchange is.",
      "Structurally the mint is the xStock pattern: Token-2022, a mint authority for issuance, a permanent delegate for corporate actions, and a freeze switch for compliance. RugCheck also flags a single large holder and top-ten ownership near two thirds, which on a tokenised equity usually means the market maker that seeds the pool."
    ],
    watch: [
      ["Weekend price", "A twenty-four-hour pool on a weekday-only market means gaps are built in. Compare with the last close before acting on a move."],
      ["One large holder", "A single account holds a meaningful share of supply. On an xStock that is usually the liquidity provider."],
      ["Issuer levers", "Permanent control and a freeze authority are live. Corporate actions need them; holders depend on the issuer using them well."],
      ["Just under two million in the pool", "Deep enough for ordinary size, and thin next to the share's own market."]
    ],
    riskNote: "The report is issuer-shaped: mint authority, permanent control, freeze authority, single-holder and top-ten concentration, mutable metadata. None of that is a contract defect on a tokenised share; all of it means the token is administered, and the custodian behind it is the risk the chain cannot see.",
    q3: ["Why can TSLAx move while Tesla stock is closed?", "Because the Solana pool never closes. Its price reflects what buyers and sellers will take at that moment, which can differ from the last exchange close and usually converges when the market reopens."]
  },
  {
    slug: "spyx", sym: "SPYx", name: "SP500 xStock", mint: "XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W", cat: "defi",
    blurb: "SPYx is an index position on a public chain: a quiet pool, a two-hundred-thousand-holder table and an issuer freeze switch.",
    lede: "SPYx is a tokenised S&amp;P 500 position — an index share issued on Solana rather than bought through a broker. This page reads its pool, its wide holder table and the issuer rows for the exact mint.",
    about: [
      "Index exposure is the least dramatic thing on this list and the most widely held. The on-chain version keeps the character: a pool in the low millions, daily turnover a modest fraction of it, a price that moves with the index rather than with a narrative, and a holder table in the hundreds of thousands.",
      "What changes on-chain is the wrapper. The mint is Token-2022 with a live mint authority, a permanent delegate and a freeze authority, so the position is administered by an issuer who can act on balances. For an index holder that is closer to a brokerage account than to a self-custodied asset, and it deserves the same questions about the custodian."
    ],
    watch: [
      ["Index, not stock", "The price tracks an average. Single-name news does not move it much, and that is the point of holding it."],
      ["Issuer administration", "Permanent control and a freeze switch are live. The token is a claim with an operator, not a bearer asset."],
      ["Quiet turnover", "A couple of million in depth with a fraction of it traded daily is a holding vehicle, not a trading one."],
      ["A six-figure holder table", "Hundreds of thousands of holder accounts, which makes this a distribution vehicle rather than a whale book."]
    ],
    riskNote: "RugCheck flags the full issuer set — mint authority, permanent control, freeze authority, single-holder concentration, top-ten above 50% and mutable metadata. On an index token those are the wrapper's design. The unlisted risk is the custodian and the issuer's redemption terms.",
    q3: ["Does SPYx pay dividends?", "That is set by the issuer's terms, not by the mint. The token is a claim administered off-chain, so any distribution, reinvestment or corporate action runs through the issuer rather than through the contract."]
  },
  {
    slug: "crclx", sym: "CRCLx", name: "Circle xStock", mint: "XsueG8BtpquVJX9LVLLEGuViXUungE6WmK5YZ3p3bd1", cat: "defi",
    blurb: "CRCLx is Circle's equity as a Solana token — a claim on the company that issues the dollar, settled in dollars.",
    lede: "CRCLx is the xStock of Circle, the company behind USDC, trading on Solana against USDC. This page reads its panel and report for the exact mint, and notes the recursion: a share in the dollar's issuer, priced in a dollar.",
    about: [
      "There is an amusing loop in this token. Its price is quoted against USDC, the dollar Circle issues, and what is being priced is equity in Circle itself — so the quote is a product of the company whose stock the token represents. The mechanics are ordinary xStock mechanics; the circularity is worth noticing because it is the sort of thing a chart never shows.",
      "The numbers are the strongest of the tokenised shares in this batch: a pool of more than two million dollars against USDC, turnover above that depth in a day, and a holder table in the tens of thousands. The issuer rows are the xStock set — a mint authority, permanent control, a freeze authority and mutable metadata."
    ],
    watch: [
      ["Equity, not the stablecoin", "CRCLx tracks Circle's stock, not USDC. The stablecoin's peg and this token's price are separate things."],
      ["Highest turnover of the xStocks", "More trade against depth than its peers here, which means the pool is being used rather than parked."],
      ["Issuer levers", "Mint authority, permanent control and freeze authority are all live on the mint."],
      ["Market hours again", "The share trades on an exchange; the pool does not. Overnight moves are the pool's opinion."]
    ],
    riskNote: "RugCheck flags the standard tokenised-equity set: mint authority, permanent control, freeze authority, top-ten above 50% and mutable metadata. The contract risk is structural rather than hidden. Custody of the underlying shares remains off-chain and outside this report.",
    q3: ["Is CRCLx the same as USDC?", "No. USDC is the dollar token Circle issues; CRCLx is a tokenised claim on Circle's equity. One is a stablecoin, the other is a stock, and they can move in opposite directions."]
  },
  {
    slug: "coinx", sym: "COINx", name: "Coinbase xStock", mint: "Xs7ZdzSHLU9ftNJsii5fCeJhoRWSC32SQGzGQtePxNu", cat: "defi",
    blurb: "COINx is the only xStock in this batch whose LP is flagged unlocked — on a tokenised share, that is the row that matters.",
    lede: "COINx is a tokenised Coinbase share, and its report differs from its four peers in one specific way: an unlocked LP position. This page reads that row and the pool behind it for the exact mint.",
    about: [
      "The five tokenised shares in this batch share an issuer and a structure, so the differences between them are the information. Four carry the same issuer-shaped flag list. This one carries an extra danger: a large amount of the pool's LP is unlocked, which means the position that gives this market its depth can be withdrawn.",
      "Everything else is the xStock pattern. The pool is under a million dollars against USDC — the thinnest of the five — daily volume is a small fraction of it, and the holder table runs into the tens of thousands with nearly eighty percent in the top ten. A share token with a thin, withdrawable book is a claim that is easy to hold and harder to sell at size."
    ],
    watch: [
      ["Unlocked LP", "The only one of the five shares here with this flag. Depth that can be pulled is not depth you can rely on."],
      ["Thinnest xStock pool", "Under a million against USDC. Compare with its peers before sizing anything."],
      ["Nearly eighty percent in ten", "On a tokenised equity this is usually the market maker and the issuer's float. Either way, few accounts carry it."],
      ["Issuer levers", "Mint authority, permanent control and a freeze authority are live, as on every xStock here."]
    ],
    riskNote: "RugCheck's report carries the standard issuer rows plus an unlocked LP danger and top-ten ownership above 70%. For a tokenised share the contract is the boring part; the pool is the part that differs here, and it is the thinnest and least committed of the five.",
    q3: ["What makes COINx different from the other xStocks here?", "Its pool. The contract structure is shared with NVDAx, TSLAx, SPYx and CRCLx, but COINx is the one whose RugCheck report flags a large unlocked LP position, and its pool is the smallest of the five."]
  }
];

module.exports = { ADDED6 };
