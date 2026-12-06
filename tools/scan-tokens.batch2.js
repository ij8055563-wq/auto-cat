/* AutoCat — second batch: 29 more Solana tokens for the /scan/ cluster.
   Same verification rule as scan-tokens.data.js: every mint below was read back
   from DexScreener /latest/dex/tokens/<mint> and RugCheck /v1/tokens/<mint>/report
   on 2026-12-07, and each one returned a Solana pair and a report with holders. */
"use strict";

const ADDED2 = [
  {
    slug: "pump", sym: "PUMP", name: "Pump", mint: "pumpCmXqMfrsAkQ5r49WcJnRayYRqmXz6ae8H7H9Dfn", cat: "defi",
    blurb: "PUMP is the launchpad's own token: the fee engine behind most Solana memecoins, priced by the same cycle.",
    lede: "PUMP is the token of pump.fun, the launchpad that made issuing a Solana memecoin a two-click affair and, for a while, most of the chain's retail volume. This page reads PUMP's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "pump.fun turned token creation into a bonding curve with a fixed price ladder and an automatic graduation to a real pool. Thousands of coins a day, a small fee on every trade, and a public leaderboard of what graduated — the model was so effective that it reshaped how memecoins launch on Solana and spawned imitators on every chain.",
      "The token is a claim on that fee engine, sold to the public in a large sale rather than airdropped to users. That makes PUMP unusual in this cluster: it has an actual revenue stream behind it, and it trades on the volume of the launchpad business rather than on a character or a joke."
    ],
    watch: [
      ["Daily launches and graduations", "The launchpad's revenue is a function of trading volume on new coins. Both numbers are public and both trend together."],
      ["Share of new launches", "Competing launchpads take volume. Watch pump.fun's slice of new-coin trading, not just its own chart."],
      ["Token buybacks and burns", "Any programme that uses platform fees to buy or burn PUMP is the main link between the business and the price."],
      ["Depth", "The panel reads the deepest pool, which is large by Solana standards. Check it anyway."]
    ],
    riskNote: "PUMP's risk is cyclical: the launchpad business rises and falls with memecoin speculation, and the token carries that beta times two. RugCheck's report above shows a plain token with no authority hazard; the question is whether the fee engine keeps running when the memecoin cycle cools.",
    q3: ["What is the PUMP token?", "The token of pump.fun, the Solana launchpad where most memecoins are created. It was sold to the public rather than airdropped, and it is meant to capture value from the platform's trading fees through buybacks or burns. It is not a share of the company, and it is not a claim on any specific coin launched there."]
  },
  {
    slug: "w", sym: "W", name: "Wormhole", mint: "85VBFQZC9TZkfaptBWjvUw7YbZjy52A6mjtPGjstQAmQ", cat: "defi",
    blurb: "W is the interoperability token: a bridge network's governance asset, priced on volume across chains.",
    lede: "W is the Wormhole token — the governance asset of a messaging and bridging network that moves assets and data between Solana, Ethereum and a dozen other chains. This page reads W's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Wormhole is infrastructure: its contracts attest to what happened on one chain so that another can act on it. Wrapped assets on Solana — WETH, WBTC, and the bridged versions of tokens that live elsewhere — exist because of messaging layers like this one, and a large share of cross-chain flow touches it.",
      "The token governs the network and pays its guardians, but the economics are contested: bridges charge small fees, competition is intense, and the value of a governance token over a commodity service is an open question. W trades as a proxy for cross-chain activity more than as a cash-flow asset."
    ],
    watch: [
      ["Cross-chain volume", "Message and transfer volume is the network's utilisation. It moves with the market, and so does W."],
      ["Security record", "Bridges are targets. Any exploit headline reprices the entire category, this token included."],
      ["Unlocks", "W has a large scheduled distribution. Know the dates before sizing a position."],
      ["Depth", "The deepest Solana pool in the panel is modest for a token this size; most liquidity sits on other chains."]
    ],
    riskNote: "W's risk is category risk: bridge tokens trade on the sector's security reputation and on volume that follows the market. RugCheck's report above covers the Solana mint; the larger exposure is that a bridge is a single point of failure for every asset it carries.",
    q3: ["What is W used for?", "Governance and staking in the Wormhole network, which passes messages and assets between chains. It is not the bridged asset itself: when you hold WETH on Solana you hold a wrapped token, not W. The two are often confused in search results."]
  },
  {
    slug: "billy", sym: "BILLY", name: "BILLY", mint: "3B5wuUrMEi5yATD7on46hKfej3pfmd7t1RKgrsN3pump", cat: "meme",
    blurb: "BILLY is the dog next door: a June 2024 meme with no lore to explain and a long, thin book.",
    lede: "BILLY is the dog — the ordinary one, the one that looks like it belongs to your neighbour. It launched on pump.fun in June 2024 and became one of the friendlier memes of that season. This page reads BILLY's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "There is no story to learn. The image is a dog, the name is a dog's name, and the appeal is that nothing about it is trying to be clever. In a market where every launch has a lore document, a meme that needs no explanation can travel further than one that does.",
      "That is the whole asset. No treasury, no product, no founder to follow. The holder base arrived through timelines and group chats and stayed because the dog is funny, which is a real reason and also the only one."
    ],
    watch: [
      ["Holder count", "A wide base on a small cap means the token is being passed around rather than accumulated. Both are information."],
      ["Pool depth", "The book is thin. The panel prints it; size a position against it, not against the chart."],
      ["Meme reuse", "When the image shows up in new formats, the token gets a bid. When it stops, the bid stops."],
      ["Sector rotation", "BILLY follows the dog sector. It is a follower with a small cap, which makes its moves sharp."]
    ],
    riskNote: "BILLY's risk is a thin book and a joke with no expansion plan. RugCheck's report above shows a plain pump.fun-graduate contract with no authority hazard; the fragility is that a small-cap meme can lose half its depth in a day without anyone doing anything wrong.",
    q3: ["Is BILLY the same as the other Billy tokens?", "No. Several tokens use the name, including ones created later and on other chains. This page reads the June 2024 Solana mint 3B5wuUrMEi5yATD7on46hKfej3pfmd7t1RKgrsN3pump — check any address you are given against this one."]
  },
  {
    slug: "retardio", sym: "RETARDIO", name: "RETARDIO", mint: "6ogzHhzdrQr9Pgv6hZ2MNze7UrzBMAFyBBWUYp1Fhitx", cat: "meme",
    blurb: "RETARDIO is February 2024 Solana culture in a ticker: self-deprecating, long-lived and thin.",
    lede: "RETARDIO is one of the older Solana memes still trading — a February 2024 token built on the chain's own self-deprecating humour rather than on an animal. This page reads RETARDIO's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The name is the joke, and the joke is about the people buying it. That kind of self-awareness found an audience on Solana in early 2024, before the launchpad era made every token a template, and the community that formed around it has outlasted most of its contemporaries.",
      "There is nothing else: no treasury, no roadmap, no product. It is a cultural token with a long record, which in this market is a kind of track record — and a small market cap, which is a kind of warning."
    ],
    watch: [
      ["Community activity", "The brand lives on posts and callbacks. A quiet timeline is the first sign of a fade."],
      ["Holder stability", "An old token with a stable base is a community; a shrinking one is an exit in slow motion."],
      ["Pool depth", "The panel prints the depth. It is small, and so should your position be."],
      ["Nostalgia cycles", "Old Solana memes get periodic revivals when the sector runs. Those are exits as often as entries."]
    ],
    riskNote: "RETARDIO's risk is liquidity and age: a small pool, a long holder tail and no catalyst except nostalgia. RugCheck's report above shows a plain token; nothing about the contract is dangerous, but nothing about the market is deep either.",
    q3: ["Why is it called RETARDIO?", "The name is self-deprecating internet slang, aimed at the people trading memecoins rather than at any group. It is the sort of joke that ages badly for some audiences and that also made the token recognisable, which is the entire marketing strategy."]
  },
  {
    slug: "mumu", sym: "MUMU", name: "Mumu the Bull", mint: "5LafQUrVco6o7KMz42eqVEJ9LW31StPyGjeeu5sKoMtA", cat: "meme",
    blurb: "MUMU is the bull: a March 2024 meme whose whole job is to be optimistic in public.",
    lede: "MUMU is Mumu the Bull, a Solana meme from March 2024 built around a cartoon bull and the simplest possible message: up. This page reads MUMU's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Bull-market mascots have a structural advantage over other memes: their thesis is the market itself, so every green candle is marketing. MUMU leaned into that, with art that works as a profile picture and a name that fits in a caption.",
      "As an asset it is purely sentiment. The token has no treasury, no revenue and no team to disappoint, and its holder base is a mix of long-term collectors of the joke and traders rotating through the sector."
    ],
    watch: [
      ["Market beta", "MUMU is a leveraged expression of the memecoin mood. If the sector turns, the bull gets quiet fast."],
      ["Holder count", "A stable base means people are keeping the joke alive; a falling one means they are keeping the proceeds."],
      ["Pool depth", "Small pool, small cap. The panel prints both."],
      ["Mascot reuse", "New art and formats keep a mascot alive. Watch the community's output, not the team's."]
    ],
    riskNote: "MUMU's risk is that its thesis is the chart. A token whose reason to exist is optimism has nothing to fall back on when the market stops going up. RugCheck's report above shows a plain contract; the cycle is the risk.",
    q3: ["What is Mumu the Bull?", "A cartoon bull used as a memecoin mascot on Solana since March 2024. It is not connected to any exchange, fund or market-maker — the bull is the brand, and the brand is the bull."]
  },
  {
    slug: "aura", sym: "AURA", name: "aura", mint: "DtR4D9FtVoTX2569gaL837ZgrB6wNjj6tkmnX9Rdk9B2", cat: "meme",
    blurb: "AURA is the aura-points meme: a slang token with a mid-cap book and a short half-life.",
    lede: "AURA is the token named after the internet's 'aura points' — the joke that a person's coolness can be scored and lost in public. It has traded on Solana since May 2024. This page reads AURA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The meme is a scoring system applied to everyone: someone gains aura by doing something cool and loses it by doing something embarrassing. It is a flexible joke, which is why it kept resurfacing in new formats across social platforms.",
      "The token attaches a price to that slang. There is no product, no treasury and no team commitment beyond the community's own output, and the market cap reflects how long people think the phrase will stay funny."
    ],
    watch: [
      ["Slang durability", "Aura as a word is still in use, and that is the token's only fundamental. If the phrase dates, the bid does too."],
      ["Holder count", "A mid-cap meme with a wide base is harder to move and slower to die. Both matter."],
      ["Depth", "The panel reads a real pool by meme standards. Check it against your size."],
      ["Sector mood", "AURA trades with the meme basket and rarely leads it."]
    ],
    riskNote: "AURA's risk is narrative decay: slang has a half-life, and a token whose entire value is a phrase is exposed to that half-life. RugCheck's report above shows a plain contract with no authority hazard; the fragility is cultural, not technical.",
    q3: ["What are aura points?", "A running internet joke: you earn 'aura' by doing something impressive and lose it by doing something embarrassing, scored by onlookers. The token is an unofficial meme built on the phrase, not a points system with any redemption behind it."]
  },
  {
    slug: "mother", sym: "MOTHER", name: "MOTHER IGGY", mint: "3S8qX1MsMqRbiwKg2cQyx7nis1oHMgaCuc9c4VfvVdPN", cat: "meme",
    blurb: "MOTHER is a celebrity token with a real face behind it and a very small float.",
    lede: "MOTHER is the token launched around Iggy Azalea in 2024, part of a wave of celebrity memecoins that turned public figures into tickers. This page reads MOTHER's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Unlike most celebrity coins, this one had the artist publicly involved — promoting it, appearing with it and treating it as a project rather than a licensing deal. That gave it a face and an audience that most tokens in this cluster cannot buy.",
      "The market, however, treated celebrity tokens as a category and then moved on from the category. MOTHER now trades on a small market cap, with the artist's continued attention as its main asset and her absence as its main risk."
    ],
    watch: [
      ["The artist's involvement", "Every public mention is a catalyst; silence is the default. Follow the person, not the chart."],
      ["Holder concentration", "A launch around a public figure attracts large early positions. The top-holder rows above show how large."],
      ["Pool depth", "Small pool. The panel prints it, and the ratio to market cap."],
      ["Celebrity sector beta", "These tokens rise and fall together on news cycles that have nothing to do with crypto."]
    ],
    riskNote: "MOTHER's risk is dependency on one person's attention and a category that has lost its bid. RugCheck's report above covers the contract, which is plain; the exposure is that a token needs a face to keep showing up.",
    q3: ["Is MOTHER an official Iggy Azalea token?", "It was launched with the artist's public involvement, which is more than most celebrity memes can say. That is not the same as a licensed product: it gives holders no rights to her music, her brand or her income."]
  },
  {
    slug: "daddy", sym: "DADDY", name: "DADDY TATE", mint: "4Cnk9EPnW5ixfLZatCPJjDB1PUtcRpVVgTQukm9epump", cat: "meme",
    blurb: "DADDY is a provocative celebrity meme: attention by controversy, priced like it.",
    lede: "DADDY is the token launched around Andrew Tate in June 2024, in the same celebrity-memecoin window that produced MOTHER. This page reads DADDY's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The launch leaned on the same persona that built an audience elsewhere: provocative, unapologetic, engineered for argument. It worked as marketing. Within days DADDY had a market cap and a community, and it has kept trading through the category's long decline.",
      "As an asset it is attention with a controversial face. That brings a specific risk set: platform decisions, legal news and shifting public opinion can move it as much as any crypto event, and none of that is visible on-chain."
    ],
    watch: [
      ["News about the person", "Legal and platform news moves this token more than any technical indicator. It is a headline asset."],
      ["Holder base", "A controversial meme attracts concentrated conviction. The top-holder rows above show how concentrated."],
      ["Depth", "The pool is real but the market cap is small. Check the ratio in the panel."],
      ["Category decline", "Celebrity tokens as a group have lost their bid. DADDY's moves are amplified versions of that trend."]
    ],
    riskNote: "DADDY's risk is reputational and legal rather than technical: the token's value is tied to a public figure whose circumstances can change without warning. RugCheck's report above shows a plain contract; nothing on-chain can price a headline.",
    q3: ["Is DADDY connected to Andrew Tate?", "It was launched around him and promoted with his persona, which is the entire basis of its brand. It is not a licensed financial product and gives holders no claim on him, his businesses or his income."]
  },
  {
    slug: "maneki", sym: "MANEKI", name: "MANEKI", mint: "25hAyBQfoDhfWx9ay6rarbgvWGwDdNqcHsXS3jQ3mTDJ", cat: "meme",
    blurb: "MANEKI is the lucky cat: a Japanese talisman turned Solana ticker in April 2024.",
    lede: "MANEKI is named after the maneki-neko, the beckoning cat that sits in shop windows across Japan and, by extension, the internet's luck symbol. It launched on Solana in April 2024. This page reads MANEKI's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The maneki-neko is one of the few memes with a thousand-year design history: a raised paw, a coin, a phrase about fortune. That gives the token an image that needs no explaining to anyone who has walked past a restaurant in Asia, and a cultural surface broad enough to survive the launch week.",
      "Beyond the image there is nothing: no treasury, no product, no plan. MANEKI trades as a piece of iconography with a market cap, and the community's job is to keep the icon in circulation."
    ],
    watch: [
      ["Holder count", "A broad, stable base on a mid-cap meme is the health signal. A shrinking one is not."],
      ["Pool depth", "The panel reads a deeper book than most memes here — which also means larger players can enter and leave."],
      ["Cultural reuse", "Merch, art and seasonal posts keep the cat in circulation. Watch output, not promises."],
      ["Sector beta", "MANEKI moves with the cat memes and the broader basket, usually as a follower."]
    ],
    riskNote: "MANEKI's risk is that a lucky charm is not a business. RugCheck's report above shows a plain contract; the exposure is a mid-cap meme with a wide holder base and no catalyst beyond the image, which can fade slowly and then all at once.",
    q3: ["What is a maneki-neko?", "The Japanese 'beckoning cat' figurine, traditionally placed in shops to invite customers and good fortune. The token borrows the image and is unofficial — no temple, shop or brand behind the figurine is involved."]
  },
  {
    slug: "samo", sym: "SAMO", name: "Samoyedcoin", mint: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU", cat: "meme",
    blurb: "SAMO is the 2021 original: Solana's first community mascot, still trading four years later.",
    lede: "SAMO — Samoyedcoin — is Solana's original community mascot, launched in 2021 as the chain's answer to Dogecoin and still trading long after most of its generation disappeared. This page reads SAMO's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "In 2021 Solana needed a mascot and SAMO volunteered: an airdrop, a samoyed, and a campaign that treated the token as a community project rather than a company. It became a fixture of the early ecosystem, listed on exchanges and used as a test asset by builders.",
      "Four years on, the token is a legacy meme with a small market cap and a holder base that remembers the first cycle. It has no product and never claimed one, and its remaining value is the recognition of the name."
    ],
    watch: [
      ["Liquidity", "The deepest pool in the panel is thin. Legacy memes often have more recognition than depth."],
      ["Holder count", "A stable old base means the token has settled into being a collectible; a falling one means the collectible is being sold."],
      ["Exchange listings", "SAMO's remaining venues are part of its story. A delisting is a real event for a token this size."],
      ["Cycle revivals", "Old Solana names get bid when the ecosystem narrative returns. Those moves are usually short."]
    ],
    riskNote: "SAMO's risk is age and depth: a 2021 token with a small cap, thin liquidity and no catalyst. RugCheck's report above shows a plain contract with no authority hazard; nothing is wrong with it, and nothing is pulling it up either.",
    q3: ["When did SAMO launch?", "In 2021, as Solana's first community memecoin and a mascot for the ecosystem. That makes it one of the oldest tokens in this cluster — and one of the few that has traded through every cycle since without a relaunch."]
  },
  {
    slug: "fida", sym: "FIDA", name: "Bonfida", mint: "EchesyfXePKdLtoiZSL8pBe8Myagyy8ZRqsACNCFGnvp", cat: "defi",
    blurb: "FIDA is Bonfida: Solana's naming service and a trading desk, with a small spot book.",
    lede: "FIDA is the token of Bonfida, the Solana project behind the chain's naming service — the .sol domains — and a trading interface that predates most of the current DEX landscape. This page reads FIDA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Bonfida built infrastructure: SNS for human-readable addresses, an API for market data, and a spot interface used by traders before the aggregator era. The naming service in particular left a permanent mark — every .sol domain resolves through it.",
      "The token's claim on that work is governance and whatever fees the project routes. Note the pool depth in the panel: FIDA's spot market on Solana is very thin relative to its market cap, which means the printed price can move a long way on small orders."
    ],
    watch: [
      ["Naming service activity", "Registrations and renewals are Bonfida's most visible product metric. They track Solana's user growth."],
      ["Spot depth", "Extremely thin. Read the pool size before you assume the chart is a market."],
      ["Product direction", "The team has moved between products for years. Watch what actually ships, not what is announced."],
      ["Unlocks", "Check the token's distribution schedule before sizing anything."]
    ],
    riskNote: "FIDA's risk is a thin market and a product portfolio that has shifted repeatedly. RugCheck's score above is elevated, and the flags are worth reading rather than skimming; the practical risk is that the printed price is set by a very small book.",
    q3: ["What is Bonfida?", "A Solana infrastructure project best known for the .sol naming service, which maps wallet addresses to readable names. It also built trading and data products. FIDA governs it; it is not the same as holding a .sol domain."]
  },
  {
    slug: "mobile", sym: "MOBILE", name: "Helium Mobile", mint: "mb1eu7TzEc71KxDpsmsKoucSSuuoGLv1drys1oP2jh6", cat: "defi",
    blurb: "MOBILE is the Helium sub-token for 5G coverage: emissions against a subscriber base that has to grow.",
    lede: "MOBILE is the sub-token of Helium Mobile, the 5G side of the Helium network: hotspots and phones provide and use coverage, and the token pays the providers. This page reads MOBILE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Helium split its economics into sub-tokens when it moved to Solana: HNT for the root network, IOT for LoRaWAN devices, MOBILE for the cellular effort. Providers earn MOBILE for carrying traffic, and the token can be used for data credits and, under the network's rules, converted.",
      "The business question is subscribers. A network that pays for coverage it does not use is a subsidy, and MOBILE's price reflects how much of the 5G build-out has turned into paying phones on the network."
    ],
    watch: [
      ["Subscriber growth", "Helium Mobile's consumer plans are the demand side.Every paying line is a reason for the network to exist."],
      ["Hotspot economics", "If providers cannot convert earnings into something worth holding, coverage shrinks."],
      ["Depth", "MOBILE's spot book is tiny. The panel prints it; treat the chart accordingly."],
      ["Root token", "HNT's health drives the whole network's credibility, sub-tokens included."]
    ],
    riskNote: "MOBILE's risk is a small, illiquid market on a network whose revenue is still far below its coverage. RugCheck's report above covers the contract; the fundamental question is whether Helium Mobile's subscriber base grows faster than the emissions that dilute it.",
    q3: ["What is MOBILE?", "The Helium sub-token that rewards providers of 5G coverage on the Helium Mobile network. It is separate from HNT, the network's root token, and from IOT, the LoRaWAN sub-token — three tokens, one network, different jobs."]
  },
  {
    slug: "iot", sym: "IOT", name: "Helium IOT", mint: "iotEVVZLEywoTn1QdwNPddxPWszn3zFhEot3MfL9fns", cat: "defi",
    blurb: "IOT pays Helium's LoRaWAN hotspots: real devices, small fees, and one of the thinnest books here.",
    lede: "IOT is the sub-token that pays Helium's LoRaWAN hotspots — the low-power network used by sensors, trackers and meters. This page reads IOT's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "LoRaWAN is the least glamorous and most concrete part of Helium: actual devices sending small amounts of data over long distances, paying in data credits that are burned. The coverage map is real, and so are many of the devices on it.",
      "The token's problem is scale. Data credits are cheap and the number of devices is small relative to the number of hotspots, which means emissions have historically outpaced burn. IOT trades as a bet that the device economy grows."
    ],
    watch: [
      ["Data credits burned", "The honest usage metric. If it is not growing, the network is paying for coverage nobody uses."],
      ["Hotspot count", "Falling hotspots mean providers are leaving, which shrinks coverage and credibility together."],
      ["Liquidity", "IOT's spot book is one of the thinnest in this cluster. Read the depth before anything else."],
      ["Converter mechanics", "The relationship between IOT, HNT and data credits matters for supply. Read the network's current rules."]
    ],
    riskNote: "IOT's risk is scale and liquidity: a real network with small revenue and a token market thin enough that any size moves it. RugCheck's score above should be read with the flags, not instead of them; the deeper issue is that the device economy has to grow for the token to mean anything.",
    q3: ["What is Helium IOT?", "The sub-token that rewards operators of Helium's LoRaWAN hotspots — the long-range, low-power network used by sensors and trackers. It is not HNT and not MOBILE: each sub-token pays a different part of the network."]
  },
  {
    slug: "cloud", sym: "CLOUD", name: "Cloud", mint: "CLoUDKc4Ane7HeQcPpE3YHnznRxhMimJ4MyaUqyHFzAu", cat: "defi",
    blurb: "CLOUD is Sanctum's token: liquid staking for SOL, with a real product and a contested fee model.",
    lede: "CLOUD is the token of Sanctum, the protocol behind a family of liquid staking tokens on Solana and the infrastructure that lets anyone launch one. This page reads CLOUD's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Sanctum solved a specific problem: Solana had dozens of small liquid staking tokens with no liquidity, so it built a router that treats them as interchangeable and a platform that makes launching one cheap. The result is a long tail of staked SOL that can actually be traded.",
      "The token governs that infrastructure and, depending on the current design, takes part in its fees. Liquid staking is a scale business with thin margins and fierce competition from Jito and the larger validators, so market share is the number that matters."
    ],
    watch: [
      ["Staked SOL through Sanctum", "The router's volume and the stake it touches are the business. Watch the share, not the headline TVL."],
      ["Fee model", "How the protocol charges for routing decides whether the token has a claim on the business."],
      ["Competition", "Jito and native staking compete for the same SOL. Sanctum's edge is the long tail, which is also the least sticky part."],
      ["Depth", "The panel reads a modest pool. Check it against your order."]
    ],
    riskNote: "CLOUD's risk is margin: liquid staking is commoditised, and the long tail of small tokens is cheap to leave. RugCheck's score above is elevated and mostly about pool structure; the commercial question is whether Sanctum keeps its routing share.",
    q3: ["What is Sanctum?", "A Solana liquid staking protocol and router: it lets anyone launch a liquid staking token and routes swaps between them so that staked SOL stays tradeable. CLOUD governs it. Holding CLOUD is not the same as holding staked SOL."]
  },
  {
    slug: "zeus", sym: "ZEUS", name: "ZEUS", mint: "ZEUS1aR7aX8DFFJf5QjWj2ftDDdNTroMNGo8YoQm3Gq", cat: "defi",
    blurb: "ZEUS is a Bitcoin-on-Solana layer: a bridge thesis with a small book and a big narrative.",
    lede: "ZEUS is the token of Zeus Network, a project building a communication layer between Bitcoin and Solana so that BTC liquidity can be used in Solana applications. This page reads ZEUS's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The pitch is straightforward: Bitcoin holds the largest pool of capital in crypto, Solana has the fastest applications, and something has to connect them without a central custodian. Zeus builds that bridge and the tokens that represent BTC on the other side.",
      "Bridges are hard, and the value of a governance token over bridge infrastructure is the perennial question. ZEUS trades on the size of the opportunity more than on current usage, which makes it a narrative asset with real technology somewhere underneath."
    ],
    watch: [
      ["BTC bridged volume", "The amount of Bitcoin actually moving through the bridge is the only proof the thesis is working."],
      ["Security model", "Every bridge is a target. Read how custody and validation work before trusting the wrapped asset."],
      ["Depth", "ZEUS's spot book is thin. The panel prints it."],
      ["Bitcoin narrative", "When BTC dominance or ordinals chatter rises, Bitcoin-adjacent Solana tokens get bid."]
    ],
    riskNote: "ZEUS's risk is bridge risk plus narrative risk: a small market betting on a large opportunity, with a technology whose failure mode is catastrophic rather than gradual. RugCheck's report above covers only the Solana token contract.",
    q3: ["What does Zeus Network do?", "It builds a communication layer between Bitcoin and Solana, including bridged BTC that can be used in Solana applications. The token governs the network. Holding ZEUS is not holding Bitcoin, and bridged BTC carries bridge risk on top of Bitcoin's own price risk."]
  },
  {
    slug: "prcl", sym: "PRCL", name: "Parcl", mint: "4LLbsb5ReP3yEtYzmXewyGjcir5uXtKFURtaEUVC2AHs", cat: "defi",
    blurb: "PRCL is a real-estate perps market: a novel product, a thin token and an open mint authority.",
    lede: "PRCL is the token of Parcl, a Solana protocol that lets people take positions on city-level real-estate prices rather than on individual properties. This page reads PRCL's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Parcl's product is unusual: index-like exposure to the housing market of a city, settled on-chain. It needs reliable price feeds for real estate, which is a hard data problem, and it needs people who want exposure to housing without buying a building.",
      "The token governs the protocol and its pools. Note that RugCheck reports an open mint authority for this mint — that is a supply-control fact you should weigh yourself, alongside a spot book that is thin relative to the market cap."
    ],
    watch: [
      ["Mint authority", "RugCheck flags it as open on this mint. That is a real supply-control question, not a formality."],
      ["Trading volume", "Real-estate perps are a niche. Volume tells you whether the product found users."],
      ["Data quality", "City indices are only as good as their feeds. Read where the prices come from."],
      ["Spot depth", "The panel reads a small pool. Size accordingly."]
    ],
    riskNote: "PRCL carries two risks that most tokens here do not: an open mint authority on the contract, and a product that depends on real-estate data being right. RugCheck's score above reflects the first; the second is a business question no scanner can answer.",
    q3: ["What is Parcl?", "A Solana protocol for trading city-level real-estate price exposure — an index for housing, settled on-chain. PRCL governs it. It is not a property token and it does not give you ownership of any building."]
  },
  {
    slug: "sonic", sym: "SONIC", name: "Sonic SVM", mint: "SonicxvLud67EceaEzCLRnMTBqzYUUYNr93DBkBdDES", cat: "defi",
    blurb: "SONIC is a game-focused SVM chain token: a small market for a big infrastructure idea.",
    lede: "SONIC is the token of Sonic SVM, a Solana virtual machine environment built for games and consumer apps that need their own blockspace without leaving Solana's settlement. This page reads SONIC's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The design is Solana's answer to app-chains: run a dedicated SVM for a game so its transactions do not compete with a memecoin launch, then settle back to Solana for security. For games that need cheap, predictable latency, that is an attractive pitch.",
      "The token pays for blockspace and governs the network, and its value depends on games actually launching on it. The chain has had interest and a small ecosystem; the spot market for the token is very thin, which makes the chart look more dramatic than the business."
    ],
    watch: [
      ["Games on the chain", "Live games with real players are the only metric that matters. Announcements are not launches."],
      ["Blockspace demand", "Fees paid for compute show whether anyone needs a dedicated SVM."],
      ["Liquidity", "Extremely thin spot book. The panel prints the depth; the chart is not a market."],
      ["Sector beta", "Gaming and infrastructure tokens trade on narrative cycles. SONIC follows both."]
    ],
    riskNote: "SONIC's risk is adoption: a specialised chain without games is infrastructure looking for a customer, and the token's market is too thin to absorb much selling. RugCheck's score above is elevated and mostly about pool structure — read the flags.",
    q3: ["What is Sonic SVM?", "A Solana virtual machine environment designed for games and consumer applications, giving them dedicated blockspace while settling to Solana. SONIC is its token. It is not the same as the Sonic chain on other ecosystems that uses the same name."]
  },
  {
    slug: "alch", sym: "ALCH", name: "Alchemist AI", mint: "HNg5PYJmtqcmzXrv6S9zP1CDKk5BgDuyFBxbvNApump", cat: "ai",
    blurb: "ALCH sells app-building from a prompt: an agent product with a real demo and a big token beta.",
    lede: "ALCH is the token of Alchemist AI, a platform that turns a prompt into a working app — a game, a tool, a small utility — without the user writing code. It launched in November 2024. This page reads ALCH's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The product is the clearest version of the 'vibe coding' pitch: describe what you want, get something runnable, refine it in conversation. It found an audience quickly because the output is visible — an app you can open — rather than a promise about future autonomy.",
      "The token marks the platform and, depending on the current design, is used for credits and access. Whether that creates durable demand depends on how many of the apps people build are things they keep using, and on how the platform prices its compute."
    ],
    watch: [
      ["Apps built and used", "The number of apps is the vanity metric; the number still being opened is the real one."],
      ["Credit demand", "If building costs tokens, usage and token demand are linked. Read how the platform charges."],
      ["Model costs", "An app builder pays for inference. Rising model costs squeeze the margin on every credit."],
      ["Depth", "The panel reads a large pool for this cluster's standards. Check it against your size anyway."]
    ],
    riskNote: "ALCH's risk is that app-building platforms are cheap to copy and expensive to run: inference costs money, and users churn. RugCheck's score above is elevated and mostly about pool structure; the commercial question is whether the apps built on it stay in use.",
    q3: ["What is Alchemist AI?", "A platform that builds apps from natural-language prompts — games, tools and small web apps — aimed at people who want a working result without coding. ALCH is its token. The apps are the product; the token is the access and incentive layer around it."]
  },
  {
    slug: "eliza", sym: "ELIZA", name: "Eliza", mint: "5voS9evDjxF589WuEub5i4ti7FWQmZCsAsyD5ucbuRqM", cat: "ai",
    blurb: "ELIZA is a token named after the agent framework, not the framework itself — a distinction that costs money.",
    lede: "ELIZA is a Solana token named after Eliza, the open-source agent framework that powered the first wave of AI agent projects. It launched in November 2024, in the middle of that wave. This page reads ELIZA's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The name is the whole story, and that is the problem. Eliza itself is a codebase that anyone can download; the token is a separate asset launched by a community around the name. Nothing in the framework's licence gives the token a claim on it, and nothing in the framework requires the token to exist.",
      "That does not make the token dishonest — it makes it a name-bet. Holders are betting that the association with the framework is enough to keep attention, in a market where several tokens compete to be the 'official' expression of the same open-source project."
    ],
    watch: [
      ["Which Eliza", "There are several tokens with this name and one framework without a token. The mint in this page's header is the asset this panel reads."],
      ["Framework news", "Every Eliza release is a bid for every token using the name. The association is the asset."],
      ["Holder concentration", "A November 2024 launch sitting on the framework's fame. The top-holder rows above show the shape."],
      ["Depth", "Thin pool, small cap. The panel prints both."]
    ],
    riskNote: "ELIZA's risk is entirely reputational: it is a token named after someone else's open-source project, with no claim on it and no role in it. RugCheck's report above covers the contract; the question is whether the association survives the next framework release.",
    q3: ["Is ELIZA the Eliza framework's token?", "No. Eliza (elizaOS) is an open-source agent framework and does not issue a token; ELIZA here is a separate asset launched by a community around the name. If a post calls it 'official', ask which repository the claim comes from."]
  },
  {
    slug: "bully", sym: "BULLY", name: "Dolos The Bully", mint: "79yTpy8uwmAkrdgZdq6ZSBTvxKsgPrNqTLvYQBh1pump", cat: "meme",
    blurb: "BULLY is an AI-agent-adjacent meme: a character with lore, in a very small market.",
    lede: "BULLY is Dolos the Bully, a character-driven Solana token from October 2024 with a mythology and a rivalry built into its name. This page reads BULLY's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The token leans on AI-agent culture: Dolos is presented as a mascot or persona, a bully with a story, in the same window that produced GOAT and its descendants. Lore gives a meme something to talk about when the price is quiet, which is exactly what quiet prices need.",
      "The market, though, is small, and lore does not pay for liquidity. BULLY trades as a micro-cap character token; the story is the product and the pool is the exit."
    ],
    watch: [
      ["Lore output", "Art, chapters and posts from the community keep a character alive. Silence kills lore tokens quickly."],
      ["Holder count", "A micro-cap with a few thousand holders moves on single wallets. The rows above show how few."],
      ["Pool depth", "Small. Read the panel before you trade."],
      ["Byte-level copycats", "Character tokens attract clones with similar names. The mint is the identity."]
    ],
    riskNote: "BULLY's risk is micro-cap liquidity and a story that has to keep being written. RugCheck's report above shows a plain contract with no authority hazard; the exposure is that a small pool cannot absorb a change of mind.",
    q3: ["What is Dolos the Bully?", "A character-driven token from October 2024, built around a persona rather than a product — part of the wave of AI-adjacent memes that arrived after GOAT. The lore is community-written; there is no team shipping a game or a product behind it."]
  },
  {
    slug: "shoggoth", sym: "SHOGGOTH", name: "Shoggoth", mint: "H2c31USxu35MDkBrGph8pUDUnmzo2e4Rf4hnvL2Upump", cat: "meme",
    blurb: "SHOGGOTH is the AI-safety meme as a coin: an in-joke for people who read the papers.",
    lede: "SHOGGOTH is a memecoin named after the metaphor used in AI-safety circles — the shapeless model that does something useful in one frame and something incomprehensible in the next. It launched in October 2024. This page reads SHOGGOTH's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The shoggoth-with-a-smiley-face meme spread through the research community as shorthand for the gap between a model's capabilities and its alignment. Turning that into a ticker was inevitable, and it found an audience among people who had already been laughing at it.",
      "As an asset it is a niche joke with a small market. The people who get it are the people who buy it, which makes the holder base loyal and the addressable audience small at the same time."
    ],
    watch: [
      ["The niche", "This token's market is the part of crypto that reads alignment papers. That is a real but limited pool of buyers."],
      ["Holder count", "A small, stable base is the bull case; a shrinking one is the normal case for niche memes."],
      ["Depth", "Small pool. Read the panel before sizing."],
      ["Sector attention", "AI-safety discourse spikes with every model release. So does this token, briefly."]
    ],
    riskNote: "SHOGGOTH's risk is a niche audience and a thin book: a joke that lands only with a specific crowd, on a token that cannot absorb size. RugCheck's report above shows a plain contract; the limitation is demand, not design.",
    q3: ["What does shoggoth mean here?", "It is an AI-safety metaphor: a model drawn as a Lovecraftian mass wearing a friendly smiley, representing capability wrapped in alignment. The token is an unofficial meme built on the image, not a project doing alignment research."]
  },
  {
    slug: "ban", sym: "BAN", name: "Comedian", mint: "9PR7nCP9DpcUotnDPVLUBUZKu5WAYkwrCUx9wDnSpump", cat: "meme",
    blurb: "BAN is the banana taped to a wall — an art-world joke that turned into a real market.",
    lede: "BAN is the token named after Comedian, Maurizio Cattelan's banana taped to a wall, which sold for $6.2 million at auction in 2024 and became the season's most quoted art story. This page reads BAN's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The artwork is a banana and a piece of duct tape, and its point was always about what a market will pay for a gesture. Turning it into a memecoin was almost too on the nose — the joke wrote itself, and the token rode the auction coverage straight into the timeline.",
      "BAN has something most memes lack: a documented cultural event with a price attached, which makes the story easy to retell. It also has a large market cap and a wide holder base, both of which arrived quickly."
    ],
    watch: [
      ["The artwork's news", "Every museum show, auction or parody is a catalyst. The token follows the art world's coverage, oddly."],
      ["Holder distribution", "An October 2024 viral launch collected a broad base fast. The rows above show the concentration."],
      ["Depth", "The panel reads a deep pool by memecoin standards. Check it against your order."],
      ["Novelty decay", "A joke about value is funny once. The second telling has to work harder."]
    ],
    riskNote: "BAN's risk is novelty: an art joke with a market cap prices in a lot of retellings. RugCheck's report above shows a plain contract with no authority hazard; the exposure is that the cultural moment has already happened.",
    q3: ["Is BAN connected to Maurizio Cattelan?", "No. The token borrows the name and image of his artwork Comedian; neither the artist nor the auction house is involved, and holding BAN gives you no rights to the piece. It is a meme about the artwork, not a share of it."]
  },
  {
    slug: "luce", sym: "LUCE", name: "LUCE", mint: "CBdCxKo9QavR9hfShgpEBG3zekorAeD7W1jfq2o3pump", cat: "meme",
    blurb: "LUCE is the Vatican mascot token: an unofficial coin on an official character.",
    lede: "LUCE is the token named after the anime-style mascot the Vatican presented for its 2025 Jubilee — a pilgrim with a raincoat and a staff. The token is unofficial and launched in October 2024. This page reads LUCE's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The mascot was designed to speak to young Catholics and it did something unexpected: it went viral outside the intended audience, including in crypto. A token appeared within days, and for a moment it was one of the odder crossovers of the season.",
      "The Vatican has no involvement. That makes LUCE a clean example of a borrowed character — the institutional audience is enormous, the token's claim on it is zero, and the price reflects how long people think the joke will travel."
    ],
    watch: [
      ["Official statements", "Any Vatican comment on the token would be a major event either way. So far there is none."],
      ["Cultural calendar", "Jubilee events and mascot appearances reset attention. The token follows the calendar."],
      ["Holder count", "A small market with a wide cultural story. The base above shows who actually bought."],
      ["Depth", "The pool is small. Read the panel."]
    ],
    riskNote: "LUCE's risk is an unofficial brand on a small book: no institutional backing, no product, and a market that can move on a single headline from Rome. RugCheck's report above covers the contract, which is plain.",
    q3: ["Is LUCE official?", "No. Luce is the Vatican's official Jubilee mascot, but the token is an unofficial memecoin created by crypto users and unaffiliated with the Vatican. Treat any claim of official endorsement as false until the Holy See says otherwise."]
  },
  {
    slug: "lester", sym: "LESTER", name: "Litecoin Mascot", mint: "5z3iCe53hUANTiG8Js8RjHNE2Arjik7L2CXLyr2rpump", cat: "meme",
    blurb: "LESTER is Litecoin's mascot as a Solana coin: cross-chain nostalgia with a tiny pool.",
    lede: "LESTER is a Solana token built around Lester, the cartoon mascot that Litecoin's community adopted in 2024. It launched in November 2024. This page reads LESTER's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Litecoin needed a mascot and got a small cartoon character with a devoted following, which is exactly the kind of community artefact that travels to other chains. LESTER arrived on Solana with no connection to Litecoin's developers and no need for one.",
      "The appeal is cross-chain in-joke value: people who remember Litecoin's place in the last cycle find the mascot funny, and the token gives them a way to trade on that. The market is small and the pool is thin."
    ],
    watch: [
      ["Nostalgia cycles", "Litecoin stories surface periodically. Each wave brings a brief bid to its Solana mascot."],
      ["Holder count", "A small base means a few wallets set the price. The rows above show it."],
      ["Depth", "Very thin. The panel prints the depth; treat the chart as an estimate."],
      ["Name collisions", "Several tokens use the mascot's name. The mint is the identity."]
    ],
    riskNote: "LESTER's risk is a tiny market on a borrowed mascot: no utility, no treasury, and liquidity that disappears when attention does. RugCheck's report above shows a plain contract; the constraint is demand and depth.",
    q3: ["What is Lester?", "A cartoon character adopted as Litecoin's community mascot in 2024. LESTER the token is a Solana memecoin built around it and is unaffiliated with Litecoin's developers or foundation."]
  },
  {
    slug: "degenai", sym: "DEGENAI", name: "Degen Spartan AI", mint: "Gu3LDkn7Vx3bmCzLafYNKcDxv2mH7YN44NJZFXnypump", cat: "ai",
    blurb: "DEGENAI is an agent persona from the Eliza-adjacent scene: a character with trading lore.",
    lede: "DEGENAI is degenai, the token of a trading-focused AI agent persona that appeared in October 2024 alongside the first Eliza agents. This page reads DEGENAI's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The character is a trader with opinions: it posts calls, argues about positions and plays the role of the degen who has been through every cycle. That persona is the product, and in the agent wave it was one of the more entertaining performances.",
      "The token is small and the story is the character. There is no fund, no strategy you can subscribe to and no fee that flows to holders — just a voice that has to keep posting to stay interesting."
    ],
    watch: [
      ["The agent's feed", "Posting cadence is the whole asset. A quiet agent is a dead token."],
      ["Sector correlation", "DEGENAI trades with the AI agent basket, at a fraction of the depth."],
      ["Holder concentration", "Small caps concentrate. The rows above show how much."],
      ["Depth", "Thin pool. Read the panel before you size."]
    ],
    riskNote: "DEGENAI's risk is a character on a micro-cap: no product, no cash flow and a pool small enough that one holder can move the price. RugCheck's report above covers the contract, which is plain.",
    q3: ["What is degenai?", "A trading-persona AI agent token from October 2024, part of the wave of agent characters that followed GOAT and Eliza. The agent posts commentary; the token marks the project. It is not an investment fund and it does not manage money for holders."]
  },
  {
    slug: "rif", sym: "RIF", name: "Rifampicin", mint: "GJtJuWD9qYcCkrwMBmtY1tpapV1sKfB2zUv9Q4aqpump", cat: "desci",
    blurb: "RIF is a Pump Science compound token: a longevity research bet dressed as a memecoin.",
    lede: "RIF is the token named after rifampicin, launched by Pump Science as part of a set of compound tokens tied to longevity research. This page reads RIF's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The idea behind the series was to attach funding to specific molecules: buy the token, and the proceeds support research on the compound it is named after. It is DeSci in its most memetic form — a science funding mechanism that looks like a pump.fun launch because it is one.",
      "The research claim is the part to be careful with. A token named after a well-known antibiotic does not mean a clinical programme exists; the mechanism funds experiments, and the outcome of those experiments determines whether anything real comes of it."
    ],
    watch: [
      ["Published research", "Any actual lab output or paper is the only evidence the model works. Announcements are not results."],
      ["Funding flow", "How much of the trading fee goes to research, and who decides? Follow the treasury, not the thread."],
      ["Holder concentration", "Small caps in this niche are concentrated. The rows above show it."],
      ["Depth", "Thin pool; the panel prints it."]
    ],
    riskNote: "RIF's risk is that a research-funding meme is still a meme: the science can be slow, null or unpublished while the token trades. RugCheck's report above covers the contract, which is plain; the claim to evaluate is the research, and that is not on-chain.",
    q3: ["What is a Pump Science token?", "A series of tokens named after compounds — RIF, URO and others — that use trading fees to fund research on those molecules. The token is a fundraising and attention mechanism, not a claim on any drug, patent or revenue."]
  },
  {
    slug: "uro", sym: "URO", name: "Urolithin A", mint: "FvgqHMfL9yn39V79huDPy3YUNDoYJpuLWng2JfmQpump", cat: "desci",
    blurb: "URO is the urolithin-A compound token: the same DeSci experiment, a thinner book.",
    lede: "URO is the token named after urolithin A, a compound studied for its effects on cellular function, and launched as part of Pump Science's set of research-linked tokens. This page reads URO's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Urolithin A already has a supplement market and a body of early research, which makes it an easier story to sell than an obscure molecule. The token turns that story into a market: trading fees are meant to fund work on the compound, and holders are meant to be buying into the research narrative.",
      "The gap between that narrative and a lab result is the whole investment case. Supplements and trials are different things, and a token price is neither. Read what has been funded before you read the chart."
    ],
    watch: [
      ["Research funded", "Look for named projects and published results, not just a treasury balance."],
      ["Treasury transparency", "Who holds the research funds and who approves spending? The answer should be public."],
      ["Depth", "URO's book is very thin. The panel prints it, and the chart can move on small orders."],
      ["Series effects", "Tokens in the same series move together on the group's news, for better and worse."]
    ],
    riskNote: "URO's risk is the same as RIF's, with a thinner market: a research-funding mechanism whose scientific output is uncertain and slow. RugCheck's report above covers the contract, which is plain; nothing on-chain tells you whether the research will produce anything.",
    q3: ["What is urolithin A?", "A compound produced by gut bacteria when certain polyphenols are metabolised, studied for mitochondrial and muscle function. It is sold as a supplement. The token is a fundraising mechanism named after it, not a claim on any product or trial."]
  },
  {
    slug: "happy", sym: "HAPPY", name: "Happy Cat", mint: "HAPPYwgFcjEJDzRtfWE6tiHE9zGdzpNky2FvjPHsvvGZ", cat: "meme",
    blurb: "HAPPY is a cat token with a smile and a wide base: a November 2024 launch with no lore.",
    lede: "HAPPY is Happy Cat, a Solana meme from November 2024 whose entire proposition is a cheerful cat. This page reads HAPPY's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "The cat is smiling, the name is the emotion, and the token asks nothing more of you than that. In a market where cat memes are a sector, a mascot that reads as friendly rather than chaotic is a small differentiator, and it found a holder base during the post-election meme surge.",
      "There is no story beyond that, and the token does not pretend otherwise. It is a small-cap meme with a wide distribution and a thin pool."
    ],
    watch: [
      ["Holder count", "A wide base on a small cap means a lot of people with a little exposure. That is stickier than it sounds."],
      ["Depth", "Small pool. Read the panel before you trade."],
      ["Cat sector rotation", "HAPPY follows POPCAT and MEW more than it leads them."],
      ["Name collisions", "Several happy-cat tokens exist. The mint is the identity."]
    ],
    riskNote: "HAPPY's risk is that a pleasant mascot is not a moat. RugCheck's report above shows a plain contract; the exposure is a small market cap, a thin book and a narrative that has no way to grow beyond being liked.",
    q3: ["Which happy cat token is this?", "The November 2024 Solana mint HAPPYwgFcjEJDzRtfWE6tiHE9zGdzpNky2FvjPHsvvGZ. Other tokens use the same name, including ones launched later, so compare addresses before you buy."]
  },
  {
    slug: "scf", sym: "SCF", name: "Smoking Chicken Fish", mint: "GiG7Hr61RVm4CSUxJmgiCoySFQtdiwxtqf64MsRppump", cat: "meme",
    blurb: "SCF is a July 2024 absurdist meme: a chicken, a cigarette, a small market.",
    lede: "SCF is Smoking Chicken Fish, a Solana meme from July 2024 built on an image that makes no sense and does not try to. This page reads SCF's live price, tape, pool depth and RugCheck flags and links the terminal scan.",
    about: [
      "Absurdist memes were one of Solana's exports in 2024: an image that is funny precisely because it has no explanation. SCF is a chicken smoking a cigarette and calling itself a fish, which is the entire joke and, for a while, the entire marketing plan.",
      "The token has a small market, a thin pool and a community that shows up when the absurdist sector runs. It is a pure sentiment asset with a short cultural half-life."
    ],
    watch: [
      ["Meme output", "New variations of the image are the only content. When they stop, the token stops."],
      ["Holder count", "A small base, so a few wallets drive the price. The rows above show it."],
      ["Depth", "Thin. Read the panel."],
      ["Absurdist sector", "This niche runs in bursts. SCF is a follower in those bursts."]
    ],
    riskNote: "SCF's risk is a joke with no second act and a pool too small to absorb a change of heart. RugCheck's report above shows a plain contract with no authority hazard; the limitation is demand.",
    q3: ["What does SCF stand for?", "Smoking Chicken Fish — an absurdist meme image from Solana in July 2024. There is no meaning behind the name beyond the joke, and no product or team behind the token."]
  }
];

module.exports = { ADDED2 };
