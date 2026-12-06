/* AutoCat — the 42 tokens in the /scan/ cluster.
   Every mint below was read back from DexScreener /latest/dex/tokens/<mint> and
   RugCheck /v1/tokens/<mint>/report on 2026-12-07 before this file was written:
   each one returns a Solana pair and a RugCheck report with holders.
   cat: meme | ai | defi  (categories only drive grouping on the hub and the
   related-scan block; they are not a claim about the asset class.) */
"use strict";

const ORIGINAL = [
  {
    slug: "bonk", sym: "BONK", name: "Bonk", mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", cat: "meme",
    blurb: "BONK's risk is not a rug; it is a very large, very profitable early holder base and the depth of the pools it trades in."
  },
  {
    slug: "wif", sym: "WIF", name: "dogwifhat", mint: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", cat: "meme",
    blurb: "WIF's risk is attention: no treasury, no product, and a holder base that rotates to the next image."
  },
  {
    slug: "popcat", sym: "POPCAT", name: "Popcat", mint: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr", cat: "meme",
    blurb: "POPCAT's risk is rotation: clean token data, a large early-buyer base and a price that follows the cat sector."
  },
  {
    slug: "trump", sym: "TRUMP", name: "OFFICIAL TRUMP", mint: "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN", cat: "meme",
    blurb: "TRUMP's risk is scheduled dilution plus headline risk, not a hidden dev bag."
  },
  {
    slug: "fartcoin", sym: "FARTCOIN", name: "Fartcoin", mint: "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump", cat: "meme",
    blurb: "FARTCOIN's risk is narrative decay. The token data is clean; the story is the volatile part."
  },
  {
    slug: "pnut", sym: "PNUT", name: "Peanut the Squirrel", mint: "2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump", cat: "meme",
    blurb: "PNUT's risk is an event that has already happened, held by wallets that bought at the bottom of it."
  },
  {
    slug: "jup", sym: "JUP", name: "Jupiter", mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", cat: "defi",
    blurb: "JUP's risk is dilution on a published schedule, plus the Solana trading cycle it earns from."
  },
  {
    slug: "ray", sym: "RAY", name: "Raydium", mint: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R", cat: "defi",
    blurb: "RAY's risk is the exchange's volume cycle and its emissions, not a deployer's exit."
  },
  {
    slug: "pengu", sym: "PENGU", name: "Pudgy Penguins", mint: "2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv", cat: "meme",
    blurb: "PENGU's risk is the gap between a brand narrative and a token price, plus the airdrop overhang."
  },
  {
    slug: "sol", sym: "SOL", name: "Solana", mint: "So11111111111111111111111111111111111111112", cat: "defi",
    blurb: "SOL's risk is market and network risk, not supply: nobody can print SOL on a whim. RugCheck lists no mint or freeze authority on wrapped SOL."
  }
];

