/* =====================================================================
   /alternatives/ batch fourteen, part two — five more jobs:

     · the UTM parameters themselves, and the sixth one Google's own two
       pages disagree about
     · what an unlock does to the position you hold
     · a five-minute timer that ends with a beep and a tick in a list
     · UTC to KST, which is nine hours and never daylight saving
     · what a Solana transaction pays before it is signed

   Same shape and rules as the other batches. Competitor figures are the
   vendor's own published numbers, read on LAST_CHECKED from the pages
   named in each sources block; a cell no vendor page answered is “—”.
   ===================================================================== */
"use strict";

const FOURTEENTH_B = [
  /* ------------------------------------------------------------------ */
  {
    slug: "utm-parameters-list",
    key: "Google's Campaign URL Builder & Analytics Help",
    title: "UTM Parameters: Five, Six, and Which One Is Required",
    desc: "Google's builder offers six UTM fields and its own Analytics help lists five. Here is what each parameter does, which two are required, and a link built and read back in the tab.",
    keywords: "utm parameters, utm parameters list, utm_source utm_medium utm_campaign, utm_id parameter, five utm parameters, utm parameter examples",
    eyebrow: "Alternatives · UTM parameters",
    h1: "Six boxes on the builder, five in the documentation, two that are required",
    lede: "Every campaign link is the same five parameters with a sixth bolted on: utm_source, utm_medium, utm_campaign, utm_term and utm_content, plus utm_id, which Google's Campaign URL Builder carries and Google's own Analytics help page does not list among its five. The two sources disagree because one documents the builder and the other documents the legacy parameter set, and a marketer reading both is left to work out which fields actually matter. The builder requires utm_source and utm_medium, and one of campaign name or campaign ID; the rest are optional. AutoCat's UTM page has the five fields, presets for Google, Meta, X and email that pre-fill the medium, a parser that reads the parameters back out of a link someone sent, and a QR code of the result — all built in the tab.",
    badges: ["Five fields, six names", "Reads a link back", "QR included"],
    verdictHead: "Use the builder to make a link; use the list to decide which two parameters you cannot skip.",
    verdict: [
      "<b>Google's Campaign URL Builder</b> is the canonical generator and its table is the clearest statement of the set: utm_id for the campaign, utm_source and utm_medium required, utm_campaign described in one place as required-in-practice (“one of campaign name or campaign id are required”), then utm_term for paid keywords and utm_content for the variant. It generates the link and stops there — it cannot read one back.",
      "<b>Google's Analytics help</b> is the page that explains what each parameter means, and it lists five: source, medium, campaign, term and content. utm_id is absent from that list, which is the discrepancy worth knowing about rather than a mistake to resolve — a link with six parameters is fine, and a report that keys on five ignores the sixth.",
      "<b>AutoCat</b> is the working half: five fields that produce a link, presets that fill the medium for Google Ads (cpc), Meta, X and an email newsletter, a parser that takes a link you received and shows its parameters, and a QR code you can download as SVG. It validates the destination URL, and nothing about the campaign leaves the tab."
    ],
    cols: ["Google's builder (free)", "Analytics Help (free)", "AutoCat UTM builder"],
    rows: [
      ["Parameters offered", "6 — source, medium, campaign, term, content, id", "5 — the same list without utm_id", "5 fields, standard names"],
      ["Required fields", "2, plus one of campaign name or id", "2 — source and medium", "2, as the builder does"],
      ["Reads a link back", "No — it only writes", "No", "Yes — a parser for a link you were sent"],
      ["A QR code of the link", "No", "No", "Yes, downloadable as SVG"],
      ["Presets", "None — six empty boxes", "—", "Google Ads, Meta, X, email"],
      ["Validates the destination", "Yes, it rejects an invalid URL", "—", "Yes, before the link is built"],
      ["A naming pattern", "Not on the page", "Not on the page", "A sentence on one that survives a year"],
      ["Medium values suggested", "3 in its examples: cpc, email, social", "3: cpc, banner, email newsletter", "1 per preset, editable"],
      ["Account", "Not required", "Not required", "Never asked"],
      ["Where the link goes", "Their page", "Their page", "Your tab — nothing sent"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where Google's two pages are still the better source",
    strength: [
      "The builder is the reference because it is the tool the documentation points at, and its table gives an example value for every parameter — abc.123, google, cpc, spring_sale, running+shoes, logolink — which is more useful than a definition when a team is arguing about what goes in utm_content. It also refuses a malformed destination URL before it builds the link, which is one class of broken campaign caught early.",
      "The Analytics help page is the page to read once for meaning: which parameter identifies the source, which the medium, why utm_term exists for paid search, and how utm_content separates two links in the same email. It is also the page that shows the five-parameter set a GA report is built around, which is why a sixth parameter can be present in a URL and invisible in a report."
    ],
    limitsHead: "What a parameter list cannot do",
    limits: [
      "The acronym UTM stands for nothing a marketer needs to remember, and the parameters are case-sensitive: utm_source=Google and utm_source=google are two sources in a report, and utm_medium=Email is a third. Nine tenths of the mess in a campaign report is case and spelling, not tracking — a lowercase rule written down once prevents most of it.",
      "A UTM parameter is a convention, not a standard. Nothing enforces the names, anything can strip them — a redirect, an app's in-app browser, a link shortener's interstitial — and a parameter added by the platform itself, such as a click identifier, will sit beside yours and mean something different. The link you build is only as good as the page that receives it."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Five fields, a parser and a QR code, in one tab.",
    tools: [
      ["UTM Builder", "Destination, source, medium, campaign, term and content, with presets and an SVG QR code.", "Open /dev/utm-builder.html"],
      ["UTM Link Decoder", "Paste a link someone sent and read its parameters back.", "Open /dev/utm-builder.html"],
      ["UTM QR Code", "The campaign link as a printable code, for a poster or a packaging insert.", "Open /dev/utm-builder.html"],
      ["QR Code Generator", "A plain code with no tags, when the campaign is the page itself.", "Open /dev/qr-generator.html"]
    ],
    stepsHead: "A tagged link in three steps",
    steps: [
      ["Decide source and medium before anything else", "Source is who sent the traffic and medium is how — google and cpc, newsletter and email, x and social. Those two are the required pair in both of Google's documents, and a link missing either will not appear as a campaign at all."],
      ["Name the campaign once and keep the case", "A campaign name that reads like a slug — 2026-12-spring-sale — is searchable and sorts, and keeping it lowercase everywhere stops the report splitting one campaign into three. utm_term and utm_content are for the variant, not for the campaign."],
      ["Read the link back before you send it", "The parser is the check: the parameters you meant, in the case you typed, with no duplicate keys. A link with two utm_source values is a link whose report will pick one and ignore the other."]
    ],
    stripTitle: "autocat · utm parameters · what leaves the tab",
    strip: [
      ["Link sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Campaign stored", "nothing", "ok"],
      ["QR code", "drawn in the tab", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "UTM parameters: the questions that come up",
    faq: [
      ["How many UTM parameters are there?", "Five in the classic set — source, medium, campaign, term and content — and six in Google's current Campaign URL Builder, which also offers utm_id. The Analytics help page that defines them lists five, so both answers are defensible: the sixth is an addition to the set rather than a replacement for it."],
      ["Which UTM parameters are required?", "utm_source and utm_medium, plus one of utm_campaign or utm_id — Google's builder says one of campaign name or campaign ID is required, and will not build a link without source and medium. utm_term and utm_content are optional and only useful when you need to separate keywords or variants."],
      ["What is utm_id for?", "It is the campaign identifier a platform assigns, such as abc.123, rather than a name a person writes. It is stable across renames and languages, which makes it the better key when a report has to join to an ad platform's own data; utm_campaign stays the human-readable one."],
      ["Do UTM parameters still work in GA4?", "Yes — GA4 reads the same parameters, and the campaign dimensions are built from them. What changed is that the legacy reporting described on the five-parameter help page was replaced, so a team can be reading a document written for Universal Analytics while the data comes from GA4. The parameters themselves did not change."],
      ["Why do my parameters disappear after a redirect?", "Because the redirecting server answered with a new URL that does not carry them. A 301 to a canonical address, an app's in-app browser, or a shortener that rebuilds the link will all drop the query string. Test the full path from the link to the landing page, not just the link."],
      ["Should I tag links to my own site?", "Only when you need to attribute a campaign. Internal links carrying UTM parameters start a new session and overwrite the original source, which is how a report ends up crediting your own navigation with the sale. For a link inside the site, use the site's own analytics rather than a tag."]
    ],
    sources: [
      ["Google — Campaign URL Builder: six parameters including utm_id, utm_source and utm_medium required, campaign name or id required, and the example values", "https://ga-dev-tools.google/campaign-url-builder/"],
      ["Google — Analytics Help: the five campaign parameters and what each one identifies", "https://support.google.com/analytics/answer/1033863"],
      ["AutoCat — UTM builder (the tool this page links)", "https://autocatsol.com/dev/utm-builder.html"]
    ],
    finePrint: "Both Google pages were read on 12 December 2026, and the counts quoted are what each page printed that day — six fields on the builder, five parameters on the help page. The discrepancy is reported as the pages state it rather than resolved here. The naming pattern and the case-sensitivity warning are written from the parameter definitions on those pages, not from a vendor's rule. AutoCat's column describes the UTM page on this site, which is free, needs no account and builds the link in the tab."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "token-unlock-calculator",
    key: "Tokenomist & CoinGecko",
    title: "What a Token Unlock Does to the Position You Hold",
    desc: "A 200M unlock over twelve months is 3.8M tokens a week, and if the market cap stays flat the price falls by the share the float grew. Work out the emission and the price it implies.",
    keywords: "token unlock calculator, token unlock schedule, vesting unlock calculator, unlock dilution, circulating supply unlock, token emission calculator",
    eyebrow: "Alternatives · Token unlocks",
    h1: "The unlock is on a calendar; the dilution is arithmetic",
    lede: "An unlock schedule is public, and its effect is not: a token with 400 million circulating and a billion total supply that releases 200 million over twelve months issues about 3.8 million a week, and if the market cap does not grow the price gives up the share the float gained — 50% more supply is a 33% lower price at the same valuation. Tokenomist publishes the schedules and prices access to them: its free tier shows three historical unlock events and one future one, monthly resolution, three alerts and the top four tokens in a screener, where Pro at $69 a month goes daily and two years ahead. CoinGecko's own definition of circulating supply — total minus team, foundation and locked tokens — is the number the arithmetic starts from. AutoCat's FDV page takes a price, both supplies and an unlock, and prints the multiple, the weekly emission and what it does to a position you already hold.",
    badges: ["Weekly emission", "Position impact", "No account"],
    verdictHead: "Read the schedule for the calendar; compute what it does to your holding before the date arrives.",
    verdict: [
      "<b>Tokenomist</b> is the source for the schedule itself: unlock events with dates and values, the released share of supply, the next seven days of emission, and alerts when an event approaches. Its free tier is real but narrow — three historical events, one future, monthly rather than daily resolution, three alerts with a ten-a-week firing cap, screeners limited to the top four tokens.",
      "<b>CoinGecko</b> is where the supply numbers come from, and its glossary states the definition the industry uses: circulating supply equals total supply minus team, foundation and locked tokens. That is the number a market cap is computed on, and the number a vesting table adds to — which is why an unlock that adds to circulation moves the price even when nothing else changed.",
      "<b>AutoCat</b> is the arithmetic between them: price, circulating supply, total supply, an unlock amount and a period go in; the dilution multiple, the price at full dilution, the weekly emission and the effect on a dollar position come out. It fetches nothing, so a schedule you read on another site can be costed here without pasting the token anywhere."
    ],
    cols: ["Tokenomist (free)", "CoinGecko (free)", "AutoCat FDV calculator"],
    rows: [
      ["What it gives", "Unlock events, emission, released share", "Supply definitions and live prices", "The arithmetic on the numbers you type"],
      ["Unlock events on the free tier", "3 historical and 1 future", "—", "Any number — you type the assumption"],
      ["Release resolution", "Monthly on free; daily on Pro", "—", "Your choice of period"],
      ["Alerts", "3 rules, 10 a week", "—", "None — a calculator, not a monitor"],
      ["Screeners", "Top 4 tokens on free", "—", "—"],
      ["Weekly emission", "Shown as next-7-days value", "—", "Computed from your unlock and period"],
      ["The dilution multiple", "Released percentage of supply", "Total and circulating side by side per coin", "Yes — total ÷ circulating, printed"],
      ["Price at full dilution", "Not offered", "—", "Yes — the market cap ÷ total supply"],
      ["Effect on a position", "Not offered", "—", "Yes — a position field and what an unlock does to it"],
      ["Where the numbers come from", "Its own database, with sources per update", "Its own collection", "You — nothing is fetched"],
      ["Account", "Required for the free tier's own features", "Not required to read", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0 free, $69/mo Pro", "$0", "$0"]
    ],
    strengthHead: "Where Tokenomist and CoinGecko are still the better source",
    strength: [
      "Tokenomist's value is the calendar and the sourcing: an unlock date, the allocation it comes from, the tokens and the dollar value at today's price, with each update citing the announcement that changed it — a TGE date moved, a team cliff delayed, a schedule anchored to a listing. That is a database job, and no calculator can do it without the data.",
      "CoinGecko is the reference for the supply figures a market cap depends on, and it says what they mean: circulating supply excludes team, foundation and locked tokens, total supply counts everything issued, and maximum supply is the cap. Its per-coin pages print all three, which is how you check whether the number on a dashboard is the circulating one before dividing anything by it."
    ],
    limitsHead: "What an unlock calculation gets right, and what it cannot know",
    limits: [
      "The arithmetic assumes the market cap stays put, and that is the assumption to argue with. A well-telegraphed unlock can be priced in months ahead; a poorly telegraphed one lands in a thin order book. The page prints what the price would be if the market cap held, which is a floor for the effect rather than a forecast — the demand side is not in any calculator.",
      "A schedule is a plan, not a promise. Dates move: a team cliff can be delayed, a TGE re-anchored, an allocation burned. CoinMarketCap's own definition concedes that circulating supply is an approximation of what is actually in public hands, and illiquid locked tokens can be counted differently by two data providers. Whatever the table says, the chain's own numbers are the ones that settle a dispute."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Two supplies, an unlock and a position — the numbers behind them.",
    tools: [
      ["FDV & Dilution", "Price, circulating and total supply, an unlock and a period, with the multiple and the implied price.", "Open /dev/fdv-calculator.html"],
      ["Market Cap Calculator", "The basic figure on its own, when dilution is not the question.", "Open /dev/fdv-calculator.html"],
      ["Fully Diluted Market Cap", "The stock version of the same arithmetic, from a share count.", "Open /dev/fdv-calculator.html"],
      ["Slippage & Price Impact", "The other thing that moves a price on the day: your own trade against the pool.", "Open /dev/slippage-calculator.html"]
    ],
    stepsHead: "An unlock in three steps",
    steps: [
      ["Get the two supplies from the same source", "Circulating and total from one page, on one day — CoinGecko prints both beside each other. A market cap computed from one provider's circulating supply and a dilution multiple from another's total is two different tokens being compared."],
      ["Turn the schedule into a weekly figure", "Two hundred million over twelve months is 16.7 million a month, about 3.8 million a week. The weekly number is the one that matters, because it is what the market has to absorb between two Fridays — and it is the number a monthly-resolution table cannot show."],
      ["Cost your own position before the date", "If a 400 million float grows to 600 million and the market cap holds, the price is two thirds of what it was and a $5,000 position is worth $3,333. Knowing that in advance is the difference between holding through an unlock and being surprised by it."]
    ],
    stripTitle: "autocat · token unlock · what leaves the tab",
    strip: [
      ["Token or position sent anywhere", "0", "ok"],
      ["Wallet or account", "not asked — nothing to connect", "ok"],
      ["Price fetched", "none — your numbers only", "off"],
      ["Weekly emission shown", "yes", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Token unlocks: the questions that come up",
    faq: [
      ["What is a token unlock?", "A scheduled release of tokens that were locked — team allocations, investor rounds, a treasury, a liquidity reserve — into circulation. It does not create new supply; it moves supply from a locked address to one that can sell, which is why the price can move without the total supply changing at all."],
      ["Does an unlock always push the price down?", "No, but it always adds to the supply that can be sold. A well-telegraphed unlock into a market with demand can be absorbed; a large one into a thin book usually is not. The honest calculation is “price if the market cap holds”, which is a floor for the effect rather than a prediction."],
      ["How do I work out the weekly emission?", "Divide the unlock by the number of months, then by 4.345 weeks per month on average — or divide by the weeks directly if the schedule is linear. Two hundred million over a year is about 3.8 million a week, and that is the figure to compare against daily volume."],
      ["What is the difference between circulating and total supply?", "Circulating supply is what can trade, and CoinGecko defines it as total supply minus team, foundation and locked tokens. Total supply is everything issued so far, and maximum supply is the hard cap. Market cap uses circulating; fully diluted valuation uses total or maximum."],
      ["Why do two sites disagree on circulating supply?", "Because it is an estimate rather than a chain query. CoinMarketCap calls it an approximation of what is in public hands, and gives Bitcoin as the example: about 18 million mined, roughly 4 million estimated lost, so closer to 14 million actually circulating. Each provider makes its own call on locked, vesting and burnt tokens."],
      ["Is the unlock date in my time zone?", "Usually not — schedules are published in UTC, and a TGE anchored to a listing at 15:00 UTC is midnight in Seoul. Convert the date before you set a reminder, and remember that an unlock's first tradable moment can be a block later than the timestamp on the page."]
    ],
    sources: [
      ["Tokenomist — pricing: free tier with 3 historical and 1 future unlock event, monthly resolution, 3 alerts with a 10-a-week cap, screeners on the top 4 tokens; Pro $69/mo daily and two years ahead", "https://tokenomist.ai/pricing"],
      ["CoinGecko — circulating supply: total supply minus team, foundation and locked tokens", "https://www.coingecko.com/en/glossary/circulating-supply"],
      ["CoinMarketCap — circulating supply as an approximation, with the Bitcoin 18M-mined and 4M-lost example", "https://coinmarketcap.com/alexandria/glossary/circulating-supply"],
      ["AutoCat — FDV, market cap and dilution calculator (the tool this page links)", "https://autocatsol.com/dev/fdv-calculator.html"]
    ],
    finePrint: "All three pages were read on 12 December 2026. The 400M/1B/200M example and the 3.8M-a-week, two-thirds-price and $3,333 position figures are arithmetic worked on this page to show the method, not a quote from any schedule; the free-tier limits are Tokenomist's own table as it printed them. Unlock dates move and circulating supply is estimated by whoever publishes it, so the chain is the final word. AutoCat's column describes the FDV calculator on this site, which is free, needs no wallet and fetches nothing."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "five-minute-timer",
    key: "vClock & TomatoTimers",
    title: "Five Minute Timer: 300 Seconds, a Beep and a Task",
    desc: "A five-minute countdown that beeps at zero, keeps the task you are doing in a list, and needs no account — beside vClock's hour-minute-second timer and TomatoTimers' free pomodoro.",
    keywords: "5 minute timer, five minute timer, 5 min countdown, five minute countdown online, timer 5 minutes no signup, short countdown timer",
    eyebrow: "Alternatives · Five-minute timer",
    h1: "Three hundred seconds, and one thing to do in them",
    lede: "Five minutes is the shortest block that still finishes something: a stretch, a kettle, a set of flashcards, the first pass over an inbox. It is 300 seconds, twelve blocks to the hour, 288 to a day — and the timer that matters is the one that beeps while you are looking at something else. vClock's timer page takes hours, minutes and seconds in three boxes, lets you test the alert before you start, and gives every setting a bookmarkable link; TomatoTimers runs the 25/5/15 pomodoro with custom intervals and no sign-up. AutoCat's pomodoro page is the same clock with a task list attached: set the focus field to 5, start it, and the block counts toward the day when it rings.",
    badges: ["Any length", "Task list attached", "No account"],
    verdictHead: "Any timer can count to zero. The useful ones tell you what the five minutes were for.",
    verdict: [
      "<b>vClock</b> is the plainest timer on the web and the most flexible: three boxes for hours, minutes and seconds, a Test button that plays the alert so you can check the volume, bookmarkable links for each setting, and holiday countdowns if the date matters more than the duration. For five minutes exactly, it is two fields and a start.",
      "<b>TomatoTimers</b> is the pomodoro done properly: 25 minutes of focus, a 5-minute short break, a long break after four blocks, custom intervals, lofi ambience and space-to-pause. Its page states the thing most timer pages hide — that it is free and needs no sign-up — and the four-block cycle is the structure a five-minute break belongs to.",
      "<b>AutoCat</b> adds the part both leave out: a list. Type the one thing into it before starting, and at zero the block is counted for the day. The focus field takes any length from a minute to three hours, so the same page is a five-minute stretch and a 50-minute sitting, and the beep can be muted without losing the count."
    ],
    cols: ["vClock timer (free)", "TomatoTimers (free)", "AutoCat pomodoro timer"],
    rows: [
      ["Setting a length", "Hours, minutes and seconds in three boxes", "Preset intervals, editable", "A focus field in whole minutes"],
      ["Five minutes exactly", "5 in the minutes box", "Set the focus interval to 5", "5 in the focus field"],
      ["Testing the alert first", "A Test button, with a volume check", "Not on the page read", "Sound on or muted, set before the start"],
      ["A task list", "No", "One task to pick per block", "A list, with today's finished count"],
      ["Break structure", "No — a timer, not a method", "25/5, long break after four", "Focus, short and long break, long break every N"],
      ["History of the day", "No", "Not on the page read", "A count of finished blocks, reset at midnight"],
      ["Bookmarkable settings", "Yes — a link per configuration", "No", "No — the fields are the state"],
      ["Runs with the tab closed", "No", "No", "No — stated on the page"],
      ["Account", "Not required", "Not required — stated on the page", "Never asked"],
      ["Where the task list lives", "—", "Not on the page read", "This device only"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where vClock and TomatoTimers are still the better timer",
    strength: [
      "vClock's flexibility is the reason people bookmark it: any length to the second, an alert you can audition, a link that carries the setting so a 5-minute timer is one click from the bookmarks bar, and holiday countdowns in the same place. A timer that can also count to 25 December is a timer you keep open.",
      "TomatoTimers is the better answer for the method rather than the minutes: a fixed 25/5 rhythm, a long break after four blocks, custom intervals when 25 does not fit, and ambience that makes a shared room tolerable. Its page states the terms in one line — free, no sign-up — which is the thing most focus apps bury."
    ],
    limitsHead: "What a five-minute timer cannot do",
    limits: [
      "A browser tab is not an alarm clock. The count stays right when you switch tabs, but the beep needs the page alive: a phone that locks suspends it, and a laptop that sleeps stops it. For five minutes in front of the screen that is fine; for five minutes on the other side of the room, the phone's own timer is the honest choice.",
      "Five minutes is a length, not a method. The block does not protect itself from a notification, and a count that is reset whenever someone asks a question never reaches zero. The task list exists for that reason — one line in it, and the finished count is the measure of whether the five minutes happened."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A length you type, a list you keep, a count that stays yours.",
    tools: [
      ["Pomodoro Timer", "A five-minute focus block, a beep you can mute, a task list and today's finished count.", "Open /dev/pomodoro-timer.html"],
      ["Ten-Minute Block", "The next length up, when five minutes is not enough to get started.", "Open /dev/pomodoro-timer.html"],
      ["Reading Time", "How long a text actually takes, when the five minutes was a question about the words.", "Open /dev/word-counter.html"],
      ["Date Calculator", "When what is being timed is a date rather than a duration.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "Five minutes in three steps",
    steps: [
      ["Type the length", "Set the focus field to 5 and the breaks to whatever suits the job. The timer reads the field, so the same page is a 25-minute pomodoro when the field says 25 — there is nothing to install and no preset to hunt for."],
      ["Put the one task in first", "One line in the list before the clock starts. A five-minute block with two tasks in it is a five-minute block that ends in a decision, and the decision is what the block was supposed to avoid."],
      ["Start it and stay in the tab", "The count runs against the clock, so the remaining time is right when you come back; the beep needs the tab alive at the end. On a phone that means the browser in the foreground, and on a laptop a tab the browser has not discarded."]
    ],
    stripTitle: "autocat · five-minute timer · what leaves the tab",
    strip: [
      ["Anything sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Task list stored", "on this device only", "ok"],
      ["Runs with the tab closed", "no — a page, stated", "off"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Five-minute timers: the questions that come up",
    faq: [
      ["How many seconds is five minutes?", "300. Twelve five-minute blocks make an hour and 288 make a day, which is why a five-minute job repeated all day is a bigger commitment than it looks — if it is a timer you restart, the count is of blocks finished, not minutes intended."],
      ["Will the timer beep if I switch tabs?", "It will count correctly, because the remaining time is computed from the clock rather than a decrementing counter. The alert is the part that depends on the page: a background tab that has not been discarded still plays it, and one the browser has suspended will not. Pinning the tab is the usual workaround."],
      ["Can I set five minutes and thirty seconds?", "On vClock yes, in the seconds box. Here the focus field is whole minutes, so five minutes and thirty seconds is a stopwatch rather than a pomodoro — the page is built around blocks, and a block with seconds in it is a different instrument."],
      ["What is the five-minute break in pomodoro for?", "It is the recovery half of the method: 25 minutes of focus, then 5 away from the screen, then another block, and a longer break after four. The five-minute timer is the break timer far more often than it is the work timer, which is why it wants to be one click away."],
      ["Does the timer work offline?", "On this site yes: once the page has loaded, the count runs in the tab with no network. vClock and TomatoTimers need the page from their servers first, and their ambience and themes are fetched rather than stored. Nothing about a countdown requires a server after the first load."],
      ["Will it wake my phone?", "No, and no browser timer will. A locked phone suspends the page, so the sound waits until you unlock — which is late. For an alarm on a locked device use the phone's own timer; this page is for the five minutes you are sitting in front of."]
    ],
    sources: [
      ["vClock — online timer: hours, minutes and seconds boxes, a Test button for the alert, bookmarkable timer links, holiday countdowns", "https://vclock.com/timer/"],
      ["TomatoTimers — free with no sign-up, 25/5/15 intervals, a long break after four pomodoros, custom intervals, lofi ambience, keyboard shortcuts", "https://www.tomatotimers.com/"],
      ["AutoCat — pomodoro timer (the tool this page links)", "https://autocatsol.com/dev/pomodoro-timer.html"]
    ],
    finePrint: "Both timer pages were read on 12 December 2026. Neither prints a limit on how many timers a visitor may run, so none is claimed; vClock's timer page asks for no account and TomatoTimers states on its page that it is free and needs no sign-up. The 300-seconds and 288-a-day figures are arithmetic, not a vendor's claim. AutoCat's column describes the pomodoro timer on this site, which is free, needs no account and keeps its list on the device."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "utc-to-kst-converter",
    key: "timeanddate & World Time Buddy",
    title: "UTC to KST: Nine Hours Ahead, and No Daylight Saving",
    desc: "UTC 09:00 is 18:00 in Seoul, UTC 15:00 is midnight the next day, and KST never shifts — Korea has no daylight saving. Convert either direction, with the date line handled.",
    keywords: "utc to kst converter, utc to korea time, kst time zone, convert utc to seoul time, kst time now, utc 9 offset",
    eyebrow: "Alternatives · UTC to KST",
    h1: "Nine hours, no exceptions — and a date that changes after 15:00 UTC",
    lede: "Korea Standard Time is UTC+9 all year: timeanddate's page for the zone says it is observed in Seoul throughout the year, that it is 14 hours ahead of New York, and there is no daylight-saving rule to look up. So the conversion is one addition — 09:00 UTC is 18:00 KST, 15:00 UTC is midnight and 16:00 UTC is 01:00 the next day — and the only part that trips people is the date, which rolls over at 15:00 UTC. World Time Buddy draws the same nine hours as a column of hour tiles; AutoCat's time zone page puts up to four zones side by side on a date you pick, follows the live hour, and names the hour that works for a call.",
    badges: ["Nine hours, fixed", "Date line handled", "Four zones at once"],
    verdictHead: "For KST the offset is a constant; the work is in the date and in everyone else's daylight saving.",
    verdict: [
      "<b>timeanddate</b> is the reference for the zone: KST is UTC+9, observed in South Korea all year, currently showing Seoul, and 14 hours ahead of New York. Its zone pages are also where the exceptions live — the countries that share +9 under another name, and the zones that do observe daylight saving, which is the part that changes your meeting twice a year.",
      "<b>World Time Buddy</b> is the fastest way to see it: a column of hour tiles for UTC beside a column for Seoul, offset +9 printed between them, and the three steps its page describes — add locations, mouse over an hour, click to schedule. It is built for picking a slot rather than reading a single conversion.",
      "<b>AutoCat</b> converts and plans on one screen: a date and hour in one city, up to four zones side by side with their offsets, daylight saving handled from the browser's own zone data, a live clock you can follow, and a jump to the hour that suits everyone. The date rolls correctly when 15:00 UTC becomes midnight in Seoul."
    ],
    cols: ["timeanddate (free)", "World Time Buddy (free)", "AutoCat time zone converter"],
    rows: [
      ["KST offset", "UTC+9, stated per zone page", "+9, printed between the columns", "UTC+9, from the zone database"],
      ["Daylight saving in Korea", "None — observed all year", "No shift in the Seoul column", "None — the offset is fixed"],
      ["UTC 09:00", "18:00 KST, same day", "18:00 on the Seoul column", "18:00 KST, same day"],
      ["UTC 15:00", "00:00 KST, next day", "Midnight on the next column", "00:00 KST, date advanced"],
      ["Live current time", "A KST clock on the zone page", "Live tiles", "A clock you can follow"],
      ["Zones side by side", "Two at a time in the converter", "As many as you add", "Up to four, with the best hour named"],
      ["Choosing a meeting hour", "A meeting planner", "Hour tiles to click", "A jump to the hour that works"],
      ["Other zones' daylight saving", "Handled per zone", "Handled per zone", "Handled from the browser's zone data"],
      ["Saving a layout", "Not on the page read", "Sign in to save", "No — the fields are the state"],
      ["Account", "Not required", "Not required to convert", "Never asked"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0", "$0"]
    ],
    strengthHead: "Where timeanddate and World Time Buddy are still the better tool",
    strength: [
      "timeanddate is the authority on the rules rather than the arithmetic: the zone page states the offset, where it is observed, which countries share it under another name, and — crucially — whether the zone observes daylight saving. Its meeting planner and its date-line pages are also the reference when a call lands on a different calendar day for half the participants.",
      "World Time Buddy is the better interface for choosing a slot: a grid of hours you can hover, a row you can click to set a meeting, and colours that show the working hours in each column. For a recurring call across three continents, the visual overlap is faster to read than any list of offsets."
    ],
    limitsHead: "Where the nine hours still catch people",
    limits: [
      "The date changes before the day is over in UTC. Anything at or after 15:00 UTC is already tomorrow in Seoul, so a release scheduled for 15:00 UTC on the 12th is 00:00 on the 13th KST — and a log line stamped 23:00 UTC belongs to the next Korean morning. Half of the confusion in a support ticket is this one boundary.",
      "Korea is the easy half. New York, London and Sydney all shift, so KST−New York is 14 hours in winter and 13 in summer, and a recurring 09:00 KST call moves by an hour in the other person's calendar twice a year. A fixed offset is only fixed for the zone that does not observe daylight saving."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "A time, a date and up to four zones, with the offset printed.",
    tools: [
      ["Time Zone Converter", "38 cities, up to four zones side by side, daylight saving handled, the best hour named.", "Open /dev/timezone-converter.html"],
      ["Current Time in a City", "The live hour in Seoul or anywhere else, when the question is now rather than a plan.", "Open /dev/timezone-converter.html"],
      ["Unix Timestamp", "The same instant as a number, when the schedule is a log rather than a calendar.", "Open /dev/timestamp-converter.html"],
      ["Date Calculator", "Days between two dates across the date line, when the plan runs for weeks.", "Open /dev/date-calculator.html"]
    ],
    stepsHead: "A UTC to KST conversion in three steps",
    steps: [
      ["Add nine and check the date", "09:00 UTC is 18:00 KST on the same day; 15:00 UTC is 00:00 the next. The arithmetic is trivial and the date is where the mistake happens, so write the date down before the time."],
      ["Put the other zones beside it", "A call at 18:00 KST is 09:00 in London in winter and 04:00 in New York — 14 hours behind, as timeanddate states for KST. Three columns make it obvious which participant is being asked to wake up."],
      ["Name the hour that works", "Pick the slot that is inside working hours for the most people, then confirm the offset for that week rather than the season: a zone that observes daylight saving will move the answer twice a year."]
    ],
    stripTitle: "autocat · utc to kst · what leaves the tab",
    strip: [
      ["Date and time sent anywhere", "0", "ok"],
      ["Account or e-mail", "not asked", "ok"],
      ["Zone data", "the browser's own", "ok"],
      ["Saved layout", "none — nothing stored", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "UTC and KST: the questions that come up",
    faq: [
      ["How far ahead of UTC is Korea?", "Nine hours. KST is UTC+9, observed in South Korea all year with no daylight saving, so the offset never changes and the conversion is a single addition. In the other direction, subtract nine hours and the date can move back a day."],
      ["What time is 15:00 UTC in Seoul?", "Midnight — 00:00 on the following day. Anything at or after 15:00 UTC is already tomorrow in Korea, which is why a release at 15:00 UTC on the 12th shows as 13 December on a Korean calendar."],
      ["Does Korea have daylight saving time?", "No. South Korea has not observed daylight saving since 1988, so KST is +9 in January and in July. That makes it one of the easy zones to schedule against — the difficulty is always the other participant's zone."],
      ["Why is New York 14 hours behind Seoul?", "Because New York is on UTC−5 in winter and Seoul is on UTC+9, which is 14 hours in total. In summer New York moves to −4 and the gap becomes 13 hours, so a recurring call at 09:00 KST lands at 19:00 in New York in winter and 20:00 in summer."],
      ["How do I convert a date that crosses the date line?", "Convert to UTC first, then add nine hours and let the date roll. A conference in Los Angeles on 12 December at 18:00 PST is 02:00 UTC on the 13th, which is 11:00 KST on the 13th — three dates in play for one meeting, and the reason a schedule should always name the zone."],
      ["Is KST ever called something else?", "Yes. The zone is also written Korea Time (KT), and the offset +9 is shared by Japan (JST), Yakutsk and a few others — timeanddate lists them as zones with the same offset under different names. KST specifically means South Korea."]
    ],
    sources: [
      ["timeanddate — Korea Standard Time: UTC+9, observed in South Korea all year, 14 hours ahead of New York, no daylight saving", "https://www.timeanddate.com/time/zones/kst"],
      ["World Time Buddy — UTC to Seoul: hour tiles side by side, the +9 offset printed, three steps to schedule", "https://www.worldtimebuddy.com/utc-to-south-korea-seoul"],
      ["AutoCat — time zone converter (the tool this page links)", "https://autocatsol.com/dev/timezone-converter.html"]
    ],
    finePrint: "Both pages were read on 12 December 2026, and the offset and daylight-saving statements are theirs as printed; the 09:00/18:00, 15:00/00:00 and 14-hours-ahead examples are arithmetic from that offset. Daylight-saving rules can change by legislation, so a schedule that matters should be checked against the zone rather than a page. AutoCat's column describes the time zone page on this site, which is free, needs no account and uses the browser's own zone data."
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "solana-transaction-fee",
    key: "Solana docs & Helius",
    title: "What a Solana Transaction Pays Before You Sign It",
    desc: "Five thousand lamports per signature, plus a priority fee of compute units times price. Work out the total in lamports, SOL and dollars — and the price that buys a landing.",
    keywords: "solana fee calculator, priority fee calculator solana, solana base fee, 5000 lamports per signature, solana transfer cost, compute unit price fee",
    eyebrow: "Alternatives · Solana fees",
    h1: "Five thousand lamports to exist, and a bid to be included",
    lede: "A Solana transaction pays two things: a base fee of 5,000 lamports per signature, split half burned and half to the validator, and an optional priority fee that is compute units times price — ceil(compute_unit_price × compute_unit_limit ÷ 1,000,000) lamports, all of it to the validator. At the default 200,000 compute units and a price of 50,000 micro-lamports, that is 10,000 lamports of priority on top of 5,000 of base: 15,000 lamports, or 0.000015 SOL, for one signature. The Solana documentation prints every one of those constants and the 1,400,000-unit ceiling per transaction; Helius prices the RPC access that sends it, at 1 million credits a month on the free plan and $49 a month for 10 million. AutoCat's priority fee page takes the two numbers and prints the total in lamports, SOL and dollars — and inverts it, so a fee budget becomes the price to set.",
    badges: ["Base and priority apart", "Your own SOL price", "No wallet"],
    verdictHead: "Know the base fee, then decide what the landing is worth — the second number is the only one you choose.",
    verdict: [
      "<b>The Solana documentation</b> is the authority and it is unambiguous: 5,000 lamports per signature as the base fee, split 50% burned and 50% to the validator; the priority fee as a ceiling function of compute unit price and limit, paid entirely to the validator; 200,000 compute units as the default limit per instruction and 1,400,000 as the maximum per transaction.",
      "<b>Helius</b> is where the fee meets infrastructure: a free plan with 1 million credits a month, 10 requests a second and one sendTransaction a second, then the Developer plan at $49 for 10 million credits and a higher send rate. Its Sender product even states a minimum tip of 0.000005 SOL, which is the same bidding problem in another form.",
      "<b>AutoCat</b> is the arithmetic before the wallet opens: compute unit limit, price in micro-lamports, number of signatures and a SOL price you supply, out comes the priority fee, the base fee and the total in three units. The same fields work backwards — name a total fee and read the price per compute unit that reaches it."
    ],
    cols: ["Solana docs (free)", "Helius (free tier)", "AutoCat priority fee"],
    rows: [
      ["Base fee per signature", "5,000 lamports, 50% burned, 50% to the validator", "Paid to the network, not the RPC", "5,000 lamports × signatures"],
      ["Priority fee formula", "ceil(price × limit ÷ 1,000,000) lamports", "—", "The same formula, written out"],
      ["Default compute units", "200,000 per instruction", "—", "A field, defaulting to 200,000"],
      ["Maximum per transaction", "1,400,000", "—", "Warned when the limit exceeds it"],
      ["One signature at 50,000 µLamports", "10,000 priority + 5,000 base", "—", "15,000 lamports = 0.000015 SOL"],
      ["Total in dollars", "—", "—", "At a SOL price you type"],
      ["Fee to price, backwards", "—", "—", "Yes — a target total becomes a price per unit"],
      ["Measured compute units", "Simulation, in the docs' examples", "RPC gives you a simulation", "A field for the measured figure"],
      ["Free tier", "Free to read", "1M credits, 10 req/s, 1 send/sec", "No account, no limit"],
      ["Account or API key", "Not required to read", "Required for the endpoints", "Never asked — no wallet"],
      ["Works with the network off", "No", "No", "Yes, once the page has loaded"],
      ["Cost", "$0", "$0 free, $49/mo Developer", "$0"]
    ],
    strengthHead: "Where the docs and Helius are still the better tool",
    strength: [
      "The documentation is where the mechanism is explained rather than calculated: which instructions set the compute budget, why the base fee is per signature and not per transaction size, how the priority fee reaches the leader that schedules the block, and how the v1 transaction format replaces the price-times-limit formula with an absolute lamport total. It is also the page that keeps the constants current when they change.",
      "Helius is the operational side: an RPC endpoint that will simulate a transaction and tell you the compute units it actually used — the measured number to put in the fee page rather than the 200,000 default — plus staked connections, priority-aware sending and a dashboard of what your credits went on. On a busy mint, the difference between a 15,000-lamport fee and a 200,000-lamport one is a number you learn from simulation and history."
    ],
    limitsHead: "What a fee calculation cannot tell you",
    limits: [
      "A fee is a bid, not a guarantee of landing. The formula tells you what you will pay if the transaction is included; it says nothing about whether it will be, and during a congested mint the same 15,000 lamports that lands at noon is dropped at the open. The honest use of the page is to cost a range — what a modest bid, a serious bid and a reckless one each cost — and decide before the block, not during it.",
      "The base fee is per signature, so a transaction with two signers pays 10,000 lamports before any priority at all, and a fee budget that ignored the second signature is a budget that is short by half. Also, the compute limit is not the compute used: setting 1,400,000 to be safe multiplies the priority fee by seven at the same price, which is the most common way people overpay."
    ],
    toolHead: "The free AutoCat alternative",
    toolIntro: "Two numbers in, the total in three units out — and backwards.",
    tools: [
      ["Priority Fee & CU", "Compute unit limit and price to a priority fee, a base fee and a total in lamports, SOL and dollars.", "Open /dev/priority-fee.html"],
      ["Compute Unit Limit", "What the same price costs at other limits, and the measured figure from a simulation.", "Open /dev/priority-fee.html"],
      ["Lamports & Rent", "The other lamports question: what an account deposit costs and what comes back.", "Open /dev/lamports-rent.html"],
      ["Slippage & Price Impact", "The other cost of the same trade — what your size does to the pool.", "Open /dev/slippage-calculator.html"]
    ],
    stepsHead: "A fee in three steps",
    steps: [
      ["Count the signatures", "One signer is 5,000 lamports of base fee; two are 10,000. Count them before anything else, because the base fee is the part that cannot be negotiated and it doubles with the second signature."],
      ["Use the compute units the transaction needs", "Simulate first and put the measured figure in, rounded up a little. Leaving the default 200,000 when the transaction uses 30,000 means paying a priority fee on units that will never run — at 50,000 micro-lamports that is 8,500 lamports spent on nothing."],
      ["Price the landing, not the transaction", "The priority fee is what you pay to be included sooner. Decide the total you are willing to spend, put it in the backwards field, and read the price per compute unit it implies — then compare it with what the last few blocks cleared at."]
    ],
    stripTitle: "autocat · solana fees · what leaves the tab",
    strip: [
      ["Fee figures sent anywhere", "0", "ok"],
      ["Wallet or account", "not asked — nothing to connect", "ok"],
      ["Transaction signed", "no — arithmetic only", "off"],
      ["SOL price", "your own number, not fetched", "ok"],
      ["Works offline after load", "yes", "ok"]
    ],
    faqHead: "Solana fees: the questions that come up",
    faq: [
      ["How much is a Solana transaction fee?", "The base is 5,000 lamports per signature — 0.000005 SOL — plus whatever priority fee you set, which is compute units times price in micro-lamports divided by a million. An ordinary transfer with one signature and a modest priority fee costs tens of thousands of lamports, which is a fraction of a cent at most SOL prices."],
      ["What is a lamport?", "The smallest unit of SOL: one SOL is 1,000,000,000 lamports, so 5,000 lamports is 0.000005 SOL. Fees are quoted in lamports because they are small and constant while the dollar value of SOL is neither."],
      ["Where does the fee go?", "The base fee is split in half — 50% burned, which reduces supply, and 50% to the validator that produced the block. The priority fee goes entirely to the validator, which is the mechanism that makes a higher bid more attractive to whoever is scheduling the next block."],
      ["Why did my transaction fail with a fee still charged?", "Because a transaction that is included and then fails still pays: the compute was spent and the signature was verified. A transaction that is dropped before inclusion pays nothing. That difference is why simulations and correct compute limits matter more than a high bid."],
      ["How do I choose a priority fee?", "Start from the measured compute units, look at what recent blocks cleared at for a similar transaction, and pick a price that puts you in the range you are willing to pay. During congestion the clearing price rises by orders of magnitude in minutes; the calculator is for costing the range before you are in a hurry."],
      ["Do I need a paid RPC to send a transaction?", "No — the public endpoints work, within their rate limits. A paid endpoint buys throughput, staked connections and better landing rates: Helius's free plan is 1 million credits a month at 10 requests a second, and its Developer plan is $49 for 10 million. None of that changes the network fee itself."]
    ],
    sources: [
      ["Solana — Fees: 5,000 lamports per signature split 50/50 burned and validator, the priority fee formula, 200,000 CU default and 1,400,000 maximum, the v1 absolute fee", "https://solana.com/docs/core/fees"],
      ["Helius — pricing: free plan 1M credits, 10 requests/sec, 1 sendTransaction/sec; Developer $49/mo with 10M credits", "https://www.helius.dev/pricing"],
      ["AutoCat — priority fee and compute unit calculator (the tool this page links)", "https://autocatsol.com/dev/priority-fee.html"]
    ],
    finePrint: "The documentation and the pricing page were read on 12 December 2026. The constants — 5,000 lamports, 200,000 and 1,400,000 compute units, 1,000,000 micro-lamports per lamport — are the documentation's as printed; the 15,000-lamport and 0.000015 SOL totals are arithmetic from them, not a quote, and no dollar figure is given because the page takes the SOL price you supply. Free-tier limits are Helius's own table. AutoCat's column describes the priority fee page on this site, which is free, needs no wallet and fetches nothing."
  }
];

module.exports = { FOURTEENTH_B };
