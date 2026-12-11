/* AutoCat — the site's own token, one /scan/ page (2026-12-09).

   Why this file exists: /scan/autocat.html was linked from the launch pack and
   from a few replies before the page was ever built, so every one of those
   links landed on a 404. The page is generated from this entry like any other
   token scan, which puts it in /scan/, in the sitemap and in the footer rows,
   and a later rebuild cannot quietly drop it again.

   Facts below were read on 2026-12-09, before this file was written:
     DexScreener /latest/dex/tokens/D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump
       — one Solana pair, pump.fun AUTOCAT/SOL, pair created 2025-11-30 (epoch
       1795959449), so the fair launch date on the page is the pair's own.
     RugCheck /v1/tokens/<mint>/report
       — rugged false, mint and freeze authority null, LP locked 100% on the
       only market, risk score 1.
   No price, market cap or holder number is written into the copy: those move,
   and the live panel on the page reads them from the same free feeds.
   ===================================================================== */
"use strict";

const AUTOCAT = [
  {
    slug: "autocat",
    sym: "AUTOCAT",
    name: "AutoCat",
    mint: "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump",
    cat: "meme",
    titleOverride: "AUTOCAT Price, Rug Check & Live Whale Flow | AutoCat",
    h1Override: "AUTOCAT price, rug check &amp; live whale flow",
    verified: "9 December 2026",
    ogImage: "/og/autocat-token-og.png",
    ogAlt: "AUTOCAT — live token scan: price, pool depth, authorities and RugCheck's report",
    descOverride: "Live $AUTOCAT price, pool depth, authority status and RugCheck's report on the AutoCat mint — the site's own token, read with the same free scanners as any other.",
    blurb: "The site's own token: a pump.fun fair launch with revoked authorities and a locked pool, read here with the same free panel as every other mint.",
    lede: "AutoCat ($AUTOCAT) is the token this site is named after: launched on pump.fun on 30 November 2026 with no presale and no team allocation, and read on this page by exactly the same free panel, the same RugCheck report and the same terminal scan as every other token in the cluster. That is the point of the page — the site's own mint gets no softer treatment than the ones it warns you about.",
    about: [
      "The token started as a pump.fun launch: a fixed supply created in one transaction, bought first by whoever was watching the launch feed, with no private round and no allocation set aside for a team. The mint authority and freeze authority are both revoked, which means nobody — including whoever deployed it — can print more, and no holder's balance can be frozen. The only market RugCheck indexes reports its liquidity locked, so the pool cannot be pulled out from under the price in the ordinary way a fresh memecoin is drained.",
      "What the token is not is a claim on the tools. Nothing on autocatsol.com is paid for with $AUTOCAT, no tool reads it as a requirement, and holding it buys no revenue, no vote and no roadmap promise. The site is funded by ads and by referral links to the trading desks it lists, and the token is a separate object that trades on a public pool like any other memecoin. This page exists because people search the ticker, and a search deserves the same printed numbers as any other mint rather than a price chart with a logo on it."
    ],
    riskNote: "This is the site's own token, so read the numbers below as a disclosure rather than a verdict: they are printed by RugCheck and DexScreener exactly as they would be for any other mint, including the parts that are unflattering. A clean contract says nothing about the price — a memecoin with revoked authorities and a locked pool can still lose most of its value on a thin book.",
    watch: [
      ["One pool.", "The token trades in a single pump.fun pool. One market means one exit: there is no second venue to route a sell through if the first is thin, and the price on the chart is the price of that pool and nothing else."],
      ["A thin book.", "Volume on a token this size is small in absolute terms, so the depth ladder matters more than the chart. Sizing a position without reading what your own sell returns is how a small cap turns into a large loss."],
      ["The site's own token.", "Everything on this page is free public data, but the site does benefit from the token existing. Weigh a recommendation from the issuer accordingly, including this page's calm tone."],
      ["No revenue link.", "The tools are free whatever the token does. There is no staking, no discount, no gated feature and no buyback, so a price move is narrative and liquidity — not a change in what the product earns."]
    ],
    q3: ["Is $AUTOCAT the same thing as the free tools on this site?",
      "No. The 176 tools are free, need no wallet and do not read the token. $AUTOCAT is a separate memecoin that trades on a public Solana pool. Holding it unlocks nothing, and using the tools never requires it — the two share a name and a logo, not a cash flow."]
  }
];

module.exports = { AUTOCAT };