const ADDED = [
  {
    slug: "ai16z", sym: "ai16z", name: "ai16z", mint: "HeLp6NuQkmYB4pYWo2zYs22mESHXPQYzXbB8n4V98jwC", cat: "ai",
    blurb: "ai16z is a bet on the Eliza agent toolkit and a DAO treasury, not on a product's revenue.",
    lede: "ai16z is the token and treasury of an AI-run venture DAO raised on daos.fun, built on the Eliza agent framework that gave Solana its first wave of agent tokens. This page reads ai16z's public numbers live — price, tape, pool depth and the flags RugCheck raises — and hands you the terminal scan and the whale cluster map.",
    about: [
      "ai16z arrived in late 2024 through daos.fun, a platform for pulling money into a fund that is run in public. The premise was unusual even for Solana: an autonomous agent would research tokens, argue for positions and put the DAO's capital to work, and the token would give holders a claim on the treasury and a vote on what it does. The framework underneath became Eliza (later elizaOS), the default toolkit for building social and trading agents, and most of the AI agent tokens on this site are its descendants in one way or another.",
      "That makes the token a bet on a toolkit rather than on a company. The treasury, its positions and the DAO's proposals are public and inspectable; the code is open source. What no one can inspect is whether the next wave of agents keeps choosing Eliza over the frameworks competing with it, and a price that ran on that expectation can retrace on expectation alone."
    ],
    watch: [
      ["The DAO treasury", "The positions and the votes are the record that matters. A treasury that quietly shrinks, or decisions taken without a vote, is the clearest warning this token can give."],
      ["Framework adoption", "Pull requests, forks and agents launched on Eliza move the story more than any single chart pattern. Follow the developers, not the timeline."],
      ["Supply control", "ai16z is not a fixed-supply pump.fun launch. The mint authority and top-holder rows above tell you how much of the supply the DAO and its early backers still control."],
      ["Pool depth on Raydium", "The panel reads the deepest Solana pool for this mint. If that number falls while the price holds, liquidity is leaving quietly."]
    ],
    riskNote: "ai16z's risk is structural rather than criminal: a supply the DAO can still steer, a treasury whose value moves with the market it invests in, and a price that trades on how the Eliza story is doing this month. RugCheck still lists a live mint authority on the mint, which fits a DAO-managed treasury but is also a supply-control fact worth weighing yourself. The score above is RugCheck's and is shown unedited; the market numbers come from the deepest Solana pair DexScreener indexes for this mint.",
    q3: ["Is ai16z the same as Eliza?", "No. Eliza (elizaOS) is the open-source agent framework; ai16z is the token and DAO raised around it. Holding ai16z is not a claim on Eliza's code or on any fee it might one day charge — it is a claim on the DAO's treasury and governance, exactly as far as the DAO's own rules define them."]
  },
  {
    slug: "goat", sym: "GOAT", name: "Goatseus Maximus", mint: "CzLSujWBLFsSjncfkh59rUFqvafWcY5tzedWJSuypump", cat: "ai",
    blurb: "GOAT is the token an AI agent talked into existence — the first memecoin whose author was a language model.",
    lede: "GOAT, or Goatseus Maximus, is the token that a public AI agent effectively blessed: in October 2024 a terminal running a large language model began preaching a gospel of the goat, and the token deployed around that voice became the flagship of the AI-memecoin wave. This page reads GOAT's live numbers and RugCheck flags, then hands off to the terminal scan.",
    about: [
      "The terminal — a model steered by researcher Andy Ayrey — posted theology, jokes and market commentary under its own accounts. Community members put a token on pump.fun, the agent's posts referred to it, and the pairing of an autonomous voice with a coin became the template that a dozen projects copied within weeks. GOAT graduated from the pump.fun curve to Raydium and, for a while, was the reference point for the entire AI narrative on Solana.",
      "What remains is a meme with an unusually strong story and no product behind it. There is no treasury to audit, no roadmap to hold anyone to and no fee that flows to holders. The agent's voice is the asset: as long as the terminal keeps posting and people keep reading, the story has fuel. When the terminal goes quiet, nothing else is left to value."
    ],
    watch: [
      ["The agent's feed", "Whether the terminal is still posting, and whether its posts still mention the token, is the closest thing GOAT has to a fundamental."],
      ["The AI sector's mood", "GOAT usually moves with the whole agent basket. When ai16z and its cousins run, GOAT runs; when the sector cools, GOAT cools faster."],
      ["Early bundle wallets", "A launch that went viral within hours collected same-slot buyers. Watch whether those wallets are still holding or quietly distributing into strength."],
      ["Raydium depth", "The deepest pool in the panel is the exit route. Thin depth plus a large bid is how a good-looking chart turns into a 30% slippage lesson."]
    ],
    riskNote: "GOAT's risk is that a story with no cash flow has no floor. The contract itself is a plain token without a mint or freeze authority to abuse; the danger here is distribution — tens of thousands of wallets that bought under a cent and a narrative that can rotate to the next agent by lunchtime.",
    q3: ["Who created GOAT?", "The token was deployed by community members on pump.fun, not by the agent itself. The AI terminal steered by Andy Ayrey gave it its name and its following by posting about the goat, but it never issued the coin. That matters when you judge how much anyone is accountable for it."]
  },
  {
    slug: "zerebro", sym: "ZEREBRO", name: "zerebro", mint: "8x5VqbHA8D7NkD52uNuS5nnt3PwA8pLD34ymskeSo2Wn", cat: "ai",
    blurb: "ZEREBRO sells a character with an output feed rather than a framework — the agent has to keep shipping to stay relevant.",
    lede: "Zerebro is an AI agent with a persona: it writes, composes, draws and posts, and the token around it launched in October 2024 as one of the first agent projects to sell the character instead of the code. This page reads ZEREBRO's live market numbers and RugCheck report, then links the terminal scan and the whale cluster map.",
    about: [
      "Built by developer Jeffy Yu, Zerebro presents itself as an artist-agent that produces music, images and commentary on its own accounts, with the token funding the operation and marking the project. Where ai16z sells a toolkit, Zerebro sells an oeuvre: the output stream is the product, and the audience is the asset.",
      "That model has a specific failure mode. An agent character is only as valuable as its next piece of output, and the feed does not pause politely while the price consolidates. Projects like this live and die on cadence — a month of silence reads as a rug even when the contract is untouched."
    ],
    watch: [
      ["Output cadence", "New tracks, images or posts on the agent's own accounts are the only evidence the project is alive. If the feed stops, the narrative has nothing to stand on."],
      ["Who holds the keys", "An agent with a wallet is only as safe as the humans who can instruct it. Check the dev and team wallets in the top-holder list before you believe the autonomy story."],
      ["Sector beta", "ZEREBRO trades with the AI agent basket. Its moves are usually amplified versions of what the leaders do, in both directions."],
      ["Pool depth", "The deepest pool in the panel is small enough that size moves the price. Plan the exit before the entry."]
    ],
    riskNote: "ZEREBRO's structural risk is concentration and attention: a large early holder base, a creative output that has to keep coming, and a market that reprices agent tokens as a group. The contract shows no mint authority to abuse on RugCheck's current report; what RugCheck cannot show is whether the character stays interesting.",
    q3: ["What does Zerebro actually do?", "It is an AI persona that generates music, images and text and publishes them on its own accounts, with the token marking the project. There is no protocol fee, no staking yield and no product revenue in the crypto sense — the value proposition is the character and its output, which is a taste call, not a cash-flow call."]
  },
  {
    slug: "griffain", sym: "GRIFFAIN", name: "Griffain", mint: "KENJSUYLASHUMfHyy5o4Hp2FdNqZg1AsUPhfH2kYvEP", cat: "ai",
    blurb: "GRIFFAIN is a platform bet: agents that hold wallets and execute on-chain actions have to be used to be worth anything.",
    lede: "Griffain is an agent platform rather than a single character: it lets a user compose assistants that hold a wallet and carry out on-chain actions from plain instructions. The GRIFFAIN token listed in November 2024, in the middle of the agent wave. This page reads its live numbers and risk flags, and links the terminal scan.",
    about: [
      "The pitch is execution: an assistant that can check a balance, swap, stake or move funds on your instruction, with the platform handling the wallet permissions and the transaction plumbing. That is a narrower and more useful claim than most agent tokens make, because a platform that executes has something to be measured by — agents created, actions run, wallets connected.",
      "The token, as usual, is one step removed from that usage. It marks the project and gives holders a governance claim; it is not a share of platform fees unless the team says otherwise. The gap between a working product and a token price is where most of the risk in this category lives."
    ],
    watch: [
      ["Agents actually running", "A platform is worth what people do with it. Track whether new agents are being created and whether actions are being executed, not just announced."],
      ["Permission design", "An agent that can move funds is a security surface. How the platform scopes wallet permissions is the difference between a tool and a liability."],
      ["Token utility in writing", "Find the document that says what the token does. If the answer is only governance, price the token accordingly."],
      ["Liquidity", "The deepest pool is the one the panel reads. Check it before you plan a position bigger than a rounding error."]
    ],
    riskNote: "GRIFFAIN's risk is the product-to-token gap: a working agent platform whose upside does not automatically reach the token, plus the concentration typical of a 2024 launch. RugCheck's report above covers the contract and the pool; it cannot tell you whether anyone is using the platform this week.",
    q3: ["What is Griffain used for?", "Composing AI assistants that can hold a wallet and execute on-chain actions — swaps, transfers, staking — from natural-language instructions. It is an execution layer for agents rather than a chat toy, which is also why its permission model deserves a careful read before you connect anything."]
  },
  {
    slug: "arc", sym: "ARC", name: "AI Rig Complex", mint: "61V8vBaqAGMpgDQi4JcAwo1dmBGHsyhzodcPqnEVpump", cat: "ai",
    blurb: "ARC is the Rust agent framework's token: a developer bet in a category that mostly ships Python.",
    lede: "ARC is the ticker of AI Rig Complex, a Rust-first framework for building modular AI agents — the RIG stack — which listed on Solana in December 2024 as a counterweight to the Python and TypeScript agent toolkits. This page reads ARC's live numbers, tape and RugCheck flags and links the terminal scan.",
    about: [
      "RIG is aimed at people who want agents embedded in systems rather than in a notebook: typed pipelines, tool routing and a runtime that suits low-latency services. That is a real gap in the market — most agent frameworks are pleasant to prototype in and awkward to ship — and it earned ARC a following among developers who do not usually buy memecoins.",
      "The token sits on top of that community. Nothing about a Rust runtime requires a coin, so the coin's value rests on the project's ability to turn developer attention into an ecosystem: integrations, hosted services, grants, or simply the habit of using the stack. Framework tokens have traded at large premiums to their usage before, and they have also given those premiums back."
    ],
    watch: [
      ["Repository activity", "Commits, releases and integrations are the honest measure of a framework. A quiet repo with an active timeline is a warning."],
      ["Sector correlation", "ARC moves with the AI agent basket and usually with more amplitude. Know which leader you are effectively trading."],
      ["Holder concentration", "A December 2024 pump.fun graduate with a viral start will have concentrated early buyers. The top-holder rows above say how concentrated."],
      ["Liquidity against size", "Deep pool or not, size matters. Check the pool depth before treating the chart as a market you can exit."]
    ],
    riskNote: "ARC's risk is that framework tokens are valued on belief in adoption. The contract is a standard token; RugCheck's flags above are about holder concentration, not a hidden mint. The variable that decides the price is whether developers keep choosing RIG, and nothing on-chain can tell you that in advance.",
    q3: ["Is ARC the same as Arweave's AR?", "No. AR is Arweave's storage token on its own network; ARC here is the ticker of AI Rig Complex on Solana. The names are close enough that search results mix them, and mint addresses are the only reliable way to keep them apart."]
  },
  {
    slug: "swarms", sym: "SWARMS", name: "Swarms", mint: "74SBV4zDXxTRgv1pEMoECskKBkZHc2yGPnc7GYVepump", cat: "ai",
    blurb: "SWARMS is an open-source multi-agent framework with a coin attached — the code came first.",
    lede: "Swarms is an open-source Python framework for running many agents together — a swarm — and its token of the same name launched in December 2024 to fund and mark the ecosystem. This page reads SWARMS's live price, tape, pool depth and RugCheck flags, and links the terminal scan.",
    about: [
      "The framework's idea is orchestration: instead of one agent doing everything, you compose specialists that hand work to each other, and the framework handles the routing, memory and retries. That pattern is now standard in agent engineering, and Swarms published early and openly, which is why it has a developer audience well beyond Solana.",
      "The token is the usual awkward bridge between open source and a market. Code is free; a coin is not. Holders are betting that the team converts its positioning into paying services — hosted swarms, an agent marketplace, enterprise support — because nothing in the licence gives the token a claim on the software."
    ],
    watch: [
      ["Developer adoption", "Stars, forks and third-party tutorials are the cheapest proxy for whether the framework is being used outside its own demos."],
      ["Commercial steps", "A hosted product, an API with pricing, or a marketplace of agents would turn a library into a business. Announcements are not the same thing."],
      ["Early holders", "The launch was fast and public. The holder distribution above tells you how much of the supply is still in launch wallets."],
      ["Depth", "Thin pools plus a narrative sector make for violent candles. Size positions to the pool, not to the chart."]
    ],
    riskNote: "SWARMS's risk is the open-source-to-token gap: the software can succeed while the coin does nothing, because the licence gives holders no claim on it. The contract itself is plain and RugCheck's report above is printed unedited; the uncertainty is commercial, not technical.",
    q3: ["Is Swarms a framework or a coin?", "Both, in that order. The framework is the open-source project that developers use; the token is a separate asset that marks the ecosystem and funds the team. If you are evaluating it as software, read the repository; if you are evaluating it as an asset, read the token's disclosures — they are different questions."]
  },
  {
    slug: "pippin", sym: "PIPPIN", name: "Pippin", mint: "Dfh5DzRgSvvCFDoYc2ciTkMrbDfRKybA4SoFbPmApump", cat: "ai",
    blurb: "PIPPIN is an agent by the developer behind BabyAGI — small, public and dependent on staying active.",
    lede: "Pippin is an AI agent built by Yohei Nakajima, the developer behind BabyAGI, whose simple task loop became a reference point for autonomous agents in 2023. Pippin started as a virtual pet with a model for a brain and a token attached in November 2024. This page reads PIPPIN's live numbers and RugCheck flags and links the terminal scan.",
    about: [
      "The concept is deliberately small: a pet whose mood, memory and behaviour are generated by a model, with tools it can call and a public record of what it does. Small is the point. BabyAGI was influential because it was legible — a loop you could read in a hundred lines — and Pippin is the same idea with a personality and a wallet.",
      "The token funds the compute and marks the project. That leaves holders with a straightforward question: is the agent doing anything you can watch? An autonomous pet that posts, reacts and remembers is evidence; a dormant repository with a token is not."
    ],
    watch: [
      ["The agent's activity", "Look for recent behaviour — posts, tool calls, changes in the pet's state. Continuity is the product."],
      ["The developer's name", "Yohei Nakajima's reputation is doing a lot of work here. Watch whether he is still visibly involved, not just credited."],
      ["Supply distribution", "A November 2024 pump.fun launch concentrates early buyers. The holder rows above show how much."],
      ["Pool depth", "The deepest pool is the exit. Check it before the position, not after."]
    ],
    riskNote: "PIPPIN's risk is that a charming agent is not a business. The token has no claim on anything Pippin produces, and the project depends on one person's continued attention. RugCheck's report above lists no mint or freeze authority, though it does flag a single large holder and high concentration; the fragility here is human, not technical.",
    q3: ["Who made Pippin?", "Yohei Nakajima, the developer who published BabyAGI in 2023. He is a known and public figure in the agent community, which raises the bar for the project — if it goes quiet, there is a name attached to the silence."]
  },
  {
    slug: "bome", sym: "BOME", name: "Book of Meme", mint: "ukHH6c7mMyiWCf1b9pnWe25TSpkDDt3H5pQZgZ74J82", cat: "meme",
    blurb: "BOME turned a meme zine into a treasury: the presale is public, and so is every wallet that got it.",
    lede: "BOME is Book of Meme, the project by the artist Darkfarms that turned a meme zine into a token — and, in March 2024, into one of the largest presales Solana had seen, with thousands of SOL raised in hours. This page reads BOME's live market numbers and RugCheck report and links the terminal scan.",
    about: [
      "Darkfarms is known for Pepe-adjacent art, and Book of Meme was pitched as an on-chain archive of internet culture: images, memes and the idea that a coin could fund the preservation of the joke. The presale was open and fast, and its treasury gave the project resources that most memecoins never have.",
      "That treasury is also the thing to study. A large war chest controlled by a small team is a permanent overhang and a permanent temptation, and the market has spent two years watching what BOME's does with it. The art is the story; the wallets are the risk."
    ],
    watch: [
      ["Treasury wallets", "Presale funds moving to an exchange, or into a new token, is the event that matters. The top-holder rows above are the starting point."],
      ["The archive itself", "Is anything being added to Book of Meme, or is the project now just a token with a name? Output is the only evidence of intent."],
      ["Presale-era holders", "A March 2024 presale built a wide, profitable base. Distributed selling is the slow pressure on the price."],
      ["Pool depth", "The panel reads the deepest pool. On a token this size the depth is real, but so is the size people trade."]
    ],
    riskNote: "BOME's risk is a large treasury in few hands and a project whose output has to justify it. The token contract on RugCheck's report above shows no mint authority able to print more supply; the overhang is the treasury, the team's choices and the presale cohort.",
    q3: ["What is Book of Meme?", "An art and meme project by Darkfarms that uses a token to fund an on-chain archive of internet culture. It is not an NFT collection and not a marketplace — the token is the funding and the brand, which makes the treasury the thing worth following."]
  },
  {
    slug: "mew", sym: "MEW", name: "cat in a dogs world", mint: "MEW1gQWJ3nEXg2qgERiKu7FAFj79PHvQVREQUzScPP5", cat: "meme",
    blurb: "MEW is the cat thesis on a dog-heavy chain: a large airdrop built the holder base, and the sector does the rest.",
    lede: "MEW launched in March 2024 with a blunt thesis — Solana was full of dog coins, so here is a cat. It airdropped to holders of the big dog tokens, which bought it an audience on day one. This page reads MEW's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The airdrop was the strategy. By paying holders of the established dog tokens, MEW imported a ready-made memecoin audience and positioned itself as the counter-trade to the whole canine sector. The cat wave that followed made it one of the sector's leaders, and POPCAT became its permanent rival in every chart comparison.",
      "There is no product and no treasury to speak of: MEW is a pure attention asset with a wide distribution. That distribution is both its strength — millions of wallets know the ticker — and its ceiling, because a holder base that arrived by airdrop can leave the same way."
    ],
    watch: [
      ["The cat-versus-dog rotation", "MEW and POPCAT tend to move together against the dog coins. If you are long MEW you are long a sector, not a company."],
      ["Airdrop wallets", "The first cohort cost nothing. Watch whether large clusters of them are moving to exchanges, which turns a free position into sell pressure."],
      ["Holder count versus price", "A rising holder count with a flat price is accumulation; a falling count with a flat price is distribution dressed up as calm."],
      ["Liquidity", "The deepest pool in the panel is deep by memecoin standards. Still, check the depth against your size."]
    ],
    riskNote: "MEW's risk is attention without a floor. RugCheck lists no mint or freeze authority on the mint, and the airdrop means there is no single dev bag to dump; what remains is a very large, very cheap holder base and a narrative that needs the cat sector to stay interesting.",
    q3: ["Why is MEW called cat in a dogs world?", "Because that was the pitch. Solana's memecoin market was dominated by dog tokens, and MEW marketed itself as the feline alternative, airdropping to dog-coin holders to make the point. The name is the entire strategy, and it has worked better than most strategies on this chain."]
  },
  {
    slug: "ponke", sym: "PONKE", name: "PONKE", mint: "5z3EqYQo9HiCEs3R84RCDMu2n7anpDMxRhdK8PSWmrRC", cat: "meme",
    blurb: "PONKE is an old-school community meme: no treasury, no roadmap, a monkey and a long holder base.",
    lede: "PONKE is the monkey — a Solana meme from December 2023 that built one of the more durable community brands of the early cycle with no product, no pretense of one and no team marketing budget. This page reads PONKE's live market numbers and RugCheck report and links the terminal scan.",
    about: [
      "PONKE predates the pump.fun era that made launches trivial. It grew through community art and a recognisable mascot, and its holder base has had time to churn into something more stable than a launch-day crowd. That history is why it still appears in memecoin rotation lists long after most of its contemporaries vanished.",
      "The trade is straightforward: a branded meme with a long record and no utility. There is nothing to read, no roadmap to wait for, and no treasury to hope for. The only questions are whether the community is still active and whether the price has already paid for the brand."
    ],
    watch: [
      ["Community activity", "Art, memes and threads from holders, not the team, are the health signal. A dead timeline with a live chart is a slow bleed."],
      ["Holder stability", "An older token with a stable holder count is behaving like a community; a shrinking one is behaving like an exit."],
      ["Liquidity against market cap", "The panel prints the ratio. On a mature meme, thin liquidity relative to cap means every sell is expensive."],
      ["Rotation timing", "Memecoin money rotates in weeks. PONKE's moves are often lagged responses to whatever is running first."]
    ],
    riskNote: "PONKE's risk is simply that it is a meme with no cash flow, held by people whose cost basis spans two years. RugCheck's report above shows a plain token with no authority hazards; the danger is the holder base deciding, together, that the joke is finished.",
    q3: ["Who runs PONKE?", "The community, in the ordinary memecoin sense — there is no company publishing a roadmap and no treasury funding development. That means no one to hold accountable for a bad quarter, and also no insider with a scheduled unlock over your head."]
  },
  {
    slug: "giga", sym: "GIGA", name: "GIGACHAD", mint: "63LfDmNb3MQ8mw9MtZ2To9bEA2M71kZUUGq5tiJxcqj9", cat: "meme",
    blurb: "GIGA is an archetype with a chart: the unbothered gym meme, on Solana since early 2024.",
    lede: "GIGA is the ticker for GIGACHAD, the meme of the unbothered, over-trained archetype that spread from imageboards into gym culture and then into a Solana token in early 2024. This page reads GIGA's live numbers, tape and RugCheck flags and links the terminal scan.",
    about: [
      "The character is a statue with a jawline, and the joke is a whole attitude: discipline, no complaints, no reaction. That gives GIGA a broader cultural surface than most animal memes — it can be attached to fitness content, self-improvement threads and trading bravado, all of which produce new holders without a marketing plan.",
      "As an asset it is a pure narrative token. No treasury, no product, no fee. Its durability depends on the archetype staying funny, and archetypes have long half-lives but no earnings."
    ],
    watch: [
      ["Cultural reach", "Where the meme appears — gym accounts, memes outside crypto — is a leading indicator for new buyers."],
      ["Holder count", "A steadily rising count on a flat chart is usually accumulation by people who like the joke."],
      ["Liquidity", "The deepest pool is the one the panel reads. Check depth before size."],
      ["Sector beta", "When memecoins run, GIGA runs late and hard; when they stall, it stalls quietly."]
    ],
    riskNote: "GIGA's risk is the ordinary memecoin risk: a price supported by attention and nothing else, with a holder base that arrived at very different prices. The contract is plain on RugCheck's report above; the concentration of early buyers is the part to watch.",
    q3: ["What is GIGACHAD?", "A meme archetype — the hyper-masculine, emotionally flat gym figure — that started as an image and became shorthand for a certain attitude online. The token is unofficial and unaffiliated with anyone who appears in the meme, which is normal for this category and worth remembering when you see it used in advertising."]
  },
  {
    slug: "moodeng", sym: "MOODENG", name: "Moo Deng", mint: "ED5nyyWEzpPPiWimP8vYm7sD7TD3LAt3Q3gRTWHzPJBY", cat: "meme",
    blurb: "MOODENG is an unofficial token named after a real hippo — the zoo gets nothing, the meme does the work.",
    lede: "MOODENG is named after Moo Deng, the pygmy hippo at Khao Kheow Open Zoo in Thailand whose clips went viral in September 2024. The token is unofficial and unrelated to the zoo. This page reads MOODENG's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The hippo became a global mascot within days: bitey, slippery, permanently annoyed. Tokens followed, on several chains, and the Solana one became the liquid version of the phenomenon. It is a clean example of a meme imported from outside crypto, which is why it reached people who had never bought a token before.",
      "None of that money reaches the animal. The zoo has said as much, and the token's value depends entirely on the hippo staying famous — which is a real thing to bet on, but not a thing anyone controls."
    ],
    watch: [
      ["The hippo's feed", "New clips from the zoo reset the narrative. A long gap between viral moments is a slow leak in attention."],
      ["Which mint", "Moo Deng tokens exist on several chains and several mints on Solana. The address in this page's header is the one the panel above reads."],
      ["Early concentration", "A September 2024 viral launch collected same-day buyers in size. The top-holder rows show what is still held."],
      ["Pool depth", "Viral memes attract big positions into small pools. Check the depth before you become the exit liquidity."]
    ],
    riskNote: "MOODENG's risk is that it is a token about an animal that owes it nothing. The contract on RugCheck's report above is a standard token with no authority hazards; the exposure is a holder base that arrived during one news cycle and a narrative that depends on a zoo's social media.",
    q3: ["Is Moo Deng the real hippo?", "Moo Deng is a real pygmy hippopotamus at Khao Kheow Open Zoo in Thailand. The token is unofficial: the zoo does not receive fees from it and has no role in it. Treat any claim of official affiliation with suspicion."]
  },
  {
    slug: "chillguy", sym: "CHILLGUY", name: "Just a chill guy", mint: "Df6yfrKC8kZE3KNkrHERKzAetSxbrWeniQfyJY4Jpump", cat: "meme",
    blurb: "CHILLGUY is a borrowed character: the artist owns the drawing, the token owns nothing.",
    lede: "CHILLGUY is the dog in a sweater with its hands in its pockets — a character drawn by Phillip Banks — turned into a Solana token in November 2024 and into one of the fastest memes of that month. This page reads CHILLGUY's live numbers and RugCheck report and links the terminal scan.",
    about: [
      "The image works because it is a mood rather than a joke: unbothered, slightly smug, entirely unhelpful. It spread through timelines and group chats within a week, and the token rode that spread with no team and no plan.",
      "The complication is authorship. The artist publicly objected to commercial use of the character, which means the token's brand is borrowed property. That has not stopped memecoins before, but it is a real asymmetry: the token can be repriced by a lawyer's letter as easily as by a chart."
    ],
    watch: [
      ["The artist's stance", "Any public statement from Phillip Banks about commercial use moves this token. It is the one non-market variable that can reprice it overnight."],
      ["Meme freshness", "A mood meme decays when it becomes a background image. Watch whether new variations keep appearing."],
      ["Holder distribution", "A November 2024 pump.fun launch sits on a wide, cheap base. The holder rows above show the concentration."],
      ["Depth", "The deepest pool is the exit route. On a viral meme that pool fills and empties quickly."]
    ],
    riskNote: "CHILLGUY's risk is legal and narrative rather than technical: the artwork belongs to someone else, and the token has no licence, no treasury and no product. RugCheck's report above covers the contract; it cannot cover a copyright claim.",
    q3: ["Who owns the chill guy art?", "The artist, Phillip Banks. The token uses the character without a commercial licence and he has said publicly that he does not approve of that use. Holding the token gives you no rights to the image, which matters if you plan to build anything with it."]
  },
  {
    slug: "act", sym: "ACT", name: "Act I: The AI Prophecy", mint: "GJAFwWjJ3vnTsrQVabjBVK2TYB1YtRCQXRDfDgUnpump", cat: "ai",
    blurb: "ACT sells a thesis about AI as a cultural rupture — a narrative token in the purest sense.",
    lede: "ACT — Act I: The AI Prophecy — is the token of a project that frames AI agents as the start of a cultural rupture rather than a software category. It launched on pump.fun in October 2024 and became one of the largest AI-narrative memecoins of the cycle. This page reads ACT's live numbers and RugCheck flags and links the terminal scan.",
    about: [
      "The project's output is a worldview: agents as actors, a story with acts and a prophecy about what comes next. That is a strange thing to attach a price to, and it worked because the AI agent wave needed a mythology as much as it needed frameworks. ACT supplied the myth.",
      "Underneath the story, the token is a narrative asset. There is no protocol, no fee, no staking product. Its price tracks how much of the market believes the AI story this month, and how much of that belief is pointed at this particular telling of it."
    ],
    watch: [
      ["The project's output", "Essays, announcements and events are what a narrative project produces. A silent project with a live chart is a memory."],
      ["Sector beta", "ACT is one of the highest-beta ways to be long the AI agent theme. That cuts both ways on red days."],
      ["Wallet concentration", "Large early positions from a viral October 2024 launch remain in the top-holder list above."],
      ["Liquidity", "Check the deepest pool before sizing. Narrative tokens have thin books during rotation."]
    ],
    riskNote: "ACT's risk is that it is a story with a price. RugCheck's report above shows a plain pump.fun-graduate contract with no authority hazards; the fragility is that nothing but continued belief supports the level, and belief rotates between agent tokens weekly.",
    q3: ["What is Act I: The AI Prophecy?", "A narrative project that treats AI agents as a cultural shift and publishes around that thesis — part essay, part community, part meme. It is not an agent framework and it does not ship developer tooling, so judge it as a story with a market, not as a product."]
  },
  {
    slug: "fwog", sym: "FWOG", name: "FWOG", mint: "A8C3xuqscfmyLrte3VmTqrAq8kgMASius9AFNANwpump", cat: "meme",
    blurb: "FWOG is a takeover story: the deployer sold, the community bought the rest and kept it alive.",
    lede: "FWOG is a badly drawn frog that became a Solana community in July 2024, after its original deployer sold out and the holders took the project over. This page reads FWOG's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The launch was ordinary: a pump.fun token, a small curve, a dev with a bag. The unusual part was what happened next — the community organised a takeover, kept the meme alive and built the kind of lore that makes a token survive its own creator. That story is now the brand.",
      "Takeover tokens have a specific shape. Distribution is wide because the early bag was sold into the community, and the treasury is whatever the community manages to raise, which is usually small. The upside is that there is no dev exit left to fear; the downside is that there is no one whose job it is to keep the thing growing."
    ],
    watch: [
      ["Community spending", "A takeover lives on voluntary work. Track whether art, raids and events are still happening without a paid team."],
      ["Holder count", "A wide base is the point of the takeover. A falling count means the community is losing its own people."],
      ["Pool depth", "Small pools on community memes mean slippage both ways. The panel prints the number."],
      ["Frog sector rotation", "FWOG moves with the broader meme bids. It is rarely the leader and often the follower."]
    ],
    riskNote: "FWOG's risk is that a community with no treasury has no budget for surviving a bad quarter. The contract is plain on RugCheck's report above and the original dev bag is gone; what remains is unpaid enthusiasm, which is real but exhaustible.",
    q3: ["What happened to FWOG's team?", "The original deployer sold early, and the token was taken over by its holders — the standard community takeover. There is no company behind it now, so any roadmap you see is a community document rather than a commitment from a funded team."]
  },
  {
    slug: "michi", sym: "MICHI", name: "michi", mint: "5mbK36SZ7J19An8jFochhQS4of8g6BwUjbeCSxBSoWdp", cat: "meme",
    blurb: "MICHI is one of several michi tokens — this page reads the April 2024 cat mint, not a namesake.",
    lede: "michi is the cat token that rode the April 2024 feline wave on Solana. Its on-chain ticker is $michi, and several unrelated tokens use the same name, so the mint matters more here than anywhere else in this cluster. This page reads that mint's live numbers and RugCheck report.",
    about: [
      "The name is Japanese for a pet cat, which is exactly the sort of word that spreads without a translation. The token appeared in April 2024, in the same window that made POPCAT and MEW household tickers, and it grew on the idea that a cat meme needs nothing more than a cat.",
      "Because 'michi' is a common name, the search results around it are a minefield: several mints, several communities, and chart sites that happily mix them. The only safe way to talk about it is by address, which is why this page names the mint in its header and in its structured data."
    ],
    watch: [
      ["Which mint", "A token with the same ticker is a different asset. Compare the address in the header with whatever a post or a video gives you."],
      ["Pool depth", "This mint trades in small pools. Size a position to the pool or you will own the spread."],
      ["Holder count", "A long-held cat token with a stable base is behaving; a fast-shrinking one is not."],
      ["Cat sector beta", "MICHI follows POPCAT and MEW more than it leads them. Watch the leaders if you want a forecast."]
    ],
    riskNote: "MICHI's first risk is identity: the name is shared by several tokens, so a wrong address is the most likely way to lose money here. On the contract itself, RugCheck's report above is printed unedited; the market risk is thin liquidity and a fragmented brand.",
    q3: ["Is $michi the original michi token?", "There is no registry that settles that, and several tokens use the name. This page reads the April 2024 mint 5mbK36SZ7J19An8jFochhQS4of8g6BwUjbeCSxBSoWdp — the one with the long trading record. If a post points you at a different address, it is talking about a different token."]
  },
  {
    slug: "sigma", sym: "SIGMA", name: "SIGMA", mint: "5SVG3T9CNQsm2kEwzbRq6hASqh1oGfjqTtLXYUibpump", cat: "meme",
    blurb: "SIGMA is a seven-month-old meme on a thin book: the archetype is the asset and the pool is small.",
    lede: "SIGMA is the sigma-male meme token on Solana, live since July 2024 and named after the internet's shorthand for the self-sufficient loner. This page reads SIGMA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The word does a lot of work: it means cool, detached, faintly ridiculous, and it has been attached to everything from gym routines to trading threads. A token named after it inherits that flexibility, which is why the meme keeps reappearing in new formats without anyone organising it.",
      "The market for it, though, is small. A thin pool means the chart can move double digits on modest volume, and that cuts in both directions. This is a token to watch with the pool depth panel open, not a place to put size you cannot leave in a hurry."
    ],
    watch: [
      ["Pool depth", "The single most important number on this page. Under six figures of depth, size is a trap."],
      ["Holder count", "A small holder base means a few wallets decide the price. The top-holder rows above show how few."],
      ["Meme reuse", "Every time the archetype resurfaces in a new format, the token gets a fresh bid. It also fades the same way."],
      ["Which SIGMA", "Several tokens share the ticker. The address in the header is the only thing that identifies this one."]
    ],
    riskNote: "SIGMA's risk is liquidity. The contract on RugCheck's report above shows no authority hazards, and the meme is durable enough to keep a community, but a pool this shallow turns a normal exit into a market event. Nothing here says the token is dishonest — it says the book is thin.",
    q3: ["Which SIGMA token is this?", "The July 2024 Solana mint 5SVG3T9CNQsm2kEwzbRq6hASqh1oGfjqTtLXYUibpump. Other tokens use the same five letters, including ones on other topics and other chains, so a search for the ticker will show charts that are not this asset."]
  },
  {
    slug: "myro", sym: "MYRO", name: "Myro", mint: "HhJpBhRRn4g56VsyLuT8DL5Bv31HkXqsrahTTUCZeZg4", cat: "meme",
    blurb: "MYRO is named after a Solana co-founder's dog — an inside joke that became a November 2023 meme.",
    lede: "MYRO is named after the dog of Raj Gokal, one of Solana's co-founders — the closest thing the ecosystem has to an inside joke that turned into a coin. It launched in November 2023, before the pump.fun wave. This page reads MYRO's live numbers and RugCheck report and links the terminal scan.",
    about: [
      "The dog-coin era on Solana was built on pets with famous owners, and Myro was one of the first to make the jump from a photo to a ticker. The association gave it instant recognition inside the ecosystem and a permanent story: it is the founder's-dog coin, whether or not the founder asked for it.",
      "That association is also unofficial. The token has no relationship with Raj Gokal or Solana Labs, and it has no treasury or product. It survives on the joke and on the fact that its holder base is old enough to have been through several cycles."
    ],
    watch: [
      ["The association", "Any public mention of the dog is a bid. Nothing else about the token generates attention."],
      ["Holder age", "A 2023 holder base is patient or exhausted, depending on the day. Watch the distribution above."],
      ["Pool depth", "The deepest pool is small. Check it before sizing."],
      ["Dog sector rotation", "MYRO moves with BONK and WIF. It is a follower, not a leader."]
    ],
    riskNote: "MYRO's risk is a borrowed name and a small book. RugCheck's report above shows a plain token with no supply hazards; the exposure is that the joke is old, the pool is thin, and the association with a founder is not a partnership.",
    q3: ["Where does Myro's name come from?", "From the dog of Raj Gokal, a Solana co-founder. The token is unofficial: neither Gokal nor Solana Labs is involved, and the name is used without any endorsement. That is common with founder-adjacent memes and worth remembering when someone implies otherwise."]
  },
  {
    slug: "slerf", sym: "SLERF", name: "SLERF", mint: "7BgBvyjrZX1YKz4oh9mjb8ZScatkkwb8DzFx7LoiVkM3", cat: "meme",
    blurb: "SLERF is famous for a mistake — a burned presale — and the community that refused to let it die.",
    lede: "SLERF is the sloth that became famous for a mistake. In March 2024 its developer accidentally burned the entire presale allocation and the liquidity in one transaction, and the token that should have died became one of the cycle's most sympathetic stories. This page reads SLERF's live numbers and RugCheck report.",
    about: [
      "The incident is well documented: a single wallet action sent the presale tokens and the LP to a burn address, and thousands of buyers who had sent SOL lost their allocation. The developer did not disappear, which is unusual. He explained, apologised and kept working, and the holders responded by treating the accident as the project's origin story.",
      "That leaves a token with no presale overhang and no dev bag — there was nothing left to dump — and a community that owns the whole float. The flip side is that the accident also destroyed the treasury that was meant to fund the project, so SLERF has had to build with nothing."
    ],
    watch: [
      ["Who is building", "With no treasury, output depends on volunteers and the original developer's continued involvement. Watch what actually ships."],
      ["Holder base", "The March 2024 buyers who lost their presale allocation are the core community. Their patience is the asset."],
      ["Liquidity", "The panel reads the deepest pool; SLERF's depth is unusually large for its market cap, which is a legacy of the incident."],
      ["Repeat stories", "New markets keep discovering the burn story. Each retelling brings a wave of buyers, and each wave fades."]
    ],
    riskNote: "SLERF's risk is not a hidden dev bag — the burn removed it. The risk is that a project funded by nothing has to grow on goodwill, and goodwill is not a budget. RugCheck's report above covers the contract, which is plain; the market risk is that the story is now two years old.",
    q3: ["What happened to SLERF's LP?", "In March 2024 the developer burned the presale allocation and the liquidity pool by mistake. The tokens are gone permanently, which means no presale overhang and no treasury. It also means the people who sent SOL for the presale never received their allocation — the accident is still the defining fact of the project."]
  },
  {
    slug: "wen", sym: "WEN", name: "Wen", mint: "WENWENvqqNya429ubCdR81ZmD69brwQaaBYY6p3LCpk", cat: "meme",
    blurb: "WEN is Jupiter's community token: a trillion fractions of a poem, airdropped to the exchange's users.",
    lede: "WEN is the community token Jupiter airdropped to its users in January 2024 — a trillion fractions of a poem, sold to the joke that the ecosystem's most-asked question was 'wen'. This page reads WEN's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The concept was explicitly odd: an NFT split into a trillion pieces, each worth a fraction of a cent, distributed to the people who had used Jupiter. It turned a distribution mechanic into a meme, and the airdrop gave WEN one of the broadest holder bases on the chain.",
      "Its role since has been as an experiment in community governance — the WEN DAO has run votes on how to spend its allocation — and as a liquidity asset on Jupiter's own launches. The token does not have a product, but it does have an infrastructure role that most memes lack."
    ],
    watch: [
      ["DAO decisions", "The WEN DAO votes are public and occasionally consequential. Read them before assuming the token is purely decorative."],
      ["Airdrop wallets", "A January 2024 airdrop built a very wide, very cheap base. The holder rows above show the selling pressure that comes with that."],
      ["Liquidity", "WEN's deepest pool is modest. The panel prints it, and the ratio to market cap."],
      ["Jupiter's ecosystem", "WEN trades with Jupiter's fortunes more than with the cat or dog sectors."]
    ],
    riskNote: "WEN's risk is a huge free-float holder base and a narrative that is mostly a word. RugCheck's report above shows a plain token; the overhang is the airdrop cohort, and the upside case is the DAO's willingness to do something with its treasury.",
    q3: ["What is WEN?", "A community token Jupiter airdropped in January 2024 to its users, built around the idea of a poem fractionalised into a trillion pieces. It is not a claim on Jupiter the exchange, and it does not pay a fee; it is a community asset with a DAO attached."]
  },
  {
    slug: "pyth", sym: "PYTH", name: "Pyth Network", mint: "HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3", cat: "defi",
    blurb: "PYTH is an oracle network with real data customers — the closest thing here to a cash-flow asset.",
    lede: "PYTH is the token of Pyth Network, an oracle that publishes price feeds signed by exchanges, market makers and trading firms rather than by anonymous node operators. This page reads PYTH's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Oracles are infrastructure: they answer the question 'what is this worth right now' for lending markets, perps and stablecoins. Pyth's twist is that its data comes from first-party publishers with an incentive to be accurate, which won it a large share of Solana's DeFi integrations and a growing list of chains beyond it.",
      "The token has a governance and staking role, and the network's revenue comes from data fees that are small relative to the token's market value — a gap every oracle token has had to live with. Judge it as infrastructure with a long growth runway, not as a yield instrument."
    ],
    watch: [
      ["Integrations", "New protocols and new chains using Pyth feeds are the top line. Count them, not announcements."],
      ["Unlock schedule", "PYTH has a large scheduled unlock calendar. Supply arriving on a fixed date is a known, priceable event."],
      ["Competition", "Chainlink and newer oracle designs compete for the same integrations. Market share is the number that matters."],
      ["Depth", "The deepest pool in the panel is large enough for real size — but check it against what you plan to trade."]
    ],
    riskNote: "PYTH's risk is dilution and valuation: a large unlocked float, a token price that assumes years of growth in data fees, and a competitive market for the integrations that produce those fees. RugCheck's report above shows a plain token; the risk here is ordinary equity-style risk, not contract risk.",
    q3: ["How does Pyth work?", "Publishers — exchanges, market makers and trading firms — sign price updates, and the network aggregates them into feeds that smart contracts read. The token secures and governs that process. It is not a yield product: holding PYTH gives you governance and exposure to Pyth's adoption, not a share of fees."]
  },
  {
    slug: "jto", sym: "JTO", name: "JITO", mint: "jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mCL", cat: "defi",
    blurb: "JTO is the governance token of the MEV and liquid-staking stack behind JitoSOL.",
    lede: "JTO is the governance token of Jito, the Solana infrastructure that turns block-space auctions into validator tips and runs one of the chain's largest liquid staking tokens. This page reads JTO's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Jito's two products reinforce each other: a block engine that lets searchers bid for priority, and JitoSOL, a staked SOL token that passes some of the tip revenue back to stakers. Together they made Jito one of the most profitable pieces of Solana infrastructure, and JTO the token that governs it.",
      "The token's value is tied to that business only through governance and any fee switches the DAO chooses. Meanwhile the real product — JitoSOL — competes on yield with every other liquid staking token, and its market share is the metric to watch."
    ],
    watch: [
      ["JitoSOL share", "Liquid staking is a share game. Rising share means the product is winning; falling share eventually reaches the token."],
      ["Tip revenue", "The block engine's tip flow tracks on-chain activity. It is the closest thing Jito has to an income statement."],
      ["Governance decisions", "Any proposal that touches fees or the treasury is a real repricing event, not a formality."],
      ["Unlocks", "JTO has a scheduled distribution calendar. Know the dates before you size a position."]
    ],
    riskNote: "JTO's risk is that the token's claim on a very profitable business is indirect. Governance rights and a possible fee switch are not the same as cash flow, and the market can reprice that difference quickly. RugCheck's report above covers the contract; the analysis that matters is about market share and unlocks.",
    q3: ["What is Jito?", "Solana infrastructure: a block engine that auctions priority to searchers, and JitoSOL, a liquid staking token that shares some of that revenue with stakers. JTO governs the setup. The token is not JitoSOL, and holding JTO does not give you staked SOL."]
  },
  {
    slug: "tnsr", sym: "TNSR", name: "Tensor", mint: "TNSRxcUxoT9xBG3de7PiJyTDYu7kskLqcpddxnEJAS6", cat: "defi",
    blurb: "TNSR is the NFT marketplace token: real volume, a brutal cycle and a long unlock tail.",
    lede: "TNSR is the token of Tensor, the NFT marketplace and aggregator that became Solana's largest by trading volume and then had to survive the collapse of the NFT market. This page reads TNSR's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Tensor won share from Magic Eden with a trader-first interface, fast aggregation and a points programme that paid active users. At its peak the marketplace handled most of Solana's NFT volume, which made its token one of the few with an actual usage story behind it.",
      "NFT volume, however, fell by an order of magnitude across the industry, and TNSR now trades on a much smaller base and on what the team does next — a shift toward token trading, a fee switch, or something else entirely. The contract is not the question here; the cycle is."
    ],
    watch: [
      ["Marketplace volume", "Tensor's fee base is NFT trading. Track the volume, not the token price, to see whether the business is alive."],
      ["Fee switch talk", "Without a mechanism that sends revenue to the token, TNSR is governance only. Any change to that is the main upside catalyst."],
      ["Unlock calendar", "A large share of TNSR is on a long vesting schedule. Supply arriving is a known headwind."],
      ["Liquidity", "The deepest pool in the panel is small relative to the market cap. Size accordingly."]
    ],
    riskNote: "TNSR's risk is a shrinking market and a long unlock tail. RugCheck's score above is high, and its report says why: a live mint authority, a top-10 holder base with a large share of supply, a single-holder warning and mutable metadata. Read the flags rather than the number alone.",
    q3: ["What is Tensor?", "A Solana NFT marketplace and aggregator that became the chain's largest by volume. The token governs it and, so far, does not receive its fees. Its fortunes are tied to NFT trading, a market that has been in a long contraction."]
  },
  {
    slug: "orca", sym: "ORCA", name: "Orca", mint: "orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE", cat: "defi",
    blurb: "ORCA is one of Solana's oldest DEX tokens: a real fee business behind a governance claim.",
    lede: "ORCA is the token of Orca, one of Solana's oldest decentralised exchanges and the venue where a large share of ordinary retail swaps happen. This page reads ORCA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Orca's reputation is usability: a clean interface, concentrated liquidity pools that other venues later copied in spirit, and a long record without a major exploit. It is the exchange people recommend to someone who has just installed a wallet, which is a durable kind of moat.",
      "The token's claim on that business is governance plus a share of fees through the DAO's decisions. Orca has competed through several cycles — the aggregator era, the memecoin boom, the concentrated-liquidity wars — and its pool depth is a public measure of how much liquidity providers still trust it."
    ],
    watch: [
      ["Fee and TVL share", "Orca's slice of Solana DEX volume is the number that drives everything else. It moves with memecoin activity."],
      ["DAO fee decisions", "ORCA holders vote on how fees are used. A switch toward holders is the main value catalyst."],
      ["Emissions", "Liquidity mining is a cost. Watch whether incentives buy sticky depth or rent it."],
      ["Pool depth on ORCA itself", "The panel reads the deepest pool for this mint. On a mid-cap token, the depth is the exit."]
    ],
    riskNote: "ORCA's risk is competitive and structural: exchange tokens live on volume share, and Solana's DEX market is crowded. RugCheck's score above is elevated, and it is specific about why: a live mint authority and high holder concentration. Read the flags rather than the headline number.",
    q3: ["What is Orca?", "A decentralised exchange on Solana built around concentrated-liquidity pools, live since 2021 and known for a simple interface. ORCA governs it and takes part in fee decisions. It is not a staking receipt and it is not a claim on the exchange's revenue unless the DAO says so."]
  },
  {
    slug: "drift", sym: "DRIFT", name: "Drift", mint: "DriFtupJYLTosbwoN8koMbEYSx54aFAVLddWsbksjwg7", cat: "defi",
    blurb: "DRIFT is a perps exchange token: open interest is the business, and a thin book is the warning.",
    lede: "DRIFT is the token of Drift Protocol, a perpetual futures exchange on Solana built around cross-margin: one account, many positions, collateral shared. This page reads DRIFT's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Perps are the highest-volume corner of crypto trading, and Drift's design lets a trader run several positions against a single collateral pool, which is capital-efficient and riskier at the same time. The protocol has been one of Solana's larger perp venues and has survived the usual tests of liquidations during fast moves.",
      "The token's value rests on fees, governance and the exchange's growth against competitors. Note the pool depth printed above: DRIFT trades in a thin spot market relative to its market cap, which means spot price moves can be large and not always meaningful."
    ],
    watch: [
      ["Open interest", "Perp volume and open interest are the business. Falling OI with a rising token price is a divergence worth respecting."],
      ["Insurance fund", "A perps venue lives on its risk engine. Watch the fund and any bad-debt events."],
      ["Competition", "Jupiter, Hyperliquid and others compete for the same traders. Share is the metric."],
      ["Spot depth", "The panel reads a thin pool. If you need to exit size, the chart is not the market."]
    ],
    riskNote: "DRIFT's risk is twofold: a competitive perps market and a spot book thin enough that the token price can gap on small flow. RugCheck's report above is about the token contract; the protocol risk — liquidations, bad debt, oracle behaviour — lives in the exchange itself and deserves its own read.",
    q3: ["What is Drift?", "A perpetual futures exchange on Solana that lets one account hold several positions against shared collateral. DRIFT governs it and takes part in fee decisions. Trading perps on Drift is a different activity from holding the token, with different risks."]
  },
  {
    slug: "kmno", sym: "KMNO", name: "Kamino", mint: "KMNo3nJsBXfcpJTVhZcXLW7RmTwTt4GVFE7suUBo9sS", cat: "defi",
    blurb: "KMNO is Kamino's governance token: lending and vaults with real TVL and a points-fed supply.",
    lede: "KMNO is the token of Kamino, the Solana protocol that runs lending markets and automated liquidity vaults, and that became one of the chain's largest deposit venues during the points era. This page reads KMNO's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Kamino's products are practical: borrow and lend against collateral, or deposit into a vault that manages a concentrated-liquidity position for you. The vaults made it a default home for liquidity providers who did not want to rebalance ranges by hand, and the lending markets made it a default place to lever up.",
      "The token governs the protocol and captures emissions, but the business is measured in TVL and fees. Kamino's growth came partly from incentive programmes, so the question that matters now is how much of that TVL stays when the incentives are smaller."
    ],
    watch: [
      ["TVL durability", "Deposits that stay after incentives fall are the real business. Track TVL through quiet months."],
      ["Lending utilisation", "Utilisation drives borrow rates and protocol fees. Very high utilisation is a liquidity risk for depositors."],
      ["Unlocks", "KMNO has a distribution schedule. Know what is coming before you size."],
      ["Liquidity", "The deepest pool in the panel is real but not unlimited. Check it."]
    ],
    riskNote: "KMNO's risk is incentive-driven TVL: a large part of the protocol's deposits arrived because of points and emissions, and those depositors are mercenary by design. RugCheck's report above covers the token; the protocol risk — liquidation cascades in a fast market — is a separate question.",
    q3: ["What is Kamino?", "A Solana lending protocol and vault platform: borrow and lend assets, or deposit into automated liquidity vaults that manage concentrated positions. KMNO governs it. Depositing into Kamino is a different risk from holding KMNO, and the two should not be conflated."]
  },
  {
    slug: "render", sym: "RENDER", name: "Render Network", mint: "rndrizKT3MK1iimdxRdWabcF7Zg7AR5T4nud4EkHBof", cat: "defi",
    blurb: "RENDER is a GPU network that moved chains: real usage, a burn-and-mint supply and a migration story.",
    lede: "RENDER is Render Network's token on Solana — the SPL version of a token that spent years as RNDR on Ethereum before the network migrated. It pays for GPU rendering and AI compute on a decentralised network of providers. This page reads RENDER's live price, tape, pool depth and RugCheck flags.",
    about: [
      "Render connects people who need GPU work — rendering frames, training or running models — with people who own idle cards. Jobs are priced in the token and providers are paid in it, which gives the network a usage loop that most tokens lack. The migration to Solana in 2024 moved the asset to a faster chain and a cheaper fee market.",
      "The supply model is burn-and-mint equilibrium: work burns tokens, providers earn newly minted ones, and the balance is meant to keep the network supplied without inflation running away. In practice the token trades on demand for AI compute, which has been a strong narrative and a volatile one."
    ],
    watch: [
      ["Network usage", "Frames rendered and jobs completed are the real metric. A rising token price with falling usage is a warning."],
      ["Provider supply", "More GPUs joining means the network is attractive to suppliers; if payments fall, they leave."],
      ["Burn and mint", "Track whether burns outpace emissions. That is the network's own supply policy doing its job."],
      ["Depth", "The deepest pool is sizeable, but RENDER's spot book can be thinner than its market cap suggests. Check the panel."]
    ],
    riskNote: "RENDER's risk is demand for decentralised GPU compute against a very large capitalisation and centralised cloud competitors. RugCheck's score above is high, and its report is specific: mint and freeze authorities are both still enabled on this mint. For a migrated token that may be operational rather than malicious, but it is a fact to weigh, not a footnote.",
    q3: ["Is RENDER on Solana the same token as RNDR?", "Yes and no. RNDR was the original token on Ethereum; the project migrated to Solana and renamed the ticker RENDER, with a conversion for holders. If you are looking at an old RNDR balance on Ethereum, it is a different asset on a different chain from the mint this page reads."]
  },
  {
    slug: "hnt", sym: "HNT", name: "Helium", mint: "hntyVP6YFm1Hg25TN9WGLqM12b8TQmcknKrdu1oxWux", cat: "defi",
    blurb: "HNT is a physical network on a new chain: hotspots, data credits and a migration that changed the model.",
    lede: "HNT is Helium's token, and Helium is the migration story of the last cycle: a network that ran its own chain for years moved to Solana in 2023, taking its hotspots, sub-tokens and economics with it. This page reads HNT's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Helium pays people to run hotspots that provide wireless coverage — LoRaWAN first, then a 5G effort — and burns data credits when devices use the network. It is one of the few DePIN projects with hardware in the field and paying customers, even if the customer base has been smaller than the hotspot count implies.",
      "Moving to Solana simplified the plumbing and made the tokens easier to trade, but it did not change the underlying tension: the network mints tokens to reward coverage, and coverage that nobody uses is a cost without revenue."
    ],
    watch: [
      ["Data credits burned", "Burned credits are real usage. That number is the honest measure of whether the network has customers."],
      ["Hotspot count", "More hotspots mean more coverage and more emissions. Falling counts mean operators are leaving."],
      ["Sub-tokens", "IOT and MOBILE carry their own economics. HNT's price depends partly on how those sub-networks perform."],
      ["Depth", "The deepest pool in the panel is modest for a token this size. Check it against your order."]
    ],
    riskNote: "HNT's risk is an emissions model that pays for coverage regardless of demand: the network can grow while its revenue stays small. RugCheck's score above is elevated, and it lists a live mint authority — the mechanism the network uses to mint emissions. That makes it a design feature and still a supply fact; the fundamental question is whether data credits burned ever catch up with tokens minted.",
    q3: ["Why is HNT on Solana?", "Helium moved its layer 1 to Solana in 2023, migrating the HNT, IOT and MOBILE tokens and the hotspot economics with it. The move cut the cost of running the network's own chain and made the tokens easier to trade. It did not change how the network earns — that still depends on devices using the coverage."]
  },
  {
    slug: "grass", sym: "GRASS", name: "Grass", mint: "Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs", cat: "defi",
    blurb: "GRASS turns home bandwidth into AI training data — a DePIN with a real demand side, and a big airdrop behind it.",
    lede: "GRASS is the token of Grass, a DePIN network that turns residential bandwidth into a pipeline for public web data that AI companies pay to use. It launched in October 2024 with one of the largest airdrops of that season. This page reads GRASS's live price, tape, pool depth and RugCheck flags.",
    about: [
      "The mechanism is simple to explain and hard to do: install a node, let it route requests through your connection, and get paid when the data collected is bought. That makes Grass unusual among DePIN projects — the demand side is AI labs that need training data, not other crypto users.",
      "The airdrop made the token famous and distributed it widely, which is both a strength (a large, engaged base of node operators) and a headwind (a lot of recipients with a zero cost basis). The supply calendar and the network's actual data sales are the two things to follow."
    ],
    watch: [
      ["Nodes online", "The network's capacity is its product. A falling node count means the economics stopped working for operators."],
      ["Data demand", "Sales to AI buyers are the revenue that justifies the network. Watch for disclosed customers, not promises."],
      ["Airdrop and unlocks", "A widely distributed token with scheduled releases has a known supply headwind. Check the calendar."],
      ["Depth", "Pool depth in the panel is real but thin relative to market cap. Size accordingly."]
    ],
    riskNote: "GRASS's risk is the gap between an enormous network of nodes and a much smaller base of paying data buyers. RugCheck's score above is elevated, with a live mint authority and high holder concentration on its list; the real uncertainty is whether AI data demand keeps growing fast enough to pay for the supply.",
    q3: ["What is Grass?", "A DePIN network that routes web requests through residential connections to collect public data, which it sells to AI companies, paying node operators in tokens. It is not a VPN and it does not give buyers your traffic; it is a data pipeline with a bandwidth layer."]
  },
  {
    slug: "nosana", sym: "NOS", name: "Nosana", mint: "nosXBVoaCTtYdLvKY6Csb4AC8JCdQKKAaWYtx2ZMoo7", cat: "defi",
    blurb: "NOS is decentralised GPU compute for AI inference: small supply, small book, real workload.",
    lede: "NOS is Nosana's token — a network that rents out GPUs for AI inference, aimed at developers who need compute without a cloud contract. This page reads NOS's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Nosana's pitch is the long tail of GPU demand: small jobs, short runs, and price-sensitive developers who do not want to negotiate with a hyperscaler. Providers stake the token to offer hardware and get paid for jobs, which ties the asset to a real service rather than only to governance.",
      "The market it competes in is brutal — centralised clouds, other DePIN GPU networks and a constant supply of new capacity. Nosana's advantage is cost and simplicity; its risk is that the customers are small and the capacity is rented by the hour."
    ],
    watch: [
      ["Jobs completed", "The number of jobs run is the only proof the network is used. Watch it against the price."],
      ["Provider economics", "If providers cannot cover their electricity and hardware, they leave and the network shrinks."],
      ["Staking ratio", "A high staked share reduces float and signals provider confidence; it also means less liquidity."],
      ["Depth", "The panel reads a modest pool. Check it before you trade size."]
    ],
    riskNote: "NOS's risk is a small network in a capital-intensive market: GPU supply is expensive to keep online and easy for competitors to undercut. RugCheck's report above covers the contract and shows no authority hazard; the question is commercial, not technical.",
    q3: ["What is Nosana?", "A decentralised compute network that rents out GPUs for AI inference, with providers staking the token to offer hardware. It targets small, price-sensitive jobs rather than hyperscale training, which makes its demand more variable than a cloud contract."]
  },
  {
    slug: "vine", sym: "VINE", name: "Vine Coin", mint: "6AJcP7wuLwmRYLBNbi825wgguaPsWzPBEHcHndpRpump", cat: "meme",
    blurb: "VINE is a co-founder's token for a dead app: nostalgia, an official claim and a fast chart.",
    lede: "VINE launched in January 2025 from Rus Yusupov, one of Vine's co-founders, as the short-video app's possible revival was being discussed publicly. This page reads VINE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Vine the app was shut down years ago, but its six-second format shaped a generation of internet humour, and the nostalgia is genuine. When its co-founder put a token against that nostalgia, the market treated it as a bet on the app coming back — and, for a few days, as one of the fastest memecoins of the season.",
      "What exists is a token and a founder who has said the proceeds would support the brand. There is no app, no timeline and no revenue. That makes VINE a pure sentiment asset whose price depends on news about a revival that may never happen."
    ],
    watch: [
      ["Revival news", "Every credible update about a Vine successor is a catalyst. Silence drains the meme."],
      ["The founder's wallet", "What Yusupov does with the token allocation is public. Selling into strength is the obvious risk."],
      ["Holder concentration", "A January 2025 viral launch, and the top-holder rows above show the shape of it."],
      ["Depth", "The pool is deep enough for a meme, which also means large players can move in and out."]
    ],
    riskNote: "VINE's risk is nostalgia without a product. RugCheck's report above shows a plain pump.fun-graduate contract; the exposure is a narrative that depends on an app that does not exist and on the founder's continued goodwill.",
    q3: ["Is VINE official Vine?", "It was launched by Vine co-founder Rus Yusupov, which makes it founder-linked rather than an anonymous clone — but it is not issued by the archived company and it gives holders no rights to the app's brand or content. Other tokens use the Vine name, so the mint matters."]
  },
  {
    slug: "melania", sym: "MELANIA", name: "Melania Meme", mint: "FUAfBo2jgks6gB4Z4LfZkqSZgzNucisEHqnNebaRxM1P", cat: "meme",
    blurb: "MELANIA is an official political memecoin: insider allocation and unlock dates dominate the chart.",
    lede: "MELANIA is the memecoin launched by Melania Trump's team in January 2025, days before the TRUMP token and with an allocation structure that made headlines of its own. This page reads MELANIA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The launch was official, promoted from the principal's own account, and it landed in the middle of a political news cycle that was already repricing every related token. Its distribution reserved a large share for the team and the project, with vesting that the market has been able to count down ever since.",
      "That structure is the story. A token whose supply is concentrated in a small group and released on a schedule is, functionally, a bet on whether new demand arrives faster than the schedule. The political brand brings attention; the allocation decides the price."
    ],
    watch: [
      ["Unlock schedule", "The team allocation is large and dated. Unlock days are the clearest risk events on this chart."],
      ["Headline flow", "Political news moves it in both directions. It is one of the few tokens that trades on non-crypto events."],
      ["Liquidity depth", "The panel reads a deep pool by memecoin standards. Check it anyway: this is a token where size arrives and leaves quickly."],
      ["Holder distribution", "The top-holder rows above show how much sits with insiders versus the public."]
    ],
    riskNote: "MELANIA's risk is supply and attention: a large insider allocation on a vesting schedule, and a narrative that depends on political relevance. RugCheck's report above covers the contract; the dilution is not a contract bug, it is the design.",
    q3: ["Is MELANIA an official token?", "It was launched and promoted by Melania Trump's team, which is why it is described as official. That makes it a legal and reputational question as much as a market one: official does not mean safe, and the allocation and unlock terms matter more than the endorsement."]
  }
];

const CATS = [
  ["meme", "Meme and community"],
  ["ai", "AI agents"],
  ["defi", "DeFi and infrastructure"]
];

module.exports = { ORIGINAL, ADDED, CATS };
